// Content collections: blog posts (Markdown, migrated from WordPress) and service pages
// (structured JSON, migrated from WordPress). See scripts/migrate-wp.mjs.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    image: z.string(),
    imageAlt: z.string(),
    readingMinutes: z.number(),
  }),
});

const section = z.object({
  kind: z.enum(['content', 'faq', 'reviews', 'location', 'insights']),
  heading: z.string(),
  lead: z.string().optional(),
  items: z.array(z.object({ title: z.string().optional(), html: z.string().optional(), q: z.string().optional(), a: z.string().optional() })).optional(),
  images: z.array(z.object({ src: z.string(), alt: z.string() })).optional(),
  links: z.array(z.object({ href: z.string(), label: z.string() })).optional(),
});

const services = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/services' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    description: z.string(),
    sections: z.array(section),
  }),
});

export const collections = { posts, services };
