import { SUPPORTED_LOCALES, type Locale } from '../../../shared/site'
import { loadSheet } from '../../lib/content'
import { topics } from '../../lib/topics'
import { href, translations } from '../../lib/site'
import { examples } from '../../lib/examples'

export function getStaticPaths() {
  return SUPPORTED_LOCALES.map(lang => ({ params: { lang } }))
}

export function GET({ params }: { params: { lang: Locale } }) {
  const { lang } = params
  const { home, blog } = translations(lang)
  const results = topics.map(({ name, slug }) => {
    const url = href(lang, slug)
    if (slug === 'blog') return { name, url, title: blog.title, sections: [] }
    const sheet = loadSheet(lang, slug, true)
    return {
      name, url, title: sheet.heading,
      sections: sheet.sections.map(({ title, id, example }) => [title, id, example ?? '']),
    }
  })
  results.unshift({
    name: 'Python Cheat Sheet', url: href(lang), title: home.title,
    sections: examples.map(({ id, rows }, i) => [home.cards[i], id, rows[0][0]]),
  })
  return Response.json(results)
}
