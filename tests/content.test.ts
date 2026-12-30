import { existsSync, readFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'
import { expect, it } from 'vitest'
import { SITE_PATH, SUPPORTED_LOCALES } from '../shared/site'
import { redirectDestination } from '../worker/redirects'
import { searchIndex } from '../src/client/search'
import { examples } from '../src/lib/examples'
import { canonical, href, pages, route, translations } from '../src/lib/site'
import { groups, topics } from '../src/lib/topics'

function read(file: string) {
  return readFileSync('dist/' + file, 'utf8')
}

it('keeps the PDF offer on the homepage and identifies each translated Python reference', () => {
  for (const { lang, topic } of pages) {
    const html = read((route(lang, topic) || 'index') + '.html')
    const { document } = parseHTML(html.slice(0, html.indexOf('</head>')) + '</head></html>')
    const title = document.querySelector('title')?.textContent
    const description = document.querySelector('meta[name="description"]')?.getAttribute('content')
    const { home, seo } = translations(lang)
    expect(document.querySelector('meta[name="keywords"]')).toBeNull()
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(title)
    expect(document.querySelector('meta[name="twitter:description"]')?.getAttribute('content')).toBe(description)
    if (!topic) {
      expect(title).toBe(home.metaTitle)
      expect(title).toMatch(/2027.*PDF/)
      expect(description).toBe(home.metaDescription)
    } else if (topic.includes('/')) {
      const [section, key] = topic.split('/')
      expect(title, topic).not.toMatch(/2027|PDF|\{name\}/)
      if (section === 'builtin') {
        const name = key === 'import' ? '__import__' : key
        expect(title).toContain(name + '()')
        expect(description).toContain(name)
        expect(description).not.toContain('{code}')
      } else {
        const entries: Record<string, { title: string }> = section === 'modules' ? seo.modules : seo.chapters
        expect(title, topic).toBe(entries[key].title)
      }
    }
  }
})

it('keeps the full reference and both PDFs available in the initial HTML', () => {
  for (const lang of SUPPORTED_LOCALES) {
    const { document } = parseHTML(read((route(lang) || 'index') + '.html'))
    expect(document.documentElement.lang).toBe(lang)
    const course = document.querySelector('.opening a.feature-card')
    expect(course?.getAttribute('href')).toBe('https://labex.io/' + route(lang, 'courses/python-cheatsheet'))
    expect(course?.querySelector('strong')?.textContent).toBe(translations(lang).home.feature.title)
    const cover = course?.querySelector('img')?.getAttribute('src') ?? ''
    expect(cover.startsWith(SITE_PATH + '/')).toBe(true)
    expect(existsSync('dist' + cover.slice(SITE_PATH.length)), cover).toBe(true)
    expect(document.querySelectorAll('.mini [data-copy]')).toHaveLength(examples.flatMap(group => group.rows).length)
    const links = Array.from(document.querySelectorAll('#directory a'), a => a.getAttribute('href'))
    for (const group of groups) {
      for (const item of group.items) expect(links).toContain(href(lang, item.slug))
    }
    const { common } = translations(lang)
    const button = document.querySelector('#pdf summary.pdf-download')!
    expect(button.textContent).toContain(common.downloadPdf)
    expect(button.getAttribute('title')).toBe(common.pdfHint)
    expect(document.querySelector('#pdf p')?.textContent).toBe(common.pdfHint)
    expect(Array.from(document.querySelectorAll('#pdf a[download][hreflang="en"]'), a => a.getAttribute('href'))).toEqual([
      '/pythoncheatsheet/labex-python-cheatsheet.pdf', '/cheatsheets/pdf/python-cheatsheet.pdf',
    ])
    const collection = '/cheatsheets/' + (lang === 'en' ? '' : lang)
    expect(document.querySelector('.related h2 a')?.getAttribute('href')).toBe(collection)
    expect(document.querySelector('header .brand')?.closest('a')?.getAttribute('href')).toBe('https://labex.io/learn')
    expect(document.querySelector('header .site-name')?.getAttribute('href')).toBe(href(lang))
    const sites = document.querySelectorAll('#sites nav a')
    expect(Array.from(sites, link => link.getAttribute('href'))).toEqual([
      collection, 'https://linux-commands.labex.io/' + (lang === 'en' ? '' : lang), href(lang),
    ])
    expect(sites[2].getAttribute('aria-current')).toBe('location')
    expect(document.querySelector('#sites a[target]')).toBeNull()
    expect(document.querySelector('.related nav a')?.getAttribute('href')).toBe(collection + (lang === 'en' ? '' : '/') + 'pandas')
  }
})

it('keeps the sitemap, canonical URLs, translations, search sections and links in sync', () => {
  const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  expect(sitemap.sort()).toEqual(pages.map(({ lang, topic }) => canonical(lang, topic)).sort())
  const identifiers = new Map<string, Set<string>>()
  const links = new Map<string, string>()
  const quizzes = new Map<string, string[]>()
  for (const { lang, topic } of pages) {
    const path = href(lang, topic)
    const html = read((route(lang, topic) || 'index') + '.html')
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1])
    identifiers.set(path, new Set(ids))
    expect(new Set(ids).size, path).toBe(ids.length)
    expect(html.match(/<h1[ >]/g), path).toHaveLength(1)
    expect(html.includes('rel="canonical" href="' + canonical(lang, topic) + '"'), path).toBe(true)
    expect(html.match(/rel="alternate" hreflang=/g), path).toHaveLength(SUPPORTED_LOCALES.length + 1)
    expect(html.includes(':::quiz'), path).toBe(false)
    const answers = [...html.matchAll(/data-quiz="([^"]+)" data-correct="([A-D])"/g)].map(m => m[1] + ':' + m[2])
    if (lang === 'en') quizzes.set(topic, answers)
    else expect(answers, path).toEqual(quizzes.get(topic))
    if (topic.startsWith('cheatsheet/')) expect(html.includes('class="practice"'), path).toBe(true)
    for (const [, url] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
      if (url.startsWith('/cheatsheets/')) {
        if (url !== '/cheatsheets/pdf/python-cheatsheet.pdf') {
          const collection = '/cheatsheets/' + (lang === 'en' ? '' : lang)
          expect(url === collection || url.startsWith(collection + (lang === 'en' ? '' : '/')), path).toBe(true)
          expect(url.endsWith('/python')).toBe(false)
        }
        continue
      }
      links.set(url.startsWith('#') ? path + url : url, path)
    }
  }
  expect([...quizzes.values()].flat().length).toBeGreaterThanOrEqual(76)
  for (const lang of SUPPORTED_LOCALES) {
    const index: Parameters<typeof searchIndex>[0] = JSON.parse(read('search/' + lang + '.json'))
    expect(index.map(item => item.url)).toEqual(['', ...topics.map(t => t.slug)].map(topic => href(lang, topic)))
    for (const item of index) {
      for (const [, id] of item.sections) links.set(item.url + '#' + encodeURIComponent(id), 'search/' + lang)
    }
    expect(read((route(lang) ? lang + '/' : '') + '404.html')).toContain('noindex')
  }
  for (const [url, from] of links) {
    const [path, hash] = url.split('#')
    const targets = identifiers.get(path)
    if (targets && !hash) continue
    if (!targets && path.startsWith(SITE_PATH + '/') && existsSync('dist' + path.slice(SITE_PATH.length))) continue
    expect(targets?.has(decodeURIComponent(hash)), from + ' → ' + url).toBe(true)
  }
}, 30000)

