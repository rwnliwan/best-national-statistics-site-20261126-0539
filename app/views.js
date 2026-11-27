// views.js — one render function per page. The router in main.js calls
// render(route) and drops the returned HTML into #app, then runs bind()
// for the page's interactive controls.

import { YEARS, USA, PEERS, SOURCES, STATES, last, changePct } from "./data.js";
import { lineChart, barChart, agePyramid } from "./charts.js";
import { statesTable, bindStatesTable } from "./states.js";

function kpi(label, value, note) {
  return `<div class="kpi"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p><p class="kpi-note">${note}</p></div>`;
}

function srcLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function fmtInt(n) {
  return Math.round(n).toLocaleString("en-US");
}

function fmtMoney(n) {
  return "$" + (n / 1e12).toFixed(2) + " trillion";
}

function fmtMoneyShort(n) {
  return "$" + (n / 1e12).toFixed(1) + "T";
}

function pageHead(title, intro) {
  return `<h1>${title}</h1><p class="lede">${intro}</p>`;
}

function overview() {
  const pop = last(USA.population);
  const gdp = last(USA.gdp);
  const life = last(USA.lifeExpectancy);
  const unemp = last(USA.unemployment);
  return pageHead("The United States, in official figures",
    "StatUSA gathers the United States' headline statistics from the World Bank's World Development Indicators and the U.S. Census Bureau — every figure below carries its source and its year.") +
    `<section class="kpis">` +
    kpi("Population", fmtInt(pop), "2024 · World Bank WDI, SP.POP.TOTL") +
    kpi("GDP", fmtMoney(gdp), "2024 · World Bank WDI, NY.GDP.MKTP.CD") +
    kpi("GDP per capita", "$" + fmtInt(last(USA.gdpPerCapita)), "2024 · World Bank WDI, NY.GDP.PCAP.CD") +
    kpi("Life expectancy", life.toFixed(2) + " years", "2024 · World Bank WDI, SP.DYN.LE00.IN") +
    kpi("Unemployment", unemp.toFixed(2) + "%", "2024 · World Bank WDI, ILO modelled") +
    kpi("Inflation", last(USA.inflation).toFixed(2) + "%", "2024 · World Bank WDI, FP.CPI.TOTL.ZG") +
    `</section>` +
    `<section class="card"><h2>Population, 2015–2024</h2>` +
    lineChart(USA.population, YEARS, (v) => (v / 1e6).toFixed(0) + "M") +
    `<p>Population grew ${changePct(USA.population).toFixed(1)}% over the decade, from ${fmtInt(USA.population[0])} in 2015 to ${fmtInt(pop)} in 2024.</p>` +
    srcLine("World Bank, World Development Indicators, indicator SP.POP.TOTL, 2015–2024.") + `</section>` +
    `<section class="card"><h2>Explore the numbers</h2><ul class="explore">` +
    `<li><a href="#/population">Population</a> — ten-year trend and the age pyramid.</li>` +
    `<li><a href="#/economy">Economy</a> — GDP, GDP per capita and growth.</li>` +
    `<li><a href="#/work">Work &amp; prices</a> — unemployment and inflation, including 2020.</li>` +
    `<li><a href="#/health">Health &amp; connectivity</a> — life expectancy, infant deaths, internet use.</li>` +
    `<li><a href="#/states">States</a> — all 50 states plus DC and Puerto Rico, sortable and searchable.</li>` +
    `<li><a href="#/compare">Compare</a> — the United States against China, India, Japan, Germany and the United Kingdom.</li>` +
    `</ul></section>` +
    `<section class="card"><h2>What changed most, 2015–2024</h2><ul class="facts">` +
    `<li>Internet use rose from 74.55% to 94.69% of the population.</li>` +
    `<li>The share aged 65 and over rose from 14.31% to 17.93%; the share aged 0–14 fell from 19.19% to 17.32%.</li>` +
    `<li>Unemployment spiked to 8.06% in 2020, then fell back to 4.02% by 2024.</li>` +
    `<li>Inflation peaked at 8.00% in 2022, then eased to 2.95% in 2024.</li>` +
    `<li>The number of infant deaths fell from 22,917 in 2015 to 20,024 in 2024.</li>` +
    `</ul>` + srcLine("World Bank, World Development Indicators, 2015–2024.") + `</section>`;
}

