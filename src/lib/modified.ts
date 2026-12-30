import { createHash } from "node:crypto";
import dates from "./content-dates.json";
import { pageContent } from "./content";
import type { Dictionary, Project } from "./dictionaries/types";

/**
 * Day the copy of the page changed. If it changed and nobody has recorded the date
 * yet, returns nothing, because no date is better than a wrong one.
 */
export function lastModified(dict: Dictionary, project?: Project): string | undefined {
  const path = `/${dict.lang}${project ? `/${project.slug}` : ""}`;
  const known = (dates as Record<string, { hash: string; date: string } | undefined>)[path];
  const hash = createHash("sha256").update(pageContent(dict, project)).digest("hex").slice(0, 16);
  return known?.hash === hash ? known.date : undefined;
}
