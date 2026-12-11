"use client";
import { useState } from "react";

export default function ManagerTasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("amit@gmail.com");

  const addTask = () => {
    if (!title.trim()) return;
    setTasks([...tasks, { id: Date.now(), title, project: "Test Project", status: "Pending", assignedTo: assignee }]);
    setTitle("");
    alert("Task Amit ko assign ho gaya!");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Tasks</h1>

      <div className="bg-white p-4 mt-4 rounded-lg border flex gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title likh" className="border px-3 py-2 rounded flex-1" />
        <select value={assignee} onChange={(e) => setAssignee(e.target.value)} className="border px-3 py-2 rounded">
          <option value="amit@gmail.com">Amit Patel - Member</option>
        </select>
        <button onClick={addTask} className="bg-blue-600 text-white px-4 py-2 rounded">Create Task</button>
      </div>

      {tasks.length === 0 && <p className="mt-4 text-gray-500">No tasks yet. Upar se bana ke dekh.</p>}
      {tasks.map(t => (
        <div key={t.id} className="border p-4 mt-3 bg-white rounded-lg">{t.title} - {t.project} - {t.status} - {t.assignedTo}</div>
      ))}
    </div>
  );
}