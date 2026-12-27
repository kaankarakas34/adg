import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const collectionIndexes = new Set(['/blog/', '/guides/']);
const populatedIndexes = new Set();

const collectPublishedSections = {
  name: 'adg:published-sections',
  hooks: {
    'astro:build:done': ({ pages }) => {
      populatedIndexes.clear();
      for (const { pathname } of pages) {
        const match = /^\/?(blog|guides)\/[^/]+\/?$/.exec(pathname);
        if (match) populatedIndexes.add('/' + match[1] + '/');
      }
    },
  },
};

export default defineConfig({
  site: 'https://www.americandentalguide.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    // Discover generated detail pages before the sitemap plugin filters its URLs.
    collectPublishedSections,
    sitemap({
      filter: (page) => {
        if (page.includes('/404') || page.includes('/ask/')) return false;
        const { pathname } = new URL(page);
        return !collectionIndexes.has(pathname) || populatedIndexes.has(pathname);
      },
    }),
  ],
});
