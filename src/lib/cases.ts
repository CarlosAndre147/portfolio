import { getCollection, type CollectionEntry } from "astro:content";
import { technologyLayers } from "./layers";
import { langs, systems, type Lang, type SystemId } from "./systems";

export interface Case {
  entry: CollectionEntry<"cases">;
  data: CollectionEntry<"cases">["data"];
  system: SystemId;
  lang: Lang;
  slug: string;
  path: string;
}

const all: Case[] = (await getCollection("cases")).map((entry) => {
  const [lang, slug] = entry.id.split("/") as [Lang, string];
  return { entry, data: entry.data, system: entry.data.system, lang, slug, path: `/${lang}/${slug}` };
});

export function findCase(lang: Lang, system: SystemId): Case {
  const found = all.filter((item) => item.lang === lang && item.system === system);
  if (found.length !== 1)
    throw new Error(`Expected one page about "${system}" in "${lang}", found ${found.length}.`);
  return found[0];
}

export const casesIn = (lang: Lang): Case[] => systems.map((system) => findCase(lang, system));

/* The texts are written separately in each language, but they need the same facts and the same
   sections, because changing the language keeps the reading position. */
const shape = ({ data, entry }: Case) =>
  JSON.stringify([
    entry.body?.match(/^## /gm)?.length ?? 0,
    data.stack,
    data.related.map(({ to }) => to),
    data.links.map(({ url }) => url),
  ]);
for (const system of systems) {
  const [first, ...others] = langs.map((lang) => findCase(lang, system));
  for (const other of others)
    if (shape(first) !== shape(other))
      throw new Error(`"${first.path}" and "${other.path}" do not have the same sections, stack, related systems or links.`);

  for (const name of first.data.stack)
    if (!technologyLayers[name]) throw new Error(`"${name}" has no layer in layers.ts.`);
}

export const langPaths = () => langs.map((lang) => ({ params: { lang }, props: { lang } }));

export const casePaths = () =>
  langs.flatMap((lang) =>
    casesIn(lang).map((item) => ({ params: { lang, slug: item.slug }, props: { item } })),
  );

/** Every technology and the projects that use it, from the most used to the least. */
export function technologies(cases: Case[]): { name: string; cases: Case[] }[] {
  const names = [...new Set(cases.flatMap(({ data }) => data.stack))];
  return names
    .map((name) => ({ name, cases: cases.filter(({ data }) => data.stack.includes(name)) }))
    .sort((a, b) => b.cases.length - a.cases.length);
}
