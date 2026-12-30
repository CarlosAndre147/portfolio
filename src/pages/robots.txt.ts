import { textResponse } from "@/lib/markdown";
import { absoluteUrl } from "@/lib/seo";

/* Robôs que buscam páginas para responder perguntas de alguém, com os nomes que
   cada empresa publica. Os que coletam para treinar modelos seguem a regra geral. */
const ASSISTANTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "MistralAI-Index",
  "MistralAI-User",
  "DuckAssistBot",
  "Applebot",
  "Amzn-SearchBot",
  "Amzn-User",
  "meta-webindexer",
  "meta-externalfetcher",
];

export const GET = () =>
  textResponse(
    [
      "User-Agent: *",
      "Allow: /",
      "",
      ...ASSISTANTS.map((name) => `User-Agent: ${name}`),
      "Allow: /",
      "",
      `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
      "",
    ].join("\n"),
    "plain",
  );
