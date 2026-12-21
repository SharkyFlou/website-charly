import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Projects.css';
import SlideInOnScroll from '../ui/SlideInOnScroll';
import ProjectsFilterBar from './ProjectsFilterBar';
import ProjectsList from './ProjectsList';
import ProjectsPagination from './ProjectsPagination';
import {
    PROJECT_FILTERS,
    getPage,
    getPageCount,
    useFilteredProjects,
} from '../../hooks/useFilteredProjects';
import { scrollTo } from '../../utils/scroll';

function Projects() {
    const { t } = useTranslation();
    const [activeFilter, setActiveFilter] = useState(PROJECT_FILTERS.RECENT);
    const [page, setPage] = useState(0);
    const filteredProjects = useFilteredProjects(activeFilter, t);

    // Seul le filtre ALL est découpé en pages : Meilleurs et Récents restent le top 5.
    const isPaged = activeFilter === PROJECT_FILTERS.ALL;
    const pageCount = isPaged ? getPageCount(filteredProjects) : 1;
    const visibleProjects = isPaged ? getPage(filteredProjects, page) : filteredProjects;

    const handleFilterChange = (filter) => {
        setActiveFilter(filter);
        setPage(0);
    };

    const handlePageChange = (nextPage) => {
        setPage(nextPage);
        scrollTo('projects');
    };

    return (
        <>
            <div className='bar_projects' />
            <div className='projects'>
                <div id='projects' />
                <SlideInOnScroll>
                    <h1>{t('projects_title')}</h1>
                </SlideInOnScroll>
                <ProjectsFilterBar activeFilter={activeFilter} onChange={handleFilterChange} />
                <div className='projects_container'>
                    <div className='projects_wrapper'>
                        <ProjectsList projects={visibleProjects} />
                    </div>
                </div>
                {pageCount > 1 && (
                    <ProjectsPagination
                        page={page}
                        pageCount={pageCount}
                        onChange={handlePageChange}
                    />
                )}
            </div>
        </>
    );
}

export default Projects;
