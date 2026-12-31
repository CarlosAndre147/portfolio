import { llmsFull, textResponse } from "@/lib/markdown";

export const GET = () => textResponse(`${llmsFull("en")}\n---\n\n${llmsFull("pt")}`, "plain");