"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Single global theme source for BookNook.
 *
 * `attribute="class"` drives the `.dark` class on <html>, which every
 * semantic CSS variable and Tailwind `dark:` variant in the app reads from.
 * `storageKey` keeps the preference saved by the previous implementation.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
      storageKey="booknook-theme"
      themes={["light", "dark"]}
    >
      {children}
    </NextThemesProvider>
  );
}
