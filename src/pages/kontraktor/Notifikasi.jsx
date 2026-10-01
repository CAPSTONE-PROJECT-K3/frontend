import { useState } from "react";
import {
  FileText,
  AlertTriangle,
  Settings,
  Bell,
  CheckCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
const allNotifikasi = [
  {
    id: 1,
    kategori: "Pengajuan",
    icon: <FileText className="w-5 h-5 text-blue-500" />,
    iconBg: "bg-blue-50",
    judul: "Pendaftaran Pengajuan CSMS Berhasil Dikirim",
    pesan:
      "Kualifikasi nomor #CSMS-2026-004 telah tercatat di dalam sistem portal utama. Menunggu tahapan analisis awal berkas administratif.",
    waktu: "2 jam yang lalu",
    dibaca: false,
  },
  {
    id: 2,
    kategori: "Dokumen",
    icon: <AlertTriangle className="w-5 h-5 text-orange-500" />,
    iconBg: "bg-orange-50",
    judul: "Dokumen Perlu Update: Laporan Statistik K3LL",
    pesan:
      "Berkas laporan tahun 2023 dinilai tidak lengkap dan perlu menyertakan tanda tangan pimpinan HSE resmi korporasi Anda.",
    waktu: "3 hari yang lalu",
    dibaca: false,
  },
  {
    id: 3,
    kategori: "Sistem",
    icon: <Settings className="w-5 h-5 text-slate-500" />,
    iconBg: "bg-slate-100",
    judul: "Pemberitahuan Pemeliharaan Server Portal CSMS",
    pesan:
      "Layanan pengajuan lisensi akan offline sementara pada hari Sabtu, 8 Februari pukul 23:00 WIB untuk peningkatan keandalan database.",
    waktu: "5 Sep 2024",
    dibaca: true,
  },
  {
    id: 4,
    kategori: "Penilaian",
    icon: <Bell className="w-5 h-5 text-emerald-500" />,
    iconBg: "bg-emerald-50",
    judul: "Hasil Penilaian Tersedia: CSMS-2025-098",
    pesan:
      "Penilaian untuk pengajuan CSMS-2025-098 telah selesai. Skor akhir: 88.5 — Lulus & Disetujui.",
    waktu: "15 Des 2025",
    dibaca: true,
  },
  {
    id: 5,
    kategori: "Pengajuan",
    icon: <FileText className="w-5 h-5 text-blue-500" />,
    iconBg: "bg-blue-50",
    judul: "Verifikasi Dokumen CSMS-2026-035 Selesai",
    pesan:
      "Seluruh dokumen pada pengajuan CSMS-2026-035 telah diverifikasi dan dinyatakan lengkap. Lanjutkan ke tahap penilaian.",
    waktu: "30 Jan 2026",
    dibaca: false,
  },
  {
    id: 6,
    kategori: "Dokumen",
    icon: <AlertTriangle className="w-5 h-5 text-orange-500" />,
    iconBg: "bg-orange-50",
    judul: "Pengingat: SOP Penanganan Limbah B3 Belum Diunggah",
    pesan:
      "Dokumen SOP Penanganan Limbah B3 pada pengajuan CSMS-2026-035 masih belum diunggah. Segera unggah sebelum batas waktu.",
    waktu: "29 Jan 2026",
    dibaca: true,
  },
  {
    id: 7,
    kategori: "Penilaian",
    icon: <Bell className="w-5 h-5 text-emerald-500" />,
    iconBg: "bg-emerald-50",
    judul: "Auditor Lapangan Dijadwalkan: 05 Feb 2026",
    pesan:
      "Tim auditor lapangan akan mengunjungi lokasi proyek Anda pada 05 Feb 2026 pukul 09:00 WIB. Pastikan seluruh personel siap.",
    waktu: "28 Jan 2026",
    dibaca: true,
  },
];
const tabs = [
  "Semua",
  "Belum Dibaca",
  "Pengajuan",
  "Dokumen",
  "Penilaian",
  "Sistem",
];
const ITEMS_PER_PAGE = 4;
export default function Notifikasi() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Semua");
  const [page, setPage] = useState(1);
  const [notifs, setNotifs] = useState(allNotifikasi);
  const filtered = notifs.filter((n) => {
    if (activeTab === "Semua") return true;
    if (activeTab === "Belum Dibaca") return !n.dibaca;
    return n.kategori === activeTab;
  });
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const displayed = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );
  const tabCount = (tab) => {
    if (tab === "Semua") return notifs.length;
    if (tab === "Belum Dibaca") return notifs.filter((n) => !n.dibaca).length;
    return notifs.filter((n) => n.kategori === tab).length;
  };
  const tandaiSemua = () =>
    setNotifs(notifs.map((n) => ({ ...n, dibaca: true })));
  const tandaiSatu = (id) =>
    setNotifs(notifs.map((n) => (n.id === id ? { ...n, dibaca: true } : n)));
  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5">
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 lg:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-800">
            Kotak Masuk Notifikasi
          </h2>
          <button
            onClick={tandaiSemua}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <CheckCheck className="w-4 h-4" />
            Tandai Semua Dibaca
          </button>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {tabs.map((tab) => {
            const count = tabCount(tab);
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setPage(1);
                }}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
                  isActive
                    ? "bg-[#1a2332] text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {tab}
                {count > 0 && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-2">
          {displayed.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">
              Tidak ada notifikasi
            </div>
          ) : (
            displayed.map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                  !notif.dibaca
                    ? "border-blue-200 bg-blue-50/40"
                    : "border-slate-100 hover:bg-slate-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${notif.iconBg} flex items-center justify-center flex-shrink-0`}
                >
                  {notif.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-1 sm:gap-3">
                    <p
                      className={`text-sm font-semibold text-slate-800 ${!notif.dibaca ? "text-slate-900" : ""}`}
                    >
                      {notif.judul}
                    </p>
                    <div className="flex items-center gap-2 flex-shrink-0 mt-1 sm:mt-0">
                      <span className="text-xs text-slate-400 whitespace-nowrap">
                        {notif.waktu}
                      </span>
                      {!notif.dibaca && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {notif.pesan}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => {
                        if (notif.kategori === "Penilaian")
                          navigate("/hasil-penilaian");
                        else if (notif.kategori === "Pengajuan")
                          navigate("/status-pengajuan");
                        else if (notif.kategori === "Dokumen")
                          navigate("/unggah-dokumen");
                      }}
                      className="text-xs text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                    >
                      Lihat Rincian Detail
                    </button>
                    {!notif.dibaca && (
                      <>
                        <span className="text-slate-300">|</span>
                        <button
                          onClick={() => tandaiSatu(notif.id)}
                          className="text-xs text-slate-400 hover:text-slate-600 font-medium transition-colors"
                        >
                          Tandai Sudah Dibaca
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {filtered.length > 0 && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-xs text-slate-400">
              Menampilkan {Math.min(displayed.length, ITEMS_PER_PAGE)} dari{" "}
              {filtered.length} notifikasi terdaftar
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 disabled:text-slate-300 transition-colors"
              >
                Sebelumnya
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 disabled:text-slate-300 transition-colors"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
