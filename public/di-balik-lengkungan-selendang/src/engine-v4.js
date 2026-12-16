'use strict';
/* =====================================================================
   DI BALIK LENGKUNGAN SELENDANG — engine V4
   Visual novel + dunia hidup (peta, lokasi, hotspot, NPC berjadwal, jam,
   cuaca, interaksi, quest, janji, kalender, koleksi) + hub hari V2 utuh
   (makan, jajan, tas, tubuh/cedera, jurnal).

   Kontrak: docs/SPEC-V3.md (dan SPEC-V2 untuk bentuk lama)
     Cerita lama   window.STORY_PART1/PART2/PART3 (bab 1-14), window.ENDINGS
     Sisipan V2    window.STORY_V2_A..F {id,insertAfter,...}, window.EPILOG_V2
     Sisipan V3    window.STORY_V3_A..G {id,insertAfterKey,...} tepat sesudah
                   bab V2/lama berkunci itu; window.EPILOG_V3 sesudah epilog V2
     Sisipan V4    window.STORY_V4_A..H {id:z01..z32,insertAfterKey,...}
                   disisipkan tepat sesudah kuncinya di urutan V3 PENUH
                   (z29-z32 di titik x-nya, bukan di akhir); EPILOG_V4
                   sesudah epilog V3
     Interaksi     window.INTERACTIONS_V3_A/B/C + INTERACTIONS_V4_A/B/C
     Dunia         window.SelendangWorld    (world-v3.js diperluas world-v4.js)
     Simulasi      window.SelendangSim      (src/sim.js)
     Mini game     window.SelendangMiniGames (14 V2) +
                   window.SelendangMiniGamePacks (12 V3 + 12 V4 = 38 jenis)
     Audio         window.SelendangAudio    (V2 diperluas audio-v3.js + audio-v4.js)
     Seni          manifest SELENDANG_ASSETS_V4_* mengalahkan V3, lalu V2;
                   berkas V4/V3 HANYA dirujuk bila namanya ada di manifest
                   (nol 404 untuk aset yang belum ada)
   V4 juga: HUD jam mengikuti suasana adegan (bab 1 sore bukan 06.00),
   peta HP berlabel terbaca + pencarian daftar, semester, tab Koleksi
   (koleksi + dekorasi kamar), galeri musik, hidup bebas sesudah ending
   baik, Perjalanan Baru+, save V4 + migrasi V3/V2/V1.

   Semua lane dijaga typeof/try: berkas yang belum ada tidak menjatuhkan game;
   dunia, interaksi, dan CG punya jalan cadangan yang jujur. Statistik ending
   tidak pernah ditampilkan sebagai angka atau meter; hubungan hanya
   diceritakan kualitatif. Chevyta Larasati adalah ibu Mikayla; pelatih
   fiktifnya Kak Lia. Tanpa romansa, tanpa emoji UI.
   ===================================================================== */
