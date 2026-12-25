/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      workbox: {
        // Saved on install, so they work fully offline: the app shell, fonts (Inter, KaTeX), the formulas
        // (mn + en), dictionary and calculator (all in the JS), and every poster image (public/images, ≈4.4 MB).
        // A new deploy changes the precache list; the service worker (autoUpdate) refreshes it the next
        // time the device is online. Videos (MP4s on GitHub Release / R2) and their posters and captions
        // (public/videos, ≈28 MB) are NOT precached for now.
        globPatterns: ['**/*.{js,css,html,svg,woff2,webp,png,jpg}'],
        globIgnores: ['animations/**', 'videos/**', 'share.png'],
        navigateFallbackDenylist: [/^\/api\//, /^\/(robots\.txt|sitemap\.xml)$/],
        // Images from another server (VITE_API_BASE_URL / IMAGES_BASE_URL) are kept after the first view.
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) =>
              request.destination === 'image' && url.pathname.includes('/images/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'monphy-images', // same name as src/lib/offline.ts
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 500 },
              matchOptions: { ignoreVary: true },
            },
          },
        ],
      },
      manifest: {
        name: 'MonPhy',
        short_name: 'MonPhy',
        description: 'Физикийн хоёр хэлт суралцах апп / Bilingual physics learning app',
        lang: 'mn',
        theme_color: '#E11D2E',
        background_color: '#FFFFFF',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          // PNGs: Android needs 192 + 512 to offer "Install app"; the logo has room around it, so it is maskable too
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
  server: {
    host: true,
    port: 5173,
    watch: { usePolling: process.env.VITE_USE_POLLING === 'true' },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    // Tests use built-in data unless a test turns the API on itself
    env: { VITE_API_BASE_URL: '' },
  },
})
