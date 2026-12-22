import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import { LANGUAGES, type Language } from '../../i18n';
import './LanguageSelector.css';

const LANGUAGE_NAMES: Record<Language, string> = { fr: 'Français', en: 'English' };

function LanguageSelector() {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();

  return (
    <div className='language_selector' role='group' aria-label={t('navbar_language')}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type='button'
          lang={code}
          className='language_selector_button'
          aria-label={LANGUAGE_NAMES[code]}
          aria-pressed={code === language}
          onClick={() => setLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default LanguageSelector;
