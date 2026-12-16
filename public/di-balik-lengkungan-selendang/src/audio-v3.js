'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — audio v3, perluasan WebAudio orisinal.
   Dimuat SESUDAH src/audio-v2.js: berkas ini tidak mengganti apa pun,
   melainkan membungkus dan memperluas window.SelendangAudio yang sudah ada.
   Musik suasana v2 tetap dimainkan v2 persis seperti sebelumnya; v3
   menambahkan (1) ambience lokasi yang hidup — hujan, pasar, sanggar,
   sekolah, Ancol, rumah, taman, panggung, transportasi, perpustakaan,
   kantin, pemulihan — berupa lapisan desis tersaring plus kejadian kecil
   yang datang jarang-jarang (burung, ketukan hitungan, kantong pasar,
   kendaraan lewat, halaman buku); (2) lapisan cuaca terpisah di atas
   lokasi (gerimis / hujan / hujan-deras / mendung); (3) volume ambience
   sendiri; (4) SFX interaksi, hotspot, quest, janji, dan mini game baru.
   Semuanya sintesis sendiri: tidak ada berkas audio, tidak ada rekaman,
   tidak ada request eksternal, tidak ada suara orang.

   Aturan main (sama ketatnya dengan v2):
   - TIDAK ADA AUTOPLAY. AudioContext v3 tidak dibuat sebelum init()
     dipanggil dari gestur pemain. setAmbience/setWeather/setLocation/
     setVolumes sebelum itu hanya mengingat pilihan dan aman dipanggil;
     sfx() sebelum itu diam dan mengembalikan false.
   - Pindah lokasi/cuaca = crossfade halus, maksimal dua adegan per
     lapisan (yang masuk + yang sedang meredup). Node adegan yang selesai
     meredup dihentikan dan diputus; node sekali-pakai diputus di onended.
   - Kejadian ambience yang terlewat saat tab tidak aktif dilewati, tidak
     ditumpuk. Volume dijepit, master lewat kompresor, mute v2 berlaku
     untuk v3 juga.
   - cleanup() menghentikan timer dan semua node v3, menghentikan musik
     v2, dan menutup AudioContext v3; init() sesudahnya mulai bersih.

   API (di atas API v2 yang tidak berubah):
     init()                          kini juga menyalakan v3 (gestur saja)
     setAmbience(nama|null, opts?)   adegan lokasi; nama boleh id adegan,
                                     id lokasi SPEC-V3 ('halte', 'kelas-sd'),
                                     atau id latar ('bg-pasar-pagi').
                                     opts: {waktu:'pagi|siang|sore|malam',
                                     intensitas:0..1.4, fade:detik}
     getAmbience() / isAmbiencePlaying()
     setWeather(cuaca|null, opts?)   'cerah'|'mendung'|'gerimis'|'hujan'|
                                     'hujan-deras' (alias Indonesia diterima)
     getWeather()
     setLocation(id, opts?)          satu panggilan untuk peta: suasana musik
                                     v2 + ambience lokasi (+ cuaca bila
                                     opts.cuaca diberikan). opts.musik:false
                                     untuk ambience saja; opts.waktu:'malam'
                                     menggelapkan musik luar ruang dan
                                     mengganti burung jadi jangkrik.
     getLocation() / ambienceForLocation(id) / moodForLocation(id)
     stopAmbience(fade?)             lokasi + cuaca; setAmbience(null)
                                     hanya lokasi, setWeather(null) cuaca
     setVolumes({music,sfx,ambience,mute})   'ambience' (alias 'ambiens')
                                     terpisah dari musik/efek; getVolumes()
                                     kini ikut mengembalikan ambience
     setAmbienceVolume(0..1)
     sfx(nama, opts?)                nama v2 tetap jalan; nama v3 di bawah.
                                     opts {tingkat:0..8} (atau angka) menaikkan
                                     nada untuk kombo/skor/alat-musik
     cleanup() / destroy()
     ambienceNames, weatherNames, locationNames, sfxNames (v2+v3), audioV3 */
