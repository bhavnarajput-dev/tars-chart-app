"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import type { Id } from "@/convex/_generated/dataModel";

export default function UserList({
  onSelect,
}: {
  onSelect: (conversationId: Id<"conversations">) => void;
}) {
  const { user } = useUser();
  const users = useQuery(api.users.listUsers);
  const createConversation = useMutation(api.conversations.createConversation);

  if (!users) return <p>Loading users...</p>;

  return (
    <div className="space-y-2">
      {users
        .filter((u) => u.userId !== user?.id)
        .map((u) => (
          <button
            key={u._id}
            className="w-full p-2 border rounded"
            onClick={async () => {
              const conversationId = await createConversation({
                userId: u.userId,
              });
              onSelect(conversationId);
            }}
          >
            {u.name ?? u.email}
          </button>
        ))}
    </div>
  );
}