import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  ChevronDown,
  Download,
  ExternalLink,
  ShieldCheck,
  Check,
  Copy,
  ArrowRight,
  RefreshCw,
  XCircle,
  HelpCircle,
} from "lucide-react";

const allSubmissionsData = {
  "CSMS-2026-035": {
    id: "CSMS-2026-035",
    namaPerusahaan: "PT Maju Sejahtera",
    tanggalPengajuan: "02 Feb 2026, 14:30 WIB",
    jenisPekerjaan: "Konstruksi Sipil Berat & Fabrikasi",
    lokasiProyek: "Area Kilang Balikpapan (RU V)",
    kategoriRisiko: "Tinggi (High Risk)",
    statusOverall: "Dalam Proses",
    statusBadgeColor: "bg-blue-100 text-blue-700 border-blue-200",
    currentStepIndex: 2, // 1-based: 1=Pengajuan, 2=Verifikasi Dokumen, 3=Penilaian, 4=Keputusan, 5=Selesai
    noteType: "info",
    noteTitle: "Dokumen Dalam Tahap Verifikasi Administratif",
    noteDesc:
      "Seluruh berkas persyaratan telah diterima oleh server portal CSMS. Tim verifikator HSE sedang memeriksa keabsahan legalitas dan kelengkapan dokumen teknis Anda.",
    slaText: "Estimasi selesai verifikasi: 1 - 2 hari kerja (Maks. 05 Feb 2026)",
    ctaText: "Lihat Berkas Yang Diunggah",
    ctaLink: "/unggah-dokumen",
    steps: [
      { number: 1, label: "Pengajuan", status: "done", date: "02 Feb 2026" },
      {
        number: 2,
        label: "Verifikasi Dokumen",
        status: "active",
        date: "Sedang Berjalan",
      },
      { number: 3, label: "Penilaian K3LL", status: "pending", date: "Menunggu" },
      { number: 4, label: "Keputusan", status: "pending", date: "Menunggu" },
      { number: 5, label: "Selesai", status: "pending", date: "Menunggu" },
    ],
    history: [
      {
        no: 1,
        tahapan: "Pengajuan Dibuat & Berkas Diunggah",
        pelaksana: "Kontraktor (Ahmad Budi)",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "02 Feb 2026 14:30 WIB",
        keterangan: "Formulir registrasi dan 12 dokumen persyaratan berhasil diunggah.",
      },
      {
        no: 2,
        tahapan: "Verifikasi Kelengkapan Administratif",
        pelaksana: "Admin Verifikator HSE",
        status: "Sedang Berlangsung",
        statusColor: "bg-blue-100 text-blue-700 animate-pulse",
        tanggal: "03 Feb 2026 09:15 WIB",
        keterangan: "Pemeriksaan keabsahan NIB, IUJK, dan Sertifikat SMK3 sedang diproses.",
      },
      {
        no: 3,
        tahapan: "Penilaian Otomatis AI & Scoring",
        pelaksana: "Sistem Asisten AI CSMS",
        status: "Menunggu",
        statusColor: "bg-slate-100 text-slate-500",
        tanggal: "-",
        keterangan: "Menunggu verifikasi administratif selesai 100%.",
      },
      {
        no: 4,
        tahapan: "Evaluasi Lapangan oleh HS Specialist",
        pelaksana: "HS Specialist K3LL",
        status: "Menunggu",
        statusColor: "bg-slate-100 text-slate-500",
        tanggal: "-",
        keterangan: "Jadwal evaluasi akan ditentukan pasca validasi scoring AI.",
      },
      {
        no: 5,
        tahapan: "Keputusan & Penerbitan Sertifikat CSMS",
        pelaksana: "Komite K3LL Pertamina",
        status: "Menunggu",
        statusColor: "bg-slate-100 text-slate-500",
        tanggal: "-",
        keterangan: "Penerbitan surat kelayakan kualifikasi kerja.",
      },
    ],
  },

  "CSMS-2026-004": {
    id: "CSMS-2026-004",
    namaPerusahaan: "PT Maju Sejahtera",
    tanggalPengajuan: "20 Jan 2026, 10:15 WIB",
    jenisPekerjaan: "Pemeliharaan Mekanikal & Perpipaan",
    lokasiProyek: "Terminal LNG Bontang",
    kategoriRisiko: "Tinggi (High Risk)",
    statusOverall: "Sedang Dinilai",
    statusBadgeColor: "bg-orange-100 text-orange-700 border-orange-200",
    currentStepIndex: 3,
    noteType: "warning",
    noteTitle: "Sedang Dalam Proses Penilaian (AI & HS Specialist)",
    noteDesc:
      "Dokumen administratif dinyatakan lengkap. Analisis AI telah selesai dengan skor sementara 86.4. Saat ini sedang menunggu konfirmasi validasi evaluasi oleh Spesialis K3LL Lapangan.",
    slaText: "Estimasi keputusan hasil: 06 Feb 2026 (1 hari tersisa)",
    ctaText: "Lihat Hasil Penilaian Sementara",
    ctaLink: "/hasil-penilaian",
    steps: [
      { number: 1, label: "Pengajuan", status: "done", date: "20 Jan 2026" },
      {
        number: 2,
        label: "Verifikasi Dokumen",
        status: "done",
        date: "23 Jan 2026",
      },
      {
        number: 3,
        label: "Penilaian K3LL",
        status: "active",
        date: "Sedang Dinilai",
      },
      { number: 4, label: "Keputusan", status: "pending", date: "Menunggu" },
      { number: 5, label: "Selesai", status: "pending", date: "Menunggu" },
    ],
    history: [
      {
        no: 1,
        tahapan: "Pengajuan Dibuat & Berkas Diunggah",
        pelaksana: "Kontraktor (Ahmad Budi)",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "20 Jan 2026 10:15 WIB",
        keterangan: "Pengajuan kualifikasi CSMS terdaftar di sistem.",
      },
      {
        no: 2,
        tahapan: "Verifikasi Dokumen Administratif",
        pelaksana: "Admin Verifikator HSE",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "23 Jan 2026 16:40 WIB",
        keterangan: "Seluruh berkas legal dan K3LL dinyatakan valid dan lengkap.",
      },
      {
        no: 3,
        tahapan: "Penilaian Otomatis AI & Scoring Dokumen",
        pelaksana: "Sistem Asisten AI CSMS",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "24 Jan 2026 11:20 WIB",
        keterangan: "Skor analitik dokumen: 86.4 (Kategori Risiko Tinggi Memenuhi Standar).",
      },
      {
        no: 4,
        tahapan: "Evaluasi Lapangan oleh HS Specialist",
        pelaksana: "Hendra Wijaya (HS Specialist)",
        status: "Sedang Berlangsung",
        statusColor: "bg-orange-100 text-orange-700 animate-pulse",
        tanggal: "28 Jan 2026 09:00 WIB",
        keterangan: "Kunjungan audit verifikasi peralatan dan implementasi APD di area kerja.",
      },
      {
        no: 5,
        tahapan: "Keputusan & Penerbitan Sertifikat CSMS",
        pelaksana: "Komite K3LL Pertamina",
        status: "Menunggu",
        statusColor: "bg-slate-100 text-slate-500",
        tanggal: "-",
        keterangan: "Menunggu laporan final HS Specialist.",
      },
    ],
  },

  "CSMS-2025-098": {
    id: "CSMS-2025-098",
    namaPerusahaan: "PT Maju Sejahtera",
    tanggalPengajuan: "15 Des 2025, 08:30 WIB",
    jenisPekerjaan: "Pemeliharaan Instalasi Listrik",
    lokasiProyek: "Area Kilang Balikpapan",
    kategoriRisiko: "Sedang (Medium Risk)",
    statusOverall: "Disetujui",
    statusBadgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    currentStepIndex: 5,
    noteType: "success",
    noteTitle: "Pengajuan Disetujui — Sertifikat CSMS Telah Diterbitkan",
    noteDesc:
      "Selamat! Pengajuan kualifikasi CSMS Anda telah disetujui dengan Nilai Akhir 88.5 (Kategori Lulus Sangat Baik). Sertifikat CSMS resmi berlaku selama 2 tahun.",
    slaText: "Masa Berlaku Sertifikat: 15 Des 2025 s/d 15 Des 2027",
    ctaText: "Lihat Sertifikat & Hasil Penilaian",
    ctaLink: "/hasil-penilaian",
    steps: [
      { number: 1, label: "Pengajuan", status: "done", date: "15 Des 2025" },
      { number: 2, label: "Verifikasi Dokumen", status: "done", date: "18 Des 2025" },
      { number: 3, label: "Penilaian K3LL", status: "done", date: "22 Des 2025" },
      { number: 4, label: "Keputusan", status: "done", date: "24 Des 2025" },
      { number: 5, label: "Selesai", status: "done", date: "26 Des 2025" },
    ],
    history: [
      {
        no: 1,
        tahapan: "Pengajuan Dibuat & Berkas Diunggah",
        pelaksana: "Kontraktor (Ahmad Budi)",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "15 Des 2025 08:30 WIB",
        keterangan: "Pengajuan resmi terkirim.",
      },
      {
        no: 2,
        tahapan: "Verifikasi Dokumen Administratif",
        pelaksana: "Admin Verifikator HSE",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "18 Des 2025 14:10 WIB",
        keterangan: "Dokumen valid & terverifikasi.",
      },
      {
        no: 3,
        tahapan: "Penilaian K3LL Lapangan & AI",
        pelaksana: "HS Specialist & Sistem AI",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "22 Des 2025 16:00 WIB",
        keterangan: "Skor akhir 88.5 — Memenuhi seluruh ambang batas kualifikasi.",
      },
      {
        no: 4,
        tahapan: "Persetujuan Komite CSMS",
        pelaksana: "Komite Evaluasi K3LL",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "24 Des 2025 11:30 WIB",
        keterangan: "Rekomendasi persetujuan kualifikasi diterbitkan.",
      },
      {
        no: 5,
        tahapan: "Penerbitan Sertifikat CSMS Resmi",
        pelaksana: "Kepala Departemen K3LL",
        status: "Selesai",
        statusColor: "bg-emerald-100 text-emerald-700",
        tanggal: "26 Des 2025 09:00 WIB",
        keterangan: "Sertifikat terbit dengan kode lisensi #CSMS-CERT-2025-098.",
      },
    ],
  },
};

