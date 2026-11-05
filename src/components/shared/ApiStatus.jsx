export default function ApiStatus({ loading, error }) {
  return <>{loading && <p role="status">Memuat…</p>}{error && <p role="alert" className="rounded bg-red-50 p-3 text-red-700">{error}</p>}</>;
}
export function Pagination({ page, meta, onChange }) {
  return <div className="my-4 flex gap-4"><button disabled={page <= 1} onClick={() => onChange(page - 1)}>Sebelumnya</button><span>{page} / {meta?.total_pages ?? 1}</span><button disabled={page >= (meta?.total_pages ?? 1)} onClick={() => onChange(page + 1)}>Berikutnya</button></div>;
}
