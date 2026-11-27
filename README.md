# 💰 Finance App — Controle de Finanças Empresariais

App mobile simples e funcional para gestão financeira empresarial com comparação **Orçado vs Realizado**, importação de planilhas/PDF, análise consolidada por trimestre, projeção preditiva e alertas de tendência.

---

## ✅ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| **Orçado vs Realizado** | Lançamento manual de receitas e custos por mês, ano, categoria e tipo (orçado/realizado). |
| **Importação de planilhas e PDF** | Importa arquivos CSV (planilha) e oferece orientação para PDF. |
| **Análise consolidada por trimestre** | Receita, custo, lucro e margem por trimestre com comparação orçado vs realizado. |
| **Projeção preditiva** | Projeção de receita com base na tendência de realizado ao longo do ano (regressão linear simples). |
| **Alertas de tendência** | Alertas automáticos de receita abaixo do orçado, custo acima, prejuízo e tendência de queda/alta. |
| **Visão Trimestral e Visão Acumulada Anual** | Botões para alternar entre visão trimestral e visão anual acumulada. |
| **Persistência local** | Os dados ficam salvos no aparelho (AsyncStorage). |

---

## 📱 Telas do App

1. **Dashboard** — Visão geral com cartões de receita, custo, lucro e margem, gráfico por trimestre e atalhos rápidos.
2. **Orçado vs Realizado** — Formulário para lançar novos registros (categoria, tipo, mês, ano, valor, descrição).
3. **Importar Planilha / PDF** — Seleciona arquivo CSV via seletor de documentos do sistema.
4. **Visão Trimestral** — Detalhamento consolidado de cada trimestre (Q1, Q2, Q3, Q4).
5. **Visão Anual Acumulada** — Totais anuais e botão para alternar entre visão acumulada e por trimestre.
6. **Alertas de Tendência** — Lista de alertas automáticos baseados em variância e tendência.

---

## 🛠️ Tecnologias

