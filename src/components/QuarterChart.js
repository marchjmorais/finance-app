import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Svg, Rect, Text as SvgText, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');

export default function QuarterChart({ data, label, color = '#1A5F7A' }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const barWidth = (width - 60) / data.length / 1.5;
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.chart}>
        {data.map((d, i) => {
          const h = ((d.value / max) * 150);
          return (
            <View key={i} style={styles.barWrap}>
              <View style={[styles.bar, { height: h, backgroundColor: color }]} />
              <Text style={styles.value}>{d.value.toFixed(0)}</Text>
              <Text style={styles.month}>{'Q' + d.q}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 6 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 200 },
  barWrap: { alignItems: 'center', width: 50 },
  bar: { width: 32, borderRadius: 4 },
  value: { fontSize: 10, color: '#666', marginTop: 4 },
  month: { fontSize: 10, color: '#1A5F7A', fontWeight: 'bold', marginTop: 2 },
});
