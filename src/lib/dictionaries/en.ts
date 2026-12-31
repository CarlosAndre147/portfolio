import type { Dictionary } from "./types.ts";

export const en: Dictionary = {
  lang: "en",
  htmlLang: "en",
  locale: "en_US",
  title: "Carlos André de Almeida, full stack developer",
  description:
    "Full stack developer in Brazil. I build systems for sales, billing and property management with TypeScript, NestJS and Next.js, and I run them on AWS.",
  jobTitle: "Full Stack Developer",
  city: "São João del-Rei",
  resume: { label: "Résumé (PDF)", url: "/Carlos-Andre-de-Almeida-Resume.pdf" },
  intro:
    "I am a full stack developer in Brazil. Since December 2023 I have worked at DataClix, a software company, on systems that property developers and real estate agencies use to sell and to charge their clients. I write TypeScript with NestJS, React and Next.js, and I take care of the MySQL and PostgreSQL databases and the servers on AWS.",
  nav: {
    label: "Main navigation",
    resume: "Résumé",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  projects: { atWork: "At DataClix", own: "On my own" },
  layers: {
    interface: "Interface",
    api: "API",
    database: "Database",
    integrations: "Integrations",
    server: "Server",
  },
  tools: {
    title: "How many projects used each technology",
    usedIn: (projects) => `Used in ${projects}.`,
  },
  about: {
    title: "About me",
    paragraphs: [
      "I live in São João del-Rei, a city in the state of Minas Gerais. DataClix works for the real estate market and for other clients. In the systems where I am the main developer, I decide the architecture and report directly to the owner.",
      "I work with AI coding agents every day, mostly Claude Code and Cursor. I start from a plan for the change and test before the code ships. In 2026 I also started to review and merge pull requests from colleagues.",
      "My English is upper-intermediate, at B2 level.",
    ],
    years: [
      {
        year: "2022",
        text: "I started a computer technician course at Senac and a technologist degree in Systems Analysis and Development at Uniaméricas Descomplica.",
      },
      { year: "2023", text: "I finished the technician course and joined DataClix in December." },
      {
        year: "2024",
        text: "I rewrote a PHP system for real estate agencies in NestJS and started the CRM and sales platform. I also finished my degree.",
      },
      {
        year: "2025",
        text: "I started the finance side of the platform. In December I created Skulled.",
      },
      {
        year: "2026",
        text: "I merged the databases of two clients, took over a platform in Java, wrote a service in Go and created the MCP server of the sales platform.",
      },
    ],
  },
  contact: {
    title: "Contact",
    availability: "I am open to full stack roles, remote or with a move within Brazil, and to freelance work.",
  },
  page: { related: "Systems it talks to", others: "Other projects" },
  ui: {
    skip: "Skip to content",
    otherLang: "Português",
    darkTheme: "Dark theme",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending",
    sent: "Message sent",
    sendError: "The message was not sent. Try again or write to my email.",
    formOff: "The form is not working right now. Please write to my email.",
    notFound: "This page does not exist",
    goHome: "Go to the home page",
  },
};
