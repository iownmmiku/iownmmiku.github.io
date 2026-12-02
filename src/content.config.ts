import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 项目页：文件名就是网址，比如 shiori.md → /projects/shiori/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      repo: z.string(),
      tagline: z.string(),
      cover: image(),
      coverAlt: z.string(),
      /** 封面裁切时保留哪一块，CSS object-position 的写法，比如 top、78% 30%。 */
      coverPosition: z.string().default('center'),
      order: z.number(),
      /** 栞在项目页边上说的一句话。 */
      aside: z.string().optional(),
      mood: z.enum(['happy', 'sleepy', 'annoyed']).default('happy'),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
});

// 文章：draft: true 的不会出现在网站上。
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    project: z.string().optional(),
    /** 栞在文章末尾的一句话。 */
    shiori: z.string().optional(),
    shioriMood: z.enum(['happy', 'sleepy', 'annoyed']).default('annoyed'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, posts };
