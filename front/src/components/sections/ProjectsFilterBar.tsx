import { useTranslation } from 'react-i18next';
import { PROJECT_FILTERS, type ProjectFilter } from '../../hooks/useFilteredProjects';

const FILTERS = [
  { key: PROJECT_FILTERS.ALL, labelKey: 'projects_all' },
  { key: PROJECT_FILTERS.BEST, labelKey: 'projects_best' },
  { key: PROJECT_FILTERS.RECENT, labelKey: 'projects_recent' },
];

type Props = { activeFilter: ProjectFilter; onChange: (filter: ProjectFilter) => void };

function ProjectsFilterBar({ activeFilter, onChange }: Props) {
  const { t } = useTranslation();
  return (
    <div className='projects_btns' role='group' aria-label={t('projects_filter_label')}>
      {FILTERS.map(({ key, labelKey }) => (
        <button
          key={key}
          type='button'
          onClick={() => onChange(key)}
          className={activeFilter === key ? 'btn_prj active' : 'btn_prj'}
          aria-pressed={activeFilter === key}
        >
          {t(labelKey)}
        </button>
      ))}
    </div>
  );
}

export default ProjectsFilterBar;
