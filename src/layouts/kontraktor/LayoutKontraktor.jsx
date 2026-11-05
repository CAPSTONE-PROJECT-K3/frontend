import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, Bell } from "lucide-react";
import SidebarKontraktor from "../../components/kontraktor/SidebarKontraktor";
import HeaderKontraktor from "../../components/kontraktor/HeaderKontraktor";
import FooterKontraktor from "../../components/kontraktor/FooterKontraktor";
import NotificationDropdown from "../../components/shared/NotificationDropdown";
const pageMeta = {
  "/": {
    title: "Selamat Datang, PT Maju Sejahtera",
    subtitle:
      "Pantau status kelayakan dan riwayat pengajuan kualifikasi CSMS Anda",
  },
  "/pengajuan-csms": {
    title: "Pengajuan CSMS",
    subtitle: "Buat dan kelola pengajuan kualifikasi CSMS Anda",
  },
  "/unggah-dokumen": {
    title: "Unggah Dokumen CSMS",
    subtitle:
      "Lengkapi persyaratan dokumen Kesehatan, Keselamatan Kerja, dan Lindung Lingkungan",
  },
  "/status-pengajuan": {
    title: "Status Pengajuan CSMS",
    subtitle: "Pantau perkembangan status pengajuan CSMS Anda secara real-time",
  },
  "/hasil-penilaian": {
    title: "Hasil Penilaian CSMS",
    subtitle:
      "Lihat hasil evaluasi kualifikasi dan rekomendasi auditor lapangan untuk pengajuan Anda",
  },
  "/notifikasi": {
    title: "Pusat Notifikasi & Pesan",
    subtitle:
      "Kelola seluruh pembaruan sistem kualifikasi, status verifikasi berkas, dan pengumuman resmi",
  },
  "/profil": {
    title: "Profil Kontraktor",
    subtitle: "Kelola informasi perusahaan dan pengaturan akun Anda",
  },
};
export default function LayoutKontraktor() {
  const location = useLocation();
  const { user } = useAuth();
  const meta = { ...(pageMeta[location.pathname] || pageMeta["/"]) };
  if (location.pathname === "/") meta.title = `Selamat Datang, ${user?.company || user?.name || ""}`;
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileNotifOpen, setMobileNotifOpen] = useState(false);
  const sidebarWidth = collapsed ? "lg:ml-16" : "lg:ml-52";
  return (
    <div className="flex min-h-screen bg-slate-50">
      <SidebarKontraktor
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${sidebarWidth}`}
      >
        <div className="lg:hidden h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <span className="text-sm font-bold text-slate-800 truncate">
              {meta.title}
            </span>
          </div>
          <div className="relative">
            <button
              onClick={() => setMobileNotifOpen((prev) => !prev)}
              aria-label="Notifikasi"
              className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <NotificationDropdown
              isOpen={mobileNotifOpen}
              onClose={() => setMobileNotifOpen(false)}
              role="kontraktor"
            />
          </div>
        </div>
        <div className="hidden lg:block">
          <HeaderKontraktor title={meta.title} subtitle={meta.subtitle} />
        </div>
        <Outlet />
        <FooterKontraktor />
      </div>
    </div>
  );
}
