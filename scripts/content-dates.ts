/**
 * Anota o dia em que o texto de cada página mudou, em src/lib/content-dates.json.
 * Roda antes do build local. Na Vercel não grava nada, porque o arquivo não
 * voltaria para o repositório e a data mudaria sozinha a cada publicação.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { pageContent } from "../src/lib/content.ts";
import { en } from "../src/lib/dictionaries/en.ts";
import { pt } from "../src/lib/dictionaries/pt.ts";

const file = new URL("../src/lib/content-dates.json", import.meta.url);
type Dates = Record<string, { hash: string; date: string }>;

if (!process.env.CI && !process.env.VERCEL) {
  const before = JSON.parse(readFileSync(file, "utf8")) as Dates;
  const today = new Date().toLocaleDateString("sv-SE");
  const after: Dates = {};

  for (const dict of [pt, en]) {
    for (const project of [undefined, ...dict.projects]) {
      const path = `/${dict.lang}${project ? `/${project.slug}` : ""}`;
      const hash = createHash("sha256").update(pageContent(dict, project)).digest("hex").slice(0, 16);
      const known = before[path];
      after[path] = known?.hash === hash ? known : { hash, date: today };
    }
  }

  const text = `${JSON.stringify(after, null, 2)}\n`;
  if (text !== readFileSync(file, "utf8")) writeFileSync(file, text);
}
