"use client";

import { useEffect, useState } from "react";

export default function ManagerProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }
    fetch("http://localhost:4000/api/v1/projects", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setProjects(data.data || data.projects || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6">Loading Projects...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Projects</h1>
      <p className="text-gray-500">Manager can view all projects</p>
      <div className="mt-4 grid gap-4">
        {projects.length === 0 ? (
          <p className="text-gray-500">No projects found.</p>
        ) : (
          projects.map((p: any) => (
            <div key={p.id} className="bg-white border p-4 rounded-lg">
              <h2 className="font-bold">{p.name || p.title}</h2>
              <p className="text-gray-500 text-sm">{p.description}</p>
              <p className="text-sm mt-2">Status: {p.status}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}