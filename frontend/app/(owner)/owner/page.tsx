"use client";
import { useEffect } from "react";

export default function OwnerPage() {
  useEffect(() => {
    if (localStorage.getItem("user-role") !== "owner") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <main style={{ padding: "24px" }}>
      <h1>Owner Dashboard</h1>
      <p>Welcome Owner</p>
      <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }}>Logout</button>
    </main>
  );
}