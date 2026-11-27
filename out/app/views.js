// View builders: one render function per route, each returning DOM content
// assembled from the data module and the chart builders.

import {
  COUNTRY, SERIES, YEARS, PYRAMID, ECONOMY, WELLBEING, REGIONS,
  HIGHLIGHTS_2025, NEWS,
} from './data.js';
import { fmtNum, fmtPct, fmtVmk, fmtChange, yearSlice } from './format.js';
import { lineChart, barChart, donutChart, pyramidChart } from './charts.js';

const PALETTE = ['#4ea8de', '#ffc857', '#55d6a4', '#f2727c', '#b48be9', '#7fd1e0'];

function panel(title, sub, node, extraClass = '') {
  const section = document.createElement('section');
  section.className = `panel ${extraClass}`;
  const h = document.createElement('h3');
  h.textContent = title;
  const p = document.createElement('p');
  p.className = 'sub';
  p.textContent = sub;
  section.append(h, p, node);
  return section;
}

function card(label, value, deltaHtml) {
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `<div class="k">${label}</div><div class="v">${value}</div><div class="d">${deltaHtml ?? ''}</div>`;
  return div;
}

function legend(items) {
  const div = document.createElement('div');
  div.className = 'legend';
  div.innerHTML = items
    .map((it) => `<span><span class="sw" style="background:${it.color}"></span>${it.name}</span>`)
    .join('');
  return div;
}

export function overviewView() {
  const wrap = document.createElement('div');
  wrap.append(Object.assign(document.createElement('h2'), { className: 'page-title', textContent: 'Overview of Veridia' }));
  const intro = document.createElement('p');
  intro.className = 'page-intro';
  intro.textContent = `${COUNTRY.name} in brief: capital ${COUNTRY.capital}, area ${fmtNum(COUNTRY.area_km2)} km², national currency ${COUNTRY.currency}. The headline indicators below come from the 2025 final estimates.`;
  wrap.append(intro);

  const cards = document.createElement('div');
  cards.className = 'cards';
  const y = YEARS.length - 1;
  cards.append(
    card('Population 2025', `${fmtNum(HIGHLIGHTS_2025.population, 2)}M`, fmtChange(SERIES.population_millions[y], SERIES.population_millions[y - 1])),
    card('GDP per capita', fmtVmk(HIGHLIGHTS_2025.gdp_per_capita), fmtChange(SERIES.gdp_per_capita_vmk[y], SERIES.gdp_per_capita_vmk[y - 1])),
    card('Inflation', fmtPct(HIGHLIGHTS_2025.inflation), '▼ 0.5 pp vs 2024'),
    card('Unemployment', fmtPct(HIGHLIGHTS_2025.unemployment), '▼ 0.6 pp vs 2024'),
    card('Life expectancy', `${fmtNum(HIGHLIGHTS_2025.life_expectancy, 1)} yrs`, fmtChange(HIGHLIGHTS_2025.life_expectancy, SERIES.life_expectancy[y - 1])),
    card('Median age', `${fmtNum(HIGHLIGHTS_2025.median_age, 1)} yrs`, '2025 estimate'),
    card('Urban share', fmtPct(HIGHLIGHTS_2025.urban_share_pct), 'share of residents in cities'),
    card('GDP growth', `+${fmtNum(HIGHLIGHTS_2025.gdp_growth_pct, 1)}%`, 'real, year on year'),
  );
  wrap.append(cards);

  const [gdpSeries, popSeries] = [
    yearSlice(YEARS, SERIES.gdp_per_capita_vmk, 2010, 2025),
    yearSlice(YEARS, SERIES.population_millions, 2010, 2025),
  ];
  wrap.append(
    panel('GDP per capita, 2010–2025 (VMK, current prices)', 'Hover any point for the exact figure.',
      lineChart({ series: [{ name: 'GDP per capita', values: gdpSeries.values }], labels: gdpSeries.years, colors: ['#4ea8de'] })),
    panel('Population, 2010–2025 (millions)', 'Annual final estimates from the population register.',
      lineChart({ series: [{ name: 'Population', values: popSeries.values }], labels: popSeries.years, colors: ['#ffc857'] })),
  );

  const news = document.createElement('section');
  news.className = 'panel';
  news.innerHTML = '<h3>Latest releases</h3><p class="sub">What the office has published this quarter.</p>';
  NEWS.forEach((item) => {
    const div = document.createElement('div');
    div.innerHTML = `<strong>${item.date}</strong> — <strong>${item.title}</strong><br>${item.body}`;
    div.style.marginBottom = '10px';
    news.append(div);
  });
  wrap.append(news);
  return wrap;
}

