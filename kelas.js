// Google Sheets membaca "8.1" sebagai tanggal 8 Januari. Karena itu kelas dikirim sebagai
// "Kelas 8.1", dan nilai dari Sheets dikembalikan ke bentuk "8.1" lewat fungsi ini
// (termasuk baris lama yang terlanjur menjadi tanggal).
window.rapikanKelas = v => {
  const s = String(v).trim();
  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let m = s.match(/^[A-Z][a-z]{2} ([A-Z][a-z]{2}) (\d{2}) \d{4} /);
  if (m) return Number(m[2]) + '.' + (bulan.indexOf(m[1]) + 1);
  if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
    m = new Date(s).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }).split('-');
    return Number(m[2]) + '.' + Number(m[1]);
  }
  return s.replace(/^Kelas\s+/i, '');
};
// Baris "kelas|nama santri" dari Apps Script
window.rapikanTerisi = t => {
  const i = t.indexOf('|');
  return window.rapikanKelas(t.slice(0, i)) + t.slice(i);
};
