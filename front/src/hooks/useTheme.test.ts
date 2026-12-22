import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { blockStorage } from '../test/browser';

const visit = async ({ systemIsDark = false } = {}) => {
  const system = Object.assign(new EventTarget(), { matches: systemIsDark });
  vi.spyOn(window, 'matchMedia').mockReturnValue(system as unknown as MediaQueryList);
  vi.resetModules();
  const { useTheme } = await import('./useTheme');
  const switchSystem = (isDark: boolean) =>
    act(() => {
      system.matches = isDark;
      system.dispatchEvent(new Event('change'));
    });
  return { theme: renderHook(() => useTheme()).result, switchSystem };
};

const isPageDark = () => document.body.classList.contains('dark');

describe('useTheme', () => {
  it('suit le thème du système, même quand il change', async () => {
    const { theme, switchSystem } = await visit({ systemIsDark: true });
    expect(theme.current.theme).toBe('dark');
    expect(isPageDark()).toBe(true);
    switchSystem(false);
    expect(theme.current.theme).toBe('light');
    expect(isPageDark()).toBe(false);
  });

  it('garde le choix du visiteur, plus fort que le système', async () => {
    const { theme, switchSystem } = await visit();
    act(() => theme.current.setTheme('dark'));
    switchSystem(true);
    switchSystem(false);
    expect(isPageDark()).toBe(true);

    const next = await visit({ systemIsDark: false });
    expect(next.theme.current.theme).toBe('dark');
  });

  it('fonctionne quand le navigateur bloque le stockage', async () => {
    blockStorage();
    const { theme } = await visit();
    act(() => theme.current.setTheme('dark'));
    expect(isPageDark()).toBe(true);
  });
});
