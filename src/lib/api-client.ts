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
