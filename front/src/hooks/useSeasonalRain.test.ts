import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SeasonId } from '../components/effects/rain/types';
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

  it.each<[number, SeasonId]>([
    [1, 'winter'],
    [2, 'winter'],
    [3, 'spring'],
    [5, 'spring'],
    [6, 'summer'],
    [8, 'summer'],
    [9, 'autumn'],
    [10, 'autumn'],
    [11, 'rain'],
    [12, 'winter'],
  ])('au mois %i, la saison est %s', (month, season) => {
    expect(inMonth(month).current.season).toBe(season);
  });

  it('démarre seule après deux secondes, puis s’arrête sur demande', () => {
    const rain = inMonth(12);
    expect(rain.current.isActive).toBe(false);
    act(() => vi.advanceTimersByTime(2000));
    expect(rain.current.isActive).toBe(true);
    act(() => rain.current.toggle());
    expect(rain.current.isActive).toBe(false);
  });

  it('reste éteinte sur un appareil modeste, mais se rallume à la main', () => {
    Object.defineProperty(window.navigator, 'hardwareConcurrency', {
      value: 2,
      configurable: true,
    });
    try {
      const rain = inMonth(12);
      act(() => vi.advanceTimersByTime(60000));
      expect(rain.current.isActive).toBe(false);
      act(() => rain.current.toggle());
      expect(rain.current.isActive).toBe(true);
    } finally {
      delete (window.navigator as { hardwareConcurrency?: number }).hardwareConcurrency;
    }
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
