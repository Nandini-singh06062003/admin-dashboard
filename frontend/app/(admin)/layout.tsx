"use client";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const handleLogout = () => {
    document.cookie = "user-role=; path=/; max-age=0";
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "220px", background: "black", color: "white", padding: "20px", display: "flex", flexDirection: "column", gap: "15px" }}>
        <h2>Admin Panel</h2>
        <Link href="/admin" style={{ color: "white" }}>Dashboard</Link>
        <Link href="/admin/organizations" style={{ color: "white" }}>Organizations</Link>
        <Link href="/admin/projects" style={{ color: "white" }}>Projects</Link>
        <Link href="/admin/tasks" style={{ color: "white" }}>Tasks</Link>
        <Link href="/admin/members" style={{ color: "white" }}>Members</Link>
        <button onClick={handleLogout} style={{ background: "red", color: "white", padding: "8px", borderRadius: "6px", marginTop: "auto", cursor: "pointer", border: "none" }}>
          Logout
        </button>
      </div>

      {/* Page Content */}
      <div style={{ flex: 1, padding: "20px" }}>{children}</div>
    </div>
  );
}