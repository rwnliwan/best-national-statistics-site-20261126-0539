// data.js — every figure StatUSA shows, typed in from verified public sources.
// Sources: World Bank World Development Indicators (USA, 2015–2024) and the
// U.S. Census Bureau (July 1, 2025 estimates; April 1, 2020 Census).
// Peer figures are World Bank WDI values for 2024, fetched 2026-11-28.
// No figure here is estimated by us; see the Sources page for each indicator.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const USA = {
  population: [321815121, 324353340, 326608609, 328529577, 330226227, 331578104, 332100166, 333996304, 336755052, 340003797],
  gdp: [18295019000000, 18804913000000, 19612102000000, 20656516000000, 21539982000000, 21375281000000, 23725645000000, 26054614000000, 27811517000000, 29298013000000],
  gdpPerCapita: [56849.47, 57976.63, 60047.72, 62875.67, 65227.96, 64465.30, 71441.23, 78008.69, 82586.78, 86169.66],
  gdpGrowth: [2.95, 1.82, 2.46, 2.97, 2.58, -2.08, 6.15, 2.52, 2.93, 2.79],
  lifeExpectancy: [78.69, 78.54, 78.54, 78.64, 78.79, 76.98, 76.33, 77.43, 78.39, 78.89],
  unemployment: [5.28, 4.87, 4.36, 3.90, 3.67, 8.06, 5.35, 3.65, 3.64, 4.02],
  inflation: [0.12, 1.26, 2.13, 2.44, 1.81, 1.23, 4.70, 8.00, 4.12, 2.95],
  urban: [80.57, 80.50, 80.40, 80.28, 80.13, 80.00, 80.01, 80.03, 80.07, 80.12],
  internet: [74.55, 85.54, 87.27, 88.50, 89.43, 90.34, 91.27, 92.73, 93.53, 94.69],
  age0to14: [19.19, 19.07, 18.94, 18.79, 18.61, 18.39, 18.15, 17.88, 17.59, 17.32],
  age15to64: [66.50, 66.32, 66.12, 65.92, 65.72, 65.54, 65.38, 65.20, 64.97, 64.75],
  age65plus: [14.31, 14.61, 14.94, 15.29, 15.67, 16.07, 16.47, 16.92, 17.43, 17.93],
  density: [35.18, 35.46, 35.70, 35.91, 36.10, 36.25, 36.31, 36.51, 36.81, 37.17],
  infantDeaths: [22917, 22549, 21983, 21379, 20938, 20357, 20082, 20388, 20324, 20024],
};

// Population by state / district / territory.
// pop2025: U.S. Census Bureau estimate, July 1, 2025.
// pop2020: U.S. Census, April 1, 2020. rank: rank among the 50 states (2025).
export const STATES = [
  ["California", 39355309, 39538223, 1], ["Texas", 31709821, 29145505, 2],
  ["Florida", 23462518, 21538187, 3], ["New York", 20002427, 20201249, 4],
  ["Pennsylvania", 13059432, 13002700, 5], ["Illinois", 12719141, 12812508, 6],
  ["Ohio", 11900510, 11799448, 7], ["Georgia", 11302748, 10711908, 8],
  ["North Carolina", 11197968, 10439388, 9], ["Michigan", 10127884, 10077331, 10],
  ["New Jersey", 9548215, 9288994, 11], ["Virginia", 8880107, 8631393, 12],
  ["Washington", 8001020, 7705281, 13], ["Arizona", 7623818, 7151502, 14],
  ["Tennessee", 7315076, 6910840, 15], ["Massachusetts", 7154084, 7029917, 16],
  ["Indiana", 6973333, 6785528, 17], ["Missouri", 6270541, 6154913, 18],
  ["Maryland", 6265347, 6177224, 19], ["Colorado", 6012561, 5773714, 20],
  ["Wisconsin", 5972787, 5893718, 21], ["Minnesota", 5830405, 5706494, 22],
  ["South Carolina", 5570274, 5118425, 23], ["Alabama", 5193088, 5024279, 24],
  ["Louisiana", 4618789, 4657757, 25], ["Kentucky", 4606864, 4505836, 26],
  ["Oregon", 4273586, 4237256, 27], ["Oklahoma", 4123288, 3959353, 28],
  ["Connecticut", 3688496, 3605944, 29], ["Utah", 3538904, 3271616, 30],
  ["Nevada", 3282188, 3104614, 31], ["Iowa", 3238387, 3190369, 32],
  ["Arkansas", 3114791, 3011524, 33], ["Kansas", 2977220, 2937880, 34],
  ["Mississippi", 2954160, 2961279, 35], ["New Mexico", 2125498, 2117522, 36],
  ["Idaho", 2029733, 1839106, 37], ["Nebraska", 2018006, 1961504, 38],
  ["West Virginia", 1766147, 1793716, 39], ["Hawaii", 1432820, 1455271, 40],
  ["New Hampshire", 1415342, 1377529, 41], ["Maine", 1414874, 1362359, 42],
  ["Montana", 1144694, 1084225, 43], ["Rhode Island", 1114521, 1097379, 44],
  ["Delaware", 1059952, 989948, 45], ["South Dakota", 935094, 886667, 46],
  ["North Dakota", 799358, 779094, 47], ["Alaska", 737270, 733391, 48],
  ["Vermont", 644663, 643077, 49], ["Wyoming", 588753, 576851, 50],
  ["District of Columbia", 693645, 689545, null],
  ["Puerto Rico", 3184835, 3285874, null],
];

