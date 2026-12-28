import { SITE } from './site';

export function breadcrumbLd(items: { href: string; label: string }[]) {
  const all = [{ href: '/', label: 'Home' }, ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      item: new URL(it.href, SITE.url).href,
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleLd(opts: {
  type?: 'Article' | 'MedicalWebPage' | 'BlogPosting';
  title: string;
  description: string;
  path: string;
  image?: string;
  published: Date;
  updated?: Date;
  about?: string | { name: string; url: string }[];
  citations?: { name: string; url: string }[];
}) {
  const url = new URL(opts.path, SITE.url).href;
  return {
    '@type': opts.type ?? 'Article',
    '@id': `${url}#article`,
    headline: opts.title,
    description: opts.description,
    url,
    mainEntityOfPage: url,
    inLanguage: 'en-US',
    image: opts.image ? new URL(opts.image, SITE.url).href : undefined,
    datePublished: opts.published.toISOString(),
    dateModified: (opts.updated ?? opts.published).toISOString(),
    author: { '@type': 'Organization', name: SITE.editor, url: `${SITE.url}/about/` },
    publisher: { '@id': `${SITE.url}/#organization` },
    about: Array.isArray(opts.about) ? opts.about.map((subject) => ({ '@type': 'Thing', ...subject })) : opts.about,
    spatialCoverage: { '@type': 'Country', name: 'United States' },
    citation: opts.citations?.map((c) => ({ '@type': 'CreativeWork', name: c.name, url: c.url })),
  };
}
