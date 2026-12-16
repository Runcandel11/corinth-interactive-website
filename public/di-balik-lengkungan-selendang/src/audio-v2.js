'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — audio v2, WebAudio orisinal sepenuhnya.
   Sembilan suasana berkomposisi sendiri (melodi, tangga nada, kunci, tempo,
   pola iringan, dan warna bunyi berbeda): judul, rumah, sekolah, sanggar,
   panggung, hujan, pemulihan, malam, ancol — ditambah suasana lama tenang
   dan sedih supaya pemakaian lama tetap jalan. Nuansanya terinspirasi umum
   oleh bunyi gambang, kroncong (cuk-cak), suling, kenong, dan gendang
   lembut; bukan lagu, aransemen, atau rekaman siapa pun, dan bukan pula
   klaim penalaan tradisional yang persis. Tidak ada berkas audio, tidak ada
   request eksternal.

   Aturan main:
   - AudioContext TIDAK dibuat sebelum init() dipanggil dari gestur pemain
     (klik/sentuh/tombol). setMood/setVolumes sebelum itu hanya menyimpan
     pilihan; sfx()/note() sebelum itu diam saja. Jadi tidak ada autoplay.
   - Pindah suasana = crossfade halus (trek lama meredup sambil tetap
     dimainkan, trek baru masuk pelan), maksimal dua trek sekaligus.
   - Semua node suara sekali-pakai diputus di onended; trek yang selesai
     meredup diputus bus dan ambiensnya. Langkah yang terlewat saat tab
     tidak aktif dilewati, tidak ditumpuk — volume tidak pernah meledak.
   - Master lewat kompresor; volume musik/efek dijepit 0..1. */
