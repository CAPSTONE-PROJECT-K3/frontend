import { useState } from "react";
import { Link, useLocation, useSearchParams, useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import ApiStatus from "../../components/shared/ApiStatus";
import api from "../../services/api";
import { uploadSubmissionDocument, uploadDocumentVersion, getDocumentVersions } from "../../services/documentService";
import { submitSubmission } from "../../services/submissionService";
import { download } from "../../services/download";
export default function UnggahDokumen() {
  const { state } = useLocation(); const [params] = useSearchParams(); const navigate = useNavigate();
  const id = params.get("submission_id") || state?.submissionId;
  const checklist = useApi(id ? `/submissions/${id}/document-checklist` : null);
  const submission = useApi(id ? `/submissions/${id}` : null);
  const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const editable = ["DRAFT", "REVISION"].includes(submission.data?.status);
  async function upload(event, item) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    const form = new FormData(event.currentTarget); const file = form.get("file");
    const dates = { valid_from: form.get("valid_from"), valid_until: form.get("valid_until") };
    try {
      if (item.submission_document) await uploadDocumentVersion(item.submission_document.submission_document_id, file, dates);
      else await uploadSubmissionDocument(id, item.document_type_id, file, dates);
      setMessage("Dokumen tersimpan di server."); checklist.reload();
    } catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  async function remove(item) {
    if (!window.confirm(`Hapus dokumen ${item.name} dari draft?`)) return;
    setBusy(true);
    try { await api.delete(`/submission-documents/${item.submission_document.submission_document_id}`); checklist.reload(); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  async function view(item) {
    try { const { data } = await getDocumentVersions(item.submission_document.submission_document_id); if (data[0]) await download(`/document-versions/${data[0].version_id}/download`, data[0].file_name); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
  }
  async function submit() {
    if (!agreed) { setError("Konfirmasi kebenaran dokumen sebelum mengirim."); return; }
    setBusy(true); setError("");
    try { await submitSubmission(id); navigate(`/status-pengajuan?submission_id=${id}`); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="space-y-4 p-8"><h1 className="text-xl font-bold">Unggah Dokumen {submission.data?.submission_no}</h1><Link to="/pengajuan-csms">Kembali ke Pengajuan</Link>{!id && <p>Pilih draft pengajuan terlebih dahulu.</p>}<ApiStatus loading={checklist.loading || submission.loading} error={error || checklist.error || submission.error} /><p role="status">{message}</p>{(checklist.data?.items ?? []).map((item) => <section className="space-y-3 rounded-xl bg-white p-5" key={item.document_type_id}><h2 className="font-bold">{item.name} {item.is_required ? "(Wajib)" : "(Opsional)"}</h2><p>{item.submission_document?.status ?? "Belum diunggah"} — {item.submission_document?.latest_version?.file_name}</p><p>{item.submission_document?.reviewer_note}</p>{item.submission_document && <div className="flex gap-4"><button onClick={() => view(item)}>Unduh Dokumen</button>{submission.data?.status === "DRAFT" && <button disabled={busy} onClick={() => remove(item)}>Hapus Dokumen</button>}</div>}{editable && <form onSubmit={(event) => upload(event, item)} className="space-y-3"><label className="block">Berkas PDF<input type="file" name="file" accept="application/pdf" required /></label>{item.requires_expiry && <><label className="block">Berlaku sejak<input name="valid_from" type="date" required /></label><label className="block">Berlaku sampai<input name="valid_until" type="date" required /></label></>}<button disabled={busy} className="rounded bg-indigo-600 px-4 py-2 text-white">{item.submission_document ? "Unggah Revisi" : "Unggah dan Simpan"}</button></form>}</section>)}{id && editable && <label className="block"><input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} /> Saya menyatakan dokumen yang dikirim benar dan dapat dipertanggungjawabkan.</label>}{id && editable && <button disabled={busy || checklist.loading || !agreed} onClick={submit} className="rounded bg-emerald-700 px-4 py-2 text-white">Kirim Pengajuan</button>}</main>;
}
