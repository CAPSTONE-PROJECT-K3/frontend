import ProfilePage from "../../components/shared/ProfilePage";

export default function ProfilKontraktor() {
  return <ProfilePage breadcrumb={["Beranda", "Profil"]} title="Profil Kontraktor" subtitle="Kelola informasi perusahaan, akun PIC, dan pembaruan keamanan." identity={{ initials: "MS", name: "PT Maju Sejahtera", role: "Kontraktor Terdaftar", idLabel: "ID Mitra: CTR-2024-001" }} fields={[{ key: "company", label: "Nama Perusahaan", value: "PT Maju Sejahtera" }, { key: "pic", label: "Nama PIC", value: "Ahmad Budi" }, { key: "email", label: "Email", value: "info@majusejahtera.co.id" }, { key: "phone", label: "No. Telepon", value: "0812-3456-7890" }, { key: "address", label: "Alamat", value: "Balikpapan, Kalimantan Timur" }]} account={{ username: "maju_sejahtera", lastLogin: "16 Sep 2026 09:15 WIB", role: "Kontraktor", active: true }} />;
}
