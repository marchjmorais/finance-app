import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@finance_app_records';

const initialState = {
  records: [],
  loading: true,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_RECORDS':
      return { ...state, records: action.payload, loading: false };
    case 'ADD_RECORD':
      return { ...state, records: [...state.records, action.payload] };
    case 'CLEAR_RECORDS':
      return { ...state, records: [] };
    default:
      return state;
  }
}

const StorageContext = createContext(null);

export function AsyncStorageProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    loadRecords();
  }, []);

  async function loadRecords() {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json !== null) {
        dispatch({ type: 'SET_RECORDS', payload: JSON.parse(json) });
      } else {
        dispatch({ type: 'SET_RECORDS', payload: [] });
      }
    } catch (e) {
      dispatch({ type: 'SET_RECORDS', payload: [] });
    }
  }

  async function saveRecords(records) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (e) {
      console.error('Erro ao salvar registros', e);
    }
  }

  function addRecord(record) {
    const newRecord = { ...record, id: Date.now().toString() };
    dispatch({ type: 'ADD_RECORD', payload: newRecord });
    saveRecords([...state.records, newRecord]);
  }

  function clearRecords() {
    dispatch({ type: 'CLEAR_RECORDS' });
    saveRecords([]);
  }

  const value = {
    records: state.records,
    loading: state.loading,
    addRecord,
    clearRecords,
  };

  return <StorageContext.Provider value={value}>{children}</StorageContext.Provider>;
}

export function useStorage() {
  const ctx = useContext(StorageContext);
  if (!ctx) {
    throw new Error('useStorage deve ser usado dentro de AsyncStorageProvider');
  }
  return ctx;
}
