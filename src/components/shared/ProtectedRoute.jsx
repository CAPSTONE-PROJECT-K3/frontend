import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * Komponen proteksi route.
 * @param {Array<string>} allowedRoles - Daftar role yang diizinkan mengakses route ini (misal ['kontraktor', 'hse', 'admin'])
 */
export default function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Jika belum login, redirect ke halaman login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Jika route dibatasi oleh role dan role user tidak sesuai
  if (allowedRoles && allowedRoles.length > 0) {
    const userRole = user?.role || "kontraktor";
    if (!allowedRoles.includes(userRole)) {
      // Redirect ke dashboard sesuai role yang dimiliki
      if (userRole === "admin") return <Navigate to="/admin" replace />;
      if (userRole === "hse" || userRole === "auditor") return <Navigate to="/hse" replace />;
      return <Navigate to="/" replace />;
    }
  }

  return <Outlet />;
}
