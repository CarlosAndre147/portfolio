export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  isPersonal?: boolean;
  badge?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon: string; // react-icons key
}

export interface Experience {
  id: string;
  type: "work" | "education" | "certification";
  title: string;
  company?: string;
  institution?: string;
  period: string;
  location?: string;
  description?: string;
  responsibilities?: string[];
  projects?: ExperienceProject[];
}

export interface ExperienceProject {
  name: string;
  description: string;
  stack: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  ariaLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  bio: string;
  aboutText: string;
  email: string;
  location: string;
  projectsDelivered: number;
  availableForFreelance: boolean;
  socialLinks: SocialLink[];
  typewriterWords: string[];
  cvPath: string;
  avatarPath: string;
}
