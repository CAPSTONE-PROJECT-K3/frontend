import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import StatusBadge from "./StatusBadge";

export default function DataTable({ rows, onView }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left">
          <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">No. Pengajuan</th>
              <th className="px-5 py-3">Kontraktor</th>
              <th className="px-5 py-3">Jenis Pekerjaan</th>
              <th className="px-5 py-3">Tanggal Masuk</th>
              <th className="px-5 py-3">Analisis AI</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {rows.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-slate-50/80">
                <td className="px-5 py-4 font-semibold text-blue-600">{row.id}</td>
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">{row.company}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{row.pic}</p>
                </td>
                <td className="px-5 py-4 text-slate-600">{row.work}</td>
                <td className="px-5 py-4 text-slate-500">{row.submittedAt}</td>
                <td className="px-5 py-4">
                  <span className={`font-bold ${row.aiScore >= 80 ? "text-emerald-600" : row.aiScore >= 65 ? "text-amber-600" : "text-red-600"}`}>
                    {row.aiScore}/100
                  </span>
                </td>
                <td className="px-5 py-4"><StatusBadge variant={row.variant}>{row.status}</StatusBadge></td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => onView(row)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
                  >
                    <Eye className="h-3.5 w-3.5" /> Tinjau
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">Menampilkan 1–5 dari 24 pengajuan</p>
        <div className="flex items-center gap-1">
          <button type="button" className="rounded-md border border-slate-200 p-1.5 text-slate-400"><ChevronLeft className="h-4 w-4" /></button>
          <button type="button" className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">1</button>
          <button type="button" className="rounded-md px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">2</button>
          <button type="button" className="rounded-md px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">3</button>
          <button type="button" className="rounded-md border border-slate-200 p-1.5 text-slate-500"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}
