import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  name: string;
  href: string;
};

export type HeroData = {
  name: string;
  title: string;
  description: string;
  callToAction: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type AboutData = {
  description: string;
  skills: Skill[];
};

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: LucideIcon;
};

export type ContactData = {
  title: string;
  description: string;
  socials: SocialLink[];
};

export type PortfolioData = {
  nav: NavItem[];
  hero: HeroData;
  projects: Project[];
  about: AboutData;
  education: EducationItem[];
  contact: ContactData;
};
