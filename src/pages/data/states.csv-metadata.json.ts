import type { APIRoute } from 'astro';
import { SITE } from '../../lib/site';
import { CDI_SOURCE, DATA_LICENSE_URL, DATA_USE_PATH, FLUORIDATION_SOURCE } from '../../lib/states';

export const GET: APIRoute = () => new Response(JSON.stringify({
  '@context': 'http://www.w3.org/ns/csvw',
  url: 'states.csv',
  'dc:title': 'US state oral health indicators',
  'dc:publisher': { '@id': SITE.url, 'schema:name': SITE.name },
  'dc:license': { '@id': DATA_LICENSE_URL },
  'dc:references': [
    { '@id': `${SITE.url}${DATA_USE_PATH}` },
    { '@id': `${SITE.url}/data/states.json` },
  ],
  'dc:source': [
    { '@id': CDI_SOURCE.url, 'dc:title': CDI_SOURCE.name, 'dc:license': { '@id': CDI_SOURCE.license } },
    { '@id': FLUORIDATION_SOURCE.url, 'dc:title': FLUORIDATION_SOURCE.name, 'dc:references': { '@id': FLUORIDATION_SOURCE.reusePolicy } },
  ],
}, null, 2), { headers: { 'Content-Type': 'application/csvm+json; charset=utf-8' } });
