import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm';

export const images = pgTable('images', {
  id: serial().primaryKey(),
  fileName: text().notNull(),
  url: text().notNull(),
  authorId: serial().notNull(),
  uploadedAt: timestamp().notNull().defaultNow(),
})

export const users = pgTable('users',{
  id: serial().primaryKey(),
  name: text().notNull(),
})

export const usersRelations = relations(users, ({ many }) => ({
	posts: many(images),
}));

export const imageRelations = relations(images, ({ one }) => ({
  author: one(users,{
    fields: [images.authorId],
    references: [users.id],
  }),
}));

