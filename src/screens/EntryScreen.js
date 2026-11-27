import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Picker, Alert, KeyboardAvoidingView,
} from 'react-native';
import { useStorage } from '../utils/storage';

const CATEGORIES = [
  { label: 'Receita', value: 'receita' },
  { label: 'Custo', value: 'custo' },
];
const TYPES = [
  { label: 'Orçado', value: 'orçado' },
  { label: 'Realizado', value: 'realizado' },
];
const MONTHS = [
  { label: 'Janeiro', value: 1 },
  { label: 'Fevereiro', value: 2 },
  { label: 'Março', value: 3 },
  { label: 'Abril', value: 4 },
  { label: 'Maio', value: 5 },
  { label: 'Junho', value: 6 },
  { label: 'Julho', value: 7 },
  { label: 'Agosto', value: 8 },
  { label: 'Setembro', value: 9 },
  { label: 'Outubro', value: 10 },
  { label: 'Novembro', value: 11 },
  { label: 'Dezembro', value: 12 },
];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = [CURRENT_YEAR - 1, CURRENT_YEAR, CURRENT_YEAR + 1];

export default function EntryScreen({ navigation }) {
  const { addRecord } = useStorage();
  const [form, setForm] = useState({
    category: 'receita',
    type: 'realizado',
    month: String(new Date().getMonth() + 1),
    year: String(CURRENT_YEAR),
    value: '',
    description: '',
  });

  function handleSave() {
    const v = Number(form.value);
    if (!form.description.trim()) {
      Alert.alert('Atenção', 'Informe uma descrição.');
      return;
    }
    if (!v || v < 0) {
      Alert.alert('Atenção', 'Informe um valor válido.');
      return;
    }
    addRecord({
      category: form.category,
      type: form.type,
      month: Number(form.month),
      year: Number(form.year),
      value: v,
      description: form.description,
    });
    Alert.alert('Sucesso', 'Registro salvo com sucesso.');
    setForm({ ...form, value: '', description: '' });
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Lançamento Orçado vs Realizado</Text>

        <View style={styles.fieldRow}>
          <View style={styles.field}>
            <Text style={styles.label}>Categoria</Text>
            <Picker
              selectedValue={form.category}
              onValueChange={(v) => setForm({ ...form, category: v })}
              style={styles.picker}
            >
              {CATEGORIES.map((c) => (
                <Picker.Item key={c.value} label={c.label} value={c.value} />
              ))}
            </Picker>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Tipo</Text>
            <Picker
              selectedValue={form.type}
              onValueChange={(v) => setForm({ ...form, type: v })}
              style={styles.picker}
            >
              {TYPES.map((t) => (
                <Picker.Item key={t.value} label={t.label} value={t.value} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.fieldRow}>
          <View style={styles.field}>
            <Text style={styles.label}>Mês</Text>
            <Picker
              selectedValue={form.month}
              onValueChange={(v) => setForm({ ...form, month: v })}
              style={styles.picker}
            >
              {MONTHS.map((m) => (
                <Picker.Item key={m.value} label={m.label} value={m.value} />
              ))}
            </Picker>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Ano</Text>
            <Picker
              selectedValue={form.year}
              onValueChange={(v) => setForm({ ...form, year: v })}
              style={styles.picker}
            >
              {YEARS.map((y) => (
                <Picker.Item key={y} label={String(y)} value={String(y)} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Valor (R$)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={form.value}
            onChangeText={(t) => setForm({ ...form, value: t })}
            placeholder="Ex: 15000,00"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={styles.input}
            value={form.description}
            onChangeText={(t) => setForm({ ...form, description: t })}
            placeholder="Ex: Venda de serviços - Cliente X"
          />
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveTxt}>Salvar Lançamento</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backTxt}>Voltar ao Dashboard</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fa' },
  content: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 16 },
  fieldRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  field: { flex: 1, marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6 },
  picker: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    color: '#222',
    minHeight: 48,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#222',
    minHeight: 48,
  },
  saveBtn: {
    backgroundColor: '#1A5F7A',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  saveTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  backBtn: {
    alignItems: 'center',
    marginTop: 12,
  },
  backTxt: { color: '#1A5F7A', fontSize: 14, fontWeight: '600' },
});
