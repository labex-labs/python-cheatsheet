// @vitest-environment node
import { afterEach, expect, it, vi } from 'vitest'
import worker from './index'

function fixture() {
  const data = new Map<string, string>()
  const assets = vi.fn(async () => new Response('static page'))
  const kv = {
    get: async (key: string) => data.get(key) ?? null,
    put: async (key: string, value: string) => { data.set(key, value) },
  }
  const env = { ASSETS: { fetch: assets }, PYTHONCHEATSHEET_QUIZ_KV: kv } as unknown as Env
  const request = (path: string, init?: RequestInit) =>
    worker.fetch(new Request('https://labex.io/pythoncheatsheet' + path, init), env)
  return { request, assets, data }
}

afterEach(() => { vi.unstubAllGlobals() })

it('keeps pages on the asset binding and unknown API paths out of the HTML fallback', async () => {
  const { request, assets } = fixture()
  expect(await (await request('/zh/builtin/abs')).text()).toBe('static page')
  const response = await request('/api/unknown')
  expect(response.status).toBe(404)
  expect(await response.json()).toEqual({ error: 'Not found' })
  expect(assets).toHaveBeenCalledTimes(1)
})

it('serves public stats from existing keys without a session', async () => {
  const { request, data } = fixture()
  data.set('pythoncheatsheet:quiz:/cheatsheet/basics:cheatsheet-basics-1', '12')
  const response = await request('/api/quiz/stats?quizId=cheatsheet-basics-1&pagePath=/zh/cheatsheet/basics')
  expect(await response.json()).toMatchObject({ pagePath: '/cheatsheet/basics', count: 12 })
  expect(response.headers.get('Cache-Control')).toContain('public')
  expect((await request('/api/quiz/stats')).status).toBe(400)
})

it('rejects anonymous requests before reading or writing private data', async () => {
  const { request, data } = fixture()
  expect((await request('/api/user/me')).status).toBe(401)
  expect((await request('/api/quiz/user-status')).status).toBe(401)
  expect((await request('/api/quiz/record', { method: 'POST' })).status).toBe(401)
  expect(data.size).toBe(0)
})

it('uses the authenticated identity and shares progress across translations', async () => {
  const { request, data } = fixture()
  const lookup = vi.fn(async () => Response.json({ user: { id: 42 } }))
  vi.stubGlobal('fetch', lookup)
  const headers = { Cookie: 'session=example' }
  const record = (body: string) => request('/api/quiz/record', { method: 'POST', body, headers })
  expect((await record('invalid')).status).toBe(400)
  const result = await record(JSON.stringify({ quizId: 'q', pagePath: '/es/cheatsheet/basics', userId: 7 }))
  expect(await result.json()).toMatchObject({ userId: 42, count: 1, completed: true })
  expect(data.get('pythoncheatsheet:user-quiz:42:/cheatsheet/basics:q')).toBe('true')
  expect(data.get('pythoncheatsheet:quiz:/cheatsheet/basics:q')).toBe('1')
  const status = await request('/api/quiz/user-status?quizId=q&pagePath=/ja/cheatsheet/basics', { headers })
  expect(await status.json()).toMatchObject({ userId: 42, completed: true })
  expect(status.headers.get('Cache-Control')).toContain('no-store')
  expect(lookup).toHaveBeenCalledTimes(1)
})

it('preserves queries and maps retired setup.py links to the packaging chapter', async () => {
  const { request } = fixture()
  for (const path of ['/cheatsheet/setup-py', '/zh/cheatsheet/setup-py/']) {
    const result = await request(path + '?from=docs')
    expect(result.status).toBe(301)
    expect(result.headers.get('Location')).toBe('https://labex.io/pythoncheatsheet' +
      path.replace(/setup-py\/?$/, 'packaging') + '?from=docs')
  }
})

it('redirects every old host and scheme directly to the final HTTPS URL', async () => {
  const paths = [
    ['/', '/'],
    ['/en/index.html', '/'],
    ['/zh/', '/zh'],
    ['/fr/cheatsheet/setup-py/', '/fr/cheatsheet/packaging'],
    ['/ja/cheatsheet/basics.html', '/ja/cheatsheet/basics'],
    ['/pt/blog/python-uv-package-manager/index.html', '/pt/cheatsheet/virtual-environments#uv'],
    ['/pythoncheatsheet/', '/'],
    ['/pythoncheatsheet/de/builtin/len', '/de/builtin/len'],
    ['/standard-library/os-module', '/modules/os-module'],
    ['/cheatsheet/directory-paths', '/cheatsheet/file-directory-path'],
    ['/cheatsheet/copy', '/modules/copy-module'],
    ['/cheatsheet/itertools', '/modules/itertools-module'],
    ['/python_cheat_sheet.pdf', '/labex-python-cheatsheet.pdf'],
    ['/labex-python-cheatsheet.pdf', '/labex-python-cheatsheet.pdf'],
    ['/robots.txt', '/robots.txt'],
    ['/sitemap.xml', '/sitemap.xml'],
    ['//example.com', '/example.com'],
  ]
  const query = '?ref=a%20b&x=1&x=2'
  for (const scheme of ['http', 'https']) {
    for (const host of ['pythoncheatsheet.org', 'www.pythoncheatsheet.org']) {
      for (const [path, target] of paths) {
        const request = new Request(scheme + '://' + host + path + query)
        const response = await worker.fetch(request, {} as Env)
        const expected = new URL('https://labex.io/pythoncheatsheet' + target)
        expected.search = query
        expect(response.status, request.url).toBe(301)
        expect(response.headers.get('Location'), request.url).toBe(expected.href)
      }
    }
  }
})

it('sends the former domain landing path to the canonical homepage permanently', async () => {
  const { request } = fixture()
  const result = await request('?ref=old')
  expect(result.status).toBe(301)
  expect(result.headers.get('Location')).toBe('https://labex.io/pythoncheatsheet/?ref=old')
})

it('redirects retired articles directly to translated chapters, keeping queries before fragments', async () => {
  const { request, assets } = fixture()
  for (const suffix of ['', '/', '.html', '/index.html']) {
    const response = await request('/zh/blog/python-data-types' + suffix + '?src=a%20b&x=1&x=2')
    expect(response.status).toBe(301)
    expect(response.headers.get('Location')).toBe(
      'https://labex.io/pythoncheatsheet/zh/cheatsheet/basics?src=a%20b&x=1&x=2#' + encodeURIComponent('数据类型'))
  }
  const old = new Request('https://pythoncheatsheet.org/fr/blog/python-uv-package-manager/')
  const response = await worker.fetch(old, {} as Env)
  expect(response.status).toBe(301)
  expect(response.headers.get('Location')).toBe('https://labex.io/pythoncheatsheet/fr/cheatsheet/virtual-environments#uv')
  expect(assets).not.toHaveBeenCalled()
  for (const unknown of ['/blog/missing', '/blog/constructor', '/blog/cover.png', '/it/blog', '/blogroll']) {
    expect((await request(unknown)).status).toBe(200)
  }
  expect(assets).toHaveBeenCalledTimes(5)
})
