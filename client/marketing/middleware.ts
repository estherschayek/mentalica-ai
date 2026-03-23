import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const ACCESS_VERIFIED_COOKIE = "mentalica_access_verified"
const ENTRY_PATH = "/entry"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isVerified = request.cookies.get(ACCESS_VERIFIED_COOKIE)?.value === "true"

  // Allow API routes and static assets
  if (pathname.startsWith("/api/") || pathname.startsWith("/_next/") || pathname.startsWith("/icon") || pathname.match(/\.(ico|png|svg|jpg|jpeg|webp)$/)) {
    return NextResponse.next()
  }

  // Entry page: if already verified, redirect to main app
  if (pathname.startsWith(ENTRY_PATH)) {
    if (isVerified) {
      return NextResponse.redirect(new URL("/", request.url))
    }
    return NextResponse.next()
  }

  // All other routes: require verification
  if (!isVerified) {
    return NextResponse.redirect(new URL(ENTRY_PATH, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
