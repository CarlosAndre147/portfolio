import type {
  PersonalInfo,
  Project,
  SkillCategory,
  Experience,
  NavItem,
} from "./types";

// ========================================
// Navegação
// ========================================

export const navItems: NavItem[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];

// ========================================
// Informações Pessoais
// ========================================

export const personalInfo: PersonalInfo = {
  name: "Carlos André de Almeida",
  firstName: "Carlos André",
  lastName: "de Almeida",
  title: "Desenvolvedor Fullstack",
  bio: "Desenvolvedor Fullstack com foco em NestJS, Next.js e arquiteturas escaláveis. Atuo desde o levantamento de requisitos até o deploy em produção, sempre com atenção à qualidade, manutenibilidade e experiência do usuário.",
  aboutText:
    "Sou desenvolvedor fullstack com experiência em construir produtos digitais do zero ao deploy. Meu foco é criar sistemas escaláveis e bem arquitetados, com atenção tanto à experiência do desenvolvedor quanto à do usuário final. Trabalho com o ecossistema JavaScript/TypeScript no dia a dia — NestJS no backend, Next.js no frontend — e tenho experiência com Java e PHP em projetos legados. Acredito que código bom é código que outro dev entende sem precisar de explicação.",
  email: "carlosandrealmeida139@gmail.com",
  location: "Minas Gerais, Brasil",
  projectsDelivered: 4,
  availableForFreelance: true,
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/CarlosAndre147",
      icon: "FiGithub",
      ariaLabel: "Perfil no GitHub",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/carlosandre147",
      icon: "FiLinkedin",
      ariaLabel: "Perfil no LinkedIn",
    },
  ],
  typewriterWords: ["NestJS", "Next.js", "Node.js", "Java"],
  cvPath: "/cv-carlos-andre.pdf",
  avatarPath: "/avatar.jpg",
};

// ========================================
// Projetos
// ========================================

export const projects: Project[] = [
  {
    id: "skulled",
    title: "Skulled",
    description:
      "Jogo de identificação de crânios de animais. Daily challenge interativo com modos Classic, Progressive Taxonomy, Speed Run e Free Play. Comunidade ativa no Discord.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    liveUrl: "https://www.skulled.fun",
    isPersonal: true,
    badge: "Projeto Pessoal",
  },
  {
    id: "crm-imobiliaria",
    title: "CRM Imobiliária",
    description:
      "ERP/CRM concebido e desenvolvido do zero. Visualização de unidades, acompanhamento de propostas, contratos com assinatura eletrônica, emissão de boletos e app mobile para clientes.",
    stack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "gestao-imoveis",
    title: "Gestão de Imóveis",
    description:
      "Refatoração completa de sistema legado em PHP para stack moderna. SaaS integrado a site público para visualização de imóveis disponíveis.",
    stack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "psicologia-online",
    title: "Plataforma de Psicologia",
    description:
      "Plataforma SaaS para consultas online. Agendamento de sessões, pagamentos integrados e painel administrativo de relatórios. Assumi projeto inacabado e refatorei.",
    stack: ["Java", "Vue.js", "PostgreSQL"],
  },
];

// ========================================
// Habilidades
// ========================================

export const skillCategories: SkillCategory[] = [
  {
    category: "Linguagens",
    skills: [
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "Java", icon: "SiOpenjdk" },
      { name: "PHP", icon: "SiPhp" },
      { name: "SQL", icon: "SiPostgresql" },
    ],
  },
  {
    category: "Frameworks",
    skills: [
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "React", icon: "SiReact" },
      { name: "NestJS", icon: "SiNestjs" },
      { name: "Node.js", icon: "SiNodedotjs" },
      { name: "Vue.js", icon: "SiVuedotjs" },
    ],
  },
  {
    category: "Bancos de Dados",
    skills: [
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MySQL", icon: "SiMysql" },
      { name: "MongoDB", icon: "SiMongodb" },
    ],
  },
  {
    category: "DevOps & Ferramentas",
    skills: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "AWS", icon: "SiAmazonwebservices" },
      { name: "Docker", icon: "SiDocker" },
    ],
  },
];

// ========================================
// Experiência & Formação
// ========================================

export const experiences: Experience[] = [
  {
    id: "dataclix",
    type: "work",
    title: "Desenvolvedor Fullstack",
    company: "Dataclix",
    period: "Dez 2023 — Presente",
    location: "São João del-Rei, MG",
    responsibilities: [
      "Atuação em todas as etapas: requisitos, arquitetura, implementação, deploy e manutenção",
      "Participação em code reviews e ciclos ágeis (Scrum, Kanban)",
    ],
    projects: [
      {
        name: "CRM para Imobiliária",
        description:
          "ERP/CRM concebido do zero até produção com assinatura eletrônica e app mobile.",
        stack: ["NestJS", "Next.js"],
      },
      {
        name: "Sistema de Gestão de Imóveis",
        description:
          "Refatoração de sistema legado PHP para stack moderna com site público integrado.",
        stack: ["NestJS", "Next.js"],
      },
      {
        name: "Plataforma de Psicologia Online",
        description:
          "Manutenção, refatoração e implementação de features em plataforma SaaS de consultas.",
        stack: ["Java", "Vue.js"],
      },
    ],
  },
  {
    id: "ciberseguranca",
    type: "education",
    title: "Lato Sensu em Cibersegurança",
    institution: "UFSJ",
    period: "2025 — 2026",
  },
  {
    id: "ads",
    type: "education",
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "Uniaméricas Descomplica",
    period: "2022 — 2024",
  },
  {
    id: "tecnico",
    type: "education",
    title: "Técnico em Informática",
    institution: "Senac",
    period: "2022 — 2023",
  },
];
