import { defineConfig } from 'astro/config'
import { SITE_PATH } from './shared/site'

export default defineConfig({
  base: SITE_PATH,
  output: 'static',
  build: { format: 'file' },
  devToolbar: { enabled: false },
})