(function () {
  var ctx = null;
  var master = null, musicGain = null, sfxGain = null, musicVerb = null;
  var volumes = { music: 0.7, sfx: 0.9, mute: false };
  var started = false;
  var scheduler = null;
  var tracks = [];        // trek aktif + yang sedang meredup (maks 2)
  var current = null;     // trek yang sedang dituju
  var desired = 'judul';  // suasana pilihan terakhir (juga sebelum init)
  var musicOn = true;
  var cachedNoise = null;
  var lastSfxAt = {};     // rem spam efek yang sama

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function now() { return ctx ? ctx.currentTime : 0; }

  /* ---------------- tangga nada & komposisi ----------------
     Melodi ditulis sebagai derajat tangga nada; R = diam. Satu langkah =
     seperdelapan; satu frasa 16 langkah (2 birama 4/4), empat frasa per
     suasana, delapan akar akor (satu per birama). Tidak ada pengacakan
     melodi: lagu yang sama selalu terdengar sebagai lagu yang sama. */
  var R = null;
  var PENTA = [0, 2, 4, 7, 9];            // pentatonik mayor
  var PENTA_MINOR = [0, 3, 5, 7, 10];
  var MAYOR = [0, 2, 4, 5, 7, 9, 11];
  var DORIAN = [0, 2, 3, 5, 7, 9, 10];
  var BASE = 261.63; // C4

  var DEFS = {
    /* Lengkungan panjang yang naik lalu turun, gambang diselimuti suling,
       petikan mengayun di bawahnya. Lagu yang membuka pintu. */
    judul: {
      bpm: 72, akar: 2, skala: PENTA, lead: 'gambang-suling', irama: 'ayun',
      perkusi: 'tidak', gong: 32, level: 0.95, bas: -5, iring: 0, basah: 0.3,
      akor: [0, 3, 4, 3, 0, 3, 1, 0],
      melodi: [
        [4, R, 5, R, 7, R, 8, R, 7, R, 5, R, 7, R, R, R],
        [4, R, 5, R, 7, R, 9, R, 8, R, 7, R, 5, R, R, R],
        [7, R, 8, R, 9, R, 10, R, 9, R, 8, R, 7, R, 5, R],
        [8, R, 7, R, 5, R, 4, R, 5, R, R, R, R, R, R, R]
      ]
    },
    /* Kroncong dapur dan ruang tengah: cuk-cak lembut, melodi petik yang
       berjalan selangkah-selangkah seperti obrolan sore. */
    rumah: {
      bpm: 78, akar: 0, skala: MAYOR, lead: 'kroncong', irama: 'kroncong',
      perkusi: 'tidak', gong: 0, level: 0.95, bas: -7, iring: 0, basah: 0.16,
      akor: [0, 5, 3, 4, 0, 5, 3, 0],
      melodi: [
        [4, R, 5, 4, 2, R, 4, R, 5, R, 4, 2, 1, R, R, R],
        [2, R, 4, R, 5, R, 7, R, 5, R, 4, 5, 4, R, R, R],
        [5, R, 7, R, 8, R, 7, 5, 4, R, 5, 4, 2, R, 1, R],
        [2, R, 4, R, 2, R, 1, R, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Cerah dan memantul: nada berulang, singkop kecil, kecrek sangat
       lembut — halaman sekolah dan kantin, bukan panggung. */
    sekolah: {
      bpm: 96, akar: 5, skala: MAYOR, lead: 'gambang', irama: 'kroncong',
      perkusi: 'kecrek', gong: 0, level: 0.88, bas: -7, iring: -7, basah: 0.14,
      akor: [0, 4, 5, 3, 0, 4, 3, 0],
      melodi: [
        [4, R, 4, 5, 7, R, 5, 4, 2, R, 2, 4, 2, R, R, R],
        [4, R, 4, 5, 7, R, 8, 7, 5, R, 4, 5, 4, R, R, R],
        [8, R, 7, 5, 7, R, 8, 9, 8, R, 7, 5, 4, R, 5, R],
        [7, R, 5, 4, 5, 2, 1, 2, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Latihan: motif pendek diulang dengan perubahan kecil di atas kotekan
       gambang dan ketukan hitungan pelatih yang pelan. */
    sanggar: {
      bpm: 88, akar: -3, skala: PENTA, lead: 'gambang', irama: 'kotekan',
      perkusi: 'gendang-latihan', gong: 32, level: 0.9, bas: -5, iring: 0, basah: 0.18,
      akor: [0, 0, 3, 0, 4, 3, 0, 0],
      melodi: [
        [5, 6, 7, R, 6, R, 5, R, 5, 6, 7, R, 8, R, R, R],
        [7, 6, 5, R, 6, R, 7, R, 8, R, 7, 6, 7, R, R, R],
        [5, R, 5, 6, 7, R, 8, R, 9, R, 8, 7, 8, R, 7, R],
        [7, 6, 5, 6, 7, R, 6, R, 5, R, R, R, R, R, R, R]
      ]
    },
    /* Paling hidup: lompatan lebar, kotekan rapat, gendang penuh tapi
       tetap di bawah melodi, kenong menandai birama. */
    panggung: {
      bpm: 108, akar: 2, skala: PENTA, lead: 'gambang', irama: 'kotekan',
      perkusi: 'gendang-panggung', gong: 16, level: 0.82, bas: -5, iring: 0, basah: 0.22,
      akor: [0, 3, 0, 4, 0, 3, 4, 0],
      melodi: [
        [7, R, 8, 9, 10, R, 9, 8, 7, R, 8, 7, 5, R, 7, R],
        [7, R, 8, 9, 10, R, 11, 10, 9, R, 8, 7, 8, R, R, R],
        [10, R, 9, 8, 9, R, 10, 11, 10, R, 9, 8, 9, R, 7, R],
        [9, 8, 7, 8, 5, R, 7, 8, 10, R, R, R, R, R, R, R]
      ]
    },
    /* Tetesan: nada tinggi jarang dan tidak beraturan tempatnya, dorian,
       di atas desis hujan yang disaring rendah. */
    hujan: {
      bpm: 66, akar: -3, skala: DORIAN, lead: 'tetes', irama: 'sepi',
      perkusi: 'tidak', gong: 0, level: 0.92, bas: -7, iring: 0, basah: 0.34,
      ambiens: 'hujan',
      akor: [0, 3, 0, 6, 0, 3, 6, 0],
      melodi: [
        [11, R, R, 10, R, R, 9, R, R, 10, R, R, 7, R, R, R],
        [9, R, R, 10, R, R, 11, R, R, 10, R, R, 9, R, 7, R],
        [12, R, R, 11, R, 10, R, R, 9, R, R, 10, R, R, R, R],
        [10, R, R, 9, R, R, 7, R, R, R, R, R, R, R, R, R]
      ]
    },
    /* Paling pelan: suling bernafas panjang di atas ayunan petikan yang
       jarang. Istirahat terdengar hangat, bukan hampa dan bukan hukuman. */
    pemulihan: {
      bpm: 60, akar: 3, skala: MAYOR, lead: 'suling', irama: 'ayun',
      perkusi: 'tidak', gong: 0, level: 0.95, bas: -7, iring: 0, basah: 0.3,
      akor: [0, 3, 5, 3, 5, 3, 1, 0],
      melodi: [
        [4, R, R, 2, R, R, 4, R, R, 5, R, R, 4, R, R, R],
        [2, R, R, 4, R, R, 5, R, R, 4, R, 2, R, R, R, R],
        [5, R, R, 7, R, R, 5, R, R, 4, R, R, 2, R, R, R],
        [4, R, 2, R, 1, R, R, R, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Minor rendah, gambang diredam, jangkrik jauh sesekali. */
    malam: {
      bpm: 63, akar: -8, skala: PENTA_MINOR, lead: 'gambang', irama: 'sepi',
      perkusi: 'tidak', gong: 0, level: 0.92, bas: 0, iring: 5, basah: 0.32,
      ambiens: 'jangkrik',
      akor: [0, 3, 0, 2, 0, 3, 2, 0],
      melodi: [
        [7, R, R, 6, R, 5, R, R, 6, R, R, 5, R, R, R, R],
        [5, R, R, 6, R, 7, R, R, 8, R, 7, 6, R, R, R, R],
        [9, R, R, 8, R, 7, R, R, 6, R, 7, 5, R, R, R, R],
        [6, R, R, 5, R, R, 3, R, 5, R, R, R, R, R, R, R]
      ]
    },
    /* Ombak: iringan naik-turun tanpa putus, melodi lebar dan terang,
       desir air yang datang dan pergi pelan-pelan. */
    ancol: {
      bpm: 96, akar: -5, skala: MAYOR, lead: 'gambang-suling', irama: 'ombak',
      perkusi: 'kecrek', gong: 32, level: 0.88, bas: -7, iring: 0, basah: 0.26,
      ambiens: 'ombak',
      akor: [0, 3, 4, 3, 0, 3, 4, 0],
      melodi: [
        [7, R, 9, R, 11, R, 9, R, 12, R, 11, 9, 7, R, 9, R],
        [7, R, 9, R, 11, R, 12, R, 11, R, 9, 7, 9, R, R, R],
        [11, R, 12, R, 14, R, 12, R, 11, R, 9, 11, 12, R, 11, R],
        [12, R, 11, 9, 7, R, 9, 11, 7, R, R, R, R, R, R, R]
      ]
    },
    /* Suasana lama, tetap ada dan tetap lagunya sendiri. */
    tenang: {
      bpm: 72, akar: 0, skala: PENTA, lead: 'gambang', irama: 'ayun',
      perkusi: 'tidak', gong: 32, level: 0.92, bas: -5, iring: 0, basah: 0.26,
      akor: [0, 3, 4, 3, 0, 4, 3, 0],
      melodi: [
        [5, R, 7, R, 6, R, 5, R, 3, R, 5, R, 6, R, R, R],
        [5, R, 6, R, 7, R, 8, R, 7, R, 6, R, 5, R, R, R],
        [3, R, 5, R, 6, R, 7, R, 6, R, 5, 3, 5, R, R, R],
        [6, R, 5, R, 3, R, 2, 3, 5, R, R, R, R, R, R, R]
      ]
    },
    sedih: {
      bpm: 62, akar: 2, skala: DORIAN, lead: 'suling', irama: 'sepi',
      perkusi: 'tidak', gong: 0, level: 0.9, bas: -7, iring: 0, basah: 0.32,
      akor: [0, 6, 3, 6, 0, 6, 3, 0],
      melodi: [
        [7, R, R, 6, R, 5, R, R, 4, R, R, 5, R, R, R, R],
        [4, R, R, 5, R, 4, R, R, 2, R, R, 3, R, R, R, R],
        [5, R, R, 7, R, 6, R, R, 5, R, 4, 5, R, R, R, R],
        [4, R, 2, R, 1, R, R, R, 0, R, R, R, R, R, R, R]
      ]
    }
  };

  /* Latar SPEC-V2 -> suasana. Diperiksa berurutan, yang khusus dulu. */
  var BG_RULES = [
    [/hujan/, 'hujan'],
    [/ancol/, 'ancol'],
    [/klinik|pemulihan|cedera/, 'pemulihan'],
    [/malam/, 'malam'],
    [/panggung|walkot|lomba|festival|tampil/, 'panggung'],
    [/sanggar|ruang-ganti/, 'sanggar'],
    [/sekolah|kelas|kantin|perpustakaan/, 'sekolah'],
    [/rumah|dapur|kamar/, 'rumah'],
    [/judul|title|menu/, 'judul']
  ];
  function moodForBg(bg) {
    var s = String(bg == null ? '' : bg).toLowerCase();
    for (var i = 0; i < BG_RULES.length; i++) if (BG_RULES[i][0].test(s)) return BG_RULES[i][1];
    return 'tenang'; // jalan, pasar, warung, taman, transportasi, tak dikenal
  }

  function degreeSemi(skala, deg) {
    var n = skala.length;
    var oct = Math.floor(deg / n);
    return skala[deg - oct * n] + oct * 12;
  }
  function freqDef(def, deg) {
    return BASE * Math.pow(2, (def.akar + degreeSemi(def.skala, deg)) / 12);
  }
  function freqSemi(semi) { return BASE * Math.pow(2, semi / 12); }
  /* Nada akor: akar, ters, kuint, oktaf — dalam derajat skala suasana itu. */
  function chordTones(def, rootDeg) {
    var n = def.skala.length;
    return n === 5
      ? [rootDeg, rootDeg + 2, rootDeg + 3, rootDeg + 5]
      : [rootDeg, rootDeg + 2, rootDeg + 4, rootDeg + 7];
  }

  /* ---------------- konteks & bus ---------------- */
  function noiseBuffer() {
    if (cachedNoise) return cachedNoise;
    var len = Math.floor(ctx.sampleRate * 2);
    cachedNoise = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = cachedNoise.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return cachedNoise;
  }
  function impulse() {
    var len = Math.floor(ctx.sampleRate * 1.9);
    var buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        var t = i / len;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6) * 0.55;
      }
    }
    return buf;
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
    musicGain = ctx.createGain(); musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.connect(master);
    musicVerb = ctx.createConvolver(); musicVerb.buffer = impulse();
    musicVerb.connect(musicGain); // gaung ikut volume musik, bukan membocorinya
    applyVolumes(true);
    return ctx;
  }
  function applyVolumes(instan) {
    if (!ctx) return;
    var t = now(), tc = instan ? 0.001 : 0.06;
    master.gain.setTargetAtTime(volumes.mute ? 0 : 0.9, t, tc);
    musicGain.gain.setTargetAtTime(clamp(volumes.music, 0, 1) * 0.85, t, tc);
    sfxGain.gain.setTargetAtTime(clamp(volumes.sfx, 0, 1) * 0.9, t, tc);
  }
  function resume() {
    if (ctx && ctx.state === 'suspended') {
      var p = ctx.resume();
      if (p && p.catch) p.catch(function () {});
    }
  }
  function putus(node) { try { node.disconnect(); } catch (e) {} }
  /* Putus tiap sumber saat selesai, dan sisa rantainya sesudah yang terakhir. */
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

  /* ---------------- alat bunyi ----------------
     Semuanya sintesis kecil sekali-pakai; tidak ada yang menahan node. */
  function gambang(f, at, vel, dest, redam) {
    var dur = redam || 2.0;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vel, at + 0.007);
    g.gain.exponentialRampToValueAtTime(vel * 0.32, at + 0.32);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    g.connect(dest);
    var oscs = [], gains = [g];
    // bilah kayu: pokok, harmonik ~4x yang cepat hilang, kilau tipis
    [[1, 1, 'sine', dur], [3.92, 0.16, 'sine', 0.4], [9.24, 0.045, 'sine', 0.12],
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
  /* Senar kroncong dipetik: segitiga + sedikit gigi gergaji yang disaring. */
  function petik(f, at, vel, dest) {
    var flt = ctx.createBiquadFilter();
    flt.type = 'lowpass'; flt.Q.value = 0.6;
    flt.frequency.setValueAtTime(Math.min(4200, f * 7), at);
    flt.frequency.exponentialRampToValueAtTime(Math.max(500, f * 2.2), at + 0.4);
    var g = envelope(at, vel, 0.005, at + 0.85, dest);
    flt.connect(g);
    var oscs = [], gains = [g, flt];
    [[1, 1, 'triangle'], [2, 0.3, 'sine'], [1, 0.14, 'sawtooth']].forEach(function (p) {
      var o = ctx.createOscillator(); o.type = p[2]; o.frequency.value = f * p[0];
      var og = ctx.createGain(); og.gain.value = p[1];
      o.connect(og); og.connect(flt);
      oscs.push(o); gains.push(og);
      o.start(at); o.stop(at + 0.9);
    });
    bersihkan(oscs, gains);
  }
  /* Suling lembut: sinus bernafas, getar halus yang datang belakangan. */
  function suling(f, at, vel, dest, dur) {
    dur = Math.max(0.35, dur || 1.1);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vel, at + 0.1);
    g.gain.setValueAtTime(vel, at + Math.max(0.12, dur - 0.22));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    g.connect(dest);
    var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2;
    var g2 = ctx.createGain(); g2.gain.value = 0.07;
    var lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 4.8;
    var lfoG = ctx.createGain();
    lfoG.gain.setValueAtTime(0, at);
    lfoG.gain.linearRampToValueAtTime(f * 0.004, at + 0.35);
    lfo.connect(lfoG); lfoG.connect(o.frequency);
    o.connect(g); o2.connect(g2); g2.connect(g);
    [o, o2, lfo].forEach(function (s) { s.start(at); s.stop(at + dur + 0.05); });
    bersihkan([o, o2, lfo], [g, g2, lfoG]);
  }
  function bas(f, at, vel, dest, dur) {
    dur = dur || 2.6;
    var g = envelope(at, vel, 0.025, at + dur, dest);
    var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f;
    var g2 = ctx.createGain(); g2.gain.value = 0.3; // supaya terdengar di speaker HP
    o.connect(g); o2.connect(g2); g2.connect(g);
    [o, o2].forEach(function (s) { s.start(at); s.stop(at + dur + 0.05); });
    bersihkan([o, o2], [g, g2]);
  }
  function kenong(f, at, vel, dest, dur) {
    dur = dur || 3.4;
    var g = envelope(at, vel, 0.01, at + dur, dest);
    var oscs = [], gains = [g];
    [[1, 1], [1.48, 0.42], [2.09, 0.3], [2.94, 0.12], [4.2, 0.05]].forEach(function (p) {
      if (f * p[0] > 12000) return;
      var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * p[0];
      var og = ctx.createGain(); og.gain.value = p[1];
      o.connect(og); og.connect(g);
      oscs.push(o); gains.push(og);
      o.start(at); o.stop(at + dur + 0.05);
    });
    bersihkan(oscs, gains);
  }
  /* Gendang: 'dung' rendah, 'tak' tepi kulit, 'ketuk' kayu. */
  function gendang(jenis, at, vel, dest) {
    var p = jenis === 'tak' ? [235, 138, 0.13] : jenis === 'ketuk' ? [190, 150, 0.09] : [148, 72, 0.26];
    var g = envelope(at, vel, 0.004, at + p[2], dest);
    var o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(p[0], at);
    o.frequency.exponentialRampToValueAtTime(p[1], at + p[2] * 0.8);
    o.connect(g); o.start(at); o.stop(at + p[2] + 0.04);
    bersihkan([o], [g]);
    desis(at, 0.035, 'bandpass', jenis === 'dung' ? 700 : 1900, 0.8, vel * 0.35, dest);
  }
  function desis(at, dur, type, f, q, vel, dest, fAkhir) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuffer(); src.loop = true;
    var flt = ctx.createBiquadFilter(); flt.type = type; flt.Q.value = q;
    flt.frequency.setValueAtTime(f, at);
    if (fAkhir) flt.frequency.exponentialRampToValueAtTime(fAkhir, at + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vel, at + Math.min(0.02, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(flt); flt.connect(g); g.connect(dest);
    src.start(at, Math.random() * 1.2); src.stop(at + dur + 0.04);
    bersihkan([src], [g, flt]);
  }
  function jangkrik(at, dest) {
    for (var i = 0; i < 3; i++) {
      var t = at + i * 0.07;
      var g = envelope(t, 0.007, 0.008, t + 0.05, dest);
      var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 4300;
      o.connect(g); o.start(t); o.stop(t + 0.07);
      bersihkan([o], [g]);
    }
  }

  /* ---------------- ambiens per trek ---------------- */
  function startAmbiens(track) {
    var jenis = track.def.ambiens;
    if (jenis !== 'hujan' && jenis !== 'ombak') return; // jangkrik dijadwalkan per langkah
    var src = ctx.createBufferSource(); src.buffer = noiseBuffer(); src.loop = true;
    var flt = ctx.createBiquadFilter();
    var g = ctx.createGain();
    var nodes = [flt, g], sources = [src];
    if (jenis === 'hujan') {
      flt.type = 'lowpass'; flt.frequency.value = 950; flt.Q.value = 0.4;
      g.gain.value = 0.05;
      var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 280;
      src.connect(hp); hp.connect(flt); nodes.push(hp);
    } else {
      flt.type = 'lowpass'; flt.frequency.value = 480; flt.Q.value = 0.3;
      g.gain.value = 0.035;
      src.connect(flt);
      var lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.085;
      var lfoG = ctx.createGain(); lfoG.gain.value = 0.024; // air datang dan pergi
      lfo.connect(lfoG); lfoG.connect(g.gain);
      lfo.start(); sources.push(lfo); nodes.push(lfoG);
    }
    flt.connect(g); g.connect(track.gain);
    src.start();
    track.ambiens = { sources: sources, nodes: nodes };
  }

  /* ---------------- penjadwalan satu trek ---------------- */
  function scheduleStep(track, at) {
    var def = track.def, s = track.step, dest = track.gain;
    var langkah = 60 / def.bpm / 2;
    var posBirama = s % 8, birama = Math.floor(s / 8) % 8;
    var akarAkor = def.akor[birama];
    var nada = chordTones(def, akarAkor + def.iring);
    var i;

    /* melodi — persis seperti ditulis */
    var frasa = def.melodi[Math.floor(s / 16) % def.melodi.length];
    var deg = frasa[s % 16];
    if (typeof deg === 'number') {
      var f = freqDef(def, deg);
      var aksen = posBirama === 0 ? 1.08 : (s % 2 ? 0.9 : 1);
      if (def.lead === 'suling') suling(f, at, 0.105 * aksen, dest, langkah * 3.2);
      else if (def.lead === 'kroncong') petik(f, at, 0.17 * aksen, dest);
      else if (def.lead === 'tetes') gambang(f, at, 0.11 * aksen, dest, 1.5);
      else {
        gambang(f, at, 0.145 * aksen, dest);
        if (def.lead === 'gambang-suling' && s % 2 === 0) {
          suling(f, at + 0.02, 0.038, dest, langkah * 2.6);
        }
      }
    }

    /* iringan */
    if (def.irama === 'kroncong') {
      if (posBirama === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.13, dest, 2.2);
      if (posBirama === 4) bas(freqDef(def, chordTones(def, akarAkor)[2] + def.bas), at, 0.1, dest, 2.0);
      if (posBirama === 2 || posBirama === 6) petik(freqDef(def, nada[0]), at, 0.075, dest); // cuk
      if (posBirama === 3 || posBirama === 7) { // cak: genjrengan pendek sesudah ketukan
        for (i = 0; i < 3; i++) petik(freqDef(def, nada[i + 1]), at + i * 0.013, 0.04, dest);
      }
    } else if (def.irama === 'ayun') {
      if (posBirama === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.125, dest, 3.0);
      if (posBirama % 2 === 0) petik(freqDef(def, nada[[0, 1, 2, 1][posBirama / 2]]), at, 0.06, dest);
      if (posBirama === 7 && birama % 2 === 1) gambang(freqDef(def, nada[3]), at, 0.045, dest, 1.6);
    } else if (def.irama === 'ombak') {
      if (posBirama === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.12, dest, 2.6);
      if (posBirama === 4) bas(freqDef(def, chordTones(def, akarAkor)[2] + def.bas), at, 0.09, dest, 2.2);
      petik(freqDef(def, nada[[0, 1, 2, 3, 2, 1, 2, 1][posBirama]]), at, 0.05, dest);
    } else if (def.irama === 'kotekan') {
      if (posBirama === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.12, dest, 2.4);
      // dua bilah bersahutan: rendah di ketukan, tinggi di selanya
      gambang(freqDef(def, s % 2 === 0 ? nada[0] : nada[2]), at, s % 2 === 0 ? 0.055 : 0.042, dest, 1.1);
      if (posBirama === 7) kenong(freqDef(def, nada[3]), at, 0.045, dest, 1.8);
    } else { // sepi: bas, lalu satu petikan yang tidak buru-buru
      if (posBirama === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.115, dest, 3.6);
      if (posBirama === 4 && birama % 2 === 0) petik(freqDef(def, nada[1]), at, 0.05, dest);
      if (posBirama === 6 && birama % 2 === 1) petik(freqDef(def, nada[2]), at, 0.045, dest);
    }

    /* perkusi & penanda */
    if (def.perkusi === 'gendang-panggung') {
      var pola = ['dung', R, 'tak', R, 'dung', R, 'tak', 'tak'][posBirama];
      if (pola) gendang(pola, at, pola === 'dung' ? 0.1 : 0.055, dest);
    } else if (def.perkusi === 'gendang-latihan') {
      if (posBirama === 0) gendang('dung', at, 0.065, dest);
      if (posBirama === 4) gendang('tak', at, 0.04, dest);
    } else if (def.perkusi === 'kecrek') {
      if (posBirama === 2 || posBirama === 6) desis(at, 0.07, 'highpass', 6000, 0.7, 0.016, dest);
    }
    if (def.gong && s % def.gong === 0) kenong(freqDef(def, def.bas), at, 0.07, dest, 4.2);
    if (def.ambiens === 'jangkrik' && s % 16 === 10) jangkrik(at, dest);

    track.step++;
  }

  function killTrack(track) {
    if (track.mati) return;
    track.mati = true;
    if (track.ambiens) {
      track.ambiens.sources.forEach(function (s) { try { s.stop(); } catch (e) {} putus(s); });
      track.ambiens.nodes.forEach(putus);
      track.ambiens = null;
    }
    putus(track.gain); putus(track.basah);
    tracks = tracks.filter(function (t) { return t !== track; });
    if (current === track) current = null;
  }
  function fadeOut(track, detik) {
    if (track.mati || track.endAt) return;
    var t = now(), p = track.gain.gain;
    if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t);
    else { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); }
    p.linearRampToValueAtTime(0.0001, t + detik);
    track.endAt = t + detik;
  }
  function startTrack(name, fadeIn) {
    var def = DEFS[name];
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now());
    gain.gain.linearRampToValueAtTime(def.level, now() + fadeIn);
    gain.connect(musicGain);
    var basah = ctx.createGain(); basah.gain.value = def.basah;
    gain.connect(basah); basah.connect(musicVerb);
    var track = {
      name: name, def: def, gain: gain, basah: basah, step: 0,
      nextAt: now() + 0.08, endAt: 0, mati: false, ambiens: null
    };
    startAmbiens(track);
    tracks.push(track);
    current = track;
    return track;
  }
  function tickScheduler() {
    if (!ctx) return;
    var t = now();
    tracks.slice().forEach(function (track) {
      if (track.endAt && t > track.endAt + 0.15) { killTrack(track); return; }
      /* Tab tidak aktif membuat interval ditahan. Langkah yang sudah lewat
         dilewati begitu saja — jangan pernah menumpuknya di waktu sekarang. */
      if (track.nextAt < t - 0.1) track.nextAt = t + 0.06;
      var langkah = 60 / track.def.bpm / 2;
      var batas = track.endAt ? Math.min(t + 0.3, track.endAt) : t + 0.3;
      var jaga = 0;
      while (track.nextAt < batas && jaga++ < 16) {
        scheduleStep(track, track.nextAt);
        track.nextAt += langkah;
      }
    });
  }
  function pindahKe(name) {
    if (current && current.name === name && !current.endAt) return;
    tracks.slice().forEach(function (t) { fadeOut(t, 1.7); });
    while (tracks.length >= 2) killTrack(tracks[0]); // pindah cepat: yang tertua pergi
    current = null;
    startTrack(name, 1.9);
  }

  /* ---------------- efek suara ---------------- */
  var SFX = {
    klik: function (t) { gambang(freqSemi(12), t, 0.1, sfxGain, 0.9); },
    lanjut: function (t) { gambang(freqSemi(9), t, 0.065, sfxGain, 0.9); },
    kembali: function (t) {
      gambang(freqSemi(12), t, 0.08, sfxGain, 0.9);
      gambang(freqSemi(7), t + 0.08, 0.08, sfxGain, 1.0);
    },
    pilihan: function (t) {
      gambang(freqSemi(7), t, 0.13, sfxGain, 1.2);
      gambang(freqSemi(12), t + 0.09, 0.13, sfxGain, 1.4);
    },
    buka: function (t) {
      desis(t, 0.16, 'bandpass', 700, 0.7, 0.05, sfxGain, 1700);
      gambang(freqSemi(16), t + 0.05, 0.07, sfxGain, 1.0);
    },
    tutup: function (t) {
      desis(t, 0.14, 'bandpass', 1600, 0.7, 0.045, sfxGain, 650);
      gambang(freqSemi(7), t + 0.04, 0.06, sfxGain, 0.9);
    },
    halaman: function (t) { // kertas jurnal dibalik
      desis(t, 0.2, 'bandpass', 550, 0.6, 0.09, sfxGain, 2100);
      desis(t + 0.13, 0.12, 'bandpass', 1900, 0.6, 0.05, sfxGain, 800);
    },
    makan: function (t) { // hangat, bukan bunyi mengunyah: dua ketuk kayu + nada kenyang
      gendang('ketuk', t, 0.07, sfxGain);
      gendang('ketuk', t + 0.14, 0.055, sfxGain);
      gambang(freqSemi(4), t + 0.05, 0.1, sfxGain, 1.2);
      gambang(freqSemi(9), t + 0.2, 0.1, sfxGain, 1.5);
    },
    minum: function (t) {
      [0, 0.13].forEach(function (d, i) {
        var g = envelope(t + d, 0.07, 0.015, t + d + 0.16, sfxGain);
        var o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(420 + i * 90, t + d);
        o.frequency.exponentialRampToValueAtTime(760 + i * 140, t + d + 0.11);
        o.connect(g); o.start(t + d); o.stop(t + d + 0.2);
        bersihkan([o], [g]);
      });
    },
    jajan: function (t) { // kantong kertas, lalu kembalian koin
      desis(t, 0.14, 'bandpass', 1200, 0.5, 0.07, sfxGain, 2600);
      kenong(freqSemi(24), t + 0.1, 0.07, sfxGain, 0.7);
      kenong(freqSemi(28), t + 0.17, 0.055, sfxGain, 0.8);
    },
    koin: function (t) {
      kenong(freqSemi(24), t, 0.075, sfxGain, 0.7);
      kenong(freqSemi(31), t + 0.07, 0.05, sfxGain, 0.9);
    },
    ketukan: function (t) { gendang('ketuk', t, 0.14, sfxGain); },
    gendang: function (t) { gendang('dung', t, 0.16, sfxGain); },
    benar: function (t) {
      gambang(freqSemi(12), t, 0.15, sfxGain, 1.2);
      gambang(freqSemi(16), t + 0.08, 0.15, sfxGain, 1.5);
    },
    berhasil: function (t) {
      [7, 12, 16, 19].forEach(function (semi, i) {
        gambang(freqSemi(semi), t + i * 0.1, 0.14, sfxGain, 1.8);
      });
      kenong(freqSemi(12), t + 0.3, 0.08, sfxGain, 2.4);
    },
    pencapaian: function (t) {
      [12, 16, 19, 24].forEach(function (semi, i) {
        gambang(freqSemi(semi), t + i * 0.12, 0.13, sfxGain, 2.0);
      });
      kenong(freqSemi(0), t, 0.09, sfxGain, 3.0);
    },
    /* Gagal tidak perlu menghukum telinga: dua nada turun pelan. */
    'gagal-lembut': function (t) {
      suling(freqSemi(7), t, 0.08, sfxGain, 0.55);
      suling(freqSemi(4), t + 0.18, 0.075, sfxGain, 0.8);
    },
    salah: function (t) {
      gambang(freqSemi(4), t, 0.09, sfxGain, 0.8);
      gambang(freqSemi(2), t + 0.1, 0.08, sfxGain, 1.0);
    },
    lonceng: function (t) {
      kenong(freqSemi(12), t, 0.15, sfxGain, 3.0);
      kenong(freqSemi(19), t + 0.05, 0.06, sfxGain, 2.4);
    },
    simpan: function (t) {
      kenong(freqSemi(12), t, 0.09, sfxGain, 1.6);
      gambang(freqSemi(19), t + 0.09, 0.08, sfxGain, 1.4);
    },
    tidur: function (t) {
      [12, 9, 7].forEach(function (semi, i) {
        suling(freqSemi(semi), t + i * 0.22, 0.07, sfxGain, 0.9);
      });
    },
    tepuk: function (t) { // tepuk tangan sintesis, tersebar dan tidak memekakkan
      for (var i = 0; i < 34; i++) {
        var at = t + Math.random() * 1.4 + (i < 8 ? 0 : Math.random() * 0.5);
        desis(at, 0.1, 'bandpass', 1400 + Math.random() * 1500, 0.9,
          0.04 + Math.random() * 0.07, sfxGain);
      }
    },
    bab: function (t) {
      kenong(freqSemi(-12), t, 0.13, sfxGain, 3.6);
      gambang(freqSemi(7), t + 0.16, 0.11, sfxGain, 1.8);
      gambang(freqSemi(12), t + 0.36, 0.11, sfxGain, 2.0);
    }
  };
  var SFX_ALIAS = { ui: 'klik', ketuk: 'ketukan', gagal: 'gagal-lembut', sukses: 'berhasil' };

  /* Tangga nada mini game lama, persis: derajat 0..10 di atas C4. */
  var NOTE_SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

  var api = {
    /* Panggil HANYA dari gestur pemain. Aman dipanggil berulang. */
    init: function () {
      if (!ensureCtx()) return false;
      resume();
      if (!started) {
        started = true;
        scheduler = setInterval(tickScheduler, 80);
        if (musicOn) startTrack(desired, 1.4);
      } else if (musicOn && !current) startTrack(desired, 1.2);
      return true;
    },
    /* Suasana: judul rumah sekolah sanggar panggung hujan pemulihan malam
       ancol tenang sedih. Nama tak dikenal diabaikan (false). Sebelum init
       hanya diingat; sesudahnya crossfade, dan menyalakan lagi musik yang
       sempat dihentikan. */
    setMood: function (name) {
      if (!DEFS[name]) return false;
      desired = name;
      if (!started) return true;
      musicOn = true;
      resume();
      pindahKe(name);
      return true;
    },
    setScene: function (name) { return api.setMood(name); },
    getMood: function () { return desired; },
    moodForBg: moodForBg,
    setMoodForBg: function (bg) { return api.setMood(moodForBg(bg)); },
    stopMusic: function (detik) {
      musicOn = false;
      if (!ctx) return;
      var d = typeof detik === 'number' ? clamp(detik, 0.05, 5) : 0.8;
      tracks.slice().forEach(function (t) { fadeOut(t, d); });
      current = null;
    },
    startMusic: function () {
      musicOn = true;
      if (!started) return false; // belum ada gestur: tetap diam
      resume();
      if (!current) pindahKe(desired);
      return true;
    },
    isReady: function () { return started; },
    isPlaying: function () { return !!current && !current.endAt; },
    /* {music:0..1, sfx:0..1, mute:boolean} — 'musik' juga diterima.
       Nilai di luar rentang dijepit; yang bukan angka diabaikan. */
    setVolumes: function (v) {
      if (!v) return;
      var m = typeof v.music === 'number' ? v.music : v.musik;
      if (typeof m === 'number' && isFinite(m)) volumes.music = clamp(m, 0, 1);
      if (typeof v.sfx === 'number' && isFinite(v.sfx)) volumes.sfx = clamp(v.sfx, 0, 1);
      if (typeof v.mute === 'boolean') volumes.mute = v.mute;
      applyVolumes(false);
    },
    getVolumes: function () {
      return { music: volumes.music, sfx: volumes.sfx, mute: volumes.mute };
    },
    setMute: function (mute) { volumes.mute = !!mute; applyVolumes(false); return volumes.mute; },
    /* Nada tunggal mini game. degree 0..10 (dijepit), vel dijepit 0..0.32,
       alat opsional 'gambang' (bawaan) | 'kroncong' | 'suling' | 'kenong'. */
    note: function (degree, vel, alat) {
      if (!ctx) return;
      resume();
      var i = clamp(Math.round(Number(degree) || 0), 0, NOTE_SCALE.length - 1);
      var v = clamp(typeof vel === 'number' && isFinite(vel) ? vel : 0.22, 0, 0.32);
      if (!v) return;
      var f = freqSemi(NOTE_SCALE[i]), t = now() + 0.01;
      if (alat === 'kroncong') petik(f, t, v, sfxGain);
      else if (alat === 'suling') suling(f, t, v * 0.65, sfxGain, 1.0);
      else if (alat === 'kenong') kenong(f, t, v, sfxGain, 2.2);
      else gambang(f, t, v, sfxGain);
    },
    /* klik lanjut kembali pilihan buka tutup halaman makan minum jajan koin
       ketukan gendang benar berhasil pencapaian gagal-lembut salah lonceng
       simpan tidur tepuk bab (alias: ui ketuk gagal sukses). */
    sfx: function (name) {
      if (!ctx) return false; // belum ada gestur: diam saja
      var key = SFX_ALIAS[name] || name;
      if (!SFX[key]) return false;
      resume();
      var t = now();
      if (lastSfxAt[key] && t - lastSfxAt[key] < 0.04) return false; // spam tidak menumpuk
      lastSfxAt[key] = t;
      SFX[key](t + 0.01);
      return true;
    },
    suasana: Object.keys(DEFS),
    sfxNames: Object.keys(SFX)
  };

  window.SelendangAudio = api;
})();
