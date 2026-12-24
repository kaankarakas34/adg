import type { APIRoute } from 'astro';
import { STATES, US, METRICS } from '../../lib/states';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: 'US state oral health indicators',
        publisher: 'American Dental Guide',
        url: 'https://americandentalguide.com/data/',
        license: 'CC BY 4.0',
        metrics: METRICS.map(({ key, label, year, source, sourceUrl }) => ({ key, label, year, unit: 'percent', source, sourceUrl })),
        unitedStates: US,
        states: STATES,
      },
      null,
      1,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
