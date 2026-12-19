import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (
            id.includes('/react/') ||
            id.includes('/react-dom/') ||
            id.includes('/react-router-dom/') ||
            id.includes('/react-router/') ||
            id.includes('/scheduler/')
          ) {
            return 'react-vendor'
          }
          if (
            id.includes('/framer-motion/') ||
            id.includes('/motion-dom/') ||
            id.includes('/motion-utils/')
          ) {
            return 'motion-vendor'
          }
          if (id.includes('/chart.js/') || id.includes('/react-chartjs-2/')) {
            return 'charts-vendor'
          }
          if (
            id.includes('/leaflet/') ||
            id.includes('/react-leaflet/') ||
            id.includes('/@react-leaflet/')
          ) {
            return 'maps-vendor'
          }
          if (id.includes('/@tensorflow/tfjs-backend-webgl/')) {
            return 'tfjs-webgl'
          }
          if (id.includes('/@tensorflow/tfjs-backend-cpu/')) {
            return 'tfjs-cpu'
          }
          if (id.includes('/@tensorflow/tfjs-core/')) {
            return 'tfjs-core'
          }
          if (id.includes('/@tensorflow/')) {
            return 'tfjs-other'
          }
        },
      },
    },
  },
})
