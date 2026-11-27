import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Platform,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useStorage } from '../utils/storage';
import Papa from 'papaparse';

const CURRENT_YEAR = new Date().getFullYear();

export default function ImportScreen({ navigation }) {
  const { addRecord } = useStorage();
  const [status, setStatus] = useState('');

  async function pickAndImport() {
    try {
      setStatus('Selecionando arquivo...');
      let result = await DocumentPicker.getDocumentAsync({
        type: Platform.select({
          ios: ['public.comma-separated-values-text', 'public.data', 'public.content'],
          default: ['*/*'],
        }),
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        setStatus('');
        return;
      }

      const uri = result.assets[0].uri;
      const name = result.assets[0].name || '';
      const ext = name.split('.').pop().toLowerCase();

      setStatus('Lendo arquivo...');

      if (ext === 'csv') {
        const content = await FileSystem.readAsStringAsync(uri);
        await importCsv(content);
        setStatus('Importação concluída!');
        Alert.alert('Sucesso', 'Planilha CSV importada com sucesso.');
      } else if (ext === 'pdf') {
        // Extração de texto de PDF requer biblioteca nativa (ex: expo-pdf ou react-native-pdf).
        // Aqui oferecemos um caminho orientado para o usuário.
        Alert.alert(
          'PDF detectado',
          'A extração automática de texto de PDF depende de biblioteca nativa.\n\nRecomendação: salve o PDF como CSV (Excel/Planilhas Google → Baixar como CSV) e importe novamente aqui.',
        );
        setStatus('PDF não suportado nativamente. Use CSV.');
      } else {
        Alert.alert('Formato não suportado', 'Use arquivos .csv para importação automática.');
        setStatus('');
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível importar o arquivo.');
      setStatus('');
    }
  }

  async function importCsv(csvText) {
    const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: true });
    const rows = parsed.data;

    const records = rows.map((row) => {
      const category = String(row.categoria || row.category || row.tipo || 'receita').toLowerCase();
      const type = String(row.tipo || row.type || row.classificacao || 'realizado').toLowerCase();
      const month = Number(row.mes || row.month || row.mês || 1);
      const year = Number(row.ano || row.year || CURRENT_YEAR);
      const value = Number(String(row.valor || row.value || row.vlr || '0').replace(/[^\d,.-]/g, '').replace(',', '.'));
      const description = String(row.descricao || row.description || row.desc || 'Importado via planilha');

      return {
        category: category.includes('custo') ? 'custo' : 'receita',
        type: type.includes('orcado') || type.includes('orçado') || type.includes('budget') ? 'orçado' : 'realizado',
        month: isNaN(month) ? 1 : month,
        year: isNaN(year) ? CURRENT_YEAR : year,
        value: isNaN(value) ? 0 : value,
        description,
      };
    });

    records.forEach((r) => addRecord(r));
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>Importar Planilha / PDF</Text>
        <Text style={styles.subtitle}>
          Envie uma planilha CSV com colunas: categoria, tipo, mês, ano, valor, descrição.
        </Text>
      </View>

      <TouchableOpacity style={styles.pickBtn} onPress={pickAndImport}>
        <Text style={styles.pickTxt}>📂 Selecionar arquivo (CSV / PDF)</Text>
      </TouchableOpacity>

      {status && <Text style={styles.status}>{status}</Text>}

      <View style={styles.card}>
        <Text style={styles.hintTitle>Como preparar o CSV</Text>
        <Text style={styles.hint}>• Primeira linha deve ser o cabeçalho (ex: categoria,tipo,mês,ano,valor,descrição)</Text>
        <Text style={styles.hint}>• categoria: receita ou custo</Text>
        <Text style={styles.hint}>• tipo: orçado ou realizado</Text>
        <Text style={styles.hint}>• mês: número de 1 a 12</Text>
        <Text style={styles.hint}>• ano: ex: 2026</Text>
        <Text style={styles.hint}>• valor: número (use ponto ou vírgula)</Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backTxt}>Voltar ao Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fa' },
  content: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 6 },
  subtitle: { fontSize: 13, color: '#666', lineHeight: 18 },
  pickBtn: {
    backgroundColor: '#1A5F7A',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  pickTxt: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  status: { fontSize: 13, color: '#2e7d32', fontWeight: '600', marginBottom: 12, textAlign: 'center' },
  hintTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A5F7A', marginBottom: 8 },
  hint: { fontSize: 13, color: '#555', marginBottom: 4 },
  backBtn: { alignItems: 'center', marginTop: 10 },
  backTxt: { color: '#1A5F7A', fontSize: 14, fontWeight: '600' },
});
