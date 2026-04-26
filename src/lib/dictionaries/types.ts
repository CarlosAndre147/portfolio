import type { PersonalInfo, Project, SkillCategory, Experience, NavItem } from "../types";

export interface Dictionary {
  navItems: NavItem[];
  personalInfo: PersonalInfo;
  projects: Project[];
  skillCategories: SkillCategory[];
  experiences: Experience[];
  common: {
    availableForFreelance: string;
    viewProjects: string;
    downloadCV: string;
    scrollDown: string;
    heroFocus: string;
    about: string;
    projectsDelivered: string;
    clientSatisfaction: string;
    technicalSkills: string;
    selectedProjects: string;
    trajectory: string;
    trajectoryDescription: string;
    expProfessional: string;
    expEducation: string;
    mainProjects: string;
    contactTitle: string;
    contactDescription: string;
    emailTitle: string;
    socialsTitle: string;
    formName: string;
    formNamePlaceholder: string;
    formEmail: string;
    formEmailPlaceholder: string;
    formMessage: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    formSubmitting: string;
    allRightsReserved: string;
    blogComingSoon: string;
    blogDescription: string;
    backToPortfolio: string;
    emailCopied: string;
    emailNotCopied: string;
    toastMissingConfig: string;
    toastSuccess: string;
    toastError: string;
  };
}
