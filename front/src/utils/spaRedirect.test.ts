import { describe, expect, it } from 'vitest';
import page404 from '../../public/404.html?raw';
import { restoreSpaUrl } from './spaRedirect';

// Exécute le vrai script de 404.html sur une fausse adresse et renvoie la redirection demandée.
const redirectFrom404 = (url: string) => {
  const script = /<script>([\s\S]*)<\/script>/.exec(page404)?.[1] ?? '';
  const { origin, pathname, search, hash } = new URL(url);
  let target = '';
  const location = { origin, pathname, search, hash, replace: (to: string) => (target = to) };
  new Function('window', script)({ location });
  return target;
};

const { origin } = window.location;
const currentUrl = () => window.location.href.slice(origin.length);

describe('restauration des URL sur GitHub Pages', () => {
  it.each([
    '/hidden-games',
    '/hidden-games/rock-paper-scissors-war?language=en&x=1',
    '/privacy#droits',
  ])('retrouve %s après le passage par 404.html', (path) => {
    window.history.replaceState(null, '', redirectFrom404(origin + path));
    restoreSpaUrl();
    expect(currentUrl()).toBe(path);
  });

  it('ne touche pas à une adresse normale', () => {
    window.history.replaceState(null, '', '/?language=en#projects');
    restoreSpaUrl();
    expect(currentUrl()).toBe('/?language=en#projects');
  });

  it('ne quitte pas le site avec une adresse piégée', () => {
    window.history.replaceState(null, '', '/?//pirate.test/x');
    restoreSpaUrl();
    expect(window.location.origin).toBe(origin);
    expect(currentUrl()).toBe('/pirate.test/x');
  });
});
