import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const user = sqliteTable('user', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name', { length: 255 }).notNull(),
  age: integer('age').notNull(),
  email: text('email', { length: 255 }).notNull().unique(),
  password: text('password', { length: 255 }).notNull()
})

export const audit = sqliteTable('audit_logs',{
  id: integer('id',{mode:'number'}).primaryKey({autoIncrement: true}),
  userId: integer('user_id').notNull(),
  ip: text('ip_address'),
  action: text('action').notNull()
})

export type User = typeof user.$inferSelect
export type NewUser = typeof user.$inferInsert
export type AuditLog = typeof audit.$inferSelect
export type NewAuditLog = typeof audit.$inferInsert