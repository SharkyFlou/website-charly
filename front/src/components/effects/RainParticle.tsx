import type { Particle } from '../../hooks/useSeasonalRain';

function RainParticle({ particle }: { particle: Particle }) {
  const className = [
    particle.type === 'snow' ? 'snowflake' : 'leaf',
    particle.animClass,
    particle.blurry && 'blurry',
  ]
    .filter(Boolean)
    .join(' ');

  const style = {
    left: particle.left,
    top: '-50px',
    width: `${particle.size}px`,
    height: `${particle.size}px`,
    animationDuration: `${particle.speed}s`,
    animationDelay: `${particle.delay}s`,
    opacity: particle.opacity,
    backgroundImage: particle.backgroundImage && `url(${particle.backgroundImage})`,
  };

  return <div className={className} style={style} />;
}

export default RainParticle;
