import { clamp, EDGE, parallax, rand, slantAt, SNOW_COLUMN, TAU, windAt, wrapY } from './physics';
import type { Season, SeasonId, Stage } from './types';

/* ---------- Hiver : neige en trois plans, rafales douces, curseur, amoncellement ---------- */

type Flake = {
  s: number; // profondeur : 1 = proche, plus gros et plus vite
  x: number;
  y: number;
  rot: number;
  vrot: number;
  ph: number;
  ox: number; // décalage causé par le curseur, qui revient doucement
  oy: number;
  fall: number;
  alpha: number;
};

export const winter: Season<Flake> = {
  count: (width, height) => Math.min(240, Math.round((width * height) / 2600)),

  spawn(stage, fresh) {
    const s = rand(0.3, 1);
    return {
      s,
      x: rand(0, stage.width),
      y: fresh ? rand(0, stage.height) : rand(-30, -5),
      rot: rand(0, TAU),
      vrot: rand(-0.5, 0.5),
      ph: rand(0, TAU),
      ox: 0,
      oy: 0,
      fall: 14 + 46 * s,
      alpha: 0.35 + 0.6 * s,
    };
  },

  update(p, dt, stage) {
    p.x += windAt(stage, p.x) * 12 * p.s * dt;
    p.y += p.fall * dt;
    p.rot += p.vrot * dt;

    const { pointer } = stage;
    if (pointer) {
      const dx = p.x + p.ox - pointer.x;
      const dy = p.y + p.oy - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d < 110) {
        const f = ((1 - d / 110) * 240 * dt) / (d || 1);
        p.ox += dx * f;
        p.oy += dy * f;
      }
    }
    const damp = Math.exp(-2.5 * dt);
    p.ox *= damp;
    p.oy *= damp;

    // Même marge que le bouclage du défilement : un flocon bouclé vers le bas n'est pas supprimé aussitôt.
    if (p.y > stage.height + EDGE) return true;

    const pile = stage.snow;
    const col = clamp(Math.round(p.x / SNOW_COLUMN), 0, pile.length - 1);
    if (p.y < stage.height - pile[col]) return false;
    if (pile[col] < stage.height * 0.14) {
      for (let k = -2; k <= 2; k++) {
        const c = col + k;
        if (c >= 0 && c < pile.length) pile[c] += (1 - Math.abs(k) / 3) * 2.2 * p.s;
      }
    }
    return true;
  },

  // Un flocon sorti par le haut est reposé au hasard dans la fenêtre. Le faire rentrer par le bas
  // le poserait directement sur la neige : pendant un défilement continu, la scène se viderait.
  scroll(p, dy, stage) {
    const y = p.y - dy * parallax(p.s);
    p.y = y < -EDGE ? rand(0, stage.height) : y;
  },

  paint(ctx, flakes, stage) {
    for (const p of flakes) {
      const x = p.x + p.ox + Math.sin(stage.time * 0.8 + p.ph) * (3 + 5 * p.s);
      const y = p.y + p.oy;
      if (y < -12 || y > stage.height + 12) continue;
      const r = 1.5 + 4.5 * p.s;
      ctx.strokeStyle = `rgba(255,255,255,${p.alpha})`;
      ctx.lineWidth = 0.5 + 1.1 * p.s;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = p.rot + (k * Math.PI) / 3;
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        const bx = x + Math.cos(a) * r * 0.6;
        const by = y + Math.sin(a) * r * 0.6;
        for (const side of [-1, 1]) {
          const b = a + (side * Math.PI) / 3;
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(b) * r * 0.35, by + Math.sin(b) * r * 0.35);
        }
      }
      ctx.stroke();
    }

    // La neige au sol se dessine par-dessus les flocons.
    const pile = stage.snow;
    ctx.fillStyle = 'rgba(240,247,255,0.92)';
    ctx.beginPath();
    ctx.moveTo(0, stage.height);
    pile.forEach((depth, c) => ctx.lineTo(c * SNOW_COLUMN, stage.height - depth));
    ctx.lineTo((pile.length - 1) * SNOW_COLUMN, stage.height);
    ctx.closePath();
    ctx.fill();
  },
};

