import rawData from "./portfolioData.json";

export interface Project {
  id: string;
  title: string;
  category: 'Embedded' | 'IoT' | 'Web Dev' | 'AI-ML';
  description: string;
  longDescription?: string;
  image: string;
  github: string;
  demo?: string;
  tags: string[];
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  dates: string;
  outcomes: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Education {
  course: string;
  institution: string;
  year: string;
  grade: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  roles: string[];
  oneLiner: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  phone: string;
  location: string;
  projects: Project[];
  experience: Experience[];
  skills: SkillCategory[];
  education: Education[];
}

export const portfolioData: PortfolioData = rawData as unknown as PortfolioData;
