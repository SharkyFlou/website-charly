import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { prefersReducedMotion } from '../utils/motion';

const FIRST_LOAD_KEY = 'default';

// Le routeur ne fait pas défiler la page vers l'ancre d'un lien (/#projects).
// On ne touche à rien sur Précédent/Suivant : le navigateur restaure déjà la position.
export function useHashScroll() {
  const { hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const isClick = navigationType === 'PUSH';
    const isFirstLoad = key === FIRST_LOAD_KEY;
    if (!isClick && !isFirstLoad) return;

    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
    } else if (isClick) {
      window.scrollTo({ top: 0, behavior });
    }
  }, [hash, key, navigationType]);
}
