import { useLocation, useNavigate } from "react-router-dom";

const routes = {
  Beranda: "/", Dasbor: "/", Profil: "/profil", Notifikasi: "/notifikasi",
  "Pengajuan CSMS": "/pengajuan-csms", "Status Pengajuan": "/status-pengajuan", "Unggah Dokumen": "/unggah-dokumen",
};

export default function Breadcrumb({ items, routeMap = routes }) {
  const navigate = useNavigate(); const location = useLocation();
  return <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[10px] text-slate-500">{items.map((item, index) => { const target = routeMap[item]; const active = index === items.length - 1 || location.pathname === target; return <span key={`${item}-${index}`} className="flex items-center gap-1">{index > 0 && <span>›</span>}{target && !active ? <button type="button" onClick={() => navigate(target, { state: location.state })} className="hover:text-blue-600 hover:underline">{item}</button> : <span className={active ? "font-semibold text-slate-700" : ""}>{item}</span>}</span>; })}</nav>;
}
