// charts.js — hand-built SVG charts. No library, no framework.
// Every chart is a string of SVG returned by a pure function, so the views
// can drop it into the page and the numbers stay visible in the markup.

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const stepNice = nice * mag;
  const start = Math.ceil(min / stepNice) * stepNice;
  const ticks = [];
  for (let v = start; v <= max + stepNice * 0.001; v += stepNice) ticks.push(v);
  return ticks;
}

// Line chart for a 10-year series. values: numbers, years: labels,
// format: how to print a value on the axis and the last point.
export function lineChart(values, years, format) {
  const w = 640;
  const h = 260;
  const padL = 64;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.15;
  const hi = max + (max - min) * 0.15;
  const x = (i) => padL + ((w - padL - padR) * i) / (values.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (hi - v)) / (hi - lo);
  const ticks = niceTicks(lo, hi, 4);
  let grid = "";
  for (const t of ticks) {
    grid += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" class="grid"/>` +
      `<text x="${padL - 8}" y="${y(t) + 4}" class="axis" text-anchor="end">${esc(format(t))}</text>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  let dots = "";
  let yearLabels = "";
  values.forEach((v, i) => {
    if (i % 2 === 0 || i === values.length - 1) {
      yearLabels += `<text x="${x(i)}" y="${h - 8}" class="axis" text-anchor="middle">${years[i]}</text>`;
    }
    if (i === values.length - 1) {
      dots += `<circle cx="${x(i)}" cy="${y(v)}" r="5" class="dot"/>` +
        `<text x="${x(i) - 6}" y="${y(v) - 10}" class="lastval" text-anchor="end">${esc(format(v))}</text>`;
    } else {
      dots += `<circle cx="${x(i)}" cy="${y(v)}" r="3" class="dot small"/>`;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart, ${years[0]} to ${years[years.length - 1]}">${grid}` +
    `<polyline points="${points}" class="line" fill="none"/>${dots}${yearLabels}</svg>`;
}

// Horizontal bar chart for comparing a few named values.
export function barChart(rows, format) {
  const w = 640;
  const rowH = 44;
  const h = rows.length * rowH + 34;
  const padL = 150;
  const padR = 90;
  const max = Math.max(...rows.map((r) => r.value));
  let body = "";
  rows.forEach((r, i) => {
    const y = 14 + i * rowH;
    const bw = ((w - padL - padR) * r.value) / max;
    const cls = r.usa ? "bar usa" : "bar";
    body += `<text x="${padL - 10}" y="${y + 19}" class="barlabel" text-anchor="end">${esc(r.name)}</text>` +
      `<rect x="${padL}" y="${y}" width="${Math.max(bw, 2).toFixed(1)}" height="26" rx="4" class="${cls}"/>` +
      `<text x="${padL + bw + 8}" y="${y + 19}" class="barval">${esc(format(r.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart comparing ${rows.length} countries">${body}</svg>`;
}

// Age pyramid: three horizontal bars (0–14, 15–64, 65+) as % of population.
export function agePyramid(groups) {
  const w = 640;
  const rowH = 52;
  const h = groups.length * rowH + 20;
  const padL = 150;
  const padR = 80;
  let body = "";
  groups.forEach((g, i) => {
    const y = 10 + i * rowH;
    const bw = ((w - padL - padR) * g.value) / 100;
    body += `<text x="${padL - 10}" y="${y + 20}" class="barlabel" text-anchor="end">${esc(g.name)}</text>` +
      `<rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="28" rx="4" class="bar ${g.cls}"/>` +
      `<text x="${padL + bw + 8}" y="${y + 20}" class="barval">${g.value.toFixed(2)}%</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Age structure, percent of population">${body}</svg>`;
}
