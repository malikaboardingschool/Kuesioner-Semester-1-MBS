# Kuesioner Evaluasi Semester 1 — Malika Islamic Boarding School

Formulir evaluasi untuk wali santri, di-hosting di **GitHub Pages**. Jawaban masuk otomatis ke **Google Sheets** lewat Google Apps Script.

| File | Isi |
|---|---|
| `index.html` | Formulir untuk wali santri (3 langkah) |
| `progres.html` | Progres per kelas: persentase untuk orang tua, nama yang belum untuk wali kelas (pakai kode) |
| `rekap.html` | Rekap untuk pengelola (pakai kata sandi) |
| `config.js` | **Pengaturan**: URL Apps Script, semester, tahun ajaran, buka/tutup |
| `santri.js` | Daftar kelas & nama santri |
| `kelas.js` | Mencegah Sheets membaca kelas 8.1 sebagai tanggal |
| `pertanyaan.js` | Daftar pertanyaan skala 1–4 |
| `apps-script/Code.gs` | Kode untuk Google Apps Script |

## Fitur
- 3 langkah dengan bilah progres, nyaman diisi dari HP.
- Email wali wajib diisi (bisa otomatis dari akun Google, lihat bagian 3).
- 8 pertanyaan skala, sama dengan kuesioner Feedback Wali Santri sebelumnya.
- Kepuasan umum + prioritas program yang perlu ditingkatkan.
- Jawaban tersimpan otomatis di perangkat (aman bila halaman tertutup).
- Nama santri yang walinya sudah mengisi otomatis terkunci ("✓ sudah mengisi"), dicek ulang ke Sheets sebelum kirim.
- Peringatan bila santri yang sama sudah pernah diisi dari perangkat itu; tombol "Isi untuk santri lain" untuk wali dengan lebih dari satu anak.
- Kolom Google Sheets dibuat otomatis mengikuti pertanyaan.
- Halaman rekap: partisipasi per kelas, rata-rata per aspek, prioritas, masukan tertulis, dan **daftar santri yang walinya belum mengisi**.

## 1. Sambungkan ke Google Sheets (sekali saja)
1. Buat Google Sheets baru, misalnya *Evaluasi Wali Santri Semester 1 2026/2027*.
2. **Ekstensi → Apps Script**. Hapus isi editor, tempel seluruh isi `apps-script/Code.gs`, simpan.
3. **Project Settings (ikon roda gigi) → Script Properties → Add script property**:
   `REKAP_KEY` = kata sandi untuk halaman rekap (bebas, jangan dibagikan).
4. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   Klik Deploy, izinkan akses, lalu salin **Web app URL** (berakhiran `/exec`).
5. Tempel URL itu di `config.js` pada `SCRIPT_URL`, lalu commit & push.

> Bila `Code.gs` diubah nanti: **Deploy → Manage deployments → Edit → Version: New version**, agar URL tetap sama.

## 2. GitHub Pages
Repo → **Settings → Pages → Source: Deploy from a branch → `main` / root** → Save.
Formulir: `https://<akun>.github.io/<nama-repo>/`
Rekap: `https://<akun>.github.io/<nama-repo>/rekap.html`

Setiap perubahan yang di-push ke `main` otomatis tayang dalam 1–2 menit.

## 3. Email otomatis dari akun Google (opsional)
1. Buka https://console.cloud.google.com, buat project baru.
2. **Google Auth Platform**: isi nama aplikasi dan email, pilih Audience **External**, lalu **Publish app**.
3. **Clients → Create client → Web application**. Pada *Authorized JavaScript origins* isi `https://malikaboardingschool.github.io`.
4. Salin **Client ID** (berakhiran `.apps.googleusercontent.com`) ke `GOOGLE_CLIENT_ID` di `config.js`. Client secret tidak diperlukan.

## Mengubah isi
- Ganti kode wali kelas: jalankan `printf 'kode-baru' | shasum -a 256` (huruf kecil semua), lalu tempel hasilnya ke `KODE_WALAS_SHA256` di `config.js`. Kode ini hanya menyembunyikan nama di tampilan, bukan pengaman data rahasia.
- Ganti semester / tahun ajaran, atau tutup kuesioner → `config.js`.
- Tambah/ubah santri → `santri.js`.
- Tambah pertanyaan → `pertanyaan.js` (beri `id` baru, mis. `q17`). Jangan ganti `id` lama setelah kuesioner berjalan.

> **Penting setelah mengubah `config.js`, `santri.js`, atau `pertanyaan.js`:** ganti angka `?v=...` pada tag `<script>` di `index.html`, `rekap.html`, dan `progres.html` (misalnya dengan tanggal dan jam saat itu). Tanpa ini, HP wali bisa tetap memakai versi lama dari cache.
