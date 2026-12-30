import { getDictionary } from "@/lib/dictionaries";
import { lastModified } from "@/lib/modified";
import { absoluteUrl, alternateLanguages, pagePath, supportedLanguages } from "@/lib/seo";

export function GET() {
  const urls = supportedLanguages.flatMap((lang) => {
    const dict = getDictionary(lang);
    return [undefined, ...dict.projects].map((project) => {
      const date = lastModified(dict, project);
      return [
        "<url>",
        `<loc>${absoluteUrl(pagePath(lang, project))}</loc>`,
        ...Object.entries(alternateLanguages(project)).map(
          ([code, url]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${url}" />`,
        ),
        ...(date ? [`<lastmod>${date}</lastmod>`] : []),
        "</url>",
      ].join("\n");
    });
  });
  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...urls,
      "</urlset>",
      "",
    ].join("\n"),
    { headers: { "Content-Type": "application/xml" } },
  );
}
