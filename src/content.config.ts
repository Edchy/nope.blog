import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date(),
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.date(),
      tags: z.array(z.string()).default([]),
    url: z.string().url().optional(),
    image: z.union([image(), z.string().url()]).optional(),
    images: z.array(z.union([image(), z.string().url()])).default([]),
    video: z.string().optional(),
    tech: z.array(z.string()).default([]),
    effort: z.number().min(1).max(3).default(2),
  }),
});

const learningLog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/learning-log' }),
  schema: z.object({
    title: z.string(),
    week: z.number().optional(),
    date: z.date(),
  }),
});

export const collections = {
  blog,
  work,
  'learning-log': learningLog,
};
