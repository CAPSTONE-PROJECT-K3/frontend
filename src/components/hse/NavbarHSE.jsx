import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import { useState } from "react";
import { Bell, Menu, Search } from "lucide-react";
import NotificationDropdown from "../shared/NotificationDropdown";

export default function NavbarHSE({ title, subtitle, onMenu }) {
  const navigate = useNavigate();
  const notifications = useApi("/notifications?limit=1");
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onMenu}
          className="p-2 text-slate-600 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-bold text-slate-800">{title}</h1>
          <p className="hidden truncate text-[9px] text-slate-500 sm:block">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            onKeyDown={(event) => { if (event.key === "Enter") navigate(`/hse/pengajuan?search=${encodeURIComponent(event.target.value)}`); }}
            className="w-40 rounded-lg bg-slate-100 py-1.5 pl-8 pr-3 text-[10px] outline-none focus:ring-1 focus:ring-emerald-500 lg:w-48"
            placeholder="Cari data..."
          />
        </label>

        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifikasi HSE"
            className="relative rounded-lg bg-slate-50 p-2 text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Bell className="h-4 w-4" />
            {notifications.meta?.unread_count > 0 && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />}
          </button>
          <NotificationDropdown
            isOpen={notifOpen}
            onClose={() => setNotifOpen(false)}
            role="hse"
          />
        </div>

        <span className="hidden rounded-full bg-emerald-100 px-2.5 py-1 text-[9px] font-semibold text-emerald-700 sm:inline">
          {notifications.error ? "Koneksi Bermasalah" : notifications.loading ? "Menghubungkan…" : "Terhubung"}
        </span>
      </div>
    </header>
  );
}
