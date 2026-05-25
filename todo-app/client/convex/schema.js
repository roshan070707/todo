import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  tasks: defineTable({
    ownerEmail: v.optional(v.string()),
    title: v.string(),
    description: v.optional(v.string()),
    completed: v.boolean(),
    createdAt: v.optional(v.number()),
    priority: v.optional(v.string()),
    category: v.optional(v.string()),
    dueDate: v.optional(v.string()),
    subtasks: v.optional(
      v.array(
        v.object({
          id: v.string(),
          title: v.string(),
          completed: v.boolean(),
        })
      )
    ),
  })
    .index('by_owner', ['ownerEmail'])
    .index('by_owner_created', ['ownerEmail', 'createdAt']),
});
