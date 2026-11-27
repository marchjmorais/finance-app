import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BudgetCard({ title, orcado, realizado, variancia, color }) {
  const status = variancia >= 0 ? 'positivo' : 'negativo';
  return (
    <View style={[styles.card, color && { borderLeftWidth: 4, borderLeftColor: color }]}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Orçado</Text>
        <Text style={styles.value}>R$ {orcado.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Realizado</Text>
        <Text style={styles.value}>R$ {realizado.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Variância</Text>
        <Text style={[styles.value, styles[status]]}>{variancia.toFixed(1)}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A5F7A',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    color: '#666',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
  positivo: { color: '#2e7d32' },
  negativo: { color: '#c62828' },
});
