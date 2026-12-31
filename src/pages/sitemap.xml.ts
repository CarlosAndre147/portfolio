import { casesIn } from "@/lib/cases";
import { lastModified } from "@/lib/modified";
import { absoluteUrl, alternateLanguages, pagePath } from "@/lib/seo";
import { langs } from "@/lib/systems";

export function GET() {
  const urls = langs.flatMap((lang) =>
    [undefined, ...casesIn(lang)].map((item) => {
      const path = pagePath(lang, item);
      const date = lastModified(path);
      return [
        "<url>",
        `<loc>${absoluteUrl(path)}</loc>`,
        ...Object.entries(alternateLanguages(item)).map(
          ([code, url]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${url}" />`,
        ),
        ...(date ? [`<lastmod>${date}</lastmod>`] : []),
        "</url>",
      ].join("\n");
    }),
  );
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