import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    // '/' for local/Vercel; '/my-portfolio/' for GitHub Pages (set via VITE_BASE).
    base: env.VITE_BASE || '/',
    plugins: [react()],
    build: {
      // Inline hero/portrait/CV as data URIs so GitHub Pages needs no binary uploads.
      assetsInlineLimit: 2000000
    },
    server: {
      proxy: {
        '/api': 'http://localhost:5000',
        '/uploads': 'http://localhost:5000'
      }
    }
  };
});
