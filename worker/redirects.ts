import { API_PATH, SITE_PATH, SUPPORTED_LOCALES, type Locale } from '../shared/site'

const dataTypes: Record<Locale, string> = {
  en: 'data-types', zh: '数据类型', es: 'tipos-de-datos', fr: 'types-de-donnees',
  de: 'datentypen', ja: 'データ型', ru: 'Типы-данных', ko: '데이터-유형', pt: 'tipos-de-dados',
}

const moved = new Map([
  ['pysheet', ''],
  ['about', ''],
  ['newsletter', 'changelog'],
  ['sponsor', 'contributing'],
  ['python_cheat_sheet.pdf', 'labex-python-cheatsheet.pdf'],
  ['cheatsheet/setup-py', 'cheatsheet/packaging'],
  ['cheatsheet/directory-paths', 'cheatsheet/file-directory-path'],
  ['cheatsheet/copy', 'modules/copy-module'],
  ['cheatsheet/itertools', 'modules/itertools-module'],
  ['builtin/anext', 'builtin/aiter'],
  ['builtin/breackpoint', 'builtin/breakpoint'],
  ['builtin/globals.', 'builtin/globals'],
  ['builtin/pw', 'builtin/pow'],
  ['blog', ''],
  ['blog/python-3-14-breaking-free-from-gil', 'modules/threading-module#cpython-314-gil'],
  ['blog/python-comprehensions-step-by-step', 'cheatsheet/comprehensions'],
  ['blog/python-decorators-for-beginners', 'cheatsheet/decorators'],
  ['blog/python-easy-args-kwargs', 'cheatsheet/args-and-kwargs'],
  ['blog/python-pathlib-essentials', 'modules/pathlib-module#pathrglob'],
  ['blog/python-projects-with-poetry-and-vscode-part-1', 'cheatsheet/virtual-environments#poetry'],
  ['blog/python-projects-with-poetry-and-vscode-part-2', 'cheatsheet/virtual-environments#vs-code'],
  ['blog/python-projects-with-poetry-and-vscode-part-3', 'cheatsheet/packaging#poetry'],
  ['blog/python-sets-what-why-how', 'cheatsheet/sets'],
  ['blog/python-uv-package-manager', 'cheatsheet/virtual-environments#uv'],
])

// Resolve the old host, page format and moved content before issuing a single 301.
export function redirectDestination(url: URL) {
  const legacy = url.hostname === 'pythoncheatsheet.org' || url.hostname === 'www.pythoncheatsheet.org'
  const mounted = url.pathname === SITE_PATH || url.pathname.startsWith(SITE_PATH + '/')
  if (!legacy && (!mounted || url.pathname.startsWith(API_PATH + '/'))) return

  const path = mounted ? url.pathname.slice(SITE_PATH.length) : url.pathname
  const parts = path.replace(/\/index\.html$|\.html$/, '').split('/').filter(Boolean)
  const locale = SUPPORTED_LOCALES.find(lang => lang === parts[0])
  if (locale) parts.shift()
  const slug = parts.join('/')
  const target = slug === 'blog/python-data-types'
    ? 'cheatsheet/basics#' + dataTypes[locale ?? 'en']
    : moved.get(slug) ?? slug.replace(/^standard-library\//, 'modules/')

  const language = locale === 'en' ? '' : locale
  const destination = SITE_PATH + '/' + [language, target].filter(Boolean).join('/')
  if (!legacy && destination === url.pathname) return
  const redirect = new URL(destination, legacy ? 'https://labex.io' : url.origin)
  redirect.search = url.search
  return redirect.href
}
