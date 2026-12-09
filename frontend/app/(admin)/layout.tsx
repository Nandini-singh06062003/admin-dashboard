"use client";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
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
      </div>

      {/* Page Content */}
      <div style={{ flex: 1, padding: "20px" }}>{children}</div>
    </div>
  );
}