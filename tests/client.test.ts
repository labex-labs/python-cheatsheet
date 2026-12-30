import { readFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'
import { afterEach, expect, it, vi } from 'vitest'
import { initQuizzes } from '../src/client/quiz'
import { initSearch } from '../src/client/search'

afterEach(() => { vi.unstubAllGlobals() })

function setup(signedIn: boolean) {
  const { document } = parseHTML(readFileSync('dist/zh/cheatsheet/basics.html', 'utf8'))
  const quiz = document.querySelector<HTMLElement>('[data-quiz]')!
  vi.stubGlobal('document', document)
  vi.stubGlobal('location', { pathname: '/pythoncheatsheet/zh/cheatsheet/basics' })
  const request = vi.fn(async (path: string, init?: RequestInit) => {
    if (path.endsWith('/record')) expect(init?.method).toBe('POST')
    if (path.endsWith('/user/me')) {
      return signedIn ? Response.json({ user: { name: 'tester' } }) : new Response(null, { status: 401 })
    }
    if (path.includes('user-status')) return Response.json({ completed: false })
    return Response.json({ count: path.endsWith('/record') ? 4 : 3 })
  })
  vi.stubGlobal('fetch', request)
  initQuizzes(JSON.parse(document.body.dataset.messages!).quiz)
  return { document, quiz, request }
}

it('keeps anonymous quizzes locked while displaying public totals', async () => {
  const { quiz, request, document } = setup(false)
  expect(request.mock.calls.some(([path]) => path.includes('/stats'))).toBe(false)
  quiz.dispatchEvent(new document.defaultView!.Event('toggle'))
  quiz.dispatchEvent(new document.defaultView!.Event('toggle'))
  expect(request.mock.calls.filter(([path]) => path.includes('/stats'))).toHaveLength(1)
  await vi.waitFor(() => expect(quiz.querySelector('[data-count]')?.textContent).toContain('3'))
  expect(quiz.querySelector('button.choice')?.hasAttribute('disabled')).toBe(true)
  expect(quiz.querySelector('a')?.getAttribute('href')).toContain('rd=%2Fpythoncheatsheet%2Fzh%2Fcheatsheet%2Fbasics')
  expect(request.mock.calls.some(([path]) => path.includes('user-status'))).toBe(false)
})

it('reveals feedback and records one authenticated submission against the shared page', async () => {
  const { document, quiz, request } = setup(true)
  await vi.waitFor(() => expect(quiz.classList.contains('unlocked')).toBe(true))
  expect(document.querySelector('#profile')?.getAttribute('href')).toBe('https://labex.io/users/tester')
  const choice = quiz.querySelector<HTMLButtonElement>('.choice')!
  choice.click()
  choice.click()
  expect(quiz.querySelector('[data-answer]')?.hasAttribute('hidden')).toBe(false)
  expect(quiz.querySelector('.correct')?.getAttribute('value')).toBe(quiz.dataset.correct)
  await vi.waitFor(() => expect(quiz.querySelector('[data-count]')?.textContent).toContain('4'))
  const calls = request.mock.calls.filter(([path]) => path.endsWith('/record'))
  expect(calls).toHaveLength(1)
  expect(JSON.parse(String(calls[0][1]?.body))).toEqual({ quizId: quiz.dataset.quiz, pagePath: '/cheatsheet/basics' })
})

it('opens the local search dialog and loads the page language index only once', async () => {
  const { document } = parseHTML(readFileSync('dist/zh/cheatsheet/basics.html', 'utf8'))
  const dialog = Object.assign(document.querySelector('#search-dialog')!, { showModal: vi.fn() })
  const request = vi.fn(async () => new Response(readFileSync('dist/search/zh.json', 'utf8')))
  vi.stubGlobal('document', document)
  vi.stubGlobal('location', { pathname: '/pythoncheatsheet/zh/cheatsheet/basics' })
  vi.stubGlobal('fetch', request)
  initSearch(JSON.parse(document.body.dataset.messages!).tools)
  const open = document.querySelector<HTMLButtonElement>('[data-search]')!
  open.click()
  await vi.waitFor(() => expect(dialog.querySelector('#results a')).toBeTruthy())
  expect(request).toHaveBeenCalledWith('/pythoncheatsheet/search/zh.json')
  open.click()
  expect(dialog.showModal).toHaveBeenCalledTimes(2)
  expect(request).toHaveBeenCalledOnce()
})

it('connects the menu, footer, theme, reader controls and copy button to a rendered article', async () => {
  const { document } = parseHTML(readFileSync('dist/zh/cheatsheet/basics.html', 'utf8'))
  vi.stubGlobal('document', document)
  vi.stubGlobal('location', { pathname: '/pythoncheatsheet/zh/cheatsheet/basics' })
  vi.stubGlobal('fetch', async () => new Response(null, { status: 401 }))
  const writeText = vi.fn(async () => {})
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  const setItem = vi.fn()
  vi.stubGlobal('localStorage', { setItem, getItem: () => null })
  const menu = Object.assign(document.querySelector('#menu')!, { showModal: vi.fn(), close: vi.fn() })
  await import('../src/client/site')

  const click = (selector: string) => document.querySelector<HTMLButtonElement>(selector)!.click()
  const directory = document.querySelectorAll<HTMLButtonElement>('.footer-columns button')
  expect(directory).toHaveLength(7)
  expect(Array.from(directory).every(button => !button.hidden && button.getAttribute('aria-expanded') === 'false')).toBe(true)
  directory[0].click()
  expect(directory[0].getAttribute('aria-expanded')).toBe('true')
  expect(directory[1].getAttribute('aria-expanded')).toBe('false')
  directory[0].click()
  expect(directory[0].getAttribute('aria-expanded')).toBe('false')

  const root = document.documentElement.classList
  const toc = document.querySelector<HTMLDetailsElement>('#mobile-toc')!
  toc.open = true
  click('#mobile-toc a')
  expect(toc.open).toBe(false)
  click('#open-menu')
  expect(menu.showModal).toHaveBeenCalledOnce()
  menu.close()
  click('header [data-theme]')
  expect(root.contains('dark')).toBe(true)
  expect(setItem).toHaveBeenCalledWith('labex-theme', 'dark')
  expect(document.querySelector('#reader-bar [data-theme]')?.getAttribute('aria-checked')).toBe('true')

  click('header [data-reader]')
  expect(root.contains('reading')).toBe(true)
  click('[data-size="1"]')
  expect(document.querySelector('article')?.style.getPropertyValue('--reading-size')).toBe('20px')
  expect(setItem).toHaveBeenCalledWith('labex-size', '2')
  click('#reader-bar [data-reader]')
  expect(root.contains('reading')).toBe(false)
  expect(document.getElementById('reader-bar')?.hidden).toBe(true)

  click('.code-block-copy-button')
  expect(writeText).toHaveBeenCalledWith(document.querySelector('pre > code')!.textContent)
})
