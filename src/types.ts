export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  metrics?: { label: string; value: string };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  description: string;
  points: string[];
  tags: string[];
}

export interface Skill {
  name: string;
  level: number; // percentage 0-100
  category: 'frontend' | 'backend' | 'design' | 'database';
  iconName: string;
}

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'design' | 'database';
  title: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string; // url or initial-fallback
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
