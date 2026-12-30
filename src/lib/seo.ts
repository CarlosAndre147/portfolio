import type { Lang, Project } from "./dictionaries/types";

const DEFAULT_SITE_URL = "https://www.carlosandrealmeida.dev";

export const siteUrl =
  import.meta.env.PUBLIC_SITE_URL?.replace(/\/+$/, "") || DEFAULT_SITE_URL;

export const supportedLanguages = ["pt", "en"] as const satisfies readonly Lang[];

export function absoluteUrl(path = ""): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalizedPath}`;
}

/** Endereço da página inicial de um idioma ou de um projeto nele, sem o domínio. */
export const pagePath = (lang: Lang, project?: Project) =>
  `/${lang}${project ? `/${project.slug}` : ""}`;

/** Imagem que aparece quando alguém compartilha a página, feita com a arte dela. */
export const shareImage = (lang: Lang, project?: Project) =>
  absoluteUrl(project ? `/og/${lang}-${project.slug}.png` : `/og-${lang}.png`);

/** A mesma página em cada idioma. Quem não lê português recebe a versão em inglês. */
export const alternateLanguages = (project?: Project) => ({
  pt: absoluteUrl(pagePath("pt", project)),
  en: absoluteUrl(pagePath("en", project)),
  "x-default": absoluteUrl(pagePath("en", project)),
});
