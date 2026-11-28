// Every figure on this site, in one place, with the official survey it came from.
// Numbers are never typed into the page templates: views.js reads only from here, and the
// Sources page renders the same records, so a figure and its source can never drift apart.
// All values are real published statistics for Japan. Units are stated on each record.

export const meta = {
  title: 'JAPAN IN NUMBERS',
  subtitle: 'The country, read through its official statistics',
  edition: '2024 edition — the latest full year of published figures',
  updated: 'Compiled November 2026 from the releases listed under Sources',
};

// The four headline figures on the cover. delta is the plain-language change a reader
// should take away; tone picks the accent colour (down is not always bad, so the colour
// is chosen per figure, not from the sign).
export const headlines = [
  { label: 'Total population', value: '123.80', unit: 'million', note: 'Oct 1, 2024 — down 550,000 in a year, the 14th straight fall', source: 'Population Estimates' },
  { label: 'Aged 65 and over', value: '29.3', unit: '%', note: '36.24 million people — the highest share Japan has ever recorded', source: 'Population Estimates' },
  { label: 'Births in 2024', value: '686,173', unit: '', note: 'Below 700,000 for the first time since records began in 1899', source: 'Vital Statistics' },
  { label: 'Nominal GDP', value: '$4.19', unit: 'trillion', note: 'Calendar 2024 — the world’s 4th largest economy, 3.8% of world GDP', source: 'National Accounts' },
];

// Population on October 1 each year, in thousands. Census years are marked: a census
// counts everyone; the other years are the Statistics Bureau's estimates built on it.
export const populationTrend = [
  { year: 1920, total: 55963, census: true },
  { year: 1930, total: 64450, census: true },
  { year: 1940, total: 73114, census: true },
  { year: 1950, total: 83200, census: true },
  { year: 1960, total: 94302, census: true },
  { year: 1970, total: 104665, census: true },
  { year: 1980, total: 117060, census: true },
  { year: 1990, total: 123611, census: true },
  { year: 2000, total: 126926, census: true },
  { year: 2010, total: 128057, census: true },
  { year: 2015, total: 127095, census: true },
  { year: 2020, total: 126146, census: true },
  { year: 2021, total: 125502, census: false },
  { year: 2022, total: 124947, census: false },
  { year: 2023, total: 124352, census: false },
  { year: 2024, total: 123802, census: false },
];

// Age structure, October 1, 2024 (thousands of people and share of the total).
// Four real segments that tile the whole donut: the 65-and-over group (36,243
// thousand, 29.3%) is split into 65–74 and 75 and over, so the legend and the
// chart show exactly the same four slices. 65–74 = 36,243 − 20,777 = 15,466.
export const ageGroups = [
  { group: 'Under 15', people: 13830, share: 11.2, colour: '#d9a441' },
  { group: 'Aged 15–64', people: 73728, share: 59.6, colour: '#24507a' },
  { group: 'Aged 65–74', people: 15466, share: 12.5, colour: '#c73e2e' },
  { group: 'Aged 75 and over', people: 20777, share: 16.8, colour: '#7a1f14' },
];

// Births and deaths in selected years (people, confirmed Vital Statistics figures —
// not the provisional monthly overviews, whose 2024 counts differ slightly). The gap
// between the two lines is the natural change — negative every year since 2007.
export const birthsDeaths = [
  { year: 2015, births: 1005677, deaths: 1290428 },
  { year: 2018, births: 918400, deaths: 1362482 },
  { year: 2020, births: 840835, deaths: 1372648 },
  { year: 2022, births: 770759, deaths: 1568943 },
  { year: 2024, births: 686173, deaths: 1605378 },
];

// The ten most populous prefectures, 2020 Population Census (people, final figures).
export const prefectures = [
  { name: 'Tokyo', people: 14047594 },
  { name: 'Kanagawa', people: 9237337 },
  { name: 'Osaka', people: 8837685 },
  { name: 'Aichi', people: 7542415 },
  { name: 'Saitama', people: 7344765 },
  { name: 'Chiba', people: 6284480 },
  { name: 'Hyogo', people: 5465002 },
  { name: 'Hokkaido', people: 5224614 },
  { name: 'Fukuoka', people: 5135214 },
  { name: 'Shizuoka', people: 3633202 },
];

// Nominal GDP, calendar 2024, in billions of US dollars (Cabinet Office comparison,
// converted at the 2024 average rate). Japan's rank and world share sit beside the bars.
export const gdpPeers = [
  { name: 'Germany', gdp: 4685.6 },
  { name: 'Japan', gdp: 4186.9, highlight: true },
  { name: 'India', gdp: 3909.9 },
  { name: 'United Kingdom', gdp: 3685.9 },
];

// Consumer price inflation, all items, annual average change in percent.
export const inflation = [
  { year: 2020, rate: 0.0 },
  { year: 2021, rate: -0.2 },
  { year: 2022, rate: 2.5 },
  { year: 2023, rate: 3.2 },
  { year: 2024, rate: 2.7 },
];

