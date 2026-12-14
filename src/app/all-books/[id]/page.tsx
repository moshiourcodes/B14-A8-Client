



// "use client";

// import { useEffect, useState, type FormEvent } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";

// interface Book {
//   _id: string;
//   title: string;
//   author: string;
//   category: string;
//   image: string;
//   description: string;
//   copies: number;
//   username?: string;
//   email?: string;
//   createdAt?: string;
// }

// interface BooksResponse {
//   success?: boolean;
//   totalBooks?: number;
//   books?: Book[];
// }

// interface SavedUser {
//   name?: string;
//   email?: string;
//   photoURL?: string;
// }

// export default function BookDetailsPage() {
//   const params = useParams<{ id: string }>();
//   const router = useRouter();
//   const bookId = params.id;

//   const [book, setBook] = useState<Book | null>(null);
//   const [loading, setLoading] = useState(true);

//   const [showModal, setShowModal] = useState(false);
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");

//   const [borrowing, setBorrowing] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   // Get the logged-in user from localStorage
//   useEffect(() => {
//     try {
//       const savedUser = localStorage.getItem("booknook-user");

//       if (savedUser) {
//         const user: SavedUser = JSON.parse(savedUser);
//         setUsername(user.name || "");
//         setEmail(user.email || "");
//       }
//     } catch (err) {
//       console.error("Could not read saved user:", err);
//     }
//   }, []);

//   // Fetch book details
//   useEffect(() => {
//     if (!bookId) return;

//     const fetchBook = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch("http://localhost:5000/books", {
//           cache: "no-store",
//         });

//         if (!response.ok) {
//           throw new Error("Failed to fetch books");
//         }

//         const data: BooksResponse | Book[] = await response.json();

//         const allBooks = Array.isArray(data) ? data : data.books || [];

//         const selectedBook = allBooks.find(
//           (item) => String(item._id) === String(bookId)
//         );

//         if (!selectedBook) {
//           throw new Error("Book not found");
//         }

//         setBook(selectedBook);
//       } catch (err) {
//         console.error("Error fetching book:", err);
//         setError(
//           err instanceof Error ? err.message : "Something went wrong"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBook();
//   }, [bookId]);

//   // Borrow book
//   const handleBorrow = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!book) return;

//     if (!username.trim() || !email.trim()) {
//       setError("Please enter your name and email.");
//       return;
//     }

//     if (!localStorage.getItem("booknook-user")) {
//       setError("Please log in before borrowing a book.");
//       return;
//     }

//     setBorrowing(true);
//     setError("");

//     try {
//       const response = await fetch("http://localhost:5000/borrow-book", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           bookId: book._id,
//           username: username.trim(),
//           email: email.trim().toLowerCase(),
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to borrow book");
//       }

//       // Update the available copies if the backend returns the updated book
//       if (data.book) {
//         setBook(data.book);
//       }

//       // Notify other components that borrowing data has changed
//       window.dispatchEvent(new Event("booknook-borrows-change"));

//       // Close modal
//       setShowModal(false);

//       // Show success message
//       setMessage("Book borrowed successfully! Redirecting to My Borrows...");

//       // Navigate to My Borrows
//       router.push("/my-borrows");
//       router.refresh();
//     } catch (err) {
//       console.error("Borrow error:", err);

//       setError(
//         err instanceof Error ? err.message : "Something went wrong"
//       );
//     } finally {
//       setBorrowing(false);
//     }
//   };

//   // Loading
//   if (loading) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-background">
//         <p className="text-accent">Loading book details...</p>
//       </main>
//     );
//   }

//   // Book not found
//   if (error && !book) {
//     return (
//       <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
//         <h1 className="font-serif text-3xl font-bold">Book Not Found</h1>

//         <p className="mt-3 text-muted-foreground">{error}</p>

//         <Link
//           href="/all-books"
//           className="mt-5 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
//         >
//           Back to All Books
//         </Link>
//       </main>
//     );
//   }

//   if (!book) return null;

//   const available = Number(book.copies) > 0;

//   return (
//     <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-10">
//       <div className="mx-auto max-w-[1410px]">
//         <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">

//           {/* Book Image */}
//           <div className="mx-auto aspect-[3/4] w-full max-w-[550px] overflow-hidden rounded-md border border-border bg-card md:mx-0">
//             {book.image ? (
//               <img
//                 src={book.image}
//                 alt={book.title}
//                 className="h-full w-full object-cover"
//               />
//             ) : (
//               <div className="flex h-full items-center justify-center text-muted-foreground">
//                 No Image Available
//               </div>
//             )}
//           </div>

//           {/* Book Details */}
//           <div className="pt-1">
//             <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs text-foreground">
//               {book.category}
//             </span>

//             <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
//               {book.title}
//             </h1>

//             <p className="mt-4 text-base text-muted-foreground sm:text-lg">
//               by {book.author}
//             </p>

//             <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
//               {book.description || "No description available."}
//             </p>

