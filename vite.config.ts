import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the built app works from any folder (e.g. GitHub Pages /languages/).
  base: './',
  server: { host: true },
});
