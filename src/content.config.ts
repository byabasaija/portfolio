import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// A note is a plain Markdown file in src/content/notes. The file name is its URL.
const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
  }),
});

// A project is a Markdown file in src/content/projects. `order` sets its place on the home page.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    lang: z.string(),
    order: z.number(),
    repo: z.string().url(),
    docs: z.string().url().optional(),
    archived: z.boolean().default(false),
  }),
});

export const collections = { notes, projects };
