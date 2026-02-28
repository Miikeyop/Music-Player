import { createContext, useContext, useState } from "react";
import { api } from "../services/api";
import toast from "react-hot-toast";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("music_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loading] = useState(false);

  const login = async (identifier, password) => {
    try {
      const payload = { password };
      if (identifier.includes("@")) {
        payload.email = identifier;
      } else {
        payload.username = identifier;
      }

      const res = await api.post("/auth/login", payload);
      setUser(res.data.user);
      localStorage.setItem("music_user", JSON.stringify(res.data.user));
      toast.success("Logged in");
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
      return false;
    }
  };

  const register = async ({ name, email, password, role }) => {
    try {
      const payload = {
        username: name,
        email,
        password,
        role: role || "user"
      };
      const res = await api.post("/auth/register", payload);
      setUser(res.data.user);
      localStorage.setItem("music_user", JSON.stringify(res.data.user));
      toast.success("Registered successfully");
      return true;
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Registration failed"
      );
      return false;
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // ignore
    }
    setUser(null);
    localStorage.removeItem("music_user");
    toast("Logged out");
  };

  const value = { user, loading, login, register, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

