import React from "react";
import { apiFetch } from "../lib/api";

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = React.useState(() => localStorage.getItem("token"));
  const [user, setUser] = React.useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });

  const isLoggedIn = !!token && !!user;

  function saveAuth(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("token", nextToken);
    localStorage.setItem("user", JSON.stringify(nextUser));
  }

  function logout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  async function login(phone, password) {
    const data = await apiFetch("/api/auth/login", {
      method: "POST",
      body: { phone, password },
    });
    saveAuth(data.token, data.user);
    return data;
  }

  async function register({ name, phone, email, password }) {
    const data = await apiFetch("/api/auth/register", {
      method: "POST",
      body: { name, phone, email, password },
    });
    return data;
  }

  const value = { token, user, isLoggedIn, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
