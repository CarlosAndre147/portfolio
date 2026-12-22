import { rootLlmsIndex, textResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export const GET = () => textResponse(rootLlmsIndex(), "plain");
