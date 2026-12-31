import type { Lang } from "../systems.ts";

export interface Dictionary {
  lang: Lang;
  htmlLang: string;
  locale: string;
  /** Title and description for search engines and shared links. */
  title: string;
  description: string;
  jobTitle: string;
  city: string;
  resume: { label: string; url: string };
  intro: string;
  nav: { label: string; home: string; projects: string; about: string; contact: string };
  projects: { atWork: string; own: string };
  tools: { title: string; usedIn: (projects: string) => string };
  about: { title: string; paragraphs: string[]; years: { year: string; text: string }[] };
  contact: { title: string; availability: string };
  /** Pages of the projects. */
  page: { doors: string; others: string };
  ui: {
    skip: string;
    otherLang: string;
    darkTheme: string;
    copyEmail: string;
    emailCopied: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    sendError: string;
    formOff: string;
    notFound: string;
    goHome: string;
  };
}
