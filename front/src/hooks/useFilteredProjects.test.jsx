import { describe, expect, it } from 'vitest';
import { renderHook } from '@testing-library/react';
import {
  PROJECT_FILTERS,
  PROJECTS_PER_PAGE,
  getPage,
  getPageCount,
  useFilteredProjects,
} from './useFilteredProjects';
import { PROJECTS } from '../data/projects';

const identityT = (key) => key;

describe('useFilteredProjects', () => {
  it('returns all projects for ALL filter', () => {
    const { result } = renderHook(() => useFilteredProjects(PROJECT_FILTERS.ALL, identityT));
    expect(result.current).toHaveLength(PROJECTS.length);
  });

  it('caps the result to top 5 for BEST and RECENT filters', () => {
    const { result: best } = renderHook(() =>
      useFilteredProjects(PROJECT_FILTERS.BEST, identityT)
    );
    const { result: recent } = renderHook(() =>
      useFilteredProjects(PROJECT_FILTERS.RECENT, identityT)
    );
    expect(best.current).toHaveLength(5);
    expect(recent.current).toHaveLength(5);
  });

  it('sorts BEST filter by descending rating', () => {
    const { result } = renderHook(() => useFilteredProjects(PROJECT_FILTERS.BEST, identityT));
    const ratings = result.current.map((p) => p.rating);
    expect(ratings).toEqual([...ratings].sort((a, b) => b - a));
  });

  it('sorts RECENT filter by descending date', () => {
    const { result } = renderHook(() => useFilteredProjects(PROJECT_FILTERS.RECENT, identityT));
    const dates = result.current.map((p) => p.date);
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it('sorts ALL filter by descending date, newest first', () => {
    const { result } = renderHook(() => useFilteredProjects(PROJECT_FILTERS.ALL, identityT));
    const dates = result.current.map((p) => p.date);
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
    expect(result.current[0].id).toBe('hexavore');
  });

  it('puts the newest project first among equal ratings in BEST', () => {
    const { result } = renderHook(() => useFilteredProjects(PROJECT_FILTERS.BEST, identityT));
    expect(result.current[0].id).toBe('hexavore');
  });

  it('translates project keys into the resolved values', () => {
    const tMap = (key) => `T(${key})`;
    const { result } = renderHook(() => useFilteredProjects(PROJECT_FILTERS.ALL, tMap));
    const first = result.current[0];
    expect(first.title).toBe(`T(${first.titleKey})`);
    expect(first.description).toBe(`T(${first.descriptionKey})`);
  });

  describe('pagination', () => {
    const allProjects = () =>
      renderHook(() => useFilteredProjects(PROJECT_FILTERS.ALL, identityT)).result.current;

    it('coupe la liste ALL en pages de PROJECTS_PER_PAGE projets', () => {
      const projects = allProjects();
      const pageCount = getPageCount(projects);

      expect(pageCount).toBe(Math.ceil(projects.length / PROJECTS_PER_PAGE));
      expect(getPage(projects, 0)).toHaveLength(PROJECTS_PER_PAGE);
      expect(getPage(projects, pageCount - 1)).toHaveLength(
        projects.length - PROJECTS_PER_PAGE * (pageCount - 1)
      );
    });

    it('mises bout à bout, les pages redonnent la liste complète dans le même ordre', () => {
      const projects = allProjects();
      const pages = Array.from({ length: getPageCount(projects) }, (_, page) =>
        getPage(projects, page)
      );

      expect(pages.flat()).toEqual(projects);
    });

    it('compte au moins une page, même sans projet', () => {
      expect(getPageCount([])).toBe(1);
    });
  });
});
