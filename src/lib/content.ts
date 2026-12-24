import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import prism from 'markdown-it-prism'
import Prism from 'prismjs'
import string from 'string'
import { SITE_PATH, type Locale } from '../../shared/site'
import { href, translations } from './site'
import { readPage } from './topics'

export interface Quiz {
  id: string
  question: string
  options: string[]
  correct: string
  explanation: string
}

Prism.languages.output = Prism.languages.plaintext
const md = new MarkdownIt().use(prism).use(anchor, {
  slugify: (text: string) => string(text).slugify().toString() || text.trim().replace(/\s+/g, '-'),
})
const escape = md.utils.escapeHtml

md.renderer.rules.link_open = (tokens, i, options, env, renderer) => {
  const link = tokens[i]
  const url = link.attrGet('href') ?? ''
  if (/^\/(cheatsheet|builtin|modules|blog|contributing|changelog)(\/|$)/.test(url)) {
    link.attrSet('href', href(env.lang, url.slice(1).replace(/\/(?=#|$)/, '')))
  } else if (/^https?:\/\//.test(url)) {
    link.attrSet('target', '_blank')
    link.attrSet('rel', 'noopener noreferrer')
  }
  return renderer.renderToken(tokens, i, options)
}
const image = md.renderer.rules.image!
md.renderer.rules.image = (tokens, i, options, env, renderer) => {
  const token = tokens[i]
  const src = token.attrGet('src') ?? ''
  if (src.startsWith('/blog/')) token.attrSet('src', SITE_PATH + src)
  token.attrSet('loading', 'lazy')
  return image(tokens, i, options, env, renderer)
}

md.renderer.rules.heading_close = (tokens, i, options, env, renderer) => {
  const close = renderer.renderToken(tokens, i, options)
  if (!['h2', 'h3'].includes(tokens[i].tag)) return close
  const id = tokens[i - 2].attrGet('id')!
  const label = translations(env.lang).tools.copyLink + ' · ' + tokens[i - 1].content
  return `<a class="permalink" href="#${escape(encodeURIComponent(id))}" aria-label="${escape(label)}"></a>` + close
}

const fence = md.renderer.rules.fence!
md.renderer.rules.fence = (tokens, i, options, env, renderer) => {
  const label = escape(tokens[i].info.trim().split(/\s/)[0] || 'text')
  const html = fence(tokens, i, options, env, renderer)
  const t = translations(env.lang)
  if (env.question) return html
  if (label === 'output') return `<details class="sample"><summary>${escape(t.tools.output)}</summary>${html}</details>`
  return `<div class="sample"><div class="sample-bar"><span>${label}</span><button class="code-block-copy-button" data-copy>${escape(t.codeBlock.copy)}</button></div>${html}</div>`
}

function parseQuiz(id: string, body: string, lang: Locale): Quiz {
  const choices = [...body.matchAll(/^- \[([x ])\] (.+)$/gm)]
  const right = choices.findIndex(m => m[1] === 'x')
  if (choices.length !== 4 || choices.filter(m => m[1] === 'x').length !== 1) throw new Error('Invalid choices for ' + id)
  const last = choices[3]
  return {
    id, correct: 'ABCD'[right],
    question: md.render(body.slice(0, choices[0].index).trim(), { lang, question: true }),
    options: choices.map(m => md.renderInline(m[2], { lang })),
    explanation: md.render(body.slice(last.index! + last[0].length).trim(), { lang }),
  }
}

// Parse quizzes as blocks so fenced examples stay literal and heading IDs stay unique across a page.
md.block.ruler.before('paragraph', 'quiz', (state, start, end, silent) => {
  const line = (n: number) => state.src.slice(state.bMarks[n], state.eMarks[n])
  const match = line(start).match(/^:::quiz ([\w-]+)$/)
  if (!match) return false
  if (silent) return true
  let stop = start + 1
  while (stop < end && line(stop) !== ':::') stop++
  if (stop === end) throw new Error('Unclosed quiz ' + match[1])
  const token = state.push('quiz', '', 0)
  token.info = match[1]
  token.content = state.getLines(start + 1, stop, 0, false)
  state.line = stop + 1
  return true
})

export function loadSheet(lang: Locale, topic: string, indexOnly = false) {
  const { meta, heading, body, file } = readPage(lang, topic)
  const env = { lang }
  const tokens = md.parse(body, env)
  const blocks: (string | Quiz)[] = []
  const sections: { title: string; id: string; level: string; example?: string }[] = []
  let start = 0
  function render(end: number) {
    if (!indexOnly && end > start) blocks.push(md.renderer.render(tokens.slice(start, end), md.options, env))
  }
  for (const [i, token] of tokens.entries()) {
    if (token.type === 'quiz') {
      render(i)
      if (!indexOnly) blocks.push(parseQuiz(token.info, token.content, lang))
      start = i + 1
    } else if (token.type === 'heading_open' && ['h2', 'h3'].includes(token.tag)) {
      const title = tokens[i + 1].children!.map(child => child.content).join('')
      sections.push({ title, id: token.attrGet('id')!, level: token.tag })
    } else if (token.type === 'fence' && token.info === 'python' && sections.length) {
      const section = sections[sections.length - 1]
      section.example ??= token.content.split('\n').find(s => s.trim() && !s.startsWith('#'))?.slice(0, 80)
    }
  }
  render(tokens.length)
  return { heading, meta, file, blocks, sections, toc: sections.filter(s => s.level === 'h2') }
}
