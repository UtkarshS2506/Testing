import { createMiddleware } from 'hono/factory'
import { verify } from 'hono/jwt'

// Define the global environment type for Hono
export type AppEnv = {
  Bindings: {
    DATABASE_URI: string
    SECRET_KEY: string
  }
  Variables: {
    userPayload: {
      id: number
      email: string
      name?: string
    }
  }
}

export const authMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  const authHeader = c.req.header('Authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized: Missing or malformed token' }, 401)
  }

  const token = authHeader.split(' ')[1]

  try {
    const SECRET_KEY = c.env.SECRET_KEY || process.env.SECRET_KEY!
    const payload = await verify(token, SECRET_KEY, "HS256")

    c.set('userPayload', payload as AppEnv['Variables']['userPayload'])
    await next()
  } catch (err) {
    return c.json({ error: 'Unauthorized: Invalid token' }, 401)
  }
})