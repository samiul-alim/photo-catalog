import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import firebase from './firebase.json' with { type: 'json' }

// Serve `yarn preview` with the production headers so CSP problems show up locally.
const headers = Object.fromEntries(
  firebase.hosting.headers[0].headers.map(({ key, value }) => [key, value])
)

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  preview: { headers },
  build: { outDir: 'build' },
  test: { environment: 'jsdom' }
})
