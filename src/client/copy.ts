import type { Messages } from '../lib/site'

export function initCopy({ tools, codeBlock }: Pick<Messages, 'tools' | 'codeBlock'>) {
  const status = document.getElementById('feedback')!
  let timer: ReturnType<typeof setTimeout>
  function feedback(message: string) {
    clearTimeout(timer)
    status.textContent = message
    timer = setTimeout(() => { status.textContent = '' }, 1800)
  }

  async function copy(value: string, button?: HTMLButtonElement) {
    try {
      await navigator.clipboard.writeText(value)
      feedback(button ? codeBlock.copied : tools.link)
      if (!button) return
      button.classList.add('copied')
      const fullBlock = button.classList.contains('code-block-copy-button')
      if (fullBlock) button.textContent = codeBlock.copied
      setTimeout(() => {
        if (fullBlock) button.textContent = codeBlock.copy
        button.classList.remove('copied')
      }, 1800)
    } catch {
      feedback(tools.failed)
    }
  }

  document.addEventListener('click', event => {
    const target = event.target as Element
    const button = target.closest<HTMLButtonElement>('[data-copy]')
    if (button) {
      const code = button.closest('td, .sample, .mini li')?.querySelector('code, kbd[aria-label]')
      if (code) void copy(code.getAttribute('aria-label') ?? code.textContent ?? '', button)
    }
    const anchor = target.closest<HTMLAnchorElement>('.permalink')
    if (anchor && !event.ctrlKey && !event.metaKey && !event.shiftKey) void copy(anchor.href)
  })
  const share = document.getElementById('share')
  if (share) {
    if (!navigator.share) {
      share.title = tools.copyLink
      share.setAttribute('aria-label', tools.copyLink)
    }
    share.onclick = async () => {
      if (!navigator.share) return copy(location.href)
      try {
        await navigator.share({ title: document.title, url: location.href })
      } catch (error) {
        if (!(error instanceof Error && error.name === 'AbortError')) await copy(location.href)
      }
    }
  }
}
