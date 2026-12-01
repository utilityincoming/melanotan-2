import { defineCollection, z } from "astro:content";

const pages = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string().max(155),
    ogSlug: z.string().optional(),
  }),
});

export const collections = { pages };
