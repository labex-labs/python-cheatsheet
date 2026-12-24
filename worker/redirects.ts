import { SITE_PATH, SUPPORTED_LOCALES, type Locale } from '../shared/site'

const dataTypes: Record<Locale, string> = {
  en: 'data-types', zh: '数据类型', es: 'tipos-de-datos', fr: 'types-de-donnees',
  de: 'datentypen', ja: 'データ型', ru: 'Типы-данных', ko: '데이터-유형', pt: 'tipos-de-dados',
}

const destinations = new Map([
  ['python-3-14-breaking-free-from-gil', 'modules/threading-module#cpython-314-gil'],
  ['python-comprehensions-step-by-step', 'cheatsheet/comprehensions'],
  ['python-decorators-for-beginners', 'cheatsheet/decorators'],
  ['python-easy-args-kwargs', 'cheatsheet/args-and-kwargs'],
  ['python-pathlib-essentials', 'modules/pathlib-module#pathrglob'],
  ['python-projects-with-poetry-and-vscode-part-1', 'cheatsheet/virtual-environments#poetry'],
  ['python-projects-with-poetry-and-vscode-part-2', 'cheatsheet/virtual-environments#vs-code'],
  ['python-projects-with-poetry-and-vscode-part-3', 'cheatsheet/packaging#poetry'],
  ['python-sets-what-why-how', 'cheatsheet/sets'],
  ['python-uv-package-manager', 'cheatsheet/virtual-environments#uv'],
])

export function blogDestination(path: string) {
  if (!path.startsWith(SITE_PATH + '/')) return
  const clean = path.slice(SITE_PATH.length).replace(/\/index\.html$|\.html$|\/$/, '')
  const match = clean.match(/^\/(?:([a-z]{2})\/)?blog(?:\/([\w-]+))?$/)
  if (!match) return
  const lang = SUPPORTED_LOCALES.find(locale => locale === (match[1] ?? 'en'))
  if (!lang) return
  const base = lang === 'en' ? SITE_PATH + '/' : SITE_PATH + '/' + lang
  const slug = match[2]
  if (!slug) return base
  const target = slug === 'python-data-types'
    ? 'cheatsheet/basics#' + dataTypes[lang]
    : destinations.get(slug)
  if (target) return base + (lang === 'en' ? '' : '/') + target
}
