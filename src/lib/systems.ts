export const langs = ["pt", "en"] as const;
export type Lang = (typeof langs)[number];

/** Everything the site tells about, in the order it is listed. Each one has a page per language. */
export const systems = [
  "sales",
  "finance",
  "merge",
  "mcp",
  "assistant",
  "router",
  "estate",
  "access",
  "therapy",
  "skulled",
  "mat",
] as const;
export type SystemId = (typeof systems)[number];

/** The ones made outside the job. */
export const ownSystems: readonly SystemId[] = ["skulled", "mat"];
