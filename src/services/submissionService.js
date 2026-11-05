import api from "./api";
import { unwrap, unwrapList } from "./response";

export async function getSubmissions(params = {}) {
  return unwrapList(await api.get("/submissions", { params }));
}

export async function createSubmission(payload) {
  return unwrap(await api.post("/submissions", payload));
}

export async function getSubmission(id) {
  return unwrap(await api.get(`/submissions/${id}`));
}

export async function updateSubmission(id, payload) {
  return unwrap(await api.put(`/submissions/${id}`, payload));
}

export async function getDocumentChecklist(id) {
  return unwrap(await api.get(`/submissions/${id}/document-checklist`));
}

export async function submitSubmission(id) {
  return unwrap(await api.post(`/submissions/${id}/submit`));
}

export async function getSubmissionStatusHistory(id) {
  return unwrapList(await api.get(`/submissions/${id}/status-history`));
}
