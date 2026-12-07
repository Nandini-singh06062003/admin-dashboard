"use client";
import { useEffect } from "react";

export default function AdminPage() {
  useEffect(() => {
    if (localStorage.getItem("user-role") !== "admin") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <main style={{ padding: "24px" }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome Admin</p>
      <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }}>
        Logout
      </button>
    </main>
  );
}