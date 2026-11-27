// states.js — the 50 states + DC + Puerto Rico table.
// Sortable by any column, filterable by search text. Pure rendering: the
// table is rebuilt from the data on every interaction, so sort and search
// can never drift out of sync with the figures.

import { STATES } from "./data.js";

function fmt(n) {
  return n.toLocaleString("en-US");
}

function change(row) {
  return ((row[1] - row[2]) / row[2]) * 100;
}

function stateRow(row) {
  const pct = change(row);
  const sign = pct >= 0 ? "+" : "";
  const rank = row[3] === null ? "—" : String(row[3]);
  return `<tr><td>${rank}</td><td>${row[0]}</td><td class="num">${fmt(row[1])}</td>` +
    `<td class="num">${fmt(row[2])}</td><td class="num ${pct >= 0 ? "up" : "down"}">${sign}${pct.toFixed(2)}%</td></tr>`;
}

export function statesTable() {
  return `<div class="tabletools">
    <label>Search a state <input id="state-search" type="search" placeholder="e.g. Texas" autocomplete="off"></label>
    <label>Sort by
      <select id="state-sort">
        <option value="rank">Rank (largest first)</option>
        <option value="name">Name (A–Z)</option>
        <option value="pop2025">Population 2025 (largest first)</option>
        <option value="pop2020">Census 2020 (largest first)</option>
        <option value="change">Change 2020–2025 (fastest first)</option>
      </select>
    </label>
    <p class="count" id="state-count"></p>
  </div>
  <div class="tablescroll"><table id="states-table">
    <thead><tr><th>Rank</th><th>State</th><th>Population, July 1, 2025</th><th>Census, April 1, 2020</th><th>Change</th></tr></thead>
    <tbody id="states-body"></tbody>
  </table></div>
  <p class="note">District of Columbia is a federal district, not a state; Puerto Rico is a U.S. territory. Both are listed without a state rank. Source: U.S. Census Bureau.</p>`;
}

export function bindStatesTable() {
  const body = document.getElementById("states-body");
  const search = document.getElementById("state-search");
  const sort = document.getElementById("state-sort");
  const count = document.getElementById("state-count");
  if (!body || !search || !sort) return;
  function render() {
    const q = search.value.trim().toLowerCase();
    let rows = STATES.filter((r) => r[0].toLowerCase().includes(q));
    const key = sort.value;
    rows = rows.slice();
    if (key === "name") rows.sort((a, b) => a[0].localeCompare(b[0]));
    else if (key === "pop2025") rows.sort((a, b) => b[1] - a[1]);
    else if (key === "pop2020") rows.sort((a, b) => b[2] - a[2]);
    else if (key === "change") rows.sort((a, b) => change(b) - change(a));
    else rows.sort((a, b) => (a[3] === null ? 99 : a[3]) - (b[3] === null ? 99 : b[3]));
    body.innerHTML = rows.map(stateRow).join("");
    count.textContent = rows.length + " of 52 rows shown";
  }
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();
}
