import { useState } from "react";
import { Info, Save, Lock, Eye, EyeOff } from "lucide-react";
export default function ProfilKontraktor() {
  const [form, setForm] = useState({
    namaPerusahaan: "PT Maju Sejahtera",
    namaPIC: "Ahmad Budi Santoso",
    noTelepon: "0812-3456-7890",
    email: "info@majusejahtera.co.id",
    alamat: "",
  });
  const [password, setPassword] = useState({
    lama: "",
    baru: "",
    konfirmasi: "",
  });
  const [showPass, setShowPass] = useState({
    lama: false,
    baru: false,
    konfirmasi: false,
  });
  const handleForm = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handlePass = (e) =>
    setPassword({ ...password, [e.target.name]: e.target.value });
  return (
    <main className="flex-1 p-4 lg:p-6 flex flex-col gap-4 lg:gap-5">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-5 items-start">
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-100 shadow-sm p-4 lg:p-6 flex flex-col gap-4">
          <h2 className="text-sm font-bold text-slate-800">
            Informasi Perusahaan
          </h2>
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
            <p className="text-xs font-semibold text-blue-700">
              Perbarui Informasi Anda
            </p>
            <p className="text-xs text-blue-600 mt-0.5">
              Pastikan data perusahaan yang diisi sudah benar dan sesuai dengan
              dokumen legal yang diunggah.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-600">
              Nama Perusahaan
            </label>
            <input
              name="namaPerusahaan"
              value={form.namaPerusahaan}
              onChange={handleForm}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-600">
                Nama PIC (Person In Charge)
              </label>
              <input
                name="namaPIC"
                value={form.namaPIC}
                onChange={handleForm}
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-600">
                Nomor Telepon
              </label>
              <input
                name="noTelepon"
                value={form.noTelepon}
                onChange={handleForm}
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-600">
              Email Perusahaan
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleForm}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-600">
              Alamat Lengkap Perusahaan
            </label>
            <textarea
              name="alamat"
              value={form.alamat}
              onChange={handleForm}
              rows={4}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none text-slate-700"
            />
          </div>
          <div>
            <button
              onClick={() => alert("Informasi perusahaan berhasil disimpan")}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              Simpan Perubahan
            </button>
          </div>
        </div>
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-4 lg:p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-800">Ubah Password</h2>
          </div>
          {[
            {
              key: "lama",
              label: "Password Lama",
              placeholder: "Masukkan password lama",
            },
            {
              key: "baru",
              label: "Password Baru",
              placeholder: "Masukkan password baru",
            },
            {
              key: "konfirmasi",
              label: "Konfirmasi Password Baru",
              placeholder: "Ulang password baru",
            },
          ].map(({ key, label, placeholder }) => (
            <div key={key} className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-600">
                {label}
              </label>
              <div className="relative">
                <input
                  name={key}
                  type={showPass[key] ? "text" : "password"}
                  value={password[key]}
                  onChange={handlePass}
                  placeholder={placeholder}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700 placeholder:text-slate-300"
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPass({ ...showPass, [key]: !showPass[key] })
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass[key] ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={() => alert("Password berhasil diperbarui")}
            className="w-full bg-[#1a2332] hover:bg-slate-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors mt-1"
          >
            Perbarui Password
          </button>
        </div>
      </div>
    </main>
  );
}
