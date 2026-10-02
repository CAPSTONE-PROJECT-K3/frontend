import api from "./api";

export async function uploadSubmissionDocument(submissionId, documentType, file) {
  const formData = new FormData();
  formData.append("document_type", documentType);
  formData.append("file", file);

  const { data } = await api.post(
    `/submissions/${submissionId}/documents`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  );

  return data.data;
}
