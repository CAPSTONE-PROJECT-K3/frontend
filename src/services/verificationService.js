import api from "./api";
import { unwrap, unwrapList } from "./response";

export async function getVerificationQueue(params = {}) {
  return unwrapList(await api.get("/verification/queue", { params }));
}

export async function assignAuditor(submissionId, payload) {
  return unwrap(await api.post(`/submissions/${submissionId}/assignments`, payload));
}

export async function updateAssignment(assignmentId, payload) {
  return unwrap(await api.put(`/assignments/${assignmentId}`, payload));
}

export async function getMyAssignments(params = {}) {
  return unwrapList(await api.get("/assignments/me", { params }));
}

export async function reviewSubmissionDocument(documentId, payload) {
  return unwrap(await api.put(`/submission-documents/${documentId}/review`, payload));
}

export async function requestSubmissionRevision(submissionId, note) {
  return unwrap(await api.put(`/submissions/${submissionId}/request-revision`, { note }));
}
