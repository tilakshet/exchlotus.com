import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// Identifies this build, so open apps can tell when a newer one is deployed
// (see src/lib/autoUpdate.ts).
const buildId = Date.now().toString(36)

// https://vite.dev/config/
export default defineConfig({
  define: { __BUILD_ID__: JSON.stringify(buildId) },
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    {
      name: 'emit-version-file',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: buildId }) })
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  // Default (bare "localhost") only bound the IPv6 loopback (::1) on this
  // machine — 127.0.0.1 (IPv4), the address PAYMENT_CALLBACK_BASE_URL and
  // every other local .env value use, got ERR_CONNECTION_REFUSED. Listening
  // on all interfaces makes both resolve to this same dev server.
  server: {
    host: true,
  },
})
