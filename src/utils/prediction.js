export function linearRegression(points) {
  // points: [{x, y}]
  const n = points.length;
  if (n === 0) return { slope: 0, intercept: 0 };
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
    sumXY += p.x * p.y;
    sumXX += p.x * p.x;
  }
  const denom = n * sumXX - sumX * sumX;
  const slope = denom === 0 ? 0 : (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
}

export function projectTrend(monthlyValues, monthsAhead) {
  // monthlyValues: [{month, value}] for realized receita
  const points = monthlyValues.filter((v) => v.value > 0).map((v, i) => ({ x: i + 1, y: v.value }));
  const { slope, intercept } = linearRegression(points);
  const lastX = points.length > 0 ? points[points.length - 1].x : 0;
  const projections = [];
  for (let i = 1; i <= monthsAhead; i++) {
    const x = lastX + i;
    projections.push({ month: null, value: Math.max(0, intercept + slope * x) });
  }
  return { slope, intercept, projections };
}

export function trendDirection(monthlyValues) {
  const vals = monthlyValues.filter((v) => v.value > 0).map((v) => v.value);
  if (vals.length < 2) return 'estável';
  const first = vals.slice(0, Math.ceil(vals.length / 2));
  const second = vals.slice(Math.ceil(vals.length / 2));
  const avg1 = first.reduce((a, b) => a + b, 0) / first.length;
  const avg2 = second.reduce((a, b) => a + b, 0) / second.length;
  const pct = avg1 === 0 ? 0 : ((avg2 - avg1) / Math.abs(avg1)) * 100;
  if (pct > 5) return 'alta';
  if (pct < -5) return 'baixa';
  return 'estável';
}