function population() {
  return pageHead("Population",
    "How many people live in the United States, how fast that number grows, and how the age mix is shifting.") +
    `<section class="kpis">` +
    kpi("Population, 2024", fmtInt(last(USA.population)), "World Bank WDI, SP.POP.TOTL") +
    kpi("Change since 2015", "+" + changePct(USA.population).toFixed(1) + "%", "2015: " + fmtInt(USA.population[0])) +
    kpi("Density, 2024", last(USA.density).toFixed(2) + " / km²", "World Bank WDI, EN.POP.DNST") +
    kpi("Urban, 2024", last(USA.urban).toFixed(2) + "%", "World Bank WDI, SP.URB.TOTL.IN.ZS") +
    `</section>` +
    `<section class="card"><h2>Population, 2015–2024</h2>` +
    lineChart(USA.population, YEARS, (v) => (v / 1e6).toFixed(0) + "M") +
    srcLine("World Bank, World Development Indicators, SP.POP.TOTL.") + `</section>` +
    `<section class="card"><h2>Age structure, 2024</h2>` +
    agePyramid([
      { name: "Ages 0–14", value: last(USA.age0to14), cls: "young" },
      { name: "Ages 15–64", value: last(USA.age15to64), cls: "work" },
      { name: "Ages 65+", value: last(USA.age65plus), cls: "old" },
    ]) +
    `<p>The working-age share is shrinking and the 65-and-over share is growing: 65+ rose from 14.31% in 2015 to 17.93% in 2024, while ages 0–14 fell from 19.19% to 17.32%.</p>` +
    srcLine("World Bank, World Development Indicators, SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS, 2024.") + `</section>` +
    `<section class="card"><h2>Where people live</h2><p>California is the largest state at 39,355,309 people (July 1, 2025 estimate); Wyoming is the smallest at 588,753. See the full ranking on the <a href="#/states">States</a> page.</p></section>`;
}

function economy() {
  return pageHead("Economy",
    "The size of the American economy, what it produces per person, and how fast it grows — including the 2020 contraction and the 2021 rebound.") +
    `<section class="kpis">` +
    kpi("GDP, 2024", fmtMoney(last(USA.gdp)), "World Bank WDI, NY.GDP.MKTP.CD") +
    kpi("GDP per capita, 2024", "$" + fmtInt(last(USA.gdpPerCapita)), "World Bank WDI, NY.GDP.PCAP.CD") +
    kpi("GDP growth, 2024", last(USA.gdpGrowth).toFixed(2) + "%", "World Bank WDI, NY.GDP.MKTP.KD.ZG") +
    kpi("GDP growth, 2020", "-2.08%", "World Bank WDI, NY.GDP.MKTP.KD.ZG") +
    `</section>` +
    `<section class="card"><h2>GDP (current US$), 2015–2024</h2>` +
    lineChart(USA.gdp, YEARS, (v) => "$" + (v / 1e12).toFixed(0) + "T") +
    srcLine("World Bank, World Development Indicators, NY.GDP.MKTP.CD.") + `</section>` +
    `<section class="card"><h2>GDP per capita (current US$), 2015–2024</h2>` +
    lineChart(USA.gdpPerCapita, YEARS, (v) => "$" + fmtInt(v)) +
    `<p>GDP per person rose from $56,849 in 2015 to $86,170 in 2024 — up 51.6% in current dollars.</p>` +
    srcLine("World Bank, World Development Indicators, NY.GDP.PCAP.CD.") + `</section>` +
    `<section class="card"><h2>GDP growth (annual %), 2015–2024</h2>` +
    lineChart(USA.gdpGrowth, YEARS, (v) => v.toFixed(1) + "%") +
    `<p>Growth was 2.95% in 2015, fell to −2.08% in 2020, rebounded to 6.15% in 2021, and settled at 2.79% in 2024.</p>` +
    srcLine("World Bank, World Development Indicators, NY.GDP.MKTP.KD.ZG.") + `</section>`;
}

