"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { mockMicrosoftLogin, mockLdapLogin } from "@/lib/mockAuth";

type User = { id: string; name: string; email: string; role: string } | null;

interface AuthContextValue {
  user: User;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  microsoftLogin: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // hydrate from localStorage
    const raw = localStorage.getItem("stryker_user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  useEffect(() => {
    // persist
    if (user) localStorage.setItem("stryker_user", JSON.stringify(user));
    else localStorage.removeItem("stryker_user");
  }, [user]);

  async function login(username: string, password: string) {
    setLoading(true);
    try {
      const res = await mockLdapLogin(username, password); // placeholder for real LDAP API
      setUser(res.user);
      // redirect based on role
      if (res.user.role === "admin") router.push("/admin");
      else router.push("/employee");
    } finally {
      setLoading(false);
    }
  }

  async function microsoftLogin() {
    setLoading(true);
    try {
      const res = await mockMicrosoftLogin();
      setUser(res.user);
      if (res.user.role === "admin") router.push("/admin");
      else router.push("/employee");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    setUser(null);
    router.push("/");
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, microsoftLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}