import type { Dictionary, Project } from "./dictionaries/types";

/** Endereços de um idioma, sem o domínio. O primeiro é o da página inicial. */
export const pagePaths = (dict: Dictionary): string[] => [
  `/${dict.lang}`,
  ...dict.projects.map(({ slug }) => `/${dict.lang}/${slug}`),
];

/** Tudo o que aparece escrito numa página, para saber quando ela mudou de verdade. */
export function pageContent(dict: Dictionary, project?: Project): string {
  const { meta, person, abilities, layerNames, projects, about, contact, ui } = dict;
  if (project) return JSON.stringify([project, layerNames, person.name]);
  const rows = projects.map(({ title, summary, stack, layers, liveUrl }) => [
    title,
    summary,
    stack,
    layers.map(({ index, tech }) => [index, tech]),
    liveUrl,
  ]);
  return JSON.stringify([
    meta,
    person,
    abilities,
    layerNames,
    rows,
    about,
    contact,
    ui.systemsTitle,
    ui.systemsAlso,
  ]);
}

/** Tecnologias citadas nos projetos, sem repetir. */
export const technologies = (projects: Project[]): string[] => [
  ...new Set(projects.flatMap(({ stack }) => stack.split(", "))),
];
