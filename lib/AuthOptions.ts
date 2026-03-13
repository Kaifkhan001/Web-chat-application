import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "./prisma";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";

export const AuthOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        phone: { label: "Phone", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.phone) {
          throw new Error("MISSING_CREDENTIALS");
        }

        const user = await prisma.user.findFirst({
          where: { phone: credentials.phone },
        });

        if (!user) {
          throw new Error("NO_USER_FOUND");
        }

        return {
          id: user.id.toString(),
          phone: user.phone,
          avatar: user.avatar ?? undefined,
          name: user.name,
          email: user.email,
        };
      },
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as { id: string }).id ?? token.sub;
        token.phone = (user as { phone: string }).phone;
        token.name = user.name;
        token.avatar = (user as { avatar?: string }).avatar ?? null;
      }
      // Fallback for OAuth providers that don't go through authorize
      token.id = token.id ?? token.sub;
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.phone = token.phone as string;
        session.user.avatar = (token.avatar as string) ?? undefined;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // After any sign-in go to dashboard
      if (url.startsWith(baseUrl)) return url;
      return `${baseUrl}/dashboard`;
    },
  },
  pages: {
    signIn: "/signin",
    error: "/signin",
    signOut: "/",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};
