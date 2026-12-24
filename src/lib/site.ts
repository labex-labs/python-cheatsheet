import { SITE_PATH, SUPPORTED_LOCALES, siteBaseUrl, type Locale } from '../../shared/site'
import { topics } from './topics'
import type en from '../locales/en.json'

export type Messages = typeof en
const messages = import.meta.glob<Messages>('../locales/*.json', { eager: true, import: 'default' })
export const translations = (lang: Locale) => messages[`../locales/${lang}.json`]

// Slugs are relative to the mount point and never include a trailing slash.
export function route(lang: Locale, topic = '') {
  return [lang === 'en' ? '' : lang, topic].filter(Boolean).join('/')
}

export const href = (lang: Locale, topic = '') => `${SITE_PATH}/${route(lang, topic)}`
export const collectionHref = (lang: Locale, topic = '') => `/cheatsheets/${route(lang, topic)}`
const base = siteBaseUrl(import.meta.env.VITE_BASE_URL)
export const canonical = (lang: Locale, topic = '') => `${base}/${route(lang, topic)}`

export const pages = SUPPORTED_LOCALES.flatMap(lang =>
  ['', ...topics.map(item => item.slug)].map(topic => ({ lang, topic }))
)

export function topicName(lang: Locale, item: { slug: string; name: string }) {
  const t = translations(lang)
  const [group, key] = item.slug.split('/')
  if (group === 'cheatsheet') return t.navigation[key as keyof typeof t.navigation] ?? item.name
  if (group === 'blog') return t.sidebar.categories.blog
  if (group === 'contributing') return t.home.contribute
  if (group === 'changelog') return t.home.changelog
  return item.name
}
