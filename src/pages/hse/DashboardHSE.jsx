import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useApi from "../../hooks/useApi";
import ApiStatus from "../../components/shared/ApiStatus";
export default function DashboardHSE() {
  const { user } = useAuth();
  const [today] = useState(() => new Date().toLocaleDateString("id-ID"));
  const submissions = useApi("/submissions?limit=5");
  const review = useApi("/submissions?status=DOCUMENT_REVIEW&limit=1");
  const evaluation = useApi("/submissions?status=EVALUATION&limit=1");
  const final = useApi("/submissions?status=FINAL_REVIEW&limit=1");
  return <main className="space-y-5 p-8"><header className="rounded-xl bg-slate-800 p-6 text-white"><p>{today}</p><h1 className="text-xl font-bold">Selamat datang, {user?.name}</h1></header><div className="grid gap-4 md:grid-cols-3">{[["Verifikasi dokumen", review], ["Penilaian", evaluation], ["Review akhir", final]].map(([title, result]) => <section className="rounded-xl bg-white p-5" key={title}><h2>{title}</h2><ApiStatus {...result} /><strong className="text-3xl">{result.meta?.total ?? "—"}</strong></section>)}</div><h2>Pengajuan Terbaru</h2><ApiStatus {...submissions} />{(submissions.data ?? []).map((item) => <Link className="block rounded border bg-white p-4" key={item.submission_id} to={`/hse/pengajuan/detail?submission_id=${item.submission_id}`}>{item.submission_no} — {item.contractor_name} — {item.status}</Link>)}<Link to="/hse/pengajuan">Lihat Semua Pengajuan</Link></main>;
}
