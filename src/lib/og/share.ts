import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { devDependencies } from '../../../package.json'
import type { Locale } from '../../../shared/site'
import { cardData } from './content'
import drawing from './drawing.ts?raw'
import templates from './templates.ts?raw'

export const locales: Record<Locale, string> = {
  en: 'en_US', zh: 'zh_CN', ja: 'ja_JP', ko: 'ko_KR', es: 'es_ES',
  de: 'de_DE', fr: 'fr_FR', pt: 'pt_BR', ru: 'ru_RU',
}

export const brand = readFileSync('public/brand/labex-dark.svg', 'utf8')
  .replace(/<svg[^>]*>/, '<g fill="none">').replace('</svg>', '</g>')

// Fingerprint the renderer and its assets without loading fonts or Sharp on cache hits.
const version = createHash('sha256').update(drawing).update(templates).update(brand)
for (const key of ['@fontsource/dm-sans', '@iconify-json/logos', 'fontkit', 'sharp'] as const) {
  version.update(devDependencies[key])
}

export function shareCard(topic: string) {
  const data = cardData(topic)
  const hash = version.copy().update(JSON.stringify(data)).digest('hex').slice(0, 16)
  return { data, image: topic || 'index', hash }
}
