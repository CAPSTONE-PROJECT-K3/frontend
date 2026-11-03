import { Database, Download, Eye, FileText, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../../components/shared/StatusBadge";
import { Bread } from "./PengajuanCSMSHSE";

const findings = [
  {
    id: 1,
    document: "PT Barata Nusantara - Kebijakan K3LL 2024.pdf",
    finding: "Kebijakan penggunaan APD",
    excerpt:
      "Kontraktor wajib menjamin seluruh personil di lapangan dibekali APD standar sesuai jenis pekerjaan dan risiko yang dihadapi.",
    sourceText:
      "Kebijakan keselamatan perusahaan diterapkan untuk seluruh kegiatan kerja dan area operasional. Kontraktor wajib menjamin seluruh personil di lapangan dibekali APD standar sesuai jenis pekerjaan dan risiko yang dihadapi. Pengawasan penggunaan APD dilakukan oleh pengawas lapangan secara berkala.",
    percent: "8%",
    risk: "RENDAH",
    note: "Kecocokan ditemukan pada ketentuan penyediaan APD.",
  },
  {
    id: 2,
    document: "PT Tripatra - SOP Evakuasi.pdf",
    finding: "Prosedur tanggap darurat",
    excerpt:
      "Prosedur tanggap darurat disusun mengikuti standar regulasi Kemenaker dan kebutuhan operasional.",
    sourceText:
      "Setiap area kerja wajib memiliki prosedur tanggap darurat yang terdokumentasi. Prosedur tanggap darurat disusun mengikuti standar regulasi Kemenaker dan kebutuhan operasional. Personil terkait harus memahami jalur evakuasi serta titik kumpul.",
    percent: "5%",
    risk: "RENDAH",
    note: "Kecocokan ditemukan pada uraian prosedur tanggap darurat.",
  },
  {
    id: 3,
    document: "Regulasi Internal Pertamina K3LL.pdf",
    finding: "Pelaporan kualifikasi keselamatan",
    excerpt:
      "Laporan bulanan kualifikasi keselamatan wajib disetor sebelum tanggal 5.",
    sourceText:
      "Kontraktor wajib memenuhi persyaratan pelaporan keselamatan secara berkala. Laporan bulanan kualifikasi keselamatan wajib disetor sebelum tanggal 5. Keterlambatan pelaporan dapat menjadi catatan pada proses evaluasi.",
    percent: "3%",
    risk: "RENDAH",
    note: "Kecocokan ditemukan pada jadwal pelaporan kualifikasi.",
  },
];

function HighlightedText({ text, highlight }) {
  const start = text.indexOf(highlight);
  if (start < 0) return <p>{text}</p>;
  return (
    <p className="leading-7 text-slate-700">
      {text.slice(0, start)}
      <mark className="rounded bg-yellow-200 px-1 text-slate-900">
        {text.slice(start, start + highlight.length)}
      </mark>
      {text.slice(start + highlight.length)}
    </p>
  );
}

export default function DeteksiPlagiarisme() {
  const navigate = useNavigate();
  const [selectedFinding, setSelectedFinding] = useState(null);

  return (
    <main className="space-y-5 p-5 lg:p-6">
      <Bread
        items={[
          "Beranda",
          "Pengajuan CSMS",
          "Detail Pengajuan",
          "Preview Dokumen",
          "Deteksi Plagiarisme",
        ]}
      />

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
        <b>Data simulasi frontend.</b> Nilai dan dokumen pembanding hanya
        panduan peninjauan Tim Safety/HSE, bukan hasil scan backend.
      </div>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["SIMILARITY SCORE", "16%", "Akumulasi temuan simulasi", FileText],
          ["BAGIAN TERINDIKASI", "3 Bagian", "Pilih dokumen untuk melihat bukti", FileText],
          ["SUMBER PEMBANDING", "15 Dokumen", "Basis data simulasi", Database],
          ["TINGKAT RISIKO", "RENDAH", "Berdasarkan skor simulasi", ShieldCheck],
        ].map(([label, value, note, Icon]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <p className="text-[9px] text-slate-500">{label}</p>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-xl font-bold text-slate-800">{value}</p>
              <Icon className="h-5 text-emerald-500" />
            </div>
            <p className="mt-1 text-[9px] text-slate-500">{note}</p>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-xs font-bold text-slate-800">
          Panduan Tindak Lanjut Tim Safety/HSE
        </h2>
        <p className="mt-3 text-[10px] leading-relaxed text-slate-600">
          Skor simulasi berjumlah <b>16%</b>. <b>Rekomendasi:</b> Tinjau
          bagian terindikasi sebagai konteks; data simulasi bukan dasar
          keputusan final.
        </p>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-4">
          <h2 className="text-xs font-bold text-slate-800">
            Daftar Dokumen Bukti Temuan
          </h2>
          <p className="mt-1 text-[10px] text-slate-500">
            Pilih ikon mata untuk membuka preview dokumen dan melihat paragraf
            yang cocok dengan temuan.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[10px]">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-3">No.</th>
                <th className="p-3">Dokumen Pembanding</th>
                <th className="p-3">Bagian Terindikasi</th>
                <th className="p-3">Similarity</th>
                <th className="p-3">Risiko</th>
                <th className="p-3 text-center">Preview</th>
              </tr>
            </thead>
            <tbody>
              {findings.map((item) => (
                <tr key={item.id} className="border-b border-slate-100">
                  <td className="p-3">{item.id}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2 font-semibold text-slate-700">
                      <FileText className="h-4 w-4 shrink-0 text-red-500" />
                      {item.document}
                    </div>
                  </td>
                  <td className="p-3 text-slate-600">{item.finding}</td>
                  <td className="p-3 font-semibold text-slate-700">
                    {item.percent}
                  </td>
                  <td className="p-3">
                    <StatusBadge variant="success">{item.risk}</StatusBadge>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      type="button"
                      title={`Preview ${item.document}`}
                      aria-label={`Preview ${item.document}`}
                      onClick={() => setSelectedFinding(item)}
                      className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={() => navigate("/hse/pengajuan/preview")}
          className="rounded border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600"
        >
          Kembali ke Preview
        </button>
        <button
          type="button"
          onClick={() => {
            const report = [
              "LAPORAN SIMULASI DETEKSI PLAGIARISME",
              "Data simulasi frontend — bukan hasil scan backend.",
              "",
              ...findings.map(
                (item) =>
                  `${item.id}. ${item.document}\nTemuan: ${item.finding}\nSimilarity: ${item.percent}\nRisiko: ${item.risk}\nCatatan: ${item.note}`
              ),
            ].join("\n\n");
            const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "laporan-simulasi-plagiarisme.txt";
            link.click();
            URL.revokeObjectURL(url);
          }}
          className="rounded bg-emerald-600 px-3 py-2 text-[10px] font-semibold text-white"
        >
          Unduh Laporan Simulasi
        </button>
      </div>

      {selectedFinding && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedFinding(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="plagiarism-preview-title"
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3
                      id="plagiarism-preview-title"
                      className="text-base font-bold text-slate-800"
                    >
                      Detail Temuan Plagiarisme
                    </h3>
                    <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {selectedFinding.risk}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Dokumen:{" "}
                    <span className="font-semibold text-blue-600">
                      {selectedFinding.document}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup preview"
                onClick={() => setSelectedFinding(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
                  <p className="text-[11px] text-slate-500">Bagian Terindikasi</p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {selectedFinding.finding}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
                  <p className="text-[11px] text-slate-500">Similarity</p>
                  <p className="mt-1 text-2xl font-bold text-slate-800">
                    {selectedFinding.percent}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
                  <p className="text-[11px] text-slate-500">Tingkat Risiko</p>
                  <p className="mt-1 text-sm font-bold text-emerald-700">
                    {selectedFinding.risk}
                  </p>
                  <span className="text-[10px] text-slate-400">
                    Berdasarkan skor similarity
                  </span>
                </div>
              </div>

              {/* Detail Info Rows */}
              <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Dokumen Sumber</span>
                  <span className="font-semibold text-slate-800">
                    {selectedFinding.document}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Teks Terindikasi</span>
                  <span className="max-w-[60%] text-right font-medium text-slate-800">
                    {selectedFinding.excerpt.length > 80
                      ? selectedFinding.excerpt.slice(0, 80) + "..."
                      : selectedFinding.excerpt}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Catatan</span>
                  <span className="font-medium text-slate-800">
                    {selectedFinding.note}
                  </span>
                </div>
              </div>

              {/* Preview Dokumen */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-700">
                    Preview Isi Dokumen Pembanding
                  </p>
                  <span className="rounded bg-amber-100 px-2 py-1 text-[9px] font-semibold text-amber-700">
                    Data simulasi frontend
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-slate-600">
                  Bagian berwarna kuning menandai teks yang cocok dengan temuan
                  terpilih.
                </p>
              </div>

              <article className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Isi Dokumen (Simulasi)
                </p>
                <HighlightedText
                  text={selectedFinding.sourceText}
                  highlight={selectedFinding.excerpt}
                />
              </article>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-6 py-3.5 bg-slate-50 rounded-b-2xl">
              <button
                type="button"
                onClick={() => setSelectedFinding(null)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-100"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

