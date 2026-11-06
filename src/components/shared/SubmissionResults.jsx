import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../services/api";
import { unwrap } from "../../services/response";
import useApi from "../../hooks/useApi";
import ApiStatus, { Pagination } from "./ApiStatus";
import { download } from "../../services/download";

export default function SubmissionResults({ contractor = false }) {
  const [params, setParams] = useSearchParams();
  const [page, setPage] = useState(1); const [search, setSearch] = useState("");
  const list = useApi(`/submissions?page=${page}&search=${encodeURIComponent(search)}`);
  const id = params.get("submission_id");
  const [decision, setDecision] = useState(null); const [evaluations, setEvaluations] = useState(null);
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false); const [revision, setRevision] = useState(0);
  const findings = useApi(id ? `/submissions/${id}/findings` : null);
  const submission = useApi(id ? `/submissions/${id}` : null);
  const [choice, setChoice] = useState("QUALIFIED");
  const [previous, setPrevious] = useState({ id, contractor, revision });
  if (previous.id !== id || previous.contractor !== contractor || previous.revision !== revision) {
    setPrevious({ id, contractor, revision }); setDecision(null); setEvaluations(null); setError("");
  }
  useEffect(() => {
    let active = true;
    if (!id) return;
    async function load() {
      try {
        const result = await api.get(`/submissions/${id}/decision`).catch((err) => { if (err.response?.status === 404) return null; throw err; });
        const scores = contractor ? null : unwrap(await api.get(`/submissions/${id}/evaluations`));
        if (active) { setDecision(result ? unwrap(result) : null); setEvaluations(scores); }
      } catch (err) { if (active) setError(err.response?.data?.message ?? err.message); }
    }
    load(); return () => { active = false; };
  }, [id, contractor, revision]);
  async function decide(event) {
    event.preventDefault(); setBusy(true); setError("");
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const payload = { decision: choice, note: fields.note, reason: fields.reason };
    if (choice !== "REJECTED") payload.qualification = { level: fields.level, valid_from: `${fields.valid_from}T00:00:00Z`, valid_until: `${fields.valid_until}T00:00:00Z` };
    try { await api.post(`/submissions/${id}/decision`, payload); setRevision((x) => x + 1); submission.reload(); list.reload(); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  async function finding(event) {
    event.preventDefault(); const form = event.currentTarget; setBusy(true);
    try { const data = new FormData(form); if (!data.get("evidence")?.size) data.delete("evidence"); await api.post(`/submissions/${id}/findings`, data); form.reset(); findings.reload(); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="space-y-5 p-8"><h1 className="text-xl font-bold">{contractor ? "Hasil Penilaian" : "Riwayat Evaluasi dan Keputusan"}</h1><input aria-label="Cari pengajuan" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari pengajuan" className="rounded border p-2" /><ApiStatus loading={list.loading} error={error || list.error} /><select aria-label="Pilih pengajuan" className="block w-full rounded border p-2" value={id ?? ""} onChange={(e) => setParams({ submission_id: e.target.value })}><option value="">Pilih pengajuan</option>{(list.data ?? []).map((item) => <option key={item.submission_id} value={item.submission_id}>{item.submission_no} — {item.contractor_name} — {item.status}</option>)}</select><Pagination page={page} meta={list.meta} onChange={setPage} />
    {!contractor && <div className="flex gap-4">{["pdf", "docx"].map((format) => <button key={format} onClick={() => download(`/reports/evaluations/export?format=${format}&search=${encodeURIComponent(search)}`, `rekap.${format}`).catch((err) => setError(err.message))}>Unduh Rekap {format.toUpperCase()}</button>)}</div>}
    {id && <><ApiStatus {...submission} /><section className="space-y-3 rounded-xl bg-white p-5"><h2>{submission.data?.submission_no}</h2><p>Status: {submission.data?.status}</p>{decision ? <><h3>Keputusan: {decision.decision}</h3><p>Skor Akhir: {decision.final_score}</p><p>{decision.note}</p><p>{decision.reason}</p>{decision.decision !== "REJECTED" && <button onClick={() => download(`/submissions/${id}/qualification/download`, `kualifikasi-${id}.pdf`).catch((err) => setError(err.message))}>Unduh Sertifikat Kualifikasi</button>}</> : <p>Keputusan akhir belum tersedia.</p>}
      {evaluations && <><p>Skor AI: {evaluations.score_preview.ai_score ?? "—"} | Manual: {evaluations.score_preview.manual_score ?? "—"} | Gabungan: {evaluations.score_preview.final_score ?? "—"}</p>{evaluations.evaluations.map((item) => <Link className="mr-4 inline-block text-indigo-600" key={item.evaluation_id} to={`/hse/pengajuan/${item.type === "AI" ? "ai/detail" : "manual"}?evaluation_id=${item.evaluation_id}`}>{item.type} — {item.rejected_at ? "Ditolak" : item.status}</Link>)}</>}
    </section>
    <section className="space-y-3 rounded-xl bg-white p-5"><h2>Temuan dan Catatan</h2><ApiStatus {...findings} />{(findings.data ?? []).map((item) => <article className="border-b py-2" key={item.finding_id}><b>{item.finding_type} — {item.severity}</b><p>{item.description}</p>{item.evidence_path && <a href={new URL(item.evidence_path, new URL(api.defaults.baseURL, window.location.origin)).href} target="_blank" rel="noreferrer">Bukti</a>}</article>)}</section>
    {!contractor && <form onSubmit={finding} className="space-y-3 rounded-xl bg-white p-5"><h2>Catat Temuan Lapangan</h2><label className="block">Jenis temuan<input name="finding_type" required className="ml-2 border p-2" /></label><label className="block">Deskripsi<textarea name="description" required className="block w-full border p-2" /></label><label>Tingkat risiko<select name="severity" className="ml-2 border p-2">{["LOW", "MEDIUM", "HIGH", "CRITICAL"].map((v) => <option key={v}>{v}</option>)}</select></label><label className="block">Bukti<input name="evidence" type="file" /></label><button disabled={busy}>Simpan Temuan</button></form>}
    {!contractor && !decision && submission.data?.status === "FINAL_REVIEW" && <form onSubmit={decide} className="space-y-3 rounded-xl bg-white p-5"><h2>Keputusan Akhir</h2><select aria-label="Keputusan" value={choice} onChange={(e) => setChoice(e.target.value)}>{["QUALIFIED", "CONDITIONAL", "REJECTED"].map((v) => <option key={v}>{v}</option>)}</select><label className="block">Catatan<textarea name="note" className="block w-full border p-2" /></label><label className="block">Alasan<textarea required={choice !== "QUALIFIED"} name="reason" className="block w-full border p-2" /></label>{choice !== "REJECTED" && <><label className="block">Tingkat kualifikasi<input name="level" required className="ml-2 border p-2" /></label><label className="block">Berlaku sejak<input name="valid_from" type="date" required /></label><label className="block">Berlaku sampai<input name="valid_until" type="date" required /></label></>}<button disabled={busy}>Simpan Keputusan Akhir</button></form>}</>}
  </main>;
}
