import { useSearchParams, Link } from "react-router-dom";
import useApi from "../../hooks/useApi";
import ApiStatus from "../../components/shared/ApiStatus";
export default function StatusPengajuan() {
  const [params] = useSearchParams(); const id = params.get("submission_id");
  const detail = useApi(id ? `/submissions/${id}` : null);
  const history = useApi(id ? `/submissions/${id}/status-history` : null);
  return <main className="space-y-5 p-8"><h1 className="text-xl font-bold">Status Pengajuan {detail.data?.submission_no}</h1><Link to="/pengajuan-csms">Pilih Pengajuan</Link>{!id && <p>Pilih pengajuan untuk melihat riwayatnya.</p>}<ApiStatus loading={detail.loading || history.loading} error={detail.error || history.error} />{detail.data && <section className="rounded-xl bg-white p-5"><p>{detail.data.project_name}</p><strong>{detail.data.status}</strong><div className="mt-3 flex gap-4"><Link to={`/unggah-dokumen?submission_id=${id}`}>Dokumen / Revisi</Link><Link to={`/hasil-penilaian?submission_id=${id}`}>Hasil Evaluasi</Link></div></section>}{(history.data ?? []).map((item, index) => <article className="rounded border bg-white p-4" key={index}><b>{item.status} — {item.stage}</b><p>{item.note}</p><small>{item.changed_at && new Date(item.changed_at).toLocaleString("id-ID")} — {item.changed_by?.name}</small></article>)}</main>;
}