export function populationView() {
  const wrap = document.createElement('div');
  wrap.append(Object.assign(document.createElement('h2'), { className: 'page-title', textContent: 'Population' }));
  const intro = document.createElement('p');
  intro.className = 'page-intro';
  intro.textContent = 'Structure and movement of the national population: age composition, births, deaths and natural change, 2010–2025.';
  wrap.append(intro);
  wrap.append(panel('Age structure, 2025 estimate (thousands)', 'Hover a bar for the exact count in each five-year band.', pyramidChart({ rows: PYRAMID })));

  const [births, deaths] = [
    { name: 'Births', values: SERIES.births_thousands },
    { name: 'Deaths', values: SERIES.deaths_thousands },
  ];
  wrap.append(panel('Births and deaths, 2010–2025 (thousands)', 'Natural change stayed positive in every year of the series.',
    lineChart({ series: [births, deaths], labels: YEARS, colors: ['#55d6a4', '#f2727c'], height: 280 }),
    legend([{ name: 'Births', color: '#55d6a4' }, { name: 'Deaths', color: '#f2727c' }])));

  const last = YEARS.length - 1;
  const natural = (SERIES.births_thousands[last] - SERIES.deaths_thousands[last]).toFixed(1);
  wrap.append(panel('Natural change in 2025', 'Births minus deaths over the year.', Object.assign(document.createElement('div'), {
    innerHTML: `<div class="notice">In 2025 Veridia recorded <strong>${fmtNum(SERIES.births_thousands[last], 1)} thousand births</strong> and <strong>${fmtNum(SERIES.deaths_thousands[last], 1)} thousand deaths</strong> — a natural increase of <strong>${natural} thousand people</strong>.</div>`,
  })));
  return wrap;
}

