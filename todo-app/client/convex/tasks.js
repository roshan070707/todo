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
    priority: v.optional(v.string()),
    category: v.optional(v.string()),
    dueDate: v.optional(v.string()),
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
      priority: args.priority || 'medium',
      category: args.category || 'None',
      dueDate: args.dueDate || '',
      subtasks: [],
    });
  },
});

export const update = mutation({
  args: {
    id: v.id('tasks'),
    ownerEmail: v.string(),
    title: v.optional(v.string()),
    completed: v.optional(v.boolean()),
    priority: v.optional(v.string()),
    category: v.optional(v.string()),
    dueDate: v.optional(v.string()),
    description: v.optional(v.string()),
    subtasks: v.optional(
      v.array(
        v.object({
          id: v.string(),
          title: v.string(),
          completed: v.boolean(),
        })
      )
    ),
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

    if (args.priority !== undefined) {
      updates.priority = args.priority;
    }

    if (args.category !== undefined) {
      updates.category = args.category;
    }

    if (args.dueDate !== undefined) {
      updates.dueDate = args.dueDate;
    }

    if (args.description !== undefined) {
      updates.description = args.description;
    }

    if (args.subtasks !== undefined) {
      updates.subtasks = args.subtasks;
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
