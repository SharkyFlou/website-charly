import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { preferReducedMotion } from '../test/browser';
import { useSeasonalRain } from './useSeasonalRain';

const inMonth = (month: number) => {
  vi.setSystemTime(new Date(2026, month - 1, 15));
  return renderHook(() => useSeasonalRain()).result;
};

describe('useSeasonalRain', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [1, 'snow'],
    [4, 'sakura'],
    [7, undefined],
    [10, 'leaf'],
    [12, 'snow'],
  ])('au mois %i, la saison est %s', (month, season) => {
    expect(inMonth(month).current.season).toBe(season);
  });

  it('démarre seule après deux secondes, puis s’arrête sur demande', () => {
    const rain = inMonth(12);
    expect(rain.current.particles).toHaveLength(0);
    act(() => vi.advanceTimersByTime(2000));
    expect(rain.current.particles.length).toBeGreaterThan(40);
    act(() => rain.current.toggle());
    expect(rain.current.particles).toHaveLength(0);
  });

  it('attend une demande du visiteur s’il a demandé moins d’animations', () => {
    preferReducedMotion();
    const rain = inMonth(12);
    act(() => vi.advanceTimersByTime(60000));
    expect(rain.current.isActive).toBe(false);
    act(() => rain.current.toggle());
    expect(rain.current.isActive).toBe(true);
  });
});
