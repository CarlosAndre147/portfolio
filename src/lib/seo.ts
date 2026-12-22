import type { Metadata } from "next";
import type { Dictionary, Lang, Project } from "./dictionaries/types";

const DEFAULT_SITE_URL = "https://www.carlosandrealmeida.dev";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || DEFAULT_SITE_URL;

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

export function pageMetadata(dict: Dictionary, project?: Project): Metadata {
  const { person, meta, lang, locale } = dict;
  const title = project ? `${project.title} | ${person.name}` : meta.title;
  const description = project ? project.summary : meta.description;
  const url = absoluteUrl(pagePath(lang, project));
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: alternateLanguages(project),
      types: { "text/markdown": `${url}.md` },
    },
    authors: [{ name: person.name, url: absoluteUrl(pagePath(lang)) }],
    creator: person.name,
    robots: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
      type: project ? "article" : "website",
      url,
      title,
      description,
      siteName: person.name,
      locale,
      alternateLocale: lang === "pt" ? "en_US" : "pt_BR",
      images: [{ url: shareImage(lang, project), width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image" },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      ...(process.env.BING_SITE_VERIFICATION && {
        other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION },
      }),
    },
  };
}
