import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { saveVectors } from './save-vectors.ts'
import { vectorSetPlugin } from './vector-set.ts'

export default defineConfig({
  // GitHub Pages serves the repo at /autosvg/; the deploy workflow sets BASE_PATH. Locally it stays /.
  base: process.env['BASE_PATH'] ?? '/',
  plugins: [react(), vectorSetPlugin(), saveVectors()],
  server: {
    port: 5173,
    host: true, // listen on the network too, so a phone on the same Wi-Fi can open it. Saving vectors stays local-only (see save-vectors.ts)
  },
})
