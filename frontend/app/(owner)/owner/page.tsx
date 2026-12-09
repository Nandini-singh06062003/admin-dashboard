"use client";

import { useEffect, useState } from "react";

export default function OwnerPage() {
  const [user, setUser] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("user-email");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    fetch("http://localhost:4000/api/v1/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user || data.data?.user || { email });
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch("http://localhost:4000/api/v1/projects", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setProjects(data.data || data.projects || []);
      })
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user-role");
    localStorage.removeItem("user-email");
    document.cookie = "user-role=; path=/; max-age=0";
    window.location.href = "/login";
  };

  if (loading) {
    return <p className="p-6">Loading Owner Dashboard...</p>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Owner Dashboard</h1>
          <p className="text-gray-500">Welcome, {user?.email}</p>
          <p className="text-sm text-gray-400">Role: {user?.role || "owner"}</p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Total Projects</p>
          <p className="text-2xl font-bold">{projects.length}</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Total Users</p>
          <p className="text-2xl font-bold">3</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Managers</p>
          <p className="text-2xl font-bold">1</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Members</p>
          <p className="text-2xl font-bold">1</p>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h2 className="text-lg font-bold mb-4">All Projects</h2>
        {projects.length === 0 ? (
          <p className="text-gray-500">No projects found. Create your first project!</p>
        ) : (
          projects.map((project: any) => (
            <div key={project.id} className="border-b py-3 flex justify-between">
              <div>
                <p className="font-medium">{project.name || project.title}</p>
                <p className="text-sm text-gray-500">{project.description}</p>
              </div>
              <span className="text-sm bg-purple-100 text-purple-700 px-2 py-1 rounded">
                {project.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}