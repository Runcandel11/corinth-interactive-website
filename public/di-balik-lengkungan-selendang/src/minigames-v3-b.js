'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — mini game V3, pack B.
 *
 * Mendorong satu pack ke window.SelendangMiniGamePacks:
 *   { types: [{id, nama, desc, ikon}], start(container, type, opts, done) }
 * start mengembalikan true bila jenisnya milik pack ini, false bila bukan
 * (tanpa menyentuh container). Kontrak opts/done sama V2:
 *   opts : {title, difficulty (1-3), easy, sim, onSfx}
 *   done : dipanggil SEKALI dengan
 *          {type, score (0-100), combo, skipped, easy, effects, pesan}
 *
 * Enam mekanik yang sungguh berbeda satu sama lain dan dari V2:
 *   foto           membingkai subjek bergerak + menjepret momen pose
 *   bersih-sanggar menyapu cakupan lantai + mengembalikan barang tertinggal
 *   pemanasan      mengikuti lengkung gerak lambat di zona nyaman (aman)
 *   alat-musik     menyetem bilah gambang dengan menyamakan gelombang nada
 *   payung         menjaga payung di atas Mikayla yang berjalan di hujan
 *   pasar-belanja  menimbang belanjaan Ibu dengan tahan-lepas di timbangan
 * Semua bisa dimainkan sentuh, mouse, dan keyboard; Mode Mudah dan Lewati
 * selalu terlihat di kaki panel. Tanpa request eksternal, tanpa emoji:
 * seluruh gambar digambar sendiri di canvas. Semua timer dan listener
 * permainan dibersihkan saat selesai, dilewati, atau Mode Mudah diganti.
 * Pemanasan tidak pernah menghukum berhenti; makanan selalu positif.
 */
