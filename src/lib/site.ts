export const SITE = {
  name: 'American Dental Guide',
  url: new URL(import.meta.env.SITE).origin,
  description:
    'State-by-state dental health data for the United States, built from CDC public datasets.',
  locale: 'en_US',
  editor: 'American Dental Guide Editorial Team',
};

export const NAV = [
  { href: '/guides/', label: 'Guides' },
  { href: '/data/', label: 'Data Center' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
];

export const GUIDE_CATEGORIES = [
  'Insurance and costs',
  'Finding care',
  'Prevention',
  'Treatments',
  'Emergencies',
] as const;

export function fmtDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
