



















// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useState, type FormEvent } from "react";
// import { authClient } from "@/lib/auth-client";

// export default function LoginPage() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isGoogleLoading, setIsGoogleLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setError("");
//     setIsSubmitting(true);

//     try {
//       const { error } = await authClient.signIn.email({
//         email,
//         password,
//         callbackURL: "/",
//       });

//       if (error) {
//         setError(error.message || "Invalid email or password.");
//         return;
//       }

//       router.push("/");
//       router.refresh();
//     } catch (err) {
//       console.error("Login error:", err);
//       setError("Unable to login. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleGoogleLogin = async () => {
//     setError("");
//     setIsGoogleLoading(true);

//     try {
//       await authClient.signIn.social({
//         provider: "google",
//         callbackURL: "/",
//       });
//     } catch (err) {
//       console.error("Google login error:", err);
//       setError("Google login failed. Please try again.");
//       setIsGoogleLoading(false);
//     }
//   };

//   return (
//     <main className="flex min-h-[calc(100vh-88px)] items-center justify-center bg-[#0F172A] px-4 py-8 text-[#F8FAFC]">
//       <div className="w-full max-w-[384px] rounded-xl border border-[#334155] bg-[#1E293B] px-6 py-7 sm:px-8 sm:py-8">

//         <h1 className="mb-6 text-center font-serif text-4xl font-bold">
//           Login
//         </h1>

//         <form onSubmit={handleLogin} className="space-y-4">

//           <div>
//             <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
//               Email
//             </label>

//             <input
//               id="email"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your registered email"
//               autoComplete="email"
//               required
//               className="h-10 w-full rounded-lg border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none transition focus:border-[#818CF8]"
//             />
//           </div>

//           <div>
//             <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
//               Password
//             </label>

//             <input
//               id="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               autoComplete="current-password"
//               required
//               className="h-10 w-full rounded-lg border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none transition focus:border-[#818CF8]"
//             />
//           </div>

//           <div>
//             <Link
//               href="/forgot-password"
//               className="text-sm font-medium text-[#818CF8] hover:text-[#F8FAFC]"
//             >
//               Forgot Password?
//             </Link>
//           </div>

//           {error && (
//             <p className="text-sm text-[#EF4444]">{error}</p>
//           )}

//           <button
//             type="submit"
//             disabled={isSubmitting || isGoogleLoading}
//             className="h-10 w-full rounded-lg bg-[#4F46E5] text-sm font-semibold text-[#F8FAFC] transition hover:bg-[#4338CA] disabled:opacity-60"
//           >
//             {isSubmitting ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         <div className="my-5 flex items-center gap-3">
//           <div className="h-px flex-1 bg-[#334155]" />
//           <span className="text-sm text-[#94A3B8]">OR</span>
//           <div className="h-px flex-1 bg-[#334155]" />
//         </div>

//         <button
//           type="button"
//           onClick={handleGoogleLogin}
//           disabled={isSubmitting || isGoogleLoading}
//           className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] text-sm font-medium transition hover:border-[#818CF8] disabled:opacity-60"
//         >
//           <GoogleIcon />
//           {isGoogleLoading ? "Connecting..." : "Continue with Google"}
//         </button>

//         <p className="mt-6 text-center text-sm text-[#94A3B8]">
//           New here?{" "}
//           <Link
//             href="/register"
//             className="font-medium text-[#818CF8] hover:text-[#F8FAFC]"
//           >
//             Register
//           </Link>
//         </p>
//       </div>
//     </main>
//   );
// }

// function GoogleIcon() {
//   return (
//     <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
//       <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z" />
//       <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z" />
//       <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7v-5.3H5.8a20 20 0 0 0 0 17.6l6.8-5.3Z" />
//       <path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9A19.7 19.7 0 0 0 24 4 20 20 0 0 0 5.8 15.2l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z" />
//     </svg>
//   );
// }

























"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  // Get the page the user originally wanted to visit.
  const getCallbackURL = () => {
    if (typeof window === "undefined") return "/";

    const callbackURL = new URLSearchParams(
      window.location.search
    ).get("callbackURL");

    // Only allow internal paths.
    if (
      callbackURL &&
      callbackURL.startsWith("/") &&
      !callbackURL.startsWith("//")
    ) {
      return callbackURL;
    }

    return "/";
  };

  // Email and password login
  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const callbackURL = getCallbackURL();

      const { error } = await authClient.signIn.email({
        email,
        password,
        callbackURL,
      });

      if (error) {
        setError(error.message || "Invalid email or password.");
        return;
      }

      router.replace(callbackURL);
      router.refresh();
    } catch (err) {
      console.error("Login error:", err);
      setError("Unable to login. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    setError("");
    setIsGoogleLoading(true);

    try {
      const callbackURL = getCallbackURL();

      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });

      if (error) {
        setError(error.message || "Google login failed.");
        setIsGoogleLoading(false);
      }
    } catch (err) {
      console.error("Google login error:", err);
      setError("Google login failed. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-88px)] items-center justify-center bg-[#0F172A] px-4 py-8 text-[#F8FAFC]">
      <div className="w-full max-w-[384px] rounded-xl border border-[#334155] bg-[#1E293B] px-6 py-7 sm:px-8 sm:py-8">

        <h1 className="mb-6 text-center font-serif text-4xl font-bold">
          Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              autoComplete="email"
              required
              className="h-10 w-full rounded-lg border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none transition focus:border-[#818CF8]"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="h-10 w-full rounded-lg border border-[#334155] bg-[#1E293B] px-3 text-sm outline-none transition focus:border-[#818CF8]"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-[#818CF8] hover:text-[#F8FAFC]"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Error Message */}
          {error && (
            <p className="rounded-lg border border-[#EF4444]/20 bg-[#EF4444]/10 px-3 py-2 text-sm text-[#EF4444]">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={isSubmitting || isGoogleLoading}
            className="h-10 w-full rounded-lg bg-[#4F46E5] text-sm font-semibold text-[#F8FAFC] transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#334155]" />
          <span className="text-sm text-[#94A3B8]">OR</span>
          <div className="h-px flex-1 bg-[#334155]" />
        </div>

        {/* Google Login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isSubmitting || isGoogleLoading}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] text-sm font-medium transition hover:border-[#818CF8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <GoogleIcon />
          {isGoogleLoading ? "Connecting..." : "Continue with Google"}
        </button>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-[#94A3B8]">
          New here?{" "}
          <Link
            href="/register"
            className="font-medium text-[#818CF8] hover:text-[#F8FAFC]"
          >
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}

// Google Icon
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

