// =====================================================================
//  DAFTAR PERTANYAAN SKALA (1–4: Tidak Puas … Sangat Puas)
//  Boleh ditambah/diubah. Kolom di Google Sheets ikut menyesuaikan otomatis.
//  "id" jangan diubah setelah kuesioner mulai diisi, agar data tetap satu kolom.
//  Untuk pertanyaan baru, pakai id yang belum pernah dipakai (berikutnya: q30).
// =====================================================================
window.SKALA = [
  { nilai: 1, label: 'Tidak Puas', emoji: '😞' },
  { nilai: 2, label: 'Kurang Puas', emoji: '😐' },
  { nilai: 3, label: 'Puas', emoji: '🙂' },
  { nilai: 4, label: 'Sangat Puas', emoji: '😍' }
];

// Setiap bagian menjadi satu langkah di formulir.
window.BAGIAN_SKALA = [
  {
    judul: 'Evaluasi Layanan & Program Pesantren',
    ikon: 'fa-clipboard-check',
    pertanyaan: [
      { id: 'q22', teks: 'Sejauh mana Ayah Bunda puas dengan perkembangan akademik putra/putri Ayah Bunda?' },
      { id: 'q23', teks: 'Sejauh mana dampak program MBS yang Ayah Bunda rasakan?' },
      { id: 'q24', teks: 'Sejauh mana pembinaan adab dan akhlak dirasakan berdampak?' },
      { id: 'q25', teks: 'Sejauh mana pengawasan musyrif/musyrifah sudah optimal?' },
      { id: 'q26', teks: 'Sejauh mana Ayah Bunda puas dengan kualitas makanan yang diberikan?' },
      { id: 'q27', teks: 'Sejauh mana kebersihan lingkungan asrama terjaga?' },
      { id: 'q28', teks: 'Sejauh mana penanganan kesehatan santri berjalan baik?' },
      { id: 'q29', teks: 'Sejauh mana respon guru/wali kamar terhadap komunikasi online dari orang tua?' }
    ]
  }
];
