'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — mini game V2.
 *
 * window.SelendangMiniGames = {
 *   types: [{id, nama, desc, ikon}],
 *   start(container, type, opts, done)
 * }
 * opts : {title, difficulty (1-3), easy, sim, onSfx}
 * done : dipanggil SEKALI dengan
 *        {type, score (0-100), combo, skipped, easy, effects, pesan}
 *
 * Empat belas jenis dengan mekanik yang sungguh berbeda. Semua bisa
 * dimainkan dengan sentuh, mouse, dan keyboard; Mode Mudah dan Lewati
 * selalu terlihat di kaki panel, jadi cerita tidak pernah terkunci.
 * Tanpa request eksternal: seluruh gambar digambar sendiri di canvas.
 * Semua timer dan listener permainan dibersihkan saat selesai, dilewati,
 * atau saat Mode Mudah diganti di tengah permainan.
 */
(function () {

  /* ================= katalog jenis ================= */
  var TYPES = [
    { id: 'ritme', nama: 'Irama Gambang', ikon: 'gambang',
      desc: 'Ketuk nada gambang yang jatuh di empat jalur, tepat di zona emas.',
      instruksi: 'Bilah gambang akan jatuh di empat jalur. Ketuk tombol jalurnya tepat saat bilah berada di zona emas — makin dekat garis tengah, makin bagus. Di keyboard gunakan D, F, J, dan K. Ketukan beruntun tanpa meleset menaikkan kombo.',
      kontrol: 'Sentuh tombol jalur, klik, atau tekan D F J K.' },
    { id: 'hafalan', nama: 'Hafalan Koreografi', ikon: 'hafalan',
      desc: 'Perhatikan urutan gerakan yang menyala, lalu ulangi dari ingatan.',
      instruksi: 'Kak Lia memperagakan urutan gerakan: ubin gerakan akan menyala satu per satu. Setelah selesai, ulangi urutan yang sama dari ingatan. Setiap ronde urutannya bertambah panjang. Boleh minta diperagakan lagi, tetapi nilainya sedikit berkurang.',
      kontrol: 'Sentuh atau klik ubin gerakan; keyboard bisa memakai Tab lalu Enter, atau angka 1-8.' },
    { id: 'selendang', nama: 'Lengkungan Selendang', ikon: 'selendang',
      desc: 'Kibaskan selendang tepat saat ujungnya melewati lengkungan emas.',
      instruksi: 'Ujung selendang berayun mengikuti lengkungan di atas kepala. Kibaskan tepat saat ujungnya berada di pita emas. Pita berpindah tempat setiap kibasan dan ayunannya makin cepat. Kibasan yang tepat beruntun menaikkan kombo.',
      kontrol: 'Sentuh gambar atau tombol Kibaskan, atau tekan Spasi.' },
    { id: 'langkah', nama: 'Pola Langkah Kaki', ikon: 'langkah',
      desc: 'Ikuti pola jejak kaki ke empat arah sebelum hitungan musik habis.',
      instruksi: 'Jejak kaki di lantai sanggar menunjukkan pola langkah satu frasa tarian. Injak arah yang menyala, satu demi satu, sebelum hitungan frasa habis. Langkah yang salah memutus kombo, tetapi frasanya tetap bisa diselesaikan.',
      kontrol: 'Tombol panah di layar, atau tombol panah dan WASD di keyboard.' },
    { id: 'pose', nama: 'Pose Seimbang', ikon: 'pose',
      desc: 'Tahan pose jinjit di dalam zona seimbang melawan goyangan badan.',
      instruksi: 'Mikayla berjinjit dengan selendang terentang. Badan selalu ingin oleng ke kiri atau kanan, dan zona seimbangnya perlahan bergeser. Tahan tombol sisi yang berlawanan untuk menahan titik berat tetap di dalam zona sampai hitungan selesai.',
      kontrol: 'Tahan tombol Kiri dan Kanan, atau tahan tombol panah kiri dan kanan.' },
    { id: 'ekspresi', nama: 'Aba-Aba Panggung', ikon: 'ekspresi',
      desc: 'Pilih ekspresi wajah yang diminta aba-aba sebelum lampu berpindah.',
      instruksi: 'Di panggung, wajah ikut bercerita. Baca aba-aba adegannya, lalu pilih ekspresi yang tepat sebelum waktunya habis. Aba-aba datang makin cepat, dan jawaban beruntun yang benar menaikkan kombo.',
      kontrol: 'Sentuh atau klik wajah, atau tekan angka 1-5.' },
    { id: 'formasi', nama: 'Formasi Panggung', ikon: 'formasi',
      desc: 'Pindahkan setiap penari ke tanda selendangnya di lantai panggung.',
      instruksi: 'Tanda berwarna di lantai panggung menunjukkan tempat setiap penari: warna tanda sama dengan warna selendangnya. Pilih seorang penari, lalu pilih petak tujuannya. Dua penari yang bertukar tempat akan saling menukar. Selesaikan dengan perpindahan sesedikit mungkin.',
      kontrol: 'Sentuh atau klik penari lalu petaknya; keyboard memakai Tab dan Enter.' },
    { id: 'pimpin', nama: 'Memimpin Kelompok 3', ikon: 'pimpin',
      desc: 'Ambil keputusan latihan berwaktu sambil membaca kebutuhan anggota.',
      instruksi: 'Sebagai Ketua Kelompok 3 dan asisten pelatih, Mikayla menghadapi situasi nyata di sanggar. Setiap anak membawa kebutuhannya sendiri, dan latihan tidak bisa menunggu lama. Pilih tindakan sebelum waktunya habis; semangat, fokus, tenaga, dan kekompakan kelompok ikut berubah.',
      kontrol: 'Sentuh atau klik pilihan, atau tekan angka 1-3.' },
    { id: 'jadwal', nama: 'Menyusun Hari', ikon: 'jadwal',
      desc: 'Susun blok kegiatan satu hari tanpa bentrok, dengan makan dan istirahat.',
      instruksi: 'Satu hari hanya punya delapan blok waktu, dan semuanya penting: sekolah, makan, latihan, PR, keluarga, dan istirahat. Pilih kartu kegiatan, lalu pilih blok waktunya. Perhatikan catatan tiap kegiatan — hari yang baik tidak menumpuk yang berat-berat dan tidak melupakan makan.',
      kontrol: 'Sentuh atau klik kartu lalu blok waktu; keyboard memakai Tab dan Enter.' },
    { id: 'belajar', nama: 'Pasangan Pelajaran', ikon: 'belajar',
      desc: 'Pasangkan istilah pelajaran sekolah dengan artinya.',
      instruksi: 'Kartu istilah dan kartu arti tercampur di meja belajar. Pilih satu kartu, lalu cari pasangannya. Pasangan yang benar tetap terbuka; yang keliru tertutup lagi dan memutus kombo. Selesaikan semua pasangan dengan kekeliruan sesedikit mungkin.',
      kontrol: 'Sentuh atau klik kartu; keyboard memakai Tab dan Enter.' },
    { id: 'kostum', nama: 'Perlengkapan Panggung', ikon: 'kostum',
      desc: 'Temukan perlengkapan tari di ruang ganti, lalu urutkan persiapannya.',
      instruksi: 'Ruang ganti penuh barang. Pertama temukan semua perlengkapan panggung yang ada di daftar. Sesudah terkumpul, urutkan persiapannya dari yang paling dulu dipakai sampai yang terakhir dipegang sebelum naik panggung.',
      kontrol: 'Sentuh atau klik barang; keyboard memakai Tab dan Enter.' },
    { id: 'jajan', nama: 'Uang Saku di Warung', ikon: 'jajan',
      desc: 'Belanjakan uang saku supaya kenyang dan cukup minum sebelum latihan.',
      instruksi: 'Sebelum latihan sore, Mikayla mampir ke warung dengan uang saku terbatas. Pilih makanan dan minuman supaya perut kenyang dan badan cukup minum, tanpa melewati uang saku. Makanan rumah selalu ada kalau uangnya habis, jadi tidak ada pilihan yang menghukum — ini soal merencanakan.',
      kontrol: 'Sentuh atau klik barang untuk memilih dan membatalkan; keyboard memakai Tab dan Enter.' },
    { id: 'perjalanan', nama: 'Jalan ke Sanggar', ikon: 'perjalanan',
      desc: 'Pilih rute melintasi Jakarta dan hindari ruas yang sedang macet.',
      instruksi: 'Dari rumah ke sanggar ada banyak jalan, tetapi Jakarta sore hari tidak pernah bisa ditebak. Pilih persimpangan berikutnya satu demi satu; angka di tiap ruas adalah perkiraan menitnya, dan kemacetan bisa berpindah setelah kamu berjalan. Sampailah sebelum latihan mulai.',
      kontrol: 'Sentuh atau klik persimpangan yang menyala; keyboard memakai Tab dan Enter.' },
    { id: 'pemulihan', nama: 'Napas dan Pulih', ikon: 'pemulihan',
      desc: 'Ikuti ritme napas dan gerakan lembut, dan berhenti begitu nyeri muncul.',
      instruksi: 'Pemulihan bukan latihan yang diperlambat. Tahan tombol saat lingkaran membesar untuk menarik napas, lepaskan saat lingkaran mengecil untuk mengembuskannya. Kalau nyeri muncul, segera tekan Berhenti dan Istirahat — berhenti tepat waktu justru bagian terpenting dari pulih.',
      kontrol: 'Tahan dan lepaskan tombol Napas, atau tahan Spasi. Tombol B untuk berhenti.' }
  ];
  var INFO = {};
  TYPES.forEach(function (t) { INFO[t.id] = t; });

  /* Akibat wajar tiap jenis. Nilai positif diskalakan menurut skor,
     biaya tenaga tetap. Kunci hanya yang diizinkan SPEC. */
  var EFFECTS = {
    ritme:      { fokus: 3, motivasi: 2, stamina: -3 },
    hafalan:    { fokus: 4, pelatih: 2, motivasi: 2, stamina: -3 },
    selendang:  { fisik: 2, fokus: 3, motivasi: 2, stamina: -3 },
    langkah:    { fisik: 3, fokus: 2, stamina: -4 },
    pose:       { fisik: 3, fokus: 3, stamina: -3, stres: -2 },
    ekspresi:   { mental: 2, fokus: 3, motivasi: 2, stamina: -2 },
    formasi:    { kelompok: 3, pelatih: 2, fokus: 2, stamina: -2 },
    pimpin:     { kelompok: 4, pelatih: 2, mental: 2, stamina: -3, stres: 1 },
    jadwal:     { mental: 3, fokus: 2, stres: -3, ibu: 2 },
    belajar:    { fokus: 4, mental: 2, stamina: -2 },
    kostum:     { fokus: 2, motivasi: 2, pelatih: 1, stamina: -1 },
    jajan:      { kenyang: 6, hidrasi: 5, mood: 3, stamina: 2 },
    perjalanan: { fokus: 2, motivasi: 1, stamina: -2, stres: -1 },
    pemulihan:  { fisik: 3, mental: 3, stres: -5, stamina: 4, mood: 3 }
  };

  /* ================= util ================= */
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function tombol(cls, text, label) {
    var b = el('button', cls, text);
    b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    return b;
  }
  function rupiah(n) { return 'Rp' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* ================= gambar pixel art sendiri ================= */
  var C = {
    marun: '#6e2418', merah: '#a33b2a', merahMuda: '#c45236', emas: '#e0a11c',
    emasTua: '#9a6a08', krem: '#fff3d6', hijau: '#1f5c4d', hijauMuda: '#2d7a63',
    kulit: '#c98a5e', kulitTua: '#a96f47', rambut: '#2b1a12', kayu: '#8a5a33',
    kayuTua: '#5e3b20', biru: '#3d6e8a', ungu: '#6b4470', merahMuda2: '#d97b5f'
  };
  function px(ctx, x, y, w, h, warna) { ctx.fillStyle = warna; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }

  /* Penari pixel art orisinal: sanggul + kembang goyang, kebaya, kain,
     selendang melengkung. cx = tengah badan, kaki = garis lantai, u = ukuran piksel. */
  function gambarPenari(ctx, cx, kaki, u, o) {
    o = o || {};
    var kebaya = o.kebaya || C.merah;
    var kain = o.kain || C.hijau;
    var selendang = o.selendang || C.emas;
    ctx.save();
    ctx.translate(cx, kaki);
    if (o.miring) ctx.rotate(o.miring);
    function r(x, y, w, h, warna) { px(ctx, x * u, y * u, w * u, h * u, warna); }
    /* bayangan */
    if (!o.tanpaBayangan) { ctx.fillStyle = 'rgba(46,26,18,.25)'; ctx.beginPath(); ctx.ellipse(0, u * .4, u * 7, u * 1.2, 0, 0, 7); ctx.fill(); }
    /* selendang di belakang badan: lengkungan dari tangan kiri ke kanan */
    var angkat = o.angkat == null ? 1 : o.angkat;
    for (var i = 0; i <= 24; i++) {
      var t = i / 24;
      var sx = -13 + t * 26;
      var sy = -19 - Math.sin(t * Math.PI) * (4 + angkat * 5) + (o.ayun || 0) * Math.sin(t * Math.PI * 2);
      r(sx, sy, 1.6, 2.2, i % 4 === 0 ? C.emasTua : selendang);
    }
    /* kaki */
    r(-3.4, -1.2, 3.4, 1.2, C.kulitTua); r(1.2, -1.2, 3.8, 1.2, C.kulitTua);
    /* kain batik: melebar ke bawah, motif titik emas */
    for (var y = 0; y < 12; y++) {
      var lebar = 6.4 + y * .34;
      r(-lebar / 2, -13.4 + y, lebar, 1.05, kain);
    }
    r(-5.1, -2.6, 10.2, 1.1, C.emasTua);
    for (var m = 0; m < 14; m++) {
      var my = -12.4 + (m % 5) * 2.1, mx = -3.6 + Math.floor(m / 5) * 3.2 + (m % 2) * 1.2;
      r(mx, my, .9, .9, 'rgba(224,161,28,.85)');
    }
    r(-.5, -13.4, 1, 11.6, 'rgba(0,0,0,.18)');
    /* kebaya + pinggiran emas */
    r(-3.4, -20.4, 6.8, 7.2, kebaya);
    r(-3.4, -20.4, 6.8, .9, C.emas);
    r(-.45, -20.4, .9, 7.2, C.emas);
    r(-3.4, -14.2, 6.8, 1, C.marun);
    r(-1.1, -20.4, 2.2, 1.6, C.kulit);
    /* lengan: kiri terangkat, kanan terentang (tangga piksel) */
    var a;
    for (a = 0; a < 7; a++) r(-4 - a * 1.25, -19.6 - a * .55, 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    for (a = 0; a < 7; a++) r(3 + a * 1.25, -19.2 + a * .28, 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    r(-13.4, -24.2, 1.8, 1.8, C.kulit); r(11.8, -18, 1.8, 1.8, C.kulit);
    /* leher, wajah, rambut, sanggul, kembang goyang */
    r(-1, -21.8, 2, 1.6, C.kulitTua);
    r(-2.5, -26.6, 5, 5.2, C.kulit);
    r(-2.5, -27.4, 5, 1.8, C.rambut);
    r(-2.9, -26.6, .9, 3.4, C.rambut); r(2, -26.6, .9, 3.4, C.rambut);
    r(-1.9, -29.6, 3.8, 2.4, C.rambut);
    [-3.4, -1.2, 1, 3.2].forEach(function (gx, i) {
      r(gx, -31.4 - (i % 2), .5, 2.2, C.emasTua);
      r(gx - .55, -32.4 - (i % 2), 1.6, 1.6, C.emas);
    });
    r(-1.7, -24.3, .9, .9, C.rambut); r(.9, -24.3, .9, .9, C.rambut);
    r(-1.8, -25.2, 1.2, .45, C.rambut); r(.7, -25.2, 1.2, .45, C.rambut);
    r(-.8, -22.5, 1.7, .6, '#8a3b2c');
    r(-2.3, -23.2, 1, .7, 'rgba(217,123,95,.7)'); r(1.4, -23.2, 1, .7, 'rgba(217,123,95,.7)');
    ctx.restore();
  }

  /* Wajah panggung untuk game ekspresi. */
  function gambarWajah(canvas, expr) {
    var ctx = canvas.getContext('2d'); var u = 3;
    function r(x, y, w, h, warna) { px(ctx, x * u, y * u, w * u, h * u, warna); }
    /* sanggul + kembang goyang */
    r(8, 2.4, 8, 3.4, C.rambut);
    [5.5, 9, 12.5, 16].forEach(function (gx, i) {
      r(gx, 1.6, .5, 2.4, C.emasTua); r(gx - .7, .2 + (i % 2) * .6, 1.9, 1.9, C.emas);
    });
    /* rambut dan wajah */
    r(5.4, 4.6, 13.2, 5, C.rambut);
    r(6.4, 7, 11.2, 10.6, C.kulit);
    r(5.4, 7, 1.6, 8.4, C.rambut); r(17, 7, 1.6, 8.4, C.rambut);
    r(8.4, 17.6, 7.2, 1.4, C.kulit);
    /* bahu kebaya */
    r(3.4, 19.6, 17.2, 4.4, C.merah); r(3.4, 19.6, 17.2, .9, C.emas); r(10.4, 18.6, 3.2, 2, C.kulitTua);
    r(7.2, 13.4, 1.8, 1.1, 'rgba(217,123,95,.75)'); r(15, 13.4, 1.8, 1.1, 'rgba(217,123,95,.75)');
    var mata = C.rambut;
    function alis(kiriY, kananY, miring) {
      for (var i = 0; i < 4; i++) {
        r(7.6 + i * .8, kiriY + (miring || 0) * i * .32, .9, .7, mata);
        r(15.6 - i * .8, kananY + (miring || 0) * i * .32, .9, .7, mata);
      }
    }
    function mataBulat(besar) {
      var h = besar ? 2 : 1.4;
      r(8.4, 10.6, 1.7, h, mata); r(14, 10.6, 1.7, h, mata);
      r(8.8, 10.8, .6, .6, '#fff6e1'); r(14.4, 10.8, .6, .6, '#fff6e1');
    }
    if (expr === 'senang') {
      alis(9.2, 9.2, -0.4); mataBulat(false);
      r(9.2, 14.6, 5.6, .8, '#8a3b2c'); r(9.9, 15.4, 4.2, .9, '#a34a38'); r(10.4, 14.7, 3.2, .7, '#fff6e1');
    } else if (expr === 'tenang') {
      alis(9.6, 9.6, 0);
      r(8.2, 11.4, 2.2, .7, mata); r(13.7, 11.4, 2.2, .7, mata); /* mata teduh */
      r(10.2, 15, 3.6, .7, '#8a3b2c');
    } else if (expr === 'tekad') {
      alis(8.8, 8.8, 1); mataBulat(false);
      r(10, 15.2, 4, .8, '#7c3325');
    } else if (expr === 'haru') {
      alis(10, 10, -1); mataBulat(true);
      r(8.2, 12.8, .7, 1.6, 'rgba(120,170,200,.9)'); r(15.2, 12.8, .7, 1.6, 'rgba(120,170,200,.9)');
      r(10.8, 15, 2.4, 1.2, '#8a3b2c');
    } else { /* terkejut */
      alis(8.4, 8.4, -0.3); mataBulat(true);
      r(10.6, 14.6, 2.8, 2.4, '#6e2a1e'); r(11.2, 15.8, 1.6, .8, '#c46a5a');
    }
    r(11.7, 12.2, .7, 1.4, C.kulitTua); /* hidung */
  }

  /* Ikon barang kecil, digambar sendiri (mangkuk, botol, kain, dan lain-lain). */
  function gambarIkon(canvas, jenis, warna) {
    var ctx = canvas.getContext('2d'); var u = canvas.width / 20;
    function r(x, y, w, h, c) { px(ctx, x * u, y * u, w * u, h * u, c); }
    warna = warna || C.merah;
    if (jenis === 'mangkuk') {
      r(4, 6, 12, 1.6, '#f3d9a0'); r(6, 4.4, 3, 1.8, C.hijauMuda); r(11, 4.6, 3.4, 1.6, C.merahMuda2);
      r(3, 7.6, 14, 2, warna); r(4.4, 9.6, 11.2, 2.4, warna); r(6.4, 12, 7.2, 2, C.marun); r(7.4, 14, 5.2, 1.2, C.marun);
      r(13.4, 1.6, 1, 6, C.kayu); r(15.4, 2.2, 1, 5.4, C.kayu);
    } else if (jenis === 'botol') {
      r(8.4, 1.4, 3.2, 1.8, C.merah); r(8.8, 3.2, 2.4, 2, '#bcd8e2');
      r(6.6, 5.2, 6.8, 12.4, warna); r(6.6, 9, 6.8, 3.4, C.krem); r(7.6, 6, 1.4, 10.6, 'rgba(255,255,255,.45)');
    } else if (jenis === 'buah') {
      r(9.6, 2.4, 1, 3, C.kayuTua); r(10.6, 2, 4, 2, C.hijauMuda);
      r(5.4, 6, 9.2, 2, warna); r(4.4, 8, 11.2, 5.4, warna); r(6, 13.4, 8, 3, warna);
      r(6.4, 8, 2, 4, 'rgba(255,255,255,.4)');
    } else if (jenis === 'roti') {
      r(4, 7, 12, 3, '#d99a4e'); r(3, 10, 14, 5, '#c9853c'); r(4, 15, 12, 1.6, '#a96a2c');
      [6, 9.4, 12.8].forEach(function (x) { r(x, 8.4, 1, 3.4, '#f3d9a0'); });
    } else if (jenis === 'bungkusan') {
      r(4, 8, 12, 8.4, '#7fae6d'); r(4, 8, 12, 1.6, C.hijau); r(9.2, 4.6, 1.6, 11.8, C.kayu);
      r(6.4, 3.4, 7.2, 2.2, '#7fae6d'); r(4, 11.6, 12, 1, 'rgba(0,0,0,.15)');
    } else if (jenis === 'gelas') {
      r(5.4, 4.4, 9.2, 1.6, '#bcd8e2'); r(6, 6, 8, 10.6, warna); r(6, 6, 8, 2.2, 'rgba(255,255,255,.55)');
      r(12.4, 1.2, 1.2, 7, C.merahMuda);
    } else if (jenis === 'kain') {
      r(3.4, 4.4, 13.2, 11.4, warna);
      for (var i = 0; i < 12; i++) r(4.8 + (i % 4) * 3, 6 + Math.floor(i / 4) * 3.2, 1.3, 1.3, C.emas);
      r(3.4, 4.4, 13.2, 1.4, C.emasTua); r(3.4, 14.4, 13.2, 1.4, C.emasTua);
    } else if (jenis === 'selendang') {
      for (var s = 0; s <= 16; s++) {
        var t = s / 16;
        r(1.6 + t * 16, 13 - Math.sin(t * Math.PI) * 8.4, 1.6, 2.6, s % 4 === 0 ? C.emasTua : warna);
      }
    } else if (jenis === 'hiasan') {
      r(5, 13, 10, 3.4, C.rambut);
      [4.4, 8, 11.6, 15].forEach(function (x, i) {
        r(x + .8, 6, .6, 7, C.emasTua); r(x, 3.4 + (i % 2), 2.4, 2.4, C.emas); r(x + .7, 4.1 + (i % 2), 1, 1, C.merah);
      });
    } else if (jenis === 'buku') {
      r(4, 3.4, 12, 13.4, warna); r(5.6, 5, 9, 10.2, C.krem); r(9.6, 3.4, 1, 13.4, C.marun);
      [7, 9.4, 11.8].forEach(function (y) { r(6.6, y, 2.4, .8, '#b39a72'); r(11.4, y, 2.4, .8, '#b39a72'); });
    } else if (jenis === 'kipas') {
      for (var k = 0; k < 7; k++) {
        var sudut = Math.PI * (0.12 + k * 0.125);
        for (var d = 2; d < 11; d += 1.4) r(10 - Math.cos(sudut) * d - .8, 17 - Math.sin(sudut) * d - .8, 1.8, 1.8, k % 2 ? warna : C.emas);
      }
      r(9.2, 15.4, 1.8, 3.4, C.kayuTua);
    } else if (jenis === 'payung') {
      r(2.4, 8.4, 15.2, 1.8, warna); r(4.4, 5.8, 11.2, 2.6, warna); r(7.4, 3.6, 5.2, 2.2, warna);
      r(9.6, 1.6, .8, 14.4, C.kayuTua); r(9.6, 16, 3.4, 1.2, C.kayuTua);
    } else if (jenis === 'tas') {
      r(4, 6.4, 12, 10.4, warna); r(7, 3, 6, 1.4, C.kayuTua); r(7, 3, 1.2, 3.6, C.kayuTua); r(11.8, 3, 1.2, 3.6, C.kayuTua);
      r(4, 10.4, 12, 1.4, C.emas); r(8.8, 9.6, 2.4, 3, C.emasTua);
    } else if (jenis === 'bola') {
      r(5.4, 3.4, 9.2, 2, warna); r(3.8, 5.4, 12.4, 8, warna); r(5.4, 13.4, 9.2, 2.6, warna);
      r(9.2, 3.4, 1.6, 12.6, C.krem); r(3.8, 8.6, 12.4, 1.6, C.krem);
    } else if (jenis === 'topi') {
      r(6.4, 5.4, 7.2, 5, warna); r(2.4, 10.4, 15.2, 1.8, warna); r(6.4, 8.8, 7.2, 1.6, C.marun);
    } else if (jenis === 'sisir') {
      r(3.4, 5, 13.2, 2.4, warna);
      for (var g = 0; g < 8; g++) r(4 + g * 1.7, 7.4, .9, 6.4, warna);
    } else if (jenis === 'sepatu') {
      r(3, 12.4, 13.4, 2.4, C.kayuTua); r(3, 8.4, 4.4, 4, warna); r(7.4, 10, 6, 2.4, warna); r(12.6, 11, 3.8, 1.4, warna);
    } else { /* kotak umum */
      r(4, 6, 12, 10, warna); r(3.2, 4.4, 13.6, 2.2, C.kayuTua); r(9.2, 4.4, 1.6, 11.6, C.emas);
    }
  }
  function ikonCanvas(jenis, warna, ukuran) {
    var c = document.createElement('canvas');
    c.width = 60; c.height = 60;
    c.style.width = (ukuran || 46) + 'px';
    c.setAttribute('aria-hidden', 'true');
    gambarIkon(c, jenis, warna);
    return c;
  }

  /* Spanduk sanggar: langit sore, atap rumah Betawi dengan gigi balang,
     lantai kayu, penari, dan motif jenis permainannya. */
  function gambarSpanduk(canvas, type) {
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var langit = ['#f7c873', '#f9d38a', '#fbdfa4', '#fce8bd'];
    langit.forEach(function (c, i) { px(ctx, 0, i * 18, W, 18, c); });
    /* matahari piksel */
    px(ctx, 404, 12, 34, 34, '#f0a832'); px(ctx, 410, 6, 22, 46, '#f0a832'); px(ctx, 412, 16, 18, 18, '#f7c873');
    /* atap + gigi balang */
    for (var i = 0; i < 10; i++) px(ctx, 18 + i * 7, 8 + i * 2.4, W - 36 - i * 14, 3, i % 2 ? '#7a4a2c' : '#8a5a33');
    px(ctx, 10, 32, W - 20, 6, C.kayuTua);
    for (var g = 0; g < W - 24; g += 14) {
      ctx.fillStyle = C.emas; ctx.beginPath();
      ctx.moveTo(14 + g, 38); ctx.lineTo(21 + g, 47); ctx.lineTo(28 + g, 38); ctx.closePath(); ctx.fill();
    }
    /* dinding dan lantai */
    px(ctx, 0, 47, W, 40, '#e9cfa0');
    for (var p = 0; p < W; p += 34) px(ctx, p, 47, 3, 40, 'rgba(138,90,51,.35)');
    px(ctx, 0, 87, W, H - 87, '#a97c48');
    for (var l = 0; l < W; l += 46) px(ctx, l, 87, 3, H - 87, '#8a6335');
    px(ctx, 0, 87, W, 3, '#c49a63');
    /* jendela hijau khas Betawi */
    [318, 392].forEach(function (x) {
      px(ctx, x, 52, 40, 34, C.hijau); px(ctx, x + 4, 56, 32, 26, '#7fa8a0');
      px(ctx, x + 18, 56, 4, 26, C.hijau); px(ctx, x + 4, 67, 32, 4, C.hijau);
    });
    gambarPenari(ctx, 92, 116, 2.55, {});
    if (type === 'formasi' || type === 'pimpin') {
      gambarPenari(ctx, 196, 116, 2.1, { kebaya: C.hijau, kain: C.merah, selendang: C.krem });
      gambarPenari(ctx, 268, 116, 2.1, { kebaya: C.ungu, kain: C.kayu, selendang: C.emas });
    }
    /* motif permainan */
    var mx = 236, my = 92;
    if (type === 'ritme') {
      for (var b = 0; b < 8; b++) px(ctx, mx - 70 + b * 19, my - 26 + (b % 3) * 3, 15, 34, b % 2 ? C.kayu : '#b9834c');
      px(ctx, mx - 78, my + 10, 162, 7, C.kayuTua);
    } else if (type === 'jadwal' || type === 'perjalanan') {
      ctx.fillStyle = C.krem; ctx.beginPath(); ctx.arc(mx, my - 14, 30, 0, 7); ctx.fill();
      ctx.strokeStyle = C.marun; ctx.lineWidth = 5; ctx.stroke();
      ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.beginPath();
      ctx.moveTo(mx, my - 14); ctx.lineTo(mx + 16, my - 26); ctx.moveTo(mx, my - 14); ctx.lineTo(mx - 6, my - 34); ctx.stroke();
    } else if (type === 'belajar') {
      var bc = document.createElement('canvas'); bc.width = 60; bc.height = 60; gambarIkon(bc, 'buku', C.hijau);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(bc, mx - 38, my - 52, 76, 76);
    } else if (type === 'jajan') {
      px(ctx, mx - 62, my - 44, 124, 10, C.merah);
      for (var t = 0; t < 8; t++) px(ctx, mx - 62 + t * 16, my - 44, 8, 10, C.krem);
      px(ctx, mx - 56, my - 34, 6, 52, C.kayuTua); px(ctx, mx + 50, my - 34, 6, 52, C.kayuTua);
      px(ctx, mx - 60, my + 2, 120, 8, C.kayu);
      ['mangkuk', 'buah', 'botol'].forEach(function (j, i) {
        var c2 = document.createElement('canvas'); c2.width = 60; c2.height = 60;
        gambarIkon(c2, j, [C.hijau, C.merahMuda, C.biru][i]);
        ctx.imageSmoothingEnabled = false; ctx.drawImage(c2, mx - 52 + i * 38, my - 32, 36, 36);
      });
    } else if (type === 'pemulihan') {
      for (var d = 0; d < 3; d++) {
        ctx.strokeStyle = ['rgba(45,122,99,.9)', 'rgba(45,122,99,.55)', 'rgba(45,122,99,.3)'][d];
        ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(mx, my - 16, 14 + d * 13, 0, 7); ctx.stroke();
      }
    } else if (type === 'langkah' || type === 'hafalan' || type === 'ekspresi' || type === 'kostum' || type === 'selendang' || type === 'pose') {
      for (var s = 0; s <= 26; s++) {
        var tt = s / 26;
        px(ctx, mx - 78 + tt * 156, my + 6 - Math.sin(tt * Math.PI) * 58, 8, 11, s % 4 === 0 ? C.emasTua : C.emas);
      }
    }
  }

  /* ================= rangka sesi ================= */
  function effectsFor(type, score) {
    var dasar = EFFECTS[type] || {};
    var faktor = score >= 85 ? 1 : score >= 65 ? .8 : score >= 40 ? .55 : .3;
    var out = {};
    Object.keys(dasar).forEach(function (k) {
      var v = dasar[k];
      /* stres turun adalah kabar baik, jadi ikut diskalakan seperti nilai positif */
      var baik = k === 'stres' ? v < 0 : v > 0;
      out[k] = baik ? (v > 0 ? Math.max(1, Math.round(v * faktor)) : Math.min(-1, Math.round(v * faktor))) : v;
    });
    return out;
  }

  function start(container, type, opts, done) {
    if (!container) return null;
    opts = opts || {};
    if (!INFO[type]) type = 'ritme';
    var info = INFO[type];
    var s = {
      type: type,
      diff: clamp(parseInt(opts.difficulty, 10) || 1, 1, 3),
      easy: !!opts.easy,
      sim: opts.sim || null,
      state: 'intro',          /* intro | main | hasil | selesai */
      timers: [], intervals: [], listeners: [],
      selesaiDipanggil: false
    };
    s.sfx = function (nama) {
      try {
        if (typeof opts.onSfx === 'function') opts.onSfx(nama);
        else if (window.SelendangAudio && window.SelendangAudio.sfx) window.SelendangAudio.sfx(nama);
      } catch (e) { /* suara tidak boleh menggagalkan permainan */ }
    };
    s.note = function (d, v) {
      try { if (window.SelendangAudio && window.SelendangAudio.note) window.SelendangAudio.note(d, v); } catch (e) {}
    };
    s.later = function (fn, ms) { var id = setTimeout(fn, ms); s.timers.push(id); return id; };
    s.every = function (fn, ms) { var id = setInterval(fn, ms); s.intervals.push(id); return id; };
    s.hentikan = function (id) { clearInterval(id); clearTimeout(id); };
    s.on = function (target, ev, fn, o) {
      target.addEventListener(ev, fn, o);
      s.listeners.push([target, ev, fn, o]);
    };
    s.keys = function (fn) { s.on(document, 'keydown', fn); };
    s.bersihkan = function () {
      s.timers.forEach(clearTimeout); s.timers = [];
      s.intervals.forEach(clearInterval); s.intervals = [];
      s.listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
      s.listeners = [];
    };

    container.innerHTML = '';
    var root = el('section', 'smg');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Mini game ' + info.nama);
    var head = el('div', 'smg-head');
    head.appendChild(el('div', 'smg-kicker', info.nama + ' · Tingkat ' + s.diff));
    head.appendChild(el('h2', 'smg-title', opts.title || info.nama));
    var spanduk = document.createElement('canvas');
    spanduk.className = 'smg-banner'; spanduk.width = 480; spanduk.height = 120;
    spanduk.setAttribute('aria-hidden', 'true');
    gambarSpanduk(spanduk, type);
    var body = el('div', 'smg-body');
    var foot = el('div', 'smg-foot');
    root.appendChild(head); root.appendChild(spanduk); root.appendChild(body); root.appendChild(foot);
    container.appendChild(root);
    s.root = root; s.body = body;

    /* Kaki panel tidak pernah diganti: Mode Mudah dan Lewati selalu terlihat. */
    var easyBtn = tombol('smg-btn smg-easy', 'Mode Mudah', 'Mode Mudah: tempo lebih pelan dan target lebih longgar');
    easyBtn.setAttribute('aria-pressed', s.easy ? 'true' : 'false');
    var catatan = el('span', 'smg-foot-note', 'Cerita tidak pernah terkunci mini game.');
    var skipBtn = tombol('smg-btn ghost', 'Lewati', 'Lewati mini game ini tanpa hukuman');
    foot.appendChild(easyBtn); foot.appendChild(catatan);
    foot.appendChild(el('span', 'smg-spacer')); foot.appendChild(skipBtn);

    function akhiri(hasil) {
      if (s.selesaiDipanggil) return;
      s.selesaiDipanggil = true; s.state = 'selesai';
      s.bersihkan();
      root.remove();
      if (typeof done === 'function') done(hasil);
    }
    s.lewati = function () {
      s.sfx('klik');
      akhiri({ type: type, score: 0, combo: 0, skipped: true, easy: s.easy,
               effects: {}, pesan: 'Mini game dilewati. Cerita tetap berjalan.' });
    };
    skipBtn.addEventListener('click', s.lewati);
    easyBtn.addEventListener('click', function () {
      if (s.state === 'hasil' || s.state === 'selesai') return;
      s.easy = !s.easy;
      easyBtn.setAttribute('aria-pressed', s.easy ? 'true' : 'false');
      s.sfx('klik');
      if (s.state === 'main') { s.bersihkan(); mainkan(); }  /* mulai ulang dengan aturan baru */
      else intro();
    });

    /* HUD + baris status yang dipakai semua jenis. */
    s.kerangka = function (chips) {
      body.innerHTML = '';
      var hud = el('div', 'smg-hud'); var refs = {};
      (chips || []).forEach(function (c) {
        var chip = el('span', 'smg-chip' + (c[2] ? ' ' + c[2] : ''));
        chip.appendChild(document.createTextNode(c[1] + ' '));
        var b = el('b', null, '—'); chip.appendChild(b);
        hud.appendChild(chip); refs[c[0]] = { chip: chip, nilai: b };
      });
      var status = el('p', 'smg-status');
      status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
      if (chips && chips.length) body.appendChild(hud);
      body.appendChild(status);
      s.status = function (teks, cls) { status.textContent = teks; status.className = 'smg-status' + (cls ? ' ' + cls : ''); };
      s.chip = function (k, v) { if (refs[k]) refs[k].nilai.textContent = v; };
      s.chipEl = function (k) { return refs[k] && refs[k].chip; };
      return status;
    };

    s.hasil = function (score, combo, pesan) {
      if (s.state !== 'main') return;
      s.state = 'hasil';
      s.bersihkan();
      score = clamp(Math.round(score || 0), 0, 100);
      combo = Math.max(0, Math.round(combo || 0));
      easyBtn.disabled = true;
      if (score >= 65) s.sfx('lonceng');
      var label = score >= 88 ? 'Lengkungan yang indah'
        : score >= 70 ? 'Bagus — terus berlatih'
        : score >= 45 ? 'Cukup, masih bisa diasah'
        : 'Hari yang berat, dan itu tidak apa-apa';
      body.innerHTML = '';
      var kotak = el('div', 'smg-hasil');
      kotak.appendChild(el('div', 'smg-label', 'Nilai ' + info.nama));
      var angka = el('div', 'smg-angka', String(score));
      angka.setAttribute('aria-label', 'Nilai ' + score + ' dari 100');
      kotak.appendChild(angka);
      var bintang = el('div', 'smg-bintang'); bintang.setAttribute('aria-hidden', 'true');
      [40, 65, 88].forEach(function (ambang) {
        bintang.appendChild(el('i', score >= ambang ? 'nyala' : ''));
      });
      kotak.appendChild(bintang);
      var st = el('p', 'smg-status' + (score >= 65 ? ' bagus' : ''), label);
      st.setAttribute('role', 'status');
      kotak.appendChild(st);
      body.appendChild(kotak);
      if (combo >= 3) {
        var hud = el('div', 'smg-hud');
        var chip = el('span', 'smg-chip emas');
        chip.appendChild(document.createTextNode('Kombo terpanjang '));
        chip.appendChild(el('b', null, String(combo)));
        hud.appendChild(chip); body.appendChild(hud);
      }
      var p = el('p', 'smg-instruksi', pesan || '');
      p.style.textAlign = 'center';
      body.appendChild(p);
      var ok = tombol('smg-btn primary lebar', 'Selesai');
      ok.addEventListener('click', function () {
        s.sfx('klik');
        akhiri({ type: type, score: score, combo: combo, skipped: false, easy: s.easy,
                 effects: effectsFor(type, score), pesan: pesan || label });
      });
      body.appendChild(ok);
      ok.focus();
    };

    function intro() {
      s.state = 'intro';
      body.innerHTML = '';
      body.appendChild(el('p', 'smg-instruksi', info.instruksi));
      var kartu = el('div', 'smg-card');
      var a = el('p', null);
      a.appendChild(el('strong', null, 'Cara bermain: '));
      a.appendChild(document.createTextNode(info.kontrol));
      kartu.appendChild(a);
      var b = el('p', 'smg-kecil', s.easy
        ? 'Mode Mudah aktif: tempo lebih pelan, target lebih longgar, dan ada bantuan tambahan. Ceritanya tetap sama.'
        : 'Terasa terlalu cepat atau sulit? Nyalakan Mode Mudah di bawah, kapan saja. Atau tekan Lewati — cerita tetap lanjut tanpa hukuman.');
      b.style.marginTop = '6px';
      kartu.appendChild(b);
      body.appendChild(kartu);
      var mulai = tombol('smg-btn primary lebar', 'Mulai');
      mulai.addEventListener('click', function () { s.sfx('pilihan'); mainkan(); });
      body.appendChild(mulai);
      mulai.focus();
    }
    function mainkan() {
      s.state = 'main';
      root.scrollTop = 0;
      GAMES[type](s);
    }
    intro();
    return { skip: s.lewati, cleanup: function () { s.bersihkan(); root.remove(); } };
  }

  var GAMES = {};

  /* ================= 1. RITME — empat jalur gambang ================= */
  GAMES.ritme = function (s) {
    var jumlah = (s.easy ? 13 : 16) + s.diff * 4;
    var jeda = s.easy ? 1000 : 920 - s.diff * 120;
    var jatuhMs = s.easy ? 3000 : 2750 - s.diff * 350;
    var jendela = s.easy ? 380 : 270 - s.diff * 30;
    var TUTS = ['d', 'f', 'j', 'k'];
    var WARNA = [C.merah, C.hijauMuda, C.emas, C.ungu];
    var NADA = [2, 4, 5, 7];

    s.kerangka([['skor', 'Nilai'], ['kombo', 'Kombo', 'emas'], ['sisa', 'Nada']]);
    var papan = el('div', 'smg-lanes'); papan.setAttribute('aria-hidden', 'true');
    papan.appendChild(el('div', 'smg-zona-ketuk'));
    s.body.appendChild(papan);
    var baris = el('div', 'smg-ketuk');
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'smg-kecil', 'Ketuk saat bilah di zona emas. Keyboard: D, F, J, K.'));

    /* Melodi kecil yang berjalan selangkah-selangkah, bukan acak membabi buta.
       Tingkat 3 menyelipkan nada sinkop di sela hitungan. */
    var nada = [], jalur = 1;
    for (var i = 0; i < jumlah; i++) {
      jalur = clamp(jalur + [-1, 0, 1, 1, -1, 2, -2][Math.floor(Math.random() * 7)], 0, 3);
      nada.push({ jalur: jalur, at: 1500 + i * jeda + (s.diff === 3 && !s.easy && i % 8 === 6 ? jeda * .5 : 0),
                  state: 'tunggu', node: null });
    }
    var beres = 0, poin = 0, kombo = 0, komboMaks = 0, sempurna = 0, kosong = 0;
    var t0 = performance.now();
    function kini() { return performance.now() - t0; }
    function hud() {
      s.chip('skor', beres ? Math.round(poin / beres) : '—');
      s.chip('kombo', kombo);
      s.chip('sisa', beres + '/' + nada.length);
      var c = s.chipEl('kombo');
      if (c) c.classList.toggle('kombo-panas', kombo >= 6);
    }
    s.status('Dengarkan gambangnya mulai…'); hud();

    function ketuk(l) {
      if (s.state !== 'main') return;
      var t = kini(), terbaik = null, jarak = 1e9;
      nada.forEach(function (n) {
        if (n.jalur === l && n.state === 'jatuh' && Math.abs(n.at - t) < jarak) {
          jarak = Math.abs(n.at - t); terbaik = n;
        }
      });
      s.note(NADA[l], .2);
      if (terbaik && jarak <= jendela) {
        terbaik.state = 'kena'; beres++; kombo++; komboMaks = Math.max(komboMaks, kombo);
        if (jarak <= jendela * .36) {
          poin += 100; sempurna++;
          s.status('Sempurna' + (kombo >= 5 ? ' — ' + kombo + ' beruntun' : ''), 'bagus');
        } else if (jarak <= jendela * .7) {
          poin += 78; s.status('Bagus, sedikit lagi ke tengah');
        } else {
          poin += 55; s.status(terbaik.at > t ? 'Terlalu cepat — tunggu bilahnya turun' : 'Sedikit terlambat');
        }
        if (terbaik.node) {
          terbaik.node.classList.add('kena');
          var node = terbaik.node; s.later(function () { node.remove(); }, 200);
        }
      } else {
        kosong++; kombo = 0;
        s.status('Ketukan kosong — tunggu bilahnya di zona emas', 'kurang');
      }
      hud();
    }

    var tombolJalur = TUTS.map(function (k, i) {
      var b = tombol('', '', 'Ketuk jalur gambang ' + (i + 1) + ', tombol ' + k.toUpperCase());
      b.style.background = 'linear-gradient(180deg,' + WARNA[i] + ',#4a2c20)';
      b.appendChild(el('span', null, 'Gambang ' + (i + 1)));
      b.appendChild(el('span', 'smg-tuts', k.toUpperCase()));
      s.on(b, 'pointerdown', function (e) {
        e.preventDefault();
        b.classList.add('ditekan');
        s.later(function () { b.classList.remove('ditekan'); }, 130);
        ketuk(i);
      });
      baris.appendChild(b);
      return b;
    });
    s.keys(function (e) {
      var i = TUTS.indexOf(String(e.key).toLowerCase());
      if (i >= 0 && !e.repeat) {
        e.preventDefault();
        tombolJalur[i].classList.add('ditekan');
        s.later(function () { tombolJalur[i].classList.remove('ditekan'); }, 130);
        ketuk(i);
      }
    });

    var jam = s.every(function () {
      var t = kini(), H = papan.clientHeight || 320, tengahZona = H - 26 - 27;
      nada.forEach(function (n) {
        if (n.state === 'tunggu' && t >= n.at - jatuhMs) {
          n.state = 'jatuh';
          n.node = el('div', 'smg-nada');
          n.node.style.left = (n.jalur * 25 + 12.5) + '%';
          n.node.style.background = WARNA[n.jalur];
          papan.appendChild(n.node);
        }
        if (n.state === 'jatuh') {
          var p = 1 - (n.at - t) / jatuhMs;
          n.node.style.top = (-56 + p * (tengahZona + 56) - 26) + 'px';
          if (t - n.at > jendela) {
            n.state = 'lewat'; beres++; kombo = 0;
            n.node.classList.add('lewat');
            var node = n.node; s.later(function () { node.remove(); }, 380);
            s.status('Satu nada lewat — kejar yang berikutnya', 'kurang');
            hud();
          }
        }
      });
      if (beres >= nada.length) {
        s.hentikan(jam);
        var skor = Math.max(0, poin / nada.length - Math.min(24, kosong * 1.5));
        s.later(function () {
          s.hasil(skor, komboMaks, sempurna + ' nada sempurna dari ' + nada.length +
            '. Kaki yang sungguh mendengar gambang tidak akan ragu melangkah.');
        }, 450);
      }
    }, 16);
  };

  /* ================= 2. HAFALAN — urutan koreografi ================= */
  var GERAKAN = [
    { nama: 'Selendang Kanan', warna: C.merah, jenis: 'selendang' },
    { nama: 'Selendang Kiri', warna: C.hijauMuda, jenis: 'selendang' },
    { nama: 'Putar', warna: C.emas, jenis: 'kipas' },
    { nama: 'Jinjit', warna: C.ungu, jenis: 'sepatu' },
    { nama: 'Kibas Selendang', warna: C.merahMuda, jenis: 'selendang' },
    { nama: 'Hormat', warna: C.hijau, jenis: 'hiasan' },
    { nama: 'Langkah Silang', warna: C.emasTua, jenis: 'sepatu' },
    { nama: 'Tangan Melengkung', warna: C.biru, jenis: 'kipas' }
  ];
  GAMES.hafalan = function (s) {
    var panjang = { 1: [3, 4, 5], 2: [4, 5, 7], 3: [5, 7, 9] }[s.diff];
    if (s.easy) panjang = panjang.map(function (n) { return Math.max(2, n - 1); });
    var nyalaMs = s.easy ? 880 : 700 - s.diff * 80;
    var ronde = 0, urutan = [], pos = 0, salah = 0, ulang = 0, total = 0, menerima = false;
    var kombo = 0, komboMaks = 0;

    s.kerangka([['ronde', 'Ronde'], ['kombo', 'Kombo', 'emas'], ['salah', 'Tertukar']]);
    var titik = el('div', 'smg-titik'); titik.setAttribute('aria-hidden', 'true');
    s.body.appendChild(titik);
    var kisi = el('div', 'smg-grid k4');
    s.body.appendChild(kisi);
    var lagi = tombol('smg-btn ghost lebar', 'Peragakan Lagi', 'Minta urutannya diperagakan lagi, nilai sedikit berkurang');
    s.body.appendChild(lagi);

    function hud() {
      s.chip('ronde', Math.min(ronde + 1, panjang.length) + '/' + panjang.length);
      s.chip('kombo', kombo); s.chip('salah', salah);
    }
    function gambarTitik() {
      titik.innerHTML = '';
      urutan.forEach(function (_, i) { titik.appendChild(el('span', i < pos ? 'isi' : i === pos && menerima ? 'kini' : '')); });
    }
    var ubin = GERAKAN.map(function (g, i) {
      var b = tombol('smg-tile', '', 'Gerakan ' + (i + 1) + ': ' + g.nama);
      b.appendChild(ikonCanvas(g.jenis, g.warna, 44));
      b.appendChild(el('span', null, g.nama));
      b.appendChild(el('span', 'smg-sub', 'tombol ' + (i + 1)));
      s.on(b, 'click', function () { tekan(i); });
      kisi.appendChild(b);
      return b;
    });
    function aktif(on) { ubin.forEach(function (b) { b.disabled = !on; }); lagi.disabled = !on; }
    function kilat(i, cls, ms) {
      if (!ubin[i]) return;
      ubin[i].classList.add(cls);
      s.later(function () { ubin[i].classList.remove(cls); }, ms || 340);
    }
    function peragakan() {
      menerima = false; aktif(false); gambarTitik();
      s.status('Ronde ' + (ronde + 1) + ' — perhatikan urutannya…');
      urutan.forEach(function (m, i) {
        s.later(function () { kilat(m, 'nyala', nyalaMs * .72); s.note(2 + m, .2); }, 520 + i * nyalaMs);
      });
      s.later(function () {
        menerima = true; aktif(true); gambarTitik();
        s.status('Sekarang giliranmu — ulangi ' + urutan.length + ' gerakan.');
        ubin[0].focus();
      }, 520 + urutan.length * nyalaMs + 220);
    }
    function mulaiRonde() {
      urutan = []; pos = 0;
      while (urutan.length < panjang[ronde]) {
        var m = Math.floor(Math.random() * GERAKAN.length);
        if (urutan[urutan.length - 1] !== m) urutan.push(m);
      }
      total += urutan.length; hud(); peragakan();
    }
    function tekan(i) {
      if (!menerima) return;
      if (i === urutan[pos]) {
        s.note(2 + i, .2); kilat(i, 'benar'); pos++; kombo++; komboMaks = Math.max(komboMaks, kombo);
        gambarTitik(); hud();
        if (pos >= urutan.length) {
          menerima = false; aktif(false); s.sfx('benar'); ronde++;
          if (ronde >= panjang.length) {
            var skor = 100 * total / (total + salah) - ulang * (s.easy ? 2 : 5);
            s.later(function () {
              s.hasil(skor, komboMaks, salah === 0
                ? 'Seluruh urutan hafal tanpa satu pun gerakan tertukar. Selendangmu bergerak seperti sudah tahu jalannya sendiri.'
                : 'Urutan selesai dengan ' + salah + ' kali tertukar. Di sanggar, mengulang adalah bagian dari menari.');
            }, 560);
          } else {
            s.status('Bagus. Ronde berikutnya sedikit lebih panjang.', 'bagus');
            s.later(mulaiRonde, 1050);
          }
        }
      } else {
        salah++; kombo = 0; s.sfx('salah'); kilat(i, 'salah'); hud();
        s.status('Bukan gerakan itu. Tarik napas, ingat lagi urutannya.', 'kurang');
        if (s.easy) s.later(function () { kilat(urutan[pos], 'nyala', 560); }, 430);
      }
    }
    s.on(lagi, 'click', function () {
      if (!menerima) return;
      ulang++; pos = 0; kombo = 0; hud(); peragakan();
    });
    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 8) { e.preventDefault(); tekan(n - 1); }
    });
    mulaiRonde();
  };

  /* ================= 3. SELENDANG — timing lengkungan ================= */
  GAMES.selendang = function (s) {
    var totalKibas = 7 + s.diff;
    var kibas = 0, poin = 0, kombo = 0, komboMaks = 0, tepat = 0;
    var fase = Math.random() * Math.PI, arah = 1, target = .5, kilat = 0, kilatWarna = C.emas;
    var lebarPita = s.easy ? .30 : .24 - s.diff * .035;   /* dalam satuan ayunan 0..1 */
    var kecepatan = (s.easy ? .55 : .7 + s.diff * .16);   /* ayunan per detik, naik tiap kibasan */
    var terakhir = performance.now(), jedaSampai = 0;

    s.kerangka([['kibas', 'Kibasan'], ['kombo', 'Kombo', 'emas'], ['tepat', 'Tepat']]);
    var canvas = document.createElement('canvas');
    canvas.className = 'smg-canvas'; canvas.width = 480; canvas.height = 270;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Penari dengan selendang berayun dan pita emas sasaran kibasan');
    s.body.appendChild(canvas);
    var btn = tombol('smg-btn primary lebar', 'Kibaskan', 'Kibaskan selendang sekarang');
    s.body.appendChild(btn);
    s.body.appendChild(el('p', 'smg-kecil', 'Spasi juga bisa. Makin dekat tengah pita emas, makin indah lengkungannya.'));
    var ctx = canvas.getContext('2d');

    function hud() {
      s.chip('kibas', Math.min(kibas + 1, totalKibas) + '/' + totalKibas);
      s.chip('kombo', kombo); s.chip('tepat', tepat);
      var c = s.chipEl('kombo'); if (c) c.classList.toggle('kombo-panas', kombo >= 4);
    }
    function targetBaru() { target = .16 + Math.random() * .68; }
    targetBaru(); hud();
    s.status('Tunggu ujung selendang masuk pita emas…');

    /* Ayunan 0..1 di sepanjang lengkungan di atas kepala. */
    function titikAyun(t) {
      return { x: 52 + t * 376, y: 196 - Math.sin(t * Math.PI) * 150 };
    }
    function gambar(t) {
      px(ctx, 0, 0, 480, 270, '#f2d9a8');
      for (var i = 0; i < 480; i += 34) px(ctx, i, 0, 3, 196, 'rgba(138,90,51,.22)');
      px(ctx, 0, 0, 480, 16, C.marun);
      for (var g = 0; g < 480; g += 16) {
        ctx.fillStyle = C.emas; ctx.beginPath();
        ctx.moveTo(g, 16); ctx.lineTo(g + 8, 27); ctx.lineTo(g + 16, 16); ctx.closePath(); ctx.fill();
      }
      px(ctx, 0, 232, 480, 38, '#a97c48');
      for (var l = 0; l < 480; l += 46) px(ctx, l, 232, 3, 38, '#8a6335');
      px(ctx, 0, 232, 480, 3, '#c49a63');
      /* jalur lengkungan samar */
      for (var j = 0; j <= 48; j++) {
        var q = titikAyun(j / 48);
        px(ctx, q.x - 2, q.y - 2, 4, 4, 'rgba(110,36,24,.25)');
      }
      /* pita emas sasaran + garis tengahnya */
      var a = Math.max(0, target - lebarPita / 2), b = Math.min(1, target + lebarPita / 2);
      for (var k = 0; k <= 30; k++) {
        var p = titikAyun(a + (b - a) * k / 30);
        px(ctx, p.x - 6, p.y - 9, 12, 18, kilat > 0 ? kilatWarna : 'rgba(224,161,28,.75)');
      }
      var tengah = titikAyun(target);
      px(ctx, tengah.x - 2, tengah.y - 15, 4, 30, C.marun);
      gambarPenari(ctx, 240, 262, 3.4, { angkat: .4, ayun: (t - .5) * 3 });
      /* selendang yang sedang berayun, dari tangan ke ujungnya */
      var ujung = titikAyun(t);
      for (var m = 0; m <= 22; m++) {
        var f = m / 22;
        var x = 240 + (ujung.x - 240) * f;
        var y = 176 + (ujung.y - 176) * f - Math.sin(f * Math.PI) * 26;
        px(ctx, x - 4, y - 4, 8, 10, m % 4 === 0 ? C.emasTua : C.merahMuda);
      }
      px(ctx, ujung.x - 8, ujung.y - 8, 16, 16, C.merah);
      px(ctx, ujung.x - 4, ujung.y - 4, 8, 8, C.krem);
    }
    var posisi = 0;
    var jam = s.every(function () {
      var now = performance.now(), dt = Math.min(.05, (now - terakhir) / 1000);
      terakhir = now;
      if (kilat > 0) kilat -= dt;
      fase += dt * Math.PI * 2 * (kecepatan + kibas * .045) * arah;
      posisi = (Math.sin(fase) + 1) / 2;
      gambar(posisi);
    }, 16);
    gambar(0);

    function kibaskan() {
      var now = performance.now();
      if (s.state !== 'main' || now < jedaSampai) return;
      jedaSampai = now + 620;
      var jarak = Math.abs(posisi - target);
      var nilai;
      if (jarak <= lebarPita * .18) { nilai = 100; tepat++; kilatWarna = '#2d7a63'; s.status('Lengkungan sempurna.', 'bagus'); }
      else if (jarak <= lebarPita / 2) { nilai = 82; tepat++; kilatWarna = C.emas; s.status('Masuk pita emas. Indah.', 'bagus'); }
      else if (jarak <= lebarPita) { nilai = 48; kilatWarna = '#d97b5f'; s.status('Nyaris — ujungnya baru saja lewat.'); }
      else { nilai = 12; kilatWarna = C.merah; s.status(posisi < target ? 'Terlalu dini, selendangnya belum sampai.' : 'Terlambat, lengkungannya sudah jatuh.', 'kurang'); }
      kilat = .45;
      poin += nilai;
      if (nilai >= 82) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.note(5 + Math.min(4, kombo), .2); }
      else { kombo = 0; s.sfx('klik'); }
      kibas++; hud();
      if (kibas >= totalKibas) {
        s.hentikan(jam);
        s.later(function () {
          s.hasil(poin / totalKibas, komboMaks, tepat + ' dari ' + totalKibas +
            ' kibasan mendarat di pita emas. Selendang yang dikibaskan pada waktunya terlihat seperti bernapas.');
        }, 650);
      } else {
        s.later(function () { targetBaru(); arah = Math.random() < .5 ? 1 : -1; }, 420);
      }
    }
    s.on(btn, 'pointerdown', function (e) { e.preventDefault(); kibaskan(); });
    s.on(canvas, 'pointerdown', function (e) { e.preventDefault(); kibaskan(); });
    s.keys(function (e) {
      if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); if (!e.repeat) kibaskan(); }
    });
    btn.focus();
  };

  /* ================= 4. LANGKAH — pola kaki empat arah ================= */
  GAMES.langkah = function (s) {
    var ARAH = [
      { id: 'kiri', tanda: '←', nama: 'kiri', area: 'kiri' },
      { id: 'atas', tanda: '↑', nama: 'maju', area: 'atas' },
      { id: 'bawah', tanda: '↓', nama: 'mundur', area: 'bawah' },
      { id: 'kanan', tanda: '→', nama: 'kanan', area: 'kanan' }
    ];
    var frasaTotal = 3 + s.diff;
    var panjangDasar = (s.easy ? 5 : 6) + s.diff;
    var frasa = 0, pola = [], pos = 0, benar = 0, totalLangkah = 0, salah = 0;
    var kombo = 0, komboMaks = 0, bonusWaktu = 0, sisaMs = 0, batasMs = 1, jam = null, jalan = false;

    s.kerangka([['frasa', 'Frasa'], ['kombo', 'Kombo', 'emas'], ['salah', 'Meleset']]);
    var barWaktu = el('div', 'smg-waktu'); var isiWaktu = el('i'); barWaktu.appendChild(isiWaktu);
    barWaktu.setAttribute('aria-hidden', 'true');
    s.body.appendChild(barWaktu);
    var jejak = el('div', 'smg-jejak');
    s.body.appendChild(jejak);
    var dpad = el('div', 'smg-dpad');
    s.body.appendChild(dpad);
    s.body.appendChild(el('p', 'smg-kecil', 'Tombol panah atau WASD juga bisa. Selesaikan frasa sebelum hitungannya habis untuk bonus.'));

    function hud() {
      s.chip('frasa', Math.min(frasa + 1, frasaTotal) + '/' + frasaTotal);
      s.chip('kombo', kombo); s.chip('salah', salah);
      var c = s.chipEl('kombo'); if (c) c.classList.toggle('kombo-panas', kombo >= 6);
    }
    function gambarPola() {
      jejak.innerHTML = '';
      pola.forEach(function (a, i) {
        var sp = el('span', i < pos ? 'beres' : i === pos ? 'kini' : '', ARAH[a].tanda);
        sp.setAttribute('aria-label', 'Langkah ' + (i + 1) + ' ke ' + ARAH[a].nama + (i < pos ? ', selesai' : i === pos ? ', sekarang' : ''));
        jejak.appendChild(sp);
      });
    }
    function selesaiFrasa(habisWaktu) {
      jalan = false;
      if (jam) { s.hentikan(jam); jam = null; }
      if (!habisWaktu) bonusWaktu += Math.max(0, sisaMs / batasMs) * 12;
      frasa++;
      if (frasa >= frasaTotal) {
        var skor = clamp(100 * benar / Math.max(1, totalLangkah + salah * .7) + bonusWaktu / frasaTotal, 0, 100);
        s.later(function () {
          s.hasil(skor, komboMaks, benar + ' langkah tepat dari ' + totalLangkah +
            ', dengan ' + salah + ' kali meleset. Kaki yang hafal pola bisa memperhatikan penonton, bukan lantai.');
        }, 500);
        return;
      }
      s.status(habisWaktu ? 'Hitungan frasa itu habis. Musik lanjut — frasa berikutnya.' : 'Frasa selesai. Dengarkan hitungan berikutnya…',
               habisWaktu ? 'kurang' : 'bagus');
      s.later(mulaiFrasa, 900);
    }
    function mulaiFrasa() {
      var n = panjangDasar + frasa;
      pola = []; pos = 0;
      while (pola.length < n) {
        var a = Math.floor(Math.random() * 4);
        /* pola tari sungguhan: langkah yang sama boleh dua kali, tidak tiga kali */
        if (!(pola[pola.length - 1] === a && pola[pola.length - 2] === a)) pola.push(a);
      }
      totalLangkah += n;
      batasMs = n * (s.easy ? 1500 : 1250 - s.diff * 130);
      sisaMs = batasMs; jalan = true;
      hud(); gambarPola();
      s.status('Frasa ' + (frasa + 1) + ' — injak jejak yang menyala.');
      var tLalu = performance.now();
      jam = s.every(function () {
        var now = performance.now();
        sisaMs -= now - tLalu; tLalu = now;
        isiWaktu.style.width = clamp(100 * sisaMs / batasMs, 0, 100) + '%';
        if (sisaMs <= 0 && jalan) selesaiFrasa(true);
      }, 40);
    }
    function injak(a) {
      if (!jalan || s.state !== 'main') return;
      if (a === pola[pos]) {
        pos++; benar++; kombo++; komboMaks = Math.max(komboMaks, kombo);
        s.note(3 + a * 2, .16);
        gambarPola(); hud();
        if (pos >= pola.length) { s.sfx('benar'); selesaiFrasa(false); }
      } else {
        salah++; kombo = 0; s.sfx('salah'); hud();
        var kini = jejak.children[pos];
        if (kini) { kini.classList.add('meleset'); s.later(function () { kini.classList.remove('meleset'); }, 300); }
        s.status('Kaki yang salah. Lihat jejak yang menyala: ke ' + ARAH[pola[pos]].nama + '.', 'kurang');
      }
    }
    var tombolArah = ARAH.map(function (a, i) {
      var b = tombol('', a.tanda, 'Langkah ke ' + a.nama);
      b.style.gridArea = a.area;
      s.on(b, 'pointerdown', function (e) { e.preventDefault(); injak(i); });
      dpad.appendChild(b);
      return b;
    });
    var PETA = { ArrowLeft: 0, ArrowUp: 1, ArrowDown: 2, ArrowRight: 3, a: 0, w: 1, s: 2, d: 3 };
    s.keys(function (e) {
      var k = PETA[e.key] != null ? PETA[e.key] : PETA[String(e.key).toLowerCase()];
      if (k != null && !e.repeat) {
        e.preventDefault();
        tombolArah[k].classList.add('ditekan');
        s.later(function () { tombolArah[k].classList.remove('ditekan'); }, 130);
        injak(k);
      }
    });
    mulaiFrasa();
  };

  /* ================= 5. POSE — keseimbangan tahan zona ================= */
  GAMES.pose = function (s) {
    var durasi = (s.easy ? 12 : 14) + s.diff * 2;      /* detik */
    var setengahZona = s.easy ? .30 : .26 - s.diff * .035;
    var goyang = s.easy ? .55 : .7 + s.diff * .22;      /* kekuatan oleng */
    var titik = 0, laju = 0, zona = 0, waktu = 0, diZona = 0, rentet = 0, rentetMaks = 0;
    var tahanKiri = false, tahanKanan = false, faseAngin = Math.random() * 9;

    s.kerangka([['waktu', 'Sisa'], ['zona', 'Di zona', 'emas'], ['rentet', 'Rentetan']]);
    var canvas = document.createElement('canvas');
    canvas.className = 'smg-canvas'; canvas.width = 480; canvas.height = 280;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Penari berjinjit; titik beratnya harus ditahan di dalam zona hijau');
    s.body.appendChild(canvas);
    var baris = el('div', 'smg-tahan');
    var bKiri = tombol('', '← Tahan Kiri', 'Tahan untuk menahan badan ke kiri');
    var bKanan = tombol('', 'Tahan Kanan →', 'Tahan untuk menahan badan ke kanan');
    baris.appendChild(bKiri); baris.appendChild(bKanan);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'smg-kecil', 'Tekanan kecil dan sering lebih baik daripada menahan lama. Panah kiri dan kanan juga bisa.'));
    var ctx = canvas.getContext('2d');
    s.status('Berjinjit… tahan titik beratmu di zona hijau.');

    function gambar() {
      px(ctx, 0, 0, 480, 280, '#3a2430');
      for (var i = 0; i < 480; i += 24) px(ctx, i, 0, 10, 220, i % 48 ? '#4a2a34' : '#55313a');
      /* sorotan lampu */
      ctx.fillStyle = 'rgba(247,220,160,.30)';
      ctx.beginPath(); ctx.moveTo(205, 0); ctx.lineTo(275, 0); ctx.lineTo(372, 236); ctx.lineTo(108, 236); ctx.closePath(); ctx.fill();
      px(ctx, 0, 236, 480, 44, '#8a6335');
      for (var l = 0; l < 480; l += 46) px(ctx, l, 236, 3, 44, '#6e4e28');
      /* rel keseimbangan: -1 .. 1 menjadi 60..420 */
      function X(v) { return 240 + v * 180; }
      px(ctx, 56, 246, 368, 16, '#2e1a12');
      px(ctx, X(zona - setengahZona), 246, setengahZona * 360, 16, Math.abs(titik - zona) <= setengahZona ? '#2d7a63' : 'rgba(45,122,99,.45)');
      px(ctx, X(zona) - 2, 242, 4, 24, C.krem);
      px(ctx, X(titik) - 7, 242, 14, 24, C.emas);
      px(ctx, X(titik) - 3, 246, 6, 16, C.marun);
      gambarPenari(ctx, 240, 240, 3.6, { miring: titik * .30, angkat: 1.2 });
    }
    function ikatTahan(btn, set) {
      s.on(btn, 'pointerdown', function (e) { e.preventDefault(); set(true); btn.classList.add('ditekan'); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
        s.on(btn, ev, function () { set(false); btn.classList.remove('ditekan'); });
      });
    }
    ikatTahan(bKiri, function (v) { tahanKiri = v; });
    ikatTahan(bKanan, function (v) { tahanKanan = v; });
    s.keys(function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); tahanKiri = true; bKiri.classList.add('ditekan'); }
      if (e.key === 'ArrowRight') { e.preventDefault(); tahanKanan = true; bKanan.classList.add('ditekan'); }
    });
    s.on(document, 'keyup', function (e) {
      if (e.key === 'ArrowLeft') { tahanKiri = false; bKiri.classList.remove('ditekan'); }
      if (e.key === 'ArrowRight') { tahanKanan = false; bKanan.classList.remove('ditekan'); }
    });

    var terakhir = performance.now();
    var jam = s.every(function () {
      var now = performance.now(), dt = Math.min(.05, (now - terakhir) / 1000);
      terakhir = now; waktu += dt;
      /* zona bergeser pelan; badan oleng karena napas, lantai, dan lelah */
      zona = Math.sin(waktu * .42 + faseAngin) * (s.easy ? .28 : .42);
      var oleng = (Math.sin(waktu * 1.7 + faseAngin) + Math.sin(waktu * 4.3) * .55 + titik * 1.15) * goyang;
      var tenaga = (tahanKanan ? 2.5 : 0) - (tahanKiri ? 2.5 : 0);
      laju += (oleng + tenaga - laju * 1.9) * dt;
      titik = clamp(titik + laju * dt, -1, 1);
      if (Math.abs(titik) >= 1) laju *= -.35;
      if (Math.abs(titik - zona) <= setengahZona) {
        diZona += dt; rentet += dt; rentetMaks = Math.max(rentetMaks, rentet);
      } else rentet = 0;
      s.chip('waktu', Math.max(0, Math.ceil(durasi - waktu)) + ' dtk');
      s.chip('zona', Math.round(100 * diZona / Math.max(.1, waktu)) + '%');
      s.chip('rentet', rentetMaks.toFixed(1) + ' dtk');
      gambar();
      if (waktu >= durasi) {
        s.hentikan(jam);
        var skor = clamp(100 * diZona / durasi + Math.min(8, rentetMaks), 0, 100);
        s.hasil(skor, Math.round(rentetMaks),
          'Titik berat bertahan di zona ' + Math.round(100 * diZona / durasi) +
          '% dari pose, rentetan terpanjang ' + rentetMaks.toFixed(1) +
          ' detik. Pose yang tenang bukan pose yang kaku — ia terus mengoreksi diri kecil-kecilan.');
      }
    }, 16);
    gambar();
  };

  /* ================= 6. EKSPRESI — aba-aba panggung cepat ================= */
  var EKSPRESI = [
    { id: 'senang', nama: 'Senang' }, { id: 'tenang', nama: 'Tenang' },
    { id: 'tekad', nama: 'Tekad' }, { id: 'haru', nama: 'Haru' },
    { id: 'terkejut', nama: 'Terkejut' }
  ];
  var ABA_ABA = [
    { teks: 'Gadis dalam tarian menyambut tamu yang datang ke kampungnya dengan gembira.', jawab: 'senang' },
    { teks: 'Musik meriah, selendang dikibaskan, dan ia tersenyum lebar ke penonton.', jawab: 'senang' },
    { teks: 'Bagian pembuka yang khidmat: napas diatur, pandangan teduh, gerakan mengalir pelan.', jawab: 'tenang' },
    { teks: 'Ia menunggu giliran di sisi panggung dengan hati yang damai dan napas teratur.', jawab: 'tenang' },
    { teks: 'Gerakan tersulit datang. Rahang menguat — bagian ini harus selesai dengan berani.', jawab: 'tekad' },
    { teks: 'Ia pernah jatuh di bagian ini. Malam ini ia berjanji menyelesaikannya sampai akhir.', jawab: 'tekad' },
    { teks: 'Lagu berubah pelan: gadis itu teringat rumah dan orang-orang di rumahnya.', jawab: 'haru' },
    { teks: 'Di baris depan, Ibu menonton sambil mengusap mata. Dada terasa penuh.', jawab: 'haru' },
    { teks: 'Gendang menghentak tiba-tiba dan tamu tak terduga muncul dari balik layar.', jawab: 'terkejut' },
    { teks: 'Selendang temannya terlepas dan melayang — mata membelalak sesaat.', jawab: 'terkejut' },
    { teks: 'Penonton bertepuk tangan riuh di akhir tarian, dan senyumnya tidak bisa ditahan.', jawab: 'senang' },
    { teks: 'Gerakan hormat penutup: kepala menunduk perlahan, hati lapang dan teduh.', jawab: 'tenang' },
    { teks: 'Kaki mulai pegal di pengulangan terakhir, tetapi pandangannya tetap berani ke depan.', jawab: 'tekad' },
    { teks: 'Tarian perpisahan: ia melambai pelan kepada sahabat yang akan pergi jauh.', jawab: 'haru' },
    { teks: 'Lampu panggung menyala jauh lebih terang dari yang ia kira.', jawab: 'terkejut' }
  ];
  GAMES.ekspresi = function (s) {
    var daftar = shuffle(ABA_ABA).slice(0, (s.easy ? 8 : 9) + s.diff * 2);
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0, benar = 0;
    var batasAwal = s.easy ? 7000 : 6200 - s.diff * 700;
    var sisa = 0, batas = 1, jam = null, menerima = false;

    s.kerangka([['aba', 'Aba-aba'], ['kombo', 'Kombo', 'emas'], ['benar', 'Tepat']]);
    var barWaktu = el('div', 'smg-waktu'); var isiWaktu = el('i'); barWaktu.appendChild(isiWaktu);
    s.body.appendChild(barWaktu);
    var kartu = el('div', 'smg-card');
    kartu.appendChild(el('div', 'smg-siapa', 'Aba-aba panggung'));
    var teksAba = el('p', 'smg-instruksi');
    kartu.appendChild(teksAba);
    s.body.appendChild(kartu);
    var kisi = el('div', 'smg-grid');
    kisi.style.gridTemplateColumns = 'repeat(5, 1fr)';
    s.body.appendChild(kisi);
    s.body.appendChild(el('p', 'smg-kecil', 'Angka 1-5 juga bisa. Jawaban cepat yang tepat bernilai lebih.'));

    function hud() {
      s.chip('aba', Math.min(idx + 1, daftar.length) + '/' + daftar.length);
      s.chip('kombo', kombo); s.chip('benar', benar);
      var c = s.chipEl('kombo'); if (c) c.classList.toggle('kombo-panas', kombo >= 4);
    }
    var ubin = EKSPRESI.map(function (e, i) {
      var b = tombol('smg-tile', '', 'Ekspresi ' + (i + 1) + ': ' + e.nama);
      var c = document.createElement('canvas');
      c.width = 72; c.height = 72; c.style.width = '58px'; c.setAttribute('aria-hidden', 'true');
      gambarWajah(c, e.id);
      b.appendChild(c);
      b.appendChild(el('span', null, e.nama));
      b.appendChild(el('span', 'smg-sub', String(i + 1)));
      s.on(b, 'click', function () { jawab(i); });
      kisi.appendChild(b);
      return b;
    });
    function tampil() {
      if (idx >= daftar.length) {
        s.hasil(poin / daftar.length, komboMaks, benar + ' dari ' + daftar.length +
          ' aba-aba dijawab tepat. Penonton membaca wajah lebih dulu daripada kaki.');
        return;
      }
      ubin.forEach(function (b) { b.classList.remove('benar', 'salah', 'nyala'); b.disabled = false; });
      teksAba.textContent = daftar[idx].teks;
      batas = Math.max(2400, batasAwal - idx * 180);
      sisa = batas; menerima = true; hud();
      s.status('Ekspresi apa yang diminta adegan ini?');
      var tLalu = performance.now();
      jam = s.every(function () {
        var now = performance.now(); sisa -= now - tLalu; tLalu = now;
        isiWaktu.style.width = clamp(100 * sisa / batas, 0, 100) + '%';
        if (sisa <= 0 && menerima) {
          menerima = false; s.hentikan(jam); kombo = 0;
          var iBenar = EKSPRESI.findIndex(function (e) { return e.id === daftar[idx].jawab; });
          ubin[iBenar].classList.add('nyala');
          s.status('Lampunya sudah berpindah. Yang diminta tadi: ' + EKSPRESI[iBenar].nama + '.', 'kurang');
          idx++; hud(); s.later(tampil, 1250);
        }
      }, 40);
    }
    function jawab(i) {
      if (!menerima || s.state !== 'main') return;
      menerima = false; if (jam) s.hentikan(jam);
      var tepat = EKSPRESI[i].id === daftar[idx].jawab;
      ubin.forEach(function (b) { b.disabled = true; });
      if (tepat) {
        benar++; kombo++; komboMaks = Math.max(komboMaks, kombo);
        poin += 72 + Math.round(28 * clamp(sisa / batas, 0, 1));
        ubin[i].classList.add('benar'); s.sfx('benar');
        s.status('Tepat. Wajahmu bercerita sebelum musiknya selesai.', 'bagus');
      } else {
        kombo = 0; poin += 12;
        ubin[i].classList.add('salah'); s.sfx('salah');
        var iBenar = EKSPRESI.findIndex(function (e) { return e.id === daftar[idx].jawab; });
        ubin[iBenar].classList.add('nyala');
        s.status('Bukan itu — adegan ini meminta wajah ' + EKSPRESI[iBenar].nama.toLowerCase() + '.', 'kurang');
      }
      idx++; hud();
      s.later(tampil, tepat ? 720 : 1300);
    }
    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 5) { e.preventDefault(); jawab(n - 1); }
    });
    tampil();
  };

  /* ================= 7. FORMASI — susun penari ke tandanya ================= */
  var PENARI = [
    { nama: 'Mikayla', warna: '#e0a11c', warnaNama: 'emas' },
    { nama: 'Rani', warna: '#c45236', warnaNama: 'merah' },
    { nama: 'Salsa', warna: '#2d7a63', warnaNama: 'hijau' },
    { nama: 'Ayu', warna: '#8a5a9e', warnaNama: 'ungu' },
    { nama: 'Bila', warna: '#3d6e8a', warnaNama: 'biru' },
    { nama: 'Citra', warna: '#d97b2f', warnaNama: 'jingga' },
    { nama: 'Dewi', warna: '#b84a6e', warnaNama: 'merah muda' },
    { nama: 'Eka', warna: '#5d7a2d', warnaNama: 'zaitun' }
  ];
  GAMES.formasi = function (s) {
    var KOL = 5, BAR = 3;
    var POLA = {
      5: [0, 4, 6, 8, 12],
      6: [1, 3, 5, 9, 11, 13],
      7: [0, 2, 4, 6, 8, 11, 13],
      8: [0, 2, 4, 5, 9, 11, 12, 13]
    };
    var n = s.easy ? 5 : 5 + s.diff;
    var penari = PENARI.slice(0, n);
    var target = {};                       /* petak -> indeks penari */
    shuffle(POLA[n]).forEach(function (petak, i) { target[petak] = i; });
    var isi = new Array(KOL * BAR).fill(-1);
    (function acakAwal() {
      for (var coba = 0; coba < 60; coba++) {
        isi = new Array(KOL * BAR).fill(-1);
        var petak = shuffle(isi.map(function (_, i) { return i; })).slice(0, n);
        petak.forEach(function (p, i) { isi[p] = i; });
        var sudahTepat = isi.filter(function (v, p) { return v >= 0 && target[p] === v; }).length;
        if (sudahTepat <= 1) return;
      }
    })();
    var pilih = -1, pindah = 0, komboMaks = 0;

    s.kerangka([['tepat', 'Di tanda', 'emas'], ['pindah', 'Perpindahan']]);
    var panggung = el('div', 'smg-panggung');
    var kisi = el('div', 'smg-formasi');
    kisi.style.gridTemplateColumns = 'repeat(' + KOL + ', 1fr)';
    panggung.appendChild(kisi);
    s.body.appendChild(panggung);
    s.body.appendChild(el('p', 'smg-kecil',
      'Titik berwarna di pojok petak adalah tanda selendang penarinya. Baris bawah paling dekat penonton.' +
      (s.easy ? ' Di Mode Mudah nama penari ikut tertulis di tandanya.' : '')));
    var selesaiBtn = tombol('smg-btn ghost lebar', 'Selesaikan Latihan Apa Adanya');
    s.body.appendChild(selesaiBtn);

    function jumlahTepat() {
      return isi.filter(function (v, p) { return v >= 0 && target[p] === v; }).length;
    }
    function hud() { s.chip('tepat', jumlahTepat() + '/' + n); s.chip('pindah', pindah); }
    function gambar() {
      kisi.innerHTML = '';
      isi.forEach(function (v, p) {
        var baris = Math.floor(p / KOL) + 1, kolom = p % KOL + 1;
        var t = target[p];
        var label = 'Petak baris ' + baris + ' kolom ' + kolom +
          (t != null ? ', tanda selendang ' + penari[t].warnaNama + (s.easy ? ' untuk ' + penari[t].nama : '') : ', tanpa tanda') +
          (v >= 0 ? ', berisi ' + penari[v].nama + ' berselendang ' + penari[v].warnaNama : ', kosong');
        var b = tombol('smg-sel' + (t != null ? ' ada-target' : '') +
                       (p === pilih ? ' pilih' : '') +
                       (v >= 0 && t === v ? ' tepat' : ''), '', label);
        if (t != null) {
          var tanda = el('span', 'smg-target-tanda');
          tanda.style.background = penari[t].warna;
          tanda.setAttribute('aria-hidden', 'true');
          b.appendChild(tanda);
        }
        if (v >= 0) {
          var c = document.createElement('canvas');
          c.width = 48; c.height = 50; c.style.width = '38px'; c.setAttribute('aria-hidden', 'true');
          gambarPenari(c.getContext('2d'), 24, 48, 1.35,
            { selendang: penari[v].warna, tanpaBayangan: true, angkat: .6 });
          b.appendChild(c);
          b.appendChild(el('span', null, penari[v].nama));
        } else if (t != null && s.easy) {
          b.appendChild(el('span', null, penari[t].nama + '?'));
        }
        s.on(b, 'click', function () { ketuk(p); });
        kisi.appendChild(b);
      });
      hud();
    }
    function tamat() {
      var tepat = jumlahTepat();
      var lebih = Math.max(0, pindah - n);
      var skor = clamp(100 * tepat / n - lebih * (s.easy ? 3 : 5), tepat === n ? 55 : 0, 100);
      s.hasil(skor, komboMaks, tepat + ' dari ' + n + ' penari berdiri di tandanya, dalam ' + pindah +
        ' perpindahan. Formasi yang rapi membuat tarian sederhana terlihat megah dari kursi penonton.');
    }
    function ketuk(p) {
      if (pilih < 0) {
        if (isi[p] < 0) { s.status('Petak itu kosong. Pilih dulu penarinya.'); return; }
        pilih = p; s.sfx('klik');
        s.status(penari[isi[p]].nama + ' berselendang ' + penari[isi[p]].warnaNama + ' dipilih. Sekarang pilih petak tujuannya.');
        gambar(); return;
      }
      if (p === pilih) { pilih = -1; s.status('Pilihan dibatalkan.'); gambar(); return; }
      var sebelum = jumlahTepat();
      var tmp = isi[p]; isi[p] = isi[pilih]; isi[pilih] = tmp;
      pindah++; pilih = -1;
      var sesudah = jumlahTepat();
      komboMaks = Math.max(komboMaks, sesudah);
      if (sesudah > sebelum) { s.sfx('benar'); s.status('Bagus — ' + sesudah + ' penari sudah di tandanya.', 'bagus'); }
      else if (sesudah < sebelum) s.status('Ada yang justru menjauh dari tandanya.', 'kurang');
      else { s.sfx('klik'); s.status('Berpindah. Masih ' + sesudah + ' dari ' + n + ' yang tepat.'); }
      gambar();
      if (sesudah === n) s.later(tamat, 600);
    }
    s.on(selesaiBtn, 'click', tamat);
    s.status('Pilih seorang penari, lalu petak bertanda warna selendangnya.');
    gambar();
  };

  /* ================= 8. PIMPIN — keputusan Kelompok 3 berwaktu ================= */
  var SITUASI_PIMPIN = [
    { siapa: 'Anak baru di pojok sanggar', butuh: ['ditemani', 'tidak disorot'],
      teks: 'Seorang anak baru berdiri di pojok, memegang selendangnya erat-erat, dan belum berani ikut barisan setiap musik mulai.',
      opsi: [
        { teks: 'Berdiri di sampingnya di barisan belakang dan menari pelan bersamanya dulu.', poin: 100,
          efek: { semangat: 9, kompak: 7, fokus: 2 },
          balas: 'Di pengulangan ketiga ia berani mengangkat selendangnya. Kadang memimpin berarti menari paling belakang.' },
        { teks: 'Memanggilnya ke depan supaya semua bisa menyemangatinya.', poin: 32,
          efek: { semangat: -7, fokus: -3 },
          balas: 'Semua mata tertuju padanya dan ia justru membeku. Sorotan bukan yang ia butuhkan.' },
        { teks: 'Membiarkannya saja, nanti juga berani sendiri.', poin: 52,
          efek: { kompak: -4 },
          balas: 'Ia tetap di pojok sampai latihan selesai. Tidak ada yang salah, tapi juga tidak ada yang berubah.' } ] },
    { siapa: 'Dua anak berebut posisi depan', butuh: ['didengar', 'aturan yang jelas'],
      teks: 'Dua penari sama-sama ingin berdiri paling depan. Suara mereka meninggi dan anak-anak lain berhenti berlatih untuk menonton.',
      opsi: [
        { teks: 'Ingatkan formasi ditentukan pelatih, lalu coba dua formasi bergantian.', poin: 100,
          efek: { kompak: 9, fokus: 6, semangat: 3 },
          balas: 'Keduanya merasa didengar, dan pelatih yang memutuskan nanti. Latihan jalan lagi dalam dua menit.' },
        { teks: 'Pilih yang lebih jago supaya cepat selesai.', poin: 44,
          efek: { kompak: -8, semangat: -4, fokus: 4 },
          balas: 'Cepat memang, tetapi yang satu menari dengan wajah masam sepanjang sore.' },
        { teks: 'Ambil posisi depan itu sendiri.', poin: 22,
          efek: { kompak: -10, semangat: -6 },
          balas: 'Pertengkaran berhenti, tapi bisik-bisik "ketua kok begitu" mulai terdengar di belakang.' } ] },
    { siapa: 'Selalu salah hitungan', butuh: ['hitungan yang terdengar', 'sabar'],
      teks: 'Satu anak selalu berputar dua hitungan terlalu cepat. Ia sadar, dan setiap salah ia tertawa gugup lalu makin terburu-buru.',
      opsi: [
        { teks: 'Tepuk hitungan dengan keras di bagian putaran dan latih berdua sebentar.', poin: 100,
          efek: { fokus: 10, semangat: 6, tenaga: -3 },
          balas: 'Setelah tiga pengulangan dengan tepukan, putarannya mendarat tepat di bunyi gendang.' },
        { teks: 'Suruh ia menghafal sendiri di rumah.', poin: 48,
          efek: { fokus: -3, semangat: -4 },
          balas: 'Di rumah tidak ada gambang. Minggu depan kesalahannya sama persis.' },
        { teks: 'Pindahkan ke barisan paling belakang supaya tidak terlihat.', poin: 28,
          efek: { semangat: -9, kompak: -5 },
          balas: 'Kesalahannya tersembunyi, tapi ia tahu persis kenapa ia dipindah.' } ] },
    { siapa: 'Latihan mulai kendor', butuh: ['minum', 'tujuan kecil'],
      teks: 'Sudah satu jam, anak-anak mulai bercanda sendiri-sendiri dan pengulangan terakhir berantakan. Pelatih sedang di ruang sebelah.',
      opsi: [
        { teks: 'Istirahat minum dua menit, lalu satu pengulangan dengan tantangan paling kompak.', poin: 100,
          efek: { tenaga: 8, fokus: 8, kompak: 7 },
          balas: 'Tantangan kecil mengubah sisa tenaga jadi fokus. Pengulangan terakhir justru yang terbaik hari itu.' },
        { teks: 'Teriak menyuruh semua serius.', poin: 34,
          efek: { semangat: -8, fokus: 3 },
          balas: 'Sanggar jadi sunyi, tapi gerakan mereka kaku seperti takut salah.' },
        { teks: 'Akhiri latihan lebih awal.', poin: 46,
          efek: { tenaga: 6, fokus: -6 },
          balas: 'Semua senang pulang cepat. Bagian akhir tarian tetap belum rapi.' } ] },
    { siapa: 'Kaki yang mulai nyeri', butuh: ['berhenti', 'tidak malu'],
      teks: 'Seorang anak terus mengusap pergelangan kakinya tetapi tetap memaksa ikut, takut dianggap manja oleh teman-temannya.',
      opsi: [
        { teks: 'Ajak ia duduk, beri tugas menepuk hitungan, dan sampaikan ke pelatih.', poin: 100,
          efek: { tenaga: 7, kompak: 8, semangat: 5 },
          balas: 'Ia tetap bagian dari latihan tanpa memaksa kakinya. Mikayla tahu rasanya memaksa — dan harganya.' },
        { teks: 'Biarkan, ia sendiri yang tahu badannya.', poin: 30,
          efek: { tenaga: -9, semangat: -4 },
          balas: 'Anak yang takut dianggap manja jarang berhenti sendiri. Itu tugas ketuanya.' },
        { teks: 'Suruh pulang sekarang juga di depan semua anak.', poin: 55,
          efek: { tenaga: 5, semangat: -7, kompak: -4 },
          balas: 'Kakinya selamat, tetapi ia pulang dengan rasa malu yang tidak perlu.' } ] },
    { siapa: 'Yang paling cepat hafal mengejek', butuh: ['tanggung jawab', 'teman latihan'],
      teks: 'Penari paling cepat hafal mulai mengejek temannya yang lambat: "Masa gerakan segitu saja tidak bisa?"',
      opsi: [
        { teks: 'Tugaskan ia jadi pasangan latihan anak itu — tugasnya membuat temannya bisa.', poin: 100,
          efek: { kompak: 10, fokus: 6, semangat: 5 },
          balas: 'Mengajar ternyata lebih sulit daripada menari. Sore itu ia belajar sabar, temannya belajar gerakan.' },
        { teks: 'Marahi ia di depan kelompok.', poin: 50,
          efek: { kompak: -4, semangat: -5, fokus: 2 },
          balas: 'Ejekan berhenti, tapi ia menari dengan dongkol dan temannya tetap merasa kecil.' },
        { teks: 'Pura-pura tidak dengar demi latihan tetap jalan.', poin: 18,
          efek: { kompak: -10, semangat: -8 },
          balas: 'Ejekan yang dibiarkan ketua terdengar seperti izin.' } ] },
    { siapa: 'Selendang tertinggal', butuh: ['cadangan', 'tidak ditunjuk'],
      teks: 'Lima menit sebelum latihan, seorang anak sadar selendangnya tertinggal di rumah. Matanya mulai berkaca-kaca.',
      opsi: [
        { teks: 'Ambilkan selendang cadangan sanggar dan ingatkan semua anak mengecek tas.', poin: 100,
          efek: { semangat: 7, kompak: 6, fokus: 4 },
          balas: 'Latihan mulai tepat waktu, dan pengingat itu berlaku untuk semua, bukan menunjuk satu anak.' },
        { teks: 'Suruh berlatih tanpa selendang supaya kapok.', poin: 28,
          efek: { semangat: -9, fokus: -4 },
          balas: 'Ia menari dengan tangan kosong dan hati yang lebih kosong lagi.' },
        { teks: 'Pinjamkan selendang sendiri dan menari tanpa selendang.', poin: 70,
          efek: { semangat: 6, fokus: -5 },
          balas: 'Baik hati, tetapi ketua tanpa selendang membuat contoh gerakan sulit diikuti.' } ] },
    { siapa: 'Hujan deras sebelum tampil', butuh: ['tenang', 'badan hangat'],
      teks: 'Hujan turun deras satu jam sebelum penampilan kecil. Anak-anak gelisah, ada yang menangis karena orang tuanya belum datang.',
      opsi: [
        { teks: 'Pemanasan ringan bersama sambil memastikan panitia menghubungi orang tua.', poin: 100,
          efek: { semangat: 8, tenaga: 5, kompak: 8 },
          balas: 'Badan hangat, hati lebih tenang. Hujan reda tepat sebelum giliran mereka.' },
        { teks: 'Suruh semua diam dan duduk rapi sampai dipanggil.', poin: 50,
          efek: { fokus: 3, tenaga: -5, semangat: -4 },
          balas: 'Rapi, tetapi tegang. Badan yang dingin lebih mudah kaku di panggung.' },
        { teks: 'Ikut gelisah dan terus menengok jendela.', poin: 22,
          efek: { semangat: -9, fokus: -6 },
          balas: 'Kegelisahan ketua menular lebih cepat daripada hujan.' } ] },
    { siapa: 'Ingin berhenti menari', butuh: ['didengarkan', 'tidak buru-buru'],
      teks: 'Sesudah latihan seorang anak berbisik ingin berhenti. Katanya ia tidak sepintar yang lain dan hanya memperlambat kelompok.',
      opsi: [
        { teks: 'Duduk bersamanya, dengarkan, dan ceritakan bahwa Mikayla pun pernah vakum.', poin: 100,
          efek: { semangat: 10, kompak: 7 },
          balas: 'Ia pulang dengan janji kecil: datang sekali lagi minggu depan. Kadang itu sudah cukup.' },
        { teks: 'Katakan kelompok memang butuh yang cepat hafal.', poin: 12,
          efek: { semangat: -12, kompak: -8 },
          balas: 'Kalimat itu akan ia ingat jauh lebih lama daripada gerakan tari mana pun.' },
        { teks: 'Langsung laporkan ke pelatih tanpa bicara dengannya.', poin: 54,
          efek: { kompak: -4, semangat: -3 },
          balas: 'Pelatih bisa membantu, tetapi anak itu merasa rahasianya diteruskan begitu saja.' } ] },
    { siapa: 'Perut lapar sebelum latihan', butuh: ['makan', 'tidak diejek'],
      teks: 'Beberapa anak datang langsung dari sekolah tanpa sempat makan. Gerakan mereka lemas dan satu anak mulai pusing.',
      opsi: [
        { teks: 'Jeda dulu: bekal dan air minum dibagi, latihan dimulai lima belas menit lagi.', poin: 100,
          efek: { tenaga: 12, semangat: 7, fokus: 5 },
          balas: 'Latihan yang mulai sedikit terlambat tetapi bertenaga jauh lebih baik daripada latihan tepat waktu yang lemas.' },
        { teks: 'Latihan terus, makan nanti saja sesudah selesai.', poin: 24,
          efek: { tenaga: -12, fokus: -7 },
          balas: 'Badan yang lapar tidak belajar apa-apa, ia hanya bertahan.' },
        { teks: 'Kurangi gerakan jadi menghafal sambil duduk saja.', poin: 64,
          efek: { tenaga: -3, fokus: 4 },
          balas: 'Lebih aman, tetapi perut yang kosong tetap kosong.' } ] }
  ];
  GAMES.pimpin = function (s) {
    var daftar = shuffle(SITUASI_PIMPIN).slice(0, 4 + s.diff);
    var idx = 0, total = 0, kombo = 0, komboMaks = 0;
    var meter = { semangat: 58, fokus: 56, tenaga: 62, kompak: 55 };
    var NAMA = { semangat: 'Semangat', fokus: 'Fokus', tenaga: 'Tenaga', kompak: 'Kompak' };
    var batasMs = s.easy ? 40000 : 28000 - s.diff * 3000;
    var jam = null, menerima = false;

    s.kerangka([['situasi', 'Situasi'], ['kombo', 'Kombo', 'emas']]);
    var meterWrap = el('div'); meterWrap.style.display = 'flex';
    meterWrap.style.flexDirection = 'column'; meterWrap.style.gap = '5px';
    s.body.appendChild(meterWrap);
    var barWaktu = el('div', 'smg-waktu'); var isiWaktu = el('i'); barWaktu.appendChild(isiWaktu);
    s.body.appendChild(barWaktu);
    var panggung = el('div');
    panggung.style.display = 'flex'; panggung.style.flexDirection = 'column'; panggung.style.gap = '10px';
    s.body.appendChild(panggung);

    function gambarMeter() {
      meterWrap.innerHTML = '';
      Object.keys(meter).forEach(function (k) {
        var row = el('div', 'smg-meter-row');
        row.appendChild(el('span', 'smg-meter-nama', NAMA[k]));
        var m = el('div', 'smg-meter');
        m.setAttribute('role', 'img');
        m.setAttribute('aria-label', NAMA[k] + ' kelompok ' + Math.round(meter[k]) + ' dari 100');
        var isi = el('i', meter[k] < 38 ? 'rendah' : meter[k] < 58 ? 'sedang' : '');
        isi.style.width = clamp(meter[k], 0, 100) + '%';
        m.appendChild(isi); row.appendChild(m);
        row.appendChild(el('span', null, String(Math.round(meter[k]))));
        meterWrap.appendChild(row);
      });
      s.chip('situasi', Math.min(idx + 1, daftar.length) + '/' + daftar.length);
      s.chip('kombo', kombo);
    }
    function terapkan(efek) {
      Object.keys(efek || {}).forEach(function (k) { meter[k] = clamp(meter[k] + efek[k], 0, 100); });
    }
    function tampil() {
      var sit = daftar[idx];
      menerima = true; gambarMeter();
      s.status('Latihan berjalan — ambil keputusan sebelum waktunya habis.');
      panggung.innerHTML = '';
      var kartu = el('div', 'smg-card');
      kartu.appendChild(el('div', 'smg-siapa', sit.siapa));
      kartu.appendChild(el('p', null, sit.teks));
      var butuh = el('div', 'smg-kebutuhan');
      butuh.appendChild(el('span', null, 'Butuh:'));
      sit.butuh.forEach(function (b) { butuh.appendChild(el('span', null, b)); });
      kartu.appendChild(butuh);
      panggung.appendChild(kartu);
      var opsiKini = shuffle(sit.opsi);
      opsiKini.forEach(function (o, i) {
        var b = tombol('smg-choice', '', 'Pilihan ' + (i + 1) + ': ' + o.teks);
        b.appendChild(el('strong', null, (i + 1) + '. '));
        b.appendChild(document.createTextNode(o.teks));
        s.on(b, 'click', function () { pilih(sit, o); });
        panggung.appendChild(b);
      });
      s._pimpinOpsi = opsiKini; s._pimpinSit = sit;
      var sisa = batasMs, tLalu = performance.now();
      jam = s.every(function () {
        var now = performance.now(); sisa -= now - tLalu; tLalu = now;
        isiWaktu.style.width = clamp(100 * sisa / batasMs, 0, 100) + '%';
        if (sisa <= 0 && menerima) {
          pilih(sit, { poin: 30, efek: { semangat: -5, fokus: -5 },
            balas: 'Mikayla terlalu lama ragu, dan situasi itu menyelesaikan dirinya sendiri — tidak dengan cara yang baik.' });
        }
      }, 60);
    }
    function pilih(sit, o) {
      if (!menerima || s.state !== 'main') return;
      menerima = false; if (jam) s.hentikan(jam);
      total += o.poin; terapkan(o.efek);
      if (o.poin >= 80) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
      else { kombo = 0; s.sfx('klik'); }
      idx++; gambarMeter();
      panggung.innerHTML = '';
      var kartu = el('div', 'smg-card');
      kartu.appendChild(el('div', 'smg-siapa', sit.siapa));
      kartu.appendChild(el('p', null, sit.teks));
      panggung.appendChild(kartu);
      panggung.appendChild(el('div', 'smg-umpan ' + (o.poin >= 80 ? 'bagus' : o.poin >= 45 ? 'sedang' : 'kurang'), o.balas));
      var lanjut = tombol('smg-btn primary lebar', idx >= daftar.length ? 'Lihat Hasil Latihan' : 'Situasi Berikutnya');
      s.on(lanjut, 'click', function () {
        if (idx >= daftar.length) {
          var rata = (meter.semangat + meter.fokus + meter.tenaga + meter.kompak) / 4;
          s.hasil(total / daftar.length * .76 + rata * .24, komboMaks,
            'Kelompok 3 pulang dengan semangat ' + Math.round(meter.semangat) + ' dan kekompakan ' +
            Math.round(meter.kompak) + '. Memimpin bukan soal berdiri paling depan, melainkan memastikan tidak ada yang tertinggal di belakang.');
        } else tampil();
      });
      panggung.appendChild(lanjut);
      lanjut.focus();
    }
    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (menerima && n >= 1 && n <= 3 && s._pimpinOpsi) {
        e.preventDefault(); pilih(s._pimpinSit, s._pimpinOpsi[n - 1]);
      }
    });
    tampil();
  };

  /* ================= 9. JADWAL — blok hari tanpa bentrok ================= */
  var HARI = [
    { judul: 'Hari sekolah biasa dengan latihan sore',
      slot: [['05.30', 'bangun'], ['07.00', 'pagi'], ['12.30', 'siang'], ['14.00', 'sore awal'],
             ['15.30', 'sore'], ['17.30', 'sore akhir'], ['19.00', 'malam'], ['20.30', 'sebelum tidur']],
      kegiatan: [
        { id: 'sarapan', nama: 'Sarapan di rumah', catatan: 'Perut kosong membuat pelajaran pertama terasa jauh.', ideal: 0, boleh: [1], jenis: 'mangkuk', warna: C.hijau },
        { id: 'sekolah', nama: 'Sekolah', catatan: 'Bel masuk tidak menunggu penari.', ideal: 1, boleh: [], jenis: 'buku', warna: C.biru },
        { id: 'siang', nama: 'Makan siang', catatan: 'Sepulang sekolah, sebelum apa pun yang berat.', ideal: 2, boleh: [3], jenis: 'bungkusan', warna: C.hijauMuda },
        { id: 'istirahat', nama: 'Istirahat dan ganti baju', catatan: 'Badan butuh jeda antara sekolah dan sanggar.', ideal: 3, boleh: [2, 5], jenis: 'tas', warna: C.ungu },
        { id: 'latihan', nama: 'Latihan di sanggar', catatan: 'Kelompok berkumpul sore hari.', ideal: 4, boleh: [5], jenis: 'selendang', warna: C.merah },
        { id: 'pr', nama: 'Mengerjakan PR', catatan: 'Sesudah latihan, sebelum mata terlalu berat.', ideal: 5, boleh: [6, 3], jenis: 'buku', warna: C.merah },
        { id: 'malam', nama: 'Makan malam bersama Ibu', catatan: 'Waktu bercerita yang tidak boleh hilang.', ideal: 6, boleh: [5], jenis: 'mangkuk', warna: C.emasTua },
        { id: 'tidur', nama: 'Siap-siap tidur', catatan: 'Tidur cukup adalah bagian dari latihan.', ideal: 7, boleh: [], jenis: 'kain', warna: C.biru }
      ],
      aturan: [
        ['sarapan', 'sekolah', 'Sarapan sebelum sekolah'],
        ['siang', 'latihan', 'Makan dulu sebelum latihan'],
        ['istirahat', 'latihan', 'Ada jeda sebelum sanggar'],
        ['pr', 'tidur', 'PR selesai sebelum tidur']
      ] },
    { judul: 'Sabtu: pasar, latihan panjang, dan keluarga',
      slot: [['06.00', 'bangun'], ['07.30', 'pagi'], ['10.00', 'pagi akhir'], ['12.30', 'siang'],
             ['14.00', 'sore awal'], ['16.30', 'sore'], ['19.00', 'malam'], ['20.30', 'sebelum tidur']],
      kegiatan: [
        { id: 'sarapan', nama: 'Sarapan bersama Ibu', catatan: 'Sabtu dimulai pelan, tetapi tetap dengan makan.', ideal: 0, boleh: [1], jenis: 'mangkuk', warna: C.hijau },
        { id: 'pasar', nama: 'Menemani Ibu ke pasar', catatan: 'Sayuran paling segar datang pagi-pagi.', ideal: 1, boleh: [2], jenis: 'tas', warna: C.emasTua },
        { id: 'belajar', nama: 'Mengulang pelajaran', catatan: 'Kepala masih segar di pagi akhir.', ideal: 2, boleh: [1, 5], jenis: 'buku', warna: C.biru },
        { id: 'siang', nama: 'Makan siang dan rebahan', catatan: 'Isi tenaga sebelum latihan panjang.', ideal: 3, boleh: [4], jenis: 'bungkusan', warna: C.hijauMuda },
        { id: 'latihan', nama: 'Latihan panjang di sanggar', catatan: 'Sabtu sore awal, semua kelompok datang.', ideal: 4, boleh: [5], jenis: 'selendang', warna: C.merah },
        { id: 'mandi', nama: 'Mandi dan membereskan tas', catatan: 'Selendang basah keringat tidak boleh menginap di tas.', ideal: 5, boleh: [6], jenis: 'tas', warna: C.ungu },
        { id: 'keluarga', nama: 'Makan malam dan bercerita', catatan: 'Ibu ingin dengar cerita latihan hari ini.', ideal: 6, boleh: [5], jenis: 'mangkuk', warna: C.merahMuda },
        { id: 'tidur', nama: 'Siap-siap tidur', catatan: 'Besok masih ada hari yang panjang.', ideal: 7, boleh: [], jenis: 'kain', warna: C.biru }
      ],
      aturan: [
        ['pasar', 'siang', 'Pasar sebelum makan siang'],
        ['siang', 'latihan', 'Makan dulu sebelum latihan panjang'],
        ['latihan', 'mandi', 'Tas dibereskan sesudah latihan'],
        ['keluarga', 'tidur', 'Waktu keluarga sebelum tidur']
      ] },
    { judul: 'Hari pertunjukan kecil di balai warga',
      slot: [['05.30', 'bangun'], ['07.00', 'pagi'], ['12.30', 'siang'], ['14.00', 'sore awal'],
             ['15.30', 'sore'], ['17.00', 'sore akhir'], ['19.30', 'malam'], ['21.00', 'sebelum tidur']],
      kegiatan: [
        { id: 'sarapan', nama: 'Sarapan dan mengecek tas', catatan: 'Kostum dicek pagi ini, bukan di depan panggung.', ideal: 0, boleh: [1], jenis: 'tas', warna: C.hijau },
        { id: 'sekolah', nama: 'Sekolah', catatan: 'Panggung malam ini tidak membatalkan sekolah pagi ini.', ideal: 1, boleh: [], jenis: 'buku', warna: C.biru },
        { id: 'siang', nama: 'Makan siang yang cukup', catatan: 'Penari yang lapar gemetar sebelum musik mulai.', ideal: 2, boleh: [3], jenis: 'mangkuk', warna: C.hijauMuda },
        { id: 'tidursiang', nama: 'Tidur siang sebentar', catatan: 'Dua puluh menit yang menyelamatkan malam ini.', ideal: 3, boleh: [2], jenis: 'kain', warna: C.ungu },
        { id: 'gladi', nama: 'Gladi bersih singkat', catatan: 'Sekali jalan penuh, tidak sampai habis tenaga.', ideal: 4, boleh: [5], jenis: 'selendang', warna: C.merah },
        { id: 'rias', nama: 'Berpakaian dan bersanggul', catatan: 'Butuh waktu dan tangan yang tidak terburu-buru.', ideal: 5, boleh: [4], jenis: 'hiasan', warna: C.emasTua },
        { id: 'tampil', nama: 'Tampil di balai warga', catatan: 'Penonton datang malam hari.', ideal: 6, boleh: [], jenis: 'kipas', warna: C.merahMuda },
        { id: 'tidur', nama: 'Pulang, makan ringan, tidur', catatan: 'Selendang digantung, badan diistirahatkan.', ideal: 7, boleh: [], jenis: 'kain', warna: C.biru }
      ],
      aturan: [
        ['siang', 'gladi', 'Makan cukup sebelum gladi'],
        ['tidursiang', 'gladi', 'Istirahat sebelum tenaga dipakai'],
        ['rias', 'tampil', 'Bersanggul sebelum tampil'],
        ['tampil', 'tidur', 'Tidur sesudah panggung selesai']
      ] }
  ];
  GAMES.jadwal = function (s) {
    var hari = HARI[s.diff === 1 ? 0 : Math.floor(Math.random() * HARI.length)];
    var isi = new Array(hari.slot.length).fill(null);
    var tangan = shuffle(hari.kegiatan.map(function (k) { return k.id; }));
    var pilih = null, selesai = false;
    function keg(id) { return hari.kegiatan.find(function (k) { return k.id === id; }); }

    s.kerangka([['terpasang', 'Terpasang', 'emas']]);
    var kepala = el('div', 'smg-card');
    kepala.appendChild(el('div', 'smg-siapa', hari.judul));
    kepala.appendChild(el('p', 'smg-kecil', 'Pilih kartu kegiatan, lalu pilih blok waktunya. Ketuk blok yang terisi untuk mengangkat kartunya lagi.'));
    s.body.appendChild(kepala);
    var tanganWrap = el('div', 'smg-tangan');
    s.body.appendChild(tanganWrap);
    var jadwalWrap = el('div', 'smg-jadwal');
    s.body.appendChild(jadwalWrap);
    var jalani = tombol('smg-btn primary lebar', 'Jalani Hari Ini');
    s.body.appendChild(jalani);

    function gambar() {
      tanganWrap.innerHTML = '';
      if (!tangan.length) tanganWrap.appendChild(el('p', 'smg-kecil', 'Semua kartu terpasang. Periksa sekali lagi, lalu jalani harinya.'));
      tangan.forEach(function (id) {
        var k = keg(id);
        var b = tombol('smg-tile' + (pilih === id ? ' pilih' : ''), '', 'Kartu ' + k.nama + '. ' + k.catatan);
        b.appendChild(ikonCanvas(k.jenis, k.warna, 34));
        b.appendChild(el('span', null, k.nama));
        s.on(b, 'click', function () {
          pilih = pilih === id ? null : id; s.sfx('klik');
          s.status(pilih ? k.nama + ' — ' + k.catatan : 'Pilih kartu kegiatan.');
          gambar();
        });
        tanganWrap.appendChild(b);
      });
      jadwalWrap.innerHTML = '';
      hari.slot.forEach(function (sl, i) {
        var id = isi[i], k = id ? keg(id) : null;
        var disarankan = s.easy && pilih && (keg(pilih).ideal === i || keg(pilih).boleh.indexOf(i) >= 0);
        var b = tombol('smg-slot' + (k ? '' : ' kosong') + (disarankan ? ' saran' : ''), '',
          'Blok ' + sl[0] + ' ' + sl[1] + (k ? ', berisi ' + k.nama : ', kosong'));
        var jam = el('span', 'smg-jam');
        jam.appendChild(el('span', null, sl[0]));
        jam.appendChild(el('small', null, sl[1]));
        b.appendChild(jam);
        var isiEl = el('span', 'smg-isi-slot');
        isiEl.appendChild(el('strong', null, k ? k.nama : 'masih kosong'));
        if (k) isiEl.appendChild(el('span', 'smg-sub', k.catatan));
        b.appendChild(isiEl);
        s.on(b, 'click', function () { ketukSlot(i); });
        jadwalWrap.appendChild(b);
      });
      s.chip('terpasang', isi.filter(Boolean).length + '/' + hari.slot.length);
      jalani.disabled = tangan.length > 0 || selesai;
    }
    function ketukSlot(i) {
      if (selesai) return;
      if (pilih) {
        var lama = isi[i];
        isi[i] = pilih;
        tangan = tangan.filter(function (id) { return id !== pilih; });
        if (lama) tangan.push(lama);
        pilih = null; s.sfx('klik');
        s.status(tangan.length ? 'Terpasang. Kartu berikutnya?' : 'Harinya penuh. Siap dijalani?', 'bagus');
      } else if (isi[i]) {
        pilih = isi[i]; isi[i] = null; tangan.push(pilih);
        s.status(keg(pilih).nama + ' diangkat lagi. Pilih blok barunya.');
      } else {
        s.status('Pilih dulu kartu kegiatannya di atas.');
        return;
      }
      gambar();
    }
    s.on(jalani, 'click', function () {
      if (tangan.length || selesai) return;
      selesai = true;
      var poin = 0, tepat = 0, masalah = [];
      isi.forEach(function (id, i) {
        var k = keg(id);
        if (k.ideal === i) { poin += 100; tepat++; }
        else if (k.boleh.indexOf(i) >= 0) poin += 68;
        else { poin += 18; masalah.push(k.nama.toLowerCase() + ' di jam ' + hari.slot[i][0]); }
      });
      var aturanBeres = 0;
      hari.aturan.forEach(function (a) {
        if (isi.indexOf(a[0]) < isi.indexOf(a[1])) aturanBeres++;
        else masalah.push('aturan "' + a[2].toLowerCase() + '" terlewat');
      });
      var skor = poin / isi.length * .8 + 100 * aturanBeres / hari.aturan.length * .2;
      s.hasil(skor, tepat, tepat + ' dari ' + isi.length + ' kegiatan di jam terbaiknya dan ' +
        aturanBeres + ' dari ' + hari.aturan.length + ' aturan hari terjaga.' +
        (masalah.length ? ' Yang masih timpang: ' + masalah.slice(0, 3).join('; ') + '.' :
          ' Hari yang tidak pincang: sekolah jalan, perut terisi, latihan dapat tempatnya, dan Ibu tidak ditinggalkan.'));
    });
    s.status('Susun harinya — tidak ada blok yang boleh bentrok.');
    gambar();
  };

  /* ================= 10. BELAJAR — pasangan konsep sekolah ================= */
  var PELAJARAN = [
    ['Fotosintesis', 'Daun membuat makanan dari cahaya matahari, air, dan udara'],
    ['Pecahan', 'Bagian dari satu benda utuh, misalnya tiga per empat'],
    ['Kata kerja', 'Kata yang menunjukkan perbuatan, misalnya menari dan membaca'],
    ['Peta', 'Gambar permukaan bumi yang diperkecil dengan skala'],
    ['Gravitasi', 'Gaya yang menarik benda jatuh ke bumi'],
    ['Paragraf', 'Kumpulan kalimat yang membahas satu gagasan utama'],
    ['Sudut siku-siku', 'Sudut yang besarnya sembilan puluh derajat'],
    ['Ekosistem', 'Makhluk hidup dan lingkungannya yang saling bergantung'],
    ['Kalimat utama', 'Kalimat yang memuat gagasan pokok sebuah paragraf'],
    ['Keliling', 'Jumlah panjang semua sisi sebuah bangun datar'],
    ['Siklus air', 'Air menguap, menjadi awan, turun sebagai hujan, lalu mengalir lagi'],
    ['Kata baku', 'Kata yang sesuai kaidah bahasa Indonesia yang resmi']
  ];
  GAMES.belajar = function (s) {
    var n = s.easy ? 5 : 5 + s.diff;
    var pasangan = shuffle(PELAJARAN).slice(0, n);
    var kartu = [];
    pasangan.forEach(function (p, i) {
      kartu.push({ pasangan: i, jenis: 'istilah', teks: p[0] });
      kartu.push({ pasangan: i, jenis: 'arti', teks: p[1] });
    });
    kartu = shuffle(kartu);
    var terbuka = null, beres = 0, keliru = 0, kombo = 0, komboMaks = 0, sibuk = false;
    var mulai = performance.now();

    s.kerangka([['pasangan', 'Pasangan', 'emas'], ['kombo', 'Kombo'], ['keliru', 'Keliru']]);
    var kisi = el('div', 'smg-grid k3');
    s.body.appendChild(kisi);
    s.body.appendChild(el('p', 'smg-kecil', 'Kartu tebal adalah istilah, kartu panjang adalah artinya. Pilih satu, lalu cari pasangannya.'));
    function hud() { s.chip('pasangan', beres + '/' + n); s.chip('kombo', kombo); s.chip('keliru', keliru); }
    hud(); s.status('Meja belajar sudah rapi. Mulai dari istilah yang paling kamu kenal.');

    var ubin = kartu.map(function (k, i) {
      var b = tombol('smg-tile', '', (k.jenis === 'istilah' ? 'Istilah: ' : 'Arti: ') + k.teks);
      if (k.jenis === 'istilah') {
        b.appendChild(ikonCanvas('buku', [C.merah, C.hijau, C.biru, C.ungu, C.emasTua][k.pasangan % 5], 36));
        b.appendChild(el('span', null, k.teks));
      } else {
        b.style.fontWeight = '400'; b.style.fontSize = '12.5px';
        b.appendChild(el('span', null, k.teks));
      }
      b.appendChild(el('span', 'smg-centang', '✓'));
      s.on(b, 'click', function () { ketuk(i); });
      kisi.appendChild(b);
      return b;
    });
    function ketuk(i) {
      if (sibuk || kartu[i].beres || s.state !== 'main') return;
      if (terbuka === null) {
        terbuka = i; ubin[i].classList.add('pilih'); s.sfx('klik');
        s.status('Sekarang cari pasangannya.');
        return;
      }
      if (terbuka === i) { ubin[i].classList.remove('pilih'); terbuka = null; return; }
      var a = kartu[terbuka], b = kartu[i];
      if (a.pasangan === b.pasangan && a.jenis !== b.jenis) {
        a.beres = b.beres = true; beres++; kombo++; komboMaks = Math.max(komboMaks, kombo);
        [terbuka, i].forEach(function (j) {
          ubin[j].classList.remove('pilih'); ubin[j].classList.add('benar'); ubin[j].disabled = true;
        });
        terbuka = null; s.sfx('benar'); hud();
        s.status('Pasangan tepat' + (kombo >= 3 ? ' — ' + kombo + ' beruntun' : '') + '.', 'bagus');
        if (beres >= n) {
          var detik = (performance.now() - mulai) / 1000;
          var skor = clamp(100 - keliru * (s.easy ? 5 : 8) + (detik < n * 14 ? 4 : 0), 30, 100);
          s.later(function () {
            s.hasil(skor, komboMaks, n + ' pasangan selesai dengan ' + keliru + ' kali keliru dalam ' +
              Math.round(detik) + ' detik. Menghafal tarian dan menghafal pelajaran ternyata memakai otot ingatan yang sama.');
          }, 600);
        }
      } else {
        keliru++; kombo = 0; sibuk = true; s.sfx('salah'); hud();
        ubin[i].classList.add('salah');
        s.status(a.jenis === b.jenis
          ? 'Dua-duanya ' + (a.jenis === 'istilah' ? 'istilah' : 'arti') + '. Cari kartu jenis yang lain.'
          : 'Belum berjodoh. Ingat letaknya, lalu coba lagi.', 'kurang');
        var lama = terbuka; terbuka = null;
        s.later(function () {
          ubin[i].classList.remove('salah'); ubin[lama].classList.remove('pilih'); sibuk = false;
          if (s.easy) {
            var j = kartu.findIndex(function (k) { return k.pasangan === a.pasangan && k.jenis !== a.jenis; });
            if (j >= 0) { ubin[j].classList.add('nyala'); s.later(function () { ubin[j].classList.remove('nyala'); }, 700); }
          }
        }, 620);
      }
    }
  };

  /* ================= 11. KOSTUM — temukan, lalu urutkan ================= */
  var PERLENGKAPAN = [
    { id: 'kain', nama: 'Kain batik', jenis: 'kain', warna: C.hijau, urut: 1, ket: 'dipakai paling dulu' },
    { id: 'kebaya', nama: 'Kebaya', jenis: 'kain', warna: C.merah, urut: 2, ket: 'sesudah kain rapi' },
    { id: 'alas', nama: 'Alas kaki tari', jenis: 'sepatu', warna: C.kayu, urut: 3, ket: 'sebelum rambut ditata' },
    { id: 'sanggul', nama: 'Sanggul', jenis: 'hiasan', warna: C.rambut, urut: 4, ket: 'rambut dirapikan' },
    { id: 'kembang', nama: 'Kembang goyang', jenis: 'hiasan', warna: C.emas, urut: 5, ket: 'dipasang di sanggul' },
    { id: 'selendang', nama: 'Selendang', jenis: 'selendang', warna: C.emas, urut: 6, ket: 'diselempangkan menjelang tampil' },
    { id: 'kipas', nama: 'Kipas', jenis: 'kipas', warna: C.merahMuda, urut: 7, ket: 'terakhir dipegang' }
  ];
  var PENGECOH = [
    { id: 'payung', nama: 'Payung', jenis: 'payung', warna: C.biru },
    { id: 'bola', nama: 'Bola', jenis: 'bola', warna: C.merahMuda },
    { id: 'topi', nama: 'Topi', jenis: 'topi', warna: C.emasTua },
    { id: 'buku', nama: 'Buku catatan', jenis: 'buku', warna: C.hijau },
    { id: 'sisir', nama: 'Sisir', jenis: 'sisir', warna: C.ungu },
    { id: 'kotak', nama: 'Kotak bekal', jenis: 'kotak', warna: C.kayu },
    { id: 'tas', nama: 'Tas sekolah', jenis: 'tas', warna: C.biru }
  ];
  GAMES.kostum = function (s) {
    var perlu = PERLENGKAPAN.filter(function (p) {
      if (s.easy) return ['kain', 'kebaya', 'sanggul', 'kembang', 'selendang'].indexOf(p.id) >= 0;
      if (s.diff === 3) return true;
      return p.id !== 'alas';
    });
    var barang = shuffle(perlu.concat(shuffle(PENGECOH).slice(0, s.easy ? 5 : 7)));
    var ketemu = [], keliru = 0, fase = 1, urutanBenar = 0, keliruUrut = 0, komboMaks = 0;

    s.kerangka([['fase', 'Tahap'], ['ketemu', 'Terkumpul', 'emas'], ['keliru', 'Keliru']]);
    var daftarWrap = el('div', 'smg-card');
    s.body.appendChild(daftarWrap);
    var kisi = el('div', 'smg-grid k4');
    s.body.appendChild(kisi);

    function hud() {
      s.chip('fase', fase + '/2');
      s.chip('ketemu', fase === 1 ? ketemu.length + '/' + perlu.length : urutanBenar + '/' + perlu.length);
      s.chip('keliru', keliru + keliruUrut);
    }
    function gambarDaftar() {
      daftarWrap.innerHTML = '';
      daftarWrap.appendChild(el('div', 'smg-siapa',
        fase === 1 ? 'Daftar perlengkapan panggung' : 'Urutkan persiapannya'));
      if (fase === 1) {
        var ul = el('ul', 'smg-daftar');
        perlu.forEach(function (p) {
          ul.appendChild(el('li', ketemu.indexOf(p.id) >= 0 ? 'beres' : '', p.nama));
        });
        daftarWrap.appendChild(ul);
      } else {
        daftarWrap.appendChild(el('p', 'smg-kecil',
          'Ketuk perlengkapan sesuai urutan memakainya, dari yang paling dulu sampai yang terakhir dipegang.' +
          (s.easy ? ' Petunjuk kecil ada di bawah tiap barang.' : '')));
      }
    }
    function gambarKisi() {
      kisi.innerHTML = '';
      var tampil = fase === 1 ? barang : shuffle(perlu.slice());
      if (fase === 2 && !s._kostumUrutan) s._kostumUrutan = tampil;
      if (fase === 2) tampil = s._kostumUrutan;
      tampil.forEach(function (p) {
        var sudah = fase === 1 ? ketemu.indexOf(p.id) >= 0 : p._nomor != null;
        var b = tombol('smg-tile' + (sudah ? ' benar' : ''), '', p.nama + (sudah ? ', sudah dipilih' : ''));
        b.appendChild(ikonCanvas(p.jenis, p.warna, 48));
        b.appendChild(el('span', null, p.nama));
        if (fase === 2 && s.easy) b.appendChild(el('span', 'smg-sub', p.ket));
        if (fase === 2 && p._nomor != null) b.appendChild(el('span', 'smg-nomor', String(p._nomor)));
        b.appendChild(el('span', 'smg-centang', '✓'));
        b.disabled = sudah;
        s.on(b, 'click', function () { fase === 1 ? ambil(p, b) : urutkan(p, b); });
        kisi.appendChild(b);
      });
      gambarDaftar(); hud();
    }
    function ambil(p, b) {
      if (perlu.indexOf(p) >= 0) {
        ketemu.push(p.id); s.sfx('benar');
        s.status(p.nama + ' ketemu.', 'bagus');
        gambarKisi();
        if (ketemu.length >= perlu.length) {
          fase = 2; s._kostumUrutan = null;
          perlu.forEach(function (x) { delete x._nomor; });
          s.later(function () {
            s.status('Semua terkumpul. Sekarang urutkan persiapannya.');
            gambarKisi();
          }, 700);
        }
      } else {
        keliru++; s.sfx('salah'); b.classList.add('salah');
        s.status(p.nama + ' tidak naik panggung malam ini.', 'kurang');
        hud();
        s.later(function () { b.classList.remove('salah'); b.classList.add('selesai'); b.disabled = true; }, 450);
      }
    }
    function urutkan(p, b) {
      var urutTersusun = perlu.slice().sort(function (a, c) { return a.urut - c.urut; });
      if (p === urutTersusun[urutanBenar]) {
        urutanBenar++; p._nomor = urutanBenar; komboMaks = Math.max(komboMaks, urutanBenar);
        s.sfx('benar');
        s.status(p.nama + ' — ' + p.ket + '.', 'bagus');
        gambarKisi();
        if (urutanBenar >= perlu.length) {
          var skor = clamp(100 - keliru * 6 - keliruUrut * (s.easy ? 5 : 9), 35, 100);
          perlu.forEach(function (x) { delete x._nomor; });
          s.later(function () {
            s.hasil(skor, komboMaks, 'Perlengkapan lengkap dan urut, dengan ' + (keliru + keliruUrut) +
              ' kali keliru. Penari yang persiapannya rapi naik panggung dengan kepala yang tenang.');
          }, 650);
        }
      } else {
        keliruUrut++; s.sfx('salah'); b.classList.add('salah'); hud();
        s.status('Belum giliran ' + p.nama.toLowerCase() + '. Pikirkan apa yang harus rapi lebih dulu.', 'kurang');
        s.later(function () { b.classList.remove('salah'); }, 450);
      }
    }
    perlu.forEach(function (x) { delete x._nomor; });
    s.status('Ruang ganti penuh barang. Temukan yang ada di daftar.');
    gambarKisi();
  };

  /* ================= 12. JAJAN — anggaran, kenyang, dan minum ================= */
  var WARUNG = [
    { nama: 'Nasi uduk', harga: 8000, kenyang: 55, hidrasi: 5, jenis: 'bungkusan', warna: C.hijau, segar: false, ket: 'nasi gurih, telur, dan sambal' },
    { nama: 'Lontong sayur', harga: 7000, kenyang: 48, hidrasi: 12, jenis: 'mangkuk', warna: C.hijauMuda, segar: true, ket: 'sayur labu dan kuah hangat' },
    { nama: 'Bubur kacang hijau', harga: 6000, kenyang: 38, hidrasi: 18, jenis: 'mangkuk', warna: C.hijau, segar: true, ket: 'manis dan mengenyangkan' },
    { nama: 'Roti isi', harga: 5000, kenyang: 32, hidrasi: 0, jenis: 'roti', warna: C.emasTua, segar: false, ket: 'praktis dibawa ke sanggar' },
    { nama: 'Telur rebus', harga: 3000, kenyang: 20, hidrasi: 0, jenis: 'kotak', warna: C.kayu, segar: false, ket: 'kecil, tetapi bertenaga' },
    { nama: 'Pisang', harga: 3000, kenyang: 18, hidrasi: 8, jenis: 'buah', warna: C.emas, segar: true, ket: 'teman latihan yang setia' },
    { nama: 'Buah potong', harga: 5000, kenyang: 14, hidrasi: 24, jenis: 'buah', warna: C.merahMuda, segar: true, ket: 'semangka dan pepaya dingin' },
    { nama: 'Kerupuk', harga: 2000, kenyang: 8, hidrasi: 0, jenis: 'bungkusan', warna: C.emasTua, segar: false, ket: 'renyah, bukan makan utama' },
    { nama: 'Air mineral', harga: 4000, kenyang: 0, hidrasi: 45, jenis: 'botol', warna: C.biru, segar: false, ket: 'botol besar untuk latihan' },
    { nama: 'Es teh', harga: 4000, kenyang: 4, hidrasi: 34, jenis: 'gelas', warna: '#a96a2c', segar: false, ket: 'segar sesudah jalan kaki' },
    { nama: 'Susu kotak', harga: 6000, kenyang: 16, hidrasi: 22, jenis: 'kotak', warna: C.biru, segar: false, ket: 'minum sekaligus mengganjal' },
    { nama: 'Jus jeruk', harga: 7000, kenyang: 12, hidrasi: 38, jenis: 'gelas', warna: '#d97b2f', segar: true, ket: 'diperas di depan warung' }
  ];
  GAMES.jajan = function (s) {
    var anggaran = s.easy ? 20000 : [0, 18000, 15000, 14000][s.diff];
    var targetK = s.easy ? 50 : [0, 55, 60, 65][s.diff];
    var targetH = s.easy ? 30 : [0, 35, 40, 42][s.diff];
    var dipilih = new Set();
    var lapar = s.sim && typeof s.sim.kenyang === 'number' && s.sim.kenyang < 35;

    s.kerangka([['uang', 'Uang saku', 'emas'], ['sisa', 'Sisa']]);
    var kepala = el('div', 'smg-card');
    kepala.appendChild(el('div', 'smg-siapa', 'Warung depan sanggar'));
    kepala.appendChild(el('p', 'smg-kecil',
      (lapar ? 'Perut sudah berbunyi sejak pelajaran terakhir. ' : '') +
      'Latihan sore butuh perut kenyang (minimal ' + targetK + ') dan cukup minum (minimal ' + targetH +
      '). Kalau uangnya tidak cukup, makanan di rumah selalu ada — ini latihan merencanakan, bukan ujian menahan lapar.'));
    s.body.appendChild(kepala);
    var meterWrap = el('div');
    meterWrap.style.display = 'flex'; meterWrap.style.flexDirection = 'column'; meterWrap.style.gap = '5px';
    s.body.appendChild(meterWrap);
    var kisi = el('div', 'smg-grid k3');
    s.body.appendChild(kisi);
    var bayar = tombol('smg-btn primary lebar', 'Bayar dan Makan');
    s.body.appendChild(bayar);

    function total() {
      var t = { harga: 0, kenyang: 0, hidrasi: 0, segar: 0 };
      dipilih.forEach(function (i) {
        t.harga += WARUNG[i].harga; t.kenyang += WARUNG[i].kenyang;
        t.hidrasi += WARUNG[i].hidrasi; if (WARUNG[i].segar) t.segar++;
      });
      return t;
    }
    function meterBaris(nama, nilai, target) {
      var row = el('div', 'smg-meter-row');
      row.appendChild(el('span', 'smg-meter-nama', nama));
      var m = el('div', 'smg-meter');
      m.setAttribute('role', 'img');
      m.setAttribute('aria-label', nama + ' ' + nilai + ', kebutuhan minimal ' + target);
      var zona = el('span', 'smg-zona');
      zona.style.left = target + '%'; zona.style.width = (100 - target) + '%';
      m.appendChild(zona);
      var isi = el('i', nilai >= target ? '' : nilai >= target * .6 ? 'sedang' : 'rendah');
      isi.style.width = clamp(nilai, 0, 100) + '%';
      m.appendChild(isi); row.appendChild(m);
      row.appendChild(el('span', null, nilai + '/' + target));
      return row;
    }
    function gambar() {
      var t = total();
      s.chip('uang', rupiah(anggaran));
      s.chip('sisa', rupiah(anggaran - t.harga));
      meterWrap.innerHTML = '';
      meterWrap.appendChild(meterBaris('Kenyang', t.kenyang, targetK));
      meterWrap.appendChild(meterBaris('Cukup minum', t.hidrasi, targetH));
      kisi.innerHTML = '';
      WARUNG.forEach(function (b, i) {
        var on = dipilih.has(i);
        var btn = tombol('smg-tile' + (on ? ' pilih' : ''), '',
          b.nama + ', ' + rupiah(b.harga) + ', kenyang ' + b.kenyang + ', minum ' + b.hidrasi + '. ' + b.ket);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.appendChild(ikonCanvas(b.jenis, b.warna, 46));
        btn.appendChild(el('span', null, b.nama));
        btn.appendChild(el('span', 'smg-harga', rupiah(b.harga)));
        btn.appendChild(el('span', 'smg-sub', 'kenyang ' + b.kenyang + ' · minum ' + b.hidrasi));
        btn.appendChild(el('span', 'smg-centang', '✓'));
        s.on(btn, 'click', function () {
          if (dipilih.has(i)) dipilih.delete(i); else dipilih.add(i);
          s.sfx('klik');
          var t2 = total();
          s.status(t2.harga > anggaran
            ? 'Melewati uang saku ' + rupiah(t2.harga - anggaran) + '. Tukar salah satu, atau andalkan makanan rumah.'
            : t2.kenyang >= targetK && t2.hidrasi >= targetH
              ? 'Kenyang dan cukup minum. Siap latihan.'
              : b.ket + '.');
          gambar();
        });
        kisi.appendChild(btn);
      });
      bayar.disabled = !dipilih.size || t.harga > anggaran;
      bayar.textContent = t.harga > anggaran ? 'Melewati Uang Saku' : 'Bayar dan Makan (' + rupiah(t.harga) + ')';
    }
    s.on(bayar, 'click', function () {
      var t = total();
      if (!dipilih.size || t.harga > anggaran) return;
      var skor = 42 * clamp(t.kenyang / targetK, 0, 1) + 38 * clamp(t.hidrasi / targetH, 0, 1);
      if (dipilih.size >= 3) skor += 8;                 /* beragam, bukan satu barang saja */
      if (t.segar) skor += 7;                           /* ada buah atau sayur */
      skor += Math.min(5, (anggaran - t.harga) / 1500); /* sisa kecil untuk tabungan */
      var nama = Array.from(dipilih).map(function (i) { return WARUNG[i].nama.toLowerCase(); }).join(', ');
      s.hasil(clamp(skor, 0, 100), dipilih.size,
        'Pilihanmu: ' + nama + ' seharga ' + rupiah(t.harga) + '. Kenyang ' + t.kenyang +
        ', minum ' + t.hidrasi + '. Badan yang diberi makan dengan baik menari lebih lama dan pulih lebih cepat.');
    });
    s.status('Pilih makanan dan minuman untuk latihan sore ini.');
    gambar();
  };

  /* ================= 13. PERJALANAN — rute Jakarta, hindari macet ================= */
  var SIMPUL = [
    { id: 'rumah', nama: 'Rumah', x: 9, y: 80 },
    { id: 'pasar', nama: 'Pasar', x: 26, y: 58 },
    { id: 'halte', nama: 'Halte', x: 20, y: 24 },
    { id: 'stasiun', nama: 'Stasiun', x: 44, y: 16 },
    { id: 'perempatan', nama: 'Perempatan', x: 48, y: 52 },
    { id: 'jembatan', nama: 'Jembatan', x: 42, y: 86 },
    { id: 'taman', nama: 'Taman', x: 69, y: 30 },
    { id: 'balai', nama: 'Balai Warga', x: 70, y: 76 },
    { id: 'sanggar', nama: 'Sanggar', x: 91, y: 52 }
  ];
  var RUAS = [
    ['rumah', 'pasar', 6, 'jalan kampung'], ['rumah', 'halte', 8, 'trotoar besar'],
    ['rumah', 'jembatan', 10, 'pinggir kali'], ['pasar', 'halte', 5, 'gang pasar'],
    ['pasar', 'perempatan', 7, 'jalan raya'], ['halte', 'stasiun', 7, 'bus kota'],
    ['stasiun', 'taman', 8, 'kereta lalu jalan'], ['stasiun', 'perempatan', 9, 'angkot'],
    ['perempatan', 'taman', 7, 'jalan raya'], ['perempatan', 'balai', 8, 'jalan warga'],
    ['perempatan', 'jembatan', 6, 'turunan kali'], ['jembatan', 'balai', 9, 'pinggir kali'],
    ['taman', 'balai', 6, 'jalan taman'], ['taman', 'sanggar', 9, 'jalan raya'],
    ['balai', 'sanggar', 8, 'gang sanggar']
  ];
  GAMES.perjalanan = function (s) {
    var hujan = s.sim && /hujan/i.test(String(s.sim.cuaca || ''));
    var batas = (s.easy ? 52 : [0, 47, 44, 41][s.diff]) + (hujan ? 5 : 0);
    var kini = 'rumah', menit = 0, langkah = 0, jejak = ['rumah'], macetDihindari = 0;
    var macet = new Set();
    function kunci(a, b) { return [a, b].sort().join('-'); }
    function acakMacet(awal) {
      var n = s.easy ? 2 : 2 + s.diff;
      var kandidat = shuffle(RUAS.filter(function (r) { return r[3].indexOf('jalan raya') >= 0 || r[3] === 'angkot' || awal; }));
      macet = new Set(kandidat.slice(0, n).map(function (r) { return kunci(r[0], r[1]); }));
    }
    acakMacet(true);
    function simpul(id) { return SIMPUL.find(function (x) { return x.id === id; }); }
    function tetangga() {
      return RUAS.filter(function (r) { return r[0] === kini || r[1] === kini; }).map(function (r) {
        var tujuan = r[0] === kini ? r[1] : r[0];
        var kena = macet.has(kunci(r[0], r[1]));
        return { tujuan: tujuan, menit: r[2] + (kena ? (hujan ? 10 : 8) : 0), dasar: r[2], macet: kena, lewat: r[3] };
      });
    }

    s.kerangka([['menit', 'Perjalanan', 'emas'], ['batas', 'Latihan mulai'], ['di', 'Di']]);
    var wrap = el('div', 'smg-peta-wrap');
    var canvas = document.createElement('canvas');
    canvas.className = 'smg-canvas'; canvas.width = 480; canvas.height = 300;
    canvas.setAttribute('aria-hidden', 'true');
    wrap.appendChild(canvas);
    s.body.appendChild(wrap);
    var pilihanWrap = el('div');
    pilihanWrap.style.display = 'flex'; pilihanWrap.style.flexDirection = 'column'; pilihanWrap.style.gap = '8px';
    s.body.appendChild(pilihanWrap);
    var ctx = canvas.getContext('2d');
    var tombolSimpul = {};

    function gambarPeta() {
      px(ctx, 0, 0, 480, 300, hujan ? '#c9d2c8' : '#e6d9b4');
      /* kali yang berkelok */
      ctx.strokeStyle = '#7fa8b8'; ctx.lineWidth = 16; ctx.beginPath();
      ctx.moveTo(0, 282); ctx.bezierCurveTo(130, 240, 190, 300, 300, 262);
      ctx.bezierCurveTo(380, 236, 430, 272, 480, 252); ctx.stroke();
      /* blok-blok kota */
      for (var i = 0; i < 46; i++) {
        var x = (i * 97) % 460, y = (i * 61) % 250;
        px(ctx, x, y, 18 + (i % 3) * 8, 12 + (i % 4) * 5, i % 5 ? 'rgba(185,154,106,.55)' : 'rgba(45,122,99,.4)');
      }
      function P(id) { var n = simpul(id); return { x: n.x / 100 * 480, y: n.y / 100 * 300 }; }
      RUAS.forEach(function (r) {
        var a = P(r[0]), b = P(r[1]), kena = macet.has(kunci(r[0], r[1]));
        var dilalui = jejak.some(function (j, i) { return i && kunci(jejak[i - 1], j) === kunci(r[0], r[1]); });
        ctx.strokeStyle = dilalui ? C.hijau : kena ? C.merah : '#fff6e1';
        ctx.lineWidth = dilalui ? 7 : 6;
        ctx.setLineDash(kena && !dilalui ? [7, 6] : []);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = 'rgba(94,59,32,.5)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        var mnt = r[2] + (kena ? (hujan ? 10 : 8) : 0);
        ctx.font = 'bold 12px Verdana, sans-serif'; ctx.textAlign = 'center';
        px(ctx, (a.x + b.x) / 2 - 13, (a.y + b.y) / 2 - 9, 26, 17, kena ? '#f3c9bc' : 'rgba(255,250,240,.92)');
        ctx.fillStyle = kena ? C.marun : '#5e3b20';
        ctx.fillText(String(mnt), (a.x + b.x) / 2, (a.y + b.y) / 2 + 4);
      });
      if (hujan) {
        ctx.strokeStyle = 'rgba(61,110,138,.65)'; ctx.lineWidth = 2;
        for (var h = 0; h < 60; h++) {
          var hx = (h * 83) % 480, hy = (h * 47) % 290;
          ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - 4, hy + 11); ctx.stroke();
        }
      }
    }
    function gambar() {
      gambarPeta();
      var bisa = tetangga();
      SIMPUL.forEach(function (n) {
        var b = tombolSimpul[n.id];
        if (!b) {
          b = tombol('smg-simpul', n.nama);
          b.style.left = n.x + '%'; b.style.top = n.y + '%';
          wrap.appendChild(b); tombolSimpul[n.id] = b;
          s.on(b, 'click', function () {
            var t = tetangga().find(function (x) { return x.tujuan === n.id; });
            if (t) jalan(t);
          });
        }
        var t2 = bisa.find(function (x) { return x.tujuan === n.id; });
        b.className = 'smg-simpul' + (n.id === kini ? ' kini' : n.id === 'sanggar' ? ' tujuan' : t2 ? ' bisa' : jejak.indexOf(n.id) >= 0 ? ' lewat' : '');
        b.disabled = !t2;
        b.setAttribute('aria-label', n.nama + (n.id === kini ? ', kamu di sini'
          : t2 ? ', ' + t2.menit + ' menit lewat ' + t2.lewat + (t2.macet ? ', sedang macet' : ', lancar')
          : n.id === 'sanggar' ? ', tujuan' : ''));
      });
      s.chip('menit', menit + ' menit');
      s.chip('batas', batas + ' menit');
      s.chip('di', simpul(kini).nama);
      pilihanWrap.innerHTML = '';
      bisa.slice().sort(function (a, b) { return a.menit - b.menit; }).forEach(function (t) {
        var b = tombol('smg-choice', '',
          'Ke ' + simpul(t.tujuan).nama + ', ' + t.menit + ' menit lewat ' + t.lewat + (t.macet ? ', macet' : ', lancar'));
        b.appendChild(el('strong', null, 'Ke ' + simpul(t.tujuan).nama + ' — ' + t.menit + ' menit'));
        b.appendChild(el('span', 'smg-sub', 'lewat ' + t.lewat + (t.macet ? ' · sedang macet, biasanya ' + t.dasar + ' menit' : ' · lancar')));
        s.on(b, 'click', function () { jalan(t); });
        pilihanWrap.appendChild(b);
      });
    }
    function jalan(t) {
      if (s.state !== 'main') return;
      var adaMacetLain = tetangga().some(function (x) { return x.macet; });
      if (adaMacetLain && !t.macet) macetDihindari++;
      menit += t.menit; langkah++; kini = t.tujuan; jejak.push(kini);
      s.sfx(t.macet ? 'salah' : 'klik');
      if (kini === 'sanggar' || langkah >= 11) {
        var sampai = kini === 'sanggar';
        var skor = !sampai ? 25
          : clamp(104 - Math.max(0, menit - 28) * 2.1 - Math.max(0, menit - batas) * 2.4, 30, 100);
        gambar();
        s.later(function () {
          s.hasil(skor, macetDihindari, sampai
            ? 'Sampai di sanggar dalam ' + menit + ' menit' +
              (menit <= batas ? ', sebelum latihan mulai.' : ', sedikit sesudah latihan mulai — Kak Lia hanya mengangguk, Jakarta memang begitu.') +
              ' Rute: ' + jejak.map(function (j) { return simpul(j).nama; }).join(' → ') + '.'
            : 'Jalannya berputar terlalu jauh dan latihan keburu mulai. Besok coba rute yang lebih sederhana.');
        }, 550);
        return;
      }
      /* kemacetan Jakarta berpindah */
      if (Math.random() < .75) acakMacet(false);
      s.status('Di ' + simpul(kini).nama + ', ' + menit + ' menit berlalu.' +
        (t.macet ? ' Ruas tadi memang macet.' : '') + ' Kemacetan mungkin sudah berpindah.',
        t.macet ? 'kurang' : '');
      gambar();
    }
    s.status(hujan
      ? 'Hujan sore ini. Ruas merah putus-putus sedang macet — pilih persimpangan berikutnya.'
      : 'Ruas merah putus-putus sedang macet. Angka di peta adalah menitnya.');
    gambar();
  };

  /* ================= 14. PEMULIHAN — napas, dan berani berhenti ================= */
  GAMES.pemulihan = function (s) {
    var nyeriAwal = s.sim && s.sim.cedera && s.sim.cedera.status && s.sim.cedera.status !== 'sehat';
    var rencana = s.easy
      ? ['napas', 'napas', 'nyeri', 'napas', 'napas']
      : ['napas', 'napas', 'nyeri', 'napas', 'napas', 'nyeri', 'napas'].slice(0, 5 + s.diff);
    var GERAKAN_LEMBUT = [
      'Putar pergelangan kaki pelan-pelan, tanpa dipaksa.',
      'Rentangkan selendang di pangkuan dan luruskan punggung.',
      'Gerakkan bahu naik, lalu jatuhkan dengan embusan napas.',
      'Luruskan kaki dan goyangkan jari-jari kaki.',
      'Tolehkan kepala ke kiri dan kanan sepelan musik yang jauh.',
      'Pijat betis dengan telapak tangan, ringan saja.'
    ];
    var NYERI = [
      'Pergelangan kaki mulai berdenyut. Gerakan berikutnya menunggu — tetapi badanmu bicara lebih dulu.',
      'Ada nyeri tajam kecil saat kaki diluruskan. Ini bukan saatnya membuktikan apa-apa.',
      'Betis terasa panas dan menegang. Latihan pemulihan pun punya batas.'
    ];
    var idx = 0, poin = 0, berhentiTepat = 0, kombo = 0, komboMaks = 0;
    var fase = 'siap', faseMs = 0, faseTotal = 1, ditahan = false;
    var benarMs = 0, totalMs = 0, jam = null, nyeriKe = 0, gerakKe = 0;

    s.kerangka([['ronde', 'Tahap'], ['berhenti', 'Berhenti tepat', 'emas']]);
    var canvas = document.createElement('canvas');
    canvas.className = 'smg-canvas'; canvas.width = 480; canvas.height = 250;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Lingkaran napas yang membesar saat menarik napas dan mengecil saat mengembuskannya');
    s.body.appendChild(canvas);
    var kartu = el('div', 'smg-card');
    var teksKartu = el('p', 'smg-instruksi');
    kartu.appendChild(teksKartu);
    s.body.appendChild(kartu);
    var baris = el('div', 'smg-tahan');
    var bNapas = tombol('', 'Tahan: Tarik Napas', 'Tahan tombol ini selama lingkaran membesar, lepaskan saat mengecil');
    var bStop = tombol('', 'Berhenti dan Istirahat', 'Berhenti dan istirahat sekarang');
    bStop.style.borderColor = C.merah;
    baris.appendChild(bNapas); baris.appendChild(bStop);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'smg-kecil', 'Tahan Spasi untuk napas, tekan B untuk berhenti. Berhenti saat nyeri bukan kegagalan.'));
    var ctx = canvas.getContext('2d');

    function hud() {
      s.chip('ronde', Math.min(idx + 1, rencana.length) + '/' + rencana.length);
      s.chip('berhenti', berhentiTepat);
    }
    function gambar(besar, warna) {
      px(ctx, 0, 0, 480, 250, '#e9e2c8');
      for (var i = 0; i < 480; i += 34) px(ctx, i, 0, 3, 196, 'rgba(138,90,51,.16)');
      px(ctx, 0, 204, 480, 46, '#b98a55');
      for (var l = 0; l < 480; l += 46) px(ctx, l, 204, 3, 46, '#a97c48');
      /* tikar */
      px(ctx, 58, 210, 150, 26, '#7fae6d'); px(ctx, 58, 210, 150, 5, C.hijau);
      for (var t = 0; t < 8; t++) px(ctx, 66 + t * 18, 210, 4, 26, 'rgba(31,92,77,.45)');
      gambarPenari(ctx, 132, 234, 2.7, { angkat: .15, kebaya: C.hijau, kain: C.kayu, selendang: C.krem });
      /* lingkaran napas berlapis */
      var r = 26 + besar * 58;
      [[r + 22, .18], [r + 11, .34], [r, .9]].forEach(function (lapis) {
        ctx.globalAlpha = lapis[1];
        ctx.strokeStyle = warna; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(330, 118, lapis[0], 0, 7); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = warna;
      ctx.beginPath(); ctx.arc(330, 118, 9 + besar * 7, 0, 7); ctx.fill();
      /* daun-daun kecil */
      for (var d = 0; d < 9; d++) {
        var a = d / 9 * Math.PI * 2 + besar * .5;
        px(ctx, 330 + Math.cos(a) * (r + 34) - 4, 118 + Math.sin(a) * (r + 34) - 3, 9, 6, d % 2 ? C.hijauMuda : '#7fae6d');
      }
    }
    function setTahan(v) {
      ditahan = v;
      bNapas.classList.toggle('ditekan', v);
      if (v && fase === 'nyeri') selesaiNyeri(false, 'dipaksa');
    }
    s.on(bNapas, 'pointerdown', function (e) { e.preventDefault(); setTahan(true); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      s.on(bNapas, ev, function () { setTahan(false); });
    });
    s.on(bStop, 'click', function () {
      if (fase === 'nyeri') selesaiNyeri(true);
      else s.status('Belum ada nyeri. Lanjutkan napasnya pelan-pelan — dan tetap dengarkan badanmu.');
    });
    s.keys(function (e) {
      if ((e.code === 'Space' || e.key === ' ') && !e.repeat) { e.preventDefault(); setTahan(true); }
      if (String(e.key).toLowerCase() === 'b') {
        e.preventDefault();
        if (fase === 'nyeri') selesaiNyeri(true);
      }
    });
    s.on(document, 'keyup', function (e) {
      if (e.code === 'Space' || e.key === ' ') setTahan(false);
    });

    function berikutnya() {
      idx++; hud();
      if (idx >= rencana.length) {
        if (jam) s.hentikan(jam);
        s.hasil(poin / rencana.length, komboMaks,
          'Sesi pulih selesai, dengan ' + berhentiTepat + ' kali berhenti tepat saat badan memintanya. ' +
          'Pulih bukan menunggu sampai boleh memaksa lagi — pulih adalah belajar mendengar lebih awal.');
        return;
      }
      s.later(mulai, 850);
    }
    function selesaiNyeri(berhenti, sebab) {
      if (fase !== 'nyeri') return;
      fase = 'jeda';
      if (jam) { s.hentikan(jam); jam = null; }
      setTahanVisual(false);
      if (berhenti) {
        poin += 100; berhentiTepat++; kombo++; komboMaks = Math.max(komboMaks, kombo);
        s.sfx('benar');
        s.status('Tepat. Kamu berhenti sebelum nyerinya jadi cedera baru.', 'bagus');
        teksKartu.textContent = 'Duduk, minum, dan biarkan kakinya tenang. Kak Lia mengangguk dari jauh: begitu caranya.';
      } else if (sebab === 'dipaksa') {
        poin += 18; kombo = 0; s.sfx('salah');
        s.status('Gerakannya dipaksa melewati nyeri. Badan mengingat yang seperti itu.', 'kurang');
        teksKartu.textContent = 'Nyeri bukan lawan yang harus dikalahkan. Lain kali berhenti, lalu ceritakan ke pelatih atau Ibu.';
      } else {
        poin += 58; kombo = 0;
        s.status('Kamu ragu cukup lama. Tidak dipaksa, tetapi belum sungguh berhenti.');
        teksKartu.textContent = 'Berhenti dengan jelas lebih baik daripada menggantung di tengah-tengah.';
      }
      gambar(.25, berhenti ? C.hijauMuda : C.merahMuda);
      hud();
      s.later(berikutnya, 1500);
    }
    function setTahanVisual(v) { ditahan = v; bNapas.classList.toggle('ditekan', v); }

    function mulai() {
      hud();
      if (rencana[idx] === 'nyeri') {
        fase = 'nyeri';
        teksKartu.textContent = NYERI[nyeriKe++ % NYERI.length];
        s.status('Nyeri muncul. Apa yang dilakukan penari yang ingin menari lama?', 'kurang');
        gambar(.55, C.merahMuda);
        var sisa = s.easy ? 7000 : 5200;
        jam = s.every(function () {
          sisa -= 60;
          gambar(.45 + Math.sin(sisa / 220) * .12, C.merahMuda);
          if (sisa <= 0) selesaiNyeri(false, 'ragu');
        }, 60);
        bStop.focus();
        return;
      }
      /* satu napas penuh: tarik (tahan), lalu embuskan (lepas) */
      fase = 'tarik';
      benarMs = 0; totalMs = 0;
      faseTotal = s.easy ? 2600 : 2300; faseMs = 0;
      teksKartu.textContent = GERAKAN_LEMBUT[gerakKe++ % GERAKAN_LEMBUT.length] +
        (nyeriAwal && idx === 0 ? ' Pelan saja, badanmu sedang pulih.' : '');
      s.status('Tahan tombolnya — tarik napas mengikuti lingkaran.');
      var tLalu = performance.now();
      jam = s.every(function () {
        var now = performance.now(), dt = Math.min(90, now - tLalu);
        tLalu = now; faseMs += dt; totalMs += dt;
        var seharusnyaDitahan = fase === 'tarik';
        if (ditahan === seharusnyaDitahan) benarMs += dt;
        var p = clamp(faseMs / faseTotal, 0, 1);
        gambar(fase === 'tarik' ? p : 1 - p, fase === 'tarik' ? C.hijauMuda : C.biru);
        if (faseMs >= faseTotal) {
          if (fase === 'tarik') {
            fase = 'embus'; faseMs = 0; faseTotal = s.easy ? 3200 : 2900;
            s.status('Lepaskan — embuskan lebih pelan daripada menariknya.');
            s.note(4, .1);
          } else {
            s.hentikan(jam); jam = null; fase = 'jeda';
            var nilai = Math.round(100 * benarMs / Math.max(1, totalMs));
            poin += nilai;
            if (nilai >= 72) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
            else kombo = 0;
            s.status(nilai >= 85 ? 'Napas yang utuh dan tenang.'
              : nilai >= 60 ? 'Cukup mengikuti. Bahunya turun sedikit lagi.'
              : 'Napasnya masih terburu-buru. Tidak apa-apa, coba tahap berikutnya.',
              nilai >= 60 ? 'bagus' : '');
            s.later(berikutnya, 1100);
          }
        }
      }, 40);
    }
    hud(); gambar(.15, C.hijauMuda);
    teksKartu.textContent = 'Duduk di tikar sanggar yang sepi. Tidak ada musik, tidak ada penonton — hanya napas.';
    s.status('Kita mulai pelan-pelan.');
    s.later(mulai, 900);
  };

  window.SelendangMiniGames = {
    types: TYPES.map(function (t) {
      return { id: t.id, nama: t.nama, desc: t.desc, ikon: t.ikon };
    }),
    start: start
  };
})();
