/**
 * Types stricts pour le Portfolio Professionnel de OUATTARA ALI.
 * Conforme au Cahier des charges v1.0.
 */

export type ProjectStatus = "Terminé" | "En cours";

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  objectives: string[];
  features: string[];
  technologies: string[];
  status: ProjectStatus;
  coverImage: string;
  screenshots: string[];
  clientOrContext?: string;
  role?: string;
  completionDate?: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  needsSolved: string[];
  features: string[];
  whatsappMessage: string;
  iconName: "Globe" | "ShoppingBag" | "Code" | "Building" | "Cpu" | "Smartphone";
}

export type SkillLevel =
  | "Maîtrise"
  | "En apprentissage"
  | "Utilisé avec assistance";

export type SkillCategory =
  | "Langages & Frameworks"
  | "Bases de données"
  | "Outils de développement";

export interface Skill {
  name: string;
  level: SkillLevel;
  category: SkillCategory;
  iconName?: string;
}

export interface AcademicEducation {
  domain: string;
  establishment: string;
  degree: string;
  location: string;
  statusText: string;
}

export interface ProfessionalObjective {
  title: string;
  badge: string;
  description: string;
  pillars: string[];
}

export interface ProfileData {
  fullName: string;
  title: string;
  signature: string;
  shortBio: string;
  officialBioParagraphs: string[];
  location: {
    city: string;
    country: string;
    display: string;
  };
  contact: {
    email: string;
    phone: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
  };
  socials: {
    github?: string;
    linkedin?: string;
  };
}

