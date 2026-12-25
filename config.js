// =====================================================================
//  PENGATURAN KUESIONER — cukup ubah file ini.
// =====================================================================
window.KONFIG = {
  // URL Web App Google Apps Script (lihat README.md langkah 1).
  // Selama masih kosong, formulir berjalan dalam MODE UJI COBA (data tidak terkirim).
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbwCay-hxzjptfAX7aU42C5wdcXYXXPI1M5AILPwlraTG71gsKGEjdeAPhJcZKMy76ZBdg/exec',

  SEMESTER: 'Semester 1 (Ganjil)',
  TAHUN_AJARAN: '2026/2027',

  // Set ke false untuk menutup pengisian kuesioner.
  DIBUKA: true,

  // Client ID Google agar email wali terisi otomatis dari akun Google (lihat README.md).
  // Selama kosong, wali mengetik emailnya sendiri (wajib diisi).
  GOOGLE_CLIENT_ID: '982257448078-ubvkjvmeeocfr7osrqrii1tcv2qco5bh.apps.googleusercontent.com',

  // Sidik (SHA-256) kode wali kelas untuk membuka daftar nama di progres.html.
  // Kode aslinya tidak ditulis di sini. Cara mengganti kode ada di README.md.
  KODE_WALAS_SHA256: '3a8f5297fb47c90354f5b04762495f029920c3733a4c0db57f6b2ba715674cc3',

  // Nomor WhatsApp admin untuk tombol bantuan (format 62xxxxxxxxxx). Kosongkan bila tidak perlu.
  WA_ADMIN: ''
};