//             {/* Added By and Copies */}
//             <div className="mt-6 grid grid-cols-1 gap-5 rounded-lg border border-border bg-card p-5 sm:grid-cols-2">
//               <div>
//                 <p className="text-sm text-muted-foreground">Added by</p>
//                 <p className="mt-1 text-sm font-medium">
//                   {book.username || "Unknown"}
//                 </p>
//                 <p className="mt-1 break-all text-sm text-muted-foreground">
//                   {book.email || "No email available"}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-sm text-muted-foreground">Copies left</p>
//                 <p className="mt-1 text-sm font-medium">
//                   {book.copies ?? 0}
//                 </p>
//               </div>
//             </div>

//             {/* Success Message */}
//             {message && (
//               <div className="mt-5 rounded-lg border border-success/30 bg-card p-4 text-sm text-success">
//                 {message}
//               </div>
//             )}

//             {/* Error Message */}
//             {error && (
//               <div className="mt-5 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
//                 {error}
//               </div>
//             )}

//             {/* Borrow Button */}
//             <div className="mt-5 flex flex-wrap items-center gap-3">
//               {available ? (
//                 <button
//                   onClick={() => {
//                     setError("");
//                     setShowModal(true);
//                   }}
//                   className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary-hover"
//                 >
//                   Borrow This Book
//                 </button>
//               ) : (
//                 <button
//                   disabled
//                   className="cursor-not-allowed rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-foreground"
//                 >
//                   Not Available
//                 </button>
//               )}

//               <Link
//                 href="/all-books"
//                 className="text-sm font-medium text-accent hover:text-foreground"
//               >
//                 Back to all books
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Borrow Modal */}
//       {showModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-overlay px-4 py-6 backdrop-blur-sm"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget && !borrowing) {
//               setShowModal(false);
//               setError("");
//             }
//           }}
//         >
//           <div className="w-full max-w-[510px] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">

//             {/* Modal Header */}
//             <div className="flex items-center justify-between px-5 pt-5">
//               <h2 className="font-serif text-xl font-semibold">
//                 Borrow &quot;{book.title}&quot;
//               </h2>

//               <button
//                 type="button"
//                 disabled={borrowing}
//                 onClick={() => {
//                   setShowModal(false);
//                   setError("");
//                 }}
//                 className="text-2xl text-muted-foreground transition hover:text-foreground disabled:opacity-50"
//                 aria-label="Close modal"
//               >
//                 ×
//               </button>
//             </div>

//             <p className="px-5 pt-2 text-sm text-muted-foreground">
//               You can keep this book for 7 days.
//             </p>

//             {/* Borrow Form */}
//             <form onSubmit={handleBorrow}>
//               <div className="space-y-4 px-5 py-5">
//                 <div>
//                   <label
//                     htmlFor="username"
//                     className="mb-2 block text-sm font-medium"
//                   >
//                     User Name
//                   </label>

//                   <input
//                     id="username"
//                     type="text"
//                     required
//                     minLength={2}
//                     value={username}
//                     onChange={(e) => setUsername(e.target.value)}
//                     placeholder="Enter your name"
//                     className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/40"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="mb-2 block text-sm font-medium"
//                   >
//                     User Email
//                   </label>

//                   <input
//                     id="email"
//                     type="email"
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="Enter your email"
//                     className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/40"
//                   />
//                 </div>

//                 {error && (
//                   <p className="text-sm text-destructive">{error}</p>
//                 )}
//               </div>

//               {/* Modal Footer */}
//               <div className="flex justify-end border-t border-border p-4">
//                 <button
//                   type="submit"
//                   disabled={borrowing || !available}
//                   className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   {borrowing ? "Processing..." : "Confirm Borrow"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }





























"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api-client";

interface Book {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  description: string;
  copies: number;
  username?: string;
  email?: string;
  createdAt?: string;
}

interface BooksResponse {
  success?: boolean;
  totalBooks?: number;
  books?: Book[];
}

