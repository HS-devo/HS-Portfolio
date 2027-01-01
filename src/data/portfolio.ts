import type { LucideIcon } from 'lucide-react';
import { GraduationCap, Cpu, Trophy } from 'lucide-react';

export type EmbeddedProjectId = 'noise-exposure-analytics' | 'zero-incident-simulator';

export interface FeaturedProject {
  id: EmbeddedProjectId;
  hash: `#${EmbeddedProjectId}`;
  title: string;
  subtitle: string;
  summary: string;
  accentColor: 'var(--accent-orange)' | 'var(--accent-blue)';
  metrics: string[];
  tags: string[];
  embedPath: string;
  standalonePath: string;
  iframeBgClass: string;
  iframeTitle: string;
  allow?: string;
  repoUrl?: string;
}

export interface PipelineItem {
  id: 'education' | 'projects' | 'honors';
  title: string;
  label: string;
  icon: LucideIcon;
  iconColor: string;
  borderClassName: string;
}

export const PROFILE_LINKS = {
  linkedin: 'https://www.linkedin.com/in/hassanonline',
  github: 'https://github.com/HS-devo',
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'noise-exposure-analytics',
    hash: '#noise-exposure-analytics',
    title: 'NIOSH Noise Exposure Analytics',
    subtitle: 'Automated OHS Pipeline & Predictive Modeling',
    summary:
      'End-to-end data science suite built on public CDC/NIOSH HHE noise dosimetry data. Replaces manual spreadsheets with an automated pipeline, interactive risk explorer, and auditable tree-based models that flag >= 85 dBA REL exceedances and estimate 8-hour TWA levels.',
    accentColor: 'var(--accent-orange)',
    metrics: ['1,479 Records', '88.06% Test Acc', '2.63 dBA MAE', '0.946 AUC'],
    tags: ['Python', 'NumPy / SciPy', 'CART & Random Forest', 'Interactive Dashboard'],
    embedPath: 'noise-exposure-dashboard/index.html?embed=1',
    standalonePath: 'noise-exposure-dashboard/index.html',
    iframeBgClass: 'bg-slate-50',
    iframeTitle: 'NIOSH Noise Exposure Analytics & Predictive Modeling Dashboard',
    repoUrl: 'https://github.com/HS-devo/noise-exposure-ohs',
  },
  {
    id: 'zero-incident-simulator',
    hash: '#zero-incident-simulator',
    title: 'Zero-Incident Simulator',
    subtitle: 'Interactive Workplace Safety Arcade Simulation',
    summary:
      'A minimalist, satirical workplace safety arcade simulation exploring hazard recognition, intervention timing, and human factors on active job sites—designed to make frontline risk concepts memorable and interactive.',
    accentColor: 'var(--accent-blue)',
    metrics: ['Playable In-Browser', 'Interactive Hazards', 'Zero-Install Web App'],
    tags: ['TypeScript', 'React', 'Simulation', 'OHS Training'],
    embedPath: 'zero-incident-simulator/index.html',
    standalonePath: 'zero-incident-simulator/index.html',
    iframeBgClass: 'bg-zinc-950',
    iframeTitle: 'Zero-Incident Simulator',
    allow: 'autoplay',
  },
];

export const ADDITIONAL_RESEARCH: string[] = [
  'Accidents data analysis system for amusement rides',
  'Microbial Fuel Cell research',
  'Magnetorheological Fluids study',
  'Alfred — Smart cane for navigation and safety',
];

export const PIPELINE_ITEMS: PipelineItem[] = [
  {
    id: 'education',
    title: 'Education',
    label: 'Academic Background',
    icon: GraduationCap,
    iconColor: 'var(--accent-blue)',
    borderClassName: 'border-t-4 border-t-[var(--accent-blue)]',
  },
  {
    id: 'projects',
    title: 'Projects',
    label: 'Applied Research',
    icon: Cpu,
    iconColor: 'var(--accent-orange)',
    borderClassName: 'border-t-4 border-t-[var(--accent-orange)]',
  },
  {
    id: 'honors',
    title: 'Honors & Awards',
    label: 'Recognition',
    icon: Trophy,
    iconColor: 'var(--accent-blue)',
    borderClassName: 'border-t-4 border-t-[var(--accent-blue)]',
  },
];

export function getEmbeddedProjectByHash(hash: string): FeaturedProject | null {
  return FEATURED_PROJECTS.find((project) => project.hash === hash) ?? null;
}
