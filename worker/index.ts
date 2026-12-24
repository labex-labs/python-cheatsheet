import { API_PATH, SITE_PATH } from '../shared/site'
import { blogDestination } from './redirects'
import { currentUser } from './auth'
import { hasCompleted, parseQuiz, quizCount, recordQuiz } from './quiz'

function json(body: unknown, status = 200, cache = 'private, no-store') {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': cache, 'Access-Control-Allow-Origin': '*' },
  })
}

async function api(request: Request, url: URL, kv: KVNamespace) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    })
  }

  const route = `${request.method} ${url.pathname.slice(API_PATH.length)}`
  switch (route) {
    case 'GET /user/me': {
      const user = await currentUser(request, kv)
      return user ? json({ user }) : json({ error: 'Unauthorized' }, 401)
    }

    case 'GET /quiz/stats': {
      const quiz = parseQuiz(Object.fromEntries(url.searchParams))
      if (!quiz) return json({ error: 'Missing required query parameters: quizId and pagePath' }, 400)
      return json({ success: true, ...quiz, count: await quizCount(kv, quiz) }, 200, 'public, max-age=60, s-maxage=60')
    }

    case 'GET /quiz/user-status':
    case 'POST /quiz/record': {
      const user = await currentUser(request, kv)
      if (!user?.id) return json({ error: 'Authentication required' }, 401)

      if (request.method === 'POST') {
        const quiz = parseQuiz(await request.json().catch(() => null))
        if (!quiz) return json({ error: 'Missing required fields: quizId and pagePath' }, 400)
        const count = await recordQuiz(kv, quiz, user.id)
        return json({ success: true, ...quiz, userId: user.id, completed: true, count })
      }

      const quiz = parseQuiz(Object.fromEntries(url.searchParams))
      if (!quiz) return json({ error: 'Missing required query parameters: quizId and pagePath' }, 400)
      const completed = await hasCompleted(kv, quiz, user.id)
      return json({ success: true, ...quiz, userId: user.id, completed })
    }

    default:
      return json({ error: 'Not found' }, 404)
  }
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url)
    const legacy = ['pythoncheatsheet.org', 'www.pythoncheatsheet.org'].includes(url.hostname)
    const path = legacy ? SITE_PATH + url.pathname : url.pathname
    if (path === SITE_PATH) return Response.redirect(url.origin + SITE_PATH + '/' + url.search, 301)
    const destination = blogDestination(path)
    if (destination) {
      const redirect = new URL(destination, legacy ? 'https://labex.io' : url.origin)
      redirect.search = url.search
      return Response.redirect(redirect.href, 301)
    }
    const target = path.replace(/\/cheatsheet\/setup-py\/?$/, '/cheatsheet/packaging')
    if (legacy || target !== path) {
      const origin = legacy ? 'https://labex.io' : url.origin
      return Response.redirect(origin + target + url.search, 301)
    }
    if (url.pathname !== API_PATH && !url.pathname.startsWith(`${API_PATH}/`)) {
      return env.ASSETS.fetch(request)
    }
    try {
      return await api(request, url, env.PYTHONCHEATSHEET_QUIZ_KV)
    } catch (error) {
      console.error('Cheatsheets API request failed', error)
      return json({ error: 'Internal server error' }, 500)
    }
  },
} satisfies ExportedHandler<Env>
