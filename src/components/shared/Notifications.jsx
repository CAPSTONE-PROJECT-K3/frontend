import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import useApi from "../../hooks/useApi";
import ApiStatus, { Pagination } from "./ApiStatus";
export default function Notifications({ hse = false, compact = false }) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const result = useApi(`/notifications?page=${page}&limit=${compact ? 5 : 10}${filter ? "&is_read=false" : ""}${category ? `&category=${encodeURIComponent(category)}` : ""}`);
  async function mark(id) {
    try { await api.put(id ? `/notifications/${id}/read` : "/notifications/read-all"); setError(""); window.dispatchEvent(new Event("notifications-changed")); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
  }
  return <section className="space-y-3 p-5"><h1 className="font-bold">Notifikasi ({result.meta?.unread_count ?? 0} belum dibaca)</h1><div className="flex gap-3"><button onClick={() => mark()}>Tandai Semua Dibaca</button><label><input type="checkbox" checked={!!filter} onChange={(e) => { setFilter(e.target.checked ? "unread" : ""); setPage(1); }} /> Belum dibaca</label></div><select aria-label="Kategori notifikasi" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}><option value="">Semua kategori</option>{["Pengajuan", "Dokumen", "Evaluasi", "Penilaian", "Keputusan"].map((value) => <option key={value}>{value}</option>)}</select><ApiStatus loading={result.loading} error={error || result.error} />
    {(result.data ?? []).map((item) => <article key={item.notification_id} className="rounded border bg-white p-3"><h2 className="font-semibold">{item.title}</h2><p>{item.message}</p><small>{new Date(item.created_at).toLocaleString("id-ID")}</small><div className="flex gap-3">{!item.is_read && <button onClick={() => mark(item.notification_id)}>Tandai Dibaca</button>}{item.submission_id && <Link to={hse ? `/hse/pengajuan/detail?submission_id=${item.submission_id}` : `/status-pengajuan?submission_id=${item.submission_id}`}>Lihat Pengajuan</Link>}</div></article>)}
    {!result.loading && !result.error && !result.data?.length && <p>Belum ada notifikasi.</p>}
    {!compact && <Pagination page={page} meta={result.meta} onChange={setPage} />}
  </section>;
}
