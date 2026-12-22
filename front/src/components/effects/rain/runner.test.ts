import { describe, expect, it } from 'vitest';
import { fakeCanvasContext } from '../../../test/canvas';
import { createWind, windAt } from './physics';
import { createRunner } from './runner';
import { autumn, rain, spring, SEASONS, summer, winter } from './seasons';
import type { Stage } from './types';

const stageAt = (time: number): Stage => ({
  width: 1000,
  height: 800,
  time,
  pointer: null,
  wind: createWind(),
  snow: new Array<number>(251).fill(0),
  splashes: [],
});

describe('saisons', () => {
  it('sont cinq, une par temps', () => {
    expect(Object.keys(SEASONS).sort()).toEqual(['autumn', 'rain', 'spring', 'summer', 'winter']);
  });

  it.each(Object.keys(SEASONS) as (keyof typeof SEASONS)[])(
    '%s se dessine sans erreur, curseur compris',
    (id) => {
      const runner = createRunner(SEASONS[id]);
      const ctx = fakeCanvasContext();
      runner.resize(800, 600);
      runner.setPointer({ x: 400, y: 300 });
      for (let i = 0; i < 200; i++) runner.step(0.1);
      runner.paint(ctx);
      expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 800, 600);
    }
  );

  it('la neige s’amoncelle là où les flocons se posent', () => {
    const stage = stageAt(0);
    const flake = winter.spawn(stage, false);
    flake.y = stage.height;

    expect(winter.update(flake, 0.01, stage)).toBe(true);
    expect(stage.snow.some((depth) => depth > 0)).toBe(true);
  });

  it('une goutte qui touche le sol laisse une éclaboussure, qui finit par s’effacer', () => {
    const stage = stageAt(0);
    const drop = rain.spawn(stage, false);
    drop.y = drop.gy;

    expect(rain.update(drop, 0.016, stage)).toBe(true);
    expect(stage.splashes).toHaveLength(1);

    rain.tick?.(1, stage);
    expect(stage.splashes).toHaveLength(0);
  });

  it('la rafale du printemps pousse les pétales, sans les emporter', () => {
    // Au centre de la rafale (t = 6 s, front à x = 500).
    const stage = stageAt(6);
    const petal = spring.spawn(stage, false);
    Object.assign(petal, { s: 1.1, x: 500, y: 400, fall: 30 });

    spring.update(petal, 1, stage);

    expect(Math.abs(petal.x - 500)).toBeLessThan(120);
    expect(petal.y - 400).toBeGreaterThan(-10);
  });

  it('le vent pousse les feuilles, sans les emporter, quel que soit son souffle', () => {
    const stage = stageAt(0);
    const leaf = autumn.spawn(stage, false);
    Object.assign(leaf, { s: 1.1, x: 500 });

    for (let t = 0; t < 120; t += 0.5) {
      stage.time = t;
      const before = leaf.x;
      autumn.update(leaf, 0.01, stage);
      // Vitesse latérale maximale : 40 × 1,1 × 0,35 + 5, soit environ 20 px/s.
      expect(Math.abs(leaf.x - before) / 0.01).toBeLessThan(25);
    }
  });
});

describe('densité', () => {
  it('réduit le nombre de particules selon le facteur demandé', () => {
    const full = createRunner(winter);
    const half = createRunner(winter, 0.5);
    full.resize(800, 600);
    half.resize(800, 600);

    expect(full.inspect().particles).toHaveLength(winter.count(800, 600));
    expect(half.inspect().particles).toHaveLength(Math.round(winter.count(800, 600) * 0.5));
  });
});

describe('vent', () => {
  it('reste borné, et change d’une scène à l’autre', () => {
    const first = createWind();
    const second = createWind();
    const stage = { ...stageAt(0), wind: first };

    for (let t = 0; t < 60; t += 0.5) {
      stage.time = t;
      expect(Math.abs(windAt(stage, 300))).toBeLessThanOrEqual(0.35 + 1e-9);
    }
    expect(second).not.toEqual(first);
  });
});

describe('défilement', () => {
  it('fait bouger les particules proches plus que les lointaines', () => {
    const stage = stageAt(0);
    const near = rain.spawn(stage, false);
    const far = rain.spawn(stage, false);
    Object.assign(near, { s: 1, y: 400 });
    Object.assign(far, { s: 0, y: 400 });

    rain.scroll(near, 100, stage);
    rain.scroll(far, 100, stage);

    expect(400 - near.y).toBeCloseTo(100);
    expect(400 - far.y).toBeCloseTo(20);
  });

  it('un flocon sorti du haut est reposé dans la fenêtre, sans se déposer pendant le défilement', () => {
    const stage = stageAt(0);
    const flake = winter.spawn(stage, false);
    Object.assign(flake, { s: 0.3, y: 10 });

    winter.scroll(flake, 200, stage);

    expect(flake.y).toBeGreaterThanOrEqual(0);
    expect(flake.y).toBeLessThanOrEqual(stage.height);
    expect(stage.snow.every((depth) => depth === 0)).toBe(true);
  });

  it('une goutte qui sort du ciel est reposée dans le ciel, sans éclaboussure', () => {
    const stage = stageAt(0);
    const drop = rain.spawn(stage, false);
    Object.assign(drop, { s: 0.5, y: drop.gy - 10 });

    // Poussée sous le sol, puis au-dessus du ciel : dans les deux cas, reposée entre le haut et le sol.
    for (const dy of [-300, 2000]) {
      Object.assign(drop, { y: drop.gy - 10 });
      rain.scroll(drop, dy, stage);
      expect(drop.y).toBeGreaterThanOrEqual(-stage.height * 0.3);
      expect(drop.y).toBeLessThan(drop.gy);
    }
    expect(stage.splashes).toHaveLength(0);
  });

  it('une luciole sortie d’un bord rentre par l’autre', () => {
    const stage = stageAt(0);
    const firefly = summer.spawn(stage, false);
    Object.assign(firefly, { s: 1, by: 0, cy: 0 });

    summer.scroll(firefly, 300, stage);

    expect(firefly.by).toBeCloseTo(580);
    expect(firefly.cy).toBeCloseTo(580);
  });

  it('une feuille sortie du haut rentre par le bas', () => {
    const stage = stageAt(0);
    const leaf = autumn.spawn(stage, false);
    Object.assign(leaf, { s: 1, y: 0 });

    autumn.scroll(leaf, 100, stage);

    expect(leaf.y).toBeCloseTo(780);
  });
});
