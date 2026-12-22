import { getDictionary } from "@/lib/dictionaries";
import { llmsFull, textResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export const GET = () =>
  textResponse(["en", "pt"].map((lang) => llmsFull(getDictionary(lang))).join("\n---\n\n"), "plain");