export function economyView() {
  const wrap = document.createElement('div');
  wrap.append(Object.assign(document.createElement('h2'), { className: 'page-title', textContent: 'Economy' }));
  const intro = document.createElement('p');
  intro.className = 'page-intro';
  intro.textContent = 'Prices, the labour market and foreign trade. Monetary figures are in veridian marks (VMK), current prices unless noted.';
  wrap.append(intro);

  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.innerHTML = '<label for="from-year">From year</label> <select id="from-year"></select> <label for="to-year">to</label> <select id="to-year"></select>';
  wrap.append(controls);

  const chartBox = panel('Consumer price inflation, % (select a year range)', 'The 2022 peak reflects the imported energy shock; disinflation followed through 2025.', document.createElement('div'));
  wrap.append(chartBox);

  const fromSel = controls.querySelector('#from-year');
  const toSel = controls.querySelector('#to-year');
  YEARS.forEach((year) => {
    fromSel.append(new Option(year, year));
    toSel.append(new Option(year, year));
  });
  fromSel.value = '2010';
  toSel.value = '2025';

  function drawInflation() {
    const from = Number(fromSel.value);
    const to = Number(toSel.value);
    if (from > to) { toSel.value = fromSel.value; }
    const end = Number(toSel.value);
    const slice = yearSlice(YEARS, SERIES.inflation_pct, from, end);
    chartBox.querySelector('div:not(.sub):not(h3)').replaceChildren(
      lineChart({ series: [{ name: 'Inflation', values: slice.values }], labels: slice.years, colors: ['#f2727c'] }),
    );
  }
  fromSel.addEventListener('change', drawInflation);
  toSel.addEventListener('change', drawInflation);
  drawInflation();

  const sectors = ECONOMY.sectors.map((s) => ({ name: s.name, value: s.share }));
  wrap.append(
    panel('Gross value added by sector, 2025 (% of total)', 'Services remain the largest part of the economy.',
      donutChart({ items: sectors, colors: PALETTE })),
    panel('Unemployment rate, 2010–2025 (%)', 'The 2020–2022 rise mirrors the trade shock; the rate has fallen since.',
      lineChart({ series: [{ name: 'Unemployment', values: SERIES.unemployment_pct }], labels: YEARS, colors: ['#4ea8de'] })),
  );

  const trade = YEARS.map((year, i) => ({ name: year, value: Number((SERIES.exports_b_vmk[i] - SERIES.imports_b_vmk[i]).toFixed(2)) }));
  wrap.append(panel('Trade balance, 2010–2025 (VMK billion, exports minus imports)', 'Every year of the series ran a surplus.',
    barChart({ items: trade, color: '#55d6a4', unit: ' bn' })));
  wrap.append(
    panel('Main export destinations, 2025 (% of goods exports)', 'Share by partner bloc.',
      barChart({ items: ECONOMY.trade_partners.map((p) => ({ name: p.name, value: p.share })), color: '#b48be9', unit: '%' })),
  );
  return wrap;
}

export function wellbeingView() {
  const wrap = document.createElement('div');
  wrap.append(Object.assign(document.createElement('h2'), { className: 'page-title', textContent: 'Education & Health' }));
  const intro = document.createElement('p');
  intro.className = 'page-intro';
  intro.textContent = 'How the country learns and lives: schooling, staffing and the health outcomes tracked in the administrative registers.';
  wrap.append(intro);

  const cards = document.createElement('div');
  cards.className = 'cards';
  cards.append(
    card('Literacy rate', fmtPct(WELLBEING.literacy_pct), 'adults 15+, 2025'),
    card('Tertiary enrolment', fmtPct(WELLBEING.tertiary_enrolment_pct), 'of the 20–24 cohort'),
    card('Pupils per teacher', fmtNum(WELLBEING.pupils_per_teacher, 1), 'primary schools'),
    card('Physicians', `${fmtNum(WELLBEING.physicians_per_1000, 1)} per 1,000`, 'practising, 2025'),
    card('Hospital beds', `${fmtNum(WELLBEING.hospital_beds_per_1000, 1)} per 1,000`, 'all specialities'),
    card('Infant mortality', `${fmtNum(WELLBEING.infant_mortality_per_1000, 1)} per 1,000`, 'live births, 2025'),
    card('Vaccination coverage', fmtPct(WELLBEING.vaccination_coverage_pct), 'childhood schedule'),
    card('University places', `${fmtNum(WELLBEING.university_places_thousands)}k`, 'funded seats, 2025'),
  );
  wrap.append(cards);

  wrap.append(
    panel('Tertiary enrolment rate, 2020–2025 (%)', 'Share of the 20–24 cohort enrolled in degree programmes.',
      lineChart({ series: [{ name: 'Tertiary enrolment', values: WELLBEING.tertiary_series }], labels: WELLBEING.years, colors: ['#b48be9'] })),
    panel('Practising physicians, 2020–2025 (per 1,000 people)', 'Growth slowed in 2025 as retirements caught up with new licences.',
      lineChart({ series: [{ name: 'Physicians', values: WELLBEING.physicians_series }], labels: WELLBEING.years, colors: ['#55d6a4'] })),
  );

  wrap.append(panel('Life expectancy, 2010–2025 (years at birth)', 'The 2020–2021 dip is visible; the series has since passed its old peak.',
    lineChart({ series: [{ name: 'Life expectancy', values: SERIES.life_expectancy }], labels: YEARS, colors: ['#4ea8de'], height: 260 })));
  return wrap;
}

