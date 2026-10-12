import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function Bread({ items }) {
  return (
    <div className="flex items-center gap-2 text-[10px] text-slate-500">
      {items.map((item, index) => (
        <span
          key={item}
          className={index === items.length - 1 ? "font-semibold text-slate-700" : ""}
        >
          {item}
          {index < items.length - 1 && <span className="ml-2">›</span>}
        </span>
      ))}
    </div>
  );
}

export default function ProfilKontraktor() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    namaPerusahaan: "PT Maju Sejahtera",
    namaPIC: "Ahmad Budi Santoso",
    email: "info@majusejahtera.co.id",
    noTelepon: "0812-3456-7890",
    alamat: "Jl. Industri Raya No. 45, Kawasan Industri Modern, Cikarang, Bekasi",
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

  const handleFormChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveProfile = () => {
    if (editing) {
      alert("Profil kontraktor berhasil disimpan");
    }
    setEditing(!editing);
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!password.lama || !password.baru || !password.konfirmasi) {
      alert("Harap isi seluruh kolom kata sandi");
      return;
    }
    if (password.baru !== password.konfirmasi) {
      alert("Konfirmasi password baru tidak cocok");
      return;
    }
    alert("Password berhasil diperbarui");
    setPassword({ lama: "", baru: "", konfirmasi: "" });
  };

  const fields = [
    { key: "namaPerusahaan", label: "Nama Perusahaan", value: form.namaPerusahaan },
    { key: "namaPIC", label: "Nama PIC (Person In Charge)", value: form.namaPIC },
    { key: "email", label: "Email Perusahaan", value: form.email, type: "email" },
    { key: "noTelepon", label: "No. Telepon", value: form.noTelepon },
    { key: "alamat", label: "Alamat Perusahaan", value: form.alamat, isTextarea: true },
  ];

  return (
    <main className="space-y-5 p-5 lg:p-6">
      <Bread items={["Beranda", "Profil"]} />
      <div>
        <h2 className="text-lg font-bold text-slate-800">Profil Kontraktor</h2>
        <p className="mt-1 text-[10px] text-slate-500">
          Kelola informasi perusahaan serta pembaruan sandi keamanan berkala akun Anda
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {/* Kolom Kiri: Informasi Perusahaan */}
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="border-b border-slate-200 pb-3 text-xs font-bold text-slate-800">
            Informasi Perusahaan
          </h3>
          <div className="mt-4 flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-sm">
              MS
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">{form.namaPerusahaan}</p>
              <p className="text-[10px] text-blue-600 font-medium">Kontraktor CSMS Rekanan</p>
              <p className="text-[9px] text-slate-400">ID Kontraktor: KTR-2024-089</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {fields.map(({ key, label, value, type = "text", isTextarea }) => (
              <label className="block text-[9px] text-slate-500" key={key}>
                {label}
                {isTextarea ? (
                  <textarea
                    rows={3}
                    value={value}
                    disabled={!editing}
                    onChange={(e) => handleFormChange(key, e.target.value)}
                    className="mt-1 w-full rounded-lg bg-slate-100 px-3 py-2 text-[10px] text-slate-700 outline-none resize-none disabled:cursor-default"
                  />
                ) : (
                  <input
                    type={type}
                    value={value}
                    disabled={!editing}
                    onChange={(e) => handleFormChange(key, e.target.value)}
                    className="mt-1 w-full rounded-lg bg-slate-100 px-3 py-2 text-[10px] text-slate-700 outline-none disabled:cursor-default"
                  />
                )}
              </label>
            ))}
          </div>

          <button
            onClick={handleSaveProfile}
            type="button"
            className="mt-4 w-full rounded bg-blue-600 hover:bg-blue-700 py-2 text-[10px] font-semibold text-white transition-colors"
          >
            {editing ? "Simpan Profil" : "Edit Profil"}
          </button>
        </section>

        {/* Kolom Kanan: Informasi Akun & Ubah Password */}
        <div className="space-y-4">
          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="border-b border-slate-200 pb-3 text-xs font-bold text-slate-800">
              Informasi Akun
            </h3>
            <dl className="mt-4 space-y-2 text-[10px]">
              <div className="flex justify-between">
                <dt className="text-slate-500">Username</dt>
                <dd className="font-semibold text-slate-800">maju_sejahtera</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Terakhir Login</dt>
                <dd className="font-semibold text-slate-800">16 Sep 2026 09:15 WIB</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Role Akses</dt>
                <dd className="font-semibold text-slate-800">Kontraktor</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Status Akun</dt>
                <dd className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-700 font-medium">
                  Aktif
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="border-b border-slate-200 pb-3 text-xs font-bold text-slate-800">
              Ubah Password
            </h3>
            <form onSubmit={handleUpdatePassword} className="mt-4 space-y-3">
              {[
                { key: "lama", label: "Password Lama", placeholder: "Masukkan password lama" },
                { key: "baru", label: "Password Baru", placeholder: "Masukkan password baru" },
                {
                  key: "konfirmasi",
                  label: "Konfirmasi Password Baru",
                  placeholder: "Konfirmasi password baru",
                },
              ].map(({ key, label, placeholder }) => (
                <label key={key} className="block text-[9px] font-medium text-slate-600">
                  {label}
                  <div className="relative mt-1">
                    <input
                      type={showPass[key] ? "text" : "password"}
                      value={password[key]}
                      onChange={(e) =>
                        setPassword((prev) => ({ ...prev, [key]: e.target.value }))
                      }
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-8 text-[10px] outline-none focus:border-blue-500"
                      placeholder={placeholder}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPass((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPass[key] ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </label>
              ))}
              <button
                type="submit"
                className="w-full rounded bg-[#121e35] hover:bg-slate-800 py-2 text-[10px] font-semibold text-white transition-colors"
              >
                Perbarui Password
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
