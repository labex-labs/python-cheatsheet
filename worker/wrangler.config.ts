import { mkdirSync } from 'node:fs'
import { defineWranglerConfig } from 'wrangler/experimental-config'

// Wrangler checks the assets directory before running the Astro build on a fresh checkout.
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true })

export default defineWranglerConfig({
  build: {
    command: 'pnpm run build',
    cwd: '..',
    watchDir: ['../shared', '../src', '../docs', '../public', '../astro.config.ts', '../tailwind.config.js'],
  },
  assetsDirectory: '../dist',
})
