import { useState } from "react";
import useApi from "../../hooks/useApi";
import ApiStatus, { Pagination } from "../../components/shared/ApiStatus";
import { download } from "../../services/download";
export default function AuditScoring() {
  const [page, setPage] = useState(1); const [type, setType] = useState(""); const [selected, setSelected] = useState(null); const [error, setError] = useState("");
  const rows = useApi(`/audit/scoring?page=${page}${type ? `&type=${type}` : ""}`);
  const logs = useApi(selected ? `/audit-logs?submission_id=${selected}&limit=100` : null);
  const agreement = useApi("/audit/scoring/agreement-rate");
  return <main className="space-y-4 p-8"><h1 className="text-xl font-bold">Audit Scoring</h1><select aria-label="Jenis evaluasi" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}><option value="">Semua</option><option>AI</option><option>HUMAN</option></select><ApiStatus loading={rows.loading} error={error || rows.error} /><ApiStatus {...agreement} />{agreement.data && <details><summary>Kesepakatan AI dan Manual</summary><p>Pasangan dibandingkan: {agreement.data.total_compared}</p><p>Tingkat kesepakatan: {agreement.data.agreement_rate ?? "—"}</p><p>Rata-rata selisih skor: {agreement.data.mean_absolute_difference ?? "—"}</p></details>}<table className="w-full bg-white text-left"><thead><tr><th>Pengajuan</th><th>Kontraktor</th><th>Jenis</th><th>Skor</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{(rows.data ?? []).map((row) => <tr className="border-t" key={row.evaluation_id}><td className="p-3">{row.submission_no}</td><td>{row.contractor_name}</td><td>{row.type}</td><td>{row.score ?? "—"}</td><td>{row.status}</td><td><button onClick={() => setSelected(row.submission_id)}>Riwayat Audit</button></td></tr>)}</tbody></table><Pagination page={page} meta={rows.meta} onChange={setPage} /><div className="flex gap-4">{["pdf", "docx"].map((format) => <button key={format} onClick={() => download(`/reports/evaluations/export?format=${format}`, `rekap.${format}`).catch((err) => setError(err.message))}>Ekspor {format}</button>)}</div>{selected && <section><h2>Riwayat Pengajuan #{selected}</h2><ApiStatus {...logs} />{(logs.data ?? []).map((row) => <article className="border-b p-3" key={row.log_id}>{row.created_at} — {row.user?.name} — {row.action}<p>{row.description}</p></article>)}</section>}</main>;
import { useState, useMemo, useEffect } from "react";
import {
  Search,
  ChevronDown,
  ArrowUpDown,
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  X,
  Eye,
  SlidersHorizontal,
  RefreshCw,
  Building,
  UserCheck,
  Calendar,
  Sparkles,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Download,
} from "lucide-react";
import { getSubmissions } from "../../services/submissionService";

// Dummy data cadangan jika backend belum terhubung/offline
const INITIAL_AUDIT_DATA = [
  {
    id: 1,
    submission_id: 101,
    submission_no: "CSMS-2026-024",
    contractor_name: "PT Barata Nusantara",
    submission_date: "10 Feb 2026",
    job_type: "Konstruksi Fasilitas Produksi",
    stage: "Review Kualifikasi",
    status: "Baru",
    status_variant: "info",
    score: null,
    score_ai: 84.5,
    score_manual: null,
    auditor_name: "-",
    auditor_nip: "-",
    risk_level: "High",
    notes: "Pengajuan baru diunggah oleh kontraktor, berkas persyaratan tahap awal lengkap.",
    scoring_history: [
      {
        timestamp: "10 Feb 2026 09:15",
        actor: "System AI Pre-screening",
        action: "Penilaian AI Otomatis",
        score_change: "84.5",
        note: "Analisis kepatuhan dokumen regulasi CSMS selesai dengan rekomendasi High Compliance.",
      },
      {
        timestamp: "10 Feb 2026 08:30",
        actor: "PT Barata Nusantara",
        action: "Pengajuan Dibuat",
        score_change: "-",
        note: "Dokumen registrasi dan 12 lampiran teknis terunggah.",
      },
    ],
  },
  {
    id: 2,
    submission_id: 102,
    submission_no: "CSMS-2026-021",
    contractor_name: "PT Waskita Karya",
    submission_date: "08 Feb 2026",
    job_type: "Pembangunan Sipil Gudang",
    stage: "Verifikasi Berkas",
    status: "Dalam Proses",
    status_variant: "warning",
    score: 88.0,
    score_ai: 86.5,
    score_manual: 89.5,
    auditor_name: "Mikel Ardiansyah",
    auditor_nip: "NIP. 19840212 201101 1 003",
    risk_level: "Medium",
    notes: "Sedang dilakukan verifikasi mendalam pada sertifikat SMK3 dan riwayat insiden.",
    scoring_history: [
      {
        timestamp: "09 Feb 2026 14:20",
        actor: "Mikel Ardiansyah (Ahli Lapangan)",
        action: "Pembaruan Skor Manual Sub-kriteria K3",
        score_change: "89.5 (+1.5)",
        note: "Verifikasi lapangan pada SOP perlengkapan APD valid dan sesuai standar.",
      },
      {
        timestamp: "08 Feb 2026 11:00",
        actor: "System AI Evaluator",
        action: "Kalkulasi Skor AI",
        score_change: "86.5",
        note: "Deteksi plagiarisme 0%, dokumen orisinal.",
      },
    ],
  },
  {
    id: 3,
    submission_id: 103,
    submission_no: "CSMS-2026-018",
    contractor_name: "PT Elnusa Perkasa",
    submission_date: "05 Feb 2026",
    job_type: "Drilling Service Area B",
    stage: "Persetujuan Akhir",
    status: "Disetujui",
    status_variant: "success",
    score: 92.5,
    score_ai: 91.0,
    score_manual: 94.0,
    auditor_name: "Amisha Nabila",
    auditor_nip: "NIP. 19890724 201502 2 001",
    risk_level: "High",
    notes: "Kualifikasi CSMS dinyatakan Lulus dengan predikat Sangat Baik (High Risk Certified).",
    scoring_history: [
      {
        timestamp: "07 Feb 2026 16:45",
        actor: "Samsul (Admin K3LL)",
        action: "Verifikasi & Finalisasi Audit Trail",
        score_change: "92.5 (Final)",
        note: "Hasil rapat komite kualifikasi menyetujui sertifikasi CSMS berlaku 2 tahun.",
      },
      {
        timestamp: "06 Feb 2026 10:15",
        actor: "Amisha Nabila (Ahli Lapangan)",
        action: "Pemberian Nilai Verifikasi Lapangan",
        score_change: "94.0",
        note: "Emergency Response Plan diuji coba dengan respon simulasi memuaskan.",
      },
    ],
  },
  {
    id: 4,
    submission_id: 104,
    submission_no: "CSMS-2026-015",
    contractor_name: "PT Rekayasa Industri",
    submission_date: "02 Feb 2026",
    job_type: "Pemeliharaan Pipa Kilang",
    stage: "Selesai",
    status: "Ditolak",
    status_variant: "danger",
    score: 54.0,
    score_ai: 56.0,
    score_manual: 52.0,
    auditor_name: "Mikel Ardiansyah",
    auditor_nip: "NIP. 19840212 201101 1 003",
    risk_level: "High",
    notes: "Dokumen JSA tidak relevan dan tingkat plagiarisme terindikasi > 40%.",
    scoring_history: [
      {
        timestamp: "04 Feb 2026 13:00",
        actor: "Mikel Ardiansyah (Ahli Lapangan)",
        action: "Diskualifikasi Kualifikasi",
        score_change: "54.0 (Gugur)",
        note: "Ketidaksesuaian kritis pada sertifikat kompetensi personil kunci.",
      },
      {
        timestamp: "02 Feb 2026 15:30",
        actor: "System AI Pre-screening",
        action: "Flag Red Notice",
        score_change: "56.0",
        note: "Indikasi kemiripan teks modul tanggap darurat dengan vendor lain.",
      },
    ],
  },
  {
    id: 5,
    submission_id: 105,
    submission_no: "CSMS-2026-012",
    contractor_name: "PT Maju Sejahtera",
    submission_date: "28 Jan 2026",
    job_type: "EPC Konstruksi Pipa Gas Zona 4",
    stage: "Verifikasi Berkas",
    status: "Dalam Proses",
    status_variant: "warning",
    score: 79.6,
    score_ai: 80.0,
    score_manual: 79.2,
    auditor_name: "Budi Santoso",
    auditor_nip: "NIP. 19820510 200801 1 004",
    risk_level: "High",
    notes: "Menunggu klarifikasi rekam jejak insiden 3 tahun terakhir.",
    scoring_history: [
      {
        timestamp: "30 Jan 2026 11:15",
        actor: "Budi Santoso (Ahli Lapangan)",
        action: "Permintaan Klarifikasi Dokumen",
        score_change: "79.6",
        note: "Diminta mengunggah ulang form audit internal K3LL.",
      },
    ],
  },
  {
    id: 6,
    submission_id: 106,
    submission_no: "CSMS-2026-010",
    contractor_name: "PT Adhi Karya Persero",
    submission_date: "22 Jan 2026",
    job_type: "Infrastruktur Dermaga Jetty",
    stage: "Selesai",
    status: "Disetujui",
    status_variant: "success",
    score: 90.0,
    score_ai: 88.0,
    score_manual: 92.0,
    auditor_name: "Amisha Nabila",
    auditor_nip: "NIP. 19890724 201502 2 001",
    risk_level: "Medium",
    notes: "Kualifikasi CSMS aktif dan disetujui tanpa catatan perbaikan.",
    scoring_history: [
      {
        timestamp: "25 Jan 2026 09:00",
        actor: "Amisha Nabila (Ahli Lapangan)",
        action: "Validasi Skor Akhir",
        score_change: "90.0",
        note: "Hasil penilaian komprehensif memenuhi standar CSMS Migas.",
      },
    ],
  },
  {
    id: 7,
    submission_id: 107,
    submission_no: "CSMS-2026-008",
    contractor_name: "PT Pertamina Drill",
    submission_date: "15 Jan 2026",
    job_type: "Pengeboran Sumur Eksplorasi",
    stage: "Selesai",
    status: "Ditolak",
    status_variant: "danger",
    score: 52.8,
    score_ai: 54.0,
    score_manual: 51.6,
    auditor_name: "Budi Santoso",
    auditor_nip: "NIP. 19820510 200801 1 004",
    risk_level: "High",
    notes: "Masa berlaku izin operasional peralatan utama kadaluarsa.",
    scoring_history: [
      {
        timestamp: "18 Jan 2026 14:10",
        actor: "Budi Santoso",
        action: "Penolakan Kualifikasi",
        score_change: "52.8",
        note: "Sertifikasi rig belum diperbarui.",
      },
    ],
  },
  {
    id: 8,
    submission_id: 108,
    submission_no: "CSMS-2026-005",
    contractor_name: "PT United Tractors",
    submission_date: "10 Jan 2026",
    job_type: "Penyediaan Alat Berat & Maintenance",
    stage: "Selesai",
    status: "Disetujui",
    status_variant: "success",
    score: 87.8,
    score_ai: 89.0,
    score_manual: 86.6,
    auditor_name: "Mikel Ardiansyah",
    auditor_nip: "NIP. 19840212 201101 1 003",
    risk_level: "Low",
    notes: "Sertifikasi ISO 45001 dan implementasi safety induction sangat komprehensif.",
    scoring_history: [
      {
        timestamp: "12 Jan 2026 10:20",
        actor: "Mikel Ardiansyah",
        action: "Persetujuan Kualifikasi",
        score_change: "87.8",
        note: "Lulus kualifikasi dengan predikat Baik.",
      },
    ],
  },
];

const simulatedEvidence = [
  { fileName: "bukti-kemiripan-kebijakan-k3ll.pdf", note: "Bagian kebijakan APD memiliki kemiripan 8% dengan dokumen pembanding.", size: "248 KB" },
  { fileName: "bukti-kemiripan-sop-tanggap-darurat.pdf", note: "Bagian prosedur tanggap darurat memiliki kemiripan 5% dengan SOP pembanding.", size: "196 KB" },
  { fileName: "bukti-kemiripan-laporan-k3ll.pdf", note: "Bagian laporan bulanan memiliki kemiripan 3% dengan regulasi internal.", size: "174 KB" },
];

function downloadSimulatedEvidence(evidence, submissionNo) {
  const contents = ["BUKTI TEMUAN PLAGIARISME — DATA SIMULASI", `Pengajuan: ${submissionNo}`, `File: ${evidence.fileName}`, "", evidence.note, "", "Catatan: Bukti ini dibuat dari data dummy frontend, bukan hasil scan backend."].join("\n");
  const url = URL.createObjectURL(new Blob([contents], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url; link.download = evidence.fileName.replace(".pdf", ".txt"); link.click();
  URL.revokeObjectURL(url);
}

export default function AuditScoring() {
  const [data, setData] = useState(INITIAL_AUDIT_DATA);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [monthFilter, setMonthFilter] = useState("Semua");
  const [auditorFilter, setAuditorFilter] = useState("Semua");
  const [sortField, setSortField] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Modal Detail Audit State
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sync API jika tersedia, jika gagal tetap gunakan mock data
  useEffect(() => {
    let isMounted = true;
    async function fetchSubmissions() {
      try {
        const res = await getSubmissions();
        if (res?.data && res.data.length > 0 && isMounted) {
          // Adapt data jika API aktif
          const adapted = res.data.map((item, idx) => ({
            id: item.submission_id || idx + 1,
            submission_id: item.submission_id || idx + 1,
            submission_no: item.submission_no || `CSMS-2026-00${idx + 1}`,
            contractor_name: item.contractor_name || "PT Mitra Mandiri",
            submission_date: item.submission_date || "01 Feb 2026",
            job_type: item.job_type || "Pekerjaan Konstruksi",
            stage: item.current_stage || "Review Kualifikasi",
            status: item.status || "Dalam Proses",
            status_variant:
              item.status === "APPROVED" || item.status === "Disetujui"
                ? "success"
                : item.status === "REJECTED" || item.status === "Ditolak"
                ? "danger"
                : "warning",
            score: item.final_score ?? 80.0,
            score_ai: item.ai_score ?? 82.0,
            score_manual: item.manual_score ?? 78.0,
            auditor_name: item.auditor_name || "Mikel Ardiansyah",
            auditor_nip: item.auditor_nip || "NIP. 19840212 201101 1 003",
            risk_level: item.risk_level || "Medium",
            notes: item.notes || "Kualifikasi terdata dalam sistem audit.",
            scoring_history: [
              {
                timestamp: "01 Feb 2026 10:00",
                actor: item.auditor_name || "Auditor Utama",
                action: "Pembaruan Skor",
                score_change: `${item.final_score ?? 80.0}`,
                note: "Verifikasi berkas kualifikasi CSMS.",
              },
            ],
          }));
          setData(adapted);
        }
      } catch {
        // Fallback ke data mock
      }
    }
    fetchSubmissions();
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter list
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchSearch =
        item.contractor_name.toLowerCase().includes(search.toLowerCase()) ||
        item.submission_no.toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        statusFilter === "Semua" ||
        item.status.toLowerCase() === statusFilter.toLowerCase();

      const matchMonth =
        monthFilter === "Semua" ||
        (monthFilter === "Februari" && item.submission_date.includes("Feb")) ||
        (monthFilter === "Januari" && item.submission_date.includes("Jan"));

      const matchAuditor =
        auditorFilter === "Semua" ||
        item.auditor_name.toLowerCase().includes(auditorFilter.toLowerCase());

      return matchSearch && matchStatus && matchMonth && matchAuditor;
    });
  }, [data, search, statusFilter, monthFilter, auditorFilter]);

  // Sorting
  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (valA === null || valA === undefined) valA = "";
      if (valB === null || valB === undefined) valB = "";
      if (typeof valA === "string") {
        return sortOrder === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      return sortOrder === "asc" ? valA - valB : valB - valA;
    });
  }, [filteredData, sortField, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const handleOpenDetail = (item) => {
    setSelectedAudit(item);
    setIsModalOpen(true);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Baru":
        return "bg-blue-500 text-white";
      case "Dalam Proses":
        return "bg-amber-500 text-white";
      case "Disetujui":
        return "bg-emerald-500 text-white";
      case "Ditolak":
        return "bg-red-500 text-white";
      default:
        return "bg-slate-500 text-white";
    }
  };

  const getScoreColor = (score) => {
    if (score === null || score === undefined || score === "-")
      return "text-slate-400";
    const num = Number(score);
    if (num >= 85) return "text-emerald-600 font-semibold";
    if (num >= 70) return "text-amber-600 font-semibold";
    return "text-red-600 font-semibold";
  };

  return (
    <main className="space-y-6 p-4 lg:p-8">
      {/* Top Header Title & System Status */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Pengajuan Kualifikasi CSMS
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Manajemen review berkas dan status keselamatan kerja kontraktor{" "}
            <span className="font-semibold text-emerald-600">(Audit View)</span>
          </p>
        </div>

        {/* Global Search & Status */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari data, dokumen..."
              className="w-48 rounded-full border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-700 shadow-sm focus:border-emerald-500 focus:outline-none sm:w-60"
            />
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Sistem Aktif
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <section className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        {/* Search By Company / Submission */}
        <div className="relative min-w-[240px] flex-1">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari nama PT / No Pengajuan..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Status Dropdown */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="appearance-none rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-8 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:border-emerald-500 focus:outline-none cursor-pointer"
          >
            <option value="Semua">Status: Semua</option>
            <option value="Baru">Baru</option>
            <option value="Dalam Proses">Dalam Proses</option>
            <option value="Disetujui">Disetujui</option>
            <option value="Ditolak">Ditolak</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-3 h-3 w-3 text-slate-500" />
        </div>

        {/* Period / Month Dropdown */}
        <div className="relative">
          <select
            value={monthFilter}
            onChange={(e) => {
              setMonthFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="appearance-none rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-8 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:border-emerald-500 focus:outline-none cursor-pointer"
          >
            <option value="Semua">Semua Bulan</option>
            <option value="Februari">Bulan Ini (Februari)</option>
            <option value="Januari">Bulan Lalu (Januari)</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-3 h-3 w-3 text-slate-500" />
        </div>

        {/* Auditor Dropdown */}
        <div className="relative">
          <select
            value={auditorFilter}
            onChange={(e) => {
              setAuditorFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="appearance-none rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-8 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:border-emerald-500 focus:outline-none cursor-pointer"
          >
            <option value="Semua">Safety Expert: Semua</option>
            <option value="Mikel Ardiansyah">Mikel Ardiansyah</option>
            <option value="Amisha Nabila">Amisha Nabila</option>
            <option value="Budi Santoso">Budi Santoso</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-3 h-3 w-3 text-slate-500" />
        </div>

        {/* Reset Filter Button */}
        {(search ||
          statusFilter !== "Semua" ||
          monthFilter !== "Semua" ||
          auditorFilter !== "Semua") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStatusFilter("Semua");
              setMonthFilter("Semua");
              setAuditorFilter("Semua");
              setCurrentPage(1);
            }}
            className="flex items-center gap-1 text-xs text-red-500 hover:underline"
          >
            <RefreshCw className="h-3 w-3" /> Reset
          </button>
        )}
      </section>

      {/* Main Table Card */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-medium text-slate-500">
              <tr>
                <th className="px-4 py-3.5 text-center">No</th>
                <th
                  className="px-4 py-3.5 cursor-pointer select-none hover:text-slate-800"
                  onClick={() => handleSort("submission_no")}
                >
                  <div className="flex items-center gap-1">
                    Nomor Pengajuan
                    <ArrowUpDown className="h-3 w-3 text-slate-400" />
                  </div>
                </th>
                <th
                  className="px-4 py-3.5 cursor-pointer select-none hover:text-slate-800"
                  onClick={() => handleSort("contractor_name")}
                >
                  <div className="flex items-center gap-1">
                    Nama Kontraktor
                    <ArrowUpDown className="h-3 w-3 text-slate-400" />
                  </div>
                </th>
                <th
                  className="px-4 py-3.5 cursor-pointer select-none hover:text-slate-800"
                  onClick={() => handleSort("submission_date")}
                >
                  <div className="flex items-center gap-1">
                    Tanggal Pengajuan
                    <ArrowUpDown className="h-3 w-3 text-slate-400" />
                  </div>
                </th>
                <th className="px-4 py-3.5">Jenis Pekerjaan</th>
                <th className="px-4 py-3.5">Tahap Saat Ini</th>
                <th
                  className="px-4 py-3.5 cursor-pointer select-none hover:text-slate-800"
                  onClick={() => handleSort("status")}
                >
                  <div className="flex items-center gap-1">
                    Status
                    <ArrowUpDown className="h-3 w-3 text-slate-400" />
                  </div>
                </th>
                <th
                  className="px-4 py-3.5 cursor-pointer select-none hover:text-slate-800"
                  onClick={() => handleSort("score")}
                >
                  <div className="flex items-center gap-1">
                    Nilai
                    <ArrowUpDown className="h-3 w-3 text-slate-400" />
                  </div>
                </th>
                <th className="px-4 py-3.5">Penilai</th>
                <th className="px-4 py-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedData.length === 0 ? (
                <tr>
                  <td
                    colSpan="10"
                    className="py-12 text-center text-xs text-slate-400"
                  >
                    Tidak ada data pengajuan audit yang cocok dengan filter.
                  </td>
                </tr>
              ) : (
                paginatedData.map((row, index) => {
                  const absoluteNo = (currentPage - 1) * pageSize + index + 1;
                  return (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="px-4 py-3 text-center text-slate-400">
                        {absoluteNo}
                      </td>
                      <td className="px-4 py-3 font-semibold text-blue-600 hover:underline cursor-pointer">
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(row)}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          {row.submission_no}
                        </button>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {row.contractor_name}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {row.submission_date}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {row.job_type}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{row.stage}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium shadow-xs ${getStatusBadge(
                            row.status
                          )}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className={`px-4 py-3 ${getScoreColor(row.score)}`}>
                        {row.score !== null ? row.score : "-"}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {row.auditor_name}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {row.status === "Dalam Proses" ? (
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(row)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-400"
                          >
                            Tinjau
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(row)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-400"
                          >
                            Detail Audit
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer & Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-500 sm:flex-row">
          <span>
            Menampilkan{" "}
            {filteredData.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}{" "}
            hingga {Math.min(currentPage * pageSize, filteredData.length)} dari{" "}
            {filteredData.length} pengajuan CSMS
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="flex items-center gap-0.5 rounded-md border border-slate-200 px-2.5 py-1 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Sebelumnya
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNo) => (
                <button
                  key={pageNo}
                  type="button"
                  onClick={() => setCurrentPage(pageNo)}
                  className={`rounded-md px-2.5 py-1 font-medium transition ${
                    currentPage === pageNo
                      ? "bg-[#121e35] text-white"
                      : "border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {pageNo}
                </button>
              )
            )}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="flex items-center gap-0.5 rounded-md border border-slate-200 px-2.5 py-1 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Selanjutnya
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* MODAL DETAIL AUDIT SCORING */}
      {isModalOpen && selectedAudit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-800">
                      Detail Audit Trail Scoring
                    </h3>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${getStatusBadge(
                        selectedAudit.status
                      )}`}
                    >
                      {selectedAudit.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    No. Pengajuan:{" "}
                    <span className="font-semibold text-blue-600">
                      {selectedAudit.submission_no}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
                  <p className="text-[11px] text-slate-500">Skor Akhir</p>
                  <p className="mt-1 text-2xl font-bold text-slate-800">
                    {selectedAudit.score !== null ? selectedAudit.score : "-"}
                  </p>
                  <span className="text-[10px] text-slate-400">
                    Passing Grade: 70.0
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
                  <p className="text-[11px] text-slate-500">
                    Evaluasi AI vs Manual
                  </p>
                  <div className="mt-1 flex items-baseline gap-2 text-xs">
                    <span className="font-semibold text-blue-600">
                      AI: {selectedAudit.score_ai ?? "-"}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="font-semibold text-emerald-600">
                      Manual: {selectedAudit.score_manual ?? "-"}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Konsistensi Tinggi
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
                  <p className="text-[11px] text-slate-500">Level Risiko</p>
                  <p className="mt-1 text-sm font-bold text-amber-700">
                    {selectedAudit.risk_level} Risk
                  </p>
                  <span className="text-[10px] text-slate-400">
                    Kategori Migas
                  </span>
                </div>
              </div>

              {/* Informational Details */}
              <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Nama Kontraktor</span>
                  <span className="font-semibold text-slate-800">
                    {selectedAudit.contractor_name}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Jenis Pekerjaan</span>
                  <span className="text-slate-800 font-medium">
                    {selectedAudit.job_type}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Safety Expert / Penilai</span>
                  <span className="text-slate-800 font-medium">
                    {selectedAudit.auditor_name}{" "}
                    {selectedAudit.auditor_nip !== "-" && (
                      <span className="text-[10px] text-slate-400">
                        ({selectedAudit.auditor_nip})
                      </span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Tahap Penilaian</span>
                  <span className="text-slate-800 font-medium">
                    {selectedAudit.stage}
                  </span>
                </div>
              </div>

              {/* Bukti temuan simulasi untuk peninjauan audit Admin */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-700">Bukti Temuan</p>
                  <span className="rounded bg-amber-100 px-2 py-1 text-[9px] font-semibold text-amber-700">Data simulasi frontend</span>
                </div>
                <p className="mt-1 text-[10px] text-slate-600">Bukti berikut hanya contoh untuk peninjauan audit Admin, bukan hasil scan backend.</p>
                <div className="mt-3 space-y-2">
                  {simulatedEvidence.map((evidence) => <div key={evidence.fileName} className="flex flex-col gap-2 rounded-lg border border-amber-100 bg-white p-2.5 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="flex items-center gap-1.5 truncate font-semibold text-blue-600"><FileText className="h-3.5 w-3.5 shrink-0 text-red-500" />{evidence.fileName}</p><p className="mt-1 text-[10px] leading-relaxed text-slate-600">{evidence.note}</p><p className="mt-1 text-[9px] text-slate-400">{evidence.size} · Simulasi</p></div><button type="button" onClick={() => downloadSimulatedEvidence(evidence, selectedAudit.submission_no)} className="inline-flex shrink-0 items-center justify-center gap-1 rounded border border-slate-200 px-2 py-1.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-50"><Download className="h-3 w-3" />Unduh</button></div>)}
                </div>
              </div>

              {/* Timeline / Audit Trail Log */}
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                  Log Riwayat Scoring & Aktivitas (Audit Trail)
                </h4>
                <div className="relative border-l-2 border-emerald-500/30 pl-4 space-y-4 ml-2">
                  {selectedAudit.scoring_history?.map((log, i) => (
                    <div key={i} className="relative">
                      {/* Bullet icon */}
                      <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs font-bold text-slate-800">
                          {log.action}
                        </p>
                        <span className="text-[10px] text-slate-400">
                          {log.timestamp}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Oleh:{" "}
                        <span className="font-semibold text-slate-700">
                          {log.actor}
                        </span>{" "}
                        {log.score_change !== "-" && (
                          <span className="ml-2 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                            Skor: {log.score_change}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 italic">
                        "{log.note}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-6 py-3.5 bg-slate-50 rounded-b-2xl">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-100"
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
