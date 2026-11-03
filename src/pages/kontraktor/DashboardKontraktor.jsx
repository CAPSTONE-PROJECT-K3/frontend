import {
  Folder,
  Clock,
  CheckCircle,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getContractorDashboard } from "../../services/dashboardService";
const statCards = [
  {
    label: "TOTAL PENGAJUAN",
    value: "12",
    icon: <Folder className="w-7 h-7 text-blue-400" />,
    iconBg: "bg-blue-50",
  },
  {
    label: "DALAM PROSES",
    value: "3",
    icon: <Clock className="w-7 h-7 text-orange-400" />,
    iconBg: "bg-orange-50",
  },
  {
    label: "DISETUJUI",
    value: "8",
    icon: <CheckCircle className="w-7 h-7 text-emerald-500" />,
    iconBg: "bg-emerald-50",
  },
  {
    label: "DITOLAK",
    value: "1",
    icon: <XCircle className="w-7 h-7 text-red-400" />,
    iconBg: "bg-red-50",
  },
];
const progressSteps = [
  {
    label: "Pengajuan Dibuat",
    date: "02 Feb 2026, 09:00",
    done: true,
    active: false,
  },
  {
    label: "Dokumen Diunggah",
    date: "02 Feb 2026, 11:30",
    done: true,
    active: false,
  },
  {
    label: "Verifikasi",
    date: "04 Feb 2026, 14:20",
    done: true,
    active: false,
  },
  { label: "Penilaian", date: "Sedang Berlangsung", done: false, active: true },
  {
    label: "Persetujuan Akhir",
    date: "Menunggu Penilaian",
    done: false,
    active: false,
  },
  { label: "Selesai", date: "", done: false, active: false },
];
const dokumenList = [
  {
    label: "Kebijakan K3LL Perusahaan",
    status: "Lengkap",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Struktur Organisasi Tanggap Darurat",
    status: "Lengkap",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Sertifikasi Kompetensi Personel (AK3U)",
    status: "Lengkap",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Daftar Alat Pelindung Diri (APD)",
    status: "Lengkap",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Laporan Kinerja Statistik K3 3 Tahun",
    status: "Perlu Update",
    color: "bg-orange-100 text-orange-700",
  },
  {
    label: "SOP Penanganan Limbah B3",
    status: "Belum Unggah",
    color: "bg-red-100 text-red-600",
  },
];
const riwayatData = [
  {
    no: 1,
    nomor: "CSMS-2026-004",
    tanggal: "02 Feb 2026",
    status: "Penilaian Manual",
    statusColor: "bg-orange-100 text-orange-700",
    nilai: "Belum Dinilai",
    nilaiBold: false,
  },
  {
    no: 2,
    nomor: "CSMS-2025-098",
    tanggal: "15 Des 2025",
    status: "Lulus - Disetujui",
    statusColor: "bg-emerald-100 text-emerald-700",
    nilai: "88.5",
    nilaiBold: true,
  },
  {
    no: 3,
    nomor: "CSMS-2025-012",
    tanggal: "10 Agt 2025",
    status: "Gagal - Ditolak",
    statusColor: "bg-red-100 text-red-600",
    nilai: "55.0",
    nilaiBold: true,
  },
];
export default function DashboardKontraktor() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    getContractorDashboard()
      .then((data) => isMounted && setDashboard(data))
      .catch(() => {
        if (isMounted) setError("Data terbaru belum dapat dimuat.");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const summary = dashboard?.summary;
  const documents = dashboard?.documents || dokumenList;
  const history = dashboard?.history || riwayatData;

  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5">
      {error && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
          {error}
        </div>
      )}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {statCards.map((card, index) => (
          <div
            key={card.label}
            className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-[10px] lg:text-xs text-slate-400 font-semibold tracking-wide">
                {card.label}
              </p>
              <p className="text-2xl lg:text-3xl font-bold text-slate-800 mt-1">
                {[
                  summary?.total_submissions,
                  summary?.in_review,
                  summary?.approved,
                  summary?.rejected,
                ][index] ?? card.value}
              </p>
            </div>
            <div
              className={`w-11 h-11 lg:w-14 lg:h-14 rounded-xl ${card.iconBg} flex items-center justify-center flex-shrink-0`}
            >
              {card.icon}
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <h2 className="font-bold text-slate-800 mb-4 text-sm">
            Progres Pengajuan Terkini (#CSMS-2026-004)
          </h2>
          <div className="flex flex-col gap-3">
            {progressSteps.map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  {step.done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  ) : step.active ? (
                    <Clock className="w-5 h-5 text-orange-400 flex-shrink-0" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-200 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-3 h-3 text-slate-300" />
                    </div>
                  )}
                  {i < progressSteps.length - 1 && (
                    <div
                      className={`w-0.5 h-5 mt-1 ${step.done ? "bg-emerald-300" : "bg-slate-200"}`}
                    />
                  )}
                </div>
                <div className="pb-1">
                  <p
                    className={`text-sm font-semibold ${step.done ? "text-slate-700" : step.active ? "text-orange-500" : "text-slate-400"}`}
                  >
                    {step.label}
                  </p>
                  {step.date && (
                    <p className="text-xs text-slate-400">{step.date}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-800 text-sm">
              Kelengkapan Dokumen
            </h2>
            <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-1 rounded-full">
              Skor Kualifikasi: Tinggi
            </span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                  strokeDasharray="75, 100"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-800">
                75%
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Hampir Memenuhi Syarat
              </p>
              <p className="text-xs text-slate-500 mt-1">
                4 dari 6 dokumen wajib berhasil divalidasi.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {documents.map((doc, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0"
              >
                <span className="text-xs text-slate-600 truncate mr-2">
                  {doc.label}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${doc.color || (doc.status === "Lengkap" ? "bg-emerald-100 text-emerald-700" : doc.status === "Perlu Update" ? "bg-orange-100 text-orange-700" : "bg-red-100 text-red-600")}`}
                >
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 overflow-x-auto">
        <h2 className="font-bold text-slate-800 mb-4 text-sm">
          Riwayat Kualifikasi & Pengajuan CSMS
        </h2>
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="text-xs text-slate-500 border-b border-slate-100">
              <th className="text-left py-2 px-3 font-semibold">No</th>
              <th className="text-left py-2 px-3 font-semibold">
                Nomor Pengajuan
              </th>
              <th className="text-left py-2 px-3 font-semibold">Tanggal</th>
              <th className="text-left py-2 px-3 font-semibold">Status</th>
              <th className="text-left py-2 px-3 font-semibold">Nilai</th>
              <th className="text-right py-2 px-3 font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {history.map((row, index) => (
              <tr
                key={row.id || row.no || index}
                className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
              >
                <td className="py-3 px-3 text-slate-500">{row.no || index + 1}</td>
                <td className="py-3 px-3 text-blue-600 font-semibold">
                  {row.nomor || row.number}
                </td>
                <td className="py-3 px-3 text-slate-600">{row.tanggal || row.submitted_at}</td>
                <td className="py-3 px-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${row.statusColor || (row.status?.includes("Lulus") ? "bg-emerald-100 text-emerald-700" : row.status?.includes("Gagal") ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-700")}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td
                  className={`py-3 px-3 ${row.nilaiBold ? "font-bold text-slate-800" : "text-slate-400"}`}
                >
                  {row.nilai || row.final_score || "Belum Dinilai"}
                </td>
                <td className="py-3 px-3 text-right">
                  <button
                    onClick={() => {
                      if (
                        row.status.includes("Lulus") ||
                        row.status.includes("Gagal")
                      ) {
                        navigate("/hasil-penilaian");
                      } else {
                        navigate("/status-pengajuan");
                      }
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
                  >
                    Lihat Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
 