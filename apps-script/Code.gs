/**
 * Penerima jawaban Kuesioner Evaluasi Semester 1 — Malika Islamic Boarding School
 *
 * Cara pakai (ringkas, lengkapnya di README.md):
 *  1. Buat Google Sheets baru → Ekstensi → Apps Script → tempel seluruh kode ini.
 *  2. Project Settings → Script Properties → tambah REKAP_KEY = (kata sandi halaman rekap).
 *  3. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 *  4. Salin URL Web App ke config.js (SCRIPT_URL).
 *
 * Judul kolom dibuat otomatis dari formulir. Pertanyaan baru = kolom baru di kanan.
 */
const NAMA_SHEET = 'Jawaban Semester 1';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = e.parameter || {};
    const kolom = JSON.parse(p._kolom || '[]'); // [[kunci, judul], ...]
    const sheet = ambilSheet_();

    let judul = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    if (!judul.length) judul = ['Waktu Kirim'];
    const tambahan = kolom.map(k => k[1]).filter(j => judul.indexOf(j) === -1);
    if (tambahan.length || sheet.getLastColumn() === 0) {
      judul = judul.concat(tambahan);
      sheet.getRange(1, 1, 1, judul.length).setValues([judul])
        .setFontWeight('bold').setBackground('#1e3a8a').setFontColor('#ffffff').setWrap(true);
      sheet.setFrozenRows(1);
    }

    const baris = judul.map(() => '');
    baris[0] = new Date();
    kolom.forEach(([kunci, j]) => {
      const v = p[kunci] || '';
      const angka = /^(q\d+|rata_rata|rekomendasi)$/.test(kunci) && /^\d+(\.\d+)?$/.test(v);
      baris[judul.indexOf(j)] = angka ? Number(v) : bersihkan_(v);
    });
    sheet.appendRow(baris);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/**
 * GET ?aksi=terisi  → daftar "kelas|nama santri" yang sudah mengisi (tanpa kata sandi),
 *                     dipakai formulir untuk mengunci nama yang sudah mengisi.
 * GET ?key=REKAP_KEY → rekap untuk rekap.html. Tidak mengirim nama wali maupun nomor WA.
 */
function doGet(e) {
  if ((e.parameter || {}).aksi === 'terisi') return json_({ ok: true, terisi: daftarTerisi_() });

  const key = PropertiesService.getScriptProperties().getProperty('REKAP_KEY');
  if (!key || (e.parameter.key || '') !== key) return json_({ ok: false, error: 'Kata sandi salah' });

  const sheet = ambilSheet_();
  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return json_({ ok: true, total: 0, baris: [], judul: data[0] || [] });

  const judul = data[0];
  const ambil = ['Waktu Kirim', 'Kelas', 'Nama Santri', 'Rata-rata Skala', 'Kepuasan Umum', 'Skor Rekomendasi (0-10)',
                 'Hal Terbaik', 'Kendala', 'Prioritas Ditingkatkan', 'Harapan Semester 2', 'Saran'];
  const idx = judul.map((j, i) => (/^Q\d+ /.test(j) || ambil.indexOf(j) > -1) ? i : -1).filter(i => i > -1);
  return json_({
    ok: true,
    total: data.length - 1,
    judul: idx.map(i => judul[i]),
    baris: data.slice(1).map(r => idx.map(i => r[i] instanceof Date ? r[i].toISOString() : r[i]))
  });
}

function daftarTerisi_() {
  const data = ambilSheet_().getDataRange().getValues();
  if (data.length < 2) return [];
  const iKelas = data[0].indexOf('Kelas'), iNama = data[0].indexOf('Nama Santri');
  if (iKelas < 0 || iNama < 0) return [];
  const set = {};
  data.slice(1).forEach(r => {
    const nama = String(r[iNama]).trim().replace(/\s+/g, ' ').toLowerCase();
    if (nama) set[String(r[iKelas]).trim() + '|' + nama] = true;
  });
  return Object.keys(set);
}

function ambilSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(NAMA_SHEET) || ss.insertSheet(NAMA_SHEET);
}

// Cegah teks yang diawali = + - @ dibaca sebagai rumus oleh Sheets.
function bersihkan_(v) {
  v = String(v).slice(0, 5000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
