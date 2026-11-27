// Official series of the Republic of Veridia, National Statistics Office release 2026.1.
// All figures are illustrative estimates prepared for this release; years run 2010-2025.

export const COUNTRY = {
  name: 'Republic of Veridia',
  capital: 'Halden',
  area_km2: 214860,
  currency: 'Veridian mark (VMK)',
};

export const YEARS = Array.from({ length: 16 }, (_, i) => 2010 + i);

export const SERIES = {
  population_millions: [6.12, 6.24, 6.35, 6.47, 6.58, 6.68, 6.79, 6.89, 6.98, 7.06, 7.13, 7.19, 7.24, 7.28, 7.31, 7.34],
  gdp_per_capita_vmk: [18400, 19150, 19820, 20490, 21100, 21680, 22210, 22760, 23190, 23540, 24120, 24780, 25410, 26030, 26710, 27380],
  inflation_pct: [2.9, 3.1, 2.4, 2.0, 1.7, 1.5, 1.8, 2.2, 2.6, 2.1, 3.4, 5.8, 6.9, 4.3, 2.7, 2.2],
  unemployment_pct: [7.8, 7.4, 7.1, 6.6, 6.2, 5.9, 5.5, 5.2, 5.0, 4.8, 5.3, 6.1, 5.7, 5.1, 4.7, 4.5],
  life_expectancy: [78.4, 78.7, 79.0, 79.3, 79.6, 79.9, 80.2, 80.5, 80.8, 81.0, 80.7, 80.1, 80.9, 81.3, 81.6, 81.8],
  births_thousands: [76.5, 77.1, 77.8, 78.0, 77.6, 76.9, 75.8, 74.9, 73.7, 72.4, 70.9, 68.8, 67.2, 66.4, 65.9, 65.1],
  deaths_thousands: [46.2, 46.8, 47.5, 48.1, 48.9, 49.7, 50.6, 51.4, 52.3, 53.0, 55.9, 58.7, 53.4, 52.1, 51.6, 51.2],
  exports_b_vmk: [12.4, 13.1, 13.8, 14.5, 15.2, 15.8, 16.5, 17.3, 18.0, 18.6, 19.1, 20.4, 21.8, 22.6, 23.5, 24.4],
  imports_b_vmk: [11.8, 12.5, 13.2, 14.0, 14.9, 15.7, 16.6, 17.5, 18.4, 19.3, 20.2, 21.9, 22.5, 22.8, 23.2, 23.9],
};

export const PYRAMID = [
  { band: '0-9',    male: 461, female: 442 },
  { band: '10-19',  male: 489, female: 468 },
  { band: '20-29',  male: 512, female: 503 },
  { band: '30-39',  male: 534, female: 528 },
  { band: '40-49',  male: 506, female: 502 },
  { band: '50-59',  male: 455, female: 452 },
  { band: '60-69',  male: 358, female: 369 },
  { band: '70-79',  male: 226, female: 248 },
  { band: '80+',    male:  87, female: 141 },
];

export const ECONOMY = {
  sectors: [
    { name: 'Services', share: 61.2 },
    { name: 'Industry', share: 27.9 },
    { name: 'Agriculture', share: 6.4 },
    { name: 'Public admin & other', share: 4.5 },
  ],
  trade_partners: [
    { name: 'Northmark Union', share: 38.1 },
    { name: 'Coral Sea Bloc', share: 21.7 },
    { name: 'Continental Pact', share: 17.3 },
    { name: 'Other partners', share: 22.9 },
  ],
};

export const WELLBEING = {
  literacy_pct: 99.2,
  tertiary_enrolment_pct: 48.6,
  pupils_per_teacher: 14.3,
  university_places_thousands: 132,
  physicians_per_1000: 4.1,
  hospital_beds_per_1000: 5.6,
  infant_mortality_per_1000: 3.1,
  vaccination_coverage_pct: 95.4,
  years: YEARS.slice(6),
  tertiary_series: [31.2, 33.0, 34.8, 36.9, 39.1, 41.4, 43.2, 45.1, 46.8, 48.6],
  physicians_series: [3.2, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.1],
};

export const REGIONS = [
  { name: 'Halden Capital District', population_thousands: 1684, unemployment_pct: 4.1, median_income_vmk: 31400, hospitals: 14 },
  { name: 'Northmark Coast',        population_thousands: 1102, unemployment_pct: 4.6, median_income_vmk: 27900, hospitals: 9 },
  { name: 'Veridia Valley',         population_thousands: 1247, unemployment_pct: 4.3, median_income_vmk: 29850, hospitals: 11 },
  { name: 'Larchmont Highlands',    population_thousands: 586,  unemployment_pct: 5.8, median_income_vmk: 24100, hospitals: 5 },
  { name: 'Southplain',             population_thousands: 931,  unemployment_pct: 5.1, median_income_vmk: 25600, hospitals: 7 },
  { name: 'Eastharbour',            population_thousands: 778,  unemployment_pct: 4.9, median_income_vmk: 26700, hospitals: 6 },
  { name: 'Westreach',              population_thousands: 615,  unemployment_pct: 4.4, median_income_vmk: 27300, hospitals: 6 },
  { name: 'Kestrel Islands',        population_thousands: 397,  unemployment_pct: 6.3, median_income_vmk: 22400, hospitals: 4 },
];

export const HIGHLIGHTS_2025 = {
  population: 7.34,
  gdp_per_capita: 27380,
  gdp_growth_pct: 2.4,
  inflation: 2.2,
  unemployment: 4.5,
  life_expectancy: 81.8,
  median_age: 38.7,
  urban_share_pct: 72.6,
};

export const NEWS = [
  { date: '2026-03-12', title: 'Quarterly labour force survey published', body: 'Unemployment fell to 4.5% in 2025; the survey covered 42,000 households across all eight provinces.' },
  { date: '2026-02-05', title: 'Consumer price index rebased to 2022', body: 'The CPI basket now reflects the 2022 household expenditure survey with a 12% larger services weight.' },
  { date: '2026-01-20', title: 'Population register reaches 2025 cut', body: 'The register is complete through 31 December 2025; annual demographic estimates are now final.' },
];
