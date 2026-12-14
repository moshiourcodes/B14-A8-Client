"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import { BookOpen, Menu, X, Sun, Moon, UserRound } from "lucide-react";

import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "All Books", href: "/all-books" },
  { name: "Add Book", href: "/add-book" },
  { name: "My Books", href: "/my-books" },
  { name: "My Borrows", href: "/my-borrows" },
];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  // Better Auth session
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // One global theme state, shared by every route through the ThemeProvider.
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  // Navigation links based on login status
  const visibleNavLinks = user
    ? navLinks
    : navLinks.filter(
        (link) => link.href === "/" || link.href === "/all-books",
      );

  // Active link
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Logout
  const handleLogout = async () => {
    try {
      await authClient.signOut();

      setProfileOpen(false);
      setIsOpen(false);

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to log out. Please try again.");
    }
  };

  // Avoid showing logged-out navigation while session loads
  if (isPending) {
    return (
      <header className="sticky top-0 z-50 h-22 border-b border-border bg-background" />
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <nav className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-22 items-center justify-between">
          {/* LOGO + DESKTOP NAVIGATION */}
          <div className="flex items-center">
            {/* LOGO */}
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex shrink-0 items-center gap-3"
            >
              <div className="flex h-13.5 w-13.5 items-center justify-center rounded-xl bg-primary">
                <BookOpen
                  size={28}
                  strokeWidth={2.2}
                  className="text-primary-foreground"
                />
              </div>

              <span className="font-serif text-[27px] font-bold tracking-tight text-foreground sm:text-[30px]">
                BookNook
              </span>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="ml-8 hidden items-center gap-6 lg:ml-12 lg:flex xl:ml-16 xl:gap-10">
              {visibleNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`whitespace-nowrap text-[16px] font-medium transition-colors duration-200 xl:text-[17px] ${
                    isActive(link.href)
                      ? "text-accent"
                      : "text-muted-foreground hover:text-accent"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="hidden items-center gap-8 lg:flex">
            {/* THEME BUTTON */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="text-foreground transition hover:text-accent"
            >
              {/* Both icons are rendered on the server; CSS picks the visible
                  one from the global `.dark` class. No hydration mismatch. */}
              <Sun size={28} className="hidden dark:block" aria-hidden="true" />
              <Moon size={26} className="dark:hidden" aria-hidden="true" />
            </button>

            {user ? (
              /* LOGGED-IN PROFILE */
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                  className="flex items-center justify-center"
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="h-14 w-14 rounded-full border-4 border-border object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-border bg-card">
                      <UserRound size={30} className="text-foreground" />
                    </div>
                  )}
                </button>

                {/* PROFILE DROPDOWN */}
                {profileOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Close profile menu"
                      onClick={() => setProfileOpen(false)}
                      className="fixed inset-0 z-40 cursor-default"
                    />

                    <div className="absolute right-0 top-17 z-50 w-90 max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                      <div className="border-b border-border px-5 py-4">
                        <p className="truncate text-[20px] font-medium text-muted-foreground">
                          {user.name}
                        </p>
                        <p className="mt-1 truncate text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>

                      <Link
                        href="/my-profile"
                        onClick={() => setProfileOpen(false)}
                        className="block px-5 py-4 text-xl text-foreground transition hover:bg-surface"
                      >
                        My Profile
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="block w-full px-5 py-4 text-left text-xl text-foreground transition hover:bg-surface"
                      >
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* LOGIN + REGISTER */
              <div className="flex items-center gap-3">
                <Link
                  href="/log-in"
                  className={`rounded-xl border px-5 py-2.5 text-base font-medium transition ${
                    pathname === "/log-in"
                      ? "border-accent text-accent"
                      : "border-border text-foreground hover:border-accent hover:text-accent"
                  }`}
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className={`rounded-xl px-5 py-2.5 text-base font-medium text-primary-foreground transition ${
                    pathname === "/register"
                      ? "bg-primary-hover"
                      : "bg-primary hover:bg-primary-hover"
                  }`}
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition hover:text-accent lg:hidden"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
            isOpen ? "max-h-175 pb-5 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 border-t border-border pt-4">
            {/* MOBILE THEME BUTTON */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-foreground hover:bg-surface"
            >
              <Sun
                size={21}
                className="hidden dark:block"
                aria-hidden="true"
              />
              <Moon size={21} className="dark:hidden" aria-hidden="true" />
              <span className="hidden dark:inline">Light Mode</span>
              <span className="dark:hidden">Dark Mode</span>
            </button>

            {/* MOBILE PROFILE */}
            {user && (
              <div className="mb-2 flex items-center gap-3 rounded-lg bg-card p-3">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-12 w-12 rounded-full border-2 border-border object-cover"
                  />
                ) : (
                  <UserRound size={38} className="text-foreground" />
                )}

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>
            )}

            {/* MOBILE NAVIGATION LINKS */}
            {visibleNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-accent/10 text-accent"
                    : "text-muted-foreground hover:bg-surface hover:text-accent"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* MOBILE AUTH */}
            {user ? (
              <>
                <Link
                  href="/my-profile"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-4 py-3 text-base text-foreground hover:bg-surface"
                >
                  My Profile
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg px-4 py-3 text-left text-base text-destructive hover:bg-destructive/10"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-3 border-t border-border pt-4">
                <Link
                  href="/log-in"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 rounded-xl border border-border px-4 py-3 text-center font-medium text-foreground transition hover:border-accent"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 rounded-xl bg-primary px-4 py-3 text-center font-medium text-primary-foreground transition hover:bg-primary-hover"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;





















