import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useSeasonalRain } from '../../hooks/useSeasonalRain';
import SeasonCanvas from './rain/SeasonCanvas';
import type { SeasonId } from './rain/types';
import './Rain.css';

const TOGGLE_ICONS: Record<SeasonId, ReactNode> = {
  winter: <img src='/images/rains/snow_flake.webp' alt='' />,
  spring: <img src='/images/rains/sakura_big.webp' alt='' />,
  autumn: <img src='/images/rains/leaf1.webp' alt='' />,
  // Pas d'image pour l'été ni pour la pluie : deux dessins simples.
  summer: (
    <svg viewBox='0 0 50 50' focusable='false' aria-hidden='true'>
      <circle cx='25' cy='25' r='20' fill='#d9ff8c' opacity='0.35' />
      <circle cx='25' cy='25' r='6' fill='#fffbe6' />
    </svg>
  ),
  rain: (
    <svg viewBox='0 0 50 50' focusable='false' aria-hidden='true'>
      <path d='M25 6C25 6 12 22 12 32a13 13 0 0 0 26 0C38 22 25 6 25 6Z' fill='#7dbbe8' />
    </svg>
  ),
};

function Rain() {
  const { t } = useTranslation();
  const { season, isActive, toggle } = useSeasonalRain();

  return (
    <>
      {isActive && <SeasonCanvas season={season} />}
      <button
        type='button'
        className={isActive ? 'rain-button active' : 'rain-button'}
        onClick={toggle}
        aria-label={t('rain_toggle')}
        aria-pressed={isActive}
      >
        {TOGGLE_ICONS[season]}
      </button>
    </>
  );
}

export default Rain;
