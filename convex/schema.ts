// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    userId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
  }).index("by_userId", ["userId"]),

  conversations: defineTable({
    members: v.array(v.string()),
    createdAt: v.number(),
  }).index("by_members", ["members"]),

  messages: defineTable({
    conversationId: v.id("conversations"),
    senderId: v.string(),
    content: v.string(),
    creationTime: v.number(),
  }).index("by_conversation", ["conversationId", "creationTime"]),
});