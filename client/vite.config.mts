/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { viteStaticCopy } from 'vite-plugin-static-copy';

// API calls go to /api on the same origin and are proxied to the Express server,
// so the app also works when opened from a phone on the local network.
const apiProxy = {
  '/api': {
    target: process.env.API_TARGET ?? 'http://localhost:8080',
    changeOrigin: true,
  },
};

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [{
        src: 'node_modules/@tesseract.js-data/{heb,eng}/4.0.0_best_int/*.traineddata.gz',
        dest: 'ocr',
        rename: { stripBase: true },
      }],
    }),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'מעקב כספים',
        short_name: 'מעקב כספים',
        description: 'ניהול הכנסות, הוצאות ותקציב חודשי',
        lang: 'he',
        dir: 'rtl',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#F87373',
        background_color: '#F5F6FA',
        categories: ['finance', 'productivity'],
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        // Only cache Hebrew + Latin fonts, and download the OCR engine on demand.
        globIgnores: ['**/rubik-{arabic,cyrillic,cyrillic-ext}-*.woff2', '**/tesseract-core-*.js'],
        navigateFallbackDenylist: [/^\/api\//],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  server: {
    // The API server only allows CORS requests from this exact origin.
    port: 8081,
    strictPort: true,
    proxy: apiProxy,
  },
  preview: {
    port: 8081,
    strictPort: true,
    proxy: apiProxy,
  },
  build: {
    outDir: 'build',
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
});