export default function BookDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const bookId = params.id;

  // Better Auth session
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const [borrowing, setBorrowing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Redirect visitors who are not logged in
  useEffect(() => {
    if (sessionLoading) return;

    if (!session?.user) {
      const callbackURL = `/all-books/${bookId}`;

      router.replace(
        `/log-in?callbackURL=${encodeURIComponent(callbackURL)}`
      );
    }
  }, [session, sessionLoading, router, bookId]);

  // Get logged-in user information
  useEffect(() => {
    if (!session?.user) return;

    setUsername(session.user.name || "");
    setEmail(session.user.email || "");
  }, [session]);

  // Fetch book only after confirming the user is logged in
  useEffect(() => {
    if (sessionLoading || !session?.user || !bookId) return;

    let isMounted = true;

    const fetchBook = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch("http://localhost:5000/books", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data: BooksResponse | Book[] = await response.json();

        const allBooks = Array.isArray(data)
          ? data
          : data.books || [];

        const selectedBook = allBooks.find(
          (item) => String(item._id) === String(bookId)
        );

        if (!selectedBook) {
          throw new Error("Book not found");
        }

        if (isMounted) {
          setBook(selectedBook);
        }
      } catch (err) {
        console.error("Error fetching book:", err);

        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong"
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBook();

    return () => {
      isMounted = false;
    };
  }, [bookId, session, sessionLoading]);

  // Borrow book
  const handleBorrow = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session?.user) {
      router.replace(
        `/log-in?callbackURL=${encodeURIComponent(`/all-books/${bookId}`)}`
      );
      return;
    }

    if (!book) return;

    const currentName = session.user.name || "";
    const currentEmail = session.user.email || "";

    if (!currentName.trim() || !currentEmail.trim()) {
      setError("Your account name or email is missing.");
      return;
    }

    if (Number(book.copies) <= 0) {
      setError("Sorry, this book is not available.");
      return;
    }

    setBorrowing(true);
    setError("");
    setMessage("");

    try {
      const response = await apiFetch(
        "http://localhost:5000/borrow-book",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookId: book._id,
            username: currentName.trim(),
            email: currentEmail.trim().toLowerCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to borrow book");
      }

      // Update available copies
      if (data.book) {
        setBook(data.book);
      }

      // Notify other components that borrow data changed
      window.dispatchEvent(
        new Event("booknook-borrows-change")
      );

      setShowModal(false);

      setMessage(
        "Book borrowed successfully! Redirecting to My Borrows..."
      );

      // Navigate to My Borrows
      router.push("/my-borrows");
      router.refresh();
    } catch (err) {
      console.error("Borrow error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setBorrowing(false);
    }
  };

  // Wait for authentication check
  if (sessionLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-accent">
          Checking your login...
        </p>
      </main>
    );
  }

  // Redirecting unauthenticated visitors
  if (!session?.user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-accent">
          Redirecting to login...
        </p>
      </main>
    );
  }

  // Loading book
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-accent">
          Loading book details...
        </p>
      </main>
    );
  }

  // Book not found
  if (error && !book) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
        <h1 className="font-serif text-3xl font-bold">
          Book Not Found
        </h1>

        <p className="mt-3 text-muted-foreground">{error}</p>

        <Link
          href="/all-books"
          className="mt-5 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
        >
          Back to All Books
        </Link>
      </main>
    );
  }

  if (!book) return null;

  const available = Number(book.copies) > 0;

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1410px]">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">

          {/* Book Image */}
          <div className="mx-auto aspect-[3/4] w-full max-w-[550px] overflow-hidden rounded-md border border-border bg-card md:mx-0">
            {book.image ? (
              <img
                src={book.image}
                alt={book.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                No Image Available
              </div>
            )}
          </div>

          {/* Book Details */}
          <div className="pt-1">
            <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs text-foreground">
              {book.category}
            </span>

            <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
              {book.title}
            </h1>

            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              by {book.author}
            </p>

            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              {book.description || "No description available."}
            </p>

            {/* Added By and Copies */}
            <div className="mt-6 grid grid-cols-1 gap-5 rounded-lg border border-border bg-card p-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">
                  Added by
                </p>

                <p className="mt-1 text-sm font-medium">
                  {book.username || "Unknown"}
                </p>

                <p className="mt-1 break-all text-sm text-muted-foreground">
                  {book.email || "No email available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Copies left
                </p>

                <p className="mt-1 text-sm font-medium">
                  {book.copies ?? 0}
                </p>
              </div>
            </div>

            {/* Success Message */}
            {message && (
              <div className="mt-5 rounded-lg border border-success/30 bg-card p-4 text-sm text-success">
                {message}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mt-5 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* Borrow Button */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {available ? (
                <button
                  onClick={() => {
                    setError("");
                    setShowModal(true);
                  }}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary-hover"
                >
                  Borrow This Book
                </button>
              ) : (
                <button
                  disabled
                  className="cursor-not-allowed rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-foreground"
                >
                  Not Available
                </button>
              )}

              <Link
                href="/all-books"
                className="text-sm font-medium text-accent hover:text-foreground"
              >
                Back to all books
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Borrow Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-overlay px-4 py-6 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !borrowing
            ) {
              setShowModal(false);
              setError("");
            }
          }}
        >
          <div className="w-full max-w-[510px] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 pt-5">
              <h2 className="font-serif text-xl font-semibold">
                Borrow &quot;{book.title}&quot;
              </h2>

              <button
                type="button"
                disabled={borrowing}
                onClick={() => {
                  setShowModal(false);
                  setError("");
                }}
                className="text-2xl text-muted-foreground transition hover:text-foreground disabled:opacity-50"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <p className="px-5 pt-2 text-sm text-muted-foreground">
              You can keep this book for 7 days.
            </p>

            {/* Borrow Form */}
            <form onSubmit={handleBorrow}>
              <div className="space-y-4 px-5 py-5">
                <div>
                  <label
                    htmlFor="username"
                    className="mb-2 block text-sm font-medium"
                  >
                    User Name
                  </label>

                  <input
                    id="username"
                    type="text"
                    value={username}
                    readOnly
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    User Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    value={email}
                    readOnly
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none"
                  />
                </div>

                {error && (
                  <p className="text-sm text-destructive">
                    {error}
                  </p>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end border-t border-border p-4">
                <button
                  type="submit"
                  disabled={borrowing || !available}
                  className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {borrowing
                    ? "Processing..."
                    : "Confirm Borrow"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
