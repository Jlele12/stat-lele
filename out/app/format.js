// Formatting helpers shared by every view.

export function fmtNum(value, digits = 0) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function fmtMillions(value_millions) {
  return `${fmtNum(value_millions, 2)} million`;
}

export function fmtPct(value, digits = 1) {
  return `${fmtNum(value, digits)}%`;
}

export function fmtVmk(value) {
  return `VMK ${fmtNum(value)}`;
}

export function fmtChange(current, previous) {
  const delta = current - previous;
  const pct = previous === 0 ? 0 : (delta / previous) * 100;
  const arrow = delta > 0 ? '▲' : delta < 0 ? '▼' : '—';
  const cls = delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  const sign = delta > 0 ? '+' : '';
  return `<span class="${cls}">${arrow} ${sign}${fmtNum(pct, 2)}% vs prior year</span>`;
}

export function yearSlice(years, series, from, to) {
  const out = { years: [], values: [] };
  years.forEach((year, i) => {
    if (year >= from && year <= to) {
      out.years.push(year);
      out.values.push(series[i]);
    }
  });
  return out;
}
