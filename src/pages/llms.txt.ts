import type { APIRoute } from 'astro';
import { guides, posts } from '../lib/content';
import { SITE } from '../lib/site';
import { DATA_LICENSE_URL, DATA_USE_PATH, STATES, US, METRICS } from '../lib/states';

export const GET: APIRoute = async () => {
  const g = await guides();
  const p = await posts();
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description} English only. Covers the United States only.`,
    '',
    'All data figures come from CDC public datasets and are shown as published. Content is general information, not dental or medical advice.',
    '',
    '## Key figures (United States)',
    ...METRICS.map((m) => `- ${m.label} (${m.year}): ${US[m.key]}%. Source: ${m.source} (${m.sourceUrl})`),
    '',
    ...(g.length ? ['## Guides'] : []),
    ...g.map((x) => `- [${x.data.title}](${SITE.url}/guides/${x.id}/): ${x.data.description}`),
    ...(g.length ? [''] : []),
    ...(p.length ? ['## Blog'] : []),
    ...p.map((x) => `- [${x.data.title}](${SITE.url}/blog/${x.id}/): ${x.data.description}`),
    ...(p.length ? [''] : []),
    '## Data Center',
    `- [US dental health data by state](${SITE.url}/data/): interactive map, rankings and table`,
    `- [Methodology and sources](${SITE.url}/data/methodology/)`,
    `- [CSV download](${SITE.url}/data/states.csv), [CSV license and source metadata](${SITE.url}/data/states.csv-metadata.json) and [complete JSON download](${SITE.url}/data/states.json)`,
    `- Database license: [ODbL 1.0](${DATA_LICENSE_URL}). [Data sources and reuse](${SITE.url}${DATA_USE_PATH}).`,
    '',
    '## State profiles',
    ...STATES.map((s) => `- [${s.state}](${SITE.url}/data/states/${s.slug}/)`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
