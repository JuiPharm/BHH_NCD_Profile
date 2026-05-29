import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base lets this prebuilt app work from any GitHub Pages repo path.
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
