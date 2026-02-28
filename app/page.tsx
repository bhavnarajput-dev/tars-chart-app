"use client";

import { useState } from "react";
import UserList from "@/components/UserList";
import ConversationList from "@/components/ConversationList";
import Conversation from "@/components/Conversation";
import { UserHeader } from "@/components/UserHeader";
import type { Id } from "@/convex/_generated/dataModel";

export default function ChatPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<
    Id<"conversations"> | null
  >(null);

  return (
    <main className="flex h-screen max-h-screen">
      <aside className="w-64 border-r flex flex-col">
        <UserHeader />
        <div className="p-2 font-medium">Start chat</div>
        <UserList onSelect={setSelectedConversationId} />
        <div className="p-2 font-medium mt-4">Conversations</div>
        <ConversationList onSelect={setSelectedConversationId} />
      </aside>
      <section className="flex-1 flex flex-col min-w-0">
        {selectedConversationId ? (
          <Conversation conversationId={selectedConversationId} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            Select a user or conversation
          </div>
        )}
      </section>
    </main>
  );
}
