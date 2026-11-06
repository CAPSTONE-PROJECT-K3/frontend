import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import useApi from "../../hooks/useApi";
import ApiStatus, { Pagination } from "../../components/shared/ApiStatus";
import { createSubmission } from "../../services/submissionService";
export default function PengajuanCSMS() {
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1); const [search, setSearch] = useState(() => searchParams.get("search") ?? ""); const [open, setOpen] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const urlSearch = searchParams.get("search") ?? "";
  const [previousSearch, setPreviousSearch] = useState(urlSearch);
  if (previousSearch !== urlSearch) {
    setPreviousSearch(urlSearch); setSearch(urlSearch); setPage(1);
  }
  const submissions = useApi(`/submissions?page=${page}&search=${encodeURIComponent(search)}`);
  const jobs = useApi("/job-types"); const navigate = useNavigate();
  async function create(event) {
    event.preventDefault(); setBusy(true);
    try { const result = await createSubmission(Object.fromEntries(new FormData(event.currentTarget))); navigate(`/unggah-dokumen?submission_id=${result.submission_id}`); }
    catch (err) { setError(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="space-y-4 p-8"><h1 className="text-xl font-bold">Pengajuan CSMS</h1><button onClick={() => setOpen(!open)} className="rounded bg-emerald-700 px-4 py-2 text-white">{open ? "Tutup Form" : "Buat Pengajuan"}</button><ApiStatus loading={submissions.loading} error={error || submissions.error} />{open && <form onSubmit={create} className="space-y-3 rounded-xl bg-white p-5"><ApiStatus {...jobs} /><label className="block">Jenis pekerjaan<select className="ml-2 border p-2" name="job_type_id" required><option value="">Pilih</option>{(jobs.data ?? []).map((job) => <option key={job.job_type_id} value={job.job_type_id}>{job.name}</option>)}</select></label><label className="block">Nama proyek<input className="ml-2 border p-2" name="project_name" required maxLength={255} /></label><label className="block">Lokasi proyek<input className="ml-2 border p-2" name="project_location" required maxLength={255} /></label><button disabled={busy}>Simpan Draft dan Unggah Dokumen</button></form>}<input aria-label="Cari pengajuan" className="rounded border p-2" value={search} placeholder="Cari pengajuan" onChange={(e) => { setSearch(e.target.value); setPage(1); }} /><section className="rounded-xl bg-white p-5"><table className="w-full text-left"><thead><tr><th>Pengajuan</th><th>Proyek</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{(submissions.data ?? []).map((item) => <tr key={item.submission_id} className="border-t"><td className="py-3">{item.submission_no}</td><td>{item.project_name}</td><td>{item.status}</td><td className="space-x-3"><Link to={`/unggah-dokumen?submission_id=${item.submission_id}`}>Dokumen</Link><Link to={`/status-pengajuan?submission_id=${item.submission_id}`}>Status</Link><Link to={`/hasil-penilaian?submission_id=${item.submission_id}`}>Hasil</Link></td></tr>)}</tbody></table>{!submissions.loading && !submissions.data?.length && <p>Belum ada pengajuan.</p>}</section><Pagination page={page} meta={submissions.meta} onChange={setPage} /></main>;
}
