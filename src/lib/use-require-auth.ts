"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";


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
