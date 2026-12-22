import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/projects';
import {
  PROJECT_FILTERS,
  PROJECTS_PER_PAGE,
  getPage,
  getPageCount,
  useFilteredProjects,
  type ProjectFilter,
} from './useFilteredProjects';

const translate = (key: string) => `T(${key})`;

const filterBy = (filter: ProjectFilter) =>
  renderHook(() => useFilteredProjects(filter, translate)).result.current;

const newestFirst = (values: number[]) => [...values].sort((a, b) => b - a);

describe('useFilteredProjects', () => {
  it('garde tous les projets avec le filtre ALL', () => {
    expect(filterBy(PROJECT_FILTERS.ALL)).toHaveLength(PROJECTS.length);
  });

  it('se limite à 5 projets avec BEST et RECENT', () => {
    expect(filterBy(PROJECT_FILTERS.BEST)).toHaveLength(5);
    expect(filterBy(PROJECT_FILTERS.RECENT)).toHaveLength(5);
  });

  it.each([PROJECT_FILTERS.ALL, PROJECT_FILTERS.RECENT])(
    'trie %s du plus récent au plus ancien',
    (filter) => {
      const dates = filterBy(filter).map((project) => project.date);
      const expected = newestFirst(PROJECTS.map((project) => project.date));
      expect(dates).toEqual(expected.slice(0, dates.length));
    }
  );

  it('trie BEST par note, puis du plus récent au plus ancien à note égale', () => {
    const ranks = filterBy(PROJECT_FILTERS.BEST).map(({ rating, date }) => rating * 10000 + date);
    const expected = newestFirst(PROJECTS.map(({ rating, date }) => rating * 10000 + date));
    expect(ranks).toEqual(expected.slice(0, 5));
  });

  it('traduit le titre, la description et le texte alternatif', () => {
    const [first] = filterBy(PROJECT_FILTERS.ALL);
    expect(first.title).toBe(translate(first.titleKey));
    expect(first.description).toBe(translate(first.descriptionKey));
    expect(first.alt).toBe(translate(first.altKey));
  });
});

describe('pagination', () => {
  it('coupe la liste en pages de PROJECTS_PER_PAGE projets', () => {
    const projects = Array.from({ length: PROJECTS_PER_PAGE * 2 + 1 }, (_, i) => i);
    expect(getPageCount(projects)).toBe(3);
    expect(getPage(projects, 0)).toHaveLength(PROJECTS_PER_PAGE);
    expect(getPage(projects, 2)).toHaveLength(1);
  });

  it("n'ajoute pas de page vide quand le compte tombe juste", () => {
    expect(getPageCount(Array(PROJECTS_PER_PAGE * 2).fill(0))).toBe(2);
  });

  it('mises bout à bout, les pages redonnent la liste complète dans le même ordre', () => {
    const projects = filterBy(PROJECT_FILTERS.ALL);
    const pages = Array.from({ length: getPageCount(projects) }, (_, i) => getPage(projects, i));
    expect(pages.flat()).toEqual(projects);
  });

  it('compte au moins une page, même sans projet', () => {
    expect(getPageCount([])).toBe(1);
  });
});
