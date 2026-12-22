import { useEffect, useMemo, useState } from 'react';
import { prefersReducedMotion } from '../utils/motion';

export type RainType = 'snow' | 'leaf' | 'sakura';

export type Particle = {
  id: number;
  type: RainType;
  left: string;
  size: number;
  speed: number;
  delay: number;
  opacity: number;
  animClass: string;
  blurry: boolean;
  backgroundImage?: string;
};

// Mois comptés à partir de 0, comme Date.getMonth(). Rien en été.
const SEASON_BY_MONTH: Partial<Record<number, RainType>> = {
  0: 'snow',
  1: 'snow',
  2: 'sakura',
  3: 'sakura',
  4: 'sakura',
  8: 'leaf',
  9: 'leaf',
  10: 'leaf',
  11: 'snow',
};

const PARTICLE_VARIANTS = 7;
const START_DELAY_MS = 2000;

const buildParticles = (type: RainType): Particle[] => {
  const count = 40 + Math.min(window.innerWidth / 50, 30);
  const speedDifMax = Math.min(window.innerHeight / 100, 5);
  const speedBase = 15 + Math.max(((1200 - window.innerHeight) / 500) * 10, 0);
  const isImage = type !== 'snow';

  return Array.from({ length: Math.floor(count) }, (_, i) => {
    const speed = speedBase + Math.random() * speedDifMax;
    const variant = (i % PARTICLE_VARIANTS) + 1;

    return {
      id: i,
      type,
      left: `${Math.random() * 100}%`,
      size: isImage ? 50 : Math.random() * 15 + 5,
      speed,
      delay: Math.random() * speed,
      opacity: Math.random() * 0.5 + 0.3,
      animClass: `rain_anim${(i % 3) + 1}`,
      blurry: i % 3 === 0,
      backgroundImage: isImage ? `/images/rains/${type}${variant}.webp` : undefined,
    };
  });
};

export function useSeasonalRain() {
  const [season] = useState(() => SEASON_BY_MONTH[new Date().getMonth()]);
  const [isActive, setIsActive] = useState(false);

  // Se lance seule, sauf si le visiteur a demandé moins d'animations.
  useEffect(() => {
    if (!season || prefersReducedMotion()) return undefined;
    const id = window.setTimeout(() => setIsActive(true), START_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [season]);

  const particles = useMemo(
    () => (season && isActive ? buildParticles(season) : []),
    [season, isActive]
  );

  return { season, isActive, particles, toggle: () => setIsActive((active) => !active) };
}
