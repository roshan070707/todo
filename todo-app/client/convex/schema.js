import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  tasks: defineTable({
    ownerEmail: v.optional(v.string()),
    title: v.string(),
    description: v.optional(v.string()),
    completed: v.boolean(),
    createdAt: v.optional(v.number()),
  })
    .index('by_owner', ['ownerEmail'])
    .index('by_owner_created', ['ownerEmail', 'createdAt']),
});