function work() {
  return pageHead("Work & prices",
    "Jobs and the cost of living: unemployment through the 2020 spike and recovery, and inflation through the 2022 peak.") +
    `<section class="kpis">` +
    kpi("Unemployment, 2024", last(USA.unemployment).toFixed(2) + "%", "ILO modelled · World Bank WDI") +
    kpi("Unemployment, 2020", "8.06%", "Peak of the decade · World Bank WDI") +
    kpi("Inflation, 2024", last(USA.inflation).toFixed(2) + "%", "Consumer prices · World Bank WDI") +
    kpi("Inflation, 2022", "8.00%", "Peak of the decade · World Bank WDI") +
    `</section>` +
    `<section class="card"><h2>Unemployment (% of labour force), 2015–2024</h2>` +
    lineChart(USA.unemployment, YEARS, (v) => v.toFixed(1) + "%") +
    `<p>Unemployment fell steadily from 5.28% in 2015 to 3.67% in 2019, jumped to 8.06% in 2020, and returned to 4.02% by 2024.</p>` +
    srcLine("World Bank, World Development Indicators, SL.UEM.TOTL.ZS (ILO modelled).") + `</section>` +
    `<section class="card"><h2>Inflation, consumer prices (annual %), 2015–2024</h2>` +
    lineChart(USA.inflation, YEARS, (v) => v.toFixed(1) + "%") +
    `<p>Inflation was near zero in 2015 (0.12%), climbed to 8.00% in 2022, then eased for two years to 2.95% in 2024.</p>` +
    srcLine("World Bank, World Development Indicators, FP.CPI.TOTL.ZG.") + `</section>`;
}

function health() {
  return pageHead("Health & connectivity",
    "How long Americans live, how many infants die each year, and how connected the country has become.") +
    `<section class="kpis">` +
    kpi("Life expectancy, 2024", last(USA.lifeExpectancy).toFixed(2) + " years", "World Bank WDI, SP.DYN.LE00.IN") +
    kpi("Life expectancy, 2021", "76.33 years", "Lowest of the decade · World Bank WDI") +
    kpi("Infant deaths, 2024", fmtInt(last(USA.infantDeaths)), "A count, not a rate · World Bank WDI") +
    kpi("Internet users, 2024", last(USA.internet).toFixed(2) + "%", "World Bank WDI, IT.NET.USER.ZS") +
    `</section>` +
    `<section class="card"><h2>Life expectancy at birth (years), 2015–2024</h2>` +
    lineChart(USA.lifeExpectancy, YEARS, (v) => v.toFixed(1)) +
    `<p>Life expectancy was 78.69 years in 2015, fell to 76.33 in 2021, and recovered to 78.89 by 2024 — above its 2015 level.</p>` +
    srcLine("World Bank, World Development Indicators, SP.DYN.LE00.IN.") + `</section>` +
    `<section class="card"><h2>Number of infant deaths, 2015–2024</h2>` +
    lineChart(USA.infantDeaths, YEARS, (v) => fmtInt(v)) +
    `<p>This is a count of deaths, not a rate: 22,917 infant deaths in 2015 fell to 20,024 in 2024, a 12.6% drop.</p>` +
    srcLine("World Bank, World Development Indicators, SH.DTH.IMRT.") + `</section>` +
    `<section class="card"><h2>Individuals using the Internet (% of population), 2015–2024</h2>` +
    lineChart(USA.internet, YEARS, (v) => v.toFixed(0) + "%") +
    `<p>Internet use climbed from 74.55% in 2015 to 94.69% in 2024 — nearly nineteen in twenty Americans.</p>` +
    srcLine("World Bank, World Development Indicators, IT.NET.USER.ZS.") + `</section>`;
}

function states() {
  const total = STATES.reduce((s, r) => s + r[1], 0);
  return pageHead("States",
    "Every state, the District of Columbia and Puerto Rico. Populations are the Census Bureau's July 1, 2025 estimates beside the April 1, 2020 Census count — search or sort to explore.") +
    `<section class="kpis">` +
    kpi("States + DC + PR", "52 rows", "50 states, 1 district, 1 territory") +
    kpi("Largest: California", fmtInt(STATES[0][1]), "July 1, 2025 estimate") +
    kpi("Smallest: Wyoming", fmtInt(STATES[49][1]), "July 1, 2025 estimate") +
    kpi("Combined population", fmtInt(total), "Sum of all 52 rows, July 1, 2025") +
    `</section>` +
    `<section class="card"><h2>Population by state</h2>` + statesTable() + `</section>`;
}

