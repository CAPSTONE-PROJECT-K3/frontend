import {
  Plus,
  Pencil,
  RefreshCw,
  X,
  ToggleLeft,
  ToggleRight,
  AlertTriangle,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  createAuditor,
  getAuditors,
  updateAuditor,
} from "../../services/auditorService";
import {
  createContractor,
  getContractorCategories,
  getContractors,
  updateContractor,
  updateContractorStatus,
} from "../../services/contractorService";
import {
  createEvaluationCriterion,
  createEvaluationTemplate,
  getEvaluationCriteria,
  getEvaluationTemplates,
  updateEvaluationCriterion,
  updateEvaluationTemplateStatus,
} from "../../services/evaluationService";
import { getJobTypes } from "../../services/masterDataService";
import Breadcrumb from "../../components/shared/Breadcrumb";

const emptyContractor = {
  company_name: "",
  category_id: "",
  npwp: "",
  pic_name: "",
  email: "",
  phone: "",
  address: "",
  region: "",
};
const emptyAuditor = { name: "", email: "", phone: "", password: "" };
const emptyCriterion = {
  name: "",
  evaluation_type: "",
  description: "",
  is_active: true,
};
const demoContractors = [
  {
    contractor_id: 1,
    company_name: "PT Mitra Energi Nusantara",
    category_name: "Konstruksi & Fabrikasi",
    pic_name: "Budi Santoso",
    region: "Kalimantan Timur",
    is_active: true,
    current_qualification: { level: "A" },
  },
  {
    contractor_id: 2,
    company_name: "PT Karya Mandiri",
    category_name: "Pemeliharaan",
    pic_name: "Rina Putri",
    region: "Kalimantan Selatan",
    is_active: true,
    current_qualification: null,
  },
];
const demoAuditors = [
  {
    user_id: 5,
    name: "Siti Rahma",
    email: "siti.rahma@csms.test",
    phone: "081355500111",
    is_active: true,
    active_assignments: 3,
  },
  {
    user_id: 6,
    name: "Hendra Wijaya",
    email: "hendra@csms.test",
    phone: "081234567890",
    is_active: true,
    active_assignments: 1,
  },
];
const demoCriteria = [
  {
    criterion_id: 1,
    name: "Kelengkapan HSE Plan",
    evaluation_type: null,
    description: "Kelengkapan bagian wajib HSE Plan",
    is_active: true,
  },
  {
    criterion_id: 2,
    name: "Kesesuaian JSA",
    evaluation_type: "HUMAN",
    description: "Kesesuaian dengan standar SMK3",
    is_active: true,
  },
];
const demoTemplates = [
  {
    template_id: 7,
    job_type_id: 1,
    name: "Template Evaluasi Hot Work",
    version: 2,
    is_active: true,
    total_criteria: 3,
  },
];
const demoJobs = [
  { job_type_id: 1, name: "Pekerjaan Panas (Hot Work)" },
  { job_type_id: 2, name: "Konstruksi Sipil" },
];

function errorMessage(error) {
  return (
    error.response?.data?.message ||
    error.message ||
    "Permintaan tidak dapat diproses."
  );
}

function Notice({ text, type = "error" }) {
  return text ? (
    <p
      className={`rounded-lg border px-3 py-2 text-xs ${
        type === "success"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-red-200 bg-red-50 text-red-700"
      }`}
    >
      {text}
    </p>
  ) : null;
}

