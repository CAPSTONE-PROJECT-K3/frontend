export default function FooterKontraktor() {
  return (
    <footer className="bg-white border-t border-slate-200 py-3 px-6 mt-auto">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          © 2026 CSMS Portal — K3LL Migas & Energi. All rights reserved.
        </span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-emerald-600 transition-colors">
            Kebijakan Privasi
          </a>
          <a href="#" className="hover:text-emerald-600 transition-colors">
            Syarat & Ketentuan
          </a>
          <a href="#" className="hover:text-emerald-600 transition-colors">
            Bantuan
          </a>
        </div>
      </div>
    </footer>
  );
}
