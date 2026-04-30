import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.fbx', '**/*.glb'],
  server: {
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
    port: 5173,
  },
  build: {
    target: 'esnext',
    minify: 'oxc',
  },
})
