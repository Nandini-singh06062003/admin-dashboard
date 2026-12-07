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

    const newErrors: { email?: string; password?: string } = {};

    // 1. Email Validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email, like admin@gmail.com";
    }

    // 2. Password Validation
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // 3. Role Validation
    if (!["admin", "manager", "owner", "member"].includes(role)) {
      newErrors.email = "Please select a valid role";
    }

    // Stop here if validation fails
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      // Demo login - real API call will come here in future
      await new Promise((resolve) => setTimeout(resolve, 500));

      const cleanRole = role.toLowerCase().trim();

      localStorage.setItem("user-role", cleanRole);
      localStorage.setItem("user-email", email);
      // Cookie fix for proxy.ts - pehle wali cookie proxy tak nahi pahuch rahi thi
      document.cookie = `user-role=${cleanRole}; path=/; max-age=86400; SameSite=Lax`;

      // FIX: router.push ki jagah full reload - proxy ko cookie milegi to redirect nahi karega
      window.location.href = `/${cleanRole}`;
    } catch (error) {
      setErrors({ general: "Login failed. Please try again." });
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
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
          placeholder="Enter your email"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
          placeholder="Enter your password"
        />
        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Select Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        >
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="owner">Owner</option>
          <option value="member">Member</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
      >
        {isLoading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}