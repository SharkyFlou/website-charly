import { useTranslation } from 'react-i18next';
import SimplePage from '../components/layout/SimplePage';
import RichText from '../components/ui/RichText';
import { useConsent } from '../hooks/useConsent';
import './Privacy.css';

const SECTIONS: { id: string; links?: Record<string, string> }[] = [
  { id: 'owner', links: { mail: 'mailto:charly.flu.67.150@gmail.com' } },
  {
    id: 'hosting',
    links: {
      github:
        'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    },
  },
  {
    id: 'analytics',
    links: { google: 'https://policies.google.com/technologies/partner-sites' },
  },
  { id: 'storage' },
  {
    id: 'rights',
    links: { mail: 'mailto:charly.flu.67.150@gmail.com', cnil: 'https://www.cnil.fr/fr/plaintes' },
  },
];

const STATUS_KEYS = {
  accepted: 'privacy_status_accepted',
  refused: 'privacy_status_refused',
  none: 'privacy_status_none',
};

function Privacy() {
  const { t } = useTranslation();
  const { choice, openBanner } = useConsent();

  return (
    <SimplePage backTo='/' backLabel={t('back_home')} title={t('privacy_title')}>
      <div className='privacy'>
        {SECTIONS.map(({ id, links }) => (
          <section key={id}>
            <h2>{t(`privacy_${id}_title`)}</h2>
            <p>
              <RichText textKey={`privacy_${id}_text`} links={links} />
            </p>
          </section>
        ))}
        <section>
          <h2>{t('privacy_choice_title')}</h2>
          <p role='status'>{t(STATUS_KEYS[choice ?? 'none'])}</p>
          <button type='button' className='privacy__button' onClick={openBanner}>
            {t('footer_cookies')}
          </button>
        </section>
      </div>
    </SimplePage>
  );
}

export default Privacy;
