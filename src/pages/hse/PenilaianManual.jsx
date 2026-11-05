<<<<<<< HEAD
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
=======
import { FileText, Upload, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bread } from "./PengajuanCSMSHSE";

const initialCriteria = [["Kelengkapan Dokumen", "20%", 85, "Validasi dokumen kebijakan, standar operasional K3LL, serta sertifikasi instansi resmi."], ["Kepatuhan K3", "25%", 78, "Evaluasi kepatuhan personel di lapangan terhadap pemakaian APD dan standar zonasi risiko."], ["Kapasitas Teknis", "20%", 90, "Penilaian kecukupan alat berat, sertifikasi kelayakan, dan kompetensi mesin utama proyek."], ["Pengalaman Proyek", "15%", 80, "Riwayat pekerjaan sejenis dalam 3 tahun terakhir tanpa fatal accident."], ["Manajemen Risiko", "20%", 75, "Ketersediaan dokumen JSA dan mitigasi tanggap darurat lokasi."]];
export default function PenilaianManual() {
  const navigate = useNavigate(); const [criteria, setCriteria] = useState(initialCriteria); const [notes, setNotes] = useState({}); const [evidence, setEvidence] = useState(null); const [message, setMessage] = useState("");
  const total = useMemo(() => criteria.reduce((sum, item) => sum + (Number(item[2]) * Number(item[1].replace("%", ""))) / 100, 0), [criteria]);
  const setScore = (index, value) => setCriteria((old) => old.map((item, itemIndex) => itemIndex === index ? [item[0], item[1], value, item[3]] : item));
  const send = () => { if (criteria.some((item) => item[2] === "" || Number(item[2]) < 0 || Number(item[2]) > 100)) { setMessage("Periksa kembali skor. Nilai harus 0–100."); return; } setMessage("Penilaian simulasi dikirim. Lanjutkan ke keputusan akhir."); };
  return <main className="space-y-4 p-5 lg:p-6"><Bread items={["Dasbor", "Pengajuan", "Penilaian Manual"]} /><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><h2 className="text-lg font-bold text-slate-800">PT Barata Utama</h2><span className="rounded bg-amber-100 px-2 py-1 text-[9px] font-semibold text-amber-700">PENILAIAN MANUAL</span></div><div className="flex gap-2"><button type="button" onClick={() => setMessage("Draf tersimpan pada sesi frontend.")} className="rounded border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600">Simpan Draf</button><button type="button" onClick={send} className="rounded bg-[#1d3c67] px-3 py-2 text-[10px] font-semibold text-white">Kirim Penilaian</button></div></div>{message && <p className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-700">{message}</p>}<div className="grid gap-4 xl:grid-cols-5"><section className="space-y-3 xl:col-span-3">{criteria.map(([title, weight, score, description], index) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-4"><div className="flex items-center justify-between gap-3"><p className="text-xs font-bold text-slate-800">{title} <span className="font-normal text-slate-400">(Bobot: {weight})</span></p><label className="text-[10px] text-slate-500">Nilai (1-100): <input type="number" min="0" max="100" value={score} onChange={(event) => setScore(index, event.target.value)} className="ml-2 w-14 rounded border border-slate-200 px-2 py-1 font-bold text-slate-800" /></label></div><p className="mt-3 text-[9px] text-slate-500">{description}</p><div className="mt-3 flex items-center gap-3"><div className="h-1.5 flex-1 rounded bg-slate-200"><div className="h-1.5 rounded bg-[#1d3c67]" style={{ width: `${Math.min(100, Math.max(0, Number(score || 0)))}%` }} /></div><span className="text-[10px] font-bold text-slate-700">{score}%</span></div><input value={notes[index] || ""} onChange={(event) => setNotes((old) => ({ ...old, [index]: event.target.value }))} className="mt-3 w-full rounded bg-slate-100 px-3 py-2 text-[10px] outline-none" placeholder="Masukkan catatan evaluasi di sini..." /></article>)}<div className="rounded-xl border border-blue-200 bg-sky-50 p-4"><p className="text-[10px] font-semibold text-blue-700">Total Skor Akhir Tertimbang</p><div className="flex justify-between"><p className="text-[9px] text-slate-500">Kalkulasi otomatis berdasarkan parameter input lapangan.</p><p className="text-2xl font-bold text-blue-600">{total.toFixed(1)}</p></div></div></section><aside className="space-y-3 xl:col-span-2"><section className="rounded-xl border border-slate-200 bg-white p-4"><h3 className="text-xs font-bold text-slate-800">Dokumen Referensi Mitra</h3>{["Kebijakan K3LL Rekanan.pdf", "Sertifikasi AK3U - Supriadi.pdf", "Daftar Inventaris APD Proyek.pdf"].map((name) => <div className="mt-2 flex items-center justify-between rounded bg-slate-50 p-2 text-[9px] text-slate-600" key={name}>{name}<button type="button" className="rounded bg-[#1d3c67] px-2 py-1 text-white">Pratinjau</button></div>)}</section><section className="rounded-xl border border-slate-200 bg-white p-4"><h3 className="text-xs font-bold text-slate-800">Tambah Temuan Lapangan</h3><select className="mt-3 w-full rounded border border-slate-200 p-2 text-[10px]"><option>Sertifikasi Kadaluarsa / Tidak Lengkap</option><option>Ketidaksesuaian APD</option><option>Dokumen Perlu Revisi</option></select><textarea className="mt-3 min-h-20 w-full rounded border border-slate-200 p-2 text-[10px]" placeholder="Tuliskan ketidaksesuaian yang ditemukan di lapangan..." /><p className="mt-3 text-[10px] font-semibold text-slate-600">Tingkat Risiko</p><div className="mt-2 flex gap-3 text-[9px] text-slate-600"><label><input type="radio" name="risk" /> Rendah</label><label><input type="radio" name="risk" defaultChecked /> Sedang</label><label><input type="radio" name="risk" /> Tinggi</label></div><label className="mt-3 grid cursor-pointer place-items-center rounded border-2 border-dashed border-slate-200 p-5 text-[9px] text-slate-500 hover:border-blue-400"><input type="file" className="hidden" accept="image/*,.pdf" onChange={(event) => setEvidence(event.target.files?.[0] || null)} /><Upload className="mb-1 h-4" />Klik untuk Unggah Foto Bukti</label>{evidence && <div className="mt-2 flex items-center justify-between rounded bg-slate-50 p-2 text-[9px] text-slate-600"><span className="flex min-w-0 items-center gap-1 truncate"><FileText className="h-3 w-3" />{evidence.name}</span><button type="button" onClick={() => setEvidence(null)} className="text-red-500"><X className="h-3 w-3" /></button></div>}<button type="button" onClick={() => setMessage("Temuan dan bukti file tersimpan pada sesi frontend.")} className="mt-3 w-full rounded bg-[#1d3c67] py-2 text-[10px] font-semibold text-white">Catat Temuan Baru</button></section></aside></div></main>;
>>>>>>> refs/remotes/origin/main
}
