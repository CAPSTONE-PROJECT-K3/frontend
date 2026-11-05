import api from "./api";
import { unwrap } from "./response";

export async function triggerAiEvaluation(submissionId) {
  return unwrap(await api.post(`/submissions/${submissionId}/evaluations/ai`));
}

export async function getAiEvaluations(submissionId) {
  return unwrap(await api.get(`/submissions/${submissionId}/evaluations`));
}

export async function getAiEvaluation(id) {
  const result = unwrap(await api.get(`/evaluations/${id}`));
  return {
    evaluationId: result.evaluation_id,
    submissionId: result.submission_id,
    status: result.rejected_at ? "REJECTED" : result.status,
    rejectionNote: result.rejection_note,
    companyName: `Pengajuan #${result.submission_id}`,
    evaluatedAt: result.evaluated_at ?? "Menunggu persetujuan auditor",
    confidenceRate: result.confidence == null ? "—" : Math.round(result.confidence * 100),
    totalScore: result.score,
    recommendationLevel: result.rejected_at ? "Hasil AI Ditolak" : result.status === "DRAFT" ? "Menunggu Review" : "Sudah Direview",
    recommendationNote: result.recommendation ?? "Belum ada rekomendasi",
    aspects: result.details.map((item) => ({
      key: item.criterion_id, title: item.name, score: item.score,
      status: item.risk_flag ?? "—", description: item.note,
    })),
    findings: result.details.filter((item) => item.risk_flag && !["NONE", "LOW"].includes(item.risk_flag))
      .map((item) => ({ id: item.criterion_id, type: "critical", text: item.note })),
    estimates: { aiScore: `${result.score} / 100`, manualTarget: "— / 100" },
  };
}

export async function triggerPlagiarismCheck(versionId) {
  return unwrap(await api.post("/plagiarism-checks", { version_id: versionId }));
}

export async function getPlagiarismCheck(id) {
  return unwrap(await api.get(`/plagiarism-checks/${id}`));
}

export async function getPlagiarismChecks(submissionId) {
  return unwrap(await api.get(`/submissions/${submissionId}/plagiarism-checks`));
}

export async function submitAiApproval(evaluationId, notes = "") {
  return (await api.put(`/evaluations/${evaluationId}/approve`, { note: notes })).data;
}

export async function rejectAiEvaluation(evaluationId, note) {
  return unwrap(await api.put(`/evaluations/${evaluationId}/reject`, { note }));
}

export async function startManualEvaluation(evaluationId) {
  return unwrap(await api.post(`/evaluations/${evaluationId}/manual`));
}
