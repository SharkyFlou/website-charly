import { useMemo } from 'react';
import { PROJECTS, type Project } from '../data/projects';

export const PROJECT_FILTERS = {
  ALL: 'all',
  BEST: 'best',
  RECENT: 'recent',
} as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[keyof typeof PROJECT_FILTERS];

export type TranslatedProject = Project & {
  title: string;
  description: string;
  alt: string;
  startDelay: number;
};

type Translate = (key: string) => string;
type Comparator = (a: Project, b: Project) => number;

const byDateDesc: Comparator = (a, b) => b.date - a.date;

// Pour BEST, à note égale le plus récent passe devant.
const COMPARATORS: Record<ProjectFilter, Comparator> = {
  [PROJECT_FILTERS.ALL]: byDateDesc,
  [PROJECT_FILTERS.BEST]: (a, b) => b.rating - a.rating || byDateDesc(a, b),
  [PROJECT_FILTERS.RECENT]: byDateDesc,
};

const TOP_N = 5;

// Décale les diaporamas entre eux, pour qu'ils ne changent pas tous d'image en même temps.
const SLIDER_STAGGER_MS = 500;

export const PROJECTS_PER_PAGE = 5;

export const getPageCount = (projects: unknown[]) =>
  Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));

export const getPage = <T>(projects: T[], page: number) =>
  projects.slice(page * PROJECTS_PER_PAGE, (page + 1) * PROJECTS_PER_PAGE);

export function useFilteredProjects(activeFilter: ProjectFilter, t: Translate) {
  const translatedProjects = useMemo(
    () =>
      PROJECTS.map((project, index): TranslatedProject => ({
        ...project,
        title: t(project.titleKey),
        description: t(project.descriptionKey),
        alt: t(project.altKey),
        startDelay: index * SLIDER_STAGGER_MS,
      })),
    [t]
  );

  return useMemo(() => {
    const sorted = [...translatedProjects].sort(COMPARATORS[activeFilter]);
    return activeFilter === PROJECT_FILTERS.ALL ? sorted : sorted.slice(0, TOP_N);
  }, [translatedProjects, activeFilter]);
}
