import { useTranslation } from 'react-i18next';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';

type Props = { page: number; pageCount: number; onChange: (page: number) => void };

function ProjectsPagination({ page, pageCount, onChange }: Props) {
  const { t } = useTranslation();
  const pages = Array.from({ length: pageCount }, (_, index) => index);

  return (
    <nav className='projects_pagination' aria-label={t('projects_pagination_label')}>
      <button
        type='button'
        className='btn_prj'
        onClick={() => onChange(page - 1)}
        disabled={page === 0}
        aria-label={t('projects_prev')}
      >
        <FaChevronLeft aria-hidden='true' />
      </button>
      {pages.map((index) => (
        <button
          key={index}
          type='button'
          className={index === page ? 'btn_prj active' : 'btn_prj'}
          onClick={() => onChange(index)}
          aria-current={index === page ? 'page' : undefined}
          aria-label={t('projects_page', { n: index + 1 })}
        >
          {index + 1}
        </button>
      ))}
      <button
        type='button'
        className='btn_prj'
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount - 1}
        aria-label={t('projects_next')}
      >
        <FaChevronRight aria-hidden='true' />
      </button>
    </nav>
  );
}

export default ProjectsPagination;
