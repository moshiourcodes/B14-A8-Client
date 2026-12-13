"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

/**
 * Client-side guard for private pages. Redirects unauthenticated visitors
 * to the login page, preserving the requested page as `callbackURL`.
 */
export function useRequireAuth() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isPending || session?.user) return;

    router.replace(
      `/log-in?callbackURL=${encodeURIComponent(pathname)}`
    );
  }, [isPending, session, router, pathname]);

  return { session, isPending };
}
