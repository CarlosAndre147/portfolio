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
    "I am a full stack developer at DataClix, where I build systems for the real estate market with TypeScript, NestJS and Next.js. I take care of them from the database to the servers on AWS.",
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
  tools: { title: "Technologies" },
  about: {
    title: "About me",
    paragraphs: [
      "In the systems where I am the main developer, I decide the architecture and report directly to the owner of the company. I work with AI coding agents every day, mostly Claude Code and Cursor. In 2026 I also started to merge pull requests from colleagues.",
      "I live in São João del-Rei, in the state of Minas Gerais (UTC-3), and my English is at B2 level.",
    ],
    years: [
      {
        year: "2022",
        text: "I started a computer technician course at Senac and a degree in Systems Analysis and Development.",
      },
      { year: "2023", text: "I finished the technician course and joined DataClix in December." },
      { year: "2024", text: "I finished my degree and started the CRM and sales platform." },
      { year: "2025", text: "I started the finance side of the platform and created Skulled." },
      {
        year: "2026",
        text: "I took over a platform in Java, wrote a service in Go and created the MCP server.",
      },
    ],
  },
  contact: {
    title: "Contact",
    availability: "I am open to full stack roles, remote or with a move within Brazil, and to freelance work.",
  },
  page: { others: "Other projects" },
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
