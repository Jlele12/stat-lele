// Hand-rolled SVG chart builders. Every chart returns an <svg> element that
// scales with its container and adds a shared hover tooltip.

const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function tip() {
  let div = document.querySelector('.chart-tip');
  if (!div) {
    div = document.createElement('div');
    div.className = 'chart-tip';
    document.body.appendChild(div);
  }
  return div;
}

function bindTip(svg, targets, format) {
  const div = tip();
  targets.forEach((t) => {
    t.addEventListener('mousemove', (event) => {
      div.innerHTML = format(t.dataset.label, t.dataset.value);
      div.classList.add('show');
      const pad = 14;
      div.style.left = `${Math.min(event.clientX + pad, window.innerWidth - div.offsetWidth - 8)}px`;
      div.style.top = `${event.clientY - div.offsetHeight - 10}px`;
    });
    t.addEventListener('mouseleave', () => div.classList.remove('show'));
  });
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = Math.max(1, Math.pow(10, Math.floor(Math.log10(span / count))));
  const start = Math.ceil(min / step) * step;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += step) ticks.push(Number(v.toFixed(6)));
  return ticks;
}

export function lineChart({ series, labels, colors, height = 260 }) {
  const svg = el('svg', { viewBox: `0 0 640 ${height}`, width: '100%', role: 'img' });
  const padL = 52, padR = 14, padT = 14, padB = 28;
  const w = 640 - padL - padR, h = height - padT - padB;
  const n = labels.length;
  const all = series.flatMap((s) => s.values);
  const min = Math.min(...all), max = Math.max(...all);
  const span = max - min || 1;
  const yMin = min - span * 0.12, yMax = max + span * 0.12;
  const x = (i) => padL + (n === 1 ? w / 2 : (i * w) / (n - 1));
  const y = (v) => padT + h - ((v - yMin) / (yMax - yMin)) * h;

  niceTicks(yMin, yMax, 5).forEach((tick) => {
    svg.append(el('line', { x1: padL, x2: 640 - padR, y1: y(tick), y2: y(tick), class: 'gridline' }));
    const lbl = el('text', { x: padL - 8, y: y(tick) + 4, 'text-anchor': 'end' });
    lbl.textContent = tick.toLocaleString('en-US');
    svg.append(lbl);
  });

  labels.forEach((year, i) => {
    if (i % Math.ceil(n / 8) !== 0 && i !== n - 1) return;
    const lbl = el('text', { x: x(i), y: height - 8, 'text-anchor': 'middle' });
    lbl.textContent = year;
    svg.append(lbl);
  });
  svg.append(el('line', { x1: padL, x2: 640 - padR, y1: padT + h, y2: padT + h, class: 'axisline' }));

  const targets = [];
  series.forEach((s, si) => {
    const path = el('path', {
      d: s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' '),
      class: 'series', stroke: colors[si % colors.length],
    });
    svg.append(path);
    s.values.forEach((v, i) => {
      const dot = el('circle', {
        cx: x(i), cy: y(v), r: 3.5, fill: colors[si % colors.length], class: 'series-dot',
        'data-label': `${s.name} · ${labels[i]}`, 'data-value': v,
      });
      svg.append(dot);
      targets.push(dot);
      const hit = el('circle', { cx: x(i), cy: y(v), r: 11, fill: 'transparent' });
      svg.append(hit);
      targets.push(hit);
    });
  });
  bindTip(svg, targets, (label, value) => `<b>${label}</b><br>${Number(value).toLocaleString('en-US')}`);
  return svg;
}

export function barChart({ items, color = '#4ea8de', unit = '', height = 240 }) {
  const svg = el('svg', { viewBox: `0 0 640 ${height}`, width: '100%', role: 'img' });
  const padL = 150, padR = 46, padT = 12, padB = 24;
  const w = 640 - padL - padR, h = height - padT - padB;
  const max = Math.max(...items.map((it) => it.value)) || 1;
  const rowH = h / items.length;
  const targets = [];
  items.forEach((it, i) => {
    const yC = padT + rowH * i + rowH / 2;
    const label = el('text', { x: padL - 10, y: yC + 4, 'text-anchor': 'end' });
    label.textContent = it.name;
    svg.append(label);
    const bar = el('rect', {
      x: padL, y: padT + rowH * i + rowH * 0.18,
      width: (it.value / max) * w, height: rowH * 0.64,
      rx: 4, fill: color, 'data-label': it.name, 'data-value': it.value,
    });
    svg.append(bar);
    targets.push(bar);
    const val = el('text', { x: padL + (it.value / max) * w + 8, y: yC + 4 });
    val.textContent = `${Number(it.value).toLocaleString('en-US')}${unit}`;
    svg.append(val);
  });
  bindTip(svg, targets, (label, value) => `<b>${label}</b><br>${Number(value).toLocaleString('en-US')}${unit}`);
  return svg;
}

