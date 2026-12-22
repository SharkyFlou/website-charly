import { vi } from 'vitest';

// Contexte 2D factice : chaque méthode de dessin est un espion, et rien ne s'affiche.
export const fakeCanvasContext = (): CanvasRenderingContext2D => {
  const gradient = { addColorStop: vi.fn() };
  const members: Record<string, unknown> = {};
  return new Proxy(members, {
    get: (target, key: string) => {
      if (!(key in target)) target[key] = vi.fn(() => gradient);
      return target[key];
    },
  }) as unknown as CanvasRenderingContext2D;
};
