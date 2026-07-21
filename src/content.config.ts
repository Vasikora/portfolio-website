import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    shortTitle: z.string(),
    year: z.string(),
    discipline: z.string(),
    status: z.string(),
    statusTone: z.enum(["validated", "development"]),
    visual: z.enum(["prototype", "console"]),
    summary: z.string(),
    repository: z.url(),
    technologies: z.array(z.string()),
    metrics: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
      }),
    ),
    story: z.array(
      z.object({
        label: z.string(),
        copy: z.string(),
      }),
    ),
    nextSteps: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
