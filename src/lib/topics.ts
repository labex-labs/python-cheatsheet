import { readdirSync, readFileSync } from 'node:fs'
import { parse } from 'yaml'
import type { Locale } from '../../shared/site'
import en from '../locales/en.json'

export function sourceFile(lang: Locale, topic: string) {
  const [section, file] = topic.split('/')
  return file ? `docs/${section}/${lang}/${file}.md` : `docs/pages/${lang}/${topic}.md`
}

function slugs(section: string) {
  return readdirSync('docs/' + section + '/en').filter(name => name.endsWith('.md')).sort().map(name => name.slice(0, -3))
}

export interface Meta {
  title: string
  description: string
  labUrl?: string
  date?: string
  updated?: string
  socialImage?: string
  tags?: string
}

export function readPage(lang: Locale, topic: string) {
  const file = sourceFile(lang, topic)
  const source = readFileSync(file, 'utf8')
  const parts = source.match(/^---\n([\s\S]+?)\n---\s+?# (.+)\n([\s\S]*)$/)
  if (!parts) throw new Error('Missing metadata or heading in ' + file)
  const meta: Meta = parse(parts[1])
  if (!meta.title || !meta.description) throw new Error('Incomplete metadata in ' + file)
  return { meta, heading: parts[2].trim(), body: parts[3].trim(), file }
}

export const articles = slugs('blog').map(item => {
  const slug = 'blog/' + item
  const { meta } = readPage('en', slug)
  return { name: meta.title, slug, date: Date.parse(meta.date!) }
}).sort((a, b) => b.date - a.date)

export const groups = [
  { id: 'cheatsheet', items: Object.entries(en.navigation).map(([key, name]) => ({ slug: 'cheatsheet/' + key, name })) },
  { id: 'builtin', items: slugs('builtin').map(key => ({ slug: 'builtin/' + key, name: (key === 'import' ? '__import__' : key) + '()' })) },
  { id: 'modules', items: slugs('modules').map(key => ({ slug: 'modules/' + key, name: key.replace('-module', '').replace('urllib-request', 'urllib.request') })) },
] as const

export const topics = [
  ...groups.flatMap(group => group.items), { slug: 'blog', name: 'Blog' }, ...articles,
  { slug: 'contributing', name: 'Contributing' }, { slug: 'changelog', name: 'Changelog' },
]
