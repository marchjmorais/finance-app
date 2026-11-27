import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AsyncStorageProvider } from './src/utils/storage';
import DashboardScreen from './src/screens/DashboardScreen';
import EntryScreen from './src/screens/EntryScreen';
import ImportScreen from './src/screens/ImportScreen';
import QuarterlyScreen from './src/screens/QuarterlyScreen';
import AnnualScreen from './src/screens/AnnualScreen';
import AlertsScreen from './src/screens/AlertsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <AsyncStorageProvider>
        <StatusBar style="auto" />
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: '#1A5F7A' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
            }}
          >
            <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Finanças Empresariais' }} />
            <Stack.Screen name="Entry" component={EntryScreen} options={{ title: 'Orçado vs Realizado' }} />
            <Stack.Screen name="Import" component={ImportScreen} options={{ title: 'Importar Planilha / PDF' }} />
            <Stack.Screen name="Quarterly" component={QuarterlyScreen} options={{ title: 'Visão Trimestral' }} />
            <Stack.Screen name="Annual" component={AnnualScreen} options={{ title: 'Visão Anual Acumulada' }} />
            <Stack.Screen name="Alerts" component={AlertsScreen} options={{ title: 'Alertas de Tendência' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </AsyncStorageProvider>
    </SafeAreaProvider>
  );
}