function Page({ title, description, children }) {
  return (
    <main className="space-y-5 p-4 lg:p-6">
      <Breadcrumb
        items={["Beranda", title]}
        routeMap={{
          Beranda: "/admin",
          "Data Kontraktor": "/admin/kontraktor",
          "Data Ahli Lapangan / HSE": "/admin/auditor",
          "Manajemen Rubrik Evaluasi": "/admin/rubrik",
        }}
      />
      <div>
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      {children}
    </main>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Modal Konfirmasi Modern Pengganti window.confirm bawaan browser
function ConfirmModal({ open, title, message, confirmText, confirmColor = "amber", onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl">
        <div className="flex items-center gap-3">
          <div
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
              confirmColor === "amber"
                ? "bg-amber-100 text-amber-600"
                : "bg-emerald-100 text-emerald-600"
            }`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">{title}</h4>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition ${
              confirmColor === "amber"
                ? "bg-amber-600 hover:bg-amber-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

function Loading({ loading, empty, children }) {
  if (loading)
    return (
      <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
        Memuat data...
      </p>
    );
  if (empty)
    return (
      <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
        Belum ada data dari API.
      </p>
    );
  return children;
}

export function ContractorMaster() {
  const [rows, setRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  
  // State untuk popup konfirmasi modern
  const [confirmState, setConfirmState] = useState({
    open: false,
    item: null,
  });

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [contractors, categoryList] = await Promise.all([
        getContractors({ limit: 50 }),
        getContractorCategories(),
      ]);
      setRows(contractors.data.length ? contractors.data : demoContractors);
      setCategories(
        categoryList.data.length
          ? categoryList.data
          : [{ category_id: 1, name: "Konstruksi & Fabrikasi" }]
      );
    } catch {
      setRows(demoContractors);
      setCategories([{ category_id: 1, name: "Konstruksi & Fabrikasi" }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (event) => {
    event.preventDefault();
    setError("");
    const { contractor_id, isEdit, ...payload } = form;
    try {
      isEdit
        ? await updateContractor(contractor_id, payload)
        : await createContractor(payload);
      setNotice(
        isEdit ? "Data kontraktor diperbarui." : "Kontraktor ditambahkan."
      );
      setForm(null);
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const handleToggleClick = (item) => {
    setConfirmState({
      open: true,
      item,
    });
  };

  const handleConfirmToggle = async () => {
    const item = confirmState.item;
    if (!item) return;
    setConfirmState({ open: false, item: null });
    try {
      await updateContractorStatus(item.contractor_id, !item.is_active);
      setNotice(
        `Status kontraktor "${item.company_name}" berhasil ${
          item.is_active ? "dinonaktifkan" : "diaktifkan"
        }.`
      );
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <Page
      title="Data Kontraktor"
      description="Kelola mitra kerja dari endpoint Sprint 1."
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setForm({ ...emptyContractor, isEdit: false })}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
        >
          <Plus className="h-4 w-4" />
          Tambah Kontraktor
        </button>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
        >
          <RefreshCw className="h-4 w-4" />
          Muat Ulang
        </button>
      </div>
      <Notice text={error} />
      <Notice text={notice} type="success" />
      <Loading loading={loading} empty={!rows.length}>
        <Table
          headers={[
            "Perusahaan",
            "Kategori",
            "PIC",
            "Wilayah",
            "Kualifikasi",
            "Status",
            "Aksi",
          ]}
        >
          {rows.map((item) => (
            <tr key={item.contractor_id} className="hover:bg-slate-50/60 transition">
              <Cell strong>{item.company_name}</Cell>
              <Cell>{item.category_name || "-"}</Cell>
              <Cell>{item.pic_name}</Cell>
              <Cell>{item.region || "-"}</Cell>
              <Cell>
                {item.current_qualification?.level || "Belum ada"}
              </Cell>
              <Cell>
                <Status active={item.is_active} />
              </Cell>
              <Cell>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    title="Edit Data Kontraktor"
                    onClick={() =>
                      setForm({
                        ...item,
                        category_id: item.category_id || "",
                        isEdit: true,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50/60 px-2.5 py-1 text-[11px] font-medium text-blue-700 hover:bg-blue-100 transition"
                  >
                    <Pencil className="h-3 w-3" />
                    Edit
                  </button>
                  <button
                    type="button"
                    title={item.is_active ? "Nonaktifkan Mitra" : "Aktifkan Mitra"}
                    onClick={() => handleToggleClick(item)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                      item.is_active
                        ? "border-amber-200 bg-amber-50/60 text-amber-700 hover:bg-amber-100"
                        : "border-emerald-200 bg-emerald-50/60 text-emerald-700 hover:bg-emerald-100"
                    }`}
                  >
                    {item.is_active ? (
                      <>
                        <ToggleRight className="h-3.5 w-3.5 text-amber-600" />
                        Nonaktifkan
                      </>
                    ) : (
                      <>
                        <ToggleLeft className="h-3.5 w-3.5 text-emerald-600" />
                        Aktifkan
                      </>
                    )}
                  </button>
                </div>
              </Cell>
            </tr>
          ))}
        </Table>
      </Loading>

      {/* Pop up Konfirmasi Modern */}
      <ConfirmModal
        open={confirmState.open}
        title={
          confirmState.item?.is_active
            ? "Konfirmasi Nonaktifkan Mitra"
            : "Konfirmasi Aktifkan Mitra"
        }
        message={
          confirmState.item?.is_active
            ? `Apakah Anda yakin ingin menonaktifkan status "${confirmState.item?.company_name}"? Mitra ini tidak akan dapat mengajukan CSMS baru untuk sementara.`
            : `Apakah Anda yakin ingin mengaktifkan kembali "${confirmState.item?.company_name}"?`
        }
        confirmText={
          confirmState.item?.is_active ? "Ya, Nonaktifkan" : "Ya, Aktifkan"
        }
        confirmColor={confirmState.item?.is_active ? "amber" : "emerald"}
        onConfirm={handleConfirmToggle}
        onCancel={() => setConfirmState({ open: false, item: null })}
      />

      {form && (
        <Modal
          title={form.isEdit ? "Edit Kontraktor" : "Tambah Kontraktor"}
          onClose={() => setForm(null)}
        >
          <ContractorForm
            value={form}
            categories={categories}
            onChange={setForm}
            onSubmit={save}
          />
        </Modal>
      )}
    </Page>
  );
}

