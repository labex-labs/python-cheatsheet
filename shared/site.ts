export const SITE_PATH = '/pythoncheatsheet'
export const API_PATH = `${SITE_PATH}/api`
export const SUPPORTED_LOCALES = ['en', 'zh', 'es', 'fr', 'de', 'ja', 'ru', 'ko', 'pt'] as const
export type Locale = typeof SUPPORTED_LOCALES[number]

// Accept a bare host or a URL that already includes the mount path.
export function siteBaseUrl(host = 'labex.io'): string {
  const url = new URL(host.includes('://') ? host : `https://${host || 'labex.io'}`)
  const prefix = url.pathname.replace(/\/$/, '')
  return url.origin + (prefix.endsWith(SITE_PATH) ? prefix : prefix + SITE_PATH)
}

// Keep existing KV keys shared by every translation of a quiz.
export function withoutLocale(path: string): string {
  const segments = path.split('/').filter(Boolean)
  return SUPPORTED_LOCALES.includes(segments[0] as Locale)
    ? '/' + segments.slice(1).join('/')
    : path
}
