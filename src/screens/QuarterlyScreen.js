import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { useStorage } from '../utils/storage';
import { quarterSummary, QUARTERS, filterRecords, sum } from '../utils/calculations';
import BudgetCard from '../components/BudgetCard';
import QuarterChart from '../components/QuarterChart';

const CURRENT_YEAR = new Date().getFullYear();

export default function QuarterlyScreen({ navigation }) {
  const { records } = useStorage();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Análise Consolidada por Trimestre</Text>
      <Text style={styles.subtitle}>{CURRENT_YEAR} — Receitas, Custos e Lucratividade</Text>

      {[1, 2, 3, 4].map((q) => {
        const s = quarterSummary(records, CURRENT_YEAR, q);
        const lucroPositivo = s.lucroRealizado >= 0;
        return (
          <View key={q} style={styles.quarterBlock}>
            <View style={styles.qHeader}>
              <Text style={styles.qTitle}>Trimestre {q}</Text>
              <Text style={[styles.qBadge, { color: lucroPositivo ? '#2e7d32' : '#c62828' }]}>
                {lucroPositivo ? 'Lucro' : 'Prejuízo'}
              </Text>
            </View>
            <View style={styles.qGrid}>
              <BudgetCard
                title="Receita"
                orcado={s.receitaOrcado}
                realizado={s.receitaRealizado}
                variancia={s.varianciaReceita}
                color="#1A5F7A"
              />
              <BudgetCard
                title="Custo"
                orcado={s.custoOrcado}
                realizado={s.custoRealizado}
                variancia={s.varianciaCusto}
                color="#c62828"
              />
              <BudgetCard
                title="Lucro"
                orcado={s.lucroOrcado}
                realizado={s.lucroRealizado}
                variancia={s.varianciaLucro}
                color="#2e7d32"
              />
              <BudgetCard
                title="Margem"
                orcado={s.margemOrcado}
                realizado={s.margemRealizado}
                variancia={0}
                color="#7b1fa2"
              />
            </View>
            <QuarterChart
              data={[
                { q: q, value: s.receitaRealizado },
              ]}
              label={`Receita Realizada Q{q} (R$)`}
              color="#1A5F7A"
            />
          </View>
        );
      })}

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backTxt}>Voltar ao Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fa' },
  content: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#666', marginBottom: 16 },
  quarterBlock: { marginBottom: 18 },
  qHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  qTitle: { fontSize: 17, fontWeight: 'bold', color: '#222' },
  qBadge: { fontSize: 12, fontWeight: 'bold' },
  qGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 10 },
  backBtn: { alignItems: 'center', marginTop: 12 },
  backTxt: { color: '#1A5F7A', fontSize: 14, fontWeight: '600' },
});
