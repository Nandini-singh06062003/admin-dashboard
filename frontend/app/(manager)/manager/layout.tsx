"use client";
import Link from "next/link";

export default function ManagerLayout({ children }: { children: React.ReactNode }) {
  const handleLogout = () => {
    document.cookie = "user-role=; path=/; max-age=0";
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="flex min-h-screen">
      <div className="w-64 bg-green-700 text-white p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-8">Manager Panel</h2>
        <Link href="/manager" className="py-2 hover:bg-green-600 px-3 rounded">Dashboard</Link>
        <Link href="/manager/projects" className="py-2 hover:bg-green-600 px-3 rounded">Projects</Link>
        <Link href="/manager/tasks" className="py-2 hover:bg-green-600 px-3 rounded">Tasks</Link>
        <Link href="/manager/members" className="py-2 hover:bg-green-600 px-3 rounded">Members</Link>
        <button onClick={handleLogout} className="py-2 mt-auto bg-red-500 text-center rounded">Logout</button>
      </div>
      <div className="flex-1 bg-gray-50">
        {children}
      </div>
    </div>
  );
}