export function donutChart({ items, colors, size = 220 }) {
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, width: '100%', 'max-width': size, role: 'img' });
  const total = items.reduce((sum, it) => sum + it.value, 0) || 1;
  const r = size * 0.34, cx = size / 2, cy = size / 2;
  let angle = -Math.PI / 2;
  const targets = [];
  items.forEach((it, i) => {
    const sweep = (it.value / total) * Math.PI * 2;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    angle += sweep;
    const x2 = cx + r * Math.cos(angle), y2 = cy + r * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    const mid = angle - sweep / 2;
    const lx = cx + r * 0.7 * Math.cos(mid), ly = cy + r * 0.7 * Math.sin(mid);
    const slice = el('path', {
      d: `M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${large} 1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`,
      fill: colors[i % colors.length], stroke: '#0d1220', 'stroke-width': 2,
      'data-label': it.name, 'data-value': it.value,
    });
    svg.append(slice);
    targets.push(slice);
    if (it.value / total > 0.07) {
      const pct = el('text', { x: lx, y: ly + 3, 'text-anchor': 'middle', fill: '#0a0e1a', 'font-weight': 700 });
      pct.textContent = `${Math.round((it.value / total) * 100)}%`;
      svg.append(pct);
    }
  });
  bindTip(svg, targets, (label, value) => `<b>${label}</b><br>${Number(value).toLocaleString('en-US')} (${Math.round((value / total) * 100)}%)`);
  return svg;
}

export function pyramidChart({ rows, height = 340 }) {
  const svg = el('svg', { viewBox: `0 0 640 ${height}`, width: '100%', role: 'img' });
  const padL = 250, padR = 250, padT = 16, padB = 26;
  const w = 640 - padL - padR, h = height - padT - padB;
  const max = Math.max(...rows.flatMap((row) => [row.male, row.female])) || 1;
  const rowH = h / rows.length;
  const targets = [];
  rows.forEach((row, i) => {
    const yC = padT + rowH * i + rowH / 2;
    const band = el('text', { x: 320, y: padT + rowH * i + 10, 'text-anchor': 'middle' });
    band.textContent = row.band;
    svg.append(band);
    const maleW = (row.male / max) * (w / 2);
    const femaleW = (row.female / max) * (w / 2);
    const male = el('rect', {
      x: 320 - maleW, y: padT + rowH * i + rowH * 0.16, width: maleW, height: rowH * 0.68,
      rx: 3, fill: '#4ea8de', 'data-label': `Males ${row.band}`, 'data-value': row.male,
    });
    const female = el('rect', {
      x: 320, y: padT + rowH * i + rowH * 0.16, width: femaleW, height: rowH * 0.68,
      rx: 3, fill: '#ffc857', 'data-label': `Females ${row.band}`, 'data-value': row.female,
    });
    svg.append(male, female);
    targets.push(male, female);
    const mVal = el('text', { x: 320 - maleW - 6, y: yC + 4, 'text-anchor': 'end' });
    mVal.textContent = row.male;
    const fVal = el('text', { x: 320 + femaleW + 6, y: yC + 4 });
    fVal.textContent = row.female;
    svg.append(mVal, fVal);
  });
  svg.append(el('line', { x1: 320, x2: 320, y1: padT, y2: padT + h, class: 'axisline' }));
  const legend = el('text', { x: 320, y: height - 6, 'text-anchor': 'middle' });
  legend.textContent = 'males (thousands, left) · females (thousands, right) · 2025 estimate';
  svg.append(legend);
  bindTip(svg, targets, (label, value) => `<b>${label}</b><br>${Number(value).toLocaleString('en-US')} thousand people`);
  return svg;
}
