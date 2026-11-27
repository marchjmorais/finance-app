import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { useStorage } from '../utils/storage';
import { annualSummary, quarterSummary, monthlySeries } from '../utils/calculations';
import BudgetCard from '../components/BudgetCard';
import QuarterChart from '../components/QuarterChart';
import ToggleViewButton from '../components/ToggleViewButton';
import { Svg, Rect, Text as SvgText, Line } from 'react-native-svg';

const CURRENT_YEAR = new Date().getFullYear();

export default function AnnualScreen({ navigation }) {
  const { records } = useStorage();
  const [view, setView] = useState('accumulated'); // 'accumulated' | 'quarterly'
  const aSum = annualSummary(records, CURRENT_YEAR);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Visão Anual Acumulada</Text>
      <Text style={styles.subtitle}>{CURRENT_YEAR} — Receita, Custo e Lucratividade</Text>

      <View style={styles.toggleRow}>
        <ToggleViewButton
          label="Acumulada"
          active={view === 'accumulated'}
          onPress={() => setView('accumulated')}
        />
        <ToggleViewButton
          label="Por Trimestre"
          active={view === 'quarterly'}
          onPress={() => setView('quarterly')}
        />
      </View>

      <View style={styles.cardsRow}>
        <BudgetCard
          title="Receita Orçado"
          orcado={aSum.receitaOrcado}
          realizado={aSum.receitaOrcado}
          variancia={0}
          color="#1A5F7A"
        />
        <BudgetCard
          title="Receita Realizado"
          orcado={aSum.receitaRealizado}
          realizado={aSum.receitaRealizado}
          variancia={aSum.receitaOrcado === 0 ? 0 : ((aSum.receitaRealizado - aSum.receitaOrcado) / aSum.receitaOrcado) * 100}
          color="#1A5F7A"
        />
      </View>

      <View style={styles.cardsRow}>
        <BudgetCard
          title="Custo Realizado"
          orcado={aSum.custoRealizado}
          realizado={aSum.custoRealizado}
          variancia={aSum.custoOrcado === 0 ? 0 : ((aSum.custoRealizado - aSum.custoOrcado) / aSum.custoOrcado) * 100}
          color="#c62828"
        />
        <BudgetCard
          title="Lucro Realizado"
          orcado={aSum.lucroRealizado}
          realizado={aSum.lucroRealizado}
          variancia={aSum.lucroOrcado === 0 ? 0 : ((aSum.lucroRealizado - aSum.lucroOrcado) / Math.abs(aSum.lucroOrcado)) * 100}
          color="#2e7d32"
        />
      </View>

      {view === 'accumulated' ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle>Evolução Mensal — Receita Realizado</Text>
          <MonthlyLineChart data={monthlySeries(records, CURRENT_YEAR, 'receita', 'realizado')} color="#1A5F7A" />
        </View>
      ) : (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Detalhamento por Trimestre</Text>
          {aSum.quarters.map((q) => (
            <View key={q.quarter} style={styles.quarterRow}>
              <Text style={styles.qLabel}>Q{q.quarter}</Text>
              <Text style={styles.qVal}>R$ {q.receitaRealizado.toFixed(0)}</Text>
              <Text style={styles.qVal}>Custo R$ {q.custoRealizado.toFixed(0)}</Text>
              <Text style={[styles.qVal, { color: q.lucroRealizado >= 0 ? '#2e7d32' : '#c62828' }]}>
                Lucro R$ {q.lucroRealizado.toFixed(0)}
              </Text>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backTxt}>Voltar ao Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function MonthlyLineChart({ data, color }) {
  const width = 340;
  const height = 200;
  const vals = data.map((d) => d.value);
  const max = Math.max(...vals, 1);
  const min = Math.min(...vals, 0);
  const range = max - min || 1;
  const stepX = width / 11;
  const points = data.map((d, i) => {
    const y = height - 30 - ((d.value - min) / range) * (height - 60);
    return { x: 30 + i * stepX, y };
  });
  const line = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');

  return (
    <View style={styles.chartContainer}>
      <Svg width={width} height={height}>
        <Line x1={30} y1={height - 30} x2={width - 10} y2={height - 30} stroke="#ddd" strokeWidth={1} />
        {data.map((d, i) => (
          <SvgText key={i} x={30 + i * stepX} y={height - 12} fontSize={9} fill="#666" textAnchor="middle">
            M{d.month}
          </SvgText>
        ))}
        <Line d={line} stroke={color} strokeWidth={3} fill="none" />
        {points.map((p, i) => (
          <Rect key={i} x={p.x - 3} y={p.y - 3} width={6} height={6} fill={color} />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fa' },
  content: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#666', marginBottom: 16 },
  toggleRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  cardsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 10 },
  chartContainer: { marginBottom: 16 },
  quarterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 6,
    paddingHorizontal: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  qLabel: { fontSize: 14, fontWeight: 'bold', color: '#1A5F7A' },
  qVal: { fontSize: 13, color: '#222' },
  backBtn: { alignItems: 'center', marginTop: 12 },
  backTxt: { color: '#1A5F7A', fontSize: 14, fontWeight: '600' },
});
