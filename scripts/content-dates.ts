/**
 * Records the day the copy of each page changed, in src/lib/content-dates.json.
 * Runs before the local build. When publishing (CI) it writes nothing, because the file
 * would never reach the repository and the date would change on every release.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { pageHashes } from "../src/lib/content-hash.ts";

const file = new URL("../src/lib/content-dates.json", import.meta.url);
type Dates = Record<string, { hash: string; date: string }>;

if (!process.env.CI) {
  const before = JSON.parse(readFileSync(file, "utf8")) as Dates;
  const today = new Date().toLocaleDateString("sv-SE");
  const after: Dates = {};

  for (const [path, hash] of Object.entries(pageHashes())) {
    const known = before[path];
    after[path] = known?.hash === hash ? known : { hash, date: today };
  }

  const text = `${JSON.stringify(after, null, 2)}\n`;
  if (text !== readFileSync(file, "utf8")) writeFileSync(file, text);
}
