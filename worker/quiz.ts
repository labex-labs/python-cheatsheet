import { withoutLocale } from '../shared/site'

interface Quiz {
  quizId: string
  pagePath: string
}

export function parseQuiz(input: unknown): Quiz | null {
  if (!input || typeof input !== 'object' || !('quizId' in input) || !('pagePath' in input)) return null
  const { quizId, pagePath } = input
  if (typeof quizId !== 'string' || !quizId || typeof pagePath !== 'string' || !pagePath) return null
  return { quizId, pagePath: withoutLocale(pagePath) }
}

// These keys are shared with existing deployments and all translations.
function quizKey({ pagePath, quizId }: Quiz) {
  return `pythoncheatsheet:quiz:${pagePath}:${quizId}`
}

function completionKey(quiz: Quiz, userId: number) {
  return `pythoncheatsheet:user-quiz:${userId}:${quiz.pagePath}:${quiz.quizId}`
}

export async function quizCount(kv: KVNamespace, quiz: Quiz) {
  return Number(await kv.get(quizKey(quiz)) ?? 0)
}

export async function hasCompleted(kv: KVNamespace, quiz: Quiz, userId: number) {
  return (await kv.get(completionKey(quiz, userId))) === 'true'
}

export async function recordQuiz(kv: KVNamespace, quiz: Quiz, userId: number) {
  await kv.put(completionKey(quiz, userId), 'true')
  // Preserve the existing approximate count of submissions, including repeat attempts.
  const count = await quizCount(kv, quiz) + 1
  await kv.put(quizKey(quiz), String(count))
  return count
}
