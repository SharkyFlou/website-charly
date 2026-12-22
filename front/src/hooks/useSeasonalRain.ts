import { useEffect, useState } from 'react';
import type { SeasonId } from '../components/effects/rain/types';
import { isLowEndDevice } from '../utils/device';
import { prefersReducedMotion } from '../utils/motion';

// Mois comptés à partir de 0, comme Date.getMonth().
const SEASON_BY_MONTH: readonly SeasonId[] = [
  'winter', // janvier
  'winter', // février
  'spring', // mars
  'spring', // avril
  'spring', // mai
  'summer', // juin
  'summer', // juillet
  'summer', // août
  'autumn', // septembre
  'autumn', // octobre
  'rain', // novembre
  'winter', // décembre
];

const START_DELAY_MS = 2000;

export function useSeasonalRain() {
  const [season] = useState<SeasonId>(() => SEASON_BY_MONTH[new Date().getMonth()]);
  const [isActive, setIsActive] = useState(false);

  // Se lance seule, sauf si le visiteur a demandé moins d'animations ou si l'appareil est modeste.
  // Sur un appareil modeste, le bouton reste là : l'effet peut toujours être activé à la main.
  useEffect(() => {
    if (prefersReducedMotion() || isLowEndDevice()) return undefined;
    const id = window.setTimeout(() => setIsActive(true), START_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  return { season, isActive, toggle: () => setIsActive((active) => !active) };
}
