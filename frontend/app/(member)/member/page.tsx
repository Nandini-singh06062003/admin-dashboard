"use client";
import { useEffect } from "react";

export default function MemberPage() {
  useEffect(() => {
    if (localStorage.getItem("user-role") !== "member") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <main style={{ padding: "24px" }}>
      <h1>Member Dashboard</h1>
      <p>Here are your assigned tasks.</p>
      <ul>
        <li>Task 1 - Complete the design</li>
        <li>Task 2 - Send the report</li>
      </ul>
      <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }}>Logout</button>
    </main>
  );
}