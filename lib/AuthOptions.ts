import NextAuth, { NextAuthOptions } from "next-auth";
import  CredentialsProvider  from "next-auth/providers/credentials";
import prisma from "./prisma";
import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google";


export const AuthOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                phone: { label: "Phone", type: "text"}
            },
            async authorize(credentials){
              if(!credentials){
                throw new Error("Missing Credentials!");
              }
               try {
                const user = await prisma.user.findFirst({
                    where: {
                        phone: credentials.phone 
                    }
                });

                if(!user){
                    throw new Error("No user found");
                    // You need to return an object from the authorize function that matches the User interface, including the required 'avatar' property.
                }

                console.log("user id from the databse:- ", user.id);

                return {
                    id: user.id.toString(),
                    phone: user.phone,
                    avatar: user.avatar ?? undefined, // Ensure avatar is string | undefined
                    name: user.name,
                    email: user.email
                };
               } catch (error: any) {
                throw new Error("Error while verification", error);
               }
            }
        }),
        GithubProvider({
            clientId: process.env.GITHUB_ID!,
            clientSecret: process.env.GITHUB_SECRET!,
        }),
        GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!
        })
    ],
    callbacks: {
        async jwt({ token, user }){
            if(user){
                console.log("JWT callback → user:", user, "token:", token);
                token.id = (user as any).id ?? token.sub;
                token.phone = user.phone;
                token.name = user.name;
            }
             token.id = token.id ?? token.sub;
         return token;
        },
        async session({ session, token }){
            console.log("SESSION callback → token:", token, "session:", session);
           if (token) {
                session.user.id = token.id as string;
                session.user.phone = token.phone as string;
                session.user.avatar = (token as any).avatar ?? null;
            }
            return session;
        },
         async redirect({ url, baseUrl }) {
        return "/dashboard"; // after login, go to /dashboard
        },
    },
    pages: {
        signIn: "/signin",
        error: "/signin",
        signOut: "/"
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60 //30 days
    },
    secret: process.env.NEXTAUTH_SECRET
}