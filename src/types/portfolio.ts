export type ProjectStatus = 'production' | 'active-development' | 'mvp';

export type DevlogCategory =
  | 'architecture'
  | 'feature'
  | 'performance'
  | 'security'
  | 'devops'
  | 'testing';

export interface ProfileLinks {
  portfolioUrl: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  email: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ProfileBadge {
  label: string;
  color: string;
  logo: string;
  logoColor?: string;
}

export interface CodeProfile {
  role: string;
  experience: {
    backend: string[];
    database: string[];
    frontend: string[];
    versioningAndInfra: string[];
  };
  currentProjects: string[];
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  greeting: string;
  bio: string;
  availability: string;
  links: ProfileLinks;
  codeProfile: CodeProfile;
  experienceSkills: SkillGroup[];
  currentProjectsStack: {
    title: string;
    subtitle: string;
    items: string[];
  };
  readmeBadges: {
    experience: ProfileBadge[];
    versioningAndInfra: ProfileBadge[];
    currentProjects: ProfileBadge[];
  };
}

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
