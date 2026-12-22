import { useTranslation } from 'react-i18next';
import { FaArrowDown } from 'react-icons/fa6';
import { Link } from 'react-router';
import GlitchImage from '../ui/GlitchImage';
import RichText from '../ui/RichText';
import SlideInOnScroll from '../ui/SlideInOnScroll';
import './HeroSection.css';

const INTRO_LINKS = {
  cnam: 'https://www.cnam-grandest.fr/formations/ing3400a/',
  eid: 'https://www.e-i.com/fr/index.html',
};

const SHORTCUTS = [
  { to: '/#projects', labelKey: 'home_projects_title' },
  { to: '/#skills', labelKey: 'home_skills_title' },
];

function HeroSection() {
  const { t } = useTranslation();

  return (
    <div className='hero-container'>
      <SlideInOnScroll className='about_container'>
        <GlitchImage
          src='/images/charly.webp'
          alt={t('home_photo_alt')}
          wrapperClassName='me_img c-glitch me_englobe'
          imageClassName='me_img c-glitch_img'
        />
        <div className='about_text'>
          <h1>{t('home_title_pt1')}</h1>
          <p className='hero-subtitle'>{t('home_title_pt2')}</p>
          <p className='hero-intro'>
            <RichText textKey='home_intro' links={INTRO_LINKS} />
          </p>
          <div className='hero-btns'>
            {SHORTCUTS.map(({ to, labelKey }) => (
              <Link key={to} to={to} className='hero-btn'>
                <span>{t(labelKey)}</span>
                <FaArrowDown aria-hidden='true' />
              </Link>
            ))}
          </div>
        </div>
      </SlideInOnScroll>
    </div>
  );
}

export default HeroSection;
