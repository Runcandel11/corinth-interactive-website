/* JANGAN MENDAKI SETELAH SENJA — engine
   Corinth Interactive · Sutradara, Penulis Utama, Desainer Game, Produser:
   Khalid Talal Muhammad Zain Al-Ghunaim · corinthinteractive@gmail.com

   Visual novel horror survival offline-first, HP dulu. Cerita datang dari
   src/story-*.js (window.JMSS_STORY, kontrak di docs/SPEC.md); berkas ini
   tidak memuat cerita sama sekali, hanya mesinnya: panggung sinematik,
   dialog typewriter/auto/skip/backlog, pilihan berkonsekuensi, HUD survival,
   tas yang isinya benar-benar bisa dipakai, investigasi hotspot, 6 puzzle,
   cuaca/waktu/senter, save 6 slot + autosave + ekspor/impor, gallery CG,
   ending tracker, dan evaluator ending yang transparan (lihat evaluateEnding).

   Hook QA: window.JMSS_TEST = {state, scenes, goto, choose, applyChoice,
   evaluateEnding, start, ...} */
(function () {
  'use strict';

  /* ================= konstanta ================= */
  var SCENES = (window.JMSS_STORY || []).filter(function (s) { return s && s.id; });
  /* Ending boleh datang sebagai window.JMSS_ENDINGS = {baik:{title,scenes:[...]},
     hutan:{...}, satu:{...}, ketujuh:{...}} (bentuk yang dipakai
     src/story-endings.js) atau sebagai scene biasa di JMSS_STORY. Keduanya
     diterima; scene ending ditandai kuncinya dan dirantai berurutan. */
  Object.keys(window.JMSS_ENDINGS || {}).forEach(function (key) {
    var grup = window.JMSS_ENDINGS[key] || {};
    var list = (grup.scenes || grup || []).filter(function (x) { return x && x.id; });
    list.forEach(function (sc, i) {
      sc.ending = key;
      if (!sc.next && list[i + 1]) sc.next = list[i + 1].id;
      SCENES.push(sc);
    });
  });
  var BY_ID = {};
  SCENES.forEach(function (s, i) { if (!BY_ID[s.id]) BY_ID[s.id] = s; s.__i = i; });

  var CHAPTER_TITLES = {
    1: 'Rencana Pendakian', 2: 'Basecamp', 3: 'Jalur Pendakian', 4: 'Pos yang Tidak Tercatat',
    5: 'Senja', 6: 'Satu Orang Menghilang', 7: 'Hutan yang Sama', 8: 'Pendaki Tanpa Wajah',
    9: 'Catatan Terakhir', 10: 'Jumlah yang Berubah', 11: 'Pos Terakhir', 12: 'Pengakuan',
    13: 'Malam Tanpa Bintang', 14: 'Yang Mengikuti', 15: 'Jalan Pulang', 16: 'Puncak Terakhir'
  };
  var NAMES = {
    kamu: null, arga: 'Arga', natasya: 'Natasya', dimas: 'Dimas', raka: 'Raka',
    kirana: 'Kirana', pakwir: 'Pak Wiryawan', pendaki: 'Pendaki', ketujuh: 'Yang Ketujuh',
    radio: 'Radio', catatan: 'Catatan', '': ''
  };
  var PEOPLE = [
    ['arga', 'Arga Pradipta', 'Ketua kelompok. Tegas, protektif, dan menyimpan alasannya sendiri.'],
    ['natasya', 'Natasya Larasati', 'Fotografer. Matanya menangkap yang dilewatkan orang lain.'],
    ['dimas', 'Dimas Aditya', 'Barista, kidal, alergi kacang. Pencair suasana kelompok.'],
    ['raka', 'Raka Mahesa', 'Arsiparis. Pendiam, dan tahu lebih banyak dari yang ia katakan.'],
    ['kirana', 'Kirana Ayu', 'Perawat. Peka suara, takut gelap, membawa peluit logam ibunya.']
  ];
  var STATS = [
    ['stamina', 'Stamina'], ['kesehatan', 'Kesehatan'], ['kewarasan', 'Kewarasan'],
    ['takut', 'Ketakutan'], ['makanan', 'Logistik makan'], ['air', 'Air minum'],
    ['baterai', 'Baterai'], ['percaya', 'Kepercayaan kelompok']
  ];
  var CG_LIST = [
    ['cg-grup', 'Enam orang, satu rencana'], ['cg-basecamp', 'Peringatan di basecamp'],
    ['cg-pohon', 'Pohon tanda yang sama'], ['cg-buku-tamu', 'Buku tamu 1998'],
    ['cg-tenda-malam', 'Langkah mengitari tenda'], ['cg-dimas-hilang', 'Tenda yang kosong'],
    ['cg-pendaki', 'Pendaki tanpa wajah'], ['cg-catatan', 'Catatan terakhir'],
    ['cg-foto-tujuh', 'Foto bertujuh'], ['cg-peta', 'Pos yang dihapus dari peta'],
    ['cg-pengakuan', 'Pengakuan'], ['cg-kabut', 'Malam tanpa bintang'],
    ['cg-tenda-1998', 'Tenda 1998'], ['cg-dimas-asli', 'Yang asli'], ['cg-sungai', 'Ikuti air turun'],
    ['cg-puncak', 'Puncak terakhir'], ['cg-ending-baik', 'Kembali ke peradaban'],
    ['cg-ending-hutan', 'Hutan memilikimu'], ['cg-ending-satu', 'Satu per satu'],
    ['cg-ending-ketujuh', 'Pendaki ketujuh']
  ];
  /* Empat ending. Kunci di sini dipakai evaluator, tracker, dan pencarian
     scene ending (lewat field `ending`, id, atau judul persis di SPEC). */
  var ENDINGS = {
    baik:    { title: 'KEMBALI KE PERADABAN', cg: 'cg-ending-baik', kind: 'Ending baik',
               aliases: ['baik', 'good', 'kembali', 'peradaban', 'selamat'],
               hint: 'Tolak yang ketujuh, ikuti air turun, dan bawa cukup bukti serta kepercayaan.' },
    hutan:   { title: 'HUTAN MEMILIKIMU', cg: 'cg-ending-hutan', kind: 'Ending buruk I',
               aliases: ['hutan', 'bad1', 'bad-1', 'memilikimu', 'tersesat'],
               hint: 'Terlalu sedikit petunjuk, atau kelompok kehabisan tenaga di dalam loop.' },
    satu:    { title: 'SATU PER SATU', cg: 'cg-ending-satu', kind: 'Ending buruk II',
               aliases: ['satu', 'bad2', 'bad-2', 'pecah', 'terpisah'],
               hint: 'Kelompok yang pecah dan tidak saling percaya mudah dihitung satu per satu.' },
    ketujuh: { title: 'PENDAKI KETUJUH', cg: 'cg-ending-ketujuh', kind: 'Ending buruk III',
               aliases: ['ketujuh', 'bad3', 'bad-3', 'seventh'],
               hint: 'Berhasil keluar — tapi yang ikut pulang bukan hanya kalian.' }
  };
  var KEY_FLAGS = ['sadar_kidal', 'sadar_alergi', 'sadar_sepatu', 'kamera_film',
    'peluit_sari', 'dimas_asli', 'catat_frekuensi', 'tinggalkan_foto', 'baca_buku_tamu', 'foto_pos'];

  /* Barang di tas. `pakai` = efek nyata; `habis` = sekali pakai;
     `jeda` = berapa scene sebelum boleh dipakai lagi (anti-spam yang masuk
     akal: perut kenyang, baterai baru diganti, peluit tidak ditiup terus). */
  var ITEMS = {
    makanan: { nama: 'Ransum & camilan', ikon: 'M', habis: true, jeda: 2,
      desc: 'Nasi bungkus, cokelat, dan kacang — yang terakhir jangan dekat Dimas.',
      fx: { stamina: 14, kesehatan: 5, makanan: -6, kewarasan: 3 },
      teks: 'Kalian berhenti sebentar dan makan sungguhan, bukan sambil jalan. Kaki berhenti gemetar.' },
    air: { nama: 'Air minum', ikon: 'A', habis: true, jeda: 2,
      desc: 'Botol 1 liter. Di gunung, haus membuat orang mengambil keputusan buruk.',
      fx: { stamina: 9, kesehatan: 6, air: -8, kewarasan: 4 },
      teks: 'Air dingin, pelan-pelan. Kepala yang tadi berdenyut mulai jernih lagi.' },
    p3k: { nama: 'Kotak P3K', ikon: '+', habis: true, jeda: 3,
      desc: 'Perban, plester, antiseptik, obat nyeri. Kirana yang menyusunnya.',
      fx: { kesehatan: 20, stamina: 4, takut: -4 },
      teks: 'Luka dibersihkan dan diperban rapi. Sakitnya tidak hilang, tapi berhenti memburuk.' },
    baterai: { nama: 'Baterai cadangan', ikon: 'B', habis: true, jeda: 3,
      desc: 'AA dan powerbank kecil. Cahaya adalah mata uang di sini.',
      fx: { baterai: 34, takut: -6 },
      teks: 'Baterai baru masuk. Senter kembali putih dan jauh, dan hutan mundur beberapa meter.' },
    korek: { nama: 'Korek & pemantik', ikon: 'K', habis: false, jeda: 4,
      desc: 'Untuk kompor, lilin darurat, dan keberanian kecil.',
      fx: { takut: -9, kewarasan: 5, stamina: 3 }, sfx: 'korek',
      teks: 'Api kecil, tangan dihangatkan bergantian. Selama ada api, kalian masih manusia yang berkemah.' },
    senter: { nama: 'Senter kepala', ikon: 'S', habis: false, jeda: 3,
      desc: 'Sorotkan ke jalur dan periksa lagi penanda yang tadi kalian lewati.',
      fx: { baterai: -5, petunjuk: 1, takut: -3 },
      teks: 'Kalian menyapu jalur pelan-pelan dan mencatat yang benar-benar ada — bukan yang kalian ingat.' },
    peluit: { nama: 'Peluit logam', ikon: 'P', habis: false, jeda: 5,
      desc: 'Peluit tua milik ibu Kirana. Bunyinya jauh lebih jauh dari teriakan.',
      fx: { percaya: 3, takut: -5 }, sfx: 'peluit',
      teks: 'Tiga tiupan pendek. Semua menjawab dengan nama masing-masing. Masih enam.' },
    radio: { nama: 'Radio HT', ikon: 'R', habis: false, jeda: 4,
      desc: 'Handy talky basecamp. Frekuensi lama kadang lebih bersih dari yang baru.',
      fx: { baterai: -4, kewarasan: 3, percaya: 2 }, sfx: 'radio',
      teks: 'Statik, lalu sunyi yang teratur. Setidaknya alatnya hidup, dan itu berarti dunia luar masih ada.' },
    kompas: { nama: 'Kompas', ikon: 'U', habis: false, jeda: 3,
      desc: 'Jarumnya jujur. Penanda jalur belum tentu.',
      fx: { petunjuk: 1, kewarasan: 3 },
      teks: 'Kalian mencatat arah sebenarnya, bukan arah yang ditunjuk pita penanda.' },
    peta: { nama: 'Peta jalur', ikon: 'J', habis: false, jeda: 3,
      desc: 'Peta resmi — dan salinan lama yang dibawa Raka.',
      fx: { petunjuk: 1, percaya: 2 }, sfx: 'kertas',
      teks: 'Dua peta disandingkan. Yang berbeda di antara keduanya justru yang paling penting.' },
    kamera: { nama: 'Kamera Natasya', ikon: 'O', habis: false, jeda: 4,
      desc: 'Mirrorless, dan kamera film cadangan yang tidak bisa diedit siapa pun.',
      fx: { baterai: -3, petunjuk: 1 }, sfx: 'kamera',
      teks: 'Satu foto lagi, dengan semua orang di dalam bingkai. Hitungannya dicatat apa adanya.' },
    pisau: { nama: 'Pisau lipat', ikon: 'I', habis: false, jeda: 4,
      desc: 'Untuk tali, kayu kering, dan menandai pohon dengan cara kalian sendiri.',
      fx: { stamina: 2, takut: -4, petunjuk: 1 },
      teks: 'Tanda kecil kalian sendiri di kulit pohon. Kalau tanda ini muncul lagi, kalian tahu artinya.' },
    foto: { nama: 'Foto', ikon: 'F', habis: false, jeda: 4,
      desc: 'Bukti yang tidak enak dilihat, dan karena itu justru disimpan.',
      fx: { kewarasan: -2, petunjuk: 1 }, sfx: 'kertas',
      teks: 'Kalian menghitung lagi, pelan, dengan jari. Angkanya tidak berubah hanya karena kalian berharap.' },
    catatan: { nama: 'Catatan', ikon: 'C', habis: false, jeda: 4,
      desc: 'Tulisan orang yang lebih dulu mengerti, dan tidak sempat menjelaskannya.',
      fx: { kewarasan: 2, petunjuk: 1 }, sfx: 'kertas',
      teks: 'Dibaca ulang keras-keras, supaya tidak ada yang menafsirkannya sendirian.' }
  };

  /* ================= util ================= */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function store(k, v) {
    try {
      if (v === undefined) { var r = localStorage.getItem('jmss:' + k); return r ? JSON.parse(r) : null; }
      if (v === null) localStorage.removeItem('jmss:' + k);
      else localStorage.setItem('jmss:' + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function fmtDate(ts) {
    if (!ts) return '';
    try {
      return new Date(ts).toLocaleString('id-ID',
        { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }
  var toastTimer = null;
  function toast(msg, ms) {
    var el = $('toast'); el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, ms || 3400);
  }
  var subTimer = null;
  function subtitle(text) {
    if (!text || !SET.subtitle) return;
    var el = $('subtitle'); el.textContent = text; el.hidden = false;
    clearTimeout(subTimer);
    subTimer = setTimeout(function () { el.hidden = true; }, 3600);
  }
  var SFX_SUB = {
    ranting: '[ranting patah di antara pohon]', langkah: '[langkah kaki di serasah]',
    ritsleting: '[ritsleting tenda dibuka pelan]', napas: '[napas, terlalu dekat]',
    bisikan: '[bisikan yang hampir membentuk nama]', peluit: '[peluit logam, tiga tiupan]',
    kamera: '[rana kamera]', petir: '[guntur bergulung di punggungan]',
    radio: '[statik radio]', jantung: '[detak jantung]', korek: '[korek menyala]',
    kertas: '[kertas dibuka]', dengung: '[dengung rendah]', burung: '[burung malam]',
    tetes: '[air menetes dari daun]', kompor: '[kompor mendesis]', pintu: '[pintu kayu berderit]',
    longsor: '[tanah dan batu bergeser jauh di bawah]', ketukan: '[ketukan, tiga kali]',
    hening: '[hutan tiba-tiba diam]', panggilan: '[panggilan yang hampir membentuk nama]',
    bisik: '[bisikan yang hampir membentuk nama]'
  };
  function playSfx(name, opts) {
    if (!name) return;
    if (window.JMSS_AUDIO) JMSS_AUDIO.sfx(name, opts || {});
    if (!(opts && opts.senyap) && SFX_SUB[name]) subtitle(SFX_SUB[name]);
  }

  /* ================= pengaturan & profil ================= */
  var SET = Object.assign({
    ukuran: 18, kecepatan: 22, volume: 0.8, bisu: false,
    volumeDubbing: 0.95, dubbingBisu: false,
    subtitle: true, gerak: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    autoJeda: 1700
  }, store('settings') || {});
  function saveSettings() {
    store('settings', SET);
    document.documentElement.style.setProperty('--text-size', SET.ukuran + 'px');
    document.body.classList.toggle('reduced-motion', !SET.gerak);
    if (window.JMSS_AUDIO) { JMSS_AUDIO.setVolume(SET.volume); JMSS_AUDIO.setMuted(SET.bisu); }
    if (window.JMSS_VOICE) { JMSS_VOICE.setVolume(SET.volumeDubbing); JMSS_VOICE.setMuted(SET.bisu || SET.dubbingBisu); }
    if (!SET.gerak) stopRain();
  }
  /* Profil lintas permainan: chapter/CG/ending yang pernah terbuka. */
  var PROFILE = Object.assign({ chapters: [1], cgs: [], endings: [], tamat: 0 }, store('profile') || {});
  function saveProfile() { store('profile', PROFILE); }
  function unlock(list, v) { if (list.indexOf(v) < 0) { list.push(v); saveProfile(); return true; } return false; }

  /* ================= state ================= */
  function freshState(name) {
    return {
      v: 1, name: (name || 'Nara').trim() || 'Nara',
      sceneId: null, phase: 'lines', queue: [], qIdx: 0, queueSrc: 'l',
      pendingNext: null, ending: null, counter: 0, lastChapter: 0,
      stats: {
        stamina: 82, kesehatan: 92, takut: 14, kewarasan: 88, makanan: 72, air: 74,
        baterai: 88, percaya: 52, petunjuk: 0,
        rel_arga: 50, rel_natasya: 62, rel_dimas: 58, rel_raka: 46, rel_kirana: 52
      },
      flags: {}, items: { senter: 1, peta: 1, kompas: 1, korek: 1, p3k: 1, makanan: 2, air: 2 },
      hotspotsDone: {}, puzzlesDone: {}, cooldowns: {}, visited: [], backlog: [],
      mulai: Date.now(), diperbarui: Date.now()
    };
  }
  var S = freshState('Nara');
  var mode = 'title';            // title | main | ending
  var autoOn = false, skipOn = false, autoTimer = null, skipTimer = null;

  function scene() { return BY_ID[S.sceneId] || null; }
  function fill(text) {
    return String(text == null ? '' : text)
      .replace(/\{nama\}/g, S.name).replace(/\{Nama\}/g, S.name);
  }
  function applyFx(fx) {
    if (!fx) return;
    Object.keys(fx).forEach(function (k) {
      var d = Number(fx[k]) || 0;
      if (S.stats[k] == null) S.stats[k] = 0;
      S.stats[k] = k === 'petunjuk' ? clamp(S.stats[k] + d, 0, 999) : clamp(S.stats[k] + d, 0, 100);
    });
  }
  function applyFlags(flags) {
    if (!flags) return;
    Object.keys(flags).forEach(function (k) { S.flags[k] = flags[k] ? 1 : 0; });
  }
  function applyItems(items) {
    if (!items) return [];
    var got = [];
    Object.keys(items).forEach(function (k) {
      var d = Number(items[k]) || 0;
      S.items[k] = Math.max(0, (S.items[k] || 0) + d);
      if (d > 0) got.push((ITEMS[k] ? ITEMS[k].nama : k) + (d > 1 ? ' ×' + d : ''));
    });
    return got;
  }
  /* Satu pintu untuk semua konsekuensi: pilihan, hotspot, puzzle. */
  function applyChoice(c, opts) {
    if (!c) return S;
    applyFx(c.fx); applyFlags(c.flags);
    var got = applyItems(c.items);
    if (got.length && !(opts && opts.senyap)) toast('Masuk tas: ' + got.join(', ') + '.');
    renderHud();
    return S;
  }

  /* ================= ending =================
     Transparan dan bisa disimulasikan: evaluateEnding(state?) -> kunci.

     Skor petunjuk = statistik petunjuk + 5 per flag kunci yang terbukti
     (kidal, alergi, sepatu kering, kamera film, peluit Sari, Dimas asli,
     frekuensi, foto ditinggalkan, buku tamu, foto pos).

     Ambang dikalibrasi ulang dari simulasi jalur nyata (tests/simulate.mjs,
     puzzle dilewati, tanpa item): 1.000 jalur acak dengan separuh hotspot
     berakhir di petunjuk 286-373 (median 326), tanpa hotspot 227-312
     (median 273), jalur pilihan-pertama + semua hotspot 413, jalur yang
     sengaja menghindari semua petunjuk 82, jalur maks 581. Jadi ambang baik
     240 tercapai pemain wajar yang mengambil keputusan akhir yang benar,
     tapi tidak oleh yang melewati penyelidikan dan memilih asal; dan
     pilihan akhir mengikuti penanda kering (ikuti_penanda) selalu masuk
     loop HUTAN MEMILIKIMU, persis seperti yang dikatakan adegannya sendiri
     ("jalur ini nggak turun") — sebelum perbaikan ini hutan hanya tercapai
     lewat petunjuk ekstrem rendah, dan jalur rendah itu pun jatuh ke SATU
     PER SATU karena kelompok_pecah lama tidak dibersihkan pilihan akhir.

     Urutan keputusan:
       1. kelompok pecah + (percaya < 70 atau tidak menolak) -> SATU PER SATU
       2. ikuti penanda kering di klimaks, atau petunjuk <= 110,
          atau survival < 35                        -> HUTAN MEMILIKIMU
       3. tolak ketujuh + ikuti sungai + petunjuk >= 240 + percaya >= 60
                                                   -> KEMBALI KE PERADABAN
       4. tidak menolak, tapi berhasil keluar (ikuti sungai / petunjuk >= 150)
                                                   -> PENDAKI KETUJUH
       5. percaya < 45                             -> SATU PER SATU
       6. tidak mengikuti air                      -> HUTAN MEMILIKIMU
       7. tidak menolak                            -> PENDAKI KETUJUH
       8. sisanya (jalan benar, bukti kurang)      -> HUTAN MEMILIKIMU   */
  function clueScore(st) {
    st = st || S;
    var n = (st.stats && st.stats.petunjuk) || 0;
    KEY_FLAGS.forEach(function (f) { if (st.flags && st.flags[f]) n += 5; });
    return n;
  }
  function survivalScore(st) {
    var a = (st || S).stats || {};
    return ((a.stamina || 0) + (a.kesehatan || 0) + (a.kewarasan || 0) + (100 - (a.takut || 0))) / 4;
  }
  function evaluateEnding(st) {
    st = st || S;
    var f = st.flags || {}, a = st.stats || {};
    var clue = clueScore(st), percaya = a.percaya == null ? 50 : a.percaya;
    var survival = survivalScore(st);
    if (f.kelompok_pecah && (percaya < 70 || !f.tolak_ketujuh)) return 'satu';
    if (f.ikuti_penanda) return 'hutan';   // penanda kering di klimaks: jalurnya tidak turun, loop menutup
    if (clue <= 110 || survival < 35) return 'hutan';
    if (f.tolak_ketujuh && f.ikuti_sungai && clue >= 240 && percaya >= 60) return 'baik';
    if (!f.tolak_ketujuh && (f.ikuti_sungai || clue >= 150)) return 'ketujuh';
    if (percaya < 45) return 'satu';
    if (!f.ikuti_sungai) return 'hutan';
    if (!f.tolak_ketujuh) return 'ketujuh';
    return 'hutan';
  }
  function sceneEndingKey(s) {
    if (!s) return null;
    if (s.ending) {
      var e = String(s.ending).toLowerCase();
      for (var k in ENDINGS) if (k === e || ENDINGS[k].aliases.indexOf(e) >= 0) return k;
    }
    var title = String(s.title || '').toUpperCase();
    for (var k2 in ENDINGS) if (title.indexOf(ENDINGS[k2].title) >= 0) return k2;
    var id = String(s.id).toLowerCase();
    if (/(ending|end[-_]|bad[123]|epilog)/.test(id) || (s.ch || 0) > 16) {
      for (var k3 in ENDINGS) {
        if (id.indexOf(k3) >= 0) return k3;
        for (var i = 0; i < ENDINGS[k3].aliases.length; i++)
          if (id.indexOf(ENDINGS[k3].aliases[i]) >= 0) return k3;
      }
      return 'baik';
    }
    return null;
  }
  function endingScene(key) {
    var hits = SCENES.filter(function (s) { return sceneEndingKey(s) === key; });
    if (!hits.length) return null;
    /* Scene pembuka ending = yang tidak ditunjuk `next` scene ending lain. */
    var targeted = {};
    hits.forEach(function (s) { if (s.next) targeted[s.next] = 1; });
    return hits.filter(function (s) { return !targeted[s.id]; })[0] || hits[0];
  }
  function isGate(s) {
    return !!(s && (s.endingGate || s.gate === 'ending' ||
      /ending[-_]?gate|gerbang[-_]?ending/i.test(s.id)));
  }

  /* ================= alur scene ================= */
  function defaultNext(s) {
    for (var i = (s.__i || 0) + 1; i < SCENES.length; i++) {
      if (SCENES[i].branch) continue;              // cabang hanya lewat goto
      return SCENES[i];
    }
    return null;
  }
  function firstScene() {
    return SCENES.filter(function (s) { return !s.branch && !sceneEndingKey(s); })[0] || SCENES[0];
  }
  function chapterStart(ch) {
    return SCENES.filter(function (s) { return s.ch === ch && !s.branch; })[0] || null;
  }

  function goto(id, opts) {
    opts = opts || {};
    var s = BY_ID[id];
    if (!s) { console.warn('[JMSS] scene tidak ada:', id); return false; }
    mode = 'main';
    S.sceneId = id; S.counter = (S.counter || 0) + 1;
    S.phase = 'lines'; S.queue = (s.lines || []).slice(); S.qIdx = 0; S.queueSrc = 'l'; S.pendingNext = null;
    if (S.visited.indexOf(id) < 0) S.visited.push(id);
    if (s.ch && s.ch <= 16) unlock(PROFILE.chapters, s.ch);
    if (s.cg) unlock(PROFILE.cgs, s.cg);
    var ek = sceneEndingKey(s);
    if (ek && !S.ending) S.ending = ek;
    $('overlay').innerHTML = ''; $('choices').hidden = true;
    $('hud').hidden = false; $('dialog').hidden = false;
    renderStage(s); renderHud();
    if (window.JMSS_AUDIO && JMSS_AUDIO.ready())
      JMSS_AUDIO.ambience(s.sound || (s.weather === 'hujan' ? 'hujan' : s.time === 'malam' ? 'malam' : 'hutan'));
    if (s.sfx) setTimeout(function () { playSfx(s.sfx, { pan: s.sfxPan || 0, jarak: s.sfxJarak == null ? 0.35 : s.sfxJarak }); }, 420);
    if (s.subtitle) setTimeout(function () { subtitle(fill(s.subtitle)); }, 460);
    var newChapter = s.ch && s.ch !== S.lastChapter && s.ch <= 16;
    S.lastChapter = s.ch || S.lastChapter;
    autosave();
    showLine();
    if (newChapter && !opts.tanpaTransisi) chapterTransition(s);
    return true;
  }
  function chapterTransition(s) {
    var el = $('transition');
    el.innerHTML = '<div class="t-ch">Chapter ' + s.ch + '</div><div class="t-rule"></div>' +
      '<div class="t-title">' + esc(CHAPTER_TITLES[s.ch] || s.title || '') + '</div>' +
      '<div class="t-sub">Gunung Wening · ketuk untuk lanjut</div>';
    el.hidden = false; el.classList.remove('out');
    var done = false;
    function close() {
      if (done) return; done = true;
      el.classList.add('out');
      setTimeout(function () { el.hidden = true; el.innerHTML = ''; }, SET.gerak ? 620 : 30);
    }
    el.onclick = function (e) { e.stopPropagation(); close(); };
    setTimeout(close, SET.gerak ? 2100 : 700);
  }

  function finishScene() {
    var s = scene(); if (!s) return;
    stopAuto(); stopSkip();
    if (isGate(s)) return runEnding();
    if (S.ending && !s.next) return endingScreen(S.ending);
    var next = s.next ? BY_ID[s.next] : defaultNext(s);
    if (s.next && !next) console.warn('[JMSS] next tidak ada:', s.next);
    if (!next) return (s.ch >= 15 && !S.ending) ? runEnding() : endingScreen(S.ending || evaluateEnding());
    if (!S.ending && sceneEndingKey(next)) return runEnding();
    goto(next.id);
  }
  function runEnding() {
    var key = evaluateEnding();
    S.ending = key;
    unlock(PROFILE.endings, key);
    if (ENDINGS[key]) unlock(PROFILE.cgs, ENDINGS[key].cg);
    autosave();
    var s = endingScene(key);
    if (s) goto(s.id, { tanpaTransisi: true });
    else endingScreen(key);        // cerita ending belum ada: tetap ada penutup
    return key;
  }

  /* ================= panggung ================= */
  var imgCache = {};
  function probe(src, cb) {
    if (imgCache[src] != null) return cb(imgCache[src]);
    var im = new Image();
    im.onload = function () { imgCache[src] = true; cb(true); };
    im.onerror = function () { imgCache[src] = false; cb(false); };
    im.src = src;
  }
  function setBg(id) {
    var el = $('bg');
    if (!id) { el.innerHTML = ''; return; }
    var src = id === 'title' ? 'assets/ui/title.jpg' : 'assets/bg/' + id + '.jpg';
    if (el.dataset.bg === id) return;
    el.dataset.bg = id;
    probe(src, function (ok) {
      if (el.dataset.bg !== id) return;
      el.classList.add('fading');
      setTimeout(function () {
        /* Aset hilang bukan layar rusak: gradien hutan malam tetap sinematik. */
        el.innerHTML = ok ? '<div class="bg-img" style="background-image:url(\'' + src + '\')"></div>' : '';
        el.classList.remove('fading');
      }, SET.gerak ? 240 : 0);
    });
  }
  function renderChars(s, speaker) {
    var box = $('chars');
    var list = (s && s.chars) || [];
    var key = JSON.stringify(list);
    if (box.dataset.key !== key) {
      box.dataset.key = key; box.innerHTML = '';
      list.forEach(function (c) {
        if (!c) return;
        var id = Array.isArray(c) ? c[0] : c.id;
        var expr = (Array.isArray(c) ? c[1] : c.expr) || 'netral';
        var pos = (Array.isArray(c) ? c[2] : c.pos) || 'tengah';
        if (!id || id === 'kamu') return;          // POV: pemain tidak digambar
        var img = document.createElement('img');
        img.className = 'char pos-' + pos; img.dataset.who = id;
        img.alt = NAMES[id] || id; img.draggable = false;
        var want = 'assets/chars/' + id + '-' + expr + '.png';
        var neutral = 'assets/chars/' + id + '-netral.png';
        img.onerror = function () {
          if (img.dataset.fbk) { img.remove(); return; }   // tidak ada aset: jangan ada ikon rusak
          img.dataset.fbk = '1'; img.src = neutral;         // ekspresi hilang -> netral
        };
        img.src = want;
        box.appendChild(img);
      });
    }
    Array.prototype.forEach.call(box.children, function (img) {
      img.classList.toggle('dim', !!speaker && speaker !== '' && img.dataset.who !== speaker);
    });
  }
  function renderStage(s) {
    setBg(s.bg);
    renderChars(s, '');
    var cg = $('cg-layer');
    if (s.cg) {
      var src = 'assets/cg/' + s.cg + '.jpg';
      probe(src, function (ok) {
        if (!scene() || scene().id !== s.id) return;
        cg.hidden = !ok;
        if (ok) cg.style.backgroundImage = "url('" + src + "')";
      });
    } else { cg.hidden = true; cg.style.backgroundImage = ''; }
    var time = String(s.time || '').toLowerCase();
    var weather = String(s.weather || '').toLowerCase();
    /* Cerita memakai waktu majemuk (tengah malam, menjelang malam, fajar
       kelabu, sore kelabu, subuh...) — petakan ke grade yang ada, jangan
       jatuh ke siang. */
    var grade = /malam|subuh/.test(time) ? 'malam' : time.indexOf('fajar') >= 0 ? 'fajar'
      : time.indexOf('senja') >= 0 ? 'senja' : time.indexOf('sore') >= 0 ? 'sore'
      : time.indexOf('pagi') >= 0 ? 'pagi' : 'siang';
    $('grade').className = 't-' + grade;
    $('fog').hidden = !(weather.indexOf('kabut') >= 0 || weather.indexOf('mendung') >= 0);
    var gelap = grade === 'malam' || /malam|kabut|goa|tenda-dalam/.test(String(s.bg || ''));
    $('flashlight').hidden = !(gelap && (S.items.senter > 0) && S.stats.baterai > 4);
    if (weather.indexOf('hujan') >= 0 || weather.indexOf('badai') >= 0 || weather.indexOf('gerimis') >= 0)
      startRain(weather.indexOf('badai') >= 0 ? 1.6 : weather.indexOf('gerimis') >= 0 ? 0.45 : 1);
    else stopRain();
    $('scene-tag').textContent =
      (s.ch && s.ch <= 16 ? 'Ch. ' + s.ch + ' · ' + (CHAPTER_TITLES[s.ch] || '') : (s.title || ''));
    $('hotspots').innerHTML = '';
  }
  /* Senter mengikuti sentuhan/kursor — kecil, tapi membuat malam terasa nyata. */
  document.addEventListener('pointermove', function (e) {
    var f = $('flashlight');
    if (f.hidden || !SET.gerak) return;
    f.style.setProperty('--fx', (e.clientX / window.innerWidth * 100) + '%');
    f.style.setProperty('--fy', (e.clientY / window.innerHeight * 100) + '%');
  }, { passive: true });

  /* Hujan di canvas (murah, berhenti saat tab sembunyi / gerak dikurangi). */
  var rainRAF = null, rainDrops = [], rainK = 1;
  function startRain(k) {
    rainK = k || 1;
    if (!SET.gerak || rainRAF) return;
    var cv = $('weather-canvas'), cx = cv.getContext('2d');
    function size() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
    size();
    rainDrops = [];
    for (var i = 0; i < 150 * rainK; i++)
      rainDrops.push({ x: Math.random() * cv.width, y: Math.random() * cv.height,
        l: 9 + Math.random() * 16, v: 7 + Math.random() * 9 });
    (function frame() {
      rainRAF = requestAnimationFrame(frame);
      if (document.hidden) return;
      if (cv.width !== window.innerWidth) size();
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.strokeStyle = 'rgba(196,214,222,.42)'; cx.lineWidth = 1; cx.beginPath();
      rainDrops.forEach(function (d) {
        cx.moveTo(d.x, d.y); cx.lineTo(d.x - d.l * 0.22, d.y + d.l);
        d.y += d.v * rainK; d.x -= d.v * 0.22;
        if (d.y > cv.height) { d.y = -20; d.x = Math.random() * (cv.width + 120); }
      });
      cx.stroke();
    })();
  }
  function stopRain() {
    if (rainRAF) cancelAnimationFrame(rainRAF);
    rainRAF = null;
    var cv = $('weather-canvas');
    if (cv.width) cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
  }

  function barClass(k, v) {
    if (k === 'takut') return 'fear' + (v >= 72 ? ' bad' : v >= 50 ? ' warn' : '');
    return v <= 24 ? 'bad' : v <= 45 ? 'warn' : '';
  }
  function renderHud() {
    var show = [['stamina', 'Stamina'], ['kesehatan', 'Sehat'], ['kewarasan', 'Waras'],
      ['takut', 'Takut'], ['baterai', 'Baterai']];
    $('hud-stats').innerHTML = show.map(function (p) {
      var v = Math.round(S.stats[p[0]] || 0);
      return '<div class="hstat ' + barClass(p[0], v) + '" title="' + p[1] + ' ' + v + '">' +
        '<b>' + p[1] + '</b><div class="bar"><i style="width:' + clamp(v, 0, 100) + '%"></i></div></div>';
    }).join('');
  }

  /* ================= dialog ================= */
  var typing = null, fullText = '', lineDone = true;
  var suaraDiamSekali = false;  // baris latar saat muat save: tampil, tapi diam
  function speakerName(who) {
    if (who === 'kamu') return S.name;
    return NAMES[who] != null ? NAMES[who] : (who || '');
  }
  function showLine() {
    var s = scene(); if (!s) return;
    if (S.phase !== 'hotspots' && $('btn-lanjut-selidik')) $('btn-lanjut-selidik').remove();
    if (S.qIdx >= (S.queue || []).length) { suaraDiamSekali = false; if (window.JMSS_VOICE) JMSS_VOICE.stop(); return queueDone(); }
    var line = S.queue[S.qIdx] || ['', ''];
    var who = Array.isArray(line) ? (line[0] || '') : (line.who || '');
    var text = fill(Array.isArray(line) ? line[1] : line.text);
    var sp = $('speaker'), tx = $('dialog-text');
    sp.textContent = speakerName(who);
    sp.className = who ? who : 'narasi';
    tx.className = who === 'catatan' ? 'catatan' : who === 'radio' ? 'radio' : who ? '' : 'narasi';
    renderChars(s, who);
    var last = S.backlog[S.backlog.length - 1];
    if (text && !(last && last[0] === who && last[1] === text && last[2] === S.sceneId + ':' + S.phase + ':' + S.qIdx)) {
      S.backlog.push([who, text, S.sceneId + ':' + S.phase + ':' + S.qIdx]);
      if (S.backlog.length > 400) S.backlog.splice(0, S.backlog.length - 400);
    }
    fullText = text;
    /* Dubbing baris ini (teks tetap tampil). Skip = diam, bukan klip
       yang saling memotong; baris tanpa klip menghentikan yang lama. */
    if (window.JMSS_VOICE) {
      if (suaraDiamSekali) { suaraDiamSekali = false; JMSS_VOICE.stop(); }
      else if (skipOn) JMSS_VOICE.stop();
      else JMSS_VOICE.play(S.sceneId + ':' + (S.queueSrc || 'l') + ':' + S.qIdx);
    }
    clearInterval(typing); typing = null;
    if (!SET.gerak || skipOn || SET.kecepatan <= 0) {
      tx.textContent = text; lineDone = true; scheduleAuto(); return;
    }
    lineDone = false; tx.textContent = '';
    var i = 0;
    typing = setInterval(function () {
      i += 2;
      tx.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(typing); typing = null; lineDone = true; scheduleAuto(); }
    }, Math.max(6, SET.kecepatan));
  }
  function completeLine() {
    clearInterval(typing); typing = null;
    $('dialog-text').textContent = fullText; lineDone = true;
  }
  function advance() {
    if (mode !== 'main' || !$('modal').hidden || !$('choices').hidden) return;
    if (!lineDone) { completeLine(); scheduleAuto(); return; }
    if (S.phase === 'hotspots') return;            // penyelidikan: pakai tombolnya
    S.qIdx++;
    showLine();
  }
  function queueDone() {
    var s = scene(); if (!s) return;
    if (S.phase === 'reply') {
      var n = S.pendingNext; S.pendingNext = null;
      if (n && BY_ID[n]) {
        if (!S.ending && sceneEndingKey(BY_ID[n])) return runEnding();
        return goto(n);
      }
      return finishScene();
    }
    if (S.phase === 'hotspotLines') return enterHotspots();
    if (S.phase === 'lines') {
      if ((s.hotspots || []).length && !S.hotspotsDone[s.id + ':selesai']) return enterHotspots();
      if (s.puzzle && !S.puzzlesDone[s.id]) return openPuzzle(s.puzzle, s);
      if ((s.choices || []).length) return showChoices(s);
      return finishScene();
    }
    finishScene();
  }
  function afterInvestigation() {
    var s = scene();
    $('hotspots').innerHTML = '';
    if (s.puzzle && !S.puzzlesDone[s.id]) return openPuzzle(s.puzzle, s);
    if ((s.choices || []).length) return showChoices(s);
    finishScene();
  }

  /* auto & skip: selalu berhenti di pilihan, puzzle, dan penyelidikan. */
  function scheduleAuto() {
    clearTimeout(autoTimer);
    if (!autoOn || skipOn) return;
    autoTimer = setTimeout(function () {
      if (S.phase === 'hotspots' || !$('choices').hidden || !$('modal').hidden) return stopAuto();
      advance();
    }, Math.max(SET.autoJeda + Math.min(2400, fullText.length * 14),
      (window.JMSS_VOICE ? JMSS_VOICE.remainingMs() + 450 : 0)));
  }
  function stopAuto() { autoOn = false; clearTimeout(autoTimer); $('btn-auto').classList.remove('on'); }
  function stopSkip() { skipOn = false; clearInterval(skipTimer); $('btn-skip').classList.remove('on'); }
  function toggleAuto() {
    autoOn = !autoOn; $('btn-auto').classList.toggle('on', autoOn);
    if (autoOn) { stopSkip(); if (lineDone) scheduleAuto(); } else clearTimeout(autoTimer);
  }
  function toggleSkip() {
    skipOn = !skipOn; $('btn-skip').classList.toggle('on', skipOn);
    clearInterval(skipTimer);
    if (!skipOn) return;
    stopAuto();
    if (window.JMSS_VOICE) JMSS_VOICE.stop();
    skipTimer = setInterval(function () {
      if (mode !== 'main' || S.phase === 'hotspots' || !$('choices').hidden || !$('modal').hidden)
        return stopSkip();
      if (!lineDone) completeLine();
      advance();
    }, 90);
  }

  /* ================= pilihan ================= */
  function showChoices(s) {
    S.phase = 'choices'; stopAuto(); stopSkip(); if (window.JMSS_VOICE) JMSS_VOICE.stop();
    var box = $('choices'); box.innerHTML = ''; box.hidden = false;
    (s.choices || []).forEach(function (c, i) {
      var b = document.createElement('button');
      b.className = 'choice'; b.type = 'button';
      b.style.animationDelay = (i * 70) + 'ms';
      b.textContent = fill(c.t || c.text || '…');
      if (c.hint) { var sm = document.createElement('small'); sm.textContent = fill(c.hint); b.appendChild(sm); }
      b.onclick = function () { choose(i); };
      box.appendChild(b);
    });
    autosave();
  }
  function choose(i) {
    var s = scene(); if (!s) return false;
    var c = (s.choices || [])[i]; if (!c) return false;
    $('choices').hidden = true; $('choices').innerHTML = '';
    playSfx('klik', { senyap: true });
    S.backlog.push(['kamu', '▸ ' + fill(c.t || ''), s.id + ':pilihan:' + i]);
    applyChoice(c);
    if (c.sfx) playSfx(c.sfx, { jarak: 0.3 });
    S.pendingNext = c.goto || c.next || null;
    if ((c.reply || []).length) {
      S.phase = 'reply'; S.queue = c.reply.slice(); S.qIdx = 0; S.queueSrc = 'r' + i; showLine();
    } else if (S.pendingNext && BY_ID[S.pendingNext]) {
      var n = S.pendingNext; S.pendingNext = null; goto(n);
    } else finishScene();
    autosave();
    return true;
  }

  /* ================= investigasi hotspot ================= */
  function enterHotspots() {
    var s = scene(); if (!s) return;
    S.phase = 'hotspots'; stopAuto(); stopSkip(); if (window.JMSS_VOICE) JMSS_VOICE.stop();
    var box = $('hotspots'); box.innerHTML = '';
    var list = s.hotspots || [];
    var sisa = 0;
    list.forEach(function (h, i) {
      var done = !!S.hotspotsDone[s.id + ':' + (h.id || i)];
      if (!done) sisa++;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'hotspot' + (done ? ' done' : '');
      b.style.left = clamp(h.x == null ? 20 + i * 18 : h.x, 15, 85) + '%';
      /* y cerita (18-88) dipetakan ke pita di atas dialog+HUD supaya tidak
         ada titik yang tertutup kotak dialog di HP. */
      b.style.top = (17 + clamp(h.y == null ? 45 : h.y, 0, 90) * 0.46) + '%';
      b.setAttribute('aria-label', 'Periksa: ' + (h.label || 'sesuatu'));
      var sp = document.createElement('span'); sp.textContent = h.label || 'Periksa';
      b.appendChild(sp);
      b.onclick = function (e) {
        e.stopPropagation();
        var k = s.id + ':' + (h.id || i);
        if (!S.hotspotsDone[k]) { S.hotspotsDone[k] = 1; applyChoice(h); }
        if (h.sfx) playSfx(h.sfx, { jarak: 0.25 });
        box.innerHTML = '';
        S.phase = 'hotspotLines';
        S.queue = (h.lines || [['', 'Tidak ada apa-apa lagi di sini.']]).slice(); S.qIdx = 0; S.queueSrc = 'h' + i;
        showLine();
      };
      box.appendChild(b);
    });
    $('speaker').textContent = 'Penyelidikan'; $('speaker').className = '';
    $('dialog-text').className = 'narasi';
    fullText = sisa
      ? 'Ketuk titik-titik di latar untuk memeriksa. Masih ada ' + sisa + ' hal yang belum kalian lihat dari dekat — atau lanjutkan saja, dan terima yang tidak kalian ketahui.'
      : 'Sudah semua diperiksa. Yang tersisa hanya keputusan.';
    $('dialog-text').textContent = fullText; lineDone = true;
    var bar = $('dialog-tools');
    if (!$('btn-lanjut-selidik')) {
      var b2 = document.createElement('button');
      b2.id = 'btn-lanjut-selidik'; b2.type = 'button'; b2.textContent = 'Selesai ▸';
      b2.style.color = 'var(--amber-2)'; b2.style.border = '1px solid var(--amber)';
      b2.onclick = function (e) {
        e.stopPropagation();
        var sc = scene(); if (!sc) return;
        S.hotspotsDone[sc.id + ':selesai'] = 1;
        b2.remove(); S.phase = 'lines'; afterInvestigation();
      };
      bar.insertBefore(b2, bar.firstChild);
    }
    autosave();
  }

  /* ================= modal ================= */
  function openSheet(kicker, title, bodyHTML, opts) {
    opts = opts || {};
    var m = $('modal');
    m.innerHTML = '<div class="sheet"><div class="sheet-head"><div>' +
      '<div class="kicker">' + esc(kicker) + '</div><h3>' + esc(title) + '</h3></div>' +
      (opts.tanpaTutup ? '' : '<button class="x-btn" type="button" id="sheet-x">Tutup</button>') +
      '</div><div id="sheet-body">' + (bodyHTML || '') + '</div></div>';
    m.hidden = false;
    if ($('sheet-x')) $('sheet-x').onclick = closeSheet;
    m.onclick = function (e) { if (e.target === m && !opts.tanpaTutup) closeSheet(); };
    return $('sheet-body');
  }
  function closeSheet() { var m = $('modal'); m.hidden = true; m.innerHTML = ''; }

  /* ================= 6 puzzle =================
     Semua interaktif sungguhan, semua bisa gagal, dan semua bisa dilewati
     dengan biaya yang disebut terang-terangan. Berhasil = petunjuk + flag. */
  var PUZZLES = {
    packing:        { judul: 'Apa yang Dibawa Naik', kicker: 'Packing', skip: { stamina: -6, makanan: -8, baterai: -8 },
      skipTeks: 'Ransel ditutup asal muat. Yang kurang baru terasa di atas.' },
    peta_pos:       { judul: 'Pos yang Tidak Tercatat', kicker: 'Membaca peta', skip: { stamina: -8, takut: 6 },
      skipTeks: 'Peta dilipat lagi. Kalian jalan dengan ingatan, dan ingatan di sini tidak netral.' },
    kompas_loop:    { judul: 'Jarum yang Jujur', kicker: 'Kompas', skip: { stamina: -10, kewarasan: -6, takut: 8 },
      skipTeks: 'Kalian mengikuti pita penanda sekali lagi. Pohon yang sama menyambut lagi.' },
    radio_frekuensi:{ judul: 'Frekuensi Lama', kicker: 'Radio HT', skip: { baterai: -10, kewarasan: -5 },
      skipTeks: 'Radio dimatikan sebelum baterainya habis. Statiknya ikut pulang di kepala.' },
    foto_hitung:    { judul: 'Hitung Lagi', kicker: 'Foto kelompok', skip: { kewarasan: -8, takut: 8 },
      skipTeks: 'Foto disimpan tanpa dihitung. Tidak ada yang mau jadi orang yang mengatakannya.' },
    urutan_nama:    { judul: 'Sebut yang Benar-Benar Ada', kicker: 'Hitungan terakhir', skip: { kewarasan: -10, percaya: -6 },
      skipTeks: 'Tidak ada yang berani menyebut nama. Kabut yang mengisi kekosongannya.' }
  };
  function openPuzzle(id, s) {
    var meta = PUZZLES[id];
    if (!meta) { console.warn('[JMSS] puzzle tidak dikenal:', id); return afterPuzzle(s); }
    S.phase = 'puzzle'; stopAuto(); stopSkip(); if (window.JMSS_VOICE) JMSS_VOICE.stop();
    var body = openSheet(meta.kicker, meta.judul, '', { tanpaTutup: true });
    var selesai = false;
    function finish(ok, teks, reward) {
      if (selesai) return; selesai = true;
      S.puzzlesDone[s.id] = ok ? 'lolos' : 'gagal';
      applyChoice(reward || {});
      playSfx(ok ? 'sukses' : 'gagal', { senyap: true });
      body.innerHTML = '<div class="clue">' + esc(teks) + '</div>' +
        '<div class="btn-row"><button class="btn solid" type="button" id="pz-lanjut">Lanjutkan</button></div>';
      $('pz-lanjut').onclick = function () { closeSheet(); S.phase = 'lines'; afterPuzzle(s); };
      autosave();
    }
    var api = {
      body: body, finish: finish,
      msg: function (t) { var el = $('pz-msg'); if (el) el.textContent = t; },
      kaki: function (extra) {
        return '<p class="pz-msg" id="pz-msg"></p><div class="btn-row">' + (extra || '') +
          '<button class="btn ghost" type="button" id="pz-skip">Lewati (ada biayanya)</button></div>';
      },
      pasangSkip: function () {
        var b = $('pz-skip');
        if (b) b.onclick = function () {
          S.puzzlesDone[s.id] = 'dilewati';
          finish(false, meta.skipTeks, { fx: meta.skip });
          S.puzzlesDone[s.id] = 'dilewati';
        };
      }
    };
    PUZZLE_RUN[id](api, s);
  }
  function afterPuzzle(s) {
    if ((s.choices || []).length) return showChoices(s);
    finishScene();
  }

  var PUZZLE_RUN = {
    /* 1 — ransel berbatas berat: yang dipilih benar-benar masuk tas. */
    packing: function (api) {
      var BARANG = [
        ['p3k', 'Kotak P3K', 1.2, 1, 'p3k'], ['air', 'Air 2 liter', 2.0, 1, 'air'],
        ['makanan', 'Ransum dua hari', 1.8, 1, 'makanan'], ['baterai', 'Baterai & powerbank', 0.6, 1, 'baterai'],
        ['korek', 'Korek + lilin darurat', 0.2, 1, 'korek'], ['kompas', 'Kompas & peta kertas', 0.3, 1, 'kompas'],
        ['hujan', 'Jas hujan & flysheet', 0.8, 1, null], ['pisau', 'Pisau lipat & tali', 0.5, 1, 'pisau'],
        ['speaker', 'Speaker bluetooth', 1.4, 0, null], ['tripod', 'Tripod besar', 2.2, 0, null],
        ['buku', 'Novel 600 halaman', 0.9, 0, null], ['parfum', 'Parfum & skincare lengkap', 1.1, 0, null]
      ];
      var MAX = 9, pilih = {};
      api.body.innerHTML =
        '<p class="lead">Ranselmu nyaman sampai <b>9 kg</b>. Arga sudah mengingatkan dua kali: di Wening ' +
        'cuaca berubah sesudah senja, sinyal hilang di punggungan, dan air terakhir ada di pos kedua. ' +
        'Pilih yang benar-benar kalian butuhkan — yang kamu masukkan, itu yang ada di tas nanti.</p>' +
        '<div class="pack-grid" id="pack-grid"></div>' +
        '<div class="pz-meta"><span>Berat <b id="pack-berat">0,0 / 9 kg</b></span><span>Barang <b id="pack-n">0</b></span></div>' +
        api.kaki('<button class="btn solid" type="button" id="pack-ok">Tutup ransel</button>');
      var grid = $('pack-grid');
      BARANG.forEach(function (b) {
        var el = document.createElement('button');
        el.type = 'button'; el.className = 'pack-item';
        el.innerHTML = '<b>' + esc(b[1]) + '</b><span>' + b[2].toFixed(1).replace('.', ',') + ' kg</span>';
        el.onclick = function () {
          pilih[b[0]] = !pilih[b[0]]; el.classList.toggle('on', !!pilih[b[0]]);
          playSfx('klik', { senyap: true }); hitung();
        };
        grid.appendChild(el);
      });
      function hitung() {
        var w = 0, n = 0;
        BARANG.forEach(function (b) { if (pilih[b[0]]) { w += b[2]; n++; } });
        $('pack-berat').textContent = w.toFixed(1).replace('.', ',') + ' / 9 kg';
        $('pack-berat').style.color = w > MAX ? '#e0a196' : '';
        $('pack-n').textContent = n;
        return w;
      }
      $('pack-ok').onclick = function () {
        var w = hitung();
        if (w > MAX) return api.msg('Ritsletingnya tidak mau menutup. Kurangi ' +
          (w - MAX).toFixed(1).replace('.', ',') + ' kg lagi — punggungmu akan berterima kasih di tanjakan batu.');
        if (!Object.keys(pilih).some(function (k) { return pilih[k]; }))
          return api.msg('Ransel kosong bukan strategi. Arga menatapmu tanpa berkedip.');
        var penting = 0, items = {};
        BARANG.forEach(function (b) {
          if (!pilih[b[0]]) return;
          if (b[3]) penting++;
          if (b[4]) items[b[4]] = (items[b[4]] || 0) + 1;
        });
        playSfx('ritsleting', { jarak: 0.1 });
        if (penting >= 7) api.finish(true,
          'Arga mengangkat ranselmu, mengangguk sekali — pujian tertinggi yang pernah ia berikan. ' +
          'Air, api, cahaya, obat, arah. Apa pun yang terjadi di atas, kalian tidak mulai dari nol.',
          { fx: { petunjuk: 8, percaya: 4, stamina: 4, makanan: 10, air: 10, baterai: 8 },
            flags: { puzzle_packing: 1 }, items: items });
        else if (penting >= 5) api.finish(true,
          'Cukup masuk akal. Ada yang tertinggal, dan kalian baru akan tahu yang mana saat membutuhkannya.',
          { fx: { petunjuk: 5, percaya: 1 }, flags: { puzzle_packing: 1 }, items: items });
        else api.finish(false,
          'Ransel yang menyenangkan untuk piknik. Untuk malam di punggungan, ini daftar penyesalan ' +
          'yang dikemas rapi — dan kelompok membayarnya dengan tenaga.',
          { fx: { stamina: -8, makanan: -10, air: -10, baterai: -8, percaya: -3 }, items: items });
      };
      api.pasangSkip();
    },

    /* 2 — deduksi petak dari tiga keterangan di peta lama. */
    peta_pos: function (api) {
      var BENAR = '2,1', sisa = 3;
      var LABEL = { '1,0': 'sungai', '1,1': 'sungai', '1,2': 'sungai', '1,3': 'sungai',
        '4,0': 'puncak', '3,0': 'punggungan', '2,0': 'punggungan', '4,1': 'pohon tanda',
        '0,3': 'basecamp', '2,3': 'desa', '4,3': 'tebing', '0,1': 'hutan pinus' };
      api.body.innerHTML =
        '<p class="lead">Di peta resmi pos itu tidak ada. Di salinan lama Raka, seseorang menghapusnya — ' +
        'tapi lupa menghapus keterangannya.</p>' +
        '<div class="clue">“Satu petak <b>di timur sungai</b>. <b>Sebaris di bawah punggungan</b>. ' +
        '<b>Dua petak di barat pohon tanda</b>. Kalau kau sampai di tebing, kau sudah terlalu jauh.”</div>' +
        '<div class="puzzle-stage"><div class="map-grid" id="map-grid"></div></div>' +
        '<div class="pz-meta"><span>Utara di atas</span><span>Kesempatan <b id="map-sisa">3</b></span></div>' +
        api.kaki('');
      var grid = $('map-grid');
      for (var y = 0; y < 4; y++) for (var x = 0; x < 5; x++) {
        (function (x, y) {
          var k = x + ',' + y, b = document.createElement('button');
          b.type = 'button';
          b.className = 'map-cell' + (x === 1 ? ' river' : k === '4,0' ? ' peak' : '');
          b.textContent = LABEL[k] || '';
          b.setAttribute('aria-label', 'Petak ' + (x + 1) + ', ' + (y + 1) + (LABEL[k] ? ' ' + LABEL[k] : ''));
          b.onclick = function () {
            if (b.classList.contains('miss')) return;
            if (k === BENAR) {
              b.classList.add('pick'); playSfx('kertas', { jarak: 0.1 });
              return api.finish(true,
                'Di situlah tintanya dikerok. Bukan posnya yang pindah — petanya yang disuruh lupa. ' +
                'Raka memotret halaman itu dua kali, dengan dua kamera.',
                { fx: { petunjuk: 15, percaya: 3, rel_raka: 4 }, flags: { puzzle_peta_pos: 1 }, items: { peta: 1 } });
            }
            b.classList.add('miss'); sisa--; $('map-sisa').textContent = sisa;
            playSfx('gagal', { senyap: true });
            if (sisa <= 0) return api.finish(false,
              'Tiga tebakan, tiga tempat yang salah, dan sore yang habis. Pos itu tetap ada di suatu ' +
              'tempat di antara garis-garis ini — kalian hanya tidak tahu di mana.',
              { fx: { stamina: -8, takut: 7, kewarasan: -4 } });
            api.msg(x === 1 ? 'Itu sungainya sendiri. Keterangannya bilang satu petak di timurnya.'
              : y === 0 ? 'Itu punggungannya. Posnya sebaris di bawahnya.'
              : 'Bukan di situ. Baca lagi tiga keterangannya — semuanya harus benar sekaligus.');
          };
          grid.appendChild(b);
        })(x, y);
      }
      api.pasangSkip();
    },

    /* 3 — tiga simpang: penanda berbohong, air dan jarum tidak. */
    kompas_loop: function (api) {
      var RONDE = [
        { jarum: 18, benar: 'Selatan',
          teks: 'Simpang pertama. Pita penanda oranye menunjuk ke <b>utara</b>, naik lagi. Tapi suara air ' +
            'datang dari <b>selatan</b>, tanah menurun ke selatan, dan tanda pisau kalian sendiri ada di pohon utara.',
          salah: 'Pohon dengan tanda pisau kalian menyambut lagi. Kalian baru saja memutar satu lingkaran penuh.' },
        { jarum: -64, benar: 'Barat',
          teks: 'Simpang kedua. Kabut menutup matahari. Aliran kecil di kaki kalian mengalir ke <b>barat</b> ' +
            'dan makin deras ke sana; penanda baru — yang tidak ada sejam lalu — menunjuk timur.',
          salah: 'Alirannya mengecil jadi rembesan, lalu hilang. Air tidak pernah mengalir naik.' },
        { jarum: 142, benar: 'Selatan',
          teks: 'Simpang ketiga. Seseorang memanggil nama kalian dari <b>utara</b>, persis dengan suara yang ' +
            'kalian rindukan. Jarum kompas, lereng, dan sungai yang makin keras semuanya bilang <b>selatan</b>.',
          salah: 'Panggilannya berhenti begitu kalian mendekat. Yang ada hanya jalur yang sama, lagi.' }
      ];
      var i = 0, benar = 0;
      api.body.innerHTML = '<div id="kompas-isi"></div>' + api.kaki('');
      function ronde() {
        var r = RONDE[i];
        $('kompas-isi').innerHTML =
          '<p class="lead">Penanda bisa dipindah. Jarum, lereng, dan air tidak bisa diajak berunding.</p>' +
          '<div class="puzzle-stage"><div class="compass-wrap"><div class="compass">' +
          '<span class="pt" style="left:50%;top:9%">U</span><span class="pt" style="left:91%;top:50%">T</span>' +
          '<span class="pt" style="left:50%;top:91%">S</span><span class="pt" style="left:9%;top:50%">B</span>' +
          '<div class="needle" id="jarum" style="transform:translate(-50%,-50%) rotate(0deg)"></div>' +
          '<div class="pin"></div></div>' +
          '<div class="pz-meta"><span>Simpang <b>' + (i + 1) + ' / 3</b></span><span>Benar <b>' + benar + '</b></span></div>' +
          '</div></div><div class="clue">' + r.teks + '</div><div class="dir-row" id="dir-row"></div>';
        requestAnimationFrame(function () {
          var j = $('jarum');
          if (j) j.style.transform = 'translate(-50%,-50%) rotate(' + r.jarum + 'deg)';
        });
        ['Utara', 'Timur', 'Selatan', 'Barat'].forEach(function (d) {
          var b = document.createElement('button');
          b.type = 'button'; b.textContent = d;
          b.onclick = function () {
            var ok = d === r.benar;
            if (ok) { benar++; playSfx('langkah', { jarak: 0.2, jumlah: 3 }); }
            else { playSfx('ranting', { pan: 0.7, jarak: 0.5 }); applyFx({ stamina: -4, takut: 4 }); renderHud(); }
            i++;
            if (i < RONDE.length) { ronde(); api.msg(ok ? 'Jalurnya berubah. Itu kabar baik — jalur yang berubah berarti kalian bergerak.' : r.salah); return; }
            if (benar >= 2) api.finish(true,
              'Tiga simpang, dan untuk pertama kalinya sejak senja, pohon-pohonnya bukan pohon yang sama. ' +
              'Aturannya sederhana dan kalian akhirnya memegangnya: jangan ikuti penanda, ikuti air.',
              { fx: { petunjuk: 15, kewarasan: 6, percaya: 4, takut: -6 }, flags: { puzzle_kompas: 1 } });
            else api.finish(false,
              'Tanda pisau kalian lagi. Lalu lagi. Loop ini tidak menahan kalian dengan dinding — ' +
              'ia menahan kalian dengan kebiasaan mengikuti penanda.',
              { fx: { stamina: -12, kewarasan: -8, takut: 10, baterai: -6 } });
          };
          $('dir-row').appendChild(b);
        });
      }
      ronde(); api.pasangSkip();
    },

    /* 4 — menyetel HT ke frekuensi lama dengan meter sinyal. */
    radio_frekuensi: function (api) {
      var TARGET = 146.520, sisa = 3, f = 145.300 + Math.random() * 0.6;
      api.body.innerHTML =
        '<p class="lead">Frekuensi basecamp yang baru hanya berisi statik yang sopan. Yang lama — yang ' +
        'dipakai regu SAR tahun 1998 — masih ada di suatu tempat di pita ini. Geser dialnya pelan: ' +
        'meter sinyal naik kalau kamu mendekat, dan suara manusia tidak terdengar seperti statik.</p>' +
        (S.flags.catat_frekuensi ? '<div class="clue">Catatanmu sendiri: <b>146.520</b>. Kamu menuliskannya sebelum ada yang tahu itu penting.</div>'
          : '<div class="clue">Pak Wiryawan sempat menyebutnya sambil lalu: “<b>seratus empat puluh enam koma lima…</b>” lalu briefing berlanjut.</div>') +
        '<div class="puzzle-stage"><div class="radio-face">' +
        '<div class="radio-freq"><span id="radio-f">—</span> <small>MHz</small></div>' +
        '<div class="signal" id="radio-sig"></div>' +
        '<input class="dial" id="radio-dial" type="range" min="144.500" max="148.500" step="0.005" aria-label="Dial frekuensi">' +
        '<div class="btn-row" style="justify-content:center;margin-top:6px">' +
        '<button class="btn ghost" type="button" data-geser="-0.025">−25 kHz</button>' +
        '<button class="btn ghost" type="button" data-geser="-0.005">−5</button>' +
        '<button class="btn ghost" type="button" data-geser="0.005">+5</button>' +
        '<button class="btn ghost" type="button" data-geser="0.025">+25 kHz</button></div>' +
        '</div></div>' +
        '<div class="pz-meta"><span>Baterai HT <b>' + Math.round(S.stats.baterai) + '%</b></span><span>Panggilan tersisa <b id="radio-sisa">3</b></span></div>' +
        api.kaki('<button class="btn solid" type="button" id="radio-ok">Panggil basecamp</button>');
      var dial = $('radio-dial'); dial.value = f;
      var sig = $('radio-sig');
      for (var i = 0; i < 10; i++) { var bar = document.createElement('i'); bar.style.height = (8 + i * 3.6) + 'px'; sig.appendChild(bar); }
      function gambar() {
        f = Math.round(parseFloat(dial.value) * 1000) / 1000;
        $('radio-f').textContent = f.toFixed(3);
        var jarak = Math.abs(f - TARGET);
        var kuat = clamp(Math.round(10 - jarak * 14 + (jarak < 0.06 ? 2 : 0)), 0, 10);
        Array.prototype.forEach.call(sig.children, function (b, i) { b.classList.toggle('on', i < kuat); });
        return jarak;
      }
      dial.oninput = function () { gambar(); };
      dial.onchange = function () { playSfx('radio', { jarak: clamp(Math.abs(f - TARGET), 0, 0.9) }); };
      Array.prototype.forEach.call(api.body.querySelectorAll('[data-geser]'), function (b) {
        b.onclick = function () {
          dial.value = clamp(parseFloat(dial.value) + parseFloat(b.dataset.geser), 144.5, 148.5);
          gambar(); playSfx('klik', { senyap: true });
        };
      });
      gambar();
      $('radio-ok').onclick = function () {
        var jarak = gambar();
        playSfx('radio', { jarak: 0.1 });
        if (jarak <= 0.010) return api.finish(true,
          'Statiknya terbelah. “…basecamp Kalireja, ulangi, berapa orang?” Pertanyaan paling sederhana ' +
          'di dunia, dan kalian menjawabnya bersama-sama, keras-keras: enam. Di seberang sana ada orang ' +
          'yang mencatatnya dengan pulpen.',
          { fx: { petunjuk: 15, percaya: 6, kewarasan: 8, takut: -8, baterai: -4 },
            flags: { puzzle_radio: 1, catat_frekuensi: 1 }, items: { radio: 1 } });
        sisa--; $('radio-sisa').textContent = sisa;
        applyFx({ baterai: -4 }); renderHud();
        if (sisa <= 0) return api.finish(false,
          'Tiga panggilan ke frekuensi yang salah, dan baterai HT turun ke garis merah. ' +
          'Seseorang di luar sana mungkin mendengar statik. Tidak lebih.',
          { fx: { baterai: -12, kewarasan: -7, takut: 7 } });
        api.msg(jarak < 0.08 ? 'Hampir. Ada bentuk suara di balik statik itu — geser sedikit lagi.'
          : jarak < 0.4 ? 'Meternya bergerak. Kamu di lingkungan yang benar, belum di rumah yang benar.'
          : 'Statik bersih, tanpa siapa pun. Coba ingat lagi angka yang disebut Pak Wiryawan.');
      };
      api.pasangSkip();
    },

    /* 5 — tujuh sosok di foto: periksa, lalu tunjuk yang bukan kalian. */
    foto_hitung: function (api) {
      var SOSOK = [
        ['Arga', 'Ransel merah bata, jam analog ayahnya di pergelangan kiri, napas berembun jelas di cahaya senter.'],
        ['Natasya', 'Jaket kuning mustard, tali kamera melintang, ujung rambut basah oleh kabut.'],
        ['Kirana', 'Tangan memegang peluit logam di leher. Bahunya naik karena dingin — dan karena takut.'],
        ['Raka', 'Kacamata berembun separuh. Ia satu-satunya yang tidak melihat ke kamera.'],
        ['?', 'Berdiri setengah langkah di belakang Kirana. Tidak ada embun napas. Sepatunya kering dan bersih, ' +
              'padahal kalian baru menyeberangi lumpur. Bayangannya jatuh ke arah yang salah, dan wajahnya ' +
              'samar dengan cara yang tidak sama dengan samar karena kabut.'],
        ['Dimas', 'Sepatu biru, tali oranye yang berbeda sebelah, tangan kiri yang memegang botol.'],
        ['Kamu', 'Kamu ingat berdiri di situ. Kamu ingat dinginnya. Itu, setidaknya, masih milikmu.']
      ];
      var BENAR = 4, sisa = 2, pilih = -1;
      api.body.innerHTML =
        '<p class="lead">Tujuh sosok. Enam di antaranya punya alasan untuk ada di foto ini. Ketuk tiap sosok ' +
        'untuk memeriksanya dari dekat — embun napas, sepatu, bayangan, tangan mana yang dipakai — ' +
        'lalu tunjuk yang bukan kalian.</p>' +
        '<div class="puzzle-stage photo-stage" id="foto-stage"></div>' +
        '<div class="clue" id="foto-detail">Belum ada yang diperiksa. Natasya menunggu, kamera film di tangannya.</div>' +
        '<div class="pz-meta"><span>Sosok <b>7</b></span><span>Seharusnya <b>6</b></span><span>Kesempatan <b id="foto-sisa">2</b></span></div>' +
        api.kaki('<button class="btn solid" type="button" id="foto-ok" disabled>Ini bukan kami</button>');
      var stage = $('foto-stage');
      stage.style.backgroundImage =
        "linear-gradient(180deg,rgba(6,10,9,.35),rgba(6,10,9,.72)),url('assets/cg/cg-foto-tujuh.jpg')";
      SOSOK.forEach(function (p, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'figure';
        b.style.left = (9 + i * 13.6) + '%';
        b.style.height = (i === BENAR ? 72 : 62 + (i % 3) * 4) + '%';
        b.setAttribute('aria-label', 'Sosok ' + (i + 1));
        b.innerHTML = '<span class="tag">' + (i + 1) + '</span>';
        b.onclick = function () {
          pilih = i; playSfx('kamera', { jarak: 0.15 });
          Array.prototype.forEach.call(stage.children, function (c) { c.classList.remove('sel'); });
          b.classList.add('sel');
          $('foto-detail').innerHTML = '<b>Sosok ' + (i + 1) + (p[0] === '?' ? '' : ' — ' + esc(p[0] === 'Kamu' ? S.name : p[0])) +
            '.</b> ' + esc(p[1]);
          $('foto-ok').disabled = false;
        };
        stage.appendChild(b);
      });
      $('foto-ok').onclick = function () {
        if (pilih === BENAR) return api.finish(true,
          'Tidak ada embun napas. Sepatu kering. Bayangan yang terlambat sepersekian detik. ' +
          'Begitu kalian bisa menyebut cacatnya satu per satu, ia berhenti jadi “mungkin cuma kabut” — ' +
          'dan sesuatu yang bisa disebut adalah sesuatu yang bisa ditolak.',
          { fx: { petunjuk: 18, kewarasan: 5, percaya: 5, takut: 4 },
            flags: { puzzle_foto: 1, sadar_sepatu: 1, kamera_film: 1 }, items: { foto: 1 } });
        sisa--; $('foto-sisa').textContent = sisa; playSfx('gagal', { senyap: true });
        if (sisa <= 0) return api.finish(false,
          'Dua tuduhan yang salah, dan sekarang tidak ada yang berani menuduh yang ketiga. ' +
          'Foto itu tetap bertujuh, dan kelompok tetap tidak sepakat soal yang mana.',
          { fx: { kewarasan: -9, percaya: -7, takut: 9 } });
        api.msg('Orang itu bernapas, basah, dan kesal dituduh. Periksa lagi yang tidak punya embun napas.');
      };
      api.pasangSkip();
    },

    /* 6 — menyebut nama lengkap yang benar-benar ada, berurutan. */
    urutan_nama: function (api) {
      var URUTAN = ['Arga Pradipta', 'Natasya Larasati', 'Raka Mahesa', 'Kirana Ayu', 'Dimas Aditya', S.name];
      var POOL = ['Kirana Ayu', 'Bima', S.name, 'Raka Mahesa', 'Yang Ketujuh', 'Arga Pradipta',
        'Sari', 'Dimas Aditya', 'Natasya Larasati'];
      var dipilih = [], sisa = 2;
      api.body.innerHTML =
        '<p class="lead">Catatan 1998 itu tidak menyuruh kalian berdoa atau berlari. Ia menyuruh kalian ' +
        'menghitung dengan benar, keras-keras, dan tidak menyisakan tempat kosong untuk diisi siapa pun.</p>' +
        '<div class="clue">Sebut <b>ketuanya dulu</b>. Lalu <b>yang membawa kamera</b>, ' +
        '<b>yang membawa arsip</b>, <b>yang membawa peluit</b>, <b>yang hilang dan kalian temukan</b> — ' +
        'dan <b>namamu sendiri paling akhir</b>. Nama yang tidak ada di sini jangan disebut, seberapa pun ' +
        'kalian merindukannya.</div>' +
        '<div class="name-seq" id="nama-seq"></div><div class="name-pool" id="nama-pool"></div>' +
        '<div class="pz-meta"><span>Disebut <b id="nama-n">0 / 6</b></span><span>Kesempatan <b id="nama-sisa">2</b></span></div>' +
        api.kaki('<button class="btn solid" type="button" id="nama-ok">Sebut keras-keras</button>' +
          '<button class="btn ghost" type="button" id="nama-ulang">Ulangi</button>');
      function gambar() {
        $('nama-seq').innerHTML = dipilih.length
          ? dipilih.map(function (n, i) { return '<span class="picked">' + (i + 1) + '. ' + esc(n) + '</span>'; }).join('')
          : '<span class="hint">Kabut menunggu kalian mulai.</span>';
        $('nama-n').textContent = dipilih.length + ' / 6';
        var pool = $('nama-pool'); pool.innerHTML = '';
        POOL.forEach(function (n) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'name-chip'; b.textContent = n;
          b.disabled = dipilih.indexOf(n) >= 0 || dipilih.length >= 6;
          b.onclick = function () { dipilih.push(n); playSfx('klik', { senyap: true }); gambar(); };
          pool.appendChild(b);
        });
      }
      gambar();
      $('nama-ulang').onclick = function () { dipilih = []; gambar(); api.msg(''); };
      $('nama-ok').onclick = function () {
        if (dipilih.length < 6) return api.msg('Enam nama. Kalau kalian berhenti di lima, ada satu tempat kosong.');
        if (dipilih.join('|') === URUTAN.join('|')) {
          playSfx('peluit', { jarak: 0.1 });
          return api.finish(true,
            'Enam nama, enam suara menjawab, tidak ada yang ketujuh. Untuk sesaat kabut itu hanya kabut: ' +
            'air yang menggantung di udara dingin, bukan sesuatu yang sedang belajar. Kalian memegang ' +
            'hitungan itu seperti tali.',
            { fx: { petunjuk: 15, percaya: 8, kewarasan: 9, takut: -9 }, flags: { puzzle_nama: 1 } });
        }
        sisa--; $('nama-sisa').textContent = sisa;
        var adaAsing = dipilih.some(function (n) { return URUTAN.indexOf(n) < 0; });
        playSfx('bisikan', { pan: -0.6, jarak: 0.45 });
        if (sisa <= 0) return api.finish(false,
          'Hitungannya tidak pernah genap. Setiap kali sampai di nama terakhir, ada satu suara lagi ' +
          'yang ikut menjawab — dan kelompok berhenti mencoba.',
          { fx: { kewarasan: -11, percaya: -7, takut: 11 } });
        dipilih = []; gambar();
        api.msg(adaAsing
          ? 'Kalian menyebut seseorang yang tidak ada di sini. Kabutnya menebal, seolah berterima kasih.'
          : 'Orangnya benar, urutannya tidak. Ketua dulu, namamu paling akhir.');
      };
      api.pasangSkip();
    }
  };

  /* ================= panel ================= */
  function kondisiTeks() {
    var a = S.stats;
    if (survivalScore() < 30) return 'Kelompok ini berjalan dengan sisa tenaga dan kebiasaan. Satu keputusan buruk lagi bisa jadi yang terakhir.';
    if (a.takut >= 70) return 'Semua orang mendengar hal yang sama dan pura-pura tidak. Ketakutan seperti ini membuat orang berlari ke arah yang salah.';
    if (a.percaya >= 68) return 'Kalian masih saling percaya, dan di tempat yang menghitung orang, itu bukan hal kecil.';
    if (a.percaya < 38) return 'Ada yang tidak dikatakan di antara kalian, dan kabut sangat pandai memakai celah.';
    if (a.baterai <= 25) return 'Cahaya kalian menipis. Sesudah ini, malam yang menentukan apa yang boleh dilihat.';
    return 'Enam orang, masih utuh, masih bisa berpikir. Pertahankan begitu.';
  }
  function panelStatus() {
    var body = openSheet('Kondisi kelompok', 'Status', '');
    var petunjuk = clueScore();
    body.innerHTML = '<p class="lead">' + esc(kondisiTeks()) + '</p>' +
      '<div class="stat-rows">' + STATS.map(function (p) {
        var v = Math.round(S.stats[p[0]] || 0);
        return '<div class="srow ' + barClass(p[0], v) + '"><b>' + p[1] + '<output>' + v + '</output></b>' +
          '<div class="bar"><i style="width:' + clamp(v, 0, 100) + '%"></i></div></div>';
      }).join('') + '</div>' +
      '<div class="clue">Petunjuk yang bisa kalian buktikan: <b>' + petunjuk + '</b>. ' +
      (petunjuk >= 240 ? 'Cukup untuk menyebut apa yang mengikuti kalian — dan menolaknya dengan nama.'
        : petunjuk >= 140 ? 'Bentuknya mulai kelihatan, tapi belum cukup untuk meyakinkan semua orang.'
        : 'Terlalu sedikit. Periksa latar, baca yang ditinggalkan orang, dan jangan lewati puzzle.') + '</div>' +
      '<div class="kicker" style="margin-top:20px">Hubungan</div>' +
      PEOPLE.map(function (p) {
        var v = Math.round(S.stats['rel_' + p[0]] || 0), dots = '';
        for (var i = 0; i < 5; i++) dots += '<i class="' + (v >= (i + 1) * 18 ? 'on' : '') + '"></i>';
        return '<div class="rel-row"><div class="who"><b>' + esc(p[1]) + '</b><span>' + esc(p[2]) + '</span></div>' +
          '<div class="meter"><div class="dots">' + dots + '</div>' +
          '<div style="font-size:11px;color:var(--ink-faint);margin-top:5px;letter-spacing:.1em">' +
          (v >= 72 ? 'PERCAYA PENUH' : v >= 56 ? 'DEKAT' : v >= 42 ? 'HATI-HATI' : 'MENJAUH') + '</div></div></div>';
      }).join('') +
      '<div class="btn-row"><button class="btn ghost" type="button" id="st-tas">Buka tas</button>' +
      '<button class="btn ghost" type="button" id="st-log">Catatan perjalanan</button></div>';
    $('st-tas').onclick = panelTas;
    $('st-log').onclick = panelBacklog;
  }
  function panelTas() {
    var body = openSheet('Inventory', 'Tas', '');
    function gambar() {
      var keys = Object.keys(ITEMS).filter(function (k) { return (S.items[k] || 0) > 0; });
      var asing = Object.keys(S.items).filter(function (k) { return !ITEMS[k] && S.items[k] > 0; });
      body.innerHTML = '<p class="lead">Yang ada di tas bisa dipakai sungguhan — dan yang habis, habis. ' +
        'Barang yang baru dipakai perlu waktu sebelum masuk akal dipakai lagi.</p>' +
        (keys.length || asing.length ? '' : '<p class="empty">Tasnya kosong. Itu kalimat yang tidak ingin didengar siapa pun di punggungan.</p>') +
        keys.map(function (k) {
          var it = ITEMS[k], tunggu = (S.cooldowns[k] || 0) - S.counter;
          return '<div class="item-row"><div class="item-ic">' + esc(it.ikon) + '</div>' +
            '<div class="inf"><b>' + esc(it.nama) + '</b><span>' + esc(it.desc) + '</span>' +
            (tunggu > 0 ? '<span>Baru saja dipakai — tunggu ' + tunggu + ' adegan lagi.</span>' : '') + '</div>' +
            '<div class="qty">×' + S.items[k] + '</div>' +
            '<button class="use-btn" type="button" data-pakai="' + k + '"' + (tunggu > 0 ? ' disabled' : '') + '>Pakai</button></div>';
        }).join('') +
        asing.map(function (k) {
          return '<div class="item-row"><div class="item-ic">?</div><div class="inf"><b>' + esc(k) +
            '</b><span>Dibawa, belum tentu dimengerti.</span></div><div class="qty">×' + S.items[k] + '</div></div>';
        }).join('');
      Array.prototype.forEach.call(body.querySelectorAll('[data-pakai]'), function (b) {
        b.onclick = function () { if (pakaiItem(b.dataset.pakai)) gambar(); };
      });
    }
    gambar();
  }
  function pakaiItem(k) {
    var it = ITEMS[k];
    if (!it || (S.items[k] || 0) <= 0) return false;
    if ((S.cooldowns[k] || 0) > S.counter) { toast('Baru saja dipakai. Beri waktu sebentar.'); return false; }
    if (k === 'senter' && S.stats.baterai <= 4) { toast('Senternya berkedip lalu mati. Ganti baterainya dulu.'); return false; }
    if (it.habis) S.items[k]--;
    S.cooldowns[k] = S.counter + (it.jeda || 3);
    applyFx(it.fx); renderHud();
    if (it.sfx) playSfx(it.sfx, { jarak: 0.1 });
    var efek = Object.keys(it.fx).map(function (x) {
      return (it.fx[x] > 0 ? '+' : '') + it.fx[x] + ' ' + x;
    }).join(' · ');
    toast(it.teks + ' (' + efek + ')', 4600);
    autosave();
    return true;
  }
  function panelBacklog() {
    var body = openSheet('Backlog', 'Catatan perjalanan', '');
    body.innerHTML = S.backlog.length
      ? '<div class="backlog">' + S.backlog.slice(-160).map(function (l) {
          return '<p>' + (l[0] ? '<b>' + esc(speakerName(l[0])) + '</b>' : '') + esc(l[1]) + '</p>';
        }).join('') + '</div>'
      : '<p class="empty">Belum ada yang dicatat. Perjalanannya bahkan belum mulai.</p>';
    var sheet = body.parentElement;
    setTimeout(function () { sheet.scrollTop = sheet.scrollHeight; }, 30);
  }

  /* ================= save ================= */
  function snapshot() {
    S.diperbarui = Date.now();
    return JSON.parse(JSON.stringify(S));
  }
  function autosave() { if (S.sceneId) store('autosave', snapshot()); }
  function slotInfo(d) {
    if (!d || !d.sceneId) return null;
    var s = BY_ID[d.sceneId];
    return {
      judul: (s && s.ch <= 16 ? 'Chapter ' + s.ch + ' — ' + (CHAPTER_TITLES[s.ch] || s.title || '') : (s && s.title) || d.sceneId),
      sub: (d.name || 'Nara') + ' · petunjuk ' + ((d.stats && d.stats.petunjuk) || 0) +
        ' · percaya ' + Math.round((d.stats && d.stats.percaya) || 0) + ' · ' + fmtDate(d.diperbarui)
    };
  }
  function muatState(d) {
    if (!d || !d.sceneId || !BY_ID[d.sceneId]) { toast('Simpanan itu menunjuk adegan yang tidak ada di versi ini.'); return false; }
    var base = freshState(d.name);
    S = Object.assign(base, d);
    S.stats = Object.assign(base.stats, d.stats || {});
    S.flags = d.flags || {}; S.items = d.items || {}; S.cooldowns = d.cooldowns || {};
    S.hotspotsDone = d.hotspotsDone || {}; S.puzzlesDone = d.puzzlesDone || {};
    S.backlog = d.backlog || []; S.visited = d.visited || [];
    var s = BY_ID[S.sceneId];
    mode = 'main';
    $('overlay').innerHTML = ''; $('choices').hidden = true;
    $('hud').hidden = false; $('dialog').hidden = false;
    S.lastChapter = s.ch || 0;
    renderStage(s); renderHud();
    if (window.JMSS_AUDIO && JMSS_AUDIO.ready()) JMSS_AUDIO.ambience(s.sound || 'hutan');
    if (window.JMSS_VOICE) JMSS_VOICE.stop();
    /* Save lama sebelum dubbing tidak tahu sumber antreannya: reply/hotspot
       lama lebih baik diam daripada memutar klip baris lain. */
    if (!d.queueSrc && (S.phase === 'reply' || S.phase === 'hotspotLines')) S.queueSrc = 'x';
    if (S.phase === 'choices' && (s.choices || []).length) {
      S.phase = 'lines'; S.queue = (s.lines || []).slice(); S.queueSrc = 'l';
      S.qIdx = Math.max(0, S.queue.length - 1); suaraDiamSekali = true; showLine(); showChoices(s);
    } else if (S.phase === 'hotspots') enterHotspots();
    else if (S.phase === 'puzzle' && s.puzzle && !S.puzzlesDone[s.id]) {
      S.queue = (s.lines || []).slice(); S.queueSrc = 'l'; S.qIdx = Math.max(0, S.queue.length - 1);
      S.phase = 'lines'; suaraDiamSekali = true; showLine(); openPuzzle(s.puzzle, s);
    } else {
      if (!S.queue || !S.queue.length) { S.queue = (s.lines || []).slice(); S.qIdx = 0; S.queueSrc = 'l'; S.phase = 'lines'; }
      S.qIdx = clamp(S.qIdx || 0, 0, Math.max(0, S.queue.length - 1));
      showLine();
    }
    return true;
  }
  function panelSave(modeSave) {
    var simpan = modeSave !== 'muat';
    var body = openSheet(simpan ? 'Simpan' : 'Muat', simpan ? 'Simpan perjalanan' : 'Lanjutkan dari slot', '');
    function gambar() {
      var html = '<p class="lead">Autosave berjalan tiap adegan. Enam slot ini milikmu — ' +
        'simpan sebelum keputusan yang tidak bisa ditarik.</p>';
      var auto = store('autosave'), ai = slotInfo(auto);
      html += '<button class="slot" type="button" id="slot-auto"' + (ai && !simpan ? '' : ' disabled') + '>' +
        '<span class="sn">A</span><span class="si"><b>' + (ai ? esc(ai.judul) : 'Autosave kosong') + '</b>' +
        '<span>Autosave' + (ai ? ' · ' + esc(ai.sub) : '') + '</span></span></button>';
      for (var i = 1; i <= 6; i++) {
        var d = store('slot' + i), inf = slotInfo(d);
        html += '<button class="slot" type="button" data-slot="' + i + '"' + (!simpan && !inf ? ' disabled' : '') + '>' +
          '<span class="sn">' + i + '</span><span class="si"><b>' + (inf ? esc(inf.judul) : 'Slot kosong') + '</b>' +
          '<span>' + (inf ? esc(inf.sub) : 'Belum ada pendakian di sini') + '</span></span></button>';
      }
      html += '<div class="btn-row"><button class="btn ghost" type="button" id="sv-ekspor">Ekspor JSON</button>' +
        '<button class="btn ghost" type="button" id="sv-impor">Impor JSON</button>' +
        '<button class="btn ghost" type="button" id="sv-ganti">' + (simpan ? 'Muat slot' : 'Simpan slot') + '</button></div>' +
        '<div id="sv-area"></div>';
      body.innerHTML = html;
      if ($('slot-auto')) $('slot-auto').onclick = function () { closeSheet(); muatState(store('autosave')); };
      Array.prototype.forEach.call(body.querySelectorAll('[data-slot]'), function (b) {
        b.onclick = function () {
          var n = b.dataset.slot;
          if (simpan) {
            if (!S.sceneId) return toast('Belum ada perjalanan untuk disimpan.');
            store('slot' + n, snapshot());
            toast('Tersimpan di slot ' + n + '.'); gambar();
          } else { closeSheet(); muatState(store('slot' + n)); }
        };
      });
      $('sv-ganti').onclick = function () { panelSave(simpan ? 'muat' : 'simpan'); };
      $('sv-ekspor').onclick = function () {
        var data = JSON.stringify({ game: 'jangan-mendaki-setelah-senja', v: 1, state: snapshot(), profile: PROFILE });
        $('sv-area').innerHTML = '<div class="field"><label>Salin atau unduh simpananmu</label>' +
          '<textarea id="sv-teks" readonly></textarea></div>' +
          '<div class="btn-row"><button class="btn" type="button" id="sv-unduh">Unduh berkas</button></div>';
        $('sv-teks').value = data; $('sv-teks').select();
        $('sv-unduh').onclick = function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
          a.download = 'jangan-mendaki-setelah-senja-save.json'; a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        };
      };
      $('sv-impor').onclick = function () {
        $('sv-area').innerHTML = '<div class="field"><label>Tempel JSON simpanan</label>' +
          '<textarea id="sv-teks" placeholder="{&quot;game&quot;:&quot;jangan-mendaki-setelah-senja&quot;…}"></textarea></div>' +
          '<div class="field"><label>Atau pilih berkas</label><input type="file" id="sv-berkas" accept="application/json,.json"></div>' +
          '<div class="btn-row"><button class="btn solid" type="button" id="sv-muat">Impor dan lanjutkan</button></div>';
        $('sv-berkas').onchange = function (e) {
          var f = e.target.files[0]; if (!f) return;
          f.text().then(function (t) { $('sv-teks').value = t; });
        };
        $('sv-muat').onclick = function () {
          try {
            var d = JSON.parse($('sv-teks').value);
            var st = d.state || d;
            if (d.profile) { PROFILE = Object.assign(PROFILE, d.profile); saveProfile(); }
            closeSheet();
            if (muatState(st)) toast('Simpanan dimuat. Kalian masih enam.');
          } catch (e) { toast('JSON-nya tidak terbaca. Periksa lagi salinannya.'); }
        };
      };
    }
    gambar();
  }

  function panelPengaturan() {
    var body = openSheet('Pengaturan', 'Atur pendakian', '');
    body.innerHTML =
      '<div class="field"><label>Ukuran teks · <span id="set-ukuran-n">' + SET.ukuran + '</span>px</label>' +
      '<input type="range" id="set-ukuran" min="15" max="24" step="1" value="' + SET.ukuran + '"></div>' +
      '<div class="field"><label>Kecepatan teks</label><div class="seg" id="set-cepat">' +
      [['Pelan', 38], ['Normal', 22], ['Cepat', 10], ['Langsung', 0]].map(function (p) {
        return '<button type="button" data-v="' + p[1] + '" class="' + (SET.kecepatan === p[1] ? 'on' : '') + '">' + p[0] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="field"><label>Volume suara · <span id="set-vol-n">' + Math.round(SET.volume * 100) + '</span>%</label>' +
      '<input type="range" id="set-vol" min="0" max="100" step="5" value="' + Math.round(SET.volume * 100) + '"></div>' +
      '<div class="field"><label>Suara</label><div class="seg" id="set-bisu">' +
      '<button type="button" data-v="0" class="' + (!SET.bisu ? 'on' : '') + '">Hidup</button>' +
      '<button type="button" data-v="1" class="' + (SET.bisu ? 'on' : '') + '">Bisu</button></div></div>' +
      '<div class="field"><label>Volume dubbing · <span id="set-dub-n">' + Math.round(SET.volumeDubbing * 100) + '</span>%</label>' +
      '<input type="range" id="set-dub" min="0" max="100" step="5" value="' + Math.round(SET.volumeDubbing * 100) + '"></div>' +
      '<div class="field"><label>Dubbing dialog</label><div class="seg" id="set-dubbisu">' +
      '<button type="button" data-v="0" class="' + (!SET.dubbingBisu ? 'on' : '') + '">Hidup</button>' +
      '<button type="button" data-v="1" class="' + (SET.dubbingBisu ? 'on' : '') + '">Bisu</button></div>' +
      '<p class="lead" style="margin-top:8px">Semua tokoh bersuara beda. Narasi dan suaramu sendiri ' +
      'sengaja diam — yang naik gunung itu kamu. Teks selalu tampil.</p></div>' +
      '<div class="field"><label>Subtitle suara</label><div class="seg" id="set-sub">' +
      '<button type="button" data-v="1" class="' + (SET.subtitle ? 'on' : '') + '">Tampilkan</button>' +
      '<button type="button" data-v="0" class="' + (!SET.subtitle ? 'on' : '') + '">Sembunyikan</button></div>' +
      '<p class="lead" style="margin-top:8px">Ranting patah, napas, bisikan, dan peluit dituliskan di layar — ' +
      'penting kalau kamu main tanpa suara, atau memang tidak mendengar.</p></div>' +
      '<div class="field"><label>Gerakan</label><div class="seg" id="set-gerak">' +
      '<button type="button" data-v="1" class="' + (SET.gerak ? 'on' : '') + '">Penuh</button>' +
      '<button type="button" data-v="0" class="' + (!SET.gerak ? 'on' : '') + '">Dikurangi</button></div>' +
      '<p class="lead" style="margin-top:8px">Mematikan hujan, kabut bergerak, zoom latar, dan typewriter.</p></div>' +
      '<div class="clue">Headphone disarankan. Suaranya punya arah dan jarak — dan di game ini, ' +
      'dari mana suara datang sering lebih penting daripada suaranya.</div>';
    $('set-ukuran').oninput = function (e) {
      SET.ukuran = Number(e.target.value); $('set-ukuran-n').textContent = SET.ukuran; saveSettings();
    };
    $('set-vol').oninput = function (e) {
      SET.volume = Number(e.target.value) / 100; $('set-vol-n').textContent = e.target.value; saveSettings();
    };
    $('set-dub').oninput = function (e) {
      SET.volumeDubbing = Number(e.target.value) / 100; $('set-dub-n').textContent = e.target.value; saveSettings();
    };
    function seg(id, fn) {
      Array.prototype.forEach.call($(id).children, function (b) {
        b.onclick = function () {
          Array.prototype.forEach.call($(id).children, function (c) { c.classList.remove('on'); });
          b.classList.add('on'); fn(b.dataset.v); saveSettings();
        };
      });
    }
    seg('set-cepat', function (v) { SET.kecepatan = Number(v); });
    seg('set-bisu', function (v) { SET.bisu = v === '1'; });
    seg('set-dubbisu', function (v) { SET.dubbingBisu = v === '1'; });
    seg('set-sub', function (v) { SET.subtitle = v === '1'; if (!SET.subtitle) $('subtitle').hidden = true; });
    seg('set-gerak', function (v) { SET.gerak = v === '1'; if (scene()) renderStage(scene()); });
  }
  function panelMenu() {
    var body = openSheet('Menu', 'Berhenti sebentar', '');
    body.innerHTML = '<p class="lead">' + esc(kondisiTeks()) + '</p><div class="menu" style="max-width:none">' +
      [['status', 'Status kelompok'], ['tas', 'Tas'], ['log', 'Catatan perjalanan'],
       ['simpan', 'Simpan / muat'], ['atur', 'Pengaturan'], ['judul', 'Kembali ke layar judul']]
      .map(function (p) { return '<button type="button" data-m="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div>';
    Array.prototype.forEach.call(body.querySelectorAll('[data-m]'), function (b) {
      b.onclick = function () {
        var m = b.dataset.m;
        if (m === 'status') panelStatus(); else if (m === 'tas') panelTas();
        else if (m === 'log') panelBacklog(); else if (m === 'simpan') panelSave('simpan');
        else if (m === 'atur') panelPengaturan();
        else { closeSheet(); autosave(); titleScreen(); }
      };
    });
  }

  /* ================= layar ================= */
  function page(kicker, title, lead, isi) {
    $('overlay').innerHTML = '<div class="screen page"><div class="page-inner">' +
      '<button class="back-btn" type="button" id="pg-back">← Layar judul</button>' +
      '<div class="kicker">' + esc(kicker) + '</div><h2>' + esc(title) + '</h2>' +
      (lead ? '<p class="lead">' + lead + '</p>' : '') + '<div id="pg-isi">' + (isi || '') + '</div></div></div>';
    $('pg-back').onclick = titleScreen;
    return $('pg-isi');
  }
  function titleScreen() {
    mode = 'title'; stopAuto(); stopSkip(); stopRain(); if (window.JMSS_VOICE) JMSS_VOICE.stop();
    $('hud').hidden = true; $('dialog').hidden = true; $('choices').hidden = true;
    $('hotspots').innerHTML = ''; $('chars').innerHTML = ''; $('chars').dataset.key = '';
    $('cg-layer').hidden = true; $('fog').hidden = false; $('flashlight').hidden = true;
    $('grade').className = 't-senja';
    /* assets/ui/title.jpg kalau ada, kalau tidak camp-senja, kalau tidak gradien. */
    probe('assets/ui/title.jpg', function (ok) {
      $('bg').dataset.bg = '';
      setBg(ok ? 'title' : 'camp-senja');
    });
    var auto = slotInfo(store('autosave'));
    $('overlay').innerHTML =
      '<div class="screen title-screen"><div class="title-inner">' +
      '<div class="studio-line">Corinth Interactive</div>' +
      '<img class="game-logo" id="game-logo" src="assets/ui/logo.png" alt="JANGAN MENDAKI SETELAH SENJA" hidden>' +
      '<h1 class="game-title">Jangan Mendaki<br><em>Setelah Senja</em></h1>' +
      '<p class="tagline">Enam pendaki naik ke Gunung Wening. Di foto, mereka bertujuh.<br>' +
      '16 chapter · 6 puzzle · 4 ending · bisa dimainkan offline</p>' +
      '<nav class="menu">' +
      (auto ? '<button type="button" data-t="lanjut">Lanjutkan<small>' + esc(auto.judul) + '</small></button>' : '') +
      '<button type="button" data-t="baru">Pendakian baru</button>' +
      '<button type="button" data-t="chapter">Chapter<small>' + PROFILE.chapters.length + ' / 16 terbuka</small></button>' +
      '<button type="button" data-t="slot">Simpanan</button>' +
      '<button type="button" data-t="gallery">Gallery<small>' + PROFILE.cgs.length + ' / ' + CG_LIST.length + ' gambar</small></button>' +
      '<button type="button" data-t="ending">Ending<small>' + PROFILE.endings.length + ' / 4 ditemukan</small></button>' +
      '<button type="button" data-t="atur">Pengaturan</button>' +
      '<button type="button" data-t="kredit">Credits</button>' +
      '</nav>' +
      '<div class="title-foot">Gunung Wening dan Desa Kalireja adalah fiksi<br>' +
      'Karya Khalid Talal Muhammad Zain Al-Ghunaim · <a href="https://corinthinteractive.my.id/">corinthinteractive.my.id</a></div>' +
      '</div></div>';
    var logo = $('game-logo');
    logo.onload = function () { logo.hidden = false; logo.parentElement.classList.add('ada-logo'); };
    logo.onerror = function () { logo.remove(); };
    if (logo.complete && logo.naturalWidth) { logo.hidden = false; logo.parentElement.classList.add('ada-logo'); }
    Array.prototype.forEach.call($('overlay').querySelectorAll('[data-t]'), function (b) {
      b.onclick = function () {
        unlockAudio();
        var t = b.dataset.t;
        if (t === 'lanjut') { if (!muatState(store('autosave'))) titleScreen(); }
        else if (t === 'baru') layarNama();
        else if (t === 'chapter') layarChapter();
        else if (t === 'slot') panelSave('muat');
        else if (t === 'gallery') layarGallery();
        else if (t === 'ending') layarEnding();
        else if (t === 'atur') panelPengaturan();
        else if (t === 'kredit') layarCredits();
      };
    });
  }
  function layarNama() {
    var lama = (store('autosave') || {}).name || 'Nara';
    var body = openSheet('Pendakian baru', 'Siapa namamu?', '');
    body.innerHTML =
      '<p class="lead">Kamu editor video lepas, 25 tahun, orang yang biasanya menengahi. ' +
      'Di gunung ini nama bukan basa-basi: yang dijawab, yang disebut, dan yang dihitung — semuanya penting.</p>' +
      '<div class="field"><label>Nama panggilan</label>' +
      '<input type="text" id="nama-pemain" maxlength="24" autocomplete="off" value="' + esc(lama) + '"></div>' +
      '<div class="clue">Horror atmosferik untuk dewasa muda: kabut, orang hilang, dan suara yang ' +
      'meniru temanmu. Tanpa gore berlebihan, jumpscare hemat. Headphone disarankan, subtitle suara tersedia.</div>' +
      '<div class="btn-row"><button class="btn solid" type="button" id="mulai">Mulai mendaki</button>' +
      '<button class="btn ghost" type="button" id="batal">Batal</button></div>';
    $('batal').onclick = closeSheet;
    $('mulai').onclick = function () {
      var nama = $('nama-pemain') ? $('nama-pemain').value : lama;
      closeSheet(); start(nama);
    };
    var inp = $('nama-pemain');
    inp.onkeydown = function (e) { if (e.key === 'Enter') $('mulai').click(); };
  }
  function start(name, chapter) {
    unlockAudio();
    S = freshState(name || 'Nara');
    var s = chapter ? chapterStart(chapter) : firstScene();
    if (!s) { toast('Ceritanya belum termuat di versi ini.'); return false; }
    if (chapter && chapter > 1) {
      /* Lompat chapter untuk membaca ulang: bekal wajar, bukan keadaan sempurna. */
      S.stats.petunjuk = Math.round((chapter - 1) * 16);
      S.stats.stamina = clamp(88 - chapter * 2, 45, 88);
      S.stats.takut = clamp(10 + chapter * 3, 10, 62);
      S.items.baterai = 1; S.items.radio = 1; S.items.kamera = 1; S.items.peluit = 1;
      S.lastChapter = 0;
    }
    goto(s.id);
    return true;
  }
  function layarChapter() {
    var isi = page('Chapter', 'Jalur yang sudah dilewati',
      'Chapter terbuka sesudah kamu sampai di sana. Memulai dari tengah memberi bekal yang wajar, ' +
      'tapi pilihan-pilihan lamamu tidak ikut — ending terbaik tetap milik pendakian penuh.', '');
    isi.innerHTML = '<div class="grid chapters">' + Object.keys(CHAPTER_TITLES).map(function (n) {
      var ch = Number(n), ada = !!chapterStart(ch), buka = PROFILE.chapters.indexOf(ch) >= 0;
      var jml = SCENES.filter(function (s) { return s.ch === ch; }).length;
      return '<button class="card" type="button" data-ch="' + ch + '"' + (ada && buka ? '' : ' disabled') + '>' +
        '<div class="n">Chapter ' + ch + '</div><div class="t">' + esc(buka ? CHAPTER_TITLES[ch] : 'Belum sampai') + '</div>' +
        '<div class="d">' + (!ada ? 'Belum ada di versi ini' : buka ? jml + ' adegan' : 'Kabut masih menutupnya') + '</div></button>';
    }).join('') + '</div>';
    Array.prototype.forEach.call(isi.querySelectorAll('[data-ch]'), function (b) {
      b.onclick = function () {
        var ch = Number(b.dataset.ch);
        if (ch === 1) return layarNama();
        start((store('autosave') || {}).name || 'Nara', ch);
      };
    });
  }
  function layarGallery() {
    var isi = page('Gallery', 'Yang sempat terekam',
      'Kamera Natasya, kamera filmnya, dan hal-hal yang seharusnya tidak ikut terfoto. ' +
      PROFILE.cgs.length + ' dari ' + CG_LIST.length + ' terbuka.', '');
    isi.innerHTML = '<div class="grid gallery">' + CG_LIST.map(function (c) {
      var ada = PROFILE.cgs.indexOf(c[0]) >= 0;
      return '<button class="card cg-card" type="button" data-cg="' + c[0] + '"' + (ada ? '' : ' disabled') + '>' +
        '<div class="thumb"' + (ada ? ' style="background-image:url(\'assets/cg/' + c[0] + '.jpg\')"' : '') + '>' +
        (ada ? '' : '?') + '</div><div class="cap">' + esc(ada ? c[1] : 'Belum terekam') + '</div></button>';
    }).join('') + '</div>';
    Array.prototype.forEach.call(isi.querySelectorAll('[data-cg]'), function (b) {
      b.onclick = function () {
        var c = CG_LIST.filter(function (x) { return x[0] === b.dataset.cg; })[0];
        var body = openSheet('Gallery', c[1], '');
        body.innerHTML = '<div class="puzzle-stage" style="aspect-ratio:16/10;background:center/cover no-repeat;' +
          'background-image:url(\'assets/cg/' + c[0] + '.jpg\')"></div>' +
          '<p class="lead">Hitung lagi kalau mau. Semua orang juga melakukannya.</p>';
      };
    });
  }
  function layarEnding() {
    var isi = page('Ending tracker', 'Empat cara turun gunung',
      'Ending ditentukan oleh yang kalian buktikan, seberapa kalian saling percaya, siapa yang kalian ' +
      'ikuti, dan apakah kalian berani menolak yang ketujuh. Petunjuk dan puzzle bukan hiasan.', '');
    isi.innerHTML = '<div class="grid chapters">' + Object.keys(ENDINGS).map(function (k) {
      var e = ENDINGS[k], ada = PROFILE.endings.indexOf(k) >= 0;
      return '<div class="card ending-card' + (ada ? ' found' : '') + '">' +
        '<div class="n">' + esc(e.kind) + (ada ? ' · ditemukan' : '') + '</div>' +
        '<div class="t">' + esc(ada ? e.title : '— — —') + '</div>' +
        '<div class="d">' + esc(e.hint) + '</div></div>';
    }).join('') + '</div>' +
      (PROFILE.tamat ? '<p class="lead" style="margin-top:18px">Pendakian selesai: ' + PROFILE.tamat + ' kali.</p>' : '');
  }
  function layarCredits() {
    page('Credits', 'Jangan Mendaki Setelah Senja', '',
      '<div class="credits">' +
      '<div class="role">Studio</div><b>Corinth Interactive</b>' +
      '<div class="role">Sutradara</div><b>Khalid Talal Muhammad Zain Al-Ghunaim</b>' +
      '<div class="role">Penulis Utama</div><b>Khalid Talal Muhammad Zain Al-Ghunaim</b>' +
      '<div class="role">Desainer Game</div><b>Khalid Talal Muhammad Zain Al-Ghunaim</b>' +
      '<div class="role">Produser</div><b>Khalid Talal Muhammad Zain Al-Ghunaim</b>' +
      '<div class="role">Audio</div>Ambience dan efek suara prosedural orisinal, disintesis langsung ' +
      'di browser — kota, hutan, sungai, hujan, malam, radio, ranting, langkah, ritsleting, napas, ' +
      'bisikan, peluit, kamera, dan petir.' +
      '<div class="role">Aset</div>Atribusi aset berlisensi, bila ada, dicatat di <a href="ASSET_CREDITS.md">ASSET_CREDITS.md</a> ' +
      'bersama game ini dan tetap berlaku penuh.' +
      '<div class="role">Catatan</div>Gunung Wening, Desa Kalireja, dan pendakian tahun 1998 adalah fiksi. ' +
      'Kalau kamu mendaki sungguhan: daftar di basecamp, bawa air dan cahaya lebih, beri tahu orang ' +
      'rencanamu, dan turun sebelum cuaca memutuskan untukmu.' +
      '<div class="role">Kontak</div><a href="mailto:corinthinteractive@gmail.com">corinthinteractive@gmail.com</a>' +
      ' · <a href="https://corinthinteractive.my.id/">corinthinteractive.my.id</a>' +
      '</div>');
  }
  function endingScreen(key) {
    key = ENDINGS[key] ? key : evaluateEnding();
    var e = ENDINGS[key];
    unlock(PROFILE.endings, key);
    if (!S.tamatDihitung) { S.tamatDihitung = 1; PROFILE.tamat = (PROFILE.tamat || 0) + 1; saveProfile(); }
    unlock(PROFILE.cgs, e.cg);
    mode = 'ending'; stopAuto(); stopSkip(); if (window.JMSS_VOICE) JMSS_VOICE.stop();
    $('hud').hidden = true; $('dialog').hidden = true; $('choices').hidden = true;
    $('hotspots').innerHTML = ''; $('chars').innerHTML = ''; $('chars').dataset.key = '';
    var cg = $('cg-layer');
    probe('assets/cg/' + e.cg + '.jpg', function (ok) {
      cg.hidden = !ok;
      if (ok) cg.style.backgroundImage = "url('assets/cg/" + e.cg + ".jpg')";
    });
    if (window.JMSS_AUDIO && JMSS_AUDIO.ready())
      JMSS_AUDIO.ambience(key === 'baik' ? 'hutan' : key === 'ketujuh' ? 'kota' : 'kabut');
    $('overlay').innerHTML =
      '<div class="screen ending-screen"><div class="e-k">' + esc(e.kind) + '</div>' +
      '<h2>' + esc(e.title) + '</h2><p>' + esc(e.hint) + '</p>' +
      '<p style="font-size:13.5px;letter-spacing:.06em">Petunjuk terbukti ' + clueScore() +
      ' · kepercayaan ' + Math.round(S.stats.percaya) + ' · ending ditemukan ' +
      PROFILE.endings.length + ' / 4</p>' +
      '<nav class="menu"><button type="button" data-e="lagi">Mendaki lagi</button>' +
      '<button type="button" data-e="ending">Lihat ending lain</button>' +
      '<button type="button" data-e="gallery">Gallery</button>' +
      '<button type="button" data-e="judul">Layar judul</button></nav>' +
      '<div class="title-foot">Corinth Interactive · Khalid Talal Muhammad Zain Al-Ghunaim</div></div>';
    Array.prototype.forEach.call($('overlay').querySelectorAll('[data-e]'), function (b) {
      b.onclick = function () {
        var t = b.dataset.e;
        if (t === 'lagi') layarNama(); else if (t === 'ending') layarEnding();
        else if (t === 'gallery') layarGallery(); else titleScreen();
      };
    });
    autosave();
  }

  /* ================= masukan & boot ================= */
  var audioHidup = false;
  function unlockAudio() {
    if (!window.JMSS_AUDIO) return;
    if (JMSS_AUDIO.unlock() && !audioHidup) {
      audioHidup = true; saveSettings();
      var s = scene();
      JMSS_AUDIO.ambience(mode === 'main' && s ? (s.sound || 'hutan') : 'malam');
    }
  }
  document.addEventListener('pointerdown', unlockAudio, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
    else if (e.key === 'Escape') { if (!$('modal').hidden) closeSheet(); }
    else if (/^[1-4]$/.test(e.key) && !$('choices').hidden) choose(Number(e.key) - 1);
  });
  $('dialog').addEventListener('click', function (e) {
    if (e.target.closest('button')) return;
    advance();
  });
  $('stage').addEventListener('click', function (e) {
    if (mode !== 'main' || e.target.closest('button')) return;
    advance();
  });
  $('hud-menu').onclick = panelMenu;
  Array.prototype.forEach.call(document.querySelectorAll('[data-act]'), function (b) {
    b.onclick = function (e) {
      e.stopPropagation(); unlockAudio();
      var a = b.dataset.act;
      if (a === 'status') panelStatus(); else if (a === 'tas') panelTas();
      else if (a === 'backlog') panelBacklog(); else if (a === 'auto') toggleAuto();
      else if (a === 'skip') toggleSkip(); else if (a === 'simpan') panelSave('simpan');
      else if (a === 'pengaturan') panelPengaturan();
    };
  });
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline tetap jalan dari cache HTTP */ });
    });
  }

  /* Hook QA — kontrak di SPEC, ditambah pembantu yang tidak mengubah game. */
  window.JMSS_TEST = {
    get state() { return S; },
    set state(v) { S = v; },
    get scenes() { return SCENES; },
    goto: goto, choose: choose, applyChoice: applyChoice,
    evaluateEnding: evaluateEnding, ending: evaluateEnding,
    start: start, scene: scene, clueScore: clueScore, survivalScore: survivalScore,
    advance: advance, finishScene: finishScene, runEnding: runEnding,
    pakaiItem: pakaiItem, openPuzzle: openPuzzle, endings: ENDINGS,
    profile: function () { return PROFILE; }, freshState: freshState,
    voice: function () { return window.JMSS_VOICE ? JMSS_VOICE.state() : null; },
    settings: function () { return SET; }, saveSettings: saveSettings, muatState: muatState
  };

  saveSettings();
  titleScreen();
  if (!SCENES.length) console.warn('[JMSS] belum ada cerita termuat (src/story-*.js).');
})();
