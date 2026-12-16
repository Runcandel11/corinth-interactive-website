/* DI BALIK LENGKUNGAN SELENDANG — dunia hidup V3 (murni data/logika).
 *
 * Memasang window.SelendangWorld. Bisa dimuat di browser (script biasa) dan
 * di Node dengan menyediakan global `window` lebih dulu, misalnya:
 *   globalThis.window = globalThis; await import('../src/world-v3.js');
 * Tidak menyentuh DOM, tidak meminta apa pun ke jaringan, dan tidak pernah
 * mengubah sim kecuali completeInteraction()/visit() yang memang aksi.
 * Semua pilihan "acak" di sini deterministik dari hari/jam/lokasi, jadi
 * membuka layar yang sama dua kali tidak mengocok ulang dunia dan tidak
 * menggeser benih sim.
 *
 * API (docs/SPEC-V3.md):
 *   LOCATIONS  [{id,nama,bg,desc,grup,fase?,jamBuka,jamTutup,hotspots,ambience,
 *                dalamRuangan,suasana{pagi,siang,sore,malam}}]
 *              jam dalam menit sejak tengah malam; hotspot x/y persen 0-100.
 *   NPCS       [{id,nama,karakter,peran,fase?,jadwal:[{dari,sampai,lokasi,
 *                kegiatan}],jadwalSmp?,jadwalAkhirPekan?,obrolanLatar[]}]
 *   phaseKey(sim, chapter)        -> 'sd' | 'smp'
 *   timeBand(menit)               -> 'pagi' | 'siang' | 'sore' | 'malam'
 *   locationsFor(sim, ctx)        -> salinan lokasi fase ini, masing-masing
 *                                    + {buka, alasanTutup, npcs:[id],
 *                                       jumlahNpc, jumlahInteraksi}
 *   npcsAt(sim, locationId, ctx)  -> NPC yang sedang di situ + {kegiatan,
 *                                    lokasi, dari, sampai, berteduh}
 *   isOpen(loc, sim)              -> boolean (loc boleh objek atau id)
 *   calendar(sim, ctx)            -> {hariIni, hari:[...], janji:[...]}
 *   ambientLine(sim, locationId, ctx) -> string suasana saat ini
 *   availableInteractions(sim, state, locationId, ctx) -> interaksi yang
 *                                    bisa dimainkan sekarang di lokasi itu
 *   createWorldState() / migrateWorldState(x)
 *   completeInteraction(state, sim, interaction, opts?)
 *                                 -> {ok,pesan,quest,janji,item,menit}
 *
 * Tambahan untuk engine: detailPhase(), locationById(), npcById(),
 * openInfo(loc,sim,ctx) -> {buka,alasan}, scheduleFor(npc,sim,ctx),
 * npcWhere(sim,npcId,ctx), allInteractions(ctx), interactionStatus(...)
 * -> {ok,alasan}, visit(state,sim,locationId), questList(state),
 * promiseList(state,sim), collectionList(state), timeLabel(menit),
 * GRUPS, TIME_BANDS.
 *
 * ctx yang dikenal (semua opsional):
 *   {chapter|bab|chapterId, stats, interactions, state, jumlahHari,
 *    kelompok3, wajibNpcHadir, abaikanJeda, abaikanJam}
 * `chapter` boleh objek bab {id,fase}, id string ('x13','y19'), atau nomor
 * bab lama. Interaksi dibaca dari ctx.interactions bila ada, kalau tidak dari
 * window.INTERACTIONS_V3_A/B/C (array atau {interactions:[...]}).
 * `state` boleh state dunia langsung, atau state game yang memuat `.world`
 * (dan `.stats`); keduanya diterima di semua fungsi state.
 *
 * Keputusan yang menjaga nol softlock:
 *   - Rumah (kamar/dapur/ruang keluarga/teras) buka 24 jam; dapur selalu
 *     gratis lewat sim. Setiap lokasi di luar rumah punya hotspot
 *     "Jalan pulang" dan "Bekal dan botol minum", jadi dari mana pun dan
 *     selarut apa pun selalu ada jalan pulang dan makanan/minuman.
 *   - Jam buka tempat umum sengaja lapang: tiap lokasi menyentuh keempat
 *     pita waktu (pagi/siang/sore/malam), jadi interaksi berlabel waktu apa
 *     pun selalu punya jendela nyata. Sekolah tutup akhir pekan dan saat
 *     liburan, tetapi hari sekolah selalu kembali.
 *   - Jadwal NPC mengatur siapa yang tampak hidup di lokasi; interaksi
 *     tertulis adalah adegan yang dipicu pemain, jadi NPC adegan itu dianggap
 *     datang untuk adegannya dan TIDAK dikunci jadwal ambient (ditandai
 *     `npcHadir` pada hasil; ctx.wajibNpcHadir=true untuk mode ketat).
 *     Tanpa ini, satu label waktu yang meleset dari jadwal bisa mengunci
 *     adegan selamanya.
 *   - Janji tidak pernah gagal permanen dan tidak menghukum: lewat hari
 *     hanya jadi "menunggu ditepati". Quest hanya maju, tidak pernah mundur.
 *   - Interaksi sekali-jalan hilang sesudah selesai; yang berulang jeda
 *     sampai besok (ctx.abaikanJeda untuk QA), bukan dikunci selamanya.
 *   - completeInteraction() memajukan waktu sim sebesar interaction.menit
 *     lewat SelendangSim.advanceTime bila ada — engine JANGAN memajukan
 *     waktu lagi untuk interaksi yang sama (opts.majukanWaktu=false bila
 *     engine ingin mengurus waktunya sendiri). Effects pilihan dialog tetap
 *     urusan engine selama adegan berjalan.
 *
 * Tokoh: Chevyta Larasati adalah ibu Mikayla; pelatih fiktifnya Kak Lia,
 * orang yang berbeda. Bila/Tia/Sekar hanya muncul sesudah Mikayla memimpin
 * Kelompok 3 (fase SMP, atau ctx.kelompok3=true). Nama sanggar nyata, gelar
 * juara, dan identitas pejabat tidak dikarang di berkas ini.
 *
 * Kosakata hotspot.aksi untuk engine:
 *   'interaksi'            buka daftar interaksi lokasi ini
 *   'aktivitas:<id>'       SelendangSim.doActivity(sim, <id>)
 *   'toko:<id>'            toko sim (rumah/bekal/kantin/warung/pasar)
 *   'pergi:<lokasi>'       pindah lokasi
 *   'minigame:<jenis>'     mini game V2/V3
 *   'tidur' 'istirahat' 'pemulihan' 'jurnal' 'tas' 'celengan' 'kalender'
 *   'koleksi' 'kostum' 'peta'
 * hotspot.target mengulang bagian sesudah ':' bila ada.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------- util */
  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : d; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, num(v, lo))); }
  function J(jam, menit) { return jam * 60 + (menit || 0); }
  function salin(x) { return JSON.parse(JSON.stringify(x)); }
  function root() { return (typeof window !== 'undefined') ? window : globalThis; }
  function hash(teks) {
    var h = 2166136261;
    teks = String(teks);
    for (var i = 0; i < teks.length; i++) {
      h ^= teks.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function pilihTetap(arr, benih) {
    return arr && arr.length ? arr[hash(benih) % arr.length] : '';
  }
  function timeLabel(menit) {
    menit = ((Math.round(num(menit, 0)) % 1440) + 1440) % 1440;
    var j = Math.floor(menit / 60), m = menit % 60;
    return (j < 10 ? '0' : '') + j + '.' + (m < 10 ? '0' : '') + m;
  }

  /* ------------------------------------------------------- waktu/fase */
  var TIME_BANDS = [
    { id: 'pagi', nama: 'Pagi', dari: J(5), sampai: J(11) },
    { id: 'siang', nama: 'Siang', dari: J(11), sampai: J(15) },
    { id: 'sore', nama: 'Sore', dari: J(15), sampai: J(18) },
    { id: 'malam', nama: 'Malam', dari: J(18), sampai: J(5) }
  ];
  function timeBand(menit) {
    menit = ((Math.round(num(menit, J(6))) % 1440) + 1440) % 1440;
    if (menit >= J(5) && menit < J(11)) return 'pagi';
    if (menit >= J(11) && menit < J(15)) return 'siang';
    if (menit >= J(15) && menit < J(18)) return 'sore';
    return 'malam';
  }

  /* Fase rinci dari bab bila ada, kalau tidak dari sim.fase. Urutan bab:
     lama 1-8 SD, 9 liburan, 10-14 SMP; sisipan x01-x11 SD, x12 liburan,
     x13-x18 SMP; V3 y01-y15 SD/liburan awal, y16-y18 liburan, y19+ SMP.
     Label fase bab selalu menang atas tebakan id. */
  function faseDariTeks(t) {
    t = String(t || '').toLowerCase();
    if (!t) return '';
    if (/liburan|ancol|iicf/.test(t)) return 'liburan';
    if (/smp|kelas[ -]?7|ketua|asisten|kelompok[ -]?3/.test(t)) return 'smp';
    if (/kelas[ -]?6|menteri|lulus|vakum/.test(t)) return 'kelas-6';
    if (/kelas[ -]?5|cedera/.test(t)) return 'kelas-5';
    if (/kelas[ -]?4|\bsd\b/.test(t)) return 'kelas-4';
    return '';
  }
  function faseDariId(id) {
    if (id == null || id === '') return '';
    var s = String(id).toLowerCase().trim();
    if (/^\d+$/.test(s)) {
      var n = Number(s);
      if (n >= 10) return 'smp';
      if (n === 9) return 'liburan';
      if (n >= 7) return 'kelas-6';
      if (n >= 5) return 'kelas-5';
      return 'kelas-4';
    }
    var m = s.match(/^x0*(\d+)$/);
    if (m) {
      var x = Number(m[1]);
      if (x >= 13) return 'smp';
      if (x === 12) return 'liburan';
      if (x >= 10) return 'kelas-6';
      if (x >= 7) return 'kelas-5';
      return 'kelas-4';
    }
    m = s.match(/^y0*(\d+)$/);
    if (m) {
      var y = Number(m[1]);
      if (y >= 19) return 'smp';
      if (y >= 15) return 'liburan';
      if (y >= 12) return 'kelas-6';
      if (y >= 8) return 'kelas-5';
      return 'kelas-4';
    }
    return '';
  }
  function detailPhase(sim, chapter) {
    if (chapter && typeof chapter === 'object') {
      return faseDariTeks(chapter.fase) || faseDariId(chapter.id)
        || detailPhase(sim, null);
    }
    if (chapter != null && chapter !== '') {
      var dari = faseDariId(chapter) || faseDariTeks(chapter);
      if (dari) return dari;
    }
    return faseDariTeks(sim && sim.fase)
      || faseDariId(sim && sim.chapterKey) || 'kelas-4';
  }
  /* Liburan SD ke SMP dihitung 'sd' untuk label interaksi: Mikayla belum
     masuk SMP dan belum memimpin Kelompok 3, jadi anggota Kelompok 3 dan
     lokasi SMP belum terbuka. Sekolah SD tetap tampil di peta, hanya tutup. */
  function phaseKey(sim, chapter) {
    return detailPhase(sim, chapter) === 'smp' ? 'smp' : 'sd';
  }
  function babDariCtx(ctx) {
    if (!ctx) return null;
    if (ctx.chapter != null) return ctx.chapter;
    if (ctx.bab != null) return ctx.bab;
    if (ctx.chapterId != null) return ctx.chapterId;
    return null;
  }
  function hariPekan(sim) {
    var k = (sim && sim.kalender) || {};
    return ((Math.round(num(k.hariPekan, 0)) % 7) + 7) % 7;
  }
  function akhirPekan(sim) { return hariPekan(sim) > 4; }

  /* ------------------------------------------------------------ lokasi */
  var GRUPS = [
    { id: 'rumah', nama: 'Rumah' },
    { id: 'sekolah', nama: 'Sekolah' },
    { id: 'sanggar', nama: 'Sanggar' },
    { id: 'kota', nama: 'Sekitar kota' },
    { id: 'panggung', nama: 'Panggung dan kunjungan' }
  ];

  function H(id, nama, x, y, ikon, aksi, desc) {
    var h = { id: id, nama: nama, x: x, y: y, ikon: ikon, aksi: aksi, desc: desc };
    var i = String(aksi).indexOf(':');
    if (i >= 0) h.target = String(aksi).slice(i + 1);
    return h;
  }
  /* Tiap lokasi luar rumah otomatis dapat jalan pulang + bekal: pagar nol
     softlock yang tidak bergantung ingatan penulis data. */
  function L(o) {
    o.hotspots = o.hotspots.slice();
    if (o.grup !== 'rumah') {
      o.hotspots.push(H('bekal-tas', 'Bekal dan botol minum', 8, 86, 'ikon-bekal', 'tas',
        'Kotak bekal dan botol minum selalu ikut. Makan dan minum boleh di mana saja.'));
      o.hotspots.push(H('jalan-pulang', 'Jalan pulang', 92, 86, 'ikon-rumah', 'pergi:teras',
        'Jalan pulang ke teras rumah, kapan pun. Dapur di rumah tidak pernah dikunci.'));
    }
    return o;
  }

  var LOCATIONS = [
    /* ---------------------------------------------------------- rumah */
    L({ id: 'kamar', nama: 'Kamar Mikayla', bg: 'kamar', grup: 'rumah',
      jamBuka: 0, jamTutup: 1440, ambience: 'rumah-tenang', dalamRuangan: true,
      desc: 'Kasur, meja belajar, selendang yang digantung rapi, dan buku jurnal yang tidak boleh dibaca siapa pun tanpa izin.',
      hotspots: [
        H('kasur', 'Kasur', 24, 68, 'ikon-istirahat', 'tidur', 'Tidur sampai pagi. Badan yang cukup tidur mengingat gerak lebih baik.'),
        H('meja-belajar', 'Meja belajar', 68, 56, 'ikon-buku', 'aktivitas:kerjakan-pr', 'PR, catatan, dan pensil yang selalu hilang satu.'),
        H('jurnal', 'Buku jurnal', 80, 74, 'ikon-jurnal', 'jurnal', 'Hari-hari ditulis apa adanya, termasuk bagian yang berat.'),
        H('selendang-gantung', 'Selendang di gantungan', 46, 34, 'ikon-selendang', 'aktivitas:hafalan-gerak', 'Mengulang urutan gerak di kepala sambil menatap selendang.'),
        H('celengan', 'Celengan', 58, 80, 'ikon-celengan', 'celengan', 'Uang saku yang disisihkan, bunyinya makin berat.')
      ],
      suasana: {
        pagi: 'Cahaya pagi masuk miring lewat jendela, menimpa selendang yang digantung di balik pintu.',
        siang: 'Kipas berputar pelan. Kamar hangat dan sunyi, enak untuk tidur siang sebentar.',
        sore: 'Bayangan meja belajar memanjang. Dari dapur tercium bawang goreng.',
        malam: 'Lampu meja menyala kuning. Di luar, gang sudah sepi dan kucing tetangga lewat di pagar.'
      } }),
    L({ id: 'dapur', nama: 'Dapur rumah', bg: 'dapur', grup: 'rumah',
      jamBuka: 0, jamTutup: 1440, ambience: 'dapur', dalamRuangan: true,
      desc: 'Dapur ibu: nasi selalu ada, lauk selalu bisa dihangatkan, dan obrolan paling jujur biasanya terjadi sambil mengupas bawang.',
      hotspots: [
        H('meja-makan', 'Meja makan', 50, 70, 'ikon-nasi', 'toko:rumah', 'Masakan ibu, gratis dan selalu ada, selarut apa pun pulangnya.'),
        H('kompor', 'Kompor dan wajan', 22, 58, 'ikon-masak', 'minigame:masak', 'Membantu ibu memasak, dari mengaduk sampai mencicipi.'),
        H('kotak-bekal', 'Kotak bekal', 74, 62, 'ikon-bekal', 'toko:bekal', 'Bekal hari ini, disiapkan pagi-pagi dengan catatan kecil.'),
        H('bantu-ibu', 'Bantu-bantu di dapur', 86, 40, 'ikon-rumah', 'aktivitas:bantu-ibu', 'Mencuci piring, menyapu, dan membuat ibu sempat duduk.')
      ],
      suasana: {
        pagi: 'Uap nasi naik dari penanak. Ibu sudah bangun lebih dulu, seperti biasa.',
        siang: 'Piring makan siang ditutup tudung saji, menunggu yang pulang sekolah.',
        sore: 'Minyak berdesis pelan di wajan. Pisang goreng, kalau beruntung.',
        malam: 'Teh hangat di gelas belimbing. Dapur malam hari adalah tempat cerita yang paling aman.'
      } }),
    L({ id: 'ruang-keluarga', nama: 'Ruang keluarga', bg: 'ruang-keluarga', grup: 'rumah',
      jamBuka: 0, jamTutup: 1440, ambience: 'rumah-tenang', dalamRuangan: true,
      desc: 'Sofa, foto-foto di dinding, dan lantai yang cukup lapang untuk menandai formasi dengan kaus kaki.',
      hotspots: [
        H('sofa', 'Sofa', 34, 68, 'ikon-istirahat', 'istirahat', 'Duduk, memejamkan mata, dan membiarkan badan mengejar napas.'),
        H('foto-dinding', 'Foto di dinding', 58, 30, 'ikon-foto', 'koleksi', 'Kenangan tampil dan keluarga, dibingkai satu-satu.'),
        H('lantai-lapang', 'Lantai lapang', 66, 78, 'ikon-selendang', 'aktivitas:latihan-ringan', 'Cukup untuk gerak ringan, asal vas bunga digeser dulu.'),
        H('pengeras-suara', 'Pengeras suara kecil', 84, 52, 'ikon-musik', 'aktivitas:musik', 'Gambang kromong diputar pelan supaya tidak mengganggu tetangga.')
      ],
      suasana: {
        pagi: 'Tirai dibuka lebar. Debu menari di seberkas cahaya, lebih rajin dari siapa pun.',
        siang: 'Sofa kosong dan rumah sunyi; jam dinding terdengar jelas.',
        sore: 'Tas sekolah di dekat pintu, sepatu belum masuk rak. Rumah sedang dipakai hidup.',
        malam: 'Lampu ruang keluarga hangat. Waktu terbaik untuk cerita hari ini ke ibu.'
      } }),
    L({ id: 'teras', nama: 'Teras rumah', bg: 'teras', grup: 'rumah',
      jamBuka: 0, jamTutup: 1440, ambience: 'gang', dalamRuangan: false,
      desc: 'Bangku, tanaman ibu, dan pemandangan gang: tukang sayur, anak-anak pulang sekolah, dan langit Jakarta yang berganti-ganti.',
      hotspots: [
        H('bangku-teras', 'Bangku teras', 36, 70, 'ikon-istirahat', 'istirahat', 'Duduk melihat gang sambil minum teh atau makan pisang goreng.'),
        H('tanaman-ibu', 'Tanaman ibu', 70, 62, 'ikon-bunga', 'aktivitas:bantu-ibu', 'Menyiram pot-pot ibu, yang hafal mana yang haus dan mana yang tidak.'),
        H('pagar', 'Pagar dan gang', 88, 46, 'ikon-jalan', 'peta', 'Keluar rumah: sekolah, sanggar, pasar, dan semua jalan di antaranya.'),
        H('sepatu-tas', 'Tas dan sepatu', 16, 80, 'ikon-tas', 'minigame:tas-tampil', 'Menyiapkan tas tampil supaya tidak ada yang tertinggal.')
      ],
      suasana: {
        pagi: 'Tukang sayur lewat dengan gerobak penuh. Gang baru bangun, satu rumah demi satu rumah.',
        siang: 'Teras teduh sementara gang menyilaukan. Es teh terasa seperti hadiah.',
        sore: 'Anak-anak gang bermain sampai dipanggil pulang satu-satu.',
        malam: 'Lampu teras menarik laron dan cerita. Angin malam membawa bau hujan atau sate, bergantian.'
      } }),

    /* -------------------------------------------------------- sekolah */
    L({ id: 'sd', nama: 'Halaman SD', bg: 'sekolah-sd', grup: 'sekolah', fase: ['sd'],
      jamBuka: J(6), jamTutup: J(19), ambience: 'sekolah', dalamRuangan: false,
      hariSekolahSaja: true,
      desc: 'Lapangan, tiang bendera, dan pohon besar tempat semua kelas pernah berteduh. Sekolah Mikayla sejak kelas satu.',
      hotspots: [
        H('lapangan-sd', 'Lapangan', 46, 72, 'ikon-sekolah', 'aktivitas:sekolah', 'Upacara, olahraga, dan lomba-lomba kecil antar kelas.'),
        H('pohon-besar', 'Pohon besar', 78, 44, 'ikon-taman', 'aktivitas:teman', 'Tempat berteduh dan bertukar cerita jam istirahat.'),
        H('papan-pengumuman-sd', 'Papan pengumuman', 20, 48, 'ikon-jurnal', 'kalender', 'Jadwal, pengumuman, dan kertas yang sudutnya sudah melengkung.')
      ],
      suasana: {
        pagi: 'Gerbang ramai oleh tas warna-warni dan salam kepada guru piket.',
        siang: 'Lapangan panas, tetapi jam istirahat tidak pernah kalah oleh cuaca.',
        sore: 'Sekolah mengecil suaranya; tinggal kegiatan sore dan petugas kebersihan.',
        malam: 'Halaman sekolah sepi dan lampunya menyala untuk penjaga malam.'
      } }),
    L({ id: 'kelas-sd', nama: 'Kelas SD', bg: 'kelas-sd', grup: 'sekolah', fase: ['sd'],
      jamBuka: J(6), jamTutup: J(19), ambience: 'kelas', dalamRuangan: true,
      hariSekolahSaja: true,
      desc: 'Bangku kayu, papan tulis, dan jendela yang menghadap lapangan. Di sini Mikayla belajar bahwa PR dan latihan harus berbagi hari yang sama.',
      hotspots: [
        H('bangku-sd', 'Bangku Mikayla', 44, 68, 'ikon-buku', 'aktivitas:belajar', 'Mengulang pelajaran pelan-pelan sebelum pulang.'),
        H('papan-tulis-sd', 'Papan tulis', 58, 30, 'ikon-sekolah', 'minigame:belajar', 'Soal dan catatan yang belum dihapus.'),
        H('meja-guru-sd', 'Meja guru', 82, 56, 'ikon-jurnal', 'interaksi', 'Tempat bertanya kalau berani, dan ternyata selalu boleh.')
      ],
      suasana: {
        pagi: 'Kapur dan bekal yang belum dibuka. Kelas masih mengantuk setengah.',
        siang: 'Kipas langit-langit bekerja keras; pelajaran terakhir terasa paling panjang.',
        sore: 'Bangku-bangku kosong, papan tulis setengah bersih.',
        malam: 'Kelas gelap dan rapi, menunggu besok pagi.'
      } }),
    L({ id: 'smp', nama: 'Halaman SMP', bg: 'sekolah-smp', grup: 'sekolah', fase: ['smp'],
      jamBuka: J(6), jamTutup: J(19), ambience: 'sekolah', dalamRuangan: false,
      hariSekolahSaja: true,
      desc: 'SMP-nya di Jakarta: gedung yang lebih besar, kakak kelas yang lebih tinggi, dan Mikayla yang mulai dari awal lagi sebagai anak baru.',
      hotspots: [
        H('lapangan-smp', 'Lapangan sekolah', 48, 74, 'ikon-sekolah', 'aktivitas:sekolah', 'Upacara dan olahraga di sekolah yang masih dipelajari denahnya.'),
        H('koridor-smp', 'Koridor', 76, 48, 'ikon-teman', 'aktivitas:teman', 'Tempat berpapasan, menyapa, dan pelan-pelan dikenal orang.'),
        H('papan-pengumuman-smp', 'Papan pengumuman', 18, 50, 'ikon-jurnal', 'kalender', 'Jadwal pelajaran, kegiatan, dan pengumuman yang harus rajin dibaca anak baru.')
      ],
      suasana: {
        pagi: 'Arus siswa masuk gerbang. Seragam baru masih terasa kaku dan membanggakan.',
        siang: 'Koridor ramai oleh suara yang lebih besar dari SD, tetapi tawanya sama.',
        sore: 'Kegiatan sore mulai; sebagian pulang, sebagian justru baru berkumpul.',
        malam: 'Gedung sekolah menyalakan lampu koridornya dan beristirahat.'
      } }),
    L({ id: 'kelas-smp', nama: 'Kelas SMP', bg: 'kelas-smp', grup: 'sekolah', fase: ['smp'],
      jamBuka: J(6), jamTutup: J(19), ambience: 'kelas', dalamRuangan: true,
      hariSekolahSaja: true,
      desc: 'Kelas baru dengan teman-teman baru. Pelajarannya lebih banyak, PR-nya lebih serius, dan tempat duduknya pelan-pelan terasa milik sendiri.',
      hotspots: [
        H('bangku-smp', 'Bangku Mikayla', 42, 68, 'ikon-buku', 'aktivitas:belajar', 'Catatan yang dirapikan supaya malamnya tinggal mengulang.'),
        H('papan-tulis-smp', 'Papan tulis', 60, 30, 'ikon-sekolah', 'minigame:belajar', 'Rumus dan tanggal pengumpulan yang tidak boleh terlewat.'),
        H('jendela-kelas', 'Jendela kelas', 86, 44, 'ikon-jurnal', 'interaksi', 'Tempat melamun sebentar di antara dua pelajaran.')
      ],
      suasana: {
        pagi: 'Kelas mengisi satu-satu, yang datang pagi dapat memilih suasana.',
        siang: 'Pelajaran berganti guru, buku berganti tumpukan.',
        sore: 'Piket menyapu, yang lain sudah memikirkan jajan pulang.',
        malam: 'Kelas kosong dengan sisa tulisan di papan.'
      } }),
    L({ id: 'perpustakaan', nama: 'Perpustakaan', bg: 'perpustakaan', grup: 'sekolah',
      jamBuka: J(7), jamTutup: J(19), ambience: 'perpustakaan', dalamRuangan: true,
      desc: 'Rak buku cerita, ensiklopedia tari nusantara, dan sudut tenang yang baunya kertas dan kayu. Buka juga Sabtu.',
      hotspots: [
        H('rak-tari', 'Rak seni dan tari', 30, 46, 'ikon-buku', 'aktivitas:perpustakaan', 'Buku tari nusantara dengan foto kostum dari banyak daerah.'),
        H('meja-baca', 'Meja baca', 58, 70, 'ikon-jurnal', 'aktivitas:belajar', 'Tempat PR selesai lebih cepat karena tidak ada yang mengajak ngobrol.'),
        H('meja-pustakawan', 'Meja pustakawan', 84, 58, 'ikon-buku', 'interaksi', 'Meminjam, mengembalikan, dan bertanya buku apa lagi yang bagus.')
      ],
      suasana: {
        pagi: 'Perpustakaan baru dibuka; cahaya jatuh miring di antara rak.',
        siang: 'Sunyi yang sejuk, hanya bunyi halaman dibalik.',
        sore: 'Yang datang sore biasanya sungguh-sungguh mencari sesuatu.',
        malam: 'Lampu meja baca menyala satu-satu menjelang tutup.'
      } }),
    L({ id: 'kantin', nama: 'Kantin sekolah', bg: 'kantin', grup: 'sekolah',
      jamBuka: J(6), jamTutup: J(19), ambience: 'kantin', dalamRuangan: true,
      hariSekolahSaja: true,
      desc: 'Etalase kaca, antrean jam istirahat, dan ibu kantin yang hafal pesanan langganannya. Gerai sore buka sampai kegiatan selesai.',
      hotspots: [
        H('etalase-kantin', 'Etalase kantin', 40, 56, 'ikon-kantin', 'toko:kantin', 'Nasi campur, siomay, buah potong, dan jajanan yang berganti tiap hari.'),
        H('meja-kantin', 'Meja langganan', 68, 74, 'ikon-teman', 'aktivitas:teman', 'Makan sambil cerita; yang dibagi selalu terasa lebih enak.'),
        H('antrean-kantin', 'Antrean jajan', 84, 48, 'ikon-jajanan', 'minigame:jajan', 'Menghitung uang saku sebelum sampai di depan etalase.')
      ],
      suasana: {
        pagi: 'Kantin menyiapkan etalase; bau nasi dan gorengan mendahului bel.',
        siang: 'Jam istirahat: antrean, tawa, dan keputusan besar soal lauk.',
        sore: 'Gerai sore lebih sepi. Yang tinggal biasanya menunggu jemputan atau latihan.',
        malam: 'Etalase ditutup kain, kursi dinaikkan ke meja.'
      } })
  ];

  LOCATIONS.push(
    /* --------------------------------------------------------- sanggar */
    L({ id: 'sanggar', nama: 'Sanggar tari', bg: 'sanggar', grup: 'sanggar',
      jamBuka: J(8), jamTutup: J(21), ambience: 'sanggar', dalamRuangan: true,
      desc: 'Lantai yang hafal langkah semua kelompok, cermin besar, gambang di sudut, dan Kak Lia yang mendengar hitungan yang meleset dari ruangan sebelah.',
      hotspots: [
        H('lantai-latihan', 'Lantai latihan', 48, 74, 'ikon-selendang', 'aktivitas:latihan-sedang', 'Pemanasan, koreografi, pendinginan — urutannya tidak pernah ditawar.'),
        H('cermin-besar', 'Cermin besar', 52, 32, 'ikon-selendang', 'minigame:pose', 'Melihat gerak sendiri seperti dilihat penonton.'),
        H('gambang-sudut', 'Gambang di sudut', 84, 60, 'ikon-gambang', 'minigame:alat-musik', 'Alat musik yang menentukan napas seluruh tarian.'),
        H('rak-selendang', 'Rak selendang', 16, 52, 'ikon-selendang', 'aktivitas:bantu-sanggar', 'Melipat, menyusun, dan menyiapkan untuk kelompok berikutnya.'),
        H('pinggir-lantai', 'Pinggir lantai', 30, 88, 'ikon-jurnal', 'aktivitas:observasi-sanggar', 'Duduk mengamati dan mencatat. Tetap belajar walau tidak menari.')
      ],
      suasana: {
        pagi: 'Sanggar masih sepi; lantai baru disapu dan cermin belum berembun.',
        siang: 'Kelompok bergantian memakai lantai, hitungan berpindah dari satu suara ke suara lain.',
        sore: 'Jam tersibuk sanggar: musik, hitungan, dan botol minum berjejer di dinding.',
        malam: 'Latihan terakhir selesai. Lantai kosong terasa seperti panggung yang sedang bernapas.'
      } }),
    L({ id: 'ruang-ganti', nama: 'Ruang ganti sanggar', bg: 'ruang-ganti', grup: 'sanggar',
      jamBuka: J(8), jamTutup: J(21), ambience: 'ruang-ganti', dalamRuangan: true,
      desc: 'Kostum berjejer, cermin kecil, jepit dan karet rambut yang selalu berpindah tangan, dan gugup yang dibagi rata sebelum tampil.',
      hotspots: [
        H('gantungan-kostum', 'Gantungan kostum', 34, 44, 'ikon-kostum', 'aktivitas:rawat-kostum', 'Mengecek kancing, jahitan, dan hiasan kepala satu-satu.'),
        H('meja-sanggul', 'Meja sanggul', 66, 58, 'ikon-sanggul', 'minigame:sanggul', 'Sanggul, jepit, dan kesabaran yang dilatih bertahun-tahun.'),
        H('kotak-jahit', 'Kotak jahit', 82, 74, 'ikon-jahit', 'minigame:jahit', 'Jarum, benang warna-warni, dan kancing cadangan penyelamat.')
      ],
      suasana: {
        pagi: 'Kostum tergantung diam seperti penari yang masih tidur.',
        siang: 'Seseorang selalu kehilangan karet rambut, dan seseorang selalu punya cadangan.',
        sore: 'Ruang ganti penuh suara sebelum latihan dan penuh cerita sesudahnya.',
        malam: 'Kostum dikembalikan rapi; yang robek sedikit dipisahkan untuk dijahit.'
      } }),
    L({ id: 'pemulihan', nama: 'Sudut pemulihan', bg: 'klinik', grup: 'sanggar',
      jamBuka: J(7), jamTutup: J(20), ambience: 'tenang', dalamRuangan: true,
      desc: 'Bangku panjang, bantal, dan tempat periksa yang didatangi bersama ibu. Di sini istirahat diperlakukan sebagai bagian latihan, bukan lawannya.',
      hotspots: [
        H('bangku-pulih', 'Bangku dan bantal', 38, 68, 'ikon-istirahat', 'pemulihan', 'Istirahat, kompres didampingi ibu, dan gerakan ringan terbimbing bila tahapnya boleh.'),
        H('meja-periksa', 'Ruang periksa', 72, 50, 'ikon-perban', 'pemulihan', 'Periksa ditemani ibu; pulangnya ada rencana yang jelas. Tidak dikunci uang saku.'),
        H('catatan-pulih', 'Catatan pemulihan', 86, 76, 'ikon-jurnal', 'jurnal', 'Kemajuan kecil hari ini, ditulis supaya besok bisa dibandingkan.')
      ],
      suasana: {
        pagi: 'Tenang dan terang. Hari pemulihan dimulai tanpa buru-buru.',
        siang: 'Kipas berputar pelan; yang menunggu giliran saling menyemangati.',
        sore: 'Dari jauh terdengar musik latihan, dekat tetapi tidak menuntut.',
        malam: 'Lampu diredupkan. Pulih juga pekerjaan, dan hari ini sudah dikerjakan.'
      } }),

    /* ------------------------------------------------------------ kota */
    L({ id: 'jalan', nama: 'Jalan dan gang', bg: 'jalan', grup: 'kota',
      jamBuka: 0, jamTutup: 1440, ambience: 'jalan', dalamRuangan: false,
      desc: 'Gang rumah, jalan besar, angkot, dan Jakarta yang tidak pernah benar-benar diam. Jalan pulang selalu ada dari sini.',
      hotspots: [
        H('angkot', 'Angkot lewat', 56, 62, 'ikon-jalan', 'aktivitas:perjalanan', 'Naik angkot: macet atau lancar, sampai juga.'),
        H('mulut-gang', 'Mulut gang', 20, 56, 'ikon-jalan', 'peta', 'Persimpangan kecil ke sekolah, sanggar, dan pasar.'),
        H('payung-jalan', 'Tepi jalan', 82, 72, 'ikon-payung', 'minigame:payung', 'Menyeberang dan berjalan hati-hati, apalagi kalau hujan.')
      ],
      suasana: {
        pagi: 'Jakarta berangkat bersama-sama: sekolah, kantor, pasar, semua sekaligus.',
        siang: 'Aspal memantulkan panas; bayangan pohon jadi tempat berhenti wajib.',
        sore: 'Arus pulang dimulai dan lampu-lampu kendaraan menyala satu-satu.',
        malam: 'Jalan besar masih hidup, gang sudah mengecil suaranya.'
      } }),
    L({ id: 'halte', nama: 'Halte', bg: 'halte', grup: 'kota',
      jamBuka: J(5, 30), jamTutup: J(21), ambience: 'jalan', dalamRuangan: false,
      desc: 'Bangku halte tempat menunggu jadi keterampilan: membaca arus kendaraan, menjaga tas, dan mengobrol dengan yang sama-sama menunggu.',
      hotspots: [
        H('bangku-halte', 'Bangku halte', 46, 70, 'ikon-istirahat', 'istirahat', 'Duduk sebentar, minum, dan melihat kota lewat.'),
        H('papan-rute', 'Papan rute', 74, 42, 'ikon-jalan', 'peta', 'Rute-rute yang pelan-pelan hafal di luar kepala.'),
        H('tepi-halte', 'Tepi halte', 24, 60, 'ikon-jalan', 'aktivitas:perjalanan', 'Kendaraan yang ditunggu akhirnya kelihatan.')
      ],
      suasana: {
        pagi: 'Halte penuh orang berangkat; semua menatap arah yang sama.',
        siang: 'Sepi dan panas, hanya yang sungguh-sungguh menunggu.',
        sore: 'Ramai lagi, kali ini semua ingin pulang.',
        malam: 'Lampu halte menyala; kendaraan terakhir tidak boleh terlewat.'
      } }),
    L({ id: 'warung', nama: 'Warung dekat sanggar', bg: 'warung', grup: 'kota',
      jamBuka: J(6), jamTutup: J(21), ambience: 'warung', dalamRuangan: true,
      desc: 'Warung nasi dan jajanan di mulut gang sanggar. Ibu warung tahu jadwal latihan lebih baik dari sebagian penari.',
      hotspots: [
        H('etalase-warung', 'Etalase warung', 42, 56, 'ikon-warung', 'toko:warung', 'Nasi uduk, ketoprak, gorengan, dan es selendang mayang.'),
        H('bangku-warung', 'Bangku panjang', 70, 76, 'ikon-teman', 'aktivitas:teman', 'Tempat sesudah latihan yang paling sering menang melawan langsung pulang.'),
        H('gerobak-jajan', 'Gerobak jajanan', 86, 50, 'ikon-jajanan', 'minigame:jajan', 'Jajanan sore yang baunya sampai ke pintu sanggar.')
      ],
      suasana: {
        pagi: 'Nasi uduk dan lontong sayur untuk yang berangkat pagi.',
        siang: 'Makan siang bergantian; kipas warung tidak pernah berhenti.',
        sore: 'Anak sanggar datang berombongan, masih berkeringat dan sangat lapar.',
        malam: 'Lampu warung hangat di mulut gang, teh manis terakhir sebelum tutup.'
      } }),
    L({ id: 'pasar', nama: 'Pasar tradisional', bg: 'pasar', grup: 'kota',
      jamBuka: J(5), jamTutup: J(19), ambience: 'pasar', dalamRuangan: false,
      desc: 'Kue basah, buah, kerak telor, kain, dan ibu-ibu pasar yang mengenal ibu Mikayla dari jauh. Pagi paling ramai, sore tinggal lapak-lapak terakhir.',
      hotspots: [
        H('lapak-kue', 'Lapak kue dan buah', 36, 62, 'ikon-pasar', 'toko:pasar', 'Kue cucur, onde-onde, pisang raja, dan jeruk yang boleh dicicipi.'),
        H('daftar-belanja', 'Daftar belanja ibu', 64, 48, 'ikon-jurnal', 'minigame:pasar-belanja', 'Mencari semua isi daftar tanpa tersesat di lorong pasar.'),
        H('lapak-kain', 'Lapak kain', 84, 66, 'ikon-batik', 'minigame:batik', 'Kain warna-warni yang membuat Mikayla memikirkan kostum.')
      ],
      suasana: {
        pagi: 'Pasar pada jam terbaiknya: semua segar, semua bersuara.',
        siang: 'Lorong mulai longgar; penjual sempat duduk dan mengobrol.',
        sore: 'Lapak terakhir menurunkan harga dan menaikkan keramahan.',
        malam: 'Pasar beres-beres di bawah lampu gantung, besok subuh mulai lagi.'
      } }),
    L({ id: 'taman', nama: 'Taman lingkungan', bg: 'taman', grup: 'kota',
      jamBuka: J(6), jamTutup: J(20), ambience: 'taman', dalamRuangan: false,
      desc: 'Pohon rindang, bangku, kucing taman yang memilih pangkuan sendiri, dan rumput yang cukup rata untuk menandai gerak tanpa alas kaki.',
      hotspots: [
        H('jalan-taman', 'Jalan setapak', 48, 78, 'ikon-taman', 'aktivitas:jalan-santai', 'Berjalan pelan di bawah pohon, tanpa target apa pun.'),
        H('bangku-taman', 'Bangku di bawah pohon', 74, 60, 'ikon-istirahat', 'istirahat', 'Duduk, minum, dan membiarkan kucing taman memutuskan.'),
        H('rumput-lapang', 'Rumput lapang', 24, 66, 'ikon-selendang', 'minigame:selendang', 'Menandai gerak selendang di udara terbuka.')
      ],
      suasana: {
        pagi: 'Yang olahraga pagi dan burung-burung berbagi taman dengan adil.',
        siang: 'Teduh pohon terasa seperti ruangan lain yang lebih baik.',
        sore: 'Anak-anak bermain, yang latihan menandai gerak, kucing mengawasi.',
        malam: 'Lampu taman menyala dan udara akhirnya sejuk.'
      } }),

    /* ------------------------------------------------------- panggung */
    L({ id: 'panggung-kecil', nama: 'Panggung kecil lingkungan', bg: 'panggung-kecil', grup: 'panggung',
      jamBuka: J(8), jamTutup: J(21), ambience: 'panggung-kecil', dalamRuangan: false,
      desc: 'Panggung acara lingkungan dan sekolah: tidak besar, tetapi penontonnya paling dekat dan tepuk tangannya paling jujur.',
      hotspots: [
        H('lantai-panggung-kecil', 'Lantai panggung', 50, 70, 'ikon-selendang', 'minigame:formasi', 'Menandai formasi di panggung yang ukurannya harus dihafal kaki.'),
        H('lampu-panggung-kecil', 'Lampu panggung', 80, 30, 'ikon-lampu', 'minigame:lampu', 'Lampu sederhana yang tetap harus tepat arahnya.'),
        H('kursi-penonton', 'Kursi penonton', 22, 84, 'ikon-teman', 'interaksi', 'Tempat ibu duduk, selalu bisa ditemukan dari panggung.')
      ],
      suasana: {
        pagi: 'Panggung kosong dengan sisa hiasan acara kemarin.',
        siang: 'Panitia dan kabel-kabel; acara selalu mulai dari beres-beres.',
        sore: 'Kursi disusun, pengeras suara dicoba, gugup mulai datang.',
        malam: 'Lampu panggung menyala dan lingkungan berkumpul.'
      } }),
    L({ id: 'panggung', nama: 'Panggung pertunjukan', bg: 'panggung', grup: 'panggung',
      jamBuka: J(8), jamTutup: J(21, 30), ambience: 'panggung', dalamRuangan: true,
      desc: 'Panggung sungguhan dengan tirai, lampu, dan lantai yang bunyinya berbeda. Di sini hitungan latihan berubah jadi pertunjukan.',
      hotspots: [
        H('tengah-panggung', 'Tengah panggung', 50, 72, 'ikon-selendang', 'minigame:ritme', 'Titik yang dicari semua penari tanpa melihat lantai.'),
        H('tirai', 'Tirai panggung', 16, 46, 'ikon-kostum', 'interaksi', 'Di baliknya gugup, di depannya musik.'),
        H('lampu-atas', 'Lampu atas', 78, 22, 'ikon-lampu', 'minigame:lampu', 'Cahaya yang membuat selendang terlihat dari baris terakhir.')
      ],
      suasana: {
        pagi: 'Panggung gelap dan besar, menunggu orang-orang yang menghidupkannya.',
        siang: 'Gladi dan penandaan lantai; semua orang menghitung langkah.',
        sore: 'Lampu dicoba satu-satu dan ruangan mulai terasa seperti acara.',
        malam: 'Tirai, cahaya, dan napas penonton. Malam pertunjukan.'
      } }),
    L({ id: 'belakang-panggung', nama: 'Belakang panggung', bg: 'belakang-panggung', grup: 'panggung',
      jamBuka: J(8), jamTutup: J(21, 30), ambience: 'belakang-panggung', dalamRuangan: true,
      desc: 'Kabel, kotak kostum, botol minum berlabel nama, dan bisik-bisik terakhir sebelum musik mulai. Dunia kecil yang hanya diketahui penari.',
      hotspots: [
        H('kotak-kostum', 'Kotak kostum', 32, 70, 'ikon-kostum', 'minigame:kostum', 'Kostum, selendang, dan hiasan kepala yang dicek dua kali.'),
        H('cermin-darurat', 'Cermin darurat', 64, 48, 'ikon-sanggul', 'minigame:sanggul', 'Pemeriksaan terakhir sanggul dan jepit.'),
        H('sudut-napas', 'Sudut tenang', 86, 78, 'ikon-istirahat', 'istirahat', 'Menarik napas, minum, dan mengingat hitungan pertama.')
      ],
      suasana: {
        pagi: 'Kotak-kotak baru datang; belakang panggung masih berupa rencana.',
        siang: 'Semua kelompok mencari sudutnya masing-masing.',
        sore: 'Sanggul, kostum, dan gugup yang saling ditenangkan.',
        malam: 'Bisik-bisik, hitungan dari jauh, dan tepuk tangan yang terdengar dari balik tirai.'
      } }),
    L({ id: 'walkot', nama: 'Kantor Wali Kota Jakarta Timur', bg: 'walkot', grup: 'panggung',
      jamBuka: J(7), jamTutup: J(20), ambience: 'kota', dalamRuangan: false,
      desc: 'Tempat lomba pertama Mikayla. Gedungnya tetap sama, tetapi Mikayla yang kembali ke sini tidak pernah sama dengan yang dulu.',
      hotspots: [
        H('halaman-walkot', 'Halaman gedung', 48, 76, 'ikon-jalan', 'interaksi', 'Tempat rombongan berkumpul dan foto sebelum masuk.'),
        H('aula-walkot', 'Pintu aula', 72, 48, 'ikon-selendang', 'pergi:belakang-panggung', 'Ke ruangan persiapan dan belakang panggung acara.'),
        H('tangga-walkot', 'Tangga depan', 24, 62, 'ikon-foto', 'minigame:foto', 'Foto kelompok yang selalu butuh tiga kali percobaan.')
      ],
      suasana: {
        pagi: 'Gedung pemerintahan mulai bekerja; rombongan acara datang lebih pagi dari semua.',
        siang: 'Halaman terang dan resmi, anak-anak sanggar membuatnya lebih hidup.',
        sore: 'Acara selesai satu-satu, foto terakhir diambil di tangga.',
        malam: 'Lampu gedung menyala dan halaman kembali sepi.'
      } }),
    L({ id: 'ancol', nama: 'Ancol', bg: 'ancol', grup: 'panggung',
      jamBuka: J(8), jamTutup: J(20), ambience: 'laut', dalamRuangan: false,
      desc: 'Laut Jakarta, angin asin, dan panggung festival tempat liburan SD ke SMP berubah jadi kenangan besar. Kunjungan ke sini selalu bersama ibu atau rombongan.',
      hotspots: [
        H('tepi-laut', 'Tepi laut', 36, 72, 'ikon-laut', 'istirahat', 'Melihat air dan kapal jauh sambil makan bekal.'),
        H('panggung-festival', 'Panggung festival', 68, 52, 'ikon-selendang', 'pergi:belakang-panggung', 'Panggung terbuka dengan angin yang ikut menari.'),
        H('jalan-ancol', 'Jalan tepi pantai', 86, 80, 'ikon-taman', 'aktivitas:jalan-santai', 'Berjalan pelan bersama ibu, tanpa jadwal latihan.')
      ],
      suasana: {
        pagi: 'Laut masih tenang dan udara belum panas.',
        siang: 'Angin asin, matahari penuh, dan botol minum yang cepat habis.',
        sore: 'Cahaya sore di atas air membuat semua orang berhenti sebentar.',
        malam: 'Lampu-lampu tepi laut menyala dan rombongan bersiap pulang.'
      } })
  );

  function locationById(id) {
    return LOCATIONS.filter(function (l) { return l.id === id; })[0] || null;
  }

  /* --------------------------------------------------------------- NPC */
  function S(dari, sampai, lokasi, kegiatan) {
    return { dari: dari, sampai: sampai, lokasi: lokasi, kegiatan: kegiatan };
  }
  /* jadwal = hari biasa fase SD (atau semua fase bila jadwalSmp tidak ada).
     Celah jadwal berarti tokohnya sedang di rumahnya sendiri / di jalan dan
     tidak tampil ambient — interaksi tertulisnya tetap bisa dipicu. */
  var NPCS = [
    { id: 'chevyta', nama: 'Chevyta', karakter: 'chevyta',
      peran: 'Ibu Mikayla — Chevyta Larasati',
      jadwal: [
        S(J(5), J(7, 30), 'dapur', 'Menyiapkan sarapan dan bekal'),
        S(J(7, 30), J(9, 30), 'pasar', 'Belanja sayur dan lauk'),
        S(J(9, 30), J(12), 'dapur', 'Memasak dan membereskan rumah'),
        S(J(12), J(14), 'ruang-keluarga', 'Istirahat dan mengurus rumah'),
        S(J(14), J(16), 'teras', 'Merawat tanaman dan menyambut yang pulang'),
        S(J(16), J(18, 30), 'dapur', 'Menyiapkan makan malam'),
        S(J(18, 30), J(22), 'ruang-keluarga', 'Makan malam dan mengobrol')
      ],
      jadwalAkhirPekan: [
        S(J(5, 30), J(8), 'dapur', 'Sarapan yang tidak buru-buru'),
        S(J(8), J(11), 'pasar', 'Belanja mingguan'),
        S(J(11), J(14), 'dapur', 'Memasak masakan yang lebih lama'),
        S(J(14), J(17), 'taman', 'Jalan sore dan duduk di bawah pohon'),
        S(J(17), J(19), 'teras', 'Teh sore di teras'),
        S(J(19), J(22), 'ruang-keluarga', 'Malam keluarga')
      ],
      obrolanLatar: [
        'Ibu mencicipi kuah, mengangguk sendiri, lalu menambah garam sedikit saja.',
        'Ibu melipat selendang latihan yang tertinggal di sofa, rapi seperti biasa.',
        'Dari dapur terdengar ibu bersenandung pelan sambil memotong sayur.',
        'Ibu mengecek botol minum Mikayla tanpa mengatakan apa-apa.'
      ] },
    { id: 'pelatih', nama: 'Kak Lia', karakter: 'pelatih',
      peran: 'Pelatih tari di sanggar',
      jadwal: [
        S(J(9), J(11, 30), 'sanggar', 'Menyiapkan lantai dan musik latihan'),
        S(J(11, 30), J(13), 'warung', 'Makan siang di warung dekat sanggar'),
        S(J(13), J(15), 'ruang-ganti', 'Mengecek kostum dan selendang'),
        S(J(15), J(19, 30), 'sanggar', 'Memimpin latihan kelompok'),
        S(J(19, 30), J(20, 30), 'sanggar', 'Catatan latihan dan beres-beres')
      ],
      jadwalAkhirPekan: [
        S(J(8, 30), J(12), 'sanggar', 'Latihan pagi akhir pekan'),
        S(J(12), J(13, 30), 'warung', 'Makan siang bersama anak-anak sanggar'),
        S(J(13, 30), J(17, 30), 'sanggar', 'Latihan kelompok dan gladi kecil'),
        S(J(17, 30), J(19), 'ruang-ganti', 'Merapikan kostum')
      ],
      obrolanLatar: [
        'Kak Lia menepuk hitungan di pahanya bahkan saat tidak ada musik.',
        '"Pemanasan dulu," kata Kak Lia, untuk keseribu kalinya, tetap sabar.',
        'Kak Lia menulis sesuatu di buku catatannya yang sampulnya sudah lecek.',
        'Kak Lia membetulkan posisi selendang adik kelompok dengan dua jari.'
      ] },
    { id: 'rani', nama: 'Rani', karakter: 'rani',
      peran: 'Teman sanggar sejak Kelompok 1',
      jadwal: [
        S(J(6, 30), J(7), 'sd', 'Datang pagi, menunggu di pohon besar'),
        S(J(7), J(12), 'kelas-sd', 'Pelajaran'),
        S(J(12), J(13), 'kantin', 'Makan siang dan jajan'),
        S(J(13), J(15), 'jalan', 'Pulang dan berangkat lagi'),
        S(J(15), J(18, 30), 'sanggar', 'Latihan kelompok'),
        S(J(18, 30), J(19, 30), 'warung', 'Jajan sesudah latihan')
      ],
      jadwalSmp: [
        S(J(6, 30), J(7), 'halte', 'Menunggu kendaraan ke sekolahnya'),
        S(J(7), J(14, 30), 'jalan', 'Sekolah di tempat lain, lalu perjalanan'),
        S(J(14, 30), J(15, 30), 'warung', 'Makan sebelum latihan'),
        S(J(15, 30), J(19), 'sanggar', 'Latihan kelompok'),
        S(J(19), J(20), 'halte', 'Menunggu kendaraan pulang')
      ],
      jadwalAkhirPekan: [
        S(J(8), J(10), 'taman', 'Main pagi di taman'),
        S(J(10), J(13), 'sanggar', 'Latihan akhir pekan'),
        S(J(13), J(15), 'warung', 'Makan siang lama'),
        S(J(15), J(17, 30), 'sanggar', 'Latihan dan bantu-bantu')
      ],
      obrolanLatar: [
        'Rani menyelipkan jeruk ke tasnya sendiri, lalu satu lagi untuk dibagi.',
        'Rani mengulang putaran yang kemarin meleset, pelan-pelan, sampai bisa.',
        '"Hitungan enamnya di sini," kata Rani sambil mengetuk lantai.',
        'Rani tertawa duluan sebelum ceritanya selesai.'
      ] },
    { id: 'salsa', nama: 'Salsa', karakter: 'salsa',
      peran: 'Teman sanggar, paling rapi soal kostum',
      jadwal: [
        S(J(6, 30), J(7), 'sd', 'Merapikan tas di halaman'),
        S(J(7), J(12), 'kelas-sd', 'Pelajaran'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(15), 'perpustakaan', 'Membaca dan mengerjakan PR'),
        S(J(15), J(18, 30), 'sanggar', 'Latihan kelompok'),
        S(J(18, 30), J(19, 30), 'ruang-ganti', 'Merapikan kostum sebelum pulang')
      ],
      jadwalSmp: [
        S(J(6, 30), J(7), 'halte', 'Berangkat sekolah'),
        S(J(7), J(14, 30), 'jalan', 'Sekolah di tempat lain, lalu perjalanan'),
        S(J(14, 30), J(15, 30), 'perpustakaan', 'PR sebelum latihan'),
        S(J(15, 30), J(19), 'sanggar', 'Latihan kelompok'),
        S(J(19), J(20), 'ruang-ganti', 'Mengecek jahitan kostum')
      ],
      jadwalAkhirPekan: [
        S(J(8, 30), J(10), 'pasar', 'Ikut belanja dan melihat lapak kain'),
        S(J(10), J(13), 'sanggar', 'Latihan akhir pekan'),
        S(J(13), J(14, 30), 'warung', 'Makan siang'),
        S(J(14, 30), J(17, 30), 'ruang-ganti', 'Menjahit dan merapikan kostum')
      ],
      obrolanLatar: [
        'Salsa mengeluarkan karet rambut cadangan sebelum ada yang meminta.',
        'Salsa melipat selendang dengan sudut yang bisa diukur penggaris.',
        '"Kancing ini tinggal menunggu waktu," kata Salsa, sudah memegang jarum.',
        'Salsa mencatat jadwal latihan di buku kecil bersampul bunga.'
      ] },
    { id: 'bila', nama: 'Bila', karakter: 'bila', fase: ['smp'],
      peran: 'Anggota Kelompok 3, pemalu tetapi hafalannya kuat',
      jadwal: [
        S(J(14), J(15, 30), 'halte', 'Datang lebih awal, menunggu berani masuk'),
        S(J(15, 30), J(19), 'sanggar', 'Latihan Kelompok 3'),
        S(J(19), J(19, 45), 'warung', 'Minum es teh sebelum pulang')
      ],
      jadwalAkhirPekan: [
        S(J(9), J(10), 'taman', 'Menandai gerak sendiri di rumput'),
        S(J(10), J(13), 'sanggar', 'Latihan Kelompok 3'),
        S(J(13), J(14, 30), 'warung', 'Makan siang bersama kelompok')
      ],
      obrolanLatar: [
        'Bila mengulang urutan gerak tanpa suara, bibirnya ikut menghitung.',
        'Bila berdiri di baris belakang, tetapi hitungannya tidak pernah tertinggal.',
        '"Kak, yang tadi sekali lagi boleh?" tanya Bila, pelan sekali.',
        'Bila tersenyum kecil setiap kali formasinya pas.'
      ] },
    { id: 'tia', nama: 'Tia', karakter: 'tia', fase: ['smp'],
      peran: 'Anggota Kelompok 3, paling berani dan paling banyak tanya',
      jadwal: [
        S(J(14, 30), J(15, 30), 'warung', 'Jajan sebelum latihan'),
        S(J(15, 30), J(19), 'sanggar', 'Latihan Kelompok 3'),
        S(J(19), J(20), 'jalan', 'Pulang sambil bercerita')
      ],
      jadwalAkhirPekan: [
        S(J(9, 30), J(13), 'sanggar', 'Latihan Kelompok 3'),
        S(J(13), J(15), 'taman', 'Main dan menandai gerak di taman'),
        S(J(15), J(17), 'warung', 'Jajan sore')
      ],
      obrolanLatar: [
        '"Kenapa selendangnya harus ke kiri dulu?" tanya Tia, sungguh-sungguh ingin tahu.',
        'Tia mencoba putaran baru sebelum disuruh, lalu tertawa saat oleng.',
        'Tia menghitung keras-keras untuk satu kelompok.',
        'Tia menyimpan jepit cadangan di semua kantong tasnya.'
      ] },
    { id: 'sekar', nama: 'Sekar', karakter: 'sekar', fase: ['smp'],
      peran: 'Anggota Kelompok 3, tenang dan teliti',
      jadwal: [
        S(J(14), J(15, 30), 'perpustakaan', 'Membaca sebelum latihan'),
        S(J(15, 30), J(19), 'sanggar', 'Latihan Kelompok 3'),
        S(J(19), J(20), 'ruang-ganti', 'Merapikan selendang kelompok')
      ],
      jadwalAkhirPekan: [
        S(J(8, 30), J(10), 'perpustakaan', 'Meminjam buku cerita'),
        S(J(10), J(13), 'sanggar', 'Latihan Kelompok 3'),
        S(J(13), J(14, 30), 'warung', 'Makan siang bersama kelompok')
      ],
      obrolanLatar: [
        'Sekar mencatat formasi di buku kecil dengan titik-titik rapi.',
        'Sekar mengingatkan yang lain minum sebelum disuruh siapa pun.',
        '"Aku di titik ini, ya," kata Sekar, dan titiknya selalu benar.',
        'Sekar melipat selendang temannya yang tertinggal, tanpa mengomel.'
      ] },
    { id: 'guru', nama: 'Bu Guru', karakter: 'guru',
      peran: 'Guru kelas Mikayla',
      jadwal: [
        S(J(6, 30), J(7), 'sd', 'Piket gerbang'),
        S(J(7), J(12, 30), 'kelas-sd', 'Mengajar'),
        S(J(12, 30), J(14), 'kantin', 'Makan siang'),
        S(J(14), J(16, 30), 'kelas-sd', 'Memeriksa tugas dan kegiatan sore')
      ],
      jadwalSmp: [
        S(J(6, 30), J(7), 'smp', 'Piket gerbang'),
        S(J(7), J(12), 'kelas-smp', 'Mengajar'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(16, 30), 'kelas-smp', 'Pelajaran dan wali kelas')
      ],
      jadwalAkhirPekan: [],
      obrolanLatar: [
        'Bu Guru memeriksa buku tugas dengan pulpen merah dan wajah yang adil.',
        '"Yang belum paham boleh tanya sekarang," kata Bu Guru, dan maksudnya sungguhan.',
        'Bu Guru merapikan meja sebelum pulang, seperti kelasnya diharapkan rapi.',
        'Bu Guru hafal siapa yang latihan sore ini dan siapa yang harus diingatkan PR.'
      ] },
    { id: 'penjual', nama: 'Ibu Warung', karakter: 'penjual',
      peran: 'Penjual warung dekat sanggar',
      jadwal: [
        S(J(6), J(9), 'warung', 'Sarapan: nasi uduk dan lontong sayur'),
        S(J(9), J(10), 'pasar', 'Belanja bahan yang kurang'),
        S(J(10), J(21), 'warung', 'Menjaga warung')
      ],
      obrolanLatar: [
        '"Latihan jam berapa hari ini?" tanya Ibu Warung, padahal sudah tahu.',
        'Ibu Warung menambahkan kerupuk tanpa menghitungnya.',
        'Ibu Warung mengipasi gorengan yang baru diangkat.',
        '"Minum dulu, baru cerita," kata Ibu Warung kepada anak sanggar yang kehausan.'
      ] },
    { id: 'teman-sd', nama: 'Teman-teman SD', karakter: 'teman-sd', fase: ['sd'],
      peran: 'Teman sekelas di SD',
      jadwal: [
        S(J(6, 30), J(7), 'sd', 'Berkumpul di pohon besar'),
        S(J(7), J(12), 'kelas-sd', 'Pelajaran'),
        S(J(12), J(13, 30), 'kantin', 'Makan dan jajan'),
        S(J(13, 30), J(16), 'taman', 'Main sepulang sekolah')
      ],
      jadwalAkhirPekan: [
        S(J(8), J(11), 'taman', 'Main pagi'),
        S(J(15), J(17, 30), 'jalan', 'Bersepeda dan jajan di gang')
      ],
      obrolanLatar: [
        'Teman-teman SD menukar stiker dan cerita akhir pekan.',
        '"Kamu tampil lagi kapan?" tanya seseorang sambil mengunyah bakwan.',
        'Suara tawa teman sekelas terdengar sampai koridor.',
        'Seseorang kehilangan penghapus, seperti setiap hari.'
      ] },
    { id: 'teman-smp', nama: 'Teman-teman SMP', karakter: 'teman-smp', fase: ['smp'],
      peran: 'Teman sekelas baru di SMP',
      jadwal: [
        S(J(6, 30), J(7), 'smp', 'Berkumpul di koridor'),
        S(J(7), J(12), 'kelas-smp', 'Pelajaran'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(15), 'kelas-smp', 'Pelajaran terakhir'),
        S(J(15), J(17), 'perpustakaan', 'Tugas kelompok')
      ],
      jadwalAkhirPekan: [
        S(J(9), J(12), 'perpustakaan', 'Tugas kelompok akhir pekan'),
        S(J(15), J(17, 30), 'taman', 'Jalan sore')
      ],
      obrolanLatar: [
        'Teman-teman SMP membandingkan catatan dan jadwal ulangan.',
        '"Ajarin gerak yang kemarin, dong," kata seseorang, setengah bercanda.',
        'Anak-anak baru pelan-pelan berhenti terasa baru.',
        'Tugas kelompok selalu dimulai dengan jajan dulu.'
      ] },
    { id: 'pustakawan', nama: 'Kak Pustakawan', karakter: 'pustakawan',
      peran: 'Penjaga perpustakaan',
      jadwal: [
        S(J(7), J(12), 'perpustakaan', 'Menjaga meja peminjaman'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(19), 'perpustakaan', 'Merapikan rak dan membantu yang mencari buku')
      ],
      jadwalAkhirPekan: [
        S(J(8), J(15), 'perpustakaan', 'Jaga Sabtu')
      ],
      obrolanLatar: [
        'Kak Pustakawan mengembalikan buku ke rak tanpa melihat labelnya.',
        '"Buku tari yang baru ada di rak kedua," katanya sebelum ditanya.',
        'Kak Pustakawan membetulkan sampul buku yang lepas dengan sabar.',
        'Stempel tanggal berbunyi pelan dan memuaskan.'
      ] },
    { id: 'penjual-pasar', nama: 'Ibu Pasar', karakter: 'penjual-pasar',
      peran: 'Penjual kue dan buah langganan ibu',
      jadwal: [
        S(J(5), J(13), 'pasar', 'Menjaga lapak kue dan buah'),
        S(J(13), J(15), 'jalan', 'Mengantar pesanan dan pulang sebentar'),
        S(J(15), J(19), 'pasar', 'Lapak sore')
      ],
      obrolanLatar: [
        '"Pisangnya yang ini, buat bekal latihan," kata Ibu Pasar, sudah hafal.',
        'Ibu Pasar menyusun kue cucur seperti bunga.',
        'Ibu Pasar memberi cicipan jeruk kepada yang ragu.',
        '"Salam buat ibumu," kata Ibu Pasar setiap kali, dan selalu disampaikan.'
      ] }
  ];

  function npcById(id) {
    return NPCS.filter(function (n) { return n.id === id; })[0] || null;
  }
  var KELOMPOK3 = ['bila', 'tia', 'sekar'];
  function npcTampil(npc, sim, ctx) {
    var fase = phaseKey(sim, babDariCtx(ctx));
    if (KELOMPOK3.indexOf(npc.id) >= 0)
      return fase === 'smp' || !!(ctx && ctx.kelompok3);
    if (npc.fase && npc.fase.indexOf(fase) < 0) return false;
    return true;
  }
  function scheduleFor(npc, sim, ctx) {
    if (typeof npc === 'string') npc = npcById(npc);
    if (!npc) return [];
    if (akhirPekan(sim) && npc.jadwalAkhirPekan) return npc.jadwalAkhirPekan;
    if (phaseKey(sim, babDariCtx(ctx)) === 'smp' && npc.jadwalSmp) return npc.jadwalSmp;
    return npc.jadwal || [];
  }
  /* Hujan menggeser yang di luar ke tempat berteduh terdekat. Dunianya
     terasa hidup, dan tidak ada tokoh yang hilang karena cuaca. */
  var TEDUH = { taman: 'teras', jalan: 'halte', pasar: 'warung', sd: 'kelas-sd',
    smp: 'kelas-smp', ancol: 'belakang-panggung', walkot: 'belakang-panggung',
    'panggung-kecil': 'belakang-panggung' };
  function entriSekarang(npc, sim, ctx) {
    var menit = ((Math.round(num(sim && sim.menit, J(6))) % 1440) + 1440) % 1440;
    var e = scheduleFor(npc, sim, ctx).filter(function (x) {
      return menit >= x.dari && menit < x.sampai;
    })[0];
    if (!e) return null;
    /* Liburan: tidak ada yang ambient di sekolah yang tutup. Tokohnya
       muncul lagi pada entri jadwal berikutnya (sanggar, warung, taman). */
    if (detailPhase(sim, babDariCtx(ctx)) === 'liburan'
      && ['sd', 'kelas-sd', 'smp', 'kelas-smp', 'kantin'].indexOf(e.lokasi) >= 0) return null;
    e = salin(e);
    e.berteduh = false;
    if (sim && sim.cuaca === 'hujan' && TEDUH[e.lokasi]) {
      e.lokasiAsal = e.lokasi;
      e.lokasi = TEDUH[e.lokasi];
      e.berteduh = true;
      e.kegiatan = e.kegiatan + ' — berteduh dulu sampai hujan reda';
    }
    return e;
  }
  function npcWhere(sim, npcId, ctx) {
    var npc = npcById(npcId);
    if (!npc || !npcTampil(npc, sim, ctx)) return null;
    var e = entriSekarang(npc, sim, ctx);
    if (!e) return null;
    return Object.assign(salin(npc), e);
  }
  function npcsAt(sim, locationId, ctx) {
    return NPCS.filter(function (n) { return npcTampil(n, sim, ctx); })
      .map(function (n) {
        var e = entriSekarang(n, sim, ctx);
        return e && e.lokasi === locationId ? Object.assign(salin(n), e) : null;
      })
      .filter(Boolean);
  }

  /* ------------------------------------------------- buka/tutup, peta */
  function openInfo(loc, sim, ctx) {
    if (typeof loc === 'string') loc = locationById(loc);
    if (!loc) return { buka: false, alasan: 'Tempat itu tidak ada di peta.' };
    var fase = phaseKey(sim, babDariCtx(ctx));
    if (loc.fase && loc.fase.indexOf(fase) < 0)
      return { buka: false, alasan: fase === 'smp'
        ? loc.nama + ' sudah jadi kenangan masa SD.'
        : loc.nama + ' belum jadi bagian hari-hari Mikayla.' };
    if (loc.hariSekolahSaja && detailPhase(sim, babDariCtx(ctx)) === 'liburan')
      return { buka: false, alasan: loc.nama + ' libur. Rumah, sanggar, taman, dan pasar tetap terbuka.' };
    if (loc.hariSekolahSaja && akhirPekan(sim))
      return { buka: false, alasan: loc.nama + ' tutup di akhir pekan. Hari sekolah selalu kembali.' };
    var menit = ((Math.round(num(sim && sim.menit, J(6))) % 1440) + 1440) % 1440;
    if (menit < loc.jamBuka || menit >= loc.jamTutup)
      return { buka: false, alasan: loc.nama + ' buka pukul ' + timeLabel(loc.jamBuka) +
        '–' + timeLabel(loc.jamTutup % 1440) + '. Rumah dan dapur selalu terbuka.' };
    return { buka: true, alasan: '' };
  }
  function isOpen(loc, sim, ctx) { return openInfo(loc, sim, ctx).buka; }

  function locationsFor(sim, ctx) {
    ctx = ctx || {};
    var fase = phaseKey(sim, babDariCtx(ctx));
    return LOCATIONS
      .filter(function (l) { return ctx.semua || !l.fase || l.fase.indexOf(fase) >= 0; })
      .map(function (l) {
        var out = salin(l), info = openInfo(l, sim, ctx);
        out.buka = info.buka;
        out.alasanTutup = info.alasan;
        out.npcs = npcsAt(sim, l.id, ctx).map(function (n) { return n.id; });
        out.jumlahNpc = out.npcs.length;
        out.jumlahInteraksi = info.buka
          ? availableInteractions(sim, ctx.state || null, l.id, ctx).length : 0;
        return out;
      });
  }

  /* ------------------------------------------------------------ suasana */
  var CUACA_LUAR = {
    hujan: ['Hujan turun rata; bau tanah basah dan suara genteng jadi musik latar.',
      'Air hujan membuat sungai-sungai kecil di tepi jalan. Payung bekerja keras hari ini.'],
    gerimis: ['Gerimis halus membasahi daun dan ujung selendang yang tidak disimpan.',
      'Gerimis tipis, cukup untuk membuat semua orang berjalan lebih cepat.'],
    panas: ['Matahari Jakarta sedang tidak bercanda. Bayangan dan botol minum jadi harta.',
      'Udara pengap dan terang sekali; yang teduh terasa seperti hadiah.'],
    berawan: ['Awan tipis menahan terik. Hari yang enak untuk berjalan ke mana pun.'],
    cerah: ['Langit bersih dan anginnya baik. Jakarta pada suasana hati terbaiknya.']
  };
  var CUACA_DALAM = {
    hujan: ['Di luar hujan; di dalam, suaranya membuat ruangan terasa lebih hangat.',
      'Hujan memukul jendela pelan-pelan, seperti hitungan yang lain.'],
    gerimis: ['Gerimis di luar jendela, kaca berembun sedikit.'],
    panas: ['Di luar terik; kipas di dalam bekerja untuk semua orang.'],
    berawan: ['Cahaya berawan masuk lembut lewat jendela.'],
    cerah: ['Cahaya matahari menggambar bentuk jendela di lantai.']
  };
  function ambientLine(sim, locationId, ctx) {
    var loc = locationById(locationId);
    if (!loc) return '';
    var pita = timeBand(sim && sim.menit);
    var hari = Math.round(num(sim && sim.hari, 1));
    var cuaca = (sim && sim.cuaca) || 'cerah';
    var dasar = (loc.suasana && loc.suasana[pita]) || loc.desc;
    /* Bergantian deterministik: suasana tempat, cuaca, atau obrolan latar
       tokoh yang sedang di situ — supaya lokasi yang sama tidak berbunyi
       sama setiap hari, tetapi juga tidak mengocok ulang tiap render. */
    var giliran = hash(locationId + '|' + hari + '|' + pita) % 3;
    if (giliran === 1) {
      var tabel = loc.dalamRuangan ? CUACA_DALAM : CUACA_LUAR;
      return pilihTetap(tabel[cuaca] || tabel.cerah, locationId + hari + cuaca) || dasar;
    }
    if (giliran === 2) {
      var orang = npcsAt(sim, locationId, ctx);
      if (orang.length) {
        var n = orang[hash(locationId + '|' + hari + '|orang') % orang.length];
        var baris = pilihTetap(n.obrolanLatar, n.id + '|' + hari + '|' + pita);
        if (baris) return baris;
      }
    }
    return dasar;
  }

  /* ----------------------------------------------------------- kalender */
  var NAMA_HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  var NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
    'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var HARI_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  /* Kejadian generik dan adil: ritme mingguan yang bisa direncanakan plus
     satu kejadian kecil bergilir. Tidak ada tanggal nyata, gelar, atau
     hukuman yang dikarang; melewatkan satu kejadian tidak mengunci apa pun
     karena ritmenya kembali minggu depan. */
  var RITME = {
    0: [{ id: 'sekolah', judul: 'Hari sekolah', lokasi: 'sd', jam: J(7), desc: 'Pelajaran dan PR baru.' }],
    1: [{ id: 'latihan', judul: 'Latihan sanggar', lokasi: 'sanggar', jam: J(15, 30), desc: 'Latihan kelompok seperti biasa.' }],
    2: [{ id: 'perpustakaan', judul: 'Sore perpustakaan', lokasi: 'perpustakaan', jam: J(15), desc: 'Buku baru dan PR yang dibereskan.' }],
    3: [{ id: 'latihan', judul: 'Latihan sanggar', lokasi: 'sanggar', jam: J(15, 30), desc: 'Pengulangan koreografi minggu ini.' }],
    4: [{ id: 'keluarga', judul: 'Malam keluarga', lokasi: 'ruang-keluarga', jam: J(19), desc: 'Makan malam yang tidak buru-buru.' }],
    5: [{ id: 'latihan-akhir-pekan', judul: 'Latihan akhir pekan', lokasi: 'sanggar', jam: J(10), desc: 'Latihan pagi dan bantu-bantu di sanggar.' }],
    6: [{ id: 'pasar-pagi', judul: 'Pasar pagi bersama ibu', lokasi: 'pasar', jam: J(8), desc: 'Belanja mingguan dan kue basah.' }]
  };
  var KEJADIAN_GILIR = [
    { id: 'hari-kostum', judul: 'Hari merawat kostum', lokasi: 'ruang-ganti', jam: J(15),
      desc: 'Kancing, jahitan, dan selendang dicek bersama-sama.' },
    { id: 'latihan-gabungan', judul: 'Latihan gabungan', lokasi: 'sanggar', jam: J(15, 30),
      desc: 'Kelompok-kelompok berlatih bergantian dan saling menonton.' },
    { id: 'buku-baru', judul: 'Buku baru di perpustakaan', lokasi: 'perpustakaan', jam: J(14),
      desc: 'Rak seni mendapat tambahan; yang cepat dapat duluan.' },
    { id: 'jajan-bersama', judul: 'Jajan bersama sesudah latihan', lokasi: 'warung', jam: J(18, 30),
      desc: 'Warung dekat sanggar, rombongan lengkap.' },
    { id: 'taman-sore', judul: 'Sore di taman', lokasi: 'taman', jam: J(16),
      desc: 'Jalan santai, bekal, dan kucing taman.' },
    { id: 'bersih-sanggar', judul: 'Bersih-bersih sanggar', lokasi: 'sanggar', jam: J(14),
      desc: 'Lantai, cermin, dan rak selendang dirapikan bersama.' },
    { id: 'foto-kelompok', judul: 'Foto kelompok', lokasi: 'sanggar', jam: J(17),
      desc: 'Foto untuk dinding sanggar; semua harus masuk bingkai.' },
    { id: 'musik-lama', judul: 'Mendengarkan rekaman gambang', lokasi: 'sanggar', jam: J(15),
      desc: 'Kak Lia memutar rekaman lama dan semua mendengar hitungannya.' }
  ];
  function kejadianHari(hariKe, pekan, fase, rinci) {
    var out = salin(RITME[pekan] || []);
    if (rinci === 'liburan') {
      out = out.filter(function (e) { return e.id !== 'sekolah' && e.id !== 'perpustakaan'; });
      if (pekan <= 4 && !out.length)
        out.push({ id: 'hari-liburan', judul: 'Hari liburan', lokasi: 'teras', jam: J(9),
          desc: 'Tidak ada bel sekolah. Hari diisi sendiri, pelan-pelan.' });
    }
    out.forEach(function (e) {
      if (e.lokasi === 'sd' && fase === 'smp') e.lokasi = 'smp';
    });
    /* Satu kejadian gilir tiap tiga hari, dipilih tetap dari nomor hari. */
    if (hariKe % 3 === 0) {
      var e = salin(KEJADIAN_GILIR[hash('kejadian|' + hariKe) % KEJADIAN_GILIR.length]);
      if (!out.some(function (x) { return x.id === e.id; })) out.push(e);
    }
    return out.sort(function (a, b) { return a.jam - b.jam; });
  }
  function calendar(sim, ctx) {
    ctx = ctx || {};
    var k = (sim && sim.kalender) || { tanggal: 1, bulan: 0, hariPekan: 0 };
    var tanggal = clamp(Math.round(num(k.tanggal, 1)), 1, 31);
    var bulan = clamp(Math.round(num(k.bulan, 0)), 0, 11);
    var pekan = hariPekan(sim);
    var hariKe = Math.max(1, Math.round(num(sim && sim.hari, 1)));
    var fase = phaseKey(sim, babDariCtx(ctx));
    var rinci = detailPhase(sim, babDariCtx(ctx));
    var jumlah = clamp(Math.round(num(ctx.jumlahHari, 14)), 1, 60);
    var janji = ctx.state ? promiseList(ctx.state, sim) : [];
    var hari = [];
    for (var i = 0; i < jumlah; i++) {
      var d = {
        hariKe: hariKe + i, namaHari: NAMA_HARI[pekan], hariPekan: pekan,
        tanggal: tanggal, bulan: bulan, namaBulan: NAMA_BULAN[bulan],
        tanggalLabel: NAMA_HARI[pekan] + ', ' + tanggal + ' ' + NAMA_BULAN[bulan],
        akhirPekan: pekan > 4,
        sekolah: pekan <= 4 && rinci !== 'liburan',
        hariIni: i === 0,
        /* Cuaca hanya diketahui hari ini; sim yang mengocok besok, jadi
           kalender tidak mengarang prakiraan yang nanti dilanggar sim. */
        cuaca: i === 0 ? ((sim && sim.cuaca) || 'cerah') : null,
        kejadian: kejadianHari(hariKe + i, pekan, fase, rinci),
        janji: janji.filter(function (p) { return p.hariJatuhTempo === hariKe + i && !p.selesai; })
      };
      hari.push(d);
      pekan = (pekan + 1) % 7;
      tanggal += 1;
      if (tanggal > HARI_BULAN[bulan]) { tanggal = 1; bulan = (bulan + 1) % 12; }
    }
    return { hariIni: hari[0], hari: hari, janji: janji, fase: fase, faseRinci: rinci };
  }

  /* ------------------------------------------------------- state dunia */
  function createWorldState() {
    return {
      versi: 3, lokasi: 'kamar',
      dikunjungi: {},          // id lokasi -> {jumlah, hariTerakhir}
      interaksi: {},           // id -> {jumlah, hariTerakhir, lokasi}
      quest: {},               // id -> {id,judul,tahap,total,selesai,hariMulai,hariSelesai}
      janji: {},               // id -> {id,teks,hariDibuat,hariJatuhTempo,selesai,hariSelesai,dari}
      koleksi: {},             // id -> {id,nama,jumlah,hariDapat,dari}
      catatan: [],             // {hari,teks} terbaru di belakang, maks 160
      statistik: { interaksi: 0, questSelesai: 0, janjiDitepati: 0, item: 0, kunjungan: 0 }
    };
  }
  function objek(x) { return (x && typeof x === 'object' && !Array.isArray(x)) ? x : {}; }
  function lengkapiState(st) {
    var dasar = createWorldState();
    st = (st && typeof st === 'object') ? st : {};
    st.versi = 3;
    if (!locationById(st.lokasi)) st.lokasi = 'kamar';
    ['dikunjungi', 'interaksi', 'quest', 'janji', 'koleksi'].forEach(function (k) {
      st[k] = objek(st[k]);
    });
    Object.keys(st.dikunjungi).forEach(function (id) {
      var v = objek(st.dikunjungi[id]);
      if (!locationById(id)) { delete st.dikunjungi[id]; return; }
      st.dikunjungi[id] = { jumlah: Math.max(0, Math.round(num(v.jumlah, 0))),
        hariTerakhir: Math.max(0, Math.round(num(v.hariTerakhir, 0))) };
    });
    Object.keys(st.interaksi).forEach(function (id) {
      var v = objek(st.interaksi[id]);
      st.interaksi[id] = { jumlah: Math.max(0, Math.round(num(v.jumlah, 0))),
        hariTerakhir: Math.max(0, Math.round(num(v.hariTerakhir, 0))),
        lokasi: String(v.lokasi || '') };
    });
    Object.keys(st.quest).forEach(function (id) {
      var v = objek(st.quest[id]);
      var total = Math.max(1, Math.round(num(v.total, 1)));
      var tahap = clamp(Math.round(num(v.tahap, 0)), 0, total);
      st.quest[id] = { id: id, judul: String(v.judul || id), tahap: tahap, total: total,
        selesai: tahap >= total,
        hariMulai: Math.max(0, Math.round(num(v.hariMulai, 0))),
        hariSelesai: Math.max(0, Math.round(num(v.hariSelesai, 0))) };
    });
    Object.keys(st.janji).forEach(function (id) {
      var v = objek(st.janji[id]);
      st.janji[id] = { id: id, teks: String(v.teks || id),
        hariDibuat: Math.max(0, Math.round(num(v.hariDibuat, 0))),
        hariJatuhTempo: Math.max(0, Math.round(num(v.hariJatuhTempo, 0))),
        selesai: !!v.selesai,
        hariSelesai: Math.max(0, Math.round(num(v.hariSelesai, 0))),
        dari: String(v.dari || '') };
    });
    Object.keys(st.koleksi).forEach(function (id) {
      var v = objek(st.koleksi[id]);
      st.koleksi[id] = { id: id, nama: String(v.nama || id),
        jumlah: Math.max(1, Math.round(num(v.jumlah, 1))),
        hariDapat: Math.max(0, Math.round(num(v.hariDapat, 0))),
        dari: String(v.dari || '') };
    });
    st.catatan = (Array.isArray(st.catatan) ? st.catatan : [])
      .filter(function (c) { return c && typeof c.teks === 'string'; })
      .map(function (c) { return { hari: Math.max(0, Math.round(num(c.hari, 0))), teks: c.teks }; })
      .slice(-160);
    st.statistik = objek(st.statistik);
    Object.keys(dasar.statistik).forEach(function (k) {
      st.statistik[k] = Math.max(0, Math.round(num(st.statistik[k], 0)));
    });
    return st;
  }
  /* Save V1/V2 tidak punya dunia: mulai bersih di kamar, tanpa mengarang
     quest/janji yang "sudah" terjadi. Save V3 yang rusak sebagian
     diselamatkan per bagian, bukan dibuang seluruhnya. */
  function migrateWorldState(x) {
    if (x && typeof x === 'object' && x.world && typeof x.world === 'object') x = x.world;
    if (!x || typeof x !== 'object') return createWorldState();
    var salinan;
    try { salinan = salin(x); } catch (e) { return createWorldState(); }
    /* Objek yang jelas bukan state dunia (mis. state game V2 utuh). */
    if (!salinan.interaksi && !salinan.quest && !salinan.janji && !salinan.koleksi
      && !salinan.dikunjungi && salinan.versi !== 3) return createWorldState();
    return lengkapiState(salinan);
  }
  function ambilState(state) {
    if (!state || typeof state !== 'object') return createWorldState();
    if (state.world && typeof state.world === 'object') return lengkapiState(state.world);
    if (state.interaksi || state.quest || state.janji || state.koleksi
      || state.dikunjungi || state.versi === 3) return lengkapiState(state);
    /* State game tanpa dunia: pasangkan dunia baru di tempatnya. */
    state.world = createWorldState();
    return state.world;
  }
  function catat(st, sim, teks) {
    st.catatan.push({ hari: Math.max(1, Math.round(num(sim && sim.hari, 1))), teks: teks });
    if (st.catatan.length > 160) st.catatan.splice(0, st.catatan.length - 160);
  }
  function visit(state, sim, locationId, ctx) {
    var st = ambilState(state), loc = locationById(locationId);
    if (!loc) return { ok: false, pesan: 'Tempat itu tidak ada di peta.' };
    var info = openInfo(loc, sim, ctx);
    /* Pulang tidak pernah ditolak: lokasi rumah selalu buka, dan kalaupun
       ada yang aneh pada sim, jalan pulang tetap menang. */
    if (!info.buka && loc.grup !== 'rumah') return { ok: false, pesan: info.alasan };
    st.lokasi = loc.id;
    var v = st.dikunjungi[loc.id] || { jumlah: 0, hariTerakhir: 0 };
    v.jumlah += 1;
    v.hariTerakhir = Math.max(1, Math.round(num(sim && sim.hari, 1)));
    st.dikunjungi[loc.id] = v;
    st.statistik.kunjungan += 1;
    return { ok: true, pesan: loc.nama + '.', lokasi: salin(loc),
      suasana: ambientLine(sim, loc.id, ctx), npcs: npcsAt(sim, loc.id, ctx) };
  }

  /* ---------------------------------------------------------- interaksi */
  function allInteractions(ctx) {
    if (ctx && Array.isArray(ctx.interactions)) return ctx.interactions;
    var r = root(), out = [], terlihat = {};
    ['A', 'B', 'C'].forEach(function (h) {
      var v = r['INTERACTIONS_V3_' + h];
      var arr = Array.isArray(v) ? v
        : (v && Array.isArray(v.interactions) ? v.interactions : []);
      arr.forEach(function (x) {
        if (x && x.id && !terlihat[x.id]) { terlihat[x.id] = true; out.push(x); }
      });
    });
    return out;
  }
  var STAT_NPC = { chevyta: 'ibu', pelatih: 'pelatih', rani: 'kelompok',
    salsa: 'kelompok', bila: 'kelompok', tia: 'kelompok', sekar: 'kelompok',
    'teman-sd': 'kelompok', 'teman-smp': 'kelompok', guru: 'mental',
    pustakawan: 'mental', penjual: 'kelompok', 'penjual-pasar': 'kelompok' };
  var STAT_AWAL = { fisik: 62, mental: 62, ibu: 62, pelatih: 52, kelompok: 52, motivasi: 62 };
  function statsDari(state, ctx) {
    if (ctx && ctx.stats) return ctx.stats;
    if (state && state.stats) return state.stats;
    return STAT_AWAL;
  }
  function cederaAktif(sim) {
    var c = (sim && sim.cedera) || {};
    return !!c.status && c.status !== 'sehat';
  }
  function tahapQuest(interaksi) {
    var q = interaksi && interaksi.quest;
    if (!q || !q.id) return null;
    /* Tahap ditulis 1..total; 0 diterima sebagai tahap pertama supaya satu
       kebiasaan penomoran tidak mengunci rantai. */
    return Math.max(1, Math.round(num(q.tahap, 1)));
  }

  function interactionStatus(sim, state, interaksi, ctx) {
    ctx = ctx || {};
    if (!interaksi || !interaksi.id) return { ok: false, alasan: 'Interaksi tidak dikenal.' };
    var st = ambilState(state);
    var fase = phaseKey(sim, babDariCtx(ctx));
    var daftarFase = Array.isArray(interaksi.fase) ? interaksi.fase
      : (interaksi.fase ? [interaksi.fase] : ['semua']);
    if (daftarFase.indexOf('semua') < 0 && daftarFase.indexOf(fase) < 0)
      return { ok: false, alasan: 'Bukan masa ' + (fase === 'smp' ? 'SMP' : 'SD') + '.' };
    /* Anggota Kelompok 3 tidak muncul sebelum Mikayla memimpinnya, walau
       label fase interaksinya longgar. */
    if (KELOMPOK3.indexOf(interaksi.npc) >= 0 && fase !== 'smp' && !ctx.kelompok3)
      return { ok: false, alasan: 'Kelompok 3 belum jadi tanggung jawab Mikayla.' };
    if (Array.isArray(interaksi.waktu) && interaksi.waktu.length
      && interaksi.waktu.indexOf(timeBand(sim && sim.menit)) < 0)
      return { ok: false, alasan: 'Waktunya ' + interaksi.waktu.join(' atau ') + '.' };
    if (Array.isArray(interaksi.cuaca) && interaksi.cuaca.length
      && interaksi.cuaca.indexOf((sim && sim.cuaca) || 'cerah') < 0)
      return { ok: false, alasan: 'Menunggu cuaca yang lain.' };
    if (!ctx.abaikanJam && interaksi.lokasi && !isOpen(interaksi.lokasi, sim, ctx))
      return { ok: false, alasan: openInfo(interaksi.lokasi, sim, ctx).alasan };

    var s = interaksi.syarat || {};
    if (s.cedera === true && !cederaAktif(sim))
      return { ok: false, alasan: 'Hanya saat badan sedang pemulihan.' };
    if (s.cedera === false && cederaAktif(sim))
      return { ok: false, alasan: 'Menunggu badan pulih dulu.' };
    if (typeof s.moodMaks === 'number' && num(sim && sim.mood, 60) > s.moodMaks)
      return { ok: false, alasan: 'Hati sedang terlalu ringan untuk adegan ini.' };
    if (typeof s.moodMin === 'number' && num(sim && sim.mood, 60) < s.moodMin)
      return { ok: false, alasan: 'Butuh hati yang lebih ringan dulu.' };
    if (typeof s.stresMin === 'number' && num(sim && sim.stres, 20) < s.stresMin)
      return { ok: false, alasan: 'Hari sedang terlalu tenang untuk adegan ini.' };
    if (typeof s.prMin === 'number' && num(sim && sim.sekolah && sim.sekolah.pr, 0) < s.prMin)
      return { ok: false, alasan: 'PR sedang tidak menumpuk.' };
    if (s.hubunganMin != null) {
      var stats = statsDari(state, ctx);
      var perlu = (typeof s.hubunganMin === 'object') ? s.hubunganMin : null;
      if (perlu) {
        for (var k in perlu) {
          if (num(stats[k], STAT_AWAL[k] || 55) < perlu[k])
            return { ok: false, alasan: 'Kedekatannya belum sampai di sana.' };
        }
      } else {
        var kunci = STAT_NPC[interaksi.npc] || 'kelompok';
        if (num(stats[kunci], STAT_AWAL[kunci]) < num(s.hubunganMin, 0))
          return { ok: false, alasan: 'Kedekatannya belum sampai di sana.' };
      }
    }

    var sudah = st.interaksi[interaksi.id];
    if (interaksi.sekali && sudah && sudah.jumlah > 0)
      return { ok: false, alasan: 'Sudah terjadi; kenangannya tetap ada.' };
    var tahap = tahapQuest(interaksi);
    if (tahap != null) {
      var q = st.quest[interaksi.quest.id];
      var maju = q ? q.tahap : 0;
      if (tahap <= maju) return { ok: false, alasan: 'Bagian cerita ini sudah lewat.' };
      if (tahap > maju + 1) return { ok: false, alasan: 'Ada bagian sebelumnya yang belum terjadi.' };
    }
    if (!ctx.abaikanJeda && sudah && sudah.jumlah > 0
      && sudah.hariTerakhir === Math.max(1, Math.round(num(sim && sim.hari, 1))))
      return { ok: false, alasan: 'Sudah hari ini; besok boleh lagi.' };
    if (ctx.wajibNpcHadir && interaksi.npc
      && !npcsAt(sim, interaksi.lokasi, ctx).some(function (n) { return n.id === interaksi.npc; }))
      return { ok: false, alasan: 'Tokohnya sedang tidak di sini.' };
    return { ok: true, alasan: '' };
  }

  function availableInteractions(sim, state, locationId, ctx) {
    ctx = ctx || {};
    var hadir = {};
    npcsAt(sim, locationId, ctx).forEach(function (n) { hadir[n.id] = true; });
    return allInteractions(ctx)
      .filter(function (x) { return x.lokasi === locationId; })
      .filter(function (x) { return interactionStatus(sim, state, x, ctx).ok; })
      .map(function (x) {
        /* Salinan dangkal: lines tetap rujukan asli untuk engine, label
           tambahan tidak mengotori data penulis interaksi. */
        var out = Object.assign({}, x);
        out.npcHadir = x.npc ? !!hadir[x.npc] : true;
        return out;
      });
  }

  function completeInteraction(state, sim, interaksi, opts) {
    opts = opts || {};
    if (!interaksi || !interaksi.id)
      return { ok: false, pesan: 'Interaksi tidak dikenal.' };
    var st = ambilState(state);
    var hari = Math.max(1, Math.round(num(sim && sim.hari, 1)));
    var sudah = st.interaksi[interaksi.id];
    if (interaksi.sekali && sudah && sudah.jumlah > 0)
      return { ok: false, pesan: 'Adegan ini sudah terjadi; tidak dihitung dua kali.',
        quest: null, janji: null, item: null, menit: 0 };

    var hasilQuest = null, hasilJanji = null, hasilItem = null;
    var tahap = tahapQuest(interaksi);
    if (tahap != null) {
      var q0 = interaksi.quest;
      var q = st.quest[q0.id] || { id: q0.id, judul: String(q0.judul || q0.id),
        tahap: 0, total: Math.max(tahap, Math.round(num(q0.total, tahap))),
        selesai: false, hariMulai: hari, hariSelesai: 0 };
      q.judul = String(q0.judul || q.judul);
      q.total = Math.max(q.total, tahap, Math.round(num(q0.total, 0)));
      /* Hanya maju. Tahap yang terlewat labelnya tidak membuat rantai macet:
         menyelesaikan tahap yang tampil menganggap yang sebelumnya lewat. */
      q.tahap = Math.max(q.tahap, tahap);
      if (q.tahap >= q.total && !q.selesai) {
        q.selesai = true; q.hariSelesai = hari;
        st.statistik.questSelesai += 1;
        catat(st, sim, 'Selesai: ' + q.judul + '.');
      }
      st.quest[q0.id] = q;
      hasilQuest = salin(q);
    }

    /* janji pada adegan pertama = janji dibuat. Id janji yang sama pada
       adegan LAIN = janji itu ditepati di adegan ini. janjiSelesai eksplisit
       juga diterima. Janji tidak pernah hangus atau menghukum. */
    var tepati = interaksi.janjiSelesai
      || (interaksi.janji && st.janji[interaksi.janji.id]
        && !st.janji[interaksi.janji.id].selesai
        && st.janji[interaksi.janji.id].dari !== interaksi.id
        ? interaksi.janji.id : null);
    if (tepati && st.janji[tepati] && !st.janji[tepati].selesai) {
      var p = st.janji[tepati];
      p.selesai = true; p.hariSelesai = hari;
      st.statistik.janjiDitepati += 1;
      catat(st, sim, 'Janji ditepati: ' + p.teks);
      hasilJanji = Object.assign(salin(p), { baru: false, ditepati: true });
    } else if (interaksi.janji && interaksi.janji.id && !st.janji[interaksi.janji.id]) {
      var lagi = clamp(Math.round(num(interaksi.janji.hariLagi, 1)), 0, 30);
      var janji = { id: interaksi.janji.id,
        teks: String(interaksi.janji.teks || interaksi.janji.id),
        hariDibuat: hari, hariJatuhTempo: hari + lagi,
        selesai: false, hariSelesai: 0, dari: interaksi.id };
      st.janji[janji.id] = janji;
      catat(st, sim, 'Janji: ' + janji.teks);
      hasilJanji = Object.assign(salin(janji), { baru: true, ditepati: false });
    }

    if (interaksi.item && interaksi.item.id) {
      var it = st.koleksi[interaksi.item.id];
      if (it) { it.jumlah += 1; }
      else {
        it = { id: interaksi.item.id, nama: String(interaksi.item.nama || interaksi.item.id),
          jumlah: 1, hariDapat: hari, dari: interaksi.id };
        st.koleksi[it.id] = it;
        st.statistik.item += 1;
        catat(st, sim, 'Koleksi baru: ' + it.nama + '.');
      }
      hasilItem = salin(it);
    }

    st.interaksi[interaksi.id] = {
      jumlah: (sudah ? sudah.jumlah : 0) + 1, hariTerakhir: hari,
      lokasi: String(interaksi.lokasi || '') };
    st.statistik.interaksi += 1;
    if (interaksi.lokasi && locationById(interaksi.lokasi)) st.lokasi = interaksi.lokasi;

    var menit = clamp(Math.round(num(interaksi.menit, 30)), 0, 360);
    if (sim && menit && opts.majukanWaktu !== false) {
      var S = root().SelendangSim;
      if (S && typeof S.advanceTime === 'function') S.advanceTime(sim, menit);
      else {
        sim.menit = Math.round(num(sim.menit, J(6))) + menit;
        while (sim.menit >= 1440) { sim.menit -= 1440; sim.hari = Math.round(num(sim.hari, 1)) + 1; }
      }
    }
    var pesan = (interaksi.judul || 'Selesai') + '.';
    if (hasilQuest && hasilQuest.selesai) pesan += ' Rangkaian "' + hasilQuest.judul + '" selesai.';
    else if (hasilQuest) pesan += ' ' + hasilQuest.judul + ': ' + hasilQuest.tahap + ' dari ' + hasilQuest.total + '.';
    if (hasilJanji && hasilJanji.baru) pesan += ' Janji tercatat untuk hari ke-' + hasilJanji.hariJatuhTempo + '.';
    if (hasilJanji && hasilJanji.ditepati) pesan += ' Janji ditepati.';
    if (hasilItem) pesan += ' Masuk koleksi: ' + hasilItem.nama + '.';
    return { ok: true, pesan: pesan, quest: hasilQuest, janji: hasilJanji,
      item: hasilItem, menit: menit, state: st };
  }

  function questList(state) {
    var st = ambilState(state);
    return Object.keys(st.quest).map(function (id) { return salin(st.quest[id]); })
      .sort(function (a, b) {
        return (a.selesai - b.selesai) || (a.hariMulai - b.hariMulai);
      });
  }
  function promiseList(state, sim) {
    var st = ambilState(state);
    var hari = Math.max(1, Math.round(num(sim && sim.hari, 1)));
    return Object.keys(st.janji).map(function (id) {
      var p = salin(st.janji[id]);
      /* Lewat hari bukan gagal: hanya menunggu ditepati, tanpa hukuman. */
      p.status = p.selesai ? 'ditepati'
        : hari < p.hariJatuhTempo ? 'menunggu'
        : hari === p.hariJatuhTempo ? 'hari-ini' : 'menunggu-ditepati';
      p.hariLagi = p.hariJatuhTempo - hari;
      return p;
    }).sort(function (a, b) {
      return (a.selesai - b.selesai) || (a.hariJatuhTempo - b.hariJatuhTempo);
    });
  }
  function collectionList(state) {
    var st = ambilState(state);
    return Object.keys(st.koleksi).map(function (id) { return salin(st.koleksi[id]); })
      .sort(function (a, b) { return a.hariDapat - b.hariDapat; });
  }

  root().SelendangWorld = {
    LOCATIONS: LOCATIONS, NPCS: NPCS, GRUPS: GRUPS, TIME_BANDS: TIME_BANDS,
    phaseKey: phaseKey, detailPhase: detailPhase, timeBand: timeBand,
    timeLabel: timeLabel, locationsFor: locationsFor, npcsAt: npcsAt,
    isOpen: isOpen, openInfo: openInfo, calendar: calendar,
    ambientLine: ambientLine, availableInteractions: availableInteractions,
    interactionStatus: interactionStatus, allInteractions: allInteractions,
    createWorldState: createWorldState, migrateWorldState: migrateWorldState,
    completeInteraction: completeInteraction, visit: visit,
    locationById: locationById, npcById: npcById, npcWhere: npcWhere,
    scheduleFor: scheduleFor, questList: questList, promiseList: promiseList,
    collectionList: collectionList
  };
})();
