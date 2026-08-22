import {
  pgTable,
  uuid,
  varchar,
  timestamp
} from 'drizzle-orm/pg-core';

export const categories = pgTable('categories', {

  id: uuid('id')
    .defaultRandom()
    .primaryKey(),

  name: varchar('name', {
    length: 80
  }).notNull(),

  color: varchar('color', {
    length: 7
  }).notNull(),

  icon: varchar('icon', {
    length: 50
  }),

  createdAt: timestamp('created_at', {
    withTimezone: true
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp('updated_at', {
    withTimezone: true
  })
    .defaultNow()
    .notNull()

});