(function () {

  var TYPES = [
    { id: 'foto', nama: 'Bingkai Kenangan', ikon: 'foto',
      desc: 'Geser bingkai kamera dan jepret tepat saat selendang melengkung paling tinggi.',
      instruksi: 'Ibu menitipkan kamera sebelum tampil. Geser bingkai foto supaya penari yang diminta masuk seluruhnya — sanggul sampai ujung selendang, dengan sedikit ruang di atas kepala. Lalu tunggu momennya: jepret saat selendang melengkung paling tinggi dan cincin emasnya menyala terang. Bingkai yang lebih rapat memberi nilai tambahan kalau subjeknya tetap utuh.',
      kontrol: 'Seret bingkai dengan jari atau mouse; tombol panah menggesernya, Spasi menjepret. Tombol Perapat dan Perlebar mengubah ukuran bingkai.' },
    { id: 'bersih-sanggar', nama: 'Sanggar yang Rapi', ikon: 'bersih-sanggar',
      desc: 'Sapu debu lantai sanggar dan kembalikan barang yang tertinggal ke bangku.',
      instruksi: 'Latihan selesai, lantai sanggar berdebu dan ada barang yang tertinggal. Sapu seluruh lantainya — debu yang tebal perlu dilewati beberapa kali — dan sentuh barang yang tertinggal untuk mengembalikannya ke bangku. Sanggar yang bersih membuat latihan besok terasa lebih ringan, dan Kak Lia selalu memperhatikan siapa yang peduli.',
      kontrol: 'Tahan lalu seret sapu dengan jari atau mouse. Keyboard: tombol panah menggerakkan sapu, Enter mengambil barang di dekat sapu.' },
    { id: 'pemanasan', nama: 'Pemanasan yang Aman', ikon: 'pemanasan',
      desc: 'Ikuti lengkung gerak yang lambat, tetap di zona nyaman, tanpa memaksa.',
      instruksi: 'Sebelum menari, badan dibangunkan pelan-pelan. Titik emas akan berjalan menyusuri lengkung dengan lambat; ikuti dengan cincin hijaumu, sedekat yang terasa nyaman. Tidak ada hadiah untuk yang paling jauh atau paling cepat — gerakan yang terburu-buru justru diminta melambat. Kalau satu gerakan terasa tidak nyaman, lewati saja gerakan itu. Berhenti juga bagian dari pemanasan yang benar.',
      kontrol: 'Seret cincin hijau menyusuri lengkung, atau gunakan tombol panah kiri dan kanan. Tombol Tidak Nyaman melewati satu gerakan tanpa hukuman.' },
    { id: 'alat-musik', nama: 'Menyetem Gambang', ikon: 'alat-musik',
      desc: 'Samakan gelombang nada bilah gambang dengan nada contohnya.',
      instruksi: 'Beberapa bilah gambang nadanya bergeser. Setiap bilah punya nada contoh: dengarkan bunyinya dan perhatikan gelombangnya — nada tinggi gelombangnya rapat, nada rendah gelombangnya renggang. Geser pasak setelan sampai gelombang bilahmu sama rapatnya dengan contoh, dengarkan untuk memeriksa, lalu kunci setelannya.',
      kontrol: 'Geser pasak setelan dengan jari, mouse, atau tombol panah setelah pasaknya dipilih. Tombol dengar bisa dipakai kapan saja.' },
    { id: 'payung', nama: 'Payung di Jalan Pulang', ikon: 'payung',
      desc: 'Jaga payung tetap di atas Mikayla dan tas kostumnya sepanjang hujan.',
      instruksi: 'Hujan turun sepulang latihan, dan tas kostum tidak boleh basah. Mikayla berjalan sendiri menuju halte — kadang cepat, kadang berhenti menghindari genangan. Tugasmu menjaga payung tetap tepat di atasnya. Angin sesekali berubah arah dan memiringkan hujan, jadi perhatikan pengumumannya.',
      kontrol: 'Seret payung dengan jari atau mouse; tombol panah kiri dan kanan atau A dan D juga bisa.' },
    { id: 'pasar-belanja', nama: 'Timbangan Pasar', ikon: 'pasar-belanja',
      desc: 'Timbang daftar belanjaan Ibu setepat mungkin di timbangan penjual.',
      instruksi: 'Ibu menitipkan daftar belanja untuk makan malam. Di tiap lapak, tahan tombol Tambah untuk menuang ke timbangan dan lepaskan mendekati berat yang diminta — beras mengalir cepat, cabai jauh lebih lambat. Boleh mengurangi lagi pelan-pelan, tetapi antrean di belakangmu ikut menunggu. Semua yang dibeli akan jadi makanan enak di rumah.',
      kontrol: 'Tahan tombol Tambah dan Kurangi dengan jari atau mouse. Keyboard: tahan Spasi untuk menambah, tahan B untuk mengurangi, Enter untuk membungkus.' }
  ];
  var INFO = {};
  TYPES.forEach(function (t) { INFO[t.id] = t; });

  /* Akibat wajar tiap jenis; kunci hanya yang diizinkan SPEC.
     Nilai baik diskalakan menurut skor, biaya tenaga tetap. */
  var EFFECTS = {
    'foto':           { mood: 3, fokus: 2, motivasi: 2, stamina: -1 },
    'bersih-sanggar': { kelompok: 3, pelatih: 2, fisik: 1, stres: -2, stamina: -3 },
    'pemanasan':      { fisik: 3, fokus: 2, stres: -2, stamina: -1 },
    'alat-musik':     { fokus: 4, pelatih: 2, motivasi: 2, stamina: -1 },
    'payung':         { fokus: 2, motivasi: 2, mood: 1, stamina: -2 },
    'pasar-belanja':  { ibu: 4, fokus: 2, mood: 2, stamina: -2 }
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
  function rupiah(n) { return 'Rp' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function buatCanvas(w, h, label) {
    var c = document.createElement('canvas');
    c.className = 'mg3b-canvas'; c.width = w; c.height = h;
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', label);
    return c;
  }
  /* Posisi pointer dalam koordinat dalam canvas (canvas diskalakan CSS). */
  function posisi(e, canvas) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * canvas.width / Math.max(1, r.width),
      y: (e.clientY - r.top) * canvas.height / Math.max(1, r.height)
    };
  }
  function kurangiGerak() {
    try { return !!window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch (e) { return false; }
  }

  /* ================= gambar pixel art sendiri ================= */
  var C = {
    marun: '#6e2418', merah: '#a33b2a', emas: '#e0a11c', emasTua: '#9a6a08',
    krem: '#fff3d6', hijau: '#1f5c4d', hijauMuda: '#2d7a63', kulit: '#d9a37e',
    kulitTua: '#bd855c', rambut: '#2b1a12', kayu: '#8a5a33', kayuTua: '#5e3b20',
    biru: '#3d6e8a', ungu: '#6b4470', tosca: '#2b7a78'
  };
  function px(ctx, x, y, w, h, warna) {
    ctx.fillStyle = warna; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  /* Penari pixel art orisinal: sanggul + kembang goyang, kebaya, kain batik,
     selendang melengkung. cx = tengah badan, kaki = garis lantai, u = piksel.
     o.angkat 0..1 mengangkat lengkungan selendang; o.pakaian 'tari'|'harian'. */
  function gambarPenari(ctx, cx, kaki, u, o) {
    o = o || {};
    var kebaya = o.kebaya || C.merah, kain = o.kain || C.hijau;
    var selendang = o.selendang || C.emas;
    var angkat = o.angkat == null ? 1 : o.angkat;
    ctx.save(); ctx.translate(cx, kaki);
    function r(x, y, w, h, warna) { px(ctx, x * u, y * u, w * u, h * u, warna); }
    ctx.fillStyle = 'rgba(46,26,18,.25)';
    ctx.beginPath(); ctx.ellipse(0, u * .4, u * 7, u * 1.2, 0, 0, 7); ctx.fill();
    if (o.pakaian !== 'harian') {
      for (var i = 0; i <= 24; i++) {
        var t = i / 24;
        r(-13 + t * 26, -18 - Math.sin(t * Math.PI) * (2 + angkat * 8),
          1.6, 2.2, i % 4 === 0 ? C.emasTua : selendang);
      }
    }
    r(-3.4, -1.2, 3.4, 1.2, o.pakaian === 'harian' ? C.marun : C.kulitTua);
    r(1.2, -1.2, 3.8, 1.2, o.pakaian === 'harian' ? C.marun : C.kulitTua);
    if (o.pakaian === 'harian') {
      r(-3.2, -13.4, 2.8, 12.4, '#3c4a63'); r(.6, -13.4, 2.8, 12.4, '#33405a');
      r(-3.6, -20.4, 7.2, 7.4, kebaya); r(-3.6, -20.4, 7.2, .9, C.krem);
      r(-1.1, -20.4, 2.2, 1.6, C.kulit);
    } else {
      for (var y = 0; y < 12; y++) {
        var lebar = 6.4 + y * .34;
        r(-lebar / 2, -13.4 + y, lebar, 1.05, kain);
      }
      r(-5.1, -2.6, 10.2, 1.1, C.emasTua);
      for (var m = 0; m < 14; m++) {
        r(-3.6 + Math.floor(m / 5) * 3.2 + (m % 2) * 1.2, -12.4 + (m % 5) * 2.1,
          .9, .9, 'rgba(224,161,28,.85)');
      }
      r(-3.4, -20.4, 6.8, 7.2, kebaya);
      r(-3.4, -20.4, 6.8, .9, C.emas); r(-.45, -20.4, .9, 7.2, C.emas);
      r(-3.4, -14.2, 6.8, 1, C.marun); r(-1.1, -20.4, 2.2, 1.6, C.kulit);
    }
    var a, naik = o.pakaian === 'harian' ? .1 : .35 + angkat * .35;
    for (a = 0; a < 7; a++) r(-4 - a * 1.25, -19.6 - a * naik, 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    for (a = 0; a < 7; a++) r(3 + a * 1.25, -19.2 + a * (o.pakaian === 'harian' ? .5 : .2), 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    r(-1, -21.8, 2, 1.6, C.kulitTua);
    r(-2.5, -26.6, 5, 5.2, C.kulit);
    r(-2.5, -27.4, 5, 1.8, C.rambut);
    r(-2.9, -26.6, .9, o.pakaian === 'harian' ? 6.4 : 3.4, C.rambut);
    r(2, -26.6, .9, o.pakaian === 'harian' ? 6.4 : 3.4, C.rambut);
    if (o.pakaian === 'harian') {
      r(1.6, -27.6, 2.2, 2, C.rambut);           /* kuncir */
      r(3, -26, 1.1, 5.4, C.rambut);
      r(1.9, -27.9, 1.6, .8, C.emas);
    } else {
      r(-1.9, -29.6, 3.8, 2.4, C.rambut);        /* sanggul */
      [-3.4, -1.2, 1, 3.2].forEach(function (gx, i) {
        r(gx, -31.4 - (i % 2), .5, 2.2, C.emasTua);
        r(gx - .55, -32.4 - (i % 2), 1.6, 1.6, C.emas);
      });
    }
    r(-1.7, -24.3, .9, .9, C.rambut); r(.9, -24.3, .9, .9, C.rambut);
    r(-1.8, -25.2, 1.2, .45, C.rambut); r(.7, -25.2, 1.2, .45, C.rambut);
    r(-.8, -22.5, 1.7, .6, '#8a3b2c');
    r(-2.3, -23.2, 1, .7, 'rgba(217,123,95,.7)'); r(1.4, -23.2, 1, .7, 'rgba(217,123,95,.7)');
    ctx.restore();
  }

  /* Spanduk kecil tiap jenis, digambar sendiri. */
  function gambarSpanduk(canvas, type) {
    var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    var langit = type === 'payung' ? ['#5a6b7d', '#6d8091', '#8496a5', '#9db0bd']
      : ['#f7dfae', '#f3d193', '#eec27c', '#e6b06a'];
    langit.forEach(function (c, i) { px(ctx, 0, i * H / 4, W, H / 4 + 1, c); });
    px(ctx, 0, H - 22, W, 22, type === 'payung' ? '#46525e' : C.kayu);
    px(ctx, 0, H - 22, W, 3, type === 'payung' ? '#39434d' : C.kayuTua);
    var i;
    if (type === 'foto') {
      gambarPenari(ctx, 240, H - 8, 2.6, { angkat: 1 });
      gambarPenari(ctx, 130, H - 8, 2.2, { kebaya: C.hijau, kain: C.marun, angkat: .4 });
      gambarPenari(ctx, 355, H - 8, 2.2, { kebaya: C.ungu, kain: C.hijau, angkat: .6 });
      ctx.strokeStyle = C.krem; ctx.lineWidth = 4; ctx.strokeRect(185, 8, 112, 104);
      ctx.strokeStyle = C.marun; ctx.lineWidth = 2; ctx.strokeRect(185, 8, 112, 104);
    } else if (type === 'bersih-sanggar') {
      px(ctx, 40, 12, 150, 62, '#b8cdd2'); px(ctx, 40, 12, 150, 5, C.kayuTua);
      px(ctx, 290, 12, 150, 62, '#b8cdd2'); px(ctx, 290, 12, 150, 5, C.kayuTua);
      for (i = 0; i < 26; i++) px(ctx, 30 + (i * 53) % 420, H - 18 + (i * 7) % 12, 7, 3, 'rgba(90,74,60,.55)');
      gambarPenari(ctx, 240, H - 8, 2.5, { pakaian: 'harian', kebaya: C.tosca });
      ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(262, 48); ctx.lineTo(306, H - 16); ctx.stroke();
      for (i = 0; i < 9; i++) px(ctx, 292 + i * 4, H - 18 + Math.abs(i - 4), 3, 12, '#c9a45c');
    } else if (type === 'pemanasan') {
      ctx.strokeStyle = 'rgba(31,92,77,.5)'; ctx.lineWidth = 4; ctx.setLineDash([8, 7]);
      ctx.beginPath(); ctx.arc(240, 118, 96, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = C.emas; ctx.beginPath(); ctx.arc(240, 22, 9, 0, 7); ctx.fill();
      ctx.strokeStyle = C.hijau; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(196, 30, 12, 0, 7); ctx.stroke();
      gambarPenari(ctx, 240, H - 6, 2.4, { pakaian: 'harian', kebaya: C.merah });
    } else if (type === 'alat-musik') {
      px(ctx, 60, H - 34, 360, 12, C.kayuTua);
      for (i = 0; i < 9; i++) {
        var bw = 30, bh = 58 - i * 4;
        px(ctx, 74 + i * 38, H - 34 - bh, bw, bh, i === 4 ? C.emas : '#b57e46');
        px(ctx, 74 + i * 38, H - 34 - bh, bw, 5, i === 4 ? C.emasTua : C.kayuTua);
        px(ctx, 86 + i * 38, H - 44 - bh, 6, 6, C.marun);
      }
      ctx.strokeStyle = C.hijau; ctx.lineWidth = 3; ctx.beginPath();
      for (i = 0; i <= 120; i++) {
        var x = 60 + i * 3, y = 20 + Math.sin(i / 120 * Math.PI * 10) * 9;
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.stroke();
    } else if (type === 'payung') {
      ctx.strokeStyle = 'rgba(220,235,245,.8)'; ctx.lineWidth = 2;
      for (i = 0; i < 70; i++) {
        var rx = (i * 67) % W, ry = (i * 31) % (H - 30);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 11); ctx.stroke();
      }
      gambarPenari(ctx, 240, H - 8, 2.4, { pakaian: 'harian', kebaya: C.merah });
      ctx.fillStyle = C.hijau; ctx.beginPath();
      ctx.arc(240, 44, 74, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.emas; ctx.beginPath();
      ctx.arc(240, 44, 74, Math.PI * 1.25, Math.PI * 1.5); ctx.lineTo(240, 44); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(240, 30); ctx.lineTo(240, 84); ctx.stroke();
    } else { /* pasar-belanja */
      for (i = 0; i < 12; i++) px(ctx, i * 40, 6, 20, 18, i % 2 ? C.krem : C.merah);
      px(ctx, 40, H - 40, 400, 10, C.kayuTua);
      var warna = ['#d97b2f', '#b83a26', '#4d7a35', '#e0a11c', '#7a4a8a', '#c45236'];
      for (i = 0; i < 6; i++) {
        px(ctx, 56 + i * 66, H - 52, 52, 14, C.kayu);
        for (var j = 0; j < 7; j++) {
          ctx.fillStyle = warna[i]; ctx.beginPath();
          ctx.arc(66 + i * 66 + (j % 4) * 12, H - 54 - Math.floor(j / 4) * 9, 7, 0, 7); ctx.fill();
        }
      }
    }
  }

  function effectsFor(type, score) {
    var dasar = EFFECTS[type] || {};
    var faktor = score >= 85 ? 1 : score >= 65 ? .8 : score >= 40 ? .55 : .3;
    var out = {};
    Object.keys(dasar).forEach(function (k) {
      var v = dasar[k];
      var baik = k === 'stres' ? v < 0 : v > 0;
      out[k] = baik ? (v > 0 ? Math.max(1, Math.round(v * faktor)) : Math.min(-1, Math.round(v * faktor))) : v;
    });
    return out;
  }

  function start(container, type, opts, done) {
    if (!container || !INFO[type]) return false;
    opts = opts || {};
    var info = INFO[type];
    var s = {
      type: type,
      diff: clamp(parseInt(opts.difficulty, 10) || 1, 1, 3),
      easy: !!opts.easy,
      sim: opts.sim || null,
      state: 'intro',
      timers: [], intervals: [], listeners: [],
      selesaiDipanggil: false
    };
    s.sfx = function (nama) {
      try {
        if (typeof opts.onSfx === 'function') opts.onSfx(nama);
        else if (window.SelendangAudio && window.SelendangAudio.sfx) window.SelendangAudio.sfx(nama);
      } catch (e) { /* suara tidak boleh menggagalkan permainan */ }
    };
    s.note = function (d, v, alat) {
      try { if (window.SelendangAudio && window.SelendangAudio.note) window.SelendangAudio.note(d, v, alat); } catch (e) {}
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
    var root = el('section', 'mg3b');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Mini game ' + info.nama);
    var head = el('div', 'mg3b-head');
    head.appendChild(el('div', 'mg3b-kicker', info.nama + ' · Tingkat ' + s.diff));
    head.appendChild(el('h2', 'mg3b-title', opts.title || info.nama));
    var spanduk = document.createElement('canvas');
    spanduk.className = 'mg3b-banner'; spanduk.width = 480; spanduk.height = 120;
    spanduk.setAttribute('aria-hidden', 'true');
    gambarSpanduk(spanduk, type);
    var body = el('div', 'mg3b-body');
    var foot = el('div', 'mg3b-foot');
    root.appendChild(head); root.appendChild(spanduk); root.appendChild(body); root.appendChild(foot);
    container.appendChild(root);
    s.root = root; s.body = body;

    /* Kaki panel tidak pernah diganti: Mode Mudah dan Lewati selalu terlihat. */
    var easyBtn = tombol('mg3b-btn mg3b-easy', 'Mode Mudah', 'Mode Mudah: tempo lebih pelan dan target lebih longgar');
    easyBtn.setAttribute('aria-pressed', s.easy ? 'true' : 'false');
    var catatan = el('span', 'mg3b-foot-note', 'Cerita tidak pernah terkunci mini game.');
    var skipBtn = tombol('mg3b-btn ghost', 'Lewati', 'Lewati mini game ini tanpa hukuman');
    foot.appendChild(easyBtn); foot.appendChild(catatan);
    foot.appendChild(el('span', 'mg3b-spacer')); foot.appendChild(skipBtn);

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
      if (s.state === 'main') { s.bersihkan(); mainkan(); }
      else intro();
    });

    s.kerangka = function (chips) {
      body.innerHTML = '';
      var hud = el('div', 'mg3b-hud'); var refs = {};
      (chips || []).forEach(function (c) {
        var chip = el('span', 'mg3b-chip' + (c[2] ? ' ' + c[2] : ''));
        chip.appendChild(document.createTextNode(c[1] + ' '));
        var b = el('b', null, '—'); chip.appendChild(b);
        hud.appendChild(chip); refs[c[0]] = { chip: chip, nilai: b };
      });
      var status = el('p', 'mg3b-status');
      status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
      if (chips && chips.length) body.appendChild(hud);
      body.appendChild(status);
      s.status = function (teks, cls) { status.textContent = teks; status.className = 'mg3b-status' + (cls ? ' ' + cls : ''); };
      s.chip = function (k, v) { if (refs[k]) refs[k].nilai.textContent = v; };
      s.chipEl = function (k) { return refs[k] && refs[k].chip; };
      return status;
    };
    s.komboChip = function (n) {
      s.chip('kombo', n);
      var c = s.chipEl('kombo');
      if (c) c.classList.toggle('kombo-panas', n >= 3);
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
      var kotak = el('div', 'mg3b-hasil');
      kotak.appendChild(el('div', 'mg3b-label', 'Nilai ' + info.nama));
      var angka = el('div', 'mg3b-angka', String(score));
      angka.setAttribute('aria-label', 'Nilai ' + score + ' dari 100');
      kotak.appendChild(angka);
      var bintang = el('div', 'mg3b-bintang'); bintang.setAttribute('aria-hidden', 'true');
      [40, 65, 88].forEach(function (ambang) {
        bintang.appendChild(el('i', score >= ambang ? 'nyala' : ''));
      });
      kotak.appendChild(bintang);
      var st = el('p', 'mg3b-status' + (score >= 65 ? ' bagus' : ''), label);
      st.setAttribute('role', 'status');
      kotak.appendChild(st);
      body.appendChild(kotak);
      if (combo >= 3) {
        var hud = el('div', 'mg3b-hud');
        var chip = el('span', 'mg3b-chip emas');
        chip.appendChild(document.createTextNode('Kombo terpanjang '));
        chip.appendChild(el('b', null, String(combo)));
        hud.appendChild(chip); body.appendChild(hud);
      }
      var p = el('p', 'mg3b-instruksi', pesan || '');
      p.style.textAlign = 'center';
      body.appendChild(p);
      var ok = tombol('mg3b-btn primary lebar', 'Selesai');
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
      body.appendChild(el('p', 'mg3b-instruksi', info.instruksi));
      var kartu = el('div', 'mg3b-card');
      var a = el('p', null);
      a.appendChild(el('strong', null, 'Cara bermain: '));
      a.appendChild(document.createTextNode(info.kontrol));
      kartu.appendChild(a);
      var b = el('p', 'mg3b-kecil', s.easy
        ? 'Mode Mudah aktif: tempo lebih pelan, target lebih longgar, dan ada bantuan tambahan. Ceritanya tetap sama.'
        : 'Terasa terlalu cepat atau sulit? Nyalakan Mode Mudah di bawah, kapan saja. Atau tekan Lewati — cerita tetap lanjut tanpa hukuman.');
      b.style.marginTop = '6px';
      kartu.appendChild(b);
      body.appendChild(kartu);
      var mulai = tombol('mg3b-btn primary lebar', 'Mulai');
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
    return true;
  }

  var GAMES = {};

  /* ================= 1. FOTO — membingkai + momen pose ================= */
  GAMES.foto = function (s) {
    var W = 480, H = 300;
    var rondeTotal = s.easy ? 3 : 3 + s.diff;
    var periode = s.easy ? 3800 : 3600 - s.diff * 450;   /* ms satu ayunan pose */
    var ADEGAN = [
      { nama: 'latihan di sanggar', latar: ['#e8d3ac', '#dfc294', '#c9a878'], lantai: '#9a6a3e',
        minta: 'Mikayla berkebaya merah', target: { kebaya: C.merah, kain: C.hijau },
        lain: [{ kebaya: C.hijau, kain: C.marun }, { kebaya: C.ungu, kain: C.hijau }] },
      { nama: 'panggung kecil sore hari', latar: ['#7e2a1e', '#6e2418', '#571b11'], lantai: '#7a4c26',
        minta: 'Mikayla berkebaya merah di bawah lampu', target: { kebaya: C.merah, kain: C.hijau },
        lain: [{ kebaya: C.tosca, kain: C.marun }, { kebaya: C.hijau, kain: C.ungu }] },
      { nama: 'taman menjelang magrib', latar: ['#f2b879', '#e88f5c', '#c96a4e'], lantai: '#4d6b3a',
        minta: 'Mikayla dengan selendang emasnya', target: { kebaya: C.merah, kain: C.hijau },
        lain: [{ kebaya: C.biru, kain: C.marun }] },
      { nama: 'belakang panggung', latar: ['#d9c39a', '#cbb086', '#b39468'], lantai: '#8a5a33',
        minta: 'Mikayla yang sedang mencoba lengkungan terakhir', target: { kebaya: C.merah, kain: C.hijau },
        lain: [{ kebaya: C.ungu, kain: C.hijau }, { kebaya: C.hijau, kain: C.marun }] },
      { nama: 'sanggar di pagi hari', latar: ['#f0e0bc', '#e6d0a2', '#d3b984'], lantai: '#a27344',
        minta: 'Mikayla berkebaya merah dekat cermin', target: { kebaya: C.merah, kain: C.hijau },
        lain: [{ kebaya: C.tosca, kain: C.ungu }, { kebaya: C.biru, kain: C.hijau }] },
      { nama: 'panggung dengan spanduk kain', latar: ['#8a3324', '#752a1c', '#5e2014'], lantai: '#7a4c26',
        minta: 'Mikayla di tengah formasi', target: { kebaya: C.merah, kain: C.hijau },
        lain: [{ kebaya: C.hijau, kain: C.marun }, { kebaya: C.ungu, kain: C.tosca }] }
    ];
    var daftar = shuffle(ADEGAN).slice(0, rondeTotal);
    var ronde = 0, poin = 0, kombo = 0, komboMaks = 0;
    var adegan = null, subjekX = 240, lainX = [], t0 = 0, kilatSampai = 0, terkunci = false;
    var skala = 1;
    var bingkai = { x: 150, y: 50 };
    function ukuran() {
      var dasar = s.easy ? 196 : 182 - s.diff * 8;
      return { w: Math.round(dasar * skala), h: Math.round(dasar * 1.18 * skala) };
    }

    s.kerangka([['ronde', 'Foto'], ['skor', 'Nilai'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg3b-minta'); s.body.appendChild(minta);
    var canvas = buatCanvas(W, H, 'Jendela bidik kamera: seret bingkai untuk membingkai penari, lalu jepret');
    canvas.tabIndex = 0; s.body.appendChild(canvas);
    var baris = el('div', 'mg3b-row');
    var rapat = tombol('mg3b-btn', 'Perapat Bingkai');
    var jepretBtn = tombol('mg3b-btn primary', 'Jepret');
    var lebarBtn = tombol('mg3b-btn', 'Perlebar Bingkai');
    baris.appendChild(rapat); baris.appendChild(jepretBtn); baris.appendChild(lebarBtn);
    s.body.appendChild(baris);
    var album = el('div', 'mg3b-album'); album.setAttribute('aria-label', 'Foto yang sudah diambil');
    s.body.appendChild(album);
    var ctx = canvas.getContext('2d');

    function hud() {
      s.chip('ronde', Math.min(ronde + 1, rondeTotal) + ' / ' + rondeTotal);
      s.chip('skor', ronde ? Math.round(poin / ronde) : '—');
      s.komboChip(kombo);
    }
    /* Pose subjek: 0 selendang rendah, 1 lengkungan tertinggi. */
    function pose(kini) {
      var f = ((kini - t0) % periode) / periode;
      return (1 - Math.cos(f * Math.PI * 2)) / 2;
    }
    function subjekKini(kini) {
      return subjekX + Math.sin((kini - t0) / periode * Math.PI * 2) * (s.easy ? 8 : 10 + s.diff * 5);
    }
    function gambarAdegan(c, kini) {
      adegan.latar.forEach(function (warna, i) { px(c, 0, i * 82, W, 83, warna); });
      px(c, 0, 246, W, 54, adegan.lantai);
      px(c, 0, 246, W, 4, 'rgba(46,26,18,.35)');
      var i;
      for (i = 0; i < 8; i++) px(c, i * 64, 250, 3, 50, 'rgba(46,26,18,.22)');
      /* tirai / jendela / spanduk seadanya menurut terang latar */
      for (i = 0; i < 6; i++) px(c, 18 + i * 82, 14, 46, 8, 'rgba(224,161,28,.75)');
      px(c, 0, 0, 26, 246, 'rgba(87,27,17,.55)'); px(c, W - 26, 0, 26, 246, 'rgba(87,27,17,.55)');
      lainX.forEach(function (x, j) {
        var p = (1 - Math.cos(((kini - t0) / periode + .22 + j * .3) * Math.PI * 2)) / 2;
        gambarPenari(c, x, 288, 4.4, { kebaya: adegan.lain[j].kebaya, kain: adegan.lain[j].kain, angkat: p });
      });
      var p2 = pose(kini), x2 = subjekKini(kini);
      if (p2 > .62) {   /* cincin emas menyala mendekati momen terbaik */
        c.strokeStyle = 'rgba(224,161,28,' + (.25 + (p2 - .62) * 1.8) + ')';
        c.lineWidth = 4; c.beginPath(); c.arc(x2, 96, 30, 0, 7); c.stroke();
      }
      gambarPenari(c, x2, 292, 5, { kebaya: adegan.target.kebaya, kain: adegan.target.kain, angkat: p2 });
    }
    function gambar() {
      var kini = performance.now();
      gambarAdegan(ctx, kini);
      var u = ukuran();
      bingkai.x = clamp(bingkai.x, 0, W - u.w); bingkai.y = clamp(bingkai.y, 0, H - u.h);
      ctx.fillStyle = 'rgba(24,14,10,.58)';
      ctx.fillRect(0, 0, W, bingkai.y);
      ctx.fillRect(0, bingkai.y + u.h, W, H - bingkai.y - u.h);
      ctx.fillRect(0, bingkai.y, bingkai.x, u.h);
      ctx.fillRect(bingkai.x + u.w, bingkai.y, W - bingkai.x - u.w, u.h);
      /* garis sepertiga sebagai bantuan komposisi */
      ctx.strokeStyle = 'rgba(255,243,214,.4)'; ctx.lineWidth = 1;
      [1, 2].forEach(function (i) {
        ctx.beginPath(); ctx.moveTo(bingkai.x + u.w * i / 3, bingkai.y); ctx.lineTo(bingkai.x + u.w * i / 3, bingkai.y + u.h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bingkai.x, bingkai.y + u.h * i / 3); ctx.lineTo(bingkai.x + u.w, bingkai.y + u.h * i / 3); ctx.stroke();
      });
      ctx.strokeStyle = C.krem; ctx.lineWidth = 4; ctx.strokeRect(bingkai.x, bingkai.y, u.w, u.h);
      ctx.strokeStyle = C.emas; ctx.lineWidth = 5;
      [[0, 0, 1, 1], [1, 0, -1, 1], [0, 1, 1, -1], [1, 1, -1, -1]].forEach(function (k) {
        var cx = bingkai.x + k[0] * u.w, cy = bingkai.y + k[1] * u.h;
        ctx.beginPath(); ctx.moveTo(cx + k[2] * 22, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + k[3] * 22); ctx.stroke();
      });
      if (kini < kilatSampai) { ctx.fillStyle = 'rgba(255,250,235,.85)'; ctx.fillRect(0, 0, W, H); }
    }
    function mulaiRonde() {
      adegan = daftar[ronde]; terkunci = false; skala = 1;
      subjekX = 130 + Math.random() * 220;
      lainX = adegan.lain.map(function (_, i) {
        var x = i % 2 ? 60 + Math.random() * 50 : 380 + Math.random() * 50;
        return Math.abs(x - subjekX) < 95 ? clamp(subjekX + (x < subjekX ? -125 : 125), 55, 425) : x;
      });
      bingkai = { x: W / 2 - ukuran().w / 2, y: 46 };
      t0 = performance.now();
      minta.textContent = 'Foto ' + (ronde + 1) + ': ' + adegan.minta + ' — ' + adegan.nama + '.';
      s.status('Bingkai seluruh badannya, lalu tunggu selendangnya paling tinggi.');
      jepretBtn.disabled = false;
      hud(); gambar();
    }
    function jepret() {
      if (terkunci || s.state !== 'main') return;
      terkunci = true; jepretBtn.disabled = true;
      var kini = performance.now(), u = ukuran();
      kilatSampai = kini + 160; s.sfx('klik');
      var x = subjekKini(kini), p = pose(kini);
      /* Kotak subjek: selendang selebar ~130, sanggul sampai kaki. */
      var kotak = { x: x - 66, y: 292 - 172, w: 132, h: 176 };
      var ix = Math.max(0, Math.min(kotak.x + kotak.w, bingkai.x + u.w) - Math.max(kotak.x, bingkai.x));
      var iy = Math.max(0, Math.min(kotak.y + kotak.h, bingkai.y + u.h) - Math.max(kotak.y, bingkai.y));
      var utuh = (ix * iy) / (kotak.w * kotak.h);
      var jarak = Math.hypot(x - (bingkai.x + u.w / 2), 200 - (bingkai.y + u.h / 2));
      var posisiNilai = clamp(1 - jarak / 190, 0, 1);
      var momen = Math.pow(p, s.easy ? 1.4 : 2);
      var bonus = (skala <= .92 && utuh > .88) ? 6 : 0;
      var nilai = clamp(Math.round(utuh * 48 + posisiNilai * 20 + momen * 26 + bonus), 0, 100);
      poin += nilai;
      if (nilai >= 68) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
      else kombo = 0;
      /* Miniatur foto sungguhan dari isi bingkai, tanpa lapisan bingkai. */
      var bersih = document.createElement('canvas'); bersih.width = W; bersih.height = H;
      gambarAdegan(bersih.getContext('2d'), kini);
      var fig = el('figure', 'mg3b-foto-kecil');
      var mini = document.createElement('canvas'); mini.width = 96; mini.height = Math.round(96 * u.h / u.w);
      mini.getContext('2d').drawImage(bersih, bingkai.x, bingkai.y, u.w, u.h, 0, 0, mini.width, mini.height);
      fig.appendChild(mini);
      fig.appendChild(el('figcaption', null, String(nilai)));
      album.appendChild(fig);
      ronde++; hud();
      s.status(nilai >= 88 ? 'Foto yang akan dicetak Ibu dan dipajang di ruang keluarga.'
        : nilai >= 68 ? 'Bagus — selendangnya tertangkap di lengkungan terbaiknya.'
        : utuh < .72 ? 'Ada bagian yang terpotong bingkai. Foto berikutnya beri ruang lebih.'
        : p < .5 ? 'Bingkainya pas, momennya yang terlewat. Tunggu cincin emasnya menyala.'
        : 'Cukup untuk album keluarga, belum untuk dipajang.', nilai >= 68 ? 'bagus' : '');
      s.later(function () {
        if (ronde >= rondeTotal) {
          var skor = poin / rondeTotal;
          s.hasil(skor, komboMaks, skor >= 75
            ? 'Album kecil yang rapi. Ibu memilih satu untuk dicetak besar — yang lengkungan selendangnya paling utuh.'
            : 'Sebagian foto buram atau terpotong, tetapi momen-momennya tetap tersimpan. Ibu tetap menyimpannya semua.');
        } else mulaiRonde();
      }, 1250);
    }
    var seret = null;
    s.on(canvas, 'pointerdown', function (e) {
      e.preventDefault(); canvas.focus();
      var p = posisi(e, canvas), u = ukuran();
      if (p.x < bingkai.x || p.x > bingkai.x + u.w || p.y < bingkai.y || p.y > bingkai.y + u.h) {
        bingkai.x = p.x - u.w / 2; bingkai.y = p.y - u.h / 2;
      }
      seret = { dx: p.x - bingkai.x, dy: p.y - bingkai.y };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    s.on(canvas, 'pointermove', function (e) {
      if (!seret) return;
      var p = posisi(e, canvas);
      bingkai.x = p.x - seret.dx; bingkai.y = p.y - seret.dy;
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { s.on(canvas, ev, function () { seret = null; }); });
    s.on(jepretBtn, 'click', jepret);
    s.on(rapat, 'click', function () { skala = clamp(skala - .1, .72, 1.2); s.sfx('klik'); });
    s.on(lebarBtn, 'click', function () { skala = clamp(skala + .1, .72, 1.2); s.sfx('klik'); });
    s.keys(function (e) {
      var langkah = e.shiftKey ? 4 : 12;
      if (e.key === 'ArrowLeft') { bingkai.x -= langkah; e.preventDefault(); }
      else if (e.key === 'ArrowRight') { bingkai.x += langkah; e.preventDefault(); }
      else if (e.key === 'ArrowUp') { bingkai.y -= langkah; e.preventDefault(); }
      else if (e.key === 'ArrowDown') { bingkai.y += langkah; e.preventDefault(); }
      else if ((e.key === ' ' || e.key === 'Enter') && !/BUTTON|INPUT/.test(document.activeElement.tagName)) {
        e.preventDefault(); jepret();
      }
    });
    s.every(function () { if (s.state === 'main') gambar(); }, 33);
    mulaiRonde();
  };

  /* ================= 2. BERSIH-SANGGAR — cakupan sapuan ================= */
  GAMES['bersih-sanggar'] = function (s) {
    var W = 480, H = 320, LANTAI = 92;
    var jumlahDebu = s.easy ? 16 : 20 + s.diff * 6;
    var radius = s.easy ? 50 : 42 - s.diff * 3;
    var batas = s.easy ? 110 : 95 - s.diff * 8;          /* detik, longgar */
    var BARANG = [
      { nama: 'selendang kuning', warna: C.emas },
      { nama: 'botol minum', warna: C.biru },
      { nama: 'kipas latihan', warna: C.merah },
      { nama: 'pita rambut', warna: C.ungu },
      { nama: 'buku catatan', warna: C.hijau }
    ];
    var barang = shuffle(BARANG).slice(0, s.easy ? 3 : 3 + s.diff).map(function (b, i) {
      return { nama: b.nama, warna: b.warna, diambil: false,
               x: 55 + ((i * 127 + Math.random() * 60) % 380), y: LANTAI + 34 + Math.random() * 170 };
    });
    var debu = [];
    for (var i = 0; i < jumlahDebu; i++) {
      debu.push({
        x: 26 + Math.random() * (W - 52), y: LANTAI + 18 + Math.random() * (H - LANTAI - 36),
        r: 12 + Math.random() * 13,
        sisa: s.diff >= 3 && i % 4 === 0 ? 1.7 : s.diff >= 2 && i % 5 === 0 ? 1.4 : 1,
        benih: Math.random() * 10
      });
    }
    var sapu = { x: W / 2, y: H - 60 }, menyapu = false, terakhir = null;
    var sapuanIni = 0, komboMaks = 0, sisaDetik = batas, selesaiSudah = false;

    s.kerangka([['bersih', 'Lantai bersih'], ['barang', 'Barang'], ['waktu', 'Waktu'], ['kombo', 'Kombo', 'emas']]);
    var canvas = buatCanvas(W, H, 'Lantai sanggar berdebu: tahan dan seret untuk menyapu, sentuh barang untuk mengambilnya');
    canvas.tabIndex = 0; s.body.appendChild(canvas);
    var selesaiBtn = tombol('mg3b-btn primary lebar', 'Selesai Menyapu');
    s.body.appendChild(selesaiBtn);
    var ctx = canvas.getContext('2d');

    function persen() {
      var awal = 0, sisa = 0;
      debu.forEach(function (d) { awal += d.awal || (d.awal = d.sisa); sisa += Math.max(0, d.sisa); });
      return Math.round(100 * (1 - sisa / awal));
    }
    function barangDiambil() { return barang.filter(function (b) { return b.diambil; }).length; }
    function hud() {
      s.chip('bersih', persen() + '%');
      s.chip('barang', barangDiambil() + ' / ' + barang.length);
      s.chip('waktu', Math.max(0, Math.ceil(sisaDetik)) + ' dtk');
      s.komboChip(sapuanIni);
    }
    function gambarBarang(b) {
      ctx.save(); ctx.translate(b.x, b.y);
      ctx.fillStyle = 'rgba(46,26,18,.25)';
      ctx.beginPath(); ctx.ellipse(0, 10, 15, 4, 0, 0, 7); ctx.fill();
      if (b.nama.indexOf('selendang') === 0) {
        for (var i = 0; i <= 10; i++) px(ctx, -16 + i * 3.2, Math.sin(i / 10 * Math.PI) * -7, 4, 6, i % 3 ? b.warna : C.emasTua);
      } else if (b.nama.indexOf('botol') === 0) {
        px(ctx, -5, -16, 10, 24, b.warna); px(ctx, -3, -21, 6, 6, C.marun); px(ctx, -5, -6, 10, 4, C.krem);
      } else if (b.nama.indexOf('kipas') === 0) {
        ctx.fillStyle = b.warna; ctx.beginPath(); ctx.moveTo(0, 8);
        ctx.arc(0, 8, 19, Math.PI * 1.15, Math.PI * 1.85); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 2;
        for (var j = 0; j < 5; j++) {
          ctx.beginPath(); ctx.moveTo(0, 8);
          ctx.lineTo(Math.cos(Math.PI * (1.2 + j * .15)) * 18, 8 + Math.sin(Math.PI * (1.2 + j * .15)) * 18); ctx.stroke();
        }
      } else if (b.nama.indexOf('pita') === 0) {
        ctx.fillStyle = b.warna;
        ctx.beginPath(); ctx.ellipse(-9, 0, 10, 6, -.5, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(9, 0, 10, 6, .5, 0, 7); ctx.fill();
        px(ctx, -4, -4, 8, 8, C.emas);
      } else {
        px(ctx, -12, -8, 24, 17, b.warna); px(ctx, -12, -8, 4, 17, C.marun); px(ctx, -5, -4, 13, 3, C.krem);
      }
      ctx.restore();
    }
    function gambar() {
      px(ctx, 0, 0, W, LANTAI, '#e6d0a2');
      /* cermin sanggar + palang */
      [24, 178, 332].forEach(function (x) {
        px(ctx, x, 10, 124, 66, '#b8cdd2'); px(ctx, x, 10, 124, 5, C.kayuTua);
        px(ctx, x + 12, 18, 16, 50, 'rgba(255,255,255,.4)');
      });
      px(ctx, 0, 82, W, 5, C.kayu);
      px(ctx, 0, LANTAI, W, H - LANTAI, '#a27344');
      var i;
      for (i = 0; i < 7; i++) px(ctx, 0, LANTAI + i * 34, W, 3, 'rgba(94,59,32,.55)');
      for (i = 0; i < 9; i++) px(ctx, i * 62 + (i % 2) * 24, LANTAI, 3, H - LANTAI, 'rgba(94,59,32,.35)');
      /* bangku tempat barang dikembalikan */
      px(ctx, W - 118, LANTAI - 6, 104, 10, C.kayuTua);
      px(ctx, W - 110, LANTAI + 4, 8, 18, C.kayuTua); px(ctx, W - 30, LANTAI + 4, 8, 18, C.kayuTua);
      barang.filter(function (b) { return b.diambil; }).forEach(function (b, j) {
        gambarBarang({ nama: b.nama, warna: b.warna, x: W - 96 + j * 22, y: LANTAI - 14 });
      });
      debu.forEach(function (d) {
        if (d.sisa <= 0) return;
        var a = clamp(d.sisa, 0, 1);
        ctx.fillStyle = 'rgba(96,80,66,' + (.34 + a * .4) + ')';
        for (var j = 0; j < 6; j++) {
          ctx.beginPath();
          ctx.ellipse(d.x + Math.sin(d.benih + j * 2.2) * d.r * .55,
                      d.y + Math.cos(d.benih + j * 1.7) * d.r * .3,
                      d.r * (.42 + (j % 3) * .12), d.r * .26, 0, 0, 7);
          ctx.fill();
        }
        ctx.fillStyle = 'rgba(70,56,44,' + a * .8 + ')';
        for (var k = 0; k < 8; k++) px(ctx, d.x - d.r + ((k * 37 + d.benih * 20) % (d.r * 2)), d.y - 6 + (k * 11) % 13, 3, 3, ctx.fillStyle);
      });
      barang.forEach(function (b) { if (!b.diambil) gambarBarang(b); });
      /* sapu di tangan pemain */
      ctx.strokeStyle = 'rgba(31,92,77,.35)'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]);
      ctx.beginPath(); ctx.arc(sapu.x, sapu.y, radius, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(sapu.x + 34, sapu.y - 78); ctx.lineTo(sapu.x + 4, sapu.y - 8); ctx.stroke();
      for (i = 0; i < 13; i++) {
        ctx.strokeStyle = i % 2 ? '#c9a45c' : '#a9853f'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sapu.x + 4, sapu.y - 10);
        ctx.lineTo(sapu.x - 30 + i * 5.4, sapu.y + 14 + Math.abs(i - 6) * 1.6); ctx.stroke();
      }
      px(ctx, sapu.x - 4, sapu.y - 16, 17, 8, C.merah);
    }
    function akhiriGame(habisWaktu) {
      if (selesaiSudah) return;
      selesaiSudah = true;
      var p = persen(), b = barangDiambil() / barang.length;
      var bonusWaktu = p >= 96 && b === 1 ? clamp(sisaDetik / batas, 0, 1) * 6 : 0;
      var skor = clamp(p * .74 + b * 20 + bonusWaktu, 0, 100);
      s.hasil(skor, komboMaks, p >= 96 && b === 1
        ? 'Lantai mengilap, semua barang kembali ke bangku. Kak Lia mengangguk dari pintu — sanggar siap untuk besok.'
        : habisWaktu
          ? 'Waktunya habis dan sanggar harus dikunci. Sisanya bisa dibereskan besok pagi, bersama-sama.'
          : 'Sanggar jauh lebih rapi daripada tadi. Sedikit debu di sudut tidak membuat siapa pun marah.');
    }
    function sapuKe(x, y) {
      var dari = terakhir || { x: sapu.x, y: sapu.y };
      sapu.x = clamp(x, 14, W - 14); sapu.y = clamp(y, LANTAI + 10, H - 12);
      var jarak = Math.hypot(sapu.x - dari.x, sapu.y - dari.y);
      terakhir = { x: sapu.x, y: sapu.y };
      if (jarak < 1) return;
      /* Debu menipis menurut jauh sapuan yang melewatinya, bukan sekadar disentuh. */
      var langkah = Math.max(1, Math.ceil(jarak / 14));
      for (var i = 1; i <= langkah; i++) {
        var cx = dari.x + (sapu.x - dari.x) * i / langkah;
        var cy = dari.y + (sapu.y - dari.y) * i / langkah;
        debu.forEach(function (d) {
          if (d.sisa <= 0) return;
          var dd = Math.hypot(d.x - cx, d.y - cy);
          if (dd < radius + d.r * .5) {
            d.sisa -= (jarak / langkah) / (s.easy ? 62 : 82) * (1 - dd / (radius + d.r) * .55);
            if (d.sisa <= 0) {
              sapuanIni++; komboMaks = Math.max(komboMaks, sapuanIni);
              if (sapuanIni % 4 === 0) s.sfx('benar');
            }
          }
        });
      }
      hud(); gambar();
      if (persen() >= 100 && barangDiambil() === barang.length) akhiriGame(false);
    }
    function ambilDekat(x, y, jangkau) {
      var b = barang.filter(function (v) { return !v.diambil; })
        .sort(function (a, c) { return Math.hypot(a.x - x, a.y - y) - Math.hypot(c.x - x, c.y - y); })[0];
      if (!b || Math.hypot(b.x - x, b.y - y) > jangkau) return false;
      b.diambil = true; s.sfx('pilihan');
      s.status('“' + b.nama + '” dikembalikan ke bangku. Pemiliknya pasti senang besok.', 'bagus');
      hud(); gambar();
      if (persen() >= 100 && barangDiambil() === barang.length) akhiriGame(false);
      return true;
    }
    s.on(canvas, 'pointerdown', function (e) {
      e.preventDefault(); canvas.focus();
      var p = posisi(e, canvas);
      ambilDekat(p.x, p.y, 34);   /* barang terambil, sapuan tetap dimulai */
      menyapu = true; sapuanIni = 0; terakhir = null;
      sapu.x = clamp(p.x, 14, W - 14); sapu.y = clamp(p.y, LANTAI + 10, H - 12);
      terakhir = { x: sapu.x, y: sapu.y };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      gambar();
    });
    s.on(canvas, 'pointermove', function (e) {
      if (!menyapu) return;
      var p = posisi(e, canvas); sapuKe(p.x, p.y);
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      s.on(canvas, ev, function () { menyapu = false; terakhir = null; });
    });
    s.on(selesaiBtn, 'click', function () { akhiriGame(false); });
    s.keys(function (e) {
      var d = e.shiftKey ? 10 : 24, dipakai = true;
      if (e.key === 'ArrowLeft') sapuKe(sapu.x - d, sapu.y);
      else if (e.key === 'ArrowRight') sapuKe(sapu.x + d, sapu.y);
      else if (e.key === 'ArrowUp') sapuKe(sapu.x, sapu.y - d);
      else if (e.key === 'ArrowDown') sapuKe(sapu.x, sapu.y + d);
      else if (e.key === 'Enter' && !/BUTTON|INPUT/.test(document.activeElement.tagName)) ambilDekat(sapu.x, sapu.y, radius + 16);
      else dipakai = false;
      if (dipakai) e.preventDefault();
    });
    s.every(function () {
      if (s.state !== 'main' || selesaiSudah) return;
      sisaDetik -= .25; hud();
      if (sisaDetik <= 0) akhiriGame(true);
    }, 250);
    s.status('Tahan dan seret sapunya. Sentuh barang yang tertinggal untuk mengembalikannya.');
    hud(); gambar();
  };

  /* ================= 3. PEMANASAN — mengikuti lengkung lambat ================= */
  GAMES.pemanasan = function (s) {
    var W = 480, H = 300;
    var GERAKAN = [
      { nama: 'Bahu berputar pelan', bagian: [240, 190], kata: 'Bahu naik, ke belakang, lalu turun. Seperti melepas tas yang berat.' },
      { nama: 'Leher menoleh lembut', bagian: [240, 166], kata: 'Menoleh sejauh yang nyaman saja. Tidak ada yang perlu dibuktikan.' },
      { nama: 'Pergelangan tangan', bagian: [178, 188], kata: 'Tangan penari bekerja keras; bangunkan dia paling pelan.' },
      { nama: 'Pinggang memutar ringan', bagian: [240, 220], kata: 'Lingkaran kecil dulu. Badan yang hangat tidak perlu dipaksa.' },
      { nama: 'Lutut menekuk ringan', bagian: [230, 256], kata: 'Tekuk sedikit, luruskan lagi. Berhenti jauh sebelum terasa menarik.' },
      { nama: 'Pergelangan kaki', bagian: [252, 284], kata: 'Terakhir kaki, yang akan menahan seluruh tarian.' }
    ];
    var daftar = GERAKAN.slice(0, s.easy ? 4 : 3 + s.diff);
    var durasi = s.easy ? 7600 : 7000 - s.diff * 400;
    var toleransi = s.easy ? .17 : .135 - s.diff * .012;
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0, dilewati = 0;
    var cincin = 0, t0 = 0, jeda = true, beralih = false, sampel = 0, sampelBaik = 0, terlaluCepat = 0;
    var cincinTerakhir = 0, peringatanSampai = 0;

    s.kerangka([['gerakan', 'Gerakan'], ['skor', 'Nilai'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg3b-minta'); s.body.appendChild(minta);
    var canvas = buatCanvas(W, H, 'Lengkung pemanasan: ikuti titik emas yang bergerak lambat dengan cincin hijau');
    canvas.tabIndex = 0; s.body.appendChild(canvas);
    var baris = el('div', 'mg3b-row');
    var kiriBtn = tombol('mg3b-btn', 'Geser Kiri');
    var kananBtn = tombol('mg3b-btn', 'Geser Kanan');
    var stopBtn = tombol('mg3b-btn hijau', 'Tidak Nyaman — Lewati Gerakan Ini');
    baris.appendChild(kiriBtn); baris.appendChild(kananBtn);
    s.body.appendChild(baris); s.body.appendChild(stopBtn);
    stopBtn.classList.add('lebar');
    var ctx = canvas.getContext('2d');

    /* Lengkung setengah lingkaran di atas penari; t 0..1 kiri ke kanan. */
    function titik(t) {
      var a = Math.PI * (1 - t);
      return { x: 240 + Math.cos(a) * 172, y: 196 - Math.sin(a) * 148 };
    }
    function targetKini(kini) {
      var f = clamp((kini - t0) / durasi, 0, 1);
      return (1 - Math.cos(f * Math.PI * 2)) / 2;   /* pergi dan pulang, lambat di ujung */
    }
    function hud() {
      s.chip('gerakan', Math.min(idx + 1, daftar.length) + ' / ' + daftar.length);
      s.chip('skor', idx ? Math.round(poin / idx) : '—');
      s.komboChip(kombo);
    }
    function gambar() {
      var kini = performance.now();
      px(ctx, 0, 0, W, 246, '#efe0bd'); px(ctx, 0, 246, W, 54, '#a27344');
      px(ctx, 0, 246, W, 4, 'rgba(94,59,32,.6)');
      [30, 186, 342].forEach(function (x) {
        px(ctx, x, 16, 108, 150, 'rgba(184,205,210,.75)'); px(ctx, x, 16, 108, 5, C.kayuTua);
      });
      /* zona nyaman: pita lebar di sepanjang lengkung */
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(45,122,99,.22)'; ctx.lineWidth = 30; ctx.beginPath();
      for (var i = 0; i <= 40; i++) { var p = titik(i / 40); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(31,92,77,.65)'; ctx.lineWidth = 3; ctx.setLineDash([7, 7]); ctx.beginPath();
      for (i = 0; i <= 40; i++) { var q = titik(i / 40); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }
      ctx.stroke(); ctx.setLineDash([]);
      gambarPenari(ctx, 240, 292, 5.2, { pakaian: 'harian', kebaya: C.tosca });
      var b = daftar[Math.min(idx, daftar.length - 1)].bagian;
      ctx.strokeStyle = C.emas; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(b[0], b[1], 17 + Math.sin(kini / 420) * 2.5, 0, 7); ctx.stroke();
      var tg = titik(jeda ? 0 : targetKini(kini));
      ctx.fillStyle = C.emas; ctx.beginPath(); ctx.arc(tg.x, tg.y, 11, 0, 7); ctx.fill();
      ctx.fillStyle = C.emasTua; ctx.beginPath(); ctx.arc(tg.x, tg.y, 5, 0, 7); ctx.fill();
      var cg = titik(cincin);
      var dekat = Math.abs(cincin - (jeda ? 0 : targetKini(kini))) <= toleransi;
      ctx.strokeStyle = kini < peringatanSampai ? C.merah : dekat ? C.hijau : '#725c4c';
      ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cg.x, cg.y, 19, 0, 7); ctx.stroke();
      ctx.fillStyle = 'rgba(255,250,240,.9)';
      ctx.font = '700 13px Verdana, sans-serif'; ctx.textAlign = 'center';
      if (kini < peringatanSampai) {
        px(ctx, 128, 8, 224, 26, C.merah);
        ctx.fillStyle = C.krem; ctx.fillText('Pelan-pelan saja', 240, 26);
      }
    }
    function selesaikanGerakan(dilewat) {
      if (beralih || (jeda && !dilewat)) return;
      beralih = true; jeda = true;
      var nilai;
      if (dilewat) {
        dilewati++; nilai = 72;   /* berhenti saat tidak nyaman adalah pilihan yang benar */
        s.status('Gerakan itu dilewati. Mendengarkan badan sendiri selalu pilihan yang benar.', 'bagus');
      } else {
        nilai = sampel ? Math.round(100 * sampelBaik / sampel) : 0;
        nilai = clamp(nilai - Math.min(12, terlaluCepat * 3), 0, 100);
        s.status(nilai >= 82 ? 'Hangat dan tenang. Begitu cara penari menjaga badannya bertahun-tahun.'
          : nilai >= 60 ? 'Cukup mengikuti. Napasnya saja yang perlu lebih pelan.'
          : 'Cincinnya sering tertinggal — tidak apa-apa, badannya tetap terbangun.', nilai >= 60 ? 'bagus' : '');
      }
      poin += nilai;
      if (nilai >= 68) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
      else kombo = 0;
      idx++; hud();
      s.later(function () {
        if (idx >= daftar.length) {
          var skor = poin / daftar.length;
          s.hasil(skor, komboMaks, (dilewati
            ? 'Ada gerakan yang dilewati karena tidak nyaman, dan itu keputusan yang tepat. '
            : '') + (skor >= 75
              ? 'Badan hangat, napas tenang, tidak ada yang dipaksa. Latihan boleh dimulai.'
              : 'Pemanasan selesai tanpa memaksa apa pun. Itu yang paling penting.'));
        } else mulaiGerakan();
      }, 1150);
    }
    function mulaiGerakan() {
      cincin = 0; cincinTerakhir = 0; sampel = 0; sampelBaik = 0; terlaluCepat = 0;
      jeda = true; beralih = false;
      var gerakanIni = idx;
      minta.textContent = daftar[idx].nama + ' — ' + daftar[idx].kata;
      s.status('Siap… ikuti titik emasnya pelan-pelan.');
      hud(); gambar();
      s.later(function () {
        if (s.state !== 'main' || beralih || idx !== gerakanIni) return;
        jeda = false; t0 = performance.now();
        s.status('Ikuti titik emas. Tetap di pita hijau, jangan mengejar.');
      }, 900);
    }
    function geserKe(t) {
      cincin = clamp(t, 0, 1);
    }
    var menyeret = false;
    function dariPointer(e) {
      var p = posisi(e, canvas);
      /* Sudut terhadap pusat lengkung, jadi seretan terasa mengikuti lengkung. */
      var a = Math.atan2(196 - p.y, p.x - 240);
      geserKe(clamp(1 - a / Math.PI, 0, 1));
    }
    s.on(canvas, 'pointerdown', function (e) {
      e.preventDefault(); canvas.focus(); menyeret = true; dariPointer(e);
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    s.on(canvas, 'pointermove', function (e) { if (menyeret) dariPointer(e); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { s.on(canvas, ev, function () { menyeret = false; }); });
    s.on(kiriBtn, 'click', function () { geserKe(cincin - .05); });
    s.on(kananBtn, 'click', function () { geserKe(cincin + .05); });
    s.on(stopBtn, 'click', function () { if (s.state === 'main' && idx < daftar.length) selesaikanGerakan(true); });
    s.keys(function (e) {
      if (e.key === 'ArrowLeft') { geserKe(cincin - .025); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { geserKe(cincin + .025); e.preventDefault(); }
    });
    s.every(function () { if (s.state === 'main') gambar(); }, 33);
    s.every(function () {
      if (s.state !== 'main' || jeda) return;
      var kini = performance.now();
      /* Gerakan cincin yang jauh lebih cepat daripada lengkungnya diminta melambat. */
      if (Math.abs(cincin - cincinTerakhir) > .16) {
        terlaluCepat++; peringatanSampai = kini + 900;
        s.status('Pelan-pelan saja — pemanasan bukan lomba.', 'kurang');
      }
      cincinTerakhir = cincin;
      sampel++;
      var beda = Math.abs(cincin - targetKini(kini));
      sampelBaik += beda <= toleransi ? 1 : beda <= toleransi * 2.2 ? .45 : 0;
      if (kini - t0 >= durasi) selesaikanGerakan(false);
    }, 120);
    mulaiGerakan();
  };

  /* ================= 4. ALAT-MUSIK — menyetem gelombang nada ================= */
  GAMES['alat-musik'] = function (s) {
    var W = 480, H = 286;
    var NAMA = ['bilah paling rendah', 'bilah kedua', 'bilah ketiga', 'bilah tengah',
                'bilah kelima', 'bilah keenam', 'bilah ketujuh', 'bilah paling tinggi'];
    var jumlah = s.easy ? 4 : 3 + s.diff + 1;
    var pilihan = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, jumlah).sort(function (a, b) { return a - b; });
    var bilah = pilihan.map(function (i) {
      var target = 14 + i * 10 + (Math.random() * 6 - 3);       /* 11..87 */
      var arah = Math.random() < .5 ? -1 : 1;
      var awal = clamp(target + arah * (20 + Math.random() * 16), 2, 98);
      if (Math.abs(awal - target) < 15) awal = clamp(target - arah * 24, 2, 98);
      return { i: i, target: Math.round(target), nilai: Math.round(awal), hasil: null };
    });
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0, terkunci = false;

    s.kerangka([['bilah', 'Bilah'], ['skor', 'Nilai'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg3b-minta'); s.body.appendChild(minta);
    var canvas = buatCanvas(W, H, 'Gambang dan dua gelombang nada: gelombang contoh emas dan gelombang bilahmu hijau');
    s.body.appendChild(canvas);
    var label = el('label', 'mg3b-label-pasak', 'Pasak setelan — kiri lebih rendah, kanan lebih tinggi');
    var pasak = document.createElement('input');
    pasak.type = 'range'; pasak.min = '0'; pasak.max = '100'; pasak.step = '1';
    pasak.className = 'mg3b-pasak';
    pasak.setAttribute('aria-label', 'Pasak setelan bilah gambang');
    label.appendChild(pasak); s.body.appendChild(label);
    var baris = el('div', 'mg3b-row');
    var dengarContoh = tombol('mg3b-btn', 'Dengarkan Contoh');
    var dengarKu = tombol('mg3b-btn', 'Dengarkan Bilahku');
    var kunciBtn = tombol('mg3b-btn primary', 'Kunci Setelan');
    baris.appendChild(dengarContoh); baris.appendChild(dengarKu); baris.appendChild(kunciBtn);
    s.body.appendChild(baris);
    var ctx = canvas.getContext('2d');

    function kiniBilah() { return bilah[Math.min(idx, bilah.length - 1)]; }
    function derajat(v) { return clamp(Math.round(v / 100 * 10), 0, 10); }
    function hud() {
      s.chip('bilah', Math.min(idx + 1, bilah.length) + ' / ' + bilah.length);
      s.chip('skor', idx ? Math.round(poin / idx) : '—');
      s.komboChip(kombo);
    }
    function gelombang(v, y, tinggi, warna, tebal) {
      var putaran = 2.4 + v / 100 * 7.6;      /* nada tinggi = gelombang rapat */
      ctx.strokeStyle = warna; ctx.lineWidth = tebal; ctx.beginPath();
      for (var i = 0; i <= 160; i++) {
        var x = 46 + i / 160 * (W - 92);
        var yy = y + Math.sin(i / 160 * Math.PI * 2 * putaran) * tinggi *
                 (1 - i / 160 * .35);
        if (i) ctx.lineTo(x, yy); else ctx.moveTo(x, yy);
      }
      ctx.stroke();
    }
    function gambar() {
      var b = kiniBilah();
      px(ctx, 0, 0, W, H, '#f3e2c0');
      /* gambang: delapan bilah, yang sedang disetem menyala */
      px(ctx, 34, 104, W - 68, 13, C.kayuTua);
      px(ctx, 48, 117, 10, 16, C.kayuTua); px(ctx, W - 58, 117, 10, 16, C.kayuTua);
      for (var i = 0; i < 8; i++) {
        var selesai = bilah.some(function (v) { return v.i === i && v.hasil != null; });
        var aktif = b.i === i && b.hasil == null;
        var bh = 82 - i * 6, x = 52 + i * 49;
        px(ctx, x, 104 - bh, 38, bh, aktif ? C.emas : selesai ? '#8fae7c' : '#b57e46');
        px(ctx, x, 104 - bh, 38, 6, aktif ? C.emasTua : C.kayuTua);
        px(ctx, x + 16, 96 - bh, 7, 7, C.marun);
        px(ctx, x + 16, 92, 7, 7, C.marun);
      }
      ctx.font = '700 12px Verdana, sans-serif'; ctx.textAlign = 'left';
      px(ctx, 30, 140, W - 60, 58, '#fffaf0'); px(ctx, 30, 140, W - 60, 3, C.emasTua);
      ctx.fillStyle = C.emasTua; ctx.fillText('Nada contoh', 40, 157);
      gelombang(b.target, 176, 15, C.emasTua, 3);
      px(ctx, 30, 210, W - 60, 58, '#fffaf0'); px(ctx, 30, 210, W - 60, 3, C.hijau);
      ctx.fillStyle = C.hijau; ctx.fillText(s.easy ? 'Bilahmu (garis tipis = contoh)' : 'Bilahmu', 40, 227);
      if (s.easy) gelombang(b.target, 246, 15, 'rgba(154,106,8,.45)', 2);
      gelombang(Number(pasak.value), 246, 15, C.hijau, 3.4);
    }
    function mulaiBilah() {
      terkunci = false;
      var b = kiniBilah();
      pasak.value = String(b.nilai);
      pasak.disabled = false; kunciBtn.disabled = false;
      minta.textContent = 'Setem ' + NAMA[b.i] + '. Samakan rapat gelombangnya dengan nada contoh.';
      s.status('Dengarkan contohnya, geser pasaknya, lalu bandingkan gelombangnya.');
      hud(); gambar();
    }
    s.on(pasak, 'input', function () { gambar(); });
    s.on(dengarContoh, 'click', function () { s.note(derajat(kiniBilah().target), .26, 'gambang'); });
    s.on(dengarKu, 'click', function () { s.note(derajat(Number(pasak.value)), .26, 'gambang'); });
    s.on(kunciBtn, 'click', function () {
      if (terkunci || s.state !== 'main') return;
      terkunci = true; pasak.disabled = true; kunciBtn.disabled = true;
      var b = kiniBilah(), beda = Number(pasak.value) - b.target;
      var nilai = clamp(Math.round(100 - Math.abs(beda) * (s.easy ? 3 : 3.4 + s.diff * .7)), 0, 100);
      b.hasil = nilai; poin += nilai;
      if (Math.abs(beda) <= (s.easy ? 9 : 7)) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
      else kombo = 0;
      s.note(derajat(Number(pasak.value)), .28, 'gambang');
      s.later(function () { s.note(derajat(b.target), .22, 'kenong'); }, 340);
      idx++; hud(); gambar();
      s.status(Math.abs(beda) <= 3 ? 'Pas sekali. Dua nadanya menyatu seperti satu bunyi.'
        : Math.abs(beda) <= 8 ? 'Sangat dekat — cukup untuk latihan malam ini.'
        : beda > 0 ? 'Masih sedikit terlalu tinggi. Gelombangnya lebih rapat daripada contoh.'
        : 'Masih sedikit terlalu rendah. Gelombangnya lebih renggang daripada contoh.',
        Math.abs(beda) <= 8 ? 'bagus' : '');
      s.later(function () {
        if (idx >= bilah.length) {
          var skor = poin / bilah.length;
          s.hasil(skor, komboMaks, skor >= 78
            ? 'Gambangnya bening lagi. Pemusik sanggar mengangguk dan mempersilakan Mikayla mencoba satu lagu.'
            : 'Sebagian bilah masih bergeser sedikit, tetapi gambangnya sudah jauh lebih enak didengar.');
        } else mulaiBilah();
      }, 1350);
    });
    mulaiBilah();
  };

  /* ================= 5. PAYUNG — menjaga yang berjalan ================= */
  GAMES.payung = function (s) {
    var W = 480, H = 320, TANAH = 288;
    var pelan = kurangiGerak();
    var durasi = (s.easy ? 22 : 24 + s.diff * 2) * 1000;
    var lebarPayung = s.easy ? 92 : 84 - s.diff * 6;
    var lajuHujan = (s.easy ? 3.2 : 3.6 + s.diff * .9) * (pelan ? .65 : 1);  /* tetes per detik */
    var t0 = performance.now(), terakhir = t0;
    var payungX = 120, tetes = [], antre = 0;
    var kering = 100, tertahan = 0, kena = 0, kombo = 0, komboMaks = 0;
    var angin = 0, anginSampai = 0, selesaiSudah = false;
    var genangan = [70, 190, 315, 420].map(function (x, i) { return { x: x, w: 44 + i * 8 }; });

    s.kerangka([['kering', 'Tetap kering'], ['tertahan', 'Tetes tertahan'], ['waktu', 'Sampai halte'], ['kombo', 'Kombo', 'emas']]);
    var canvas = buatCanvas(W, H, 'Hujan di jalan pulang: seret payung supaya tetap di atas Mikayla');
    canvas.tabIndex = 0; s.body.appendChild(canvas);
    var baris = el('div', 'mg3b-row');
    var kiriBtn = tombol('mg3b-btn', 'Payung Kiri');
    var kananBtn = tombol('mg3b-btn', 'Payung Kanan');
    baris.appendChild(kiriBtn); baris.appendChild(kananBtn);
    s.body.appendChild(baris);
    var ctx = canvas.getContext('2d');

    /* Mikayla berjalan sendiri: maju, berhenti di genangan, kadang mundur
       sedikit mengambil jalan. Pemain hanya mengurus payungnya. */
    function mikaylaX(kini) {
      var t = (kini - t0) / 1000;
      var dasar = 240 + Math.sin(t * .34) * 148 + Math.sin(t * .91 + 1.3) * 38;
      return clamp(dasar, 58, W - 58);
    }
    function hud(kini) {
      s.chip('kering', Math.round(kering) + '%');
      s.chip('tertahan', tertahan);
      s.chip('waktu', Math.max(0, Math.ceil((durasi - (kini - t0)) / 1000)) + ' dtk');
      s.komboChip(kombo);
    }
    function gambar(kini) {
      ['#54646f', '#647686', '#788a97', '#8fa1ad'].forEach(function (c, i) { px(ctx, 0, i * 62, W, 63, c); });
      /* rumah dan warung yang basah */
      [8, 118, 330].forEach(function (x, i) {
        px(ctx, x, 128, 96, 122, i === 1 ? '#7d6a58' : '#6d6258');
        ctx.fillStyle = '#4a3a32'; ctx.beginPath();
        ctx.moveTo(x - 8, 130); ctx.lineTo(x + 48, 92); ctx.lineTo(x + 104, 130); ctx.closePath(); ctx.fill();
        px(ctx, x + 14, 152, 24, 30, '#f3c96b'); px(ctx, x + 58, 152, 24, 30, '#39434d');
        px(ctx, x + 36, 198, 26, 52, '#46362c');
      });
      /* halte di ujung */
      px(ctx, 424, 118, 54, 8, C.hijau); px(ctx, 430, 126, 6, 124, '#39434d'); px(ctx, 466, 126, 6, 124, '#39434d');
      px(ctx, 428, 218, 46, 7, C.kayuTua);
      px(ctx, 0, TANAH - 38, W, 38, '#5d6a72');
      px(ctx, 0, TANAH, W, H - TANAH, '#46525e');
      genangan.forEach(function (g) {
        ctx.fillStyle = 'rgba(170,200,220,.75)';
        ctx.beginPath(); ctx.ellipse(g.x, TANAH + 12, g.w / 2, 6, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(230,242,250,.8)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(g.x + Math.sin(kini / 300 + g.x) * 8, TANAH + 12, 8, 2.6, 0, 0, 7); ctx.stroke();
      });
      var mx = mikaylaX(kini);
      /* tas kostum di bahu */
      gambarPenari(ctx, mx, TANAH + 6, 5, { pakaian: 'harian', kebaya: C.merah });
      px(ctx, mx + 22, TANAH - 58, 34, 42, C.hijau);
      px(ctx, mx + 22, TANAH - 58, 34, 7, C.emas);
      ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(mx + 8, TANAH - 92); ctx.lineTo(mx + 34, TANAH - 58); ctx.stroke();
      /* payung, miring mengikuti angin */
      var miring = angin / 260;
      ctx.save(); ctx.translate(payungX, 128); ctx.rotate(miring);
      ctx.fillStyle = C.hijau; ctx.beginPath(); ctx.arc(0, 0, lebarPayung, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.emas;
      [-.78, -.26, .26].forEach(function (f) {
        ctx.beginPath();
        ctx.arc(0, 0, lebarPayung, Math.PI * (1 + (f + 1) / 4), Math.PI * (1 + (f + 1.52) / 4));
        ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      });
      ctx.strokeStyle = 'rgba(20,64,47,.8)'; ctx.lineWidth = 2;
      for (var i = 0; i <= 6; i++) {
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(Math.PI + i / 6 * Math.PI) * lebarPayung,
                   Math.sin(Math.PI + i / 6 * Math.PI) * lebarPayung); ctx.stroke();
      }
      px(ctx, -2, -lebarPayung - 12, 4, 14, C.kayuTua);
      ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, 78); ctx.stroke();
      ctx.beginPath(); ctx.arc(9, 78, 9, Math.PI, Math.PI * 2.1); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = 'rgba(225,240,250,.92)'; ctx.lineWidth = 2.4;
      tetes.forEach(function (d) {
        ctx.beginPath(); ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.vx * .045, d.y - d.vy * .045); ctx.stroke();
      });
    }
    function akhiriGame() {
      if (selesaiSudah) return;
      selesaiSudah = true;
      var rasio = tertahan + kena ? tertahan / (tertahan + kena) : 1;
      var skor = clamp(kering * .82 + rasio * 18, 0, 100);
      s.hasil(skor, komboMaks, kering >= 88
        ? 'Sampai halte hampir kering, tas kostumnya aman. Hujan Jakarta kalah satu kali ini.'
        : kering >= 65
          ? 'Sepatunya basah dan ujung bajunya lembap, tetapi kostum di dalam tas tetap kering.'
          : 'Basah kuyup sampai halte. Di rumah nanti ada handuk, teh hangat, dan Ibu yang tidak marah.');
    }
    function langkah() {
      if (s.state !== 'main' || selesaiSudah) return;
      var kini = performance.now(), dt = Math.min(.08, (kini - terakhir) / 1000);
      terakhir = kini;
      if (kini > anginSampai) {
        anginSampai = kini + 5200 + Math.random() * 2600;
        angin = (Math.random() * 2 - 1) * (s.easy ? 46 : 52 + s.diff * 22);
        s.status(Math.abs(angin) < 18 ? 'Anginnya reda. Hujan turun lurus.'
          : angin > 0 ? 'Angin bertiup ke kanan — hujan ikut miring ke kanan.'
          : 'Angin bertiup ke kiri — hujan ikut miring ke kiri.');
      }
      antre += lajuHujan * dt;
      var mx = mikaylaX(kini);
      while (antre >= 1) {
        antre -= 1;
        /* Sebagian tetes memang mengarah ke sekitar Mikayla, sisanya hujan biasa. */
        var sasaran = Math.random() < .68 ? mx + (Math.random() * 150 - 75) : Math.random() * W;
        var vy = (s.easy ? 240 : 265 + s.diff * 35) * (pelan ? .7 : 1) + Math.random() * 60;
        tetes.push({ x: sasaran - angin * (150 / vy), y: -12, vx: angin, vy: vy });
      }
      tetes = tetes.filter(function (d) {
        d.x += d.vx * dt; d.y += d.vy * dt;
        /* kubah payung: lingkaran berpusat (payungX,128) */
        var dx = d.x - payungX;
        if (Math.abs(dx) <= lebarPayung && d.y > 20) {
          var yKubah = 128 - Math.sqrt(Math.max(0, lebarPayung * lebarPayung - dx * dx));
          if (d.y >= yKubah && d.y <= 140) {
            tertahan++; kombo++; komboMaks = Math.max(komboMaks, kombo);
            return false;
          }
        }
        if (d.y >= 150 && d.y <= TANAH && Math.abs(d.x - mx) < 30) {
          kena++; kombo = 0;
          kering = Math.max(18, kering - (s.easy ? 1.6 : 2.2));
          s.sfx('klik');
          return false;
        }
        return d.y < H + 16;
      });
      hud(kini); gambar(kini);
      if (kini - t0 >= durasi) akhiriGame();
    }
    var menyeret = false;
    function keX(x) { payungX = clamp(x, 40, W - 40); }
    s.on(canvas, 'pointerdown', function (e) {
      e.preventDefault(); canvas.focus(); menyeret = true; keX(posisi(e, canvas).x);
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    s.on(canvas, 'pointermove', function (e) { if (menyeret) keX(posisi(e, canvas).x); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { s.on(canvas, ev, function () { menyeret = false; }); });
    s.on(kiriBtn, 'click', function () { keX(payungX - 34); });
    s.on(kananBtn, 'click', function () { keX(payungX + 34); });
    s.keys(function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keX(payungX - 18); e.preventDefault(); }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keX(payungX + 18); e.preventDefault(); }
    });
    s.status('Hujannya mulai. Jaga payungnya tetap di atas Mikayla.');
    hud(t0); gambar(t0);
    s.every(langkah, 33);
  };

  /* ================= 6. PASAR-BELANJA — timbangan tahan-lepas ================= */
  GAMES['pasar-belanja'] = function (s) {
    var W = 480, H = 292;
    /* laju = gram per detik saat dituang; harga per kilogram. */
    var BAHAN = [
      { nama: 'beras', target: 1000, laju: 520, harga: 14000, warna: '#e9dcc0', kata: 'Beras mengalir seperti air — lepaskan lebih awal dari dugaanmu.' },
      { nama: 'kentang', target: 750, laju: 330, harga: 18000, warna: '#c39a63', kata: 'Kentang untuk perkedel malam ini.' },
      { nama: 'jeruk', target: 600, laju: 285, harga: 22000, warna: '#d97b2f', kata: 'Jeruknya manis, kata penjualnya. Ibu selalu percaya penjual ini.' },
      { nama: 'tomat', target: 500, laju: 250, harga: 16000, warna: '#b83a26', kata: 'Tomat merah untuk sambal dan sup.' },
      { nama: 'wortel', target: 400, laju: 205, harga: 15000, warna: '#d97b2f', kata: 'Wortelnya masih ada daunnya, segar dari pagi.' },
      { nama: 'kacang panjang', target: 300, laju: 155, harga: 12000, warna: '#4d7a35', kata: 'Seikat kacang panjang untuk tumis.' },
      { nama: 'bawang merah', target: 250, laju: 140, harga: 38000, warna: '#8a4a6b', kata: 'Bawang merah, kecil-kecil tetapi harganya tidak kecil.' },
      { nama: 'cabai merah', target: 150, laju: 82, harga: 60000, warna: '#a3261a', kata: 'Cabai dituang pelan-pelan. Sedikit saja sudah pedas.' }
    ];
    var daftar = shuffle(BAHAN).slice(0, s.easy ? 4 : 4 + s.diff);
    var uangBelanja = Math.round(daftar.reduce(function (a, b) {
      return a + b.harga * b.target / 1000;
    }, 0) * 1.22 / 1000) * 1000;
    var sabar = s.easy ? 30000 : 26000 - s.diff * 2500;    /* ms per lapak */
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0, terpakai = 0;
    var gram = 0, arah = 0, t0 = 0, terkunci = true, terakhir = 0;

    s.kerangka([['lapak', 'Belanjaan'], ['uang', 'Uang belanja'], ['sabar', 'Antrean'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg3b-minta'); s.body.appendChild(minta);
    var canvas = buatCanvas(W, H, 'Timbangan pasar: tahan tombol Tambah untuk menuang, lepaskan mendekati berat yang diminta');
    s.body.appendChild(canvas);
    var baris = el('div', 'mg3b-row');
    var kurangBtn = tombol('mg3b-btn', 'Tahan: Kurangi');
    var tambahBtn = tombol('mg3b-btn primary', 'Tahan: Tambah');
    var bungkusBtn = tombol('mg3b-btn hijau', 'Bungkus');
    baris.appendChild(kurangBtn); baris.appendChild(tambahBtn); baris.appendChild(bungkusBtn);
    s.body.appendChild(baris);
    var ctx = canvas.getContext('2d');

    function bahan() { return daftar[Math.min(idx, daftar.length - 1)]; }
    function maksimum() { return bahan().target * 1.7; }
    function hud(kini) {
      s.chip('lapak', Math.min(idx + 1, daftar.length) + ' / ' + daftar.length);
      s.chip('uang', rupiah(Math.max(0, uangBelanja - terpakai)));
      s.chip('sabar', terkunci ? '—' : Math.max(0, Math.ceil((sabar - (kini - t0)) / 1000)) + ' dtk');
      s.komboChip(kombo);
    }
    function gambar() {
      var b = bahan(), i;
      px(ctx, 0, 0, W, H, '#f0dcb4');
      for (i = 0; i < 12; i++) px(ctx, i * 40, 0, 20, 30, i % 2 ? C.krem : C.merah);
      px(ctx, 0, 30, W, 5, C.marun);
      px(ctx, 0, 238, W, 54, C.kayu); px(ctx, 0, 238, W, 6, C.kayuTua);
      /* keranjang bahan di kiri */
      px(ctx, 26, 196, 118, 46, '#a97a45');
      for (i = 0; i < 6; i++) px(ctx, 26 + i * 20, 196, 4, 46, C.kayuTua);
      px(ctx, 26, 196, 118, 6, C.kayuTua);
      for (i = 0; i < 16; i++) {
        ctx.fillStyle = b.warna; ctx.beginPath();
        ctx.arc(42 + (i % 6) * 18, 192 - Math.floor(i / 6) * 13 - (i % 2) * 4, 10, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath();
        ctx.arc(38 + (i % 6) * 18, 188 - Math.floor(i / 6) * 13 - (i % 2) * 4, 3.4, 0, 7); ctx.fill();
      }
      /* aliran saat menuang */
      if (arah > 0) {
        for (i = 0; i < 22; i++) {
          px(ctx, 292 + Math.sin(i * 2.7 + performance.now() / 60) * 9, 58 + i * 4.4, 5, 5, b.warna);
        }
        px(ctx, 262, 38, 72, 22, C.biru); px(ctx, 322, 30, 34, 8, C.kayuTua);
      }
      /* piring timbangan + isi yang menumpuk */
      var isi = clamp(gram / maksimum(), 0, 1);
      ctx.fillStyle = '#8d97a0'; ctx.beginPath();
      ctx.ellipse(298, 168, 82, 15, 0, 0, Math.PI); ctx.fill();
      px(ctx, 216, 162, 164, 7, '#6e7880');
      for (i = 0; i < Math.round(isi * 34); i++) {
        var tingkat = Math.floor(i / 9);
        ctx.fillStyle = b.warna; ctx.beginPath();
        ctx.arc(298 + ((i % 9) - 4) * 15 + tingkat * 5 * (i % 2 ? 1 : -1),
                158 - tingkat * 13, 9.5, 0, 7); ctx.fill();
      }
      px(ctx, 292, 168, 12, 34, '#6e7880');
      /* badan timbangan dan piringan jarum */
      px(ctx, 226, 196, 144, 48, C.hijau); px(ctx, 226, 196, 144, 7, C.emas);
      /* jarum di piringan terpisah di kanan atas supaya terbaca di HP */
      var cx = 408, cy = 108;
      ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.arc(cx, cy, 56, 0, 7); ctx.fill();
      ctx.strokeStyle = C.hijau; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, 56, 0, 7); ctx.stroke();
      function sudut(v) { return Math.PI * .78 + clamp(v / maksimum(), 0, 1) * Math.PI * 1.44; }
      /* zona yang diminta */
      ctx.strokeStyle = 'rgba(224,161,28,.9)'; ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.arc(cx, cy, 47, sudut(b.target * (s.easy ? .88 : .92)), sudut(b.target * (s.easy ? 1.12 : 1.08)));
      ctx.stroke();
      ctx.strokeStyle = '#725c4c'; ctx.lineWidth = 2;
      for (i = 0; i <= 10; i++) {
        var a = sudut(maksimum() * i / 10);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 42, cy + Math.sin(a) * 42);
        ctx.lineTo(cx + Math.cos(a) * 51, cy + Math.sin(a) * 51); ctx.stroke();
      }
      var aj = sudut(gram);
      ctx.strokeStyle = C.merah; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(aj) * 46, cy + Math.sin(aj) * 46); ctx.stroke();
      ctx.fillStyle = C.marun; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, 7); ctx.fill();
      ctx.font = '700 17px Verdana, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = C.marun;
      ctx.fillText(Math.round(gram / 5) * 5 + ' g', cx, cy + 82);
      ctx.font = '700 12px Verdana, sans-serif'; ctx.fillStyle = '#725c4c';
      ctx.fillText('diminta ' + b.target + ' g', cx, cy + 100);
    }
    function mulaiLapak() {
      gram = 0; arah = 0; terkunci = false;
      t0 = performance.now(); terakhir = t0;
      minta.textContent = 'Ibu minta ' + bahan().target + ' gram ' + bahan().nama + '. ' + bahan().kata;
      s.status('Tahan Tambah untuk menuang. Jarum merahnya berhenti di pita emas kalau pas.');
      bungkusBtn.disabled = true;
      hud(t0); gambar();
    }
    function bungkus(habisWaktu) {
      if (terkunci || s.state !== 'main') return;
      terkunci = true; arah = 0; bungkusBtn.disabled = true;
      var b = bahan(), kini = performance.now();
      if (gram < b.target * .25) gram = b.target * .9;   /* penjual membantu, tidak ada yang pulang kosong */
      var beda = Math.abs(gram - b.target) / b.target;
      var ketepatan = clamp(1 - beda * (s.easy ? 2.2 : 2.8), 0, 1);
      var cepat = clamp(1 - (kini - t0) / sabar, 0, 1);
      var nilai = Math.round(ketepatan * 84 + cepat * 16);
      if (habisWaktu) nilai = Math.min(nilai, 62);
      var bayar = Math.round(b.harga * gram / 1000 / 500) * 500;
      terpakai += bayar; poin += nilai;
      if (beda <= (s.easy ? .12 : .09)) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('koin'); }
      else kombo = 0;
      idx++; hud(kini); gambar();
      s.status(habisWaktu ? 'Antreannya sudah panjang — penjualnya membantu membungkus ' + b.nama + ' secukupnya (' + rupiah(bayar) + ').'
        : beda <= .05 ? 'Pas sekali. Penjualnya tertawa, “Sudah bisa jaga lapak ini.” (' + rupiah(bayar) + ')'
        : beda <= .12 ? 'Cukup dekat. Ibu tidak akan kekurangan apa pun malam ini. (' + rupiah(bayar) + ')'
        : gram > b.target ? 'Lebih banyak dari daftar — besok masih bisa dimasak lagi. (' + rupiah(bayar) + ')'
        : 'Sedikit kurang dari daftar, tetapi makan malam tetap jadi. (' + rupiah(bayar) + ')',
        beda <= .12 && !habisWaktu ? 'bagus' : '');
      s.later(function () {
        if (idx >= daftar.length) {
          var skor = poin / daftar.length;
          var sisa = uangBelanja - terpakai;
          s.hasil(skor, komboMaks, (skor >= 78
            ? 'Semua daftar Ibu terpenuhi hampir persis. '
            : 'Belanjaannya lengkap, takarannya saja yang naik-turun. ') +
            (sisa >= 0 ? 'Masih ada kembalian ' + rupiah(sisa) + ' untuk dikembalikan ke Ibu.'
                       : 'Uangnya pas-pasan, tetapi penjual langganan Ibu membulatkannya dengan ramah.'));
        } else mulaiLapak();
      }, 1350);
    }
    function ikatTahan(btn, nilai) {
      s.on(btn, 'pointerdown', function (e) {
        e.preventDefault();
        if (!terkunci) { arah = nilai; btn.classList.add('ditekan'); }
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
        s.on(btn, ev, function () { if (arah === nilai) arah = 0; btn.classList.remove('ditekan'); });
      });
    }
    ikatTahan(tambahBtn, 1); ikatTahan(kurangBtn, -1);
    s.on(bungkusBtn, 'click', function () { bungkus(false); });
    s.keys(function (e) {
      if (e.repeat) { if (e.key === ' ') e.preventDefault(); return; }
      if (e.key === ' ' && !/INPUT/.test(document.activeElement.tagName)) {
        e.preventDefault(); if (!terkunci) arah = 1;
      } else if (e.key === 'b' || e.key === 'B') { if (!terkunci) arah = -1; }
      else if (e.key === 'Enter' && !/BUTTON|INPUT/.test(document.activeElement.tagName)) bungkus(false);
    });
    s.on(document, 'keyup', function (e) {
      if ((e.key === ' ' && arah === 1) || ((e.key === 'b' || e.key === 'B') && arah === -1)) arah = 0;
    });
    s.every(function () {
      if (s.state !== 'main') return;
      var kini = performance.now(), dt = Math.min(.08, (kini - terakhir) / 1000);
      terakhir = kini;
      if (!terkunci) {
        if (arah) {
          var laju = bahan().laju * (s.easy ? .62 : .86 + s.diff * .14);
          gram = clamp(gram + arah * (arah > 0 ? laju : laju * .32) * dt, 0, maksimum());
          bungkusBtn.disabled = gram <= 0;
        }
        hud(kini);
        if (kini - t0 >= sabar) bungkus(true);
      }
      gambar();
    }, 33);
    mulaiLapak();
  };

  window.SelendangMiniGamePacks = window.SelendangMiniGamePacks || [];
  window.SelendangMiniGamePacks.push({
    types: TYPES.map(function (t) {
      return { id: t.id, nama: t.nama, desc: t.desc, ikon: t.ikon };
    }),
    start: start
  });
})();
