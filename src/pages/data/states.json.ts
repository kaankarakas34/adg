import type { APIRoute } from 'astro';
import { SITE } from '../../lib/site';
import { CDI_SOURCE, DATA_LICENSE_URL, DATA_USE_PATH, FLUORIDATION_SOURCE, STATES, US, METRICS } from '../../lib/states';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: 'US state oral health indicators',
        publisher: 'American Dental Guide',
        url: `${SITE.url}/data/`,
        license: DATA_LICENSE_URL,
        usageInfo: `${SITE.url}${DATA_USE_PATH}`,
        sources: [CDI_SOURCE, FLUORIDATION_SOURCE],
        metrics: METRICS.map(({ key, label, year, source, sourceUrl }) => ({ key, label, year, unit: 'percent', source, sourceUrl })),
        unitedStates: US,
        states: STATES,
      },
      null,
      1,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
