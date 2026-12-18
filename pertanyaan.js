// =====================================================================
//  DAFTAR PERTANYAAN SKALA (1–4: Sangat Tidak Setuju … Sangat Setuju)
//  Boleh ditambah/diubah. Kolom di Google Sheets ikut menyesuaikan otomatis.
//  "id" jangan diubah setelah kuesioner mulai diisi, agar data tetap satu kolom.
//  Untuk pertanyaan baru, pakai id yang belum pernah dipakai (berikutnya: q22).
// =====================================================================
window.SKALA = [
  { nilai: 1, label: 'Sangat Tidak Setuju', emoji: '😞' },
  { nilai: 2, label: 'Tidak Setuju', emoji: '😐' },
  { nilai: 3, label: 'Setuju', emoji: '🙂' },
  { nilai: 4, label: 'Sangat Setuju', emoji: '😍' }
];

window.BAGIAN_SKALA = [
  {
    judul: 'Akademik & Keagamaan',
    ikon: 'fa-book-quran',
    pertanyaan: [
      { id: 'q17', teks: 'Ananda menunjukkan peningkatan nilai, kemandirian belajar, atau kepercayaan diri dalam akademik.' },
      { id: 'q2', teks: 'Perkembangan hafalan dan bacaan Al-Qur’an (tahfidz & tahsin).' },
      { id: 'q18', teks: 'Program pembinaan ibadah harian (shalat berjamaah, shalat tahajud, dzikir, puasa sunnah) membentuk kebiasaan baik pada Ananda.' }
    ]
  },
  {
    judul: 'Pengasuhan & Asrama',
    ikon: 'fa-bed',
    pertanyaan: [
      { id: 'q7', teks: 'Pengawasan dan pendampingan musyrif/musyrifah.' },
      { id: 'q10', teks: 'Kebersihan asrama, kamar mandi, dan lingkungan.' },
      { id: 'q19', teks: 'Layanan makan, air bersih, serta penanganan kesehatan/UKS di asrama memadai.' }
    ]
  },
  {
    judul: 'Komunikasi & Sinergi',
    ikon: 'fa-comments',
    pertanyaan: [
      { id: 'q20', teks: 'Informasi kepesantrenan disampaikan dengan jelas.' },
      { id: 'q21', teks: 'Secara keseluruhan, saya puas dengan sinergi antara sekolah dan kepesantrenan dalam membimbing Ananda.' }
    ]
  }
];
