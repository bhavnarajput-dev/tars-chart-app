"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

export default function ConversationList({
  onSelect,
}: {
  onSelect: (conversationId: Id<"conversations">) => void;
}) {
  const conversations = useQuery(api.conversations.getMyConversations);

  return (
    <div className="p-4 space-y-3">
      <div className="space-y-2">
        {conversations?.map((c) => (
          <button
            key={c._id}
            onClick={() => onSelect(c._id)}
            className="w-full p-3 border rounded cursor-pointer text-left"
          >
            Conversation: {c._id}
          </button>
        ))}
      </div>
    </div>
  );
}