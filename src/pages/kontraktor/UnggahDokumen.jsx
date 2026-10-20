import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  Trash2,
  Upload,
  FileText,
  Building2,
  ShieldCheck,
  FileCheck,
  Wrench,
  Send,
  ArrowRight,
  ArrowLeft,
  Save,
  Check,
  AlertCircle,
  FileCheck2,
} from "lucide-react";
import { uploadDocumentVersion, uploadSubmissionDocument } from "../../services/documentService";
import { getDocumentChecklist, submitSubmission } from "../../services/submissionService";

const stepConfig = [
  { number: 1, label: "Data Perusahaan", desc: "Profil & legalitas dasar" },
  { number: 2, label: "Dokumen Legal", desc: "Izin & legalitas usaha" },
  { number: 3, label: "Dokumen K3", desc: "Sistem & standar K3LL" },
  { number: 4, label: "Dokumen Teknis", desc: "Peralatan & personel kunci" },
  { number: 5, label: "Review & Kirim", desc: "Verifikasi akhir & kirim" },
];

const initialLegalDocs = [
  {
    id: "legal_1",
    title: "Akta Pendirian Perusahaan & Perubahan Terakhir",
    desc: "Akta notaris pendirian badan usaha dan SK Kemenkumham pengesahan.",
    status: "Diunggah",
    file: {
      name: "Akta_PT_Maju_Sejahtera_2024.pdf",
      size: "4.1 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: null,
  },
  {
    id: "legal_2",
    title: "Nomor Induk Berusaha (NIB) / TDP",
    desc: "NIB berbasis risiko yang diterbitkan resmi oleh sistem OSS.",
    status: "Diunggah",
    file: {
      name: "NIB_OSS_PTMajuSejahtera.pdf",
      size: "1.9 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: null,
  },
  {
    id: "legal_3",
    title: "Izin Usaha Jasa Konstruksi (IUJK) / SIUJK",
    desc: "Dokumen perizinan berusaha resmi yang masih aktif sesuai bidang pekerjaan.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: "legal_4",
    title: "NPWP Perusahaan & Bukti SPT Tahunan",
    desc: "Nomor Pokok Wajib Pajak badan usaha beserta bukti pelaporan SPT tahun terakhir.",
    status: "Diunggah",
    file: {
      name: "NPWP_SPT_MajuSejahtera_2025.pdf",
      size: "2.3 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: null,
  },
];

const initialK3Docs = [
  {
    id: "k3_1",
    title: "Sertifikat SMK3 Perusahaan",
    desc: "Sertifikat Sistem Manajemen Keselamatan Kerja resmi (PP 50/2012 atau ISO 45001).",
    status: "Diunggah",
    file: {
      name: "SMK3_PTKMS_2026.pdf",
      size: "3.2 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: null,
  },
  {
    id: "k3_2",
    title: "Laporan Kinerja Statistik K3 3 Tahun Terakhir",
    desc: "Formulir rekapitulasi data kecelakaan kerja, jam kerja selamat, dan audit internal.",
    status: "Diunggah",
    file: {
      name: "Stat_K3_2023-2025.pdf",
      size: "1.8 MB",
      date: "Diunggah 02 Feb 2026",
    },
    error: null,
  },
  {
    id: "k3_3",
    title: "Kebijakan & Komitmen K3LL Tertulis",
    desc: "Pernyataan kebijakan K3LL yang ditandatangani basah oleh pimpinan tertinggi korporasi.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: "k3_4",
    title: "SOP K3 Perusahaan & Manajemen Risiko",
    desc: "Standard Operating Procedure untuk pekerjaan berisiko tinggi (HIRADC/IBPR).",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: "k3_5",
    title: "Daftar Alat Pelindung Diri (APD) Standar",
    desc: "Daftar inventaris dan spesifikasi kelengkapan APD standar wajib lokasi migas.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: "k3_6",
    title: "Struktur Organisasi P2K3 & Personel HSE",
    desc: "Surat pengesahan P2K3 Disnaker dan SK penunjukan tim HSE operasional.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
];

const initialTechnicalDocs = [
  {
    id: "tech_1",
    title: "Daftar Peralatan Kerja & Sertifikat Layak Operasi (SILO)",
    desc: "Inventaris mesin, alat berat, dan sertifikat inspeksi kelayakan izin alat.",
    status: "Diunggah",
    file: {
      name: "Daftar_SILO_Peralatan_2026.pdf",
      size: "5.4 MB",
      date: "Diunggah 03 Feb 2026",
    },
    error: null,
  },
  {
    id: "tech_2",
    title: "Sertifikat Kompetensi Personel Kunci",
    desc: "Kompilasi sertifikat keahlian tenaga kerja (Welder, Scaffolder, Rigger, Petugas K3).",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: "tech_3",
    title: "Prosedur Tanggap Darurat (Emergency Response Plan)",
    desc: "Prosedur evakuasi darurat, skema komunikasi darurat, dan kesiapan medis di lapangan.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
  {
    id: "tech_4",
    title: "Rencana Pengelolaan Lingkungan & Penanganan Limbah B3",
    desc: "SOP pengelolaan limbah, penampungan sementara B3, dan komitmen perlindungan lingkungan.",
    status: "Belum Diunggah",
    file: null,
    error: null,
  },
];

function UploadArea({ onSelect, uploading }) {
  return (
    <label className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center gap-1 cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all group">
      <input
        type="file"
        accept="application/pdf"
        className="hidden"
        disabled={uploading}
        onChange={(event) => {
          if (event.target.files?.[0]) {
            onSelect(event.target.files[0]);
          }
        }}
      />
      <Upload className="w-6 h-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
      <p className="text-sm font-semibold text-blue-600 group-hover:text-blue-700">
        {uploading ? "Mengunggah dokumen..." : "Pilih file atau seret ke sini"}
      </p>
      <p className="text-xs text-slate-400">Format PDF, Maksimal 10MB</p>
    </label>
  );
}

function FileItem({ file, hasError, onDelete }) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg border ${
        hasError ? "border-red-200 bg-red-50" : "border-slate-100 bg-slate-50"
      }`}
    >
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
          hasError ? "bg-red-100" : "bg-emerald-100"
        }`}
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
      <button
        type="button"
        onClick={onDelete}
        title="Hapus file"
        className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center flex-shrink-0 transition-colors"
      >
        <Trash2 className="w-3.5 h-3.5 text-red-500" />
      </button>
    </div>
  );
}

export default function UnggahDokumen() {
  const navigate = useNavigate();
  const location = useLocation();
  const submissionId = location.state?.submissionId;

  // Step state: 1 sampai 5
  const [currentStep, setCurrentStep] = useState(1);
  const [saveToast, setSaveToast] = useState("");
  const [uploadingId, setUploadingId] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [agreeStatement, setAgreeStatement] = useState(false);
  const [apiError, setApiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Data Perusahaan (Tahap 1)
  const [companyData, setCompanyData] = useState({
    namaPerusahaan: "PT Maju Sejahtera",
    nomorIndukBerusaha: "9120304918231",
    namaPimpinan: "Ir. Hendra Kusuma, M.T.",
    namaPIC: "Ahmad Budi Santoso",
    noTelepon: "0812-3456-7890",
    emailPerusahaan: "csms@majusejahtera.co.id",
    alamatPerusahaan:
      "Jl. Industri Raya No. 45, Kawasan Industri Modern, Cikarang, Bekasi",
    bidangPekerjaan:
      location.state?.jenisPekerjaan || "Konstruksi Sipil Berat & Fabrikasi Baja",
    kategoriRisiko: location.state?.kategoriRisiko || "Tinggi (High Risk)",
  });

  // State Dokumen tiap tahap
  const [legalDocs, setLegalDocs] = useState([]);
  const [k3Docs, setK3Docs] = useState([]);
  const [technicalDocs, setTechnicalDocs] = useState([]);

  useEffect(() => {
    if (!submissionId) {
      setApiError("Pilih draft pengajuan terlebih dahulu. Upload memerlukan submission_id dari backend.");
      return;
    }
    async function loadChecklist() {
      try {
        const checklist = await getDocumentChecklist(submissionId);
        const docs = checklist.items.map((item) => ({ id: item.document_type_id, title: item.name, desc: item.is_required ? "Dokumen wajib sesuai checklist pengajuan." : "Dokumen opsional sesuai checklist pengajuan.", status: item.submission_document ? "Diunggah" : "Belum Diunggah", submissionDocumentId: item.submission_document?.submission_document_id, file: item.submission_document?.latest_version ? { name: item.submission_document.latest_version.file_name, size: "Tersimpan di server", date: item.submission_document.latest_version.uploaded_at } : null, error: null }));
        setLegalDocs(docs);
        setK3Docs([]);
        setTechnicalDocs([]);
      } catch (error) {
        setApiError(error.response?.data?.message || "Checklist dokumen tidak dapat dimuat dari API.");
      }
    }
    loadChecklist();
  }, [submissionId]);

  // Notifikasi draf
  const showSavedAlert = (text = "Draf pengajuan berhasil disimpan!") => {
    setSaveToast(text);
    setTimeout(() => setSaveToast(""), 3000);
  };

  // Upload handler generik
  const handleFileUpload = async (listState, setListState, docId, file) => {
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      setListState((prev) =>
        prev.map((d) =>
          d.id === docId
            ? {
                ...d,
                file: {
                  name: file.name,
                  size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
                  date: "Baru saja diunggah",
                },
                status: "Belum Diunggah",
                error: "Catatan: Format file harus PDF",
              }
            : d,
        ),
      );
      return;
    }

    if (!submissionId) {
      setApiError("Upload membutuhkan submission_id dari backend.");
      return;
    }
    setUploadingId(docId);
    try {
      const current = listState.find((item) => item.id === docId);
      if (current?.submissionDocumentId) await uploadDocumentVersion(current.submissionDocumentId, file);
      else await uploadSubmissionDocument(submissionId, docId, file);
      setListState((prev) =>
        prev.map((d) =>
          d.id === docId
            ? {
                ...d,
                status: "Diunggah",
                error: null,
                file: {
                  name: file.name,
                  size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
                  date: "Baru saja diunggah",
                },
              }
            : d,
        ),
      );
    } catch (error) {
      setApiError(error.response?.data?.message || "Dokumen gagal diunggah. Status tidak diubah.");
    } finally {
      setUploadingId(null);
    }
  };

  const handleSubmit = async () => {
    if (!submissionId) { setApiError("Kirim pengajuan membutuhkan submission_id dari backend."); return; }
    setIsSubmitting(true);
    setApiError("");
    try {
      await submitSubmission(submissionId);
      setShowSuccessModal(true);
    } catch (error) {
      setApiError(error.response?.data?.message || "Pengajuan gagal dikirim.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileDelete = (setListState, docId) => {
    setListState((prev) =>
      prev.map((d) =>
        d.id === docId
          ? { ...d, status: "Belum Diunggah", file: null, error: null }
          : d,
      ),
    );
  };

  // Kalkulasi statistik dokumen
  const countUploaded = (list) =>
    list.filter((d) => d.status === "Diunggah" && !d.error).length;

  const legalUploadedCount = countUploaded(legalDocs);
  const k3UploadedCount = countUploaded(k3Docs);
  const techUploadedCount = countUploaded(technicalDocs);

  const totalRequiredDocs =
    legalDocs.length + k3Docs.length + technicalDocs.length;
  const totalUploadedDocs =
    legalUploadedCount + k3UploadedCount + techUploadedCount;
  const uploadPercentage = Math.round(
    (totalUploadedDocs / totalRequiredDocs) * 100,
  );

  // Status tahapan stepper
  const isStepCompleted = (stepNumber) => {
    if (stepNumber === 1) return Boolean(companyData.namaPerusahaan && companyData.namaPIC);
    if (stepNumber === 2) return legalUploadedCount > 0;
    if (stepNumber === 3) return k3UploadedCount > 0;
    if (stepNumber === 4) return techUploadedCount > 0;
    if (stepNumber === 5) return agreeStatement;
    return false;
  };

  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5 pb-24">
      {apiError && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{apiError}</p>}
      {/* Toast Notifikasi Simpan Draf */}
      {saveToast && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-2 bg-slate-900 text-white text-xs px-4 py-2.5 rounded-lg shadow-lg animate-in fade-in slide-in-from-top-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Header Baris Navigasi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <span
            onClick={() => navigate("/")}
            className="hover:text-blue-600 cursor-pointer transition-colors"
          >
            Dasbor
          </span>
          <span>›</span>
          <span className="text-slate-800 font-semibold">Unggah Dokumen CSMS</span>
          <span>›</span>
          <span className="text-blue-600 font-medium">
            Tahap {currentStep}: {stepConfig[currentStep - 1].label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">
            No. Pengajuan: <span className="text-blue-600">{location.state?.submissionNo || submissionId || "-"}</span>
          </span>
          <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium border border-blue-200">
            {uploadPercentage}% Berkas Terisi
          </span>
        </div>
      </div>

      {/* STEPPER NAVIGASI 5 TAHAPAN (Bisa diklik untuk berpindah) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 lg:px-6 py-5 overflow-x-auto">
        <div className="flex items-center min-w-[680px]">
          {stepConfig.map((step, i) => {
            const isCurrent = currentStep === step.number;
            const isDone = isStepCompleted(step.number) && !isCurrent;

            return (
              <div
                key={step.number}
                className="flex items-center flex-1 last:flex-none"
              >
                <button
                  type="button"
                  onClick={() => setCurrentStep(step.number)}
                  className="group flex flex-col items-center gap-1.5 flex-shrink-0 text-left outline-none"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-sm ${
                      isCurrent
                        ? "bg-[#121e35] text-white ring-4 ring-slate-100"
                        : isDone
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <div className="text-center">
                    <span
                      className={`text-xs block font-semibold whitespace-nowrap transition-colors ${
                        isCurrent
                          ? "text-blue-600"
                          : isDone
                            ? "text-slate-800"
                            : "text-slate-500"
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="text-[9px] text-slate-400 hidden sm:block whitespace-nowrap">
                      {step.desc}
                    </span>
                  </div>
                </button>
                {i < stepConfig.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-3 mb-6 transition-colors ${
                      step.number < currentStep || isDone
                        ? "bg-emerald-400"
                        : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* KONTEN TAHAP 1: DATA PERUSAHAAN */}
      {/* ========================================================================= */}
      {currentStep === 1 && (
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 lg:p-6 space-y-5 animate-in fade-in">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Tahap 1: Verifikasi Data Administratif Perusahaan
              </h2>
              <p className="text-xs text-slate-500">
                Pastikan identitas profil badan usaha dan penanggung jawab teknis sesuai dengan berkas legal yang akan diunggah.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Resmi Perusahaan
              </label>
              <input
                type="text"
                value={companyData.namaPerusahaan}
                onChange={(e) =>
                  setCompanyData({ ...companyData, namaPerusahaan: e.target.value })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nomor Induk Berusaha (NIB)
              </label>
              <input
                type="text"
                value={companyData.nomorIndukBerusaha}
                onChange={(e) =>
                  setCompanyData({
                    ...companyData,
                    nomorIndukBerusaha: e.target.value,
                  })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Pimpinan Tertinggi / Direktur
              </label>
              <input
                type="text"
                value={companyData.namaPimpinan}
                onChange={(e) =>
                  setCompanyData({ ...companyData, namaPimpinan: e.target.value })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Person in Charge (PIC) CSMS
              </label>
              <input
                type="text"
                value={companyData.namaPIC}
                onChange={(e) =>
                  setCompanyData({ ...companyData, namaPIC: e.target.value })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nomor Telepon / WhatsApp PIC
              </label>
              <input
                type="text"
                value={companyData.noTelepon}
                onChange={(e) =>
                  setCompanyData({ ...companyData, noTelepon: e.target.value })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Korespondensi Resmi
              </label>
              <input
                type="email"
                value={companyData.emailPerusahaan}
                onChange={(e) =>
                  setCompanyData({
                    ...companyData,
                    emailPerusahaan: e.target.value,
                  })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bidang Pekerjaan Yang Diajukan
              </label>
              <input
                type="text"
                value={companyData.bidangPekerjaan}
                onChange={(e) =>
                  setCompanyData({
                    ...companyData,
                    bidangPekerjaan: e.target.value,
                  })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kategori Risiko Pekerjaan
              </label>
              <select
                value={companyData.kategoriRisiko}
                onChange={(e) =>
                  setCompanyData({
                    ...companyData,
                    kategoriRisiko: e.target.value,
                  })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 bg-white"
              >
                <option>Tinggi (High Risk)</option>
                <option>Sedang (Medium Risk)</option>
                <option>Rendah (Low Risk)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Alamat Kantor Utama
              </label>
              <textarea
                rows={2}
                value={companyData.alamatPerusahaan}
                onChange={(e) =>
                  setCompanyData({
                    ...companyData,
                    alamatPerusahaan: e.target.value,
                  })
                }
                className="w-full text-xs border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 resize-none"
              />
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* KONTEN TAHAP 2: DOKUMEN LEGAL */}
      {/* ========================================================================= */}
      {currentStep === 2 && (
        <section className="space-y-4 animate-in fade-in">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Tahap 2: Unggah Dokumen Legalitas Usaha
                </h2>
                <p className="text-xs text-slate-500">
                  Unggah berkas perizinan resmi dan legalitas badan usaha yang masih berlaku.
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-purple-50 text-purple-700 px-3 py-1 rounded-full border border-purple-200">
              {legalUploadedCount} dari {legalDocs.length} Berkas
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {legalDocs.map((doc) => {
              const isUploaded = doc.status === "Diunggah";
              const hasError = !!doc.error;

              return (
                <div
                  key={doc.id}
                  className={`bg-white rounded-xl border shadow-sm p-5 flex flex-col gap-3 transition-all ${
                    hasError ? "border-red-300 ring-1 ring-red-200" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800">
                        {doc.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">{doc.desc}</p>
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

                  {doc.file ? (
                    <div className="flex flex-col gap-2">
                      <FileItem
                        file={doc.file}
                        hasError={hasError}
                        onDelete={() => handleFileDelete(setLegalDocs, doc.id)}
                      />
                      {hasError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{doc.error}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <UploadArea
                      uploading={uploadingId === doc.id}
                      onSelect={(file) =>
                        handleFileUpload(legalDocs, setLegalDocs, doc.id, file)
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* KONTEN TAHAP 3: DOKUMEN K3 (SESUAI FIGMA) */}
      {/* ========================================================================= */}
      {currentStep === 3 && (
        <section className="space-y-4 animate-in fade-in">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Tahap 3: Unggah Dokumen Sistem Manajemen K3LL
                </h2>
                <p className="text-xs text-slate-500">
                  Lengkapi standar sistem keselamatan, kebijakan pimpinan, formulir statistik, dan prosedur risiko.
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200">
              {k3UploadedCount} dari {k3Docs.length} Berkas
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {k3Docs.map((doc) => {
              const isUploaded = doc.status === "Diunggah";
              const hasError = !!doc.error;

              return (
                <div
                  key={doc.id}
                  className={`bg-white rounded-xl border shadow-sm p-5 flex flex-col gap-3 transition-all ${
                    hasError ? "border-red-300 ring-1 ring-red-200" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800">
                        {doc.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">{doc.desc}</p>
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

                  {doc.file ? (
                    <div className="flex flex-col gap-2">
                      <FileItem
                        file={doc.file}
                        hasError={hasError}
                        onDelete={() => handleFileDelete(setK3Docs, doc.id)}
                      />
                      {hasError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{doc.error}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <UploadArea
                      uploading={uploadingId === doc.id}
                      onSelect={(file) =>
                        handleFileUpload(k3Docs, setK3Docs, doc.id, file)
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* KONTEN TAHAP 4: DOKUMEN TEKNIS */}
      {/* ========================================================================= */}
      {currentStep === 4 && (
        <section className="space-y-4 animate-in fade-in">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Tahap 4: Unggah Dokumen Teknis & Kesiapan Operasional
                </h2>
                <p className="text-xs text-slate-500">
                  Lengkapi bukti kualifikasi kompetensi personel kerja, sertifikasi SILO peralatan, serta rencana tanggap darurat (ERP).
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-200">
              {techUploadedCount} dari {technicalDocs.length} Berkas
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {technicalDocs.map((doc) => {
              const isUploaded = doc.status === "Diunggah";
              const hasError = !!doc.error;

              return (
                <div
                  key={doc.id}
                  className={`bg-white rounded-xl border shadow-sm p-5 flex flex-col gap-3 transition-all ${
                    hasError ? "border-red-300 ring-1 ring-red-200" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800">
                        {doc.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">{doc.desc}</p>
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

                  {doc.file ? (
                    <div className="flex flex-col gap-2">
                      <FileItem
                        file={doc.file}
                        hasError={hasError}
                        onDelete={() => handleFileDelete(setTechnicalDocs, doc.id)}
                      />
                      {hasError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{doc.error}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <UploadArea
                      uploading={uploadingId === doc.id}
                      onSelect={(file) =>
                        handleFileUpload(technicalDocs, setTechnicalDocs, doc.id, file)
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* KONTEN TAHAP 5: REVIEW & KIRIM */}
      {/* ========================================================================= */}
      {currentStep === 5 && (
        <section className="space-y-4 animate-in fade-in">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Tahap 5: Tinjau Rangkuman & Kirim Pengajuan CSMS
                </h2>
                <p className="text-xs text-slate-500">
                  Periksa kembali kelengkapan seluruh tahapan sebelum berkas diserahkan ke tim verifikator HSE.
                </p>
              </div>
            </div>

            {/* Rekap Progress Bar */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-700">
                  Tingkat Kelengkapan Pengajuan
                </span>
                <span className="font-bold text-blue-600">
                  {totalUploadedDocs} dari {totalRequiredDocs} Dokumen Terpenuhi ({uploadPercentage}%)
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${uploadPercentage}%` }}
                />
              </div>
            </div>

            {/* Ringkasan Per Kategori */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="border border-slate-200 rounded-lg p-3 bg-white">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Dokumen Legal</span>
                  <span className="text-purple-600">
                    {legalUploadedCount}/{legalDocs.length}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Akta, NIB, IUJK, NPWP</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-3 bg-white">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Dokumen K3</span>
                  <span className="text-emerald-600">
                    {k3UploadedCount}/{k3Docs.length}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">SMK3, Statistik K3, APD, SOP</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-3 bg-white">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Dokumen Teknis</span>
                  <span className="text-amber-600">
                    {techUploadedCount}/{technicalDocs.length}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">SILO, Sertifikat Personel, ERP</p>
              </div>
            </div>

            {/* Rincian Ringkas Data Perusahaan */}
            <div className="border border-slate-200 rounded-xl p-4 bg-white">
              <h4 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-3">
                Informasi Pengaju
              </h4>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-xs">
                <div>
                  <dt className="text-slate-400 text-[10px]">Nama Perusahaan</dt>
                  <dd className="font-semibold text-slate-800">{companyData.namaPerusahaan}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-[10px]">NIB</dt>
                  <dd className="font-semibold text-slate-800">{companyData.nomorIndukBerusaha}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-[10px]">Penanggung Jawab (PIC)</dt>
                  <dd className="font-semibold text-slate-800">{companyData.namaPIC}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-[10px]">Kategori Risiko</dt>
                  <dd className="font-semibold text-slate-800">{companyData.kategoriRisiko}</dd>
                </div>
              </dl>
            </div>

            {/* Checkbox Pernyataan Integritas */}
            <label className="flex items-start gap-3 p-3.5 bg-blue-50/60 border border-blue-200 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={agreeStatement}
                onChange={(e) => setAgreeStatement(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                Saya menyatakan dengan sebenarnya bahwa seluruh data dan dokumen yang diunggah adalah sah, akurat, dan dapat dipertanggungjawabkan sesuai ketentuan hukum serta standar K3LL yang berlaku.
              </span>
            </label>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* BOTTOM ACTION BAR (NAVIGASI STEP DINAMIS) */}
      {/* ========================================================================= */}
      <div className="fixed bottom-0 lg:left-52 left-0 right-0 bg-white border-t border-slate-200 px-4 lg:px-6 py-3 flex items-center justify-between z-20 shadow-md">
        <div className="flex items-center gap-2">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 px-3.5 py-2 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => showSavedAlert()}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-800 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Save className="w-3.5 h-3.5 text-slate-500" />
            <span>Simpan Draf</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {currentStep < 5 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev + 1)}
              className="flex items-center gap-1.5 bg-[#121e35] hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm"
            >
              <span>Lanjut ke Tahap {currentStep + 1}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!agreeStatement || isSubmitting}
              onClick={handleSubmit}
              className={`flex items-center gap-1.5 text-white text-xs font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-sm ${
                agreeStatement && !isSubmitting
                  ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                  : "bg-slate-300 cursor-not-allowed"
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? "Mengirim..." : "Kirim Pengajuan CSMS"}</span>
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL SUKSES PENGIRIMAN */}
      {/* ========================================================================= */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">
                Pengajuan Berhasil Dikirim!
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Nomor Pengajuan <span className="font-semibold text-blue-600">{submissionId}</span> telah masuk ke sistem dan siap untuk diproses verifikasi dokumen oleh tim HSE.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs text-slate-600 text-left space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Status Awal:</span>
                <span className="font-semibold text-orange-600">Verifikasi Dokumen</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Berkas:</span>
                <span className="font-semibold text-slate-700">{totalUploadedDocs} Dokumen Terunggah</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowSuccessModal(false);
                  navigate("/status-pengajuan", { state: { submissionId } });
                }}
                className="w-full bg-[#121e35] hover:bg-slate-800 text-white text-xs font-semibold py-2.5 rounded-lg transition-colors"
              >
                Pantau Status Pengajuan
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
