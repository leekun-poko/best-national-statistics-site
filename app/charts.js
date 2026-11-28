// Charts drawn as inline SVG, generated from the data at render time.
// No library, no canvas, no network: each function returns an SVG string that views.js
// drops into the page. Every chart carries its own axis labels and value labels, because
// the screenshots are judged as pictures — a chart that needs the paragraph beside it to
// make sense would fail as a picture.

const INK = '#17233b';
const FAINT = '#8a8fa3';
const RULE = '#ddd3bd';
const RED = '#c73e2e';
const BLUE = '#24507a';
const GOLD = '#d9a441';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('en-US');

// A single-series line chart with a soft area fill. Points can be flagged (census years
// get a filled dot, estimates a hollow one) and the first/last values are labelled.
export function lineChart(points, { width = 720, height = 300, colour = BLUE, unit = '', labelEvery = 2 } = {}) {
  const pad = { l: 52, r: 16, t: 18, b: 30 };
  const values = points.map((p) => p.value);
  const min = Math.floor(Math.min(...values) * 0.92);
  const max = Math.ceil(Math.max(...values) * 1.03);
  const x = (i) => pad.l + (i / (points.length - 1)) * (width - pad.l - pad.r);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (height - pad.t - pad.b);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${y(min)} L${x(0).toFixed(1)},${y(min)} Z`;
  const grid = [0, 0.5, 1].map((f) => {
    const v = min + f * (max - min);
    return `<line x1="${pad.l}" y1="${y(v)}" x2="${width - pad.r}" y2="${y(v)}" stroke="${RULE}" stroke-width="1"/>` +
      `<text x="${pad.l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${FAINT}">${fmt(Math.round(v))}${esc(unit)}</text>`;
  }).join('');
  const dots = points.map((p, i) => {
    const label = i % labelEvery === 0 || i === points.length - 1
      ? `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${FAINT}">${p.year}</text>` : '';
    const dot = p.flag === false
      ? `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="#faf6ee" stroke="${colour}" stroke-width="2"/>`
      : `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="${colour}"/>`;
    return dot + label;
  }).join('');
  const first = points[0];
  const last = points[points.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" class="chart">` +
    `${grid}<path d="${area}" fill="${colour}" opacity="0.10"/><path d="${line}" fill="none" stroke="${colour}" stroke-width="2.5"/>${dots}` +
    `<text x="${x(0)}" y="${y(first.value) - 10}" font-size="12.5" font-weight="700" fill="${INK}">${fmt(first.value)}${esc(unit)}</text>` +
    `<text x="${x(points.length - 1)}" y="${y(last.value) - 10}" text-anchor="end" font-size="12.5" font-weight="700" fill="${RED}">${fmt(last.value)}${esc(unit)}</text></svg>`;
}

