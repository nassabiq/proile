
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string[];
}
