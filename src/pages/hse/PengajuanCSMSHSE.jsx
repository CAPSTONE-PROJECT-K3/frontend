import useApi from "../../hooks/useApi";
import ApiStatus, { Pagination } from "../../components/shared/ApiStatus";
import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const breadcrumbRoutes = {
  Beranda: "/hse",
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
export default function PengajuanCSMSHSE() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState(() => searchParams.get("search") ?? "");
  const urlSearch = searchParams.get("search") ?? "";
  const [previousSearch, setPreviousSearch] = useState(urlSearch);
  if (previousSearch !== urlSearch) {
    setPreviousSearch(urlSearch); setQuery(urlSearch); setPage(1);
  }
  const result = useApi(`/submissions?page=${page}&search=${encodeURIComponent(query)}`);
  return <main className="space-y-5 p-8"><Bread items={["Beranda", "Pengajuan CSMS"]} /><h1 className="text-xl font-bold">Pengajuan yang Ditugaskan</h1><input aria-label="Cari pengajuan" className="rounded border p-2" placeholder="Cari pengajuan" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} /><ApiStatus {...result} /><section className="rounded-xl bg-white p-5"><table className="w-full text-left"><thead><tr><th>Pengajuan</th><th>Kontraktor</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{(result.data ?? []).map((item) => <tr className="border-t" key={item.submission_id}><td className="py-3">{item.submission_no}</td><td>{item.contractor_name}</td><td>{item.status}</td><td><button onClick={() => navigate(`/hse/pengajuan/detail?submission_id=${item.submission_id}`)}>Tinjau</button></td></tr>)}</tbody></table>{!result.loading && !result.data?.length && <p>Belum ada pengajuan.</p>}</section><Pagination page={page} meta={result.meta} onChange={setPage} /></main>;
}
