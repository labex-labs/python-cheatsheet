import { spawnSync } from 'node:child_process'
import type { Locale } from '../../shared/site'
import { sourceFile } from './topics'

const history = spawnSync('git', [
  'log', '--min-parents=1', '--format=@%cI', '--name-only', '--', 'docs', 'src/components/Home.astro', 'src/lib/examples.ts',
], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
const dates = new Map<string, string>()
if (history.status === 0) {
  let date = ''
  for (const line of history.stdout.split('\n')) {
    if (line.startsWith('@')) date = line.slice(1)
    else if (line && !dates.has(line)) dates.set(line, date)
  }
}

export function modifiedTime(lang: Locale, topic: string) {
  if (topic === 'blog') return undefined
  if (!topic) return [dates.get('src/components/Home.astro'), dates.get('src/lib/examples.ts')].sort().findLast(Boolean)
  return dates.get(sourceFile(lang, topic))
}