export function regionsView() {
  const wrap = document.createElement('div');
  wrap.append(Object.assign(document.createElement('h2'), { className: 'page-title', textContent: 'Provinces' }));
  const intro = document.createElement('p');
  intro.className = 'page-intro';
  intro.textContent = 'All eight provinces compared. Click a column heading to sort the table; the chart tracks the selected indicator.';
  wrap.append(intro);

  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.innerHTML = '<label for="region-metric">Chart shows</label> <select id="region-metric"></select>';
  wrap.append(controls);

  const metrics = [
    { key: 'population_thousands', label: 'Population (thousands)', unit: 'k' },
    { key: 'median_income_vmk', label: 'Median income (VMK)', unit: '' },
    { key: 'unemployment_pct', label: 'Unemployment (%)', unit: '%' },
    { key: 'hospitals', label: 'Hospitals', unit: '' },
  ];
  const metricSel = controls.querySelector('#region-metric');
  metrics.forEach((m) => metricSel.append(new Option(m.label, m.key)));
  const chartPanel = panel('Population by province (thousands)', 'Click a bar tip for the exact value.', document.createElement('div'));
  wrap.append(chartPanel);

  function drawRegions() {
    const metric = metrics.find((m) => m.key === metricSel.value) ?? metrics[0];
    chartPanel.querySelector('div:not(.sub):not(h3)').replaceChildren(
      barChart({
        items: REGIONS.map((r) => ({ name: r.name, value: r[metric.key] })),
        color: '#4ea8de', unit: metric.unit, height: 300,
      }),
    );
    chartPanel.querySelector('.sub').textContent = `${metric.label} — click a bar tip for the exact value.`;
  }
  metricSel.addEventListener('change', drawRegions);
  drawRegions();

  const tablePanel = panel('Province indicators, 2025', 'Click any heading to sort.', document.createElement('div'));
  const table = document.createElement('table');
  table.className = 'data';
  const cols = [
    { key: 'name', label: 'Province', fmt: (r) => r.name, numeric: false },
    { key: 'population_thousands', label: 'Population (k)', fmt: (r) => fmtNum(r.population_thousands), numeric: true },
    { key: 'unemployment_pct', label: 'Unemployment', fmt: (r) => fmtPct(r.unemployment_pct), numeric: true },
    { key: 'median_income_vmk', label: 'Median income (VMK)', fmt: (r) => fmtNum(r.median_income_vmk), numeric: true },
    { key: 'hospitals', label: 'Hospitals', fmt: (r) => String(r.hospitals), numeric: true },
  ];
  let sortKey = 'population_thousands';
  let asc = false;
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  cols.forEach((col) => {
    const th = document.createElement('th');
    th.textContent = col.label;
    th.addEventListener('click', () => {
      if (sortKey === col.key) asc = !asc; else { sortKey = col.key; asc = col.key === 'name'; }
      drawTable();
    });
    headRow.append(th);
  });
  thead.append(headRow);
  const tbody = document.createElement('tbody');
  table.append(thead, tbody);

  function drawTable() {
    const rows = [...REGIONS].sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
      return asc ? cmp : -cmp;
    });
    tbody.replaceChildren(...rows.map((row) => {
      const tr = document.createElement('tr');
      cols.forEach((col) => {
        const td = document.createElement('td');
        if (col.numeric) td.className = 'num';
        td.textContent = col.fmt(row);
        tr.append(td);
      });
      return tr;
    }));
    [...headRow.children].forEach((th, i) => {
      th.classList.toggle('sorted', cols[i].key === sortKey);
      th.classList.toggle('asc', cols[i].key === sortKey && asc);
    });
  }
  drawTable();
  tablePanel.append(table);
  wrap.append(tablePanel);
  return wrap;
}
