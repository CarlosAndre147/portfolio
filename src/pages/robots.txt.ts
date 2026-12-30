import { textResponse } from "@/lib/markdown";
import { absoluteUrl } from "@/lib/seo";

/* Bots that fetch pages to answer someone's question, under the names each company
   publishes. The ones that collect data to train models follow the general rule. */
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
