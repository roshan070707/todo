import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const list = query({
  args: {
    ownerEmail: v.string(),
  },
  handler: async (ctx, args) => {
    const tasks = await ctx.db
      .query('tasks')
      .withIndex('by_owner_created', (q) => q.eq('ownerEmail', args.ownerEmail))
      .order('desc')
      .collect();
    return tasks;
  },
});

export const create = mutation({
  args: {
    ownerEmail: v.string(),
    title: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const title = args.title.trim();

    if (!title) {
      throw new Error('Task title cannot be empty');
    }

    return await ctx.db.insert('tasks', {
      ownerEmail: args.ownerEmail,
      title,
      description: args.description?.trim() || '',
      completed: false,
      createdAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id('tasks'),
    ownerEmail: v.string(),
    title: v.optional(v.string()),
    completed: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.id);

    if (!task || task.ownerEmail !== args.ownerEmail) {
      throw new Error('Task not found');
    }

    const updates = {};

    if (args.title !== undefined) {
      const title = args.title.trim();
      if (!title) {
        throw new Error('Task title cannot be empty');
      }
      updates.title = title;
    }

    if (args.completed !== undefined) {
      updates.completed = args.completed;
    }

    await ctx.db.patch(args.id, updates);
  },
});

export const remove = mutation({
  args: {
    id: v.id('tasks'),
    ownerEmail: v.string(),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.id);

    if (!task || task.ownerEmail !== args.ownerEmail) {
      throw new Error('Task not found');
    }

    await ctx.db.delete(args.id);
  },
});
