import raw from '../data/states.json';

export type StateRow = (typeof raw.states)[number];

export type MetricKey =
  | 'adultDentalVisitPct'
  | 'fluoridationPct'
  | 'allTeethLost65PlusPct'
  | 'childDentalVisitPct';

export interface Metric {
  key: MetricKey;
  label: string;
  short: string;
  question: string;
  year: string;
  /** true when a higher value is the better outcome */
  higherIsBetter: boolean;
  source: string;
  sourceUrl: string;
}

export const DATA_USE_PATH = '/data/methodology/#data-licenses';
export const DATA_LICENSE_URL = 'https://opendatacommons.org/licenses/odbl/1-0/';

export const CDI_SOURCE = {
  name: 'CDC, U.S. Chronic Disease Indicators',
  url: 'https://data.cdc.gov/Chronic-Disease-Indicators/U-S-Chronic-Disease-Indicators/hksd-2xuw',
  license: DATA_LICENSE_URL,
};

export const FLUORIDATION_SOURCE = {
  name: 'CDC, 2022 Water Fluoridation Statistics',
  url: 'https://www.cdc.gov/fluoridation/php/statistics/2022-water-fluoridation-statistics.html',
  reusePolicy: 'https://www.cdc.gov/other/agencymaterials.html',
};

const CDI_URL = CDI_SOURCE.url;

export const METRICS: Metric[] = [
  {
    key: 'adultDentalVisitPct',
    label: 'Adults who visited a dentist in the past year',
    short: 'Adult dental visits',
    question: 'Visited a dentist or dental clinic in the past year, adults 18 and older',
    year: '2022',
    higherIsBetter: true,
    source: 'CDC, Behavioral Risk Factor Surveillance System, via U.S. Chronic Disease Indicators',
    sourceUrl: CDI_URL,
  },
  {
    key: 'fluoridationPct',
    label: 'People on public water systems receiving fluoridated water',
    short: 'Water fluoridation',
    question: 'Share of the population served by community water systems that receives fluoridated water',
    year: '2022',
    higherIsBetter: true,
    source: FLUORIDATION_SOURCE.name,
    sourceUrl: FLUORIDATION_SOURCE.url,
  },
  {
    key: 'allTeethLost65PlusPct',
    label: 'Adults 65 and older who have lost all their natural teeth',
    short: 'Complete tooth loss, 65+',
    question: 'All natural teeth lost, adults 65 and older',
    year: '2022',
    higherIsBetter: false,
    source: 'CDC, Behavioral Risk Factor Surveillance System, via U.S. Chronic Disease Indicators',
    sourceUrl: CDI_URL,
  },
  {
    key: 'childDentalVisitPct',
    label: 'Children aged 1 to 17 who saw a dentist or oral health provider in the past year',
    short: 'Child dental visits',
    question: 'Visited a dentist or other oral health care provider in the past 12 months, ages 1 to 17',
    year: '2020–2021',
    higherIsBetter: true,
    source: 'National Survey of Children’s Health, via CDC U.S. Chronic Disease Indicators',
    sourceUrl: CDI_URL,
  },
];

export const US = raw.us as Record<MetricKey, number>;
export const STATES: StateRow[] = raw.states;

export function metric(key: MetricKey) {
  return METRICS.find((m) => m.key === key)!;
}

/** Rank 1 = best outcome among the 51 jurisdictions (50 states + DC). Ties share a rank. */
export function rankOf(row: StateRow, key: MetricKey) {
  const m = metric(key);
  const v = row[key] as number;
  const better = STATES.filter((s) => (m.higherIsBetter ? (s[key] as number) > v : (s[key] as number) < v)).length;
  return better + 1;
}

export function sorted(key: MetricKey) {
  const m = metric(key);
  return [...STATES].sort((a, b) =>
    m.higherIsBetter ? (b[key] as number) - (a[key] as number) : (a[key] as number) - (b[key] as number),
  );
}

export function bySlug(slug: string) {
  return STATES.find((s) => s.slug === slug);
}

export const fmtPct = (v: number) => `${v.toFixed(1)}%`;
export const fmtInt = (v: number) => v.toLocaleString('en-US');

/** Tile-grid cartogram positions: [row, column] on a 12 x 8 grid. */
export const GRID: Record<string, [number, number]> = {
  AK: [0, 0], ME: [0, 11],
  WI: [1, 6], VT: [1, 10], NH: [1, 11],
  WA: [2, 1], ID: [2, 2], MT: [2, 3], ND: [2, 4], MN: [2, 5], IL: [2, 6], MI: [2, 7], NY: [2, 9], MA: [2, 10],
  OR: [3, 1], NV: [3, 2], WY: [3, 3], SD: [3, 4], IA: [3, 5], IN: [3, 6], OH: [3, 7], PA: [3, 8], NJ: [3, 9], CT: [3, 10], RI: [3, 11],
  CA: [4, 1], UT: [4, 2], CO: [4, 3], NE: [4, 4], MO: [4, 5], KY: [4, 6], WV: [4, 7], VA: [4, 8], MD: [4, 9], DE: [4, 10],
  AZ: [5, 2], NM: [5, 3], KS: [5, 4], AR: [5, 5], TN: [5, 6], NC: [5, 7], SC: [5, 8], DC: [5, 9],
  OK: [6, 4], LA: [6, 5], MS: [6, 6], AL: [6, 7], GA: [6, 8],
  HI: [7, 0], TX: [7, 4], FL: [7, 9],
};

/** Five-step shade (0 = lowest outcome band, 4 = best band) by quintile of the 51 values. */
export function shadeFor(key: MetricKey) {
  const m = metric(key);
  const vals = STATES.map((s) => s[key] as number).sort((a, b) => a - b);
  const cut = [1, 2, 3, 4].map((i) => vals[Math.floor((vals.length * i) / 5)]);
  return (v: number) => {
    let q = cut.filter((c) => v >= c).length; // 0..4, by raw value
    return m.higherIsBetter ? q : 4 - q;
  };
}
