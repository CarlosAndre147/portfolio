import { casesIn, findCase, technologies, type Case } from "./cases";
import { dictionaries, person, type Dictionary } from "./dictionaries";
import { absoluteUrl, pagePath } from "./seo";
import { ownSystems, type Lang } from "./systems";

/* The text versions of the site, for AI assistants. The content is the same as on the pages,
   and only the sentences that connect the parts are written here. */

const COPY = {
  pt: {
    pages: "Páginas",
    links: "Contato e perfis",
    optional: "Opcional",
    drawing: "O desenho da página",
    stack: (names: string) => `Feito com ${names}.`,
    everyPage: "Cada endereço abaixo traz o mesmo texto da página do site, em Markdown.",
    fullText: "Todas as páginas em português",
    fullNote: "o texto completo do site num arquivo só",
    otherLang: "Site em inglês",
    otherNote: "as mesmas páginas em inglês",
  },
  en: {
    pages: "Pages",
    links: "Contact and profiles",
    optional: "Optional",
    drawing: "The drawing on the page",
    stack: (names: string) => `Built with ${names}.`,
    everyPage: "Each address below has the same text as the page on the site, in Markdown.",
    fullText: "Every page in English",
    fullNote: "the full text of the site in a single file",
    otherLang: "Site in Portuguese",
    otherNote: "the same pages in Portuguese",
  },
} as const;

export const markdownUrl = (path: string) => `${absoluteUrl(path)}.md`;

const document = (...blocks: (string | false | undefined)[]) =>
  `${blocks.filter(Boolean).join("\n\n")}\n`;

const link = (name: string, url: string, note?: string) =>
  `- [${name}](${url})${note ? `: ${note}` : ""}`;

/** "TypeScript, NestJS e Prisma", with the last word joined as each language does it. */
export const sentenceList = (lang: Lang, names: string[]) =>
  new Intl.ListFormat(dictionaries[lang].htmlLang, { type: "conjunction" }).format(names);

const profiles = ({ resume }: Dictionary) =>
  [
    link(person.email, `mailto:${person.email}`),
    link("GitHub", person.github),
    link("LinkedIn", person.linkedin),
    link(resume.label, absoluteUrl(resume.url)),
  ].join("\n");

export function homeMarkdown(lang: Lang): string {
  const { jobTitle, city, intro, projects, tools, about, contact } = dictionaries[lang];
  const cases = casesIn(lang);
  const list = (own: boolean) =>
    cases
      .filter(({ system }) => ownSystems.includes(system) === own)
      .flatMap(({ data, path }) => [
        `### [${data.title}](${markdownUrl(path)})`,
        [data.summary, data.status].filter(Boolean).join(" "),
      ]);
  return document(
    `# ${person.name}`,
    `${jobTitle}, ${city}.`,
    intro,
    `## ${projects.atWork}`,
    ...list(false),
    `## ${projects.own}`,
    ...list(true),
    `## ${tools.title}`,
    technologies(cases)
      .map(({ name, cases }) => `- ${name}: ${cases.map(({ data }) => data.title).join(", ")}`)
      .join("\n"),
    `## ${about.title}`,
    ...about.paragraphs,
    ...about.years.flatMap(({ year, text }) => [`### ${year}`, text]),
    `## ${contact.title}`,
    contact.availability,
    profiles(dictionaries[lang]),
  );
}

export function caseMarkdown({ data, entry, lang }: Case): string {
  const { page } = dictionaries[lang];
  return document(
    `# ${data.title}`,
    data.summary,
    data.role,
    COPY[lang].stack(sentenceList(lang, data.stack)),
    data.links.map(({ label, url }) => link(label, url)).join("\n"),
    entry.body?.replaceAll("\r\n", "\n").trim(),
    `## ${COPY[lang].drawing}`,
    data.drawing,
    data.related.length > 0 && `## ${page.related}`,
    data.related
      .map(({ to, text }) => {
        const other = findCase(lang, to);
        return link(other.data.title, markdownUrl(other.path), text);
      })
      .join("\n"),
  );
}

const pageLinks = (lang: Lang) =>
  [
    link(dictionaries[lang].title, markdownUrl(pagePath(lang)), dictionaries[lang].description),
    ...casesIn(lang).map(({ data, path }) => link(data.title, markdownUrl(path), data.summary)),
  ].join("\n");

/** llms.txt of one language, in the format proposed at llmstxt.org. */
export function llmsIndex(lang: Lang): string {
  const dict = dictionaries[lang];
  const copy = COPY[lang];
  const other = lang === "pt" ? "en" : "pt";
  return document(
    `# ${person.name}`,
    `> ${dict.description}`,
    dict.intro,
    copy.everyPage,
    `## ${copy.pages}`,
    pageLinks(lang),
    `## ${copy.links}`,
    profiles(dict),
    `## ${copy.optional}`,
    [
      link(copy.fullText, absoluteUrl(`/${lang}/llms-full.txt`), copy.fullNote),
      link(copy.otherLang, absoluteUrl(`/${other}/llms.txt`), copy.otherNote),
    ].join("\n"),
  );
}

/** The root llms.txt introduces the site in English and lists the pages of both languages. */
export function rootLlmsIndex(): string {
  const { en } = dictionaries;
  return document(
    `# ${person.name}`,
    `> ${en.description}`,
    en.intro,
    `The site is written in English and Portuguese. ${COPY.en.everyPage}`,
    "## Pages in English",
    pageLinks("en"),
    "## Páginas em português",
    pageLinks("pt"),
    `## ${COPY.en.links}`,
    profiles(en),
    `## ${COPY.en.optional}`,
    (["en", "pt"] as const)
      .map((lang) =>
        link(COPY[lang].fullText, absoluteUrl(`/${lang}/llms-full.txt`), COPY[lang].fullNote),
      )
      .join("\n"),
  );
}

/** All the pages of one language, one after the other. */
export const llmsFull = (lang: Lang) =>
  [homeMarkdown(lang), ...casesIn(lang).map(caseMarkdown)].join("\n---\n\n");

export const textResponse = (body: string, type: "plain" | "markdown") =>
  new Response(body, { headers: { "Content-Type": `text/${type}; charset=utf-8` } });
