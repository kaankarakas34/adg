import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The guides and blog list pages are left out of the sitemap while they are empty (noindex).
export default defineConfig({
  site: 'https://www.americandentalguide.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/ask/') && !/\/(guides|blog)\/$/.test(page) })],
});