it('preserves published heading anchors across scripts and accented characters', () => {
  expect(read('de/cheatsheet/file-directory-path.html')).toContain('id="grosse-einer-datei-in-bytes-abrufen"')
  expect(read('fr/cheatsheet/basics.html')).toContain('id="operateurs-mathematiques"')
  expect(read('zh/cheatsheet/basics.html')).toContain('id="数学运算符"')
  expect(read('zh/cheatsheet/basics.html')).toContain('id="walrus-operator"')
})

it('ranks Python aliases and function names without listing unrelated sections', () => {
  const index = JSON.parse(read('search/en.json'))
  const find = (q: string) => searchIndex(index, q, '')
  expect(find('len()')[0].url).toBe(href('en', 'builtin/len'))
  expect(find('Python list comprehension')[0].url).toBe(href('en', 'cheatsheet/comprehensions'))
  expect(find('regex')[0].url).toBe(href('en', 'cheatsheet/regular-expressions'))
  expect(find('slicing')[0].url).toBe(href('en', 'cheatsheet/lists-and-tuples'))
  expect(find('slicing').some(result => result.url.endsWith('#getting-sublists-with-slices'))).toBe(true)
  expect(find('slicing').some(result => result.url.endsWith('#negative-indexes'))).toBe(false)
})

it('sends old bookmarks straight to canonical pages without redirecting those pages again', () => {
  for (const { lang, topic } of pages) {
    const target = canonical(lang, topic)
    expect(redirectDestination(new URL(target)), target).toBeUndefined()
    const old = new URL('/' + route(lang, topic), 'http://www.pythoncheatsheet.org')
    expect(redirectDestination(old), old.href).toBe(target)
  }
})

