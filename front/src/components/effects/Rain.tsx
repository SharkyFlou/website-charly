import { useTranslation } from 'react-i18next';
import { useSeasonalRain, type RainType } from '../../hooks/useSeasonalRain';
import './Rain.css';
import RainParticle from './RainParticle';

const TOGGLE_ICONS: Record<RainType, string> = {
  snow: '/images/rains/snow_flake.webp',
  leaf: '/images/rains/leaf1.webp',
  sakura: '/images/rains/sakura_big.webp',
};

function Rain() {
  const { t } = useTranslation();
  const { season, isActive, particles, toggle } = useSeasonalRain();

  if (!season) return null;

  return (
    <>
      <div className='rain-container' aria-hidden='true'>
        {particles.map((particle) => (
          <RainParticle key={particle.id} particle={particle} />
        ))}
      </div>
      <button
        type='button'
        className={isActive ? 'rain-button active' : 'rain-button'}
        onClick={toggle}
        aria-label={t('rain_toggle')}
        aria-pressed={isActive}
      >
        <img src={TOGGLE_ICONS[season]} alt='' />
      </button>
    </>
  );
}

export default Rain;
