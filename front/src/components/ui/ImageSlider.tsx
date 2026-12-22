import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay } from 'react-icons/fa6';
import { useInView } from '../../hooks/useInView';
import { prefersReducedMotion } from '../../utils/motion';
import './ImageSlider.css';

const SLIDE_INTERVAL_MS = 5000;
// Après un clic sur une flèche ou un point, le diaporama attend avant de reprendre seul.
const MANUAL_PAUSE_MS = 10000;

type Props = { slides: string[]; title: string; alt: string; path?: string; startDelay?: number };

function ImageSlider({ slides, title, alt, path, startDelay = 0 }: Props) {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLDivElement>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion());
  const pausedUntilRef = useRef(0);

  const goTo = (index: number) => {
    pausedUntilRef.current = Date.now() + MANUAL_PAUSE_MS;
    setCurrentIndex((index + slides.length) % slides.length);
  };

  useEffect(() => {
    if (!isPlaying || !inView) return undefined;

    const advance = () => {
      if (Date.now() < pausedUntilRef.current) return;
      setCurrentIndex((index) => (index + 1) % slides.length);
    };

    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(advance, SLIDE_INTERVAL_MS);
    }, startDelay);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [isPlaying, inView, slides.length, startDelay]);

  const track = (
    <div
      className='slides_container'
      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      role={path ? undefined : 'img'}
      aria-label={path ? undefined : alt}
    >
      {slides.map((src, index) => (
        <div key={src} className='image_slider'>
          {/* Les images suivantes attendent que le diaporama soit à l'écran. */}
          {(index === 0 || inView) && <img src={src} alt='' loading='lazy' />}
        </div>
      ))}
    </div>
  );

  return (
    <div ref={ref} className='image_slider_container' role='group' aria-label={title}>
      {path ? (
        <a
          href={path}
          target='_blank'
          rel='noreferrer'
          aria-label={t('project_open_repo', { title })}
        >
          {track}
        </a>
      ) : (
        track
      )}
      <button
        type='button'
        className='slider_arrow left_arrow'
        aria-label={t('slider_prev')}
        onClick={() => goTo(currentIndex - 1)}
      >
        <FaChevronLeft aria-hidden='true' />
      </button>
      <button
        type='button'
        className='slider_arrow right_arrow'
        aria-label={t('slider_next')}
        onClick={() => goTo(currentIndex + 1)}
      >
        <FaChevronRight aria-hidden='true' />
      </button>
      <div className='slider_dots'>
        {slides.map((src, index) => (
          <button
            key={src}
            type='button'
            className={index === currentIndex ? 'slider_dot active_dot' : 'slider_dot'}
            aria-label={t('slider_go_to', { n: index + 1 })}
            aria-current={index === currentIndex}
            onClick={() => goTo(index)}
          />
        ))}
        <button
          type='button'
          className='slider_play'
          aria-label={isPlaying ? t('slider_pause') : t('slider_play')}
          onClick={() => setIsPlaying((playing) => !playing)}
        >
          {isPlaying ? <FaPause aria-hidden='true' /> : <FaPlay aria-hidden='true' />}
        </button>
      </div>
    </div>
  );
}

export default ImageSlider;
