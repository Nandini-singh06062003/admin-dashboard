# Project Task Management - Assessment 01
### Role-Based Layouts & Auth
Made by - Nandini Singh Parmar

## 1. Project Overview
This project is built with Next.js App Router.
It provides role-specific layouts and pages for 4 roles - Admin, Owner, Manager, Member.
Unauthenticated users cannot access any protected dashboard. They are redirected to the Login page.

## 2. Roles & Routes
- Admin -> /admin - Only Admin - Black Layout
- Owner -> /owner - Only Owner - Blue Layout
- Manager -> /manager - Only Manager - Green Layout
- Member -> /member - Only Member - Purple Layout
- Public -> /login - Everyone

## 3. How to Run
Frontend - cd frontend, npm install, npm run dev
Backend - npm run dev
Open in browser - http://localhost:3000/login

## 4. How to Login
- Owner: admin@gmail.com / 123456
- Manager: priya@gmail.com / 123456
- Member: amit@gmail.com / 123456
- Admin: admin@gmail.com / 123456
The role is verified from the Backend, so correct Email + Password + Role are required.

## 5. How Protection Works
1. On Login, the Backend returns a token which is saved in a Cookie and the role is saved in localStorage.
2. middleware.ts checks every protected page.
3. If there is no Cookie, the user is redirected to /login.
4. If the role does not match, the user is also redirected to /login.
5. On Logout, both Cookie and localStorage are cleared and the user goes back to /login.

## 6. Code - Protection (middleware.ts)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const role = req.cookies.get("user-role")?.value;
  const path = req.nextUrl.pathname;
  if (!token) { return NextResponse.redirect(new URL("/login", req.url)); }
  if (path.startsWith("/admin") && role !== "admin") { return NextResponse.redirect(new URL("/login", req.url)); }
  if (path.startsWith("/owner") && role !== "owner") { return NextResponse.redirect(new URL("/login", req.url)); }
  if (path.startsWith("/manager") && role !== "manager") { return NextResponse.redirect(new URL("/login", req.url)); }
  if (path.startsWith("/member") && role !== "member") { return NextResponse.redirect(new URL("/login", req.url)); }
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*", "/owner/:path*", "/manager/:path*", "/member/:path*"] };

## 7. Code - Logout
const handleLogout = () => {
  document.cookie = "token=; path=/; max-age=0";
  document.cookie = "user-role=; path=/; max-age=0";
  localStorage.removeItem("user-role");
  localStorage.removeItem("token");
  router.push("/login");
};

## 8. Design Decisions
- App Router is used with Route Groups (admin), (owner), (manager), (member) so each role has its own layout.
- Client Component is used because the auth check needs localStorage.
- Simple validation is used - empty email, invalid email and short password show an error.
- middleware.ts is used for protection because it runs before the page loads.

## 9. Project Structure
frontend/
  middleware.ts - For Protection
  app/
    login/page.tsx
    (admin)/admin/page.tsx
    (owner)/owner/page.tsx
    (manager)/manager/page.tsx
    (member)/member/page.tsx

## 10. Testing
- Open /admin without login -> Goes to /login - Pass
- Login with valid details -> Goes to that role dashboard - Pass
- Wrong role tries to open other page -> Goes to /login - Pass
- Click Logout -> Goes to /login - Pass

## 11. Screenshots
### Login Page
![Login]
### Admin Dashboard
### owner dashboard
### manager dashboard
### member dashboard
i already upload screenshot on screenshot folder
