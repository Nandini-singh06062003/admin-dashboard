# First Assessment complete
 Role-Based Layouts & Auth
Made by_[nandini singh parmar]

## 1. Project Overview
This project is built with Next.js App Router.
It provides role-specific layouts and pages for 4 roles - Admin, Owner, Manager, Member.
Unauthenticated users cannot access any protected dashboard. They are redirected to Login page.

## 2. Roles & Routes
- Admin -> /admin - Only Admin
- Owner -> /owner - Only Owner
- Manager -> /manager - Only Manager
- Member -> /member - Only Member
- Public -> /login - Everyone

## 3. How to Run
cd frontend
npm install
npm run dev

Open in browser:
http://localhost:3000/login

## 4. How to Login
- Email: Any valid email, e.g. test@test.com
- Password: Minimum 6 characters, e.g. 123456
- Role: Select Admin / Owner / Manager / Member

## 5. How Protection Works
1. On Login, role is saved in localStorage as user-role.
2. Every protected page has a useEffect check in page.tsx.
3. If user-role does not match that page's role, user is redirected to /login.
4. On Logout, localStorage is cleared and user goes back to /login.

## 6. Design Decisions
- App Router is used with Route Groups (admin), (owner), (manager), (member) so each role has its own layout.
- Client Component is used because auth check needs localStorage.
- Simple validation is used - empty email, invalid email and short password show error.

## 7. Project Structure
frontend/
  app/
    login/page.tsx
    (admin)/admin/page.tsx
    (owner)/owner/page.tsx
    (manager)/manager/page.tsx
    (member)/member/page.tsx

## 8. Testing
- Open /admin without login -> Goes to /login - Pass
- Login with valid details -> Goes to that role dashboard - Pass
- Wrong role tries to open other page -> Goes to /login - Pass
- Click Logout -> Goes to /login - Pass
## 9. Screenshot
![Login](admin/login.png)
![Dashboard](admin/dashboard.png)