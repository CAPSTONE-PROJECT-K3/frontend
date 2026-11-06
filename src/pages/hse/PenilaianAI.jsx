import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bread } from "./PengajuanCSMSHSE";
import { getSubmissions } from "../../services/submissionService";
import { getAiEvaluations, triggerAiEvaluation } from "../../services/aiService";

export default function PenilaianAI() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getSubmissions({ page }).then(async ({ data, meta }) => {
      const rows = await Promise.all(data.map(async (row) => ({ ...row,
        evaluation: (await getAiEvaluations(row.submission_id)).evaluations.find((item) => item.type === "AI"),
      })));
      if (active) { setRows(rows); setLastPage(meta.total_pages ?? 1); }
    }).catch((err) => { if (active) setError(err.response?.data?.message ?? err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [page]);
  async function run(id) {
    setRunning(id); setError("");
    try {
      const result = await triggerAiEvaluation(id);
      navigate(`/hse/pengajuan/ai/detail?evaluation_id=${result.evaluation_id}`);
    } catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setRunning(null); }
  }
  return <main className="space-y-5 p-5 lg:p-8">
    <Bread items={["Beranda", "Penilaian AI"]} />
    <h1 className="text-lg font-bold">Penilaian AI Kontraktor</h1>
    <p className="text-sm">Hasil AI disimpan sebagai draft untuk direview auditor. Proses dapat memerlukan beberapa menit.</p>
    {error && <p role="alert" className="text-red-600">{error}</p>}
    {loading ? <p>Memuat pengajuan…</p> : <section className="overflow-x-auto rounded-xl bg-white p-4">
      <table className="w-full text-left text-sm"><thead><tr><th>Kontraktor</th><th>Pengajuan</th><th>Status</th><th>Skor AI</th><th>Aksi</th></tr></thead>
        <tbody>{rows.map((row) => <tr key={row.submission_id} className="border-t">
          <td className="py-4">{row.contractor_name}</td><td>{row.submission_no}</td><td>{row.evaluation?.rejected_at ? "Ditolak" : row.evaluation?.status ?? row.status}</td><td>{row.evaluation?.score ?? "—"}</td>
          <td className="space-x-3"><button disabled={running !== null || (!row.evaluation && row.status !== "EVALUATION")} onClick={() => row.evaluation ? navigate(`/hse/pengajuan/ai/detail?evaluation_id=${row.evaluation.evaluation_id}`) : run(row.submission_id)} className="text-indigo-600 disabled:opacity-50">{running === row.submission_id ? "Memproses…" : row.evaluation ? "Lihat Hasil AI" : "Jalankan AI"}</button>
            <button onClick={() => navigate(`/hse/pengajuan/plagiarisme?submission_id=${row.submission_id}`)} className="text-emerald-700">Plagiarisme</button></td>
        </tr>)}</tbody></table>{!rows.length && <p>Belum ada pengajuan.</p>}
    </section>}
    <div className="flex gap-4"><button disabled={loading || page === 1} onClick={() => { setLoading(true); setError(""); setPage(page - 1); }}>Sebelumnya</button><span>{page} / {lastPage}</span><button disabled={loading || page >= lastPage} onClick={() => { setLoading(true); setError(""); setPage(page + 1); }}>Berikutnya</button></div>
  </main>;
}
