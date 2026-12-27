import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

//req ayegi
//path milta hai
// /api/auth || /login /register
export async function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl

    if (
        pathname === "/" ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname.startsWith("/api/auth/") ||
        pathname === "/api/chat" || // public endpoint for the embedded chatbot widget
        pathname === "/chatBot.js"
    ) {
        return NextResponse.next()
    }

    const token = await getToken({ 
        req, 
        secret: process.env.NEXT_AUTH_SECRET 
    })

    if (!token) {
        // API routes should get a JSON 401 instead of an HTML login redirect
        if (pathname.startsWith("/api/")) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }
        return NextResponse.redirect(new URL("/login", req.url));
    }
    
    return NextResponse.next()

}

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};