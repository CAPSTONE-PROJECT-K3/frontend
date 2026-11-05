import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import { useState } from "react";
import { Search, Bell } from "lucide-react";
import NotificationDropdown from "../shared/NotificationDropdown";

export default function HeaderKontraktor({
  title = "Selamat Datang",
  subtitle = "Pantau status kelayakan dan riwayat pengajuan kualifikasi CSMS Anda",
}) {
  const navigate = useNavigate();
  const notifications = useApi("/notifications?limit=1");
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
      <div>
        <h1 className="text-lg font-bold text-slate-800">{title}</h1>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            onKeyDown={(event) => { if (event.key === "Enter") navigate(`/pengajuan-csms?search=${encodeURIComponent(event.target.value)}`); }}
            type="text"
            placeholder="Cari data, dokumen..."
            className="pl-9 pr-4 py-2 text-sm bg-slate-100 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-56 transition-all"
          />
        </div>
        <div className="relative">
          <button
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifikasi"
            className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-600" />
            {notifications.meta?.unread_count > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />}
          </button>
          <NotificationDropdown
            isOpen={notifOpen}
            onClose={() => setNotifOpen(false)}
            role="kontraktor"
          />
        </div>
        <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          {notifications.error ? "Koneksi Bermasalah" : notifications.loading ? "Menghubungkan…" : "Terhubung"}
        </div>
      </div>
    </header>
  );
}
