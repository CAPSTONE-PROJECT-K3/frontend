import { NavLink, useNavigate } from "react-router-dom";
import { Bell, ClipboardList, FileText, LayoutDashboard, LogOut, Shield, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navigation = [
  { to: "/hse", label: "Dasbor", icon: LayoutDashboard },
  { to: "/hse/pengajuan", label: "Pengajuan CSMS", icon: FileText },
  { to: "/hse/pengajuan/ai", label: "Penilaian AI", icon: ClipboardList },
  { to: "/hse/riwayat", label: "Riwayat Evaluasi", icon: ClipboardList },
  { to: "/hse/notifikasi", label: "Notifikasi", icon: Bell },
  { to: "/hse/profil", label: "Profil", icon: User },
];

export default function SidebarHSE({ mobile = false, onClose }) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <aside className={`${mobile ? "flex h-full" : "fixed inset-y-0 left-0 z-30 hidden lg:flex"} w-52 flex-col bg-[#121e35]`}>
      <div className="flex h-16 items-center gap-2 border-b border-white/10 px-4">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500"><Shield className="h-4 w-4 text-white" /></div>
        <div><p className="text-xs font-bold text-white">CSMS Portal</p><p className="text-[9px] text-emerald-400">K3LL MIGAS & ENERGI</p></div>
      </div>
      <nav className="flex-1 space-y-0.5 px-2 py-4">
        {navigation.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/hse"} onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 rounded-lg border-l-2 px-2.5 py-2.5 text-xs font-medium transition ${isActive ? "border-emerald-400 bg-[#1d3156] text-white" : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"}`}>
            <Icon className="h-3.5 w-3.5" />{label}
          </NavLink>
        ))}
      </nav>
      <div className="mx-3 border-t border-white/10 py-3">
        <div className="mb-3 flex items-center gap-2"><div className="grid h-7 w-7 place-items-center rounded-full bg-slate-600 text-[9px] font-bold text-white">{user?.name?.slice(0, 2).toUpperCase()}</div><div><p className="text-[10px] font-semibold text-white">{user?.name}</p><p className="text-[9px] text-slate-500">Ahli Lapangan K3LL</p></div></div>
        <button type="button" onClick={handleLogout} className="flex items-center gap-2 text-[10px] text-slate-400 hover:text-red-300 cursor-pointer"><LogOut className="h-3.5 w-3.5" /> Keluar Sistem</button>
      </div>
    </aside>
  );
}
