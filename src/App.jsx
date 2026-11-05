import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import ResetPassword from "./pages/ResetPassword";
import LoginPage from "./pages/LoginPage";
import LayoutKontraktor from "./layouts/kontraktor/LayoutKontraktor";
import DashboardKontraktor from "./pages/kontraktor/DashboardKontraktor";
import UnggahDokumen from "./pages/kontraktor/UnggahDokumen";
import StatusPengajuan from "./pages/kontraktor/StatusPengajuan";
import HasilPenilaian from "./pages/kontraktor/HasilPenilaian";
import PengajuanCSMS from "./pages/kontraktor/PengajuanCSMS";
import Notifikasi from "./pages/kontraktor/Notifikasi";
import ProfilKontraktor from "./pages/kontraktor/ProfilKontraktor";
import LayoutHSE from "./layouts/hse/LayoutHSE";
import DashboardHSE from "./pages/hse/DashboardHSE";
import PengajuanCSMSHSE from "./pages/hse/PengajuanCSMSHSE";
import DetailPengajuan from "./pages/hse/DetailPengajuan";
import PreviewDokumen from "./pages/hse/PreviewDokumen";
import PenilaianAI from "./pages/hse/PenilaianAI";
import DetailPenilaianAI from "./pages/hse/DetailPenilaianAI";
import PenilaianManual from "./pages/hse/PenilaianManual";
import DeteksiPlagiarisme from "./pages/hse/DeteksiPlagiarisme";
import RiwayatEvaluasi from "./pages/hse/RiwayatEvaluasi";
import NotifikasiHSE from "./pages/hse/NotifikasiHSE";
import ProfilHSE from "./pages/hse/ProfilHSE";
import LayoutAdmin from "./layouts/admin/LayoutAdmin";
import { AuditorMaster, ContractorMaster, RubricMaster } from "./pages/admin/MasterData";
import VerificationQueue from "./pages/admin/VerificationQueue";
import DocumentSetup from "./pages/admin/DocumentSetup";
import AuditScoring from "./pages/admin/AuditScoring";
import { AnalyticsDashboard, ExecutiveReport } from "./pages/admin/AnalitikLaporan";
import KeputusanAkhir from "./pages/hse/KeputusanAkhir";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected Route Kontraktor */}
          <Route element={<ProtectedRoute allowedRoles={["kontraktor"]} />}>
            <Route element={<LayoutKontraktor />}>
              <Route path="/" element={<DashboardKontraktor />} />
              <Route path="/pengajuan-csms" element={<PengajuanCSMS />} />
              <Route path="/unggah-dokumen" element={<UnggahDokumen />} />
              <Route path="/status-pengajuan" element={<StatusPengajuan />} />
              <Route path="/hasil-penilaian" element={<HasilPenilaian />} />
              <Route path="/notifikasi" element={<Notifikasi />} />
              <Route path="/profil" element={<ProfilKontraktor />} />
            </Route>
          </Route>

          {/* Protected Route HSE / Auditor */}
          <Route element={<ProtectedRoute allowedRoles={["hse", "auditor"]} />}>
            <Route path="/hse" element={<LayoutHSE />}>
              <Route index element={<DashboardHSE />} />
              <Route path="pengajuan" element={<PengajuanCSMSHSE />} />
              <Route path="pengajuan/detail" element={<DetailPengajuan />} />
              <Route path="pengajuan/preview" element={<PreviewDokumen />} />
              <Route path="pengajuan/ai" element={<PenilaianAI />} />
              <Route path="pengajuan/ai/detail" element={<DetailPenilaianAI />} />
              <Route path="pengajuan/manual" element={<PenilaianManual />} />
              <Route path="keputusan" element={<KeputusanAkhir />} />
              <Route path="pengajuan/plagiarisme" element={<DeteksiPlagiarisme />} />
              <Route path="riwayat" element={<RiwayatEvaluasi />} />
              <Route path="notifikasi" element={<NotifikasiHSE />} />
              <Route path="profil" element={<ProfilHSE />} />
            </Route>
          </Route>

          {/* Protected Route Admin */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<LayoutAdmin />}>
              <Route index element={<Navigate to="kontraktor" replace />} />
              <Route path="kontraktor" element={<ContractorMaster />} />
              <Route path="auditor" element={<AuditorMaster />} />
              <Route path="dokumen" element={<DocumentSetup />} />
              <Route path="rubrik" element={<RubricMaster />} />
              <Route path="verifikasi" element={<VerificationQueue />} />
              <Route path="audit-scoring" element={<AuditScoring />} />
              <Route path="analitik" element={<AnalyticsDashboard />} />
              <Route path="laporan-eksekutif" element={<ExecutiveReport />} />
            </Route>
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
