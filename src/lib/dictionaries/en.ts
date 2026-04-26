import type { Dictionary } from "./types";

export const en: Dictionary = {
  navItems: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  personalInfo: {
    name: "Carlos André de Almeida",
    firstName: "Carlos André",
    lastName: "de Almeida",
    title: "Fullstack Developer",
    bio: "Fullstack Developer focused on NestJS, Next.js, and scalable architectures. I work from requirements gathering to production deployment, always emphasizing code quality, maintainability, and user experience.",
    aboutText:
      "I am a fullstack developer with experience in building digital products from scratch to deployment. My focus is on creating scalable, well-architected systems, paying close attention to both developer and end-user experiences. I work with the JavaScript/TypeScript ecosystem daily — NestJS on the backend, Next.js on the frontend — and have experience with Java and PHP in legacy projects. I believe good code is code that another dev can understand without explanation.",
    email: "carlosandrealmeida139@gmail.com",
    location: "Minas Gerais, Brazil",
    projectsDelivered: 4,
    availableForFreelance: true,
    socialLinks: [
      {
        name: "GitHub",
        url: "https://github.com/CarlosAndre147",
        icon: "FiGithub",
        ariaLabel: "GitHub Profile",
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/carlosandre147",
        icon: "FiLinkedin",
        ariaLabel: "LinkedIn Profile",
      },
    ],
    typewriterWords: ["NestJS", "Next.js", "Node.js", "Java"],
    cvPath: "/carlos_andre_cv.pdf",
    avatarPath: "/avatar.webp",
  },
  projects: [
    {
      id: "crm-imobiliaria",
      title: "Real Estate CRM",
      description:
        "ERP/CRM conceived and built from scratch. Features unit visualization, proposal tracking, e-signature contracts, billing, and a mobile app for clients.",
      stack: ["NestJS", "Next.js", "TypeScript", "MySQL"],
    },
    {
      id: "gestao-imoveis",
      title: "Property Management",
      description:
        "Complete refactoring of a legacy PHP system to a modern stack. SaaS integrated with a public website for browsing available properties.",
      stack: ["NestJS", "Next.js", "TypeScript", "MySQL"],
    },
    {
      id: "psicologia-online",
      title: "Online Psychology Platform",
      description:
        "SaaS platform for online consultations. Integrated session scheduling, payments, and an administrative reporting dashboard. Took over an unfinished project and refactored it.",
      stack: ["Java", "Vue.js", "PostgreSQL"],
    },
    {
      id: "skulled",
      title: "Skulled",
      description:
        "Animal skull identification game. Interactive daily challenge featuring Classic, Progressive Taxonomy, Speed Run, and Free Play modes. Active Discord community.",
      stack: ["Next.js", "TypeScript", "PostgreSQL"],
      liveUrl: "https://www.skulled.fun",
      isPersonal: true,
      badge: "Personal Project",
    },
  ],
  skillCategories: [
    {
      category: "Languages",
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
      category: "Databases",
      skills: [
        { name: "PostgreSQL", icon: "SiPostgresql" },
        { name: "MySQL", icon: "SiMysql" },
        { name: "MongoDB", icon: "SiMongodb" },
      ],
    },
    {
      category: "DevOps & Tools",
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
      title: "Fullstack Developer",
      company: "Dataclix",
      period: "Dec 2023 — Present",
      location: "São João del-Rei, MG, Brazil",
      responsibilities: [
        "Involved in the entire Software Development Life Cycle (SDLC): from requirements gathering and solution architecture to deployment and production maintenance.",
        "Developed a complete Real Estate CRM/ERP featuring unit management, proposals, and electronic signatures.",
        "Refactored legacy PHP systems into modern, scalable architectures using NestJS and Next.js.",
        "Maintained and evolved a SaaS platform for psychology clinics using Java and Vue.js.",
        "Worked in an agile environment following Scrum and Kanban methodologies."
      ],
    },
    {
      id: "ciberseguranca",
      type: "education",
      title: "Postgraduate in Cybersecurity",
      institution: "UFSJ - Federal University of São João del-Rei",
      period: "2025 — 2026",
    },
    {
      id: "ads",
      type: "education",
      title: "Technologist in Systems Analysis and Development",
      institution: "Uniaméricas Descomplica",
      period: "2022 — 2024",
    },
    {
      id: "tecnico",
      type: "education",
      title: "IT Technician",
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
    availableForFreelance: "Available for freelance",
    viewProjects: "View Projects",
    downloadCV: "Download CV",
    scrollDown: "Scroll Down",
    heroFocus: "focused on",
    about: "About me.",
    projectsDelivered: "Projects Delivered",
    clientSatisfaction: "Client Satisfaction",
    technicalSkills: "Technical Skills.",
    selectedProjects: "Selected Projects.",
    trajectory: "Trajectory.",
    trajectoryDescription: "My professional and academic journey, focused on building robust systems and continuous learning.",
    expProfessional: "Professional Experience",
    expEducation: "Education & Certifications",
    mainProjects: "Main Projects",
    contactTitle: "Let's talk.",
    contactDescription: "Have a project in mind or just want to say hi? Feel free to send me a message.",
    emailTitle: "E-mail",
    socialsTitle: "Socials",
    formName: "Name",
    formNamePlaceholder: "Your name",
    formEmail: "E-mail",
    formEmailPlaceholder: "your@email.com",
    formMessage: "Message",
    formMessagePlaceholder: "How can I help you?",
    formSubmit: "Send Message",
    formSubmitting: "Sending...",
    allRightsReserved: "All rights reserved.",
    blogComingSoon: "Blog coming soon.",
    blogDescription: "I'm preparing content about Next.js, software architecture, and real-world production experiences.",
    backToPortfolio: "Back to Portfolio",
    emailCopied: "Copied!",
    emailNotCopied: "Copy e-mail",
    toastMissingConfig: "Email configuration missing. Please use direct links.",
    toastSuccess: "Message sent successfully! I'll get back to you soon.",
    toastError: "Failed to send message. Please try again later.",
  }
};
