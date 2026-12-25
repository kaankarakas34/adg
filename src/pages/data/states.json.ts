import type { APIRoute } from 'astro';
import { SITE } from '../../lib/site';
import { STATES, US, METRICS } from '../../lib/states';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: 'US state oral health indicators',
        publisher: 'American Dental Guide',
        url: `${SITE.url}/data/`,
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
