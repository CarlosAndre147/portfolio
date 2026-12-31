export const langs = ["pt", "en"] as const;
export type Lang = (typeof langs)[number];

/** Everything the site tells about, in the order it is listed. Each one has a page per language. */
export const systems = [
  "sales",
  "finance",
  "merge",
  "mcp",
  "estate",
  "assistant",
  "router",
  "access",
  "therapy",
  "skulled",
  "mat",
] as const;
export type SystemId = (typeof systems)[number];

/** The ones with more to tell, which come first and larger on the home page. */
export const mainSystems: readonly SystemId[] = [
  "sales",
  "finance",
  "merge",
  "mcp",
  "estate",
  "skulled",
  "mat",
];

/** The ones made outside the job. */
export const ownSystems: readonly SystemId[] = ["skulled", "mat"];