- [React Native](https://reactnative.dev/) com [Expo](https://expo.dev/) (SDK 49)
- [React Navigation](https://reactnavigation.org/) para navegação entre telas
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) para armazenamento local
- [expo-document-picker](https://docs.expo.dev/versions/latest/sdk/document-picker/) para importar arquivos
- [papaparse](https://www.papaparse.com/) para leitura de CSV
- [react-native-svg](https://github.com/react-native-svg/react-native-svg) para gráficos simples

---

## 🚀 Como rodar no simulador (Visual Studio Code)

### Pré-requisitos

1. Instale o [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada).
2. Instale o [VS Code](https://code.visualstudio.com/).
3. Instale o Expo CLI globalmente:

```bash
npm install -g expo-cli
```

4. Para Android:
   - Instale o [Android Studio](https://developer.android.com/studio) e configure um emulador (AVD), ou
   - Instale o app **Expo Go** em um dispositivo Android físico.

### Passo a passo

```bash
# 1. Acesse a pasta do projeto
cd finance-app

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npx expo start
```

Após iniciar, o Expo abrirá o Expo DevTools no navegador.

**Para rodar em simulador Android:**
- Pressione `a` no terminal do Expo DevTools, ou clique em **"Run on Android device/emulator"**.
- Certifique-se de que um emulador Android esteja em execução (criado via Android Studio AVD Manager).

**Para rodar em dispositivo físico:**
- Instale o **Expo Go** na Play Store.
- Escaneie o QR code exibido no terminal / DevTools com o app Expo Go.

> O app roda em modo "desenvolvimento" via Expo. Para gerar um APK de produção, use `eas build` (Expo Application Services).

---

## 📥 Como baixar e instalar

### Opção A — Clonar o repositório (recomendado para desenvolvimento)

```bash
git clone https://github.com/SEU_USUARIO/finance-app.git
cd finance-app
npm install
npx expo start
```

### Opção B — Baixar ZIP

1. Acesse a página do repositório no GitHub.
2. Clique em **Code → Download ZIP**.
3. Extraia a pasta, abra o terminal nela e rode:

```bash
npm install
npx expo start
```

---

## 📋 Como operar o app

### 1. Lançar um registro (Orçado vs Realizado)

- No Dashboard, toque em **+ Lançar Orçado vs Realizado**.
- Informe:
  - **Categoria:** Receita ou Custo.
  - **Tipo:** Orçado (planejado) ou Realizado (efetivo).
  - **Mês:** Janeiro a Dezembro.
  - **Ano:** ex. 2026.
  - **Valor:** em reais (R$).
  - **Descrição:** texto livre (ex: Venda de serviços — Cliente X).
- Toque em **Salvar Lançamento**.

### 2. Importar planilha (CSV)

- Toque em **📄 Importar Planilha / PDF**.
- Selecione um arquivo `.csv` com colunas:
  ```
  categoria,tipo,mês,ano,valor,descrição
  receita,realizado,1,2026,15000.00,Venda janeiro
  custo,orçado,1,2026,8000.00,Aluguel janeiro
  ```
- Dica: se tiver um **PDF**, abra-o no Excel/Planilhas Google e exporte como **CSV**, depois importe aqui.

### 3. Visão Trimestral

- Toque em **📊 Visão Trimestral Detalhada**.
- Veja os cartões de Receita, Custo, Lucro e Margem para cada trimestre (Q1 a Q4), com a variação percentual entre realizado e orçado.

### 4. Visão Anual Acumulada

- Toque em **📈 Visão Anual Acumulada**.
- Use os botões **Acumulada** ou **Por Trimestre** para alternar a visualização do ano corrente.
- Acompanhe a evolução mensal da receita realizado no gráfico de linha.

### 5. Alertas de Tendência

- Toque em **⚠️ Alertas de Tendência**.
- O app exibe alertas automáticos como:
  - Receita abaixo de 15% do orçado em um trimestre.
  - Custo acima de 15% do orçado.
  - Prejuízo trimestral.
  - Tendência de queda ou alta na receita realizada.

---

## 📁 Estrutura do projeto

```
finance-app/
├── App.js                # Navegação principal
├── package.json          # Dependências e scripts
├── babel.config.js       # Configuração Babel/Expo
├── README.md             # Este arquivo
├── src/
│   ├── utils/
│   │   ├── storage.js    # Persistência (AsyncStorage) + contexto
│   │   ├── calculations.js # Cálculos financeiros (trimestre, ano, séries)
│   │   └── prediction.js   # Projeção preditiva (regressão linear)
│   ├── components/
│   │   ├── BudgetCard.js   # Cartão orçado vs realizado
│   │   ├── QuarterChart.js # Gráfico de barras por trimestre
│   │   ├── AlertItem.js    # Item de alerta
│   │   └── ToggleViewButton.js # Botão de alternar visão
│   └── screens/
│       ├── DashboardScreen.js
│       ├── EntryScreen.js
│       ├── ImportScreen.js
│       ├── QuarterlyScreen.js
│       ├── AnnualScreen.js
│       └── AlertsScreen.js
└── assets/               # Imagens e ícones (opcional)
```

---

## 🧪 Dados de exemplo (CSV para teste)

Salve como `exemplo.csv` e importe no app:

```csv
categoria,tipo,mês,ano,valor,descrição
receita,orçado,1,2026,20000,Meta janeiro
receita,realizado,1,2026,18500,Venda janeiro
custo,orçado,1,2026,12000,Custos fixos janeiro
custo,realizado,1,2026,13000,Custos fixos janeiro
receita,orçado,2,2026,22000,Meta fevereiro
receita,realizado,2,2026,24000,Venda fevereiro
custo,orçado,2,2026,13000,Custos fixos fevereiro
custo,realizado,2,2026,12500,Custos fixos fevereiro
```

---

## 📄 Licença

MIT — livre para uso e modificação.

---

Desenvolvido com ❤️ usando React Native + Expo.
