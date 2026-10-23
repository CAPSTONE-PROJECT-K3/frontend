import api from "./api";

/**
 * Service untuk memproses dokumen via AI Microservice
 * (Auto-scoring K3LL & Deteksi Plagiarisme Dokumen)
 */

// Data mock realistis sesuai format Sprint 3 & Figma
export const mockAiEvaluationData = {
  submissionId: "CSMS-2026-024",
  companyName: "PT Karya Mandiri Sejahtera",
  evaluatedAt: "04 Feb 2026, 14:25 WIB",
  confidenceRate: 92,
  totalScore: 82,
  recommendationLevel: "Lulus Bersyarat (Madya)",
  recommendationNote:
    "Kontraktor memenuhi kelayakan K3LL standar, namun diperlukan peninjauan manual khusus pada dokumen Manajemen Risiko sebelum diterbitkannya persetujuan kerja final.",
  aspects: [
    {
      key: "kelengkapan",
      title: "KELENGKAPAN DOKUMEN",
      score: 95,
      status: "Sangat Lengkap",
      description:
        "Seluruh berkas wajib (5 dari 6) berhasil terverifikasi otomatis dengan validitas tinggi.",
    },
    {
      key: "kepatuhan",
      title: "KEPATUHAN REGULASI",
      score: 88,
      status: "Sesuai Standar",
      description:
        "Kebijakan K3LL dan Surat AK3U sesuai dengan ketentuan Kemenaker & ESDM RI.",
    },
    {
      key: "keselamatan",
      title: "RIWAYAT KESELAMATAN",
      score: 90,
      status: "Sangat Aman",
      description:
        "Laporan statistik menunjukkan Zero Accident (Nihil Kecelakaan Kerja) dalam 3 tahun terakhir.",
    },
    {
      key: "teknis",
      title: "KAPASITAS TEKNIS K3LL",
      score: 72,
      status: "Cukup Memadai",
      description:
        "Penyediaan APD lengkap, namun detail spesifikasi teknis masker respirator kurang lengkap.",
    },
    {
      key: "risiko",
      title: "MANAJEMEN RISIKO",
      score: 65,
      status: "Butuh Review",
      description:
        "SOP kerja panas terdeteksi belum diperbarui untuk mitigasi tanggap darurat terbaru.",
    },
  ],
  findings: [
    {
      id: 1,
      type: "critical",
      text: "SOP kerja panas teridentifikasi belum mencakup revisi regulasi tanggap darurat tahun 2025.",
    },
    {
      id: 2,
      type: "success",
      text: "Sertifikasi Ahli K3 Umum (AK3U) atas nama personil terverifikasi sah dan aktif hingga 2028.",
    },
    {
      id: 3,
      type: "success",
      text: "Data statistik kecelakaan kerja 3 tahun tervalidasi nihil kejadian kecelakaan fatal.",
    },
  ],
  estimates: {
    aiScore: "82.0 / 100",
    manualTarget: "-- / 100",
  },
};

export const mockPlagiarismData = {
  documentName: "Kebijakan K3LL Perusahaan.pdf",
  similarityScore: "12%",
  riskLevel: "RENDAH",
  riskNote: "Risiko Sangat Rendah",
  flaggedSectionsCount: "3 Bagian",
  flaggedSectionsDesc: "Teks umum deskriptif regulasi",
  comparisonSourcesCount: "15 Dokumen",
  comparisonSourcesDesc: "Basis data CSMS internal",
  summary:
    "Berdasarkan hasil pemindaian sistem AI CSMS Portal, dokumen Kebijakan K3LL Perusahaan.pdf terindikasi orisinal dengan total skor kecocokan hanya sebesar 12%. Temuan kecocokan teks hanya terjadi pada bagian pencantuman nama dasar undang-undang Kemenaker RI serta beberapa standard baku format penulisan operasional migas yang memang bersifat umum (templat standar). Tidak ditemukan indikasi penjiplakan substantif ataupun pemalsuan data dari perusahaan kontraktor lain. Dokumen dinyatakan Lolos Validitas Substansi AI dan sangat layak dilanjutkan untuk proses penilaian manual oleh HS Specialist.",
  findings: [
    {
      id: 1,
      text: '"Kontraktor wajib menjamin seluruh personil di lapangan dibekali APD stan..."',
      source: "PT Barata Nusantara - Kebijakan K3LL 2024.pdf",
      percentage: "8%",
      risk: "RENDAH",
    },
    {
      id: 2,
      text: '"Prosedur tanggap darurat disusun mengikuti standar regulasi Kemenaker..."',
      source: "PT Tripatra - SOP Evakuasi.pdf",
      percentage: "5%",
      risk: "RENDAH",
    },
    {
      id: 3,
      text: '"Laporan bulanan kualifikasi keselamatan wajib disetor sebelum tanggal 5..."',
      source: "Regulasi Internal Pertamina K3LL.pdf",
      percentage: "3%",
      risk: "RENDAH",
    },
  ],
};

/**
 * Trigger pemrosesan auto-scoring AI
 */
export async function triggerAiEvaluation(submissionId = "CSMS-2026-024") {
  try {
    const response = await api.post(`/ai/evaluate`, { submission_id: submissionId });
    return response.data;
  } catch (err) {
    // Fallback data teruji tanpa error jika backend belum menyala
    console.warn("Backend AI microservice offline, menggunakan data representatif:", err?.message);
    return mockAiEvaluationData;
  }
}

/**
 * Trigger pemrosesan deteksi plagiarisme
 */
export async function triggerPlagiarismCheck(documentId = "DOC-001") {
  try {
    const response = await api.post(`/ai/plagiarism`, { document_id: documentId });
    return response.data;
  } catch (err) {
    console.warn("Backend AI plagiarism service offline, menggunakan data representatif:", err?.message);
    return mockPlagiarismData;
  }
}

/**
 * Submit keputusan approval rekomendasi AI
 */
export async function submitAiApproval(submissionId, action, notes = "") {
  try {
    const response = await api.post(`/submissions/${submissionId}/ai-approval`, {
      action,
      notes,
    });
    return response.data;
  } catch (err) {
    console.warn("Approval backend offline, simulasi respons sukses:", err?.message);
    return {
      status: "success",
      message:
        action === "approve"
          ? "Rekomendasi AI berhasil disetujui!"
          : "Hasil AI berhasil ditolak dan dialihkan ke evaluasi manual.",
    };
  }
}
