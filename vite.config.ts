/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// Relative base so the build works from any sub-path on ordinary static hosting
// (GitHub Pages, Netlify, S3, a USB stick...). Routing uses hash URLs.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'audio/manifest.json'],
      manifest: {
        name: 'Garhwali — learn the language of the Garhwal Himalaya',
        short_name: 'Garhwali',
        description: 'A structured, source-transparent course in the Garhwali language.',
        theme_color: '#1f4d3a',
        background_color: '#faf6ef',
        display: 'standalone',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,json}'],
        // Course text only needs Latin, Latin Extended and Devanagari glyphs.
        globIgnores: ['**/*-{cyrillic,cyrillic-ext,greek,greek-ext,vietnamese}-*.woff2'],
        // Recordings added later are cached the first time they are played.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/audio/') && !url.pathname.endsWith('.json'),
            handler: 'CacheFirst',
            options: { cacheName: 'garhwali-audio', expiration: { maxEntries: 2000 } },
          },
        ],
      },
    }),
  ],
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
});
