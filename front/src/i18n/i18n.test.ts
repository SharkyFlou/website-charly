import { describe, expect, it } from 'vitest';
import { CAREER_ENTRIES } from '../data/career';
import { PROJECTS } from '../data/projects';
import { SKILLS_TABS } from '../data/skills';
import { games } from '../games/games';
import en from '../locales/en/translation.json';
import fr from '../locales/fr/translation.json';
import { resolveLanguage } from '.';

describe('choix de la langue', () => {
  it('suit la langue du navigateur, et l’anglais si elle n’est pas traduite', () => {
    expect(resolveLanguage('', 'fr-CA')).toBe('fr');
    expect(resolveLanguage('', 'de-DE')).toBe('en');
  });

  it('préfère le choix mémorisé au navigateur, et le lien reçu aux deux', () => {
    window.localStorage.setItem('language', 'en');
    expect(resolveLanguage('', 'fr')).toBe('en');
    expect(resolveLanguage('?language=fr', 'en')).toBe('fr');
  });

  it('ignore une langue inconnue', () => {
    expect(resolveLanguage('?language=klingon', 'fr')).toBe('fr');
  });
});

describe('traductions', () => {
  const texts: Record<string, Record<string, string>> = { fr, en };
  const marks = (text: string) => (text.match(/<\/?\w+>|\{\{\w+\}\}/g) ?? []).sort();

  it('existent dans les deux langues', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(fr).sort());
  });

  it('gardent les mêmes liens et les mêmes variables dans les deux langues', () => {
    for (const key of Object.keys(fr)) {
      expect(marks(texts.en[key]), key).toEqual(marks(texts.fr[key]));
    }
  });

  it('couvrent toutes les clés citées dans les données', () => {
    const keys = [
      ...PROJECTS.flatMap((p) => [p.titleKey, p.descriptionKey, p.altKey]),
      ...CAREER_ENTRIES.flatMap((entry) => [entry.textKey, entry.altKey]),
      ...SKILLS_TABS.flatMap((tab) => [tab.labelKey, ...tab.items.map((item) => item.levelKey)]),
      ...games.flatMap((game) => [game.titleKey, game.descriptionKey]),
    ];
    expect(keys.filter((key) => !(key in fr))).toEqual([]);
  });

  it('nomment un lien connu pour chaque balise du parcours', () => {
    for (const { id, textKey, links = {} } of CAREER_ENTRIES) {
      const tags = marks(texts.fr[textKey]).filter((mark) => /^<\w/.test(mark));
      expect(tags.map((tag) => tag.slice(1, -1)).sort(), id).toEqual(Object.keys(links).sort());
    }
  });
});
