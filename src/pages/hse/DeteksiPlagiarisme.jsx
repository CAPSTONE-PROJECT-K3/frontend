import { AlertTriangle, Database, Download, FileText, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../../components/shared/StatusBadge";
import { Bread } from "./PengajuanCSMSHSE";

// Bentuk data ini disiapkan untuk respons API Sprint 3.
const analysis = {
  documentName: "Kebijakan K3LL Perusahaan.pdf",
  comparedDocuments: 15,
  findings: [
    { text: "Kontraktor wajib menjamin seluruh personil di lapangan dibekali APD standar...", source: "PT Barata Nusantara - Kebijakan K3LL 2024.pdf", similarity: 8, risk: "RENDAH" },
    { text: "Prosedur tanggap darurat disusun mengikuti standar regulasi Kemenaker...", source: "PT Tripatra - SOP Evakuasi.pdf", similarity: 5, risk: "RENDAH" },
    { text: "Laporan bulanan kualifikasi keselamatan wajib disetor sebelum tanggal 5...", source: "Regulasi Internal Pertamina K3LL.pdf", similarity: 3, risk: "RENDAH" },
  ],
};

function getRisk(score) {
  if (score >= 50) return { label: "TINGGI", variant: "danger", recommendation: "Tahan proses dan periksa substansi serta sumber dokumen." };
  if (score >= 25) return { label: "SEDANG", variant: "warning", recommendation: "Tinjau bagian terindikasi sebelum melanjutkan penilaian." };
  return { label: "RENDAH", variant: "success", recommendation: "Tinjau bagian terindikasi sebagai konteks; data simulasi bukan dasar keputusan final." };
}

export default function DeteksiPlagiarisme() {
  const navigate = useNavigate();
  const score = analysis.findings.reduce((total, item) => total + item.similarity, 0);
  const risk = getRisk(score);
  const downloadReport = () => {
    const report = ["LAPORAN SIMULASI DETEKSI PLAGIARISME CSMS", `Dokumen: ${analysis.documentName}`, `Skor kemiripan simulasi: ${score}%`, `Tingkat risiko simulasi: ${risk.label}`, `Sumber pembanding simulasi: ${analysis.comparedDocuments} dokumen`, "", "TEMUAN:", ...analysis.findings.map((item, index) => `${index + 1}. ${item.similarity}% | ${item.risk} | ${item.source}\n   ${item.text}`), "", `Rekomendasi: ${risk.recommendation}`, "Catatan: Laporan ini berasal dari data simulasi frontend."].join("\n");
    const url = URL.createObjectURL(new Blob([report], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "laporan-simulasi-plagiarisme-csms.txt"; link.click(); URL.revokeObjectURL(url);
  };
  return <main className="space-y-5 p-5 lg:p-6"><Bread items={["Beranda", "Pengajuan CSMS", "Detail Pengajuan", "Preview Dokumen", "Deteksi Plagiarisme"]} />
    <section className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800"><AlertTriangle className="h-4 w-4 shrink-0" /><p><b>Data simulasi frontend.</b> Nilai ini hanya panduan peninjauan Tim Safety/HSE, bukan hasil pemeriksaan dokumen sebenarnya.</p></section>
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[["SIMILARITY SCORE", `${score}%`, "Akumulasi temuan simulasi", FileText], ["BAGIAN TERINDIKASI", `${analysis.findings.length} Bagian`, "Perlu ditinjau sebagai konteks", FileText], ["SUMBER PEMBANDING", `${analysis.comparedDocuments} Dokumen`, "Basis data simulasi", Database], ["TINGKAT RISIKO", risk.label, "Berdasarkan skor simulasi", ShieldCheck]].map(([label, value, note, Icon]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[9px] text-slate-500">{label}</p><div className="mt-2 flex items-center justify-between"><p className="text-xl font-bold text-slate-800">{value}</p><Icon className="h-5 text-emerald-500" /></div><p className="mt-1 text-[9px] text-slate-500">{note}</p></div>)}</section>
    <section className="rounded-xl border border-slate-200 bg-white p-4"><h2 className="text-xs font-bold text-slate-800">Panduan Tindak Lanjut Tim Safety/HSE</h2><p className="mt-3 text-[10px] leading-relaxed text-slate-600">Skor kemiripan simulasi berjumlah <b>{score}%</b> dari {analysis.findings.length} bagian. <b>Rekomendasi:</b> {risk.recommendation}</p></section>
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4"><h2 className="mb-1 text-xs font-bold text-slate-800">Detail Teks Terindikasi</h2><p className="mb-4 text-[10px] text-slate-500">Bandingkan teks dan sumber sebelum memberi catatan verifikasi dokumen.</p><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-[10px]"><thead className="bg-slate-50 text-slate-500"><tr><th className="p-3">No</th><th>Teks Terindikasi</th><th>Sumber Pembanding</th><th>Persentase</th><th>Tingkat Risiko</th></tr></thead><tbody>{analysis.findings.map((item, index) => <tr key={item.source} className="border-b border-slate-100"><td className="p-3">{index + 1}</td><td className="p-3 text-slate-600">{item.text}</td><td className="p-3 font-semibold text-blue-600">{item.source}</td><td className="p-3 font-semibold">{item.similarity}%</td><td className="p-3"><StatusBadge variant={getRisk(item.similarity).variant}>{item.risk}</StatusBadge></td></tr>)}</tbody></table></div></section>
    <div className="flex flex-wrap justify-between gap-2"><button type="button" onClick={() => navigate("/hse/pengajuan/preview")} className="rounded border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600">Kembali ke Preview</button><button type="button" onClick={downloadReport} className="inline-flex items-center gap-1.5 rounded bg-emerald-600 px-3 py-2 text-[10px] font-semibold text-white"><Download className="h-3.5 w-3.5" />Unduh Laporan Simulasi</button></div>
  </main>;
}
