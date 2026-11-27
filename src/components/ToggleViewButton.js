import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ToggleViewButton({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.button, active && styles.active]}
      onPress={onPress}
    >
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#1A5F7A',
    backgroundColor: '#fff',
    minWidth: 120,
    alignItems: 'center',
  },
  active: {
    backgroundColor: '#1A5F7A',
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A5F7A',
  },
  activeText: {
    color: '#fff',
  },
});
