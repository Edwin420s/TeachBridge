import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  const session = await auth()
  const { pathname } = request.nextUrl

  // Public routes
  const publicRoutes = ["/", "/about", "/contact", "/faq", "/auth/login", "/auth/register", "/api/auth"]
  if (publicRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  // Redirect unauthenticated users
  if (!session?.user) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // Role-based access
  if (pathname.startsWith("/admin") && session.user.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", request.url))
  }
  if (pathname.startsWith("/institution") && session.user.role !== "INSTITUTION") {
    return NextResponse.redirect(new URL("/", request.url))
  }
  if (pathname.startsWith("/student") && session.user.role !== "STUDENT") {
    return NextResponse.redirect(new URL("/", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
}