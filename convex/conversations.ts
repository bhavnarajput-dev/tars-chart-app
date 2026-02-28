import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createConversation = mutation({
  args: {
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    // Store members in sorted order for consistent lookup
    const members = [identity.subject, args.userId].sort();

    const existing = await ctx.db
      .query("conversations")
      .withIndex("by_members", (q) => q.eq("members", members))
      .first();

    if (existing) return existing._id;

    return await ctx.db.insert("conversations", {
      members,
      createdAt: Date.now(),
    });
  },
});

export const getMyConversations = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const all = await ctx.db.query("conversations").collect();
    return all.filter((c) => c.members.includes(identity!.subject));
  },
});

export const listConversations = getMyConversations;