// Life expectancy at birth, in years, from the official life tables.
export const lifeExpectancy = [
  { year: 1970, men: 69.31, women: 74.66 },
  { year: 1990, men: 75.92, women: 81.90 },
  { year: 2010, men: 79.55, women: 86.30 },
  { year: 2024, men: 81.09, women: 87.13 },
];

// One-line facts for the People chapter, each with its figure stated in the text itself.
export const peopleFacts = [
  { head: '1.15', text: 'children per woman in 2024 (the total fertility rate) — a record low, down from 1.20 in 2023.' },
  { head: '0.96 / 1.54', text: 'the fertility rate in Tokyo, the lowest of any prefecture, against Okinawa, the highest, at 1.54.' },
  { head: '485,092', text: 'marriages in 2024, up 2.2% on the year — even as births fell 5.7%.' },
  { head: '−919,205', text: 'the natural change in 2024: deaths outnumbered births by more than 900,000 for the first time.' },
  { head: '39.5%', text: 'of Akita’s population is 65 or over — the highest prefectural share. Tokyo is lowest, at 22.7%.' },
];

// One-line facts for the Economy chapter.
export const economyFacts = [
  { head: '67.81 million', text: 'people in work in 2024 (annual average) — a record high, even as the population shrinks.' },
  { head: '2.5%', text: 'unemployment rate in 2024, with 1.76 million people out of work and looking.' },
  { head: '1.25', text: 'job openings for every applicant in 2024 — employers still compete for workers.' },
  { head: '69.57 million', text: 'people in the labour force, out of a working-age population of 73.73 million.' },
];

// One-line facts for the Land & Life chapter.
export const landFacts = [
  { head: '377,976 km²', text: 'of land area, stretched over roughly 3,000 km from Hokkaido to Okinawa.' },
  { head: '66.4%', text: 'of the country is forest — one of the highest shares among developed nations.' },
  { head: '3,776 m', text: 'Mount Fuji, the highest point in the country — and a volcano the national survey still watches.' },
  { head: '55.71 million', text: 'households in 2020, averaging 2.21 people; 38.0% are a person living alone.' },
  { head: '59.1%', text: 'of high-school graduates went on to university in 2024 — the highest rate ever recorded.' },
  { head: '36.87 million', text: 'international visitors arrived in 2024, the most in a single year on record.' },
  { head: '3.77 million', text: 'foreign residents were living in Japan at the end of 2024 — also a record.' },
];

// The source register: every survey behind the figures above. The Sources page renders
// this list and its search box filters it. publisher + survey + period identify a figure
// well enough for a reader to find the original release.
export const sources = [
  { publisher: 'Statistics Bureau of Japan', survey: 'Population Estimates', period: 'As of October 1, 2024', covers: 'Total population, age groups, prefectural ageing shares' },
  { publisher: 'Statistics Bureau of Japan', survey: 'Population Census', period: '1920–2020, every five years', covers: 'Long-run population, prefectural population, households' },
  { publisher: 'Ministry of Health, Labour and Welfare', survey: 'Vital Statistics', period: 'Calendar 2024', covers: 'Births, deaths, marriages, fertility rate' },
  { publisher: 'Ministry of Health, Labour and Welfare', survey: 'Abridged Life Tables', period: 'Complete tables 1970–2010; abridged table 2024', covers: 'Life expectancy at birth, men and women' },
  { publisher: 'Cabinet Office', survey: 'National Accounts — International Comparison of GDP', period: 'Calendar 2024', covers: 'Nominal GDP, world rank and share, peer economies' },
  { publisher: 'Statistics Bureau of Japan', survey: 'Labour Force Survey', period: '2024 annual average', covers: 'Employment, labour force, unemployment rate' },
  { publisher: 'Ministry of Health, Labour and Welfare', survey: 'Employment Referrals for General Workers', period: '2024 annual average', covers: 'Job openings-to-applicants ratio' },
  { publisher: 'Statistics Bureau of Japan', survey: 'Consumer Price Index', period: '2024 annual average', covers: 'Inflation, all items' },
  { publisher: 'Geospatial Information Authority of Japan', survey: 'National Land Area Survey', period: '2024', covers: 'Land area of Japan' },
  { publisher: 'Forestry Agency', survey: 'Forest Resources Status Survey', period: 'As of March 31, 2022', covers: 'Forest share of land area' },
  { publisher: 'Ministry of Education, Culture, Sports, Science and Technology', survey: 'School Basic Survey', period: '2024', covers: 'University advancement rate' },
  { publisher: 'Japan National Tourism Organization', survey: 'Visitor Arrivals', period: 'Calendar 2024', covers: 'International visitors to Japan' },
  { publisher: 'Immigration Services Agency', survey: 'Foreign Resident Statistics', period: 'End of 2024', covers: 'Foreign residents living in Japan' },
];
