"use client";
import Link from "next/link";

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user-role");
    localStorage.removeItem("user-email");
    document.cookie = "user-role=; path=/; max-age=0";
    window.location.href = "/login";
  };

  return (
    <div className="flex min-h-screen">
      <div className="w-64 bg-purple-700 text-white p-6 flex flex-col shrink-0">
        <h2 className="text-xl font-bold mb-8">Member Panel</h2>
        <Link href="/member" className="py-2 px-3 rounded hover:bg-purple-600">Dashboard</Link>
        <Link href="/member/projects" className="py-2 px-3 rounded hover:bg-purple-600">Projects</Link>
        <Link href="/member/tasks" className="py-2 px-3 rounded hover:bg-purple-600">My Tasks</Link>
        <button onClick={handleLogout} className="py-2 mt-auto bg-red-500 rounded">Logout</button>
      </div>
      <div className="flex-1 bg-gray-50 p-6 overflow-auto">{children}</div>
    </div>
  );
}