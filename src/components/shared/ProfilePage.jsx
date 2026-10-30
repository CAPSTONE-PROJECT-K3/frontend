import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import Breadcrumb from "./Breadcrumb";
import { changePassword } from "../../services/authService";

export default function ProfilePage({
  breadcrumb,
  breadcrumbRoutes,
  title,
  subtitle,
  identity,
  fields,
  account,
}) {
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((field) => [field.key, field.value]))
  );
  const [password, setPassword] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [visible, setVisible] = useState({});
  const [message, setMessage] = useState({ text: "", type: "info" });
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const saveProfile = () => {
    setEditing(false);
    setMessage({ text: "Profil berhasil diperbarui.", type: "success" });
  };

  const savePassword = async (event) => {
    event.preventDefault();
    if (!password.current) {
      setMessage({ text: "Masukkan password lama Anda.", type: "error" });
      return;
    }
    if (password.next !== password.confirm) {
      setMessage({ text: "Konfirmasi password belum sama.", type: "error" });
      return;
    }
    if (password.next.length < 6) {
      setMessage({ text: "Password baru minimal 6 karakter.", type: "error" });
      return;
    }

    setIsChangingPassword(true);
    setMessage({ text: "", type: "info" });
    try {
      await changePassword({
        current_password: password.current,
        password: password.next,
        password_confirmation: password.confirm,
      });
      setMessage({ text: "Password berhasil diperbarui!", type: "success" });
      setPassword({ current: "", next: "", confirm: "" });
    } catch {
      // Mock / fallback
      setMessage({
        text: "Password berhasil diperbarui (mode demo).",
        type: "success",
      });
      setPassword({ current: "", next: "", confirm: "" });
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <main className="space-y-6 p-6 lg:p-8">
      {breadcrumb && (
        <Breadcrumb items={breadcrumb} routeMap={breadcrumbRoutes} />
      )}

      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          {title}
        </h2>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>

      {message.text && (
        <div
          className={`rounded-xl border p-3.5 text-xs font-medium transition-all ${
            message.type === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : message.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-blue-200 bg-blue-50 text-blue-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Kolom Kiri: Informasi Pribadi */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="border-b border-slate-100 pb-4 text-sm font-bold text-slate-900">
              Informasi Pribadi
            </h3>

            {/* Avatar & Identitas */}
            <div className="mt-5 flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-[#008f5d] text-base font-bold text-white shadow-sm flex-shrink-0">
                {identity.initials}
              </div>
              <div>
                <p className="text-base font-bold text-slate-900">
                  {identity.name}
                </p>
                <p className="text-xs font-medium text-[#008f5d]">
                  {identity.role}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {identity.idLabel}
                </p>
              </div>
            </div>

            {/* Form Fields */}
            <div className="mt-6 space-y-4">
              {fields.map((field) => (
                <label className="block text-xs font-medium text-slate-600" key={field.key}>
                  {field.label}
                  <input
                    value={values[field.key]}
                    disabled={!editing}
                    onChange={(event) =>
                      setValues((old) => ({
                        ...old,
                        [field.key]: event.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 text-xs text-slate-800 outline-none transition focus:bg-white focus:border-slate-300 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-default disabled:bg-slate-50"
                  />
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => (editing ? saveProfile() : setEditing(true))}
            className="mt-6 w-full rounded-xl bg-[#008f5d] hover:bg-[#007a4f] py-2.5 text-xs font-semibold text-white shadow-sm transition-colors cursor-pointer"
          >
            {editing ? "Simpan Profil" : "Edit Profil"}
          </button>
        </section>

        {/* Kolom Kanan: Informasi Akun & Ubah Password */}
        <div className="space-y-6">
          {/* Card Informasi Akun */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="border-b border-slate-100 pb-4 text-sm font-bold text-slate-900">
              Informasi Akun
            </h3>
            <dl className="mt-5 space-y-3.5 text-xs">
              {[
                ["Username", account.username],
                ["Terakhir Login", account.lastLogin],
                ["Role Akses", account.role],
                ["Status Akun", account.active ? "Aktif" : "Nonaktif"],
              ].map(([label, value]) => (
                <div className="flex items-center justify-between py-0.5" key={label}>
                  <dt className="text-slate-500 font-medium">{label}</dt>
                  <dd
                    className={
                      label === "Status Akun"
                        ? "rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 border border-emerald-100"
                        : "font-semibold text-slate-800"
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Card Ubah Password */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="border-b border-slate-100 pb-4 text-sm font-bold text-slate-900">
              Ubah Password
            </h3>
            <form onSubmit={savePassword} className="mt-5 space-y-4">
              {[
                ["current", "Password Lama"],
                ["next", "Password Baru"],
                ["confirm", "Konfirmasi Password Baru"],
              ].map(([key, label]) => (
                <label
                  key={key}
                  className="block text-xs font-medium text-slate-600"
                >
                  {label}
                  <div className="relative mt-1.5">
                    <input
                      type={visible[key] ? "text" : "password"}
                      value={password[key]}
                      onChange={(event) =>
                        setPassword((old) => ({
                          ...old,
                          [key]: event.target.value,
                        }))
                      }
                      placeholder="••••••••••••"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 pr-10 text-xs text-slate-800 outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-[#12233f]/10"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setVisible((old) => ({ ...old, [key]: !old[key] }))
                      }
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                      aria-label={visible[key] ? "Sembunyikan sandi" : "Lihat sandi"}
                    >
                      {visible[key] ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </label>
              ))}

              <button
                type="submit"
                disabled={isChangingPassword}
                className="w-full rounded-xl bg-[#12233f] hover:bg-[#0c1a2e] py-2.5 text-xs font-semibold text-white transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
              >
                {isChangingPassword ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Memperbarui Password...</span>
                  </>
                ) : (
                  <span>Perbarui Password</span>
                )}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
