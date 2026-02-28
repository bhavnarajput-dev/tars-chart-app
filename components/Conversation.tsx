"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";
import type { Id } from "@/convex/_generated/dataModel";

export default function Conversation({
  conversationId,
}: {
  conversationId: Id<"conversations">;
}) {
  const messages = useQuery(api.messages.getByConversation, {
    conversationId,
  });
  const sendMessage = useMutation(api.messages.sendMessage);
  const [text, setText] = useState("");

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 space-y-2 overflow-y-auto">
        {messages?.map((m) => (
          <p key={m._id} className="border p-2 rounded">
            {m.content}
          </p>
        ))}
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!text) return;

          await sendMessage({
            conversationId,
            content: text,
          });
          setText("");
        }}
        className="flex gap-2 mt-2"
      >
        <input
          className="border flex-1 p-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
        />
        <button className="border px-4">Send</button>
      </form>
    </div>
  );
}