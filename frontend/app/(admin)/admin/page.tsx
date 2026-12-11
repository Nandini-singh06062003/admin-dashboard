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
      <h1>Platform Admin Dashboard</h1>
      <p>All organizations will be visible here</p>
    </main>
  );
}