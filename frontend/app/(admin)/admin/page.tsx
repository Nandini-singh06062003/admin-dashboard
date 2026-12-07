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
     <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-2 rounded-lg shadow-md">
  Logout
</button> 
    </main>
  );
}
