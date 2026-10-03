"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Page } from "@/components/layout/Page";

export default function RegisterPage() {
  const { setAuth } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const auth = await api.register(email, password, fullName);
      setAuth(auth);
      router.push("/shop");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Page>
      <div className="mx-auto max-w-md border border-neutral-200 p-8">
        <h1 className="font-display text-4xl font-extrabold uppercase">Join VANNA</h1>
        <p className="mt-2 text-sm text-neutral-600">Create your account to shop and track orders.</p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <input
            className="w-full border border-neutral-300 px-4 py-3 outline-none focus:border-black"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <input
            className="w-full border border-neutral-300 px-4 py-3 outline-none focus:border-black"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="w-full border border-neutral-300 px-4 py-3 outline-none focus:border-black"
            type="password"
            placeholder="Password (min 6)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black py-3 text-sm font-bold uppercase text-white disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>
        <p className="mt-4 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="font-bold uppercase underline">
            Login
          </Link>
        </p>
      </div>
    </Page>
  );
}
