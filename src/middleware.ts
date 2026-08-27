import { createMiddleware } from 'hono/factory'
import { verify } from 'hono/jwt'
import { AppEnv } from './types'
import { cache } from 'cloudflare:workers'

export const authMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized: Missing or malformed token' }, 401)
  }

  const token = authHeader.split(' ')[1]

  const cachedPayload = await c.env.EV_TOKEN.get<{ id: number; email: string; name?: string }>(
    `token:${token}`,
    'json' 
  )

  if (cachedPayload) {
    console.log('Cache Hit: Retrieved payload from KV')
    c.set('userPayload', cachedPayload)
    return await next()
  }

  try {
    const SECRET_KEY = c.env.SECRET_KEY
    const payload = await verify(token, SECRET_KEY, 'HS256')

    await c.env.EV_TOKEN.put(`token:${token}`, JSON.stringify(payload), { expirationTtl: 3600 })

    c.set('userPayload', payload as AppEnv['Variables']['userPayload'])
    await next()
  } catch (err) {
    return c.json({ error: 'Unauthorized: Invalid token' }, 401)
  }
})