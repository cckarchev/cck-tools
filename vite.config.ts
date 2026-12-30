import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/cck-tools/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        greathelm: resolve(__dirname, 'greathelm.html'),
        warmaster: resolve(__dirname, 'warmaster.html'),
      },
    },
  },
  server: {
    host: true,
    port: 8000,
  },
  preview: {
    host: true,
    port: 8000,
  },
})
