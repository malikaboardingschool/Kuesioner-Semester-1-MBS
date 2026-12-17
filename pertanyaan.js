// =====================================================================
//  DAFTAR PERTANYAAN SKALA (1–4)
//  Boleh ditambah/diubah. Kolom di Google Sheets ikut menyesuaikan otomatis.
//  "id" jangan diubah setelah kuesioner mulai diisi, agar data tetap satu kolom.
// =====================================================================
window.SKALA = [
  { nilai: 1, label: 'Tidak Puas', emoji: '😞' },
  { nilai: 2, label: 'Kurang Puas', emoji: '😐' },
  { nilai: 3, label: 'Puas', emoji: '🙂' },
  { nilai: 4, label: 'Sangat Puas', emoji: '😍' }
];

window.BAGIAN_SKALA = [
  {
    judul: 'Akademik & Keagamaan',
    ikon: 'fa-book-quran',
    pertanyaan: [
      { id: 'q1', teks: 'Perkembangan akademik putra/putri selama Semester 1 (nilai, pemahaman pelajaran).' },
      { id: 'q2', teks: 'Perkembangan hafalan dan bacaan Al-Qur’an (tahfidz & tahsin).' },
      { id: 'q3', teks: 'Pembiasaan ibadah harian (shalat berjamaah, dzikir, puasa sunnah).' },
      { id: 'q4', teks: 'Dampak pembinaan adab dan akhlak yang Ayah Bunda rasakan.' },
      { id: 'q5', teks: 'Kualitas pengajaran guru di kelas.' },
      { id: 'q6', teks: 'Program bahasa (Arab & Inggris).' }
    ]
  },
  {
    judul: 'Pengasuhan & Asrama',
    ikon: 'fa-bed',
    pertanyaan: [
      { id: 'q7', teks: 'Pengawasan dan pendampingan musyrif/musyrifah.' },
      { id: 'q8', teks: 'Proses adaptasi putra/putri di lingkungan pesantren selama Semester 1.' },
      { id: 'q9', teks: 'Kualitas dan variasi makanan.' },
      { id: 'q10', teks: 'Kebersihan asrama, kamar mandi, dan lingkungan.' },
      { id: 'q11', teks: 'Penanganan kesehatan santri.' },
      { id: 'q12', teks: 'Rasa aman dan nyaman santri (termasuk bebas dari perundungan).' },
      { id: 'q13', teks: 'Kegiatan ekstrakurikuler dan pengembangan diri.' }
    ]
  },
  {
    judul: 'Komunikasi & Layanan',
    ikon: 'fa-comments',
    pertanyaan: [
      { id: 'q14', teks: 'Respon guru/wali kamar terhadap komunikasi online dari orang tua.' },
      { id: 'q15', teks: 'Kejelasan dan ketepatan waktu informasi perkembangan santri (laporan/rapor).' },
      { id: 'q16', teks: 'Pelayanan administrasi (keuangan, perizinan, kunjungan/penjengukan).' }
    ]
  }
];
