export type ProjectStatus = 'production' | 'active-development' | 'mvp';

export type DevlogCategory =
  | 'architecture'
  | 'feature'
  | 'performance'
  | 'security'
  | 'devops'
  | 'testing';

export interface ArchitectureLayer {
  layer: string;
  tech: string;
  responsibility: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  problem: string;
  solution: string;
  stack: string[];
  architecture: ArchitectureLayer[];
  highlights: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface DevlogEntry {
  id: string;
  date: string;
  projectSlug: string;
  projectName: string;
  category: DevlogCategory;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  commitRef?: string;
  metrics?: string[];
}
