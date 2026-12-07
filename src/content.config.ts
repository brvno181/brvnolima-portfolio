import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    projectSlug: z.string(),
    locale: z.enum(['en', 'pt']),
    order: z.number(),
    title: z.string(),
    client: z.string(),
    year: z.string(),
    services: z.array(z.string()),
    intro: z.string(),
    externalUrl: z.string().optional(),
    coverColor: z.string().default('#141414'),
    coverImage: z.string().optional(),
    heroImage: z.string().optional(),
  }),
});

export const collections = { projects };
