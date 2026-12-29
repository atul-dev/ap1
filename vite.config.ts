/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

/**
 * Content Security Policy for the production build. GitHub Pages cannot send
 * custom response headers, so the policy is delivered in a <meta> tag. That
 * supports everything below, but not frame-ancestors, report-uri or sandbox
 * (see SECURITY_AUDIT.md). It is added only to the build, because the Vite
 * dev server relies on inline styles for hot reloading.
 */
export const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  "require-trusted-types-for 'script'",
  'trusted-types default',
  'upgrade-insecure-requests',
].join('; ');

/**
 * Absolute path the site is served from, used only by 404.html (which can be
 * served at any depth, so it cannot use relative links). CI sets it to
 * "/<repository>/" for GitHub Pages; it defaults to "/".
 */
/** Escapes every regular-expression metacharacter, backslash included. */
const escapeRegExp = (text: string) => text.replace(/[\\^$.*+?()[\]{}|/-]/g, '\\$&');

const SITE_BASE = (() => {
  const b = process.env.SITE_BASE_PATH ?? '/';
  if (!/^\/([A-Za-z0-9._-]+\/)*$/.test(b)) throw new Error(`SITE_BASE_PATH must look like "/repo/", got "${b}"`);
  return b;
})();

function securityMeta(): Plugin {
  return {
    name: 'security-meta',
    apply: 'build',
    // A script-free 404 page: GitHub Pages serves it for unknown paths.
    // The app itself uses hash routes, so this only catches mistyped URLs.
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'none'; base-uri 'none'; form-action 'none'" />
    <meta name="referrer" content="no-referrer" />
    <meta http-equiv="refresh" content="0; url=${SITE_BASE}" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page not found — Garhwali and Nepali courses</title>
  </head>
  <body>
    <p>This page does not exist. <a href="${SITE_BASE}">Go to the courses</a>.</p>
  </body>
</html>
`,
      });
    },
    // Placed straight after <meta charset>, before any script or stylesheet,
    // so that the policy governs everything the page loads.
    transformIndexHtml: (html) => {
      const charset = '<meta charset="UTF-8" />';
      if (!html.includes(charset)) throw new Error('security-meta: <meta charset="UTF-8" /> not found in index.html');
      const csp = CSP.replace(/'/g, '&#39;');
      return html.replace(
        charset,
        `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />\n    <meta name="referrer" content="no-referrer" />`,
      );
    },
  };
}

// Relative base so the build works from any sub-path on ordinary static hosting
// (GitHub Pages, Netlify, S3, a USB stick...). Routing uses hash URLs.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    securityMeta(),
    VitePWA({
      registerType: 'autoUpdate',
      // Icons are already matched by globPatterns; avoid listing them twice.
      includeManifestIcons: false,
      manifest: {
        name: 'Garhwali and Nepali — free Himalayan language courses',
        short_name: 'Pahari',
        description: 'Structured, source-transparent courses in Garhwali and Nepali.',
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
        cleanupOutdatedCaches: true,
        // The app is one page with hash routes, so only its root is answered
        // from the cache. Any other path goes to the network, where the host
        // serves 404.html (a redirect home). Without this, the cached
        // index.html would be served at e.g. /repo/a/b, where its relative
        // asset links break and the page stays blank.
        navigateFallbackAllowlist: [new RegExp(`^${escapeRegExp(SITE_BASE)}(index\\.html)?$`)],
        // Course text only needs Latin, Latin Extended and Devanagari glyphs.
        globIgnores: ['**/*-{cyrillic,cyrillic-ext,greek,greek-ext,vietnamese}-*.woff2', '404.html'],
        // Recordings added later are cached the first time they are played.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/audio/') && !url.pathname.endsWith('.json'),
            handler: 'CacheFirst',
            options: { cacheName: 'garhwali-audio', expiration: { maxEntries: 2000, purgeOnQuotaError: true } },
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
