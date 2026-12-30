import { getDictionary } from "./dictionaries";
import { supportedLanguages } from "./seo";

/* As páginas que o build gera. Cada uma já recebe o dicionário do seu idioma. */

export const langPaths = () =>
  supportedLanguages.map((lang) => ({ params: { lang }, props: { dict: getDictionary(lang) } }));

export const projectPaths = () =>
  langPaths().flatMap(({ params, props: { dict } }) =>
    dict.projects.map((project) => ({
      params: { ...params, project: project.slug },
      props: { dict, project },
    })),
  );
