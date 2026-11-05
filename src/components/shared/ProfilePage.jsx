import { saveUser } from "../../services/session";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { updateProfile, changePassword } from "../../services/authService";
export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: user?.name ?? "", email: user?.email ?? "", phone: user?.phone ?? "", ...(user?.role === "kontraktor" ? { company_name: user.company ?? "", address: user.address ?? "" } : {}) });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(event) {
    event.preventDefault(); setBusy(true);
    try { const result = await updateProfile(values); setUser(result); saveUser(result); setMessage("Profil tersimpan."); }
    catch (err) { setMessage(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  async function password(event) {
    event.preventDefault(); setBusy(true);
    try { await changePassword(Object.fromEntries(new FormData(event.currentTarget))); await logout().catch(() => {}); navigate("/login"); }
    catch (err) { setMessage(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="space-y-5 p-8"><h1 className="text-xl font-bold">Profil {user?.name}</h1><p>{user?.company} — {user?.role}</p><p role="status">{message}</p><form onSubmit={save} className="space-y-3 rounded-xl bg-white p-5">{[["name", "Nama"], ["email", "Email"], ["phone", "Telepon"], ...(user?.role === "kontraktor" ? [["company_name", "Nama Perusahaan"], ["address", "Alamat Perusahaan"]] : [])].map(([key, label]) => <label className="block" key={key}>{label}<input required={key !== "phone"} type={key === "email" ? "email" : "text"} className="block w-full rounded border p-2" value={values[key]} onChange={(e) => setValues({ ...values, [key]: e.target.value })} /></label>)}<button disabled={busy}>Simpan Profil</button></form><form onSubmit={password} className="space-y-3 rounded-xl bg-white p-5"><h2>Ubah Password</h2>{[["current_password", "Password lama"], ["password", "Password baru"], ["password_confirmation", "Konfirmasi password"]].map(([key, label]) => <label className="block" key={key}>{label}<input className="block w-full rounded border p-2" type="password" name={key} required minLength={6} maxLength={72} /></label>)}<p>Setelah perubahan berhasil, Anda akan diminta login kembali.</p><button disabled={busy}>Perbarui Password</button></form></main>;
}
