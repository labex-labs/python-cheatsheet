import { existsSync, readFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'
import { expect, it } from 'vitest'
import { SITE_PATH, SUPPORTED_LOCALES } from '../shared/site'
import { searchIndex } from '../src/client/search'
import { examples } from '../src/lib/examples'
import { canonical, href, pages, route } from '../src/lib/site'
import { groups, topics } from '../src/lib/topics'

function read(file: string) {
  return readFileSync('dist/' + file, 'utf8')
}

it('keeps the full reference and both PDFs available in the initial HTML', () => {
  for (const lang of SUPPORTED_LOCALES) {
    const { document } = parseHTML(read((route(lang) || 'index') + '.html'))
    expect(document.documentElement.lang).toBe(lang)
    expect(document.querySelectorAll('.mini [data-copy]')).toHaveLength(examples.flatMap(group => group.rows).length)
    const links = Array.from(document.querySelectorAll('#directory a'), a => a.getAttribute('href'))
    for (const group of groups) {
      for (const item of group.items) expect(links).toContain(href(lang, item.slug))
    }
    expect(Array.from(document.querySelectorAll('#pdf a'), a => a.getAttribute('href'))).toEqual([
      '/pythoncheatsheet/labex-python-cheatsheet.pdf', '/cheatsheets/pdf/python-cheatsheet.pdf',
    ])
    const collection = '/cheatsheets/' + (lang === 'en' ? '' : lang)
    expect(document.querySelector('.related h2 a')?.getAttribute('href')).toBe(collection)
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
