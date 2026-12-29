import { cover, icon, title } from './drawing'
import type { Card } from './content'

function wrap(name: string) {
  if (name.length < 13) return [name]
  const breaks = [...name.matchAll(/ /g)].map(m => m.index!)
  if (!breaks.length) return [name]
  const middle = name.length / 2
  const i = breaks.reduce((a, b) => Math.abs(a - middle) < Math.abs(b - middle) ? a : b)
  return [name.slice(0, i), name.slice(i + 1)]
}

export function render(card: Card, brand: string) {
  const python = icon('python', 836, 191, 296)
  if (card.kind === 'home') return cover(brand, title(['Python', 'Cheat Sheet'], '#ffdc66') + python)
  if (card.kind === 'builtin') return cover(brand, title([card.name], '#ffdc66') + python)
  return cover(brand, title(wrap(card.name), '#baa0f4') + python)
}
