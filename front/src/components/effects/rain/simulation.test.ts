import { describe, expect, it, vi } from 'vitest';
import { fakeCanvasContext } from '../../../test/canvas';
import { createRunner } from './runner';
import { SEASONS } from './seasons';
import type { SeasonId } from './types';

// Scène de 1280 × 800 à 60 images par seconde, défilée selon chaque scénario.
const WIDTH = 1280;
const HEIGHT = 800;
const DT = 1 / 60;
// Les premières images laissent la scène se stabiliser avant de mesurer.
const WARMUP = 30;

// Générateur pseudo-aléatoire à graine fixe (mulberry32) : la simulation doit être reproductible.
const seededRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Scenario = { name: string; frames: number; scrollBy: (frame: number) => number };

const SCENARIOS: Scenario[] = [
  { name: 'doux vers le bas', frames: 300, scrollBy: () => 6 },
  { name: 'rapide vers le bas', frames: 120, scrollBy: () => 30 },
  { name: 'vers le haut', frames: 300, scrollBy: () => -12 },
  { name: 'va-et-vient', frames: 300, scrollBy: (f) => (Math.floor(f / 30) % 2 ? -20 : 20) },
  { name: 'saut d’ancre', frames: 150, scrollBy: (f) => (f === 60 ? 2400 : 0) },
];

const SEASON_IDS: SeasonId[] = ['winter', 'spring', 'summer', 'autumn', 'rain'];

// Position verticale affichée : les lucioles ont cy, les autres particules y.
const screenY = (particle: unknown) => {
  const p = particle as { y?: number; cy?: number };
  return p.cy ?? p.y ?? NaN;
};

const allFinite = (value: unknown): boolean => {
  if (typeof value === 'number') return Number.isFinite(value);
  if (Array.isArray(value)) return value.every(allFinite);
  if (value && typeof value === 'object') return Object.values(value).every(allFinite);
  return true;
};

const simulate = (season: SeasonId, scenario: Scenario) => {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(42));
  const runner = createRunner(SEASONS[season]);
  const ctx = fakeCanvasContext();
  runner.resize(WIDTH, HEIGHT);

  let finite = true;
  let minVisibleShare = 1;
  let maxBurst = 0;
  let maxBurstShare = 0;
  let maxSnow = 0;

  for (let frame = 0; frame < scenario.frames; frame++) {
    runner.scroll(scenario.scrollBy(frame));
    runner.step(DT);
    runner.paint(ctx);

    const { particles, stage } = runner.inspect();
    finite &&= allFinite(particles) && allFinite(stage.splashes) && allFinite(stage.snow);
    maxSnow = Math.max(maxSnow, ...stage.snow);

    if (frame < WARMUP || particles.length === 0) continue;

    const visible = particles.filter((p) => {
      const y = screenY(p);
      return y >= 0 && y <= HEIGHT;
    }).length;
    minVisibleShare = Math.min(minVisibleShare, visible / particles.length);

    // Éclaboussures nées pendant cette image : elles n'ont vécu qu'un pas de temps.
    const burst = stage.splashes.filter((s) => s.age <= DT + 1e-9).length;
    maxBurst = Math.max(maxBurst, burst);
    maxBurstShare = Math.max(maxBurstShare, burst / particles.length);
  }
  return { finite, minVisibleShare, maxBurst, maxBurstShare, maxSnow };
};

describe('défilement sur les cinq saisons', () => {
  it.each(SEASON_IDS.flatMap((season) => SCENARIOS.map((scenario) => [season, scenario] as const)))(
    '%s, défilement %s : rien ne disparaît, rien ne déborde',
    (season, scenario) => {
      const result = simulate(season, scenario);

      expect(result.finite).toBe(true);
      // Une part notable des particules reste affichée à chaque image. Ce seuil n'est pas 100 % :
      // la pluie garde par conception environ un tiers de ses gouttes au-dessus de l'écran.
      expect(result.minVisibleShare).toBeGreaterThanOrEqual(0.4);
      // Pas de paquet d'éclaboussures : au plus 10 % des gouttes touchent le sol dans la même image.
      expect(result.maxBurstShare).toBeLessThanOrEqual(0.1);
      // La neige reste dans le cinquième bas de l'écran.
      expect(result.maxSnow).toBeLessThanOrEqual(HEIGHT * 0.2);
    }
  );
});
