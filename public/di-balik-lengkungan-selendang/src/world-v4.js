/* DI BALIK LENGKUNGAN SELENDANG — dunia hidup V4 (murni data/logika).
 *
 * Dimuat SESUDAH src/world-v3.js dan MEMPERLUAS window.SelendangWorld di
 * tempatnya; tidak ada data atau logika V3 yang ditulis ulang. LOCATIONS dan
 * NPCS V3 adalah array publik yang sama dengan yang dibaca fungsi-fungsi
 * tertutup V3, jadi 12 lokasi dan 11 NPC baru cukup didorong ke array itu
 * dan langsung dikenal locationById/openInfo/scheduleFor/ambientLine V3.
 * Hotspot lokasi lama ditambah dengan memutasi array hotspots-nya.
 * Memuat berkas ini dua kali tidak menggandakan apa pun (pagar SelendangWorld.V4).
 *
 * Yang DIBUNGKUS karena fungsi V3-nya tertutup di closure (kontrak publik
 * sama persis, hasil V3 tetap dasarnya):
 *   phaseKey/detailPhase  bab V4 z01-z32 dikenal (z01-z06 kelas 4, z07 kelas 4,
 *                         z08-z11 kelas 5, z12-z14 kelas 6, z15-z18
 *                         vakum/liburan, z19-z32 SMP — mengikuti SPEC-V4 dan
 *                         penempatan y/x yang disisipinya). ctx.chapter z
 *                         dinormalkan jadi {id, fase} sebelum diserahkan ke
 *                         fungsi V3, jadi bagian dalam V3 ikut benar.
 *   npcsAt/npcWhere       jadwal publik dibaca ulang supaya Dina/Citra ikut
 *                         pagar Kelompok 3 (termasuk ctx.kelompok3) dan hujan
 *                         menggeser tokoh di lapangan/kebun/gang/pasar-malam
 *                         ke tempat berteduh, bukan hanya lokasi V3.
 *   allInteractions       INTERACTIONS_V3_A/B/C + INTERACTIONS_V4_A/B/C,
 *                         didedupe per id; pack yang belum dimuat dilewati.
 *   interactionStatus     dasar V3 + pagar Dina/Citra, peta hubungan NPC V4,
 *                         dan ctx.wajibNpcHadir dinilai dari jadwal V4.
 *   availableInteractions / locationsFor / visit / openInfo / isOpen /
 *   scheduleFor / ambientLine
 *                         kontrak sama, memakai fungsi V4 di atas.
 *   calendar              kalender V3 + tiap hari {semester, musim, acara[]},
 *                         dan {semester, musim} hari ini di tingkat atas.
 *   createWorldState / migrateWorldState / completeInteraction
 *                         state V3 utuh + substate state.v4 (lihat di bawah).
 *
 * State: versi dunia tetap 3 dengan sengaja — penormal state tertutup V3
 * menulis ulang versi=3 setiap kali state disentuh, jadi melawan itu hanya
 * akan membuat versi berkedip. Semua data baru tinggal di
 *   state.v4 = {versi:4, dekorasi:{}, resep:{}, tujuan:{}, pencapaian:{}}
 * yang tidak disentuh penormal V3 dan selamat dari migrateWorldState V3.
 * Save V3 tanpa .v4 dimigrasi dengan substate kosong (dua resep dapur dasar
 * dianggap sudah dikenal dari rumah); quest/janji/koleksi/kunjungan V3 tidak
 * diubah, tidak ada yang dikarang seolah sudah terjadi.
 *
 * Tambahan untuk engine:
 *   LOKASI_V4, NPC_V4                 id lokasi/NPC baru
 *   KOLEKSI_V4, DEKORASI, RESEP, TUJUAN_BELI, PENCAPAIAN   katalog data
 *   semesterUntuk(sim), musimUntuk(sim), acaraHariIni(sim, ctx)
 *   katalogKoleksi(state)             kenang-kenangan V4 + {dimiliki}
 *   dekorasiList(state)               + {dimiliki, terpasang, hariDapat}
 *   pasangDekorasi(state, id, terpasang?)   pasang/lepas dekorasi kamar
 *   resepList(state)                  + {terbuka, hariDapat}; resep yang
 *                                     belum terbuka tidak membocorkan langkah
 *   bukaResep(state, id, sim?)        untuk mini game masak/resep-bertahap
 *   tujuanBeliList(state, sim)        + {terbeli, cukup, kekurangan, dana}
 *   beliTujuan(state, sim, id)        celengan dulu, lalu uang saku; tidak
 *                                     pernah negatif, tidak wajib apa pun
 *   pencapaianList(state), periksaPencapaian(state, sim)
 *   visit() menambah {kenangKenangan, dekorasiBaru, pencapaianBaru} bila ada;
 *   completeInteraction() menambah {resepBaru, dekorasiBaru, pencapaianBaru}.
 *   Interaksi boleh memuat resep:'<id>' atau dekorasi:'<id>' untuk membuka
 *   katalog itu secara eksplisit; tanpa itu pun adegan dapur membuka resep
 *   berikutnya satu-satu.
 *
 * Nol softlock, sama seperti V3 dan diperiksa tes:
 *   - Rumah/dapur/gang/jalan buka 24 jam. Tiap lokasi luar rumah, termasuk
 *     dua belas yang baru, otomatis punya "Jalan pulang" dan "Bekal dan
 *     botol minum". Pulang tidak pernah ditolak.
 *   - Jam buka lapang: tiap lokasi menyentuh pagi/siang/sore/malam pada hari
 *     sekolah, termasuk pasar malam (pagi panitia memasang tenda) dan
 *     museum, jadi label waktu interaksi apa pun punya jendela nyata.
 *     Lokasi baru tidak dikunci fase; lab IPA dan ruang musik saja yang
 *     hari-sekolah-saja, dan hari sekolah selalu kembali.
 *   - Acara kalender berulang dan tidak menghukum yang melewatkannya.
 *     Tujuan beli murni pilihan; dapur rumah selalu gratis, jadi menabung
 *     tidak pernah membuat Mikayla lapar. Dekorasi/resep/pencapaian hanya
 *     bertambah, tidak pernah hilang.
 *   - Interaksi tertulis tetap tidak dikunci jadwal ambient NPC.
 *
 * Kosakata hotspot.aksi sama dengan V3 (interaksi, aktivitas:<id sim>,
 * toko:<id sim>, pergi:<lokasi>, minigame:<jenis>, tidur, istirahat,
 * pemulihan, jurnal, tas, celengan, kalender, koleksi, kostum, peta),
 * ditambah jenis mini game V4. Dekorasi/resep/tujuan beli sengaja memakai
 * aksi 'koleksi'/'jurnal'/'celengan' yang sudah dikenal engine, dengan
 * hotspot.panel ('dekorasi'|'resep'|'tujuan-beli') sebagai petunjuk
 * opsional untuk engine yang ingin membuka panel khususnya.
 *
 * Tokoh: Chevyta Larasati adalah ibu Mikayla; pelatih fiktifnya Kak Lia,
 * orang yang berbeda. Dina dan Citra anggota Kelompok 3 fiktif, hanya
 * sesudah Mikayla memimpinnya. Tokoh baru lain disebut perannya, bukan nama
 * karangan yang mengaku nyata. Tidak ada gelar pertunjukan, nama sanggar
 * nyata, atau identitas pejabat di berkas ini; pertunjukan aula dan pasar
 * malam generik. Musim mengikuti sim (hujan kira-kira November-Februari);
 * cuaca harian tetap milik sim, kalender tidak mengarang prakiraan.
 */
