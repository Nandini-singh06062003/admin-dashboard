"use client";

import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    if (!email.trim() || !password.trim()) {
      setErrors({ general: "Email and Password are required" });
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });

      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);

      if (!res.ok) {
        setErrors({ general: data.error || data.message || "Login failed" });
        setIsLoading(false);
        return;
      }

      // Use the real role returned from backend, not the dropdown
      const token = data.token || data.data?.token || data.accessToken || data.data?.accessToken;
      const backendRole = (data.user?.role || data.data?.user?.role || role).toLowerCase().trim();

      if (!token) {
        setErrors({ general: "Token not found, please check backend response" });
        setIsLoading(false);
        return;
      }

      // Save token for future API calls
      localStorage.setItem("token", token);
      localStorage.setItem("user-role", backendRole);
      localStorage.setItem("user-email", email.trim().toLowerCase());
      document.cookie = `user-role=${backendRole}; path=/; max-age=86400; SameSite=Lax`;

      window.location.href = `/${backendRole}`;
    } catch (error) {
      setErrors({ general: "Cannot connect to server. Is backend running on port 4000?" });
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      {errors.general && (
        <p className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
          {errors.general}
        </p>
      )}
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="Enter your email" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="Enter your password" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Select Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full border rounded-lg px-3 py-2">
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="owner">Owner</option>
          <option value="member">Member</option>
        </select>
      </div>
      <button type="submit" disabled={isLoading} className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50">
        {isLoading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}