export default function StatusPengajuan() {
  const location = useLocation();
  const navigate = useNavigate();

  // Ambil ID dari location state jika ada, default ke CSMS-2026-035
  const initialId =
    location.state?.submissionId && allSubmissionsData[location.state.submissionId]
      ? location.state.submissionId
      : "CSMS-2026-035";

  const [selectedId, setSelectedId] = useState(initialId);
  const [copied, setCopied] = useState(false);
  const [receiptToast, setReceiptToast] = useState(false);

  const currentData = allSubmissionsData[selectedId] || allSubmissionsData["CSMS-2026-035"];

  const handleCopyId = () => {
    navigator.clipboard?.writeText(currentData.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadReceipt = () => {
    setReceiptToast(true);
    setTimeout(() => setReceiptToast(false), 3000);
  };

  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5 pb-16">
      {/* Toast konfirmasi unduh tanda terima */}
      {receiptToast && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2 bg-slate-900 text-white text-xs px-4 py-2.5 rounded-lg shadow-xl animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Tanda terima pengajuan #{currentData.id} berhasil diunduh (PDF).</span>
        </div>
      )}

      {/* Baris Navigasi & Selector Pengajuan */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <span
            onClick={() => navigate("/")}
            className="hover:text-blue-600 cursor-pointer transition-colors"
          >
            Dasbor
          </span>
          <span>›</span>
          <span className="text-slate-800 font-semibold">Status Pengajuan CSMS</span>
        </div>

        {/* Dropdown Pemilih Nomor Pengajuan */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-600 whitespace-nowrap">
            Pilih Pengajuan:
          </label>
          <div className="relative">
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm cursor-pointer"
            >
              <option value="CSMS-2026-035">CSMS-2026-035 (Verifikasi Dokumen)</option>
              <option value="CSMS-2026-004">CSMS-2026-004 (Sedang Dinilai)</option>
              <option value="CSMS-2025-098">CSMS-2025-098 (Disetujui / Selesai)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Pelacakan Alur Kerja Pengajuan (Progress Stepper 5 Tahap) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 lg:px-8 py-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Pelacakan Alur Kerja Pengajuan CSMS
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Alur sertifikasi terintegrasi dari pengajuan awal hingga keputusan penetapan kualifikasi
            </p>
          </div>
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full border ${currentData.statusBadgeColor}`}
          >
            ● {currentData.statusOverall}
          </span>
        </div>

        <div className="flex items-center overflow-x-auto pb-2 pt-2">
          <div className="flex items-center min-w-[650px] w-full">
            {currentData.steps.map((step, i) => {
              const isDone = step.status === "done";
              const isActive = step.status === "active";

              return (
                <div
                  key={step.number}
                  className="flex items-center flex-1 last:flex-none"
                >
                  <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-sm ${
                        isDone
                          ? "bg-emerald-500 text-white"
                          : isActive
                            ? "bg-[#121e35] text-white ring-4 ring-slate-100"
                            : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : isActive ? (
                        <Clock className="w-4 h-4 animate-spin text-emerald-400" />
                      ) : (
                        step.number
                      )}
                    </div>
                    <div className="text-center">
                      <span
                        className={`text-xs block font-semibold whitespace-nowrap ${
                          isActive
                            ? "text-blue-600 font-bold"
                            : isDone
                              ? "text-emerald-700"
                              : "text-slate-400"
                        }`}
                      >
                        {step.label}
                      </span>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap block">
                        {step.date}
                      </span>
                    </div>
                  </div>
                  {i < currentData.steps.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 mb-8 transition-colors ${
                        isDone
                          ? "bg-emerald-400"
                          : isActive
                            ? "border-t-2 border-dashed border-blue-400"
                            : "border-t-2 border-dashed border-slate-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid 2 Kolom: Detail Pengajuan & Kotak Informasi / Catatan Terkini */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Kolom Kiri: Detail Pengajuan */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-800">
                  Rincian Data Pengajuan
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-blue-600 font-mono bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                  {currentData.id}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  title="Salin Nomor Pengajuan"
                  className="p-1 rounded hover:bg-slate-100 text-slate-500 transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-4 text-xs">
              <div>
                <dt className="text-slate-400 text-[11px]">Nama Perusahaan</dt>
                <dd className="font-semibold text-slate-800 mt-0.5">
                  {currentData.namaPerusahaan}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400 text-[11px]">Waktu Pengajuan Masuk</dt>
                <dd className="font-semibold text-slate-800 mt-0.5">
                  {currentData.tanggalPengajuan}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400 text-[11px]">Jenis Pekerjaan</dt>
                <dd className="font-semibold text-slate-800 mt-0.5">
                  {currentData.jenisPekerjaan}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400 text-[11px]">Lokasi Proyek Kerja</dt>
                <dd className="font-semibold text-slate-800 mt-0.5">
                  {currentData.lokasiProyek}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400 text-[11px]">Tingkat Risiko Pekerjaan</dt>
                <dd className="font-semibold text-slate-800 mt-0.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                  <span>{currentData.kategoriRisiko}</span>
                </dd>
              </div>
              <div>
                <dt className="text-slate-400 text-[11px]">Tahapan Saat Ini</dt>
                <dd className="font-semibold text-blue-700 mt-0.5">
                  Tahap {currentData.currentStepIndex}: {currentData.steps[currentData.currentStepIndex - 1]?.label}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleDownloadReceipt}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Unduh Tanda Terima (PDF)</span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/pengajuan-csms")}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline"
            >
              Lihat Semua Pengajuan →
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Kotak Catatan / Status Update Terkini */}
        <div
          className={`lg:col-span-2 rounded-xl border p-5 flex flex-col justify-between shadow-sm ${
            currentData.noteType === "success"
              ? "bg-emerald-50/40 border-emerald-200"
              : currentData.noteType === "warning"
                ? "bg-amber-50/50 border-amber-200"
                : "bg-blue-50/50 border-blue-200"
          }`}
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              {currentData.noteType === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              ) : currentData.noteType === "warning" ? (
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              ) : (
                <Clock className="w-5 h-5 text-blue-600" />
              )}
              <h3 className="text-sm font-bold text-slate-800">
                Pemberitahuan & Instruksi
              </h3>
            </div>

            <div className="bg-white/80 rounded-xl p-4 border border-slate-100/80 space-y-2.5">
              <h4 className="text-xs font-bold text-slate-800">
                {currentData.noteTitle}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {currentData.noteDesc}
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-medium">{currentData.slaText}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2">
            <button
              type="button"
              onClick={() => navigate(currentData.ctaLink)}
              className="w-full flex items-center justify-center gap-1.5 bg-[#121e35] hover:bg-slate-800 text-white text-xs font-semibold py-2.5 rounded-lg transition-colors shadow-sm"
            >
              <span>{currentData.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabel Riwayat Status Pengajuan (Audit Trail / Activity Log) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Riwayat Kronologis & Log Evaluasi Pengajuan
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Catatan transparansi setiap tahapan yang diproses oleh sistem maupun tim penilai HSE
            </p>
          </div>
          <span className="text-xs text-slate-400">
            Terakhir diperbarui: Hari ini
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[650px]">
            <thead>
              <tr className="text-slate-500 border-b border-slate-200 bg-slate-50">
                <th className="text-left py-2.5 px-3 font-semibold w-12">No</th>
                <th className="text-left py-2.5 px-3 font-semibold">Tahapan Alur</th>
                <th className="text-left py-2.5 px-3 font-semibold">Petugas / Sistem</th>
                <th className="text-left py-2.5 px-3 font-semibold">Status</th>
                <th className="text-left py-2.5 px-3 font-semibold">Tanggal & Waktu</th>
                <th className="text-left py-2.5 px-3 font-semibold">Keterangan Evaluasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentData.history.map((row) => (
                <tr
                  key={row.no}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3 px-3 text-slate-400 font-mono">{row.no}</td>
                  <td className="py-3 px-3 text-slate-800 font-semibold">
                    {row.tahapan}
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                      {row.pelaksana}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${row.statusColor}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                    {row.tanggal}
                  </td>
                  <td className="py-3 px-3 text-slate-600 leading-relaxed">
                    {row.keterangan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
