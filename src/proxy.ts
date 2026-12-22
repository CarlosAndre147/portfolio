import { NextResponse, type NextRequest } from "next/server";
import { getDictionary, isLang } from "@/lib/dictionaries";
import type { Lang } from "@/lib/dictionaries/types";

/** O idioma que o navegador mais quer entre os dois do site. Sem pista, inglês. */
function preferredLang(request: NextRequest): Lang {
  const wanted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().toLowerCase().split(";");
      const quality = params.find((param) => param.trim().startsWith("q="));
      return { lang: tag.split("-")[0], q: quality ? Number(quality.trim().slice(2)) : 1 };
    })
    .filter(({ lang, q }) => isLang(lang) && q > 0)
    .sort((a, b) => b.q - a.q);
  return (wanted[0]?.lang as Lang | undefined) ?? "en";
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [first = "", slug = "", ...rest] = url.pathname.split("/").filter(Boolean);
  const isProject = (value: string) =>
    getDictionary("en").projects.some((project) => project.slug === value);

  // Agentes que pedem Markdown recebem a mesma página nesse formato.
  if (isLang(first) && !rest.length) {
    if (slug && !isProject(slug)) return NextResponse.next();
    url.pathname = `/md/${first}${slug && `/${slug}`}`;
    return NextResponse.rewrite(url, { headers: { Vary: "Accept" } });
  }

  const lang = isLang(first) ? first : preferredLang(request);

  if (!first || (isProject(first) && !slug)) {
    url.pathname = `/${lang}${first && `/${first}`}`;
    // O destino depende de quem pergunta, então nenhum cache pode guardar a resposta.
    return NextResponse.redirect(url, {
      status: 307,
      headers: { Vary: "Accept-Language", "Cache-Control": "private, no-cache" },
    });
  }

  // O que não existe responde 404 no próprio endereço, sem redirecionar antes.
  url.pathname = `/${lang}/404`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // As páginas saem direto do cache e só passam por aqui se alguém pedir Markdown.
    "/((?!_next|_vercel|md/|(?:pt|en)(?:/[^/]*)?/?$|.*\\..*).*)",
    {
      source: "/:lang(pt|en)/:project?",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
  ],
};
