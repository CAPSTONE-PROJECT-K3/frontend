import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SidebarHSE from "../../components/hse/SidebarHSE";
import NavbarHSE from "../../components/hse/NavbarHSE";

const meta = {
  "/hse": ["Dasbor Ahli Lapangan", "Pantau pengajuan dan aktivitas penilaian K3LL"],
  "/hse/pengajuan": ["Pengajuan CSMS", "Kelola dan tinjau kelengkapan pengajuan kualifikasi kontraktor"],
  "/hse/pengajuan/detail": ["Detail Pengajuan Kualifikasi CSMS", "Verifikasi mendalam kelengkapan dokumen K3LL sebelum penugasan evaluasi manual"],
  "/hse/pengajuan/preview": ["Pratinjau Berkas & Analisis Kualifikasi", "Verifikasi kecocokan data administratif kontraktor dengan bantuan asisten verifikator AI"],
  "/hse/pengajuan/ai": ["Penilaian Otomatis (AI)", "Model AI untuk analisis dokumen K3LL dan scoring instan"],
  "/hse/pengajuan/manual": ["Penilaian Evaluasi Lapangan", "Formulir evaluasi mendalam K3LL untuk verifikasi kesiapan kontraktor kerja"],
  "/hse/keputusan": ["Keputusan Akhir Kualifikasi", "Ringkasan hasil evaluasi dan keputusan kualifikasi pengajuan"],
  "/hse/pengajuan/plagiarisme": ["Hasil Deteksi Keaslian & Plagiarisme AI", "Verifikasi validitas substansi dokumen untuk menghindari indikasi duplikasi"],
  "/hse/riwayat": ["Riwayat Evaluasi CSMS", "Rekap seluruh evaluasi yang telah dilakukan oleh HS Specialist"],
  "/hse/notifikasi": ["Pusat Notifikasi & Pesan", "Kelola seluruh pembaruan sistem kualifikasi dan status verifikasi berkas"],
  "/hse/profil": ["Profil Kontraktor - CSMS Portal", "Kelola informasi personal, keamanan akun, dan departemen penugasan HSE"],
};

export default function LayoutHSE() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [title, subtitle] = meta[pathname] || meta["/hse"];
  return (
    <div className="min-h-screen bg-slate-50">
      <SidebarHSE />
      {mobileOpen && <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <div className={`fixed inset-y-0 left-0 z-50 w-52 bg-[#121e35] transition-transform lg:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}><SidebarHSE mobile onClose={() => setMobileOpen(false)} /></div>
      <div className="min-h-screen lg:ml-52"><NavbarHSE title={title} subtitle={subtitle} onMenu={() => setMobileOpen(true)} /><Outlet /></div>
    </div>
  );
}
