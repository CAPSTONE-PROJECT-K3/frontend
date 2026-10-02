import { ArrowUpRight, Bot, CheckCircle2, ClipboardCheck, Clock3, FileWarning } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "../../components/shared/StatusBadge";

const cards = [
  { label: "Menunggu Penilaian", value: "24", note: "+8 sejak kemarin", icon: Clock3, tone: "amber" },
  { label: "Selesai Dinilai", value: "128", note: "+12 minggu ini", icon: CheckCircle2, tone: "emerald" },
  { label: "Butuh Perbaikan", value: "9", note: "Perlu tindak lanjut", icon: FileWarning, tone: "red" },
  { label: "Rata-rata Skor AI", value: "82.4", note: "+2.1% dari bulan lalu", icon: Bot, tone: "violet" },
];
const activities = [
  ["CSMS-2026-041", "PT Andalan Konstruksi", "Analisis AI selesai", "88/100", "success"],
  ["CSMS-2026-040", "PT Borneo Jaya", "Menunggu verifikasi", "72/100", "warning"],
  ["CSMS-2026-039", "PT Karya Nusantara", "Dokumen perlu revisi", "58/100", "danger"],
  ["CSMS-2026-038", "PT Pilar Energi", "Disetujui HSE", "91/100", "success"],
];

export default function DashboardHSE() {
  return (
    <main className="space-y-6 p-4 lg:p-8">
      <section className="rounded-2xl bg-gradient-to-r from-[#173655] to-[#1c5873] p-6 text-white lg:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="text-sm text-emerald-200">Jumat, 06 Februari 2026</p><h2 className="mt-1 text-2xl font-bold">Selamat datang, Hendra.</h2><p className="mt-2 max-w-xl text-sm text-slate-200">Ada <b className="text-white">24 pengajuan</b> yang memerlukan penilaian HSE hari ini.</p></div><Link to="/hse/pengajuan" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-emerald-50">Tinjau Pengajuan <ArrowUpRight className="h-4 w-4" /></Link></div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({ label, value, note, icon: Icon, tone }) => (<article key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between"><div><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold text-slate-800">{value}</p></div><div className={`rounded-lg p-2.5 ${tone === "amber" ? "bg-amber-50 text-amber-600" : tone === "emerald" ? "bg-emerald-50 text-emerald-600" : tone === "red" ? "bg-red-50 text-red-600" : "bg-violet-50 text-violet-600"}`}><Icon className="h-5 w-5" /></div></div><p className="mt-3 text-xs text-slate-400">{note}</p></article>))}</section>
      <section className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h3 className="font-bold text-slate-800">Aktivitas Penilaian Terbaru</h3><p className="mt-1 text-xs text-slate-500">Pembaharuan dokumen dan hasil evaluasi terakhir</p></div><Link to="/hse/pengajuan" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Lihat semua</Link></div><div className="divide-y divide-slate-100">{activities.map(([id, company, status, score, variant]) => (<div key={id} className="flex flex-wrap items-center gap-3 px-5 py-4"><div className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{company.split(" ").at(-1).slice(0, 2)}</div><div className="min-w-[160px] flex-1"><p className="text-sm font-semibold text-slate-800">{company}</p><p className="text-xs text-blue-600">{id}</p></div><StatusBadge variant={variant}>{status}</StatusBadge><span className="ml-auto text-sm font-bold text-slate-700">{score}</span></div>))}</div></div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-bold text-slate-800">Distribusi Status</h3><p className="mt-1 text-xs text-slate-500">Pengajuan bulan Februari 2026</p><div className="mt-6 space-y-5">{[["Layak", "62%", "bg-emerald-500"],["Perlu Perbaikan", "25%", "bg-amber-400"],["Tidak Layak", "13%", "bg-red-500"]].map(([label, percent, color]) => (<div key={label}><div className="mb-2 flex justify-between text-xs"><span className="font-semibold text-slate-600">{label}</span><span className="font-bold text-slate-700">{percent}</span></div><div className="h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full ${color}`} style={{ width: percent }} /></div></div>))}</div><div className="mt-7 rounded-lg bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-800"><b>Insight AI:</b> Kelengkapan dokumen meningkat 8% dibanding periode sebelumnya.</div></div>
      </section>
    </main>
  );
}
