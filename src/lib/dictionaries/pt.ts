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
    "Sou desenvolvedor full stack em Minas Gerais. Desde dezembro de 2023 trabalho na DataClix, uma fábrica de software, em sistemas que incorporadoras e imobiliárias usam para vender e cobrar. Escrevo em TypeScript, com NestJS, React e Next.js, e cuido dos bancos MySQL e PostgreSQL e dos servidores na AWS.",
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
  tools: {
    title: "Em quantos projetos usei cada tecnologia",
    usedIn: (projects) => `Usei em ${projects}.`,
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Moro em São João del-Rei, em Minas Gerais. A DataClix atende o mercado imobiliário e outros setores. Nos sistemas em que sou o desenvolvedor principal, decido a arquitetura e respondo direto ao dono.",
      "Programo com agentes de IA todos os dias, principalmente Claude Code e Cursor. Começo pelo plano da mudança e testo antes de subir o código. Em 2026 também passei a revisar e integrar pull requests de colegas.",
      "Meu inglês é intermediário avançado, no nível B2.",
    ],
    years: [
      {
        year: "2022",
        text: "Entrei no técnico em informática do Senac e no tecnólogo em Análise e Desenvolvimento de Sistemas da Uniaméricas Descomplica.",
      },
      { year: "2023", text: "Terminei o técnico e, em dezembro, comecei na DataClix." },
      {
        year: "2024",
        text: "Reescrevi em NestJS um sistema para imobiliárias que era em PHP e comecei a plataforma de CRM e vendas. Terminei a faculdade no mesmo ano.",
      },
      {
        year: "2025",
        text: "Comecei o financeiro da plataforma, com boletos e reajustes. Em dezembro criei o Skulled.",
      },
      {
        year: "2026",
        text: "Juntei os bancos de dados de dois clientes, assumi uma plataforma em Java, escrevi um serviço em Go e criei o servidor MCP da plataforma de vendas.",
      },
    ],
  },
  contact: {
    title: "Contato",
    availability:
      "Aceito conversar sobre vagas full stack, remotas ou com mudança dentro do Brasil, e também sobre trabalhos freelance.",
  },
  page: { related: "Com quais sistemas este conversa", others: "Outros projetos" },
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
