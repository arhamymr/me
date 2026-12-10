export interface ProjectBadge {
  label: string;
  url?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline?: string;
  description: string;
  longDescription?: string;
  tags: string[];
  badges?: ProjectBadge[];
  category: 'all' | 'frontend' | 'backend' | 'systems';
  link: string;
  displayUrl?: string;
  github?: string;
  stars?: number;
  featured?: boolean;
  previewImage?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  overview: string;
  tag: string;
  date: string;
  readTime: string;
  fullContent: string[];
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  highlights?: string[];
  skills: string[];
  previewImage?: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level?: string }[];
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  headline: string;
  location: string;
  updatedAt: string;
  timezoneLabel: string;
  email: string;
  status: string;
  github: string;
  linkedin: string;
  instagram: string;
  avatarUrl: string;
  about: string[];
  skillGroups: SkillGroup[];
  experiences: Experience[];
  projects: Project[];
  posts: BlogPost[];
}
