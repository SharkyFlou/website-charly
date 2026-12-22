import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';
import { LANGUAGE_PARAM, chooseLanguage, type Language } from '../i18n';

export function useLanguage() {
  const { i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const setLanguage = (language: Language) => {
    chooseLanguage(language);
    // Un lien reçu avec ?language= garderait sinon l'ancienne langue au rechargement.
    if (searchParams.has(LANGUAGE_PARAM)) {
      const next = new URLSearchParams(searchParams);
      next.set(LANGUAGE_PARAM, language);
      setSearchParams(next, { replace: true, preventScrollReset: true });
    }
  };

  return { language: i18n.language as Language, setLanguage };
}
