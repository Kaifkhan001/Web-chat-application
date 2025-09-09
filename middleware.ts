import withAuth from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req){
        console.log(req.nextauth.token);
        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token, req }) => {
               const { pathname } = req.nextUrl;
               if(
                pathname.startsWith("/api/auth") ||
                pathname === "/signin" ||
                pathname === "/signup"
               ){ 
                return true;
               }

               // public
               if(
                pathname === "/" || 
                pathname === "/about"
               ){ return true }

               return !!token;
            }
        }
    }
);


export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
}