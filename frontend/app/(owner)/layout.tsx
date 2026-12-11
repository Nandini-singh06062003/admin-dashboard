"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const handleLogout = () => {
    localStorage.clear();
    document.cookie = "user-role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/login");
  };
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 bg-blue-900 text-white p-4 hidden md:block">
        <h2 className="font-bold text-lg mb-4">Owner Panel</h2>
        <nav className="flex flex-col gap-2">
          <Link href="/owner">Dashboard</Link>
          <Link href="/owner/projects">Projects</Link>
          <Link href="/owner/members">Members</Link>
          <Link href="/owner/tasks">Tasks</Link>
        </nav>
        <button onClick={handleLogout} className="mt-6 bg-orange-500 px-4 py-2 rounded">Logout</button>
      </aside>
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}