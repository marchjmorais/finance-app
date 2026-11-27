export const QUARTERS = {
  1: [1, 2, 3],
  2: [4, 5, 6],
  3: [7, 8, 9],
  4: [10, 11, 12],
};

export function quarterOfMonth(month) {
  if (month <= 3) return 1;
  if (month <= 6) return 2;
  if (month <= 9) return 3;
  return 4;
}

export function filterRecords(records, { year, quarter, category, type }) {
  return records.filter((r) => {
    if (year && r.year !== year) return false;
    if (quarter && quarterOfMonth(r.month) !== quarter) return false;
    if (category && r.category !== category) return false;
    if (type && r.type !== type) return false;
    return true;
  });
}

export function sum(records) {
  return records.reduce((acc, r) => acc + Number(r.value || 0), 0);
}

export function quarterSummary(records, year, quarter) {
  const months = QUARTERS[quarter];
  const recOr = sum(filterRecords(records, { year, category: 'receita', type: 'orçado' }));
  const recRe = sum(filterRecords(records, { year, category: 'receita', type: 'realizado' }));
  const cosOr = sum(filterRecords(records, { year, category: 'custo', type: 'orçado' }));
  const cosRe = sum(filterRecords(records, { year, category: 'custo', type: 'realizado' }));

  const lucroOr = recOr - cosOr;
  const lucroRe = recRe - cosRe;

  const varianciaReceita = recOr === 0 ? 0 : ((recRe - recOr) / recOr) * 100;
  const varianciaCusto = cosOr === 0 ? 0 : ((cosRe - cosOr) / cosOr) * 100;
  const varianciaLucro = lucroOr === 0 ? 0 : ((lucroRe - lucroOr) / Math.abs(lucroOr)) * 100;

  return {
    year,
    quarter,
    receitaOrcado: recOr,
    receitaRealizado: recRe,
    custoOrcado: cosOr,
    custoRealizado: cosRe,
    lucroOrcado: lucroOr,
    lucroRealizado: lucroRe,
    varianciaReceita,
    varianciaCusto,
    varianciaLucro,
    margemOrcado: recOr === 0 ? 0 : (lucroOr / recOr) * 100,
    margemRealizado: recRe === 0 ? 0 : (lucroRe / recRe) * 100,
  };
}

export function annualSummary(records, year) {
  const quarters = [1, 2, 3, 4].map((q) => quarterSummary(records, year, q));
  return {
    year,
    receitaOrcado: sum(quarters.map((q) => q.receitaOrcado)),
    receitaRealizado: sum(quarters.map((q) => q.receitaRealizado)),
    custoOrcado: sum(quarters.map((q) => q.custoOrcado)),
    custoRealizado: sum(quarters.map((q) => q.custoRealizado)),
    lucroOrcado: sum(quarters.map((q) => q.lucroOrcado)),
    lucroRealizado: sum(quarters.map((q) => q.lucroRealizado)),
    quarters,
  };
}

export function monthlySeries(records, year, category, type) {
  const series = [];
  for (let m = 1; m <= 12; m++) {
    const v = sum(filterRecords(records, { year, month: m, category, type }));
    series.push({ month: m, value: v });
  }
  return series;
}