(function () {

  /* ---------------- konstanta ---------------- */
  var KEYS = {
    autosave: 'selendang.autosave.v4', slots: 'selendang.slots.v4',
    profile: 'selendang.profile.v4', settings: 'selendang.settings.v4'
  };
  var KEYS_V3 = {
    autosave: 'selendang.autosave.v3', slots: 'selendang.slots.v3',
    profile: 'selendang.profile.v3', settings: 'selendang.settings.v3'
  };
  var KEYS_V2 = {
    autosave: 'selendang.autosave.v2', slots: 'selendang.slots.v2',
    profile: 'selendang.profile.v2', settings: 'selendang.settings.v2'
  };
  var KEYS_V1 = {
    autosave: 'selendang.autosave.v1', slots: 'selendang.slots.v1',
    profile: 'selendang.profile.v1', settings: 'selendang.settings.v1'
  };
  var STAT_AWAL = { fisik: 62, mental: 62, ibu: 62, pelatih: 52, kelompok: 52, motivasi: 62 };
  var STAT_IDS = Object.keys(STAT_AWAL);
  var JUMLAH_SLOT = 6;

  /* Ambang ending dalam SATU objek supaya mudah ditala. Nilai dipertahankan
     dari build awal; koordinator mensimulasikan cerita V2 yang jauh lebih
     panjang (bab lama + sisipan) lalu menala STAT_AWAL / ambang ini bila
     sebaran endingnya perlu digeser.
       1. fisik <= fisikBad1                              -> bad1
       2. rata-rata (kelompok+pelatih)/2 <= kelompokPelatihBad2 -> bad2
       3. ibu <= ibuBad3 ATAU mental <= mentalBad3        -> bad3
       4. selain itu                                      -> good   */
  var ENDING_THRESHOLDS = { fisikBad1: 30, kelompokPelatihBad2: 34, ibuBad3: 36, mentalBad3: 30 };
  window.ENDING_THRESHOLDS = ENDING_THRESHOLDS;

  function SelendangEnding(stats) {
    var s = {};
    STAT_IDS.forEach(function (k) {
      s[k] = stats && typeof stats[k] === 'number' ? stats[k] : STAT_AWAL[k];
    });
    var t = ENDING_THRESHOLDS;
    if (s.fisik <= t.fisikBad1) return 'bad1';
    if ((s.kelompok + s.pelatih) / 2 <= t.kelompokPelatihBad2) return 'bad2';
    if (s.ibu <= t.ibuBad3 || s.mental <= t.mentalBad3) return 'bad3';
    return 'good';
  }
  window.SelendangEnding = SelendangEnding;

  /* Nama aset persis SPEC-V2 + tambahan SPEC-V3. Berkas V3 tetap hanya
     dirujuk lewat manifest (lihat pemilih aset V3); daftar ini hanya
     menentukan id yang dikenal dan jalan jatuhnya ke assets-v2. */
  var LATAR = ('rumah dapur kamar jalan sekolah-sd sekolah-smp kelas-sd kelas-smp kantin ' +
    'warung pasar taman hujan kota-malam transportasi perpustakaan klinik sanggar ' +
    'sanggar-sore sanggar-sepi ruang-ganti walkot ancol panggung panggung-besar ' +
    'belakang-panggung ruang-keluarga teras halte panggung-kecil museum toko-kain ' +
    'toko-tari pasar-malam stasiun lapangan lab-ipa ruang-musik kebun rumah-rani gang ' +
    'aula-sekolah').split(' ');
  var LATAR_V2 = LATAR.slice(0, 26);
  var KARAKTER = ('mikayla-sd mikayla-smp mikayla-tari-sd mikayla-tari-smp chevyta ' +
    'pelatih rani salsa anggota1 anggota2 guru penjual bila tia sekar teman-sd ' +
    'teman-smp pustakawan penjual-pasar mikayla-latihan penjaga-museum penjahit ' +
    'penjual-kain petugas-stasiun guru-ipa guru-musik ibu-rani tukang-kebun dina citra ' +
    'penjual-jajan').split(' ');
  var KARAKTER_V2 = KARAKTER.slice(0, 12);
  var EKSPRESI = ['netral', 'senang', 'sedih', 'lelah', 'tekad'];
  var MG_IDS = ('ritme hafalan selendang langkah pose ekspresi formasi pimpin jadwal ' +
    'belajar kostum jajan perjalanan pemulihan masak jahit sanggul batik tas-tampil ' +
    'lampu foto bersih-sanggar pemanasan alat-musik payung pasar-belanja ' +
    'koreografi-bebas sahut-irama manajemen-pertunjukan antrean-kantin resep-bertahap ' +
    'rias-panggung perpustakaan eksperimen-ipa peta-jakarta bahasa berkebun ' +
    'improvisasi-selendang').split(' ');
  var FASE_BAB_LAMA = {
    1: 'Kelas 4 SD', 2: 'Kelas 4 SD', 3: 'Kelas 4 SD', 4: 'Kelas 4 SD',
    5: 'Kelas 5 SD', 6: 'Kelas 5 SD', 7: 'Kelas 6 SD', 8: 'Kelas 6 SD',
    9: 'Liburan SD ke SMP', 10: 'SMP', 11: 'SMP', 12: 'SMP', 13: 'SMP', 14: 'SMP'
  };
  /* Kenangan terkurasi bab lama; bab sisipan menambah kenangannya sendiri. */
  var KENANGAN_LAMA = {
    1: { judul: 'Tes Sirih Kuning', kata: ['sanggar'],
      desc: 'Selendang pertama, hitungan pertama. Mikayla kecil membuktikan ia pantas diberi kesempatan.' },
    2: { judul: 'Naik ke Kelompok 2', kata: ['sanggar'],
      desc: 'Kurang lebih tiga bulan, tanpa ujian. Pelatih melihat sesuatu yang bahkan Mikayla belum lihat.' },
    3: { judul: 'Panggung Wali Kota Jakarta Timur', kata: ['walkot', 'panggung'],
      desc: 'Panggung besar pertama — dan tangan yang gemetar hanya sampai bunyi gambang pertama.' },
    5: { judul: 'Cedera', kata: ['sanggar-sepi', 'kamar', 'rumah'],
      desc: 'Tubuh yang selalu diminta lebih akhirnya meminta berhenti sebentar.' },
    7: { judul: 'Di Depan Menteri Kebudayaan', kata: ['panggung-besar', 'panggung'],
      desc: 'Kelas 6, kostum terbaik, dan ruangan yang terasa lebih sunyi dari biasanya.' },
    8: { judul: 'Tiga Bulan Vakum', kata: ['kamar', 'rumah', 'sekolah-sd'],
      desc: 'Selendang terlipat di lemari. Pertanyaannya bukan bisa atau tidak, melainkan mau kembali atau tidak.' },
    9: { judul: 'IICF Ancol', kata: ['ancol', 'panggung'],
      desc: 'Angin laut, panggung festival, dan jawaban atas tiga bulan keraguan.' },
    10: { judul: 'Ketua Kelompok 3', kata: ['sanggar'],
      desc: 'Kini giliran Mikayla yang berdiri di depan — bukan untuk disorot, melainkan untuk menjaga.' },
    14: { judul: 'Panggung Akhir', kata: ['panggung-besar', 'panggung'],
      desc: 'Semua hitungan sejak kelas 4 SD berkumpul di satu lengkungan selendang.' }
  };

  /* ---------------- util ---------------- */
  var app = document.getElementById('app');
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function angka(v, bawaan) { return typeof v === 'number' && isFinite(v) ? v : (bawaan || 0); }
  function audio() { return window.SelendangAudio || null; }
  function sfx(n) { var a = audio(); if (a && typeof a.sfx === 'function') { try { a.sfx(n); } catch (e) {} } }
  function store(key, value) {
    try {
      if (value === undefined) { var r = localStorage.getItem(key); return r ? JSON.parse(r) : null; }
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { return null; }
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function button(cls, text, onClick, aria) {
    var b = el('button', cls, text);
    b.type = 'button';
    if (aria) b.setAttribute('aria-label', aria);
    b.addEventListener('click', function (e) { onClick(e); });
    return b;
  }
  var toastTimer = null;
  function toast(msg, lama) {
    var old = document.querySelector('.toast'); if (old) old.remove();
    var t = el('div', 'toast', msg);
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.remove(); }, lama || 3000);
  }
  function rupiah(n) {
    try { return 'Rp' + Math.round(angka(n)).toLocaleString('id-ID'); }
    catch (e) { return 'Rp' + Math.round(angka(n)); }
  }
  function rapi(s) { /* 'kelas-sd' -> 'Kelas SD' seperlunya */
    return String(s == null ? '' : s).replace(/[-_]/g, ' ')
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); })
      .replace(/\bSd\b/g, 'SD').replace(/\bSmp\b/g, 'SMP');
  }
  /* Data sim boleh array atau objek berkunci id. */
  function daftar(v) {
    if (Array.isArray(v)) return v.filter(Boolean);
    if (v && typeof v === 'object') {
      return Object.keys(v).map(function (k) {
        var x = v[k];
        return (x && typeof x === 'object') ? Object.assign({ id: k }, x) : { id: k, nama: String(x) };
      });
    }
    return [];
  }
  function namaDari(x, bawaan) {
    return (x && (x.nama || x.name || x.judul || x.label)) || bawaan || rapi(x && x.id);
  }
  function descDari(x) { return (x && (x.desc || x.deskripsi || x.keterangan || x.teks)) || ''; }

  /* ---------------- pengaturan & profil ---------------- */
  var settings = Object.assign({
    efekKetik: true, kecepatanTeks: 60, jedaAuto: 2200,
    volumeMusik: 70, volumeSfx: 90, volumeAmbience: 60, mute: false,
    ukuranTeks: 18, kurangiAnimasi: false, kontrasTinggi: false, modeMudah: false
  }, store(KEYS.settings) || store(KEYS_V3.settings) || store(KEYS_V2.settings) || store(KEYS_V1.settings) || {});
  var profile = Object.assign({ endings: {}, galeri: {}, pencapaian: {}, cg: {} },
    store(KEYS.profile) || store(KEYS_V3.profile) || store(KEYS_V2.profile) || store(KEYS_V1.profile) || {});
  ['endings', 'galeri', 'pencapaian', 'cg'].forEach(function (k) {
    if (!profile[k] || typeof profile[k] !== 'object') profile[k] = {};
  });

  function applySettings() {
    document.body.classList.toggle('kurangi-animasi', !!settings.kurangiAnimasi);
    document.body.classList.toggle('kontras-tinggi', !!settings.kontrasTinggi);
    document.documentElement.style.setProperty('--ukuran-teks', clamp(settings.ukuranTeks, 15, 25) + 'px');
    var a = audio();
    if (a && typeof a.setVolumes === 'function') {
      try {
        a.setVolumes({ music: settings.volumeMusik / 100, sfx: settings.volumeSfx / 100,
          ambience: angka(settings.volumeAmbience, 60) / 100,
          ambient: angka(settings.volumeAmbience, 60) / 100, mute: !!settings.mute });
      } catch (e) {}
    }
    if (a && typeof a.setAmbienceVolume === 'function') {
      try { a.setAmbienceVolume(angka(settings.volumeAmbience, 60) / 100); } catch (e) {}
    }
    store(KEYS.settings, settings);
  }
  function saveProfile() { store(KEYS.profile, profile); }

  /* ---------------- urutan cerita ---------------- */
  function babLama() {
    return [].concat(window.STORY_PART1 || [], window.STORY_PART2 || [], window.STORY_PART3 || [])
      .filter(function (c) { return c && Array.isArray(c.scenes) && c.scenes.length; });
  }
  function babDariGlobal(awalan, huruf) {
    var out = [];
    huruf.forEach(function (h) {
      var v = window[awalan + h];
      if (Array.isArray(v)) out = out.concat(v);
      else if (v && Array.isArray(v.chapters)) out = out.concat(v.chapters);
    });
    return out.filter(function (c) { return c && Array.isArray(c.scenes) && c.scenes.length; });
  }
  function babBaru() { return babDariGlobal('STORY_V2_', ['A', 'B', 'C', 'D', 'E', 'F']); }
  function babV3() { return babDariGlobal('STORY_V3_', ['A', 'B', 'C', 'D', 'E', 'F', 'G']); }
  function babV4() {
    return babDariGlobal('STORY_V4_', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']);
  }
  function idBabV4() {
    var set = {};
    babV4().forEach(function (c) { set[String(c.id)] = true; });
    return set;
  }
  /* Dasar V2 persis seperti dulu (bab lama 1-14 + sisipan insertAfter,
     urut array A..F), lalu tiap bab V3 disisipkan TEPAT sesudah bab dasar
     berkunci insertAfterKey (string: '1', 'x01', '13', ...). Bab V3 yang
     induknya tidak ada ditaruh di akhir supaya tidak ada bab yang hilang;
     urutan ini sama dengan tests/audit-v3.mjs. */
  function chapters() {
    var lama = babLama(), baru = babBaru(), dasar = [], terpakai = [];
    function sisipan(sesudah) {
      return baru.filter(function (c) {
        if (terpakai.indexOf(c) >= 0) return false;
        if (Number(c.insertAfter) !== sesudah) return false;
        terpakai.push(c); return true;
      });
    }
    dasar = dasar.concat(sisipan(0));
    lama.forEach(function (ch) {
      dasar.push(ch);
      dasar = dasar.concat(sisipan(Number(ch.id)));
    });
    baru.forEach(function (c) { if (terpakai.indexOf(c) < 0) dasar.push(c); });

    var v3 = babV3(), penuhV3 = [], dipakai = [];
    dasar.forEach(function (ch) {
      penuhV3.push(ch);
      v3.forEach(function (c) {
        if (dipakai.indexOf(c) >= 0) return;
        var kunci = c.insertAfterKey != null ? c.insertAfterKey : c.insertAfter;
        if (String(kunci) === String(ch.id)) { dipakai.push(c); penuhV3.push(c); }
      });
    });
    v3.forEach(function (c) { if (dipakai.indexOf(c) < 0) penuhV3.push(c); });

    /* V4: tiap bab z tepat sesudah insertAfterKey-nya di urutan V3 PENUH.
       z01-z28 menempel bab y-nya; z29-z32 menempel x13/x15/x17/x18,
       sehingga mereka muncul di titik x itu (sebelum bab y yang juga
       menempel kunci yang sama), bukan berkumpul sesudah z28. Bab yang
       induknya belum termuat ditaruh di akhir supaya tidak ada yang hilang. */
    var v4 = babV4(), out = [], dipakaiV4 = [];
    penuhV3.forEach(function (ch) {
      out.push(ch);
      v4.forEach(function (c) {
        if (dipakaiV4.indexOf(c) >= 0) return;
        var kunci = c.insertAfterKey != null ? c.insertAfterKey : c.insertAfter;
        if (String(kunci) === String(ch.id)) { dipakaiV4.push(c); out.push(c); }
      });
    });
    v4.forEach(function (c) { if (dipakaiV4.indexOf(c) < 0) out.push(c); });
    return out;
  }
  function kunciBab(ch) { return ch ? String(ch.id) : ''; }
  function babLamaKe(ch) { return ch && typeof ch.id === 'number' ? ch.id : null; }
  function faseBab(ch) {
    if (!ch) return 'Kelas 4 SD';
    return ch.fase || FASE_BAB_LAMA[babLamaKe(ch)] || 'Kelas 4 SD';
  }
  /* 'Awal SMP' dan 'SMP' adalah masa yang sama: tanpa penyeragaman ini
     setPhase mengulang kalender dan menyembuhkan badan tiap bab sisipan. */
  function faseSim(ch) {
    var f = faseBab(ch);
    if (/liburan/i.test(f)) return 'Liburan SD ke SMP';
    if (/smp/i.test(f)) return 'SMP';
    return f;
  }
  /* EPILOG_V2 nyata: {good:[baris...], bad1:[...], ...}. Bentuk adegan /
     epilog umum juga diterima supaya lane cerita bebas berubah. */
  function adeganDari(v, id) {
    if (!v) return [];
    if (Array.isArray(v)) {
      if (v.length && v[0] && Array.isArray(v[0].scenes)) {
        return v.reduce(function (a, c) { return a.concat(c.scenes || []); }, []);
      }
      var adegan = v.filter(function (s) { return s && Array.isArray(s.lines); });
      if (adegan.length) return adegan;
      var baris = v.filter(function (l) { return l && (l.text || l.choice || l.minigame); });
      if (!baris.length) return [];
      var latar = { good: 'sanggar-sore', bad1: 'kamar', bad2: 'sanggar-sepi', bad3: 'kamar' }[id] || 'sanggar-sore';
      return [{ bg: latar, chars: [{ id: 'mikayla-smp', pos: 'tengah', expr: 'netral' }], lines: baris }];
    }
    if (Array.isArray(v.scenes)) return v.scenes;
    if (Array.isArray(v.lines)) return [v];
    return [];
  }
  function epilogDari(ep, id) {
    if (!ep) return [];
    if (Array.isArray(ep) || Array.isArray(ep.scenes)) return adeganDari(ep, id);
    var tambahan = adeganDari(ep[id], id);
    if (!tambahan.length) return adeganDari(ep.umum || ep.semua || ep.default, id);
    return tambahan.concat(adeganDari(ep.umum || ep.semua, id));
  }
  /* Ending lama + epilog V2 + V3 + V4, berurutan; yang belum ada
     dilewati tanpa mengurangi yang sudah ada. */
  function endingChapter(id) {
    var e = (window.ENDINGS || {})[id];
    if (!e) return null;
    var tambahan = epilogDari(window.EPILOG_V2, id)
      .concat(epilogDari(window.EPILOG_V3, id))
      .concat(epilogDari(window.EPILOG_V4, id));
    return Object.assign({}, e, { scenes: (e.scenes || []).concat(tambahan) });
  }
  function kenanganSemua() {
    return chapters().map(function (ch, i) {
      var k = KENANGAN_LAMA[babLamaKe(ch)];
      return {
        kunci: kunciBab(ch), bab: i + 1, chapter: ch,
        judul: (k && k.judul) || ch.title || 'Kenangan',
        kata: k && k.kata,
        desc: (k && k.desc) || ch.subtitle || faseBab(ch)
      };
    });
  }

  /* ---------------- adapter simulasi ---------------- */
  function Sim() { return window.SelendangSim || null; }
  function panggilSim(nama) {
    var s = Sim();
    if (!s || typeof s[nama] !== 'function') return undefined;
    try { return s[nama].apply(s, Array.prototype.slice.call(arguments, 1)); }
    catch (e) { return undefined; }
  }
  function simCadangan(fase) {
    return {
      hari: 1, tanggalLabel: '', fase: fase || 'Kelas 4 SD', menit: 15 * 60, cuaca: 'cerah',
      stamina: 78, kenyang: 70, hidrasi: 72, mood: 68, stres: 24, tidur: 76,
      kesehatan: 86, nyeri: 0, risiko: 12, motivasi: 68, fokus: 66,
      uang: 20000, tabungan: 0, tas: {},
      cedera: { status: 'sehat', bagian: '', tingkat: '', hariSisa: 0, kambuh: 0 },
      kemampuan: { hafalan: 20, ritme: 20, teknik: 18, ekspresi: 18, kepemimpinan: 10 },
      sekolah: { pr: 30, pemahaman: 62, energiBelajar: 70 },
      jurnal: [], pencapaian: {}, benih: 1234567
    };
  }
  function buatSim(fase) {
    var s = panggilSim('create', fase || 'Kelas 4 SD');
    return (s && typeof s === 'object') ? lengkapiSim(s, fase) : simCadangan(fase);
  }
  function lengkapiSim(sim, fase) {
    var d = simCadangan(fase || (sim && sim.fase));
    sim = (sim && typeof sim === 'object') ? sim : {};
    Object.keys(d).forEach(function (k) { if (sim[k] == null) sim[k] = d[k]; });
    ['cedera', 'kemampuan', 'sekolah', 'tas', 'pencapaian'].forEach(function (k) {
      if (!sim[k] || typeof sim[k] !== 'object') sim[k] = clone(d[k]);
      else Object.keys(d[k]).forEach(function (j) { if (sim[k][j] == null && k !== 'tas' && k !== 'pencapaian') sim[k][j] = d[k][j]; });
    });
    if (!Array.isArray(sim.jurnal)) sim.jurnal = [];
    return sim;
  }
  function rapikanSim() {
    if (!state || !state.sim) return;
    var hasil = panggilSim('clampSim', state.sim);
    if (hasil && typeof hasil === 'object' && typeof hasil.hari === 'number') state.sim = hasil;
    state.sim = lengkapiSim(state.sim);
    ['stamina', 'kenyang', 'hidrasi', 'mood', 'stres', 'tidur', 'kesehatan', 'nyeri',
     'risiko', 'motivasi', 'fokus'].forEach(function (k) {
      state.sim[k] = clamp(angka(state.sim[k], 50), 0, 100);
    });
    state.sim.uang = Math.max(0, angka(state.sim.uang));
  }
  /* Effects cerita/mini game: sim.js yang menerapkan (ia tahu clamp dan
     turunan seperti risiko). Statistik ending yang tidak disentuh sim
     diterapkan di sini, jadi tidak pernah dobel dan tidak pernah hilang. */
  function terapkanEffects(effects) {
    if (!effects || !state) return;
    var sebelum = clone(state.stats);
    var adaSim = !!(Sim() && typeof Sim().applyEffects === 'function' && state.sim);
    if (adaSim) panggilSim('applyEffects', state.sim, effects, state.stats);
    STAT_IDS.forEach(function (k) {
      if (typeof effects[k] !== 'number') return;
      if (adaSim && state.stats[k] !== sebelum[k]) return; /* sudah diterapkan sim */
      state.stats[k] = clamp(angka(state.stats[k], STAT_AWAL[k]) + effects[k], 0, 100);
    });
    if (!adaSim && state.sim) {
      Object.keys(effects).forEach(function (k) {
        if (STAT_IDS.indexOf(k) < 0 && typeof state.sim[k] === 'number' && typeof effects[k] === 'number') {
          state.sim[k] += effects[k];
        }
      });
    }
    rapikanSim();
  }
  function hasilAksi(hasil, pesanBawaan) {
    rapikanSim();
    if (hasil && typeof hasil === 'object') {
      return {
        ok: hasil.ok !== false,
        pesan: hasil.pesan || hasil.message || hasil.teks || pesanBawaan || 'Selesai.',
        perubahan: hasil.perubahan || null, mentah: hasil
      };
    }
    if (typeof hasil === 'string') return { ok: true, pesan: hasil };
    if (hasil === undefined) {
      return { ok: false, pesan: 'Sistem hari belum termuat, jadi kegiatan ini belum bisa dijalankan. Cerita tetap bisa dilanjutkan.' };
    }
    return { ok: !!hasil, pesan: pesanBawaan || 'Selesai.' };
  }
  function labelDari(nama, bawaan) {
    var v = state && state.sim ? panggilSim(nama, state.sim) : undefined;
    if (typeof v === 'string' && v) return v;
    if (v && typeof v === 'object') return v.label || v.nama || v.teks || bawaan;
    return bawaan;
  }
  function jamLabel(sim) {
    var m = ((Math.round(angka(sim && sim.menit, 900)) % 1440) + 1440) % 1440;
    return String(Math.floor(m / 60)).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0');
  }
  function cuacaLabel(sim) {
    var c = sim && sim.cuaca;
    if (c && typeof c === 'object') return namaDari(c, 'Cerah');
    if (!c) return 'Cerah';
    var cocok = daftar(Sim() && Sim().WEATHER).filter(function (w) { return String(w.id) === String(c); })[0];
    return cocok ? namaDari(cocok) : rapi(c);
  }
  function tanggalSim(sim) {
    return labelDari('dateLabel', (sim && sim.tanggalLabel) || ('Hari ' + angka(sim && sim.hari, 1)));
  }
  function moodTeks(sim) {
    var m = angka(sim && sim.mood, 60);
    return labelDari('moodLabel', m >= 78 ? 'Ceria' : m >= 62 ? 'Baik' : m >= 45 ? 'Biasa saja' : m >= 30 ? 'Murung' : 'Berat');
  }
  function tubuhTeks(sim) {
    var c = (sim && sim.cedera) || {};
    return labelDari('bodyLabel', cederaAktif(sim)
      ? ('Sedang pulih' + (c.bagian ? ' — ' + c.bagian : ''))
      : (angka(sim && sim.nyeri) >= 30 ? 'Ada nyeri, pelan-pelan' : 'Badan terasa baik'));
  }
  function cederaAktif(sim) {
    var c = sim && sim.cedera;
    if (!c) return false;
    if (angka(c.hariSisa) > 0) return true;
    return /cedera|aktif|pulih|sakit|ringan|sedang|berat/i.test(String(c.status || '')) &&
      !/sehat|sembuh|tidak/i.test(String(c.status || ''));
  }
  function makananSemua() { return daftar(Sim() && Sim().FOODS); }
  function makananById(id) {
    return makananSemua().filter(function (f) { return String(f.id) === String(id); })[0] || null;
  }
  function tokoSemua() {
    var toko = daftar(Sim() && Sim().SHOPS);
    if (!toko.length) {
      var terlihat = {};
      makananSemua().forEach(function (f) {
        (Array.isArray(f.sumber) ? f.sumber : []).forEach(function (s) { terlihat[s] = true; });
      });
      toko = Object.keys(terlihat).map(function (id) { return { id: id, nama: rapi(id) }; });
    }
    var urut = ['rumah', 'kantin', 'warung', 'pasar'];
    return toko.slice().sort(function (a, b) {
      var x = urut.indexOf(String(a.id)), y = urut.indexOf(String(b.id));
      return (x < 0 ? 9 : x) - (y < 0 ? 9 : y);
    });
  }
  function kegiatanSemua() { return daftar(Sim() && Sim().ACTIVITIES); }

  /* ---------------- state ---------------- */
  var state = null;
  var ui = { auto: false, sembunyi: false, typing: null, autoTimer: null, layar: 'judul',
             hub: false, hubTab: 'hari', toko: 'rumah', pesan: null, hudLipat: false,
             diLokasi: false, lokasi: null, interaksi: null, gulirKe: null };

  function newState() {
    var pertama = chapters()[0];
    return {
      version: 4, mode: 'story', endingId: null, replay: false, finished: false,
      chapterIdx: 0, chapterId: pertama ? kunciBab(pertama) : null,
      sceneIdx: 0, lineIdx: 0, queue: [], flags: {}, stats: clone(STAT_AWAL),
      sim: buatSim(pertama ? faseSim(pertama) : 'Kelas 4 SD'),
      backlog: [], chapterCard: true, diHub: false, babAktif: null,
      cederaCerita: false, berbagiHari: null, page: 0, world: buatDunia(),
      jamAdeganKunci: null, ngPlus: 0, v4: { dekorasi: {} },
      mulaiPada: Date.now(), diperbaruiPada: Date.now()
    };
  }
  function activeChapters() {
    if (state && state.mode === 'ending') {
      var e = endingChapter(state.endingId);
      return e ? [e] : [];
    }
    return chapters();
  }
  function currentChapter() { return state ? (activeChapters()[state.chapterIdx] || null) : null; }
  function currentScene() {
    var ch = currentChapter();
    return ch ? (ch.scenes[state.sceneIdx] || null) : null;
  }
  function flagList(v) { return v == null ? [] : (Array.isArray(v) ? v : [v]); }
  function conditionOk(item) {
    if (!item) return false;
    var ok = true;
    flagList(item.jika).forEach(function (f) { if (!state.flags[f]) ok = false; });
    flagList(item.tanpa).forEach(function (f) { if (state.flags[f]) ok = false; });
    return ok;
  }
  function currentItem() {
    if (!state) return null;
    if (state.queue.length) return state.queue[0];
    var sc = currentScene();
    return sc && sc.lines ? (sc.lines[state.lineIdx] || null) : null;
  }
  function applyFlag(flag) { flagList(flag).forEach(function (f) { if (f) state.flags[f] = true; }); }

  /* Cedera kelas 5 adalah fakta cerita: dipicu sekali saat masuk bab lama
     5 (atau 6 bila pemain melompat/migrasi ke sana). API sim didahulukan;
     beban latihan cerita dipakai bila ada, dan hanya bila sim belum
     mencatat cedera apa pun engine menuliskan cedera sedang yang sama
     bentuknya dengan SPEC — supaya hub pemulihan tidak pernah kosong
     di bab yang ceritanya tentang cedera. */
  function picuCederaCerita() {
    if (!state.sim || state.cederaCerita) return;
    state.cederaCerita = true;
    if (cederaAktif(state.sim)) return;
    var s = Sim();
    /* Arahnya dibaca dari cara tubuh dijaga sampai kelas 5: yang hati-hati
       cepat bercerita sehingga pemulihannya lebih singkat. */
    var arah = state.stats.fisik <= 45 ? 'paksa' : state.stats.fisik <= 60 ? 'abaikan' : 'sehat';
    if (s && typeof s.triggerStoryInjury === 'function') panggilSim('triggerStoryInjury', state.sim, arah);
    else if (s && typeof s.trainingLoad === 'function') {
      panggilSim('trainingLoad', state.sim, 95,
        { cerita: true, wajib: true, bab: 5, intensitas: 'sangat-berat', paksa: true });
    }
    if (!cederaAktif(state.sim)) {
      state.sim.cedera = { status: 'cedera-cerita', bagian: 'kaki', tingkat: 4, hariSisa: 14, kambuh: 0, diperiksa: false };
      state.sim.nyeri = Math.max(angka(state.sim.nyeri), 55);
      state.sim.risiko = Math.max(angka(state.sim.risiko), 60);
      state.sim.kesehatan = Math.min(angka(state.sim.kesehatan, 80), 58);
      state.sim.stamina = Math.min(angka(state.sim.stamina, 70), 48);
    }
    rapikanSim();
  }
  function masukBab(ch) {
    if (!ch || state.mode !== 'story') return;
    var kunci = kunciBab(ch);
    state.chapterId = kunci;
    if (!profile.galeri[kunci]) { profile.galeri[kunci] = Date.now(); saveProfile(); }
    bukaCgUntukBab(kunci);
    if (state.babAktif === kunci) return;
    state.babAktif = kunci;
    if (!state.sim) state.sim = buatSim(faseSim(ch));
    panggilSim('setPhase', state.sim, faseSim(ch), kunci);
    rapikanSim();
    var lama = babLamaKe(ch);
    if (lama === 5 || lama === 6) picuCederaCerita();
  }

  /* Bab selesai = malam lewat. Hub selalu dibuka pada pagi yang sungguhan
     (tenaga, uang saku, bekal, pemulihan maju sehari) ditambah satu
     kejadian hari itu — bukan pada jam acak sisa adegan sebelumnya.
     Hub yang dibuka manual di tengah bab tidak menidurkan siapa pun. */
  function mulaiHariHub() {
    ui.pesan = null;
    if (!state.sim || !Sim() || typeof Sim().sleep !== 'function') return;
    var h = hasilAksi(panggilSim('sleep', state.sim), 'Pagi baru.');
    var e = panggilSim('randomEvent', state.sim);
    if (e && e.ok && e.pesan) h.pesan += ' ' + e.pesan;
    rapikanSim();
    ui.pesan = h;
  }
  /* Geser penunjuk melewati baris kondisional, adegan habis, bab habis.
     Bab habis (dan masih ada bab berikut) membuka HUB HARI dulu.
     Mengembalikan 'ok' | 'hub' | 'selesai'. */
  function normalize() {
    for (var guard = 0; guard < 30000; guard++) {
      if (state.mode === 'bebas') { state.diHub = true; return 'hub'; }
      if (state.finished) return 'selesai';
      if (state.diHub) return 'hub';
      if (state.queue.length) {
        if (conditionOk(state.queue[0])) return 'ok';
        state.queue.shift(); continue;
      }
      var list = activeChapters();
      if (!list.length) { state.finished = true; return 'selesai'; }
      if (state.chapterIdx >= list.length) {
        if (state.mode === 'story') { enterEnding(SelendangEnding(state.stats)); continue; }
        state.finished = true; return 'selesai';
      }
      var ch = list[state.chapterIdx];
      if (state.sceneIdx >= ch.scenes.length) {
        state.chapterIdx++; state.sceneIdx = 0; state.lineIdx = 0; state.page = 0;
        state.babAktif = null;
        if (state.chapterIdx < list.length) {
          state.chapterCard = true;
          state.chapterId = kunciBab(list[state.chapterIdx]);
          if (state.mode === 'story') { state.diHub = true; ui.hubTab = 'hari'; mulaiHariHub(); }
        }
        continue;
      }
      masukBab(ch);
      var sc = ch.scenes[state.sceneIdx];
      if (!sc.lines || state.lineIdx >= sc.lines.length) { state.sceneIdx++; state.lineIdx = 0; continue; }
      if (!conditionOk(sc.lines[state.lineIdx])) { state.lineIdx++; continue; }
      sesuaikanJamAdegan(ch, sc);
      return 'ok';
    }
    state.finished = true;
    return 'selesai';
  }
  function enterEnding(id) {
    state.endingId = id;
    if (!endingChapter(id)) { state.finished = true; return; }
    state.mode = 'ending'; state.diHub = false; ui.hub = false;
    state.chapterIdx = 0; state.sceneIdx = 0; state.lineIdx = 0; state.queue = [];
    state.chapterCard = true; state.babAktif = null;
    if (!profile.endings[id]) { profile.endings[id] = Date.now(); saveProfile(); }
    bukaCgEnding(id);
  }
  function consume() {
    state.page = 0;
    if (state.queue.length) state.queue.shift();
    else state.lineIdx++;
  }
  /* Baris panjang dipecah di batas kalimat: dialog tetap ringkas di HP. */
  function paginate(text) {
    var full = String(text || ''), MAKS = 200;
    if (full.length <= MAKS) return [full];
    var kalimat = full.match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g) || [full];
    var halaman = [], kini = '';
    function dorong() { if (kini.trim()) halaman.push(kini.trim()); kini = ''; }
    kalimat.forEach(function (k) {
      if (k.length > MAKS) {
        dorong();
        var baris = '';
        k.split(/\s+/).forEach(function (w) {
          if ((baris + ' ' + w).trim().length > MAKS) { halaman.push(baris.trim()); baris = w; }
          else baris += ' ' + w;
        });
        kini = baris;
      } else if ((kini + k).length > MAKS) { dorong(); kini = k; }
      else kini += k;
    });
    dorong();
    return halaman.length ? halaman : [full];
  }
  function logLine(item) {
    if (item && typeof item.text === 'string') {
      state.backlog.push({ who: item.who || 'narasi', text: item.text });
      if (state.backlog.length > 800) state.backlog = state.backlog.slice(-800);
    }
  }

  /* ---------------- simpan / muat / migrasi V1+V2 ---------------- */
  function labelBab(ch, idx) {
    if (!ch) return 'Bab ' + (idx + 1);
    return 'Bab ' + (idx + 1) + ' · ' + faseBab(ch);
  }
  function metaFor(st) {
    var simpan = state; state = st;
    var ch = null, cuplikan = '';
    try {
      ch = currentChapter();
      var item = st.diHub ? null : currentItem();
      if (item) cuplikan = item.text || (item.choice && item.choice.prompt) || item.title || '';
      if (st.diHub) cuplikan = 'Sedang menjalani hari di antara bab — peta, makan, istirahat, dan bersiap.';
    } catch (e) {}
    var meta = {
      bab: st.mode === 'ending' ? 'Ending'
        : st.mode === 'bebas' ? 'Hidup Bebas — hari-hari Mikayla' : labelBab(ch, st.chapterIdx),
      judul: ch ? (ch.title || '') : '',
      cuplikan: String(cuplikan || '').slice(0, 140),
      tamat: !!st.finished
    };
    state = simpan;
    return meta;
  }
  function snapshot() {
    state.diperbaruiPada = Date.now();
    var ch = state.mode === 'story' ? chapters()[state.chapterIdx] : null;
    if (ch) state.chapterId = kunciBab(ch);
    return { version: 4, savedAt: Date.now(), meta: metaFor(state), state: clone(state) };
  }
  function autosave() {
    if (!state || state.replay) return;
    store(KEYS.autosave, snapshot());
  }
  function validSnapshot(snap) {
    return !!(snap && snap.state && snap.state.stats && typeof snap.state.chapterIdx === 'number');
  }
  function indeksBab(kunci) {
    var list = chapters();
    for (var i = 0; i < list.length; i++) {
      if (kunciBab(list[i]) === String(kunci)) return i;
    }
    return -1;
  }
  /* Simpanan V2: posisi, statistik, bendera, riwayat, dan seluruh sistem
     hari dipertahankan apa adanya; yang baru hanya keadaan dunia (peta,
     quest, janji, koleksi) yang memang belum ada. Pemain yang sedang di
     hub di antara bab diarahkan ke bab sisipan V3 yang kini tepat berada
     sebelum bab berikutnya, supaya bab baru itu tidak terlewat diam-diam;
     yang sedang di tengah bab tetap persis di barisnya. */
  function migrasiV2(snap) {
    var lama = clone(snap.state);
    var st = Object.assign(newState(), lama);
    st.version = 4;
    st.stats = Object.assign(clone(STAT_AWAL), lama.stats || {});
    st.world = lengkapiDunia(lama.world);
    if (st.mode === 'story' && st.chapterId != null) {
      var list = chapters(), idx = indeksBab(st.chapterId);
      if (idx >= 0) {
        /* Di hub: mundur melewati SEMUA sisipan y+z yang belum pernah ada
           di V2, supaya tidak ada bab baru yang terlewat diam-diam. */
        if (st.diHub) {
          while (idx > 0 && list[idx - 1].insertAfterKey != null) idx--;
          if (kunciBab(list[idx]) !== String(st.chapterId)) {
            st.sceneIdx = 0; st.lineIdx = 0; st.queue = []; st.page = 0;
            st.chapterCard = true; st.babAktif = null; st.jamAdeganKunci = null;
          }
        }
        st.chapterIdx = idx; st.chapterId = kunciBab(list[idx]);
      }
    }
    return { version: 4, savedAt: snap.savedAt || Date.now(), migrasiV2: true,
             meta: metaFor(st), state: st };
  }
  /* Simpanan V3: semuanya dipertahankan (posisi, hari, dunia, quest,
     janji, koleksi). Yang sedang di hub di antara bab dimundurkan ke bab
     z yang kini tepat berada sebelum bab berikutnya; yang di tengah bab
     tetap persis di barisnya. Dunia dilewatkan lengkapiDunia supaya
     world-v4 bisa menambah keadaan barunya tanpa menghapus yang lama. */
  function migrasiV3(snap) {
    var lama = clone(snap.state);
    var st = Object.assign(newState(), lama);
    st.version = 4;
    st.stats = Object.assign(clone(STAT_AWAL), lama.stats || {});
    st.world = lengkapiDunia(lama.world);
    if (!st.v4 || typeof st.v4 !== 'object') st.v4 = { dekorasi: {} };
    st.jamAdeganKunci = null; /* jam HUD disesuaikan lagi ke adegan ini */
    if (st.mode === 'story' && st.chapterId != null) {
      var list = chapters(), idx = indeksBab(st.chapterId), z = idBabV4();
      if (idx >= 0) {
        if (st.diHub) {
          while (idx > 0 && z[kunciBab(list[idx - 1])]) idx--;
          if (kunciBab(list[idx]) !== String(st.chapterId)) {
            st.sceneIdx = 0; st.lineIdx = 0; st.queue = []; st.page = 0;
            st.chapterCard = true; st.babAktif = null;
          }
        }
        st.chapterIdx = idx; st.chapterId = kunciBab(list[idx]);
      }
    }
    return { version: 4, savedAt: snap.savedAt || Date.now(), migrasiV3: true,
             meta: metaFor(st), state: st };
  }
  /* Simpanan build awal: chapterIdx menunjuk bab lama 1-14 saja. Posisi
     itu dipetakan ke urutan baru lewat id bab lamanya; statistik, bendera,
     dan riwayat dipertahankan; sistem hari/tubuh/tas/dunia memang belum
     ada di V1, jadi dibuat baru pada fase bab tersebut — dan itu dikatakan
     terus terang kepada pemain saat dimuat. */
  function migrasiV1(snap) {
    var lama = clone(snap.state);
    var st = Object.assign(newState(), lama);
    st.version = 4; st.diHub = false; st.babAktif = null; st.cederaCerita = false;
    st.berbagiHari = null; st.world = buatDunia();
    st.stats = Object.assign(clone(STAT_AWAL), lama.stats || {});
    if (st.mode === 'story') {
      var babLamaCh = babLama()[lama.chapterIdx];
      var list = chapters();
      var idx = babLamaCh ? indeksBab(kunciBab(babLamaCh)) : -1;
      st.chapterIdx = idx >= 0 ? idx : clamp(lama.chapterIdx, 0, Math.max(0, list.length - 1));
      var ch = list[st.chapterIdx];
      st.chapterId = ch ? kunciBab(ch) : null;
      /* Cedera kelas 5 sudah lewat di simpanan yang jauh sesudahnya. */
      if (babLamaCh && Number(babLamaCh.id) > 6) st.cederaCerita = true;
      st.sim = buatSim(ch ? faseSim(ch) : 'Kelas 4 SD');
    } else {
      st.sim = buatSim('SMP');
      st.cederaCerita = true;
    }
    return { version: 4, savedAt: snap.savedAt || Date.now(), migrasiV1: true,
             meta: metaFor(st), state: st };
  }
  function migrasiSimpanan(snap) {
    if (!validSnapshot(snap)) return null;
    var v = snap.version || (snap.state && snap.state.version);
    if (v === 4) {
      snap.state.world = lengkapiDunia(snap.state.world);
      if (!snap.state.v4 || typeof snap.state.v4 !== 'object') {
        snap.state.v4 = { dekorasi: {} };
      }
      return snap;
    }
    if (v === 3) return migrasiV3(snap);
    if (v === 2 || (snap.state && snap.state.sim)) return migrasiV2(snap);
    return migrasiV1(snap);
  }
  function bacaAutosave() {
    var v4 = store(KEYS.autosave);
    if (validSnapshot(v4)) return migrasiSimpanan(v4);
    var v3 = store(KEYS_V3.autosave);
    if (validSnapshot(v3)) return migrasiSimpanan(v3);
    var v2 = store(KEYS_V2.autosave);
    if (validSnapshot(v2)) return migrasiSimpanan(v2);
    return migrasiSimpanan(store(KEYS_V1.autosave));
  }
  function readSlots() {
    var s = store(KEYS.slots), v3 = store(KEYS_V3.slots),
        v2 = store(KEYS_V2.slots), v1 = store(KEYS_V1.slots);
    if (!Array.isArray(s)) s = [];
    if (!Array.isArray(v3)) v3 = [];
    if (!Array.isArray(v2)) v2 = [];
    if (!Array.isArray(v1)) v1 = [];
    var out = [];
    for (var i = 0; i < JUMLAH_SLOT; i++) {
      out.push(migrasiSimpanan(s[i]) || migrasiSimpanan(v3[i]) ||
        migrasiSimpanan(v2[i]) || migrasiSimpanan(v1[i]));
    }
    return out;
  }
  function loadSnapshot(snap) {
    var siap = migrasiSimpanan(snap) || snap;
    state = Object.assign(newState(), clone(siap.state));
    state.version = 4;
    if (!state.v4 || typeof state.v4 !== 'object') state.v4 = { dekorasi: {} };
    state.stats = Object.assign(clone(STAT_AWAL), state.stats);
    var termigrasi = panggilSim('migrate', state.sim);
    if (termigrasi && typeof termigrasi === 'object' && typeof termigrasi.hari === 'number') {
      state.sim = termigrasi;
    }
    state.sim = lengkapiSim(state.sim);
    state.world = lengkapiDunia(state.world);
    /* Id bab menang atas indeks: urutan sisipan boleh berubah antar-rilis. */
    if (state.mode === 'story' && state.chapterId != null) {
      var idx = indeksBab(state.chapterId);
      if (idx >= 0) state.chapterIdx = idx;
    }
    ui.auto = false; ui.sembunyi = false; ui.hub = false; ui.pesan = null;
    ui.diLokasi = false; ui.lokasi = null; ui.interaksi = null;
    rapikanSim();
    renderGame();
    if (siap.migrasiV1) {
      toast('Simpanan lama ditemukan dan dipindahkan: posisi bab, pilihan, dan riwayatmu tetap. ' +
        'Sistem hari, tubuh, tas, uang, dan peta belum ada di versi lama, jadi dimulai baru dari bab ini.', 6500);
    } else if (siap.migrasiV3) {
      toast('Simpanan V3 dipindahkan utuh: posisi bab, hari, peta, quest, janji, dan koleksimu tetap. ' +
        'Yang baru: bab-bab sisipan, tempat dan orang baru, semester, dekorasi kamar, dan galeri musik.', 6500);
    } else if (siap.migrasiV2) {
      toast('Simpanan V2 dipindahkan utuh: posisi bab, hari, tubuh, tas, dan uangmu tetap. ' +
        'Yang baru hanya peta hidup, quest, janji, dan koleksi — buka tab Peta di hub hari.', 6500);
    }
  }
  function tanggal(ts) {
    try {
      return new Date(ts).toLocaleString('id-ID',
        { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return new Date(ts).toLocaleString(); }
  }
  function exportSave() {
    var data = {
      app: 'di-balik-lengkungan-selendang', version: 4, dieksporPada: new Date().toISOString(),
      autosave: bacaAutosave(), slots: readSlots(), profile: profile, settings: settings
    };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'selendang-simpanan.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    toast('Simpanan diunduh sebagai berkas JSON.');
  }
  function importSave(file, sesudah) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        if (data.app !== 'di-balik-lengkungan-selendang' && !validSnapshot(data) &&
            !data.autosave && !data.slots) throw new Error('format');
        var auto = validSnapshot(data) ? migrasiSimpanan(data) : migrasiSimpanan(data.autosave);
        if (auto) store(KEYS.autosave, auto);
        if (Array.isArray(data.slots)) {
          store(KEYS.slots, data.slots.slice(0, JUMLAH_SLOT).map(function (s) { return migrasiSimpanan(s); }));
        }
        if (data.profile) {
          profile = Object.assign({ endings: {}, galeri: {}, pencapaian: {}, cg: {} }, data.profile);
          ['endings', 'galeri', 'pencapaian', 'cg'].forEach(function (k) {
            if (!profile[k] || typeof profile[k] !== 'object') profile[k] = {};
          });
          saveProfile();
        }
        if (data.settings) { settings = Object.assign(settings, data.settings); applySettings(); }
        toast(data.version === 1
          ? 'Simpanan versi lama diimpor dan dipetakan ke cerita baru; sistem hari dan peta dimulai baru.'
          : data.version === 2
            ? 'Simpanan V2 diimpor utuh; peta hidup, quest, dan koleksi dimulai baru.'
            : data.version === 3
              ? 'Simpanan V3 diimpor utuh; bab dan tempat baru menunggu di peta.'
              : 'Simpanan berhasil diimpor.', 4500);
        if (sesudah) sesudah();
      } catch (e) { toast('Berkas itu bukan simpanan Selendang yang sah.'); }
    };
    reader.readAsText(file);
  }
  function exportImportRow(sesudah) {
    var row = el('div', 'row');
    row.appendChild(button('btn small', 'Ekspor Simpanan', exportSave));
    var input = document.createElement('input');
    input.type = 'file'; input.accept = 'application/json,.json'; input.className = 'sr-only';
    input.setAttribute('aria-label', 'Pilih berkas simpanan JSON untuk diimpor');
    input.addEventListener('change', function () { if (input.files[0]) importSave(input.files[0], sesudah); });
    row.appendChild(button('btn small', 'Impor Simpanan', function () { input.click(); }));
    row.appendChild(input);
    return row;
  }

  /* ---------------- kerangka layar & modal ---------------- */
  function stopTimers() {
    if (ui.typing && ui.typing.timer) clearInterval(ui.typing.timer);
    ui.typing = null;
    clearTimeout(ui.autoTimer); ui.autoTimer = null;
  }
  function showScreen(judul, build, kembali) {
    stopTimers(); ui.layar = 'panel';
    app.innerHTML = '';
    var screen = el('section', 'screen');
    var head = el('div', 'screen-head');
    head.appendChild(button('back-btn', 'Kembali', kembali || showTitle));
    head.appendChild(el('h2', null, judul));
    var body = el('div', 'screen-body');
    var inner = el('div', 'inner');
    body.appendChild(inner);
    var gigi = el('div', 'gigi-balang'); gigi.setAttribute('aria-hidden', 'true');
    screen.appendChild(head); screen.appendChild(gigi); screen.appendChild(body);
    app.appendChild(screen);
    build(inner);
    var h = head.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  }
  function openModal(judul, build) {
    closeModal();
    var root = document.getElementById('overlay-root') || document.body;
    var backdrop = el('div', 'modal-backdrop');
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', judul);
    var modal = el('div', 'modal');
    var head = el('div', 'modal-head');
    head.appendChild(el('h2', null, judul));
    head.appendChild(button('x-btn', '×', closeModal, 'Tutup'));
    var body = el('div', 'modal-body');
    modal.appendChild(head); modal.appendChild(body);
    backdrop.appendChild(modal);
    backdrop.addEventListener('pointerdown', function (e) { if (e.target === backdrop) closeModal(); });
    root.appendChild(backdrop);
    build(body, closeModal);
    var first = body.querySelector('button,input') || head.querySelector('button');
    if (first) first.focus({ preventScroll: true });
    return body;
  }
  function closeModal() {
    var m = document.querySelector('.modal-backdrop');
    if (m) m.remove();
  }
  function modalOpen() { return !!document.querySelector('.modal-backdrop, .mg-backdrop'); }
  function confirmModal(judul, pesan, labelYa, ya) {
    openModal(judul, function (body) {
      var p = el('p', null, pesan); p.style.cssText = 'font-family:var(--font-isi);line-height:1.6;margin:0';
      body.appendChild(p);
      var row = el('div', 'row');
      row.appendChild(button('btn', 'Batal', closeModal));
      row.appendChild(button('btn primary', labelYa, function () { closeModal(); ya(); }));
      body.appendChild(row);
    });
  }

  /* ---------------- layar awal ---------------- */
  function setMood(nama, sc) {
    var a = audio();
    if (!a) return;
    try {
      if (typeof a.setMood === 'function') a.setMood(nama);
      if (sc && typeof a.setScene === 'function') a.setScene(sc.bg, nama);
      if (sc && typeof a.ambient === 'function') a.ambient(sc.bg);
    } catch (e) {}
  }
  function showTitle() {
    stopTimers(); ui.layar = 'judul'; ui.auto = false; ui.hub = false;
    setMood('judul');
    var auto = bacaAutosave();
    var adaCerita = chapters().length > 0;
    app.innerHTML =
      '<section class="title-screen">' +
        '<div class="title-art-wrap">' +
          '<img class="title-art pixel" src="' + esc(judulSrc()) + '" alt="Mikayla menari tari Betawi dengan selendang melengkung di udara">' +
          '<div class="title-shade"></div>' +
          '<div class="title-caption">' +
            '<p class="kicker">Visual Novel</p>' +
            '<h1 class="game-title">DI BALIK LENGKUNGAN <span class="accent">SELENDANG</span></h1>' +
            '<p class="tagline">Sebuah cerita tentang tari Betawi, keluarga, dan tanggung jawab</p>' +
          '</div>' +
        '</div>' +
        '<div class="gigi-balang" aria-hidden="true"></div>' +
        '<nav class="title-menu panel-kayu" aria-label="Menu utama">' +
          '<div class="menu-main"></div><div class="menu-row"></div>' +
          '<p class="menu-catatan"></p>' +
        '</nav>' +
      '</section>';
    var main = app.querySelector('.menu-main');
    var row = app.querySelector('.menu-row');
    var catatan = app.querySelector('.menu-catatan');
    if (!adaCerita) catatan.textContent = 'Berkas cerita belum termuat. Latihan dan pengaturan tetap bisa dibuka.';
    else if (validSnapshot(auto) && auto.meta) {
      catatan.textContent = (auto.migrasiV1 ? 'Simpanan lama: ' : auto.migrasiV2 ? 'Simpanan V2: ' : auto.migrasiV3 ? 'Simpanan V3: ' : '') +
        auto.meta.bab + (auto.meta.judul ? ' — ' + auto.meta.judul : '');
    } else {
      catatan.textContent = chapters().length + ' bab · peta hidup yang bisa dijelajahi · ' +
        jenisMiniGame().length + ' mini game · 4 ending';
    }
    if (validSnapshot(auto) && adaCerita) {
      main.appendChild(button('btn primary', 'Lanjutkan', function () { sfx('pilihan'); loadSnapshot(auto); }));
    }
    var baru = button(validSnapshot(auto) ? 'btn' : 'btn primary', 'Mulai Baru', function () {
      if (validSnapshot(auto)) {
        confirmModal('Mulai Baru?',
          'Perjalanan yang tersimpan otomatis akan diganti dari awal. Slot manual, galeri kenangan, dan ending yang sudah terbuka tetap aman.',
          'Ya, Mulai Baru', startNew);
      } else startNew();
    });
    baru.disabled = !adaCerita;
    main.appendChild(baru);
    [['Muat', showLoad], ['Galeri', showGallery], ['Ending', showEndings],
     ['Latihan', showLatihan], ['Pengaturan', function () { showSettings(showTitle); }],
     ['Kredit', showCredits]
    ].forEach(function (m) {
      row.appendChild(button('btn small', m[0], function () { sfx('klik'); m[1](); }));
    });
  }
  function startNew() {
    state = newState();
    ui.auto = false; ui.sembunyi = false; ui.hub = false; ui.pesan = null;
    sfx('bab');
    autosave();
    renderGame();
  }

  /* ---------------- muat / simpan ---------------- */
  function slotCard(judul, snap, actions) {
    var card = el('div', 'card slot');
    card.appendChild(el('h3', null, judul));
    if (validSnapshot(snap)) {
      var m = snap.meta || {};
      card.appendChild(el('p', null, (m.bab || '') + (m.judul ? ' — ' + m.judul : '') +
        (m.tamat ? ' (tamat)' : '') +
        (snap.migrasiV1 ? ' · simpanan lama' : snap.migrasiV2 ? ' · simpanan V2' : snap.migrasiV3 ? ' · simpanan V3' : '')));
      if (m.cuplikan) card.appendChild(el('p', 'cuplikan', '“' + m.cuplikan + '”'));
      card.appendChild(el('p', 'muted', tanggal(snap.savedAt)));
    } else card.appendChild(el('p', 'muted', 'Kosong.'));
    var row = el('div', 'slot-actions');
    actions.forEach(function (a) { if (a) row.appendChild(a); });
    card.appendChild(row);
    return card;
  }
  function showLoad() {
    showScreen('Muat Perjalanan', function (inner) {
      var auto = bacaAutosave();
      inner.appendChild(slotCard('Simpanan Otomatis', auto, [
        validSnapshot(auto) ? button('btn small primary', 'Lanjutkan', function () { loadSnapshot(auto); }) : null
      ]));
      readSlots().forEach(function (snap, i) {
        inner.appendChild(slotCard('Slot ' + (i + 1), snap, [
          validSnapshot(snap) ? button('btn small', 'Muat', function () { sfx('pilihan'); loadSnapshot(snap); }) : null,
          validSnapshot(snap) ? button('btn small danger', 'Hapus', function () {
            confirmModal('Hapus Slot ' + (i + 1) + '?', 'Simpanan di slot ini akan dihapus permanen.', 'Hapus', function () {
              var s = readSlots(); s[i] = null; store(KEYS.slots, s); showLoad();
            });
          }) : null
        ]));
      });
      var card = el('div', 'card');
      card.appendChild(el('h3', null, 'Cadangan Berkas'));
      card.appendChild(el('p', 'muted', 'Ekspor seluruh simpanan, galeri, dan pengaturan sebagai JSON, atau impor kembali di perangkat lain. Simpanan versi lama ikut dipetakan.'));
      card.appendChild(exportImportRow(showLoad));
      inner.appendChild(card);
    });
  }
  function openSaveModal() {
    openModal('Simpan Perjalanan', function (body) {
      body.appendChild(el('p', 'muted', 'Cerita dan hari-harimu juga tersimpan otomatis. Slot manual berguna sebelum pilihan besar.'));
      readSlots().forEach(function (snap, i) {
        body.appendChild(slotCard('Slot ' + (i + 1), snap, [
          button('btn small primary', validSnapshot(snap) ? 'Timpa Slot Ini' : 'Simpan di Sini', function () {
            var s = readSlots(); s[i] = snapshot(); store(KEYS.slots, s);
            sfx('lonceng'); closeModal(); toast('Tersimpan di Slot ' + (i + 1) + '.');
          }),
          validSnapshot(snap) ? button('btn small danger', 'Hapus', function () {
            var s = readSlots(); s[i] = null; store(KEYS.slots, s); openSaveModal();
          }) : null
        ]));
      });
      body.appendChild(exportImportRow(function () { closeModal(); showTitle(); }));
    });
  }

  /* ---------------- galeri, ending, latihan, kredit ---------------- */
  function latarSah(bg) {
    var id = String(bg == null ? '' : bg).replace(/^bg-/, '').replace(/\.(webp|png|jpg)$/i, '');
    if (LATAR.indexOf(id) >= 0) return id;
    if (asetV4Ada('bg-' + id + '.webp') || asetV3Ada('bg-' + id + '.webp')) return id;
    return LATAR_JATUH[id] || 'sanggar';
  }
  function bgForChapter(ch, kata) {
    if (!ch || !ch.scenes || !ch.scenes.length) return 'sanggar';
    if (kata) {
      for (var i = 0; i < kata.length; i++) {
        for (var j = 0; j < ch.scenes.length; j++) {
          if (String(ch.scenes[j].bg) === kata[i]) return latarSah(kata[i]);
        }
      }
    }
    return latarSah(ch.scenes[0].bg);
  }
  function showGallery() {
    showScreen('Galeri Kenangan', function (inner) {
      var semua = kenanganSemua();
      var terbuka = semua.filter(function (k) { return profile.galeri[k.kunci]; }).length;
      inner.appendChild(el('p', 'muted', terbuka + ' dari ' + semua.length +
        ' kenangan terbuka. Setiap bab yang dicapai meninggalkan satu kenangan — panggung besar maupun sore biasa di dapur.'));
      var grid = el('div', 'gallery-grid');
      semua.forEach(function (k) {
        var open = !!profile.galeri[k.kunci];
        var card = el('article', 'card memory' + (open ? '' : ' locked'));
        card.innerHTML =
          '<div class="thumb"><img class="pixel" loading="lazy" src="' +
            esc(bgSrc(bgForChapter(k.chapter, k.kata))) + '" alt="' + (open ? esc(k.judul) : '') + '">' +
            (open ? '' : '<div class="qmark" aria-hidden="true">?</div>') +
          '</div><div class="meta"><div class="bab">Bab ' + k.bab + ' · ' + esc(faseBab(k.chapter)) + '</div>' +
          '<h3>' + (open ? esc(k.judul) : 'Kenangan Terkunci') + '</h3>' +
          '<p class="muted">' + (open ? esc(k.desc) : 'Lanjutkan perjalanan Mikayla untuk membuka kenangan ini.') + '</p></div>';
        grid.appendChild(card);
      });
      inner.appendChild(grid);
      galeriCg(inner);
      galeriMusik(inner);
    });
  }
  /* Ilustrasi penuh (CG) dari manifest seni V3. Yang terkunci tidak
     memuat gambarnya sama sekali; yang terbuka bisa diketuk untuk
     dilihat besar. Tanpa manifest CG, seksinya tidak muncul. */
  function galeriCg(inner) {
    var semua = daftarCg();
    if (!semua.length) return;
    var terbuka = semua.filter(cgTerbuka).length;
    inner.appendChild(el('h3', 'seksi-judul', 'Ilustrasi'));
    inner.appendChild(el('p', 'muted', terbuka + ' dari ' + semua.length +
      ' ilustrasi terbuka. Ilustrasi terbuka saat Mikayla mencapai momennya di cerita; ketuk yang sudah terbuka untuk melihatnya besar.'));
    var grid = el('div', 'gallery-grid');
    semua.forEach(function (cg) {
      var open = cgTerbuka(cg);
      var card = el('article', 'card memory cg-kartu' + (open ? '' : ' locked'));
      card.innerHTML =
        '<div class="thumb">' + (open
          ? '<img class="pixel" loading="lazy" src="' + esc(cg.src) + '" alt="' + esc(cg.judul) + '">'
          : '<div class="qmark" aria-hidden="true">?</div>') +
        '</div><div class="meta"><div class="bab">Ilustrasi</div>' +
        '<h3>' + (open ? esc(cg.judul) : 'Ilustrasi Terkunci') + '</h3>' +
        '<p class="muted">' + (open ? esc(cg.desc || '')
          : 'Momennya belum dicapai. Lanjutkan perjalanan Mikayla.') + '</p>' +
        '<div class="slot-actions"></div></div>';
      if (open) {
        card.querySelector('.slot-actions').appendChild(
          button('btn small primary', 'Lihat Besar', function () {
            sfx('buka');
            openModal(cg.judul, function (body) {
              var img = document.createElement('img');
              img.className = 'cg-besar pixel'; img.src = cg.src; img.alt = cg.judul;
              body.appendChild(img);
              if (cg.desc) body.appendChild(el('p', 'muted', cg.desc));
            });
          }, 'Lihat ilustrasi ' + cg.judul + ' lebih besar'));
      }
      grid.appendChild(card);
    });
    inner.appendChild(grid);
  }
  var ENDING_URUTAN = ['good', 'bad1', 'bad2', 'bad3'];
  function showEndings() {
    showScreen('Ending', function (inner) {
      var terbuka = ENDING_URUTAN.filter(function (id) { return profile.endings[id]; }).length;
      inner.appendChild(el('p', 'muted', terbuka + ' dari 4 ending terbuka. Pilihan sepanjang perjalanan — termasuk cara Mikayla menjaga tubuh dan orang-orangnya — menentukan panggung terakhirnya.'));
      var grid = el('div', 'gallery-grid');
      ENDING_URUTAN.forEach(function (id, i) {
        var e = endingChapter(id);
        var open = !!profile.endings[id] && !!e;
        var card = el('article', 'card memory' + (open ? '' : ' locked'));
        card.innerHTML =
          '<div class="thumb"><img class="pixel" loading="lazy" src="' +
            esc(bgSrc(bgForChapter(e))) + '" alt="">' +
            (open ? '' : '<div class="qmark" aria-hidden="true">?</div>') +
          '</div><div class="meta"><div class="bab">Ending ' + (i + 1) + '</div>' +
          '<h3>' + (open ? esc(e.title || 'Ending') : 'Belum Terbuka') + '</h3>' +
          '<p class="muted">' + (open ? esc(e.jenis || e.subtitle || '') : 'Jalan lain masih menunggu untuk dicoba.') + '</p>' +
          '<div class="slot-actions"></div></div>';
        if (open) {
          card.querySelector('.slot-actions').appendChild(button('btn small primary', 'Baca Ulang', function () {
            state = newState();
            state.replay = true;
            enterEnding(id);
            renderGame();
          }));
        }
        grid.appendChild(card);
      });
      inner.appendChild(grid);
      if (terbuka) {
        var lanjut = el('div', 'card');
        lanjut.appendChild(el('h3', null, 'Sesudah Panggung Terakhir'));
        lanjut.appendChild(el('p', 'muted', profile.endings.good
          ? 'Hidup Bebas: jalani hari-hari Mikayla di SMP tanpa bab yang menunggu — peta, sekolah, sanggar, dapur, dan orang-orangnya tetap hidup. Perjalanan Baru+ mengulang cerita dari kelas 4 SD dengan bekal kemampuan dari perjalanan sebelumnya; galeri dan ending tetap terbuka.'
          : 'Perjalanan Baru+ mengulang cerita dari kelas 4 SD dengan bekal kemampuan dari perjalanan sebelumnya; galeri dan ending tetap terbuka. Hidup Bebas terbuka sesudah ending yang baik.'));
        var lrow = el('div', 'row');
        if (profile.endings.good) {
          lrow.appendChild(button('btn primary', 'Hidup Bebas', function () { mulaiHidupBebas(); }));
        }
        lrow.appendChild(button('btn', 'Perjalanan Baru+', function () {
          confirmModal('Perjalanan Baru+?',
            'Cerita dimulai lagi dari kelas 4 SD dengan kemampuan awal yang lebih matang. Simpanan otomatis diganti; slot manual, galeri, ilustrasi, dan ending tetap aman.',
            'Ya, Mulai Lagi', mulaiNgPlus);
        }));
        lanjut.appendChild(lrow);
        inner.appendChild(lanjut);
      }
    });
  }
  /* 14 jenis V2 + pack V3 dan V4 (12 + 12 jenis), tanpa dobel, urut SPEC. Jenis yang
     berkasnya belum termuat tidak dipajang sebagai kartu mati. */
  function jenisMiniGame() {
    var terlihat = {}, list = [];
    function tambah(t) {
      daftar(t).forEach(function (x) {
        if (x && x.id && !terlihat[x.id]) { terlihat[x.id] = true; list.push(x); }
      });
    }
    tambah(window.SelendangMiniGames && window.SelendangMiniGames.types);
    (Array.isArray(window.SelendangMiniGamePacks) ? window.SelendangMiniGamePacks : [])
      .forEach(function (pack) { if (pack) tambah(pack.types); });
    if (!list.length) return MG_IDS.map(function (id) { return { id: id, nama: rapi(id), desc: '' }; });
    return list.slice().sort(function (a, b) {
      var x = MG_IDS.indexOf(a.id), y = MG_IDS.indexOf(b.id);
      return (x < 0 ? 99 : x) - (y < 0 ? 99 : y);
    });
  }
  function showLatihan() {
    showScreen('Latihan Bebas', function (inner) {
      inner.appendChild(el('p', 'muted', jenisMiniGame().length +
        ' mini game, tiga tingkat, kapan saja — dari irama gambang sampai dapur ibu, batik, lampu sorot, dan timbangan pasar. Latihan di sini tidak mengubah cerita, tubuh, atau uang Mikayla. Mode Mudah dan Lewati selalu ada di dalam tiap permainan.'));
      var grid = el('div', 'latihan-grid');
      jenisMiniGame().forEach(function (t) {
        var card = el('article', 'card latihan-card');
        var atas = el('div', 'kartu-atas');
        atas.innerHTML = ikonHTML(t.ikon || ('ikon-' + t.id));
        atas.appendChild(el('h3', null, namaDari(t)));
        card.appendChild(atas);
        card.appendChild(el('p', 'desc', descDari(t)));
        var row = el('div', 'row');
        [1, 2, 3].forEach(function (d) {
          row.appendChild(button('btn small' + (d === 1 ? ' primary' : ''), 'Tingkat ' + d, function () {
            mainkanMiniGame(t.id, namaDari(t), d, function (r) {
              if (r && !r.skipped) toast('Nilai latihan ' + namaDari(t) + ': ' + Math.round(angka(r.score)) + '.');
            });
          }));
        });
        card.appendChild(row);
        grid.appendChild(card);
      });
      inner.appendChild(grid);
    });
  }
  function showCredits() {
    showScreen('Kredit', function (inner) {
      var wrap = el('div', 'card kredit');
      wrap.innerHTML =
        '<img class="hias pixel" src="' + esc(selendangSrc()) + '" alt="">' +
        '<h3 style="font-size:24px">DI BALIK LENGKUNGAN SELENDANG</h3>' +
        '<p class="catatan">Sebuah cerita tentang tari Betawi, keluarga, dan tanggung jawab.</p>' +
        '<p class="peran">Pembuat</p>' +
        '<p class="nama">Chevyta Larasati</p>' +
        '<p class="nama">Mikayla Nara Putri Panata</p>' +
        '<p class="catatan">Terima kasih kepada setiap pelatih sanggar yang sabar menghitung ulang, ' +
        'setiap ibu yang menunggu di tepi panggung, dan setiap anak yang berani mengangkat selendangnya untuk pertama kali.</p>';
      inner.appendChild(wrap);
    });
  }

  /* ---------------- pengaturan ---------------- */
  function settingsContent(container) {
    function slider(label, key, min, max, format, sesudah) {
      var wrap = el('div', 'setting card');
      var id = 'set-' + key;
      wrap.innerHTML = '<label for="' + id + '"><span>' + esc(label) + '</span><span class="val"></span></label>';
      var input = document.createElement('input');
      input.type = 'range'; input.id = id; input.min = min; input.max = max; input.value = settings[key];
      var val = wrap.querySelector('.val');
      function tampil() { val.textContent = format(settings[key]); }
      input.addEventListener('input', function () {
        settings[key] = parseInt(input.value, 10);
        applySettings(); tampil();
        if (sesudah) sesudah();
      });
      wrap.appendChild(input); tampil();
      container.appendChild(wrap);
    }
    function toggleRow(label, desc, key) {
      var wrap = el('div', 'card');
      var row = el('div', 'switch-row');
      var teks = el('div');
      teks.appendChild(el('div', 'lbl', label));
      if (desc) teks.appendChild(el('div', 'desc', desc));
      var t = el('button', 'toggle');
      t.type = 'button'; t.setAttribute('role', 'switch');
      t.setAttribute('aria-label', label);
      t.setAttribute('aria-checked', settings[key] ? 'true' : 'false');
      t.addEventListener('click', function () {
        settings[key] = !settings[key];
        t.setAttribute('aria-checked', settings[key] ? 'true' : 'false');
        applySettings(); sfx('klik');
      });
      row.appendChild(teks); row.appendChild(t);
      wrap.appendChild(row);
      container.appendChild(wrap);
    }
    toggleRow('Efek ketik', 'Teks dialog muncul huruf demi huruf. Matikan untuk teks langsung utuh.', 'efekKetik');
    slider('Kecepatan teks', 'kecepatanTeks', 0, 100, function (v) { return v >= 100 ? 'Langsung' : v + '%'; });
    slider('Jeda dialog otomatis', 'jedaAuto', 800, 5000, function (v) { return (v / 1000).toFixed(1).replace('.', ',') + ' detik'; });
    slider('Ukuran teks dialog', 'ukuranTeks', 15, 25, function (v) { return v + ' px'; });
    slider('Volume musik', 'volumeMusik', 0, 100, function (v) { return v + '%'; });
    slider('Volume efek suara', 'volumeSfx', 0, 100, function (v) { return v + '%'; }, function () { sfx('klik'); });
    slider('Volume suasana tempat', 'volumeAmbience', 0, 100, function (v) { return v + '%'; });
    toggleRow('Bisukan semua suara', '', 'mute');
    toggleRow('Mode Mudah mini game', 'Mini game dimulai lebih pelan dan lebih pemaaf. Di dalam mini game pun selalu bisa diganti atau dilewati.', 'modeMudah');
    toggleRow('Kurangi animasi', 'Menghentikan napas karakter, hujan, denyut penanda dan hotspot, dan perpindahan layar.', 'kurangiAnimasi');
    toggleRow('Kontras tinggi kotak dialog', 'Latar dialog lebih gelap dan tegas.', 'kontrasTinggi');
  }
  function showSettings(kembali) { showScreen('Pengaturan', settingsContent, kembali); }

  /* ---------------- HUD ---------------- */
  function chipMeter(label, nilai, kelas) {
    var n = clamp(Math.round(angka(nilai)), 0, 100);
    return '<span class="hud-chip' + (n < 28 ? ' awas' : '') + '"><span class="lbl">' + esc(label) +
      '</span><span class="mini-meter" role="img" aria-label="' + esc(label) + ' ' + n + ' dari 100">' +
      '<i class="' + kelas + '" style="width:' + n + '%"></i></span>' + n + '</span>';
  }
  function hudHTML(sim) {
    if (!sim) return '';
    return '<span class="hud-chip">' + esc(sim.fase || '') + '</span>' +
      '<span class="hud-chip">Hari ' + angka(sim.hari, 1) + ' · ' + jamLabel(sim) + ' · ' + esc(cuacaLabel(sim)) + '</span>' +
      chipMeter('Stamina', sim.stamina, 'isi-stamina') +
      chipMeter('Kenyang', sim.kenyang, 'isi-kenyang') +
      '<span class="hud-chip"><span class="lbl">Hati</span>' + esc(moodTeks(sim)) + '</span>' +
      '<span class="hud-chip uang">' + esc(rupiah(sim.uang)) + '</span>' +
      (cederaAktif(sim) ? '<span class="hud-chip awas">Sedang pulih</span>' : '');
  }

  /* ---------------- panggung VN ---------------- */
  function speakerColor(who) {
    var w = String(who || '').toLowerCase();
    if (w.indexOf('mikayla') >= 0) return '#f2c14e';
    if (w.indexOf('ibu') >= 0 || w.indexOf('chevyta') >= 0) return '#a8d5b5';
    if (w.indexOf('lia') >= 0 || w.indexOf('pelatih') >= 0) return '#f0b49a';
    var warna = ['#bcd3ea', '#e6c8e8', '#f5d9a8', '#cfe6d4'];
    var h = 0;
    for (var i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) >>> 0;
    return warna[h % warna.length];
  }
  function isSpeaker(charId, who) {
    var id = String(charId || '').toLowerCase(), w = String(who || '').toLowerCase();
    if (!w || w === 'narasi') return false;
    if (id.indexOf('mikayla') === 0) return w.indexOf('mikayla') >= 0;
    if (id === 'chevyta') return w.indexOf('chevyta') >= 0 || w.indexOf('ibu') >= 0;
    if (id === 'pelatih') return w.indexOf('lia') >= 0 || w.indexOf('pelatih') >= 0;
    if (id === 'guru') return w.indexOf('guru') >= 0 || w.indexOf('bu ') === 0 || w.indexOf('pak ') === 0;
    if (id === 'pustakawan') return /pustakawan|perpustakaan/.test(w);
    if (id === 'penjual-pasar') return /penjual|pasar|lapak|mpok|abang/.test(w);
    if (id === 'penjual') return /penjual|warung|kantin|pasar|abang|mpok/.test(w);
    if (id === 'teman-sd' || id === 'teman-smp') return w.indexOf('teman') >= 0;
    var pola = { 'penjaga-museum': /museum/, penjahit: /jahit/,
      'penjual-kain': /kain/, 'petugas-stasiun': /stasiun|petugas/,
      'guru-ipa': /ipa|guru|bu |pak /, 'guru-musik': /musik|guru|bu |pak /,
      'ibu-rani': /ibu rani|mamanya rani|mama rani/, 'tukang-kebun': /kebun/,
      'penjual-jajan': /jajan|penjual|abang|mpok/ }[id];
    if (pola) return pola.test(w);
    return w.indexOf(id.replace(/\d+$/, '')) >= 0;
  }
  /* Wajah netral Mikayla mengikuti badannya: pemain bisa membaca lelah,
     murung, atau ceria tanpa membuka angka apa pun. */
  function ekspresiTampil(c) {
    var e = EKSPRESI.indexOf(c.expr) >= 0 ? c.expr : 'netral';
    if (e !== 'netral' || String(c.id).indexOf('mikayla') !== 0 || !state || !state.sim) return e;
    var s = state.sim;
    if (angka(s.stamina, 70) < 30 || angka(s.tidur, 70) < 36) return 'lelah';
    if (angka(s.mood, 60) < 36 || angka(s.nyeri) >= 55) return 'sedih';
    if (angka(s.mood, 60) >= 76) return 'senang';
    return e;
  }
  /* opts: {waktu:true} memakai varian pagi/sore/malam jam sim (lokasi
     hidup); adegan cerita memakai latar dasarnya, karena jam hub tidak
     boleh mengubah malam yang sedang diceritakan. */
  function stageHTML(sc, who, opts) {
    opts = opts || {};
    var chars = ((sc && sc.chars) || []).filter(function (c) { return c && karakterDikenal(c.id); });
    var adaPembicara = chars.some(function (c) { return isSpeaker(c.id, who); });
    var bg = latarSah(sc && sc.bg);
    var hujan = bg === 'hujan' ||
      (opts.cuaca && /hujan|gerimis/.test(String(state && state.sim && state.sim.cuaca)));
    return '<div class="stage-bg-fallback"></div>' +
      '<img class="stage-bg pixel" src="' + esc(bgSrc(bg, opts.waktu)) + '" alt="">' +
      '<div class="stage-shade"></div>' +
      '<div class="scene-area">' +
      chars.map(function (c, i) {
        var pos = ['kiri', 'tengah', 'kanan'].indexOf(c.pos) >= 0 ? c.pos : 'tengah';
        var dim = adaPembicara && !isSpeaker(c.id, who) ? ' dim' : '';
        return '<div class="sprite-wrap masuk pos-' + pos + dim + '" style="--masuk-tunda:' +
          (i * 70) + 'ms"><img class="sprite pixel" src="' +
          esc(charSrc(c.id, ekspresiTampil(c))) + '" alt=""></div>';
      }).join('') +
      (hujan ? '<div class="hujan" aria-hidden="true"></div>' : '') +
      '</div>';
  }
  function suasanaAdegan(ch, sc) {
    var a = audio();
    if (!a) return;
    try {
      if (state.mode === 'ending') { a.setMood(state.endingId === 'good' ? 'panggung' : 'sedih'); return; }
      var lama = babLamaKe(ch);
      if ((lama === 5 || lama === 6 || cederaAktif(state.sim)) &&
          /kamar|rumah|dapur|klinik|sanggar-sepi|hujan/.test(String(sc && sc.bg))) {
        a.setMood('pemulihan'); return;
      }
      if (typeof a.setMoodForBg === 'function') a.setMoodForBg(sc && sc.bg);
      else a.setMood('tenang');
    } catch (e) {}
    bunyiSuasana(sc && sc.bg);
  }
  /* Ambience lokasi/cuaca audio V3 bila ada; tanpa autoplay — audio sendiri
     yang menahan bunyi sampai gestur pertama pemain. */
  function bunyiSuasana(nama, lokasi) {
    var a = audio();
    if (!a || !state || !state.sim) return;
    var cuaca = state.sim.cuaca, band = pitaWaktu(state.sim.menit);
    try {
      if (lokasi && typeof a.setLocation === 'function') {
        a.setLocation(lokasi.id || lokasi, { cuaca: cuaca, waktu: band });
        return;
      }
      if (typeof a.setAmbience === 'function') a.setAmbience(nama, { waktu: band });
      else if (typeof a.ambience === 'function') a.ambience(nama);
      if (typeof a.setWeather === 'function') a.setWeather(cuaca);
    } catch (e) {}
  }
  function topBar(ch) {
    var list = activeChapters();
    var sc = currentScene();
    var frac = sc && sc.lines && sc.lines.length ? state.lineIdx / sc.lines.length : 0;
    var pct = clamp(((state.sceneIdx + frac) / Math.max(1, ch.scenes.length)) * 100, 2, 100);
    var label = state.mode === 'ending' ? (ch.title || 'Ending')
      : 'Bab ' + (state.chapterIdx + 1) + ' · ' + (ch.title || '');
    var wrap = el('div', 'vn-top');
    wrap.innerHTML =
      '<div class="vn-top-row"><span class="chapter-label">' + esc(label) + '</span>' +
      '<div class="progress-track" role="progressbar" aria-label="Kemajuan bab ini" aria-valuemin="0" ' +
      'aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '"><div class="progress-fill" style="width:' +
      pct + '%"></div></div>' +
      '<span class="chapter-count">' + esc(state.mode === 'ending' ? 'Ending' : (state.chapterIdx + 1) + ' / ' + list.length) + '</span></div>' +
      '<div class="hud' + (ui.hudLipat ? ' lipat' : '') + '">' + hudHTML(state.sim) + '</div>';
    var t = button('hud-toggle', ui.hudLipat ? 'Kondisi' : 'Lipat', function (e) {
      e.stopPropagation();
      ui.hudLipat = !ui.hudLipat;
      renderGame(true);
    }, ui.hudLipat ? 'Tampilkan kondisi Mikayla' : 'Lipat kondisi Mikayla');
    t.setAttribute('aria-expanded', ui.hudLipat ? 'false' : 'true');
    wrap.querySelector('.vn-top-row').appendChild(t);
    return wrap;
  }
  function controlsRow(opts) {
    opts = opts || {};
    var row = el('div', 'vn-controls');
    function add(label, fn, kelas, aria, pressed) {
      var b = button('ctl' + (kelas ? ' ' + kelas : ''), label,
        function (e) { e.stopPropagation(); fn(); }, aria || label);
      if (pressed != null) b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      row.appendChild(b); return b;
    }
    if (opts.lanjut) add('Lanjut', advance, 'utama');
    if (state.mode === 'story') {
      add('Hari', function () { openHub('hari'); }, null, 'Buka hub hari');
      add('Peta', function () { openHub('peta'); }, null, 'Buka peta hidup: lokasi, orang, dan cerita hari ini');
      add('Tas', function () { openHub('tas'); }, null, 'Buka tas dan bekal');
      add('Tubuh', function () { openHub('tubuh'); }, null, 'Lihat tubuh dan pemulihan');
    }
    add('Riwayat', openBacklog);
    if (opts.skip) add('Lewati', skipAhead, null, 'Lewati ke pilihan, mini game, atau hari berikutnya');
    if (opts.auto) add('Auto', function () {
      ui.auto = !ui.auto; sfx('klik');
      if (ui.auto) scheduleAuto(); else clearTimeout(ui.autoTimer);
      renderGame(true);
    }, null, 'Dialog otomatis', ui.auto);
    add('Menu', openGameMenu);
    return row;
  }
  function openGameMenu() {
    openModal('Menu', function (body) {
      body.appendChild(el('p', 'muted', tanggalSim(state.sim) + ' · pukul ' + jamLabel(state.sim) +
        ' · ' + cuacaLabel(state.sim) + '. ' + tubuhTeks(state.sim) + '.'));
      var grid = el('div', 'kartu-grid');
      [['Peta Hidup', function () { closeModal(); openHub('peta'); }],
       ['Quest, Janji & Kalender', function () { closeModal(); openHub('tugas'); }],
       ['Simpan', function () { closeModal(); openSaveModal(); }],
       ['Pengaturan', function () { openModal('Pengaturan', settingsContent); }],
       ['Riwayat Dialog', function () { closeModal(); openBacklog(); }],
       ['Sembunyikan Antarmuka', function () { closeModal(); ui.sembunyi = true; renderGame(true); }],
       ['Menu Utama', function () { closeModal(); ui.auto = false; autosave(); showTitle(); }]
      ].forEach(function (m) { grid.appendChild(button('btn', m[0], m[1])); });
      body.appendChild(grid);
    });
  }
  function openBacklog() {
    openModal('Riwayat Dialog', function (body) {
      if (!state.backlog.length) { body.appendChild(el('p', 'muted', 'Belum ada dialog yang terlewati.')); return; }
      state.backlog.slice(-220).forEach(function (l) {
        var item = el('div', 'backlog-item' + (l.who === 'narasi' ? ' narasi' : ''));
        if (l.who && l.who !== 'narasi') item.appendChild(el('div', 'who', l.who));
        item.appendChild(el('p', null, l.text));
        body.appendChild(item);
      });
      requestAnimationFrame(function () { body.scrollTop = body.scrollHeight; });
    });
  }

  function renderGame(pertahankanKetik) {
    var ketikSelesai = !ui.typing || ui.typing.done;
    stopTimers();
    if (!state) { showTitle(); return; }
    var hasil = normalize();
    if (hasil === 'selesai') { autosave(); renderFinished(); return; }
    if (hasil === 'hub' || ui.hub) { renderHub(); return; }
    ui.layar = 'game';
    var ch = currentChapter(), sc = currentScene();
    suasanaAdegan(ch, sc);
    autosave();
    if (state.chapterCard) { renderChapterCard(ch); return; }

    var item = currentItem();
    app.innerHTML = '';
    var stage = el('section', 'stage');
    stage.innerHTML = stageHTML(sc, item && item.who);
    app.appendChild(stage);
    if (ui.sembunyi) {
      stage.appendChild(button('ctl show-ui-btn', 'Tampilkan',
        function () { ui.sembunyi = false; renderGame(true); }, 'Tampilkan antarmuka'));
      return;
    }
    /* HUD sebelum adegan di aliran kolom; latar tetap mutlak di belakang. */
    stage.insertBefore(topBar(ch), stage.querySelector('.scene-area'));
    if (item.choice) { renderChoice(stage, item); return; }
    if (item.minigame) { renderMinigameGate(stage, item); return; }

    var narasi = !item.who || item.who === 'narasi';
    var zone = el('div', 'dialog-zone');
    var box = el('div', 'dialog-box' + (narasi ? ' narasi-box' : ''));
    box.setAttribute('role', 'button');
    box.setAttribute('tabindex', '0');
    box.setAttribute('aria-label', 'Dialog. Ketuk atau tekan Spasi untuk lanjut.');
    if (!narasi) {
      var sp = el('span', 'speaker', item.who);
      sp.style.background = speakerColor(item.who);
      box.appendChild(sp);
    }
    var teks = el('p', 'dialog-text' + (narasi ? ' narasi' : ''));
    teks.setAttribute('aria-live', 'polite');
    box.appendChild(teks);
    var penanda = el('span', 'lanjut-penanda');
    penanda.setAttribute('aria-hidden', 'true');
    penanda.style.display = 'none';
    box.appendChild(penanda);
    zone.appendChild(box);
    zone.appendChild(controlsRow({ lanjut: true, skip: true, auto: true }));
    stage.appendChild(zone);
    stage.addEventListener('click', function (e) {
      if (e.target.closest('button') && !e.target.closest('.dialog-box')) return;
      advance();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
    });
    var halaman = paginate(item.text);
    if (!state.page || state.page >= halaman.length) state.page = 0;
    startTyping(teks, penanda, halaman[state.page], pertahankanKetik && ketikSelesai);
  }
  function startTyping(elm, penanda, full, langsungUtuh) {
    var instant = langsungUtuh || !settings.efekKetik || settings.kecepatanTeks >= 100;
    ui.typing = { el: elm, penanda: penanda, full: full, done: false, timer: null };
    if (instant) { finishTyping(); return; }
    var msPerChar = clamp(72 - settings.kecepatanTeks * 0.68, 4, 72), i = 0;
    elm.textContent = '';
    ui.typing.timer = setInterval(function () {
      i += Math.max(1, Math.round(16 / msPerChar));
      elm.textContent = full.slice(0, i);
      if (i >= full.length) finishTyping();
    }, 16);
  }
  function finishTyping() {
    if (!ui.typing) return;
    clearInterval(ui.typing.timer);
    ui.typing.el.textContent = ui.typing.full;
    ui.typing.penanda.style.display = '';
    ui.typing.done = true;
    scheduleAuto();
  }
  function scheduleAuto() {
    clearTimeout(ui.autoTimer);
    if (!ui.auto || ui.layar !== 'game' || !state || state.diHub || ui.hub) return;
    var item = currentItem();
    if (!item || item.choice || item.minigame || state.chapterCard) return;
    if (ui.typing && !ui.typing.done) return;
    ui.autoTimer = setTimeout(function () { if (!modalOpen()) advance(); else scheduleAuto(); }, settings.jedaAuto);
  }
  function advance() {
    if (!state || modalOpen() || state.diHub || ui.hub) return;
    if (state.chapterCard) { state.chapterCard = false; sfx('halaman'); renderGame(); return; }
    var item = currentItem();
    if (!item || item.choice || item.minigame) return;
    if (ui.typing && !ui.typing.done) { finishTyping(); return; }
    sfx('lanjut');
    var halaman = paginate(item.text);
    if ((state.page || 0) < halaman.length - 1) { state.page++; renderGame(); return; }
    logLine(item);
    consume();
    renderGame();
  }
  function skipAhead() {
    ui.auto = false;
    for (var guard = 0; guard < 30000; guard++) {
      var h = normalize();
      if (h !== 'ok') break;             /* berhenti juga di hub hari */
      state.chapterCard = false;
      var item = currentItem();
      if (!item || item.choice || item.minigame) break;
      logLine(item);
      consume();
    }
    sfx('klik');
    renderGame();
  }
  function renderChapterCard(ch) {
    app.innerHTML = '';
    var card = el('section', 'chapter-card');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    var atas = state.mode === 'ending' ? 'Ending'
      : 'Bab ' + (state.chapterIdx + 1) + ' dari ' + chapters().length + ' · ' + faseBab(ch);
    card.setAttribute('aria-label', atas + ': ' + (ch.title || '') + '. Ketuk untuk mulai.');
    card.innerHTML =
      '<img class="hias pixel" src="' + esc(selendangSrc()) + '" alt="">' +
      '<p class="bab-ke">' + esc(atas) + '</p>' +
      '<h2>' + esc(ch.title || '') + '</h2>' +
      (ch.subtitle || ch.jenis ? '<p class="sub">' + esc(ch.subtitle || ch.jenis) + '</p>' : '') +
      '<div class="gigi-balang orn" aria-hidden="true"></div>' +
      '<p class="ketuk">Ketuk untuk melanjutkan</p>';
    card.addEventListener('click', advance);
    card.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
    });
    app.appendChild(card);
    sfx('bab');
    card.focus({ preventScroll: true });
  }
  function renderChoice(stage, item) {
    ui.auto = false;
    var zone = el('div', 'choice-zone');
    if (item.choice.prompt) zone.appendChild(el('p', 'choice-prompt', item.choice.prompt));
    (item.choice.options || []).forEach(function (opt) {
      zone.appendChild(button('choice-btn', opt.text, function () { chooseOption(item, opt); }));
    });
    zone.appendChild(controlsRow({}));
    stage.appendChild(zone);
    var first = zone.querySelector('.choice-btn');
    if (first) first.focus({ preventScroll: true });
  }
  function chooseOption(item, opt) {
    sfx('pilihan');
    if (item.choice && item.choice.prompt) state.backlog.push({ who: 'narasi', text: item.choice.prompt });
    state.backlog.push({ who: 'Pilihan Mikayla', text: opt.text });
    terapkanEffects(opt.effects);
    applyFlag(opt.flag);
    consume();
    state.queue = clone(opt.response || []).concat(state.queue);
    renderGame();
  }

  /* ---------------- mini game ---------------- */
  function tipeMiniGame(type) { return type === 'seimbang' ? 'jadwal' : type; }
  var KEMAMPUAN_MG = {
    ritme: 'ritme', hafalan: 'hafalan', selendang: 'teknik', langkah: 'teknik',
    pose: 'teknik', ekspresi: 'ekspresi', formasi: 'kepemimpinan', pimpin: 'kepemimpinan',
    jadwal: null, belajar: null, kostum: 'ekspresi', jajan: null,
    perjalanan: null, pemulihan: 'teknik',
    masak: null, jahit: 'teknik', sanggul: 'ekspresi', batik: 'ekspresi',
    'tas-tampil': null, lampu: 'ekspresi', foto: 'ekspresi',
    'bersih-sanggar': 'kepemimpinan', pemanasan: 'teknik',
    'alat-musik': 'ritme', payung: null, 'pasar-belanja': null,
    'koreografi-bebas': 'teknik', 'sahut-irama': 'ritme',
    'manajemen-pertunjukan': 'kepemimpinan', 'antrean-kantin': null,
    'resep-bertahap': null, 'rias-panggung': 'ekspresi',
    perpustakaan: 'hafalan', 'eksperimen-ipa': null, 'peta-jakarta': null,
    bahasa: 'hafalan', berkebun: null, 'improvisasi-selendang': 'ekspresi'
  };
  function mainkanMiniGame(type, title, difficulty, selesai) {
    type = tipeMiniGame(type);
    var root = document.getElementById('overlay-root') || document.body;
    var backdrop = el('div', 'mg-backdrop');
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title || 'Mini game');
    var wadah = el('div', 'mg-wadah');
    backdrop.appendChild(wadah);
    root.appendChild(backdrop);
    var sudah = false;
    function done(hasil) {
      if (sudah) return;
      sudah = true;
      backdrop.remove();
      selesai(hasil || { type: type, score: 0, skipped: true, effects: {}, pesan: '' });
    }
    var opts = {
      title: title, difficulty: clamp(angka(difficulty, 1), 1, 3),
      easy: !!settings.modeMudah, sim: state ? state.sim : null, onSfx: sfx,
      kurangiAnimasi: !!settings.kurangiAnimasi
    };
    var jalan = false;
    (Array.isArray(window.SelendangMiniGamePacks) ? window.SelendangMiniGamePacks : [])
      .forEach(function (pack) {
        if (jalan || !pack || typeof pack.start !== 'function') return;
        if (!daftar(pack.types).some(function (t) { return t.id === type; })) return;
        try { jalan = pack.start(wadah, type, opts, done) !== false; } catch (e) { jalan = false; }
      });
    var mg = window.SelendangMiniGames;
    if (!jalan && mg && typeof mg.start === 'function' &&
        daftar(mg.types).some(function (t) { return t.id === type; })) {
      try { mg.start(wadah, type, opts, done); jalan = true; } catch (e) { jalan = false; }
    }
    if (!jalan) {
      /* Berkas mini game belum ada: jujur dan bisa dilewati, bukan pura-pura. */
      var panel = el('div', 'card gate-card');
      panel.style.margin = 'auto';
      panel.appendChild(el('h3', null, title || rapi(type)));
      panel.appendChild(el('p', 'muted', 'Mini game ini belum termuat. Cerita tetap bisa dilanjutkan tanpa hukuman apa pun.'));
      panel.appendChild(button('btn primary', 'Lewati', function () {
        done({ type: type, score: 0, combo: 0, skipped: true, effects: {}, pesan: 'Mini game dilewati.' });
      }));
      wadah.appendChild(panel);
    }
  }
  /* Effects mini game sudah diskalakan minigames-v2 (termasuk statistik),
     jadi engine tidak menambah bonus statistik kedua; yang ditambah hanya
     kemampuan yang memang dilatih permainan itu. */
  function applyMinigameResult(type, result) {
    if (!state || !result || result.skipped) return;
    type = tipeMiniGame(result.type || type);
    terapkanEffects(result.effects || {});
    var skor = clamp(angka(result.score), 0, 100);
    var k = KEMAMPUAN_MG[type];
    if (k && state.sim && state.sim.kemampuan) {
      state.sim.kemampuan[k] = clamp(angka(state.sim.kemampuan[k]) +
        (skor >= 85 ? 4 : skor >= 65 ? 3 : skor >= 40 ? 2 : 1), 0, 100);
    }
    if ((type === 'belajar' || type === 'eksperimen-ipa' || type === 'bahasa' ||
         type === 'perpustakaan') && state.sim) {
      state.sim.sekolah.pemahaman = clamp(angka(state.sim.sekolah.pemahaman) + (skor >= 65 ? 3 : 1), 0, 100);
      state.sim.sekolah.pr = clamp(angka(state.sim.sekolah.pr) - (skor >= 65 ? 8 : 3), 0, 100);
    }
    if (type === 'pemulihan' && state.sim) {
      state.sim.nyeri = clamp(angka(state.sim.nyeri) - (skor >= 65 ? 6 : 2), 0, 100);
    }
    rapikanSim();
  }
  function renderMinigameGate(stage, item) {
    ui.auto = false;
    var type = tipeMiniGame(item.minigame);
    var info = jenisMiniGame().filter(function (t) { return t.id === type; })[0] || { id: type, nama: rapi(type) };
    var zone = el('div', 'choice-zone');
    var card = el('div', 'card gate-card');
    card.innerHTML = '<p class="jenis">' + esc(namaDari(info)) + ' · Tingkat ' +
      clamp(angka(item.difficulty, 1), 1, 3) + '</p>' +
      '<h3>' + esc(item.title || namaDari(info)) + '</h3>' +
      '<p class="muted">' + esc(descDari(info)) + '</p>' +
      '<p class="muted">Mode Mudah dan Lewati selalu ada di dalam permainan.</p>';
    var row = el('div', 'row');
    row.style.justifyContent = 'center';
    row.appendChild(button('btn primary', 'Mainkan', function () {
      mainkanMiniGame(type, item.title || namaDari(info), item.difficulty || 1, function (hasil) {
        applyMinigameResult(type, hasil);
        state.backlog.push({ who: 'narasi', text: hasil.skipped
          ? 'Latihan “' + (item.title || namaDari(info)) + '” dilewati.'
          : 'Latihan “' + (item.title || namaDari(info)) + '” selesai. ' + (hasil.pesan || '') });
        consume();
        renderGame();
        if (!hasil.skipped && hasil.pesan) toast(hasil.pesan, 3600);
      });
    }));
    row.appendChild(button('btn', 'Lewati', function () { consume(); renderGame(); }));
    card.appendChild(row);
    zone.appendChild(card);
    zone.appendChild(controlsRow({}));
    stage.appendChild(zone);
  }
  function renderFinished() {
    stopTimers(); ui.layar = 'tamat'; ui.hub = false;
    var e = endingChapter(state.endingId);
    if (state.endingId && !profile.endings[state.endingId]) {
      profile.endings[state.endingId] = Date.now(); saveProfile();
    }
    setMood(state.endingId === 'good' ? 'panggung' : 'sedih');
    app.innerHTML = '';
    var card = el('section', 'chapter-card');
    card.innerHTML =
      '<img class="hias pixel" src="' + esc(selendangSrc()) + '" alt="">' +
      '<p class="bab-ke">Tamat</p>' +
      '<h2>' + esc(e ? (e.title || 'Ending') : 'Akhir Perjalanan') + '</h2>' +
      '<p class="sub">Terima kasih sudah menemani Mikayla dari selendang pertama, dapur rumah, ' +
      'dan hari-hari pemulihan, sampai panggung terakhir. Jalan lain selalu bisa dicoba — ' +
      'pilihan yang berbeda, lengkungan yang berbeda.</p>' +
      '<div class="gigi-balang orn" aria-hidden="true"></div>';
    var row = el('div', 'row');
    row.style.cssText = 'justify-content:center;margin-top:18px';
    if (state.endingId === 'good') {
      row.appendChild(button('btn primary', 'Hidup Bebas', function () { mulaiHidupBebas(state); }));
    }
    row.appendChild(button(state.endingId === 'good' ? 'btn' : 'btn primary',
      'Kembali ke Menu', showTitle));
    row.appendChild(button('btn', 'Perjalanan Baru+', function () {
      confirmModal('Perjalanan Baru+?',
        'Cerita dimulai lagi dari kelas 4 SD dengan kemampuan awal yang lebih matang. Slot manual, galeri, ilustrasi, dan ending tetap aman.',
        'Ya, Mulai Lagi', mulaiNgPlus);
    }));
    row.appendChild(button('btn', 'Lihat Ending', showEndings));
    row.appendChild(button('btn', 'Galeri Kenangan', showGallery));
    card.appendChild(row);
    app.appendChild(card);
    sfx(state.endingId === 'good' ? 'tepuk' : 'lonceng');
  }

  /* ---------------- HUB HARI ---------------- */
  var HUB_TAB = [
    ['hari', 'Hari'], ['peta', 'Peta'], ['tugas', 'Tugas'],
    ['makan', 'Makan & Jajan'], ['tas', 'Tas'], ['tubuh', 'Tubuh'],
    ['jurnal', 'Jurnal'], ['koleksi', 'Koleksi'], ['diri', 'Diri']
  ];
  var IKON_ADA = { /* hanya berkas ikon yang benar-benar ada di assets-v2 */
    'ikon-nasi': 'ikon-nasi', 'ikon-sup': 'ikon-nasi', 'ikon-lauk': 'ikon-ayam',
    'ikon-sayur': 'ikon-nasi', 'ikon-mi': 'ikon-bakso', 'ikon-jajanan': 'ikon-jajanan',
    'ikon-kue': 'ikon-jajanan', 'ikon-camilan': 'ikon-roti', 'ikon-roti': 'ikon-roti',
    'ikon-buah': 'ikon-buah', 'ikon-bekal': 'ikon-tas', 'ikon-air': 'ikon-air',
    'ikon-minuman': 'ikon-teh', 'ikon-buku': 'ikon-buku', 'ikon-selendang': 'ikon-selendang',
    'ikon-hafalan': 'ikon-buku', 'ikon-sekolah': 'ikon-buku', 'ikon-sanggar': 'ikon-gambang',
    'ikon-pimpin': 'ikon-selendang', 'ikon-kostum': 'ikon-selendang',
    'ikon-istirahat': 'ikon-bunga', 'ikon-taman': 'ikon-bunga', 'ikon-rumah': 'ikon-bunga',
    'ikon-teman': 'ikon-bunga', 'ikon-jalan': 'ikon-jam', 'ikon-jurnal': 'ikon-buku',
    'ikon-musik': 'ikon-gambang', 'ikon-klinik': 'ikon-perban', 'ikon-pulih': 'ikon-perban'
  };
  /* Ikon V3 hanya bila ada di manifest; selain itu peta ikon V2 yang
     memang ada; yang tidak ada di mana pun tidak digambar (nol 404). */
  function ikonSrc(nama) {
    if (!nama) return '';
    var n = String(nama).replace(/\.png$/i, '');
    var id = n.replace(/^ikon-/, '');
    if (asetV4Ada('ikon-' + id + '.png')) return 'assets-v4/ikon-' + id + '.png';
    if (asetV3Ada('ikon-' + id + '.png')) return 'assets-v3/ikon-' + id + '.png';
    var padanan = { bekal: 'kotak-bekal', air: 'botol-minum', foto: 'kamera',
      lampu: 'lampu-panggung', peta: 'pin-peta', batik: 'kain-batik',
      jahit: 'jarum', kostum: 'kebaya', masak: 'soto', celengan: 'kotak-bekal',
      'bersih-sanggar': 'kipas', pemanasan: 'selendang-kuning',
      'alat-musik': 'gendang', 'pasar-belanja': 'kerak-telor' }[id];
    if (padanan && asetV4Ada('ikon-' + padanan + '.png')) return 'assets-v4/ikon-' + padanan + '.png';
    if (padanan && asetV3Ada('ikon-' + padanan + '.png')) return 'assets-v3/ikon-' + padanan + '.png';
    var berkas = IKON_ADA[n] || IKON_ADA['ikon-' + id];
    return berkas ? 'assets-v2/' + berkas + '.png' : '';
  }
  function ikonHTML(nama) {
    var src = ikonSrc(nama);
    return src ? '<img class="ikon pixel" src="' + esc(src) + '" alt="">' : '';
  }
  function openHub(tab) {
    if (!state) return;
    ui.auto = false;
    ui.hub = true;
    ui.hubTab = HUB_TAB.some(function (t) { return t[0] === tab; }) ? tab : 'hari';
    if (ui.hubTab !== 'peta') ui.diLokasi = false;
    renderHub();
  }
  function closeHub() {
    state.diHub = false; ui.hub = false; ui.pesan = null;
    ui.diLokasi = false; ui.interaksi = null;
    sfx('halaman');
    renderGame();
  }
  function segarkanHub(hasil, bunyi) {
    ui.pesan = hasil;
    sfx(hasil && hasil.ok ? (bunyi || 'klik') : 'gagal-lembut');
    var body = app.querySelector('.screen-body');
    var gulir = body ? body.scrollTop : 0;
    autosave();
    renderHub();
    var baru = app.querySelector('.screen-body');
    if (baru) baru.scrollTop = gulir;
    if (hasil && hasil.pesan) toast(hasil.pesan, 4200);
  }
  function tidurHub() {
    var h = hasilAksi(panggilSim('sleep', state.sim), 'Pagi baru.');
    if (h.ok) {
      var e = panggilSim('randomEvent', state.sim);
      if (e && e.ok && e.pesan) h.pesan += ' ' + e.pesan;
      rapikanSim();
    }
    if (h.ok) { state.world.lokasi = 'kamar'; ui.lokasi = 'kamar'; }
    segarkanHub(h, 'tidur');
  }
  function renderHub() {
    stopTimers(); ui.layar = 'hub';
    if (!state.sim) state.sim = buatSim('Kelas 4 SD');
    rapikanSim();
    state.world = lengkapiDunia(state.world);
    if (!(ui.hubTab === 'peta' && ui.diLokasi)) {
      setMood(cederaAktif(state.sim) ? 'pemulihan' : 'rumah');
      bunyiSuasana(ui.hubTab === 'peta' ? 'peta' : 'rumah');
    }
    autosave();
    app.innerHTML = '';
    var screen = el('section', 'screen hub');
    var head = el('div', 'screen-head');
    head.appendChild(button('back-btn', 'Menu', function () { autosave(); showTitle(); }, 'Kembali ke menu utama'));
    head.appendChild(el('h2', null, 'Hari Mikayla'));
    var status = el('div', 'hub-status');
    status.innerHTML = '<div class="hud">' + hudHTML(state.sim) + '</div>';
    var tabs = el('div', 'hub-tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Bagian hari Mikayla');
    HUB_TAB.forEach(function (t) {
      var b = button('hub-tab', t[1], function () {
        sfx('klik'); ui.hubTab = t[0];
        if (t[0] !== 'peta') ui.diLokasi = false;
        renderHub();
      });
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', ui.hubTab === t[0] ? 'true' : 'false');
      tabs.appendChild(b);
    });
    var body = el('div', 'screen-body');
    var inner = el('div', 'inner');
    body.appendChild(inner);
    var gigi = el('div', 'gigi-balang'); gigi.setAttribute('aria-hidden', 'true');
    var foot = el('div', 'hub-foot panel-kayu');
    foot.appendChild(button('btn', 'Tidur', tidurHub));
    foot.appendChild(state.mode === 'bebas'
      ? button('btn primary', 'Jalani Hari Ini', function () {
          ui.hubTab = 'peta'; ui.diLokasi = false; sfx('buka'); renderHub();
        }, 'Hidup bebas: buka peta hari ini')
      : button('btn primary', 'Lanjut Cerita', closeHub));
    screen.appendChild(head); screen.appendChild(gigi); screen.appendChild(status);
    screen.appendChild(tabs); screen.appendChild(body); screen.appendChild(foot);
    app.appendChild(screen);

    if (ui.pesan && ui.pesan.pesan) {
      inner.appendChild(el('div', 'hub-pesan' + (ui.pesan.ok ? '' : ' gagal'), ui.pesan.pesan));
    }
    ({ hari: hubHari, peta: hubPeta, tugas: hubTugas, makan: hubMakan,
       tas: hubTas, tubuh: hubTubuh, jurnal: hubJurnal, koleksi: hubKoleksi,
       diri: hubDiri }[ui.hubTab] || hubHari)(inner);
    if (ui.gulirKe) {
      var tujuan = inner.querySelector(ui.gulirKe);
      ui.gulirKe = null;
      if (tujuan) tujuan.scrollIntoView({ block: 'start',
        behavior: settings.kurangiAnimasi ? 'auto' : 'smooth' });
    }
  }
  function meterRow(label, nilai, kelas, satuan) {
    var n = clamp(Math.round(angka(nilai)), 0, 100);
    var w = el('div', 'meter-row');
    w.innerHTML = '<div class="top"><span>' + esc(label) + '</span><span class="nilai">' + n +
      esc(satuan || '') + '</span></div><div class="meter"><i class="' + (kelas || 'isi-umum') +
      '" style="width:' + n + '%"></i></div>';
    return w;
  }
  function kesiapanTeks() {
    var p = panggilSim('performance', state.sim);
    return (p && p.label) ? p.label : 'Dijaga pelan-pelan';
  }

  function hubHari(inner) {
    var sim = state.sim;
    var atas = el('div', 'card');
    atas.innerHTML = '<h3>' + esc(tanggalSim(sim)) + '</h3>' +
      '<p class="muted">Pukul ' + jamLabel(sim) + ' · ' + esc(cuacaLabel(sim)) + ' · ' +
      esc(tubuhTeks(sim)) + '. Suasana hati: ' + esc(moodTeks(sim).toLowerCase()) +
      '. Kesiapan tampil: ' + esc(kesiapanTeks().toLowerCase()) + '.</p>' +
      '<p class="muted">' + (state.diHub
        ? 'Hari di antara bab ini milikmu: sekolah, makan, latihan, istirahat — lalu Lanjut Cerita kapan saja.'
        : 'Jeda sebentar dari cerita. Posisi ceritamu tidak berubah; Lanjut Cerita membawamu kembali persis ke baris tadi.') + '</p>';
    inner.appendChild(atas);
    inner.appendChild(kartuPetaRingkas());

    var namaKelompok = { sekolah: 'Sekolah & Belajar', latihan: 'Latihan', sanggar: 'Di Sanggar',
      pulih: 'Istirahat & Pulih', keluarga: 'Keluarga', teman: 'Teman', perjalanan: 'Perjalanan' };
    var kelompok = {}, urutan = [];
    kegiatanSemua().forEach(function (a) {
      var k = a.kategori || a.lokasi || 'lainnya';
      if (!kelompok[k]) { kelompok[k] = []; urutan.push(k); }
      kelompok[k].push(a);
    });
    if (!urutan.length) inner.appendChild(el('p', 'muted', 'Daftar kegiatan belum termuat. Makanan rumah dan cerita tetap tersedia.'));
    urutan.forEach(function (k) {
      inner.appendChild(el('h3', 'seksi-judul', namaKelompok[k] || rapi(k)));
      var grid = el('div', 'kartu-grid');
      kelompok[k].forEach(function (a) {
        var card = el('article', 'card aksi-kartu');
        card.innerHTML = '<div class="kartu-atas">' + ikonHTML(a.ikon) +
          '<h3>' + esc(namaDari(a)) + '</h3></div>' +
          '<div class="efek-baris"><span class="lencana">' + angka(a.durasi || a.menit, 60) + ' menit</span>' +
          (a.intensitas ? '<span class="lencana">Latihan ' + esc(a.intensitas) + '</span>' : '') +
          (a.hariSekolahSaja ? '<span class="lencana">Hari sekolah</span>' : '') + '</div>' +
          '<p class="desc">' + esc(descDari(a)) + '</p>';
        var row = el('div', 'row');
        row.appendChild(button('btn small primary', 'Jalani', function () {
          segarkanHub(hasilAksi(panggilSim('doActivity', state.sim, a.id,
            { pemanasan: true, pendinginan: true }), namaDari(a) + ' selesai.'),
            a.kategori === 'latihan' ? 'gambang' : 'klik');
        }, 'Jalani ' + namaDari(a)));
        card.appendChild(row);
        grid.appendChild(card);
      });
      inner.appendChild(grid);
    });

    var celengan = el('div', 'card');
    celengan.innerHTML = '<h3>Celengan</h3><p class="muted">Uang saku ' + esc(rupiah(sim.uang)) +
      ' · tabungan ' + esc(rupiah(sim.tabungan)) +
      '. Makanan rumah selalu gratis, jadi menabung tidak pernah membuat Mikayla lapar.</p>';
    var crow = el('div', 'row');
    crow.appendChild(button('btn small', 'Tabung Rp5.000', function () {
      segarkanHub(hasilAksi(panggilSim('saveMoney', state.sim, 5000), 'Masuk celengan.'), 'koin');
    }));
    crow.appendChild(button('btn small', 'Ambil Rp5.000', function () {
      segarkanHub(hasilAksi(panggilSim('withdrawSavings', state.sim, 5000), 'Diambil dari celengan.'), 'koin');
    }));
    crow.appendChild(button('btn small green', 'Tidur Sampai Pagi', tidurHub));
    celengan.appendChild(crow);
    inner.appendChild(celengan);
  }

  function efekMakanan(f) {
    return [['Kenyang', f.kenyang], ['Minum', f.hidrasi], ['Stamina', f.stamina], ['Hati', f.mood]]
      .filter(function (x) { return angka(x[1]) > 0; })
      .map(function (x) { return '<span class="lencana">' + x[0] + ' +' + Math.round(x[1]) + '</span>'; }).join('');
  }
  function hargaMakanan(f, shopId) {
    var s = Sim();
    if (s && typeof s.priceAt === 'function') {
      try { return angka(s.priceAt(f, shopId), angka(f.harga)); } catch (e) {}
    }
    return shopId === 'rumah' || shopId === 'bekal' ? 0 : angka(f.harga);
  }
  function makanSekarang(f, opts) {
    segarkanHub(hasilAksi(panggilSim('eat', state.sim, f.id, opts), namaDari(f) + ' habis dengan nikmat.'),
      f.kategori === 'minuman' ? 'minum' : 'makan');
  }
  function hubMakan(inner) {
    var toko = tokoSemua();
    if (!toko.some(function (t) { return String(t.id) === ui.toko; })) ui.toko = toko.length ? String(toko[0].id) : 'rumah';
    var pilihan = el('div', 'toko-pilihan');
    pilihan.setAttribute('role', 'group');
    pilihan.setAttribute('aria-label', 'Tempat makan dan jajan');
    toko.forEach(function (t) {
      var b = button('hub-tab', namaDari(t), function () { sfx('klik'); ui.toko = String(t.id); renderHub(); });
      b.setAttribute('aria-selected', ui.toko === String(t.id) ? 'true' : 'false');
      pilihan.appendChild(b);
    });
    inner.appendChild(pilihan);
    var aktif = toko.filter(function (t) { return String(t.id) === ui.toko; })[0] || {};
    inner.appendChild(el('p', 'muted', descDari(aktif) +
      (typeof aktif.jamBuka === 'number' && aktif.jamTutup - aktif.jamBuka < 1440
        ? ' Buka pukul ' + jamLabel({ menit: aktif.jamBuka }) + '–' + jamLabel({ menit: aktif.jamTutup % 1440 }) + '.'
        : ' Selalu buka.') +
      ' Uang saku: ' + rupiah(state.sim.uang) + '.'));
    var daftarMakan = makananSemua().filter(function (f) {
      return !Array.isArray(f.sumber) || f.sumber.indexOf(ui.toko) >= 0;
    });
    if (!daftarMakan.length) {
      inner.appendChild(el('p', 'muted', 'Belum ada daftar makanan di tempat ini. Dapur rumah tetap jadi jalan aman.'));
      return;
    }
    var grid = el('div', 'kartu-grid');
    daftarMakan.forEach(function (f) {
      var harga = hargaMakanan(f, ui.toko);
      var card = el('article', 'card aksi-kartu');
      card.innerHTML = '<div class="kartu-atas">' + ikonHTML(f.ikon) +
        '<h3>' + esc(namaDari(f)) + '</h3></div>' +
        '<div class="efek-baris"><span class="lencana ' + (harga ? 'harga' : 'gratis') + '">' +
        (harga ? esc(rupiah(harga)) : 'Gratis') + '</span><span class="lencana">' +
        esc(rapi(f.kategori || '')) + '</span>' + efekMakanan(f) + '</div>' +
        '<p class="desc">' + esc(descDari(f)) + '</p>';
      var row = el('div', 'row');
      if (ui.toko === 'rumah') {
        row.appendChild(button('btn small primary', 'Makan', function () {
          makanSekarang(f, { sumber: 'rumah' });
        }, 'Makan ' + namaDari(f) + ' di rumah'));
      } else if (ui.toko === 'bekal') {
        row.appendChild(button('btn small primary', 'Ambil Bekal', function () {
          segarkanHub(hasilAksi(panggilSim('buy', state.sim, f.id, 'bekal'), 'Bekal masuk tas.'), 'jajan');
        }, 'Ambil bekal ' + namaDari(f)));
        row.appendChild(button('btn small', 'Makan', function () {
          makanSekarang(f, { sumber: 'bekal' });
        }, 'Makan bekal ' + namaDari(f)));
      } else {
        row.appendChild(button('btn small primary', 'Beli', function () {
          segarkanHub(hasilAksi(panggilSim('buy', state.sim, f.id, ui.toko), namaDari(f) + ' masuk tas.'), 'koin');
        }, 'Beli ' + namaDari(f)));
        row.appendChild(button('btn small', 'Beli & Makan', function () {
          var b = hasilAksi(panggilSim('buy', state.sim, f.id, ui.toko));
          if (!b.ok) { segarkanHub(b); return; }
          makanSekarang(f, {});
        }, 'Beli dan makan ' + namaDari(f)));
      }
      card.appendChild(row);
      grid.appendChild(card);
    });
    inner.appendChild(grid);
  }

  function hubTas(inner) {
    var tas = state.sim.tas || {};
    var isi = Object.keys(tas).filter(function (id) { return angka(tas[id]) > 0; });
    inner.appendChild(el('p', 'muted', 'Bekal dan jajanan yang dibawa Mikayla. Makan sendiri boleh, berbagi dengan teman juga boleh — dua-duanya baik.'));
    if (!isi.length) {
      var kosong = el('div', 'card');
      kosong.innerHTML = '<h3>Tasnya kosong</h3><p class="muted">Tidak apa-apa. Dapur rumah selalu gratis, bekal disiapkan lagi setiap pagi, dan warung tidak ke mana-mana.</p>';
      kosong.appendChild(button('btn small primary', 'Ke Makan & Jajan', function () { ui.hubTab = 'makan'; renderHub(); }));
      inner.appendChild(kosong);
      return;
    }
    var grid = el('div', 'kartu-grid');
    isi.forEach(function (id) {
      var f = makananById(id) || { id: id, nama: rapi(id), desc: '' };
      var card = el('article', 'card aksi-kartu');
      card.innerHTML = '<div class="kartu-atas">' + ikonHTML(f.ikon) +
        '<h3>' + esc(namaDari(f)) + '</h3><span class="lencana harga">× ' + angka(tas[id]) + '</span></div>' +
        '<div class="efek-baris">' + efekMakanan(f) + '</div>' +
        '<p class="desc">' + esc(descDari(f)) + '</p>';
      var row = el('div', 'row');
      row.appendChild(button('btn small primary', 'Makan', function () { makanSekarang(f, {}); },
        'Makan ' + namaDari(f) + ' dari tas'));
      ['Rani', 'Salsa', 'Ibu'].forEach(function (siapa) {
        row.appendChild(button('btn small', 'Bagi ' + siapa, function () {
          var h = hasilAksi(panggilSim('share', state.sim, f.id, siapa), 'Dibagi dengan ' + siapa + '.');
          /* Kedekatan tumbuh dari kebiasaan, bukan dari menumpuk jajanan:
             hanya berbagi pertama tiap hari yang menyentuh cerita. */
          if (h.ok && state.berbagiHari !== state.sim.hari) {
            state.berbagiHari = state.sim.hari;
            terapkanEffects(siapa === 'Ibu' ? { ibu: 1 } : { kelompok: 1 });
          }
          segarkanHub(h, 'makan');
        }, 'Berbagi ' + namaDari(f) + ' dengan ' + siapa));
      });
      card.appendChild(row);
      grid.appendChild(card);
    });
    inner.appendChild(grid);
  }

  function hubTubuh(inner) {
    var sim = state.sim, c = sim.cedera || {};
    var aktif = cederaAktif(sim);
    var atas = el('div', 'card ' + (aktif ? 'cedera-kartu' : 'sehat-kartu'));
    atas.innerHTML = '<h3>' + esc(tubuhTeks(sim)) + '</h3>' +
      (aktif
        ? '<p class="muted">Yang sedang dijaga: ' + esc(c.bagian || 'kaki') + ' · tahap ' +
          esc(String(c.status || 'cedera').replace(/-/g, ' ')) +
          (angka(c.hariSisa) > 0 ? ' · kira-kira ' + Math.ceil(c.hariSisa) + ' hari lagi untuk tahap ini' : '') +
          (c.diperiksa ? ' · sudah diperiksa ditemani ibu' : '') +
          '. Latihan fisik dibatasi Kak Lia sampai tahapnya turun; mengamati, musik, jurnal, makan, dan tidur tetap terbuka. Pemulihan tidak dikunci uang.</p>'
        : '<p class="muted">Tidak ada cedera yang sedang berjalan. Pemanasan, makan, minum, dan tidur yang cukup adalah cara tubuh tetap diajak kerja sama.</p>') +
      '<p class="muted">Kesiapan tampil: ' + esc(kesiapanTeks()) + '.</p>';
    inner.appendChild(atas);

    var kolom = el('div', 'dua-kolom');
    var kiri = el('div', 'card'); kiri.appendChild(el('h3', null, 'Tenaga'));
    [['Stamina', sim.stamina, 'isi-stamina'], ['Kenyang', sim.kenyang, 'isi-kenyang'],
     ['Cukup minum', sim.hidrasi, 'isi-umum'], ['Tidur', sim.tidur, 'isi-umum'],
     ['Kesehatan', sim.kesehatan, 'isi-stamina']
    ].forEach(function (m) { kiri.appendChild(meterRow(m[0], m[1], m[2])); });
    var kanan = el('div', 'card'); kanan.appendChild(el('h3', null, 'Hati & Beban'));
    [['Suasana hati', sim.mood, 'isi-mood'], ['Motivasi', sim.motivasi, 'isi-kenyang'],
     ['Fokus', sim.fokus, 'isi-umum'], ['Nyeri', sim.nyeri, 'isi-nyeri'],
     ['Risiko cedera', sim.risiko, 'isi-nyeri'], ['Stres', sim.stres, 'isi-nyeri']
    ].forEach(function (m) { kanan.appendChild(meterRow(m[0], m[1], m[2])); });
    kolom.appendChild(kiri); kolom.appendChild(kanan);
    inner.appendChild(kolom);

    inner.appendChild(el('h3', 'seksi-judul', aktif ? 'Jalan Pulih' : 'Merawat Badan'));
    var aksi = daftar(Sim() && Sim().RECOVERY_ACTIONS);
    if (!aksi.length) {
      aksi = [{ id: 'istirahat', nama: 'Istirahat penuh' }, { id: 'ngobrol-ibu', nama: 'Cerita ke ibu' },
              { id: 'jurnal', nama: 'Tulis jurnal' }, { id: 'musik', nama: 'Dengarkan musik' }];
    }
    var grid = el('div', 'kartu-grid');
    aksi.forEach(function (a) {
      var card = el('article', 'card aksi-kartu');
      card.innerHTML = '<div class="kartu-atas">' + ikonHTML(a.ikon) +
        '<h3>' + esc(namaDari(a)) + '</h3></div><p class="desc">' + esc(descDari(a)) + '</p>';
      var row = el('div', 'row');
      row.appendChild(button('btn small primary', 'Jalani', function () {
        segarkanHub(hasilAksi(panggilSim('recover', state.sim, a.id), namaDari(a) + ' selesai.'), 'halaman');
      }, 'Jalani ' + namaDari(a)));
      card.appendChild(row);
      grid.appendChild(card);
    });
    inner.appendChild(grid);
    var tidur = el('div', 'card');
    tidur.innerHTML = '<h3>Tidur</h3><p class="muted">Hari yang baik juga butuh akhir. Tidur mengembalikan tenaga, memajukan pemulihan, dan menyiapkan uang saku serta bekal besok pagi.</p>';
    tidur.appendChild(button('btn small green', 'Tidur Sampai Pagi', tidurHub));
    inner.appendChild(tidur);
  }

  function hubJurnal(inner) {
    var sim = state.sim, list = chapters();
    var kal = el('div', 'card');
    kal.innerHTML = '<h3>Kalender</h3>' +
      '<p><strong>' + esc(tanggalSim(sim)) + '</strong></p>' +
      '<p class="muted">Hari ke-' + angka(sim.hari, 1) + ' yang dijalani · pukul ' + jamLabel(sim) +
      ' · ' + esc(cuacaLabel(sim)) + ' · ' + esc(sim.fase || '') + '.</p>' +
      '<p class="muted">' + (state.mode === 'ending' ? 'Panggung terakhir sedang berjalan.'
        : 'Cerita: bab ' + (state.chapterIdx + 1) + ' dari ' + list.length +
          (list[state.chapterIdx] ? ' — ' + esc(list[state.chapterIdx].title || '') : '') +
          '. Kenangan terbuka: ' + Object.keys(profile.galeri).length + '.') + '</p>';
    inner.appendChild(kal);
    var krow = el('div', 'row');
    krow.appendChild(button('btn small primary', 'Kalender, Quest & Janji', function () {
      ui.hubTab = 'tugas'; renderHub();
    }));
    krow.appendChild(button('btn small', 'Buka Peta', function () {
      ui.hubTab = 'peta'; ui.diLokasi = false; renderHub();
    }));
    kal.appendChild(krow);
    inner.appendChild(el('h3', 'seksi-judul', 'Jurnal Mikayla'));
    var entri = (sim.jurnal || []).slice().reverse();
    if (!entri.length) {
      inner.appendChild(el('p', 'muted', 'Halamannya masih bersih. Kejadian hari-hari, fase baru, dan langkah pemulihan akan tercatat di sini.'));
      return;
    }
    var card = el('div', 'card');
    entri.slice(0, 80).forEach(function (j) {
      var item = el('div', 'jurnal-item');
      if (typeof j === 'string') item.appendChild(el('p', null, j));
      else {
        item.appendChild(el('div', 'kapan', j.tanggal || ('Hari ' + angka(j.hari, 1) + (j.fase ? ' · ' + j.fase : ''))));
        item.appendChild(el('p', null, j.teks || j.pesan || j.judul || ''));
      }
      card.appendChild(item);
    });
    inner.appendChild(card);
  }

  function kataHubungan(nilai, kalimat) {
    var n = angka(nilai, 55);
    return n >= 78 ? kalimat[0] : n >= 62 ? kalimat[1] : n >= 46 ? kalimat[2] : n >= 32 ? kalimat[3] : kalimat[4];
  }
  function hubDiri(inner) {
    var sim = state.sim;
    var kolom = el('div', 'dua-kolom');
    var k = el('div', 'card'); k.appendChild(el('h3', null, 'Kemampuan Tari'));
    [['Hafalan koreografi', 'hafalan'], ['Ritme', 'ritme'], ['Teknik', 'teknik'],
     ['Ekspresi', 'ekspresi'], ['Kepemimpinan', 'kepemimpinan']
    ].forEach(function (m) { k.appendChild(meterRow(m[0], sim.kemampuan[m[1]], 'isi-kenyang')); });
    k.appendChild(el('p', 'muted', 'Kesiapan tampil: ' + kesiapanTeks() + '.'));
    var s = el('div', 'card'); s.appendChild(el('h3', null, 'Sekolah'));
    s.appendChild(meterRow('Pemahaman pelajaran', sim.sekolah.pemahaman, 'isi-umum'));
    s.appendChild(meterRow('Energi belajar', sim.sekolah.energiBelajar, 'isi-stamina'));
    s.appendChild(meterRow('Beban PR', sim.sekolah.pr, 'isi-nyeri'));
    s.appendChild(el('p', 'muted', angka(sim.sekolah.pr) >= 65
      ? 'PR sedang menumpuk. Satu sore yang tenang bisa merapikannya.'
      : angka(sim.sekolah.pr) >= 30 ? 'Ada PR yang menunggu, masih dalam jangkauan.'
      : 'Tugas sekolah sedang rapi.'));
    kolom.appendChild(k); kolom.appendChild(s);
    inner.appendChild(kolom);

    inner.appendChild(el('h3', 'seksi-judul', 'Orang-Orang Mikayla'));
    var hubungan = [
      ['Ibu — Chevyta Larasati', kataHubungan(state.stats.ibu, [
        'Dapur rumah adalah tempat semua cerita pulang. Ibu tahu hampir semuanya, termasuk yang sulit dikatakan.',
        'Dekat dan saling percaya. Hal-hal penting biasanya sampai ke ibu, walau kadang harus menunggu waktu yang tepat.',
        'Hangat, tetapi ada hal-hal yang disimpan Mikayla sendiri lebih lama dari seharusnya.',
        'Sering ada jarak kecil di meja makan. Ibu menunggu; Mikayla belum selalu datang bercerita.',
        'Banyak yang tidak dikatakan. Rumah tetap rumah, tetapi pintunya terasa lebih berat dibuka.'])],
      ['Kak Lia, pelatih', kataHubungan(state.stats.pelatih, [
        'Kak Lia mempercayai penilaian Mikayla, dan Mikayla berani jujur soal tubuh maupun latihan.',
        'Kepercayaan yang kokoh. Koreksi diterima tanpa drama, pertanyaan dijawab sampai tuntas.',
        'Baik, walau Mikayla kadang masih menebak-nebak apa yang sebenarnya diharapkan pelatihnya.',
        'Ada ragu di antara hitungan. Beberapa hal penting belum pernah dibicarakan sampai selesai.',
        'Kepercayaan sedang retak. Latihan berjalan, tetapi rasanya seperti menari di lantai yang asing.'])],
      ['Rani, Salsa, dan kelompok', kataHubungan(state.stats.kelompok, [
        'Barisannya kompak di panggung dan di luar panggung. Bekal dibagi, karet rambut dipinjamkan, tidak ada yang ditinggal.',
        'Teman-teman yang bisa diandalkan. Salah hitungan ditertawakan sebentar, lalu diulang bersama.',
        'Cukup akrab, walau Mikayla kadang memilih berlatih sendiri daripada meminta ditemani.',
        'Ada jarak yang terasa saat formasi dibentuk. Beberapa anak menunggu dipanggil lebih dulu.',
        'Kelompoknya terasa pecah. Setiap orang menjaga selendangnya sendiri.'])],
      ['Mikayla dan tubuhnya', cederaAktif(sim)
        ? 'Sedang belajar mendengarkan. Istirahat bukan hukuman; itu bagian dari menari yang paling tidak terlihat.'
        : kataHubungan(state.stats.fisik, [
          'Tubuhnya diajak kerja sama: pemanasan, makan, minum, dan berhenti sebelum diminta berhenti.',
          'Umumnya dijaga dengan baik, walau sesekali masih ingin membuktikan sesuatu sekali lagi.',
          'Kadang didengarkan, kadang ditawar. Pegal sering dianggap bisa menunggu.',
          'Sering diminta lebih daripada yang diberikan kembali.',
          'Tubuhnya sudah lama meminta pelan-pelan, dan permintaannya terlalu sering ditunda.'])]
    ];
    var grid = el('div', 'kartu-grid');
    hubungan.forEach(function (h) {
      var card = el('article', 'card hubungan');
      card.appendChild(el('h3', null, h[0]));
      card.appendChild(el('p', null, h[1]));
      grid.appendChild(card);
    });
    inner.appendChild(grid);

    inner.appendChild(el('h3', 'seksi-judul', 'Pencapaian'));
    var katalog = [
      ['makan-teratur', 'Makan teratur tiga puluh kali'],
      ['suka-berbagi', 'Berbagi bekal lima kali'],
      ['selendang-mayang', 'Mencicipi es selendang mayang'],
      ['celengan', 'Celengan mencapai Rp50.000'],
      ['pulih', 'Pulih dan kembali menari dengan hati-hati']
    ];
    Object.keys(sim.pencapaian || {}).forEach(function (id) {
      if (!katalog.some(function (x) { return x[0] === id; })) {
        katalog.push([id, (sim.pencapaian[id] && sim.pencapaian[id].teks) || rapi(id)]);
      }
    });
    var daftarP = el('div', 'card');
    katalog.forEach(function (p) {
      var dapat = (sim.pencapaian || {})[p[0]];
      var item = el('div', 'pencapaian-item' + (dapat ? '' : ' terkunci'));
      item.style.padding = '8px 0';
      item.innerHTML = '<div class="tanda" aria-hidden="true">' + (dapat ? 'S' : '?') + '</div>' +
        '<div><strong>' + esc(p[1]) + '</strong><p class="muted" style="margin:2px 0 0">' +
        (dapat ? 'Terbuka pada hari ke-' + angka(dapat.hari, 1) + (dapat.fase ? ' · ' + esc(dapat.fase) : '') + '.'
               : 'Masih menunggu dijalani, bukan dikejar terburu-buru.') + '</p></div>';
      daftarP.appendChild(item);
    });
    inner.appendChild(daftarP);
  }

  /* =====================================================================
     V3: aset manifest, CG, dunia hidup, peta, interaksi, tugas
     ===================================================================== */

  /* ---------------- pemilih aset (manifest, nol 404) ---------------- */
  var LATAR_JATUH = {
    'ruang-keluarga': 'rumah', teras: 'rumah', halte: 'transportasi',
    'panggung-kecil': 'panggung', sd: 'sekolah-sd', smp: 'sekolah-smp',
    pemulihan: 'klinik', sekolah: 'sekolah-sd', kelas: 'kelas-sd',
    gang: 'jalan', kota: 'jalan', festival: 'ancol', kantor: 'walkot',
    museum: 'perpustakaan', 'toko-kain': 'pasar', 'toko-tari': 'sanggar',
    'pasar-malam': 'pasar', stasiun: 'transportasi', lapangan: 'taman',
    'lab-ipa': 'kelas-smp', 'ruang-musik': 'kelas-smp', kebun: 'taman',
    'rumah-rani': 'rumah', 'aula-sekolah': 'panggung'
  };
  var KARAKTER_JATUH = {
    bila: 'anggota1', tia: 'anggota2', sekar: 'anggota1',
    'teman-sd': 'rani', 'teman-smp': 'salsa', pustakawan: 'guru',
    'penjual-pasar': 'penjual', 'mikayla-latihan': 'mikayla-sd',
    'penjaga-museum': 'guru', penjahit: 'guru', 'penjual-kain': 'penjual',
    'petugas-stasiun': 'penjual', 'guru-ipa': 'guru', 'guru-musik': 'guru',
    'ibu-rani': 'guru', 'tukang-kebun': 'penjual', dina: 'anggota1',
    citra: 'anggota2', 'penjual-jajan': 'penjual'
  };
  var _manifestV3 = null, _manifestV4 = null, _cgV3 = null, _interaksiV3 = null;
  function bacaManifest(namaGlobal) {
    var berkas = {}, cgs = [];
    function kumpul(v, dalam) {
      if (!v || dalam > 6) return;
      if (typeof v === 'string') {
        if (/\.(png|webp|jpe?g|svg)$/i.test(v)) berkas[v.split('/').pop()] = true;
        return;
      }
      if (Array.isArray(v)) { v.forEach(function (x) { kumpul(x, dalam + 1); }); return; }
      if (typeof v === 'object') {
        Object.keys(v).forEach(function (k) { kumpul(v[k], dalam + 1); });
      }
    }
    namaGlobal.forEach(function (nama) {
      var m = window[nama];
      if (!m || typeof m !== 'object') return;
      kumpul(m, 0);
      if (Array.isArray(m.cgs)) cgs = cgs.concat(m.cgs);
    });
    return { berkas: berkas, cgs: cgs };
  }
  function manifestV3() {
    if (!_manifestV3) {
      _manifestV3 = bacaManifest(['SELENDANG_ASSETS_V3',
        'SELENDANG_ASSETS_V3_CHARACTERS', 'SELENDANG_ASSETS_V3_WORLD']);
    }
    return _manifestV3;
  }
  function manifestV4() {
    if (!_manifestV4) {
      _manifestV4 = bacaManifest(['SELENDANG_ASSETS_V4',
        'SELENDANG_ASSETS_V4_CHARACTERS', 'SELENDANG_ASSETS_V4_WORLD']);
    }
    return _manifestV4;
  }
  function asetV3Ada(berkas) { return !!manifestV3().berkas[String(berkas).split('/').pop()]; }
  function asetV4Ada(berkas) { return !!manifestV4().berkas[String(berkas).split('/').pop()]; }
  function pitaWaktu(menit) {
    var w = window.SelendangWorld;
    if (w && typeof w.timeBand === 'function') {
      try { return w.timeBand(menit); } catch (e) {}
    }
    var m = ((Math.round(angka(menit, 360)) % 1440) + 1440) % 1440;
    if (m >= 300 && m < 660) return 'pagi';
    if (m >= 660 && m < 900) return 'siang';
    if (m >= 900 && m < 1080) return 'sore';
    return 'malam';
  }
  function bgSrc(bg, pakaiWaktu) {
    var id = latarSah(bg);
    if (pakaiWaktu && state && state.sim) {
      var band = pitaWaktu(state.sim.menit);
      /* Pengecualian sadar: assets-v4/bg-pasar-malam.webp adalah LOKASI
         pasar malam, bukan varian malam pasar biasa (yang di V3). */
      if (!(id === 'pasar' && band === 'malam') &&
          asetV4Ada('bg-' + id + '-' + band + '.webp')) {
        return 'assets-v4/bg-' + id + '-' + band + '.webp';
      }
      if (asetV3Ada('bg-' + id + '-' + band + '.webp')) return 'assets-v3/bg-' + id + '-' + band + '.webp';
    }
    if (asetV4Ada('bg-' + id + '.webp')) return 'assets-v4/bg-' + id + '.webp';
    if (asetV3Ada('bg-' + id + '.webp')) return 'assets-v3/bg-' + id + '.webp';
    if (LATAR_V2.indexOf(id) >= 0) return 'assets-v2/bg-' + id + '.webp';
    var jatuh = LATAR_JATUH[id] || 'sanggar';
    return 'assets-v2/bg-' + (LATAR_V2.indexOf(jatuh) >= 0 ? jatuh : 'sanggar') + '.webp';
  }
  function karakterDikenal(id) {
    id = String(id || '');
    return KARAKTER.indexOf(id) >= 0 || !!KARAKTER_JATUH[id] ||
      asetV4Ada('ch-' + id + '-netral.png') || asetV3Ada('ch-' + id + '-netral.png');
  }
  /* Sprite V3 mengalahkan V2, terutama Mikayla dan Chevyta: bila ekspresi
     V3-nya belum ada, wajah netral V3 tetap lebih konsisten daripada
     kembali ke gambar lama. Tokoh baru tanpa aset jatuh ke sprite V2
     terdekat, tidak pernah ke berkas yang tidak ada. */
  function charSrc(id, expr) {
    id = String(id || 'mikayla-sd');
    expr = EKSPRESI.indexOf(expr) >= 0 ? expr : 'netral';
    if (asetV4Ada('ch-' + id + '-' + expr + '.png')) return 'assets-v4/ch-' + id + '-' + expr + '.png';
    if (/^(mikayla|chevyta|pelatih)/.test(id) && asetV4Ada('ch-' + id + '-netral.png')) {
      return 'assets-v4/ch-' + id + '-netral.png';
    }
    if (asetV3Ada('ch-' + id + '-' + expr + '.png')) return 'assets-v3/ch-' + id + '-' + expr + '.png';
    if (/^(mikayla|chevyta)/.test(id) && asetV3Ada('ch-' + id + '-netral.png')) {
      return 'assets-v3/ch-' + id + '-netral.png';
    }
    if (KARAKTER_V2.indexOf(id) >= 0) return 'assets-v2/ch-' + id + '-' + expr + '.png';
    if (asetV4Ada('ch-' + id + '-netral.png')) return 'assets-v4/ch-' + id + '-netral.png';
    if (asetV3Ada('ch-' + id + '-netral.png')) return 'assets-v3/ch-' + id + '-netral.png';
    return 'assets-v2/ch-' + (KARAKTER_JATUH[id] || 'anggota1') + '-' + expr + '.png';
  }
  function judulSrc() {
    /* Layar awal WAJIB seni V3 Mikayla: tidak ada title-art V3 di manifest,
       jadi pakai CG V3 Mikayla menari (bukan title-art V2 lama). */
    if (asetV4Ada('title-art.webp')) return 'assets-v4/title-art.webp';
    if (asetV3Ada('title-art.webp')) return 'assets-v3/title-art.webp';
    if (asetV3Ada('cg-panggung-pertama.webp')) return 'assets-v3/cg-panggung-pertama.webp';
    return 'assets-v2/title-art.webp';
  }
  function selendangSrc() {
    return asetV4Ada('selendang.png') ? 'assets-v4/selendang.png'
      : asetV3Ada('selendang.png') ? 'assets-v3/selendang.png' : 'assets-v2/selendang.png';
  }

  /* ---------------- ilustrasi penuh (CG) ---------------- */
  /* Momen CG yang dikenal dipetakan ke babnya (kandidat pertama yang ada);
     CG lain dari manifest dibuka berurutan seiring cerita, jadi tidak ada
     ilustrasi yang terkunci selamanya. */
  var CG_KNOWN = {
    'mengintip-sanggar': { judul: 'Mengintip Sanggar', bab: ['1'],
      desc: 'Dari pintu yang setengah terbuka, dunia yang kemarin masih terasa jauh.' },
    'tes-sirih-kuning': { judul: 'Tes Sirih Kuning', bab: ['1', 'y01'],
      desc: 'Selendang pertama, hitungan pertama, dan keberanian yang datang sebelum siap.' },
    'ibu-mengikat-selendang': { judul: 'Ibu Mengikat Selendang', bab: ['3', 'y05'],
      desc: 'Tangan Chevyta merapikan ikatan terakhir sebelum panggung.' },
    'belakang-panggung-walkot': { judul: 'Belakang Panggung Wali Kota', bab: ['y05', '3'],
      desc: 'Suara gambang dari balik tirai dan napas yang dihitung pelan-pelan.' },
    'panggung-pertama': { judul: 'Panggung Pertama', bab: ['3'],
      desc: 'Panggung besar pertama di Wali Kota Jakarta Timur.' },
    'pemulihan-di-rumah': { judul: 'Pemulihan di Rumah', bab: ['y09', '6', '5'],
      desc: 'Istirahat bukan hukuman. Di rumah, badan diberi waktu untuk pulih.' },
    'kembali-bertahap': { judul: 'Kembali Bertahap', bab: ['y11', 'x08', '6'],
      desc: 'Gerak kecil dulu, lalu hitungan yang lebih utuh, tanpa memaksa.' },
    'panggung-besar': { judul: 'Panggung Besar', bab: ['7'],
      desc: 'Kelas 6, menari di hadapan Menteri Kebudayaan.' },
    'masak-bersama-ibu': { judul: 'Masak Bersama Ibu', bab: ['y15', '8'],
      desc: 'Dapur rumah di masa vakum: nasi hangat dan obrolan yang tidak buru-buru.' },
    'ancol-senja': { judul: 'Ancol Senja', bab: ['9', 'y17'],
      desc: 'Angin laut IICF dan jawaban atas tiga bulan keraguan.' },
    'kepercayaan-kak-lia': { judul: 'Kepercayaan Kak Lia', bab: ['y18', '10'],
      desc: 'Kak Lia menyerahkan Kelompok 3 kepada anak yang dulu mengintip dari pintu.' },
    'memimpin-kelompok-tiga': { judul: 'Memimpin Kelompok 3', bab: ['10', 'y19'],
      desc: 'Kini Mikayla berdiri di depan untuk menjaga, bukan hanya untuk disorot.' }
  };
  function daftarCg() {
    if (_cgV3) return _cgV3;
    var terlihat = {}, mentah = [];
    /* V4 dulu: CG dengan id sama (mis. pemulihan yang lebih jelas)
       mengalahkan lukisan V3-nya; CG baru V4 ikut masuk galeri. */
    function catatCg(c, dir) {
      var id = typeof c === 'string' ? c : (c && (c.id || c.nama));
      if (!id) return;
      id = String(id).replace(/^cg-/, '').replace(/\.(webp|png|jpg)$/i, '');
      if (terlihat[id]) return;
      terlihat[id] = true;
      mentah.push(typeof c === 'object'
        ? Object.assign({}, c, { id: id, dir: dir }) : { id: id, dir: dir });
    }
    [['assets-v4', manifestV4()], ['assets-v3', manifestV3()]].forEach(function (pasang) {
      pasang[1].cgs.forEach(function (c) { catatCg(c, pasang[0]); });
      Object.keys(pasang[1].berkas).forEach(function (f) {
        var m = f.match(/^cg-(.+)\.webp$/i);
        if (m) catatCg(m[1], pasang[0]);
      });
    });
    var list = chapters();
    _cgV3 = mentah.filter(function (c) {
        return c.dir === 'assets-v4' ? asetV4Ada('cg-' + c.id + '.webp')
          : asetV3Ada('cg-' + c.id + '.webp');
      })
      .map(function (c, i, semua) {
        var k = CG_KNOWN[c.id] || {};
        var kandidat = [].concat(c.bab || c.chapter || c.chapterId || [], k.bab || []);
        var kunci = null;
        kandidat.forEach(function (x) {
          if (!kunci && indeksBab(x) >= 0) kunci = String(x);
        });
        if (!kunci && list.length) {
          kunci = kunciBab(list[Math.min(list.length - 1,
            Math.floor((i + 1) * list.length / (semua.length + 1)))]);
        }
        return { id: c.id, judul: c.judul || c.nama || k.judul || rapi(c.id),
                 desc: c.desc || c.deskripsi || k.desc || '',
                 src: c.dir + '/cg-' + c.id + '.webp', babKunci: kunci };
      });
    return _cgV3;
  }
  function cgTerbuka(cg) {
    return !!(profile.cg[cg.id] || (cg.babKunci && profile.galeri[cg.babKunci]));
  }
  function bukaCgUntukBab(kunci) {
    var berubah = false;
    daftarCg().forEach(function (cg) {
      if (cg.babKunci === String(kunci) && !profile.cg[cg.id]) {
        profile.cg[cg.id] = Date.now(); berubah = true;
      }
    });
    if (berubah) saveProfile();
  }
  function bukaCgEnding(id) {
    var berubah = false;
    daftarCg().forEach(function (cg) {
      if ((cg.id.indexOf(id) >= 0 || /ending|tamat|panggung-akhir/.test(cg.id)) &&
          !profile.cg[cg.id]) { profile.cg[cg.id] = Date.now(); berubah = true; }
    });
    if (berubah) saveProfile();
  }

  /* ---------------- adapter dunia ---------------- */
  function Dunia() { return window.SelendangWorld || null; }
  function panggilDunia(nama) {
    var w = Dunia();
    if (!w || typeof w[nama] !== 'function') return undefined;
    try { return w[nama].apply(w, Array.prototype.slice.call(arguments, 1)); }
    catch (e) { return undefined; }
  }
  function duniaDasar() {
    return { versi: 4, lokasi: 'kamar', dikunjungi: {}, interaksi: {},
             quest: {}, janji: {}, koleksi: {}, catatan: [],
             statistik: { interaksi: 0, questSelesai: 0, janjiDitepati: 0, item: 0, kunjungan: 0 },
             hotspotHari: {}, ngobrolHari: {} };
  }
  function buatDunia() {
    var w = panggilDunia('createWorldState');
    var d = duniaDasar();
    if (w && typeof w === 'object') {
      Object.keys(d).forEach(function (k) { if (w[k] == null) w[k] = d[k]; });
      return w;
    }
    return d;
  }
  function lengkapiDunia(x) {
    var ekstra = {};
    if (x && typeof x === 'object') {
      ['hotspotHari', 'ngobrolHari'].forEach(function (k) {
        if (x[k] && typeof x[k] === 'object') ekstra[k] = x[k];
      });
    }
    var w = panggilDunia('migrateWorldState', x);
    if (!w || typeof w !== 'object') {
      w = Object.assign(duniaDasar(), (x && typeof x === 'object') ? x : {});
    }
    var d = duniaDasar();
    Object.keys(d).forEach(function (k) { if (w[k] == null) w[k] = d[k]; });
    Object.keys(ekstra).forEach(function (k) { w[k] = ekstra[k]; });
    ['dikunjungi', 'interaksi', 'quest', 'janji', 'koleksi',
     'hotspotHari', 'ngobrolHari'].forEach(function (k) {
      if (!w[k] || typeof w[k] !== 'object' || Array.isArray(w[k])) w[k] = {};
    });
    if (!Array.isArray(w.catatan)) w.catatan = [];
    return w;
  }
  function semuaInteraksi() {
    if (_interaksiV3) return _interaksiV3;
    /* Global V3+V4 dibaca sendiri lalu digabung daftar dunia: world yang
       belum diperluas (atau berkas interaksi yang belum ada) tidak pernah
       menyembunyikan adegan yang sebenarnya termuat. */
    var terlihat = {}, out = [];
    function tambah(x) {
      if (x && x.id && !terlihat[x.id]) { terlihat[x.id] = true; out.push(x); }
    }
    ['V3', 'V4'].forEach(function (v) {
      ['A', 'B', 'C'].forEach(function (h) {
        var g = window['INTERACTIONS_' + v + '_' + h];
        (Array.isArray(g) ? g : (g && Array.isArray(g.interactions) ? g.interactions : []))
          .forEach(tambah);
      });
    });
    var dari = panggilDunia('allInteractions', {});
    if (Array.isArray(dari)) dari.forEach(tambah);
    _interaksiV3 = out;
    return out;
  }
  /* Hub di antara bab memakai fase bab yang baru selesai, bukan bab
     berikutnya: lokasi SMP tidak muncul sebelum ceritanya sampai sana. */
  function babKonteks() {
    var list = chapters();
    if (!state || !list.length) return null;
    if (state.mode === 'ending' || state.mode === 'bebas') return list[list.length - 1];
    if (state.diHub && state.chapterIdx > 0) return list[state.chapterIdx - 1];
    return list[clamp(state.chapterIdx, 0, list.length - 1)];
  }
  function konteksDunia() {
    var bab = babKonteks();
    return { chapter: bab, chapterId: bab ? kunciBab(bab) : null,
             stats: state ? state.stats : null, state: state,
             interactions: semuaInteraksi(), jumlahHari: 14 };
  }
  function faseKunci() {
    var f = panggilDunia('phaseKey', state.sim, babKonteks());
    if (f === 'sd' || f === 'smp') return f;
    return faseSim(babKonteks()) === 'SMP' ? 'smp' : 'sd';
  }

  /* Lokasi cadangan hanya bila world-v3.js belum termuat: tempat SPEC yang
     sama, rumah selalu buka, dan tiap tempat punya jalan pulang. */
  var LOKASI_CADANGAN = [
    ['kamar', 'Kamar Mikayla', 'kamar', 'rumah', 0, 1440, 'tidur'],
    ['dapur', 'Dapur rumah', 'dapur', 'rumah', 0, 1440, 'toko:rumah'],
    ['ruang-keluarga', 'Ruang keluarga', 'ruang-keluarga', 'rumah', 0, 1440, 'istirahat'],
    ['teras', 'Teras rumah', 'teras', 'rumah', 0, 1440, 'peta'],
    ['jalan', 'Jalan dan gang', 'jalan', 'kota', 300, 1320, 'aktivitas:perjalanan'],
    ['sd', 'Halaman SD', 'sekolah-sd', 'sekolah', 360, 1140, 'aktivitas:sekolah'],
    ['kelas-sd', 'Kelas SD', 'kelas-sd', 'sekolah', 360, 1140, 'aktivitas:belajar'],
    ['smp', 'Halaman SMP', 'sekolah-smp', 'sekolah', 360, 1140, 'aktivitas:sekolah'],
    ['kelas-smp', 'Kelas SMP', 'kelas-smp', 'sekolah', 360, 1140, 'aktivitas:belajar'],
    ['perpustakaan', 'Perpustakaan', 'perpustakaan', 'sekolah', 420, 1140, 'aktivitas:perpustakaan'],
    ['kantin', 'Kantin sekolah', 'kantin', 'sekolah', 360, 1140, 'toko:kantin'],
    ['warung', 'Warung dekat sanggar', 'warung', 'kota', 360, 1260, 'toko:warung'],
    ['pasar', 'Pasar tradisional', 'pasar', 'kota', 300, 1080, 'toko:pasar'],
    ['sanggar', 'Sanggar tari', 'sanggar', 'sanggar', 480, 1260, 'aktivitas:latihan-sedang'],
    ['ruang-ganti', 'Ruang ganti', 'ruang-ganti', 'sanggar', 480, 1260, 'kostum'],
    ['pemulihan', 'Sudut pemulihan', 'klinik', 'sanggar', 0, 1440, 'pemulihan'],
    ['taman', 'Taman lingkungan', 'taman', 'kota', 300, 1260, 'aktivitas:jalan-santai'],
    ['halte', 'Halte', 'halte', 'kota', 300, 1320, 'aktivitas:perjalanan'],
    ['panggung-kecil', 'Panggung kecil', 'panggung-kecil', 'panggung', 480, 1260, 'interaksi'],
    ['panggung', 'Panggung pertunjukan', 'panggung', 'panggung', 480, 1320, 'interaksi'],
    ['belakang-panggung', 'Belakang panggung', 'belakang-panggung', 'panggung', 480, 1320, 'interaksi'],
    ['ancol', 'Ancol', 'ancol', 'panggung', 420, 1260, 'interaksi'],
    ['walkot', 'Kantor Wali Kota Jakarta Timur', 'walkot', 'panggung', 420, 1200, 'interaksi'],
    ['museum', 'Museum budaya', 'museum', 'kota', 480, 1020, 'interaksi'],
    ['toko-kain', 'Toko kain', 'toko-kain', 'kota', 480, 1140, 'interaksi'],
    ['toko-tari', 'Toko perlengkapan tari', 'toko-tari', 'sanggar', 480, 1140, 'interaksi'],
    ['pasar-malam', 'Pasar malam', 'pasar-malam', 'kota', 960, 1320, 'interaksi'],
    ['stasiun', 'Stasiun', 'stasiun', 'kota', 300, 1320, 'aktivitas:perjalanan'],
    ['lapangan', 'Lapangan lingkungan', 'lapangan', 'kota', 300, 1260, 'aktivitas:jalan-santai'],
    ['lab-ipa', 'Laboratorium IPA', 'lab-ipa', 'sekolah', 420, 1020, 'interaksi'],
    ['ruang-musik', 'Ruang musik', 'ruang-musik', 'sekolah', 420, 1080, 'interaksi'],
    ['kebun', 'Kebun kecil', 'kebun', 'kota', 360, 1080, 'interaksi'],
    ['rumah-rani', 'Rumah Rani', 'rumah-rani', 'kota', 480, 1200, 'interaksi'],
    ['gang', 'Gang dekat rumah', 'gang', 'kota', 300, 1320, 'interaksi'],
    ['aula-sekolah', 'Aula sekolah', 'aula-sekolah', 'sekolah', 420, 1200, 'interaksi']
  ].map(function (r) {
    var hot = [
      { id: 'utama', nama: 'Di sini', x: 42, y: 62, ikon: 'ikon-selendang', aksi: r[6],
        desc: 'Kegiatan utama di ' + r[1].toLowerCase() + '.' },
      { id: 'cerita', nama: 'Cerita hari ini', x: 66, y: 48, ikon: 'ikon-obrolan', aksi: 'interaksi',
        desc: 'Orang dan kejadian kecil yang bisa ditemui sekarang.' }
    ];
    if (r[3] !== 'rumah') {
      hot.push({ id: 'bekal-tas', nama: 'Bekal dan botol minum', x: 8, y: 86, ikon: 'ikon-bekal',
                 aksi: 'tas', desc: 'Makan dan minum boleh di mana saja.' });
      hot.push({ id: 'jalan-pulang', nama: 'Jalan pulang', x: 92, y: 86, ikon: 'ikon-rumah',
                 aksi: 'pergi:teras', desc: 'Pulang kapan pun. Dapur tidak pernah dikunci.' });
    }
    return { id: r[0], nama: r[1], bg: r[2], grup: r[3], jamBuka: r[4], jamTutup: r[5],
             desc: r[1] + ' — bagian dari hari-hari Mikayla.', hotspots: hot,
             fase: /^(sd|kelas-sd)$/.test(r[0]) ? ['sd']
               : /^(smp|kelas-smp|lab-ipa|ruang-musik)$/.test(r[0]) ? ['smp'] : undefined,
             dalamRuangan: r[3] === 'rumah' };
  });
  function infoBuka(loc) {
    var info = panggilDunia('openInfo', loc, state.sim, konteksDunia());
    if (info && typeof info.buka === 'boolean') return info;
    if (loc.grup === 'rumah') return { buka: true, alasan: '' };
    var m = ((Math.round(angka(state.sim.menit, 360)) % 1440) + 1440) % 1440;
    if (loc.fase && loc.fase.indexOf(faseKunci()) < 0) {
      return { buka: false, alasan: loc.nama + ' belum atau tidak lagi jadi bagian hari-hari Mikayla.' };
    }
    if (m < angka(loc.jamBuka) || m >= angka(loc.jamTutup, 1440)) {
      return { buka: false, alasan: loc.nama + ' buka pukul ' + jamLabel({ menit: loc.jamBuka }) +
        '–' + jamLabel({ menit: angka(loc.jamTutup, 1440) % 1440 }) + '. Rumah dan dapur selalu terbuka.' };
    }
    return { buka: true, alasan: '' };
  }
  function lokasiSemua() {
    var list = panggilDunia('locationsFor', state.sim, konteksDunia());
    if (Array.isArray(list) && list.length) {
      /* Tempat SPEC yang sama sekali belum ada di dunia (world-v4 belum
         termuat) tetap bisa dikunjungi; yang sudah dikenal dunia tetapi
         disaring fase/jam TIDAK ditambah lagi di sini. */
      var dikenal = {};
      ((Dunia() && Dunia().LOCATIONS) || list).forEach(function (l) { dikenal[l.id] = true; });
      LOKASI_CADANGAN.forEach(function (l) {
        if (dikenal[l.id] || (l.fase && l.fase.indexOf(faseKunci()) < 0)) return;
        var info = infoBuka(l);
        list.push(Object.assign({}, l, { buka: info.buka, alasanTutup: info.alasan,
          npcs: [], jumlahInteraksi: info.buka ? interaksiDi(l.id).length : 0 }));
      });
      return list;
    }
    return LOKASI_CADANGAN.filter(function (l) {
      return !l.fase || l.fase.indexOf(faseKunci()) >= 0;
    }).map(function (l) {
      var info = infoBuka(l);
      return Object.assign({}, l, { buka: info.buka, alasanTutup: info.alasan,
        npcs: npcDi(l.id).map(function (n) { return n.id; }),
        jumlahInteraksi: info.buka ? interaksiDi(l.id).length : 0 });
    });
  }
  function lokasiTampil(id) {
    var ada = lokasiSemua().filter(function (l) { return l.id === id; })[0];
    if (ada) return ada;
    var mentah = panggilDunia('locationById', id) ||
      LOKASI_CADANGAN.filter(function (l) { return l.id === id; })[0];
    if (!mentah) return null;
    var info = infoBuka(mentah);
    return Object.assign({}, mentah, { buka: info.buka, alasanTutup: info.alasan });
  }
  function npcDi(id) {
    var list = panggilDunia('npcsAt', state.sim, id, konteksDunia());
    return Array.isArray(list) ? list : [];
  }
  function npcDari(id) {
    return panggilDunia('npcById', id) ||
      { id: id, nama: id === 'pelatih' ? 'Kak Lia' : rapi(id), karakter: id, peran: '' };
  }
  function suasanaLokasi(loc) {
    var t = panggilDunia('ambientLine', state.sim, loc.id, konteksDunia());
    if (typeof t === 'string' && t) return t;
    return (loc.suasana && loc.suasana[pitaWaktu(state.sim.menit)]) || loc.desc || '';
  }
  /* Cadangan availableInteractions: fase, waktu, cuaca, syarat, sekali,
     jeda harian, dan urutan tahap quest — tanpa mengunci adegan ke jadwal
     ambient NPC. */
  function interaksiLayak(x) {
    var sim = state.sim, w = state.world;
    if (Array.isArray(x.fase) && x.fase.length &&
        x.fase.indexOf('semua') < 0 && x.fase.indexOf(faseKunci()) < 0) return false;
    if (Array.isArray(x.waktu) && x.waktu.length &&
        x.waktu.indexOf(pitaWaktu(sim.menit)) < 0) return false;
    if (Array.isArray(x.cuaca) && x.cuaca.length && x.cuaca.indexOf(sim.cuaca) < 0) return false;
    var sy = x.syarat || {};
    if (sy.cedera === true && !cederaAktif(sim)) return false;
    if (sy.cedera === false && cederaAktif(sim)) return false;
    if (typeof sy.moodMaks === 'number' && angka(sim.mood) > sy.moodMaks) return false;
    if (typeof sy.moodMin === 'number' && angka(sim.mood) < sy.moodMin) return false;
    if (sy.hubunganMin != null) {
      var stat = x.npc === 'chevyta' ? 'ibu' : x.npc === 'pelatih' ? 'pelatih' : 'kelompok';
      if (typeof sy.hubunganMin === 'number' && angka(state.stats[stat]) < sy.hubunganMin) return false;
      if (typeof sy.hubunganMin === 'object') {
        var ok = true;
        Object.keys(sy.hubunganMin).forEach(function (k) {
          if (angka(state.stats[k], 99) < sy.hubunganMin[k]) ok = false;
        });
        if (!ok) return false;
      }
    }
    var sudah = w.interaksi[x.id];
    if (sudah && (x.sekali || sudah.hariTerakhir === sim.hari)) return false;
    if (x.quest && x.quest.id) {
      var q = w.quest[x.quest.id];
      var tahap = Math.max(1, Math.round(angka(x.quest.tahap, 1)));
      if (tahap !== (q ? q.tahap : 0) + 1) return false;
    }
    return conditionOk(x);
  }
  function duniaKenalLokasi(id) {
    return ((Dunia() && Dunia().LOCATIONS) || []).some(function (l) { return l.id === id; });
  }
  function interaksiDi(id) {
    var list = panggilDunia('availableInteractions', state.sim, state, id, konteksDunia());
    if (Array.isArray(list) && (list.length || duniaKenalLokasi(id))) return list;
    return semuaInteraksi().filter(function (x) { return x.lokasi === id && interaksiLayak(x); });
  }
  function majukanWaktu(menit) {
    if (!menit) return;
    if (panggilSim('advanceTime', state.sim, menit) === undefined) {
      state.sim.menit = (angka(state.sim.menit, 360) + menit) % 1440;
    }
    rapikanSim();
  }
  function modalTeks(judul, paragraf, tombol) {
    openModal(judul, function (body) {
      (paragraf || []).filter(Boolean).forEach(function (t) {
        var p = el('p', 'modal-cerita', t);
        body.appendChild(p);
      });
      var row = el('div', 'row');
      (tombol || []).forEach(function (b) { if (b) row.appendChild(b); });
      row.appendChild(button('btn', 'Tutup', closeModal));
      body.appendChild(row);
    });
  }

  /* ---------------- peta hidup ---------------- */
  /* Pin tempat utama di lukisan peta; daftar lengkapnya tetap kartu di
     bawah, jadi tidak ada lokasi yang hanya bisa dicapai lewat pin kecil. */
  var PETA_PIN = {
    teras: [16, 81, 'Rumah'], sd: [17, 35, 'SD'], smp: [39, 17, 'SMP'],
    perpustakaan: [61, 33, 'Perpustakaan'], sanggar: [35, 53, 'Sanggar'],
    warung: [6, 59, 'Warung'], pasar: [88, 43, 'Pasar'], taman: [57, 77, 'Taman'],
    halte: [86, 87, 'Halte'], jalan: [30, 73, 'Jalan'],
    'panggung-kecil': [75, 74, 'Panggung kecil'], panggung: [68, 64, 'Panggung'],
    walkot: [74, 20, 'Wali Kota'], ancol: [89, 11, 'Ancol'], kantin: [25, 43, 'Kantin'],
    museum: [54, 16, 'Museum'], 'toko-kain': [81, 56, 'Toko kain'],
    'toko-tari': [45, 64, 'Toko tari'], 'pasar-malam': [93, 68, 'Pasar malam'],
    stasiun: [67, 90, 'Stasiun'], lapangan: [48, 88, 'Lapangan'],
    'lab-ipa': [32, 24, 'Lab IPA'], 'ruang-musik': [46, 26, 'Ruang musik'],
    kebun: [25, 91, 'Kebun'], 'rumah-rani': [9, 71, 'Rumah Rani'],
    gang: [22, 65, 'Gang'], 'aula-sekolah': [53, 41, 'Aula sekolah']
  };
  /* Pin sejajar lukisan berlabel V4 (1800x1125, 20 tempat); tempat lain
     tetap di daftar jelas di bawah peta. */
  var PETA_PIN_V4 = {
    ancol: [11, 20, 'Ancol'], museum: [31, 21, 'Museum'],
    stasiun: [53, 20, 'Stasiun'], 'pasar-malam': [72, 21, 'Pasar malam'],
    'toko-kain': [90, 20, 'Toko kain'], 'toko-tari': [10, 40, 'Toko tari'],
    sanggar: [31, 42, 'Sanggar'], pasar: [52, 40, 'Pasar'],
    taman: [72, 42, 'Taman'], lapangan: [90, 40, 'Lapangan'],
    teras: [11, 64, 'Rumah'], kebun: [31, 63, 'Kebun'], gang: [51, 65, 'Gang'],
    'rumah-rani': [72, 64, 'Rumah Rani'], 'aula-sekolah': [90, 64, 'Aula sekolah'],
    sd: [10, 87, 'SD'], smp: [31, 88, 'SMP'], 'lab-ipa': [52, 87, 'Lab IPA'],
    'ruang-musik': [72, 89, 'Ruang musik'], perpustakaan: [90, 88, 'Perpustakaan']
  };
  function jamLokasi(loc) {
    if (angka(loc.jamTutup, 1440) - angka(loc.jamBuka) >= 1440) return 'Selalu buka';
    return 'Buka ' + jamLabel({ menit: loc.jamBuka }) + '–' +
      jamLabel({ menit: angka(loc.jamTutup, 1440) % 1440 });
  }
  function namaBand() {
    return { pagi: 'Pagi', siang: 'Siang', sore: 'Sore', malam: 'Malam' }[pitaWaktu(state.sim.menit)];
  }
  function pergiKe(id, opts) {
    opts = opts || {};
    var loc = lokasiTampil(id);
    if (!loc) { toast('Tempat itu tidak ada di peta.'); return; }
    if (!loc.buka && loc.grup !== 'rumah') {
      sfx('gagal-lembut');
      ui.pesan = { ok: false, pesan: loc.alasanTutup ||
        (loc.nama + ' sedang tutup. Rumah, dapur, dan cerita tetap terbuka.') };
      ui.hubTab = 'peta'; ui.diLokasi = false; ui.hub = true;
      renderHub();
      return;
    }
    var dari = lokasiTampil(state.world.lokasi);
    var hasil = panggilDunia('visit', state, state.sim, id, konteksDunia());
    if (hasil && hasil.ok === false && loc.grup !== 'rumah' && duniaKenalLokasi(id)) {
      ui.pesan = { ok: false, pesan: hasil.pesan }; ui.diLokasi = false; renderHub(); return;
    }
    if (!opts.tanpaWaktu && state.world.lokasi !== id || (!opts.tanpaWaktu && dari && dari.id !== id)) {
      var menit = dari && dari.grup === loc.grup ? 10 : 25;
      if (/hujan/.test(String(state.sim.cuaca))) menit += 10;
      majukanWaktu(menit);
    }
    state.world.lokasi = id;
    if (!Dunia()) {
      var v = state.world.dikunjungi[id] || { jumlah: 0, hariTerakhir: 0 };
      v.jumlah++; v.hariTerakhir = state.sim.hari;
      state.world.dikunjungi[id] = v;
    }
    ui.lokasi = id; ui.diLokasi = true; ui.hubTab = 'peta'; ui.hub = true;
    ui.pesan = opts.pesan || null;
    sfx(loc.grup === 'rumah' ? 'pintu' : 'langkah');
    autosave();
    renderHub();
  }
  function kartuPetaRingkas() {
    var list = lokasiSemua();
    var cerita = list.reduce(function (n, l) { return n + angka(l.jumlahInteraksi); }, 0);
    var sini = lokasiTampil(state.world.lokasi);
    var quest = daftarQuest().filter(function (q) { return !q.selesai; }).length;
    var janji = daftarJanji().filter(function (p) { return !p.selesai; }).length;
    var card = el('div', 'card peta-ringkas');
    card.innerHTML = '<h3>Dunia Mikayla hari ini</h3><p class="muted">' +
      esc(namaBand()) + ' pukul ' + jamLabel(state.sim) + ' · ' + esc(cuacaLabel(state.sim)) +
      (sini ? ' · sekarang di ' + esc(sini.nama) : '') + '. ' +
      (cerita ? cerita + ' cerita kecil menunggu di peta sekarang. '
              : 'Belum ada cerita kecil pada jam ini; hotspot, makanan, dan istirahat tetap terbuka. ') +
      (quest ? quest + ' rangkaian berjalan. ' : '') +
      (janji ? janji + ' janji tercatat.' : '') + '</p>';
    var row = el('div', 'row');
    row.appendChild(button('btn small primary', 'Buka Peta Hidup', function () {
      ui.hubTab = 'peta'; ui.diLokasi = false; sfx('buka'); renderHub();
    }));
    row.appendChild(button('btn small', 'Quest, Janji & Kalender', function () {
      ui.hubTab = 'tugas'; sfx('kalender'); renderHub();
    }));
    card.appendChild(row);
    return card;
  }
  function hubPeta(inner) {
    if (ui.diLokasi && ui.lokasi) { renderLokasi(inner, ui.lokasi); return; }
    var sim = state.sim, list = lokasiSemua();
    var atas = el('div', 'card');
    atas.innerHTML = '<h3>Peta Hidup — ' + esc(namaBand()) + ', pukul ' + jamLabel(sim) + '</h3>' +
      '<p class="muted">' + esc(tanggalSim(sim)) + ' · ' + esc(cuacaLabel(sim)) +
      '. Orang berpindah menurut jam dan hujan; angka pada tempat berarti cerita kecil yang bisa ' +
      'dimainkan sekarang. Ketuk pin di peta atau kartu tempatnya. Perjalanan memakan waktu, ' +
      'rumah dan dapur tidak pernah tutup, dan Lanjut Cerita selalu ada di bawah.</p>';
    var arow = el('div', 'row');
    var sini = lokasiTampil(state.world.lokasi);
    if (sini) arow.appendChild(button('btn small primary', 'Ke ' + sini.nama, function () {
      pergiKe(sini.id, { tanpaWaktu: true });
    }, 'Kembali ke tempat Mikayla sekarang'));
    arow.appendChild(button('btn small', 'Pulang ke Kamar', function () { pergiKe('kamar'); }));
    arow.appendChild(button('btn small', 'Tugas & Kalender', function () {
      ui.hubTab = 'tugas'; renderHub();
    }));
    atas.appendChild(arow);
    inner.appendChild(atas);

    var malam = pitaWaktu(sim.menit) === 'malam';
    var petaSrc = null;
    [['assets-v4', asetV4Ada], ['assets-v3', asetV3Ada]].forEach(function (pasang) {
      if (petaSrc) return;
      var nama = (malam ? ['peta-hidup-malam.webp', 'peta-malam.webp'] : [])
        .concat(['peta-hidup.webp', 'peta-berlabel.webp', 'peta.webp'])
        .filter(function (f) { return pasang[1](f); })[0];
      if (nama) petaSrc = pasang[0] + '/' + nama;
    });
    if (petaSrc) {
      var gulir = el('div', 'peta-gulir');
      var visual = el('div', 'peta-visual' + (petaSrc.indexOf('assets-v4/') === 0 ? ' peta-v4' : ''));
      visual.innerHTML = '<img class="pixel" src="' + petaSrc +
        '" alt="Peta lingkungan Mikayla: rumah, sekolah, sanggar, pasar, taman, panggung, dan Ancol">' +
        (/hujan|gerimis/.test(String(sim.cuaca)) ? '<div class="hujan" aria-hidden="true"></div>' : '');
      list.forEach(function (loc) {
        var pos = (petaSrc.indexOf('assets-v4/') === 0 ? PETA_PIN_V4 : PETA_PIN)[loc.id];
        if (!pos) return;
        var pin = el('button', 'peta-pin' + (loc.buka ? '' : ' tutup') +
          (state.world.lokasi === loc.id ? ' sini' : ''));
        pin.type = 'button';
        pin.style.left = pos[0] + '%'; pin.style.top = pos[1] + '%';
        pin.innerHTML = '<span class="pin-titik" aria-hidden="true"></span>' +
          '<span class="pin-nama">' + esc(pos[2]) + '</span>' +
          (angka(loc.jumlahInteraksi) ? '<span class="pin-angka">' + loc.jumlahInteraksi + '</span>' : '');
        pin.setAttribute('aria-label', (loc.buka ? 'Pergi ke ' : 'Tutup: ') + loc.nama +
          (angka(loc.jumlahInteraksi) ? ', ' + loc.jumlahInteraksi + ' cerita sekarang' : ''));
        pin.addEventListener('click', function () { pergiKe(loc.id); });
        visual.appendChild(pin);
      });
      gulir.appendChild(visual);
      inner.appendChild(gulir);
      inner.appendChild(el('p', 'muted petunjuk-peta',
        'Di HP peta bisa digeser ke samping supaya nama tempat tetap terbaca. Pin redup berarti tempatnya tutup pada jam ini — ketuk untuk tahu jam bukanya. Semua tempat, termasuk kamar dan ruang ganti, ada di daftar bawah.'));
    }

    /* Daftar jelas: cari nama tempat tanpa harus membaca peta. */
    var cari = el('div', 'card cari-tempat');
    cari.innerHTML = '<h3>Daftar Tempat</h3>' +
      '<p class="muted">' + list.length + ' tempat pada masa ini. Ketik untuk menyaring, ' +
      'atau gulir daftarnya — tiap kartu menunjukkan jam buka, siapa yang di sana, dan cerita yang menunggu.</p>';
    var masukan = document.createElement('input');
    masukan.type = 'search'; masukan.className = 'cari-masukan';
    masukan.placeholder = 'Cari tempat, misalnya museum atau sanggar';
    masukan.setAttribute('aria-label', 'Cari tempat di daftar peta');
    masukan.addEventListener('input', function () {
      var q = masukan.value.trim().toLowerCase();
      inner.querySelectorAll('.lokasi-kartu').forEach(function (k) {
        k.style.display = !q || k.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none';
      });
    });
    cari.appendChild(masukan);
    inner.appendChild(cari);

    var grups = (Dunia() && Array.isArray(Dunia().GRUPS)) ? Dunia().GRUPS
      : [{ id: 'rumah', nama: 'Rumah' }, { id: 'sekolah', nama: 'Sekolah' },
         { id: 'sanggar', nama: 'Sanggar' }, { id: 'kota', nama: 'Sekitar kota' },
         { id: 'panggung', nama: 'Panggung dan kunjungan' }];
    var urutan = grups.map(function (g) { return g.id; });
    list.forEach(function (l) { if (urutan.indexOf(l.grup) < 0) urutan.push(l.grup); });
    urutan.forEach(function (gid) {
      var isi = list.filter(function (l) { return l.grup === gid; });
      if (!isi.length) return;
      var g = grups.filter(function (x) { return x.id === gid; })[0];
      inner.appendChild(el('h3', 'seksi-judul', g ? g.nama : rapi(gid)));
      var grid = el('div', 'kartu-grid lokasi-grid');
      isi.forEach(function (loc) { grid.appendChild(kartuLokasi(loc)); });
      inner.appendChild(grid);
    });
  }
  function kartuLokasi(loc) {
    var orang = (loc.npcs || []).map(function (id) { return npcDari(id).nama; });
    var card = el('article', 'card lokasi-kartu' + (loc.buka ? '' : ' tutup'));
    card.innerHTML =
      '<div class="lokasi-thumb"><img class="pixel" loading="lazy" src="' +
        esc(bgSrc(loc.bg, true)) + '" alt="">' +
        (angka(loc.jumlahInteraksi)
          ? '<span class="cerita-angka">' + loc.jumlahInteraksi + ' cerita</span>' : '') +
      '</div><div class="lokasi-isi"><div class="kartu-atas"><h3>' + esc(loc.nama) + '</h3>' +
      '<span class="lencana ' + (loc.buka ? 'gratis' : 'harga') + '">' +
        (loc.buka ? 'Buka' : 'Tutup') + '</span></div>' +
      '<div class="efek-baris"><span class="lencana">' + esc(jamLokasi(loc)) + '</span>' +
      (state.world.lokasi === loc.id ? '<span class="lencana gratis">Mikayla di sini</span>' : '') +
      '</div><p class="desc">' + esc(loc.desc || '') + '</p>' +
      '<p class="muted orang-baris">' + (orang.length
        ? 'Sedang di sini: ' + esc(orang.join(', ')) + '.'
        : 'Tidak ada tokoh yang sedang tampak di sini.') + '</p></div>';
    var row = el('div', 'row');
    row.appendChild(button('btn small ' + (loc.buka ? 'primary' : ''),
      loc.buka ? (state.world.lokasi === loc.id ? 'Masuk Lagi' : 'Pergi ke Sini') : 'Kenapa Tutup?',
      function () { pergiKe(loc.id, { tanpaWaktu: state.world.lokasi === loc.id }); },
      (loc.buka ? 'Pergi ke ' : 'Lihat alasan tutup ') + loc.nama));
    card.querySelector('.lokasi-isi').appendChild(row);
    return card;
  }

  /* ---------------- lokasi hidup ---------------- */
  function renderLokasi(inner, id) {
    var loc = lokasiTampil(id);
    if (!loc) { ui.diLokasi = false; hubPeta(inner); return; }
    bunyiSuasana(loc.ambience || loc.id, loc);
    var orang = npcDi(loc.id);
    var cerita = loc.buka || loc.grup === 'rumah' ? interaksiDi(loc.id) : [];

    var atas = el('div', 'card lokasi-atas');
    atas.innerHTML = '<h3>' + esc(loc.nama) + '</h3>' +
      '<p class="muted">' + esc(namaBand()) + ' pukul ' + jamLabel(state.sim) + ' · ' +
      esc(cuacaLabel(state.sim)) + ' · ' + esc(jamLokasi(loc)) + '.</p>' +
      '<p class="suasana-baris">' + esc(suasanaLokasi(loc)) + '</p>' +
      '<p class="muted">Ketuk titik bertanda di gambar, tokoh yang sedang di sini, atau pilih dari daftar di bawah gambar. Titik yang sama selalu ada sebagai kartu, jadi tidak ada yang hanya bisa ditekan di gambar kecil.</p>';
    var arow = el('div', 'row');
    arow.appendChild(button('btn small primary', 'Kembali ke Peta', function () {
      ui.diLokasi = false; sfx('kembali'); renderHub();
    }));
    if (loc.id !== 'kamar') {
      arow.appendChild(button('btn small', 'Pulang', function () { pergiKe('kamar'); }));
    }
    arow.appendChild(button('btn small', 'Makan & Jajan', function () {
      ui.hubTab = 'makan'; ui.diLokasi = false; renderHub();
    }));
    atas.appendChild(arow);
    inner.appendChild(atas);

    var visual = el('div', 'lokasi-visual');
    visual.innerHTML = '<img class="lokasi-bg pixel" src="' + esc(bgSrc(loc.bg, true)) +
      '" alt="' + esc(loc.nama) + '">' +
      (!loc.dalamRuangan && /hujan|gerimis/.test(String(state.sim.cuaca))
        ? '<div class="hujan" aria-hidden="true"></div>' : '');
    /* Tokoh berdiri di celah antar-hotspot, jadi tidak ada tombol yang
       menelan tombol lain di tengah gambar. */
    var titikX = (loc.hotspots || []).map(function (h) {
      var x = angka(h.x, 50); return x <= 1 ? x * 100 : x;
    });
    var posisi = [];
    orang.slice(0, 4).forEach(function () {
      var terbaik = 50, nilaiTerbaik = -1;
      for (var x = 10; x <= 90; x += 1) {
        /* Jarak antar-tokoh didahulukan: sprite NPC lebar, jadi celah
           hotspot saja bisa menaruh dua tokoh bertumpuk (Rani tertutup
           Salsa di sanggar, ketahuan QA V3). */
        var jarakNpc = Math.min.apply(null, posisi.map(function (t) {
          return Math.abs(x - t);
        }).concat([40]));
        var jarakTitik = Math.min.apply(null, titikX.map(function (t) {
          return Math.abs(x - t);
        }).concat([40]));
        var nilai = (jarakNpc >= 15 ? 100 : 0) + jarakTitik + jarakNpc * 0.3;
        if (nilai > nilaiTerbaik) { nilaiTerbaik = nilai; terbaik = x; }
      }
      posisi.push(terbaik);
    });
    posisi.sort(function (a, b) { return a - b; });
    orang.slice(0, 4).forEach(function (n, i) {
      var b = el('button', 'npc-panggung');
      b.type = 'button';
      b.style.left = posisi[Math.min(i, posisi.length - 1)] + '%';
      b.style.setProperty('--masuk-tunda', (i * 80) + 'ms');
      b.innerHTML = '<img class="pixel" src="' + esc(charSrc(n.karakter || n.id, 'netral')) +
        '" alt=""><span class="npc-nama">' + esc(n.nama) + '</span>';
      b.setAttribute('aria-label', 'Temui ' + n.nama + (n.kegiatan ? ' — ' + n.kegiatan : ''));
      b.addEventListener('click', function () { bukaNpc(n, loc, cerita); });
      visual.appendChild(b);
    });
    (loc.hotspots || []).forEach(function (h, i) {
      var x = angka(h.x, 50), y = angka(h.y, 55);
      if (x <= 1) x *= 100;
      if (y <= 1) y *= 100;
      var b = el('button', 'hotspot');
      b.type = 'button';
      b.style.left = clamp(x, 6, 94) + '%';
      b.style.top = clamp(y, 9, 91) + '%';
      b.style.setProperty('--masuk-tunda', (i * 55) + 'ms');
      b.innerHTML = '<span class="hotspot-titik" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="hotspot-nama">' + esc(h.nama) + '</span>';
      b.setAttribute('aria-label', h.nama + (h.desc ? ' — ' + h.desc : ''));
      b.addEventListener('click', function () { sfx('hotspot'); jalankanHotspot(loc, h, cerita); });
      visual.appendChild(b);
    });
    inner.appendChild(visual);

    var seksiCerita = el('div', 'seksi-lokasi');
    seksiCerita.id = 'interaksi-lokasi';
    seksiCerita.appendChild(el('h3', 'seksi-judul', 'Cerita di Sini Sekarang'));
    if (!cerita.length) {
      seksiCerita.appendChild(el('p', 'muted',
        'Tidak ada adegan kecil pada jam, cuaca, dan fase ini. Hotspot di gambar tetap bisa dijalani, ' +
        'dan tempat lain di peta menunjukkan angka bila ada cerita yang menunggu. Coba juga jam lain — pagi, sore, dan malam membawa orang yang berbeda.'));
    } else {
      var cgrid = el('div', 'kartu-grid');
      cerita.forEach(function (x) { cgrid.appendChild(kartuInteraksi(x, loc)); });
      seksiCerita.appendChild(cgrid);
    }
    inner.appendChild(seksiCerita);

    inner.appendChild(el('h3', 'seksi-judul', 'Orang di Sini'));
    if (!orang.length) {
      inner.appendChild(el('p', 'muted',
        'Sedang tidak ada tokoh yang tampak. Jadwal mereka bergerak mengikuti jam — sanggar ramai sore hari, dapur hampir selalu ada ibu.'));
    } else {
      var ogrid = el('div', 'kartu-grid');
      orang.forEach(function (n) {
        var card = el('article', 'card npc-kartu');
        card.innerHTML = '<img class="npc-wajah pixel" src="' +
          esc(charSrc(n.karakter || n.id, 'netral')) + '" alt="">' +
          '<div><h3>' + esc(n.nama) + '</h3>' +
          (n.peran ? '<p class="muted">' + esc(n.peran) + '</p>' : '') +
          '<p class="desc">' + esc(n.kegiatan || 'Sedang di sini.') + '</p></div>';
        var row = el('div', 'row');
        row.appendChild(button('btn small primary', 'Temui ' + n.nama, function () {
          bukaNpc(n, loc, cerita);
        }));
        card.appendChild(row);
        ogrid.appendChild(card);
      });
      inner.appendChild(ogrid);
    }

    inner.appendChild(el('h3', 'seksi-judul', 'Titik di ' + loc.nama));
    var hgrid = el('div', 'kartu-grid');
    (loc.hotspots || []).forEach(function (h, i) {
      var card = el('article', 'card aksi-kartu');
      card.innerHTML = '<div class="kartu-atas">' + ikonHTML(h.ikon) +
        '<h3>' + (i + 1) + '. ' + esc(h.nama) + '</h3></div>' +
        '<p class="desc">' + esc(h.desc || '') + '</p>';
      var row = el('div', 'row');
      row.appendChild(button('btn small primary', labelHotspot(h), function () {
        sfx('hotspot'); jalankanHotspot(loc, h, cerita);
      }, labelHotspot(h) + ': ' + h.nama));
      card.appendChild(row);
      hgrid.appendChild(card);
    });
    inner.appendChild(hgrid);
  }
  function kartuInteraksi(x, loc) {
    var card = el('article', 'card aksi-kartu interaksi-kartu');
    var npc = x.npc ? npcDari(x.npc) : null;
    card.innerHTML = '<div class="kartu-atas">' +
      ikonHTML(x.quest ? 'ikon-quest' : 'ikon-obrolan') +
      '<h3>' + esc(x.judul || 'Cerita kecil') + '</h3></div>' +
      '<div class="efek-baris"><span class="lencana">' + angka(x.menit, 30) + ' menit</span>' +
      (npc ? '<span class="lencana">' + esc(npc.nama) + '</span>' : '') +
      (x.quest ? '<span class="lencana harga">Rangkaian ' + angka(x.quest.tahap, 1) +
        '/' + angka(x.quest.total, 1) + '</span>' : '') +
      (x.janji ? '<span class="lencana">Janji</span>' : '') +
      (x.item ? '<span class="lencana gratis">Koleksi</span>' : '') +
      (x.sekali ? '<span class="lencana">Sekali</span>' : '') + '</div>' +
      (x.quest && x.quest.judul ? '<p class="desc">' + esc(x.quest.judul) + '</p>' : '');
    var row = el('div', 'row');
    row.appendChild(button('btn small primary', 'Mulai Cerita', function () {
      mulaiInteraksi(x, loc);
    }, 'Mulai cerita ' + (x.judul || '')));
    card.appendChild(row);
    return card;
  }
  function obrolanNpc(n) {
    var list = Array.isArray(n.obrolanLatar) ? n.obrolanLatar : [];
    if (!list.length) return n.nama + ' menyapa Mikayla dan meneruskan kegiatannya.';
    return list[Math.abs(state.sim.hari * 7 + Math.floor(state.sim.menit / 60)) % list.length];
  }
  function bukaNpc(n, loc, cerita) {
    sfx('sapa');
    var milik = (cerita || []).filter(function (x) { return x.npc === n.id; });
    openModal(n.nama, function (body) {
      var atas = el('div', 'npc-modal-atas');
      atas.innerHTML = '<img class="npc-wajah besar pixel" src="' +
        esc(charSrc(n.karakter || n.id, 'senang')) + '" alt=""><div>' +
        (n.peran ? '<p class="muted">' + esc(n.peran) + '</p>' : '') +
        '<p class="modal-cerita">' + esc(n.kegiatan || 'Sedang di sini.') + '</p>' +
        (typeof n.dari === 'number'
          ? '<p class="muted">Di ' + esc(loc.nama) + ' pukul ' + jamLabel({ menit: n.dari }) +
            '–' + jamLabel({ menit: angka(n.sampai) % 1440 }) + '.</p>' : '') + '</div>';
      body.appendChild(atas);
      body.appendChild(el('p', 'modal-cerita', obrolanNpc(n)));
      if (milik.length) {
        body.appendChild(el('h3', 'seksi-judul', 'Cerita Bersama ' + n.nama));
        milik.forEach(function (x) {
          body.appendChild(button('btn', x.judul + ' · ' + angka(x.menit, 30) + ' menit',
            function () { closeModal(); mulaiInteraksi(x, loc); }));
        });
      } else {
        body.appendChild(el('p', 'muted',
          'Tidak ada adegan tertulis bersama ' + n.nama + ' pada jam ini, tetapi ngobrol sebentar selalu bisa.'));
      }
      var row = el('div', 'row');
      row.appendChild(button('btn primary', 'Ngobrol Sebentar', function () {
        var pertama = state.world.ngobrolHari[n.id] !== state.sim.hari;
        if (pertama) {
          state.world.ngobrolHari[n.id] = state.sim.hari;
          terapkanEffects({ mood: 2, stres: -1 });
          majukanWaktu(10);
        }
        closeModal();
        ui.pesan = { ok: true, pesan: obrolanNpc(n) +
          (pertama ? ' Sepuluh menit yang ringan.' : ' Hari ini sudah sempat ngobrol; sapanya tetap hangat.') };
        sfx('sapa'); autosave(); renderHub();
      }));
      row.appendChild(button('btn', 'Tutup', closeModal));
      body.appendChild(row);
    });
  }
  function labelHotspot(h) {
    var a = String(h.aksi || '');
    if (a.indexOf('minigame:') === 0) return 'Mainkan';
    if (a.indexOf('toko:') === 0) return 'Lihat Makanan';
    if (a.indexOf('pergi:') === 0) return 'Pergi';
    if (a.indexOf('aktivitas:') === 0) return 'Jalani';
    return { interaksi: 'Lihat Cerita', tidur: 'Tidur', istirahat: 'Istirahat',
      pemulihan: 'Rawat Badan', jurnal: 'Buka Jurnal', tas: 'Buka Tas',
      celengan: 'Buka Celengan', kalender: 'Lihat Kalender', koleksi: 'Lihat Koleksi',
      kostum: 'Rawat Kostum', peta: 'Buka Peta' }[a] || 'Lihat';
  }
  function jalankanKegiatan(id, nama) {
    var ada = kegiatanSemua().some(function (a) { return a.id === id; });
    if (!ada) {
      modalTeks(nama || rapi(id), ['Kegiatan ini belum termuat. Cerita, makanan, dan istirahat tetap terbuka.']);
      return;
    }
    segarkanHub(hasilAksi(panggilSim('doActivity', state.sim, id,
      { pemanasan: true, pendinginan: true }), (nama || rapi(id)) + ' selesai.'), 'klik');
  }
  function jalankanHotspot(loc, h, cerita) {
    var aksi = String(h.aksi || 'lihat');
    var potong = aksi.indexOf(':');
    var jenis = potong >= 0 ? aksi.slice(0, potong) : aksi;
    var target = h.target || (potong >= 0 ? aksi.slice(potong + 1) : '');
    if (jenis === 'aktivitas' || jenis === 'kegiatan') return jalankanKegiatan(target, h.nama);
    if (jenis === 'toko') {
      ui.toko = target; ui.hubTab = 'makan'; ui.diLokasi = false; sfx('buka'); renderHub(); return;
    }
    if (jenis === 'pergi') return pergiKe(target);
    if (jenis === 'minigame' || jenis === 'mini') {
      var info = jenisMiniGame().filter(function (t) { return t.id === target; })[0];
      mainkanMiniGame(target, h.nama, faseKunci() === 'smp' ? 2 : 1, function (hasil) {
        applyMinigameResult(target, hasil);
        if (hasil && !hasil.skipped) majukanWaktu(30);
        ui.pesan = { ok: true, pesan: (hasil && hasil.pesan) ||
          (hasil && hasil.skipped ? 'Mini game dilewati tanpa hukuman.'
            : (info ? namaDari(info) : h.nama) + ' selesai.') };
        autosave(); renderHub();
      });
      return;
    }
    if (jenis === 'interaksi') {
      if ((cerita || []).length) { ui.gulirKe = '#interaksi-lokasi'; renderHub(); }
      else modalTeks(h.nama, [h.desc, suasanaLokasi(loc),
        'Belum ada adegan kecil pada jam ini. Coba pagi, sore, atau malam, atau lihat angka cerita di tempat lain pada peta.'],
        [button('btn primary', 'Lihat Peta', function () {
          closeModal(); ui.diLokasi = false; renderHub();
        })]);
      return;
    }
    if (jenis === 'tidur') {
      confirmModal('Tidur sampai pagi?',
        'Hari ini selesai di sini: tenaga pulih, pemulihan maju, dan besok ada uang saku serta bekal baru. Posisi cerita tidak berubah.',
        'Ya, Tidur', tidurHub);
      return;
    }
    if (jenis === 'istirahat') return jalankanKegiatan('istirahat', h.nama);
    if (jenis === 'kostum') return jalankanKegiatan('rawat-kostum', h.nama);
    if (jenis === 'jurnal') {
      modalTeks(h.nama, [h.desc], [
        button('btn primary', 'Tulis Jurnal', function () {
          closeModal(); jalankanKegiatan('jurnal', 'Menulis jurnal');
        }),
        button('btn', 'Baca Jurnal', function () {
          closeModal(); ui.hubTab = 'jurnal'; ui.diLokasi = false; renderHub();
        })]);
      return;
    }
    if (jenis === 'celengan') {
      openModal(h.nama, function (body) {
        body.appendChild(el('p', 'modal-cerita', h.desc || 'Celengan Mikayla.'));
        body.appendChild(el('p', 'muted', 'Uang saku ' + rupiah(state.sim.uang) +
          ' · tabungan ' + rupiah(state.sim.tabungan) +
          '. Makanan rumah selalu gratis, jadi menabung tidak pernah membuat Mikayla lapar.'));
        var row = el('div', 'row');
        row.appendChild(button('btn primary', 'Tabung Rp5.000', function () {
          closeModal();
          segarkanHub(hasilAksi(panggilSim('saveMoney', state.sim, 5000), 'Masuk celengan.'), 'koin');
        }));
        row.appendChild(button('btn', 'Ambil Rp5.000', function () {
          closeModal();
          segarkanHub(hasilAksi(panggilSim('withdrawSavings', state.sim, 5000), 'Diambil dari celengan.'), 'koin');
        }));
        row.appendChild(button('btn', 'Tutup', closeModal));
        body.appendChild(row);
      });
      return;
    }
    var tab = { pemulihan: 'tubuh', tas: 'tas', kalender: 'tugas', koleksi: 'koleksi', dekorasi: 'koleksi' }[jenis];
    if (tab) {
      ui.hubTab = tab; ui.diLokasi = false;
      if (jenis === 'dekorasi') ui.gulirKe = '#dekorasi-kamar';
      sfx(jenis === 'kalender' ? 'kalender' : 'buka');
      renderHub(); return;
    }
    if (jenis === 'peta') { ui.diLokasi = false; renderHub(); return; }
    /* Hotspot lihat yang tidak dikenal tetap berfungsi: suasana tempat dan
       jeda kecil sekali sehari, bukan tombol mati. */
    var kunci = loc.id + ':' + h.id;
    var pertama = state.world.hotspotHari[kunci] !== state.sim.hari;
    if (pertama) {
      state.world.hotspotHari[kunci] = state.sim.hari;
      terapkanEffects({ fokus: 1, mood: 1 });
      majukanWaktu(5);
      autosave();
    }
    modalTeks(h.nama, [h.desc, suasanaLokasi(loc)]);
  }

  /* ---------------- dialog interaksi ---------------- */
  function mulaiInteraksi(x, loc) {
    if (!x || !Array.isArray(x.lines)) return;
    ui.auto = false;
    ui.interaksi = { data: x, lokasi: loc || lokasiTampil(x.lokasi) || lokasiTampil('kamar'),
                     antre: clone(x.lines), page: 0, pilihanDibuat: false,
                     total: x.lines.length };
    sfx('sapa');
    renderInteraksi();
  }
  function itemInteraksi() {
    var s = ui.interaksi;
    while (s && s.antre.length && !conditionOk(s.antre[0])) s.antre.shift();
    return s && s.antre.length ? s.antre[0] : null;
  }
  function tokohInteraksi(item) {
    if (item && Array.isArray(item.chars) && item.chars.length) return item.chars;
    var s = ui.interaksi;
    var chars = [{ id: faseKunci() === 'smp' ? 'mikayla-smp' : 'mikayla-sd',
                   pos: s.data.npc ? 'kiri' : 'tengah', expr: 'netral' }];
    if (s.data.npc) {
      var n = npcDari(s.data.npc);
      chars.push({ id: n.karakter || s.data.npc, pos: 'kanan', expr: 'netral' });
    }
    return chars;
  }
  function kontrolInteraksi(lanjut) {
    var row = el('div', 'vn-controls');
    function add(label, fn, kelas, aria) {
      row.appendChild(button('ctl' + (kelas ? ' ' + kelas : ''), label,
        function (e) { e.stopPropagation(); fn(); }, aria || label));
    }
    if (lanjut) add('Lanjut', interaksiLanjut, 'utama');
    add('Lewati', lewatiInteraksi, null, 'Lewati ke pilihan atau akhir adegan');
    add('Riwayat', openBacklog);
    add('Keluar', keluarInteraksi, null, 'Keluar dari adegan kecil ini');
    return row;
  }
  function renderInteraksi(pertahankanKetik) {
    var ketikSelesai = !ui.typing || ui.typing.done;
    stopTimers();
    var s = ui.interaksi;
    if (!s) { renderHub(); return; }
    var item = itemInteraksi();
    if (!item) { selesaiInteraksi(); return; }
    ui.layar = 'interaksi';
    bunyiSuasana(s.lokasi.ambience || s.lokasi.id, s.lokasi);
    app.innerHTML = '';
    var stage = el('section', 'stage interaksi-stage');
    stage.innerHTML = stageHTML(
      { bg: item.bg || s.lokasi.bg, chars: tokohInteraksi(item) },
      item.who, { waktu: !item.bg, cuaca: !s.lokasi.dalamRuangan });
    app.appendChild(stage);

    var top = el('div', 'vn-top');
    top.innerHTML = '<div class="vn-top-row"><span class="chapter-label">' +
      esc(s.data.judul || 'Cerita kecil') + '</span>' +
      '<span class="chapter-count">' + esc(s.lokasi.nama) + ' · ' + jamLabel(state.sim) +
      ' · ' + esc(cuacaLabel(state.sim)) + '</span></div>' +
      '<div class="hud">' + hudHTML(state.sim) + '</div>';
    stage.insertBefore(top, stage.querySelector('.scene-area'));

    if (item.choice) {
      var zone = el('div', 'choice-zone');
      if (item.choice.prompt) zone.appendChild(el('p', 'choice-prompt', item.choice.prompt));
      (item.choice.options || []).forEach(function (opt) {
        zone.appendChild(button('choice-btn', opt.text, function () { pilihInteraksi(item, opt); }));
      });
      zone.appendChild(kontrolInteraksi(false));
      stage.appendChild(zone);
      var first = zone.querySelector('.choice-btn');
      if (first) first.focus({ preventScroll: true });
      return;
    }
    if (item.minigame) {
      var type = tipeMiniGame(item.minigame);
      var info = jenisMiniGame().filter(function (t) { return t.id === type; })[0] ||
        { id: type, nama: rapi(type) };
      var mz = el('div', 'choice-zone');
      var card = el('div', 'card gate-card');
      card.innerHTML = '<p class="jenis">' + esc(namaDari(info)) + ' · Tingkat ' +
        clamp(angka(item.difficulty, 1), 1, 3) + '</p><h3>' +
        esc(item.title || namaDari(info)) + '</h3><p class="muted">' + esc(descDari(info)) +
        '</p><p class="muted">Mode Mudah dan Lewati selalu ada di dalam permainan.</p>';
      var mrow = el('div', 'row'); mrow.style.justifyContent = 'center';
      mrow.appendChild(button('btn primary', 'Mainkan', function () {
        mainkanMiniGame(type, item.title || namaDari(info), item.difficulty || 1, function (hasil) {
          applyMinigameResult(type, hasil);
          s.pilihanDibuat = true;
          s.antre.shift(); s.page = 0;
          renderInteraksi();
          if (hasil && !hasil.skipped && hasil.pesan) toast(hasil.pesan, 3400);
        });
      }));
      mrow.appendChild(button('btn', 'Lewati', function () {
        s.antre.shift(); s.page = 0; renderInteraksi();
      }));
      card.appendChild(mrow);
      mz.appendChild(card);
      mz.appendChild(kontrolInteraksi(false));
      stage.appendChild(mz);
      return;
    }

    var narasi = !item.who || item.who === 'narasi';
    var dzone = el('div', 'dialog-zone');
    var box = el('div', 'dialog-box' + (narasi ? ' narasi-box' : ''));
    box.setAttribute('role', 'button');
    box.setAttribute('tabindex', '0');
    box.setAttribute('aria-label', 'Dialog adegan kecil. Ketuk atau tekan Spasi untuk lanjut.');
    if (!narasi) {
      var sp = el('span', 'speaker', item.who);
      sp.style.background = speakerColor(item.who);
      box.appendChild(sp);
    }
    var teks = el('p', 'dialog-text' + (narasi ? ' narasi' : ''));
    teks.setAttribute('aria-live', 'polite');
    box.appendChild(teks);
    var penanda = el('span', 'lanjut-penanda');
    penanda.setAttribute('aria-hidden', 'true');
    penanda.style.display = 'none';
    box.appendChild(penanda);
    dzone.appendChild(box);
    dzone.appendChild(kontrolInteraksi(true));
    stage.appendChild(dzone);
    stage.addEventListener('click', function (e) {
      if (e.target.closest('button') && !e.target.closest('.dialog-box')) return;
      interaksiLanjut();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); interaksiLanjut(); }
    });
    var halaman = paginate(item.text);
    if (!s.page || s.page >= halaman.length) s.page = 0;
    startTyping(teks, penanda, halaman[s.page], pertahankanKetik && ketikSelesai);
  }
  function interaksiLanjut() {
    var s = ui.interaksi;
    if (!s || modalOpen()) return;
    var item = itemInteraksi();
    if (!item) { selesaiInteraksi(); return; }
    if (item.choice || item.minigame) return;
    if (ui.typing && !ui.typing.done) { finishTyping(); return; }
    sfx('lanjut');
    var halaman = paginate(item.text);
    if ((s.page || 0) < halaman.length - 1) { s.page++; renderInteraksi(); return; }
    logLine(item);
    s.antre.shift(); s.page = 0;
    renderInteraksi();
  }
  function lewatiInteraksi() {
    var s = ui.interaksi;
    if (!s) return;
    for (var guard = 0; guard < 500; guard++) {
      var item = itemInteraksi();
      if (!item || item.choice || item.minigame) break;
      logLine(item);
      s.antre.shift(); s.page = 0;
    }
    sfx('klik');
    renderInteraksi();
  }
  function pilihInteraksi(item, opt) {
    var s = ui.interaksi;
    sfx('pilihan');
    if (item.choice && item.choice.prompt) {
      state.backlog.push({ who: 'narasi', text: item.choice.prompt });
    }
    state.backlog.push({ who: 'Pilihan Mikayla', text: opt.text });
    terapkanEffects(opt.effects);
    applyFlag(opt.flag);
    s.pilihanDibuat = true;
    s.antre.shift(); s.page = 0;
    s.antre = clone(opt.response || []).concat(s.antre);
    renderInteraksi();
  }
  function keluarInteraksi() {
    var s = ui.interaksi;
    if (!s) return;
    confirmModal('Keluar dari adegan ini?',
      s.pilihanDibuat
        ? 'Pilihanmu sudah berpengaruh, jadi adegan ini dicatat selesai dan waktunya berjalan. Kamu kembali ke ' + s.lokasi.nama + '.'
        : 'Belum ada pilihan yang dibuat. Adegan ini tetap menunggu di ' + s.lokasi.nama + ' pada jam yang cocok.',
      'Ya, Keluar', function () {
        if (s.pilihanDibuat) { selesaiInteraksi(); return; }
        var id = s.lokasi.id;
        ui.interaksi = null; ui.hub = true; ui.hubTab = 'peta';
        ui.lokasi = id; ui.diLokasi = true; ui.pesan = null;
        renderHub();
      });
  }
  /* Pencatatan cadangan bila world-v3.js belum ada; bentuk state-nya sama
     dengan createWorldState lane dunia. */
  function catatInteraksiSendiri(x) {
    var w = state.world, sim = state.sim, hari = sim.hari, pesan = (x.judul || 'Selesai') + '.';
    var hasil = { ok: true, quest: null, janji: null, item: null };
    if (x.quest && x.quest.id) {
      var tahap = Math.max(1, Math.round(angka(x.quest.tahap, 1)));
      var q = w.quest[x.quest.id] || { id: x.quest.id, judul: x.quest.judul || x.quest.id,
        tahap: 0, total: Math.max(tahap, angka(x.quest.total, tahap)), selesai: false,
        hariMulai: hari, hariSelesai: 0 };
      q.tahap = Math.max(q.tahap, tahap);
      q.total = Math.max(q.total, tahap, angka(x.quest.total));
      if (q.tahap >= q.total && !q.selesai) { q.selesai = true; q.hariSelesai = hari; }
      w.quest[q.id] = q; hasil.quest = q;
      pesan += q.selesai ? ' Rangkaian "' + q.judul + '" selesai.'
        : ' ' + q.judul + ': ' + q.tahap + ' dari ' + q.total + '.';
    }
    if (x.janji && x.janji.id) {
      var p = w.janji[x.janji.id];
      if (p && !p.selesai && p.dari !== x.id) {
        p.selesai = true; p.hariSelesai = hari;
        hasil.janji = Object.assign({}, p, { ditepati: true });
        pesan += ' Janji ditepati.';
      } else if (!p) {
        p = { id: x.janji.id, teks: x.janji.teks || x.janji.id, hariDibuat: hari,
              hariJatuhTempo: hari + clamp(Math.round(angka(x.janji.hariLagi, 1)), 0, 30),
              selesai: false, hariSelesai: 0, dari: x.id };
        w.janji[p.id] = p;
        hasil.janji = Object.assign({}, p, { baru: true });
        pesan += ' Janji tercatat untuk hari ke-' + p.hariJatuhTempo + '.';
      }
    }
    if (x.item && x.item.id) {
      var it = w.koleksi[x.item.id] || { id: x.item.id, nama: x.item.nama || x.item.id,
        jumlah: 0, hariDapat: hari, dari: x.id };
      it.jumlah++;
      w.koleksi[it.id] = it; hasil.item = it;
      pesan += ' Masuk koleksi: ' + it.nama + '.';
    }
    var sudah = w.interaksi[x.id];
    w.interaksi[x.id] = { jumlah: (sudah ? sudah.jumlah : 0) + 1,
                          hariTerakhir: hari, lokasi: x.lokasi || '' };
    w.catatan.push({ hari: hari, teks: pesan });
    majukanWaktu(clamp(Math.round(angka(x.menit, 30)), 0, 360));
    hasil.pesan = pesan;
    return hasil;
  }
  function selesaiInteraksi() {
    var s = ui.interaksi;
    if (!s) return;
    var x = s.data, id = s.lokasi.id;
    ui.interaksi = null;
    /* completeInteraction lane dunia memajukan waktu sim sendiri; engine
       tidak memajukannya lagi. Effects pilihan sudah diterapkan di dialog. */
    var hasil = panggilDunia('completeInteraction', state, state.sim, x, konteksDunia());
    if (!hasil || typeof hasil !== 'object') hasil = catatInteraksiSendiri(x);
    state.world = lengkapiDunia(state.world);
    state.world.lokasi = id;
    rapikanSim();
    sfx(hasil.quest && hasil.quest.selesai ? 'quest-selesai'
      : hasil.quest ? 'quest-maju'
      : hasil.janji && hasil.janji.ditepati ? 'janji-ditepati'
      : hasil.janji ? 'janji-dibuat'
      : hasil.item ? 'item' : 'berhasil');
    ui.hub = true; ui.hubTab = 'peta'; ui.lokasi = id; ui.diLokasi = true;
    ui.pesan = { ok: hasil.ok !== false,
                 pesan: hasil.pesan || ((x.judul || 'Cerita kecil') + ' selesai.') };
    autosave();
    renderHub();
    toast(ui.pesan.pesan, 4200);
  }

  /* ---------------- quest, janji, kalender, tugas, koleksi ---------------- */
  function daftarQuest() {
    var list = panggilDunia('questList', state);
    if (Array.isArray(list)) return list;
    return Object.keys(state.world.quest).map(function (id) { return state.world.quest[id]; });
  }
  function daftarJanji() {
    var list = panggilDunia('promiseList', state, state.sim);
    if (Array.isArray(list)) return list;
    return Object.keys(state.world.janji).map(function (id) {
      var p = Object.assign({}, state.world.janji[id]);
      p.hariLagi = angka(p.hariJatuhTempo) - state.sim.hari;
      p.status = p.selesai ? 'ditepati' : p.hariLagi > 0 ? 'menunggu'
        : p.hariLagi === 0 ? 'hari-ini' : 'menunggu-ditepati';
      return p;
    });
  }
  function daftarKoleksi() {
    var list = panggilDunia('collectionList', state);
    if (Array.isArray(list)) return list;
    return Object.keys(state.world.koleksi).map(function (id) { return state.world.koleksi[id]; });
  }
  function tugasHariIni() {
    var sim = state.sim;
    var ceritaHariIni = Object.keys(state.world.interaksi).some(function (id) {
      return state.world.interaksi[id].hariTerakhir === sim.hari;
    });
    return [
      { judul: 'Makan yang cukup', selesai: angka(sim.kenyang) >= 55,
        desc: angka(sim.kenyang) >= 55 ? 'Perut sudah terisi baik.'
          : 'Dapur rumah selalu gratis; bekal dan warung juga ada.',
        label: 'Makan', fn: function () { ui.hubTab = 'makan'; renderHub(); } },
      { judul: 'Minum air', selesai: angka(sim.hidrasi) >= 55,
        desc: angka(sim.hidrasi) >= 55 ? 'Botol minum bekerja dengan baik.'
          : 'Isi ulang botol minum sebelum kegiatan berikutnya.',
        label: 'Buka Tas', fn: function () { ui.hubTab = 'tas'; renderHub(); } },
      { judul: 'Tugas sekolah rapi', selesai: angka(sim.sekolah.pr) < 35,
        desc: angka(sim.sekolah.pr) < 35 ? 'PR sedang dalam jangkauan.'
          : 'Ada PR yang menumpuk. Satu sesi tenang membantu banyak.',
        label: 'Kerjakan PR', fn: function () { jalankanKegiatan('kerjakan-pr', 'Mengerjakan PR'); } },
      { judul: cederaAktif(sim) ? 'Jaga pemulihan' : 'Jaga tenaga',
        selesai: cederaAktif(sim) ? angka(sim.nyeri) < 55 : angka(sim.stamina) >= 35,
        desc: cederaAktif(sim) ? tubuhTeks(sim) + '. Istirahat adalah bagian dari menari.'
          : angka(sim.stamina) >= 35 ? 'Tenaga masih cukup untuk hari ini.'
          : 'Badan meminta jeda, makan, atau tidur.',
        label: 'Lihat Tubuh', fn: function () { ui.hubTab = 'tubuh'; renderHub(); } },
      { judul: 'Temui seseorang', selesai: ceritaHariIni,
        desc: ceritaHariIni ? 'Hari ini sudah ada cerita kecil yang dijalani.'
          : 'Peta menunjukkan siapa yang sedang di mana dan cerita yang menunggu.',
        label: 'Buka Peta', fn: function () { ui.hubTab = 'peta'; ui.diLokasi = false; renderHub(); } }
    ];
  }
  function hubTugas(inner) {
    var sim = state.sim;
    var kal = panggilDunia('calendar', sim, konteksDunia());
    var hari = kal && Array.isArray(kal.hari) ? kal.hari : [];
    inner.appendChild(kartuSemester(kal));
    inner.appendChild(el('h3', 'seksi-judul', 'Kalender'));
    if (!hari.length) {
      inner.appendChild(el('div', 'card', ''));
      inner.lastChild.innerHTML = '<h3>' + esc(tanggalSim(sim)) + '</h3>' +
        '<p class="muted">Hari ke-' + angka(sim.hari, 1) + ' · pukul ' + jamLabel(sim) +
        ' · ' + esc(cuacaLabel(sim)) + '. Kalender kejadian belum termuat.</p>';
    } else {
      var kgrid = el('div', 'kalender-grid');
      hari.slice(0, 14).forEach(function (d) {
        var card = el('article', 'card hari-kartu' + (d.hariIni ? ' hari-ini' : ''));
        card.innerHTML = '<div class="bab">' + (d.hariIni ? 'Hari ini · ' : '') +
          esc(d.namaHari || '') + '</div><h3>' + angka(d.tanggal) + ' ' + esc(d.namaBulan || '') + '</h3>' +
          '<p class="muted">Hari ke-' + angka(d.hariKe) +
          (d.cuaca ? ' · ' + esc(cuacaLabel({ cuaca: d.cuaca })) : '') +
          (d.sekolah ? ' · sekolah' : d.akhirPekan ? ' · akhir pekan' : ' · libur') + '</p>';
        (d.kejadian || []).forEach(function (e) {
          var item = el('div', 'kejadian');
          item.innerHTML = '<strong>' + esc(jamLabel({ menit: e.jam })) + ' · ' + esc(e.judul) +
            '</strong><p class="muted">' + esc(e.desc || '') + '</p>';
          if (d.hariIni && e.lokasi && lokasiTampil(e.lokasi)) {
            item.appendChild(button('btn small', 'Pergi', function () { pergiKe(e.lokasi); },
              'Pergi untuk ' + e.judul));
          }
          card.appendChild(item);
        });
        (d.janji || []).forEach(function (p) {
          card.appendChild(el('p', 'janji-baris', 'Janji: ' + p.teks));
        });
        kgrid.appendChild(card);
      });
      inner.appendChild(kgrid);
      inner.appendChild(el('p', 'muted',
        'Kejadian kalender adalah ritme minggu, bukan ujian: yang terlewat kembali minggu depan, dan cuaca besok tidak dikarang.'));
    }

    inner.appendChild(el('h3', 'seksi-judul', 'Tugas Hari Ini'));
    var tgrid = el('div', 'kartu-grid');
    tugasHariIni().forEach(function (t) {
      var card = el('article', 'card aksi-kartu tugas-kartu' + (t.selesai ? ' selesai' : ''));
      card.innerHTML = '<div class="kartu-atas"><span class="tanda-tugas" aria-hidden="true">' +
        (t.selesai ? 'S' : '·') + '</span><h3>' + esc(t.judul) + '</h3>' +
        '<span class="lencana ' + (t.selesai ? 'gratis' : 'harga') + '">' +
        (t.selesai ? 'Beres' : 'Belum') + '</span></div><p class="desc">' + esc(t.desc) + '</p>';
      var row = el('div', 'row');
      row.appendChild(button('btn small' + (t.selesai ? '' : ' primary'), t.label, t.fn));
      card.appendChild(row);
      tgrid.appendChild(card);
    });
    inner.appendChild(tgrid);

    var quests = daftarQuest();
    inner.appendChild(el('h3', 'seksi-judul', 'Rangkaian Cerita'));
    if (!quests.length) {
      inner.appendChild(el('p', 'muted',
        'Belum ada rangkaian yang dimulai. Adegan bertanda Rangkaian di peta membuka cerita beberapa tahap — kostum, buku, pasar, dan orang-orang sanggar.'));
    } else {
      var qgrid = el('div', 'kartu-grid');
      quests.forEach(function (q) {
        var berikut = q.selesai ? null : semuaInteraksi().filter(function (x) {
          return x.quest && x.quest.id === q.id &&
            Math.max(1, Math.round(angka(x.quest.tahap, 1))) === q.tahap + 1;
        })[0];
        var loc = berikut ? lokasiTampil(berikut.lokasi) : null;
        var card = el('article', 'card aksi-kartu');
        card.innerHTML = '<div class="kartu-atas">' + ikonHTML('ikon-quest') +
          '<h3>' + esc(q.judul) + '</h3><span class="lencana ' +
          (q.selesai ? 'gratis' : 'harga') + '">' + q.tahap + '/' + q.total + '</span></div>' +
          '<div class="meter"><i class="isi-kenyang" style="width:' +
          clamp(Math.round(q.tahap * 100 / Math.max(1, q.total)), 0, 100) + '%"></i></div>' +
          '<p class="desc">' + (q.selesai ? 'Selesai pada hari ke-' + angka(q.hariSelesai, sim.hari) + '.'
            : berikut ? 'Berikutnya: ' + esc(berikut.judul) +
              (loc ? ' di ' + esc(loc.nama) : '') +
              (Array.isArray(berikut.waktu) && berikut.waktu.length
                ? ' (' + esc(berikut.waktu.join(', ')) + ')' : '') + '.'
            : 'Tahap berikutnya akan muncul di peta pada jam dan fase yang cocok.') + '</p>';
        if (loc) {
          var row = el('div', 'row');
          row.appendChild(button('btn small primary', 'Ke ' + loc.nama, function () {
            pergiKe(loc.id);
          }));
          card.appendChild(row);
        }
        qgrid.appendChild(card);
      });
      inner.appendChild(qgrid);
    }

    var janji = daftarJanji();
    inner.appendChild(el('h3', 'seksi-judul', 'Janji'));
    if (!janji.length) {
      inner.appendChild(el('p', 'muted',
        'Belum ada janji tercatat. Janji dari adegan kecil akan muncul di sini dan di kalender — lewat hari tidak menghukum, hanya menunggu ditepati.'));
    } else {
      var jgrid = el('div', 'kartu-grid');
      janji.forEach(function (p) {
        var status = { ditepati: 'Sudah ditepati', 'hari-ini': 'Hari ini',
          menunggu: 'Dalam ' + Math.max(0, angka(p.hariLagi)) + ' hari',
          'menunggu-ditepati': 'Menunggu ditepati' }[p.status] || rapi(p.status || '');
        var card = el('article', 'card aksi-kartu');
        card.innerHTML = '<div class="kartu-atas">' + ikonHTML('ikon-kalender') +
          '<h3>' + esc(p.teks) + '</h3></div><div class="efek-baris">' +
          '<span class="lencana ' + (p.selesai ? 'gratis' : 'harga') + '">' + esc(status) + '</span>' +
          '<span class="lencana">Hari ke-' + angka(p.hariJatuhTempo) + '</span></div>' +
          '<p class="desc">' + (p.selesai ? 'Ditepati pada hari ke-' + angka(p.hariSelesai, sim.hari) + '.'
            : 'Adegan lanjutannya bisa muncul di peta; kalau sudah kamu tepati lewat kegiatan hari ini, tandai di sini.') + '</p>';
        if (!p.selesai) {
          var row = el('div', 'row');
          row.appendChild(button('btn small', 'Lihat Peta', function () {
            ui.hubTab = 'peta'; ui.diLokasi = false; renderHub();
          }));
          row.appendChild(button('btn small primary', 'Sudah Kutepati', function () {
            var asli = state.world.janji[p.id];
            if (asli) { asli.selesai = true; asli.hariSelesai = sim.hari; }
            terapkanEffects({ mood: 2, motivasi: 1 });
            sfx('janji-ditepati');
            ui.pesan = { ok: true, pesan: 'Janji ditepati: ' + p.teks };
            autosave(); renderHub();
          }));
          card.appendChild(row);
        }
        jgrid.appendChild(card);
      });
      inner.appendChild(jgrid);
    }

    var seksiKoleksi = el('div', 'seksi-lokasi');
    seksiKoleksi.id = 'koleksi-mikayla';
    seksiKoleksi.appendChild(el('h3', 'seksi-judul', 'Koleksi Mikayla'));
    var koleksi = daftarKoleksi();
    var semuaItem = {};
    semuaInteraksi().forEach(function (x) {
      if (x.item && x.item.id) semuaItem[x.item.id] = x.item.nama || x.item.id;
    });
    seksiKoleksi.appendChild(el('p', 'muted', koleksi.length + ' dari ' +
      Math.max(koleksi.length, Object.keys(semuaItem).length) +
      ' kenangan kecil terkumpul — bukan untuk dijual, untuk diingat.'));
    if (!koleksi.length) {
      seksiKoleksi.appendChild(el('p', 'muted',
        'Kotak kenangannya masih kosong. Adegan bertanda Koleksi di peta meninggalkan benda kecil: catatan, kancing, foto, dan tanda hari yang baik.'));
    } else {
      var grid = el('div', 'kartu-grid tiga');
      koleksi.forEach(function (it) {
        var card = el('article', 'card aksi-kartu koleksi-kartu');
        card.innerHTML = '<div class="kartu-atas">' +
          (ikonHTML('ikon-' + it.id) || ikonHTML('ikon-selendang')) +
          '<h3>' + esc(it.nama) + '</h3>' +
          (angka(it.jumlah, 1) > 1 ? '<span class="lencana">× ' + it.jumlah + '</span>' : '') +
          '</div><p class="desc">Didapat pada hari ke-' + angka(it.hariDapat, sim.hari) + '.</p>';
        grid.appendChild(card);
      });
      seksiKoleksi.appendChild(grid);
    }
    inner.appendChild(seksiKoleksi);
  }


  /* =====================================================================
     V4: jam adegan, semester, koleksi & dekorasi, galeri musik,
     hidup bebas, Perjalanan Baru+
     ===================================================================== */

  /* ---------------- jam HUD mengikuti adegan ---------------- */
  /* Sim selalu lahir 06.00, padahal bab 1 dibuka "Sore itu Jakarta masih
     panas". Saat sebuah adegan cerita PERTAMA dimasuki, jam sim disetel
     ke suasana adegan itu: jam eksplisit adegan (jam/menit/waktu) menang,
     lalu "pukul HH.MM" di baris-baris awal, lalu penanda waktu pada nama
     latar, lalu kata waktu paling awal di tiga baris teks pertama.
     Tanpa petunjuk, jam dibiarkan. Kunci adegan disimpan, jadi membuka
     hub/peta di tengah adegan tidak memutar balik jam yang sudah
     dijalani pemain, dan tidak ada efek lapar/lelah dari penyetelan ini. */
  var JAM_KATA = [
    [/tengah malam/, 0], [/subuh|fajar|sebelum matahari/, 330],
    [/pagi-pagi|pagi sekali|pagi buta/, 390], [/\bpagi\b/, 450],
    [/menjelang siang|hampir siang/, 660], [/\bsiang\b|tengah hari/, 750],
    [/sore-sore|menjelang sore/, 930], [/\bsore\b/, 960],
    [/senja|magrib|matahari (?:mulai )?tenggelam|langit oranye/, 1080],
    [/\bmalam\b|sesudah isya|sebelum tidur/, 1170]
  ];
  function jamDariAdegan(sc) {
    if (!sc) return null;
    if (typeof sc.menit === 'number') return ((Math.round(sc.menit) % 1440) + 1440) % 1440;
    var eksplisit = sc.jam != null ? String(sc.jam) : (sc.waktu != null ? String(sc.waktu) : '');
    var m = eksplisit.match(/(\d{1,2})[.:](\d{2})/);
    if (m) return clamp(+m[1], 0, 23) * 60 + clamp(+m[2], 0, 59);
    if (eksplisit) {
      for (var i = 0; i < JAM_KATA.length; i++) {
        if (JAM_KATA[i][0].test(eksplisit.toLowerCase())) return JAM_KATA[i][1];
      }
    }
    var baris = (sc.lines || []).filter(function (l) { return l && l.text; }).slice(0, 3);
    var teks = baris.map(function (l) { return l.text; }).join(' ').toLowerCase();
    m = teks.match(/pukul\s+(\d{1,2})[.:](\d{2})/);
    if (m) return clamp(+m[1], 0, 23) * 60 + clamp(+m[2], 0, 59);
    var bg = String(sc.bg || '').toLowerCase();
    if (/(^|-)sore($|-)/.test(bg)) return 960;
    if (/(^|-)malam($|-)/.test(bg)) return 1170;
    if (/(^|-)pagi($|-)/.test(bg)) return 450;
    if (/(^|-)siang($|-)/.test(bg)) return 750;
    /* Kata waktu yang MUNCUL PALING AWAL di teks, bukan yang pertama di
       daftar: "pagi ini ia mengingat malam kemarin" tetap pagi. */
    var terbaik = null, posisi = Infinity;
    JAM_KATA.forEach(function (pasang) {
      var cocok = pasang[0].exec(teks);
      if (cocok && cocok.index < posisi) { posisi = cocok.index; terbaik = pasang[1]; }
    });
    return terbaik;
  }
  function sesuaikanJamAdegan(ch, sc) {
    if (!state || !state.sim || !ch || !sc) return;
    var kunci = state.mode + ':' + kunciBab(ch) + ':' + state.sceneIdx;
    if (state.jamAdeganKunci === kunci) return;
    state.jamAdeganKunci = kunci;
    var jam = jamDariAdegan(sc);
    if (jam != null) state.sim.menit = jam;
  }

  /* ---------------- semester & musim ---------------- */
  /* world-v4 didahulukan bila ia menyediakan semester (fungsi semester()
     atau medan pada calendar()); selain itu diturunkan dari bulan sim:
     Juli-Desember ganjil, Januari-Juni genap, liburan antarjenjang
     berdiri sendiri. Musim Jakarta: hujan kira-kira November-Februari. */
  function infoSemester(kal) {
    var sim = state.sim;
    var dari = panggilDunia('semesterUntuk', sim) || panggilDunia('semester', sim, konteksDunia()) ||
      (kal && (kal.semester || kal.infoSemester));
    if (typeof dari === 'string' && dari) return { judul: dari, desc: '' };
    if (dari && typeof dari === 'object' && (dari.judul || dari.nama || dari.label)) {
      return { judul: dari.judul || dari.nama || dari.label,
               desc: dari.desc || dari.deskripsi || dari.teks || '' };
    }
    var bulan = clamp(Math.round(angka(sim.kalender && sim.kalender.bulan, 7)), 0, 11);
    var musim = (bulan >= 10 || bulan <= 1) ? 'musim hujan'
      : (bulan >= 5 && bulan <= 8) ? 'musim kemarau' : 'peralihan musim';
    if (/liburan/i.test(String(sim.fase || ''))) {
      return { judul: 'Liburan antarjenjang',
        desc: 'Di antara SD dan SMP: ' + musim + ', tanpa bel sekolah, dan selendang ' +
          'yang pelan-pelan dibuka lagi.' };
    }
    var ganjil = bulan >= 6;
    return {
      judul: (sim.fase || '') + ' · Semester ' + (ganjil ? 'Ganjil' : 'Genap'),
      desc: 'Sekarang ' + musim + ' di Jakarta. ' + (ganjil
        ? 'Semester ganjil berjalan Juli sampai Desember: kelas baru, jadwal baru, dan latihan yang mencari ritmenya lagi.'
        : 'Semester genap berjalan Januari sampai Juni: tugas menumpuk pelan-pelan dan panggung akhir semester mulai terlihat.')
    };
  }
  function kartuSemester(kal) {
    var info = infoSemester(kal);
    var card = el('div', 'card semester-kartu');
    card.innerHTML = '<div class="kartu-atas">' + ikonHTML('ikon-kalender') +
      '<h3>' + esc(info.judul) + '</h3></div>' +
      (info.desc ? '<p class="muted">' + esc(info.desc) + '</p>' : '');
    var acara = kal && (kal.acara || kal.acaraSemester || kal.kegiatan);
    if (Array.isArray(acara) && acara.length) {
      acara.slice(0, 8).forEach(function (a) {
        card.appendChild(el('p', 'janji-baris',
          typeof a === 'string' ? a : ((a.judul || a.nama || '') +
            (a.desc || a.deskripsi ? ' — ' + (a.desc || a.deskripsi) : ''))));
      });
    }
    return card;
  }

  /* ---------------- koleksi & dekorasi kamar ---------------- */
  var DEKORASI_BAWAAN = [
    { id: 'selendang-dinding', nama: 'Selendang pertama di dinding', harga: 0, kenangan: 1,
      ikon: 'ikon-selendang', desc: 'Dilipat rapi lalu digantung di paku kecil. Bukan pajangan panggung, hanya pengingat.' },
    { id: 'foto-keluarga', nama: 'Foto bersama Ibu', harga: 0, kenangan: 5,
      ikon: 'ikon-kamera', desc: 'Foto agak miring di tepi panggung. Ibu tertawa, Mikayla belum sempat bergaya.' },
    { id: 'tanaman-jendela', nama: 'Tanaman kecil di jendela', harga: 8000,
      ikon: 'ikon-bunga', desc: 'Disiram pagi-pagi. Daun barunya dirayakan seperti hitungan yang akhirnya hafal.' },
    { id: 'lampu-meja', nama: 'Lampu meja hangat', harga: 15000,
      ikon: 'ikon-lampu-panggung', desc: 'Untuk PR dan jurnal malam hari, supaya mata tidak ikut lelah.' },
    { id: 'rak-jurnal', nama: 'Rak jurnal dan buku', harga: 18000,
      ikon: 'ikon-jurnal', desc: 'Jurnal latihan, buku cerita, dan catatan hitungan tinggal serumah.' },
    { id: 'cermin-latihan', nama: 'Cermin latihan kecil', harga: 25000,
      ikon: 'ikon-cermin', desc: 'Cukup untuk memeriksa tangan dan bahu, bukan untuk memaksa badan.' },
    { id: 'kain-batik-meja', nama: 'Kain batik di meja', harga: 12000,
      ikon: 'ikon-kain-batik', desc: 'Sisa kain pilihan Ibu di toko kain, dijahit pinggirnya supaya rapi.' },
    { id: 'kotak-kenangan', nama: 'Kotak kenangan', harga: 0, kenangan: 15,
      ikon: 'ikon-koper', desc: 'Kancing, catatan, dan benda kecil dari adegan-adegan hari Mikayla.' },
    { id: 'melati-kering', nama: 'Ronce melati kering', harga: 0, kenangan: 30,
      ikon: 'ikon-melati', desc: 'Dari sanggul yang pernah dipakai tampil. Wanginya tinggal sedikit, ceritanya utuh.' },
    { id: 'kalender-dinding', nama: 'Kalender dinding bertanda', harga: 6000,
      ikon: 'ikon-kalender', desc: 'Hari latihan, hari istirahat, dan janji kecil ditandai pensil warna.' }
  ];
  function katalogDekorasi() {
    var w = Dunia() || {};
    var hidup = state ? panggilDunia('dekorasiList', state) : null;
    var dari = Array.isArray(hidup) && hidup.length ? hidup
      : daftar(w.DECORATIONS || w.DEKORASI || w.decorations || w.dekorasi);
    var terlihat = {}, out = [];
    dari.concat(DEKORASI_BAWAAN).forEach(function (d) {
      if (d && d.id && !terlihat[d.id]) { terlihat[d.id] = true; out.push(d); }
    });
    return out;
  }
  function keadaanV4() {
    if (!state.v4 || typeof state.v4 !== 'object') state.v4 = { dekorasi: {} };
    if (!state.v4.dekorasi || typeof state.v4.dekorasi !== 'object') state.v4.dekorasi = {};
    return state.v4;
  }
  function hubKoleksi(inner) {
    var sim = state.sim;
    inner.appendChild(kartuSemester(null));
    inner.appendChild(el('h3', 'seksi-judul', 'Koleksi Mikayla'));
    var koleksi = daftarKoleksi();
    var semuaItem = {};
    semuaInteraksi().forEach(function (x) {
      if (x.item && x.item.id) semuaItem[x.item.id] = x.item.nama || x.item.id;
    });
    var w = Dunia() || {};
    daftar(w.KOLEKSI_V4 || w.COLLECTIBLES || w.KOLEKSI || w.collectibles).forEach(function (it) {
      if (it.id && !semuaItem[it.id]) semuaItem[it.id] = namaDari(it);
    });
    inner.appendChild(el('p', 'muted', koleksi.length + ' dari ' +
      Math.max(koleksi.length, Object.keys(semuaItem).length) +
      ' kenangan kecil terkumpul dari adegan di peta — bukan untuk dijual, untuk diingat.'));
    if (!koleksi.length) {
      var kosong = el('div', 'card');
      kosong.innerHTML = '<h3>Kotaknya masih kosong</h3><p class="muted">Adegan bertanda Koleksi di peta meninggalkan benda kecil: catatan, kancing, foto, dan tanda hari yang baik.</p>';
      kosong.appendChild(button('btn small primary', 'Buka Peta', function () {
        ui.hubTab = 'peta'; ui.diLokasi = false; renderHub();
      }));
      inner.appendChild(kosong);
    } else {
      var grid = el('div', 'kartu-grid tiga');
      koleksi.forEach(function (it) {
        var card = el('article', 'card aksi-kartu koleksi-kartu');
        card.innerHTML = '<div class="kartu-atas">' +
          (ikonHTML('ikon-' + it.id) || ikonHTML('ikon-selendang')) +
          '<h3>' + esc(it.nama || rapi(it.id)) + '</h3>' +
          (angka(it.jumlah, 1) > 1 ? '<span class="lencana">× ' + it.jumlah + '</span>' : '') +
          '</div><p class="desc">' + esc(it.desc || ('Didapat pada hari ke-' +
            angka(it.hariDapat, sim.hari) + '.')) + '</p>';
        grid.appendChild(card);
      });
      inner.appendChild(grid);
    }

    /* Resep / tujuan beli dari dunia bila lane dunia menyediakannya. */
    [['Resep Dapur', panggilDunia('resepList', state) || w.RECIPES || w.RESEP || w.recipes],
     ['Tujuan Menabung', panggilDunia('tujuanBeliList', state, sim) ||
        w.GOALS || w.TUJUAN_BELI || w.tujuanBeli || w.goals]
    ].forEach(function (pasang) {
      var isi = daftar(pasang[1]);
      if (!isi.length) return;
      inner.appendChild(el('h3', 'seksi-judul', pasang[0]));
      var g = el('div', 'kartu-grid tiga');
      isi.forEach(function (it) {
        var card = el('article', 'card aksi-kartu');
        card.innerHTML = '<div class="kartu-atas">' + ikonHTML(it.ikon || 'ikon-jurnal') +
          '<h3>' + esc(namaDari(it)) + '</h3>' +
          (angka(it.harga) ? '<span class="lencana harga">' + esc(rupiah(it.harga)) + '</span>' : '') +
          '</div><p class="desc">' + esc(descDari(it) ||
            (it.terbuka === false ? 'Belum dikenal. Dapur dan orang-orang di peta menyimpannya.'
              : it.terbeli ? 'Sudah terbeli.' : '')) + '</p>';
        if (pasang[0] === 'Tujuan Menabung' && !it.terbeli &&
            Dunia() && typeof Dunia().beliTujuan === 'function') {
          var brow = el('div', 'row');
          brow.appendChild(button('btn small primary', 'Beli', function () {
            segarkanHub(hasilAksi(panggilDunia('beliTujuan', state, sim, it.id),
              namaDari(it) + ' terbeli.'), 'koin');
          }, 'Beli ' + namaDari(it)));
          card.appendChild(brow);
        }
        g.appendChild(card);
      });
      inner.appendChild(g);
    });

    var seksi = el('div', 'seksi-lokasi');
    seksi.id = 'dekorasi-kamar';
    seksi.appendChild(el('h3', 'seksi-judul', 'Dekorasi Kamar'));
    var v4 = keadaanV4();
    var katalog = katalogDekorasi();
    function punyaDekorasi(d) {
      if (v4.dekorasi[d.id]) return v4.dekorasi[d.id];
      if (d.dimiliki || d.punya) return { punya: true, terpasang: !!d.terpasang, dunia: true };
      return null;
    }
    var terpasang = katalog.filter(function (d) {
      var p = punyaDekorasi(d); return p && p.terpasang;
    });
    var kamar = el('div', 'kamar-visual');
    kamar.innerHTML = '<img class="pixel" src="' + esc(bgSrc('kamar', true)) +
      '" alt="Kamar Mikayla">' +
      '<div class="kamar-isi">' + (terpasang.length
        ? terpasang.map(function (d) {
            return '<span class="lencana gratis">' + esc(namaDari(d)) + '</span>';
          }).join('')
        : '<span class="lencana">Kamarnya masih polos</span>') + '</div>';
    seksi.appendChild(kamar);
    seksi.appendChild(el('p', 'muted',
      'Hias kamar pelan-pelan: sebagian hadiah kenangan cerita, sebagian dari uang saku. ' +
      'Makanan rumah selalu gratis, jadi dekorasi tidak pernah membuat Mikayla lapar. ' +
      'Uang saku sekarang ' + rupiah(sim.uang) + '.'));
    var kenangan = Object.keys(profile.galeri).length;
    var dgrid = el('div', 'kartu-grid');
    katalog.forEach(function (d) {
      var punya = punyaDekorasi(d);
      var harga = angka(d.harga);
      var perlu = angka(d.kenangan);
      var terbuka = !perlu || kenangan >= perlu;
      var card = el('article', 'card aksi-kartu dekorasi-kartu' +
        (punya && punya.terpasang ? ' terpasang' : ''));
      card.innerHTML = '<div class="kartu-atas">' +
        (ikonHTML(d.ikon || ('ikon-' + d.id)) || ikonHTML('ikon-bunga')) +
        '<h3>' + esc(namaDari(d)) + '</h3>' +
        '<span class="lencana ' + (punya ? 'gratis' : 'harga') + '">' +
        (punya ? (punya.terpasang ? 'Terpasang' : 'Dimiliki')
          : harga ? esc(rupiah(harga)) : perlu ? perlu + ' kenangan' : 'Gratis') +
        '</span></div><p class="desc">' + esc(descDari(d)) + '</p>';
      var row = el('div', 'row');
      if (punya) {
        row.appendChild(button('btn small' + (punya.terpasang ? '' : ' primary'),
          punya.terpasang ? 'Lepas' : 'Pasang', function () {
            var mau = !punya.terpasang;
            if (punya.dunia && Dunia() && typeof Dunia().pasangDekorasi === 'function') {
              panggilDunia('pasangDekorasi', state, d.id, mau);
            } else {
              v4.dekorasi[d.id] = { punya: true, terpasang: mau, hari: sim.hari };
            }
            punya.terpasang = mau;
            sfx(punya.terpasang ? 'berhasil' : 'klik');
            ui.pesan = { ok: true, pesan: namaDari(d) +
              (punya.terpasang ? ' terpasang di kamar.' : ' disimpan dulu dengan rapi.') };
            autosave(); renderHub();
          }, (punya.terpasang ? 'Lepas ' : 'Pasang ') + namaDari(d)));
      } else {
        row.appendChild(button('btn small primary', harga ? 'Beli & Pasang' : 'Ambil & Pasang',
          function () {
            if (!harga && !perlu && DEKORASI_BAWAAN.indexOf(d) < 0 && !d.gratis) {
              segarkanHub({ ok: false, pesan: namaDari(d) +
                ' belum didapat. Ia datang dari adegan dan kunjungan di peta, bukan dari toko.' });
              return;
            }
            if (!terbuka) {
              segarkanHub({ ok: false, pesan: namaDari(d) + ' terbuka sesudah ' + perlu +
                ' kenangan cerita; sekarang ' + kenangan + '. Tidak perlu diburu.' });
              return;
            }
            if (harga && angka(sim.uang) < harga) {
              segarkanHub({ ok: false, pesan: 'Uang saku belum cukup untuk ' + namaDari(d) +
                ' (' + rupiah(harga) + '). Celengan dan hari-hari berikutnya tetap ada.' });
              return;
            }
            sim.uang = angka(sim.uang) - harga;
            v4.dekorasi[d.id] = { punya: true, terpasang: true, hari: sim.hari };
            terapkanEffects({ mood: 2 });
            rapikanSim();
            segarkanHub({ ok: true, pesan: namaDari(d) + ' terpasang di kamar Mikayla.' }, 'berhasil');
          }, 'Dapatkan ' + namaDari(d)));
      }
      card.appendChild(row);
      dgrid.appendChild(card);
    });
    seksi.appendChild(dgrid);
    inner.appendChild(seksi);
  }

  /* ---------------- galeri musik ---------------- */
  var MUSIK_BAWAAN = [
    ['judul', 'Lengkungan Pertama', 'Lagu layar awal: gambang pelan dan selendang yang belum berani tinggi.'],
    ['rumah', 'Dapur Rumah', 'Nasi hangat, suara sendok, dan obrolan yang tidak buru-buru.'],
    ['sekolah', 'Bel dan Buku Tulis', 'Pagi sekolah, PR, dan teman sebangku.'],
    ['sanggar', 'Hitungan Kak Lia', 'Lantai kayu, cermin besar, dan hitungan yang diulang sampai badan hafal.'],
    ['panggung', 'Lampu Sorot', 'Napas sebelum tirai dibuka, lalu irama yang membawa semuanya.'],
    ['hujan', 'Hujan di Gang', 'Payung, genangan, dan jalan pulang yang lebih pelan.'],
    ['pemulihan', 'Pelan-Pelan Saja', 'Hari-hari istirahat: badan diberi waktu, bukan hukuman.'],
    ['malam', 'Jakarta Malam', 'Lampu kota dari jendela dan jurnal sebelum tidur.'],
    ['ancol', 'Angin Ancol', 'Ombak, festival, dan jawaban atas tiga bulan keraguan.'],
    ['tenang', 'Jalan Sore', 'Pasar, taman, dan langkah yang tidak dikejar siapa pun.'],
    ['sedih', 'Yang Belum Dikatakan', 'Untuk hari yang berat, sebelum akhirnya bercerita.']
  ];
  function daftarMusik() {
    var a = audio() || {};
    var terlihat = {}, out = [];
    MUSIK_BAWAAN.forEach(function (m) {
      terlihat[m[0]] = true; out.push({ id: m[0], judul: m[1], desc: m[2] });
    });
    /* Suasana baru audio-v4 ikut dipajang bila ia mengumumkannya. */
    [].concat(Array.isArray(a.moodNames) ? a.moodNames : [],
              Array.isArray(a.trackNames) ? a.trackNames : [],
              Array.isArray(a.moods) ? a.moods : [],
              Array.isArray(a.musikV4) ? a.musikV4 : []).forEach(function (m) {
      var id = typeof m === 'string' ? m : (m && (m.id || m.nama));
      if (!id || terlihat[id]) return;
      terlihat[id] = true;
      out.push({ id: id, judul: (m && (m.judul || m.label)) || rapi(id),
                 desc: (m && (m.desc || m.deskripsi)) || 'Suasana tempat baru di hari-hari Mikayla.' });
    });
    return out;
  }
  function galeriMusik(inner) {
    inner.appendChild(el('h3', 'seksi-judul', 'Musik'));
    inner.appendChild(el('p', 'muted',
      'Semua suasana musik game ini, bisa didengarkan kapan saja. Musik hanya bunyi ' +
      'sesudah kamu mengetuk Putar — tidak ada yang menyala sendiri.'));
    var grid = el('div', 'kartu-grid');
    daftarMusik().forEach(function (m) {
      var card = el('article', 'card aksi-kartu musik-kartu');
      card.innerHTML = '<div class="kartu-atas">' + ikonHTML('ikon-gambang') +
        '<h3>' + esc(m.judul) + '</h3></div><p class="desc">' + esc(m.desc) + '</p>';
      var row = el('div', 'row');
      row.appendChild(button('btn small primary', 'Putar', function () {
        initAudio();
        var a = audio();
        var ok = false;
        if (a && typeof a.setMood === 'function') {
          try { ok = a.setMood(m.id) !== false; } catch (e) {}
        }
        toast(ok ? 'Memutar: ' + m.judul + '.'
          : 'Suasana musik ini belum termuat.', 3000);
      }, 'Putar musik ' + m.judul));
      row.appendChild(button('btn small', 'Berhenti', function () {
        var a = audio();
        if (a && typeof a.stopMusic === 'function') { try { a.stopMusic(); } catch (e) {} }
        toast('Musik berhenti. Ketuk Putar kapan pun untuk mendengar lagi.', 2600);
      }, 'Berhentikan musik'));
      card.appendChild(row);
      grid.appendChild(card);
    });
    inner.appendChild(grid);
  }

  /* ---------------- hidup bebas & Perjalanan Baru+ ---------------- */
  /* Hidup bebas memakai keadaan yang sudah tamat bila ada (hari, tas,
     koleksi, dekorasi utuh); dari layar Ending tanpa keadaan tamat, hari
     SMP baru dibuat. Cerita tidak diputar ulang dan ending tidak diubah:
     mode 'bebas' selalu kembali ke hub, peta dan semua sistem hari hidup. */
  function mulaiHidupBebas(dari) {
    var st = dari && dari.sim ? dari : null;
    if (!st) {
      var auto = bacaAutosave();
      if (validSnapshot(auto) && (auto.state.finished || auto.state.mode === 'bebas')) {
        st = Object.assign(newState(), clone(auto.state));
      }
    }
    if (!st) {
      st = newState();
      var list = chapters();
      st.chapterIdx = Math.max(0, list.length - 1);
      st.chapterId = list.length ? kunciBab(list[st.chapterIdx]) : null;
      st.cederaCerita = true;
      state = st;
      panggilSim('setPhase', st.sim, 'SMP', st.chapterId);
    }
    state = st;
    state.version = 4; state.mode = 'bebas'; state.finished = false;
    state.replay = false; state.diHub = true; state.chapterCard = false;
    state.sim = lengkapiSim(state.sim);
    state.world = lengkapiDunia(state.world);
    keadaanV4();
    ui.hub = true; ui.hubTab = 'peta'; ui.diLokasi = false; ui.interaksi = null;
    ui.pesan = { ok: true, pesan: 'Hidup bebas: tidak ada bab yang menunggu. ' +
      'Sekolah, sanggar, dapur, peta, dan orang-orang Mikayla tetap menjalani harinya.' };
    rapikanSim();
    autosave();
    renderHub();
  }
  function mulaiNgPlus() {
    var ke = angka(profile.ngPlus) + 1;
    profile.ngPlus = ke; saveProfile();
    state = newState();
    state.ngPlus = ke;
    if (state.sim && state.sim.kemampuan) {
      Object.keys(state.sim.kemampuan).forEach(function (k) {
        state.sim.kemampuan[k] = clamp(angka(state.sim.kemampuan[k]) + 8, 0, 100);
      });
    }
    if (state.sim) state.sim.uang = angka(state.sim.uang) + 10000;
    ui.auto = false; ui.sembunyi = false; ui.hub = false; ui.pesan = null;
    ui.diLokasi = false; ui.interaksi = null;
    sfx('bab');
    autosave();
    renderGame();
    toast('Perjalanan Baru+ ke-' + ke + ': tangan Mikayla mengingat sedikit lebih banyak, ' +
      'tetapi setiap pilihan tetap harus dijalani lagi.', 5200);
  }

  /* ---------------- masukan global ---------------- */
  function initAudio() {
    var a = audio();
    if (a && typeof a.init === 'function') { try { a.init(); } catch (e) {} }
  }
  document.addEventListener('pointerdown', initAudio);
  document.addEventListener('keydown', function (e) {
    initAudio();
    if (e.key === 'Escape') { closeModal(); return; }
    if (modalOpen()) return;
    if (ui.layar === 'interaksi') {
      if (e.target.closest && e.target.closest('button,input,select,textarea,[role=button]')) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); interaksiLanjut(); }
      return;
    }
    if (ui.layar !== 'game') return;
    if (e.target.closest && e.target.closest('button,input,select,textarea,[role=button]')) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
  });

  /* ---------------- permukaan QA (tidak ada cheat di UI) ---------------- */
  window.Selendang = {
    get state() { return state; },
    get stats() { return state ? state.stats : null; },
    get sim() { return state ? state.sim : null; },
    get profile() { return profile; },
    get settings() { return settings; },
    get KENANGAN() { return kenanganSemua(); },
    chapters: chapters,
    startNew: startNew,
    showTitle: showTitle,
    renderGame: renderGame,
    advance: advance,
    skipAhead: skipAhead,
    openHub: openHub,
    closeHub: closeHub,
    renderHub: renderHub,
    endingFor: SelendangEnding,
    ENDING_THRESHOLDS: ENDING_THRESHOLDS,
    STAT_AWAL: STAT_AWAL,
    currentItem: function () { return state ? currentItem() : null; },
    currentChapter: function () { return state ? currentChapter() : null; },
    gotoChapter: function (id) {
      if (!state) state = newState();
      state.mode = 'story'; state.endingId = null; state.finished = false;
      state.diHub = false; ui.hub = false; ui.pesan = null;
      var list = chapters(), idx = -1;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id || String(list[i].id) === String(id)) { idx = i; break; }
      }
      if (idx < 0) return false;
      state.chapterIdx = idx; state.chapterId = kunciBab(list[idx]);
      state.sceneIdx = 0; state.lineIdx = 0; state.queue = [];
      state.chapterCard = false; state.page = 0; state.babAktif = null;
      state.jamAdeganKunci = null;
      renderGame();
      return true;
    },
    gotoEnding: function (id) {
      if (!state) state = newState();
      if (!endingChapter(id)) return false;
      enterEnding(id);
      state.chapterCard = false;
      renderGame();
      return true;
    },
    applyChoiceForTest: function (optOrIndex) {
      if (!state) state = newState();
      var item = currentItem();
      if (typeof optOrIndex === 'number' && item && item.choice) {
        var opt = item.choice.options[optOrIndex];
        if (!opt) return false;
        chooseOption(item, opt);
        return true;
      }
      if (optOrIndex && typeof optOrIndex === 'object') {
        terapkanEffects(optOrIndex.effects);
        applyFlag(optOrIndex.flag);
        return clone(state.stats);
      }
      return false;
    },
    get world() { return state ? state.world : null; },
    locations: function () { return state ? lokasiSemua() : []; },
    interactionsAt: function (id) { return state ? interaksiDi(id) : []; },
    allInteractions: semuaInteraksi,
    gotoLocation: function (id) {
      if (!state) state = newState();
      ui.hub = true; ui.hubTab = 'peta';
      pergiKe(id, { tanpaWaktu: true });
      return ui.diLokasi;
    },
    startInteraction: function (id) {
      if (!state) state = newState();
      var x = semuaInteraksi().filter(function (i) { return i.id === id; })[0];
      if (!x) return false;
      mulaiInteraksi(x, lokasiTampil(x.lokasi));
      return true;
    },
    interactionAdvance: interaksiLanjut,
    miniGameTypes: jenisMiniGame,
    cg: daftarCg,
    quests: function () { return state ? daftarQuest() : []; },
    promises: function () { return state ? daftarJanji() : []; },
    collection: function () { return state ? daftarKoleksi() : []; },
    semester: function () { return state ? infoSemester(null) : null; },
    decorations: katalogDekorasi,
    music: daftarMusik,
    sceneClock: jamDariAdegan,
    startFreeLife: function () { mulaiHidupBebas(state && state.mode === 'ending' ? state : null); return state.mode; },
    startNewGamePlus: function () { mulaiNgPlus(); return state.ngPlus; },
    bgSrc: bgSrc,
    charSrc: charSrc,
    applyEffects: terapkanEffects,
    applyMinigameResult: applyMinigameResult,
    mainkanMiniGame: mainkanMiniGame,
    autosave: autosave,
    loadSnapshot: loadSnapshot,
    snapshot: function () { return state ? snapshot() : null; },
    unlockAllForTest: function () {
      kenanganSemua().forEach(function (k) { profile.galeri[k.kunci] = Date.now(); });
      ENDING_URUTAN.forEach(function (id) { profile.endings[id] = Date.now(); });
      daftarCg().forEach(function (cg) { profile.cg[cg.id] = Date.now(); });
      saveProfile();
      return clone(profile);
    }
  };

  /* ---------------- mulai ---------------- */
  applySettings();
  showTitle();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline opsional */ });
  }
})();
