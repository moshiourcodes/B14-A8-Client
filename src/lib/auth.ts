

import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

// Validate MongoDB configuration
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is required for Better Auth");
}

// Validate Better Auth configuration
const AUTH_ORIGIN = process.env.BETTER_AUTH_URL;

if (!AUTH_ORIGIN) {
  throw new Error("BETTER_AUTH_URL is required for Better Auth");
}

const BETTER_AUTH_SECRET = process.env.BETTER_AUTH_SECRET;

if (!BETTER_AUTH_SECRET) {
  throw new Error("BETTER_AUTH_SECRET is required for Better Auth");
}

// MongoDB connection
const client = new MongoClient(MONGODB_URI);

// Use a separate database for BookNook authentication
const db = client.db("booknook");

// Trusted origins
const trustedOrigins = (
  process.env.BETTER_AUTH_TRUSTED_ORIGINS || AUTH_ORIGIN
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Better Auth configuration
export const auth = betterAuth({
  baseURL: AUTH_ORIGIN,
  secret: BETTER_AUTH_SECRET,
  trustedOrigins,

  database: mongodbAdapter(db, {
    client,
  }),

  plugins: [
    jwt({
      jwt: {
        issuer: process.env.BETTER_AUTH_JWT_ISSUER || AUTH_ORIGIN,
        audience: process.env.BETTER_AUTH_JWT_AUDIENCE || AUTH_ORIGIN,
        expirationTime: "15m",

        // Keep JWT claims aligned with the backend API
        definePayload: ({ user, session }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,

          // Bind JWT to the exact Better Auth session
          sid: session.id,
        }),
      },
    }),
  ],

  // Email and password authentication
  emailAndPassword: {
    enabled: true,
  },

  // Google authentication
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // Account linking
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
    },
  },
});
