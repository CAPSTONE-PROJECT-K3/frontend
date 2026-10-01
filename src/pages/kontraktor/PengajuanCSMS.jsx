import { useState } from "react";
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
} from "lucide-react";
import { useNavigate } from "react-router-dom";
const allPengajuan = [
  {
    id: "CSMS-2026-035",
    tanggal: "28 Jan 2026",
    jenisPekerjaan: "Konstruksi Sipil Berat",
    lokasi: "Area Kilang Balikpapan",
    status: "Dalam Proses",
    tahap: "Unggah Dokumen",
  },
  {
    id: "CSMS-2026-004",
    tanggal: "02 Feb 2026",
    jenisPekerjaan: "Pemeliharaan Mekanikal",
    lokasi: "Terminal LNG Bontang",
    status: "Dalam Proses",
    tahap: "Penilaian Manual",
  },
  {
    id: "CSMS-2026-001",
    tanggal: "10 Jan 2026",
    jenisPekerjaan: "Instalasi Perpipaan",
    lokasi: "Kilang RU V Balikpapan",
    status: "Dalam Proses",
    tahap: "Verifikasi Dokumen",
  },
  {
    id: "CSMS-2025-098",
    tanggal: "15 Des 2025",
    jenisPekerjaan: "Pemeliharaan Instalasi Listrik",
    lokasi: "Area Kilang Balikpapan",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-087",
    tanggal: "10 Nov 2025",
    jenisPekerjaan: "Pekerjaan Sipil Umum",
    lokasi: "Depot BBM Samarinda",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-075",
    tanggal: "05 Okt 2025",
    jenisPekerjaan: "Konstruksi Baja Struktur",
    lokasi: "Terminal LNG Bontang",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-063",
    tanggal: "12 Sep 2025",
    jenisPekerjaan: "Pengujian & Inspeksi NDT",
    lokasi: "Kilang RU V Balikpapan",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-050",
    tanggal: "20 Agt 2025",
    jenisPekerjaan: "Pemeliharaan Instrumen",
    lokasi: "Area Kilang Balikpapan",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-039",
    tanggal: "01 Jul 2025",
    jenisPekerjaan: "Pekerjaan Isolasi Panas",
    lokasi: "Terminal LNG Bontang",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-028",
    tanggal: "15 Jun 2025",
    jenisPekerjaan: "Instalasi Sistem Fire & Gas",
    lokasi: "Kilang RU V Balikpapan",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-017",
    tanggal: "01 Mei 2025",
    jenisPekerjaan: "Scaffolding & Perancah",
    lokasi: "Depot BBM Samarinda",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-003",
    tanggal: "15 Mei 2025",
    jenisPekerjaan: "Pemeliharaan Instalasi Listrik",
    lokasi: "Area Kilang Balikpapan",
    status: "Disetujui",
    tahap: "Selesai",
  },
  {
    id: "CSMS-2025-012",
    tanggal: "10 Agt 2025",
    jenisPekerjaan: "Pekerjaan Konstruksi Bangunan",
    lokasi: "Kilang RU V Balikpapan",
    status: "Ditolak",
    tahap: "Selesai",
  },
];
const statusConfig = {
  "Dalam Proses": {
    color: "bg-orange-100 text-orange-700",
    icon: <Clock className="w-3 h-3" />,
  },
  Disetujui: {
    color: "bg-emerald-100 text-emerald-700",
    icon: <CheckCircle className="w-3 h-3" />,
  },
  Ditolak: {
    color: "bg-red-100 text-red-600",
    icon: <XCircle className="w-3 h-3" />,
  },
};
const statCards = [
  {
    label: "Total Pengajuan",
    value: 13,
    icon: <Folder className="w-6 h-6 text-blue-400" />,
    bg: "bg-blue-50",
  },
  {
    label: "Dalam Proses",
    value: 3,
    icon: <Clock className="w-6 h-6 text-orange-400" />,
    bg: "bg-orange-50",
  },
  {
    label: "Disetujui",
    value: 9,
    icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
    bg: "bg-emerald-50",
  },
  {
    label: "Ditolak",
    value: 1,
    icon: <XCircle className="w-6 h-6 text-red-400" />,
    bg: "bg-red-50",
  },
];
const filterOptions = ["Semua", "Dalam Proses", "Disetujui", "Ditolak"];
export default function PengajuanCSMS() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [showModal, setShowModal] = useState(false);
  const filtered = allPengajuan.filter((p) => {
    const matchSearch =
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.jenisPekerjaan.toLowerCase().includes(search.toLowerCase()) ||
      p.lokasi.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "Semua" || p.status === activeFilter;
    return matchSearch && matchFilter;
  });
  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-slate-400 font-semibold tracking-wide uppercase">
                {card.label}
              </p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {card.value}
              </p>
            </div>
            <div
              className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center`}
            >
              {card.icon}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 lg:p-5 flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 lg:gap-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-800">
              Daftar Pengajuan CSMS
            </h2>
            <span className="text-xs bg-slate-100 text-slate-500 font-semibold px-2 py-0.5 rounded-full">
              {filtered.length}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto lg:ml-auto">
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nomor, pekerjaan, lokasi..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full sm:w-56 transition-all"
              />
            </div>
            <div className="flex items-center overflow-x-auto bg-slate-100 rounded-lg p-0.5 gap-0.5 min-w-0">
              {filterOptions.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                    activeFilter === f
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 bg-[#1a2332] hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Buat Pengajuan Baru
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-slate-100 bg-slate-50">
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
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center text-sm text-slate-400"
                  >
                    Tidak ada pengajuan ditemukan
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const cfg = statusConfig[row.status];
                  return (
                    <tr
                      key={row.id}
                      className="border-b border-slate-50 hover:bg-slate-50 transition-colors group"
                    >
                      <td className="py-3 px-3 text-blue-600 font-semibold text-xs">
                        {row.id}
                      </td>
                      <td className="py-3 px-3 text-slate-500 text-xs">
                        {row.tanggal}
                      </td>
                      <td className="py-3 px-3 text-slate-700 text-xs font-medium">
                        {row.jenisPekerjaan}
                      </td>
                      <td className="py-3 px-3 text-slate-500 text-xs">
                        {row.lokasi}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full ${cfg.color}`}
                        >
                          {cfg.icon}
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-500">
                        {row.tahap}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center gap-1.5 justify-end">
                          <button
                            onClick={() => navigate("/status-pengajuan")}
                            title="Lihat Status"
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {row.status === "Dalam Proses" && (
                            <button
                              onClick={() => navigate("/unggah-dokumen")}
                              title="Unggah Dokumen"
                              className="p-1.5 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 transition-colors"
                            >
                              <Upload className="w-4 h-4" />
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
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Buat Pengajuan CSMS Baru
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Isi detail pekerjaan untuk memulai proses kualifikasi
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">
                  Jenis Pekerjaan
                </label>
                <div className="relative">
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none bg-white text-slate-700">
                    <option>Pilih jenis pekerjaan...</option>
                    <option>Konstruksi Sipil Berat</option>
                    <option>Pemeliharaan Instalasi Listrik</option>
                    <option>Pemeliharaan Mekanikal</option>
                    <option>Instalasi Perpipaan</option>
                    <option>Pengujian & Inspeksi NDT</option>
                    <option>Scaffolding & Perancah</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">
                  Lokasi Proyek
                </label>
                <div className="relative">
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none bg-white text-slate-700">
                    <option>Pilih lokasi proyek...</option>
                    <option>Area Kilang Balikpapan</option>
                    <option>Terminal LNG Bontang</option>
                    <option>Kilang RU V Balikpapan</option>
                    <option>Depot BBM Samarinda</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">
                    Tanggal Mulai
                  </label>
                  <input
                    type="date"
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">
                    Tanggal Selesai
                  </label>
                  <input
                    type="date"
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">
                  Deskripsi Pekerjaan
                </label>
                <textarea
                  rows={3}
                  placeholder="Jelaskan scope pekerjaan secara singkat..."
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none text-slate-700 placeholder:text-slate-300"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-5 pb-5">
              <button
                onClick={() => setShowModal(false)}
                className="text-sm font-semibold text-slate-500 hover:text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  navigate("/unggah-dokumen");
                }}
                className="bg-[#1a2332] hover:bg-slate-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
              >
                Buat & Lanjut Unggah Dokumen
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
