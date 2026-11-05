import Notifications from "./Notifications";
export default function NotificationDropdown({ isOpen, onClose, role }) {
  if (!isOpen) return null;
  return <div className="absolute right-0 top-full z-50 max-h-96 w-96 overflow-auto rounded-xl border bg-white shadow-xl"><button className="float-right p-2" onClick={onClose}>Tutup</button><Notifications hse={role === "hse"} compact /></div>;
}