/* ---------- Printemps : pétales emportés par une rafale qui traverse l'écran ---------- */

type Petal = {
  s: number;
  x: number;
  y: number;
  a: number;
  va: number;
  f: number;
  vf: number;
  ph: number;
  fall: number;
  color: number; // indice dans PETAL_COLORS
};

const PETAL_COLORS = [
  ['#fdd5e6', '#f9a8d4'],
  ['#fce7f3', '#f472b6'],
  ['#ffe4ea', '#fda4af'],
] as const;

// La rafale traverse l'écran toutes les 12 s. Elle est large et douce : elle pousse, sans arracher.
const GUST_PERIOD = 12;
const GUST_WIDTH = 150;

// 0 hors de la rafale, 1 en son centre.
const gustAt = (stage: Stage, x: number) => {
  const front = ((stage.time % GUST_PERIOD) / GUST_PERIOD) * (stage.width + 400) - 200;
  return Math.exp(-((x - front) ** 2) / (2 * GUST_WIDTH * GUST_WIDTH));
};

export const spring: Season<Petal> = {
  count: (width, height) => Math.min(80, Math.round((width * height) / 11000)),

  spawn(stage, fresh) {
    const s = rand(0.5, 1.1);
    return {
      s,
      x: rand(-40, stage.width + 40),
      y: fresh ? rand(0, stage.height) : rand(-60, -20),
      a: rand(0, TAU),
      va: rand(-1, 1),
      f: rand(0, TAU),
      vf: rand(1, 2.5),
      ph: rand(0, TAU),
      fall: rand(20, 36) * s,
      color: Math.floor(rand(0, PETAL_COLORS.length)),
    };
  },

  update(p, dt, stage) {
    const g = gustAt(stage, p.x);
    p.f += p.vf * (1 + 0.8 * g) * dt;
    p.a += p.va * (1 + 1.2 * g) * dt;
    p.y += (p.fall * (1 - 0.5 * g) - 20 * g) * dt;
    p.x +=
      (windAt(stage, p.x) * 20 * p.s + g * 90 * p.s + Math.sin(stage.time * 1.3 + p.ph) * 6) * dt;
    if (p.x > stage.width + 60) p.x = -60;
    if (p.x < -60) p.x = stage.width + 60;
    return p.y > stage.height + EDGE;
  },

  scroll(p, dy, stage) {
    p.y = wrapY(p.y - dy * parallax(p.s), stage.height);
  },

  paint(ctx, petals) {
    for (const p of petals) {
      const c = Math.cos(p.f);
      const k = 9 * p.s;
      const [front, back] = PETAL_COLORS[p.color];
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a); // le pétale est dessiné centré sur l'origine
      ctx.scale(Math.max(Math.abs(c), 0.1) * (c < 0 ? -1 : 1), 1);
      ctx.fillStyle = c >= 0 ? front : back;
      ctx.strokeStyle = 'rgba(190,24,93,0.3)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, k * 0.55);
      ctx.bezierCurveTo(-k * 0.9, k * 0.35, -k * 0.95, -k * 0.5, -k * 0.28, -k * 0.55);
      ctx.quadraticCurveTo(0, -k * 0.3, k * 0.28, -k * 0.55);
      ctx.bezierCurveTo(k * 0.95, -k * 0.5, k * 0.9, k * 0.35, 0, k * 0.55);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  },
};

/* ---------- Été : lucioles qui dérivent, clignotent et se rapprochent du curseur ---------- */

type Firefly = {
  s: number;
  bx: number; // position de repos
  by: number;
  cx: number; // position affichée, qui rejoint la cible en douceur
  cy: number;
  f1: number;
  f2: number;
  ph1: number;
  ph2: number;
  bf: number; // fréquence de clignotement
  bp: number;
};

