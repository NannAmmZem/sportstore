"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/orders", label: "Orders" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { token, user, ready, logout } = useAuth();
  const isLogin = pathname === "/login";

  useEffect(() => {
    if (!ready || isLogin) return;
    if (!token || user?.role !== "ROLE_ADMIN") {
      router.replace("/login");
    }
  }, [ready, token, user, isLogin, router]);

  if (isLogin) return <>{children}</>;
  if (!ready || !token || user?.role !== "ROLE_ADMIN") {
    return <p className="p-8 text-admin-mute">Checking admin session...</p>;
  }

  return (
    <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-6 md:grid-cols-[220px_1fr] md:px-6">
      <aside className="rounded-2xl border border-admin-line bg-admin-panel p-5">
        <p className="text-2xl font-bold tracking-tight">VANNA</p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-admin-mute">Admin</p>
        <nav className="mt-8 space-y-2">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-xl px-3 py-2 text-sm ${
                  active ? "bg-admin-accent text-black font-semibold" : "text-admin-text hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => {
            logout();
            router.push("/login");
          }}
          className="mt-8 text-sm text-admin-mute hover:text-white"
        >
          Logout
        </button>
      </aside>
      <section className="rounded-2xl border border-admin-line bg-admin-panel p-6">{children}</section>
    </div>
  );
}
