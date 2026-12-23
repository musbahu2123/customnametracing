// src/components/AdminLogin.tsx
"use client";

import { useState } from "react";

interface AdminLoginProps {
  onLogin: (email: string, password: string) => Promise<boolean>;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const success = await onLogin(email, password);
      if (!success) {
        setError("Invalid admin credentials");
      }
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md rounded-card border-2 border-line bg-surface p-8 shadow-sm">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-violet flex items-center justify-center">
            <span className="text-2xl font-extrabold text-white">N</span>
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-ink mb-2">
            Admin Access
          </h1>
          <p className="text-sm text-ink-soft">
            Enter your admin credentials to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-bold text-ink mb-1"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@customnametracing.com"
              className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold text-ink mb-1"
            >
              Admin Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-lg border-2 border-line px-3 py-2 pr-16 text-sm text-ink focus:outline-none focus:border-violet"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink text-xs font-semibold px-2"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border-2 border-destructive/30 bg-destructive/10 px-3 py-2">
              <p className="text-destructive text-xs text-center font-semibold">
                {error}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-pill bg-violet text-white font-bold py-2.5 hover:bg-violet-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Verifying..." : "Access Admin Dashboard"}
          </button>
        </form>

        <div className="mt-6 rounded-lg border-2 border-line bg-paper px-3 py-2">
          <p className="text-xs text-ink-soft text-center">
            This area is restricted to authorized administrators only.
          </p>
        </div>
      </div>
    </div>
  );
}