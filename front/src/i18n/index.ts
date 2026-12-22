import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEN from '../locales/en/translation.json';
import translationFR from '../locales/fr/translation.json';
import { readStorage, writeStorage } from '../utils/storage';

export const LANGUAGES = ['fr', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_PARAM = 'language';
const STORAGE_KEY = 'language';
const FALLBACK_LANGUAGE: Language = 'en';

const toLanguage = (value: string | null | undefined): Language | undefined =>
  LANGUAGES.find((language) => language === value);

// Priorité : lien partagé (?language=), choix mémorisé, langue du navigateur.
export const resolveLanguage = (search: string, browserLanguage: string): Language =>
  toLanguage(new URLSearchParams(search).get(LANGUAGE_PARAM)) ??
  toLanguage(readStorage(STORAGE_KEY)) ??
  toLanguage(browserLanguage.split('-')[0]) ??
  FALLBACK_LANGUAGE;

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: translationEN },
    fr: { translation: translationFR },
  },
  lng: resolveLanguage(window.location.search, navigator.language ?? ''),
  fallbackLng: FALLBACK_LANGUAGE,
  keySeparator: false,
  interpolation: { escapeValue: false },
});

export const chooseLanguage = (language: Language) => {
  writeStorage(STORAGE_KEY, language);
  return i18n.changeLanguage(language);
};

export default i18n;
