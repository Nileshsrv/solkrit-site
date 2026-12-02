import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    // three.js lives in its own lazy chunk (~130 KB gzipped).
    chunkSizeWarningLimit: 600,
  },
});
