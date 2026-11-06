import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import api from "../../services/api";
import { getDocumentVersions } from "../../services/documentService";
import { download } from "../../services/download";
export default function PreviewDokumen() {
  const [params] = useSearchParams(); const { state } = useLocation();
  const documentId = params.get("document_id") || state?.documentId;
  const submissionId = params.get("submission_id") || state?.submissionId;
  const [versions, setVersions] = useState([]); const [selected, setSelected] = useState(""); const [preview, setPreview] = useState(null); const [error, setError] = useState("");
  useEffect(() => { let active = true;
    if (documentId) getDocumentVersions(documentId).then(({ data }) => { if (active) { setVersions(data); setSelected(data[0]?.version_id ?? ""); } }).catch((err) => { if (active) setError(err.response?.data?.message ?? err.message); });
    return () => { active = false; };
  }, [documentId]);
  useEffect(() => { let active = true; let objectUrl;
    if (selected) api.get(`/document-versions/${selected}/download`, { responseType: "blob" }).then(({ data }) => { if (active) { objectUrl = URL.createObjectURL(data); setPreview({ selected, url: objectUrl }); } }).catch((err) => { if (active) setError(err.message); });
    return () => { active = false; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [selected]);
  const url = preview?.selected === selected ? preview.url : "";
  return <main className="space-y-4 p-8"><h1 className="text-xl font-bold">Pratinjau Dokumen</h1>{error && <p role="alert">{error}</p>}{!documentId && <p>Pilih dokumen dari detail pengajuan.</p>}<select aria-label="Versi dokumen" value={selected} onChange={(e) => setSelected(e.target.value)}>{versions.map((v) => <option key={v.version_id} value={v.version_id}>Versi {v.version_no}: {v.file_name}</option>)}</select>{selected && <button onClick={() => download(`/document-versions/${selected}/download`, versions.find((v) => v.version_id === Number(selected))?.file_name ?? "dokumen.pdf").catch((err) => setError(err.message))}>Unduh Dokumen</button>}{url && <iframe title="Dokumen PDF" src={url} className="h-[70vh] w-full border" />}<div className="flex gap-4"><Link to={`/hse/pengajuan/detail?submission_id=${submissionId}`}>Kembali ke Pengajuan</Link><Link to="/hse/pengajuan/ai">Penilaian AI</Link><Link to={`/hse/pengajuan/plagiarisme?submission_id=${submissionId}`}>Deteksi Plagiarisme</Link></div></main>;
}
