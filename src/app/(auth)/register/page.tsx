"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  // Email and password registration
  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const result = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: photoURL.trim() || undefined,
        callbackURL: "/",
      });

      if (result.error) {
        setError(result.error.message || "Registration failed.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      console.error("Registration error:", err);
      setError("Unable to connect to the authentication server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Google registration
  const handleGoogleRegister = async () => {
    setError("");
    setIsGoogleLoading(true);

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        errorCallbackURL: "/register",
      });

      if (result.error) {
        setError(
          result.error.message || "Google registration failed."
        );
        setIsGoogleLoading(false);
      }
    } catch (err) {
      console.error("Google registration error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to Google authentication."
      );
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-88px)] items-center justify-center bg-[#0F172A] px-4 py-6 text-[#F8FAFC]">
      <div className="w-full max-w-107.5 rounded-xl border border-[#334155] bg-[#1E293B] px-5 py-6 sm:px-7">
        <h1 className="mb-5 text-center font-serif text-3xl font-bold">
          Create an account
        </h1>

        <form onSubmit={handleRegister} className="space-y-3">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-xs font-medium"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              autoComplete="name"
              required
              className="h-9 w-full rounded-md border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none focus:border-[#818CF8]"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-medium"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className="h-9 w-full rounded-md border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none focus:border-[#818CF8]"
            />
          </div>

          {/* Photo URL */}
          <div>
            <label
              htmlFor="photoURL"
              className="mb-1 block text-xs font-medium"
            >
              Photo URL
            </label>
            <input
              id="photoURL"
              type="url"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="https://..."
              className="h-9 w-full rounded-md border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none focus:border-[#818CF8]"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-xs font-medium"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              minLength={8}
              required
              className="h-9 w-full rounded-md border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none focus:border-[#818CF8]"
            />
          </div>

          {error && (
            <p className="rounded-md bg-[#EF4444]/10 px-3 py-2 text-sm text-[#EF4444]">
              {error}
            </p>
          )}

          {/* Register Button */}
          <button
            type="submit"
            disabled={isSubmitting || isGoogleLoading}
            className="h-9 w-full rounded-md bg-[#4F46E5] text-sm font-semibold text-[#F8FAFC] transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#334155]" />
          <span className="text-xs text-[#94A3B8]">OR</span>
          <div className="h-px flex-1 bg-[#334155]" />
        </div>

        {/* Google Button */}
        <button
          type="button"
          onClick={handleGoogleRegister}
          disabled={isSubmitting || isGoogleLoading}
          className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-[#334155] bg-[#1E293B] text-sm font-medium transition hover:border-[#818CF8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <GoogleIcon />
          {isGoogleLoading ? "Connecting..." : "Continue with Google"}
        </button>

        {/* Login Link */}
        <p className="mt-5 text-center text-xs text-[#94A3B8] sm:text-sm">
          Already have an account?{" "}
          <Link
            href="/log-in"
            className="font-medium text-[#818CF8] hover:text-[#F8FAFC]"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.5a12 12 0 0 1 0-7v-5.3H5.8a20 20 0 0 0 0 17.6l6.8-5.3Z"
      />
      <path
        fill="#EA4335"
        d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9A19.7 19.7 0 0 0 24 4 20 20 0 0 0 5.8 15.2l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"
      />
    </svg>
  );
}