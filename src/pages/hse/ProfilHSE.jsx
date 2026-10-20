import ProfilePage from "../../components/shared/ProfilePage";

export default function ProfilHSE() {
  return <ProfilePage breadcrumb={["Beranda", "Profil"]} breadcrumbRoutes={{ Beranda: "/hse", Profil: "/hse/profil" }} title="Profil HS Specialist" subtitle="Kelola informasi akun personal serta pembaruan sandi keamanan berkala Anda" identity={{ initials: "HW", name: "Hendra Wijaya", role: "HS Specialist K3LL", idLabel: "ID Pegawai: HSE-2024-001" }} fields={[{ key: "name", label: "Nama Lengkap", value: "Hendra Wijaya" }, { key: "email", label: "Email", value: "hendra.wijaya@csms-enterprise.co.id" }, { key: "phone", label: "No. Telepon", value: "0812-3456-7890" }, { key: "department", label: "Departemen", value: "K3LL (Keselamatan, Kesehatan Kerja & Lindung Lingkungan)" }]} account={{ username: "hendra_hse", lastLogin: "16 Sep 2026 08:30 WIB", role: "HS Specialist", active: true }} />;
}
