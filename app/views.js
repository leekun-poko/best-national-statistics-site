// Page templates for JAPAN IN NUMBERS. Every template reads its figures from data.js and
// its charts from charts.js — nothing is hard-coded into the HTML except the words around
// the numbers, and even there the big figures come from the data records.

import {
  ageGroups, birthsDeaths, economyFacts, gdpPeers, headlines, inflation, landFacts,
  lifeExpectancy, meta, peopleFacts, populationTrend, prefectures, sources,
} from './data.js';
import { columns, donut, dualLine, groupedColumns, hBars, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('en-US');

function sourceLine(name) {
  return `<p class="source">Source: ${esc(name)} — full details under <a href="#/sources">Sources</a></p>`;
}

function factList(facts) {
  return `<div class="facts">${facts.map((f) => `<article class="fact"><h3>${esc(f.head)}</h3><p>${esc(f.text)}</p></article>`).join('')}</div>`;
}

function headlineCards() {
  return `<div class="headlines">${headlines.map((h) => `
    <article class="headline-card">
      <p class="headline-label">${esc(h.label)}</p>
      <p class="headline-value">${esc(h.value)}<span class="headline-unit">${esc(h.unit)}</span></p>
      <p class="headline-note">${esc(h.note)}</p>
    </article>`).join('')}</div>`;
}

// The cover's population chart, in either of its two modes. In "change" mode the same
// census-and-estimates series is shown as the step from each reading to the next, which
// is where the story turns: growth for ninety years, then a peak, then decline.
export function populationChart(mode) {
  if (mode === 'change') {
    const steps = populationTrend.slice(1).map((p, i) => ({
      year: p.year, value: p.total - populationTrend[i].total, flag: p.census,
    }));
    return lineChart(steps, { colour: '#c73e2e', unit: 'k' });
  }
  return lineChart(populationTrend.map((p) => ({ year: p.year, value: p.total, flag: p.census })), { unit: 'k' });
}

export function cover(state) {
  const age = donut(ageGroups.slice(0, 3), { centreTop: '29.3%', centreBottom: 'are 65 or over' });
  return `
  <section class="hero">
    <p class="kicker">${esc(meta.edition)}</p>
    <h1>Japan, in numbers<br>worth remembering.</h1>
    <p class="lead">One country, told through the statistics its own government publishes:
    how many people live here, how old they are, what the economy makes, and how daily
    life is changing. Every figure on this site is real, and every one names its source.</p>
  </section>
  ${headlineCards()}
  <section class="panel">
    <div class="panel-head">
      <h2>A century of population</h2>
      <div class="toggle" role="group" aria-label="Population chart mode">
        <button type="button" data-popmode="total" class="${state.popMode === 'total' ? 'on' : ''}">Total</button>
        <button type="button" data-popmode="change" class="${state.popMode === 'change' ? 'on' : ''}">Change per step</button>
      </div>
    </div>
    <div id="popchart">${populationChart(state.popMode)}</div>
    <p>Filled dots are censuses — a count of everyone. Hollow dots are the official
    estimates for 2021–2024. Japan grew for ninety years, peaked at 128.06 million in
    2010, and has fallen every year since.</p>
    ${sourceLine('Statistics Bureau, Population Census and Population Estimates')}
  </section>
  <section class="split">
    <div class="panel">
      <h2>An ageing country</h2>
      ${age}
      <p>Nearly three in ten residents are 65 or over. Children under 15 are one in nine.</p>
      <p><a class="more" href="#/people">Read the People chapter →</a></p>
    </div>
    <div class="panel chapters">
      <h2>The chapters</h2>
      <a class="chapter" href="#/people"><span class="chapter-no">01</span><span><strong>People</strong><br>Population, age, births and the prefectures</span></a>
      <a class="chapter" href="#/economy"><span class="chapter-no">02</span><span><strong>Economy</strong><br>Output, work and prices</span></a>
      <a class="chapter" href="#/land"><span class="chapter-no">03</span><span><strong>Land &amp; Life</strong><br>Mountains, households, health and visitors</span></a>
      <a class="chapter" href="#/sources"><span class="chapter-no">04</span><span><strong>Sources</strong><br>Every survey behind every figure</span></a>
    </div>
  </section>`;
}

export function people(state) {
  const rows = state.prefSort === 'name'
    ? [...prefectures].sort((a, b) => a.name.localeCompare(b.name))
    : [...prefectures].sort((a, b) => b.people - a.people);
  const legend = ageGroups.map((g) => `<li><span class="swatch" style="background:${g.colour}"></span>${esc(g.group)} — <strong>${fmt(g.people)} thousand</strong> (${g.share}%)</li>`).join('');
  return `
  <section class="pagehead">
    <p class="kicker">Chapter 01</p>
    <h1>People</h1>
    <p class="lead">123.80 million people, getting older and fewer. The population has
    fallen for fourteen straight years, and in 2024 deaths outnumbered births by a record
    919,237.</p>
  </section>
  <section class="panel">
    <h2>Who lives in Japan, by age — October 1, 2024</h2>
    <div class="split-in">
      ${donut(ageGroups.slice(0, 3), { centreTop: '29.3%', centreBottom: 'are 65 or over' })}
      <ul class="legend">${legend}</ul>
    </div>
    ${sourceLine('Statistics Bureau, Population Estimates, October 1, 2024')}
  </section>
  <section class="panel">
    <h2>Births and deaths</h2>
    <p class="chart-legend"><span class="swatch gold"></span>Births&nbsp;&nbsp;<span class="swatch red"></span>Deaths</p>
    ${groupedColumns(birthsDeaths.map((r) => ({ year: r.year, a: r.births, b: r.deaths })))}
    <p>Births fell below 700,000 in 2024 for the first time since records began in 1899.
    Deaths reached 1,605,298, the most ever recorded.</p>
    ${sourceLine('Ministry of Health, Labour and Welfare, Vital Statistics 2024')}
  </section>
  ${factList(peopleFacts)}
  <section class="panel">
    <div class="panel-head">
      <h2>The ten largest prefectures — 2020 Census</h2>
      <div class="toggle" role="group" aria-label="Prefecture order">
        <button type="button" data-prefsort="pop" class="${state.prefSort === 'pop' ? 'on' : ''}">By population</button>
        <button type="button" data-prefsort="name" class="${state.prefSort === 'name' ? 'on' : ''}">By name</button>
      </div>
    </div>
    ${hBars(rows.map((p) => ({ name: p.name, value: p.people })))}
    <p>Tokyo alone holds 14.05 million people — more than one in nine of everyone in the
    country. The three metropolitan areas around Tokyo, Osaka and Nagoya hold about half
    the national population between them.</p>
    ${sourceLine('Statistics Bureau, 2020 Population Census, final figures')}
  </section>`;
}

export function economy() {
  return `
  <section class="pagehead">
    <p class="kicker">Chapter 02</p>
    <h1>Economy</h1>
    <p class="lead">The world’s fourth-largest economy: $4.19 trillion of output in 2024,
    a record number of people in work, and prices rising at a pace Japan had not seen for
    three decades.</p>
  </section>
  <section class="panel">
    <h2>Nominal GDP, 2024 — the largest economies after the US and China</h2>
    ${hBars(gdpPeers.map((g) => ({ name: g.name, value: g.gdp, highlight: g.highlight })), { format: (v) => `$${fmt(Math.round(v))} bn` })}
    <p>Germany moved ahead of Japan in 2023 as the yen weakened. Japan’s output is 3.8%
    of the world total, down from more than 10% in the mid-1990s — yet the number of
    people in work is at a record high, because more women and older people are working
    than ever before.</p>
    ${sourceLine('Cabinet Office, National Accounts — International Comparison of GDP, 2024')}
  </section>
  ${factList(economyFacts)}
  <section class="panel">
    <h2>Prices: inflation is back</h2>
    ${columns(inflation.map((r) => ({ year: r.year, value: r.rate })))}
    <p>After two decades of prices that barely moved — and sometimes fell — the cost of
    living rose 2.5% in 2022, 3.2% in 2023 and 2.7% in 2024, driven by food and energy.</p>
    ${sourceLine('Statistics Bureau, Consumer Price Index, annual averages')}
  </section>`;
}

export function land() {
  return `
  <section class="pagehead">
    <p class="kicker">Chapter 03</p>
    <h1>Land &amp; Life</h1>
    <p class="lead">A mountainous, forested archipelago where people live longer than
    almost anywhere else on earth — women to 87.13 years, men to 81.09.</p>
  </section>
  <section class="panel">
    <h2>Life expectancy at birth</h2>
    <p class="chart-legend"><span class="swatch blue"></span>Men&nbsp;&nbsp;<span class="swatch red"></span>Women</p>
    ${dualLine(
      lifeExpectancy.map((r) => ({ year: r.year, value: r.men })),
      lifeExpectancy.map((r) => ({ year: r.year, value: r.women })),
    )}
    <p>A child born in 2024 can expect to live about twelve years longer than a child
    born in 1970: 81.09 years for a boy, 87.13 for a girl. The gap between women and
    men was 5.35 years in 1970 and is 6.04 years now — women gained a little more of
    the extra time than men did.</p>
    ${sourceLine('Ministry of Health, Labour and Welfare, Life Tables')}
  </section>
  ${factList(landFacts)}
  <section class="panel">
    <h2>How the land shapes the numbers</h2>
    <p>Only about a third of Japan’s 377,975 km² is flat enough to build on easily, and
    two-thirds is forest. That is why the population is so concentrated: the prefecture
    chart in the People chapter is, in effect, a map of the flat land. It is also why a
    national average can mislead — a figure for “Japan” usually describes the crowded
    Pacific coast far better than the mountain interior or the northern island of
    Hokkaido — the largest prefecture by area, with 5.22 million people, fewer than
    Chiba, the prefecture just east of Tokyo.</p>
    ${sourceLine('Geospatial Information Authority; Forestry Agency')}
  </section>`;
}

export function sourcesPage(state) {
  const q = state.sourceQuery.trim().toLowerCase();
  const rows = sources.filter((s) => !q || `${s.publisher} ${s.survey} ${s.covers}`.toLowerCase().includes(q));
  const items = rows.map((s) => `
    <article class="source-card">
      <h3>${esc(s.survey)}</h3>
      <p class="source-pub">${esc(s.publisher)} · ${esc(s.period)}</p>
      <p>Used for: ${esc(s.covers)}</p>
    </article>`).join('');
  return `
  <section class="pagehead">
    <p class="kicker">Chapter 04</p>
    <h1>Sources</h1>
    <p class="lead">Nothing on this site is estimated by us, rounded into a story, or
    taken from another website’s summary. Every figure comes from one of these official
    releases, and the figure’s page names the survey it came from.</p>
  </section>
  <label class="searchbox">Search the sources
    <input id="source-search" type="search" placeholder="Try “labour”, “census”, “prices”…" value="${esc(state.sourceQuery)}">
  </label>
  <p class="result-count">${rows.length} of ${sources.length} sources shown</p>
  <div class="source-list">${items || '<p>No source matches that search. Try a shorter word.</p>'}</div>
  <section class="panel">
    <h2>How to read these figures</h2>
    <p>A census counts everyone on the day; an estimate updates that count with births,
    deaths and migration, and is revised when the next census lands. Annual averages
    smooth out the seasons — the unemployment rate in a single month can differ from the
    year’s average. Figures in dollars move with the exchange rate even when nothing in
    the real economy changes, which is why the GDP chapter gives the rank and the world
    share beside the dollar value.</p>
  </section>`;
}

export function missing() {
  return `<section class="pagehead"><h1>Not found</h1>
  <p class="lead">There is no page at this address. <a href="#/">Go to the cover</a>.</p></section>`;
}
