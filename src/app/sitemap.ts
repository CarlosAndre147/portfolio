import type { MetadataRoute } from "next";
import { getDictionary } from "@/lib/dictionaries";
import { lastModified } from "@/lib/modified";
import { absoluteUrl, alternateLanguages, pagePath, supportedLanguages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return supportedLanguages.flatMap((lang) => {
    const dict = getDictionary(lang);
    return [undefined, ...dict.projects].map((project) => ({
      url: absoluteUrl(pagePath(lang, project)),
      lastModified: lastModified(dict, project),
      alternates: { languages: alternateLanguages(project) },
    }));
  });
}
