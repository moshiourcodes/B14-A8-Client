// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";

// const mongoUri = process.env.MONGODB_URI;

// if (!mongoUri) {
//   throw new Error("MONGODB_URI is missing from the root environment file.");
// }

// if (!process.env.BETTER_AUTH_SECRET) {
//   throw new Error("BETTER_AUTH_SECRET is missing from the root environment file.");
// }

// if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
//   throw new Error("Google OAuth credentials are missing.");
// }

// const client = new MongoClient(mongoUri);
// const db = client.db();

// export const auth = betterAuth({
//   baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
//   secret: process.env.BETTER_AUTH_SECRET,

//   database: mongodbAdapter(db, {
//     client,
//   }),

//   emailAndPassword: {
//     enabled: true,
//   },

//   socialProviders: {
//     google: {
//       clientId: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//     },
//   },
// });





















import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db();

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: mongodbAdapter(db, {
    client,
  }),

  // Officially supported JWT plugin. It issues tokens at GET /api/auth/token
  // and publishes public keys at GET /api/auth/jwks. The Express server
  // verifies tokens against that JWKS.
  plugins: [
    jwt({
      jwt: {
        // Keep the required claims explicit and stable for the API server.
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        }),
      },
    }),
  ],

  emailAndPassword: {
    enabled: true,
  },

  // Google login and registration
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // Allow a verified Google account to link
  // to an existing account with the same email.
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
    },
  },
});