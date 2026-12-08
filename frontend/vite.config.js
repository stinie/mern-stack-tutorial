import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  server: {
    // Use port 3000 to match the tutorial's frontend port.
    port: 3000,
    strictPort: true,
    // Unlike Create React App, which configures the proxy in package.json,
    // Vite configures the development proxy here in vite.config.js.
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  plugins: [react()],
})
