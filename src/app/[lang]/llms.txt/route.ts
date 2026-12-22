import { getDictionary, isLang } from "@/lib/dictionaries";
import { llmsIndex, textResponse } from "@/lib/markdown";
import { supportedLanguages } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => supportedLanguages.map((lang) => ({ lang }));

export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return new Response(null, { status: 404 });
  return textResponse(llmsIndex(getDictionary(lang)), "plain");
}
