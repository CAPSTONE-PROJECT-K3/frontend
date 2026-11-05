import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../services/api";
import { unwrap } from "../../services/response";
import { getEvaluationTemplate } from "../../services/evaluationService";
import { Bread } from "./PengajuanCSMSHSE";

export default function PenilaianManual() {
  const [params] = useSearchParams();
  const id = params.get("evaluation_id");
  const [evaluation, setEvaluation] = useState(null);
  const [details, setDetails] = useState([]);
  const [recommendation, setRecommendation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    let active = true;
    if (!id) return;
    async function load() {
      try {
        const data = unwrap(await api.get(`/evaluations/${id}`));
        if (data.type !== "HUMAN") throw new Error("Evaluasi ini bukan penilaian manual.");
        const template = await getEvaluationTemplate(data.template_id);
        if (!active) return;
        setEvaluation(data); setRecommendation(data.recommendation ?? "");
        setDetails(template.criteria.map((criterion) => ({ ...criterion,
          score: "", note: "", ...data.details.find((detail) => detail.criterion_id === criterion.criterion_id),
        })));
      } catch (err) { if (active) setError(err.response?.data?.message ?? err.message); }
    }
    load();
    return () => { active = false; };
  }, [id]);
  async function save(event) {
    event.preventDefault();
    const complete = event.nativeEvent.submitter?.value === "complete";
    setBusy(true); setError(""); setMessage("");
    try {
      if (!details.length || details.some((item) => item.score === "" || !Number.isFinite(Number(item.score)) || Number(item.score) < 0 || Number(item.score) > 100)) throw new Error("Isi skor 0–100 untuk semua kriteria.");
      await api.put(`/evaluations/${id}`, { recommendation, details: details.map((item) => ({
        criterion_id: item.criterion_id, score: Number(item.score), note: item.note, risk_flag: item.risk_flag ?? null,
      })) });
      if (complete) {
        await api.put(`/evaluations/${id}/complete`);
        setEvaluation((old) => ({ ...old, status: "COMPLETED" }));
      }
      setMessage(complete ? "Penilaian manual selesai. Pengajuan masuk review akhir." : "Draft tersimpan.");
    } catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="space-y-5 p-5 lg:p-8">
    <Bread items={["Beranda", "Penilaian Manual"]} />
    <Link to="/hse/pengajuan/ai" className="text-indigo-600">Kembali ke Penilaian AI</Link>
    {error && <p role="alert" className="text-red-600">{error}</p>}
    {message && <p role="status" className="text-emerald-700">{message}</p>}
    {!id ? <p>Pilih Kirim ke Evaluasi Manual dari hasil penilaian AI.</p> : !evaluation ? <p>Memuat evaluasi…</p> : <form onSubmit={save} className="space-y-4 rounded-xl bg-white p-5">
      <h1 className="font-bold">Penilaian Manual Pengajuan #{evaluation.submission_id} — {evaluation.status}</h1>
      <fieldset disabled={busy || evaluation.status !== "DRAFT"} className="space-y-4">
        {details.map((item, index) => <div key={item.criterion_id} className="grid gap-2 border-b pb-4">
          <label htmlFor={`score-${item.criterion_id}`}>{item.name} (bobot {item.weight}%)</label>
          <input id={`score-${item.criterion_id}`} type="number" min="0" max="100" step="0.01" required value={item.score} onChange={(event) => setDetails((rows) => rows.map((row, i) => i === index ? { ...row, score: event.target.value } : row))} className="rounded border p-2" />
          <label htmlFor={`note-${item.criterion_id}`}>Catatan bukti</label>
          <textarea id={`note-${item.criterion_id}`} value={item.note ?? ""} onChange={(event) => setDetails((rows) => rows.map((row, i) => i === index ? { ...row, note: event.target.value } : row))} className="rounded border p-2" />
        </div>)}
        <label className="block">Rekomendasi<textarea value={recommendation} onChange={(event) => setRecommendation(event.target.value)} className="mt-2 block w-full rounded border p-2" /></label>
        <div className="flex gap-4"><button type="submit" value="draft" className="rounded border px-4 py-2">Simpan Draft</button><button type="submit" value="complete" className="rounded bg-indigo-600 px-4 py-2 text-white">Selesaikan Penilaian</button></div>
      </fieldset>
    </form>}
  </main>;
}
