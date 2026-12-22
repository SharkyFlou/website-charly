import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CAREER_ENTRIES, type CareerEntry } from '../../data/career';
import './Career.css';
import CareerItem from './CareerItem';
import Section from './Section';

const ARROW_PARTS = [
  'middle_bar_arrow',
  'left_side_arrow',
  'right_side_arrow',
  'start_round_arrow',
];

function Career() {
  const { t } = useTranslation();
  const [showOld, setShowOld] = useState(false);
  const entries = CAREER_ENTRIES.filter((entry) => showOld || !entry.isOld);

  const formatYears = ({ yearStart, yearEnd }: CareerEntry) => {
    if (!yearEnd) return String(yearStart);
    return `${yearStart}-${yearEnd === 'today' ? t('career_today') : yearEnd}`;
  };

  return (
    <Section id='career' title={t('career_title')} className='career'>
      {ARROW_PARTS.map((part) => (
        <div key={part} className={part} />
      ))}

      <ul className='career_container'>
        {entries.map((entry) => (
          <CareerItem key={entry.id} entry={entry} years={formatYears(entry)} />
        ))}
      </ul>

      <div className='show_more_career'>
        <button
          type='button'
          className='show_more_career_text'
          aria-expanded={showOld}
          onClick={() => setShowOld((prev) => !prev)}
        >
          {showOld ? t('career_show_less') : t('career_show_more')}
        </button>
      </div>
    </Section>
  );
}

export default Career;