function compare() {
  const byPop = PEERS.slice().sort((a, b) => b.pop - a.pop);
  const byGdp = PEERS.slice().sort((a, b) => b.gdp - a.gdp);
  const byCap = PEERS.slice().sort((a, b) => b.gdpPerCapita - a.gdpPerCapita);
  const byLife = PEERS.slice().sort((a, b) => b.life - a.life);
  function table(rows, cols) {
    const head = cols.map((c) => `<th>${c[0]}</th>`).join("");
    const body = rows.map((r) => `<tr>${cols.map((c) => `<td class="${c[2] || ""}">${c[1](r)}</td>`).join("")}</tr>`).join("");
    return `<div class="tablescroll"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  return pageHead("Compare",
    "The United States against five peers — China, India, Japan, Germany and the United Kingdom — all figures for 2024 from the World Bank's World Development Indicators.") +
    `<section class="card"><h2>Population, 2024</h2>` +
    barChart(byPop.map((p) => ({ name: p.name, value: p.pop, usa: p.name === "United States" })), (v) => (v / 1e9).toFixed(2) + "B") +
    table(byPop, [["Country", (r) => r.name, ""], ["Population", (r) => fmtInt(r.pop), "num"], ["Rank", (r) => String(byPop.indexOf(r) + 1), "num"]]) +
    `<p>India (1.45 billion) and China (1.41 billion) are each more than four times the United States (340 million).</p></section>` +
    `<section class="card"><h2>GDP (current US$), 2024</h2>` +
    barChart(byGdp.map((p) => ({ name: p.name, value: p.gdp, usa: p.name === "United States" })), fmtMoneyShort) +
    table(byGdp, [["Country", (r) => r.name, ""], ["GDP", (r) => fmtMoney(r.gdp), "num"]]) +
    `<p>The United States' $29.30 trillion economy is about 1.6 times China's $18.73 trillion.</p></section>` +
    `<section class="card"><h2>GDP per capita (current US$), 2024</h2>` +
    barChart(byCap.map((p) => ({ name: p.name, value: p.gdpPerCapita, usa: p.name === "United States" })), (v) => "$" + fmtInt(v)) +
    table(byCap, [["Country", (r) => r.name, ""], ["GDP per capita", (r) => "$" + fmtInt(r.gdpPerCapita), "num"]]) +
    `<p>At $86,170 per person, the United States leads the group — ahead of Germany ($56,104) and the United Kingdom ($53,341).</p></section>` +
    `<section class="card"><h2>Life expectancy (years) and unemployment (%), 2024</h2>` +
    table(byLife, [["Country", (r) => r.name, ""], ["Life expectancy", (r) => r.life.toFixed(2) + " years", "num"], ["Unemployment", (r) => r.unemployment.toFixed(2) + "%", "num"]]) +
    `<p>Japan lives longest at 84.04 years; the United States, at 78.89, sits between China (78.02) and Germany (80.79). Japan also has the lowest unemployment in the group at 2.50%.</p>` +
    srcLine("World Bank, World Development Indicators, 2024: SP.POP.TOTL, NY.GDP.MKTP.CD, NY.GDP.PCAP.CD, SP.DYN.LE00.IN, SL.UEM.TOTL.ZS.") + `</section>`;
}

function sources() {
  const rows = SOURCES.map((s) => `<tr><td>${s[0]}</td><td>${s[1]}</td><td class="num">${s[2]}</td><td>${s[3]}</td><td>${s[4]}</td></tr>`).join("");
  return pageHead("Sources",
    "Every figure on this site, traced to its indicator, value, year and publisher. All World Bank figures are for the United States in 2024 unless the page says otherwise; state figures are from the U.S. Census Bureau.") +
    `<section class="card"><h2>Indicator catalogue — values for 2024</h2>` +
    `<div class="tablescroll"><table><thead><tr><th>Indicator code</th><th>Indicator</th><th>Value, 2024</th><th>Unit</th><th>Publisher</th></tr></thead><tbody>${rows}</tbody></table></div></section>` +
    `<section class="card"><h2>How the figures were gathered</h2><ul class="facts">` +
    `<li>National series (2015–2024) come from the World Bank's World Development Indicators, fetched from the World Bank API in November 2026.</li>` +
    `<li>State populations come from the U.S. Census Bureau: July 1, 2025 population estimates and the April 1, 2020 Census count.</li>` +
    `<li>Peer figures (China, India, Japan, Germany, United Kingdom) are the same World Bank indicators for 2024.</li>` +
    `<li>Nothing on this site is estimated by StatUSA. Where a series ends early or a figure is a count rather than a rate, the page says so.</li>` +
    `</ul></section>` +
    `<section class="card"><h2>About StatUSA</h2><p>StatUSA is an independent statistics portal. It is not affiliated with the World Bank or the U.S. Census Bureau; it republishes their public figures with attribution. Figures are shown as published — rounded for display, never re-estimated.</p></section>`;
}

const PAGES = {
  "/": overview,
  "/population": population,
  "/economy": economy,
  "/work": work,
  "/health": health,
  "/states": states,
  "/compare": compare,
  "/sources": sources,
};

export function render(route) {
  const fn = PAGES[route] || overview;
  return fn();
}

export function bind(route) {
  if (route === "/states") bindStatesTable();
}
