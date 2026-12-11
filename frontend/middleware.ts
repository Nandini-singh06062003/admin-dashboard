import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const role = req.cookies.get("user-role")?.value;
  const path = req.nextUrl.pathname;

  // Bina login ke koi bhi dashboard na khule
  if (!role) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Member Manager wala na khole, Manager Member wala na khole
  if (path.startsWith("/manager") && role === "member") {
    return NextResponse.redirect(new URL("/member", req.url));
  }
  if (path.startsWith("/member") && role === "manager") {
    return NextResponse.redirect(new URL("/manager", req.url));
  }
  // Owner ko sab allowed hai, isliye Owner ko roka hi nahi

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/owner/:path*", "/manager/:path*", "/member/:path*"],
};