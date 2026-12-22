import { useSyncExternalStore } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const DARK_CLASS = 'dark';

const listeners = new Set<() => void>();
const systemQuery = window.matchMedia('(prefers-color-scheme: dark)');
const systemTheme = (): Theme => (systemQuery.matches ? 'dark' : 'light');

const readChosenTheme = (): Theme | null => {
  const stored = readStorage(STORAGE_KEY);
  return stored === 'dark' || stored === 'light' ? stored : null;
};

let theme = readChosenTheme() ?? systemTheme();

const applyTheme = (next: Theme) => {
  theme = next;
  document.body.classList.toggle(DARK_CLASS, next === 'dark');
  listeners.forEach((notify) => notify());
};

// Appliqué dès le chargement du module, avant le premier rendu, pour éviter un flash.
applyTheme(theme);

// Tant que le visiteur n'a rien choisi, le site suit le thème du système.
systemQuery.addEventListener('change', () => {
  if (!readChosenTheme()) applyTheme(systemTheme());
});

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

const chooseTheme = (next: Theme) => {
  writeStorage(STORAGE_KEY, next);
  applyTheme(next);
};

export function useTheme() {
  const current = useSyncExternalStore(subscribe, () => theme);
  return { theme: current, setTheme: chooseTheme };
}
