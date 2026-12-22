import { createHash } from "node:crypto";
import dates from "./content-dates.json";
import { pageContent } from "./content";
import type { Dictionary, Project } from "./dictionaries/types";

/**
 * Dia em que o texto da página mudou. Se ele mudou e ninguém anotou a data
 * ainda, não devolve nada: melhor sem data do que com uma data errada.
 */
export function lastModified(dict: Dictionary, project?: Project): string | undefined {
  const path = `/${dict.lang}${project ? `/${project.slug}` : ""}`;
  const known = (dates as Record<string, { hash: string; date: string } | undefined>)[path];
  const hash = createHash("sha256").update(pageContent(dict, project)).digest("hex").slice(0, 16);
  return known?.hash === hash ? known.date : undefined;
}
