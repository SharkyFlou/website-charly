import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { games } from './src/games/games.ts';

const GOOGLE_ANALYTICS = 'https://*.google-analytics.com https://*.analytics.google.com';
const TAG_MANAGER = 'https://*.googletagmanager.com';

// GitHub Pages ne permet pas d'envoyer d'en-têtes HTTP : la politique passe par une balise meta.
const CONTENT_SECURITY_POLICY = [
  `default-src 'self'`,
  `script-src 'self' ${TAG_MANAGER}`,
  `connect-src 'self' ${GOOGLE_ANALYTICS} ${TAG_MANAGER}`,
  `img-src 'self' data: ${GOOGLE_ANALYTICS} ${TAG_MANAGER}`,
  `frame-src ${[...new Set(games.map(({ url }) => new URL(url).origin))].join(' ')}`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'none'`,
].join('; ');

const contentSecurityPolicy = (): Plugin => ({
  name: 'content-security-policy',
  // En développement, Vite injecte des scripts dans la page : la politique les bloquerait.
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY },
      injectTo: 'head-prepend',
    },
  ],
});

export default defineConfig({
  plugins: [react(), contentSecurityPolicy()],
  server: { port: 3000, open: true },
  // Une police ou une image intégrée en data: serait bloquée par la politique ci-dessus.
  build: { assetsInlineLimit: 0 },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/test/**', 'src/main.tsx', 'src/bootstrap.ts'],
      thresholds: { lines: 90, statements: 90, functions: 90, branches: 85 },
    },
  },
});
