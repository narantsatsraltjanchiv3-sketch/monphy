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
        // App shell, fonts (Inter, KaTeX) and the built-in formulas/dictionary are saved on install,
        // so the app opens offline. Poster images are saved when viewed or via Settings → Offline mode.
        globPatterns: ['**/*.{js,css,html,svg,woff2}'],
        globIgnores: ['images/**'],
        navigateFallbackDenylist: [/^\/api\//],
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
        icons: [{ src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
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
