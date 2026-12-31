import dates from "./content-dates.json";
import { pageHashes } from "./content-hash";

const hashes = pageHashes();

/**
 * Day the copy of a page changed. If it changed and nobody has recorded the date yet,
 * returns nothing, because no date is better than a wrong one.
 */
export function lastModified(path: string): string | undefined {
  const known = (dates as Record<string, { hash: string; date: string } | undefined>)[path];
  return known?.hash === hashes[path] ? known?.date : undefined;
}
