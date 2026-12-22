import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { blockStorage } from '../test/browser';

const DAY_MS = 24 * 60 * 60 * 1000;

// L'état vit dans le module : on le recharge pour simuler une nouvelle visite.
const visit = async () => {
  vi.resetModules();
  document.head.replaceChildren();
  const { useConsent } = await import('./useConsent');
  return renderHook(() => useConsent()).result;
};

const trackerScripts = () => document.querySelectorAll('script[src*="googletagmanager"]');

describe('consentement à la mesure d’audience', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
  });
  afterEach(() => {
    vi.useRealTimers();
    delete window.dataLayer;
  });

  it('ne charge rien tant que le visiteur n’a pas choisi', async () => {
    const consent = await visit();
    expect(consent.current.isBannerOpen).toBe(true);
    expect(trackerScripts()).toHaveLength(0);
    expect(window.dataLayer).toBeUndefined();
  });

  it('charge Google Analytics après l’accord, une seule fois', async () => {
    const consent = await visit();
    act(() => consent.current.choose('accepted'));
    act(() => consent.current.choose('accepted'));

    expect(consent.current.isBannerOpen).toBe(false);
    expect(trackerScripts()).toHaveLength(1);
    // gtag.js ignore les tableaux : il lui faut des objets `arguments`.
    expect(window.dataLayer?.map(String)).toEqual(['[object Arguments]', '[object Arguments]']);
  });

  it('retient un refus et ne redemande pas à la visite suivante', async () => {
    const consent = await visit();
    act(() => consent.current.choose('refused'));

    const next = await visit();
    expect(next.current).toMatchObject({ choice: 'refused', isBannerOpen: false });
    expect(trackerScripts()).toHaveLength(0);
  });

  it('recharge Google Analytics à la visite suivante après un accord', async () => {
    const consent = await visit();
    act(() => consent.current.choose('accepted'));
    await visit();
    expect(trackerScripts()).toHaveLength(1);
  });

  it('repose la question après six mois', async () => {
    const consent = await visit();
    act(() => consent.current.choose('accepted'));
    vi.setSystemTime(Date.now() + 181 * DAY_MS);

    const next = await visit();
    expect(next.current).toMatchObject({ choice: null, isBannerOpen: true });
    expect(trackerScripts()).toHaveLength(0);
  });

  it('arrête la mesure et efface les cookies quand le visiteur change d’avis', async () => {
    const consent = await visit();
    act(() => consent.current.choose('accepted'));
    document.cookie = '_ga=abc; path=/';
    document.cookie = '_ga_5KLJL689VT=def; path=/';
    document.cookie = 'autre=1; path=/';

    act(() => consent.current.openBanner());
    expect(consent.current).toMatchObject({ choice: 'accepted', isBannerOpen: true });
    act(() => consent.current.choose('refused'));

    expect(document.cookie).toBe('autre=1');
    expect(window['ga-disable-G-5KLJL689VT']).toBe(true);
  });

  it('reste utilisable quand le navigateur bloque le stockage', async () => {
    blockStorage();
    const consent = await visit();
    act(() => consent.current.choose('refused'));
    expect(consent.current).toMatchObject({ choice: 'refused', isBannerOpen: false });
  });

  it('ignore une valeur enregistrée illisible', async () => {
    window.localStorage.setItem('analytics-consent', 'accepted');
    const consent = await visit();
    expect(consent.current.choice).toBeNull();
    expect(trackerScripts()).toHaveLength(0);
  });
});
