

import { relations } from "drizzle-orm";
import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core"


export const users = pgTable("users", {
    id: varchar('id', { length: 255 }).primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    emailVerified: varchar('email-verified', { length: 255 }).notNull(),
    createdAt: timestamp('created-at').defaultNow().notNull(),
    updatedAt: timestamp('updated-at').defaultNow().notNull()
    
});


export const session = pgTable('session', {
    id: varchar('id', { length: 255 }).primaryKey(),
    userId: varchar('user_id', { length: 255 }).references(() => users.id).notNull(),
    token: varchar('token', { length: 255 }),
    expiresAt: timestamp('expires-at').notNull(),
    ipAddress: varchar('ip-address', { length: 255 }).notNull(),
    userAgent: text('user-agent'),
    createdAt: timestamp('created-at').defaultNow().notNull(),
    updatedAt: timestamp('updated-at').defaultNow().notNull(),

    
    
});

export const accounts = pgTable('accounts', {
    id: varchar('id', { length: 255 }).primaryKey(),
    userId: varchar('user-id', { length: 255 }).references(() => users.id).notNull(),
    accountId: varchar('account-id', { length: 255 }).notNull(),
    providerId: varchar('provider-id', { length: 255 }).notNull(),
    password: text('password'),
    createdAt: timestamp('created-at').defaultNow().notNull(),
    updatedAt: timestamp('updated-at').defaultNow().notNull(),

    
});


export const posts = pgTable('posts', {
    id: serial('id').primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    description: varchar('description', { length: 255 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    content: text("content").notNull(),
    authorId: varchar('author-id', { length: 255 }).references(() => users.id).notNull(),
    createdAt: timestamp('created-at').defaultNow().notNull(),
    updatedAt: timestamp('updated-at').defaultNow().notNull(),

});


export const usersRelation = relations(posts, ({ one }) => ({
    author: one(users, {
        fields: [posts.authorId],
        references: [users.id]
    })
}));



export const postsRelation = relations(posts, ({ one }) => ({
    author: one(users, {
        fields: [posts.authorId],
        references: [users.id]
    })
}));


export const accountsRelation = relations(accounts, ({ one }) => ({
    user: one(users, {
        fields: [accounts.userId],
        references: [users.id]
    })
}));


export const sessionRelation = relations(session, ({one }) => ({
    
    user: one(users, {
        fields: [session.userId],
        references : [users.id]
        
    })
}))


export const schema = {
    users,
    session, 
    posts, 
    accounts
}