export const summer: Season<Firefly> = {
  count: (width, height) => Math.min(36, Math.round((width * height) / 20000)),

  spawn(stage) {
    const bx = rand(0, stage.width);
    const by = rand(0, stage.height);
    return {
      s: rand(0.5, 1),
      bx,
      by,
      cx: bx,
      cy: by,
      f1: rand(0.05, 0.12),
      f2: rand(0.07, 0.16),
      ph1: rand(0, TAU),
      ph2: rand(0, TAU),
      bf: rand(0.6, 1.8),
      bp: rand(0, TAU),
    };
  },

  update(p, dt, stage) {
    const t = stage.time;
    let tx = p.bx + 70 * Math.sin(t * p.f1 + p.ph1) + 25 * Math.sin(t * p.f2 * 3 + p.ph2);
    let ty = p.by + 45 * Math.cos(t * p.f2 + p.ph2) + 20 * Math.sin(t * p.f1 * 2 + p.ph1);

    const { pointer } = stage;
    if (pointer) {
      const d = Math.hypot(pointer.x - p.bx, pointer.y - p.by);
      if (d < 220) {
        const k = (1 - d / 220) * 0.6;
        tx += (pointer.x - tx) * k;
        ty += (pointer.y - ty) * k;
      }
    }
    const ease = 1 - Math.exp(-2 * dt);
    p.cx += (tx - p.cx) * ease;
    p.cy += (ty - p.cy) * ease;
    return false;
  },

  scroll(p, dy, stage) {
    const before = p.by;
    p.by = wrapY(p.by - dy * parallax(p.s), stage.height);
    p.cy += p.by - before;
  },

  paint(ctx, flies, stage) {
    ctx.globalCompositeOperation = 'lighter';
    for (const p of flies) {
      const b = (0.5 + 0.5 * Math.sin(stage.time * p.bf + p.bp)) ** 4;
      if (b < 0.02) continue;
      const radius = 9 + 10 * p.s;
      const glow = ctx.createRadialGradient(p.cx, p.cy, 0, p.cx, p.cy, radius);
      glow.addColorStop(0, `rgba(217,255,140,${0.85 * b})`);
      glow.addColorStop(0.35, `rgba(190,240,90,${0.3 * b})`);
      glow.addColorStop(1, 'rgba(190,240,90,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.cx, p.cy, radius, 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(255,255,230,${b})`;
      ctx.beginPath();
      ctx.arc(p.cx, p.cy, 1.4 + 0.8 * p.s, 0, TAU);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  },
};

/* ---------- Automne : feuilles qui basculent en 3D et dérivent au vent ---------- */

type Leaf = {
  s: number;
  x: number;
  y: number;
  a: number;
  va: number;
  f: number; // phase de bascule : cos(f) donne la largeur apparente
  vf: number;
  ph: number;
  fall: number;
  color: number; // indice dans AUTUMN_COLORS
};

const AUTUMN_COLORS = [
  ['#f59e0b', '#b45309'],
  ['#ea580c', '#9a3412'],
  ['#dc2626', '#7f1d1d'],
  ['#eab308', '#a16207'],
] as const;

export const autumn: Season<Leaf> = {
  count: (width, height) => Math.min(70, Math.round((width * height) / 9000)),

  spawn(stage, fresh) {
    const s = rand(0.55, 1.1);
    return {
      s,
      x: rand(-40, stage.width + 40),
      y: fresh ? rand(0, stage.height) : rand(-60, -20),
      a: rand(0, TAU),
      va: rand(-0.7, 0.7),
      f: rand(0, TAU),
      vf: rand(1.5, 3.5),
      ph: rand(0, TAU),
      fall: rand(34, 56) * s,
      color: Math.floor(rand(0, AUTUMN_COLORS.length)),
    };
  },

  update(p, dt, stage) {
    p.f += p.vf * dt;
    p.a += p.va * dt;
    // Une feuille de face tombe plus lentement : elle plane.
    p.y += p.fall * (0.6 + 0.4 * Math.abs(Math.cos(p.f))) * dt;
    // Le vent pousse les feuilles de côté, sans les emporter.
    p.x += (windAt(stage, p.x) * 40 * p.s + Math.sin(stage.time * 1.7 + p.ph) * 5) * dt;
    if (p.x > stage.width + 60) p.x = -60;
    if (p.x < -60) p.x = stage.width + 60;
    return p.y > stage.height + EDGE;
  },

  scroll(p, dy, stage) {
    p.y = wrapY(p.y - dy * parallax(p.s), stage.height);
  },

  paint(ctx, leaves) {
    for (const p of leaves) {
      const c = Math.cos(p.f);
      const sx = Math.max(Math.abs(c), 0.08) * (c < 0 ? -1 : 1);
      const L = 17 * p.s;
      const W = 8 * p.s;
      const [front, back] = AUTUMN_COLORS[p.color];
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.scale(sx, 1);
      ctx.fillStyle = c >= 0 ? front : back;
      ctx.beginPath();
      ctx.moveTo(0, -L);
      ctx.bezierCurveTo(W * 1.4, -L * 0.45, W * 1.2, L * 0.55, 0, L);
      ctx.bezierCurveTo(-W * 1.2, L * 0.55, -W * 1.4, -L * 0.45, 0, -L);
      ctx.fill();
      ctx.strokeStyle = 'rgba(40,12,0,0.35)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -L * 0.85);
      ctx.lineTo(0, L * 0.85);
      ctx.stroke();
      ctx.restore();
    }
  },
};

/* ---------- Pluie : averse en perspective, ondes et éclaboussures ---------- */

type Drop = {
  s: number; // 0 = loin, 1 = près
  x: number;
  y: number;
  v: number;
  gy: number; // hauteur du sol à cet endroit : le loin tombe plus haut
  alpha: number;
  lw: number;
};

export const rain: Season<Drop> = {
  count: (width, height) => Math.min(340, Math.round((width * height) / 2200)),

  spawn(stage, fresh) {
    const s = Math.random();
    const h = stage.height;
    return {
      s,
      x: rand(-60, stage.width + 60),
      y: fresh ? rand(-h * 0.3, h) : rand(-h * 0.3, -10),
      v: (380 + 700 * s) * rand(0.85, 1.15),
      gy: h * (0.55 + 0.45 * s),
      alpha: 0.2 + 0.5 * s,
      lw: 0.5 + 0.9 * s,
    };
  },

  update(p, dt, stage) {
    p.x += slantAt(stage.time) * p.v * dt;
    p.y += p.v * dt;
    if (p.y < p.gy) return false;
    stage.splashes.push({
      x: p.x,
      y: p.gy,
      age: 0,
      life: 0.35 + 0.25 * p.s,
      radius: 3 + 10 * p.s,
    });
    return true;
  },

  // Une goutte qui sort du ciel (au-dessus du haut, ou sous le sol) est reposée au hasard dans le ciel,
  // sans éclaboussure. Répartie ainsi, la pluie garde son rythme : pas de paquet de gouttes qui touchent le sol ensemble.
  scroll(p, dy, stage) {
    const top = -stage.height * 0.3;
    const y = p.y - dy * parallax(p.s);
    p.y = y < top || y > p.gy ? rand(top, p.gy) : y;
  },

  paint(ctx, drops, stage) {
    const slant = slantAt(stage.time);
    for (const p of drops) {
      const len = p.v * 0.04;
      ctx.strokeStyle = `rgba(190,215,240,${p.alpha})`;
      ctx.lineWidth = p.lw;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - slant * len, p.y - len);
      ctx.stroke();
    }

    ctx.lineWidth = 1;
    for (const splash of stage.splashes) {
      const k = splash.age / splash.life;
      const r = splash.radius * (0.25 + 0.75 * k);
      ctx.strokeStyle = `rgba(200,225,250,${0.55 * (1 - k)})`;
      ctx.beginPath();
      ctx.ellipse(splash.x, splash.y, r, r * 0.3, 0, 0, TAU);
      ctx.stroke();
    }
  },

  tick(dt, stage) {
    for (const splash of stage.splashes) splash.age += dt;
    stage.splashes = stage.splashes.filter((splash) => splash.age < splash.life);
  },
};

export const SEASONS: Record<SeasonId, Season<unknown>> = {
  winter,
  spring,
  summer,
  autumn,
  rain,
};
