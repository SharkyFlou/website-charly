import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeCanvasContext } from '../../../test/canvas';
import { preferReducedMotion } from '../../../test/browser';
import SeasonCanvas from './SeasonCanvas';

describe('SeasonCanvas', () => {
  let frames: FrameRequestCallback[];

  beforeEach(() => {
    frames = [];
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(800);
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(600);
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) =>
      frames.push(callback)
    );
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  });

  it('dessine à chaque image, et arrête la boucle au démontage', () => {
    const ctx = fakeCanvasContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);

    const { container, unmount } = render(<SeasonCanvas season='winter' />);
    const canvas = container.querySelector('canvas');
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(canvas?.width).toBe(800);
    expect(frames).toHaveLength(1);

    frames[0](performance.now() + 16);
    expect(ctx.clearRect).toHaveBeenCalled();
    expect(frames).toHaveLength(2);

    unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });

  it('ne redessine pas plus de 60 fois par seconde, même sur un écran à 120 Hz', () => {
    const ctx = fakeCanvasContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);
    const t0 = performance.now();

    render(<SeasonCanvas season='winter' />);
    frames[0](t0 + 1);
    expect(ctx.clearRect).not.toHaveBeenCalled();

    frames[1](t0 + 1000);
    expect(ctx.clearRect).toHaveBeenCalledTimes(1);
  });

  it('en mouvement réduit, une seule image figée et pas de boucle', () => {
    preferReducedMotion();
    const ctx = fakeCanvasContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);

    render(<SeasonCanvas season='spring' />);

    expect(frames).toHaveLength(0);
    expect(ctx.clearRect).toHaveBeenCalledTimes(1);
  });

  it('se recale au redimensionnement de la fenêtre', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCanvasContext());

    render(<SeasonCanvas season='autumn' />);
    window.dispatchEvent(new Event('resize'));

    expect(frames).toHaveLength(2);
  });

  it('suit le curseur, et le perd quand il quitte la page', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCanvasContext());

    render(<SeasonCanvas season='summer' />);
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 100, clientY: 120 }));
    document.documentElement.dispatchEvent(new Event('pointerleave'));

    expect(frames).toHaveLength(1);
  });

  it('réagit au défilement pendant l’animation', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCanvasContext());
    render(<SeasonCanvas season='autumn' />);

    window.dispatchEvent(new Event('scroll'));
    expect(frames).toHaveLength(1);
  });

  it('en mouvement réduit, le défilement ne bouge rien', () => {
    preferReducedMotion();
    const ctx = fakeCanvasContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);
    render(<SeasonCanvas season='autumn' />);
    const paints = vi.mocked(ctx.clearRect).mock.calls.length;

    window.dispatchEvent(new Event('scroll'));

    expect(frames).toHaveLength(0);
    expect(vi.mocked(ctx.clearRect).mock.calls.length).toBe(paints);
  });

  it('sans contexte 2D, le canvas reste vide sans erreur', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    const { container } = render(<SeasonCanvas season='rain' />);

    expect(container.querySelector('canvas')).not.toBeNull();
    expect(frames).toHaveLength(0);
  });
});
