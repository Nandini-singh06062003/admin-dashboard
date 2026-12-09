"use client";

import { useEffect, useState } from "react";

export default function MemberPage() {
  const [user, setUser] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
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

    fetch("http://localhost:4000/api/v1/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setTasks(data.data || data.tasks || []);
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
    return <p className="p-6">Loading Member Dashboard...</p>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Member Dashboard</h1>
          <p className="text-gray-500">Welcome, {user?.email}</p>
          <p className="text-sm text-gray-400">Role: {user?.role || "member"}</p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">My Tasks</p>
          <p className="text-2xl font-bold">{tasks.length}</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Completed</p>
          <p className="text-2xl font-bold">
            {tasks.filter((t) => t.status === "completed" || t.status === "done").length}
          </p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-gray-500 text-sm">Pending</p>
          <p className="text-2xl font-bold">
            {tasks.filter((t) => t.status !== "completed" && t.status !== "done").length}
          </p>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h2 className="text-lg font-bold mb-4">My Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks assigned yet.</p>
        ) : (
          tasks.map((task: any) => (
            <div key={task.id} className="border-b py-3 flex justify-between">
              <div>
                <p className="font-medium">{task.title || task.name}</p>
                <p className="text-sm text-gray-500">{task.description}</p>
              </div>
              <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                {task.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}