import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
  build: {
    copyPublicDir: !isSsrBuild,
    rollupOptions: {
      output: {
        // Libraries change rarely, so they stay cached between site updates
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'react'
          if (/[\\/]gsap[\\/]/.test(id)) return 'gsap'
          return undefined
        },
      },
    },
  },
}))
