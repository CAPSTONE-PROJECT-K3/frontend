# Integrasi aplikasi CSMS

Frontend memakai API Laravel untuk seluruh alur halaman aktif. Browser tidak memanggil
provider AI dan tidak menyimpan API key AI. Tidak ada akun dummy, data contoh cadangan,
atau respons mutasi sukses ketika backend gagal.

## Alur yang tersambung

| Area | Integrasi |
| --- | --- |
| Akun | Login JWT, validasi sesi `/user`, logout, ingat sesi, edit profil, password dan pemulihan email |
| Admin | Kontraktor + akun PIC dan statusnya, akun auditor, rubrik dan template berbobot |
| Persyaratan | Jenis pekerjaan, jenis dokumen, tanggal berlaku, checklist wajib/opsional |
| Pengajuan | Buat draft, daftar/pencarian/pagination, upload PDF, revisi versi, hapus dokumen draft, submit |
| Verifikasi | Penugasan auditor, tenggat/prioritas, detail pengajuan, download/preview PDF, review dan revisi |
| AI | Scoring dari PDF tersimpan, detail, persetujuan/penolakan, plagiarisme dan polling status |
| Manual | Draft kosong/lanjutkan draft, skor per kriteria template, catatan, penyelesaian |
| Keputusan | Temuan dan lampiran, keputusan auditor, kualifikasi dan hasil untuk kontraktor |
| Pelaporan | Riwayat, sertifikat kualifikasi PDF, rekap PDF/DOCX, audit scoring dan audit log |
| Notifikasi | Daftar/dropdown dari server, filter, pagination, tandai satu/semua, tautan pengajuan |
| Dashboard | Identitas pengguna serta angka/status dari API, bukan angka contoh |

Pembuatan akun kontraktor dilakukan admin melalui Data Kontraktor; email perusahaan dan
password akun PIC pada form menjadi kredensial login. Tidak ada registrasi publik yang
mengizinkan pengguna memilih peran sendiri. Akun auditor dibuat lewat Data Ahli Lapangan.

Kirim ke Evaluasi Manual tidak menyetujui AI. Tolak Hasil AI membutuhkan alasan dan tidak
memasukkan skor AI ke keputusan akhir. Nilai manual harus diisi auditor; tidak disalin dari AI.

Halaman lama yang tidak lagi dirutekan (`AntrianPenilaian`, `AnalisisDokumen`, `DataKontraktor`)
menggunakan halaman API yang setara agar tidak menyisakan data contoh.

## Menjalankan

Dari `backend`, gunakan database yang memang dituju dan jalankan migrasi yang belum terpasang:

```bash
php artisan migrate
php artisan config:clear
php artisan storage:link
php artisan serve
```

`storage:link` diperlukan untuk lampiran temuan yang disimpan pada disk public.
Dokumen pengajuan tetap diunduh lewat endpoint berautentikasi.

- Set `FRONTEND_URL=http://localhost:5173` pada backend untuk CORS dan URL reset password.
- Set `APP_URL` ke alamat backend agar URL lampiran benar.
- Atur `MAIL_*` dengan mailer/SMTP yang berfungsi. `MAIL_MAILER=log` hanya mencatat email,
  bukan mengirimkannya. Reset password tidak berpura-pura mengirim jika pengiriman gagal.
- Instal LibreOffice Writer pada server untuk unduhan sertifikat dan rekap PDF/DOCX.
- Set `QUEUE_CONNECTION=database`, `DB_QUEUE_RETRY_AFTER=450`; jalankan worker:

```bash
php artisan queue:work --timeout=400
```

Jalankan frontend dari folder `frontend`:

```bash
npm install
npm run dev
```

`VITE_API_URL` default `http://localhost:8000/api`. Setelah mengubah environment frontend,
restart Vite/build ulang. Pastikan hostname frontend cocok dengan `FRONTEND_URL`.

Cara menyiapkan dan menjalankan kedua layanan AI ada di `ai/INTEGRATION.md`.
Scoring memakai port 8002, plagiarisme port 8001. API key provider wajib diisi di server.

## Verifikasi

```bash
# backend
php artisan test --compact
# frontend, dari root workspace
node --test frontend/tests/*.test.mjs
npm run build --prefix frontend
python3 -m unittest discover -s ai/plagiarism/tests -v
```

`ConnectedWorkflowTest` menjalankan setup admin → upload kontraktor → verifikasi → scoring
+ plagiarisme → manual → keputusan → hasil dan notifikasi kontraktor. Respons HTTP AI
pada tes dipalsukan; tes ini tidak mengukur model atau mengirim PDF ke provider.

Migrasi telah diuji pada SQLite terpisah. Pengujian browser langsung, Supabase operasional,
email nyata, konversi LibreOffice nyata, dan provider AI berbayar tetap membutuhkan
lingkungan dengan konektivitas dan dependensi tersebut. Lingkungan pengerjaan menolak
listen port lokal dan tidak bisa mengakses DNS Supabase/PyPI.