(function () {
  var api = window.SelendangAudio;
  if (api && api.audioV3) return; // dimuat dua kali: jangan bungkus dua kali
  if (!api) {
    /* v2 tidak dimuat: alas diam supaya v3 tetap aman dipanggil. Musik
       suasana tidak akan bunyi, tetapi ambience dan SFX v3 tetap jalan. */
    var alas = { music: 0.7, sfx: 0.9, mute: false }, alasMood = 'judul';
    api = window.SelendangAudio = {
      init: function () { return false; },
      setMood: function (n) { alasMood = n; return true; },
      setScene: function (n) { alasMood = n; return true; },
      getMood: function () { return alasMood; },
      moodForBg: function () { return 'tenang'; },
      setMoodForBg: function () { return true; },
      stopMusic: function () {}, startMusic: function () { return false; },
      isReady: function () { return false; },
      isPlaying: function () { return false; },
      setVolumes: function (v) {
        if (!v) return;
        if (typeof v.music === 'number') alas.music = v.music;
        if (typeof v.sfx === 'number') alas.sfx = v.sfx;
        if (typeof v.mute === 'boolean') alas.mute = v.mute;
      },
      getVolumes: function () { return { music: alas.music, sfx: alas.sfx, mute: alas.mute }; },
      setMute: function (m) { alas.mute = !!m; return alas.mute; },
      note: function () {}, sfx: function () { return false; },
      suasana: [], sfxNames: []
    };
  }
  var base = {
    init: api.init, setVolumes: api.setVolumes, getVolumes: api.getVolumes,
    setMute: api.setMute, sfx: api.sfx
  };

  var ctx = null, master = null, ambGain = null, sfxGain = null;
  var started = false, scheduler = null, cachedNoise = null;
  var ambienceVol = 0.65;
  var slots = { lokasi: [], cuaca: [] };       // maks 2 adegan per lapisan
  var desired = { lokasi: null, cuaca: null }; // pilihan, juga sebelum init
  var desiredIntensitas = 1, waktuKini = null, lokasiKini = null;
  var lastSfxAt = {};

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function now() { return ctx ? ctx.currentTime : 0; }
  function angka(v, bawaan) { return (typeof v === 'number' && isFinite(v)) ? v : bawaan; }
  var BASE = 261.63; // C4, sama dengan v2 supaya SFX menyatu dengan musik
  function freqSemi(semi) { return BASE * Math.pow(2, semi / 12); }

  /* ---------------- adegan ambience ----------------
     lap(): lapisan desis tersaring yang menyala terus (hujan, gumam pasar,
     dengung jalan, kipas). ev(): kejadian kecil jarang, jarak acak antara
     min..maks detik. Level sengaja rendah: ambience duduk di bawah musik
     dan dialog, bukan bersaing dengannya. */
  function lap(type, f, q, gain, hp, lfoRate, lfoDepth) {
    return { type: type, f: f, q: q, gain: gain, hp: hp || 0,
             lfoRate: lfoRate || 0, lfoDepth: lfoDepth || 0 };
  }
  function ev(kind, min, maks, vel) { return { kind: kind, min: min, maks: maks, vel: vel }; }

  var SCENES = {
    hujan: {
      lapisan: [lap('lowpass', 950, 0.4, 0.05, 280), lap('bandpass', 2400, 0.4, 0.012)],
      kejadian: [ev('tetes', 1.5, 4, 0.03)]
    },
    pasar: { // gumam orang tanpa suara orang, kantong, koin, langkah
      lapisan: [lap('bandpass', 520, 0.45, 0.03, 0, 0.07, 0.01), lap('lowpass', 220, 0.5, 0.012)],
      kejadian: [ev('murmur', 3, 7, 0.035), ev('kantong', 5, 11, 0.05),
                 ev('koin-jauh', 7, 15, 0.04), ev('langkah', 4, 9, 0.03),
                 ev('kendaraan', 18, 35, 0.03)]
    },
    sanggar: { // ruang latihan: kipas pelan, hitungan kayu, selendang, gambang jauh
      lapisan: [lap('lowpass', 260, 0.5, 0.01), lap('bandpass', 340, 0.8, 0.007, 0, 0.11, 0.003)],
      kejadian: [ev('ketukan-hitung', 7, 14, 0.05), ev('selendang', 5, 10, 0.035),
                 ev('gambang-jauh', 12, 24, 0.035), ev('langkah', 6, 12, 0.025)]
    },
    sekolah: {
      lapisan: [lap('bandpass', 720, 0.45, 0.02, 0, 0.06, 0.007), lap('lowpass', 300, 0.5, 0.008)],
      kejadian: [ev('anak-jauh', 3, 8, 0.03), ev('burung', 6, 14, 0.025),
                 ev('langkah', 5, 10, 0.028), ev('lonceng-jauh', 35, 70, 0.04)]
    },
    ancol: { // air datang dan pergi, camar jauh, angin
      lapisan: [lap('lowpass', 480, 0.3, 0.035, 0, 0.085, 0.02),
                lap('bandpass', 1200, 0.4, 0.006, 0, 0.085, 0.004)],
      kejadian: [ev('camar', 8, 18, 0.022), ev('daun', 6, 12, 0.03),
                 ev('murmur', 10, 20, 0.02)]
    },
    rumah: { // kipas, jam dinding, bunyi dapur yang jauh dan hangat
      lapisan: [lap('lowpass', 240, 0.5, 0.009), lap('bandpass', 320, 0.8, 0.006, 0, 0.09, 0.0025)],
      kejadian: [ev('jam', 6, 12, 0.02), ev('piring', 14, 30, 0.025),
                 ev('halaman', 18, 36, 0.03)]
    },
    taman: {
      lapisan: [lap('lowpass', 600, 0.4, 0.012, 0, 0.05, 0.005)],
      kejadian: [ev('burung', 3, 8, 0.03), ev('daun', 5, 11, 0.035),
                 ev('langkah', 10, 20, 0.022), ev('jangkrik', 4, 9, 0.012)]
    },
    panggung: { // gumam penonton, kain, alat disiapkan, tepuk sangat jarang
      lapisan: [lap('bandpass', 480, 0.45, 0.026, 0, 0.05, 0.008), lap('lowpass', 200, 0.5, 0.01)],
      kejadian: [ev('murmur', 3, 7, 0.032), ev('selendang', 8, 16, 0.03),
                 ev('gambang-jauh', 14, 28, 0.03), ev('tepuk-lembut', 20, 45, 0.04)]
    },
    transportasi: { // dengung jalan, kendaraan lewat, langkah di halte
      lapisan: [lap('lowpass', 180, 0.5, 0.035), lap('bandpass', 420, 0.5, 0.012, 0, 0.08, 0.005)],
      kejadian: [ev('kendaraan', 4, 9, 0.06), ev('langkah', 6, 13, 0.03),
                 ev('murmur', 8, 16, 0.022), ev('lonceng-jauh', 20, 40, 0.03)]
    },
    perpustakaan: {
      lapisan: [lap('lowpass', 240, 0.5, 0.008)],
      kejadian: [ev('halaman', 5, 11, 0.04), ev('langkah', 12, 24, 0.018),
                 ev('jam', 10, 20, 0.015)]
    },
    kantin: {
      lapisan: [lap('bandpass', 620, 0.45, 0.028, 0, 0.07, 0.009), lap('lowpass', 260, 0.5, 0.01)],
      kejadian: [ev('piring', 3, 7, 0.04), ev('anak-jauh', 3, 7, 0.032),
                 ev('koin-jauh', 8, 16, 0.035), ev('kantong', 7, 14, 0.04)]
    },
    pemulihan: { // sepi yang hangat: angin jendela, burung jauh, bukan hukuman
      lapisan: [lap('lowpass', 300, 0.4, 0.008, 0, 0.04, 0.003)],
      kejadian: [ev('burung', 10, 22, 0.02), ev('daun', 8, 16, 0.025),
                 ev('tetes', 12, 26, 0.018)]
    }
  };
  /* Cuaca = lapisan kedua di atas lokasi, jadi hujan di pasar tetap pasar. */
  var WEATHER = {
    mendung: { lapisan: [lap('lowpass', 520, 0.4, 0.014, 0, 0.06, 0.007)],
               kejadian: [ev('daun', 6, 13, 0.035)] },
    gerimis: { lapisan: [lap('lowpass', 1100, 0.4, 0.02, 340), lap('bandpass', 2800, 0.4, 0.006)],
               kejadian: [ev('tetes', 2, 5, 0.028)] },
    hujan: SCENES.hujan,
    'hujan-deras': { // lebih rapat, guntur jauh sangat pelan dan jarang
      lapisan: [lap('lowpass', 850, 0.4, 0.075, 240), lap('bandpass', 2200, 0.4, 0.02)],
      kejadian: [ev('tetes', 1, 3, 0.032), ev('petir-jauh', 25, 60, 0.05)]
    }
  };
  var WEATHER_ALIAS = {
    cerah: null, panas: null, terang: null, tidak: null, '': null,
    berawan: 'mendung', angin: 'mendung', 'hujan-ringan': 'gerimis',
    rintik: 'gerimis', 'hujan-lebat': 'hujan-deras', deras: 'hujan-deras',
    badai: 'hujan-deras'
  };

  /* Lokasi SPEC-V3 -> [ambience, suasana musik v2, intensitas ambience].
     Ruang di dalam bangunan memakai adegan yang sama lebih pelan, bukan
     adegan baru yang bunyinya toh sama. */
  var LOCATIONS = {
    kamar: ['rumah', 'rumah', 0.65], dapur: ['rumah', 'rumah', 0.9],
    'ruang-keluarga': ['rumah', 'rumah', 0.8], rumah: ['rumah', 'rumah', 0.85],
    teras: ['taman', 'rumah', 0.7], jalan: ['transportasi', 'tenang', 0.9],
    sd: ['sekolah', 'sekolah', 1], 'kelas-sd': ['sekolah', 'sekolah', 0.7],
    smp: ['sekolah', 'sekolah', 1], 'kelas-smp': ['sekolah', 'sekolah', 0.7],
    sekolah: ['sekolah', 'sekolah', 0.9], kelas: ['sekolah', 'sekolah', 0.7],
    perpustakaan: ['perpustakaan', 'tenang', 0.85],
    kantin: ['kantin', 'sekolah', 1], warung: ['pasar', 'tenang', 0.55],
    pasar: ['pasar', 'tenang', 1], sanggar: ['sanggar', 'sanggar', 1],
    'ruang-ganti': ['sanggar', 'sanggar', 0.65], taman: ['taman', 'tenang', 1],
    halte: ['transportasi', 'tenang', 0.85],
    transportasi: ['transportasi', 'tenang', 1],
    panggung: ['panggung', 'panggung', 1],
    'belakang-panggung': ['panggung', 'panggung', 0.7],
    'panggung-kecil': ['panggung', 'panggung', 0.8],
    ancol: ['ancol', 'ancol', 1], pemulihan: ['pemulihan', 'pemulihan', 1],
    klinik: ['pemulihan', 'pemulihan', 0.8], walkot: ['panggung', 'panggung', 1],
    hujan: ['hujan', 'hujan', 1], judul: [null, 'judul', 1]
  };
  /* Id latar bebas ('bg-sanggar-utama-sore') tetap ketemu. Yang khusus dulu. */
  var LOC_RULES = [
    [/belakang-panggung/, 'belakang-panggung'], [/ruang-ganti/, 'ruang-ganti'],
    [/ruang-keluarga/, 'ruang-keluarga'], [/perpustakaan/, 'perpustakaan'],
    [/pemulihan|klinik|cedera/, 'pemulihan'], [/ancol|pantai|laut/, 'ancol'],
    [/walkot/, 'walkot'], [/panggung|lomba|festival|aula/, 'panggung'],
    [/sanggar|latihan/, 'sanggar'], [/kantin/, 'kantin'],
    [/kelas/, 'kelas'], [/sekolah|(^|-)sd($|-)|(^|-)smp($|-)/, 'sekolah'],
    [/pasar/, 'pasar'], [/warung/, 'warung'], [/halte/, 'halte'],
    [/transportasi|angkutan|kendaraan|jalan/, 'jalan'],
    [/taman|halaman/, 'taman'], [/teras/, 'teras'], [/dapur/, 'dapur'],
    [/kamar/, 'kamar'], [/rumah/, 'rumah'], [/hujan/, 'hujan'],
    [/judul|title|menu/, 'judul']
  ];
  function normalId(x) {
    return String(x == null ? '' : x).toLowerCase().trim()
      .replace(/[\s_]+/g, '-').replace(/^bg-/, '').replace(/\.(webp|png|jpg)$/, '');
  }
  /* Pisahkan akhiran waktu latar: 'pasar-pagi' -> pasar + pagi. */
  function pisahWaktu(id) {
    var m = /^(.*)-(pagi|siang|sore|malam)$/.exec(id);
    return m ? { id: m[1], waktu: m[2] } : { id: id, waktu: null };
  }
  function resolveLocation(x) {
    var p = pisahWaktu(normalId(x));
    if (LOCATIONS[p.id]) return { id: p.id, waktu: p.waktu };
    for (var i = 0; i < LOC_RULES.length; i++) {
      if (LOC_RULES[i][0].test(p.id)) return { id: LOC_RULES[i][1], waktu: p.waktu };
    }
    return null;
  }

  /* ---------------- konteks & bus v3 ---------------- */
  function noiseBuffer() {
    if (cachedNoise) return cachedNoise;
    var len = Math.floor(ctx.sampleRate * 2);
    cachedNoise = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = cachedNoise.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return cachedNoise;
  }
  function ensureCtx() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 18; comp.ratio.value = 6;
    comp.attack.value = 0.004; comp.release.value = 0.24;
    master = ctx.createGain(); master.gain.value = 0.9;
    master.connect(comp); comp.connect(ctx.destination);
    ambGain = ctx.createGain(); ambGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.connect(master);
    applyVolumes(true);
    return ctx;
  }
  function applyVolumes(instan) {
    if (!ctx) return;
    var v = base.getVolumes() || {}, t = now(), tc = instan ? 0.001 : 0.06;
    master.gain.setTargetAtTime(v.mute ? 0 : 0.9, t, tc);
    ambGain.gain.setTargetAtTime(clamp(ambienceVol, 0, 1) * 0.9, t, tc);
    sfxGain.gain.setTargetAtTime(clamp(angka(v.sfx, 0.9), 0, 1) * 0.9, t, tc);
  }
  function resume() {
    if (ctx && ctx.state === 'suspended') {
      var p = ctx.resume();
      if (p && p.catch) p.catch(function () {});
    }
  }
  function putus(node) { try { node.disconnect(); } catch (e) {} }
  function bersihkan(sumber, rantai) {
    var sisa = sumber.length;
    if (!sisa) { rantai.forEach(putus); return; }
    sumber.forEach(function (s) {
      s.onended = function () { putus(s); if (--sisa <= 0) rantai.forEach(putus); };
    });
  }
  function envelope(at, vel, serang, akhir, dest) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, vel), at + serang);
    g.gain.exponentialRampToValueAtTime(0.0001, akhir);
    g.connect(dest);
    return g;
  }

  /* ---------------- bunyi kecil sekali-pakai ---------------- */
  function desis(at, dur, type, f, q, vel, dest, fAkhir, serang) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuffer(); src.loop = true;
    var flt = ctx.createBiquadFilter(); flt.type = type; flt.Q.value = q;
    flt.frequency.setValueAtTime(f, at);
    if (fAkhir) flt.frequency.exponentialRampToValueAtTime(fAkhir, at + dur);
    var naik = clamp(angka(serang, Math.min(0.02, dur * 0.3)), 0.003, dur * 0.8);
    var g = envelope(at, vel, naik, at + dur, dest);
    src.connect(flt); flt.connect(g);
    src.start(at, Math.random() * 1.2); src.stop(at + dur + 0.04);
    bersihkan([src], [g, flt]);
  }
  function nada(f, at, vel, dest, dur, type, fAkhir, serang) {
    dur = dur || 0.6;
    var g = envelope(at, vel, angka(serang, 0.012), at + dur, dest);
    var o = ctx.createOscillator(); o.type = type || 'sine';
    o.frequency.setValueAtTime(f, at);
    if (fAkhir) o.frequency.exponentialRampToValueAtTime(fAkhir, at + dur * 0.85);
    o.connect(g); o.start(at); o.stop(at + dur + 0.05);
    bersihkan([o], [g]);
  }
  /* Bilah kayu yang sama keluarganya dengan gambang v2, lebih ringkas. */
  function gambang(f, at, vel, dest, dur) {
    dur = dur || 1.6;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vel, at + 0.007);
    g.gain.exponentialRampToValueAtTime(vel * 0.32, at + 0.32);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    g.connect(dest);
    var oscs = [], gains = [g];
    [[1, 1, 'sine', dur], [3.92, 0.16, 'sine', 0.4],
     [1, 0.22, 'triangle', dur * 0.7]].forEach(function (p) {
      if (f * p[0] > 12000) return;
      var o = ctx.createOscillator(); o.type = p[2]; o.frequency.value = f * p[0];
      var og = ctx.createGain();
      og.gain.setValueAtTime(p[1], at);
      og.gain.exponentialRampToValueAtTime(0.001, at + p[3]);
      o.connect(og); og.connect(g);
      oscs.push(o); gains.push(og);
      o.start(at); o.stop(at + p[3] + 0.05);
    });
    bersihkan(oscs, gains);
  }
  function kenong(f, at, vel, dest, dur) {
    dur = dur || 2.2;
    var g = envelope(at, vel, 0.01, at + dur, dest);
    var oscs = [], gains = [g];
    [[1, 1], [1.48, 0.42], [2.09, 0.3], [2.94, 0.12]].forEach(function (p) {
      if (f * p[0] > 12000) return;
      var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * p[0];
      var og = ctx.createGain(); og.gain.value = p[1];
      o.connect(og); og.connect(g);
      oscs.push(o); gains.push(og);
      o.start(at); o.stop(at + dur + 0.05);
    });
    bersihkan(oscs, gains);
  }
  /* Ketuk kayu/kulit/lantai: nada rendah yang jatuh cepat + sedikit desis. */
  function ketuk(at, vel, dest, f, dur) {
    f = f || 190; dur = dur || 0.12;
    var g = envelope(at, vel, 0.004, at + dur, dest);
    var o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(f, at);
    o.frequency.exponentialRampToValueAtTime(f * 0.62, at + dur * 0.8);
    o.connect(g); o.start(at); o.stop(at + dur + 0.04);
    bersihkan([o], [g]);
    desis(at, 0.035, 'bandpass', f * 7, 0.8, vel * 0.3, dest);
  }
  function kertas(at, vel, dest) {
    desis(at, 0.2, 'bandpass', 550, 0.6, vel, dest, 2100);
    desis(at + 0.13, 0.12, 'bandpass', 1900, 0.6, vel * 0.55, dest, 800);
  }

  /* Kejadian ambience. Semua pelan, tidak ada yang meniru suara orang:
     keramaian hanya gumam tersaring yang naik-turun. */
  var KEJADIAN = {
    burung: function (t, d, v) {
      var f = 2600 + Math.random() * 1200, n = 2 + Math.floor(Math.random() * 2);
      for (var i = 0; i < n; i++) nada(f, t + i * 0.16, v, d, 0.12, 'sine', f * 1.24, 0.02);
    },
    jangkrik: function (t, d, v) {
      for (var i = 0; i < 3; i++) nada(4300, t + i * 0.07, v, d, 0.05, 'sine', null, 0.008);
    },
    camar: function (t, d, v) {
      nada(1850, t, v, d, 0.28, 'sine', 1380, 0.05);
      nada(1720, t + 0.42, v * 0.8, d, 0.24, 'sine', 1300, 0.05);
    },
    daun: function (t, d, v) { desis(t, 1.6, 'bandpass', 900, 0.5, v, d, 1500, 0.6); },
    murmur: function (t, d, v) {
      desis(t, 1.8, 'bandpass', 480, 0.5, v, d, 560, 0.7);
      desis(t + 0.3, 1.3, 'bandpass', 740, 0.6, v * 0.5, d, 660, 0.5);
    },
    'anak-jauh': function (t, d, v) {
      desis(t, 1.5, 'bandpass', 760, 0.5, v, d, 880, 0.55);
      desis(t + 0.5, 0.9, 'bandpass', 1050, 0.7, v * 0.4, d, 940, 0.35);
    },
    langkah: function (t, d, v) {
      for (var i = 0; i < 3; i++) ketuk(t + i * 0.38, v, d, 105, 0.14);
    },
    'ketukan-hitung': function (t, d, v) { // hitungan latihan, empat ketuk kayu
      for (var i = 0; i < 4; i++) ketuk(t + i * 0.42, v * (i ? 0.8 : 1), d, 210, 0.1);
    },
    selendang: function (t, d, v) { desis(t, 0.75, 'bandpass', 1200, 0.5, v, d, 2500, 0.28); },
    'gambang-jauh': function (t, d, v) {
      var skala = [7, 9, 12, 14, 16], a = Math.floor(Math.random() * 3);
      [0, 1, 2].forEach(function (i) {
        gambang(freqSemi(skala[a + i] || 12), t + i * 0.34, v, d, 1.4);
      });
    },
    'lonceng-jauh': function (t, d, v) {
      kenong(freqSemi(19), t, v, d, 2.6); kenong(freqSemi(19), t + 0.7, v * 0.8, d, 2.6);
    },
    piring: function (t, d, v) {
      kenong(freqSemi(26), t, v, d, 0.5); ketuk(t + 0.09, v * 0.7, d, 320, 0.07);
    },
    'koin-jauh': function (t, d, v) {
      kenong(freqSemi(24), t, v, d, 0.7); kenong(freqSemi(31), t + 0.08, v * 0.7, d, 0.8);
    },
    kantong: function (t, d, v) {
      for (var i = 0; i < 3; i++) {
        desis(t + i * 0.11, 0.1, 'bandpass', 1400 + Math.random() * 1400, 0.6, v, d, 2600);
      }
    },
    jam: function (t, d, v) { ketuk(t, v, d, 900, 0.04); ketuk(t + 0.5, v * 0.85, d, 760, 0.04); },
    halaman: function (t, d, v) { kertas(t, v, d); },
    tetes: function (t, d, v) {
      var f = 1300 + Math.random() * 1100;
      nada(f, t, v, d, 0.16, 'sine', f * 0.72, 0.006);
    },
    kendaraan: function (t, d, v) { // lewat pelan: naik, lalu menjauh
      desis(t, 2.8, 'lowpass', 620, 0.5, v, d, 340, 1.15);
      desis(t + 0.4, 2.0, 'bandpass', 900, 0.4, v * 0.35, d, 600, 0.9);
    },
    'petir-jauh': function (t, d, v) { desis(t, 2.6, 'lowpass', 140, 0.5, v, d, 90, 0.45); },
    'tepuk-lembut': function (t, d, v) {
      for (var i = 0; i < 10; i++) {
        desis(t + Math.random() * 0.9, 0.09, 'bandpass',
          1400 + Math.random() * 1300, 0.9, v * (0.5 + Math.random() * 0.6), d);
      }
    }
  };

  /* ---------------- mesin adegan (dua lapisan, crossfade) ---------------- */
  function buatLapisan(def, dest, kumpul) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuffer(); src.loop = true;
    var flt = ctx.createBiquadFilter();
    flt.type = def.type; flt.frequency.value = def.f; flt.Q.value = def.q;
    var g = ctx.createGain(); g.gain.value = def.gain;
    if (def.hp) {
      var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = def.hp;
      src.connect(hp); hp.connect(flt); kumpul.nodes.push(hp);
    } else src.connect(flt);
    flt.connect(g); g.connect(dest);
    kumpul.sources.push(src); kumpul.nodes.push(flt, g);
    if (def.lfoRate) { // napas lapisan: ombak, gumam, angin — tidak pernah negatif
      var lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = def.lfoRate;
      var lfoG = ctx.createGain();
      lfoG.gain.value = Math.min(def.lfoDepth, def.gain * 0.75);
      lfo.connect(lfoG); lfoG.connect(g.gain);
      lfo.start(); kumpul.sources.push(lfo); kumpul.nodes.push(lfoG);
    }
    src.start(0, Math.random() * 1.5);
  }
  function jarakBerikut(e) { return e.min + Math.random() * (e.maks - e.min); }
  function startScene(slot, nama, def, intensitas, fade) {
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now());
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, intensitas), now() + fade);
    gain.connect(ambGain);
    var scene = {
      nama: nama, gain: gain, intensitas: intensitas, endAt: 0, mati: false,
      sources: [], nodes: [gain],
      kejadian: (def.kejadian || []).map(function (e) {
        return { def: e, nextAt: now() + 0.6 + Math.random() * Math.min(e.min, 4) };
      })
    };
    (def.lapisan || []).forEach(function (l) { buatLapisan(l, gain, scene); });
    slots[slot].push(scene);
    return scene;
  }
  function killScene(slot, scene) {
    if (scene.mati) return;
    scene.mati = true;
    scene.sources.forEach(function (s) { try { s.stop(); } catch (e) {} putus(s); });
    scene.nodes.forEach(putus);
    slots[slot] = slots[slot].filter(function (s) { return s !== scene; });
  }
  function fadeOutScene(scene, detik) {
    if (scene.mati || scene.endAt) return;
    var t = now(), p = scene.gain.gain;
    if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t);
    else { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); }
    p.linearRampToValueAtTime(0.0001, t + detik);
    scene.endAt = t + detik;
  }
  function currentScene(slot) {
    var s = slots[slot];
    for (var i = s.length - 1; i >= 0; i--) if (!s[i].endAt && !s[i].mati) return s[i];
    return null;
  }
  /* Satu pintu untuk kedua lapisan. nama null = lapisan itu hening. */
  function pindahSlot(slot, nama, def, intensitas, fade) {
    if (!ctx) return;
    var kini = currentScene(slot);
    if (kini && kini.nama === nama) {
      if (kini.intensitas !== intensitas) { // ruangan yang sama, lebih pelan/ramai
        kini.intensitas = intensitas;
        kini.gain.gain.setTargetAtTime(Math.max(0.0002, intensitas), now(), 0.4);
      }
      return;
    }
    slots[slot].slice().forEach(function (s) { fadeOutScene(s, fade); });
    if (!nama) return;
    while (slots[slot].length >= 2) killScene(slot, slots[slot][0]);
    startScene(slot, nama, def, intensitas, fade + 0.2);
  }
  function tickScheduler() {
    if (!ctx) return;
    var t = now();
    ['lokasi', 'cuaca'].forEach(function (slot) {
      slots[slot].slice().forEach(function (scene) {
        if (scene.endAt && t > scene.endAt + 0.15) { killScene(slot, scene); return; }
        if (scene.endAt) return; // yang sedang meredup tidak memulai kejadian baru
        scene.kejadian.forEach(function (k) {
          if (k.nextAt < t - 0.1) k.nextAt = t + jarakBerikut(k.def) * 0.5; // tab tidur: lewati
          if (k.nextAt > t + 0.25) return;
          var kind = k.def.kind, at = Math.max(k.nextAt, t + 0.02);
          k.nextAt = at + jarakBerikut(k.def);
          if (waktuKini === 'malam' && (kind === 'burung' || kind === 'camar')) kind = 'jangkrik';
          if (kind === 'jangkrik' && waktuKini !== 'malam' && waktuKini !== 'sore' &&
              k.def.kind === 'jangkrik') return;
          if (KEJADIAN[kind]) KEJADIAN[kind](at, scene.gain, k.def.vel);
        });
      });
    });
  }

  /* ---------------- SFX v3 ----------------
     g = geseran nada dari opts.tingkat (kombo yang naik terdengar naik).
     Gagal dan waktu habis tetap lembut; tidak ada bunyi hukuman. */
  var SFX = {
    /* interaksi & hotspot */
    hotspot: function (t) {
      gambang(freqSemi(16), t, 0.11, sfxGain, 1.1);
      gambang(freqSemi(21), t + 0.07, 0.08, sfxGain, 1.3);
    },
    'hotspot-baru': function (t) {
      [12, 16, 21].forEach(function (s, i) { gambang(freqSemi(s), t + i * 0.09, 0.1, sfxGain, 1.5); });
      kenong(freqSemi(24), t + 0.18, 0.05, sfxGain, 1.6);
    },
    langkah: function (t) { ketuk(t, 0.09, sfxGain, 105, 0.14); ketuk(t + 0.22, 0.075, sfxGain, 98, 0.14); },
    pintu: function (t) {
      ketuk(t, 0.1, sfxGain, 150, 0.1);
      desis(t + 0.05, 0.28, 'bandpass', 700, 0.6, 0.05, sfxGain, 1300, 0.08);
      ketuk(t + 0.34, 0.08, sfxGain, 130, 0.12);
    },
    sapa: function (t) {
      gambang(freqSemi(9), t, 0.11, sfxGain, 1.2);
      gambang(freqSemi(14), t + 0.11, 0.11, sfxGain, 1.4);
    },
    perpisahan: function (t) {
      gambang(freqSemi(14), t, 0.1, sfxGain, 1.2);
      gambang(freqSemi(9), t + 0.13, 0.1, sfxGain, 1.6);
    },
    item: function (t) {
      kenong(freqSemi(19), t, 0.08, sfxGain, 1.4);
      gambang(freqSemi(24), t + 0.08, 0.1, sfxGain, 1.4);
    },
    koleksi: function (t) {
      [12, 16, 19, 24].forEach(function (s, i) { gambang(freqSemi(s), t + i * 0.08, 0.11, sfxGain, 1.8); });
      kenong(freqSemi(12), t + 0.24, 0.07, sfxGain, 2.2);
    },
    kalender: function (t) { kertas(t, 0.08, sfxGain); gambang(freqSemi(12), t + 0.2, 0.09, sfxGain, 1.2); },
    'waktu-berjalan': function (t) {
      [0, 0.16, 0.32].forEach(function (d, i) { ketuk(t + d, 0.06, sfxGain, i % 2 ? 760 : 900, 0.05); });
      gambang(freqSemi(7), t + 0.42, 0.07, sfxGain, 1.2);
    },
    /* quest & janji */
    'quest-baru': function (t) {
      kertas(t, 0.06, sfxGain);
      [7, 12, 16].forEach(function (s, i) { gambang(freqSemi(s), t + 0.1 + i * 0.1, 0.12, sfxGain, 1.6); });
    },
    'quest-maju': function (t, g) {
      gambang(freqSemi(12 + g), t, 0.12, sfxGain, 1.2);
      gambang(freqSemi(16 + g), t + 0.09, 0.12, sfxGain, 1.4);
    },
    'quest-selesai': function (t) {
      [7, 12, 16, 19, 24].forEach(function (s, i) { gambang(freqSemi(s), t + i * 0.1, 0.13, sfxGain, 2.0); });
      kenong(freqSemi(0), t, 0.09, sfxGain, 3.0);
      kenong(freqSemi(12), t + 0.4, 0.07, sfxGain, 2.6);
    },
    'janji-dibuat': function (t) { // dua nada yang saling menjawab, lalu dicatat
      gambang(freqSemi(9), t, 0.12, sfxGain, 1.4);
      gambang(freqSemi(16), t + 0.16, 0.12, sfxGain, 1.6);
      kertas(t + 0.3, 0.05, sfxGain);
    },
    'janji-dekat': function (t) { // pengingat pelan, bukan alarm
      kenong(freqSemi(19), t, 0.07, sfxGain, 1.8);
      kenong(freqSemi(19), t + 0.34, 0.055, sfxGain, 1.8);
    },
    'janji-ditepati': function (t) {
      [9, 16, 21, 24].forEach(function (s, i) { gambang(freqSemi(s), t + i * 0.11, 0.12, sfxGain, 2.0); });
      kenong(freqSemi(12), t + 0.33, 0.08, sfxGain, 2.8);
    },
    /* mini game baru */
    masak: function (t) { // desis wajan + sutil menyentuh tepi
      desis(t, 0.55, 'highpass', 3200, 0.5, 0.06, sfxGain, null, 0.06);
      ketuk(t + 0.18, 0.07, sfxGain, 420, 0.07);
      kenong(freqSemi(22), t + 0.3, 0.045, sfxGain, 0.6);
    },
    jahit: function (t) { // jarum menembus kain, benang ditarik
      ketuk(t, 0.06, sfxGain, 1100, 0.04);
      desis(t + 0.05, 0.22, 'bandpass', 1800, 0.6, 0.045, sfxGain, 900, 0.05);
      ketuk(t + 0.3, 0.05, sfxGain, 980, 0.04);
    },
    sanggul: function (t) { // sisir, lalu tusuk konde terpasang
      desis(t, 0.35, 'bandpass', 2400, 0.5, 0.05, sfxGain, 1500, 0.1);
      kenong(freqSemi(24), t + 0.38, 0.06, sfxGain, 1.2);
    },
    batik: function (t) { // canting: tetes malam hangat yang pelan
      [0, 0.17, 0.34].forEach(function (d, i) {
        nada(900 + i * 160, t + d, 0.07, sfxGain, 0.18, 'sine', 640 + i * 120, 0.008);
      });
      gambang(freqSemi(12), t + 0.42, 0.07, sfxGain, 1.2);
    },
    'tas-tampil': function (t) { // resleting, lalu tas ditutup rapi
      desis(t, 0.32, 'bandpass', 2600, 1.2, 0.07, sfxGain, 3400, 0.04);
      ketuk(t + 0.36, 0.09, sfxGain, 160, 0.1);
      gambang(freqSemi(16), t + 0.42, 0.08, sfxGain, 1.1);
    },
    lampu: function (t) {
      ketuk(t, 0.09, sfxGain, 1300, 0.035);
      nada(freqSemi(19), t + 0.05, 0.06, sfxGain, 0.7, 'sine', null, 0.06);
      gambang(freqSemi(12), t + 0.05, 0.07, sfxGain, 1.2);
    },
    foto: function (t) { // rana dua klik, tanpa kilat yang memekakkan
      ketuk(t, 0.11, sfxGain, 1500, 0.03);
      ketuk(t + 0.09, 0.09, sfxGain, 1150, 0.03);
      gambang(freqSemi(21), t + 0.2, 0.07, sfxGain, 1.2);
    },
    'bersih-sanggar': function (t) { // tiga sapuan sapu lidi
      [0, 0.26, 0.52].forEach(function (d) {
        desis(t + d, 0.22, 'bandpass', 1700, 0.5, 0.07, sfxGain, 900, 0.05);
      });
    },
    pemanasan: function (t) { // napas masuk, nada naik pelan
      desis(t, 0.6, 'bandpass', 800, 0.5, 0.035, sfxGain, 1200, 0.25);
      nada(freqSemi(7), t + 0.08, 0.07, sfxGain, 0.8, 'sine', freqSemi(12), 0.2);
    },
    'alat-musik': function (t, g) {
      gambang(freqSemi(12 + g), t, 0.16, sfxGain, 1.8);
      kenong(freqSemi(g), t, 0.05, sfxGain, 2.2);
    },
    payung: function (t) { // kain mengembang, klik, tetes di atasnya
      desis(t, 0.3, 'bandpass', 900, 0.5, 0.09, sfxGain, 2100, 0.05);
      ketuk(t + 0.28, 0.09, sfxGain, 700, 0.05);
      [0.4, 0.55, 0.68].forEach(function (d, i) {
        nada(1500 + i * 220, t + d, 0.05, sfxGain, 0.14, 'sine', 1050 + i * 160, 0.006);
      });
    },
    'pasar-belanja': function (t) { // kantong, timbangan, kembalian
      KEJADIAN.kantong(t, sfxGain, 0.07);
      kenong(freqSemi(18), t + 0.22, 0.06, sfxGain, 0.9);
      kenong(freqSemi(24), t + 0.38, 0.07, sfxGain, 0.8);
      kenong(freqSemi(31), t + 0.46, 0.05, sfxGain, 1.0);
    },
    /* umpan balik mini game umum */
    kombo: function (t, g) {
      gambang(freqSemi(12 + g), t, 0.14, sfxGain, 1.2);
      gambang(freqSemi(19 + g), t + 0.06, 0.09, sfxGain, 1.3);
    },
    skor: function (t, g) { kenong(freqSemi(19 + g), t, 0.08, sfxGain, 1.2); },
    'naik-tingkat': function (t) {
      [12, 16, 19, 24, 28].forEach(function (s, i) { gambang(freqSemi(s), t + i * 0.09, 0.12, sfxGain, 1.9); });
    },
    'waktu-habis': function (t) { // selesai, bukan kalah: dua nada turun hangat
      nada(freqSemi(12), t, 0.08, sfxGain, 0.7, 'sine', null, 0.05);
      nada(freqSemi(7), t + 0.22, 0.08, sfxGain, 1.0, 'sine', null, 0.05);
    },
    'mode-mudah': function (t) {
      gambang(freqSemi(7), t, 0.1, sfxGain, 1.4);
      gambang(freqSemi(12), t + 0.14, 0.1, sfxGain, 1.8);
    },
    'coba-lagi': function (t) {
      gambang(freqSemi(9), t, 0.1, sfxGain, 1.1);
      gambang(freqSemi(12), t + 0.12, 0.11, sfxGain, 1.4);
    }
  };
  var SFX_ALIAS = {
    'item-baru': 'item', 'tugas-baru': 'quest-baru', 'tugas-maju': 'quest-maju',
    'tugas-selesai': 'quest-selesai', janji: 'janji-dibuat', pengingat: 'janji-dekat',
    kamera: 'foto', sapu: 'bersih-sanggar', resleting: 'tas-tampil',
    wajan: 'masak', jarum: 'jahit', canting: 'batik', timbangan: 'pasar-belanja',
    konde: 'sanggul', obrolan: 'sapa', 'pintu-buka': 'pintu', 'kombo-naik': 'kombo',
    level: 'naik-tingkat', peta: 'kalender', perjalanan: 'langkah'
  };
  var GESER = [0, 2, 4, 7, 9, 12, 14, 16, 19];
  function geseran(opts) {
    var n = typeof opts === 'number' ? opts
      : opts ? angka(opts.tingkat, angka(opts.kombo, angka(opts.level, 0))) : 0;
    return GESER[clamp(Math.round(n), 0, GESER.length - 1)];
  }
  function bacaOpts(opts) {
    if (typeof opts === 'string') return { waktu: opts };
    return opts || {};
  }
  function fadeDari(opts, bawaan) { return clamp(angka(opts.fade, bawaan), 0.05, 5); }

  /* ---------------- API ---------------- */
  api.audioV3 = true;

  api.init = function () {
    var v2 = base.init();
    if (!ensureCtx()) return !!v2;
    resume();
    if (!started) {
      started = true;
      scheduler = setInterval(tickScheduler, 200);
      if (desired.lokasi) {
        pindahSlot('lokasi', desired.lokasi, SCENES[desired.lokasi], desiredIntensitas, 1.4);
      }
      if (desired.cuaca) pindahSlot('cuaca', desired.cuaca, WEATHER[desired.cuaca], 1, 1.4);
    }
    return true;
  };

  api.setAmbience = function (nama, opts) {
    opts = bacaOpts(opts);
    if (opts.waktu) waktuKini = normalId(opts.waktu);
    if (nama == null || /^(tidak|off|mati|hening|none)$/.test(normalId(nama))) {
      desired.lokasi = null;
      pindahSlot('lokasi', null, null, 1, fadeDari(opts, 1.2));
      return true;
    }
    var adegan = null, intensitas = 1, id = normalId(nama);
    if (SCENES[id]) adegan = id;
    else {
      var r = resolveLocation(nama);
      if (!r) return false; // tak dikenal: yang sedang bunyi tidak diganggu
      if (r.waktu && !opts.waktu) waktuKini = r.waktu;
      adegan = LOCATIONS[r.id][0]; intensitas = LOCATIONS[r.id][2];
      if (!adegan) { desired.lokasi = null; pindahSlot('lokasi', null, null, 1, fadeDari(opts, 1.2)); return true; }
    }
    desired.lokasi = adegan;
    desiredIntensitas = clamp(angka(opts.intensitas, intensitas), 0, 1.4);
    if (started) { resume(); pindahSlot('lokasi', adegan, SCENES[adegan], desiredIntensitas, fadeDari(opts, 1.5)); }
    return true;
  };
  api.getAmbience = function () { return desired.lokasi; };
  api.isAmbiencePlaying = function () { return !!currentScene('lokasi'); };

  api.setWeather = function (cuaca, opts) {
    opts = bacaOpts(opts);
    if (opts.waktu) waktuKini = normalId(opts.waktu);
    var id = cuaca == null ? '' : normalId(cuaca);
    var nama = WEATHER[id] ? id : (id in WEATHER_ALIAS ? WEATHER_ALIAS[id] : undefined);
    if (nama === undefined) return false;
    desired.cuaca = nama;
    if (started) {
      resume();
      pindahSlot('cuaca', nama, nama ? WEATHER[nama] : null,
        clamp(angka(opts.intensitas, 1), 0, 1.4), fadeDari(opts, 1.8));
    }
    return true;
  };
  api.getWeather = function () { return desired.cuaca; };
  api.setCuaca = api.setWeather;

  api.ambienceForLocation = function (id) {
    var r = resolveLocation(id); return r ? LOCATIONS[r.id][0] : null;
  };
  api.moodForLocation = function (id) {
    var r = resolveLocation(id); return r ? LOCATIONS[r.id][1] : null;
  };
  api.getLocation = function () { return lokasiKini; };
  /* Malam menggelapkan tempat luar dan rumah; panggung, Ancol, dan
     pemulihan mempertahankan lagunya sendiri. Hujan deras tidak merebut
     musik lokasi — ia lapisan, bukan suasana baru. */
  var MALAM_TETAP = { panggung: 1, ancol: 1, pemulihan: 1, judul: 1 };
  api.setLocation = function (id, opts) {
    opts = bacaOpts(opts);
    var r = resolveLocation(id);
    if (!r) return false;
    lokasiKini = r.id;
    var waktu = opts.waktu ? normalId(opts.waktu) : (r.waktu || waktuKini);
    if (waktu) waktuKini = waktu;
    if (opts.musik !== false && opts.music !== false) {
      var mood = LOCATIONS[r.id][1];
      if (waktuKini === 'malam' && !MALAM_TETAP[mood]) mood = 'malam';
      api.setMood(mood); // sebelum init v2 hanya mengingatnya
    }
    var hasil = api.setAmbience(r.id, {
      waktu: waktuKini, intensitas: opts.intensitas, fade: opts.fade
    });
    if ('cuaca' in opts) api.setWeather(opts.cuaca, { waktu: waktuKini });
    else if ('weather' in opts) api.setWeather(opts.weather, { waktu: waktuKini });
    return hasil;
  };
  api.stopAmbience = function (fade) {
    var d = clamp(angka(fade, 1.0), 0.05, 5);
    desired.lokasi = null; desired.cuaca = null;
    pindahSlot('lokasi', null, null, 1, d);
    pindahSlot('cuaca', null, null, 1, d);
  };

  api.setVolumes = function (v) {
    base.setVolumes(v);
    if (v) {
      var a = typeof v.ambience === 'number' ? v.ambience : v.ambiens;
      if (typeof a === 'number' && isFinite(a)) ambienceVol = clamp(a, 0, 1);
    }
    applyVolumes(false);
  };
  api.getVolumes = function () {
    var v = base.getVolumes() || {};
    return { music: v.music, sfx: v.sfx, mute: v.mute, ambience: ambienceVol };
  };
  api.setAmbienceVolume = function (v) {
    if (typeof v === 'number' && isFinite(v)) ambienceVol = clamp(v, 0, 1);
    applyVolumes(false);
    return ambienceVol;
  };
  api.setMute = function (m) { var hasil = base.setMute(m); applyVolumes(false); return hasil; };

  api.sfx = function (nama, opts) {
    var key = SFX_ALIAS[nama] || nama;
    if (!SFX[key]) return base.sfx(nama); // nama v2 (dan aliasnya) apa adanya
    if (!ctx) return false; // belum ada gestur: diam saja
    resume();
    var t = now();
    if (lastSfxAt[key] && t - lastSfxAt[key] < 0.04) return false;
    lastSfxAt[key] = t;
    SFX[key](t + 0.01, geseran(opts));
    return true;
  };

  /* Berhenti sungguhan: timer mati, tiap sumber v3 dihentikan dan diputus,
     konteks v3 ditutup, pilihan dikosongkan. Scheduler v2 tidak punya
     pintu berhenti, jadi musiknya dihentikan lewat stopMusic() dan
     intervalnya tinggal berdetak tanpa trek. */
  api.cleanup = function () {
    if (scheduler !== null) { clearInterval(scheduler); scheduler = null; }
    ['lokasi', 'cuaca'].forEach(function (slot) {
      slots[slot].slice().forEach(function (s) { killScene(slot, s); });
    });
    desired.lokasi = null; desired.cuaca = null;
    lokasiKini = null; waktuKini = null; lastSfxAt = {};
    started = false;
    if (api.stopMusic) api.stopMusic(0.3);
    if (ctx) {
      var lama = ctx;
      ctx = null; master = null; ambGain = null; sfxGain = null; cachedNoise = null;
      if (lama.close) { var p = lama.close(); if (p && p.catch) p.catch(function () {}); }
    }
  };
  api.destroy = api.cleanup;

  api.ambienceNames = Object.keys(SCENES);
  api.weatherNames = ['cerah'].concat(Object.keys(WEATHER));
  api.locationNames = Object.keys(LOCATIONS);
  api.sfxNames = (api.sfxNames || []).concat(Object.keys(SFX).filter(function (n) {
    return (api.sfxNames || []).indexOf(n) < 0;
  }));
})();
