import type { Stage, Wind } from './types';

export const TAU = Math.PI * 2;

// Largeur d'une colonne de neige, en px.
export const SNOW_COLUMN = 4;

// Amplitude maximale du vent. Il pousse les particules, sans les emporter.
const WIND_STRENGTH = 0.35;

export const rand = (min: number, max: number) => min + Math.random() * (max - min);

export const pick = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// Parallaxe : à défilement égal, une particule proche bouge presque comme la page,
// une lointaine presque pas. `depth` va de 0 (loin) à 1 (près).
export const parallax = (depth: number) => 0.2 + 0.8 * clamp(depth, 0, 1);

// Marge hors de la fenêtre où les particules se recyclent : ce qui sort d'un bord rentre par l'autre.
export const EDGE = 40;

// Ramène une position verticale dans [-EDGE, height + EDGE[.
export const wrapY = (y: number, height: number) => {
  const period = height + 2 * EDGE;
  return ((((y + EDGE) % period) + period) % period) - EDGE;
};

// Quatre ondes lentes, tirées au hasard : chaque scène a son propre vent, irrégulier.
export const createWind = (): Wind => {
  const weights = Array.from({ length: 4 }, () => rand(0.2, 1));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => ({
    gain: (WIND_STRENGTH * weight) / total,
    freq: rand(0.15, 0.9),
    phase: rand(0, TAU),
  }));
};

// Toutes les particules ressentent le même vent au même instant, un peu décalé selon x.
export const windAt = (stage: Stage, x: number) =>
  stage.wind.reduce(
    (sum, wave) => sum + wave.gain * Math.sin(stage.time * wave.freq + wave.phase + x * 0.003),
    0
  );

// Inclinaison de la pluie, qui varie doucement.
export const slantAt = (time: number) => 0.14 + 0.05 * Math.sin(time * 0.3);
