import { rootLlmsIndex, textResponse } from "@/lib/markdown";

export const GET = () => textResponse(rootLlmsIndex(), "plain");
