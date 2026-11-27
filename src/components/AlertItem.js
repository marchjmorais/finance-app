import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function AlertItem({ item, onPress }) {
  const severity = item.severity || 'média';
  const color = severity === 'alta' ? '#c62828' : severity === 'média' ? '#f9a825' : '#2e7d32';
  return (
    <TouchableOpacity style={[styles.item, { borderLeftWidth: 4, borderLeftColor: color }]} onPress={onPress}>
      <View style={styles.body}>
        <Text style={[styles.title, { color }]}>{item.title}</Text>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.meta}>{item.date} • {severity}</Text>
      </View>
      <Text style={styles.action}>Ver ></Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  body: { flex: 1 },
  title: { fontSize: 15, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  message: { fontSize: 13, color: '#555', marginBottom: 6 },
  meta: { fontSize: 11, color: '#888' },
  action: { fontSize: 13, color: '#1A5F7A', fontWeight: '600' },
});