// Peer comparison, 2024, World Bank WDI. Population and GDP are totals;
// gdpPerCapita is current US$; life is years; unemployment is % of labour force.
export const PEERS = [
  { name: "United States", pop: 340003797, gdp: 29298013000000, gdpPerCapita: 86169.66, life: 78.89, unemployment: 4.02 },
  { name: "China", pop: 1408975000, gdp: 18729668435848, gdpPerCapita: 13293.12, life: 78.02, unemployment: 4.59 },
  { name: "India", pop: 1450935791, gdp: 3760813470500.86, gdpPerCapita: 2591.99, life: 72.24, unemployment: 4.17 },
  { name: "Japan", pop: 123975371, gdp: 4190008188358.57, gdpPerCapita: 33797.10, life: 84.04, unemployment: 2.50 },
  { name: "Germany", pop: 83516593, gdp: 4685592577804.69, gdpPerCapita: 56103.73, life: 80.79, unemployment: 3.40 },
  { name: "United Kingdom", pop: 69281000, gdp: 3695539513534.15, gdpPerCapita: 53341.31, life: 81.39, unemployment: 4.36 },
];

// Indicator catalogue for the Sources page: code, name, 2024 value, unit, source.
export const SOURCES = [
  ["SP.POP.TOTL", "Population, total", "340,003,797", "people", "World Bank, World Development Indicators"],
  ["NY.GDP.MKTP.CD", "GDP (current US$)", "$29,298,013,000,000", "current US$", "World Bank, World Development Indicators"],
  ["NY.GDP.PCAP.CD", "GDP per capita (current US$)", "$86,169.66", "current US$", "World Bank, World Development Indicators"],
  ["NY.GDP.MKTP.KD.ZG", "GDP growth (annual %)", "2.79%", "annual %", "World Bank, World Development Indicators"],
  ["SP.DYN.LE00.IN", "Life expectancy at birth", "78.89 years", "years", "World Bank, World Development Indicators"],
  ["SL.UEM.TOTL.ZS", "Unemployment, total (% of labour force, ILO modelled)", "4.02%", "% of labour force", "World Bank, World Development Indicators (ILO modelled)"],
  ["FP.CPI.TOTL.ZG", "Inflation, consumer prices (annual %)", "2.95%", "annual %", "World Bank, World Development Indicators"],
  ["SP.POP.65UP.TO.ZS", "Population ages 65 and above (% of total)", "17.93%", "% of total", "World Bank, World Development Indicators"],
  ["SP.URB.TOTL.IN.ZS", "Urban population (% of total)", "80.12%", "% of total", "World Bank, World Development Indicators"],
  ["EN.POP.DNST", "Population density", "37.17 people per sq. km", "people per sq. km", "World Bank, World Development Indicators"],
  ["IT.NET.USER.ZS", "Individuals using the Internet (% of population)", "94.69%", "% of population", "World Bank, World Development Indicators"],
  ["SP.POP.0014.TO.ZS", "Population ages 0–14 (% of total)", "17.32%", "% of total", "World Bank, World Development Indicators"],
  ["SP.POP.1564.TO.ZS", "Population ages 15–64 (% of total)", "64.75%", "% of total", "World Bank, World Development Indicators"],
  ["SH.DTH.IMRT", "Number of infant deaths (a count, not a rate)", "20,024", "deaths", "World Bank, World Development Indicators"],
  ["—", "State populations, July 1, 2025 estimates + April 1, 2020 Census", "50 states + DC + Puerto Rico", "people", "U.S. Census Bureau"],
];

export function last(values) {
  return values[values.length - 1];
}

export function changePct(values) {
  const first = values[0];
  const lastValue = last(values);
  return ((lastValue - first) / first) * 100;
}
