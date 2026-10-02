import { useMemo, useState } from "react";
import { Filter, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import DataTable from "../../components/shared/DataTable";

const submissions = [
  { id: "CSMS-2026-041", company: "PT Andalan Konstruksi", pic: "Dimas Pratama", work: "Perawatan Pipa Produksi", submittedAt: "06 Feb 2026", aiScore: 88, status: "Siap Ditinjau", variant: "success" },
  { id: "CSMS-2026-040", company: "PT Borneo Jaya", pic: "Nadia Putri", work: "Pekerjaan Sipil Area Tanki", submittedAt: "06 Feb 2026", aiScore: 72, status: "Perlu Perhatian", variant: "warning" },
  { id: "CSMS-2026-039", company: "PT Karya Nusantara", pic: "Rama Wijaya", work: "Inspeksi Kelistrikan", submittedAt: "05 Feb 2026", aiScore: 58, status: "Dokumen Kurang", variant: "danger" },
  { id: "CSMS-2026-037", company: "PT Pilar Energi", pic: "Salwa Anjani", work: "Pemeliharaan Boiler", submittedAt: "05 Feb 2026", aiScore: 91, status: "Siap Ditinjau", variant: "success" },
  { id: "CSMS-2026-036", company: "PT Mitra Tambang", pic: "Bagas Permana", work: "Pengangkutan Material", submittedAt: "04 Feb 2026", aiScore: 69, status: "Perlu Perhatian", variant: "warning" },
];

export default function AntrianPenilaian() {
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const rows = useMemo(() => submissions.filter((item) => `${item.id} ${item.company} ${item.work}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return (<main className="space-y-5 p-4 lg:p-8">
    <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center"><div><h2 className="text-base font-bold text-slate-800">Daftar Pengajuan untuk Dinilai</h2><p className="mt-1 text-xs text-slate-500">Prioritaskan pengajuan berdasarkan risiko dan hasil deteksi AI.</p></div><button type="button" onClick={() => setModal(true)} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"><Plus className="h-4 w-4" /> Buat Penilaian Manual</button></div>
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex flex-col gap-3 lg:flex-row"><label className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-500" placeholder="Cari nomor pengajuan, kontraktor, atau pekerjaan" /></label><button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"><Filter className="h-4 w-4" /> Status: Semua</button><button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"><SlidersHorizontal className="h-4 w-4" /> Filter Lanjutan</button></div></section>
    <DataTable rows={rows} onView={setSelected} />
    {(modal || selected) && <ReviewModal row={selected} onClose={() => { setModal(false); setSelected(null); }} />}
  </main>);
}

function ReviewModal({ row, onClose }) {
  const [decision, setDecision] = useState("layak");
  return <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4"><div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl"><div className="flex items-center justify-between border-b border-slate-100 px-6 py-4"><div><h3 className="font-bold text-slate-800">{row ? `Penilaian ${row.id}` : "Buat Penilaian Manual"}</h3><p className="mt-0.5 text-xs text-slate-500">Lengkapi hasil verifikasi oleh HSE Expert.</p></div><button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button></div><form onSubmit={(event) => { event.preventDefault(); onClose(); }} className="space-y-4 p-6"><label className="block text-xs font-semibold text-slate-600">Pengajuan<select defaultValue={row?.id || ""} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"><option value="">Pilih pengajuan</option>{submissions.map((item) => <option key={item.id}>{item.id} — {item.company}</option>)}</select></label><div className="grid grid-cols-3 gap-2">{[["layak", "Layak", "border-emerald-500 bg-emerald-50 text-emerald-700"],["revisi", "Revisi", "border-amber-500 bg-amber-50 text-amber-700"],["tolak", "Tidak Layak", "border-red-500 bg-red-50 text-red-700"]].map(([value, label, active]) => <button key={value} type="button" onClick={() => setDecision(value)} className={`rounded-lg border px-2 py-2 text-xs font-semibold ${decision === value ? active : "border-slate-200 text-slate-500"}`}>{label}</button>)}</div><label className="block text-xs font-semibold text-slate-600">Catatan untuk kontraktor<textarea required className="mt-1.5 min-h-28 w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-500" placeholder="Tulis temuan, rekomendasi, atau alasan keputusan..." /></label><div className="flex justify-end gap-3 pt-2"><button type="button" onClick={onClose} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">Batal</button><button className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">Simpan Penilaian</button></div></form></div></div>;
}
