import type { Dictionary, Lang, Project } from "./dictionaries/types";
import { getDictionary } from "./dictionaries";
import { absoluteUrl, pagePath, supportedLanguages } from "./seo";

/* As versões em texto do site, para assistentes de IA. Todo o conteúdo vem dos
   dicionários; aqui ficam só as frases que ligam uma parte à outra. */

const COPY = {
  pt: {
    pages: "Páginas",
    links: "Contato e perfis",
    optional: "Opcional",
    email: (email: string) => `O e-mail para contato é ${email}.`,
    everyPage: "Cada endereço abaixo traz o mesmo texto da página do site, em Markdown.",
    fullText: "Todas as páginas em português",
    fullNote: "o texto completo do site num arquivo só",
    play: (url: string) => `O jogo fica em ${url}.`,
    otherLang: "Site em inglês",
    otherNote: "as mesmas páginas em inglês",
  },
  en: {
    pages: "Pages",
    links: "Contact and profiles",
    optional: "Optional",
    email: (email: string) => `The contact email is ${email}.`,
    everyPage: "Each address below has the same text as the page on the site, in Markdown.",
    fullText: "Every page in English",
    fullNote: "the full text of the site in a single file",
    play: (url: string) => `The game is at ${url}.`,
    otherLang: "Site in Portuguese",
    otherNote: "the same pages in Portuguese",
  },
} as const;

export const markdownUrl = (lang: Lang, project?: Project) =>
  `${absoluteUrl(pagePath(lang, project))}.md`;

const document = (...blocks: (string | false | undefined)[]) =>
  `${blocks.filter(Boolean).join("\n\n")}\n`;

const link = (name: string, url: string, note?: string) =>
  `- [${name}](${url})${note ? `: ${note}` : ""}`;

const profiles = ({ person, ui }: Dictionary) =>
  [
    link("GitHub", person.github),
    link("LinkedIn", person.linkedin),
    link(`${ui.resume} (PDF)`, absoluteUrl(person.cv)),
  ].join("\n");

function homeMarkdown(dict: Dictionary): string {
  const { person, abilities, projects, layerNames, about, contact, nav, ui, lang } = dict;
  return document(
    `# ${person.name}`,
    `${person.jobTitle}, ${person.place}.`,
    person.sentence,
    `## ${nav.what}`,
    ...abilities.flatMap(({ title, text }) => [`### ${title}`, text]),
    `## ${nav.projects}`,
    ...projects.flatMap((project) => [
      `### [${project.title}](${markdownUrl(lang, project)})`,
      project.summary,
      `${project.stack}.`,
    ]),
    `## ${ui.systemsTitle}`,
    [
      `| | ${layerNames.join(" | ")} |`,
      `|${" --- |".repeat(layerNames.length + 1)}`,
      ...projects.map(({ title, layers }) => {
        const cells = layerNames.map((_, i) => layers.find(({ index }) => index === i)?.tech ?? "");
        return `| ${[title, ...cells].join(" | ")} |`;
      }),
    ].join("\n"),
    ui.systemsAlso,
    `## ${about.title}`,
    about.text,
    ...about.years.flatMap(({ year, text }) => [`### ${year}`, text]),
    `## ${nav.contact}`,
    contact.title,
    COPY[lang].email(person.email),
    profiles(dict),
  );
}

function projectMarkdown(dict: Dictionary, project: Project): string {
  const { layerNames, ui, lang } = dict;
  return document(
    `# ${project.title}`,
    project.summary,
    project.context,
    `${project.stack}.`,
    project.liveUrl && COPY[lang].play(project.liveUrl),
    ...project.layers.flatMap(({ index, tech, text }) => [
      `## ${layerNames[index]}`,
      `**${tech}**`,
      text,
    ]),
    ...project.decisions.flatMap(({ title, text }) => [`## ${title}`, text]),
    `## ${ui.today}`,
    project.today,
  );
}

export const pageMarkdown = (dict: Dictionary, project?: Project) =>
  project ? projectMarkdown(dict, project) : homeMarkdown(dict);

const pageLinks = (dict: Dictionary) =>
  [
    link(dict.meta.title, markdownUrl(dict.lang), dict.meta.description),
    ...dict.projects.map((project) =>
      link(project.title, markdownUrl(dict.lang, project), project.summary),
    ),
  ].join("\n");

/** llms.txt de um idioma, no formato proposto em llmstxt.org. */
export function llmsIndex(dict: Dictionary): string {
  const { person, meta, lang } = dict;
  const copy = COPY[lang];
  const other = lang === "pt" ? "en" : "pt";
  return document(
    `# ${person.name}`,
    `> ${meta.description}`,
    `${person.sentence} ${copy.email(person.email)}`,
    copy.everyPage,
    `## ${copy.pages}`,
    pageLinks(dict),
    `## ${copy.links}`,
    profiles(dict),
    `## ${copy.optional}`,
    [
      link(copy.fullText, absoluteUrl(`/${lang}/llms-full.txt`), copy.fullNote),
      link(copy.otherLang, absoluteUrl(`/${other}/llms.txt`), copy.otherNote),
    ].join("\n"),
  );
}

/** O llms.txt da raiz apresenta o site em inglês e lista as páginas dos dois idiomas. */
export function rootLlmsIndex(): string {
  const [pt, en] = supportedLanguages.map(getDictionary);
  const { person, meta } = en;
  return document(
    `# ${person.name}`,
    `> ${meta.description}`,
    `${person.sentence} ${COPY.en.email(person.email)}`,
    `The site is written in English and Portuguese. ${COPY.en.everyPage}`,
    "## Pages in English",
    pageLinks(en),
    "## Páginas em português",
    pageLinks(pt),
    `## ${COPY.en.links}`,
    profiles(en),
    `## ${COPY.en.optional}`,
    [en, pt]
      .map(({ lang }) =>
        link(COPY[lang].fullText, absoluteUrl(`/${lang}/llms-full.txt`), COPY[lang].fullNote),
      )
      .join("\n"),
  );
}

/** Todas as páginas de um idioma, uma depois da outra. */
export const llmsFull = (dict: Dictionary) =>
  [undefined, ...dict.projects].map((project) => pageMarkdown(dict, project)).join("\n---\n\n");

export const textResponse = (body: string, type: "plain" | "markdown", headers?: HeadersInit) =>
  new Response(body, { headers: { "Content-Type": `text/${type}; charset=utf-8`, ...headers } });
