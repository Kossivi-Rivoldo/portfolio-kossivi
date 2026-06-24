import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('react-dom') || id.includes('react/')) return 'vendor'
          if (id.includes('framer-motion')) return 'animations'
          if (id.includes('i18next')) return 'i18n'
        }
      }
    }
  }
})
