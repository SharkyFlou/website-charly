import { createWind, SNOW_COLUMN } from './physics';
import type { Point, Season, Stage } from './types';

export type Runner = {
  resize(width: number, height: number): void;
  setPointer(pointer: Point | null): void;
  scroll(dy: number): void;
  // Lecture seule de l'état, pour les tests et la simulation.
  inspect(): { particles: readonly unknown[]; stage: Stage };
  step(dt: number): void;
  paint(ctx: CanvasRenderingContext2D): void;
};

// Fait vivre une saison : ses particules, et l'état partagé (neige au sol, éclaboussures).
export function createRunner<P>(season: Season<P>, density = 1): Runner {
  const stage: Stage = {
    width: 0,
    height: 0,
    time: 0,
    pointer: null,
    wind: createWind(),
    snow: [],
    splashes: [],
  };
  let particles: P[] = [];
  // Défilement reçu depuis la dernière image : appliqué aux particules à la suivante.
  let pendingScroll = 0;

  return {
    // Un redimensionnement garde les particules et la neige : sur mobile, la barre d'adresse
    // déclenche des redimensionnements pendant le défilement, et la scène ne doit pas repartir de zéro.
    resize(width, height) {
      stage.width = width;
      stage.height = height;
      const snow = new Array<number>(Math.ceil(width / SNOW_COLUMN) + 1).fill(0);
      stage.snow.forEach((depth, column) => {
        if (column < snow.length) snow[column] = depth;
      });
      stage.snow = snow;
      const count = Math.round(season.count(width, height) * density);
      particles = particles.slice(0, count);
      while (particles.length < count) particles.push(season.spawn(stage, true));
    },

    setPointer(pointer) {
      stage.pointer = pointer;
    },

    scroll(dy) {
      pendingScroll += dy;
    },

    inspect() {
      return { particles, stage };
    },

    step(dt) {
      stage.time += dt;
      // La physique passe d'abord : le défilement ne doit jamais faire atterrir une particule.
      for (let i = 0; i < particles.length; i++) {
        if (season.update(particles[i], dt, stage)) particles[i] = season.spawn(stage, false);
      }
      if (pendingScroll !== 0) {
        for (const particle of particles) season.scroll(particle, pendingScroll, stage);
        pendingScroll = 0;
      }
      season.tick?.(dt, stage);
    },

    paint(ctx) {
      ctx.clearRect(0, 0, stage.width, stage.height);
      season.paint(ctx, particles, stage);
    },
  };
}
