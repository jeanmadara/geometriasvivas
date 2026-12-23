import { defineCollection, z } from 'astro:content';

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  cover: z.string().optional(),
  desc: z.string(),
  author: z.string().optional(),
  category: z.string().optional(),
  order: z.number().optional(),
  dossier: z.string().optional(),
  externalLinks: z.array(z.object({
    label: z.string(),
    url: z.string().url()
  })).optional()
});

export const collections = {
  obras: defineCollection({
    type: 'content',
    schema: postSchema
  }),
  editorial: defineCollection({
    type: 'content',
    schema: postSchema
  }),
  investigacion: defineCollection({
    type: 'content',
    schema: postSchema
  })
};

