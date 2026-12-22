import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({mode}) => ({
  base: 'nearspark', 
  devtools: {
    apply: 'serve',
  },
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    //service worker from https://vite-pwa-org.netlify.app/guide/ generator
    VitePWA({
      srcDir: 'src/service-worker',
      filename: 'sw.js',
      injectRegister: false,
      workbox: {
      globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      cleanupOutdatedCaches: true,
      clientsClaim: true,
      },
      registerType: 'autoUpdate',
      devOptions: {
        enabled: mode === 'development',
        navigateFallback: 'index.html',
        suppressWarnings: true,
        type: 'module',
      },
      includeAssets: ['NearSparkIcon.png', 'NearSPLong.png','apple-touch-icon.png'],
      manifest: {
        name: 'NearSpark',
        short_name: "NS",
        description: 'Find, organize, and list local opportunities in your area',
        theme_color: '#000000',
        background_color: '#3a3a3a',
        display: 'standalone',
        icons: [
          {
            src: 'NearSparkIcon192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'NearSparkIcon512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  }
}))
