import { useTranslation } from 'react-i18next';
import type { CareerEntry } from '../../data/career';
import RichText from '../ui/RichText';
import SlideInOnScroll from '../ui/SlideInOnScroll';

type Props = { entry: CareerEntry; years: string };

function CareerItem({ entry, years }: Props) {
  const { t } = useTranslation();

  return (
    <li className={`career_wrapper wrapper_career_${entry.side}`}>
      <SlideInOnScroll className='career_item'>
        <div className='img_container'>
          <img
            src={entry.src}
            width={entry.width}
            height={entry.height}
            alt={t(entry.altKey)}
            loading='lazy'
          />
        </div>
        <div className='career_caption'>
          <p className='career_text'>
            <RichText textKey={entry.textKey} links={entry.links} />
          </p>
          <p className='career_date'>{years}</p>
        </div>
      </SlideInOnScroll>
    </li>
  );
}

export default CareerItem;
