"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from "react";
import type { AuthResponse } from "./types";

type AuthState = {
  token: string | null;
  user: Omit<AuthResponse, "token"> | null;
  ready: boolean;
  setAuth: (auth: AuthResponse) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthState | null>(null);
const STORAGE_KEY = "vanna_admin_auth";

function readStoredAuth(): AuthResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthResponse;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function toUser(auth: AuthResponse) {
  return {
    userId: auth.userId,
    email: auth.email,
    fullName: auth.fullName,
    role: auth.role,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<Omit<AuthResponse, "token"> | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const parsed = readStoredAuth();
    if (parsed) {
      setToken(parsed.token);
      setUser(toUser(parsed));
    }
    setReady(true);
  }, []);

  const setAuth = useCallback((auth: AuthResponse) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    setToken(auth.token);
    setUser(toUser(auth));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ token, user, ready, setAuth, logout }), [token, user, ready, setAuth, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
