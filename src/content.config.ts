import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    area: z.string(),
    order: z.number(),
    tools: z.array(z.string()),
    repository: z.url().optional(),
  }),
});

export const collections = { work };
