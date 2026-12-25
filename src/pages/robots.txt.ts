import type { APIRoute } from 'astro';
import { SITE } from '../lib/site';

const agents = [
  '*',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
];

export const GET: APIRoute = () => {
  const rules = agents.map((agent) => `User-agent: ${agent}\nAllow: /`).join('\n\n');
  const body = `# American Dental Guide welcomes search engines and AI answer engines.\n${rules}\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
