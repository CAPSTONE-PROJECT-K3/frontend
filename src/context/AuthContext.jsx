import { createContext, useContext, useState, useEffect } from "react";
import { login as loginService, logout as logoutService, getCurrentUser } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem("access_token"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token && !user) {
      getCurrentUser()
        .then((userData) => {
          if (userData) setUser(userData);
        })
        .catch(() => {
          // Token invalid
        });
    }
  }, [token, user]);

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
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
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

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
