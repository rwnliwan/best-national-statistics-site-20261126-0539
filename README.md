# StatUSA — United States Official Statistics

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/rwnliwan/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/rwnliwan/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

StatUSA is a national statistics site for the United States: population, economy, work and prices, health, every state, and a comparison against five peer countries — all from official figures, every number carrying its source and year.

## What is inside

- **Overview** — headline KPIs (population 340,003,797; GDP $29.30 trillion; GDP per capita $86,170; life expectancy 78.89 years; unemployment 4.02%; inflation 2.95% — all 2024) plus the ten-year population trend.
- **Population** — 2015–2024 trend, age pyramid (0–14, 15–64, 65+), density and urban share.
- **Economy** — GDP, GDP per capita and annual growth, including the 2020 contraction (−2.08%) and the 2021 rebound (6.15%).
- **Work & Prices** — unemployment and inflation through the 2020 spike and the 2022 peak (8.00%).
- **Health** — life expectancy, the number of infant deaths (a count, not a rate), and internet use (94.69% in 2024).
- **States** — all 50 states plus the District of Columbia and Puerto Rico, with July 1, 2025 Census Bureau estimates beside the April 1, 2020 Census count; sortable and searchable.
- **Compare** — the United States against China, India, Japan, Germany and the United Kingdom on population, GDP, GDP per capita, life expectancy and unemployment (2024).
- **Sources** — every figure traced to its indicator code, value, year and publisher.

## Sources

- World Bank, World Development Indicators — national series 2015–2024 and peer figures for 2024.
- U.S. Census Bureau — state population estimates (July 1, 2025) and the 2020 Census.

StatUSA is independent and is not affiliated with the World Bank or the U.S. Census Bureau.

## How it is built

Plain static files under `app/` — no build step, no framework, no network request. First load is `index.html` + `style.css` + `main.js` only; the data, views, charts and states table load afterwards through literal `import()`. Charts are hand-built SVG. Serve it with any static server, e.g. `python3 -m http.server` from `app/`, and open `index.html`.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library in `vendor/makefun-frontend.ts`.

## License

MIT — see `LICENSE`.
