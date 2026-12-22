import { useEffect, useRef } from 'react';
import { isLowEndDevice, LOW_END_DENSITY } from '../../../utils/device';
import { REDUCED_MOTION_QUERY } from '../../../utils/motion';
import { createRunner } from './runner';
import { SEASONS } from './seasons';
import type { SeasonId } from './types';

// Au-delà de 2, la netteté n'apporte plus rien et coûte cher sur les grands écrans.
const MAX_PIXEL_RATIO = 2;
// Un onglet en arrière-plan ne doit pas faire sauter les particules d'un coup.
const MAX_STEP = 0.05;
// Un écran à 120 Hz ne doit pas doubler le travail : 60 images par seconde suffisent.
const FRAME_INTERVAL = 1000 / 60;
// Mouvement réduit : on laisse la scène se remplir pendant six secondes, puis on fige une image.
const WARM_UP_STEPS = 180;
const WARM_UP_STEP = 1 / 30;

function SeasonCanvas({ season }: { season: SeasonId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const runner = createRunner(SEASONS[season], isLowEndDevice() ? LOW_END_DENSITY : 1);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    let frame = 0;
    let last = 0;

    // Le canvas couvre la fenêtre ; sa résolution suit la densité de pixels de l'écran.
    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      runner.resize(width, height);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_INTERVAL - 1) return;
      runner.step(Math.min((now - last) / 1000, MAX_STEP));
      runner.paint(ctx);
      last = now;
    };

    const start = () => {
      cancelAnimationFrame(frame);
      fit();
      if (reducedMotion.matches) {
        for (let i = 0; i < WARM_UP_STEPS; i++) runner.step(WARM_UP_STEP);
        runner.paint(ctx);
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) =>
      runner.setPointer({ x: event.clientX, y: event.clientY });
    const onPointerLeave = () => runner.setPointer(null);
    // Le défilement fait bouger les particules selon leur profondeur. En mouvement réduit, l'image reste figée.
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (!reducedMotion.matches) runner.scroll(dy);
    };
    const root = document.documentElement;

    start();
    window.addEventListener('resize', start);
    reducedMotion.addEventListener('change', start);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', start);
      reducedMotion.removeEventListener('change', start);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      root.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [season]);

  return <canvas ref={canvasRef} className='rain-canvas' aria-hidden='true' />;
}

export default SeasonCanvas;
