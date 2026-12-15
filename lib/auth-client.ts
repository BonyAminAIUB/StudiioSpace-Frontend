"use client";

import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

/**
 * BetterAuth browser client.
 *
 * `jwtClient()` mirrors the server `jwt()` plugin, so `authClient.token()`
 * can fetch the signed JWT used to call our Express API.
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  plugins: [jwtClient()],
});

export const { useSession, signIn, signUp, signOut } = authClient;

/** Shape returned by {@link getAuthHeaders} — spread straight into `fetch`. */
export interface AuthFetchOptions {
  headers: Record<string, string>;
  credentials: RequestCredentials;
}

/**
 * Builds the options needed to call `process.env.NEXT_PUBLIC_API_URL`.
 *
 * - `Authorization: Bearer <jwt>` from `authClient.token()` so the Express
 *   backend's `jose` `jwtVerify` middleware can verify the request
 * - `credentials: "include"` so the BetterAuth HTTPOnly session cookie is
 *   sent as well (cookie-based fallback when no JWT is available yet)
 */
export async function getAuthHeaders(): Promise<AuthFetchOptions> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  try {
    const { data, error } = await authClient.token();
    if (!error && data?.token) {
      headers.Authorization = `Bearer ${data.token}`;
    }
  } catch {
    // Not signed in (or token endpoint unreachable) — cookie auth still applies.
  }

  return { headers, credentials: "include" };
}

/** Base URL of the Express API used by the client. */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
