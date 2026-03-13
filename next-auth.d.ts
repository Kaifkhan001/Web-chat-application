import { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            phone: string;
            name: string;
            email: string;
            avatar?: string
        } & DefaultSession['user']
    }
    interface User extends DefaultUser {
        phone: string;
        avatar?: string;
        id: string;
        name: string;
        email: string;
    }
}