function ContractorForm({ value, categories, onChange, onSubmit }) {
  const fields = [
    { key: "company_name", label: "Nama Perusahaan", type: "text", required: true },
    { key: "npwp", label: "NPWP", type: "text", required: true },
    { key: "pic_name", label: "Nama PIC", type: "text", required: true },
    { key: "email", label: "Email Perusahaan", type: "email", required: true },
    { key: "phone", label: "Nomor Telepon", type: "tel", required: true },
    { key: "address", label: "Alamat", type: "text", required: false },
    { key: "region", label: "Wilayah / Kota", type: "text", required: false },
  ];

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <label className="text-xs font-medium text-slate-700">
        Kategori Perusahaan <span className="text-red-500">*</span>
        <select
          required
          value={value.category_id}
          onChange={(e) =>
            onChange({ ...value, category_id: Number(e.target.value) })
          }
          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
        >
          <option value="">Pilih kategori perusahaan</option>
          {categories.map((item) => (
            <option key={item.category_id} value={item.category_id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      {fields.map(({ key, label, type, required }) => (
        <label key={key} className="text-xs font-medium text-slate-700">
          {label}{" "}
          {required ? (
            <span className="text-red-500">*</span>
          ) : (
            <span className="text-[10px] text-slate-400 font-normal">
              (Opsional)
            </span>
          )}
          <input
            required={required}
            disabled={value.isEdit && key === "npwp"}
            type={type}
            value={value[key] || ""}
            onChange={(e) => onChange({ ...value, [key]: e.target.value })}
            placeholder={
              key === "phone"
                ? "Contoh: 081234567890"
                : key === "npwp"
                ? "Contoh: 01.234.567.8-901.000"
                : ""
            }
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
          />
        </label>
      ))}

      <button className="sm:col-span-2 mt-2 rounded-lg bg-[#121e35] py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1a2d50] transition">
        Simpan Data Kontraktor
      </button>
    </form>
  );
}

export function AuditorMaster() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getAuditors({ limit: 50 });
      setRows(result.data.length ? result.data : demoAuditors);
    } catch {
      setRows(demoAuditors);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  const save = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (form.isEdit)
        await updateAuditor(form.user_id, {
          name: form.name,
          phone: form.phone || null,
        });
      else
        await createAuditor({
          ...form,
          phone: form.phone || null,
        });
      setNotice(
        form.isEdit
          ? "Data ahli lapangan diperbarui."
          : "Ahli lapangan ditambahkan."
      );
      setForm(null);
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };
  return (
    <Page
      title="Data Ahli Lapangan / HSE"
      description="Kelola akun auditor sesuai kontrak Sprint 1."
    >
      <button
        type="button"
        onClick={() => setForm({ ...emptyAuditor, isEdit: false })}
        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
      >
        <Plus className="h-4 w-4" />
        Tambah Ahli Lapangan
      </button>
      <Notice text={error} />
      <Notice text={notice} type="success" />
      <Loading loading={loading} empty={!rows.length}>
        <Table
          headers={[
            "Nama",
            "Email",
            "Telepon",
            "Penugasan Aktif",
            "Status",
            "Aksi",
          ]}
        >
          {rows.map((item) => (
            <tr key={item.user_id} className="hover:bg-slate-50/60 transition">
              <Cell strong>{item.name}</Cell>
              <Cell>{item.email}</Cell>
              <Cell>{item.phone || "-"}</Cell>
              <Cell>{item.active_assignments ?? 0}</Cell>
              <Cell>
                <Status active={item.is_active} />
              </Cell>
              <Cell>
                <button
                  type="button"
                  title="Edit Data Ahli Lapangan"
                  onClick={() => setForm({ ...item, isEdit: true })}
                  className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50/60 px-2.5 py-1 text-[11px] font-medium text-blue-700 hover:bg-blue-100 transition"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
              </Cell>
            </tr>
          ))}
        </Table>
      </Loading>
      {form && (
        <Modal
          title={
            form.isEdit ? "Edit Ahli Lapangan" : "Tambah Ahli Lapangan"
          }
          onClose={() => setForm(null)}
        >
          <form onSubmit={save} className="space-y-3">
            {[
              { key: "name", label: "Nama Lengkap", type: "text", required: true },
              { key: "email", label: "Email Akun", type: "email", required: true },
              { key: "phone", label: "Nomor Telepon", type: "tel", required: false },
              { key: "password", label: "Password", type: "password", required: true },
            ]
              .filter(
                ({ key }) =>
                  !form.isEdit || key === "name" || key === "phone"
              )
              .map(({ key, label, type, required }) => (
                <label key={key} className="block text-xs font-medium text-slate-700">
                  {label}{" "}
                  {required ? (
                    <span className="text-red-500">*</span>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-normal">
                      (Opsional)
                    </span>
                  )}
                  <input
                    required={required}
                    value={form[key] || ""}
                    type={type}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                    placeholder={
                      key === "phone" ? "Boleh dikosongkan (opsional)" : ""
                    }
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </label>
              ))}
            <button className="w-full rounded-lg bg-[#121e35] py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1a2d50] transition">
              Simpan Data Ahli Lapangan
            </button>
          </form>
        </Modal>
      )}
    </Page>
  );
}

export function RubricMaster() {
  const [criteria, setCriteria] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [criterion, setCriterion] = useState(null);
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // State untuk popup konfirmasi modern pada Rubrik
  const [confirmTemplate, setConfirmTemplate] = useState({
    open: false,
    item: null,
  });

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [criteriaResult, templateResult, jobResult] = await Promise.all([
        getEvaluationCriteria(),
        getEvaluationTemplates(),
        getJobTypes(),
      ]);
      setCriteria(
        criteriaResult.data.length ? criteriaResult.data : demoCriteria
      );
      setTemplates(
        templateResult.data.length ? templateResult.data : demoTemplates
      );
      setJobs(jobResult.data.length ? jobResult.data : demoJobs);
    } catch {
      setCriteria(demoCriteria);
      setTemplates(demoTemplates);
      setJobs(demoJobs);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveCriterion = async (event) => {
    event.preventDefault();
    try {
      const payload = {
        ...criterion,
        evaluation_type: criterion.evaluation_type || null,
      };
      if (criterion.isEdit)
        await updateEvaluationCriterion(criterion.criterion_id, payload);
      else await createEvaluationCriterion(payload);
      setNotice("Kriteria disimpan.");
      setCriterion(null);
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const handleConfirmTemplateToggle = async () => {
    const item = confirmTemplate.item;
    if (!item) return;
    setConfirmTemplate({ open: false, item: null });
    try {
      await updateEvaluationTemplateStatus(item.template_id, !item.is_active);
      setNotice(
        `Template "${item.name}" berhasil ${
          item.is_active ? "dinonaktifkan" : "diaktifkan"
        }.`
      );
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const saveTemplate = async (event) => {
    event.preventDefault();
    const total = template.criteria.reduce(
      (sum, item) => sum + Number(item.weight || 0),
      0
    );
    if (total !== 100) {
      setError("Total bobot kriteria harus tepat 100.");
      return;
    }
    try {
      await createEvaluationTemplate({
        job_type_id: Number(template.job_type_id),
        name: template.name,
        criteria: template.criteria.map((item, index) => ({
          criterion_id: item.criterion_id,
          weight: Number(item.weight),
          sort_order: index + 1,
        })),
      });
      setNotice("Template evaluasi dibuat.");
      setTemplate(null);
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <Page
      title="Manajemen Rubrik Evaluasi"
      description="Kriteria, bobot, dan template evaluasi dari endpoint Sprint 1."
    >
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setCriterion({ ...emptyCriterion, isEdit: false })}
          className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
        >
          Tambah Kriteria
        </button>
        <button
          type="button"
          onClick={() =>
            setTemplate({ job_type_id: "", name: "", criteria: [] })
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          Buat Template
        </button>
      </div>
      <Notice text={error} />
      <Notice text={notice} type="success" />
      <Loading
        loading={loading}
        empty={!criteria.length && !templates.length}
      >
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="mb-3 text-sm font-bold text-slate-800">
            Kriteria Penilaian
          </h3>
          <Table headers={["Nama", "Jenis", "Deskripsi", "Status", "Aksi"]}>
            {criteria.map((item) => (
              <tr key={item.criterion_id} className="hover:bg-slate-50/60 transition">
                <Cell strong>{item.name}</Cell>
                <Cell>{item.evaluation_type || "HUMAN & AI"}</Cell>
                <Cell>{item.description || "-"}</Cell>
                <Cell>
                  <Status active={item.is_active} />
                </Cell>
                <Cell>
                  <button
                    type="button"
                    title="Edit Kriteria"
                    onClick={() =>
                      setCriterion({
                        ...item,
                        evaluation_type: item.evaluation_type || "",
                        isEdit: true,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50/60 px-2.5 py-1 text-[11px] font-medium text-blue-700 hover:bg-blue-100 transition"
                  >
                    <Pencil className="h-3 w-3" />
                    Edit
                  </button>
                </Cell>
              </tr>
            ))}
          </Table>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="mb-3 text-sm font-bold text-slate-800">
            Template Evaluasi
          </h3>
          <Table
            headers={[
              "Nama",
              "Jenis Pekerjaan",
              "Versi",
              "Kriteria",
              "Status",
              "Aksi",
            ]}
          >
            {templates.map((item) => (
              <tr key={item.template_id} className="hover:bg-slate-50/60 transition">
                <Cell strong>{item.name}</Cell>
                <Cell>{item.job_type_id}</Cell>
                <Cell>{item.version}</Cell>
                <Cell>{item.total_criteria}</Cell>
                <Cell>
                  <Status active={item.is_active} />
                </Cell>
                <Cell>
                  <button
                    type="button"
                    title={
                      item.is_active
                        ? "Nonaktifkan Template"
                        : "Aktifkan Template"
                    }
                    onClick={() =>
                      setConfirmTemplate({
                        open: true,
                        item,
                      })
                    }
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                      item.is_active
                        ? "border-amber-200 bg-amber-50/60 text-amber-700 hover:bg-amber-100"
                        : "border-emerald-200 bg-emerald-50/60 text-emerald-700 hover:bg-emerald-100"
                    }`}
                  >
                    {item.is_active ? (
                      <>
                        <ToggleRight className="h-3.5 w-3.5 text-amber-600" />
                        Nonaktifkan
                      </>
                    ) : (
                      <>
                        <ToggleLeft className="h-3.5 w-3.5 text-emerald-600" />
                        Aktifkan
                      </>
                    )}
                  </button>
                </Cell>
              </tr>
            ))}
          </Table>
        </section>
      </Loading>

      {/* Pop up Konfirmasi Template */}
      <ConfirmModal
        open={confirmTemplate.open}
        title={
          confirmTemplate.item?.is_active
            ? "Konfirmasi Nonaktifkan Template"
            : "Konfirmasi Aktifkan Template"
        }
        message={
          confirmTemplate.item?.is_active
            ? `Apakah Anda yakin ingin menonaktifkan template "${confirmTemplate.item?.name}"?`
            : `Apakah Anda yakin ingin mengaktifkan kembali template "${confirmTemplate.item?.name}"?`
        }
        confirmText={
          confirmTemplate.item?.is_active ? "Ya, Nonaktifkan" : "Ya, Aktifkan"
        }
        confirmColor={confirmTemplate.item?.is_active ? "amber" : "emerald"}
        onConfirm={handleConfirmTemplateToggle}
        onCancel={() => setConfirmTemplate({ open: false, item: null })}
      />

      {criterion && (
        <Modal
          title={criterion.isEdit ? "Edit Kriteria" : "Tambah Kriteria"}
          onClose={() => setCriterion(null)}
        >
          <form onSubmit={saveCriterion} className="space-y-3">
            <label className="block text-xs font-medium text-slate-700">
              Nama Kriteria <span className="text-red-500">*</span>
              <input
                required
                value={criterion.name}
                onChange={(e) =>
                  setCriterion({ ...criterion, name: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Jenis Evaluasi
              <select
                value={criterion.evaluation_type}
                onChange={(e) =>
                  setCriterion({
                    ...criterion,
                    evaluation_type: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
              >
                <option value="">HUMAN & AI</option>
                <option value="HUMAN">HUMAN</option>
                <option value="AI">AI</option>
              </select>
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Deskripsi
              <textarea
                value={criterion.description || ""}
                onChange={(e) =>
                  setCriterion({
                    ...criterion,
                    description: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </label>
            <button className="w-full rounded-lg bg-[#121e35] py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1a2d50] transition">
              Simpan Kriteria
            </button>
          </form>
        </Modal>
      )}

      {template && (
        <Modal
          title="Buat Template Evaluasi"
          onClose={() => setTemplate(null)}
        >
          <form onSubmit={saveTemplate} className="space-y-3">
            <label className="block text-xs font-medium text-slate-700">
              Jenis Pekerjaan <span className="text-red-500">*</span>
              <select
                required
                value={template.job_type_id}
                onChange={(e) =>
                  setTemplate({ ...template, job_type_id: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
              >
                <option value="">Pilih jenis pekerjaan</option>
                {jobs.map((job) => (
                  <option key={job.job_type_id} value={job.job_type_id}>
                    {job.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Nama Template <span className="text-red-500">*</span>
              <input
                required
                value={template.name}
                onChange={(e) =>
                  setTemplate({ ...template, name: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </label>
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700">
                Pilih Kriteria & Bobot Penilaian (Total Bobot = 100):
              </span>
              {criteria.map((item) => {
                const selected = template.criteria.find(
                  (entry) => entry.criterion_id === item.criterion_id
                );
                return (
                  <label
                    key={item.criterion_id}
                    className="flex items-center gap-2 text-xs rounded border border-slate-100 p-2 bg-slate-50/50"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(selected)}
                      onChange={(e) =>
                        setTemplate({
                          ...template,
                          criteria: e.target.checked
                            ? [
                                ...template.criteria,
                                {
                                  criterion_id: item.criterion_id,
                                  weight: 0,
                                },
                              ]
                            : template.criteria.filter(
                                (entry) =>
                                  entry.criterion_id !== item.criterion_id
                              ),
                        })
                      }
                      className="rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="font-medium text-slate-700">{item.name}</span>
                    {selected && (
                      <div className="ml-auto flex items-center gap-1">
                        <span className="text-[10px] text-slate-500">Bobot:</span>
                        <input
                          aria-label={`Bobot ${item.name}`}
                          type="number"
                          min="0"
                          max="100"
                          value={selected.weight}
                          onChange={(e) =>
                            setTemplate({
                              ...template,
                              criteria: template.criteria.map((entry) =>
                                entry.criterion_id === item.criterion_id
                                  ? { ...entry, weight: e.target.value }
                                  : entry
                              ),
                            })
                          }
                          className="w-16 rounded border border-slate-200 bg-white p-1 text-center text-xs"
                        />
                        <span className="text-xs text-slate-500">%</span>
                      </div>
                    )}
                  </label>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Total bobot saat ini:{" "}
              <span
                className={
                  template.criteria.reduce(
                    (sum, item) => sum + Number(item.weight || 0),
                    0
                  ) === 100
                    ? "font-bold text-emerald-600"
                    : "font-bold text-amber-600"
                }
              >
                {template.criteria.reduce(
                  (sum, item) => sum + Number(item.weight || 0),
                  0
                )}%
              </span>
            </p>
            <button className="w-full rounded-lg bg-[#121e35] py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1a2d50] transition">
              Simpan Template
            </button>
          </form>
        </Modal>
      )}
    </Page>
  );
}

function Status({ active }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
        active
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
          : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/20"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />
      {active ? "Aktif" : "Nonaktif"}
    </span>
  );
}

function Cell({ children, strong }) {
  return (
    <td
      className={`px-3 py-3 text-xs ${
        strong ? "font-semibold text-slate-800" : "text-slate-600"
      }`}
    >
      {children}
    </td>
  );
}

function Table({ headers, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px]">
        <thead className="bg-slate-50 text-left">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="px-3 py-3 text-[10px] font-semibold text-slate-500"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  );
}
