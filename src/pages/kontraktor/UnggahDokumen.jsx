import { CheckCircle2, Trash2, Upload, FileText } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadSubmissionDocument } from "../../services/documentService";
const steps = [
  { number: 1, label: "Data Perusahaan", done: true },
  { number: 2, label: "Dokumen Legal", done: true },
  { number: 3, label: "Dokumen K3", done: false, active: true },
  { number: 4, label: "Dokumen Teknis", done: false },
  { number: 5, label: "Review & Kirim", done: false },
];
const dokumenCards = [
  {
    id: 1,
    title: "Sertifikat SMK3 Perusahaan",
    desc: "Sertifikat Sistem Manajemen Keselamatan Kerja resmi dari badan sertifikasi.",
    status: "Diunggah",
    file: {
      name: "SMK3_PTKMS_2026.pdf",
      size: "3.2 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: null,
  },
  {
    id: 2,
    title: "Laporan Kinerja Statistik K3 3 Tahun Terakhir",
    desc: "Formulir rekapitulasi data kecelakaan kerja dan audit internal.",
    status: "Diunggah",
    file: {
      name: "Stat_K3_2023-2025.pdf",
      size: "1.8 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: null,
  },
  {
    id: 3,
    title: "Izin Usaha Jasa Konstruksi (IUJK) / SIUJK",
    desc: "Dokumen perizinan resmi yang masih berlaku sesuai bidang.",
    status: "Belum Diunggah",
    file: {
      name: "SIUJK_Expired_v2.mp3",
      size: "4.6 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: "Catatan: Salah Format",
  },
  {
    id: 4,
    title: "Kebijakan & Komitmen K3LL Tertulis",
    desc: "Pernyataan kebijakan K3LL yang ditandatangani oleh pimpinan tertinggi.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: 5,
    title: "SOP K3 Perusahaan & Manajemen Risiko",
    desc: "Standard Operating Procedure untuk pekerjaan berisiko tinggi.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: 6,
    title: "Daftar Alat Pelindung Diri (APD) Standar",
    desc: "Daftar inventaris dan spesifikasi kelengkapan APD wajib.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
];
function UploadArea({ onSelect, uploading }) {
  return (
    <label className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center gap-1 cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/30 transition-all group">
      <input
        type="file"
        accept="application/pdf"
        className="hidden"
        disabled={uploading}
        onChange={(event) => event.target.files?.[0] && onSelect(event.target.files[0])}
      />
      <Upload className="w-6 h-6 text-slate-400 group-hover:text-emerald-500 transition-colors" />
      <p className="text-sm font-semibold text-emerald-600 group-hover:text-emerald-700">
        {uploading ? "Mengunggah dokumen..." : "Pilih file atau seret ke sini"}
      </p>
      <p className="text-xs text-slate-400">Format PDF, Maksimal 10MB</p>
    </label>
  );
}
function FileItem({ file, hasError }) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg border ${hasError ? "border-red-200 bg-red-50" : "border-slate-100 bg-slate-50"}`}
    >
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${hasError ? "bg-red-100" : "bg-emerald-100"}`}
      >
        <FileText
          className={`w-4 h-4 ${hasError ? "text-red-500" : "text-emerald-600"}`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-700 truncate">
          {file.name}
        </p>
        <p className="text-[10px] text-slate-400">
          {file.size} • {file.date}
        </p>
      </div>
      <button className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center flex-shrink-0 transition-colors">
        <Trash2 className="w-3.5 h-3.5 text-red-500" />
      </button>
    </div>
  );
}
export default function UnggahDokumen() {
  const navigate = useNavigate();
  const [uploadedDocuments, setUploadedDocuments] = useState({});
  const [uploadingId, setUploadingId] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const submissionId = "CSMS-2026-035";

  async function handleUpload(documentId, file) {
    setUploadingId(documentId);
    setUploadError("");

    try {
      const document = await uploadSubmissionDocument(submissionId, documentId, file);
      setUploadedDocuments((current) => ({ ...current, [documentId]: document }));
    } catch (error) {
      setUploadError(
        error.response?.data?.message || "Dokumen gagal diunggah. Coba lagi.",
      );
    } finally {
      setUploadingId(null);
    }
  }

  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5 pb-24">
      {uploadError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
          {uploadError}
        </div>
      )}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <span className="hover:text-emerald-600 cursor-pointer">Dasbor</span>
          <span>›</span>
          <span className="text-slate-800 font-semibold">Unggah Dokumen</span>
        </div>
        <span className="font-semibold text-slate-700">
          No. Pengajuan: <span className="text-blue-600">CSMS-2026-035</span>
        </span>
      </div>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm px-4 lg:px-6 py-5 overflow-x-auto">
        <div className="flex items-center min-w-[600px]">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="flex items-center flex-1 last:flex-none"
            >
              <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    step.done
                      ? "bg-emerald-500 text-white"
                      : step.active
                        ? "bg-[#1a2332] text-white"
                        : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {step.done ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={`text-xs font-medium whitespace-nowrap ${step.active ? "text-slate-800 font-semibold" : step.done ? "text-emerald-600" : "text-slate-400"}`}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-3 mb-5 ${step.done ? "bg-emerald-400" : "bg-slate-200"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {dokumenCards.map((doc) => {
          const uploaded = uploadedDocuments[doc.id];
          const isUploaded = doc.status === "Diunggah" || Boolean(uploaded);
          const hasError = !!doc.error;
          const file = uploaded
            ? {
                name: uploaded.file_name,
                size: uploaded.file_size || "Berhasil diunggah",
                date: "Baru saja diunggah",
              }
            : doc.file;
          return (
            <div
              key={doc.id}
              className={`bg-white rounded-xl border shadow-sm p-5 flex flex-col gap-3 transition-all ${
                hasError ? "border-red-300" : "border-slate-100"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{doc.desc}</p>
                </div>
                <span
                  className={`text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0 ${
                    isUploaded
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {doc.status}
                </span>
              </div>
              {file ? (
                <div className="flex flex-col gap-2">
                  <FileItem file={file} hasError={hasError} />
                  {hasError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      <p className="text-xs text-red-500 font-medium">
                        {doc.error}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <UploadArea
                  uploading={uploadingId === doc.id}
                  onSelect={(fileToUpload) => handleUpload(doc.id, fileToUpload)}
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="fixed bottom-0 lg:left-52 left-0 right-0 bg-white border-t border-slate-200 px-4 lg:px-6 py-3 flex items-center justify-between z-20">
        <button
          onClick={() => alert("Draf berhasil disimpan")}
          className="text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors px-4 py-2 rounded-lg hover:bg-slate-100"
        >
          Simpan Draf
        </button>
        <button
          onClick={() => navigate("/status-pengajuan")}
          className="bg-[#1a2332] hover:bg-slate-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Lanjutkan Tahap Berikutnya
        </button>
      </div>
    </main>
  );
}
