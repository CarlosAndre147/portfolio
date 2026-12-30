export type Lang = "pt" | "en";

/** Position of the layer in the palette. The colour of layer N is always `--c{N}`. */
export type LayerIndex = 0 | 1 | 2 | 3 | 4;

export type ProjectId = "vendas" | "whats" | "legado" | "psico" | "skulled";

export interface ProjectLayer {
  index: LayerIndex;
  tech: string;
  text: string;
}

export interface Project {
  id: ProjectId;
  slug: string;
  title: string;
  /** Line breaks of the title on large screens. */
  titleLines: string[];
  summary: string;
  stack: string;
  context: string;
  layers: ProjectLayer[];
  decisions: { title: string; text: string }[];
  today: string;
  liveUrl?: string;
}

export interface Dictionary {
  lang: Lang;
  htmlLang: string;
  locale: string;
  meta: { title: string; description: string };
  person: {
    name: string;
    nameLines: [string, string];
    jobTitle: string;
    sentence: string;
    email: string;
    place: string;
    country: string;
    github: string;
    linkedin: string;
    cv: string;
    avatar: string;
  };
  nav: { what: string; projects: string; about: string; contact: string };
  abilities: { title: string; text: string }[];
  layerNames: [string, string, string, string, string];
  projects: Project[];
  about: {
    title: string;
    text: string;
    years: { year: string; text: string }[];
  };
  contact: { title: string };
  ui: {
    skip: string;
    mainNav: string;
    switchLang: string;
    switchLangLabel: string;
    toggleTheme: string;
    back: string;
    openCase: string;
    play: string;
    systemsTitle: string;
    systemsAlso: string;
    today: string;
    nextProject: string;
    resume: string;
    copyEmail: string;
    emailCopied: string;
    openForm: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSend: string;
    formSending: string;
    formSent: string;
    formError: string;
    formNoConfig: string;
    notFoundTitle: string;
    notFoundLink: string;
  };
}
