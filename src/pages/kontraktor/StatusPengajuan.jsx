import { CheckCircle2 } from "lucide-react";
const steps = [
  { number: 1, label: "Pengajuan", done: true },
  { number: 2, label: "Verifikasi Dokumen", done: true },
  { number: 3, label: "Penilaian", done: false, active: true },
  { number: 4, label: "Keputusan", done: false },
  { number: 5, label: "Selesai", done: false },
];
const detailPengajuan = [
  { label: "Nomor Pengajuan", value: "CSMS-2025-003" },
  { label: "Nama Perusahaan", value: "PT Maju Sejahtera" },
  { label: "Tanggal Pengajuan", value: "15 Mei 2025" },
  { label: "Jenis Pekerjaan", value: "Pemeliharaan Instalasi Listrik" },
  { label: "Lokasi Proyek", value: "Area Kilang Balikpapan" },
];
const riwayatStatus = [
  {
    no: 1,
    tahapan: "Pengajuan",
    status: "Selesai",
    statusColor: "bg-emerald-100 text-emerald-700",
    tanggal: "15 Mei 2025",
    keterangan: "Dokumen pengajuan telah dikirim",
  },
  {
    no: 2,
    tahapan: "Verifikasi Dokumen",
    status: "Selesai",
    statusColor: "bg-emerald-100 text-emerald-700",
    tanggal: "18 Mei 2025",
    keterangan: "Semua dokumen lengkap dan valid",
  },
  {
    no: 3,
    tahapan: "Penilaian",
    status: "Sedang Berlangsung",
    statusColor: "bg-orange-100 text-orange-700",
    tanggal: "22 Mei 2025",
    keterangan: "Proses penilaian AI dan lapangan",
  },
  {
    no: 4,
    tahapan: "Review",
    status: "Menunggu",
    statusColor: "bg-slate-100 text-slate-500",
    tanggal: "-",
    keterangan: "-",
  },
  {
    no: 5,
    tahapan: "Keputusan",
    status: "Menunggu",
    statusColor: "bg-slate-100 text-slate-500",
    tanggal: "-",
    keterangan: "-",
  },
  {
    no: 6,
    tahapan: "Selesai",
    status: "Menunggu",
    statusColor: "bg-slate-100 text-slate-500",
    tanggal: "-",
    keterangan: "-",
  },
];
export default function StatusPengajuan() {
  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5">
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm px-4 lg:px-8 py-5">
        <h2 className="text-sm font-bold text-slate-700 mb-5">
          Pelacakan Alur Kerja Pengajuan
        </h2>
        <div className="flex items-center overflow-x-auto pb-2">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="flex items-center flex-1 min-w-0 last:flex-none"
            >
              <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    step.done
                      ? "bg-emerald-500 text-white"
                      : step.active
                        ? "bg-[#1a2332] text-white"
                        : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {step.done ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={`text-[10px] lg:text-xs font-medium whitespace-nowrap ${
                    step.active
                      ? "text-emerald-600 font-semibold"
                      : step.done
                        ? "text-emerald-600"
                        : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 mb-5 ${step.done ? "bg-emerald-400" : "border-t-2 border-dashed border-slate-200"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-bold text-slate-800">
              Detail Pengajuan
            </h2>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-orange-100 text-orange-700">
              Sedang Dinilai
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {detailPengajuan.map((item) => (
              <div
                key={item.label}
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
              >
                <span className="text-xs text-slate-500 sm:w-36 flex-shrink-0">
                  {item.label}
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 bg-white rounded-xl border-2 border-yellow-300 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-yellow-500 text-base">⚠</span>
            <h2 className="text-sm font-bold text-slate-800">Catatan</h2>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4 min-h-24 flex items-center justify-center">
            <p className="text-sm font-semibold text-slate-600 text-center">
              Dokumen Anda sedang Dinilai
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 overflow-x-auto">
        <h2 className="text-sm font-bold text-slate-800 mb-4">
          Riwayat Status Pengajuan
        </h2>
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="text-xs text-slate-500 border-b border-slate-100">
              <th className="text-left py-2 px-3 font-semibold">No</th>
              <th className="text-left py-2 px-3 font-semibold">Tahapan</th>
              <th className="text-left py-2 px-3 font-semibold">Status</th>
              <th className="text-left py-2 px-3 font-semibold">Tanggal</th>
              <th className="text-left py-2 px-3 font-semibold">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {riwayatStatus.map((row) => (
              <tr
                key={row.no}
                className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
              >
                <td className="py-3 px-3 text-slate-500">{row.no}</td>
                <td className="py-3 px-3 text-slate-800 font-medium">
                  {row.tahapan}
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${row.statusColor}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-3 px-3 text-slate-500 text-xs">
                  {row.tanggal}
                </td>
                <td className="py-3 px-3 text-slate-500 text-xs">
                  {row.keterangan}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
