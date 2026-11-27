import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions,
} from 'react-native';
import { useStorage } from '../utils/storage';
import {
  quarterSummary, annualSummary, filterRecords, sum,
} from '../utils/calculations';
import BudgetCard from '../components/BudgetCard';
import ToggleViewButton from '../components/ToggleViewButton';
import QuarterChart from '../components/QuarterChart';

const { width } = Dimensions.get('window');
const CURRENT_YEAR = new Date().getFullYear();

export default function DashboardScreen({ navigation }) {
  const { records } = useStorage();
  const [view, setView] = useState('quarterly'); // 'quarterly' | 'annual'
  const [quarter, setQuarter] = useState(1);

  const qSum = quarterSummary(records, CURRENT_YEAR, quarter);
  const aSum = annualSummary(records, CURRENT_YEAR);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.appTitle}>Finanças Empresariais</Text>
        <Text style={styles.subtitle}>Orçado vs Realizado</Text>
      </View>

      <View style={styles.toggleRow}>
        <ToggleViewButton
          label="Trimestral"
          active={view === 'quarterly'}
          onPress={() => setView('quarterly')}
        />
        <ToggleViewButton
          label="Anual Acumulada"
          active={view === 'annual'}
          onPress={() => setView('annual')}
        />
      </View>

      {view === 'quarterly' ? (
        <View style={styles.quarterPicker}>
          <Text style={styles.pickerLabel}>Trimestre:</Text>
          {[1, 2, 3, 4].map((q) => (
            <TouchableOpacity
              key={q}
              style={[styles.qBtn, quarter === q && styles.qBtnActive]}
              onPress={() => setQuarter(q)}
            >
              <Text style={[styles.qTxt, quarter === q && styles.qTxtActive]}>Q{q}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}

      <View style={styles.cardsRow}>
        <BudgetCard
          title="Receita"
          orcado={qSum.receitaOrcado}
          realizado={qSum.receitaRealizado}
          variancia={qSum.varianciaReceita}
          color="#1A5F7A"
        />
        <BudgetCard
          title="Custo"
          orcado={qSum.custoOrcado}
          realizado={qSum.custoRealizado}
          variancia={qSum.varianciaCusto}
          color="#c62828"
        />
      </View>

      <View style={styles.cardsRow}>
        <BudgetCard
          title="Lucro"
          orcado={qSum.lucroOrcado}
          realizado={qSum.lucroRealizado}
          variancia={qSum.varianciaLucro}
          color="#2e7d32"
        />
        <BudgetCard
          title="Margem Realizada"
          orcado={qSum.margemOrcado}
          realizado={qSum.margemRealizado}
          variancia={0}
          color="#7b1fa2"
        />
      </View>

      <QuarterChart
        data={[
          { q: 1, value: quarterSummary(records, CURRENT_YEAR, 1).receitaRealizado },
          { q: 2, value: quarterSummary(records, CURRENT_YEAR, 2).receitaRealizado },
          { q: 3, value: quarterSummary(records, CURRENT_YEAR, 3).receitaRealizado },
          { q: 4, value: quarterSummary(records, CURRENT_YEAR, 4).receitaRealizado },
        ]}
        label="Receita Realizada por Trimestre (R$)"
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resumo do Ano</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Receita Orçado</Text>
          <Text style={styles.infoValue}>R$ {aSum.receitaOrcado.toFixed(2)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Receita Realizado</Text>
          <Text style={styles.infoValue}>R$ {aSum.receitaRealizado.toFixed(2)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Lucro Realizado</Text>
          <Text style={[styles.infoValue, { color: aSum.lucroRealizado >= 0 ? '#2e7d32' : '#c62828' }]}>
            R$ {aSum.lucroRealizado.toFixed(2)}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Entry')}>
          <Text style={styles.actionTxt}>+ Lançar Orçado vs Realizado</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Import')}>
          <Text style={styles.actionTxt}>📄 Importar Planilha / PDF</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Quarterly')}>
          <Text style={styles.actionTxt}>📊 Visão Trimestral Detalhada</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Annual')}>
          <Text style={styles.actionTxt}>📈 Visão Anual Acumulada</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Alerts')}>
          <Text style={styles.actionTxt}>⚠️ Alertas de Tendência</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fa' },
  content: { padding: 16 },
  header: { marginBottom: 16 },
  appTitle: { fontSize: 24, fontWeight: 'bold', color: '#1A5F7A' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  toggleRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  quarterPicker: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  pickerLabel: { fontSize: 14, fontWeight: '600', color: '#555', marginRight: 8 },
  qBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: '#1A5F7A' },
  qBtnActive: { backgroundColor: '#1A5F7A' },
  qTxt: { color: '#1A5F7A', fontWeight: '600' },
  qTxtActive: { color: '#fff' },
  cardsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  section: { marginTop: 20, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 8 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#eee' },
  infoLabel: { fontSize: 14, color: '#666' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#222' },
  actions: { gap: 10 },
  actionBtn: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  actionTxt: { fontSize: 14, fontWeight: '600', color: '#1A5F7A' },
});
