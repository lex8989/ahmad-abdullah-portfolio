import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const common = {
  title: z.string(),
  summary: z.string(),
  tags: z.array(z.enum(['security', 'support', 'programming', 'career', 'learning'])).nonempty(),
  order: z.number().int().positive(),
};
const entries = (type: 'projects' | 'blog') => glob({
  pattern: '**/*.md',
  base: './src/content/' + type,
});

export const collections = {
  projects: defineCollection({
    loader: entries('projects'),
    schema: z.object({ ...common, featured: z.boolean().default(false), draft: z.boolean().default(false) }),
  }),
  blog: defineCollection({
    loader: entries('blog'),
    schema: z.object(common),
  }),
};
