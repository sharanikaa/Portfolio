export interface ProfileData {
  name: string;
  location: string;
  role: string;
  email: string;
  education: {
    degree: string;
    institution: string;
    duration: string;
    cgpa: string;
  };
  headline: string;
  tagline: string;
  bio: string;
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  result?: string;
  technologies: string[];
  highlights?: string[];
  architecture?: string[];
  features?: string[];
  deployment?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  iconName: string;
  verificationUrl?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  description: string;
}
