import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi";
import ApiStatus from "../../components/shared/ApiStatus";
export default function DashboardKontraktor() {
  const result = useApi("/contractor/dashboard");
  const summary = result.data?.summary;
  return <main className="space-y-5 p-8"><h1 className="text-xl font-bold">Dashboard Kontraktor</h1><ApiStatus {...result} /><div className="grid gap-4 md:grid-cols-4">{[["Total", "total_submissions"], ["Dalam Review", "in_review"], ["Disetujui", "approved"], ["Ditolak", "rejected"]].map(([label, key]) => <section className="rounded-xl bg-white p-5" key={key}><h2>{label}</h2><strong className="text-3xl">{summary?.[key] ?? "—"}</strong></section>)}</div><Link to="/pengajuan-csms" className="inline-block rounded bg-emerald-700 p-3 text-white">Buat / Kelola Pengajuan</Link><section className="rounded-xl bg-white p-5"><h2 className="font-bold">Dokumen Pengajuan Terbaru</h2>{(result.data?.documents ?? []).map((item) => <p className="border-b py-2" key={item.label}>{item.label}: {item.status}</p>)}</section><section className="rounded-xl bg-white p-5"><h2 className="font-bold">Riwayat Pengajuan</h2>{(result.data?.history ?? []).map((item) => <Link className="block border-b py-3" key={item.id} to={`/status-pengajuan?submission_id=${item.id}`}>{item.number} — {item.status} — {item.nilai}</Link>)}</section></main>;
}
