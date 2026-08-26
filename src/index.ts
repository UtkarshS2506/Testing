import { Hono } from 'hono'
import { drizzle } from 'drizzle-orm/d1'
import { user } from './db/schema'
import { eq } from 'drizzle-orm'
import { sign } from 'hono/jwt'
import { AppEnv, authMiddleware } from './middleware'
import {hash, compare} from 'bcrypt-ts'

const app = new Hono<AppEnv>()

app.get('/health', (c) => {
  return c.text('Server is Healthy')
})

app.post('/user', async (c) => {
  try {
    const { name, age, email, password } = await c.req.json()

    if (!name || !email || !password || !age) {
      return c.json({ error: 'Name, age, email, and password are required' }, 400)
    }

    const db = drizzle(c.env.my_local_db)
    const existing = await db
      .select()
      .from(user)
      .where(eq(user.email, email))
      .limit(1)

    if (existing.length > 0) {
      return c.json({ error: 'This email is already registered' }, 400)
    }

    const hashedPassword = await hash(password, 10)

    const result = await db.insert(user).values({
      name,
      age: Number(age),
      email,
      password: hashedPassword
    })
    return c.json({
      message: 'User created successfully',
      user: {
        name,
        email
      }
    }, 201)
  } catch (err) {
    console.error(err)
    return c.json({ error: 'Failed to create user' }, 500)
  }
})

app.post('/login', async (c) => {
  try {
    const { email, password } = await c.req.json()

    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400)
    }

    const db = drizzle(c.env.my_local_db)
    const existingUsers = await db
      .select()
      .from(user)
      .where(eq(user.email, email))
      .limit(1)

    const foundUser = existingUsers[0]

    if (!foundUser) {
      return c.json({ error: 'Invalid email or password' }, 401)
    }

    const isPasswordValid = await compare(password, foundUser.password)
    if (!isPasswordValid) {
      return c.json({ error: 'Invalid email or password' }, 401)
    }

    const token = await sign(
      {
        id: foundUser.id,
        email: foundUser.email,
        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24
      },
      c.env.SECRET_KEY
    )

    return c.json({
      message: 'Login successful',
      access_token: token
    })
  } catch (err) {
    console.error(err)
    return c.json({ error: 'Something went wrong' }, 500)
  }
})

app.get('/users', authMiddleware, async (c) => {
    
  try {
    const db = drizzle(c.env.my_local_db)
    const users = await db.select().from(user)
    return c.json({ users })
  } catch (err) {
    console.error(err)
    return c.json({ error: 'Something went wrong' }, 500)
  }
})


app.notFound((c) => {
  return c.text('Invalid Path', 404)              //When any incoming route call doesnt matches with any existing route
})

export default app;