import type { MetadataRoute } from "next";
import { absoluteUrl, supportedLanguages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of supportedLanguages) {
    entries.push({
      url: absoluteUrl(`/${lang}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          "pt-BR": absoluteUrl("/pt"),
          en: absoluteUrl("/en"),
        },
      },
    });
  }

  return entries;
}
