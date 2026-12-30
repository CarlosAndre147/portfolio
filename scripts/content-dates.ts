/**
 * Records the day the copy of each page changed, in src/lib/content-dates.json.
 * Runs before the local build. When publishing (CI) it writes nothing, because the file
 * would never reach the repository and the date would change on every release.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { pageContent } from "../src/lib/content.ts";
import { en } from "../src/lib/dictionaries/en.ts";
import { pt } from "../src/lib/dictionaries/pt.ts";

const file = new URL("../src/lib/content-dates.json", import.meta.url);
type Dates = Record<string, { hash: string; date: string }>;

if (!process.env.CI) {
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
