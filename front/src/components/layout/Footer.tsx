import { useTranslation } from 'react-i18next';
import { FaGithub, FaScaleBalanced } from 'react-icons/fa6';
import { Link } from 'react-router';
import { useConsent } from '../../hooks/useConsent';
import './Footer.css';

const REPOSITORY_URL = 'https://github.com/SharkyFlou/website-charly';

function Footer() {
  const { t } = useTranslation();
  const { openBanner } = useConsent();
  return (
    <footer className='footer'>
      <div className='footer_section'>
        <a
          href={`${REPOSITORY_URL}/blob/main/LICENSE`}
          className='footer_link'
          target='_blank'
          rel='noreferrer'
        >
          {t('footer_license_pt1', { year: new Date().getFullYear() })}{' '}
          <FaScaleBalanced aria-hidden='true' /> {t('footer_license_pt2')}
        </a>
        <Link to='/privacy' className='footer_link'>
          {t('footer_privacy')}
        </Link>
        <button type='button' className='footer_link' onClick={openBanner}>
          {t('footer_cookies')}
        </button>
        <a href={REPOSITORY_URL} className='footer_link' target='_blank' rel='noreferrer'>
          {t('footer_github')} <FaGithub aria-hidden='true' />
        </a>
      </div>
      <p>
        {t('footer_built')}
        <br />
        {t('footer_thanks')}
      </p>
      <Link to='/hidden-games' className='footer_hidden_games'>
        {t('footer_hidden_games')}
      </Link>
    </footer>
  );
}

export default Footer;
