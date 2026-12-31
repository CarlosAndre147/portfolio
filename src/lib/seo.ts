import { findCase, type Case } from "./cases";
import type { Lang } from "./systems";

const DEFAULT_SITE_URL = "https://www.carlosandrealmeida.dev";

export const siteUrl = import.meta.env.PUBLIC_SITE_URL?.replace(/\/+$/, "") || DEFAULT_SITE_URL;

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

/** Address of the home page of a language, or of a project in it, without the domain. */
export const pagePath = (lang: Lang, item?: Case) =>
  item ? findCase(lang, item.system).path : `/${lang}`;

/** Image shown when someone shares the page. */
export const shareImage = (lang: Lang, item?: Case) =>
  absoluteUrl(`/og/${lang}${item ? `-${item.slug}` : ""}.png`);

/** The same page in each language. Whoever does not read Portuguese gets the English one. */
export const alternateLanguages = (item?: Case) => ({
  pt: absoluteUrl(pagePath("pt", item)),
  en: absoluteUrl(pagePath("en", item)),
  "x-default": absoluteUrl(pagePath("en", item)),
});
