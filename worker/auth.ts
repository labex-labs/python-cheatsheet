interface User {
  id?: number
  [key: string]: unknown
}

export async function currentUser(request: Request, kv: KVNamespace): Promise<User | null> {
  const cookie = request.headers.get('Cookie')
  if (!cookie) return null

  // Keep the existing session key and TTL so deployments do not invalidate cached users.
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(cookie))
  const digest = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('')
  const key = `pythoncheatsheet:session:${digest}`
  const cached = await kv.get(key)
  if (cached) {
    try {
      return JSON.parse(cached) as User
    } catch {
      // Refresh a malformed cache entry from the identity service.
    }
  }

  const response = await fetch('https://labex.io/api/v2/users/me', {
    headers: {
      Cookie: cookie,
      'User-Agent': request.headers.get('User-Agent') || 'Cloudflare Worker',
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) return null

  const { user } = await response.json<{ user?: User }>()
  if (!user) return null
  await kv.put(key, JSON.stringify(user), { expirationTtl: 600 })
  return user
}
