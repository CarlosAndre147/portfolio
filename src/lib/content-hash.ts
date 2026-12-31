import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { dictionaries } from "./dictionaries/index.ts";
import { langs } from "./systems.ts";

const hash = (text: string) => createHash("sha256").update(text).digest("hex").slice(0, 16);

/**
 * A fingerprint of the copy of each page, by address. Reads the files directly because
 * scripts/content-dates.ts runs in plain Node, without Astro.
 */
export function pageHashes(): Record<string, string> {
  const hashes: Record<string, string> = {};
  for (const lang of langs) {
    const folder = join(process.cwd(), "src/content/cases", lang);
    const files = readdirSync(folder)
      .sort()
      .map((name) => ({
        slug: name.replace(/\.md$/, ""),
        // Git may check the files out with either kind of line break.
        text: readFileSync(join(folder, name), "utf8").replaceAll("\r\n", "\n"),
      }));
    // The home page shows the name, the summary and the technologies of every project.
    const shown = files.flatMap(({ text }) => text.match(/^(title|summary|status|stack): .*$/gm));
    hashes[`/${lang}`] = hash(JSON.stringify([dictionaries[lang], shown]));
    for (const { slug, text } of files) hashes[`/${lang}/${slug}`] = hash(text);
  }
  return hashes;
}
