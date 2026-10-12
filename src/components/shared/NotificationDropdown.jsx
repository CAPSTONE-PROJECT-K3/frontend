import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  FileText,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  CheckCheck,
} from "lucide-react";

const kontraktorNotifications = [
  {
    id: 1,
    title: "Pengajuan CSMS Berhasil Dikirim",
    message: "Kualifikasi #CSMS-2026-004 telah tercatat di sistem portal utama.",
    time: "2 jam lalu",
    unread: true,
    icon: FileText,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
  },
  {
    id: 2,
    title: "Dokumen Perlu Update",
    message: "Laporan Statistik K3LL perlu menyertakan tanda tangan pimpinan.",
    time: "3 hari lalu",
    unread: true,
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50",
  },
  {
    id: 3,
    title: "Hasil Penilaian Tersedia",
    message: "Skor akhir pengajuan #CSMS-2025-098: 88.5 — Lulus & Disetujui.",
    time: "15 Des 2025",
    unread: false,
    icon: CheckCircle,
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-50",
  },
];

const hseNotifications = [
  {
    id: 1,
    title: "Pengajuan Baru Diterima",
    message: "PT Barata Nusantara mengajukan berkas kualifikasi baru #CSMS-2026-024.",
    time: "2 jam lalu",
    unread: true,
    icon: FileText,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
  },
  {
    id: 2,
    title: "Revisi Dokumen Diunggah",
    message: "SOP Penanganan Limbah B3 telah diunggah ulang untuk ditinjau.",
    time: "4 jam lalu",
    unread: true,
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50",
  },
  {
    id: 3,
    title: "Permintaan Evaluasi Lapangan",
    message: "Analisis AI selesai untuk #CSMS-2026-021. Menunggu evaluasi manual.",
    time: "5 jam lalu",
    unread: true,
    icon: CheckCircle,
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-50",
  },
];

export default function NotificationDropdown({
  isOpen,
  onClose,
  role = "kontraktor",
}) {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const notifications =
    role === "hse" ? hseNotifications : kontraktorNotifications;
  const targetUrl = role === "hse" ? "/hse/notifikasi" : "/notifikasi";

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOpenDetail = () => {
    onClose();
    navigate(targetUrl);
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 bg-white shadow-xl z-50 overflow-hidden transition-all duration-150 animate-in fade-in"
    >
      {/* Header Popup */}
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 bg-slate-50/70">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-slate-700" />
          <h4 className="text-xs font-bold text-slate-800">Notifikasi</h4>
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] font-bold text-blue-700">
            {notifications.filter((n) => n.unread).length} Baru
          </span>
        </div>
        <button
          onClick={handleOpenDetail}
          type="button"
          className="text-[10px] font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
        >
          <CheckCheck className="h-3 w-3" />
          Tandai dibaca
        </button>
      </div>

      {/* List Notifikasi Ringkas */}
      <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
        {notifications.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={handleOpenDetail}
              className={`flex items-start gap-3 p-3.5 transition-colors cursor-pointer hover:bg-slate-50 ${
                item.unread ? "bg-blue-50/20" : ""
              }`}
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg} ${item.iconColor}`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-semibold text-slate-800">
                    {item.title}
                  </p>
                  {item.unread && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                  )}
                </div>
                <p className="mt-0.5 text-[10px] leading-relaxed text-slate-500 line-clamp-2">
                  {item.message}
                </p>
                <span className="mt-1 block text-[9px] text-slate-400">
                  {item.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer / Tombol Lihat Detail */}
      <div className="border-t border-slate-100 bg-slate-50 p-2.5">
        <button
          type="button"
          onClick={handleOpenDetail}
          className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-white border border-slate-200 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm"
        >
          <span>Lihat Semua & Detail Notifikasi</span>
          <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
        </button>
      </div>
    </div>
  );
}
