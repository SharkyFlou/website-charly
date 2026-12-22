import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { useConsent, type Choice } from '../../hooks/useConsent';
import './ConsentBanner.css';

function ConsentBanner() {
  const { isBannerOpen } = useConsent();
  return isBannerOpen ? <ConsentDialog /> : null;
}

const CHOICES: { choice: Choice; labelKey: string }[] = [
  { choice: 'refused', labelKey: 'consent_refuse' },
  { choice: 'accepted', labelKey: 'consent_accept' },
];

function ConsentDialog() {
  const { t } = useTranslation();
  const { choice: previousChoice, choose } = useConsent();
  const ref = useRef<HTMLElement>(null);

  // Rouvert depuis « Gérer les cookies » : le clavier doit y arriver directement.
  const wasReopened = previousChoice !== null;
  useEffect(() => {
    if (wasReopened) ref.current?.focus();
  }, [wasReopened]);

  return (
    <section ref={ref} className='consent' aria-labelledby='consent-title' tabIndex={-1}>
      <div className='consent__text'>
        <h2 id='consent-title'>{t('consent_title')}</h2>
        <p>
          {t('consent_text')} <Link to='/privacy'>{t('consent_more')}</Link>
        </p>
      </div>
      <div className='consent__buttons'>
        {CHOICES.map(({ choice, labelKey }) => (
          <button key={choice} type='button' onClick={() => choose(choice)}>
            {t(labelKey)}
          </button>
        ))}
      </div>
    </section>
  );
}

export default ConsentBanner;
