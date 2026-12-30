import { getDictionary } from "./dictionaries";
import { supportedLanguages } from "./seo";

/* The pages the build generates. Each one receives the dictionary of its language. */

export const langPaths = () =>
  supportedLanguages.map((lang) => ({ params: { lang }, props: { dict: getDictionary(lang) } }));

export const projectPaths = () =>
  langPaths().flatMap(({ params, props: { dict } }) =>
    dict.projects.map((project) => ({
      params: { ...params, project: project.slug },
      props: { dict, project },
    })),
  );
