import type { Messages } from '../lib/site'

interface SheetIndex {
  name: string
  title: string
  url: string
  sections: [string, string, string][]
}

const aliases = new Map([
  ['regex', 'regular-expressions'], ['regexp', 'regular-expressions'], ['oop', 'oop-basics'],
  ['classes', 'oop-basics'], ['lists', 'lists-and-tuples'], ['tuples', 'lists-and-tuples'],
  ['venv', 'virtual-environments'], ['f-strings', 'string-formatting'], ['pip', 'virtual-environments'],
  ['list comprehension', 'comprehensions'], ['slicing', 'lists-and-tuples'], ['loops', 'control-flow'],
])

const normalize = (text: string) => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').trim()

export function searchIndex(index: SheetIndex[], query: string, current: string) {
  const results: { title: string; context: string; url: string; score: number; example?: string }[] = []
  const q = normalize(query).replace(/^python3?\s+/, '').replace(/\s+cheat\s?sheet$/, '').replace(/\(\)$/, '')
  const terms = q.split(/\s+/).flatMap(term => /^[a-z]+(-[a-z]+)+$/.test(term) ? term.split('-') : term)
  for (const page of index) {
    const here = page.url === current
    const name = normalize(page.name)
    const slug = page.url.split('/').pop()
    const keywords = normalize(page.name + ' ' + page.title + ' ' + slug)
    const exact = name.replace(/\(\)$/, '') === q || slug === q || aliases.get(q) === slug
    if (exact || terms.every(term => keywords.includes(term))) {
      // Localized titles can put the topic before or after the words for “cheat sheet”.
      const title = normalize(page.title)
      const topicMatch = name.startsWith(q) || title.startsWith(q) || title.endsWith(' ' + q)
      results.push({ title: page.title, context: page.name, url: page.url,
        score: exact ? 20 : topicMatch ? 19 : 8 })
    }
    if (!q) continue
    for (const [title, id, example] of page.sections) {
      const label = normalize(title)
      const snippet = normalize(example)
      const text = label + ' ' + snippet + (label.includes('slices') ? ' slicing' : '')
      if (!terms.every(term => text.includes(term))) continue
      const score = label === q || snippet === q ? 17
        : snippet.startsWith(q) || label.startsWith(q) ? 12
          : label.includes(q) || snippet.includes(q) ? 9 : 3
      results.push({
        title, example, context: page.name, url: page.url + '#' + id,
        score: score + Number(here) + Number(q.startsWith(name + ' ')) * 2,
      })
    }
  }
  return results.sort((a, b) => b.score - a.score).slice(0, q ? 14 : index.length)
}

export function initSearch(labels: Messages['tools']) {
  const dialog = document.querySelector<HTMLDialogElement>('#search-dialog')!
  const input = dialog.querySelector('input')!
  const nav = dialog.querySelector('nav')!
  const status = dialog.querySelector('p')!
  let index: SheetIndex[] | undefined
  let active = -1
  let results: HTMLAnchorElement[] = []

  function select(next: number) {
    results[active]?.removeAttribute('data-active')
    active = next
    results[active]?.setAttribute('data-active', '')
    input.setAttribute('aria-activedescendant', results[active].id)
    results[active]?.scrollIntoView({ block: 'nearest' })
  }

  function render() {
    if (!index) return
    results = searchIndex(index, input.value, location.pathname).map((item, i) => {
      const link = document.createElement('a')
      link.id = 'result-' + i
      link.href = item.url
      const name = document.createElement('span')
      name.textContent = item.title
      if (item.example) {
        const code = document.createElement('code')
        code.textContent = item.example
        name.append(code)
      }
      const context = document.createElement('small')
      context.textContent = item.context
      link.append(name, context)
      return link
    })
    input.removeAttribute('aria-activedescendant')
    nav.replaceChildren(...results)
    nav.scrollTop = 0
    active = -1
    status.hidden = results.length > 0
    status.textContent = status.hidden ? '' : labels.nothing
  }

  async function open() {
    if (document.querySelector('dialog[open]')) return
    const provider = document.querySelector<HTMLButtonElement>('#docsearch button')
    if (provider) return provider.click()
    dialog.showModal()
    input.value = ''
    input.focus()
    if (!index) {
      status.hidden = false
      status.textContent = '…'
      try {
        const response = await fetch(dialog.dataset.index!)
        if (!response.ok) throw new Error(String(response.status))
        index = await response.json()
      } catch {
        status.textContent = labels.error
        return
      }
    }
    render()
  }

  for (const button of document.querySelectorAll('[data-search]')) button.addEventListener('click', open)
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.defaultPrevented || event.repeat ||
        (event.target as Element)?.closest?.('input, textarea, select, [contenteditable]')) return
    if ((event.key === '/' && !event.metaKey && !event.ctrlKey) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
      event.preventDefault()
      void open()
    }
  })
  input.addEventListener('input', render)
  input.addEventListener('keydown', event => {
    if (!results.length || event.isComposing) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const delta = event.key === 'ArrowDown' ? 1 : -1
      select(active < 0 && delta < 0 ? results.length - 1 : (active + delta + results.length) % results.length)
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      results[Math.max(0, active)].click()
    }
  })
  nav.addEventListener('click', event => {
    if ((event.target as Element).closest('a')) dialog.close()
  })
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
}
