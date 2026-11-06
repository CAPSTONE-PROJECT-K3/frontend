import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Send,
  ThumbsUp,
  ThumbsDown,
  Bot,
  ShieldCheck,
  FileSearch,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Bread } from "./PengajuanCSMSHSE";
import {
  getAiEvaluation,
  rejectAiEvaluation,
  startManualEvaluation,
  submitAiApproval,
} from "../../services/aiService";

function getScoreColor(score) {
  if (score >= 85) return { ring: "#22c55e", text: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" };
  if (score >= 70) return { ring: "#3b82f6", text: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" };
  if (score >= 55) return { ring: "#f59e0b", text: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" };
  return { ring: "#ef4444", text: "text-red-600", bg: "bg-red-50", border: "border-red-200" };
}

function getRecommendationStyle(level) {
  if (level.includes("Lulus") && !level.includes("Bersyarat"))
    return { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-800", badge: "bg-emerald-100 text-emerald-700" };
  if (level.includes("Bersyarat"))
    return { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", badge: "bg-amber-100 text-amber-700" };
  return { bg: "bg-red-50", border: "border-red-200", text: "text-red-800", badge: "bg-red-100 text-red-700" };
}

function CircularScore({ score, size = 120 }) {
  const colors = getScoreColor(score);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={radius} fill="none"
          stroke={colors.ring} strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-2xl font-bold ${colors.text}`}>{score}</span>
        <span className="text-[10px] text-slate-500 font-medium">Skor AI</span>
      </div>
    </div>
  );
}

function AspectCard({ aspect }) {
  const colors = getScoreColor(aspect.score);
  return (
    <div className={`rounded-xl border p-4 ${colors.bg} ${colors.border}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold tracking-wide text-slate-500 uppercase">{aspect.title}</span>
        <span className={`text-sm font-bold ${colors.text}`}>Skor: {aspect.score}</span>
      </div>
      <p className={`text-sm font-semibold mb-1 ${colors.text}`}>{aspect.status}</p>
      <p className="text-xs text-slate-600 leading-relaxed">{aspect.description}</p>
      <div className="mt-3 h-1.5 rounded-full bg-white/60">
        <div
          className="h-1.5 rounded-full transition-all duration-700"
          style={{ width: `${aspect.score}%`, backgroundColor: colors.ring }}
        />
      </div>
    </div>
  );
}

function FindingItem({ finding }) {
  const isCritical = finding.type === "critical";
  return (
    <li className={`flex gap-3 rounded-lg p-3 ${isCritical ? "bg-red-50" : "bg-emerald-50"}`}>
      <span className="mt-0.5 flex-shrink-0">
        {isCritical
          ? <AlertCircle className="h-4 w-4 text-red-500" />
          : <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
      </span>
      <p className="text-xs text-slate-700 leading-relaxed">{finding.text}</p>
    </li>
  );
}

function ApprovalModal({ action, onConfirm, onCancel, loading }) {
  const [notes, setNotes] = useState("");
  const isApprove = action === "approve";
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className={`rounded-t-2xl p-5 ${isApprove ? "bg-emerald-50" : "bg-red-50"}`}>
          <div className="flex items-center gap-3">
            <div className={`rounded-full p-2.5 ${isApprove ? "bg-emerald-100" : "bg-red-100"}`}>
              {isApprove
                ? <ThumbsUp className="h-5 w-5 text-emerald-600" />
                : <ThumbsDown className="h-5 w-5 text-red-600" />}
            </div>
            <div>
              <h3 className={`text-sm font-bold ${isApprove ? "text-emerald-900" : "text-red-900"}`}>
                {isApprove ? "Setujui Rekomendasi AI" : "Tolak Hasil AI"}
              </h3>
              <p className={`text-xs mt-0.5 ${isApprove ? "text-emerald-700" : "text-red-700"}`}>
                {isApprove
                  ? "Hasil AI akan disetujui sebagai bagian penilaian; keputusan akhir tetap terpisah"
                  : "Pengajuan akan dialihkan ke evaluasi manual"}
              </p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Catatan {isApprove ? "(opsional)" : "(wajib)"}
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={isApprove
              ? "Tambahkan catatan keputusan jika diperlukan..."
              : "Jelaskan alasan penolakan hasil AI..."}
            className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="flex-1 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => onConfirm(notes)}
              disabled={loading || (!isApprove && !notes.trim())}
              className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-bold text-white transition-colors disabled:opacity-50 ${
                isApprove ? "bg-emerald-600 hover:bg-emerald-700" : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
              {loading ? "Memproses..." : isApprove ? "Ya, Setujui" : "Ya, Tolak"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuccessToast({ message }) {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-3 rounded-xl bg-slate-900 px-5 py-3.5 shadow-2xl">
        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
        <p className="text-xs font-semibold text-white">{message}</p>
      </div>
    </div>
  );
}

export default function DetailPenilaianAI() {
  const [params] = useSearchParams();
  const id = params.get("evaluation_id");
  return <EvaluationDetails key={id} id={id} />;
}

function EvaluationDetails({ id }) {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState(id ? "" : "Pilih hasil dari halaman Penilaian AI.");
  useEffect(() => {
    let active = true;
    if (!id) return;
    getAiEvaluation(id).then((result) => { if (active) setData(result); })
      .catch((err) => { if (active) setError(err.response?.data?.message ?? err.message); });
    return () => { active = false; };
  }, [id]);
  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const recStyle = getRecommendationStyle(data?.recommendationLevel ?? "");

  async function handleConfirm(notes) {
    setLoading(true);
    try {
      if (modal === "reject") {
        const manual = await rejectAiEvaluation(data.evaluationId, notes);
        navigate(`/hse/pengajuan/manual?evaluation_id=${manual.evaluation_id}`);
        return;
      }
      const result = await submitAiApproval(data.evaluationId, notes);
      setModal(null);
      setToast(result.message);
      setTimeout(() => { setToast(null); navigate("/hse/pengajuan"); }, 2500);
    } catch (err) {
      setError(err.response?.data?.message ?? err.message);
      setModal(null);
    } finally {
      setLoading(false);
    }
  }

  if (!data) return <main className="p-8"><p role="status">{error || "Memuat hasil AI…"}</p></main>;

  return (
    <main className="space-y-5 p-5 lg:p-8">
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <Bread items={["Beranda", "Penilaian AI", `Hasil #${data.submissionId}`]} />

      <div>
        <h1 className="text-lg font-bold text-slate-800">Pratinjau Detail Penilaian AI</h1>
        <p className="text-xs text-slate-500 mt-0.5">Scoring terperinci bertenaga AI beserta rekomendasi keselamatan kerja</p>
      </div>

      {data.rejectionNote && <p className="text-red-700">Alasan penolakan: {data.rejectionNote}</p>}
      {/* Company Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div>
          <h2 className="text-base font-bold text-slate-800">{data.companyName}</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Hasil Penilaian AI: {data.evaluatedAt}
            <span className="mx-2 text-slate-300">•</span>
            <span className="text-indigo-600 font-semibold">Tingkat Kepercayaan AI: {data.confidenceRate}%</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[11px] font-semibold text-indigo-700 whitespace-nowrap">
          <Bot className="h-3.5 w-3.5" />
          Hasil Penilaian Sistem Otomatis
        </span>
      </div>

      {/* Score + Recommendation */}
      <div className={`rounded-xl border p-5 ${recStyle.bg} ${recStyle.border}`}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <CircularScore score={data.totalScore} size={120} />
          <div className="flex-1 text-center sm:text-left">
            <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold mb-2 ${recStyle.badge}`}>Rekomendasi AI</span>
            <h2 className={`text-lg font-bold ${recStyle.text}`}>{data.recommendationLevel}</h2>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed max-w-xl">{data.recommendationNote}</p>
          </div>
        </div>
      </div>

      {/* Aspect Cards */}
      <div>
        <h3 className="text-sm font-bold text-slate-700 mb-3">Breakdown Penilaian per Aspek K3LL</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {data.aspects.map((aspect) => <AspectCard key={aspect.key} aspect={aspect} />)}
        </div>
      </div>

      {/* Findings + Estimates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-lg bg-amber-100 p-1.5"><FileSearch className="h-4 w-4 text-amber-600" /></div>
            <h3 className="text-sm font-bold text-slate-800">Temuan & Anomali Utama AI</h3>
          </div>
          <ul className="space-y-2">{data.findings.map((f) => <FindingItem key={f.id} finding={f} />)}</ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-lg bg-indigo-100 p-1.5"><ShieldCheck className="h-4 w-4 text-indigo-600" /></div>
            <h3 className="text-sm font-bold text-slate-800">Perbandingan Estimasi Penilaian</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-4 text-center">
              <p className="text-[10px] text-slate-500 font-semibold mb-1">Estimasi Nilai AI</p>
              <p className="text-2xl font-bold text-indigo-700">{data.estimates.aiScore}</p>
              <p className="text-[10px] text-indigo-500 mt-1">Berdasarkan dokumen digital</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
              <p className="text-[10px] text-slate-500 font-semibold mb-1">Target Nilai Manual</p>
              <p className="text-2xl font-bold text-slate-400">{data.estimates.manualTarget}</p>
              <p className="text-[10px] text-slate-400 mt-1">Belum diselesaikan auditor</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] text-slate-500 mb-1">
              <span>Tingkat Kepercayaan AI</span>
              <span className="font-semibold text-indigo-600">{data.confidenceRate}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${data.confidenceRate}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <button
          type="button"
          disabled={loading}
          onClick={async () => {
            setLoading(true); setError("");
            try {
              const manual = await startManualEvaluation(data.evaluationId);
              navigate(`/hse/pengajuan/manual?evaluation_id=${manual.evaluation_id}`);
            } catch (err) { setError(err.response?.data?.message ?? err.message); }
            finally { setLoading(false); }
          }}
          className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Send className="h-3.5 w-3.5" />
          Kirim ke Evaluasi Manual
        </button>
        <div className="flex gap-3">
          <button type="button" disabled={data.status !== "DRAFT" || loading} onClick={() => setModal("reject")} className="rounded-lg border border-red-300 px-5 py-2.5 text-xs font-semibold text-red-600 disabled:opacity-50">Tolak Hasil AI</button>
          <button
            type="button"
            disabled={data.status !== "DRAFT" || loading}
            onClick={() => setModal("approve")}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Setujui Hasil AI
          </button>
        </div>
      </div>

      {modal && (
        <ApprovalModal
          action={modal}
          loading={loading}
          onConfirm={handleConfirm}
          onCancel={() => setModal(null)}
        />
      )}
      {toast && <SuccessToast message={toast} />}
    </main>
  );
}
