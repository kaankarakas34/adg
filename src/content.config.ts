import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const shared = {
  title: z.string(),
  description: z.string().max(170),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  imagePosition: z.string().default('center'),
  takeaways: z.array(z.string()).min(2),
  faqs: z.array(z.object({ q: z.string(), a: z.string(), source: z.string().url().optional() })).default([]),
  subjects: z.array(z.object({ name: z.string(), url: z.string().url() })).default([]),
  sources: z.array(z.object({ name: z.string(), url: z.string().url() })).min(1),
};

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    ...shared,
    category: z.enum(['Insurance and costs', 'Finding care', 'Prevention', 'Treatments', 'Emergencies']),
    order: z.number().default(99),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({ ...shared, topic: z.string() }),
});

export const collections = { guides, blog };
