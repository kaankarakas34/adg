import { guides, posts } from './content';
import { STATES, US, rankOf, fmtPct, fmtInt, type StateRow } from './states';

export interface Answer {
  q: string;
  a: string;
  url: string;
  title: string;
  kind: 'Guide' | 'Blog' | 'State data' | 'Data Center';
  state?: string;
}

const theName = (s: StateRow) => (s.state === 'District of Columbia' ? 'the District of Columbia' : s.state);

/** The questions answered on each state profile; also feed the site-wide answer index. */
export function stateFaqs(s: StateRow) {
  const the = theName(s);
  const y = s.adultDentalVisitYear;
  return [
    {
      q: `What percentage of adults in ${the} go to the dentist?`,
      a: `${fmtPct(s.adultDentalVisitPct)} of adults aged 18 and older in ${the} reported visiting a dentist or dental clinic in the past year in ${y}, according to CDC. That ranks ${rankOf(s, 'adultDentalVisitPct')} of 51 among the states and DC. The US figure for 2022 was ${fmtPct(US.adultDentalVisitPct)}.`,
    },
    {
      q: `Is the water fluoridated in ${the}?`,
      a: `In 2022, ${fmtPct(s.fluoridationPct)} of people served by community water systems in ${the}, or ${fmtInt(s.fluoridatedPopulation)} people, received fluoridated water, according to CDC. The US figure was 72.3%.${s.abbr === 'UT' || s.abbr === 'FL' ? ` ${s.state} passed a law in 2025 ending community water fluoridation, after this data was collected.` : ''} Your local water utility's annual water quality report lists the fluoride level in your water.`,
    },
    {
      q: `How common is complete tooth loss among older adults in ${the}?`,
      a: `${fmtPct(s.allTeethLost65PlusPct)} of adults aged 65 and older in ${the} had lost all of their natural teeth in 2022, compared with ${fmtPct(US.allTeethLost65PlusPct)} nationally.`,
    },
    {
      q: `How many children see a dentist in ${the}?`,
      a: `In 2020 and 2021, ${fmtPct(s.childDentalVisitPct)} of children aged 1 to 17 in ${the} saw a dentist or other oral health provider in the past year, compared with ${fmtPct(US.childDentalVisitPct)} nationally.`,
    },
  ];
}

export const DATA_FAQS = [
  { q: 'Where does the American Dental Guide data come from?', a: 'All figures come from public US government datasets: CDC’s Behavioral Risk Factor Surveillance System and National Survey of Children’s Health results published in the U.S. Chronic Disease Indicators, and CDC’s 2022 Water Fluoridation Statistics.' },
  { q: 'Which state has the highest rate of adult dental visits?', a: `Connecticut, at 73.9% of adults in 2022. The US figure was ${fmtPct(US.adultDentalVisitPct)}.` },
  { q: 'Which state has the lowest rate of adult dental visits?', a: 'Arkansas, at 55.6% of adults in 2022, followed by West Virginia at 56.6% and Texas at 57.9%.' },
  { q: 'Which state has the highest and lowest water fluoridation?', a: 'In CDC’s 2022 data, the District of Columbia had the highest share of people on community water systems receiving fluoridated water at 100%, followed by Kentucky at 99.7%. Hawaii had the lowest at 8.5%, followed by New Jersey at 16.2% and Oregon at 26.4%.' },
  { q: 'Which state has the most tooth loss among older adults?', a: 'West Virginia, where 25.1% of adults 65 and older had lost all their natural teeth in 2022, followed by Kentucky at 22.5%. Hawaii had the lowest rate at 5.4%. The US figure was 12.1%.' },
  { q: 'What percentage of Americans go to the dentist?', a: `In 2022, ${fmtPct(US.adultDentalVisitPct)} of US adults reported visiting a dentist or dental clinic in the past year, according to CDC survey data.` },
  { q: 'Can I download the data?', a: 'Yes. The full table for all 50 states and the District of Columbia is free to download as CSV or JSON. Please cite American Dental Guide and the original CDC source.' },
];

export async function answerIndex(): Promise<Answer[]> {
  const out: Answer[] = [];
  for (const g of await guides()) {
    const url = `/guides/${g.id}/`;
    out.push({ q: g.data.title, a: g.data.takeaways.slice(0, 2).join(' '), url, title: g.data.title, kind: 'Guide' });
    for (const f of g.data.faqs) out.push({ q: f.q, a: f.a, url, title: g.data.title, kind: 'Guide' });
  }
  for (const p of await posts()) {
    const url = `/blog/${p.id}/`;
    out.push({ q: p.data.title, a: p.data.takeaways.slice(0, 2).join(' '), url, title: p.data.title, kind: 'Blog' });
    for (const f of p.data.faqs) out.push({ q: f.q, a: f.a, url, title: p.data.title, kind: 'Blog' });
  }
  for (const f of DATA_FAQS) out.push({ q: f.q, a: f.a, url: '/data/', title: 'US dental health data by state', kind: 'Data Center' });
  for (const s of STATES) {
    for (const f of stateFaqs(s)) out.push({ q: f.q, a: f.a, url: `/data/states/${s.slug}/`, title: `Dental health data for ${s.state}`, kind: 'State data', state: s.state });
  }
  return out;
}
