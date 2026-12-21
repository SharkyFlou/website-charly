import { useTranslation } from 'react-i18next';

function ProjectsPagination({ page, pageCount, onChange }) {
  const { t } = useTranslation();
  const pages = Array.from({ length: pageCount }, (_, index) => index);

  return (
    <nav className='projects_pagination' aria-label={t('projects_pagination_label')}>
      <button
        className='btn_prj'
        onClick={() => onChange(page - 1)}
        disabled={page === 0}
        aria-label={t('projects_prev')}
      >
        <i className='fas fa-chevron-left'></i>
      </button>
      {pages.map((index) => (
        <button
          key={index}
          className={index === page ? 'btn_prj active' : 'btn_prj'}
          onClick={() => onChange(index)}
          aria-current={index === page ? 'page' : undefined}
          aria-label={t('projects_page', { n: index + 1 })}
        >
          {index + 1}
        </button>
      ))}
      <button
        className='btn_prj'
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount - 1}
        aria-label={t('projects_next')}
      >
        <i className='fas fa-chevron-right'></i>
      </button>
    </nav>
  );
}

export default ProjectsPagination;
