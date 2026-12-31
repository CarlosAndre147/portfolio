import type { Dictionary } from "./types.ts";

export const pt: Dictionary = {
  lang: "pt",
  htmlLang: "pt-BR",
  locale: "pt_BR",
  title: "Carlos André de Almeida, desenvolvedor full stack",
  description:
    "Desenvolvedor full stack em Minas Gerais. Escrevo sistemas de vendas, cobrança e gestão em TypeScript, NestJS e Next.js e cuido deles na AWS.",
  jobTitle: "Desenvolvedor Full Stack",
  city: "São João del-Rei",
  resume: { label: "Currículo em PDF", url: "/Carlos-Andre-de-Almeida-Curriculo.pdf" },
  intro:
    "Sou desenvolvedor full stack na DataClix, onde faço sistemas para o mercado imobiliário com TypeScript, NestJS e Next.js. Cuido deles do banco de dados até os servidores na AWS.",
  nav: {
    label: "Navegação principal",
    resume: "Currículo",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato",
  },
  projects: { atWork: "Na DataClix", own: "Por conta própria" },
  layers: {
    interface: "Interface",
    api: "API",
    database: "Banco de dados",
    integrations: "Integrações",
    server: "Servidor",
  },
  tools: { title: "Tecnologias" },
  about: {
    title: "Sobre",
    paragraphs: [
      "Nos sistemas em que sou o desenvolvedor principal, decido a arquitetura e respondo direto ao dono da empresa. Programo com agentes de IA todos os dias, principalmente Claude Code e Cursor. Em 2026 também comecei a integrar pull requests de colegas.",
      "Moro em São João del-Rei, em Minas Gerais, e meu inglês é B2.",
    ],
    years: [
      {
        year: "2022",
        text: "Entrei no técnico em informática do Senac e na faculdade de Análise e Desenvolvimento de Sistemas.",
      },
      { year: "2023", text: "Terminei o técnico e, em dezembro, comecei na DataClix." },
      { year: "2024", text: "Terminei a faculdade e comecei a plataforma de CRM e vendas." },
      { year: "2025", text: "Comecei o financeiro da plataforma e criei o Skulled." },
      {
        year: "2026",
        text: "Assumi uma plataforma em Java, escrevi um serviço em Go e criei o servidor MCP.",
      },
    ],
  },
  contact: {
    title: "Contato",
    availability:
      "Aceito vagas full stack, remotas ou com mudança dentro do Brasil, e também trabalhos freelance.",
  },
  page: { others: "Outros projetos" },
  ui: {
    skip: "Pular para o conteúdo",
    otherLang: "English",
    darkTheme: "Tema escuro",
    copyEmail: "Copiar e-mail",
    emailCopied: "E-mail copiado",
    name: "Nome",
    email: "E-mail",
    message: "Mensagem",
    send: "Enviar mensagem",
    sending: "Enviando",
    sent: "Mensagem enviada",
    sendError: "A mensagem não foi enviada. Tente de novo ou escreva para o meu e-mail.",
    formOff: "O formulário está fora do ar. Escreva para o meu e-mail.",
    notFound: "Esta página não existe",
    goHome: "Ir para a página inicial",
  },
};