it('keeps all former blog destinations in the localized reference and search index', () => {
  function blogDestination(path: string) {
    const target = new URL(redirectDestination(new URL(path, 'https://labex.io'))!)
    return target.pathname + decodeURIComponent(target.hash)
  }
  const targets = [
    ['python-comprehensions-step-by-step', 'cheatsheet/comprehensions'],
    ['python-data-types', 'cheatsheet/basics'],
    ['python-decorators-for-beginners', 'cheatsheet/decorators'],
    ['python-easy-args-kwargs', 'cheatsheet/args-and-kwargs'],
    ['python-sets-what-why-how', 'cheatsheet/sets'],
    ['python-pathlib-essentials', 'modules/pathlib-module#pathrglob'],
    ['python-3-14-breaking-free-from-gil', 'modules/threading-module#cpython-314-gil'],
    ['python-uv-package-manager', 'cheatsheet/virtual-environments#uv'],
    ['python-projects-with-poetry-and-vscode-part-1', 'cheatsheet/virtual-environments#poetry'],
    ['python-projects-with-poetry-and-vscode-part-2', 'cheatsheet/virtual-environments#vs-code'],
    ['python-projects-with-poetry-and-vscode-part-3', 'cheatsheet/packaging#poetry'],
  ]
  expect(read('sitemap.xml')).not.toContain('/blog')
  for (const lang of SUPPORTED_LOCALES) {
    const index: Parameters<typeof searchIndex>[0] = JSON.parse(read('search/' + lang + '.json'))
    expect(index.some(item => item.url.includes('/blog'))).toBe(false)
    expect(blogDestination(href(lang, 'blog'))).toBe(href(lang))
    for (const [slug, target] of targets) {
      const destination = blogDestination(href(lang, 'blog/' + slug))
      const [path, id] = destination.split('#')
      expect(slug === 'python-data-types' ? path : destination).toBe(href(lang, target))
      const page = index.find(item => item.url === path)
      expect(page, destination).toBeDefined()
      if (slug === 'python-data-types' || target.includes('#')) {
        expect(page!.sections.some(section => section[1] === id), destination).toBe(true)
      }
    }
  }
})

it('renders the localized LabEx footer on the home, reference and error pages', () => {
  for (const lang of SUPPORTED_LOCALES) {
    const lab = (slug: string) => 'https://labex.io/' + route(lang, slug)
    for (const page of ['', 'cheatsheet/basics', '404']) {
      const { document } = parseHTML(read((route(lang, page) || 'index') + '.html'))
      const columns = document.querySelectorAll('#footer .footer-column')
      expect(Array.from(columns, column => column.children.length)).toEqual([1, 2, 2, 2])
      const headings = document.querySelectorAll('.footer-columns h2')
      expect(headings).toHaveLength(7)
      for (const heading of headings) {
        const button = heading.querySelector('button')!
        expect(button.hidden).toBe(true)
        expect(button.getAttribute('aria-label')).toBe(heading.textContent?.trim())
        expect(button.getAttribute('aria-controls')).toBe(heading.nextElementSibling?.id)
      }
      const links = document.querySelectorAll<HTMLAnchorElement>('#footer a')
      const urls = new Set(Array.from(links, link => link.href))
      expect(links).toHaveLength(201)
      const roadmapRoot = lang === 'zh' ? 'https://labex.io/zh/roadmaps' : 'https://labex.io/roadmaps'
      for (const url of ['https://labex.io/cheatsheets/' + route(lang), roadmapRoot, lab('skilltrees'), lab('learn'), lab('linuxjourney'), lab('playgrounds')]) {
        expect(urls.has(url), url).toBe(false)
      }
      expect([...urls].filter(url => url.startsWith(roadmapRoot + '/'))).toHaveLength(12)
      expect(urls.size).toBe(links.length)
      expect(Array.from(links).every(link => link.textContent?.trim())).toBe(true)
      expect(document.querySelector('.footer-shortcuts')).toBeNull()
      expect(Array.from(document.querySelectorAll('.footer-columns a'), link => link.getAttribute('href'))).toEqual(expect.arrayContaining([
        'https://linux-commands.labex.io/' + route(lang),
        href(lang), lab('playgrounds/linux'), lab('free-labs'),
      ]))
      expect(document.querySelector('#footer a[aria-current="page"]')?.getAttribute('href')).toBe(page ? undefined : href(lang))
      for (const [prefix, count] of Object.entries({ learn: 43, courses: 24, 'linuxjourney/courses': 34, playgrounds: 18 })) {
        expect([...urls].filter(url => url.startsWith(lab(prefix + '/')))).toHaveLength(count)
      }
      expect(urls.has('https://labex.io/cheatsheets/' + route(lang, 'ubuntu'))).toBe(true)
      expect(urls.has('https://github.com/labex-labs/python-cheatsheet')).toBe(true)
    }
  }
})
