import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { systems } from "./lib/systems";

/* One Markdown file per system and language. The folder is the language and the file name is
   the address, so pt/servidor-mcp.md is served at /pt/servidor-mcp. */
const cases = defineCollection({
  loader: glob({
    base: "./src/content/cases",
    pattern: "*/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.strictObject({
    system: z.enum(systems),
    title: z.string(),
    /** Title in search results, for a name that does not say what the project is. */
    searchTitle: z.string().optional(),
    /** One sentence, also used in search results and in the project list. */
    summary: z.string().max(170),
    /** What was his part, since when, and how it stands today. */
    role: z.string(),
    /** How it stands today, for the project list, when the summary does not say it. */
    status: z.string().optional(),
    stack: z.array(z.string()),
    /** What the drawing shows, for whoever cannot see it. */
    drawing: z.string(),
    /** Systems this one talks to, and what goes from one to the other. */
    related: z.array(z.strictObject({ to: z.enum(systems), text: z.string() })).default([]),
    links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { cases };
