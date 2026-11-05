import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { resetPassword } from "../services/authService";
export default function ResetPassword() {
  const [params] = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setBusy(true);
    try { await resetPassword({ token: params.get("token"), email: params.get("email"), password, password_confirmation: confirm }); setMessage("Password diperbarui. Silakan login kembali."); }
    catch (err) { setMessage(err.response?.data?.message ?? err.message); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-md p-8"><h1 className="text-xl font-bold">Reset Password</h1><form onSubmit={submit} className="my-4 space-y-4"><label className="block">Password baru<input className="block w-full border p-2" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></label><label className="block">Konfirmasi password<input className="block w-full border p-2" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} /></label><button disabled={busy} className="rounded bg-indigo-600 p-2 text-white">Simpan Password</button></form><p role="status">{message}</p><Link to="/login">Kembali ke login</Link></main>;
}
