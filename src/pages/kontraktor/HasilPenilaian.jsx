import { useState } from "react";
import {
  User,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Award,
  ShieldCheck,
  Download,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Clock,
  ExternalLink,
  Check,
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

const daftarTemuanLengkap = [
  {
    id: 1,
    aspek: "Sistem Manajemen K3",
    temuan: "Sertifikasi OHSAS perlu diperbarui dalam 3 bulan ke depan.",
    rekomendasi:
      "Lakukan audit resertifikasi / transisi ISO 45001:2018 sebelum masa berlaku berakhir.",
    urgensi: "Perhatian",
    urgensiColor: "bg-amber-100 text-amber-700 border-amber-200",
    batasWaktu: "15 Agu 2026",
    status: "Dalam Proses",
  },
  {
    id: 2,
    aspek: "Riwayat Kecelakaan",
    temuan: "Riwayat kecelakaan kerja minor tercatat 2 insiden dalam 12 bulan terakhir.",
    rekomendasi:
      "Tingkatkan kepatuhan briefing keselamatan harian (Toolbox Meeting) dan dokumentasikan laporan investigasi near-miss.",
    urgensi: "Perlu Perhatian",
    urgensiColor: "bg-yellow-100 text-yellow-800 border-yellow-200",
    batasWaktu: "30 Jun 2026",
    status: "Perlu Tindak Lanjut",
  },
  {
    id: 3,
    aspek: "Pelatihan & Sertifikasi",
    temuan: "Program pelatihan K3 untuk pekerja baru perlu ditingkatkan.",
    rekomendasi:
      "Wajibkan induksi K3 mandatori dan verifikasi lisensi K3 teknis sebelum pekerja mobilisasi ke site kilang.",
    urgensi: "Perhatian",
    urgensiColor: "bg-amber-100 text-amber-700 border-amber-200",
    batasWaktu: "10 Jul 2026",
    status: "Rencana Pelaksanaan",
  },
  {
    id: 4,
    aspek: "Peralatan & Sumber Daya",
    temuan: "Daftar inventaris APD lengkap, namun stiker sertifikasi inspeksi body harness mendekati kedaluwarsa.",
    rekomendasi:
      "Lakukan re-inspeksi berkala dan perbarui tag kelayakan pada seluruh alat pelindung jatuh (Fall Protection).",
    urgensi: "Rendah",
    urgensiColor: "bg-blue-100 text-blue-700 border-blue-200",
    batasWaktu: "20 Jul 2026",
    status: "Telah Dijadwalkan",
  },
  {
    id: 5,
    aspek: "Dokumen Legalitas",
    temuan: "SOP Pengelolaan Limbah B3 telah sesuai standar penanganan darurat tumpahan.",
    rekomendasi:
      "Pertahankan kepatuhan penampungan sementara limbah B3 sesuai regulasi KLHK.",
    urgensi: "Sesuai Standar",
    urgensiColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    batasWaktu: "-",
    status: "Memenuhi Syarat",
  },
];

const previewDocItems = [
  {
    title: "Kebijakan & Komitmen K3LL",
    desc: "Lembar Komitmen Keselamatan Kerja PT Maju Sejahtera ditandatangani Direktur Utama",
    fileSize: "2.4 MB • Format PDF",
  },
  {
    title: "Sertifikat SMK3 (PP 50/2012)",
    desc: "Sertifikat Sistem Manajemen K3 Tingkat Lanjutan (Lulus 166 Kriteria)",
    fileSize: "3.2 MB • Format PDF",
  },
  {
    title: "Laporan Statistik Kecelakaan (3 Tahun)",
    desc: "Rekapitulasi Jam Kerja Selamat, LTIFR, dan Riwayat Nihil Fatality",
    fileSize: "1.8 MB • Format PDF",
  },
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
  const [showDocModal, setShowDocModal] = useState(false);
  const [showTemuanModal, setShowTemuanModal] = useState(false);
  const [activeDocIndex, setActiveDocIndex] = useState(0);
  const [downloadToast, setDownloadToast] = useState(false);

  const handleDownloadCert = () => {
    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 3000);
  };

  const currentDoc = previewDocItems[activeDocIndex];

  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5 pb-16">
      {/* Toast Download Sertifikat */}
      {downloadToast && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2 bg-slate-900 text-white text-xs px-4 py-2.5 rounded-lg shadow-xl animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Sertifikat Kualifikasi CSMS (#CSMS-CERT-2025-098) berhasil diunduh.</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* BAGIAN ATAS: SKOR AKHIR & PENILAIAN AUDITOR LAPANGAN (TANPA AI) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Kartu 1: Skor Akhir / Skor Keseluruhan */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
              Skor Akhir Kualifikasi
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl lg:text-5xl font-black text-emerald-600">
                80
              </span>
              <span className="text-xl font-bold text-slate-400">/100</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-emerald-700">
                Lulus — Sangat Layak
              </span>
            </div>
          </div>
          <CircleProgress pct={80} color="#10b981" size={82} />
        </div>

        {/* Kartu 2: Penilaian Auditor Lapangan */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  Penilaian Auditor Lapangan
                </span>
              </div>
              <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                Terverifikasi
              </span>
            </div>

            <p className="text-2xl font-bold text-slate-800 mt-2">
              80 <span className="text-xs font-normal text-slate-500">Nilai Evaluasi Lapangan</span>
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Auditor: <span className="font-semibold text-slate-800">Hendra Wijaya, S.T.</span> (HS Specialist)
            </p>
          </div>

          <p className="text-[10px] text-slate-400 mt-3 pt-2 border-t border-slate-100 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Diverifikasi pada 25 Mei 2025, 11:30 WIB</span>
          </p>
        </div>

        {/* Kartu 3: Status Sertifikat CSMS & Masa Berlaku */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  Sertifikat CSMS
                </span>
              </div>
              <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                Aktif
              </span>
            </div>

            <p className="text-xs font-mono font-bold text-blue-600 mt-2">
              #CSMS-CERT-2025-098
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Masa Berlaku: <span className="font-semibold text-slate-700">25 Mei 2025 — 25 Mei 2027</span>
            </p>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleDownloadCert}
              className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 py-1.5 rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" />
              <span>Unduh Sertifikat Kualifikasi</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar Skor Keseluruhan */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-5 py-4 flex items-center gap-4">
        <span className="text-xs text-slate-600 font-semibold w-32 flex-shrink-0">
          Skor Keseluruhan
        </span>
        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-700"
            style={{ width: "80%" }}
          />
        </div>
        <span className="text-sm font-bold text-emerald-700 w-12 text-right flex-shrink-0">
          80%
        </span>
      </div>

      {/* ========================================================================= */}
      {/* GRID KONTEN: STATUS REKOMENDASI, BUKTI TEMUAN, CATATAN PENTING, KRITERIA */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 flex flex-col gap-4">
          {/* Status & Rekomendasi */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-800">
                Status & Rekomendasi
              </h2>
              <span className="flex items-center gap-1.5 text-xs font-semibold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                ✓ Lulus — Memenuhi Syarat K3LL
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mb-1">
              Rekomendasi Tim Auditor Lapangan
            </p>
            <p className="text-xs text-slate-700 italic leading-relaxed mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
              "Kontraktor memenuhi standar keselamatan kerja dan kepatuhan administratif lingkungan kerja migas. Disarankan untuk segera menindaklanjuti aspek peningkatan pelatihan berkala bagi pekerja lapangan baru sebelum penugasan."
            </p>
            <div className="flex flex-wrap gap-6 text-xs">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">
                  Tanggal Penilaian
                </p>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">
                  25 Mei 2025
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">
                  Auditor Evaluasi
                </p>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">
                  Tim Evaluasi CSMS Lapangan K3LL
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">
                  Hasil Akhir
                </p>
                <p className="text-xs font-semibold text-emerald-600 mt-0.5">
                  Dinyatakan Memenuhi Kualifikasi
                </p>
              </div>
            </div>
          </div>

          {/* Bukti Temuan / Pratinjau Dokumen */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-800">
                Bukti Temuan Dokumen
              </h2>
              <span className="text-xs text-slate-400">
                Klik untuk melihat berkas
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowDocModal(true)}
              className="w-full border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center gap-2 hover:border-blue-400 hover:bg-blue-50/20 transition-all group cursor-pointer text-center"
            >
              <FileText className="w-8 h-8 text-slate-400 group-hover:text-blue-600 transition-colors" />
              <p className="text-xs font-bold text-slate-700 group-hover:text-blue-600">
                Pratinjau Dokumen: {currentDoc.title}
              </p>
              <p className="text-[11px] text-slate-500">
                {currentDoc.desc}
              </p>
            </button>
          </div>

          {/* Temuan & Catatan Penting (DENGAN TOMBOL SELENGKAPNYA BERFUNGSI) */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h2 className="text-sm font-bold text-slate-800">
                  Temuan & Catatan Penting
                </h2>
              </div>
              <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-semibold border border-amber-200">
                {daftarTemuanLengkap.length} Catatan Evaluasi
              </span>
            </div>

            {/* List 3 temuan pertama sebagai ringkasan */}
            <ul className="flex flex-col gap-2.5 mb-3">
              {daftarTemuanLengkap.slice(0, 3).map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100"
                >
                  <span className="text-amber-500 font-bold mt-0.5">•</span>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800">{item.temuan}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Rekomendasi: {item.rekomendasi}
                    </p>
                  </div>
                  <span
                    className={`text-[9px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${item.urgensiColor}`}
                  >
                    {item.urgensi}
                  </span>
                </li>
              ))}
            </ul>

            {/* Tombol Selengkapnya -> Berfungsi membuka modal rincian seluruh temuan */}
            <button
              type="button"
              onClick={() => setShowTemuanModal(true)}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-1 transition-colors hover:underline"
            >
              <span>Lihat Selengkapnya ({daftarTemuanLengkap.length} Catatan) →</span>
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Ringkasan Kriteria */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-bold text-slate-800 mb-4">
            Ringkasan Kriteria Penilaian
          </h2>
          <div className="flex flex-col gap-2.5">
            {kriteriaList.map((k) => (
              <div
                key={k.label}
                className="bg-slate-50 rounded-lg p-3 border border-slate-100"
              >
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
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${k.statusColor}`}
                  >
                    {k.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: RINCIAN LENGKAP TEMUAN & CATATAN AUDITOR (SELENGKAPNYA) */}
      {/* ========================================================================= */}
      {showTemuanModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden animate-in zoom-in-95 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Rincian Temuan & Rekomendasi Auditor Lapangan
                  </h3>
                  <p className="text-xs text-slate-500">
                    Daftar evaluasi kepatuhan dan rekomendasi tindak lanjut (CAPA Plan)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTemuanModal(false)}
                className="p-1.5 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3.5">
              {daftarTemuanLengkap.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 hover:border-slate-300 transition-colors shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        {item.aspek}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${item.urgensiColor}`}
                    >
                      {item.urgensi}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800 pl-7">
                    {item.temuan}
                  </p>

                  <div className="pl-7 bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs space-y-1">
                    <p className="text-slate-600 leading-relaxed">
                      <strong className="text-slate-700">Rekomendasi Tindak Lanjut:</strong>{" "}
                      {item.rekomendasi}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
                      <span>Batas Waktu: <strong className="text-slate-700">{item.batasWaktu}</strong></span>
                      <span className="font-semibold text-blue-600">{item.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setShowTemuanModal(false)}
                className="bg-[#121e35] hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2 rounded-lg transition-colors"
              >
                Tutup Rincian
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: PRATINJAU DOKUMEN BUKTI TEMUAN */}
      {/* ========================================================================= */}
      {showDocModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <h3 className="text-xs font-bold text-slate-800">
                  Pratinjau Berkas Kualifikasi ({activeDocIndex + 1} dari {previewDocItems.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDocModal(false)}
                className="p-1.5 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-8 flex flex-col items-center justify-center gap-3 min-h-64 bg-slate-50 m-5 rounded-xl relative border border-slate-200">
              <button
                type="button"
                onClick={() =>
                  setActiveDocIndex((prev) =>
                    prev > 0 ? prev - 1 : previewDocItems.length - 1
                  )
                }
                title="Dokumen Sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white hover:bg-slate-100 rounded-lg shadow-sm border border-slate-200 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-slate-600" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveDocIndex((prev) =>
                    prev < previewDocItems.length - 1 ? prev + 1 : 0
                  )
                }
                title="Dokumen Selanjutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white hover:bg-slate-100 rounded-lg shadow-sm border border-slate-200 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>

              <FileText className="w-16 h-16 text-blue-500 mt-2" />
              <p className="text-sm font-bold text-slate-800 text-center">
                {currentDoc.title}
              </p>
              <p className="text-xs text-slate-500 text-center max-w-md">
                {currentDoc.desc}
              </p>
              <span className="text-[10px] font-mono bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                {currentDoc.fileSize}
              </span>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Gunakan panah kiri/kanan untuk berganti dokumen
              </span>
              <button
                type="button"
                onClick={() => setShowDocModal(false)}
                className="bg-[#121e35] hover:bg-slate-800 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
