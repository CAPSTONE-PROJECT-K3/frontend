import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  FileText,
  Upload,
  ClipboardList,
  Award,
  Bell,
  User,
  LogOut,
  Shield,
  Menu,
  X,
  ChevronLeft,
} from "lucide-react";
const navItems = [
  { icon: LayoutDashboard, label: "Dasbor", to: "/" },
  { icon: FileText, label: "Pengajuan CSMS", to: "/pengajuan-csms" },
  { icon: Upload, label: "Unggah Dokumen", to: "/unggah-dokumen" },
  { icon: ClipboardList, label: "Status Pengajuan", to: "/status-pengajuan" },
  { icon: Award, label: "Hasil Penilaian", to: "/hasil-penilaian" },
  { icon: Bell, label: "Notifikasi", to: "/notifikasi" },
  { icon: User, label: "Profil", to: "/profil" },
];
export default function SidebarKontraktor({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
}) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onMobileClose}
        />
      )}
      <aside
        className={`
          fixed left-0 top-0 z-30 h-screen bg-[#1a2332] flex flex-col transition-all duration-300 ease-in-out
          ${collapsed ? "w-16" : "w-52"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div
          className={`flex items-center border-b border-white/10 h-16 flex-shrink-0 ${collapsed ? "justify-center px-0" : "px-4 gap-2"}`}
        >
          {!collapsed && (
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="overflow-hidden">
                <p className="text-white font-bold text-xs leading-tight truncate">
                  CSMS Portal
                </p>
                <p className="text-emerald-400 text-[9px] leading-tight">
                  K3LL MIGAS & ENERGI
                </p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center mb-0">
              <Shield className="w-4 h-4 text-white" />
            </div>
          )}
          <button
            onClick={onToggle}
            className="hidden lg:flex w-7 h-7 items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
            title={collapsed ? "Buka sidebar" : "Tutup sidebar"}
          >
            {collapsed ? (
              <Menu className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={onMobileClose}
            className="lg:hidden w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <nav className="flex-1 py-3 px-2 flex flex-col gap-0.5 overflow-y-auto">
          {navItems.map(({ icon: Icon, label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onMobileClose}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-2.5 py-2.5 rounded-lg transition-all duration-150 ${collapsed ? "justify-center" : ""}
                ${
                  isActive
                    ? "bg-emerald-500/20 text-emerald-400 font-semibold"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="text-sm truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>
        <div
          className={`border-t border-white/10 py-3 px-2 flex-shrink-0 ${collapsed ? "flex flex-col items-center gap-2" : ""}`}
        >
          {!collapsed ? (
            <>
              <div className="flex items-center gap-2 mb-2 px-1">
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#0D8ABC"/></svg>`)}`}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden">
                  <p className="text-white text-xs font-semibold truncate">
                    PT Maju Sejahtera
                  </p>
                  <p className="text-slate-400 text-[10px] truncate">
                    Kontraktor Utama
                  </p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors text-xs px-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar Sistem
              </button>
            </>
          ) : (
            <>
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <img
                  src={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#0D8ABC"/></svg>`)}`}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={handleLogout}
                title="Keluar Sistem"
                className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-400 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
