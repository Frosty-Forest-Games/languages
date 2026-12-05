import { defineConfig } from 'vite';
import { serviceWorker } from './scripts/vite-sw-plugin.ts';

export default defineConfig({
  // Relative paths, so the built app works from any folder (e.g. GitHub Pages /languages/).
  base: './',
  server: { host: true },
  plugins: [serviceWorker()],
});
