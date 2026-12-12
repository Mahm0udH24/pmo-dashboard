import { defineConfig } from 'vite';

// Served from https://mahm0udh24.github.io/pmo-dashboard/
export default defineConfig({
  base: '/pmo-dashboard/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
