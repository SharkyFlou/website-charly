import '@testing-library/jest-dom/vitest';
import { beforeEach } from 'vitest';
import i18n from '../i18n';

// jsdom ne calcule aucune mise en page : ces API du navigateur y manquent.
const mediaQuery = (query: string, matches: boolean) =>
  Object.assign(new EventTarget(), { matches, media: query }) as MediaQueryList;

class AlwaysVisibleObserver {
  constructor(private notify: IntersectionObserverCallback) {}
  observe(target: Element) {
    const entry = { isIntersecting: true, target } as IntersectionObserverEntry;
    this.notify([entry], this as unknown as IntersectionObserver);
  }
  unobserve() {}
  disconnect() {}
}

window.matchMedia = (query) => mediaQuery(query, false);
window.IntersectionObserver = AlwaysVisibleObserver as unknown as typeof IntersectionObserver;
window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

beforeEach(async () => {
  // Un appareil modeste désactive l'effet par défaut : les tests se fixent un appareil capable, quel que soit l'hôte.
  Object.defineProperty(window.navigator, 'hardwareConcurrency', { value: 8, configurable: true });
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  await i18n.changeLanguage('fr');
});
