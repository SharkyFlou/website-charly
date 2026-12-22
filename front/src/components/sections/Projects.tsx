import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  PROJECT_FILTERS,
  getPage,
  getPageCount,
  useFilteredProjects,
  type ProjectFilter,
} from '../../hooks/useFilteredProjects';
import { prefersReducedMotion } from '../../utils/motion';
import ProjectsFilterBar from './ProjectsFilterBar';
import ProjectsList from './ProjectsList';
import ProjectsPagination from './ProjectsPagination';
import Section from './Section';
import './Projects.css';

const SECTION_ID = 'projects';

function Projects() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>(PROJECT_FILTERS.RECENT);
  const [page, setPage] = useState(0);
  const filteredProjects = useFilteredProjects(activeFilter, t);

  // Seul le filtre ALL est découpé en pages : Meilleurs et Récents restent le top 5.
  const isPaged = activeFilter === PROJECT_FILTERS.ALL;
  const pageCount = isPaged ? getPageCount(filteredProjects) : 1;
  const visibleProjects = isPaged ? getPage(filteredProjects, page) : filteredProjects;

  const handleFilterChange = (filter: ProjectFilter) => {
    setActiveFilter(filter);
    setPage(0);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    document
      .getElementById(SECTION_ID)
      ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <Section id={SECTION_ID} title={t('projects_title')} className='projects'>
      <ProjectsFilterBar activeFilter={activeFilter} onChange={handleFilterChange} />
      <div className='projects_container'>
        <ProjectsList projects={visibleProjects} />
      </div>
      {pageCount > 1 && (
        <ProjectsPagination page={page} pageCount={pageCount} onChange={handlePageChange} />
      )}
    </Section>
  );
}

export default Projects;
