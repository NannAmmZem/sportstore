"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function AdminLoginPage() {
  const { setAuth } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("admin@vanna.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const auth = await api.login(email, password);
      if (auth.role !== "ROLE_ADMIN") {
        throw new Error("Admin access required");
      }
      setAuth(auth);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <form onSubmit={onSubmit} className="w-full space-y-4 rounded-2xl border border-admin-line bg-admin-panel p-8">
        <div>
          <h1 className="text-3xl font-bold">VANNA Admin</h1>
          <p className="mt-1 text-sm text-admin-mute">Sign in to manage catalog and orders.</p>
        </div>
        <input
          className="w-full rounded-xl border border-admin-line bg-admin-bg px-4 py-3 outline-none focus:border-admin-accent"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full rounded-xl border border-admin-line bg-admin-bg px-4 py-3 outline-none focus:border-admin-accent"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-admin-accent py-3 font-semibold text-black disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
