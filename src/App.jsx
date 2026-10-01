import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LayoutKontraktor from "./layouts/kontraktor/LayoutKontraktor";
import DashboardKontraktor from "./pages/kontraktor/DashboardKontraktor";
import UnggahDokumen from "./pages/kontraktor/UnggahDokumen";
import StatusPengajuan from "./pages/kontraktor/StatusPengajuan";
import HasilPenilaian from "./pages/kontraktor/HasilPenilaian";
import PengajuanCSMS from "./pages/kontraktor/PengajuanCSMS";
import Notifikasi from "./pages/kontraktor/Notifikasi";
import ProfilKontraktor from "./pages/kontraktor/ProfilKontraktor";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutKontraktor />}>
          <Route path="/" element={<DashboardKontraktor />} />
          <Route path="/pengajuan-csms" element={<PengajuanCSMS />} />
          <Route path="/unggah-dokumen" element={<UnggahDokumen />} />
          <Route path="/status-pengajuan" element={<StatusPengajuan />} />
          <Route path="/hasil-penilaian" element={<HasilPenilaian />} />
          <Route path="/notifikasi" element={<Notifikasi />} />
          <Route path="/profil" element={<ProfilKontraktor />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
