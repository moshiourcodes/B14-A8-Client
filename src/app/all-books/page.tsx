"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api-client";

interface Book {
  _id: string;
  title: string;
  author: string;
  category: string;
  copies: number;
  image: string;
  description: string;
  username: string;
  email: string;
}

interface BooksResponse {
  success: boolean;
  totalBooks: number;
  books: Book[];
}

function AllBooksContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category");

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all books from MongoDB
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch(`${process.env.NEXT_PUBLIC_BASE_URL}/books`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data: BooksResponse | Book[] = await response.json();

        const allBooks = Array.isArray(data) ? data : data.books || [];

        setBooks(allBooks);
      } catch (error) {
        console.error("Error fetching books:", error);

        setError(
          error instanceof Error ? error.message : "Something went wrong!",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  // Filter books by category
  const filteredBooks = selectedCategory
    ? books.filter((book) => {
        const bookCategory = (book.category || "").trim().toLowerCase();

        const categoryToMatch = selectedCategory.trim().toLowerCase();

        return bookCategory === categoryToMatch;
      })
    : books;

  // Clear category filter
  const clearCategory = () => {
    router.push("/all-books");
  };

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl md:text-5xl">
            {selectedCategory ? `${selectedCategory} Books` : "All Books"}
          </h1>

          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            {selectedCategory
              ? `Explore our ${selectedCategory} book collection.`
              : "Explore our complete book collection."}
          </p>

          {/* View All Books Button */}
          {selectedCategory && (
            <button
              type="button"
              onClick={clearCategory}
              className="mt-4 rounded-lg border border-border px-4 py-2 text-sm text-accent transition hover:border-accent hover:bg-card"
            >
              View All Books
            </button>
          )}
        </div>

        {/* Total Books */}
        {!loading && !error && (
          <p className="mb-5 text-sm text-muted-foreground">
            Showing {filteredBooks.length} books
            {selectedCategory && ` in ${selectedCategory}`}
          </p>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex min-h-75 items-center justify-center">
            <p className="text-lg text-accent">Loading books...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex min-h-75 flex-col items-center justify-center gap-4">
            <p className="text-center text-destructive">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredBooks.length === 0 && (
          <div className="flex min-h-75 flex-col items-center justify-center gap-4">
            <p className="text-center text-muted-foreground">
              {selectedCategory
                ? `No books found in ${selectedCategory} category.`
                : "No books found."}
            </p>

            {selectedCategory && (
              <button
                type="button"
                onClick={clearCategory}
                className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary-hover"
              >
                Browse All Books
              </button>
            )}
          </div>
        )}

        {/* Books Grid */}
        {!loading && !error && filteredBooks.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:gap-5">
            {filteredBooks.map((book) => (
              <div
                key={book._id}
                className="group overflow-hidden rounded-md border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                {/* Book Image */}
                <div className="h-55 w-full overflow-hidden bg-card sm:h-62.5 md:h-70">
                  {book.image ? (
                    <Image
                      width={500}
                      height={700}
                      src={book.image}
                      alt={book.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      No Image Available
                    </div>
                  )}
                </div>

                {/* Book Information */}
                <div className="flex min-w-0 flex-col p-2.5">
                  {/* Category */}
                  <span className="mb-2 w-fit rounded-full bg-surface px-2 py-0.5 text-[9px] text-foreground">
                    {book.category}
                  </span>

                  {/* Title */}
                  <h2
                    title={book.title}
                    className="truncate font-serif text-xs font-semibold text-foreground sm:text-sm"
                  >
                    {book.title}
                  </h2>

                  {/* Author */}
                  <p
                    title={book.author}
                    className="mt-2 truncate text-[10px] text-muted-foreground sm:text-xs"
                  >
                    by {book.author}
                  </p>

                  {/* View Details */}
                  <Link
                    href={`/all-books/${book._id}`}
                    className="mt-2 flex h-7 w-full items-center justify-center rounded bg-primary text-[10px] font-medium text-primary-foreground transition hover:bg-primary-hover sm:text-xs"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

// Suspense boundary for useSearchParams
export default function AllBooksPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-background text-accent">
          Loading books...
        </main>
      }
    >
      <AllBooksContent />
    </Suspense>
  );
}
