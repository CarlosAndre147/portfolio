import { pagePaths } from "@/lib/content";
import { getDictionary, isLang } from "@/lib/dictionaries";
import { pageMarkdown, textResponse } from "@/lib/markdown";
import { absoluteUrl, pagePath, supportedLanguages } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () =>
  supportedLanguages.flatMap((lang) =>
    pagePaths(getDictionary(lang)).map((path) => ({ path: path.split("/").filter(Boolean) })),
  );

/** Versão em Markdown de uma página. O next.config.ts leva os endereços .md até aqui. */
export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const [lang, slug] = (await params).path;
  if (!isLang(lang)) return new Response(null, { status: 404 });
  const dict = getDictionary(lang);
  const project = dict.projects.find((item) => item.slug === slug);
  return textResponse(pageMarkdown(dict, project), "markdown", {
    // O buscador entende que a página de verdade é a do site.
    Link: `<${absoluteUrl(pagePath(lang, project))}>; rel="canonical"`,
  });
}