(function () {
  'use strict';

  function root() { return (typeof window !== 'undefined') ? window : globalThis; }
  var W = root().SelendangWorld;
  if (!W || !Array.isArray(W.LOCATIONS) || !Array.isArray(W.NPCS))
    throw new Error('world-v4.js harus dimuat sesudah world-v3.js');
  if (W.V4) return;

  /* Fungsi V3 asli, disimpan sebelum ada yang dibungkus. */
  var V3 = {};
  ['phaseKey', 'detailPhase', 'locationsFor', 'npcsAt', 'npcWhere', 'isOpen',
   'openInfo', 'calendar', 'ambientLine', 'availableInteractions',
   'interactionStatus', 'allInteractions', 'createWorldState',
   'migrateWorldState', 'completeInteraction', 'visit', 'scheduleFor']
    .forEach(function (k) { V3[k] = W[k]; });

  /* ------------------------------------------------------------- util */
  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : d; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, num(v, lo))); }
  function J(jam, menit) { return jam * 60 + (menit || 0); }
  function salin(x) { return JSON.parse(JSON.stringify(x)); }
  function objek(x) { return (x && typeof x === 'object' && !Array.isArray(x)) ? x : {}; }
  function rupiah(n) {
    return 'Rp' + String(Math.max(0, Math.round(num(n, 0))))
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  function hariSim(sim) { return Math.max(1, Math.round(num(sim && sim.hari, 1))); }

  /* ------------------------------------------------- fase bab V4 (z) */
  var FASE_Z = {};
  (function () {
    var peta = [[1, 7, 'kelas-4'], [8, 11, 'kelas-5'], [12, 14, 'kelas-6'],
      [15, 18, 'liburan'], [19, 32, 'smp']];
    peta.forEach(function (r) {
      for (var n = r[0]; n <= r[1]; n++)
        FASE_Z['z' + (n < 10 ? '0' : '') + n] = r[2];
    });
  })();
  /* Label yang dibaca benar oleh penafsir fase tertutup V3. */
  var LABEL_FASE = { 'kelas-4': 'Kelas 4 SD', 'kelas-5': 'Kelas 5 SD',
    'kelas-6': 'Kelas 6 SD', liburan: 'Liburan SD ke SMP', smp: 'SMP' };
  function idZ(x) {
    var s = String(x == null ? '' : x).toLowerCase().trim();
    var m = s.match(/^z0*(\d+)$/);
    if (!m) return '';
    var n = Number(m[1]);
    return 'z' + (n < 10 ? '0' : '') + n;
  }
  function detailPhase(sim, chapter) {
    if (chapter && typeof chapter === 'object') {
      if (!chapter.fase && FASE_Z[idZ(chapter.id)]) return FASE_Z[idZ(chapter.id)];
      return V3.detailPhase(sim, chapter);
    }
    if (chapter != null && chapter !== '') {
      if (FASE_Z[idZ(chapter)]) return FASE_Z[idZ(chapter)];
      return V3.detailPhase(sim, chapter);
    }
    /* chapterKey z lebih khusus daripada label fase sim yang mungkin tertinggal. */
    if (sim && FASE_Z[idZ(sim.chapterKey)]) return FASE_Z[idZ(sim.chapterKey)];
    return V3.detailPhase(sim, null);
  }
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
  /* Salinan dangkal ctx dengan bab z diterjemahkan jadi {id, fase}, supaya
     fungsi tertutup V3 yang dipanggil di dalam bungkus ikut membaca fase
     yang benar. ctx pemanggil tidak pernah diubah. */
  function normalCtx(sim, ctx) {
    var out = Object.assign({}, ctx || {});
    var bab = babDariCtx(out);
    if (bab == null && sim && FASE_Z[idZ(sim.chapterKey)]) bab = idZ(sim.chapterKey);
    if (typeof bab === 'string' && FASE_Z[idZ(bab)])
      out.chapter = { id: idZ(bab), fase: LABEL_FASE[FASE_Z[idZ(bab)]] };
    else if (bab && typeof bab === 'object' && !bab.fase && FASE_Z[idZ(bab.id)])
      out.chapter = Object.assign({}, bab, { fase: LABEL_FASE[FASE_Z[idZ(bab.id)]] });
    else if (bab != null && out.chapter == null) out.chapter = bab;
    return out;
  }

  /* ------------------------------------------------------------ lokasi */
  function H(id, nama, x, y, ikon, aksi, desc, panel) {
    var h = { id: id, nama: nama, x: x, y: y, ikon: ikon, aksi: aksi, desc: desc };
    var i = String(aksi).indexOf(':');
    if (i >= 0) h.target = String(aksi).slice(i + 1);
    if (panel) h.panel = panel;
    return h;
  }
  /* Sama seperti V3: jalan pulang + bekal otomatis untuk luar rumah, supaya
     pagar nol softlock tidak bergantung ingatan penulis data. */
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

  var LOKASI_BARU = [
    L({ id: 'museum', nama: 'Museum budaya Betawi', bg: 'museum', grup: 'panggung',
      jamBuka: J(8), jamTutup: J(19, 30), ambience: 'museum', dalamRuangan: true,
      desc: 'Rumah tua yang dijadikan museum: ondel-ondel di pendopo, gambang kromong di balik kaca, kain dan foto Jakarta tempo dulu. Mikayla datang bersama ibu atau rombongan sekolah, dan selalu pulang membawa satu cerita baru.',
      hotspots: [
        H('ondel-ondel', 'Ondel-ondel di pendopo', 26, 48, 'ikon-foto', 'minigame:foto', 'Dua ondel-ondel tinggi menyambut di pintu. Foto di sini wajib, kata semua orang.'),
        H('gambang-kaca', 'Gambang kromong di balik kaca', 52, 40, 'ikon-gambang', 'minigame:alat-musik', 'Alat musik yang sama dengan di sanggar, hanya jauh lebih tua dan tidak boleh disentuh.'),
        H('kain-tempo-dulu', 'Kain dan kebaya tempo dulu', 74, 52, 'ikon-batik', 'minigame:batik', 'Motif kain Jakarta lama yang membuat Mikayla memikirkan selendang berikutnya.'),
        H('meja-penjaga', 'Meja penjaga museum', 86, 72, 'ikon-jurnal', 'interaksi', 'Bertanya apa saja soal isi museum; yang jaga senang kalau ada yang sungguh ingin tahu.'),
        H('sudut-cerita', 'Sudut cerita dan foto lama', 38, 74, 'ikon-buku', 'aktivitas:perpustakaan', 'Foto hitam-putih gang, pasar, dan panggung Jakarta yang sudah tidak ada.'),
        H('peta-kota-lama', 'Peta kota lama di dinding', 62, 78, 'ikon-jalan', 'minigame:peta-jakarta', 'Mencari sungai, pasar, dan jalan yang namanya masih sama sampai sekarang.')
      ],
      suasana: {
        pagi: 'Museum baru dibuka; lantai kayu masih dingin dan rombongan sekolah belum datang.',
        siang: 'Rombongan anak sekolah berpindah ruangan seperti arus kecil yang sopan.',
        sore: 'Cahaya sore masuk dari jendela tinggi dan membuat debu terlihat seperti bagian pameran.',
        malam: 'Lampu etalase menyala satu-satu menjelang tutup; ondel-ondel berjaga sampai besok.'
      } }),
    L({ id: 'toko-kain', nama: 'Toko kain', bg: 'toko-kain', grup: 'kota',
      jamBuka: J(8), jamTutup: J(20), ambience: 'toko', dalamRuangan: true,
      desc: 'Gulungan kain dari lantai sampai langit-langit, meja potong yang panjang, dan penjual yang hafal warna selendang semua sanggar di sekitar sini. Ibu memilih kain, Mikayla memilih yang jatuhnya paling bagus saat berputar.',
      hotspots: [
        H('gulungan-kain', 'Gulungan kain warna-warni', 28, 46, 'ikon-batik', 'minigame:batik', 'Kuning, merah bata, hijau botol — semua warna yang pernah diminta koreografi.'),
        H('meja-potong', 'Meja potong kain', 56, 66, 'ikon-jahit', 'interaksi', 'Penggaris kayu, kapur jahit, dan gunting besar yang bunyinya memuaskan.'),
        H('rak-kain-selendang', 'Rak kain selendang', 78, 42, 'ikon-selendang', 'kostum', 'Kain tipis yang melayang; diuji dengan dikibaskan pelan, bukan dilempar.'),
        H('kotak-benang', 'Kotak benang dan kancing', 88, 70, 'ikon-jahit', 'minigame:jahit', 'Benang semua warna dan kancing cadangan yang suatu hari menyelamatkan pertunjukan.'),
        H('contoh-kain', 'Buku contoh kain', 40, 80, 'ikon-jurnal', 'koleksi', 'Potongan kecil kain yang pernah dibeli, ditempel dan diberi tanggal.'),
        H('daftar-belanja-kain', 'Catatan ukuran kelompok', 66, 84, 'ikon-jurnal', 'jurnal', 'Ukuran semua anggota, ditulis rapi supaya tidak ada selendang yang kependekan.')
      ],
      suasana: {
        pagi: 'Toko baru dibuka; gulungan kain yang kemarin diturunkan disusun kembali.',
        siang: 'Ibu-ibu memilih kain dengan serius yang sama seperti memilih lauk terbaik.',
        sore: 'Anak sanggar datang membawa contoh warna dan pesan dari pelatih.',
        malam: 'Lampu toko membuat semua kain terlihat lebih hangat dari aslinya.'
      } }),
    L({ id: 'toko-tari', nama: 'Toko perlengkapan tari', bg: 'toko-tari', grup: 'sanggar',
      jamBuka: J(9), jamTutup: J(20, 30), ambience: 'toko', dalamRuangan: true,
      desc: 'Selendang siap pakai, hiasan kepala, sanggul, jepit, dan tas tampil dalam satu toko kecil yang baunya kain baru. Tempat paling berbahaya untuk celengan, dan paling menyenangkan untuk dilihat-lihat saja.',
      hotspots: [
        H('dinding-selendang', 'Dinding selendang', 30, 42, 'ikon-selendang', 'kostum', 'Selendang semua warna digantung seperti bendera kecil yang sabar.'),
        H('etalase-hiasan', 'Etalase hiasan kepala', 58, 48, 'ikon-sanggul', 'minigame:sanggul', 'Sanggul, tusuk konde, dan bunga rambut di balik kaca yang selalu dilap.'),
        H('rak-tas-tampil', 'Rak tas tampil', 80, 64, 'ikon-tas', 'minigame:tas-tampil', 'Tas dengan kantong untuk jepit, karet, dan botol minum — urutannya penting.'),
        H('kotak-jepit', 'Kotak jepit dan karet', 88, 38, 'ikon-sanggul', 'koleksi', 'Benda kecil yang paling sering hilang dan paling sering menyelamatkan hari.'),
        H('cermin-toko-tari', 'Cermin di sudut toko', 42, 74, 'ikon-selendang', 'minigame:improvisasi-selendang', 'Mencoba kibasan selendang pelan-pelan, pura-pura tidak dilihat siapa pun.'),
        H('celengan-toko', 'Daftar incaran celengan', 66, 82, 'ikon-celengan', 'celengan', 'Yang sedang ditabung untuk dibeli, tanpa buru-buru dan tanpa wajib.', 'tujuan-beli')
      ],
      suasana: {
        pagi: 'Toko masih sepi; yang datang pagi biasanya panitia yang kekurangan jepit.',
        siang: 'Selendang dicoba, dilipat, dicoba lagi. Penjaga toko sudah hafal urutannya.',
        sore: 'Anak-anak sanggar mampir sepulang latihan, sebagian hanya untuk melihat.',
        malam: 'Etalase hiasan kepala berkilau di bawah lampu; toko bersiap tutup.'
      } }),
    L({ id: 'pasar-malam', nama: 'Pasar malam lingkungan', bg: 'pasar-malam', grup: 'kota',
      jamBuka: J(8), jamTutup: J(21, 30), ambience: 'pasar-malam', dalamRuangan: false,
      desc: 'Lapangan kecil yang pagi hari dipasangi tenda dan malam hari berubah jadi lautan lampu: kerak telor, kue ape, permainan gelang, dan panggung rendah untuk acara lingkungan. Mikayla ke sini bersama ibu atau rombongan, tidak pernah sendiri malam-malam.',
      hotspots: [
        H('gerobak-kerak-telor', 'Gerobak kerak telor dan jajanan', 30, 62, 'ikon-jajanan', 'toko:warung', 'Kerak telor, kue ape, dan es selendang mayang. Antreannya bagian dari acaranya.'),
        H('tenda-permainan', 'Tenda permainan', 56, 50, 'ikon-jajanan', 'minigame:jajan', 'Menghitung uang saku sebelum memutuskan permainan mana yang sungguh diinginkan.'),
        H('panggung-rendah', 'Panggung rendah lingkungan', 78, 66, 'ikon-selendang', 'pergi:panggung-kecil', 'Panggung acara warga; penontonnya tetangga sendiri yang tepuk tangannya paling jujur.'),
        H('lampu-gantung', 'Lampu gantung warna-warni', 48, 26, 'ikon-lampu', 'minigame:foto', 'Foto di bawah lampu gantung, tiga kali percobaan seperti biasa.'),
        H('lapak-mainanan', 'Lapak mainan dan pernak-pernik', 86, 42, 'ikon-koleksi', 'koleksi', 'Stiker, gelang, dan benda kecil yang dipilih dengan pertimbangan besar.'),
        H('bangku-pasar-malam', 'Bangku di tepi lapangan', 18, 78, 'ikon-istirahat', 'istirahat', 'Duduk bersama ibu sambil makan jajanan dan melihat lampu menyala satu-satu.')
      ],
      suasana: {
        pagi: 'Panitia memasang tenda dan menarik kabel; pasar malam masih berupa rencana dan bambu.',
        siang: 'Gerobak-gerobak datang dan memilih tempat; lapangan mulai berbau minyak dan gula.',
        sore: 'Lampu dicoba menyala sementara langit masih terang, seperti latihan sebelum tampil.',
        malam: 'Pasar malam penuh: lampu, musik dari pengeras suara, dan bau kerak telor di mana-mana.'
      } }),
    L({ id: 'stasiun', nama: 'Stasiun', bg: 'stasiun', grup: 'kota',
      jamBuka: J(5), jamTutup: J(22), ambience: 'stasiun', dalamRuangan: true,
      desc: 'Peron panjang, papan jadwal, dan suara pengumuman yang harus didengarkan baik-baik. Perjalanan naik kereta selalu bersama ibu atau rombongan, dan tas tidak pernah lepas dari tangan.',
      hotspots: [
        H('papan-jadwal', 'Papan jadwal kereta', 34, 38, 'ikon-jalan', 'minigame:peta-jakarta', 'Membaca rute dan jam berangkat sebelum berlari ke peron yang salah.'),
        H('bangku-peron', 'Bangku peron', 52, 72, 'ikon-istirahat', 'istirahat', 'Menunggu sambil minum dan mengecek tas sekali lagi.'),
        H('loket-stasiun', 'Loket dan petugas stasiun', 78, 52, 'ikon-jurnal', 'interaksi', 'Bertanya peron dan arah; petugasnya menjawab seperti sudah seribu kali hari ini, tetap jelas.'),
        H('kios-stasiun', 'Kios roti dan minuman', 88, 74, 'ikon-jajanan', 'toko:warung', 'Roti, susu kotak, dan air untuk perjalanan. Bekal ibu tetap yang utama.'),
        H('garis-kuning', 'Garis kuning peron', 24, 80, 'ikon-jalan', 'aktivitas:perjalanan', 'Berdiri di belakang garis sampai kereta berhenti betul. Aturan yang tidak ditawar ibu.'),
        H('jembatan-penyeberangan', 'Tangga penyeberangan', 66, 30, 'ikon-jalan', 'peta', 'Dari atas sini kota terlihat seperti peta yang sedang bergerak.')
      ],
      suasana: {
        pagi: 'Stasiun penuh orang berangkat; semua berjalan cepat ke arah yang sudah hafal.',
        siang: 'Peron lebih longgar. Kereta datang dan pergi dengan jadwalnya sendiri.',
        sore: 'Arus pulang dimulai dan pengumuman terdengar lebih sering.',
        malam: 'Lampu peron menyala terang; kereta terakhir ditunggu dengan sungguh-sungguh.'
      } }),
    L({ id: 'lapangan', nama: 'Lapangan lingkungan', bg: 'lapangan', grup: 'kota',
      jamBuka: J(6), jamTutup: J(20), ambience: 'lapangan', dalamRuangan: false,
      desc: 'Lapangan rumput di antara rumah-rumah: pagi untuk olahraga, sore untuk bola dan latihan formasi yang butuh ruang lebih besar dari sanggar. Garis kapurnya selalu setengah hilang.',
      hotspots: [
        H('tengah-lapangan', 'Tengah lapangan', 50, 70, 'ikon-selendang', 'minigame:formasi', 'Formasi besar diuji di sini, tempat tidak ada dinding yang menolong.'),
        H('lintasan-pagi', 'Tepi lapangan', 24, 62, 'ikon-taman', 'aktivitas:jalan-santai', 'Berjalan mengelilingi lapangan pelan-pelan, pemanasan yang tidak terasa seperti latihan.'),
        H('pohon-lapangan', 'Pohon besar di sudut', 80, 42, 'ikon-taman', 'istirahat', 'Teduh terbaik di lapangan, diperebutkan dengan sopan.'),
        H('gawang-kecil', 'Gawang kecil', 88, 72, 'ikon-teman', 'aktivitas:teman', 'Bola anak-anak gang; penari boleh ikut, asal selendangnya disimpan dulu.'),
        H('garis-kapur', 'Garis kapur formasi', 38, 84, 'ikon-selendang', 'minigame:langkah', 'Titik-titik kapur untuk kaki yang sedang menghafal tempatnya.'),
        H('gerobak-tepi-lapangan', 'Gerobak jajanan tepi lapangan', 14, 44, 'ikon-jajanan', 'minigame:jajan', 'Es dan gorengan untuk yang baru selesai berlari atau berlatih.')
      ],
      suasana: {
        pagi: 'Yang olahraga pagi dan burung-burung berbagi lapangan tanpa ribut.',
        siang: 'Lapangan panas dan kosong; hanya bayangan pohon yang dipakai.',
        sore: 'Jam tersibuk: bola di satu sisi, formasi tari di sisi lain, gencatan senjata yang adil.',
        malam: 'Lampu lapangan menyala seadanya dan semua bersiap pulang.'
      } })
  ];

  LOKASI_BARU.push(
    L({ id: 'lab-ipa', nama: 'Laboratorium IPA', bg: 'lab-ipa', grup: 'sekolah',
      jamBuka: J(6, 30), jamTutup: J(19), ambience: 'lab', dalamRuangan: true,
      hariSekolahSaja: true,
      desc: 'Meja panjang, gelas ukur, model rangka, dan aturan yang ditempel di pintu: tanya dulu, sentuh kemudian. Di SD sudut sainsnya kecil, di SMP labnya sungguhan — rasa ingin tahunya sama.',
      hotspots: [
        H('meja-praktik', 'Meja praktik', 42, 68, 'ikon-buku', 'minigame:eksperimen-ipa', 'Percobaan sederhana dengan langkah yang harus urut, seperti koreografi.'),
        H('lemari-alat', 'Lemari alat peraga', 70, 40, 'ikon-buku', 'interaksi', 'Gelas ukur, timbangan, dan kaca pembesar yang dihitung sebelum dan sesudah praktik.'),
        H('model-rangka', 'Model rangka dan otot', 86, 62, 'ikon-pulih', 'pemulihan', 'Melihat otot dan sendi yang bekerja saat menari — dan kenapa istirahat itu bagian latihan.'),
        H('sudut-tanaman-lab', 'Sudut tanaman percobaan', 22, 52, 'ikon-bunga', 'minigame:berkebun', 'Kacang hijau di kapas basah, diukur tiap hari dengan penggaris yang sama.'),
        H('papan-aturan-lab', 'Papan aturan lab', 58, 26, 'ikon-jurnal', 'aktivitas:belajar', 'Aturan keselamatan dan jadwal praktik tiap kelas.'),
        H('buku-laporan', 'Buku laporan praktik', 34, 84, 'ikon-jurnal', 'jurnal', 'Hasil pengamatan ditulis apa adanya, termasuk yang tidak sesuai dugaan.')
      ],
      suasana: {
        pagi: 'Lab masih terkunci rapi; bau kapur dan cairan pembersih yang samar.',
        siang: 'Praktik bergantian kelas, gelas ukur dicuci dengan kecepatan yang mengagumkan.',
        sore: 'Yang tinggal biasanya kelompok yang laporannya belum selesai.',
        malam: 'Lab gelap dan rapi, model rangka berjaga sendirian.'
      } }),
    L({ id: 'ruang-musik', nama: 'Ruang musik sekolah', bg: 'ruang-musik', grup: 'sekolah',
      jamBuka: J(6, 30), jamTutup: J(19), ambience: 'musik', dalamRuangan: true,
      hariSekolahSaja: true,
      desc: 'Angklung di rak, gendang di sudut, papan notasi, dan guru musik yang mendengar nada meleset dari koridor. Mikayla menemukan bahwa hitungan tari dan hitungan musik adalah keluarga dekat.',
      hotspots: [
        H('rak-angklung', 'Rak angklung dan alat musik', 30, 46, 'ikon-musik', 'minigame:alat-musik', 'Tiap alat punya gilirannya; yang penting tahu kapan diam.'),
        H('gendang-sekolah', 'Gendang di sudut', 56, 70, 'ikon-gambang', 'minigame:sahut-irama', 'Sahut-sahutan irama: dengar dulu, jawab kemudian.'),
        H('papan-notasi', 'Papan notasi', 72, 32, 'ikon-jurnal', 'aktivitas:belajar', 'Not dan ketukan yang pelan-pelan berhenti terlihat seperti pagar.'),
        H('meja-guru-musik', 'Meja guru musik', 86, 60, 'ikon-musik', 'interaksi', 'Bertanya soal irama gambang kromong, dijawab dengan contoh langsung.'),
        H('lantai-irama', 'Lantai lapang ruang musik', 42, 84, 'ikon-selendang', 'minigame:ritme', 'Menandai ketukan dengan langkah kecil di antara kursi.'),
        H('pengeras-musik', 'Pengeras suara kelas', 16, 70, 'ikon-musik', 'aktivitas:musik', 'Rekaman musik daerah diputar bergantian, semua didengarkan sampai habis.')
      ],
      suasana: {
        pagi: 'Ruang musik sunyi sebelum bel; alat-alatnya seperti sedang tidur berdiri.',
        siang: 'Kelas bergantian bernyanyi dan memainkan alat, koridor ikut mendengar.',
        sore: 'Latihan kelompok kecil dan guru musik yang belum pulang.',
        malam: 'Lampu ruang musik padam; gendang menunggu besok dengan sabar.'
      } }),
    L({ id: 'kebun', nama: 'Kebun kecil lingkungan', bg: 'kebun', grup: 'kota',
      jamBuka: J(6), jamTutup: J(20), ambience: 'kebun', dalamRuangan: false,
      desc: 'Bedengan kangkung, cabai, dan bunga telang di tanah kosong ujung gang, dirawat warga bergantian. Ibu punya satu bedengan kecil di sini, dan Mikayla punya satu pot yang sepenuhnya tanggung jawabnya.',
      hotspots: [
        H('bedengan-ibu', 'Bedengan ibu', 36, 68, 'ikon-bunga', 'minigame:berkebun', 'Menyiram, mencabut rumput, dan mengecek cabai yang mulai merah.'),
        H('pot-mikayla', 'Pot Mikayla', 58, 78, 'ikon-bunga', 'aktivitas:bantu-ibu', 'Satu pot bunga yang disiram sendiri sejak bibit, dicatat tingginya di jurnal.'),
        H('gubuk-alat', 'Gubuk alat kebun', 80, 48, 'ikon-rumah', 'interaksi', 'Cangkul kecil, ember, dan bapak kebun yang tahu tanaman siapa yang haus.'),
        H('bak-air-kebun', 'Bak air dan gayung', 88, 74, 'ikon-air', 'aktivitas:jalan-santai', 'Mengisi ember dan berjalan pelan supaya airnya tidak tumpah separuh.'),
        H('pagar-bunga', 'Pagar bunga telang', 20, 44, 'ikon-bunga', 'minigame:foto', 'Bunga biru yang membuat kebun terlihat berdandan.'),
        H('bangku-kebun', 'Bangku bambu', 68, 30, 'ikon-istirahat', 'istirahat', 'Duduk sebentar sesudah menyiram, melihat yang hijau-hijau bekerja pelan.')
      ],
      suasana: {
        pagi: 'Kebun pada jam terbaiknya: tanah lembap, daun basah, dan yang menyiram belum kepanasan.',
        siang: 'Tanaman menunduk sedikit; kebun ditinggal berteduh sampai sore.',
        sore: 'Warga datang bergantian membawa ember dan cerita hari ini.',
        malam: 'Kebun gelap dan wangi tanah; lampu gang menjaga dari jauh.'
      } }),
    L({ id: 'rumah-rani', nama: 'Rumah Rani', bg: 'rumah-rani', grup: 'kota',
      jamBuka: J(8), jamTutup: J(20), ambience: 'rumah-teman', dalamRuangan: true,
      desc: 'Rumah teman sanggar sejak Kelompok 1, dua gang dari rumah Mikayla. Ruang tamunya punya lantai yang cukup untuk dua penari, dan ibunya Rani selalu bertanya sudah makan atau belum.',
      hotspots: [
        H('ruang-tamu-rani', 'Ruang tamu Rani', 40, 66, 'ikon-teman', 'aktivitas:teman', 'Cerita, stiker, dan rencana yang berubah tiga kali dalam satu sore.'),
        H('lantai-dua-penari', 'Lantai untuk dua penari', 64, 78, 'ikon-selendang', 'minigame:koreografi-bebas', 'Mencoba gerak berdua tanpa hitungan resmi, tertawa diperbolehkan.'),
        H('meja-belajar-rani', 'Meja belajar Rani', 80, 50, 'ikon-buku', 'aktivitas:kerjakan-pr', 'PR dikerjakan berdua, yang paham duluan menjelaskan.'),
        H('dapur-rani', 'Dapur ibunya Rani', 88, 74, 'ikon-nasi', 'interaksi', 'Ditawari makan sebelum sempat duduk. Menolak bukan pilihan yang sungguh ada.'),
        H('rak-foto-rani', 'Rak foto sanggar', 24, 40, 'ikon-foto', 'koleksi', 'Foto kelompok dari tahun ke tahun; semua orang bertambah tinggi pelan-pelan.'),
        H('teras-rani', 'Teras rumah Rani', 14, 76, 'ikon-istirahat', 'istirahat', 'Es teh dan gang yang sama, dilihat dari rumah yang berbeda.')
      ],
      suasana: {
        pagi: 'Rumah Rani masih urusan sekolah dan bekal, seperti semua rumah di gang.',
        siang: 'Sunyi sebentar sebelum yang pulang sekolah membuka pintu dengan ramai.',
        sore: 'Jam main dan latihan kecil; sofa digeser sedikit, selalu sedikit.',
        malam: 'Lampu ruang tamu hangat dan PR yang dikerjakan sambil mengobrol.'
      } }),
    L({ id: 'gang', nama: 'Gang rumah', bg: 'gang', grup: 'kota',
      jamBuka: 0, jamTutup: 1440, ambience: 'gang', dalamRuangan: false,
      desc: 'Gang sempit di depan rumah: warung kecil, kucing yang dikenal semua orang, jemuran, dan anak-anak yang hafal siapa pulang jam berapa. Jalan ke mana pun dimulai dari sini, dan jalan pulang selalu berakhir di sini juga.',
      hotspots: [
        H('warung-gang', 'Warung kecil gang', 26, 58, 'ikon-warung', 'toko:warung', 'Gorengan, es, dan titipan ibu yang dicatat di buku kecil.'),
        H('pos-ronda', 'Pos ronda dan bangku', 52, 72, 'ikon-teman', 'interaksi', 'Tempat warga mengobrol sore dan pengumuman lingkungan ditempel.'),
        H('kucing-gang', 'Sudut kucing gang', 74, 80, 'ikon-taman', 'istirahat', 'Kucing yang memilih sendiri mau disapa atau tidak hari ini.'),
        H('mulut-gang-rumah', 'Mulut gang ke jalan besar', 88, 48, 'ikon-jalan', 'pergi:jalan', 'Keluar ke jalan besar, halte, dan kota yang lebih ramai.'),
        H('papan-warga', 'Papan pengumuman warga', 40, 36, 'ikon-jurnal', 'kalender', 'Jadwal kebun, acara lingkungan, dan kertas yang sudutnya melengkung.'),
        H('tembok-lukisan', 'Tembok lukisan warga', 66, 40, 'ikon-foto', 'aktivitas:gambar', 'Lukisan bunga dan ondel-ondel hasil kerja bakti, ditambah sedikit tiap tahun.')
      ],
      suasana: {
        pagi: 'Gang bangun satu rumah demi satu rumah: tukang sayur, anak sekolah, jemuran pertama.',
        siang: 'Gang teduh dan sepi; hanya kucing yang punya urusan di luar.',
        sore: 'Anak-anak bermain sampai dipanggil pulang satu-satu, urutannya selalu sama.',
        malam: 'Lampu gang menyala, pos ronda terisi, dan rumah-rumah mengecil suaranya.'
      } }),
    L({ id: 'aula-sekolah', nama: 'Aula sekolah', bg: 'aula-sekolah', grup: 'sekolah',
      jamBuka: J(7), jamTutup: J(21), ambience: 'aula', dalamRuangan: true,
      desc: 'Aula dengan panggung rendah, tirai yang berat, dan kursi lipat yang jumlahnya tidak pernah cukup. Tempat pentas kecil sekolah dan acara kelas — penontonnya teman sendiri, gugupnya tetap sungguhan.',
      hotspots: [
        H('panggung-aula', 'Panggung aula', 50, 64, 'ikon-selendang', 'minigame:formasi', 'Menandai formasi di panggung yang lebih lebar dari sanggar, lebih sempit dari dugaan.'),
        H('tirai-aula', 'Tirai aula', 18, 44, 'ikon-kostum', 'pergi:belakang-panggung', 'Di baliknya kotak kostum, botol minum, dan bisik-bisik terakhir.'),
        H('meja-panitia', 'Meja panitia acara', 78, 56, 'ikon-jurnal', 'minigame:manajemen-pertunjukan', 'Urutan tampil, kabel, dan siapa memegang apa — semua ditulis sebelum panik.'),
        H('lampu-aula', 'Lampu aula', 66, 24, 'ikon-lampu', 'minigame:lampu', 'Lampu sederhana yang arahnya tetap harus tepat.'),
        H('kursi-lipat', 'Kursi lipat penonton', 34, 84, 'ikon-teman', 'interaksi', 'Menyusun kursi dan menyimpan satu tempat yang mudah ditemukan dari panggung.'),
        H('papan-acara', 'Papan acara sekolah', 88, 36, 'ikon-jurnal', 'kalender', 'Jadwal pentas kecil, rapat kelas, dan latihan gabungan.')
      ],
      suasana: {
        pagi: 'Aula kosong dan bergema; satu langkah terdengar seperti tiga.',
        siang: 'Kelas bergantian memakai aula, kursi lipat berpindah susunan terus.',
        sore: 'Latihan acara dan panitia yang menghitung kabel untuk kedua kalinya.',
        malam: 'Lampu aula menyala untuk acara malam, atau aula beristirahat dengan tirai tertutup.'
      } })
  );

  LOKASI_BARU.forEach(function (l) {
    if (!W.locationById(l.id)) W.LOCATIONS.push(l);
  });
  var LOKASI_V4 = LOKASI_BARU.map(function (l) { return l.id; });

  /* ------------------------------------------- hotspot baru lokasi lama */
  var HOTSPOT_LAMA = {
    kamar: [
      H('dinding-dekorasi', 'Dinding dekorasi kamar', 14, 34, 'ikon-foto', 'koleksi', 'Foto, stiker, dan kenang-kenangan yang dipasang sendiri, miring sedikit tidak apa-apa.', 'dekorasi'),
      H('rak-buku-kamar', 'Rak buku kecil', 88, 38, 'ikon-buku', 'aktivitas:perpustakaan', 'Buku cerita dan buku tari yang dibaca ulang sampai hafal gambarnya.'),
      H('jendela-kamar', 'Jendela kamar', 32, 22, 'ikon-jurnal', 'istirahat', 'Melihat gang dan langit sebentar sebelum memutuskan hari ini mau apa.')
    ],
    dapur: [
      H('buku-resep-ibu', 'Buku resep ibu', 36, 36, 'ikon-jurnal', 'jurnal', 'Resep tulisan tangan ibu, sebagian takarannya "secukupnya" dan harus dipelajari sambil masak.', 'resep'),
      H('rak-bumbu', 'Rak bumbu', 62, 34, 'ikon-masak', 'minigame:resep-bertahap', 'Bumbu-bumbu yang urutan masuknya ke wajan tidak boleh terbalik.'),
      H('kulkas-rumah', 'Kulkas dan catatan di pintunya', 10, 40, 'ikon-nasi', 'kalender', 'Catatan belanja, jadwal latihan, dan magnet yang menahan semuanya.')
    ],
    'ruang-keluarga': [
      H('kalender-dinding', 'Kalender dinding', 20, 30, 'ikon-jurnal', 'kalender', 'Semester, acara, dan hari yang dilingkari dengan pensil.'),
      H('kotak-kenangan', 'Kotak kenang-kenangan', 88, 82, 'ikon-koleksi', 'koleksi', 'Tiket, stiker, dan benda kecil dari tempat-tempat yang pernah didatangi.')
    ],
    teras: [
      H('jalan-ke-kebun', 'Jalan ke kebun kecil', 56, 40, 'ikon-bunga', 'pergi:kebun', 'Ke ujung gang, tempat bedengan ibu dan pot Mikayla menunggu disiram.'),
      H('bangku-sepatu', 'Rak sepatu dan payung', 28, 46, 'ikon-payung', 'minigame:payung', 'Payung yang selalu dicek sebelum berangkat di musim hujan.')
    ],
    jalan: [
      H('belokan-gang', 'Belokan ke gang rumah', 36, 38, 'ikon-jalan', 'pergi:gang', 'Gang sempit tempat semua perjalanan dimulai dan berakhir.'),
      H('arah-stasiun', 'Papan arah stasiun', 70, 34, 'ikon-jalan', 'pergi:stasiun', 'Ke stasiun bersama ibu atau rombongan, tas tidak lepas dari tangan.')
    ],
    sd: [
      H('sudut-sains-sd', 'Sudut sains dan kebun sekolah', 62, 34, 'ikon-bunga', 'pergi:lab-ipa', 'Pot percobaan kelas dan pintu ruang sains.')
    ],
    'kelas-sd': [
      H('peta-kelas-sd', 'Peta di dinding kelas', 18, 36, 'ikon-jalan', 'minigame:peta-jakarta', 'Mencari sungai dan jalan yang pernah dilewati sungguhan.')
    ],
    smp: [
      H('koridor-lab', 'Koridor ke lab dan ruang musik', 58, 34, 'ikon-buku', 'pergi:lab-ipa', 'Lab IPA di satu ujung, ruang musik di ujung lain.'),
      H('pintu-aula', 'Pintu aula sekolah', 34, 40, 'ikon-selendang', 'pergi:aula-sekolah', 'Aula tempat pentas kecil dan acara kelas.')
    ],
    'kelas-smp': [
      H('papan-tugas-kelompok', 'Papan tugas kelompok', 20, 40, 'ikon-jurnal', 'aktivitas:kerjakan-pr', 'Siapa mengerjakan apa, ditulis supaya tidak ada yang bekerja dua kali.')
    ],
    perpustakaan: [
      H('rak-pengembalian', 'Rak pengembalian buku', 46, 34, 'ikon-buku', 'minigame:perpustakaan', 'Mengembalikan buku ke rak yang benar sebelum Kak Pustakawan melihat.'),
      H('sudut-bahasa', 'Sudut kamus dan bahasa', 14, 70, 'ikon-buku', 'minigame:bahasa', 'Kata-kata baru dari buku cerita dan pelajaran, dicatat di buku kecil.')
    ],
    kantin: [
      H('antrean-panjang', 'Antrean jam istirahat', 22, 74, 'ikon-kantin', 'minigame:antrean-kantin', 'Antrean yang bergerak kalau semua sudah tahu mau pesan apa.'),
      H('papan-menu-kantin', 'Papan menu hari ini', 60, 30, 'ikon-jurnal', 'kalender', 'Menu berganti tiap hari; yang rajin membaca tidak pernah kehabisan favoritnya.')
    ],
    warung: [
      H('buku-catatan-warung', 'Buku catatan ibu warung', 20, 38, 'ikon-jurnal', 'interaksi', 'Titipan dan pesanan anak sanggar, ditulis dengan tulisan yang hanya ibunya yang paham.')
    ],
    pasar: [
      H('lorong-toko-kain', 'Lorong ke toko kain', 52, 30, 'ikon-batik', 'pergi:toko-kain', 'Keluar pasar ke toko kain langganan ibu.'),
      H('papan-pasar-malam', 'Spanduk pasar malam', 14, 40, 'ikon-lampu', 'pergi:pasar-malam', 'Spanduk acara lingkungan minggu ini, dipasang agak miring.')
    ],
    sanggar: [
      H('sudut-koreografi', 'Sudut mencoba gerak', 70, 86, 'ikon-selendang', 'minigame:koreografi-bebas', 'Menyusun gerak sendiri dari yang sudah dikenal, tanpa meniru siapa pun.'),
      H('gendang-sanggar', 'Gendang latihan', 92, 38, 'ikon-gambang', 'minigame:sahut-irama', 'Sahut-sahutan ketukan dengan Kak Lia atau teman kelompok.'),
      H('tengah-lantai-bebas', 'Lantai bebas sesudah latihan', 38, 58, 'ikon-selendang', 'minigame:improvisasi-selendang', 'Selendang mengikuti musik tanpa urutan yang dihafal, sebentar saja.')
    ],
    'ruang-ganti': [
      H('meja-rias', 'Meja rias panggung', 52, 78, 'ikon-sanggul', 'minigame:rias-panggung', 'Rias panggung yang sopan dan sesuai umur, dikerjakan orang dewasa dan dicek di cermin.'),
      H('daftar-toko-tari', 'Daftar kekurangan kostum', 14, 76, 'ikon-jurnal', 'pergi:toko-tari', 'Jepit, karet, dan selendang cadangan yang harus dibeli sebelum tampil.')
    ],
    pemulihan: [
      H('papan-tahap-pulih', 'Papan tahap pemulihan', 20, 36, 'ikon-jurnal', 'jurnal', 'Tahap-tahap pulih yang dicoret satu-satu, tanpa melompati yang mana pun.')
    ],
    halte: [
      H('peta-rute-kota', 'Peta rute kota', 58, 34, 'ikon-jalan', 'minigame:peta-jakarta', 'Rute angkot dan kereta dalam satu peta yang sudah pudar sebagian.')
    ],
    taman: [
      H('jalan-ke-kebun-taman', 'Jalan ke kebun lingkungan', 60, 36, 'ikon-bunga', 'pergi:kebun', 'Dari taman ke bedengan warga di ujung gang.'),
      H('sudut-bunga-taman', 'Sudut bunga taman', 88, 82, 'ikon-bunga', 'minigame:berkebun', 'Bunga yang dirawat petugas taman; membantu menyiram boleh kalau minta izin.')
    ],
    'panggung-kecil': [
      H('meja-panitia-kecil', 'Meja panitia lingkungan', 62, 84, 'ikon-jurnal', 'minigame:manajemen-pertunjukan', 'Urutan acara warga dan kabel yang harus diamankan dari kaki penonton.')
    ],
    panggung: [
      H('meja-pengatur-acara', 'Meja pengatur acara', 88, 66, 'ikon-jurnal', 'minigame:manajemen-pertunjukan', 'Urutan tampil, musik, dan aba-aba tirai dalam satu lembar yang dijaga baik-baik.'),
      H('cermin-sisi-panggung', 'Cermin sisi panggung', 30, 78, 'ikon-sanggul', 'minigame:rias-panggung', 'Pemeriksaan terakhir sebelum musik mulai, cepat dan tanpa panik.')
    ],
    'belakang-panggung': [
      H('papan-urutan-tampil', 'Papan urutan tampil', 48, 30, 'ikon-jurnal', 'kalender', 'Kelompok mana sesudah siapa, ditulis besar-besar supaya tidak ada yang bertanya dua kali.')
    ],
    walkot: [
      H('arah-museum', 'Papan arah museum', 58, 30, 'ikon-jalan', 'pergi:museum', 'Museum budaya tidak jauh dari sini, kalau harinya masih panjang.')
    ],
    ancol: [
      H('kios-kenangan-ancol', 'Kios kenang-kenangan', 16, 52, 'ikon-koleksi', 'koleksi', 'Benda kecil dari tepi laut, dipilih satu saja dan dipilih baik-baik.')
    ]
  };
  Object.keys(HOTSPOT_LAMA).forEach(function (id) {
    var loc = W.locationById(id);
    if (!loc) return;
    HOTSPOT_LAMA[id].forEach(function (h) {
      if (!loc.hotspots.some(function (x) { return x.id === h.id; })) loc.hotspots.push(h);
    });
  });

  /* --------------------------------------------------------------- NPC */
  function S(dari, sampai, lokasi, kegiatan) {
    return { dari: dari, sampai: sampai, lokasi: lokasi, kegiatan: kegiatan };
  }
  var NPC_BARU = [
    { id: 'penjaga-museum', nama: 'Penjaga Museum', karakter: 'penjaga-museum',
      peran: 'Penjaga dan pemandu museum budaya Betawi',
      jadwal: [
        S(J(8), J(12), 'museum', 'Membuka etalase dan memandu rombongan pagi'),
        S(J(12), J(13), 'warung', 'Makan siang di luar museum'),
        S(J(13), J(19, 30), 'museum', 'Menjaga meja museum dan menjawab pertanyaan')
      ],
      jadwalAkhirPekan: [
        S(J(8), J(12, 30), 'museum', 'Rombongan keluarga akhir pekan'),
        S(J(12, 30), J(13, 30), 'taman', 'Istirahat di bawah pohon'),
        S(J(13, 30), J(19, 30), 'museum', 'Menjaga museum sampai tutup')
      ],
      obrolanLatar: [
        'Penjaga Museum melap kaca etalase yang sebenarnya sudah bersih.',
        '"Yang ini umurnya lebih tua dari kita semua," katanya soal gambang di balik kaca.',
        'Penjaga Museum hafal ruangan mana yang paling lama ditinggali anak-anak.',
        'Kunci-kunci museum berbunyi pelan di pinggangnya setiap ia berjalan.'
      ] },
    { id: 'penjahit', nama: 'Ibu Penjahit', karakter: 'penjahit',
      peran: 'Penjahit kostum langganan sanggar',
      jadwal: [
        S(J(8, 30), J(10), 'toko-kain', 'Memilih benang dan kain tambahan'),
        S(J(10), J(13), 'ruang-ganti', 'Mengukur dan menandai kostum yang harus diubah'),
        S(J(13), J(14), 'warung', 'Makan siang'),
        S(J(14), J(18, 30), 'toko-tari', 'Menjahit di sudut toko perlengkapan tari'),
        S(J(18, 30), J(19, 30), 'gang', 'Pulang sambil membawa bungkusan kain')
      ],
      jadwalAkhirPekan: [
        S(J(9), J(12), 'toko-tari', 'Jahitan akhir pekan'),
        S(J(12), J(13, 30), 'pasar', 'Belanja dan melihat lapak kain'),
        S(J(13, 30), J(17), 'ruang-ganti', 'Pengepasan kostum kelompok')
      ],
      obrolanLatar: [
        'Ibu Penjahit menyimpan jarum di bantalan kecil berbentuk tomat.',
        '"Tumbuh lagi kamu," katanya setiap kali mengukur, seperti itu kabar baik.',
        'Meteran kain melingkar di leher Ibu Penjahit seperti kalung kerjanya.',
        'Ibu Penjahit bisa melihat jahitan yang akan lepas sebelum lepas.'
      ] },
    { id: 'penjual-kain', nama: 'Penjual Kain', karakter: 'penjual-kain',
      peran: 'Penjual di toko kain langganan ibu',
      jadwal: [
        S(J(8), J(12, 30), 'toko-kain', 'Menjaga toko dan memotong kain'),
        S(J(12, 30), J(13, 30), 'pasar', 'Makan siang dan mengantar pesanan'),
        S(J(13, 30), J(20), 'toko-kain', 'Menjaga toko sampai tutup')
      ],
      obrolanLatar: [
        'Penjual Kain mengibaskan ujung kain supaya jatuhnya terlihat.',
        '"Warna yang kemarin masih ada," katanya sebelum ditanya.',
        'Gunting besar di meja potong berbunyi mantap dan tidak pernah ragu.',
        'Penjual Kain melipat sisa kain jadi bungkusan kecil yang rapi.'
      ] },
    { id: 'petugas-stasiun', nama: 'Petugas Stasiun', karakter: 'petugas-stasiun',
      peran: 'Petugas peron dan loket stasiun',
      jadwal: [
        S(J(5, 30), J(11), 'stasiun', 'Menjaga peron pagi'),
        S(J(11), J(12), 'halte', 'Istirahat dan makan di luar stasiun'),
        S(J(12), J(18), 'stasiun', 'Loket dan pengumuman'),
        S(J(18), J(19), 'jalan', 'Pulang berganti giliran')
      ],
      jadwalAkhirPekan: [
        S(J(7), J(13), 'stasiun', 'Giliran akhir pekan'),
        S(J(13), J(14), 'taman', 'Istirahat'),
        S(J(14), J(19), 'stasiun', 'Menjaga peron sore')
      ],
      obrolanLatar: [
        'Petugas Stasiun meniup peluit pendek yang dimengerti semua orang di peron.',
        '"Di belakang garis kuning, ya," katanya, ramah dan tidak bisa ditawar.',
        'Petugas Stasiun hafal jadwal lebih baik dari papan jadwalnya.',
        'Topi petugas selalu lurus, bahkan di jam tersibuk.'
      ] },
    { id: 'guru-ipa', nama: 'Guru IPA', karakter: 'guru-ipa',
      peran: 'Guru ilmu pengetahuan alam di sekolah Mikayla',
      jadwal: [
        S(J(6, 30), J(7), 'sd', 'Piket dan menyiapkan ruang sains'),
        S(J(7), J(12), 'lab-ipa', 'Praktik sains sederhana'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(16, 30), 'lab-ipa', 'Merapikan alat dan memeriksa laporan')
      ],
      jadwalSmp: [
        S(J(6, 30), J(7), 'smp', 'Piket gerbang'),
        S(J(7), J(12), 'lab-ipa', 'Praktik laboratorium'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(17), 'lab-ipa', 'Proyek kelompok dan laporan praktik')
      ],
      jadwalAkhirPekan: [],
      obrolanLatar: [
        '"Dugaan dulu, baru percobaan," kata Guru IPA di awal setiap praktik.',
        'Guru IPA menghitung gelas ukur sebelum dan sesudah kelas, selalu sama.',
        'Guru IPA senang pada laporan yang jujur soal hasil yang meleset.',
        '"Badan penari juga laboratorium," katanya soal otot dan istirahat.'
      ] },
    { id: 'guru-musik', nama: 'Guru Musik', karakter: 'guru-musik',
      peran: 'Guru musik di sekolah Mikayla',
      jadwal: [
        S(J(7), J(12), 'ruang-musik', 'Pelajaran musik kelas bergantian'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(16, 30), 'ruang-musik', 'Latihan kelompok kecil'),
        S(J(16, 30), J(17, 30), 'aula-sekolah', 'Mengecek pengeras suara aula')
      ],
      jadwalSmp: [
        S(J(7), J(12), 'ruang-musik', 'Pelajaran musik'),
        S(J(12), J(13), 'kantin', 'Makan siang'),
        S(J(13), J(17), 'ruang-musik', 'Ansambel dan latihan acara sekolah'),
        S(J(17), J(18, 30), 'aula-sekolah', 'Gladi kecil di aula')
      ],
      jadwalAkhirPekan: [
        S(J(9), J(12), 'aula-sekolah', 'Latihan acara sekolah akhir pekan'),
        S(J(12), J(13, 30), 'warung', 'Makan siang')
      ],
      obrolanLatar: [
        'Guru Musik menepuk ketukan di meja bahkan saat sedang mengobrol.',
        '"Diam pada waktunya juga musik," katanya kepada pemain angklung yang semangat.',
        'Guru Musik mendengar nada meleset dari koridor dan tahu alat yang mana.',
        'Papan notasi selalu penuh sebelum jam pelajaran pertama.'
      ] },
    { id: 'ibu-rani', nama: 'Ibunya Rani', karakter: 'ibu-rani',
      peran: 'Ibu Rani, teman sanggar Mikayla',
      jadwal: [
        S(J(7, 30), J(9, 30), 'pasar', 'Belanja pagi'),
        S(J(9, 30), J(13), 'rumah-rani', 'Memasak dan mengurus rumah'),
        S(J(13), J(15), 'gang', 'Mengobrol dengan tetangga dan menyambut yang pulang'),
        S(J(15), J(18), 'rumah-rani', 'Menyiapkan makan dan menjaga rumah'),
        S(J(18), J(19, 30), 'kebun', 'Menyiram bedengan keluarga')
      ],
      jadwalAkhirPekan: [
        S(J(8), J(11), 'pasar', 'Belanja mingguan'),
        S(J(11), J(15), 'rumah-rani', 'Memasak lebih banyak dari biasanya'),
        S(J(15), J(17, 30), 'kebun', 'Kebun bersama warga'),
        S(J(17, 30), J(20), 'rumah-rani', 'Malam keluarga dan tamu kecil')
      ],
      obrolanLatar: [
        '"Sudah makan belum?" tanya ibunya Rani sebelum tamunya sempat duduk.',
        'Ibunya Rani dan ibu Mikayla bertukar kabar lewat anak-anak mereka.',
        'Toples kerupuk di rumah Rani tidak pernah benar-benar kosong.',
        'Ibunya Rani menggeser sofa sedikit kalau lantai mau dipakai latihan.'
      ] },
    { id: 'tukang-kebun', nama: 'Bapak Kebun', karakter: 'tukang-kebun',
      peran: 'Perawat kebun kecil lingkungan',
      jadwal: [
        S(J(6), J(10, 30), 'kebun', 'Menyiram dan merawat bedengan pagi'),
        S(J(10, 30), J(12), 'gang', 'Istirahat di pos ronda'),
        S(J(12), J(13), 'warung', 'Makan siang'),
        S(J(13), J(15, 30), 'taman', 'Merawat sudut bunga taman'),
        S(J(15, 30), J(19), 'kebun', 'Siram sore dan membantu warga')
      ],
      obrolanLatar: [
        'Bapak Kebun tahu bedengan siapa yang belum disiram hanya dari warna tanahnya.',
        '"Tanaman tidak suka diburu-buru," katanya, dan biasanya ia benar soal banyak hal.',
        'Ember Bapak Kebun tidak pernah tumpah, bahkan di jalan yang tidak rata.',
        'Bapak Kebun menyimpan biji cabai terbaik di amplop kecil bertuliskan tanggal.'
      ] },
    { id: 'dina', nama: 'Dina', karakter: 'dina', fase: ['smp'],
      peran: 'Anggota Kelompok 3, cepat hafal dan cepat bosan menunggu',
      jadwal: [
        S(J(14), J(15, 30), 'lapangan', 'Menandai gerak di lapangan sebelum latihan'),
        S(J(15, 30), J(19), 'sanggar', 'Latihan Kelompok 3'),
        S(J(19), J(20), 'gang', 'Pulang lewat gang sambil bercerita')
      ],
      jadwalAkhirPekan: [
        S(J(8, 30), J(10), 'lapangan', 'Olahraga pagi dan formasi besar'),
        S(J(10), J(13), 'sanggar', 'Latihan Kelompok 3'),
        S(J(13), J(15), 'pasar-malam', 'Melihat tenda pasar malam dipasang'),
        S(J(15), J(17), 'warung', 'Jajan sore bersama kelompok')
      ],
      obrolanLatar: [
        'Dina sudah hafal urutan baru sebelum yang lain selesai mencatat.',
        '"Sekali lagi yang cepat, Kak," kata Dina, selalu minta tempo penuh.',
        'Dina menandai gerak di tempat bahkan saat mengantre jajan.',
        'Dina belajar menunggu giliran, pelan-pelan, seperti semua orang.'
      ] },
    { id: 'citra', nama: 'Citra', karakter: 'citra', fase: ['smp'],
      peran: 'Anggota Kelompok 3, suka menggambar kostum dan formasi',
      jadwal: [
        S(J(14), J(15, 30), 'perpustakaan', 'Menggambar dan membaca sebelum latihan'),
        S(J(15, 30), J(19), 'sanggar', 'Latihan Kelompok 3'),
        S(J(19), J(20), 'ruang-ganti', 'Mensketsa kostum yang baru dilihat')
      ],
      jadwalAkhirPekan: [
        S(J(9), J(10), 'museum', 'Menggambar kain tempo dulu'),
        S(J(10), J(13), 'sanggar', 'Latihan Kelompok 3'),
        S(J(13), J(15), 'toko-kain', 'Melihat warna kain untuk sketsanya'),
        S(J(15), J(17), 'taman', 'Menggambar di bawah pohon')
      ],
      obrolanLatar: [
        'Citra menggambar formasi sebagai bunga sebelum menggambarnya sebagai titik.',
        'Buku sketsa Citra penuh selendang yang belum ada di dunia nyata.',
        '"Warnanya yang ini, Kak," kata Citra sambil menunjukkan potongan kain kecil.',
        'Citra diam paling lama, lalu menunjukkan gambar yang menjelaskan semuanya.'
      ] },
    { id: 'penjual-jajan', nama: 'Penjual Jajanan', karakter: 'penjual-jajan',
      peran: 'Penjual gerobak jajanan di lapangan dan pasar malam',
      jadwal: [
        S(J(9), J(12), 'pasar', 'Belanja bahan jajanan'),
        S(J(12), J(15, 30), 'lapangan', 'Gerobak di tepi lapangan'),
        S(J(15, 30), J(21), 'pasar-malam', 'Gerobak kerak telor dan kue ape')
      ],
      jadwalAkhirPekan: [
        S(J(8), J(11), 'lapangan', 'Jajanan olahraga pagi'),
        S(J(11), J(13), 'gang', 'Istirahat dan menyiapkan adonan'),
        S(J(13), J(21, 30), 'pasar-malam', 'Pasar malam akhir pekan')
      ],
      obrolanLatar: [
        'Wajan kecil kerak telor dibalik dengan bunyi yang dikenali satu lapangan.',
        '"Yang pedas atau yang biasa?" tanya Penjual Jajanan, sudah hafal jawabannya.',
        'Adonan kue ape diaduk pelan supaya pinggirnya tetap tipis dan renyah.',
        'Penjual Jajanan memberi tisu ekstra kepada anak yang memakai kostum.'
      ] }
  ];
  NPC_BARU.forEach(function (n) {
    if (!W.npcById(n.id)) W.NPCS.push(n);
  });
  var NPC_V4 = NPC_BARU.map(function (n) { return n.id; });

  /* --------------------------------------- siapa di mana (jadwal V4) */
  var KELOMPOK3 = ['bila', 'tia', 'sekar', 'dina', 'citra'];
  var SEKOLAH_TUTUP_LIBURAN = ['sd', 'kelas-sd', 'smp', 'kelas-smp', 'kantin',
    'lab-ipa', 'ruang-musik'];
  /* Hujan menggeser yang di luar ke tempat berteduh terdekat, lokasi V3 dan
     V4. Tidak ada tokoh yang hilang karena cuaca. */
  var TEDUH = { taman: 'teras', jalan: 'halte', pasar: 'warung', sd: 'kelas-sd',
    smp: 'kelas-smp', ancol: 'belakang-panggung', walkot: 'belakang-panggung',
    'panggung-kecil': 'belakang-panggung', lapangan: 'aula-sekolah',
    kebun: 'teras', gang: 'teras', 'pasar-malam': 'warung' };
  function npcTampil(npc, sim, ctx) {
    var fase = phaseKey(sim, babDariCtx(ctx));
    if (KELOMPOK3.indexOf(npc.id) >= 0)
      return fase === 'smp' || !!(ctx && ctx.kelompok3);
    if (npc.fase && npc.fase.indexOf(fase) < 0) return false;
    return true;
  }
  function scheduleFor(npc, sim, ctx) {
    return V3.scheduleFor(npc, sim, normalCtx(sim, ctx));
  }
  function entriSekarang(npc, sim, ctx) {
    var menit = ((Math.round(num(sim && sim.menit, J(6))) % 1440) + 1440) % 1440;
    var e = scheduleFor(npc, sim, ctx).filter(function (x) {
      return menit >= x.dari && menit < x.sampai;
    })[0];
    if (!e) return null;
    if (detailPhase(sim, babDariCtx(ctx)) === 'liburan'
      && SEKOLAH_TUTUP_LIBURAN.indexOf(e.lokasi) >= 0) return null;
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
    ctx = normalCtx(sim, ctx);
    var npc = W.npcById(npcId);
    if (!npc || !npcTampil(npc, sim, ctx)) return null;
    var e = entriSekarang(npc, sim, ctx);
    return e ? Object.assign(salin(npc), e) : null;
  }
  function npcsAt(sim, locationId, ctx) {
    ctx = normalCtx(sim, ctx);
    return W.NPCS.filter(function (n) { return npcTampil(n, sim, ctx); })
      .map(function (n) {
        var e = entriSekarang(n, sim, ctx);
        return e && e.lokasi === locationId ? Object.assign(salin(n), e) : null;
      })
      .filter(Boolean);
  }
  function openInfo(loc, sim, ctx) { return V3.openInfo(loc, sim, normalCtx(sim, ctx)); }
  function isOpen(loc, sim, ctx) { return openInfo(loc, sim, ctx).buka; }
  function ambientLine(sim, locationId, ctx) {
    return V3.ambientLine(sim, locationId, normalCtx(sim, ctx));
  }

  /* ------------------------------------- kalender: semester/musim/acara */
  /* Semester sekolah Indonesia: ganjil Juli-Desember, genap Januari-Juni.
     Musim mengikuti sim persis (hujan kira-kira November-Februari), dengan
     bulan peralihan di kedua ujungnya; cuaca hari ini tetap milik sim. */
  function semesterDariBulan(bulan) {
    bulan = clamp(Math.round(num(bulan, 0)), 0, 11);
    return bulan >= 6
      ? { id: 'ganjil', nama: 'Semester ganjil', bulanAwal: 6, bulanAkhir: 11,
          desc: 'Semester pertama: kelas baru, buku baru, dan jadwal yang pelan-pelan jadi kebiasaan.' }
      : { id: 'genap', nama: 'Semester genap', bulanAwal: 0, bulanAkhir: 5,
          desc: 'Semester kedua: yang dulu terasa baru sekarang sudah jadi hari-hari biasa.' };
  }
  function musimDariBulan(bulan) {
    bulan = clamp(Math.round(num(bulan, 0)), 0, 11);
    if (bulan >= 10 || bulan <= 1)
      return { id: 'hujan', nama: 'Musim hujan',
        desc: 'Payung tinggal di tas, waktu cadangan untuk perjalanan, dan pisang goreng terasa lebih enak.' };
    if (bulan === 2 || bulan === 9)
      return { id: 'peralihan', nama: 'Musim peralihan',
        desc: 'Pagi bisa terik dan sore bisa hujan; botol minum dan payung sama-sama ikut.' };
    return { id: 'kemarau', nama: 'Musim kemarau',
      desc: 'Langit bersih, latihan di lapangan lebih sering, dan botol minum cepat habis.' };
  }
  function semesterUntuk(sim) {
    return semesterDariBulan(sim && sim.kalender && sim.kalender.bulan);
  }
  function musimUntuk(sim) {
    return musimDariBulan(sim && sim.kalender && sim.kalender.bulan);
  }

  /* Acara generik dan berulang: ritme sekolah, sanggar, dan lingkungan yang
     bisa direncanakan. Tidak ada tanggal libur nyata, gelar, atau hukuman
     yang dikarang; melewatkan satu acara tidak mengunci apa pun karena
     gilirannya kembali. Jam acara selalu di dalam jam buka tempatnya. */
  function acaraHari(d, fase, rinci) {
    var out = [], p = d.hariPekan, t = d.tanggal, b = d.bulan;
    var sekolah = p <= 4 && rinci !== 'liburan';
    function tambah(id, judul, lokasi, jam, desc) {
      if (!out.some(function (e) { return e.id === id; }))
        out.push({ id: id, judul: judul, lokasi: lokasi, jam: jam, desc: desc });
    }
    if (sekolah && p === 0 && ((b === 6 && t >= 8 && t <= 14) || (b === 0 && t <= 7)))
      tambah('awal-semester', b === 6 ? 'Awal semester ganjil' : 'Awal semester genap',
        fase === 'smp' ? 'smp' : 'sd', J(7),
        'Jadwal baru ditempel, buku dibagikan, dan semua orang sedikit lebih rapi dari biasanya.');
    if (sekolah && [2, 4, 8, 10].indexOf(b) >= 0 && t >= 15 && t <= 19)
      tambah('pekan-ulangan', 'Pekan ulangan', 'perpustakaan', J(15),
        'Belajar pelan-pelan dan tidur cukup. Latihan diringankan minggu ini, bukan dihilangkan.');
    if (t >= 24 && t <= 30 && (b === 5 || b === 11))
      tambah('menjelang-libur', 'Menjelang libur semester', 'teras', J(16),
        'Tas dibereskan, buku dikembalikan, dan hari-hari mulai melonggar.');
    if (sekolah && p === 3)
      tambah('praktik-ipa', fase === 'smp' ? 'Praktik laboratorium IPA' : 'Praktik sains sederhana',
        'lab-ipa', J(13), 'Percobaan dengan langkah yang urut dan laporan yang jujur.');
    if (sekolah && p === 1)
      tambah('kelas-musik', 'Kelas musik dan ansambel', 'ruang-musik', J(13),
        'Angklung, gendang, dan ketukan yang harus didengarkan bersama.');
    if (sekolah && p === 4 && t >= 15 && t <= 21)
      tambah('pentas-aula', 'Pentas kecil aula sekolah', 'aula-sekolah', J(15, 30),
        'Acara kelas dan kelompok seni sekolah. Penontonnya teman sendiri, gugupnya tetap sungguhan.');
    if (p === 2)
      tambah('olahraga-lapangan', 'Olahraga pagi di lapangan', 'lapangan', J(7, 30),
        'Berjalan, meregangkan badan, dan menandai formasi besar selagi belum panas.');
    if (p === 5 && (t <= 7 || (t >= 15 && t <= 21)))
      tambah('pasar-malam-lingkungan', 'Pasar malam lingkungan', 'pasar-malam', J(18, 30),
        'Lampu gantung, kerak telor, dan panggung rendah acara warga. Berangkat bersama ibu atau rombongan.');
    if (p === 5 && t >= 8 && t <= 14)
      tambah('cek-kostum-bulanan', 'Cek kostum dan kain bulanan', 'toko-tari', J(10),
        'Jepit, karet, kancing, dan selendang cadangan dicek sebelum ada yang kurang.');
    if (p === 5 && t >= 22)
      tambah('main-rumah-rani', 'Main dan latihan kecil di rumah Rani', 'rumah-rani', J(15),
        'Lantai ruang tamu untuk dua penari dan es teh dari ibunya Rani.');
    if (p === 6 && t >= 8 && t <= 14)
      tambah('kunjungan-museum', 'Kunjungan museum budaya', 'museum', J(10),
        'Satu ruangan saja, pelan-pelan, sampai ada cerita yang dibawa pulang.');
    if (p === 6 && t >= 22)
      tambah('jalan-naik-kereta', 'Jalan-jalan naik kereta bersama ibu', 'stasiun', J(9),
        'Perjalanan pendek dengan bekal, papan jadwal dibaca baik-baik.');
    if (p === 6 && !(t >= 8 && t <= 14))
      tambah('kebun-bersama', 'Kebun bersama warga', 'kebun', J(8),
        'Menyiram, mencabut rumput, dan membagi hasil bedengan yang sudah siap.');
    if (musimDariBulan(b).id === 'hujan' && p === 0 && t <= 7)
      tambah('siap-musim-hujan', 'Menyiapkan payung dan tas musim hujan', 'teras', J(16),
        'Payung dicek, plastik untuk buku dan selendang disiapkan. Hujan tidak membatalkan hari, hanya mengubah rutenya.');
    return out.sort(function (a, c) { return a.jam - c.jam; }).slice(0, 3);
  }
  function acaraHariIni(sim, ctx) {
    ctx = normalCtx(sim, ctx);
    var k = (sim && sim.kalender) || {};
    return acaraHari({
      hariKe: hariSim(sim),
      hariPekan: ((Math.round(num(k.hariPekan, 0)) % 7) + 7) % 7,
      tanggal: clamp(Math.round(num(k.tanggal, 1)), 1, 31),
      bulan: clamp(Math.round(num(k.bulan, 0)), 0, 11)
    }, phaseKey(sim, babDariCtx(ctx)), detailPhase(sim, babDariCtx(ctx)));
  }
  function calendar(sim, ctx) {
    ctx = normalCtx(sim, ctx);
    var kal = V3.calendar(sim, ctx);
    kal.hari.forEach(function (d) {
      d.semester = semesterDariBulan(d.bulan);
      d.musim = musimDariBulan(d.bulan);
      d.acara = acaraHari(d, kal.fase, kal.faseRinci);
    });
    kal.semester = kal.hariIni.semester;
    kal.musim = kal.hariIni.musim;
    kal.acara = kal.hariIni.acara;
    return kal;
  }

  /* ---------------------------------------------------------- interaksi */
  /* Pack yang belum dimuat (misalnya interaksi V4 belum ada) dilewati
     diam-diam; id yang sama dari dua pack hanya dihitung sekali, yang
     pertama menang. */
  function allInteractions(ctx) {
    if (ctx && Array.isArray(ctx.interactions)) return ctx.interactions;
    var r = root(), out = [], terlihat = {};
    ['INTERACTIONS_V3_A', 'INTERACTIONS_V3_B', 'INTERACTIONS_V3_C',
     'INTERACTIONS_V4_A', 'INTERACTIONS_V4_B', 'INTERACTIONS_V4_C']
      .forEach(function (nama) {
        var v = r[nama];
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
    dina: 'kelompok', citra: 'kelompok', 'teman-sd': 'kelompok',
    'teman-smp': 'kelompok', guru: 'mental', 'guru-ipa': 'mental',
    'guru-musik': 'mental', pustakawan: 'mental', 'penjaga-museum': 'mental',
    penjual: 'kelompok', 'penjual-pasar': 'kelompok', 'penjual-kain': 'kelompok',
    'penjual-jajan': 'kelompok', penjahit: 'kelompok', 'ibu-rani': 'kelompok',
    'tukang-kebun': 'kelompok', 'petugas-stasiun': 'mental' };
  var STAT_AWAL = { fisik: 62, mental: 62, ibu: 62, pelatih: 52, kelompok: 52, motivasi: 62 };
  function hubunganCukup(state, ctx, interaksi, perlu) {
    var stats = (ctx && ctx.stats) || (state && state.stats) || STAT_AWAL;
    if (perlu && typeof perlu === 'object') {
      return Object.keys(perlu).every(function (k) {
        return num(stats[k], STAT_AWAL[k] || 55) >= perlu[k];
      });
    }
    var kunci = STAT_NPC[interaksi.npc] || 'kelompok';
    return num(stats[kunci], STAT_AWAL[kunci]) >= num(perlu, 0);
  }
  function interactionStatus(sim, state, interaksi, ctx) {
    if (!interaksi || !interaksi.id) return { ok: false, alasan: 'Interaksi tidak dikenal.' };
    ctx = normalCtx(sim, ctx);
    /* Anggota Kelompok 3, termasuk Dina dan Citra yang tidak dikenal pagar
       tertutup V3, tidak muncul sebelum Mikayla memimpinnya. */
    if (KELOMPOK3.indexOf(interaksi.npc) >= 0
      && phaseKey(sim, babDariCtx(ctx)) !== 'smp' && !ctx.kelompok3)
      return { ok: false, alasan: 'Kelompok 3 belum jadi tanggung jawab Mikayla.' };
    /* Syarat hubungan dan wajibNpcHadir dinilai di sini (peta NPC V4 dan
       jadwal V4); sisanya persis logika V3, pada salinan supaya data
       penulis interaksi tidak dikotori. */
    var salinan = Object.assign({}, interaksi);
    var perlu = null;
    if (interaksi.syarat && interaksi.syarat.hubunganMin != null) {
      perlu = interaksi.syarat.hubunganMin;
      salinan.syarat = Object.assign({}, interaksi.syarat);
      delete salinan.syarat.hubunganMin;
    }
    var ctxV3 = Object.assign({}, ctx);
    delete ctxV3.wajibNpcHadir;
    var dasar = V3.interactionStatus(sim, state, salinan, ctxV3);
    if (!dasar.ok) return dasar;
    if (perlu != null && !hubunganCukup(state, ctx, interaksi, perlu))
      return { ok: false, alasan: 'Kedekatannya belum sampai di sana.' };
    if (ctx.wajibNpcHadir && interaksi.npc
      && !npcsAt(sim, interaksi.lokasi, ctx).some(function (n) { return n.id === interaksi.npc; }))
      return { ok: false, alasan: 'Tokohnya sedang tidak di sini.' };
    return { ok: true, alasan: '' };
  }
  function availableInteractions(sim, state, locationId, ctx) {
    ctx = normalCtx(sim, ctx);
    var hadir = {};
    npcsAt(sim, locationId, ctx).forEach(function (n) { hadir[n.id] = true; });
    return allInteractions(ctx)
      .filter(function (x) { return x.lokasi === locationId; })
      .filter(function (x) { return interactionStatus(sim, state, x, ctx).ok; })
      .map(function (x) {
        var out = Object.assign({}, x);
        out.npcHadir = x.npc ? !!hadir[x.npc] : true;
        return out;
      });
  }
  function locationsFor(sim, ctx) {
    ctx = normalCtx(sim, ctx);
    var acara = acaraHariIni(sim, ctx);
    /* Satu lintasan jadwal dan pack untuk seluruh peta, supaya render peta
       di HP tidak membaca ulang 24 jadwal dan semua interaksi per lokasi. */
    var npcPerLokasi = {};
    W.NPCS.filter(function (n) { return npcTampil(n, sim, ctx); })
      .forEach(function (n) {
        var e = entriSekarang(n, sim, ctx);
        if (e) (npcPerLokasi[e.lokasi] = npcPerLokasi[e.lokasi] || []).push(n.id);
      });
    var ceritaPerLokasi = {};
    allInteractions(ctx).forEach(function (x) {
      (ceritaPerLokasi[x.lokasi] = ceritaPerLokasi[x.lokasi] || []).push(x);
    });
    /* Dasar V3 (fase, buka/tutup, alasan), lalu NPC dan hitungan cerita
       dihitung ulang dengan jadwal dan pack V4. */
    return V3.locationsFor(sim, Object.assign({}, ctx, { interactions: [] }))
      .map(function (l) {
        l.npcs = npcPerLokasi[l.id] || [];
        l.jumlahNpc = l.npcs.length;
        l.jumlahInteraksi = l.buka
          ? availableInteractions(sim, ctx.state || null, l.id,
              Object.assign({}, ctx, { interactions: ceritaPerLokasi[l.id] || [] })).length
          : 0;
        l.acara = acara.filter(function (e) { return e.lokasi === l.id; });
        return l;
      });
  }

  /* ---------------- koleksi, dekorasi, resep, tujuan beli, pencapaian */
  /* Kenang-kenangan kunjungan pertama dua belas tempat baru. Masuk ke
     koleksi V3 yang sama dengan item interaksi, jadi collectionList engine
     lama langsung melihatnya. */
  var KOLEKSI_V4 = [
    { id: 'kenang-museum', lokasi: 'museum', nama: 'Karcis museum budaya', ikon: 'ikon-jurnal', desc: 'Karcis kunjungan pertama, disimpan rata di antara halaman jurnal.' },
    { id: 'kenang-toko-kain', lokasi: 'toko-kain', nama: 'Potongan kain contoh', ikon: 'ikon-batik', desc: 'Potongan kecil kain kuning dari meja potong, untuk mencocokkan warna.' },
    { id: 'kenang-toko-tari', lokasi: 'toko-tari', nama: 'Jepit cadangan pertama', ikon: 'ikon-sanggul', desc: 'Jepit yang dibeli sebelum hilang, bukan sesudahnya. Kemajuan besar.' },
    { id: 'kenang-pasar-malam', lokasi: 'pasar-malam', nama: 'Gelang pasar malam', ikon: 'ikon-koleksi', desc: 'Gelang manik kecil dari lapak pernak-pernik, dipilih bersama ibu.' },
    { id: 'kenang-stasiun', lokasi: 'stasiun', nama: 'Karcis kereta', ikon: 'ikon-jalan', desc: 'Karcis perjalanan bersama ibu, garis kuningnya tidak pernah dilewati.' },
    { id: 'kenang-lapangan', lokasi: 'lapangan', nama: 'Kapur formasi', ikon: 'ikon-selendang', desc: 'Sisa kapur titik formasi besar pertama di lapangan.' },
    { id: 'kenang-lab-ipa', lokasi: 'lab-ipa', nama: 'Label pot kacang hijau', ikon: 'ikon-bunga', desc: 'Label percobaan yang diukur tiap hari sampai tumbuh sungguhan.' },
    { id: 'kenang-ruang-musik', lokasi: 'ruang-musik', nama: 'Lembar notasi pertama', ikon: 'ikon-musik', desc: 'Notasi yang akhirnya berhenti terlihat seperti pagar.' },
    { id: 'kenang-kebun', lokasi: 'kebun', nama: 'Bunga telang kering', ikon: 'ikon-bunga', desc: 'Satu bunga telang yang dikeringkan di antara buku, birunya tetap tinggal.' },
    { id: 'kenang-rumah-rani', lokasi: 'rumah-rani', nama: 'Stiker dari Rani', ikon: 'ikon-teman', desc: 'Stiker tukar-tukaran yang menang melawan semua stiker lain hari itu.' },
    { id: 'kenang-gang', lokasi: 'gang', nama: 'Foto tembok lukisan gang', ikon: 'ikon-foto', desc: 'Tembok bunga dan ondel-ondel hasil kerja bakti warga.' },
    { id: 'kenang-aula-sekolah', lokasi: 'aula-sekolah', nama: 'Program pentas aula', ikon: 'ikon-jurnal', desc: 'Lembar urutan acara aula, dilipat empat dan disimpan di tas.' }
  ];

  var RESEP = [
    { id: 'telur-dadar-daun-bawang', nama: 'Telur dadar daun bawang', ikon: 'ikon-nasi', dasar: true,
      desc: 'Lauk pagi yang buru-buru, tebal dan harum.',
      bahan: ['telur', 'daun bawang', 'garam', 'sedikit minyak'],
      langkah: ['Kocok telur dan garam sampai berbusa.', 'Masukkan daun bawang iris.', 'Goreng di wajan panas dengan api sedang, balik sekali saja.'] },
    { id: 'sayur-bening-bayam', nama: 'Sayur bening bayam', ikon: 'ikon-sup', dasar: true,
      desc: 'Kuah bening yang membuat nasi dan lauk apa pun jadi lengkap.',
      bahan: ['bayam', 'jagung manis', 'bawang merah', 'temu kunci', 'garam'],
      langkah: ['Rebus air dengan bawang dan temu kunci.', 'Masukkan jagung lebih dulu.', 'Bayam terakhir, sebentar saja supaya tetap hijau.'] },
    { id: 'pisang-goreng', nama: 'Pisang goreng', ikon: 'ikon-kue',
      desc: 'Teman hujan di luar jendela dan teh hangat di dalam.',
      bahan: ['pisang kepok', 'tepung terigu', 'sedikit gula', 'garam sejumput'],
      langkah: ['Aduk adonan sampai kentalnya seperti cat.', 'Celupkan pisang yang sudah dibelah.', 'Goreng sampai kuning keemasan, tiriskan berdiri.'] },
    { id: 'wedang-jahe', nama: 'Wedang jahe', ikon: 'ikon-minuman',
      desc: 'Hangatnya sampai ke ujung kaki yang pegal.',
      bahan: ['jahe bakar', 'gula merah', 'serai', 'air'],
      langkah: ['Memarkan jahe yang sudah dibakar.', 'Rebus dengan serai sampai harum.', 'Masukkan gula merah, saring, minum pelan-pelan.'] },
    { id: 'mi-goreng-sayur', nama: 'Mi goreng sayur', ikon: 'ikon-mi',
      desc: 'Mi dengan sawi dan wortel, telur orak-arik di sela-selanya.',
      bahan: ['mi telur', 'sawi', 'wortel', 'telur', 'kecap manis', 'bawang putih'],
      langkah: ['Rebus mi setengah matang, tiriskan.', 'Tumis bawang dan telur, masukkan sayur yang keras dulu.', 'Mi dan kecap terakhir, aduk cepat dengan api besar.'] },
    { id: 'sup-ayam-sayur', nama: 'Sup ayam sayur', ikon: 'ikon-sup',
      desc: 'Kuah hangat untuk hari badan minta dirawat.',
      bahan: ['ayam', 'wortel', 'kentang', 'daun bawang', 'bawang putih', 'merica'],
      langkah: ['Rebus ayam dan buang buihnya.', 'Masukkan kentang dan wortel.', 'Bumbu tumis dan daun bawang di akhir.'] },
    { id: 'semur-tahu-telur', nama: 'Semur tahu telur', ikon: 'ikon-lauk',
      desc: 'Manis gurih khas Betawi, kuahnya menyelimuti nasi.',
      bahan: ['tahu', 'telur rebus', 'kecap manis', 'bawang merah', 'pala', 'cengkeh'],
      langkah: ['Tumis bumbu halus sampai harum.', 'Masukkan air, kecap, dan rempah.', 'Tahu dan telur dimasak pelan sampai kuah mengental.'] },
    { id: 'sayur-asem', nama: 'Sayur asem Jakarta', ikon: 'ikon-sup',
      desc: 'Asam segar dengan melinjo dan jagung.',
      bahan: ['kacang panjang', 'jagung', 'melinjo', 'labu siam', 'asam jawa', 'lengkuas'],
      langkah: ['Rebus bahan yang keras lebih dulu.', 'Masukkan bumbu dan air asam.', 'Sayur lunak terakhir, cicipi asam dan garamnya.'] },
    { id: 'kolak-pisang', nama: 'Kolak pisang dan ubi', ikon: 'ikon-sup',
      desc: 'Kuah santan gula merah untuk sore yang tidak buru-buru.',
      bahan: ['pisang kepok', 'ubi', 'santan', 'gula merah', 'daun pandan'],
      langkah: ['Rebus ubi dalam air gula merah dan pandan.', 'Masukkan pisang.', 'Santan terakhir dengan api kecil sambil diaduk pelan.'] },
    { id: 'bubur-kacang-ijo', nama: 'Bubur kacang ijo', ikon: 'ikon-sup',
      desc: 'Hangat dan mengenyangkan, bekal tenaga sesudah latihan.',
      bahan: ['kacang ijo', 'gula merah', 'jahe', 'santan', 'daun pandan'],
      langkah: ['Rendam kacang ijo, lalu rebus sampai merekah.', 'Masukkan jahe, pandan, dan gula merah.', 'Santan disiram saat disajikan.'] },
    { id: 'soto-ayam-rumahan', nama: 'Soto ayam rumahan', ikon: 'ikon-sup',
      desc: 'Kuah kuning, bihun, dan jeruk nipis yang diperas sendiri.',
      bahan: ['ayam', 'bihun', 'kunyit', 'serai', 'daun jeruk', 'jeruk nipis'],
      langkah: ['Rebus ayam dengan bumbu kuning dan rempah daun.', 'Angkat ayam, suwir-suwir.', 'Susun bihun dan ayam, siram kuah panas.'] },
    { id: 'nasi-uduk-rumahan', nama: 'Nasi uduk rumahan', ikon: 'ikon-nasi',
      desc: 'Nasi gurih hari istimewa, lauknya berganti-ganti.',
      bahan: ['beras', 'santan', 'serai', 'daun salam', 'lengkuas', 'garam'],
      langkah: ['Cuci beras, masak dengan santan dan rempah daun.', 'Aduk sekali di tengah supaya gurihnya rata.', 'Diamkan sebentar sebelum dibuka, kata ibu itu bagian resepnya.'] }
  ];

  var DEKORASI = [
    { id: 'kartu-museum-dinding', nama: 'Kartu museum di dinding', ikon: 'ikon-foto', cara: 'Kunjungi museum budaya.', desc: 'Karcis dan kartu ruangan favorit, ditempel di atas meja belajar.' },
    { id: 'bunga-telang-kering', nama: 'Bingkai bunga telang', ikon: 'ikon-bunga', cara: 'Kunjungi kebun kecil.', desc: 'Bunga telang kering dalam bingkai kecil dekat jendela.' },
    { id: 'sketsa-formasi', nama: 'Sketsa formasi', ikon: 'ikon-jurnal', cara: 'Selesaikan satu rangkaian cerita.', desc: 'Titik-titik formasi yang digambar seperti bunga.' },
    { id: 'lampu-baca-kuning', nama: 'Lampu baca kuning', ikon: 'ikon-lampu', cara: 'Buka tiga resep ibu.', desc: 'Lampu meja yang membuat jurnal malam terasa lebih hangat.' },
    { id: 'rak-kenangan', nama: 'Rak kenang-kenangan', ikon: 'ikon-koleksi', cara: 'Kumpulkan enam kenang-kenangan tempat baru.', desc: 'Rak kecil tempat tiket dan benda kecil akhirnya punya rumah.' },
    { id: 'peta-gang-kamar', nama: 'Peta gang buatan sendiri', ikon: 'ikon-jalan', cara: 'Kunjungi enam belas tempat berbeda.', desc: 'Peta lingkungan digambar sendiri, sanggarnya paling besar tentu saja.' },
    { id: 'bantal-selendang', nama: 'Bantal motif selendang', ikon: 'ikon-istirahat', cara: 'Tujuan beli di toko kain.', desc: 'Bantal kuning untuk membaca dan tidur siang sebentar.' },
    { id: 'cermin-meja', nama: 'Cermin meja kecil', ikon: 'ikon-sanggul', cara: 'Tujuan beli di toko perlengkapan tari.', desc: 'Untuk mengecek sanggul dan ekspresi tanpa antre cermin sanggar.' },
    { id: 'kotak-jepit-kayu', nama: 'Kotak jepit kayu', ikon: 'ikon-sanggul', cara: 'Tujuan beli di toko perlengkapan tari.', desc: 'Jepit, karet, dan peniti akhirnya tidak berpindah-pindah lagi.' },
    { id: 'tirai-batik-kamar', nama: 'Tirai kamar batik', ikon: 'ikon-batik', cara: 'Tujuan beli di toko kain.', desc: 'Kain pilihan sendiri, dijahitkan Ibu Penjahit.' },
    { id: 'jam-dinding-kecil', nama: 'Jam dinding kecil', ikon: 'ikon-jurnal', cara: 'Tujuan beli di pasar.', desc: 'Supaya berangkat latihan tidak lagi menebak-nebak jam.' },
    { id: 'tanaman-jendela', nama: 'Tanaman di jendela kamar', ikon: 'ikon-bunga', cara: 'Tujuan beli di kebun kecil.', desc: 'Pot kedua, sesudah pot pertama di kebun terbukti terawat.' }
  ];

  /* Tujuan celengan: murni pilihan, tidak ada yang mengunci cerita, makanan,
     atau latihan. Harganya masuk akal untuk uang saku yang disisihkan. */
  var TUJUAN_BELI = [
    { id: 'beli-kotak-jepit', nama: 'Kotak jepit kayu', harga: 25000, lokasi: 'toko-tari', ikon: 'ikon-sanggul', dekorasi: 'kotak-jepit-kayu', desc: 'Supaya jepit berhenti hilang di dasar tas.' },
    { id: 'beli-tanaman-jendela', nama: 'Tanaman jendela kamar', harga: 30000, lokasi: 'kebun', ikon: 'ikon-bunga', dekorasi: 'tanaman-jendela', desc: 'Bibit pilihan Bapak Kebun untuk jendela kamar.' },
    { id: 'beli-botol-minum', nama: 'Botol minum baru', harga: 35000, lokasi: 'toko-tari', ikon: 'ikon-air', item: { id: 'botol-minum-baru', nama: 'Botol minum baru' }, desc: 'Botol yang tutupnya tidak bocor di tas tampil.' },
    { id: 'beli-bantal-selendang', nama: 'Bantal motif selendang', harga: 45000, lokasi: 'toko-kain', ikon: 'ikon-istirahat', dekorasi: 'bantal-selendang', desc: 'Kain kuningnya dipilih sendiri di toko kain.' },
    { id: 'beli-jam-dinding', nama: 'Jam dinding kecil', harga: 55000, lokasi: 'pasar', ikon: 'ikon-jurnal', dekorasi: 'jam-dinding-kecil', desc: 'Jam kamar supaya pagi tidak lagi buru-buru.' },
    { id: 'beli-cermin-meja', nama: 'Cermin meja kecil', harga: 65000, lokasi: 'toko-tari', ikon: 'ikon-sanggul', dekorasi: 'cermin-meja', desc: 'Cermin sendiri untuk latihan ekspresi di kamar.' },
    { id: 'beli-tirai-batik', nama: 'Tirai kamar batik', harga: 90000, lokasi: 'toko-kain', ikon: 'ikon-batik', dekorasi: 'tirai-batik-kamar', desc: 'Kain batik pilihan sendiri, dijahitkan Ibu Penjahit.' },
    { id: 'beli-tas-tampil', nama: 'Tas tampil berkantong banyak', harga: 120000, lokasi: 'toko-tari', ikon: 'ikon-tas', item: { id: 'tas-tampil-baru', nama: 'Tas tampil berkantong banyak' }, desc: 'Kantong untuk jepit, karet, bekal, dan botol minum. Tujuan celengan terbesar.' }
  ];

  var PENCAPAIAN = [
    { id: 'tempat-baru-pertama', nama: 'Tempat baru pertama', ikon: 'ikon-jalan', desc: 'Mengunjungi satu tempat baru di peta.' },
    { id: 'penjelajah-lingkungan', nama: 'Penjelajah lingkungan', ikon: 'ikon-jalan', desc: 'Mengunjungi enam tempat baru.' },
    { id: 'peta-lengkap', nama: 'Peta yang dikenal semua', ikon: 'ikon-jalan', desc: 'Mengunjungi kedua belas tempat baru.' },
    { id: 'anak-museum', nama: 'Anak museum', ikon: 'ikon-buku', desc: 'Datang ke museum budaya tiga kali.' },
    { id: 'tangan-kebun', nama: 'Tangan kebun', ikon: 'ikon-bunga', desc: 'Merawat kebun kecil lima kali.' },
    { id: 'penumpang-rapi', nama: 'Penumpang rapi', ikon: 'ikon-jalan', desc: 'Ke stasiun tiga kali, selalu di belakang garis kuning.' },
    { id: 'resep-pertama', nama: 'Resep baru pertama', ikon: 'ikon-masak', desc: 'Membuka resep ketiga dari buku ibu.' },
    { id: 'juru-masak-rumah', nama: 'Juru masak rumah', ikon: 'ikon-masak', desc: 'Membuka delapan resep ibu.' },
    { id: 'buku-resep-lengkap', nama: 'Buku resep lengkap', ikon: 'ikon-jurnal', desc: 'Membuka semua resep di buku ibu.' },
    { id: 'celengan-bertujuan', nama: 'Celengan bertujuan', ikon: 'ikon-celengan', desc: 'Membeli satu tujuan celengan.' },
    { id: 'celengan-sabar', nama: 'Celengan yang sabar', ikon: 'ikon-celengan', desc: 'Membeli empat tujuan celengan.' },
    { id: 'kamar-bercerita', nama: 'Kamar yang bercerita', ikon: 'ikon-foto', desc: 'Memiliki enam dekorasi kamar.' },
    { id: 'cerita-di-mana-mana', nama: 'Cerita di mana-mana', ikon: 'ikon-jurnal', desc: 'Menjalani dua puluh lima adegan kecil.' },
    { id: 'seratus-cerita', nama: 'Seratus cerita kecil', ikon: 'ikon-jurnal', desc: 'Menjalani seratus adegan kecil.' },
    { id: 'rangkaian-pertama', nama: 'Rangkaian pertama selesai', ikon: 'ikon-selendang', desc: 'Menyelesaikan satu rangkaian cerita.' },
    { id: 'janji-ditepati-lima', nama: 'Janji yang diingat', ikon: 'ikon-teman', desc: 'Menepati lima janji.' },
    { id: 'koleksi-bertumbuh', nama: 'Koleksi yang bertumbuh', ikon: 'ikon-koleksi', desc: 'Memiliki dua belas benda koleksi.' },
    { id: 'semua-tempat', nama: 'Semua sudut kota kecil ini', ikon: 'ikon-foto', desc: 'Mengunjungi dua puluh empat tempat berbeda.' }
  ];

  /* ------------------------------------------------------------- state */
  function dikenal(katalog, id) {
    return katalog.some(function (x) { return x.id === id; });
  }
  function pastikanV4(st) {
    st.v4 = objek(st.v4);
    var v = st.v4;
    v.versi = 4;
    [['dekorasi', DEKORASI], ['resep', RESEP], ['tujuan', TUJUAN_BELI],
     ['pencapaian', PENCAPAIAN]].forEach(function (pasangan) {
      var kunci = pasangan[0], katalog = pasangan[1];
      v[kunci] = objek(v[kunci]);
      Object.keys(v[kunci]).forEach(function (id) {
        if (!dikenal(katalog, id)) { delete v[kunci][id]; return; }
        var x = objek(v[kunci][id]);
        v[kunci][id] = { hariDapat: Math.max(0, Math.round(num(x.hariDapat, 0))) };
        if (kunci === 'dekorasi') v[kunci][id].terpasang = x.terpasang !== false;
        if (kunci === 'tujuan') v[kunci][id].harga = Math.max(0, Math.round(num(x.harga, 0)));
      });
    });
    /* Dua resep dasar dikenal dari dapur rumah sejak awal, termasuk pada
       save V3 yang dimigrasi. */
    RESEP.filter(function (r) { return r.dasar; }).forEach(function (r) {
      if (!v.resep[r.id]) v.resep[r.id] = { hariDapat: 0 };
    });
    return st;
  }
  function stateDunia(state) {
    if (!state || typeof state !== 'object') return createWorldState();
    if (state.world && typeof state.world === 'object') return pastikanV4(state.world);
    if (state.interaksi || state.quest || state.janji || state.koleksi
      || state.dikunjungi || state.v4 || state.versi === 3 || state.versi === 4)
      return pastikanV4(state);
    state.world = createWorldState();
    return state.world;
  }
  function createWorldState() { return pastikanV4(V3.createWorldState()); }
  function migrateWorldState(x) {
    /* Save yang sempat menulis versi 4 tetap dibaca V3; substate .v4 tidak
       disentuh penormal V3 dan dirapikan di sini. */
    if (x && typeof x === 'object') {
      x = Object.assign({}, x);
      if (x.versi === 4) x.versi = 3;
      if (x.world && typeof x.world === 'object' && x.world.versi === 4)
        x.world = Object.assign({}, x.world, { versi: 3 });
    }
    return pastikanV4(V3.migrateWorldState(x));
  }

  function jumlahKunjungan(st, id) {
    return (st.dikunjungi[id] && st.dikunjungi[id].jumlah) || 0;
  }
  function tempatDikunjungi(st, daftar) {
    return (daftar || Object.keys(st.dikunjungi))
      .filter(function (id) { return jumlahKunjungan(st, id) > 0; }).length;
  }
  function kenangDimiliki(st) {
    return KOLEKSI_V4.filter(function (k) { return !!st.koleksi[k.id]; }).length;
  }
  var SYARAT_DEKORASI = {
    'kartu-museum-dinding': function (st) { return !!st.koleksi['kenang-museum']; },
    'bunga-telang-kering': function (st) { return !!st.koleksi['kenang-kebun']; },
    'sketsa-formasi': function (st) { return num(st.statistik.questSelesai, 0) >= 1; },
    'lampu-baca-kuning': function (st) { return Object.keys(st.v4.resep).length >= 3; },
    'rak-kenangan': function (st) { return kenangDimiliki(st) >= 6; },
    'peta-gang-kamar': function (st) { return tempatDikunjungi(st) >= 16; }
  };
  var SYARAT_PENCAPAIAN = {
    'tempat-baru-pertama': function (st) { return tempatDikunjungi(st, LOKASI_V4) >= 1; },
    'penjelajah-lingkungan': function (st) { return tempatDikunjungi(st, LOKASI_V4) >= 6; },
    'peta-lengkap': function (st) { return tempatDikunjungi(st, LOKASI_V4) >= 12; },
    'anak-museum': function (st) { return jumlahKunjungan(st, 'museum') >= 3; },
    'tangan-kebun': function (st) { return jumlahKunjungan(st, 'kebun') >= 5; },
    'penumpang-rapi': function (st) { return jumlahKunjungan(st, 'stasiun') >= 3; },
    'resep-pertama': function (st) { return Object.keys(st.v4.resep).length >= 3; },
    'juru-masak-rumah': function (st) { return Object.keys(st.v4.resep).length >= 8; },
    'buku-resep-lengkap': function (st) { return Object.keys(st.v4.resep).length >= RESEP.length; },
    'celengan-bertujuan': function (st) { return Object.keys(st.v4.tujuan).length >= 1; },
    'celengan-sabar': function (st) { return Object.keys(st.v4.tujuan).length >= 4; },
    'kamar-bercerita': function (st) { return Object.keys(st.v4.dekorasi).length >= 6; },
    'cerita-di-mana-mana': function (st) { return num(st.statistik.interaksi, 0) >= 25; },
    'seratus-cerita': function (st) { return num(st.statistik.interaksi, 0) >= 100; },
    'rangkaian-pertama': function (st) { return num(st.statistik.questSelesai, 0) >= 1; },
    'janji-ditepati-lima': function (st) { return num(st.statistik.janjiDitepati, 0) >= 5; },
    'koleksi-bertumbuh': function (st) { return Object.keys(st.koleksi).length >= 12; },
    'semua-tempat': function (st) { return tempatDikunjungi(st) >= 24; }
  };
  /* Dekorasi tonggak dan pencapaian hanya bertambah. Dipanggil sesudah
     kunjungan, adegan, dan pembelian; aman dipanggil kapan pun. */
  function segarkan(st, sim) {
    var hari = hariSim(sim), dekorasiBaru = [], pencapaianBaru = [];
    Object.keys(SYARAT_DEKORASI).forEach(function (id) {
      if (!st.v4.dekorasi[id] && SYARAT_DEKORASI[id](st)) {
        st.v4.dekorasi[id] = { hariDapat: hari, terpasang: true };
        dekorasiBaru.push(salin(DEKORASI.filter(function (d) { return d.id === id; })[0]));
      }
    });
    PENCAPAIAN.forEach(function (p) {
      if (!st.v4.pencapaian[p.id] && SYARAT_PENCAPAIAN[p.id](st)) {
        st.v4.pencapaian[p.id] = { hariDapat: hari };
        pencapaianBaru.push(salin(p));
      }
    });
    return { dekorasiBaru: dekorasiBaru, pencapaianBaru: pencapaianBaru };
  }
  function periksaPencapaian(state, sim) {
    return segarkan(stateDunia(state), sim).pencapaianBaru;
  }

  function visit(state, sim, locationId, ctx) {
    ctx = normalCtx(sim, ctx);
    var st = stateDunia(state);
    var sebelum = jumlahKunjungan(st, locationId);
    var hasil = V3.visit(state, sim, locationId, ctx);
    if (!hasil.ok) return hasil;
    hasil.npcs = npcsAt(sim, locationId, ctx);
    hasil.acara = acaraHariIni(sim, ctx)
      .filter(function (e) { return e.lokasi === locationId; });
    hasil.kenangKenangan = null;
    var kenang = KOLEKSI_V4.filter(function (k) { return k.lokasi === locationId; })[0];
    if (kenang && sebelum === 0 && !st.koleksi[kenang.id]) {
      st.koleksi[kenang.id] = { id: kenang.id, nama: kenang.nama, jumlah: 1,
        hariDapat: hariSim(sim), dari: 'kunjungan:' + locationId };
      st.statistik.item = num(st.statistik.item, 0) + 1;
      hasil.kenangKenangan = salin(kenang);
      hasil.pesan += ' Kenang-kenangan baru: ' + kenang.nama + '.';
    }
    var segar = segarkan(st, sim);
    hasil.dekorasiBaru = segar.dekorasiBaru;
    hasil.pencapaianBaru = segar.pencapaianBaru;
    return hasil;
  }

  function bukaResepId(st, id, hari) {
    var r = RESEP.filter(function (x) { return x.id === id; })[0];
    if (!r || st.v4.resep[id]) return null;
    st.v4.resep[id] = { hariDapat: hari };
    return salin(r);
  }
  function bukaResep(state, id, sim) {
    var st = stateDunia(state);
    var r = bukaResepId(st, id, hariSim(sim));
    if (!r) return { ok: false, pesan: dikenal(RESEP, id)
      ? 'Resep itu sudah ada di buku.' : 'Resep itu tidak ada di buku ibu.', resep: null };
    var segar = segarkan(st, sim);
    return { ok: true, pesan: 'Resep baru terbuka: ' + r.nama + '.', resep: r,
      dekorasiBaru: segar.dekorasiBaru, pencapaianBaru: segar.pencapaianBaru };
  }
  function completeInteraction(state, sim, interaksi, opts) {
    var st = stateDunia(state);
    var hari = hariSim(sim);
    var hasil = V3.completeInteraction(state, sim, interaksi, opts);
    if (!hasil.ok) return hasil;
    hasil.resepBaru = null;
    var idResep = typeof interaksi.resep === 'string' ? interaksi.resep
      : (interaksi.resep && interaksi.resep.id);
    if (idResep) hasil.resepBaru = bukaResepId(st, idResep, hari);
    else if (interaksi.lokasi === 'dapur') {
      /* Adegan dapur membuka resep berikutnya satu-satu: buku ibu dipelajari
         sambil memasak, bukan dibaca habis dalam satu hari. */
      var berikutnya = RESEP.filter(function (r) { return !st.v4.resep[r.id]; })[0];
      if (berikutnya) hasil.resepBaru = bukaResepId(st, berikutnya.id, hari);
    }
    var idDekorasi = typeof interaksi.dekorasi === 'string' ? interaksi.dekorasi
      : (interaksi.dekorasi && interaksi.dekorasi.id);
    if (idDekorasi && dikenal(DEKORASI, idDekorasi) && !st.v4.dekorasi[idDekorasi])
      st.v4.dekorasi[idDekorasi] = { hariDapat: hari, terpasang: true };
    if (hasil.resepBaru) hasil.pesan += ' Resep baru: ' + hasil.resepBaru.nama + '.';
    var segar = segarkan(st, sim);
    hasil.dekorasiBaru = segar.dekorasiBaru;
    hasil.pencapaianBaru = segar.pencapaianBaru;
    return hasil;
  }

  function katalogKoleksi(state) {
    var st = stateDunia(state);
    return KOLEKSI_V4.map(function (k) {
      var out = salin(k), punya = st.koleksi[k.id];
      out.dimiliki = !!punya;
      out.hariDapat = punya ? punya.hariDapat : 0;
      return out;
    });
  }
  function dekorasiList(state) {
    var st = stateDunia(state);
    return DEKORASI.map(function (d) {
      var out = salin(d), punya = st.v4.dekorasi[d.id];
      out.dimiliki = !!punya;
      out.terpasang = !!(punya && punya.terpasang);
      out.hariDapat = punya ? punya.hariDapat : 0;
      return out;
    });
  }
  function pasangDekorasi(state, id, terpasang) {
    var st = stateDunia(state);
    var d = DEKORASI.filter(function (x) { return x.id === id; })[0];
    if (!d) return { ok: false, pesan: 'Dekorasi itu tidak ada di daftar.' };
    if (!st.v4.dekorasi[id])
      return { ok: false, pesan: d.nama + ' belum dimiliki. ' + d.cara };
    st.v4.dekorasi[id].terpasang = terpasang == null
      ? !st.v4.dekorasi[id].terpasang : !!terpasang;
    return { ok: true, terpasang: st.v4.dekorasi[id].terpasang,
      pesan: d.nama + (st.v4.dekorasi[id].terpasang
        ? ' dipasang di kamar.' : ' disimpan dulu.') };
  }
  function resepList(state) {
    var st = stateDunia(state);
    return RESEP.map(function (r) {
      var punya = st.v4.resep[r.id];
      if (!punya) return { id: r.id, nama: r.nama, ikon: r.ikon, desc: r.desc,
        terbuka: false, hariDapat: 0, bahan: [], langkah: [] };
      var out = salin(r);
      out.terbuka = true;
      out.hariDapat = punya.hariDapat;
      return out;
    });
  }
  function danaSim(sim) {
    return Math.max(0, Math.round(num(sim && sim.uang, 0)))
      + Math.max(0, Math.round(num(sim && sim.tabungan, 0)));
  }
  function tujuanBeliList(state, sim) {
    var st = stateDunia(state), dana = danaSim(sim);
    return TUJUAN_BELI.map(function (t) {
      var out = salin(t);
      out.terbeli = !!st.v4.tujuan[t.id];
      out.hariDapat = out.terbeli ? st.v4.tujuan[t.id].hariDapat : 0;
      out.dana = dana;
      out.cukup = !out.terbeli && dana >= t.harga;
      out.kekurangan = out.terbeli ? 0 : Math.max(0, t.harga - dana);
      return out;
    });
  }
  function beliTujuan(state, sim, id) {
    var st = stateDunia(state);
    var t = TUJUAN_BELI.filter(function (x) { return x.id === id; })[0];
    if (!t) return { ok: false, pesan: 'Tujuan itu tidak ada di daftar celengan.' };
    if (st.v4.tujuan[id]) return { ok: false, pesan: t.nama + ' sudah dibeli.' };
    if (!sim || typeof sim !== 'object')
      return { ok: false, pesan: 'Celengannya belum bisa dibuka sekarang.' };
    sim.uang = Math.max(0, Math.round(num(sim.uang, 0)));
    sim.tabungan = Math.max(0, Math.round(num(sim.tabungan, 0)));
    var dana = sim.uang + sim.tabungan;
    if (dana < t.harga)
      return { ok: false, harga: t.harga, kekurangan: t.harga - dana,
        pesan: 'Celengan belum cukup untuk ' + t.nama.toLowerCase() + ': kurang '
          + rupiah(t.harga - dana) + ' dari ' + rupiah(t.harga)
          + '. Tidak apa-apa — dapur rumah selalu gratis dan tujuan ini tidak ke mana-mana.' };
    /* Celengan dulu, baru uang saku: memang untuk itu uangnya disisihkan. */
    var dariTabungan = Math.min(sim.tabungan, t.harga);
    sim.tabungan -= dariTabungan;
    sim.uang -= (t.harga - dariTabungan);
    st.v4.tujuan[id] = { hariDapat: hariSim(sim), harga: t.harga };
    var dekorasi = null, item = null;
    if (t.dekorasi && !st.v4.dekorasi[t.dekorasi]) {
      st.v4.dekorasi[t.dekorasi] = { hariDapat: hariSim(sim), terpasang: true };
      dekorasi = salin(DEKORASI.filter(function (d) { return d.id === t.dekorasi; })[0]);
    }
    if (t.item && !st.koleksi[t.item.id]) {
      st.koleksi[t.item.id] = { id: t.item.id, nama: t.item.nama, jumlah: 1,
        hariDapat: hariSim(sim), dari: 'tujuan:' + t.id };
      st.statistik.item = num(st.statistik.item, 0) + 1;
      item = salin(st.koleksi[t.item.id]);
    }
    var segar = segarkan(st, sim);
    return { ok: true, harga: t.harga, tujuan: salin(t), dekorasi: dekorasi,
      item: item, dekorasiBaru: segar.dekorasiBaru,
      pencapaianBaru: segar.pencapaianBaru,
      pesan: t.nama + ' dibeli seharga ' + rupiah(t.harga)
        + ' dari celengan. Ditabung pelan-pelan, dipakai lama.' };
  }
  function pencapaianList(state) {
    var st = stateDunia(state);
    return PENCAPAIAN.map(function (p) {
      var out = salin(p), punya = st.v4.pencapaian[p.id];
      out.diraih = !!punya;
      out.hariDapat = punya ? punya.hariDapat : 0;
      return out;
    });
  }

  /* ------------------------------------------------------------- pasang */
  W.V4 = true;
  W.LOKASI_V4 = LOKASI_V4;
  W.NPC_V4 = NPC_V4;
  W.KOLEKSI_V4 = KOLEKSI_V4;
  W.DEKORASI = DEKORASI;
  W.RESEP = RESEP;
  W.TUJUAN_BELI = TUJUAN_BELI;
  W.PENCAPAIAN = PENCAPAIAN;
  W.phaseKey = phaseKey;
  W.detailPhase = detailPhase;
  W.locationsFor = locationsFor;
  W.npcsAt = npcsAt;
  W.npcWhere = npcWhere;
  W.scheduleFor = scheduleFor;
  W.isOpen = isOpen;
  W.openInfo = openInfo;
  W.ambientLine = ambientLine;
  W.calendar = calendar;
  W.allInteractions = allInteractions;
  W.interactionStatus = interactionStatus;
  W.availableInteractions = availableInteractions;
  W.createWorldState = createWorldState;
  W.migrateWorldState = migrateWorldState;
  W.completeInteraction = completeInteraction;
  W.visit = visit;
  W.semesterUntuk = semesterUntuk;
  W.musimUntuk = musimUntuk;
  W.acaraHariIni = acaraHariIni;
  W.katalogKoleksi = katalogKoleksi;
  W.dekorasiList = dekorasiList;
  W.pasangDekorasi = pasangDekorasi;
  W.resepList = resepList;
  W.bukaResep = bukaResep;
  W.tujuanBeliList = tujuanBeliList;
  W.beliTujuan = beliTujuan;
  W.pencapaianList = pencapaianList;
  W.periksaPencapaian = periksaPencapaian;
})();
