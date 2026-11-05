import {
  Building2,
  ClipboardList,
  LayoutDashboard,
  ShieldCheck,
  Users,
  LogOut,
  FileCheck2,
  BarChart3,
  FileBarChart,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const items = [
  { to: "/admin", label: "Dasbor", icon: LayoutDashboard, end: true },
  { to: "/admin/kontraktor", label: "Data Kontraktor", icon: Building2 },
  { to: "/admin/auditor", label: "Data Ahli Lapangan", icon: Users },
  { to: "/admin/audit-scoring", label: "Pengajuan CSMS", icon: FileCheck2 },
  { to: "/admin/dokumen", label: "Persyaratan Dokumen", icon: ClipboardList },
  { to: "/admin/rubrik", label: "Rubrik Evaluasi", icon: ClipboardList },
  { to: "/admin/verifikasi", label: "Antrean Verifikasi", icon: ClipboardList },
  { to: "/admin/analitik", label: "Dashboard Analitik", icon: BarChart3 },
  { to: "/admin/laporan-eksekutif", label: "Laporan Eksekutif", icon: FileBarChart },
];

export default function SidebarAdmin({ mobile, onClose }) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <aside
      className={`${
        mobile ? "flex h-full" : "fixed inset-y-0 left-0 z-30 hidden lg:flex"
      } w-52 flex-col bg-[#121e35]`}
    >
      <div className="flex h-16 items-center gap-2 border-b border-white/10 px-4">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500">
          <ShieldCheck className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-bold text-white">CSMS Portal</p>
          <p className="text-[9px] text-emerald-400">ADMINISTRATOR</p>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5 px-2 py-4">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg border-l-2 px-2.5 py-2.5 text-xs font-medium ${
                isActive
                  ? "border-emerald-400 bg-[#1d3156] text-white"
                  : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mx-3 border-t border-white/10 py-3">
        <div className="mb-3 flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-full bg-slate-600 text-[9px] font-bold text-white">
            SA
          </div>
          <div>
            <p className="text-[10px] font-semibold text-white">{user?.name}</p>
            <p className="text-[9px] text-slate-500">Super Admin</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 text-[10px] text-slate-400 hover:text-red-300 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" /> Keluar Sistem
        </button>
      </div>
    </aside>
  );
}
