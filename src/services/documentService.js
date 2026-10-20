import api from "./api";
import { unwrap, unwrapList } from "./response";

function makeFormData(documentTypeId, file, dates = {}) {
  const formData = new FormData();
  formData.append("document_type_id", documentTypeId);
  formData.append("file", file);
  if (dates.valid_from) formData.append("valid_from", dates.valid_from);
  if (dates.valid_until) formData.append("valid_until", dates.valid_until);
  return formData;
}

export async function uploadSubmissionDocument(submissionId, documentTypeId, file, dates) {
  const formData = makeFormData(documentTypeId, file, dates);

  return unwrap(await api.post(
    `/submissions/${submissionId}/documents`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  ));
}

export async function uploadDocumentVersion(documentId, file, dates = {}) {
  const formData = new FormData();
  formData.append("file", file);
  if (dates.valid_from) formData.append("valid_from", dates.valid_from);
  if (dates.valid_until) formData.append("valid_until", dates.valid_until);
  return unwrap(await api.post(`/submission-documents/${documentId}/versions`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  }));
}

export async function getDocumentVersions(documentId) {
  return unwrapList(await api.get(`/submission-documents/${documentId}/versions`));
}
