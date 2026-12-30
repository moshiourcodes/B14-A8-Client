"use client";

import { authClient } from "@/lib/auth-client";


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

type ApiFetchInit = RequestInit & {
  // Set to true only for endpoints that require an authenticated user.
  auth?: boolean;
};

export async function apiFetch(
  input: RequestInfo | URL,
  init?: ApiFetchInit
): Promise<Response> {
  const { auth = false, ...fetchInit } = init ?? {};
  const headers = new Headers(fetchInit.headers);

  if (auth) {
    const token = await getJwtToken();

    if (!token) {
      throw new Error("Authentication required. Please sign in again.");
    }

    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(input, { ...fetchInit, headers });
}
