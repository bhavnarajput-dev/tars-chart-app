"use client";

import { UserButton, useUser } from "@clerk/nextjs";

export function UserHeader() {
  const { user } = useUser();

  return (
    <header className="flex w-full items-center justify-between border-b border-zinc-200 bg-white px-6 py-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full bg-zinc-200">
          {user?.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.imageUrl}
              alt={user.fullName ?? "User avatar"}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-zinc-500">Signed in as</span>
          <span className="text-sm font-medium text-zinc-900">
            {user?.fullName ?? "User"}
          </span>
        </div>
      </div>
      <UserButton afterSignOutUrl="/sign-in" />
    </header>
  );
}

