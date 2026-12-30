import type { Lang, Project } from "./dictionaries/types";

const DEFAULT_SITE_URL = "https://www.carlosandrealmeida.dev";

export const siteUrl =
  import.meta.env.PUBLIC_SITE_URL?.replace(/\/+$/, "") || DEFAULT_SITE_URL;

export const supportedLanguages = ["pt", "en"] as const satisfies readonly Lang[];

export function absoluteUrl(path = ""): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalizedPath}`;
}

/** Address of the home page of a language, or of a project in it, without the domain. */
export const pagePath = (lang: Lang, project?: Project) =>
  `/${lang}${project ? `/${project.slug}` : ""}`;

/** Image shown when someone shares the page, made with its artwork. */
export const shareImage = (lang: Lang, project?: Project) =>
  absoluteUrl(project ? `/og/${lang}-${project.slug}.png` : `/og-${lang}.png`);

/** The same page in each language. Whoever does not read Portuguese gets the English one. */
export const alternateLanguages = (project?: Project) => ({
  pt: absoluteUrl(pagePath("pt", project)),
  en: absoluteUrl(pagePath("en", project)),
  "x-default": absoluteUrl(pagePath("en", project)),
});
