import { useMemo } from 'react';
import { PROJECTS } from '../data/projects';

export const PROJECT_FILTERS = {
  ALL: 'all',
  BEST: 'best',
  RECENT: 'recent',
};

const byDateDesc = (a, b) => b.date - a.date;

// Pour BEST, à note égale le plus récent passe devant.
const COMPARATORS = {
  [PROJECT_FILTERS.ALL]: byDateDesc,
  [PROJECT_FILTERS.BEST]: (a, b) => b.rating - a.rating || byDateDesc(a, b),
  [PROJECT_FILTERS.RECENT]: byDateDesc,
};

const TOP_N = 5;

export const PROJECTS_PER_PAGE = 5;

export const getPageCount = (projects) =>
  Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));

export const getPage = (projects, page) =>
  projects.slice(page * PROJECTS_PER_PAGE, (page + 1) * PROJECTS_PER_PAGE);

export function useFilteredProjects(activeFilter, t) {
  const translatedProjects = useMemo(
    () =>
      PROJECTS.map((project) => ({
        ...project,
        title: t(project.titleKey),
        description: t(project.descriptionKey),
        alt: t(project.altKey),
        slides: project.slides.map((s) => ({ src: s.src, alt: t(s.altKey) })),
      })),
    [t]
  );

  return useMemo(() => {
    const sorted = [...translatedProjects].sort(COMPARATORS[activeFilter]);
    return activeFilter === PROJECT_FILTERS.ALL ? sorted : sorted.slice(0, TOP_N);
  }, [translatedProjects, activeFilter]);
}
