'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — audio v4, perluasan WebAudio orisinal.
   Dimuat SESUDAH src/audio-v2.js dan (bila ada) src/audio-v3.js. Berkas ini
   tidak menulis ulang keduanya: lokasi, suasana, cuaca, dan SFX lama tetap
   dikerjakan v2/v3 persis seperti sebelumnya. V4 menambahkan musik DAN
   ambience berkomposisi sendiri untuk dua belas lokasi baru — museum,
   toko-kain, toko-tari, pasar-malam, stasiun, lapangan, lab-ipa,
   ruang-musik, kebun, rumah-rani, gang, aula-sekolah — ditambah lagu
   semester, lagu hujan baru, lapisan cuaca sendiri (mendung / gerimis /
   hujan / hujan-deras / banjir-ringan yang aman dan pelan), dan SFX
   interaksi serta dua belas mini game baru. Semuanya sintesis sendiri:
   tidak ada berkas audio, rekaman, lagu orang, request eksternal, atau
   suara orang. Keramaian hanya gumam tersaring; pengumuman stasiun hanya
   dua nada bel karangan sendiri, bukan jingle siapa pun.

   Toleran bila v3 belum siap: dengan v2 saja lokasi v4 tetap bermusik dan
   berambience, lokasi lama dipetakan ke adegan v4 terdekat (pasar ->
   pasar-malam lebih pelan, sekolah -> semester, taman -> kebun, dan
   seterusnya), dan cuaca tetap jalan. Tanpa v2/v3 sama sekali pun objek
   audio tetap aman dipanggil dan seluruh bunyi v4 tetap jalan.

   Aturan main (sama ketatnya dengan v2/v3):
   - TIDAK ADA AUTOPLAY. AudioContext v4 tidak dibuat sebelum init()
     dipanggil dari gestur pemain. setLocation/setAmbience/setWeather/
     setMood/setVolumes sebelum itu hanya mengingat pilihan; sfx() sebelum
     itu diam dan mengembalikan false.
   - Satu pemilik pada satu waktu: lokasi v4 meredupkan ambience dan musik
     lama, lokasi lama meredupkan v4 — tidak pernah dua lagu bertabrakan.
     Pindah lagu/adegan = crossfade, maksimal dua per lapisan; node yang
     selesai meredup dihentikan dan diputus, node sekali-pakai diputus di
     onended. Kejadian yang terlewat saat tab tidur dilewati, tidak ditumpuk.
   - Hujan di dalam ruangan (museum, lab-ipa, ...) terdengar teredam;
     di luar (gang, kebun, lapangan) penuh. Malam mengganti burung jadi
     jangkrik, tetapi lagu lokasi tidak diganti lagu malam umum.
   - Volume musik / efek / ambience terpisah dan dijepit, master lewat
     kompresor, mute lama berlaku untuk v4 juga. cleanup() menghentikan
     timer dan semua node v4, membersihkan v3/v2, dan menutup konteks v4;
     init() sesudahnya mulai bersih.

   API (di atas API v2/v3 yang tidak berubah):
     setLocation(id, opts?)     12 lokasi baru + lama; opts {waktu, cuaca,
                                musik:false, intensitas, fade}. Id latar
                                ('bg-museum-betawi-sore') juga ketemu, dan
                                'pasar-malam' tidak tertukar dengan pasar.
     setAmbience(nama|null, opts?) / getAmbience() / isAmbiencePlaying()
     setWeather(cuaca|null, opts?) / getWeather()   + 'banjir-ringan'
     setMood(nama)              kini juga 12 lokasi baru, 'semester',
                                'hujan' (lagu hujan v4); nama lama tetap v2.
                                Jadi galeri musik cukup membaca .suasana.
     setMoodForBg(bg) / moodForBg(bg)   latar baru -> lagu lokasinya
     setSemester(fase?, opts?)  'baru'|'ganjil'|'genap'|'ujian': lagu +
                                ambience semester (ujian lebih hening)
     ambienceForLocation(id) / moodForLocation(id) / getLocation()
     setVolumes({music,sfx,ambience,mute}) / getVolumes()
     setAmbienceVolume(0..1) / setMusicVolume(0..1) / setSfxVolume(0..1)
     sfx(nama, opts?)           nama v2/v3 tetap jalan; v4: dua belas mini
                                game baru + interaksi lokasi baru.
                                opts {tingkat:0..8} menaikkan nada kombo
     stopAmbience(fade?) / stopMusic(detik?) / startMusic() / isPlaying()
     cleanup() / destroy()
     suasana, ambienceNames, weatherNames, locationNames, sfxNames
     (semuanya gabungan lama+v4), lokasiV4, musikV4, sfxV4Names, audioV4 */
