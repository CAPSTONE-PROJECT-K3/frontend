import { useState } from "react";
import {
  Bot,
  User,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
const kriteriaList = [
  {
    label: "Dokumen Legalitas",
    bobot: "20%",
    skor: 85,
    status: "Memenuhi",
    statusColor: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Sistem Manajemen K3",
    bobot: "25%",
    skor: 78,
    status: "Memenuhi",
    statusColor: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Pengalaman Kerja",
    bobot: "15%",
    skor: 90,
    status: "Memenuhi",
    statusColor: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Peralatan & Sumber Daya",
    bobot: "15%",
    skor: 75,
    status: "Memenuhi",
    statusColor: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Riwayat Kecelakaan",
    bobot: "15%",
    skor: 70,
    status: "Perlu Perhatian",
    statusColor: "bg-yellow-100 text-yellow-700",
  },
  {
    label: "Pelatihan & Sertifikasi",
    bobot: "10%",
    skor: 82,
    status: "Memenuhi",
    statusColor: "bg-emerald-100 text-emerald-700",
  },
];
const temuan = [
  "Sertifikasi OHSAS perlu diperbarui dalam 3 bulan ke depan",
  "Riwayat kecelakaan kerja minor tercatat 2 insiden dalam 12 bulan terakhir",
  "Program pelatihan K3 untuk pekerja baru perlu ditingkatkan",
];
function CircleProgress({ pct, color = "#10b981", size = 80 }) {
  const r = 15.9;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <div
      className="relative flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        className="-rotate-90"
        viewBox="0 0 36 36"
        width={size}
        height={size}
      >
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="3"
        />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-800">
        {pct}%
      </span>
    </div>
  );
}
export default function HasilPenilaian() {
  const [showModal, setShowModal] = useState(false);
  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <Bot className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-semibold text-slate-700">
              Penilaian AI Sistem
            </span>
            <span className="ml-auto text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              Kepercayaan: 94%
            </span>
          </div>
          <p className="text-4xl font-black text-blue-600 mb-1">82</p>
          <p className="text-sm font-semibold text-slate-700">Sangat Layak</p>
          <p className="text-xs text-slate-400 mt-0.5">
            Dianalisis pada 04 Feb 2026, 14:25
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <User className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-semibold text-slate-700">
              Penilaian Auditor Lapangan
            </span>
          </div>
          <p className="text-4xl font-black text-orange-500 mb-1">78</p>
          <p className="text-sm font-semibold text-slate-700">Cukup Layak</p>
          <p className="text-xs text-slate-400 mt-0.5">
            Diverifikasi pada 05 Feb 2026, 11:30
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-2">
              Skor Akhir
            </p>
            <p className="text-5xl font-black text-emerald-600">
              80<span className="text-2xl text-slate-400">/100</span>
            </p>
          </div>
          <CircleProgress pct={80} color="#10b981" size={80} />
        </div>
      </div>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
        <span className="text-xs text-slate-500 font-medium w-28 flex-shrink-0">
          Skor Keseluruhan
        </span>
        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1a2332] rounded-full transition-all duration-700"
            style={{ width: "80%" }}
          />
        </div>
        <span className="text-sm font-bold text-slate-800 w-10 text-right flex-shrink-0">
          80%
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="col-span-3 flex flex-col gap-4">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-800">
                Status & Rekomendasi
              </h2>
              <span className="flex items-center gap-1.5 text-xs font-semibold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                ✓ Lulus - Memenuhi Syarat
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mb-1">
              Rekomendasi Tim Penilai
            </p>
            <p className="text-sm text-slate-700 italic mb-4">
              "Kontraktor memenuhi standar keselamatan minimum. Disarankan untuk
              meningkatkan aspek pelatihan K3 untuk pekerja baru."
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-xs text-slate-400 mb-0.5">
                  TANGGAL PENILAIAN
                </p>
                <p className="text-sm font-semibold text-slate-700">
                  25 Mei 2025
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">PENILAI</p>
                <p className="text-sm font-semibold text-slate-700">
                  Tim Evaluasi CSMS
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-800 mb-4">
              Bukti Temuan
            </h2>
            <button
              onClick={() => setShowModal(true)}
              className="w-full border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center gap-2 hover:border-blue-400 hover:bg-blue-50/30 transition-all group cursor-pointer"
            >
              <FileText className="w-8 h-8 text-slate-400 group-hover:text-blue-500 transition-colors" />
              <p className="text-sm font-semibold text-slate-600 group-hover:text-blue-600">
                Pratinjau Dokumen: Kebijakan K3LL
              </p>
              <p className="text-xs text-slate-400">
                Lembar Komitmen Keselamatan Kerja PT Karya Mandiri Sejahtera
              </p>
            </button>
          </div>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-800 mb-3">
              Temuan & Catatan Penting
            </h2>
            <ul className="flex flex-col gap-2 mb-3">
              {temuan.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-slate-600"
                >
                  <span className="text-blue-500 mt-0.5 flex-shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
              Selengkapnya →
            </button>
          </div>
        </div>
        <div className="col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <h2 className="text-sm font-bold text-slate-800 mb-4">
            Ringkasan Kriteria
          </h2>
          <div className="flex flex-col gap-3">
            {kriteriaList.map((k) => (
              <div key={k.label} className="bg-slate-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-slate-700">
                    {k.label}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    Bobot: {k.bobot}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-800">
                    Skor: {k.skor}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${k.statusColor}`}
                  >
                    {k.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
            <div className="flex items-center justify-end p-4 border-b border-slate-100">
              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="p-8 flex flex-col items-center gap-3 min-h-64 bg-slate-50 mx-6 mb-6 rounded-xl relative">
              <button className="absolute left-3 top-1/2 -translate-y-1/2 p-2 hover:bg-white rounded-lg transition-colors">
                <ChevronLeft className="w-6 h-6 text-slate-500" />
              </button>
              <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-white rounded-lg transition-colors">
                <ChevronRight className="w-6 h-6 text-slate-500" />
              </button>
              <FileText className="w-16 h-16 text-slate-300 mt-6" />
              <p className="text-sm font-bold text-slate-700">
                Pratinjau Dokumen: Kebijakan K3LL
              </p>
              <p className="text-xs text-blue-500">
                Lembar Komitmen Keselamatan Kerja PT Karya Mandiri Sejahtera
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
