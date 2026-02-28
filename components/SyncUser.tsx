"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export function SyncUser() {
  const { isLoaded, isSignedIn, user } = useUser();

  const ensureUser = useMutation(api.users.createIfNotExists);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) return;

    void ensureUser({
      userId: user.id,
      email: user.primaryEmailAddress?.emailAddress ?? "",
      name: user.fullName ?? undefined,
      image: user.imageUrl ?? undefined,
    }).catch((error) => {
      console.error("Failed to sync user to Convex", error);
    });
  }, [isLoaded, isSignedIn, user, ensureUser]);

  return null;
}