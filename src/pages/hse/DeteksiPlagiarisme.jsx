import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Bread } from "./PengajuanCSMSHSE";
import { getDocumentChecklist } from "../../services/submissionService";
import { getDocumentVersions } from "../../services/documentService";
import { getPlagiarismChecks, getPlagiarismCheck, triggerPlagiarismCheck } from "../../services/aiService";

export default function DeteksiPlagiarisme() {
  const [params] = useSearchParams();
  const submissionId = params.get("submission_id");
  return <PlagiarismDetails key={submissionId} submissionId={submissionId} />;
}

function PlagiarismDetails({ submissionId }) {
  const [documents, setDocuments] = useState([]);
  const [checkId, setCheckId] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(!!submissionId);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    if (!submissionId) return;
    Promise.all([getDocumentChecklist(submissionId), getPlagiarismChecks(submissionId)])
      .then(([checklist, checks]) => {
        if (active) setDocuments(checklist.items.filter((item) => item.submission_document?.latest_version).map((item) => ({
          ...item, check: checks.items.find((check) => check.submission_document_id === item.submission_document.submission_document_id),
        })));
      }).catch((err) => { if (active) setError(err.response?.data?.message ?? err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [submissionId]);
  useEffect(() => {
    if (!checkId) return;
    let active = true;
    let timer;
    async function refresh() {
      try {
        const data = await getPlagiarismCheck(checkId);
        if (!active) return;
        setResult(data);
        if (["PENDING", "PROCESSING"].includes(data.status)) timer = setTimeout(refresh, 3000);
      } catch (err) { if (active) setError(err.response?.data?.message ?? err.message); }
    }
    refresh();
    return () => { active = false; clearTimeout(timer); };
  }, [checkId]);
  async function run(item) {
    setError(""); setLoading(true); setResult(null); setCheckId(null);
    try {
      if (item.check) { setCheckId(item.check.plagiarism_check_id); return; }
      const { data } = await getDocumentVersions(item.submission_document.submission_document_id);
      const version = data.reduce((latest, row) => !latest || row.version_no > latest.version_no ? row : latest, null);
      if (!version) throw new Error("Versi dokumen tidak tersedia.");
      const check = await triggerPlagiarismCheck(version.version_id);
      setDocuments((rows) => rows.map((row) => row.document_type_id === item.document_type_id ? { ...row, check } : row));
      setCheckId(check.plagiarism_check_id);
    } catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setLoading(false); }
  }
  return <main className="space-y-5 p-5 lg:p-8">
    <Bread items={["Beranda", "Deteksi Plagiarisme"]} />
    <h1 className="text-lg font-bold">Deteksi Plagiarisme</h1>
    <Link className="text-indigo-600" to="/hse/pengajuan/ai">Pilih pengajuan di Penilaian AI</Link>
    <p>Hasil kemiripan membantu peninjauan petugas dan bukan keputusan akhir plagiarisme.</p>
    {error && <p role="alert" className="text-red-600">{error}</p>}
    {loading && <p role="status">Memuat…</p>}
    {submissionId && !loading && !documents.length && <p>Belum ada dokumen yang diunggah.</p>}
    {documents.map((item) => <section key={item.document_type_id} className="flex justify-between rounded-xl bg-white p-4">
      <span>{item.name} — {item.submission_document.latest_version.file_name}</span>
      <button className="text-indigo-600 disabled:opacity-50" disabled={loading || ["PENDING", "PROCESSING"].includes(result?.status)} onClick={() => run(item)}>{item.check ? "Lihat Pemeriksaan" : "Periksa Dokumen"}</button>
    </section>)}
    {result && <section className="space-y-3 rounded-xl bg-white p-5" aria-live="polite">
      <h2 className="font-bold">Status: {result.status}</h2>
      {result.status === "COMPLETED" && <><p>Skor kemiripan: {result.similarity_score}%</p><p>{result.is_risk_flagged ? "Perlu peninjauan risiko" : "Di bawah ambang risiko"}</p></>}
      <p>{result.result_summary}</p>
      {result.matched && <p>Pembanding: {result.matched.contractor_name} / {result.matched.submission_no}</p>}
    </section>}
  </main>;
}
