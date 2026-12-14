"use client";

import Image from "next/image";

import { UserRound } from "lucide-react";
import { useRequireAuth } from "@/lib/use-require-auth";

export default function MyProfilePage() {
  // Redirects to login when there is no Better Auth session.
  const { session, isPending } = useRequireAuth();

  const user = session?.user;

  // Loading state
  if (isPending) {
    return (
      <main className="flex min-h-[calc(100vh-88px)] items-center justify-center bg-background text-foreground">
        <p className="text-muted-foreground">Loading profile...</p>
      </main>
    );
  }

  // If user is not logged in
  if (!user) {
    return (
      <main className="flex min-h-[calc(100vh-88px)] items-center justify-center bg-background text-foreground">
        <p>Please log in to view your profile.</p>
      </main>
    );
  }

  // Format registration date
  const formatMemberDate = (date?: Date | string | null) => {
    if (!date) return "Member";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Member";
    }

    return parsedDate.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  // Better Auth uses "image" for the profile picture
  const photoURL = user.image;

  return (
    <main className="flex min-h-[calc(100vh-88px)] items-center justify-center bg-background px-4 py-12 text-foreground">
      <section className="w-full max-w-195 rounded-xl border border-border bg-card px-5 py-12 text-center sm:px-10 sm:py-14">

        {/* Profile Image */}
        <div className="mx-auto flex h-37.5 w-37.5 items-center justify-center overflow-hidden rounded-full border-[6px] border-border bg-card sm:h-45 sm:w-45">
          {photoURL ? (
            <Image
              src={photoURL}
              alt={user.name || "User profile"}
              width={180}
              height={180}
              unoptimized
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound
              size={80}
              strokeWidth={1.5}
              className="text-muted-foreground"
            />
          )}
        </div>

        {/* User Name */}
        <h1 className="mt-7 wrap-break-word font-serif text-4xl font-bold text-foreground sm:text-[58px]">
          {user.name}
        </h1>

        {/* User Email */}
        <p className="mt-2 break-all text-lg text-muted-foreground sm:text-[26px]">
          {user.email}
        </p>

        {/* Member Since */}
        <p className="mt-8 text-base text-muted-foreground sm:text-[23px]">
          Member since {formatMemberDate(user.createdAt)}
        </p>

      </section>
    </main>
  );
}