import { groups } from '../topics'

const entries = groups.flatMap(group => group.items)
export const cardTopics = ['', ...entries.map(item => item.slug)]

export function cardData(topic: string) {
  if (!topic) return { kind: 'home' as const }
  const { name } = entries.find(item => item.slug === topic)!
  if (topic.startsWith('builtin/')) return { kind: 'builtin' as const, name }
  const title = topic.startsWith('modules/') ? name + ' module' : name.replace(' and ', ' & ')
  return { kind: 'reference' as const, name: title }
}

export type Card = ReturnType<typeof cardData>
