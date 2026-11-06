import { useState } from "react";
import api from "../../services/api";
import useApi from "../../hooks/useApi";
import ApiStatus from "../../components/shared/ApiStatus";
export default function DocumentSetup() {
  const jobs = useApi("/job-types"); const documents = useApi("/document-types");
  const [job, setJob] = useState(""); const [draft, setDraft] = useState(null); const [error, setError] = useState(""); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false);
  const requirements = useApi(job ? `/job-types/${job}/document-requirements` : null);
  const selected = draft?.source === requirements.data && draft?.job === job ? draft.selected : Object.fromEntries((requirements.data?.requirements ?? []).map((item) => [item.document_type_id, item.is_required ? "required" : "optional"]));
  async function create(event, path, reload) {
    event.preventDefault(); setBusy(true); setError(""); const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (path === "/document-types") data.requires_expiry = data.requires_expiry === "on";
    try { await api.post(path, data); form.reset(); reload(); setMessage("Data tersimpan."); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  async function save() {
    setBusy(true); setError("");
    try { await api.put(`/job-types/${job}/document-requirements`, { requirements: Object.entries(selected).filter(([, value]) => value).map(([id, value]) => ({ document_type_id: Number(id), is_required: value === "required" })) }); setMessage("Persyaratan dokumen tersimpan."); requirements.reload(); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  async function toggle(path, item, reload) {
    setBusy(true);
    try { await api.put(`${path}/${item.job_type_id ?? item.document_type_id}`, { is_active: !item.is_active }); reload(); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="space-y-5 p-8"><h1 className="text-xl font-bold">Jenis Pekerjaan dan Persyaratan Dokumen</h1><ApiStatus loading={jobs.loading || documents.loading} error={error || jobs.error || documents.error} /><p role="status">{message}</p><div className="grid gap-5 md:grid-cols-2">{[["Jenis Pekerjaan", "/job-types", jobs], ["Jenis Dokumen", "/document-types", documents]].map(([title, path, result]) => <section key={path} className="rounded-xl bg-white p-5"><h2 className="font-bold">{title}</h2><form onSubmit={(event) => create(event, path, result.reload)} className="space-y-3"><label className="block">Nama<input name="name" required className="ml-2 border p-2" /></label><label className="block">Deskripsi<textarea name="description" className="block w-full border p-2" /></label>{path === "/document-types" && <><label className="block">Kategori<input name="category" className="ml-2 border p-2" /></label><label><input name="requires_expiry" type="checkbox" /> Memerlukan tanggal berlaku</label></>}<button disabled={busy}>Tambah</button></form>{(result.data ?? []).map((item) => <div className="flex justify-between border-t py-2" key={item.name}><span>{item.name}</span><button disabled={busy} onClick={() => toggle(path, item, result.reload)}>{item.is_active ? "Nonaktifkan" : "Aktifkan"}</button></div>)}</section>)}</div><section className="space-y-3 rounded-xl bg-white p-5"><h2>Atur Checklist</h2><select aria-label="Jenis pekerjaan" value={job} onChange={(e) => setJob(e.target.value)}><option value="">Pilih pekerjaan</option>{(jobs.data ?? []).map((item) => <option key={item.job_type_id} value={item.job_type_id}>{item.name}</option>)}</select><ApiStatus {...requirements} />{job && <>{(documents.data ?? []).map((item) => <label className="block" key={item.document_type_id}>{item.name}<select className="ml-3 border p-2" value={selected[item.document_type_id] ?? ""} onChange={(e) => setDraft({ source: requirements.data, job, selected: { ...selected, [item.document_type_id]: e.target.value } })}><option value="">Tidak digunakan</option><option value="required">Wajib</option><option value="optional">Opsional</option></select></label>)}<button disabled={busy || requirements.loading} onClick={save}>Simpan Persyaratan</button></>}</section></main>;
}
