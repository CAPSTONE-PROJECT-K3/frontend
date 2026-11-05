import { useEffect, useState } from "react";
import { assignAuditor, updateAssignment } from "../../services/verificationService";
import { getAuditors } from "../../services/auditorService";
import useApi from "../../hooks/useApi";
import ApiStatus, { Pagination } from "../../components/shared/ApiStatus";
export default function VerificationQueue() {
  const [page, setPage] = useState(1); const [assigned, setAssigned] = useState("false"); const [auditors, setAuditors] = useState([]);
  const [selected, setSelected] = useState(null); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const queue = useApi(`/verification/queue?page=${page}&assigned=${assigned}`);
  useEffect(() => { let active = true; getAuditors({ is_active: true }).then(({ data }) => { if (active) setAuditors(data); }).catch((err) => { if (active) setError(err.response?.data?.message ?? err.message); }); return () => { active = false; }; }, []);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    data.auditor_id = Number(data.auditor_id); data.due_date = data.due_date ? new Date(data.due_date).toISOString() : null;
    try { if (selected.assignment) await updateAssignment(selected.assignment.assignment_id, data); else await assignAuditor(selected.submission_id, data); setSelected(null); queue.reload(); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="space-y-5 p-8"><h1 className="text-xl font-bold">Antrean Verifikasi dan Penugasan</h1><label>Status penugasan<select className="ml-3 border p-2" value={assigned} onChange={(e) => { setAssigned(e.target.value); setPage(1); }}><option value="false">Belum ditugaskan</option><option value="true">Sudah ditugaskan</option></select></label><ApiStatus loading={queue.loading} error={error || queue.error} /><table className="w-full bg-white text-left"><thead><tr><th>Pengajuan</th><th>Kontraktor</th><th>Pekerjaan</th><th>Aksi</th></tr></thead><tbody>{(queue.data ?? []).map((item) => <tr className="border-t" key={item.submission_id}><td className="p-3">{item.submission_no}</td><td>{item.contractor_name}</td><td>{item.job_type}</td><td><button onClick={() => setSelected(item)}>{item.assignment ? "Ubah Penugasan" : "Tugaskan Auditor"}</button></td></tr>)}</tbody></table><Pagination page={page} meta={queue.meta} onChange={setPage} />{selected && <form onSubmit={submit} className="space-y-3 rounded-xl bg-white p-5"><h2>Penugasan {selected.submission_no}</h2><label className="block">Auditor<select name="auditor_id" defaultValue={selected.assignment?.auditor_id ?? ""} required className="ml-2 border p-2"><option value="">Pilih auditor</option>{auditors.map((item) => <option key={item.user_id} value={item.user_id}>{item.name}</option>)}</select></label><label className="block">Tenggat<input type="datetime-local" name="due_date" defaultValue={selected.assignment?.due_date ? new Date(new Date(selected.assignment.due_date).getTime() - new Date(selected.assignment.due_date).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ""} className="ml-2 border p-2" /></label><label className="block">Prioritas<select name="priority" defaultValue={selected.assignment?.priority ?? "MEDIUM"}>{["LOW", "MEDIUM", "HIGH"].map((v) => <option key={v}>{v}</option>)}</select></label>{selected.assignment && <label className="block">Status<select name="status" defaultValue={selected.assignment?.status ?? "PENDING"}>{["PENDING", "IN_PROGRESS", "CANCELLED"].map((v) => <option key={v}>{v}</option>)}</select></label>}<div className="flex gap-4"><button disabled={busy}>Simpan</button><button type="button" onClick={() => setSelected(null)}>Batal</button></div></form>}</main>;
}
