import type { AuthConfig } from "convex/server";

// Set CLERK_JWT_ISSUER_DOMAIN: npx convex env set CLERK_JWT_ISSUER_DOMAIN "https://your-issuer.clerk.accounts.dev"
// Get issuer from Clerk Dashboard → JWT Templates → convex

export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN!,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
