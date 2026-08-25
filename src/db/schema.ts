import { varchar } from "drizzle-orm/cockroach-core";
import { mysqlTable, int } from "drizzle-orm/mysql-core";

export const user = mysqlTable('user',{
    id: int().primaryKey().autoincrement(),
    name: varchar('name', {length: 255}).notNull(),
    age: int().notNull(),
    email: varchar('email',{length: 255}).notNull().unique(),
    password: varchar('password',{length: 255}).notNull()
})

export type User = typeof user.$inferSelect
export type NewUser = typeof user.$inferInsert

