import { useSyncExternalStore } from 'react';
import { startAnalytics, stopAnalytics } from '../utils/analytics';
import { readStorage, writeStorage } from '../utils/storage';

export type Choice = 'accepted' | 'refused';

const STORAGE_KEY = 'analytics-consent';
// La CNIL recommande de garder le choix six mois, puis de reposer la question.
const LIFETIME_SECONDS = 60 * 60 * 24 * 180;

type State = { choice: Choice | null; isBannerOpen: boolean };

const readChoice = (): Choice | null => {
  const [choice, savedAt] = readStorage(STORAGE_KEY)?.split(':') ?? [];
  if (choice !== 'accepted' && choice !== 'refused') return null;
  const age = Date.now() - Number(savedAt);
  return age < LIFETIME_SECONDS * 1000 ? choice : null;
};

const listeners = new Set<() => void>();
const initialChoice = readChoice();
let state: State = { choice: initialChoice, isBannerOpen: initialChoice === null };

if (initialChoice === 'accepted') startAnalytics(LIFETIME_SECONDS);

const update = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((notify) => notify());
};

const choose = (choice: Choice) => {
  writeStorage(STORAGE_KEY, `${choice}:${Date.now()}`);
  if (choice === 'accepted') startAnalytics(LIFETIME_SECONDS);
  else stopAnalytics();
  update({ choice, isBannerOpen: false });
};

const openBanner = () => update({ isBannerOpen: true });

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export function useConsent() {
  const current = useSyncExternalStore(subscribe, () => state);
  return { ...current, choose, openBanner };
}
