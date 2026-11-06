import { useState, useEffect } from "react";
import { login as loginService, logout as logoutService, getCurrentUser } from "../services/authService";

import { getToken, clearSession } from "../services/session";

import { AuthContext } from "./useAuth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user") || sessionStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => getToken());
  const [loading, setLoading] = useState(!!getToken());

  useEffect(() => {
    let active = true;
    if (!token) return;
    getCurrentUser().then((data) => { if (active) setUser(data); })
      .catch(() => { if (active) { setUser(null); setToken(null); clearSession(); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token]);

  useEffect(() => {
    const expired = () => { setUser(null); setToken(null); setLoading(false); };
    window.addEventListener("auth-expired", expired);
    return () => window.removeEventListener("auth-expired", expired);
  }, []);

  const handleLogin = async (credentials) => {
    setLoading(true);
    try {
      const data = await loginService(credentials);
      const authToken = data?.token || data?.access_token;
      const authUser = data?.user;

      setToken(authToken);
      setUser(authUser);

      return { success: true, user: authUser };
    } catch (err) {
      const errorMessage =
        err.isHandled
          ? err.message
          : err.response?.data?.message ||
            err.response?.data?.error ||
            err.message ||
            "Gagal masuk. Periksa kembali email dan kata sandi Anda.";
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutService();
    } finally {
      setToken(null);
      setUser(null);
      setLoading(false);
      clearSession();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        loading,
        login: handleLogin,
        logout: handleLogout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
