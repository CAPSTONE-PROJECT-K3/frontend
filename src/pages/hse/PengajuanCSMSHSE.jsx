import { RefreshCw, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import StatusBadge from "../../components/shared/StatusBadge";
import { getVerificationQueue } from "../../services/verificationService";

const breadcrumbRoutes = {
  Beranda: "/hse",
  Dasbor: "/hse",
  Pengajuan: "/hse/pengajuan/preview",
  "Pengajuan CSMS": "/hse/pengajuan",
  "Detail Pengajuan": "/hse/pengajuan/detail",
  "Preview Dokumen": "/hse/pengajuan/preview",
  "Penilaian AI": "/hse/pengajuan/ai",
  "Penilaian Manual": "/hse/pengajuan/manual",
  "Keputusan Akhir": "/hse/keputusan",
  "Deteksi Plagiarisme": "/hse/pengajuan/plagiarisme",
  "Riwayat Evaluasi": "/hse/riwayat",
  Notifikasi: "/hse/notifikasi",
  Profil: "/hse/profil",
};
export function Bread({ items }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname } = location;
  return <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[10px] text-slate-500">{items.map((item, index) => { const target = breadcrumbRoutes[item]; const active = index === items.length - 1 || pathname === target; return <span key={`${item}-${index}`} className="flex items-center gap-1">{index > 0 && <span className="text-slate-400">›</span>}{target && !active ? <button type="button" onClick={() => navigate(target, { state: location.state })} className="hover:text-blue-600 hover:underline">{item}</button> : <span className={active ? "font-semibold text-slate-700" : ""}>{item}</span>}</span>; })}</nav>;
}
const demoQueue = [
  { submission_id: 101, submission_no: "CSMS-2026-0101", contractor_name: "PT Karya Mandiri Sejahtera", job_type: "Konstruksi Sipil Migas", submitted_at: "2026-05-04T09:00:00Z", days_waiting: 2, assignment: null },
  { submission_id: 102, submission_no: "CSMS-2026-0102", contractor_name: "PT Barata Nusantara", job_type: "Pemeliharaan Mekanikal", submitted_at: "2026-05-03T09:00:00Z", days_waiting: 3, assignment: { assignment_id: 12 } },
  { submission_id: 103, submission_no: "CSMS-2026-0103", contractor_name: "PT Elnusa Perkasa", job_type: "Inspeksi Perpipaan", submitted_at: "2026-05-02T09:00:00Z", days_waiting: 4, assignment: null },
];
export default function PengajuanCSMSHSE() {
  const navigate = useNavigate(); const [queue, setQueue] = useState([]); const [query, setQuery] = useState(""); const [loading, setLoading] = useState(true); const [apiError, setApiError] = useState(""); const [demoMode, setDemoMode] = useState(false);
  const load = async () => { setLoading(true); setApiError(""); setDemoMode(false); try { const result = await getVerificationQueue({ limit: 50 }); if (result.data.length) setQueue(result.data); else { setQueue(demoQueue); setDemoMode(true); } } catch { setQueue(demoQueue); setDemoMode(true); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const rows = useMemo(() => queue.filter((item) => `${item.submission_no} ${item.contractor_name} ${item.job_type}`.toLowerCase().includes(query.toLowerCase())), [queue, query]);
  return <main className="space-y-5 p-5 lg:p-6"><Bread items={["Beranda", "Pengajuan CSMS"]} /><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-lg font-bold text-slate-800">Daftar Pengajuan</h2><p className="mt-1 text-xs text-slate-500">Antrean verifikasi dokumen.</p></div><button type="button" onClick={load} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600"><RefreshCw className="h-4 w-4" />Muat Ulang</button></div>{demoMode && <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">Mode demo aktif. Data berikut hanya untuk menguji alur UI HSE.</p>}{apiError && !demoMode && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{apiError}</p>}<section className="rounded-xl border border-slate-200 bg-white p-4"><label className="relative block max-w-md"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari nomor, kontraktor, atau pekerjaan" className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs" /></label></section><section className="overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full min-w-[760px] text-left"><thead className="bg-slate-50 text-[10px] text-slate-500"><tr><th className="px-4 py-3">Nomor</th><th>Kontraktor</th><th>Jenis Pekerjaan</th><th>Masuk</th><th>Menunggu</th><th>Penugasan</th><th className="px-4">Aksi</th></tr></thead><tbody className="divide-y divide-slate-100">{loading ? <tr><td colSpan="7" className="p-6 text-center text-xs text-slate-500">Memuat antrean...</td></tr> : rows.map((item) => <tr key={item.submission_id}><td className="px-4 py-3 text-xs font-semibold text-blue-600">{item.submission_no}</td><td className="py-3 text-xs font-semibold text-slate-800">{item.contractor_name}</td><td className="py-3 text-xs text-slate-600">{item.job_type}</td><td className="py-3 text-xs text-slate-600">{new Date(item.submitted_at).toLocaleDateString("id-ID")}</td><td className="py-3 text-xs text-slate-600">{item.days_waiting} hari</td><td className="py-3">{item.assignment ? <StatusBadge variant="success">Ditugaskan</StatusBadge> : <StatusBadge variant="warning">Belum ditugaskan</StatusBadge>}</td><td className="px-4 py-3"><button type="button" onClick={() => navigate("/hse/pengajuan/detail", { state: { submissionId: item.submission_id, submissionNo: item.submission_no, demo: demoMode } })} className="rounded bg-emerald-600 px-3 py-1.5 text-[10px] font-semibold text-white">Tinjau</button></td></tr>)}</tbody></table></section></main>;
}
