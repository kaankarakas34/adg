# americandentalguide.com

US-only, English-only dental care guide, blog and Data Center. Astro 5 static site.

- `npm run dev` / `npm run build` / `npm run preview`
- Content: `src/content/guides/*.md`, `src/content/blog/*.md` (frontmatter requires takeaways, sources; faqs feed FAQPage JSON-LD). Both are empty for now: the list pages show an empty state with noindex, and home, footer, state pages, llms.txt and the question box pick up the first published file on the next build. Remove the `/guides/` and `/blog/` exclusions in `astro.config.mjs` at that point
- `drafts/`: sample articles and their stand-in photos, kept on the local machine only (git-ignored)
- Data: `src/data/states.json`, rebuilt by `node data-src/build-states.cjs` (run inside `data-src`, then move `states.json` to `src/data`) from CDC U.S. Chronic Disease Indicators (hksd-2xuw) and CDC 2022 Water Fluoridation Statistics
- Brand: Navy #0A2540, White #FFFFFF, Red #D62839; Public Sans only
- SEO/GEO: canonical + OG on every page, JSON-LD (Organization, WebSite, BreadcrumbList, Article/BlogPosting, FAQPage, Dataset), sitemap, RSS, `/llms.txt`, robots.txt allowing AI crawlers
