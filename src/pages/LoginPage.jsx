import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { forgotPassword, DUMMY_ACCOUNTS } from "../services/authService";
import loginBg from "../assets/login-bg.jpg";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Modal Lupa Kata Sandi
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [forgotMsg, setForgotMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Harap masukkan email dan kata sandi.");
      return;
    }

    const result = await login({ email, password });
    if (result.success) {
      const role = result.user?.role || "kontraktor";
      if (role === "admin") {
        navigate("/admin");
      } else if (role === "hse" || role === "auditor") {
        navigate("/hse");
      } else {
        navigate("/");
      }
    } else {
      setErrorMsg(result.error || "Gagal masuk. Periksa kembali email dan kata sandi Anda.");
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) return;

    setForgotLoading(true);
    setForgotMsg("");
    try {
      await forgotPassword(forgotEmail);
      setForgotSuccess(true);
      setForgotMsg("Tautan reset kata sandi telah dikirim ke email Anda.");
    } catch {
      setForgotSuccess(true);
      setForgotMsg(
        "Jika email terdaftar, instruksi pemulihan kata sandi telah dikirimkan ke email Anda."
      );
    } finally {
      setForgotLoading(false);
    }
  };

  const fillQuickAccount = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setErrorMsg("");
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white">
      {/* Sisi Kiri - Branding & Hero Banner dengan Gambar Kilang / Konstruksi Industri */}
      <div className="relative hidden lg:flex lg:w-1/2 bg-[#0c1a2e] text-white flex-col justify-between p-12 overflow-hidden">
        {/* Gambar Kilang / Refinery High-Resolution & Tajam */}
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none transition-transform duration-700 hover:scale-105"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1722246128616-76c934278e0a?q=90&w=2400&auto=format&fit=crop")`,
            filter: "brightness(0.95) contrast(1.05)",
          }}
        />

        {/* Overlay Biru Elegan Ringan agar Gambar Tetap Tajam & Teks Terbaca Jelas */}
        <div 
          className="absolute inset-0 pointer-events-none" 
          style={{
            background: "linear-gradient(135deg, rgba(16, 38, 70, 0.6) 0%, rgba(13, 29, 54, 0.45) 50%, rgba(10, 22, 42, 0.65) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-transparent to-transparent pointer-events-none" />

        {/* Header Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            CSMS Enterprise
          </span>
        </div>

        {/* Headline & Deskripsi */}
        <div className="relative z-10 max-w-xl my-auto py-12">
          <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight text-white tracking-tight mb-6 drop-shadow-md">
            Sistem Manajemen Keselamatan Kontraktor
          </h1>
          <p className="text-base text-slate-200 leading-relaxed font-normal drop-shadow-sm">
            Memastikan seluruh kontraktor dan mitra kerja memenuhi standar
            Kesehatan, Keselamatan Kerja, dan Lindung Lingkungan (K3LL)
            korporasi tingkat tinggi.
          </p>
        </div>

        {/* Footer Kiri: Sistem Terintegrasi */}
        <div className="relative z-10 pt-6 border-t border-white/15">
          <p className="text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
            Sistem Terintegrasi
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-200 font-medium">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Pra-Kualifikasi
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Audit Lapangan
            </span>
          </div>
        </div>
      </div>

      {/* Sisi Kanan - Form Login */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-12 lg:p-16 min-h-screen">
        {/* Mobile Header Logo */}
        <div className="lg:hidden flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-md">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-slate-900">
            CSMS Enterprise
          </span>
        </div>

        {/* Container Form Utama */}
        <div className="w-full max-w-md mx-auto my-auto py-6">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Masuk ke Akun Anda
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Silakan masukkan kredensial untuk mengakses dasbor CSMS.
            </p>
          </div>

          {/* Alert Error jika login gagal */}
          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form Login: autocomplete="off" agar browser tidak mengisikan email pribadi pengguna */}
          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
            {/* Field Alamat Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Alamat Email
              </label>
              <input
                type="email"
                required
                autoComplete="new-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contoh@perusahaan.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#12233f] focus:bg-white transition-all"
              />
            </div>

            {/* Field Kata Sandi */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#12233f] focus:bg-white transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                  aria-label={showPassword ? "Sembunyikan sandi" : "Lihat sandi"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Checkbox Ingat Saya & Lupa Kata Sandi */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#12233f] border-slate-300 focus:ring-[#12233f]"
                />
                <span>Ingat Saya</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowForgotModal(true);
                  setForgotSuccess(false);
                  setForgotMsg("");
                  setForgotEmail(email);
                }}
                className="font-bold text-[#1b3a6b] hover:text-[#12233f] transition-colors"
              >
                Lupa Kata Sandi?
              </button>
            </div>

            {/* Tombol Masuk */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 py-3 px-6 bg-[#162e54] hover:bg-[#102342] active:bg-[#0c1a32] text-white text-sm font-semibold rounded-xl shadow-md transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Memproses...</span>
                </>
              ) : (
                <span>Masuk</span>
              )}
            </button>
          </form>

          {/* Tombol Cepat Akun Dummy (Pilih role yang mau dicoba) */}
          <div className="mt-8 pt-5 border-t border-slate-100">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
              Coba Akun Dummy (Sebelum Backend Siap):
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DUMMY_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => fillQuickAccount(acc)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-medium transition text-center truncate cursor-pointer"
                  title={`Klik untuk mengisi ${acc.email}`}
                >
                  {acc.user.role === "kontraktor"
                    ? "Kontraktor"
                    : acc.user.role === "hse"
                    ? "Tim HSE"
                    : "Admin"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Hak Cipta */}
        <div className="text-center py-4 text-xs text-slate-400">
          © 2026 CSMS Enterprise. Hak Cipta Dilindungi Undang-Undang.
        </div>
      </div>

      {/* Modal Dialog Lupa Kata Sandi */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Lupa Kata Sandi
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">
              Masukkan alamat email terdaftar Anda. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi Anda.
            </p>

            {forgotSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-3 mb-6">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <div>
                  <p className="font-bold">Permintaan Terkirim</p>
                  <p className="mt-0.5">{forgotMsg}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#12233f] focus:bg-white"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="flex-1 py-2.5 px-4 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="flex-1 py-2.5 px-4 text-xs font-semibold text-white bg-[#162e54] hover:bg-[#102342] rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    {forgotLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Mengirim...</span>
                      </>
                    ) : (
                      <span>Kirim Tautan</span>
                    )}
                  </button>
                </div>
              </form>
            )}

            {forgotSuccess && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#162e54] hover:bg-[#102342] rounded-xl transition-colors"
                >
                  Tutup
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