(function () {
  var api = window.SelendangAudio;
  if (api && api.audioV4) return; // dimuat dua kali: jangan bungkus dua kali
  if (!api) {
    /* Tidak ada v2/v3: alas diam supaya v4 tetap aman dan tetap bunyi. */
    var alas = { music: 0.7, sfx: 0.9, mute: false }, alasMood = 'judul';
    api = window.SelendangAudio = {
      init: function () { return false; },
      setMood: function (n) {
        if (['judul', 'rumah', 'sekolah', 'sanggar', 'panggung', 'pemulihan',
             'malam', 'ancol', 'tenang', 'sedih'].indexOf(n) < 0) return false;
        alasMood = n; return true;
      },
      getMood: function () { return alasMood; },
      moodForBg: function () { return 'tenang'; },
      stopMusic: function () {}, startMusic: function () { return false; },
      isReady: function () { return false; }, isPlaying: function () { return false; },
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
    init: api.init, setMood: api.setMood, getMood: api.getMood,
    moodForBg: api.moodForBg, stopMusic: api.stopMusic,
    startMusic: api.startMusic, isPlaying: api.isPlaying,
    setVolumes: api.setVolumes, getVolumes: api.getVolumes,
    setMute: api.setMute, sfx: api.sfx,
    setAmbience: api.setAmbience, getAmbience: api.getAmbience,
    isAmbiencePlaying: api.isAmbiencePlaying, setWeather: api.setWeather,
    getWeather: api.getWeather, setLocation: api.setLocation,
    getLocation: api.getLocation, ambienceForLocation: api.ambienceForLocation,
    moodForLocation: api.moodForLocation, stopAmbience: api.stopAmbience,
    setAmbienceVolume: api.setAmbienceVolume, cleanup: api.cleanup
  };
  var adaV3 = !!(api.audioV3 && base.setAmbience && base.setLocation);

  var ctx = null, master = null, musicGain = null, ambGain = null;
  var sfxGain = null, musicVerb = null;
  var started = false, scheduler = null, cachedNoise = null;
  var ambienceVol = 0.65, musicOn = true;
  var tracks = [], trackKini = null;              // lagu v4 pilihan terakhir
  var slots = { lokasi: [], cuaca: [] };          // maks 2 adegan per lapisan
  var ambienceKini = null, ambienceIntensitas = 1;
  var ambiencePemilik = (adaV3 && base.getAmbience && base.getAmbience()) ? 'lama' : null;
  var cuacaKini = (adaV3 && base.getWeather) ? base.getWeather() : null;
  var cuacaPemilik = cuacaKini ? 'lama' : null, cuacaIntensitas = 1;
  var lokasiKini = null, lokasiPemilik = null, waktuKini = null;
  var lastSfxAt = {};

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function now() { return ctx ? ctx.currentTime : 0; }
  function angka(v, bawaan) { return (typeof v === 'number' && isFinite(v)) ? v : bawaan; }
  var BASE = 261.63; // C4, sama dengan v2/v3 supaya semuanya menyatu
  function freqSemi(semi) { return BASE * Math.pow(2, semi / 12); }

  /* ---------------- komposisi v4 ----------------
     Sama bahasanya dengan v2: melodi derajat tangga nada, R = diam, satu
     langkah seperdelapan, empat frasa 16 langkah, delapan akar akor.
     Tiap lokasi lagu sendiri — kunci, tempo, tangga nada, alat, dan pola
     iringan berbeda — bukan satu lagu yang diganti namanya. */
  var R = null;
  var PENTA = [0, 2, 4, 7, 9], MAYOR = [0, 2, 4, 5, 7, 9, 11];
  var DORIAN = [0, 2, 3, 5, 7, 9, 10], PENTA_MINOR = [0, 3, 5, 7, 10];

  var DEFS = {
    /* Ruang tinggi dan langkah pelan: suling jarang di atas bas panjang,
       melodi turun seperti membaca label satu per satu. */
    museum: {
      bpm: 66, akar: -3, skala: DORIAN, lead: 'suling', irama: 'sepi',
      perkusi: 'tidak', gong: 32, level: 0.92, bas: -7, iring: 0, basah: 0.36,
      akor: [0, 3, 6, 3, 0, 6, 3, 0],
      melodi: [
        [7, R, R, 9, R, R, 10, R, 9, R, R, 7, R, R, R, R],
        [9, R, R, 10, R, 11, R, R, 10, R, 9, R, R, R, R, R],
        [10, R, R, 12, R, R, 11, R, 10, R, 9, 10, 9, R, R, R],
        [9, R, 7, R, 5, R, R, R, 7, R, R, R, R, R, R, R]
      ]
    },
    /* Gulungan kain dibuka di meja: petikan kroncong yang meluncur
       selangkah-selangkah, sesekali berhenti mengagumi warna. */
    'toko-kain': {
      bpm: 80, akar: 5, skala: MAYOR, lead: 'kroncong', irama: 'kroncong',
      perkusi: 'tidak', gong: 0, level: 0.92, bas: -7, iring: 0, basah: 0.16,
      akor: [0, 5, 3, 4, 5, 3, 4, 0],
      melodi: [
        [2, 4, 5, R, 7, R, 5, 4, 5, R, R, R, 4, R, R, R],
        [5, 7, 8, R, 7, 5, 7, R, 8, R, R, R, R, R, R, R],
        [7, R, 8, 9, 8, R, 7, 5, 7, 8, 7, R, 5, R, R, R],
        [5, 4, 2, R, 4, R, 2, 1, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Kerincing di etalase: kotekan gambang terang, motif pendek yang
       memantul seperti selendang dicoba di depan cermin. */
    'toko-tari': {
      bpm: 92, akar: 2, skala: PENTA, lead: 'gambang', irama: 'kotekan',
      perkusi: 'kerincing', gong: 32, level: 0.88, bas: -5, iring: 0, basah: 0.18,
      akor: [0, 3, 4, 3, 0, 4, 3, 0],
      melodi: [
        [7, 8, 7, R, 5, R, 7, R, 8, 9, 8, R, 7, R, R, R],
        [8, R, 7, 8, 10, R, 9, 8, 7, R, 8, R, R, R, R, R],
        [5, 7, 8, 9, 10, R, 9, 8, 9, 8, 7, 8, 7, R, R, R],
        [8, 7, 5, R, 7, R, 6, R, 5, R, R, R, R, R, R, R]
      ]
    },
    /* Paling ramai di v4, tetapi tetap di bawah dialog: ombak petikan
       tanpa putus, kecrek, melodi lebar lampu warna-warni. */
    'pasar-malam': {
      bpm: 104, akar: 0, skala: MAYOR, lead: 'gambang-suling', irama: 'ombak',
      perkusi: 'kecrek', gong: 32, level: 0.84, bas: -7, iring: 0, basah: 0.2,
      akor: [0, 4, 5, 3, 0, 5, 4, 0],
      melodi: [
        [7, R, 9, 11, 12, R, 11, 9, 11, R, 9, 7, 9, R, R, R],
        [9, R, 11, 12, 14, R, 12, 11, 12, R, R, R, 11, R, R, R],
        [12, 11, 12, 14, 12, R, 11, 9, 11, 12, 11, 9, 11, R, 9, R],
        [11, 9, 7, 9, 11, R, 9, R, 7, R, R, R, R, R, R, R]
      ]
    },
    /* Rel di bawah melodi: ketuk tak-tak pelan, petikan dorian yang
       menunggu, lalu berangkat tanpa buru-buru. */
    stasiun: {
      bpm: 84, akar: -5, skala: DORIAN, lead: 'kroncong', irama: 'ayun',
      perkusi: 'rel', gong: 0, level: 0.9, bas: -7, iring: 0, basah: 0.22,
      akor: [0, 6, 3, 6, 0, 3, 6, 0],
      melodi: [
        [4, R, R, 7, R, 6, R, 4, 5, R, R, R, R, R, R, R],
        [4, R, 6, 7, 9, R, 7, 6, 7, R, R, R, R, R, R, R],
        [7, R, 9, 10, 9, R, 7, 9, 10, 9, 7, 6, 7, R, R, R],
        [6, R, 4, 5, 4, R, 2, R, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Matahari dan rumput: nada berulang yang berlari pendek-pendek,
       bukan lagu panggung dan bukan halaman sekolah v2. */
    lapangan: {
      bpm: 100, akar: 7, skala: MAYOR, lead: 'gambang', irama: 'kroncong',
      perkusi: 'kecrek', gong: 0, level: 0.86, bas: -7, iring: -7, basah: 0.13,
      akor: [0, 3, 4, 3, 0, 4, 3, 0],
      melodi: [
        [4, 4, R, 5, 7, R, 7, 5, 4, R, 5, R, R, R, R, R],
        [5, 5, R, 7, 8, R, 7, 5, 7, R, R, R, R, R, R, R],
        [8, 7, 8, 9, 8, R, 7, 5, 7, 8, 7, 5, 4, R, 5, R],
        [7, 5, 4, 2, 4, R, 2, 1, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Gelembung dan gelas ukur: tetes gambang tinggi yang tempatnya
       sengaja tidak beraturan, di atas iringan hampir hening. */
    'lab-ipa': {
      bpm: 76, akar: 3, skala: PENTA, lead: 'tetes', irama: 'sepi',
      perkusi: 'tidak', gong: 0, level: 0.9, bas: -5, iring: 0, basah: 0.3,
      akor: [0, 2, 3, 2, 0, 3, 2, 0],
      melodi: [
        [10, R, R, 8, R, 11, R, R, 9, R, R, R, 10, R, R, R],
        [8, R, 10, R, R, 12, R, 11, R, R, 9, R, R, R, R, R],
        [11, R, R, 12, R, 10, R, 13, R, 12, R, R, 11, R, R, R],
        [10, R, 9, R, R, 8, R, R, 10, R, R, R, R, R, R, R]
      ]
    },
    /* Latihan di ruang musik: metronom kayu sangat pelan, petikan yang
       mencoba frasa yang sama lalu berani naik satu langkah. */
    'ruang-musik': {
      bpm: 88, akar: -2, skala: MAYOR, lead: 'kroncong', irama: 'kroncong',
      perkusi: 'metronom', gong: 0, level: 0.9, bas: -7, iring: 0, basah: 0.2,
      akor: [0, 3, 5, 4, 0, 3, 4, 0],
      melodi: [
        [4, R, 5, R, 7, R, 5, R, 4, R, 5, R, R, R, R, R],
        [4, R, 5, R, 7, R, 8, R, 7, R, 5, R, R, R, R, R],
        [7, 8, 9, R, 8, 7, 8, R, 9, R, 8, 7, 5, R, R, R],
        [7, R, 5, 4, 5, R, 2, R, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Tanah basah dan daun: suling bernafas, ayunan petikan jarang —
       kebun terdengar tumbuh, bukan sekadar taman yang lebih sepi. */
    kebun: {
      bpm: 68, akar: 0, skala: PENTA, lead: 'suling', irama: 'ayun',
      perkusi: 'tidak', gong: 32, level: 0.94, bas: -5, iring: 0, basah: 0.3,
      akor: [0, 3, 1, 3, 4, 3, 1, 0],
      melodi: [
        [5, R, R, 6, R, R, 7, R, 6, R, R, 5, R, R, R, R],
        [6, R, R, 7, R, 8, R, R, 7, R, 6, R, R, R, R, R],
        [7, R, R, 9, R, R, 8, R, 7, 8, 7, R, 6, R, R, R],
        [6, R, 5, R, 3, R, R, R, 5, R, R, R, R, R, R, R]
      ]
    },
    /* Rumah teman: lebih terang dan lebih banyak tertawa daripada rumah
       sendiri, petikan yang saling menyahut. */
    'rumah-rani': {
      bpm: 82, akar: 2, skala: MAYOR, lead: 'kroncong', irama: 'kroncong',
      perkusi: 'tidak', gong: 0, level: 0.92, bas: -7, iring: 0, basah: 0.15,
      akor: [0, 5, 4, 3, 0, 5, 3, 0],
      melodi: [
        [7, R, 5, 7, 8, R, 7, 5, 4, R, 5, R, R, R, R, R],
        [5, R, 7, 8, 9, R, 8, 7, 8, R, R, R, R, R, R, R],
        [8, 9, 8, 7, 8, 9, 11, R, 9, 8, 7, 8, 7, R, R, R],
        [7, 5, 4, 5, 2, R, 4, 2, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Gang sempit yang akrab: gambang berjalan, berhenti menyapa,
       berjalan lagi — tidak ada nada yang berlari. */
    gang: {
      bpm: 78, akar: -3, skala: PENTA, lead: 'gambang', irama: 'ayun',
      perkusi: 'tidak', gong: 32, level: 0.9, bas: -5, iring: 0, basah: 0.2,
      akor: [0, 4, 3, 4, 0, 3, 4, 0],
      melodi: [
        [5, R, 6, R, 5, 3, R, R, 5, R, 7, R, R, R, R, R],
        [6, R, 7, 8, 7, R, 6, 5, 6, R, R, R, R, R, R, R],
        [7, R, 8, 7, 9, R, 8, 7, 6, 7, 6, 5, 6, R, R, R],
        [6, 5, 3, R, 5, R, 3, 2, 5, R, R, R, R, R, R, R]
      ]
    },
    /* Aula sekolah: pertunjukan generik yang hangat — kotekan dan
       gendang latihan, lebih kecil dan lebih dekat daripada panggung v2. */
    'aula-sekolah': {
      bpm: 96, akar: 5, skala: PENTA, lead: 'gambang-suling', irama: 'kotekan',
      perkusi: 'gendang-latihan', gong: 16, level: 0.86, bas: -5, iring: 0, basah: 0.26,
      akor: [0, 3, 0, 4, 3, 0, 4, 0],
      melodi: [
        [5, R, 7, 8, 9, R, 8, 7, 8, R, 7, 5, 7, R, R, R],
        [7, R, 8, 9, 10, R, 9, 8, 9, R, R, R, R, R, R, R],
        [9, 8, 9, 10, 11, R, 10, 9, 10, 9, 8, 9, 8, R, 7, R],
        [8, 7, 5, 7, 8, R, 7, R, 5, R, R, R, R, R, R, R]
      ]
    },
    /* Semester baru: seragam rapi dan buku belum dilipat — cerah,
       berangkat, sedikit gugup di frasa ketiga lalu mantap. */
    semester: {
      bpm: 98, akar: 0, skala: MAYOR, lead: 'gambang', irama: 'kroncong',
      perkusi: 'kecrek', gong: 0, level: 0.88, bas: -7, iring: -7, basah: 0.15,
      akor: [0, 4, 3, 4, 5, 3, 4, 0],
      melodi: [
        [0, R, 4, R, 7, R, 8, 7, 5, R, 7, R, R, R, R, R],
        [4, R, 7, 8, 9, R, 8, 7, 8, R, R, R, R, R, R, R],
        [8, R, 7, 8, 9, 11, 9, R, 8, 9, 8, 7, 5, R, 7, R],
        [8, 7, 5, 4, 5, 2, 4, 2, 0, R, R, R, R, R, R, R]
      ]
    },
    /* Lagu hujan v4: tetes di talang dan genangan, dorian rendah,
       frasa yang tidak pernah menyelesaikan kalimatnya buru-buru. */
    hujan: {
      bpm: 63, akar: -8, skala: DORIAN, lead: 'tetes', irama: 'sepi',
      perkusi: 'tidak', gong: 0, level: 0.92, bas: 0, iring: 7, basah: 0.36,
      akor: [0, 6, 3, 6, 0, 3, 6, 0],
      melodi: [
        [11, R, R, 9, R, 10, R, R, 7, R, R, R, 9, R, R, R],
        [10, R, R, 11, R, R, 9, R, 10, R, 7, R, R, R, R, R],
        [12, R, 11, R, R, 10, R, 9, R, 10, R, R, 11, R, R, R],
        [9, R, R, 7, R, 5, R, R, 7, R, R, R, R, R, R, R]
      ]
    }
  };
  var LOKASI_V4 = ['museum', 'toko-kain', 'toko-tari', 'pasar-malam', 'stasiun',
    'lapangan', 'lab-ipa', 'ruang-musik', 'kebun', 'rumah-rani', 'gang', 'aula-sekolah'];
  var DALAM_RUANGAN = { museum: 1, 'toko-kain': 1, 'toko-tari': 1, 'lab-ipa': 1,
    'ruang-musik': 1, 'rumah-rani': 1, 'aula-sekolah': 1, semester: 1 };

  function degreeSemi(skala, deg) {
    var n = skala.length, oct = Math.floor(deg / n);
    return skala[deg - oct * n] + oct * 12;
  }
  function freqDef(def, deg) {
    return BASE * Math.pow(2, (def.akar + degreeSemi(def.skala, deg)) / 12);
  }
  function chordTones(def, rootDeg) {
    return def.skala.length === 5
      ? [rootDeg, rootDeg + 2, rootDeg + 3, rootDeg + 5]
      : [rootDeg, rootDeg + 2, rootDeg + 4, rootDeg + 7];
  }

  /* ---------------- adegan ambience v4 ---------------- */
  function lap(type, f, q, gain, hp, lfoRate, lfoDepth) {
    return { type: type, f: f, q: q, gain: gain, hp: hp || 0,
             lfoRate: lfoRate || 0, lfoDepth: lfoDepth || 0 };
  }
  function ev(kind, min, maks, vel) { return { kind: kind, min: min, maks: maks, vel: vel }; }

  var SCENES = {
    museum: { // ruang tinggi: dengung halus, langkah marmer, label dibalik
      lapisan: [lap('lowpass', 220, 0.5, 0.008), lap('bandpass', 420, 0.7, 0.005, 0, 0.04, 0.002)],
      kejadian: [ev('langkah-marmer', 7, 15, 0.03), ev('halaman', 10, 20, 0.028),
                 ev('murmur', 14, 28, 0.016), ev('jam', 12, 24, 0.014)]
    },
    'toko-kain': {
      lapisan: [lap('lowpass', 260, 0.5, 0.009), lap('bandpass', 520, 0.5, 0.008, 0, 0.06, 0.003)],
      kejadian: [ev('kain', 5, 11, 0.045), ev('gunting', 12, 24, 0.035),
                 ev('murmur', 8, 16, 0.02), ev('kantong', 14, 28, 0.035)]
    },
    'toko-tari': {
      lapisan: [lap('lowpass', 260, 0.5, 0.009), lap('bandpass', 560, 0.5, 0.008, 0, 0.06, 0.003)],
      kejadian: [ev('kerincing', 6, 13, 0.035), ev('selendang', 6, 12, 0.04),
                 ev('gambang-jauh', 14, 28, 0.03), ev('kantong', 12, 24, 0.035)]
    },
    'pasar-malam': { // gumam, wajan jauh, kerincing wahana, jangkrik di tepi
      lapisan: [lap('bandpass', 540, 0.45, 0.032, 0, 0.07, 0.01), lap('lowpass', 220, 0.5, 0.013)],
      kejadian: [ev('murmur', 3, 7, 0.036), ev('wajan-jauh', 6, 13, 0.028),
                 ev('kerincing', 8, 16, 0.028), ev('koin-jauh', 7, 15, 0.038),
                 ev('langkah', 4, 9, 0.03), ev('jangkrik', 9, 18, 0.011)]
    },
    stasiun: { // dengung peron, roda koper, bel dua nada, kereta jarang
      lapisan: [lap('lowpass', 190, 0.5, 0.03), lap('bandpass', 460, 0.5, 0.012, 0, 0.05, 0.004)],
      kejadian: [ev('roda-koper', 6, 13, 0.04), ev('langkah-marmer', 5, 11, 0.032),
                 ev('bel-stasiun', 22, 45, 0.04), ev('kereta', 30, 65, 0.055),
                 ev('murmur', 7, 15, 0.024)]
    },
    lapangan: {
      lapisan: [lap('lowpass', 640, 0.4, 0.013, 0, 0.05, 0.005)],
      kejadian: [ev('burung', 4, 10, 0.028), ev('anak-jauh', 5, 11, 0.03),
                 ev('bola', 8, 17, 0.035), ev('peluit-jauh', 25, 50, 0.02),
                 ev('daun', 6, 13, 0.032)]
    },
    'lab-ipa': { // kipas, gelas kaca, tetes keran — sepi yang penasaran
      lapisan: [lap('lowpass', 280, 0.5, 0.01), lap('bandpass', 360, 0.8, 0.006, 0, 0.09, 0.0025)],
      kejadian: [ev('gelas', 8, 18, 0.03), ev('tetes', 6, 14, 0.024),
                 ev('halaman', 9, 18, 0.03), ev('jam', 12, 24, 0.014)]
    },
    'ruang-musik': {
      lapisan: [lap('lowpass', 250, 0.5, 0.008)],
      kejadian: [ev('latihan-jauh', 9, 19, 0.035), ev('metronom-jauh', 16, 32, 0.022),
                 ev('kursi', 12, 25, 0.028), ev('halaman', 10, 20, 0.028)]
    },
    kebun: {
      lapisan: [lap('lowpass', 560, 0.4, 0.011, 0, 0.045, 0.005)],
      kejadian: [ev('burung', 3, 8, 0.032), ev('daun', 5, 11, 0.036),
                 ev('siram', 14, 30, 0.03), ev('tanah', 11, 22, 0.03),
                 ev('jangkrik', 5, 10, 0.012)]
    },
    'rumah-rani': { // kipas, jam, piring dan halaman — rumah yang lain
      lapisan: [lap('lowpass', 250, 0.5, 0.009), lap('bandpass', 340, 0.8, 0.006, 0, 0.1, 0.0025)],
      kejadian: [ev('jam', 7, 14, 0.02), ev('piring', 12, 26, 0.028),
                 ev('halaman', 14, 28, 0.032), ev('burung', 12, 24, 0.016)]
    },
    gang: { // langkah dekat, pagar, kendaraan pelan di ujung, daun
      lapisan: [lap('lowpass', 300, 0.5, 0.014), lap('bandpass', 500, 0.5, 0.008, 0, 0.06, 0.003)],
      kejadian: [ev('langkah', 5, 11, 0.034), ev('pagar', 16, 34, 0.032),
                 ev('kendaraan', 14, 30, 0.035), ev('burung', 6, 14, 0.024),
                 ev('daun', 8, 16, 0.03)]
    },
    'aula-sekolah': {
      lapisan: [lap('bandpass', 460, 0.45, 0.024, 0, 0.05, 0.007), lap('lowpass', 210, 0.5, 0.01)],
      kejadian: [ev('murmur', 4, 9, 0.03), ev('kursi', 8, 17, 0.032),
                 ev('selendang', 10, 20, 0.03), ev('tepuk-lembut', 24, 50, 0.038)]
    },
    semester: { // lorong hari pertama: tas, kertas, lonceng sangat jarang
      lapisan: [lap('bandpass', 700, 0.45, 0.021, 0, 0.06, 0.007), lap('lowpass', 300, 0.5, 0.009)],
      kejadian: [ev('anak-jauh', 3, 8, 0.032), ev('langkah', 4, 9, 0.03),
                 ev('halaman', 7, 15, 0.034), ev('resleting', 12, 25, 0.03),
                 ev('lonceng-jauh', 40, 80, 0.04)]
    },
    hujan: { // atap, talang, genangan — bukan badai
      lapisan: [lap('lowpass', 920, 0.4, 0.05, 270), lap('bandpass', 2300, 0.4, 0.012)],
      kejadian: [ev('tetes', 1.5, 4, 0.03), ev('talang', 5, 11, 0.028)]
    }
  };
  var WEATHER = {
    mendung: { lapisan: [lap('lowpass', 520, 0.4, 0.014, 0, 0.06, 0.007)],
               kejadian: [ev('daun', 6, 13, 0.035)] },
    gerimis: { lapisan: [lap('lowpass', 1100, 0.4, 0.02, 340), lap('bandpass', 2800, 0.4, 0.006)],
               kejadian: [ev('tetes', 2, 5, 0.028)] },
    hujan: SCENES.hujan,
    'hujan-deras': {
      lapisan: [lap('lowpass', 850, 0.4, 0.075, 240), lap('bandpass', 2200, 0.4, 0.02)],
      kejadian: [ev('tetes', 1, 3, 0.032), ev('talang', 3, 7, 0.032),
                 ev('petir-jauh', 25, 60, 0.045)]
    },
    /* Banjir ringan yang aman: air pelan di selokan dan langkah hati-hati,
       tanpa bunyi bahaya dan tanpa sirene. */
    'banjir-ringan': {
      lapisan: [lap('lowpass', 700, 0.4, 0.032, 200, 0.07, 0.008),
                lap('bandpass', 1500, 0.4, 0.009, 0, 0.11, 0.003)],
      kejadian: [ev('tetes', 2, 6, 0.026), ev('ciprat', 7, 15, 0.03),
                 ev('talang', 6, 13, 0.026)]
    }
  };
  var WEATHER_ALIAS = {
    cerah: null, panas: null, terang: null, tidak: null, '': null,
    berawan: 'mendung', angin: 'mendung', 'hujan-ringan': 'gerimis',
    rintik: 'gerimis', 'hujan-lebat': 'hujan-deras', deras: 'hujan-deras',
    badai: 'hujan-deras', banjir: 'banjir-ringan', genangan: 'banjir-ringan'
  };

  /* ---------------- mengenali id ---------------- */
  function normalId(x) {
    return String(x == null ? '' : x).toLowerCase().trim()
      .replace(/[\s_]+/g, '-').replace(/^bg-/, '').replace(/\.(webp|png|jpg)$/, '');
  }
  /* Yang khusus dan panjang dulu: 'pasar-malam' bukan pasar + malam,
     'aula-sekolah' bukan sekolah, 'stasiun-hujan' tetap stasiun. */
  var V4_RULES = [
    [/pasar-malam/, 'pasar-malam'], [/rumah-rani/, 'rumah-rani'],
    [/aula-sekolah|(^|-)aula($|-)/, 'aula-sekolah'],
    [/lab-ipa|laboratorium|(^|-)lab($|-)/, 'lab-ipa'],
    [/ruang-musik/, 'ruang-musik'],
    [/toko-tari|perlengkapan-tari/, 'toko-tari'],
    [/toko-kain|(^|-)kain($|-)/, 'toko-kain'],
    [/stasiun|(^|-)kereta($|-)|peron/, 'stasiun'],
    [/museum/, 'museum'], [/lapangan/, 'lapangan'],
    [/(^|-)kebun($|-)/, 'kebun'], [/(^|-)gang($|-)/, 'gang'],
    [/semester/, 'semester'], [/hujan|banjir/, 'hujan']
  ];
  function waktuDari(id) {
    if (id === 'pasar-malam' || /-pasar-malam$/.test(id)) return 'malam';
    var m = /-(pagi|siang|sore|malam)$/.exec(id);
    return m ? m[1] : null;
  }
  function resolveV4(x) {
    var id = normalId(x);
    if (!id) return null;
    for (var i = 0; i < V4_RULES.length; i++) {
      if (V4_RULES[i][0].test(id)) {
        var nama = V4_RULES[i][1];
        return { id: nama, ambience: nama, track: nama,
                 waktu: waktuDari(id) || (nama === 'pasar-malam' ? 'malam' : null) };
      }
    }
    return null;
  }
  /* Tanpa v3: lokasi lama ke adegan v4 terdekat, supaya dunia tidak bisu. */
  var LAMA_KE_V4 = [
    [/perpustakaan/, 'museum', 0.8], [/pemulihan|klinik|cedera/, 'kebun', 0.55],
    [/ancol|pantai|laut/, 'lapangan', 0.7], [/panggung|walkot|lomba|festival/, 'aula-sekolah', 1],
    [/sanggar|ruang-ganti|latihan/, 'ruang-musik', 0.85],
    [/kantin/, 'semester', 1.1], [/kelas|sekolah|(^|-)sd($|-)|(^|-)smp($|-)/, 'semester', 0.8],
    [/pasar|warung/, 'pasar-malam', 0.7], [/halte|transportasi|angkutan|jalan/, 'stasiun', 0.8],
    [/taman|halaman|teras/, 'kebun', 0.9],
    [/kamar|dapur|ruang-keluarga|rumah/, 'rumah-rani', 0.8]
  ];
  function resolveLamaTanpaV3(x) {
    var id = normalId(x);
    for (var i = 0; i < LAMA_KE_V4.length; i++) {
      if (LAMA_KE_V4[i][0].test(id)) {
        return { id: id, ambience: LAMA_KE_V4[i][1], intensitas: LAMA_KE_V4[i][2],
                 waktu: waktuDari(id) };
      }
    }
    return null;
  }

  /* ---------------- konteks & bus v4 ---------------- */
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
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6) * 0.55;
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
    ambGain = ctx.createGain(); ambGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.connect(master);
    if (ctx.createConvolver) {
      musicVerb = ctx.createConvolver(); musicVerb.buffer = impulse();
      musicVerb.connect(musicGain); // gaung ikut volume musik
    }
    applyVolumes(true);
    return ctx;
  }
  function volumesKini() {
    var v = (base.getVolumes && base.getVolumes()) || {};
    return { music: angka(v.music, 0.7), sfx: angka(v.sfx, 0.9), mute: !!v.mute,
             ambience: typeof v.ambience === 'number' ? v.ambience : ambienceVol };
  }
  function applyVolumes(instan) {
    if (!ctx) return;
    var v = volumesKini(), t = now(), tc = instan ? 0.001 : 0.06;
    master.gain.setTargetAtTime(v.mute ? 0 : 0.9, t, tc);
    musicGain.gain.setTargetAtTime(clamp(v.music, 0, 1) * 0.85, t, tc);
    ambGain.gain.setTargetAtTime(clamp(v.ambience, 0, 1) * 0.9, t, tc);
    sfxGain.gain.setTargetAtTime(clamp(v.sfx, 0, 1) * 0.9, t, tc);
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

  /* ---------------- alat bunyi (keluarga v2/v3, sintesis sendiri) ---------------- */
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
  function gambang(f, at, vel, dest, dur) {
    dur = dur || 1.8;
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
    var g2 = ctx.createGain(); g2.gain.value = 0.3;
    o.connect(g); o2.connect(g2); g2.connect(g);
    [o, o2].forEach(function (s) { s.start(at); s.stop(at + dur + 0.05); });
    bersihkan([o, o2], [g, g2]);
  }
  function kenong(f, at, vel, dest, dur) {
    dur = dur || 2.4;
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
  function kerincingBunyi(at, vel, dest, n) {
    for (var i = 0; i < (n || 6); i++) {
      kenong(5200 + Math.random() * 2600, at + i * 0.045 + Math.random() * 0.02,
        vel * (0.6 + Math.random() * 0.5), dest, 0.35);
    }
  }

  /* Kejadian ambience: pelan semua, tidak ada suara orang. */
  var KEJADIAN = {
    burung: function (t, d, v) {
      var f = 2600 + Math.random() * 1200, n = 2 + Math.floor(Math.random() * 2);
      for (var i = 0; i < n; i++) nada(f, t + i * 0.16, v, d, 0.12, 'sine', f * 1.24, 0.02);
    },
    jangkrik: function (t, d, v) {
      for (var i = 0; i < 3; i++) nada(4300, t + i * 0.07, v, d, 0.05, 'sine', null, 0.008);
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
    'langkah-marmer': function (t, d, v) { // lebih keras dan bergaung pendek
      for (var i = 0; i < 3; i++) {
        ketuk(t + i * 0.42, v, d, 240, 0.08);
        desis(t + i * 0.42, 0.3, 'bandpass', 1900, 0.7, v * 0.3, d, 1200, 0.02);
      }
    },
    halaman: function (t, d, v) { kertas(t, v, d); },
    jam: function (t, d, v) { ketuk(t, v, d, 900, 0.04); ketuk(t + 0.5, v * 0.85, d, 760, 0.04); },
    kain: function (t, d, v) { // gulungan dibuka, kain jatuh lembut di meja
      desis(t, 0.7, 'bandpass', 800, 0.5, v, d, 1900, 0.2);
      desis(t + 0.55, 0.35, 'lowpass', 500, 0.5, v * 0.6, d, 320, 0.08);
    },
    gunting: function (t, d, v) {
      for (var i = 0; i < 3; i++) {
        desis(t + i * 0.22, 0.07, 'highpass', 4200, 0.7, v, d);
        ketuk(t + i * 0.22 + 0.05, v * 0.6, d, 1500, 0.03);
      }
    },
    kerincing: function (t, d, v) { kerincingBunyi(t, v, d, 6); },
    selendang: function (t, d, v) { desis(t, 0.75, 'bandpass', 1200, 0.5, v, d, 2500, 0.28); },
    'gambang-jauh': function (t, d, v) {
      var skala = [7, 9, 12, 14, 16], a = Math.floor(Math.random() * 3);
      [0, 1, 2].forEach(function (i) { gambang(freqSemi(skala[a + i] || 12), t + i * 0.34, v, d, 1.4); });
    },
    kantong: function (t, d, v) {
      for (var i = 0; i < 3; i++) {
        desis(t + i * 0.11, 0.1, 'bandpass', 1400 + Math.random() * 1400, 0.6, v, d, 2600);
      }
    },
    'koin-jauh': function (t, d, v) {
      kenong(freqSemi(24), t, v, d, 0.7); kenong(freqSemi(31), t + 0.08, v * 0.7, d, 0.8);
    },
    'wajan-jauh': function (t, d, v) { desis(t, 1.1, 'highpass', 3400, 0.5, v, d, null, 0.3); },
    'roda-koper': function (t, d, v) {
      for (var i = 0; i < 6; i++) ketuk(t + i * 0.17, v * (i % 2 ? 0.7 : 1), d, 180, 0.06);
    },
    'bel-stasiun': function (t, d, v) { // dua nada karangan sendiri, tanpa suara
      kenong(freqSemi(16), t, v, d, 1.6); kenong(freqSemi(12), t + 0.38, v * 0.9, d, 2.0);
    },
    kereta: function (t, d, v) { // datang pelan, rel, lalu angin rem yang lembut
      desis(t, 4.2, 'lowpass', 520, 0.5, v, d, 300, 1.6);
      for (var i = 0; i < 5; i++) {
        ketuk(t + 0.8 + i * 0.55, v * 0.7, d, 150, 0.09);
        ketuk(t + 0.94 + i * 0.55, v * 0.55, d, 170, 0.09);
      }
      desis(t + 3.4, 1.0, 'bandpass', 2600, 0.5, v * 0.35, d, 1500, 0.25);
    },
    kendaraan: function (t, d, v) {
      desis(t, 2.8, 'lowpass', 620, 0.5, v, d, 340, 1.15);
      desis(t + 0.4, 2.0, 'bandpass', 900, 0.4, v * 0.35, d, 600, 0.9);
    },
    bola: function (t, d, v) {
      ketuk(t, v, d, 120, 0.16); ketuk(t + 0.55, v * 0.75, d, 112, 0.15);
    },
    'peluit-jauh': function (t, d, v) { // sangat pelan, bukan perintah
      nada(2350, t, v, d, 0.22, 'sine', 2280, 0.03);
    },
    gelas: function (t, d, v) {
      kenong(freqSemi(28), t, v, d, 0.9);
      if (Math.random() < 0.6) kenong(freqSemi(33), t + 0.16, v * 0.7, d, 0.8);
    },
    tetes: function (t, d, v) {
      var f = 1300 + Math.random() * 1100;
      nada(f, t, v, d, 0.16, 'sine', f * 0.72, 0.006);
    },
    talang: function (t, d, v) {
      for (var i = 0; i < 4; i++) {
        nada(980 + i * 90, t + i * 0.19, v * (1 - i * 0.12), d, 0.15, 'sine', 720 + i * 70, 0.006);
      }
    },
    ciprat: function (t, d, v) { // langkah hati-hati di air dangkal
      desis(t, 0.3, 'bandpass', 1100, 0.5, v, d, 1900, 0.04);
      desis(t + 0.45, 0.26, 'bandpass', 980, 0.5, v * 0.8, d, 1700, 0.04);
    },
    'petir-jauh': function (t, d, v) { desis(t, 2.6, 'lowpass', 140, 0.5, v, d, 90, 0.45); },
    'latihan-jauh': function (t, d, v) { // frasa dicoba di ruangan sebelah
      [12, 14, 16, 14].forEach(function (s, i) { petik(freqSemi(s), t + i * 0.32, v, d); });
    },
    'metronom-jauh': function (t, d, v) {
      for (var i = 0; i < 4; i++) ketuk(t + i * 0.5, v * (i ? 0.75 : 1), d, 820, 0.04);
    },
    kursi: function (t, d, v) {
      desis(t, 0.28, 'bandpass', 420, 0.7, v, d, 300, 0.05);
      ketuk(t + 0.28, v * 0.8, d, 150, 0.09);
    },
    siram: function (t, d, v) { desis(t, 1.6, 'bandpass', 2400, 0.45, v, d, 1800, 0.35); },
    tanah: function (t, d, v) {
      ketuk(t, v, d, 95, 0.14);
      desis(t + 0.06, 0.3, 'lowpass', 600, 0.5, v * 0.7, d, 380, 0.05);
    },
    piring: function (t, d, v) {
      kenong(freqSemi(26), t, v, d, 0.5); ketuk(t + 0.09, v * 0.7, d, 320, 0.07);
    },
    pagar: function (t, d, v) {
      ketuk(t, v, d, 210, 0.09); kenong(freqSemi(18), t + 0.05, v * 0.45, d, 0.7);
      ketuk(t + 0.4, v * 0.8, d, 190, 0.1);
    },
    resleting: function (t, d, v) { desis(t, 0.3, 'bandpass', 2600, 1.2, v, d, 3400, 0.04); },
    'lonceng-jauh': function (t, d, v) {
      kenong(freqSemi(19), t, v, d, 2.6); kenong(freqSemi(19), t + 0.7, v * 0.8, d, 2.6);
    },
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
    if (def.lfoRate) {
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
  function fadeOutNode(benda, detik) {
    if (benda.mati || benda.endAt) return;
    var t = now(), p = benda.gain.gain;
    if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t);
    else { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); }
    p.linearRampToValueAtTime(0.0001, t + detik);
    benda.endAt = t + detik;
  }
  function currentScene(slot) {
    var s = slots[slot];
    for (var i = s.length - 1; i >= 0; i--) if (!s[i].endAt && !s[i].mati) return s[i];
    return null;
  }
  function pindahSlot(slot, nama, def, intensitas, fade) {
    if (!ctx) return;
    var kini = currentScene(slot);
    if (kini && kini.nama === nama) {
      if (kini.intensitas !== intensitas) {
        kini.intensitas = intensitas;
        kini.gain.gain.setTargetAtTime(Math.max(0.0002, intensitas), now(), 0.4);
      }
      return;
    }
    slots[slot].slice().forEach(function (s) { fadeOutNode(s, fade); });
    if (!nama) return;
    while (slots[slot].length >= 2) killScene(slot, slots[slot][0]);
    startScene(slot, nama, def, intensitas, fade + 0.2);
  }
  /* Hujan di dalam ruangan teredam; banjir ringan di dalam nyaris hanya
     terdengar dari jendela. */
  function faktorCuaca() {
    if (!ambienceKini || !DALAM_RUANGAN[ambienceKini]) return 1;
    return cuacaKini === 'banjir-ringan' ? 0.3 : 0.5;
  }
  function terapkanCuacaV4(fade) {
    if (!started) return;
    pindahSlot('cuaca', cuacaPemilik === 'v4' ? cuacaKini : null,
      cuacaKini ? WEATHER[cuacaKini] : null,
      clamp(cuacaIntensitas * faktorCuaca(), 0, 1.4), fade || 1.8);
  }

  /* ---------------- mesin lagu v4 ---------------- */
  function scheduleStep(track, at) {
    var def = track.def, s = track.step, dest = track.gain;
    var langkah = 60 / def.bpm / 2;
    var pos = s % 8, birama = Math.floor(s / 8) % 8;
    var akarAkor = def.akor[birama];
    var nadaAkor = chordTones(def, akarAkor + def.iring), i;

    var frasa = def.melodi[Math.floor(s / 16) % def.melodi.length];
    var deg = frasa[s % 16];
    if (typeof deg === 'number') {
      var f = freqDef(def, deg);
      var aksen = pos === 0 ? 1.08 : (s % 2 ? 0.9 : 1);
      if (def.lead === 'suling') suling(f, at, 0.105 * aksen, dest, langkah * 3.2);
      else if (def.lead === 'kroncong') petik(f, at, 0.17 * aksen, dest);
      else if (def.lead === 'tetes') gambang(f, at, 0.11 * aksen, dest, 1.5);
      else {
        gambang(f, at, 0.145 * aksen, dest);
        if (def.lead === 'gambang-suling' && s % 2 === 0) suling(f, at + 0.02, 0.038, dest, langkah * 2.6);
      }
    }
    if (def.irama === 'kroncong') {
      if (pos === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.13, dest, 2.2);
      if (pos === 4) bas(freqDef(def, chordTones(def, akarAkor)[2] + def.bas), at, 0.1, dest, 2.0);
      if (pos === 2 || pos === 6) petik(freqDef(def, nadaAkor[0]), at, 0.075, dest);
      if (pos === 3 || pos === 7) for (i = 0; i < 3; i++) petik(freqDef(def, nadaAkor[i + 1]), at + i * 0.013, 0.04, dest);
    } else if (def.irama === 'ayun') {
      if (pos === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.125, dest, 3.0);
      if (pos % 2 === 0) petik(freqDef(def, nadaAkor[[0, 1, 2, 1][pos / 2]]), at, 0.06, dest);
      if (pos === 7 && birama % 2 === 1) gambang(freqDef(def, nadaAkor[3]), at, 0.045, dest, 1.6);
    } else if (def.irama === 'ombak') {
      if (pos === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.12, dest, 2.6);
      if (pos === 4) bas(freqDef(def, chordTones(def, akarAkor)[2] + def.bas), at, 0.09, dest, 2.2);
      petik(freqDef(def, nadaAkor[[0, 1, 2, 3, 2, 1, 2, 1][pos]]), at, 0.05, dest);
    } else if (def.irama === 'kotekan') {
      if (pos === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.12, dest, 2.4);
      gambang(freqDef(def, s % 2 === 0 ? nadaAkor[0] : nadaAkor[2]), at, s % 2 === 0 ? 0.055 : 0.042, dest, 1.1);
      if (pos === 7) kenong(freqDef(def, nadaAkor[3]), at, 0.045, dest, 1.8);
    } else { // sepi
      if (pos === 0) bas(freqDef(def, akarAkor + def.bas), at, 0.115, dest, 3.6);
      if (pos === 4 && birama % 2 === 0) petik(freqDef(def, nadaAkor[1]), at, 0.05, dest);
      if (pos === 6 && birama % 2 === 1) petik(freqDef(def, nadaAkor[2]), at, 0.045, dest);
    }
    if (def.perkusi === 'kecrek') {
      if (pos === 2 || pos === 6) desis(at, 0.07, 'highpass', 6000, 0.7, 0.016, dest);
    } else if (def.perkusi === 'rel') { // tak-tak ... tak-tak, jauh di bawah melodi
      if (pos === 0 || pos === 4) { ketuk(at, 0.045, dest, 165, 0.08); ketuk(at + langkah * 0.42, 0.035, dest, 180, 0.08); }
    } else if (def.perkusi === 'metronom') {
      if (pos % 2 === 0) ketuk(at, pos === 0 ? 0.035 : 0.024, dest, 820, 0.04);
    } else if (def.perkusi === 'kerincing') {
      if (pos === 6 && birama % 2 === 1) kerincingBunyi(at, 0.02, dest, 4);
    } else if (def.perkusi === 'gendang-latihan') {
      if (pos === 0) ketuk(at, 0.075, dest, 148, 0.24);
      if (pos === 4) ketuk(at, 0.045, dest, 235, 0.12);
    }
    if (def.gong && s % def.gong === 0) kenong(freqDef(def, def.bas), at, 0.07, dest, 4.2);
    track.step++;
  }
  function killTrack(track) {
    if (track.mati) return;
    track.mati = true;
    putus(track.gain); if (track.basah) putus(track.basah);
    tracks = tracks.filter(function (t) { return t !== track; });
  }
  function trackHidup() {
    for (var i = tracks.length - 1; i >= 0; i--) if (!tracks[i].endAt && !tracks[i].mati) return tracks[i];
    return null;
  }
  function pindahMusik(nama, fade) {
    if (!ctx) return;
    var kini = trackHidup();
    if (kini && kini.name === nama) return;
    tracks.slice().forEach(function (t) { fadeOutNode(t, fade || 1.7); });
    if (!nama) return;
    while (tracks.length >= 2) killTrack(tracks[0]);
    var def = DEFS[nama];
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now());
    gain.gain.linearRampToValueAtTime(def.level, now() + (fade || 1.7) + 0.2);
    gain.connect(musicGain);
    var basah = null;
    if (musicVerb) {
      basah = ctx.createGain(); basah.gain.value = def.basah;
      gain.connect(basah); basah.connect(musicVerb);
    }
    tracks.push({ name: nama, def: def, gain: gain, basah: basah, step: 0,
                  nextAt: now() + 0.08, endAt: 0, mati: false });
  }
  function tickScheduler() {
    if (!ctx) return;
    var t = now();
    tracks.slice().forEach(function (track) {
      if (track.endAt && t > track.endAt + 0.15) { killTrack(track); return; }
      if (track.nextAt < t - 0.1) track.nextAt = t + 0.06; // tab tidur: lewati
      var langkah = 60 / track.def.bpm / 2;
      var batas = track.endAt ? Math.min(t + 0.3, track.endAt) : t + 0.3;
      var jaga = 0;
      while (track.nextAt < batas && jaga++ < 16) {
        scheduleStep(track, track.nextAt);
        track.nextAt += langkah;
      }
    });
    ['lokasi', 'cuaca'].forEach(function (slot) {
      slots[slot].slice().forEach(function (scene) {
        if (scene.endAt && t > scene.endAt + 0.15) { killScene(slot, scene); return; }
        if (scene.endAt) return;
        scene.kejadian.forEach(function (k) {
          if (k.nextAt < t - 0.1) k.nextAt = t + jarakBerikut(k.def) * 0.5;
          if (k.nextAt > t + 0.25) return;
          var kind = k.def.kind, at = Math.max(k.nextAt, t + 0.02);
          k.nextAt = at + jarakBerikut(k.def);
          if (waktuKini === 'malam' && kind === 'burung') kind = 'jangkrik';
          if (kind === 'jangkrik' && k.def.kind === 'jangkrik' &&
              waktuKini !== 'malam' && waktuKini !== 'sore') return;
          if (KEJADIAN[kind]) KEJADIAN[kind](at, scene.gain, k.def.vel);
        });
      });
    });
  }

  /* ---------------- SFX v4 ----------------
     g = geseran nada dari opts.tingkat. Gagal tetap bunyi lama yang lembut;
     tidak ada bunyi hukuman, sirene, atau peluit keras di sini. */
  var SFX = {
    /* dua belas mini game baru, satu bunyi khas masing-masing */
    'koreografi-bebas': function (t, g) { // gerakan diletakkan, selendang menyusul
      gambang(freqSemi(12 + g), t, 0.13, sfxGain, 1.3);
      desis(t + 0.05, 0.45, 'bandpass', 1200, 0.5, 0.05, sfxGain, 2400, 0.15);
      gambang(freqSemi(16 + g), t + 0.16, 0.1, sfxGain, 1.4);
    },
    'sahut-irama': function (t, g) { // ketukan dijawab ketukan yang lebih tinggi
      ketuk(t, 0.12, sfxGain, 210, 0.1);
      gambang(freqSemi(12 + g), t + 0.14, 0.14, sfxGain, 1.2);
      ketuk(t + 0.14, 0.07, sfxGain, 260, 0.09);
    },
    'manajemen-pertunjukan': function (t) { // daftar dicentang, tirai siap
      kertas(t, 0.06, sfxGain);
      ketuk(t + 0.18, 0.07, sfxGain, 1100, 0.04);
      gambang(freqSemi(12), t + 0.24, 0.11, sfxGain, 1.3);
      gambang(freqSemi(19), t + 0.34, 0.1, sfxGain, 1.6);
    },
    'antrean-kantin': function (t, g) { // nampan maju satu langkah
      ketuk(t, 0.08, sfxGain, 320, 0.07);
      kenong(freqSemi(19 + g), t + 0.08, 0.07, sfxGain, 0.8);
      desis(t + 0.02, 0.18, 'bandpass', 900, 0.6, 0.04, sfxGain, 1400, 0.04);
    },
    'resep-bertahap': function (t, g) { // bahan masuk, diaduk, tahap selesai
      ketuk(t, 0.08, sfxGain, 260, 0.09);
      desis(t + 0.08, 0.35, 'bandpass', 700, 0.5, 0.045, sfxGain, 1100, 0.1);
      gambang(freqSemi(9 + g), t + 0.3, 0.11, sfxGain, 1.3);
    },
    'rias-panggung': function (t) { // kuas bedak, lalu cermin kecil berbunyi
      desis(t, 0.3, 'bandpass', 2600, 0.5, 0.04, sfxGain, 1800, 0.1);
      desis(t + 0.22, 0.24, 'bandpass', 2200, 0.5, 0.035, sfxGain, 3000, 0.08);
      kenong(freqSemi(24), t + 0.48, 0.06, sfxGain, 1.3);
    },
    perpustakaan: function (t, g) { // buku ditarik, label ketemu
      desis(t, 0.22, 'bandpass', 600, 0.6, 0.06, sfxGain, 1000, 0.05);
      ketuk(t + 0.2, 0.08, sfxGain, 180, 0.1);
      gambang(freqSemi(12 + g), t + 0.28, 0.1, sfxGain, 1.2);
    },
    'eksperimen-ipa': function (t, g) { // tetes, gelembung naik, gelas berdenting
      [0, 0.14, 0.26].forEach(function (d, i) {
        nada(820 + i * 260 + g * 30, t + d, 0.07, sfxGain, 0.2, 'sine', 1250 + i * 320, 0.01);
      });
      kenong(freqSemi(28), t + 0.4, 0.06, sfxGain, 1.0);
    },
    'peta-jakarta': function (t, g) { // peta dibuka, penanda diletakkan
      kertas(t, 0.07, sfxGain);
      ketuk(t + 0.3, 0.1, sfxGain, 240, 0.08);
      gambang(freqSemi(16 + g), t + 0.36, 0.11, sfxGain, 1.3);
    },
    bahasa: function (t, g) { // kata tersusun: tiga nada menaiki tangga
      [0, 4, 7].forEach(function (s, i) {
        gambang(freqSemi(12 + g + s), t + i * 0.1, 0.11, sfxGain, 1.2);
      });
    },
    berkebun: function (t, g) { // tanah digali, bibit, sedikit air
      ketuk(t, 0.1, sfxGain, 95, 0.15);
      desis(t + 0.08, 0.3, 'lowpass', 620, 0.5, 0.06, sfxGain, 380, 0.05);
      desis(t + 0.36, 0.45, 'bandpass', 2400, 0.45, 0.04, sfxGain, 1800, 0.12);
      gambang(freqSemi(12 + g), t + 0.55, 0.09, sfxGain, 1.4);
    },
    'improvisasi-selendang': function (t, g) { // kain melengkung bebas di atas nada
      desis(t, 0.8, 'bandpass', 900, 0.45, 0.07, sfxGain, 2800, 0.3);
      suling(freqSemi(12 + g), t + 0.06, 0.08, sfxGain, 0.9);
      kerincingBunyi(t + 0.5, 0.025, sfxGain, 4);
    },
    /* interaksi lokasi baru */
    'tiket-museum': function (t) {
      kertas(t, 0.06, sfxGain);
      ketuk(t + 0.22, 0.09, sfxGain, 300, 0.07); // stempel
      gambang(freqSemi(16), t + 0.3, 0.09, sfxGain, 1.2);
    },
    'label-museum': function (t) { kertas(t, 0.05, sfxGain); gambang(freqSemi(12), t + 0.2, 0.08, sfxGain, 1.4); },
    'kain-dibuka': function (t) { KEJADIAN.kain(t, sfxGain, 0.09); gambang(freqSemi(14), t + 0.5, 0.07, sfxGain, 1.2); },
    'gunting-kain': function (t) { KEJADIAN.gunting(t, sfxGain, 0.07); },
    kerincing: function (t) { kerincingBunyi(t, 0.06, sfxGain, 8); },
    'tiket-kereta': function (t) {
      kertas(t, 0.06, sfxGain);
      kenong(freqSemi(24), t + 0.2, 0.07, sfxGain, 0.8);
      kenong(freqSemi(19), t + 0.32, 0.06, sfxGain, 1.0);
    },
    'kereta-datang': function (t) { KEJADIAN.kereta(t, sfxGain, 0.09); },
    'bel-stasiun': function (t) { KEJADIAN['bel-stasiun'](t, sfxGain, 0.09); },
    peluit: function (t) { nada(2350, t, 0.045, sfxGain, 0.24, 'sine', 2280, 0.03); },
    bola: function (t) { KEJADIAN.bola(t, sfxGain, 0.1); },
    'gelas-ukur': function (t) { KEJADIAN.gelas(t, sfxGain, 0.08); },
    metronom: function (t) { KEJADIAN['metronom-jauh'](t, sfxGain, 0.07); },
    'siram-tanaman': function (t) {
      desis(t, 0.9, 'bandpass', 2400, 0.45, 0.06, sfxGain, 1800, 0.2);
      gambang(freqSemi(16), t + 0.7, 0.07, sfxGain, 1.2);
    },
    'pagar-gang': function (t) { KEJADIAN.pagar(t, sfxGain, 0.08); },
    'tirai-aula': function (t) {
      desis(t, 0.9, 'bandpass', 700, 0.5, 0.08, sfxGain, 1500, 0.25);
      kenong(freqSemi(12), t + 0.7, 0.07, sfxGain, 2.0);
    },
    'lampu-pasar-malam': function (t) {
      [12, 16, 19, 24].forEach(function (s, i) { kenong(freqSemi(s), t + i * 0.09, 0.06, sfxGain, 1.2); });
    },
    'semester-baru': function (t) {
      KEJADIAN['lonceng-jauh'](t, sfxGain, 0.07);
      [12, 16, 19].forEach(function (s, i) { gambang(freqSemi(s), t + 0.15 + i * 0.11, 0.11, sfxGain, 1.6); });
    },
    'hujan-talang': function (t) { KEJADIAN.talang(t, sfxGain, 0.07); },
    ciprat: function (t) { KEJADIAN.ciprat(t, sfxGain, 0.08); },
    /* koleksi, dekorasi, galeri, dan hidup sesudah tamat */
    dekorasi: function (t) {
      ketuk(t, 0.08, sfxGain, 200, 0.09);
      gambang(freqSemi(16), t + 0.1, 0.11, sfxGain, 1.3);
      gambang(freqSemi(21), t + 0.2, 0.1, sfxGain, 1.6);
    },
    'resep-baru': function (t) {
      kertas(t, 0.06, sfxGain);
      [9, 12, 16].forEach(function (s, i) { gambang(freqSemi(s), t + 0.15 + i * 0.1, 0.11, sfxGain, 1.5); });
    },
    'tujuan-beli': function (t) {
      kenong(freqSemi(24), t, 0.07, sfxGain, 0.8);
      gambang(freqSemi(19), t + 0.1, 0.11, sfxGain, 1.4);
      gambang(freqSemi(24), t + 0.22, 0.1, sfxGain, 1.8);
    },
    galeri: function (t) {
      desis(t, 0.35, 'bandpass', 1000, 0.5, 0.05, sfxGain, 2000, 0.12);
      kenong(freqSemi(19), t + 0.2, 0.07, sfxGain, 1.8);
    },
    'hidup-bebas': function (t) {
      [7, 12, 16, 19, 24].forEach(function (s, i) { gambang(freqSemi(s), t + i * 0.13, 0.12, sfxGain, 2.2); });
      kenong(freqSemi(0), t, 0.09, sfxGain, 3.4);
      suling(freqSemi(24), t + 0.52, 0.06, sfxGain, 1.2);
    },
    'quest-v4': function (t) {
      kertas(t, 0.06, sfxGain);
      [12, 19, 24].forEach(function (s, i) { gambang(freqSemi(s), t + 0.12 + i * 0.1, 0.11, sfxGain, 1.7); });
    }
  };
  var SFX_ALIAS = {
    koreografi: 'koreografi-bebas', sahut: 'sahut-irama',
    manajemen: 'manajemen-pertunjukan', antrean: 'antrean-kantin',
    resep: 'resep-bertahap', rias: 'rias-panggung', buku: 'perpustakaan',
    eksperimen: 'eksperimen-ipa', ipa: 'eksperimen-ipa',
    'peta-kota': 'peta-jakarta', 'kosa-kata': 'bahasa', tanaman: 'berkebun',
    improvisasi: 'improvisasi-selendang', museum: 'label-museum',
    kain: 'kain-dibuka', gunting: 'gunting-kain', kereta: 'kereta-datang',
    tirai: 'tirai-aula', siram: 'siram-tanaman', pagar: 'pagar-gang',
    'ng-plus': 'hidup-bebas', 'new-game-plus': 'hidup-bebas'
  };
  var GESER = [0, 2, 4, 7, 9, 12, 14, 16, 19];
  function geseran(opts) {
    var n = typeof opts === 'number' ? opts
      : opts ? angka(opts.tingkat, angka(opts.kombo, angka(opts.level, 0))) : 0;
    return GESER[clamp(Math.round(n), 0, GESER.length - 1)];
  }
  function bacaOpts(opts) { return typeof opts === 'string' ? { waktu: opts } : (opts || {}); }
  function fadeDari(opts, bawaan) { return clamp(angka(opts.fade, bawaan), 0.05, 5); }

  /* ---------------- API ---------------- */
  api.audioV4 = true;

  api.init = function () {
    var lama = base.init ? base.init() : false;
    if (!ensureCtx()) return !!lama;
    resume();
    if (!started) {
      started = true;
      scheduler = setInterval(tickScheduler, 100);
      if (ambiencePemilik === 'v4' && ambienceKini) {
        pindahSlot('lokasi', ambienceKini, SCENES[ambienceKini], ambienceIntensitas, 1.4);
      }
      terapkanCuacaV4(1.4);
      if (trackKini && musicOn) {
        if (base.stopMusic) base.stopMusic(0.3);
        pindahMusik(trackKini, 1.4);
      } else if (musicOn && base.startMusic) base.startMusic();
    } else if (trackKini && musicOn && !trackHidup()) pindahMusik(trackKini, 1.2);
    return true;
  };

  function pasangAmbienceV4(nama, intensitas, fade) {
    if (adaV3) { // satu pemilik: adegan lama meredup, cuacanya pindah ke sini
      base.setAmbience(null, { fade: fade });
      if (cuacaPemilik === 'lama') { base.setWeather(null); cuacaPemilik = cuacaKini ? 'v4' : null; }
    }
    ambienceKini = nama; ambienceIntensitas = intensitas; ambiencePemilik = 'v4';
    if (started) {
      resume();
      pindahSlot('lokasi', nama, SCENES[nama], intensitas, fade);
      terapkanCuacaV4(1.2); // redaman dalam ruangan mengikuti ruangan baru
    }
    return true;
  }
  api.setAmbience = function (nama, opts) {
    opts = bacaOpts(opts);
    if (opts.waktu) waktuKini = normalId(opts.waktu);
    if (nama == null || /^(tidak|off|mati|hening|none)$/.test(normalId(nama))) {
      ambienceKini = null; ambiencePemilik = null;
      pindahSlot('lokasi', null, null, 1, fadeDari(opts, 1.2));
      if (adaV3) base.setAmbience(null, opts);
      return true;
    }
    var r = resolveV4(nama);
    if (r) {
      if (r.waktu && !opts.waktu) waktuKini = r.waktu;
      return pasangAmbienceV4(r.ambience,
        clamp(angka(opts.intensitas, 1), 0, 1.4), fadeDari(opts, 1.5));
    }
    if (adaV3) {
      if (!base.setAmbience(nama, opts)) return false; // tak dikenal: jangan ganggu
      ambienceKini = null; ambiencePemilik = 'lama';
      pindahSlot('lokasi', null, null, 1, fadeDari(opts, 1.5));
      if (cuacaKini && cuacaPemilik === 'v4' && cuacaKini !== 'banjir-ringan') {
        cuacaPemilik = 'lama'; pindahSlot('cuaca', null, null, 1, 1.2);
        base.setWeather(cuacaKini, { waktu: waktuKini });
      }
      return true;
    }
    var lama = resolveLamaTanpaV3(nama);
    if (!lama) return false;
    if (lama.waktu && !opts.waktu) waktuKini = lama.waktu;
    return pasangAmbienceV4(lama.ambience,
      clamp(angka(opts.intensitas, lama.intensitas), 0, 1.4), fadeDari(opts, 1.5));
  };
  api.getAmbience = function () {
    if (ambiencePemilik === 'v4') return ambienceKini;
    return (adaV3 && base.getAmbience) ? base.getAmbience() : null;
  };
  api.isAmbiencePlaying = function () {
    return !!currentScene('lokasi') ||
      !!(adaV3 && base.isAmbiencePlaying && base.isAmbiencePlaying());
  };

  api.setWeather = function (cuaca, opts) {
    opts = bacaOpts(opts);
    if (opts.waktu) waktuKini = normalId(opts.waktu);
    var id = cuaca == null ? '' : normalId(cuaca);
    var nama = WEATHER[id] ? id : (id in WEATHER_ALIAS ? WEATHER_ALIAS[id] : undefined);
    if (nama === undefined) return false;
    cuacaKini = nama;
    cuacaIntensitas = clamp(angka(opts.intensitas, 1), 0, 1.4);
    if (!nama) {
      cuacaPemilik = null;
      pindahSlot('cuaca', null, null, 1, fadeDari(opts, 1.8));
      if (adaV3) base.setWeather(null);
      return true;
    }
    if (adaV3 && ambiencePemilik === 'lama' && nama !== 'banjir-ringan') {
      cuacaPemilik = 'lama';
      pindahSlot('cuaca', null, null, 1, 1.2);
      return base.setWeather(nama, { waktu: waktuKini, intensitas: cuacaIntensitas,
                                     fade: opts.fade });
    }
    cuacaPemilik = 'v4';
    if (adaV3) base.setWeather(null);
    if (started) { resume(); terapkanCuacaV4(fadeDari(opts, 1.8)); }
    return true;
  };
  api.getWeather = function () { return cuacaKini; };
  api.setCuaca = api.setWeather;

  var TRACK_ALIAS = {
    'semester-baru': 'semester', 'awal-semester': 'semester',
    'hujan-deras': 'hujan', gerimis: 'hujan', 'banjir-ringan': 'hujan',
    aula: 'aula-sekolah', laboratorium: 'lab-ipa'
  };
  api.setMood = function (nama) {
    var track = DEFS[nama] ? nama : TRACK_ALIAS[nama];
    if (track) {
      trackKini = track; musicOn = true;
      if (base.stopMusic) base.stopMusic(1.4); // juga sebelum init: v2 jangan ikut mulai
      if (started) { resume(); pindahMusik(track, 1.7); }
      return true;
    }
    if (!base.setMood || base.setMood(nama) === false) return false;
    trackKini = null; musicOn = true;
    pindahMusik(null, 1.7);
    return true;
  };
  api.setScene = function (nama) { return api.setMood(nama); };
  api.getMood = function () {
    return trackKini || (base.getMood ? base.getMood() : null);
  };
  api.moodForBg = function (bg) {
    var r = resolveV4(bg);
    if (r) return r.track;
    return base.moodForBg ? base.moodForBg(bg) : 'tenang';
  };
  api.setMoodForBg = function (bg) {
    var r = resolveV4(bg);
    if (r && r.waktu) waktuKini = r.waktu;
    return api.setMood(api.moodForBg(bg));
  };
  api.stopMusic = function (detik) {
    musicOn = false;
    pindahMusik(null, clamp(angka(detik, 0.8), 0.05, 5));
    if (base.stopMusic) base.stopMusic(detik);
  };
  api.startMusic = function () {
    musicOn = true;
    if (!started) return false; // belum ada gestur: tetap diam
    resume();
    if (trackKini) { pindahMusik(trackKini, 1.2); return true; }
    return base.startMusic ? base.startMusic() : false;
  };
  api.isPlaying = function () {
    return !!trackHidup() || !!(base.isPlaying && base.isPlaying());
  };
  api.isReady = function () { return started; };

  api.ambienceForLocation = function (id) {
    var r = resolveV4(id);
    if (r) return r.ambience;
    if (adaV3 && base.ambienceForLocation) return base.ambienceForLocation(id);
    var lama = resolveLamaTanpaV3(id);
    return lama ? lama.ambience : null;
  };
  api.moodForLocation = function (id) {
    var r = resolveV4(id);
    if (r) return r.track;
    if (adaV3 && base.moodForLocation) return base.moodForLocation(id);
    return resolveLamaTanpaV3(id) ? api.moodForBg(id) : null;
  };
  api.getLocation = function () {
    if (lokasiPemilik === 'v4') return lokasiKini;
    if (adaV3 && base.getLocation) return base.getLocation();
    return lokasiKini;
  };
  api.setLocation = function (id, opts) {
    opts = bacaOpts(opts);
    var cuacaAda = ('cuaca' in opts) || ('weather' in opts);
    var cuaca = 'cuaca' in opts ? opts.cuaca : opts.weather;
    var r = resolveV4(id);
    if (r) {
      lokasiKini = r.id; lokasiPemilik = 'v4';
      waktuKini = opts.waktu ? normalId(opts.waktu) : (r.waktu || waktuKini);
      if (opts.musik !== false && opts.music !== false) api.setMood(r.track);
      var hasil = pasangAmbienceV4(r.ambience,
        clamp(angka(opts.intensitas, 1), 0, 1.4), fadeDari(opts, 1.5));
      if (cuacaAda) api.setWeather(cuaca, { waktu: waktuKini });
      return hasil;
    }
    if (adaV3) {
      /* Cuaca ditahan dulu: 'banjir-ringan' milik v4, sisanya diserahkan
         ke v3 oleh setWeather sesudah lokasi lama terpasang. */
      var salinan = {};
      Object.keys(opts).forEach(function (k) {
        if (k !== 'cuaca' && k !== 'weather') salinan[k] = opts[k];
      });
      if (!base.setLocation(id, salinan)) return false;
      /* v3 memanggil api.setMood/api.setAmbience yang sudah terbungkus,
         jadi lagu dan adegan v4 sudah meredup di titik ini. */
      lokasiPemilik = 'lama'; lokasiKini = base.getLocation ? base.getLocation() : normalId(id);
      if (opts.waktu) waktuKini = normalId(opts.waktu);
      if (cuacaAda) api.setWeather(cuaca, { waktu: waktuKini });
      return true;
    }
    var lama = resolveLamaTanpaV3(id);
    if (!lama) return false;
    lokasiKini = lama.id; lokasiPemilik = 'v4';
    waktuKini = opts.waktu ? normalId(opts.waktu) : (lama.waktu || waktuKini);
    if (opts.musik !== false && opts.music !== false) {
      var mood = base.moodForBg ? base.moodForBg(id) : 'tenang';
      if (waktuKini === 'malam' && ['panggung', 'ancol', 'pemulihan'].indexOf(mood) < 0) mood = 'malam';
      api.setMood(mood);
    }
    var hasilLama = pasangAmbienceV4(lama.ambience,
      clamp(angka(opts.intensitas, lama.intensitas), 0, 1.4), fadeDari(opts, 1.5));
    if (cuacaAda) api.setWeather(cuaca, { waktu: waktuKini });
    return hasilLama;
  };
  api.setSemester = function (fase, opts) {
    opts = bacaOpts(opts);
    var f = normalId(fase || 'baru');
    if (['baru', 'ganjil', 'genap', 'ujian', 'awal', 'akhir', ''].indexOf(f) < 0) return false;
    if (opts.waktu) waktuKini = normalId(opts.waktu);
    lokasiKini = 'semester'; lokasiPemilik = 'v4';
    if (opts.musik !== false && opts.music !== false) api.setMood('semester');
    /* Ujian bukan lagu hukuman: lagu yang sama, lorongnya saja hening. */
    var hasil = pasangAmbienceV4('semester',
      clamp(angka(opts.intensitas, f === 'ujian' ? 0.45 : 1), 0, 1.4), fadeDari(opts, 1.5));
    if ('cuaca' in opts) api.setWeather(opts.cuaca, { waktu: waktuKini });
    return hasil;
  };
  api.stopAmbience = function (fade) {
    var d = clamp(angka(fade, 1.0), 0.05, 5);
    ambienceKini = null; ambiencePemilik = null;
    cuacaKini = null; cuacaPemilik = null;
    pindahSlot('lokasi', null, null, 1, d);
    pindahSlot('cuaca', null, null, 1, d);
    if (adaV3 && base.stopAmbience) base.stopAmbience(d);
  };

  api.setVolumes = function (v) {
    if (base.setVolumes) base.setVolumes(v);
    if (v) {
      var a = typeof v.ambience === 'number' ? v.ambience
        : typeof v.ambiens === 'number' ? v.ambiens : v.ambient;
      if (typeof a === 'number' && isFinite(a)) {
        ambienceVol = clamp(a, 0, 1);
        if (adaV3 && base.setAmbienceVolume) base.setAmbienceVolume(ambienceVol);
      }
    }
    applyVolumes(false);
  };
  api.getVolumes = function () { return volumesKini(); };
  api.setAmbienceVolume = function (v) {
    if (typeof v === 'number' && isFinite(v)) {
      ambienceVol = clamp(v, 0, 1);
      if (adaV3 && base.setAmbienceVolume) base.setAmbienceVolume(ambienceVol);
    }
    applyVolumes(false);
    return ambienceVol;
  };
  api.setMusicVolume = function (v) {
    if (typeof v === 'number' && isFinite(v)) api.setVolumes({ music: clamp(v, 0, 1) });
    return volumesKini().music;
  };
  api.setSfxVolume = function (v) {
    if (typeof v === 'number' && isFinite(v)) api.setVolumes({ sfx: clamp(v, 0, 1) });
    return volumesKini().sfx;
  };
  api.setMute = function (m) {
    var hasil = base.setMute ? base.setMute(m) : !!m;
    applyVolumes(false);
    return hasil;
  };

  api.sfx = function (nama, opts) {
    var key = SFX_ALIAS[nama] || nama;
    if (!SFX[key]) return base.sfx ? base.sfx(nama, opts) : false;
    if (!ctx) return false; // belum ada gestur: diam saja
    resume();
    var t = now();
    if (lastSfxAt[key] && t - lastSfxAt[key] < 0.04) return false;
    lastSfxAt[key] = t;
    SFX[key](t + 0.01, geseran(opts));
    return true;
  };

  api.cleanup = function () {
    if (scheduler !== null) { clearInterval(scheduler); scheduler = null; }
    ['lokasi', 'cuaca'].forEach(function (slot) {
      slots[slot].slice().forEach(function (s) { killScene(slot, s); });
    });
    tracks.slice().forEach(killTrack);
    trackKini = null; ambienceKini = null; ambiencePemilik = null;
    cuacaKini = null; cuacaPemilik = null;
    lokasiKini = null; lokasiPemilik = null; waktuKini = null;
    lastSfxAt = {}; musicOn = false; started = false;
    if (base.cleanup) base.cleanup();
    else if (base.stopMusic) base.stopMusic(0.3);
    if (ctx) {
      var lama = ctx;
      ctx = null; master = null; musicGain = null; ambGain = null;
      sfxGain = null; musicVerb = null; cachedNoise = null;
      if (lama.close) { var p = lama.close(); if (p && p.catch) p.catch(function () {}); }
    }
  };
  api.destroy = api.cleanup;

  function gabung(lama, baru) {
    var hasil = (lama || []).slice();
    baru.forEach(function (n) { if (hasil.indexOf(n) < 0) hasil.push(n); });
    return hasil;
  }
  api.lokasiV4 = LOKASI_V4.slice();
  api.musikV4 = Object.keys(DEFS);
  api.sfxV4Names = Object.keys(SFX);
  api.suasana = gabung(api.suasana, Object.keys(DEFS));
  api.ambienceNames = gabung(api.ambienceNames, Object.keys(SCENES));
  api.weatherNames = gabung(api.weatherNames || ['cerah'], Object.keys(WEATHER));
  api.locationNames = gabung(api.locationNames, LOKASI_V4.concat(['semester']));
  api.sfxNames = gabung(api.sfxNames, Object.keys(SFX));
})();
