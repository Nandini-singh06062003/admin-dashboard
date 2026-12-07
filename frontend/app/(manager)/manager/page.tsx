"use client";
import { useEffect } from "react";

export default function ManagerPage() {
  useEffect(() => {
    if (localStorage.getItem("role") !== "manager") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <main style={{ padding: "24px" }}>
      <h1>Manager Dashboard</h1>
      <p>Welcome Manager</p>
      <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }}>Logout</button>
    </main>
  );
}