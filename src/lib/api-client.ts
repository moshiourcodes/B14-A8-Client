"use client";

import { authClient } from "@/lib/auth-client";

/**
 * Returns a short-lived JWT issued by Better Auth for the signed-in user.
 * Returns null when there is no active session (e.g. for public pages).
 */
export async function getJwtToken(): Promise<string | null> {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    if (error) {
      console.error("Unable to obtain JWT:", error.message);
    }
    return null;
  }

  return data.token;
}

/**
 * Drop-in replacement for fetch that attaches
 * `Authorization: Bearer <token>` when a Better Auth session exists.
 * Requests from anonymous visitors are left unauthenticated so public
 * endpoints (such as the book catalogue) keep working.
 */
export async function apiFetch(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const token = await getJwtToken();
  const headers = new Headers(init?.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(input, { ...init, headers });
}
