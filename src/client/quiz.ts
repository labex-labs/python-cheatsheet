import { API_PATH } from '../../shared/site'
import type { Messages } from '../lib/site'

interface User {
  name?: string
  nick_name?: string
  img_url?: string
}

async function api<T>(path: string, init?: RequestInit): Promise<T | undefined> {
  try {
    const response = await fetch(API_PATH + path, init)
    if (response.ok) return await response.json()
    if (response.status !== 401) console.error('Cheatsheets API', response.status)
  } catch (error) {
    console.error('Cheatsheets request failed', error)
  }
}

export function initQuizzes(t: Messages['quiz']) {
  const pagePath = document.body.dataset.page!
  const quizzes = document.querySelectorAll<HTMLElement>('[data-quiz]')
  const profile = document.querySelector<HTMLAnchorElement>('#profile')!
  const login = document.querySelector<HTMLAnchorElement>('header [data-login]')!

  function showCount(quiz: HTMLElement, count: number) {
    const label = quiz.querySelector<HTMLElement>('[data-count]')!
    label.textContent = `${count.toLocaleString()} ${count === 1 ? t.completion : t.completions}`
    label.hidden = false
  }

  function showStatus(quiz: HTMLElement, completed: boolean) {
    const status = quiz.querySelector<HTMLElement>('[data-status]')!
    status.textContent = completed ? '✓ ' + t.completed : '◷ ' + t.notCompleted
    status.classList.toggle('completed', completed)
    status.hidden = false
  }

  const query = (quiz: HTMLElement) => new URLSearchParams({ quizId: quiz.dataset.quiz!, pagePath })

  async function authenticate() {
    const user = (await api<{ user: User }>('/user/me'))?.user
    if (!user) return

    const name = user.name || user.nick_name || ''
    profile.href = 'https://labex.io/users/' + encodeURIComponent(name)
    profile.title = user.nick_name || name
    const image = profile.querySelector('img')!
    if (user.img_url) {
      image.src = user.img_url
      image.alt = name || 'User'
      image.hidden = false
    }
    const initials = profile.querySelector('span')!
    initials.textContent = (name || 'U').charAt(0).toUpperCase()
    initials.hidden = !image.hidden
    login.hidden = true
    profile.hidden = false

    for (const quiz of quizzes) {
      quiz.classList.add('unlocked')
      quiz.querySelector<HTMLElement>('[data-lock]')!.hidden = true
      if (quiz.classList.contains('answered')) continue
      for (const button of quiz.querySelectorAll<HTMLButtonElement>('.choice')) button.disabled = false
      api<{ completed: boolean }>('/quiz/user-status?' + query(quiz)).then(result => {
        if (result && !quiz.classList.contains('answered')) showStatus(quiz, result.completed)
      })
    }
  }

  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-login]')) {
    link.href = 'https://labex.io/register?rd=' + encodeURIComponent(location.pathname)
    const lock = link.closest<HTMLElement>('[data-lock]')
    if (!lock) continue
    const refresh = lock.querySelector<HTMLButtonElement>('[data-refresh]')!
    link.addEventListener('click', () => {
      link.hidden = true
      lock.querySelector('p')!.textContent = t.loginRefreshDesc
      refresh.hidden = false
    })
    refresh.addEventListener('click', authenticate)
  }

  function fetchCount(quiz: HTMLElement) {
    api<{ count: number }>('/quiz/stats?' + query(quiz)).then(result => {
      if (result && !quiz.classList.contains('answered')) showCount(quiz, result.count)
    })
  }

  for (const quiz of quizzes) {
    quiz.addEventListener('toggle', () => fetchCount(quiz), { once: true })
    quiz.addEventListener('click', async event => {
      const selected = (event.target as Element).closest<HTMLButtonElement>('.choice')
      if (!selected || selected.disabled || !quiz.classList.contains('unlocked')) return
      quiz.classList.add('answered')
      for (const button of quiz.querySelectorAll<HTMLButtonElement>('.choice')) {
        button.disabled = true
        button.classList.toggle('correct', button.getAttribute('value') === quiz.dataset.correct)
      }
      selected.classList.add('selected')
      selected.lastElementChild!.textContent = selected.classList.contains('correct') ? t.correct : t.wrong
      quiz.querySelector<HTMLElement>('[data-answer]')!.hidden = false

      const result = await api<{ count: number }>('/quiz/record', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quizId: quiz.dataset.quiz, pagePath }),
      })
      if (result) {
        showCount(quiz, result.count)
        showStatus(quiz, true)
      }
    })
  }
  void authenticate()
}
