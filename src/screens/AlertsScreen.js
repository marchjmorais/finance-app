import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList,
} from 'react-native';
import { useStorage } from '../utils/storage';
import {
  quarterSummary, annualSummary, monthlySeries, trendDirection,
} from '../utils/calculations';

const CURRENT_YEAR = new Date().getFullYear();

export default function AlertsScreen({ navigation }) {
  const { records } = useStorage();
  const alerts = generateAlerts(records);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Alertas de Tendência</Text>
        <Text style={styles.subtitle}>{alerts.length} alerta(s) detectado(s)</Text>
      </View>

      {alerts.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTxt}>Nenhum alerta no momento. Tudo dentro do esperado!</Text>
        </View>
      ) : (
        <FlatList
          data={alerts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.alertCard}>
              <View style={[styles.severityBadge, { backgroundColor: item.color }]} />
              <View style={styles.alertBody}>
                <Text style={[styles.alertTitle, { color: item.color }]}>{item.title}</Text>
                <Text style={styles.alertMsg}>{item.message}</Text>
                <Text style={styles.alertMeta}>{item.date} • {item.severity}</Text>
              </View>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backTxt}>Voltar ao Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function generateAlerts(records) {
  const alerts = [];
  const now = new Date();
  const dateStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;

  // 1. Alertas por trimestre (variância de receita e custo)
  [1, 2, 3, 4].forEach((q) => {
    const s = quarterSummary(records, CURRENT_YEAR, q);
    if (s.receitaOrcado > 0 && s.varianciaReceita < -15) {
      alerts.push({
        id: `rev-q${q}`,
        title: `Receita abaixo do orçado — Q{q}`,
        message: `Realizado R$ ${s.receitaRealizado.toFixed(0)} vs orçado R$ ${s.receitaOrcado.toFixed(0)} (${s.varianciaReceita.toFixed(1)}%)`,
        severity: 'alta',
        color: '#c62828',
        date: dateStr,
      });
    }
    if (s.custoOrcado > 0 && s.varianciaCusto > 15) {
      alerts.push({
        id: `cost-q${q}`,
        title: `Custo acima do orçado — Q{q}`,
        message: `Realizado R$ ${s.custoRealizado.toFixed(0)} vs orçado R$ ${s.custoOrcado.toFixed(0)} (${s.varianciaCusto.toFixed(1)}%)`,
        severity: 'alta',
        color: '#c62828',
        date: dateStr,
      });
    }
    if (s.lucroRealizado < 0) {
      alerts.push({
        id: `profit-q${q}`,
        title: `Prejuízo no trimestre — Q{q}`,
        message: `Lucro realizado negativo: R$ ${s.lucroRealizado.toFixed(0)}`,
        severity: 'alta',
        color: '#c62828',
        date: dateStr,
      });
    }
  });

  // 2. Alerta de tendência de receita (últimos meses)
  const series = monthlySeries(records, CURRENT_YEAR, 'receita', 'realizado');
  const dir = trendDirection(series);
  if (dir === 'baixa') {
    alerts.push({
      id: 'trend-down',
      title: 'Tendência de queda na receita',
      message: 'A receita realizado vem apresentando tendência de baixa nos últimos meses.',
      severity: 'média',
      color: '#f9a825',
      date: dateStr,
    });
  } else if (dir === 'alta') {
    alerts.push({
      id: 'trend-up',
      title: 'Tendência de alta na receita',
      message: 'A receita realizado vem crescendo. Boa oportunidade de revisar metas.',
      severity: 'baixa',
      color: '#2e7d32',
      date: dateStr,
    });
  }

  // 3. Alerta anual acumulado
  const a = annualSummary(records, CURRENT_YEAR);
  if (a.receitaOrcado > 0 && a.varianciaReceita < 0) {
    alerts.push({
      id: 'annual-rev',
      title: 'Receita anual abaixo da meta',
      message: `Acumulado: R$ ${a.receitaRealizado.toFixed(0)} de R$ ${a.receitaOrcado.toFixed(0)} planejado.`,
      severity: 'média',
      color: '#f9a825',
      date: dateStr,
    });
  }

  return alerts;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fa' },
  content: { padding: 16 },
  header: { marginBottom: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A5F7A' },
  subtitle: { fontSize: 13, color: '#666', marginTop: 4 },
  empty: { alignItems: 'center', paddingVertical: 40, backgroundColor: '#fff', borderRadius: 12 },
  emptyTxt: { fontSize: 15, color: '#666' },
  alertCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    flexDirection: 'row',
    padding: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  severityBadge: { width: 6, borderRadius: 6, marginRight: 10, justifyContent: 'center' },
  alertBody: { flex: 1 },
  alertTitle: { fontSize: 15, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  alertMsg: { fontSize: 13, color: '#555', marginBottom: 6 },
  alertMeta: { fontSize: 11, color: '#888' },
  backBtn: { alignItems: 'center', marginTop: 12 },
  backTxt: { color: '#1A5F7A', fontSize: 14, fontWeight: '600' },
});
