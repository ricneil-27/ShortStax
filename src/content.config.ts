import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const episodes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/episodes" }),
  schema: z.object({
    title: z.string(),
    guest: z.string(),
    duration: z.string(),
    youtubeId: z.string(),
    order: z.number(),
    description: z.string(),
  }),
});

export const collections = { episodes };
