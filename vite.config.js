import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The event backend. During `npm run dev`, requests to /api go here so the admin panel and live content work locally.
// Note: that is the LIVE backend, so edits you make while developing change the real data.
const API_TARGET = process.env.API_TARGET || 'https://resummit-three.vercel.app'

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  build: { chunkSizeWarningLimit: 800 },
  server: { proxy: { '/api': { target: API_TARGET, changeOrigin: true, secure: true } } },
  preview: { proxy: { '/api': { target: API_TARGET, changeOrigin: true, secure: true } } },
})
