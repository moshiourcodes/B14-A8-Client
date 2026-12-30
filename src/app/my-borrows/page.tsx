
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRequireAuth } from "@/lib/use-require-auth";
import { apiFetch } from "@/lib/api-client";

type User = {
  name: string;
  email: string;
  image?: string;
  photoURL?: string;
};

type Borrow = {
  _id: string;
  bookId: string;
  title: string;
  image?: string;
  author?: string;
  username: string;
  email: string;
  borrowedAt: string;
  dueDate: string;
  status: string;
};

export default function MyBorrowsPage() {
  const router = useRouter();

  // Better Auth session is the only source of identity for private data.
  const { session, isPending } = useRequireAuth();

  const [user, setUser] = useState<User | null>(null);
  const [borrows, setBorrows] = useState<Borrow[]>([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Get the logged-in user from the authenticated session only.
  useEffect(() => {
    if (isPending) return;

    const sessionUser = session?.user;

    if (sessionUser?.email) {
      setUser({
        name: sessionUser.name || "BookNook User",
        email: sessionUser.email,
        image: sessionUser.image || "",
      });
      return;
    }

    setUser(null);
    setLoading(false);
  }, [session, isPending]);

  // Fetch borrowed books
  useEffect(() => {
    if (!user?.email) return;

    let isMounted = true;

    const fetchBorrows = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/my-borrows?email=${encodeURIComponent(
            user.email
          )}`,
          {
            cache: "no-store",
            auth: true,
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load borrowed books");
        }

        if (isMounted) {
          setBorrows(Array.isArray(data.borrows) ? data.borrows : []);
        }
      } catch (error) {
        console.error("Fetch borrows error:", error);

        if (isMounted) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load your borrowed books."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBorrows();

    return () => {
      isMounted = false;
    };
  }, [user]);

  // Return a borrowed book
  const handleReturnBook = async (borrowId: string) => {
    if (!user?.email) return;

    const confirmed = window.confirm(
      "Are you sure you want to return this book?"
    );

    if (!confirmed) return;

    try {
      setReturningId(borrowId);
      setError("");

      const response = await apiFetch(`${process.env.NEXT_PUBLIC_BASE_URL}/return-book`, {
        method: "POST",
        auth: true,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          borrowId,
          email: user.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to return this book");
      }

      // Remove the returned book immediately from the active list
      setBorrows((previous) =>
        previous.filter((borrow) => borrow._id !== borrowId)
      );

      alert("Book returned successfully!");
    } catch (error) {
      console.error("Return book error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong while returning the book."
      );
    } finally {
      setReturningId(null);
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Loading state
  if (isPending || loading) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-background px-4 text-foreground">
        <p className="text-muted-foreground">Loading your borrowed books...</p>
      </main>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-background px-4 text-center text-foreground">
        <div>
          <h1 className="font-serif text-3xl font-bold">
            Please log in first
          </h1>

          <p className="mt-3 text-muted-foreground">
            You need to log in to see your borrowed books.
          </p>

          <Link
            href="/log-in"
            className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary-hover"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[65vh] bg-background text-foreground">
      {/* Page heading */}
      <section className="border-b border-border bg-card px-4 py-12 text-center">
        <h1 className="font-serif text-4xl font-bold sm:text-5xl">
          My Borrows
        </h1>

        <p className="mt-3 text-muted-foreground">
          Books you are reading right now.
        </p>
      </section>

      {/* Borrowed books */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {borrows.length === 0 ? (
          <div className="rounded-xl border border-border bg-card px-5 py-16 text-center">
            <h2 className="font-serif text-2xl font-bold">
              No borrowed books yet
            </h2>

            <p className="mt-3 text-muted-foreground">
              Browse our collection and borrow a book you like.
            </p>

            <Link
              href="/all-books"
              className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:bg-primary-hover"
            >
              Browse Books
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-bold">
                Your Borrowed Books
              </h2>

              <span className="rounded-full border border-border bg-card px-4 py-2 text-sm text-accent">
                {borrows.length} {borrows.length === 1 ? "Book" : "Books"}
              </span>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-xl border border-border bg-card md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="px-5 py-5 font-medium">Image</th>
                    <th className="px-5 py-5 font-medium">Title</th>
                    <th className="px-5 py-5 font-medium">Borrow Date</th>
                    <th className="px-5 py-5 font-medium">Return Date</th>
                    <th className="px-5 py-5 text-right font-medium">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {borrows.map((book) => (
                    <tr
                      key={book._id}
                      className="border-b border-border last:border-b-0 hover:bg-surface"
                    >
                      <td className="px-5 py-4">
                        {book.image ? (
                          <img
                            src={book.image}
                            alt={book.title}
                            className="h-20 w-14 rounded-md object-cover"
                          />
                        ) : (
                          <div className="flex h-20 w-14 items-center justify-center rounded-md bg-surface text-xs text-muted-foreground">
                            No image
                          </div>
                        )}
                      </td>

                      <td className="px-5 py-4 font-medium">
                        <p>{book.title}</p>
                        {book.author && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {book.author}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-4 text-muted-foreground">
                        {formatDate(book.borrowedAt)}
                      </td>

                      <td className="px-5 py-4 text-muted-foreground">
                        {formatDate(book.dueDate)}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => handleReturnBook(book._id)}
                          disabled={returningId === book._id}
                          className="rounded-lg border border-border bg-card px-4 py-2 text-sm transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {returningId === book._id
                            ? "Returning..."
                            : "Return Book"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="grid gap-4 md:hidden">
              {borrows.map((book) => (
                <article
                  key={book._id}
                  className="flex gap-4 rounded-xl border border-border bg-card p-4"
                >
                  {book.image ? (
                    <img
                      src={book.image}
                      alt={book.title}
                      className="h-32 w-24 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-32 w-24 shrink-0 items-center justify-center rounded-lg bg-surface text-xs text-muted-foreground">
                      No image
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="wrap-break-word font-semibold">
                      {book.title}
                    </h3>

                    {book.author && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {book.author}
                      </p>
                    )}

                    <p className="mt-3 text-sm text-muted-foreground">
                      Borrowed: {formatDate(book.borrowedAt)}
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Return: {formatDate(book.dueDate)}
                    </p>

                    <button
                      onClick={() => handleReturnBook(book._id)}
                      disabled={returningId === book._id}
                      className="mt-4 rounded-lg border border-border bg-card px-4 py-2 text-sm hover:border-accent hover:text-accent disabled:opacity-50"
                    >
                      {returningId === book._id
                        ? "Returning..."
                        : "Return Book"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
