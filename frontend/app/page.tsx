"use client";
import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    window.location.href = "/login";
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <p>Loading Login...</p>
    </div>
  );
}