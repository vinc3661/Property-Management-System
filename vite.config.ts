


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',

      workbox: {
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },

      manifest: {
        name: 'Muteti Properties',
        short_name: 'Muteti',
        description: 'Property management made simple.',
        theme_color: '#000000',
        background_color: '#000000',
        display: 'standalone',
        start_url: '/',

        icons: [
          {
            src: '/icons/muteti-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/muteti-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