// Two lines on one set of axes (life expectancy, men and women).
export function dualLine(seriesA, seriesB, { width = 720, height = 280 } = {}) {
  const all = [...seriesA, ...seriesB].map((p) => p.value);
  const pad = { l: 40, r: 16, t: 16, b: 28 };
  const min = Math.floor(Math.min(...all) - 2);
  const max = Math.ceil(Math.max(...all) + 1);
  const years = seriesA.map((p) => p.year);
  const x = (i) => pad.l + (i / (years.length - 1)) * (width - pad.l - pad.r);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (height - pad.t - pad.b);
  const draw = (series, colour) => {
    const d = series.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
    const dots = series.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="${colour}"/>`).join('');
    const lastP = series[series.length - 1];
    return `<path d="${d}" fill="none" stroke="${colour}" stroke-width="2.5"/>${dots}` +
      `<text x="${x(series.length - 1)}" y="${y(lastP.value) - 9}" text-anchor="end" font-size="12.5" font-weight="700" fill="${colour}">${lastP.value.toFixed(2)} yrs</text>`;
  };
  const labels = years.map((yr, i) => `<text x="${x(i)}" y="${height - 6}" text-anchor="middle" font-size="11" fill="${FAINT}">${yr}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Life expectancy chart" class="chart">${draw(seriesA, BLUE)}${draw(seriesB, RED)}${labels}</svg>`;
}

// Horizontal bars, longest at the top as given. A row can be highlighted (Japan among its
// peers) and every bar carries its value at the end of the bar.
export function hBars(rows, { width = 720, colour = BLUE, format = fmt } = {}) {
  const rowH = 34;
  const height = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 118;
  const barW = width - labelW - 92;
  const body = rows.map((r, i) => {
    const y0 = i * rowH + 6;
    const w = Math.max(3, (r.value / max) * barW);
    const fill = r.highlight ? RED : colour;
    return `<text x="${labelW - 10}" y="${y0 + 17}" text-anchor="end" font-size="13.5" font-weight="${r.highlight ? '700' : '400'}" fill="${INK}">${esc(r.name)}</text>` +
      `<rect x="${labelW}" y="${y0 + 3}" width="${w.toFixed(1)}" height="19" fill="${fill}" rx="2"/>` +
      `<text x="${labelW + w + 8}" y="${y0 + 17}" font-size="13" font-weight="700" fill="${INK}">${esc(format(r.value))}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">${body}</svg>`;
}

// Grouped columns for two series that belong side by side (births against deaths).
export function groupedColumns(rows, { width = 720, height = 300 } = {}) {
  const pad = { l: 56, r: 12, t: 20, b: 30 };
  const max = Math.ceil(Math.max(...rows.flatMap((r) => [r.a, r.b])) * 1.08);
  const slot = (width - pad.l - pad.r) / rows.length;
  const y = (v) => pad.t + (1 - v / max) * (height - pad.t - pad.b);
  const body = rows.map((r, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const bw = Math.min(34, slot * 0.3);
    return `<rect x="${(cx - bw - 3).toFixed(1)}" y="${y(r.a)}" width="${bw}" height="${(y(0) - y(r.a)).toFixed(1)}" fill="${GOLD}" rx="2"/>` +
      `<rect x="${(cx + 3).toFixed(1)}" y="${y(r.b)}" width="${bw}" height="${(y(0) - y(r.b)).toFixed(1)}" fill="${RED}" rx="2"/>` +
      `<text x="${cx}" y="${y(r.a) - 6}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${fmt(r.a)}</text>` +
      `<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="11.5" fill="${FAINT}">${r.year}</text>`;
  }).join('');
  const grid = [0.5, 1].map((f) => `<line x1="${pad.l}" y1="${y(max * f)}" x2="${width - pad.r}" y2="${y(max * f)}" stroke="${RULE}" stroke-width="1"/>` +
    `<text x="${pad.l - 8}" y="${y(max * f) + 4}" text-anchor="end" font-size="11" fill="${FAINT}">${fmt(Math.round(max * f))}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Births and deaths chart" class="chart">${grid}${body}</svg>`;
}

// Vertical columns for a short annual series (inflation), zero line in the middle range.
export function columns(rows, { width = 720, height = 260 } = {}) {
  const pad = { l: 40, r: 12, t: 22, b: 30 };
  const max = Math.max(...rows.map((r) => r.value), 0) * 1.2;
  const min = Math.min(...rows.map((r) => r.value), 0) * 1.6 - 0.4;
  const slot = (width - pad.l - pad.r) / rows.length;
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (height - pad.t - pad.b);
  const body = rows.map((r, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const bw = Math.min(72, slot * 0.52);
    const top = y(Math.max(r.value, 0));
    const bottom = y(Math.min(r.value, 0));
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top}" width="${bw}" height="${Math.max(2, bottom - top).toFixed(1)}" fill="${r.value < 0 ? BLUE : RED}" rx="2"/>` +
      `<text x="${cx}" y="${top - 7}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">${r.value > 0 ? '+' : ''}${r.value.toFixed(1)}%</text>` +
      `<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="11.5" fill="${FAINT}">${r.year}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Inflation chart" class="chart">` +
    `<line x1="${pad.l}" y1="${y(0)}" x2="${width - pad.r}" y2="${y(0)}" stroke="${INK}" stroke-width="1"/>${body}</svg>`;
}

// A donut for shares that add to (about) 100. Segments are passed with their colours;
// the centre carries the single most important number.
export function donut(segments, { size = 300, centreTop = '', centreBottom = '' } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6;
  const inner = r * 0.62;
  let angle = -Math.PI / 2;
  const paths = segments.map((s) => {
    const sweep = (s.share / 100) * Math.PI * 2;
    const a0 = angle;
    const a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (rad, a) => `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(r, a0)} A${r},${r} 0 ${large} 1 ${p(r, a1)} L${p(inner, a1)} A${inner},${inner} 0 ${large} 0 ${p(inner, a0)} Z" fill="${s.colour}"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Age structure donut" class="chart donut">${paths}` +
    `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="34" font-weight="700" fill="${RED}" font-family="Georgia, serif">${esc(centreTop)}</text>` +
    `<text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="12" fill="${FAINT}">${esc(centreBottom)}</text></svg>`;
}
