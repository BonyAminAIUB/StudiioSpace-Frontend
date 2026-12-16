import "server-only";
import { MongoClient, type Db } from "mongodb";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";

/**
 * BetterAuth server configuration for StudioSpace.
 *
 * - MongoDB Atlas adapter bound to the `studiospace` database
 * - Email/password sign-in (email verification intentionally disabled so
 *   examiners can register and log in immediately)
 * - Google social login
 * - `jwt()` exposes `/api/auth/jwks` for the Express backend's `jose`
 *   `jwtVerify` middleware
 * - `nextCookies()` must be the last plugin so it can persist cookies
 *   through the Next.js App Router handler
 */

declare global {
  var _authMongoClient: MongoClient | undefined;
}

function getAuthClient(): MongoClient {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is missing. Add it to .env to enable authentication."
    );
  }

  // Reused across dev hot-reloads so we never open a second pool.
  if (!globalThis._authMongoClient) {
    globalThis._authMongoClient = new MongoClient(uri);
  }
  return globalThis._authMongoClient;
}

function getAuthDb(): Db {
  const dbName = process.env.MONGODB_DB || "studiospace";
  return getAuthClient().db(dbName);
}

const mongoClient = getAuthClient();

export const auth = betterAuth({
  database: mongodbAdapter(getAuthDb(), { client: mongoClient }),
  emailAndPassword: {
    enabled: true,
    // No email verification: examiners register and log in immediately.
    requireEmailVerification: false,
    // No email provider is configured, so the reset link is printed to the
    // server console instead of being delivered (BetterAuth requires this
    // hook to be present for /request-password-reset to work at all).
    async sendResetPassword({ user, url }) {
      console.log("Password Reset Link:", url);
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    },
  },
  plugins: [
    // Signs real JWTs and exposes GET /api/auth/jwks for the Express API.
    jwt(),
    // Persists Set-Cookie through the App Router — keep last.
    nextCookies(),
  ],
});

export type Auth = typeof auth;
