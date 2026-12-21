import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, fireEvent, act } from '@testing-library/react';
import ImageSlider from './ImageSlider';

const SLIDES = [1, 2, 3, 4].map((n) => ({ src: `/images/projects/test-${n}.jpg`, altKey: 'test' }));

const activeIndex = (container) =>
  [...container.querySelectorAll('.slider_dot')].findIndex((dot) =>
    dot.classList.contains('active_dot')
  );

const renderSlider = () =>
  render(<ImageSlider slides={SLIDES} path='#' alt='test' timeWaitMore={0} />);

describe('ImageSlider', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('avance tout seul sans interaction', () => {
    const { container } = renderSlider();

    act(() => vi.advanceTimersByTime(5000));

    expect(activeIndex(container)).not.toBe(0);
  });

  it('se met en pause après un clic sur la flèche suivante', () => {
    const { container } = renderSlider();

    fireEvent.click(container.querySelector('.right_arrow'));
    expect(activeIndex(container)).toBe(1);

    act(() => vi.advanceTimersByTime(9000));
    expect(activeIndex(container)).toBe(1);

    act(() => vi.advanceTimersByTime(2000));
    expect(activeIndex(container)).toBe(2);
  });

  it('se met en pause après un clic sur un point', () => {
    const { container } = renderSlider();

    fireEvent.click(container.querySelectorAll('.slider_dot')[3]);
    expect(activeIndex(container)).toBe(3);

    act(() => vi.advanceTimersByTime(9000));
    expect(activeIndex(container)).toBe(3);
  });
});
