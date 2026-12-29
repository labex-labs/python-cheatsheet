import type { Messages } from '../lib/site'
import { initSearch } from './search'
import { initCopy } from './copy'
import { initQuizzes } from './quiz'

const labels: Pick<Messages, 'codeBlock' | 'quiz' | 'tools'> = JSON.parse(document.body.dataset.messages!)
const menu = document.querySelector<HTMLDialogElement>('#menu')!
document.querySelector('#open-menu')!.addEventListener('click', () => menu.showModal())
menu.addEventListener('click', event => {
  if (event.clientX > menu.getBoundingClientRect().right) menu.close()
})

// The full directory stays available without JavaScript and at desktop widths.
for (const button of document.querySelectorAll<HTMLButtonElement>('.footer-columns button')) {
  button.hidden = false
  button.setAttribute('aria-expanded', 'false')
  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'))
  })
}

const panels = document.querySelectorAll<HTMLDetailsElement>('#sites, #languages, #pdf, #mobile-toc')
const contents = document.querySelector<HTMLDetailsElement>('#mobile-toc')
document.addEventListener('click', event => {
  const target = event.target as Element
  for (const panel of panels) {
    if (panel.open && (!panel.contains(target) || target.closest('a'))) panel.open = false
  }
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return
  for (const panel of panels) {
    if (panel.open) {
      event.preventDefault()
      panel.open = false
      panel.querySelector('summary')!.focus()
    }
  }
})

const root = document.documentElement
const switches = document.querySelectorAll<HTMLButtonElement>('[data-theme]')
function applyTheme(dark: boolean) {
  root.classList.toggle('dark', dark)
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = dark ? '#171b17' : '#fdfcf9'
  for (const button of switches) button.setAttribute('aria-checked', String(dark))
}
applyTheme(root.classList.contains('dark'))
for (const button of switches) {
  button.addEventListener('click', () => {
    const dark = !root.classList.contains('dark')
    applyTheme(dark)
    try { localStorage.setItem('labex-theme', dark ? 'dark' : 'light') } catch { /* Private storage may be disabled. */ }
  })
}

const rootArticle = document.querySelector('article')
const controls = document.querySelectorAll<HTMLButtonElement>('[data-size]')
let size = 1
try { size = Number(localStorage.getItem('labex-size') ?? 1) } catch { /* Storage is optional. */ }
function resize(next: number) {
  size = Math.max(0, Math.min(4, Math.round(next) || 0))
  rootArticle?.style.setProperty('--reading-size', (16 + 2 * size) + 'px')
  for (const button of controls) {
    const value = size + Number(button.dataset.size)
    button.disabled = value < 0 || value > 4
  }
}
resize(size)
for (const button of controls) button.addEventListener('click', () => {
  preservePosition(() => resize(size + Number(button.dataset.size)))
  try { localStorage.setItem('labex-size', String(size)) } catch { /* Storage is optional. */ }
})

// Keep the visible paragraph or code block in place when text reflows.
function preservePosition(change: () => void) {
  const block = document.elementFromPoint?.(innerWidth / 2, 160)?.closest('article :is(p,h2,h3,.sample,tr,.quiz)')
  const before = block?.getBoundingClientRect().top
  change()
  if (block && before !== undefined && scrollY > 160) {
    window.scrollBy({ top: block.getBoundingClientRect().top - before, behavior: 'instant' })
  }
}

const bar = document.getElementById('reader-bar')
let opener: HTMLElement | null = null
function toggleReader(trigger?: HTMLElement) {
  if (!bar) return
  const reading = !root.classList.contains('reading')
  preservePosition(() => {
    root.classList.toggle('reading', reading)
    bar.hidden = !reading
  })
  if (reading) opener = trigger ?? null
  const focus = reading ? bar.querySelector<HTMLElement>('[data-reader]') : opener
  focus?.focus({ preventScroll: true })
}
for (const button of document.querySelectorAll<HTMLElement>('[data-reader]')) {
  button.addEventListener('click', () => toggleReader(button))
}
document.addEventListener('keydown', event => {
  if (!event.defaultPrevented && event.key === 'Escape' && root.classList.contains('reading') && !document.querySelector('dialog[open]')) toggleReader()
})
for (const button of document.querySelectorAll('[data-print]')) button.addEventListener('click', () => window.print())

// Track the last section above the sticky header, including when scrolling up.
const headings = Array.from(document.querySelectorAll<HTMLElement>('article h2[id]'))
const mainSearch = document.querySelector('.hero-search')
const headerSearch = document.querySelector<HTMLButtonElement>('header [data-search]')
const sectionLinks = document.querySelectorAll<HTMLAnchorElement>('#toc li a, #mobile-toc a')
const currentTitle = contents?.querySelector('.toc-current')
const tocPanel = document.querySelector<HTMLElement>('.contents-panel')
let current = ''
let pending = false
function updateSection() {
  pending = false
  const offset = (root.classList.contains('reading') ? bar : document.querySelector('header'))?.offsetHeight ?? 0
  if (mainSearch && headerSearch) headerSearch.hidden = mainSearch.getBoundingClientRect().bottom > offset
  let active = ''
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top > offset + 84) break
    active = heading.id
  }
  if (current === active) return
  current = active
  if (currentTitle) currentTitle.textContent = ''
  for (const link of sectionLinks) {
    if (link.getAttribute('href') !== '#' + active) {
      link.removeAttribute('aria-current')
      continue
    }
    link.setAttribute('aria-current', 'location')
    if (currentTitle && bar) currentTitle.textContent = link.textContent
    if (tocPanel?.contains(link) && tocPanel.clientHeight) {
      const top = link.getBoundingClientRect().top - tocPanel.getBoundingClientRect().top
      if (top < 0 || top + link.offsetHeight > tocPanel.clientHeight) {
        tocPanel.scrollTop += top - tocPanel.clientHeight / 2
      }
    }
  }
}
function scheduleUpdate() {
  if (pending) return
  pending = true
  requestAnimationFrame(updateSection)
}
if (headings.length && typeof window !== 'undefined') {
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  scheduleUpdate()
}
initCopy(labels)
initSearch(labels.tools)
initQuizzes(labels.quiz)

const search = document.querySelector<HTMLElement>('#docsearch')
if (search) {
  import('@docsearch/js').then(({ default: docsearch }) => {
    docsearch({ ...JSON.parse(search.dataset.config!), container: search })
  })
}
