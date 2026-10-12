import { useState, useMemo } from "react";
import {
  Plus,
  Search,
  Filter,
  Folder,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Upload,
  ChevronDown,
  Award,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Calendar,
  MapPin,
  Briefcase,
  Check,
  X,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialPengajuanList = [
  {
    id: "CSMS-2026-035",
    tanggal: "28 Jan 2026",
    jenisPekerjaan: "Konstruksi Sipil Berat",
    lokasi: "Area Kilang Balikpapan",
    kategoriRisiko: "Tinggi",
    status: "Dalam Proses",
    tahap: "Unggah Dokumen",
  },
  {
    id: "CSMS-2026-004",
    tanggal: "02 Feb 2026",
    jenisPekerjaan: "Pemeliharaan Mekanikal",
    lokasi: "Terminal LNG Bontang",
    kategoriRisiko: "Tinggi",
    status: "Dalam Proses",
    tahap: "Penilaian Manual",
  },
  {
    id: "CSMS-2026-001",
    tanggal: "10 Jan 2026",
    jenisPekerjaan: "Instalasi Perpipaan",
    lokasi: "Kilang RU V Balikpapan",
    kategoriRisiko: "Tinggi",
    status: "Dalam Proses",
    tahap: "Verifikasi Dokumen",
  },
  {
    id: "CSMS-2025-098",
    tanggal: "15 Des 2025",
    jenisPekerjaan: "Pemeliharaan Instalasi Listrik",
    lokasi: "Area Kilang Balikpapan",
    kategoriRisiko: "Sedang",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-087",
    tanggal: "10 Nov 2025",
    jenisPekerjaan: "Pekerjaan Sipil Umum",
    lokasi: "Depot BBM Samarinda",
    kategoriRisiko: "Rendah",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-075",
    tanggal: "05 Okt 2025",
    jenisPekerjaan: "Konstruksi Baja Struktur",
    lokasi: "Terminal LNG Bontang",
    kategoriRisiko: "Tinggi",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-063",
    tanggal: "12 Sep 2025",
    jenisPekerjaan: "Pengujian & Inspeksi NDT",
    lokasi: "Kilang RU V Balikpapan",
    kategoriRisiko: "Sedang",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-050",
    tanggal: "20 Agt 2025",
    jenisPekerjaan: "Pemeliharaan Instrumen",
    lokasi: "Area Kilang Balikpapan",
    kategoriRisiko: "Sedang",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-039",
    tanggal: "01 Jul 2025",
    jenisPekerjaan: "Pekerjaan Isolasi Panas",
    lokasi: "Terminal LNG Bontang",
    kategoriRisiko: "Rendah",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-028",
    tanggal: "15 Jun 2025",
    jenisPekerjaan: "Instalasi Sistem Fire & Gas",
    lokasi: "Kilang RU V Balikpapan",
    kategoriRisiko: "Tinggi",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-017",
    tanggal: "01 Mei 2025",
    jenisPekerjaan: "Scaffolding & Perancah",
    lokasi: "Depot BBM Samarinda",
    kategoriRisiko: "Sedang",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-003",
    tanggal: "15 Mei 2025",
    jenisPekerjaan: "Pemeliharaan Instalasi Listrik",
    lokasi: "Area Kilang Balikpapan",
    kategoriRisiko: "Sedang",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-012",
    tanggal: "10 Agt 2025",
    jenisPekerjaan: "Pekerjaan Konstruksi Bangunan",
    lokasi: "Kilang RU V Balikpapan",
    kategoriRisiko: "Tinggi",
    status: "Ditolak",
    tahap: "Selesai",
  },
];

const statusConfig = {
  "Dalam Proses": {
    color: "bg-orange-100 text-orange-700 border-orange-200",
    icon: <Clock className="w-3 h-3" />,
  },
  Disetujui: {
    color: "bg-emerald-100 text-emerald-700 border-emerald-200",
    icon: <CheckCircle className="w-3 h-3" />,
  },
  Ditolak: {
    color: "bg-red-100 text-red-600 border-red-200",
    icon: <XCircle className="w-3 h-3" />,
  },
};

const ITEMS_PER_PAGE = 8;

export default function PengajuanCSMS() {
  const navigate = useNavigate();

  // State daftar pengajuan (sinkron secara dinamis)
  const [pengajuanList, setPengajuanList] = useState(initialPengajuanList);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);
  const [toastMsg, setToastMsg] = useState("");

  // Form Buat Pengajuan Baru
  const [newForm, setNewForm] = useState({
    jenisPekerjaan: "",
    lokasi: "",
    kategoriRisiko: "Tinggi (High Risk)",
    tanggalMulai: "",
    tanggalSelesai: "",
    deskripsi: "",
  });

  // Kalkulasi statistik dinamis
  const stats = useMemo(() => {
    const total = pengajuanList.length;
    const dalamProses = pengajuanList.filter((p) => p.status === "Dalam Proses").length;
    const disetujui = pengajuanList.filter((p) => p.status === "Disetujui").length;
    const ditolak = pengajuanList.filter((p) => p.status === "Ditolak").length;
    return { total, dalamProses, disetujui, ditolak };
  }, [pengajuanList]);

  const statCards = [
    {
      label: "TOTAL PENGAJUAN",
      value: stats.total,
      icon: <Folder className="w-6 h-6 text-blue-500" />,
      bg: "bg-blue-50",
    },
    {
      label: "DALAM PROSES",
      value: stats.dalamProses,
      icon: <Clock className="w-6 h-6 text-orange-500" />,
      bg: "bg-orange-50",
    },
    {
      label: "DISETUJUI",
      value: stats.disetujui,
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      bg: "bg-emerald-50",
    },
    {
      label: "DITOLAK",
      value: stats.ditolak,
      icon: <XCircle className="w-6 h-6 text-red-500" />,
      bg: "bg-red-50",
    },
  ];

  // Filter & Search
  const filtered = useMemo(() => {
    return pengajuanList.filter((p) => {
      const matchSearch =
        p.id.toLowerCase().includes(search.toLowerCase()) ||
        p.jenisPekerjaan.toLowerCase().includes(search.toLowerCase()) ||
        p.lokasi.toLowerCase().includes(search.toLowerCase());
      const matchFilter = activeFilter === "Semua" || p.status === activeFilter;
      return matchSearch && matchFilter;
    });
  }, [pengajuanList, search, activeFilter]);

  // Paginasi
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE) || 1;
  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // Submit Buat Pengajuan Baru
  const handleCreateSubmission = (e) => {
    e.preventDefault();
    if (!newForm.jenisPekerjaan || !newForm.lokasi) {
      alert("Harap pilih jenis pekerjaan dan lokasi proyek.");
      return;
    }

    const nextNumber = pengajuanList.length + 24;
    const newId = `CSMS-2026-${String(nextNumber).padStart(3, "0")}`;
    const today = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newSubmission = {
      id: newId,
      tanggal: today,
      jenisPekerjaan: newForm.jenisPekerjaan,
      lokasi: newForm.lokasi,
      kategoriRisiko: newForm.kategoriRisiko.includes("Tinggi")
        ? "Tinggi"
        : newForm.kategoriRisiko.includes("Sedang")
          ? "Sedang"
          : "Rendah",
      status: "Dalam Proses",
      tahap: "Unggah Dokumen",
    };

    // Tambahkan ke state agar tersinkron
    setPengajuanList([newSubmission, ...pengajuanList]);
    setShowModal(false);

    // Tampilkan toast
    setToastMsg(`Pengajuan #${newId} berhasil dibuat! Mengalihkan ke Unggah Dokumen...`);
    setTimeout(() => {
      setToastMsg("");
      navigate("/unggah-dokumen", {
        state: {
          submissionId: newId,
          jenisPekerjaan: newForm.jenisPekerjaan,
          lokasi: newForm.lokasi,
          kategoriRisiko: newForm.kategoriRisiko,
        },
      });
    }, 1200);
  };

  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5 pb-16">
      {/* Toast Notifikasi */}
      {toastMsg && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2 bg-slate-900 text-white text-xs px-4 py-2.5 rounded-lg shadow-xl animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 4 Stat Cards Ringkasan */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-slate-400 font-semibold tracking-wide uppercase">
                {card.label}
              </p>
              <p className="text-2xl lg:text-3xl font-bold text-slate-800 mt-1">
                {card.value}
              </p>
            </div>
            <div
              className={`w-11 h-11 lg:w-12 lg:h-12 rounded-xl ${card.bg} flex items-center justify-center`}
            >
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Section Utama: Tabel Pengajuan CSMS */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 lg:p-5 flex flex-col gap-4">
        {/* Header Tabel, Search, Filter Tabs, & Button Tambah */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-800">
              Daftar Pengajuan CSMS
            </h2>
            <span className="text-xs bg-slate-100 text-slate-600 font-semibold px-2.5 py-0.5 rounded-full border border-slate-200">
              {filtered.length}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
            {/* Input Pencarian */}
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nomor, pekerjaan, lokasi..."
                value={search}
                onChange={handleSearchChange}
                className="pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-56 transition-all"
              />
            </div>

            {/* Filter Tabs Dinamis */}
            <div className="flex items-center overflow-x-auto bg-slate-100 rounded-lg p-1 gap-1">
              {[
                { label: "Semua", count: stats.total },
                { label: "Dalam Proses", count: stats.dalamProses },
                { label: "Disetujui", count: stats.disetujui },
                { label: "Ditolak", count: stats.ditolak },
              ].map((f) => (
                <button
                  key={f.label}
                  onClick={() => handleFilterChange(f.label)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-md transition-all whitespace-nowrap flex items-center gap-1 ${
                    activeFilter === f.label
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      activeFilter === f.label
                        ? "bg-slate-100 text-slate-700"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {f.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Tombol Buat Pengajuan Baru */}
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center justify-center gap-1.5 bg-[#121e35] hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Buat Pengajuan Baru</span>
            </button>
          </div>
        </div>

        {/* Tabel Data Pengajuan */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[750px]">
            <thead>
              <tr className="text-slate-500 border-b border-slate-200 bg-slate-50">
                <th className="text-left py-2.5 px-3 font-semibold rounded-tl-lg">
                  No. Pengajuan
                </th>
                <th className="text-left py-2.5 px-3 font-semibold">Tanggal</th>
                <th className="text-left py-2.5 px-3 font-semibold">
                  Jenis Pekerjaan
                </th>
                <th className="text-left py-2.5 px-3 font-semibold">
                  Lokasi Proyek
                </th>
                <th className="text-left py-2.5 px-3 font-semibold">Status</th>
                <th className="text-left py-2.5 px-3 font-semibold">Tahap</th>
                <th className="text-right py-2.5 px-3 font-semibold rounded-tr-lg">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedList.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center text-xs text-slate-400"
                  >
                    Tidak ada pengajuan CSMS yang sesuai kriteria
                  </td>
                </tr>
              ) : (
                paginatedList.map((row) => {
                  const cfg = statusConfig[row.status] || statusConfig["Dalam Proses"];
                  return (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                      onClick={() =>
                        navigate("/status-pengajuan", {
                          state: { submissionId: row.id },
                        })
                      }
                    >
                      <td className="py-3 px-3">
                        <span className="font-semibold text-blue-600 hover:underline">
                          {row.id}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-500">{row.tanggal}</td>
                      <td className="py-3 px-3 text-slate-800 font-medium">
                        {row.jenisPekerjaan}
                      </td>
                      <td className="py-3 px-3 text-slate-500">{row.lokasi}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${cfg.color}`}
                        >
                          {cfg.icon}
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium">
                          {row.tahap}
                        </span>
                      </td>
                      <td
                        className="py-3 px-3 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-1 justify-end">
                          {/* Tombol Lihat Status */}
                          <button
                            type="button"
                            onClick={() =>
                              navigate("/status-pengajuan", {
                                state: { submissionId: row.id },
                              })
                            }
                            title="Pantau Status Pengajuan"
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Tombol Unggah Dokumen jika masih dalam proses */}
                          {row.status === "Dalam Proses" && (
                            <button
                              type="button"
                              onClick={() =>
                                navigate("/unggah-dokumen", {
                                  state: {
                                    submissionId: row.id,
                                    jenisPekerjaan: row.jenisPekerjaan,
                                    lokasi: row.lokasi,
                                    kategoriRisiko: row.kategoriRisiko,
                                  },
                                })
                              }
                              title="Unggah / Lengkapi Dokumen"
                              className="p-1.5 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 transition-colors"
                            >
                              <Upload className="w-4 h-4" />
                            </button>
                          )}

                          {/* Tombol Hasil Penilaian jika sudah disetujui */}
                          {row.status === "Disetujui" && (
                            <button
                              type="button"
                              onClick={() => navigate("/hasil-penilaian")}
                              title="Lihat Sertifikat & Hasil Penilaian"
                              className="p-1.5 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 transition-colors"
                            >
                              <Award className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Paginasi & Keterangan Baris */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <span>
            Menampilkan{" "}
            <span className="font-semibold text-slate-700">
              {filtered.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1}
            </span>{" "}
            -{" "}
            <span className="font-semibold text-slate-700">
              {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}
            </span>{" "}
            dari{" "}
            <span className="font-semibold text-slate-700">
              {filtered.length}
            </span>{" "}
            pengajuan
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-600"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pg) => (
              <button
                key={pg}
                type="button"
                onClick={() => setCurrentPage(pg)}
                className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors ${
                  currentPage === pg
                    ? "bg-[#121e35] text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {pg}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-600"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL: BUAT PENGAJUAN CSMS BARU */}
      {/* ========================================================================= */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/60">
              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Buat Pengajuan CSMS Baru
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Isi data proyek pekerjaan untuk memulai alur kualifikasi dokumen
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmission} className="p-5 flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">
                  Jenis Pekerjaan <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={newForm.jenisPekerjaan}
                    onChange={(e) =>
                      setNewForm({ ...newForm, jenisPekerjaan: e.target.value })
                    }
                    className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white text-slate-800"
                  >
                    <option value="">Pilih jenis pekerjaan...</option>
                    <option>Konstruksi Sipil Berat & Fabrikasi</option>
                    <option>Pemeliharaan Instalasi Listrik</option>
                    <option>Pemeliharaan Mekanikal & Perpipaan</option>
                    <option>Instalasi Perpipaan & Tangki</option>
                    <option>Pengujian & Inspeksi NDT</option>
                    <option>Scaffolding & Akses Kerja di Ketinggian</option>
                    <option>Pekerjaan Isolasi Panas & Sandblasting</option>
                    <option>Sistem Proteksi Kebakaran (Fire & Gas)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 mb-1 block">
                    Lokasi Proyek Kerja <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={newForm.lokasi}
                      onChange={(e) =>
                        setNewForm({ ...newForm, lokasi: e.target.value })
                      }
                      className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white text-slate-800"
                    >
                      <option value="">Pilih lokasi proyek...</option>
                      <option>Area Kilang Balikpapan (RU V)</option>
                      <option>Terminal LNG Bontang</option>
                      <option>Depot BBM Samarinda</option>
                      <option>Area Kilang Dumai (RU II)</option>
                      <option>Offshore Platform Mahakam</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 mb-1 block">
                    Kategori Risiko Pekerjaan
                  </label>
                  <div className="relative">
                    <select
                      value={newForm.kategoriRisiko}
                      onChange={(e) =>
                        setNewForm({ ...newForm, kategoriRisiko: e.target.value })
                      }
                      className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white text-slate-800"
                    >
                      <option>Tinggi (High Risk)</option>
                      <option>Sedang (Medium Risk)</option>
                      <option>Rendah (Low Risk)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 mb-1 block">
                    Estimasi Tanggal Mulai
                  </label>
                  <input
                    type="date"
                    value={newForm.tanggalMulai}
                    onChange={(e) =>
                      setNewForm({ ...newForm, tanggalMulai: e.target.value })
                    }
                    className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 mb-1 block">
                    Estimasi Tanggal Selesai
                  </label>
                  <input
                    type="date"
                    value={newForm.tanggalSelesai}
                    onChange={(e) =>
                      setNewForm({ ...newForm, tanggalSelesai: e.target.value })
                    }
                    className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">
                  Ringkasan Lingkup Pekerjaan (Scope of Work)
                </label>
                <textarea
                  rows={3}
                  value={newForm.deskripsi}
                  onChange={(e) =>
                    setNewForm({ ...newForm, deskripsi: e.target.value })
                  }
                  placeholder="Jelaskan secara ringkas aktivitas kerja dan potensi bahaya di lokasi..."
                  className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-slate-800 placeholder:text-slate-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-800 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-[#121e35] hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm"
                >
                  Buat & Lanjut Unggah Dokumen →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
