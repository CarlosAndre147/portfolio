import type { Dictionary } from "./types";

export const pt: Dictionary = {
  navItems: [
    { label: "Sobre", href: "#about" },
    { label: "Habilidades", href: "#skills" },
    { label: "Projetos", href: "#projects" },
    { label: "Experiência", href: "#experience" },
    { label: "Contato", href: "#contact" },
  ],
  personalInfo: {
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
    cvPath: "/cv_carlos_andre.pdf",
    avatarPath: "/avatar.webp",
  },
  projects: [
    {
      id: "crm-imobiliaria",
      title: "CRM Imobiliária",
      description:
        "ERP/CRM concebido e desenvolvido do zero. Visualização de unidades, acompanhamento de propostas, contratos com assinatura eletrônica, emissão de boletos e app mobile para clientes.",
      stack: ["NestJS", "Next.js", "TypeScript", "MySQL"],
    },
    {
      id: "gestao-imoveis",
      title: "Gestão de Imóveis",
      description:
        "Refatoração completa de sistema legado em PHP para stack moderna. SaaS integrado a site público para visualização de imóveis disponíveis.",
      stack: ["NestJS", "Next.js", "TypeScript", "MySQL"],
    },
    {
      id: "psicologia-online",
      title: "Plataforma de Psicologia",
      description:
        "Plataforma SaaS para consultas online. Agendamento de sessões, pagamentos integrados e painel administrativo de relatórios. Assumi projeto inacabado e refatorei.",
      stack: ["Java", "Vue.js", "PostgreSQL"],
    },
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
  ],
  skillCategories: [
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
        { name: "AWS", icon: "FaAws" },
        { name: "Docker", icon: "SiDocker" },
      ],
    },
  ],
  experiences: [
    {
      id: "dataclix",
      type: "work",
      title: "Desenvolvedor Fullstack",
      company: "Dataclix",
      period: "Dez 2023 — Presente",
      location: "São João del-Rei, MG",
      responsibilities: [
        "Atuação em todo o ciclo de vida (SDLC): desde o levantamento de requisitos e arquitetura de solução até o deploy e manutenção em produção.",
        "Desenvolvimento de CRM/ERP Imobiliário completo com gestão de unidades, propostas e assinatura eletrônica.",
        "Refatoração de sistemas legados PHP para arquiteturas modernas e escaláveis em NestJS/Next.js.",
        "Manutenção e evolução de plataforma SaaS para clínicas de psicologia (Java/Vue.js).",
        "Trabalho em ambiente ágil utilizando metodologias Scrum e Kanban."
      ],
    },
    {
      id: "ciberseguranca",
      type: "education",
      title: "Pós-graduação em Cibersegurança",
      institution: "UFSJ - Univ. Federal de São João del-Rei",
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
    {
      id: "angela-yu",
      type: "certification",
      title: "The Complete Web Development Bootcamp",
      institution: "Angela Yu (Udemy)",
      period: "2023",
    }
  ],
  common: {
    availableForFreelance: "Disponível para freela",
    viewProjects: "Ver Projetos",
    downloadCV: "Baixar CV",
    scrollDown: "Role para baixo",
    heroFocus: "focado em",
    about: "Sobre mim.",
    projectsDelivered: "Projetos Entregues",
    clientSatisfaction: "Satisfação dos Clientes",
    technicalSkills: "Habilidades Técnicas.",
    selectedProjects: "Projetos Selecionados.",
    trajectory: "Trajetória.",
    trajectoryDescription: "Minha jornada profissional e acadêmica, focada em construção de sistemas robustos e aprendizado contínuo.",
    expProfessional: "Experiência Profissional",
    expEducation: "Educação & Certificações",
    mainProjects: "Principais Projetos",
    contactTitle: "Vamos conversar.",
    contactDescription: "Tem um projeto em mente ou apenas quer dar um oi? Sinta-se à vontade para me mandar uma mensagem.",
    emailTitle: "E-mail",
    socialsTitle: "Redes",
    formName: "Nome",
    formNamePlaceholder: "Seu nome",
    formEmail: "E-mail",
    formEmailPlaceholder: "seu@email.com",
    formMessage: "Mensagem",
    formMessagePlaceholder: "Como posso te ajudar?",
    formSubmit: "Enviar Mensagem",
    formSubmitting: "Enviando...",
    allRightsReserved: "Todos os direitos reservados.",
    blogComingSoon: "Blog em breve.",
    blogDescription: "Estou preparando conteúdo sobre Next.js, arquitetura de software e experiências reais em produção.",
    backToPortfolio: "Voltar para o Portfólio",
    emailCopied: "Copiado!",
    emailNotCopied: "Copiar e-mail",
    toastMissingConfig: "Configuração de e-mail ausente. Tente pelos links diretos.",
    toastSuccess: "Mensagem enviada com sucesso! Retornarei em breve.",
    toastError: "Erro ao enviar mensagem. Por favor, tente novamente.",
  }
};
