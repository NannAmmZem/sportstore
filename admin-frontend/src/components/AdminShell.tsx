"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";

const LINKS = [
  { href: "/", label: "Dashboard", icon: "grid" },
  { href: "/products", label: "Products", icon: "box" },
  { href: "/categories", label: "Categories", icon: "tag" },
  { href: "/orders", label: "Orders", icon: "list" },
];

function Icon({ name }: { name: string }) {
  const common = { width: 20, height: 20, fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;
  if (name === "grid") {
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <rect x="4" y="4" width="7" height="7" />
        <rect x="13" y="4" width="7" height="7" />
        <rect x="4" y="13" width="7" height="7" />
        <rect x="13" y="13" width="7" height="7" />
      </svg>
    );
  }
  if (name === "box") {
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="M3 8l9-5 9 5v11l-9 5-9-5V8z" />
        <path d="M12 12v9M3 8l9 4 9-4" />
      </svg>
    );
  }
  if (name === "tag") {
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="M3 12l9-9h7v7l-9 9-7-7z" />
        <circle cx="16.5" cy="7.5" r="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" {...common}>
      <path d="M8 7h13M8 12h13M8 17h13M4 7h.01M4 12h.01M4 17h.01" />
    </svg>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({ children }: { children: ReactNode }) {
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

  function onLogout() {
    logout();
    router.push("/login");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="va-top">
        <Link href={isLogin ? "/login" : "/"} className="va-logo">
          VANNA
        </Link>
        {!isLogin && token ? (
          <>
            <nav className="va-top-nav">
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={isActive(pathname, link.href) ? "is-on" : ""}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="va-top-tools">
              <span>{user?.email}</span>
              <button type="button" onClick={onLogout}>
                Logout
              </button>
            </div>
          </>
        ) : null}
      </header>

      {isLogin ? (
        <main className="flex flex-1">{children}</main>
      ) : !ready || !token || user?.role !== "ROLE_ADMIN" ? (
        <p className="va-loading">Loading...</p>
      ) : (
        <div className="va-layout flex-1">
          <aside className="va-side">
            <nav>
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={isActive(pathname, link.href) ? "is-on" : ""}>
                  <Icon name={link.icon} />
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="va-side-foot">
              <p>Signed in</p>
              <span>{user.email}</span>
              <button type="button" className="va-btn va-btn-ghost" style={{ marginTop: 16 }} onClick={onLogout}>
                Logout
              </button>
            </div>
          </aside>
          <main className="va-main">{children}</main>
        </div>
      )}

      <footer className="va-foot">
        <div className="va-foot-inner" />
      </footer>
    </div>
  );
}
