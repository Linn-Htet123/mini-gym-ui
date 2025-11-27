/* eslint-disable no-undef */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const userRole = request.cookies.get("userRole")?.value;
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isAdminRoute = pathname.startsWith("/admin");
  const isMemberRoute = pathname.startsWith("/member");

  const redirectTo = (path: string) => {
    return NextResponse.redirect(new URL(path, request.url));
  };

  // Not logged in
  if (!token && (isAdminRoute || isMemberRoute)) {
    return redirectTo("/login");
  }

  // Logged in
  if (token) {
    if (isAuthPage) {
      if (userRole === "admin") return redirectTo("/admin/dashboard");
      if (userRole === "member") return redirectTo("/member/dashboard");
    }

    if (isAdminRoute && userRole !== "admin")
      return redirectTo("/unauthorized");

    if (isMemberRoute && userRole !== "member")
      return redirectTo("/unauthorized");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/member/:path*", "/login", "/register"],
};
