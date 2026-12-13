"use client";

import Link from "next/link";
import { useRequireAuth } from "@/lib/use-require-auth";

const MyBooksPage = () => {
  const { isPending } = useRequireAuth();

  if (isPending) return null;

  return (
    <main className="min-h-screen bg-[#0F172A] text-[#F8FAFC]">
      <section className="border-b border-[#334155] bg-[#1E293B] px-4 py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            My Books
          </h1>

          <p className="mt-5 text-base text-[#94A3B8] sm:text-lg md:text-xl">
            Books you added to the library.
          </p>
        </div>
      </section>

      <section className="flex min-h-85 items-start justify-center px-4 pt-16 sm:pt-20">
        <div className="flex flex-col items-center text-center">
          <p className="text-lg text-[#94A3B8] sm:text-xl">
            You have not added any books yet.
          </p>

          <Link
            href="/add-book"
            className="mt-7 rounded-lg bg-[#4F46E5] px-5 py-3 text-base font-medium text-[#F8FAFC] transition hover:bg-[#4338CA]"
          >
            Add Book
          </Link>
        </div>
      </section>
    </main>
  );
};

export default MyBooksPage;
