import type { SystemId } from "./systems";

/** The five stripes of the site, from the screen to the machine it runs on. */
export const layers = ["interface", "api", "database", "integrations", "server"] as const;
export type Layer = (typeof layers)[number];

/** Where he worked in each project. Its page only has these stripes. */
export const projectLayers: Record<SystemId, readonly Layer[]> = {
  sales: layers,
  finance: layers,
  merge: ["database"],
  mcp: ["api", "database", "integrations", "server"],
  assistant: ["api", "database", "integrations"],
  router: layers,
  estate: ["interface", "api", "database", "server"],
  access: ["api", "database"],
  therapy: ["interface", "api", "database", "integrations"],
  skulled: ["interface", "api", "database", "server"],
  mat: layers,
};
/** The stripe of each technology that appears in the projects. */
export const technologyLayers: Record<string, Layer> = {
  "Next.js": "interface",
  React: "interface",
  "React Native": "interface",
  "Vue.js": "interface",
  TypeScript: "api",
  JavaScript: "api",
  "Node.js": "api",
  NestJS: "api",
  Java: "api",
  "Spring Boot": "api",
  Go: "api",
  Prisma: "database",
  MySQL: "database",
  PostgreSQL: "database",
  SQLite: "database",
  Redis: "database",
  WhatsApp: "integrations",
  "Amazon Bedrock": "integrations",
  MCP: "integrations",
  AWS: "server",
  Linux: "server",
  Docker: "server",
  "GitHub Actions": "server",
};

/** The names of each layer that has any, in the order of the stripes. */
export const byLayer = (names: string[]): { layer: Layer; names: string[] }[] =>
  layers
    .map((layer) => ({ layer, names: names.filter((name) => technologyLayers[name] === layer) }))
    .filter(({ names }) => names.length > 0);
