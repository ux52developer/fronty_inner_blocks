import { defineConfig } from 'vite';

export default defineConfig({
  root: 'sandbox',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
