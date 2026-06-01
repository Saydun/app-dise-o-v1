import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// FILO is an offline-first SPA. Routing is client-side (react-router), so the
// dev server falls back to index.html for unknown paths by default. The PWA
// plugin precaches the app shell and runtime-caches the web fonts so the tools
// keep working (and looking right) with no connection.
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['filo.svg', 'filo-maskable.svg'],
      manifest: {
        name: 'FILO — Navaja suiza del diseño',
        short_name: 'FILO',
        description: 'Caja de herramientas unificada para diseñadores: color, tipografía, CSS, print, imagen y marca.',
        lang: 'es',
        theme_color: '#f7f8f5',
        background_color: '#f7f8f5',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'filo.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'filo-maskable.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-stylesheets' },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  server: { port: 5173, host: true },
})
