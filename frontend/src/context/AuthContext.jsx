import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    try { return JSON.parse(localStorage.getItem("customer")) || null; } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const role = customer?.role || "";

  function login(data) {
    setCustomer(data.customer);
    setToken(data.token);
    localStorage.setItem("customer", JSON.stringify(data.customer));
    localStorage.setItem("token", data.token);
  }
  function logout() {
    setCustomer(null); setToken("");
    localStorage.removeItem("customer"); localStorage.removeItem("token");
  }
  return <AuthContext.Provider value={{ customer, token, role, login, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
