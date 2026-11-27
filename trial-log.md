# Trial log — StatUSA (best-national-statistics-site-20261126-0539)

## Build v1 — 2026-11-28 ~01:10 WITA

- Site: StatUSA — United States Official Statistics. Static files, no build step, no framework, no network request. First load is `index.html` + `style.css` + `main.js` only; `data.js`, `views.js`, `charts.js`, `states.js` load later via literal `import()`.
- Files: `app/index.html` (1,322 B, later 1,360 B after the favicon link), `app/style.css` (5,281 B), `app/main.js` (964 B), `app/data.js` (7,187 B), `app/views.js` (15,756 B), `app/charts.js` (4,168 B), `app/states.js` (2,919 B). Total app: 8 files (7 code/style + favicon.svg).
- Data: World Bank WDI USA 2015–2024 (14 indicators, from `wb_usa.json`); Census Bureau state populations, July 1, 2025 estimates + April 1, 2020 Census (52 rows, from `census_states_verified.json`); peer figures 2024 fetched live from the World Bank API 2026-11-28 (USA, China, India, Japan, Germany, UK — population, GDP, GDP per capita, life expectancy, unemployment).
- Screenshots: 4 real headless-Chromium renders — `1-overview.png` (1280×800, 102,940 B), `2-states.png` (1280×800, 99,172 B), `3-phone.png` (390×844, 65,574 B), `4-compare.png` (1280×800, 63,617 B). All ≤256 KiB.
- Verification v1:
  - `main.ts` run twice (out1/out2), `diff -r`: IDENTICAL.
  - Served `app/` on `python3 -m http.server`, all 7 files return HTTP 200; server log shows only local file requests, no external request.
  - Rendered all 8 hash routes in headless Chromium; Overview, States, Compare and phone view visually checked — KPIs, charts and the states table render with real figures and no console-fatal errors.
  - Grep: 0 `eval`/`new Function`/`fetch`/`WebSocket`/`serviceWorker`/`document.cookie` in the repo; no third-party badge service anywhere; the only `http` string in `app/` is the SVG namespace identifier inside `favicon.svg` (not a loaded URL).
  - `vendor/makefun-frontend.ts` sha256 matches kit.json: `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`.
  - README carries the 3 live make.fun badges (slug + rank/reward with repo name); no third-party badge service.
  - `.makefun/owner.json` present with wallet `FwUebjzYUBF6uybmEkUkiQf9z35bGGQuUE3GrToXFcUq`.
- GitHub: repo `rwnliwan/best-national-statistics-site-20261126-0539` created, pushed, About (homepage + `makefun` topic) set and verified via `gh api`.

## Revision 1 — favicon 404 fix (real fix after v1 check, 2026-11-28 ~01:12 WITA)

- Problem found in the v1 check: the server log showed one `GET /favicon.ico → 404` per page render (5 renders, 5 favicon 404s). The site itself never references a favicon, so every browser asked for the default one and got a 404.
- Fix: added a local `app/favicon.svg` (amber square with a navy "S", matching the brand mark) linked from `app/index.html`. First attempt used an inline data-URI favicon; second attempt tried a namespace-free SVG file, which Chromium refused to render as an image (verified with a test page: broken image). Final form is the standard namespaced SVG file, verified rendering as an image.
- Re-verified: after the fix, favicon requests return HTTP 200 (no more `/favicon.ico` 404s); 5 fresh headless renders (economy, sources, health, population, work) show the site working. Cover screenshot `1-overview.png` re-taken from the final code (same size, 102,940 B).
- `app/index.html` grew from 1,322 B to 1,359 B; first load stays 3 files (index.html + style.css + main.js), 2,957 bytes gzip-9.
