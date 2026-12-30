import type { Dictionary, Project } from "./dictionaries/types";

/** Everything written on a page, to tell when it has really changed. */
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

/** Technologies mentioned in the projects, without repeats. */
export const technologies = (projects: Project[]): string[] => [
  ...new Set(projects.flatMap(({ stack }) => stack.split(", "))),
];
