import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { preferReducedMotion } from '../../test/browser';
import ImageSlider from './ImageSlider';

const SLIDES = ['/1.webp', '/2.webp', '/3.webp', '/4.webp'];

// Un nombre d'images qui n'est pas un tour complet : sinon on retomberait sur la première.
const NOT_A_FULL_LOOP_MS = 6000;

const renderSlider = (props = {}) =>
  render(<ImageSlider slides={SLIDES} title='Échecs' alt='Capture' {...props} />);

const currentImage = () => {
  const dots = screen.getAllByRole('button', { name: /^Image \d$/ });
  return dots.findIndex((dot) => dot.getAttribute('aria-current') === 'true') + 1;
};
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe('ImageSlider', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('montre la première image cinq secondes, puis avance seul et boucle', () => {
    renderSlider();
    wait(4900);
    expect(currentImage()).toBe(1);
    wait(200);
    expect(currentImage()).toBe(2);
    wait(15000);
    expect(currentImage()).toBe(1);
  });

  it('décale son départ de startDelay', () => {
    renderSlider({ startDelay: 2000 });
    wait(6900);
    expect(currentImage()).toBe(1);
    wait(200);
    expect(currentImage()).toBe(2);
  });

  it('attend dix secondes après un clic sur une flèche avant de reprendre', () => {
    renderSlider();
    click('Image suivante');
    expect(currentImage()).toBe(2);
    wait(9000);
    expect(currentImage()).toBe(2);
    wait(2000);
    expect(currentImage()).toBe(3);
  });

  it('attend aussi après un clic sur un point', () => {
    renderSlider();
    click('Image 4');
    wait(9000);
    expect(currentImage()).toBe(4);
  });

  it('boucle dans les deux sens avec les flèches', () => {
    renderSlider();
    click('Image précédente');
    expect(currentImage()).toBe(4);
    click('Image suivante');
    expect(currentImage()).toBe(1);
  });

  it("s'arrête et repart avec le bouton de lecture", () => {
    renderSlider();
    click('Arrêter le défilement');
    wait(NOT_A_FULL_LOOP_MS);
    expect(currentImage()).toBe(1);
    click('Relancer le défilement');
    wait(5100);
    expect(currentImage()).toBe(2);
  });

  it('ne défile pas seul si le visiteur a demandé moins d’animations', () => {
    preferReducedMotion();
    renderSlider();
    wait(NOT_A_FULL_LOOP_MS);
    expect(currentImage()).toBe(1);
  });

  it('est un lien si le projet a un dépôt, une simple image sinon', () => {
    const { unmount } = renderSlider({ path: 'https://github.com/x/y' });
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://github.com/x/y');
    unmount();

    renderSlider();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Capture' })).toBeInTheDocument();
  });
});
