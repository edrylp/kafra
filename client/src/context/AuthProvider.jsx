import { useState } from "react";
import api from "../api/axios";
import { AuthContext } from "./authContext";

const clearSession = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
};

const getStoredUser = () => {
  try {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));
    return token && user ? user : null;
  } catch {
    clearSession();
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const login = async (email, password) => {
    const { data: res } = await api.post("/auth/login", { email, password });
    const { user, token } = res.data ?? {};

    if (!user || !token) {
      throw new Error("Unexpected login response");
    }

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
    setUser(user);
  };

  const value = { user, isAuthenticated: !!user, login };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
