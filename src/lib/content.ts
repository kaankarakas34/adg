import { getCollection, type CollectionEntry } from 'astro:content';

export const minutes = (body = '') => Math.max(2, Math.ceil(body.split(/\s+/).length / 220));

// Skip the lookup while a folder is empty, otherwise Astro logs a warning on every page.
const hasGuides = Object.keys(import.meta.glob('../content/guides/**/*.md')).length > 0;
const hasPosts = Object.keys(import.meta.glob('../content/blog/**/*.md')).length > 0;

export async function guides() {
  if (!hasGuides) return [];
  return (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
}
export async function posts() {
  if (!hasPosts) return [];
  return (await getCollection('blog')).sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}
export type Guide = CollectionEntry<'guides'>;
export type Post = CollectionEntry<'blog'>;
