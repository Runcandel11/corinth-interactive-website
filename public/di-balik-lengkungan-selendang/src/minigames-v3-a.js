'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — mini game V3, paket A.
 *
 * Enam jenis baru yang didorong ke window.SelendangMiniGamePacks:
 *   masak      mengelola beberapa tungku sekaligus (api, aduk, kematangan)
 *   jahit      menelusuri garis jahitan dengan jarum, dinilai dari simpangannya
 *   sanggul    mengunci arah lalu kedalaman kembang goyang di kepala manekin
 *   batik      melengkapi separuh motif yang hilang menurut aturan simetrinya
 *   tas-tampil menyusun barang persegi panjang ke dalam tas, boleh diputar
 *   lampu      menggerakkan lampu sorot mengikuti penari + mengganti warna aba-aba
 *
 * Kontrak sama V2. opts {title, difficulty (1-3), easy, sim, onSfx};
 * done dipanggil SEKALI dengan {type, score (0-100), combo, skipped, easy,
 * effects, pesan}. start mengembalikan true hanya bila jenisnya milik paket
 * ini, supaya engine bisa mencoba paket berikutnya.
 *
 * Semua bisa dimainkan dengan sentuh, mouse, dan keyboard. Mode Mudah dan
 * Lewati selalu terlihat di kaki panel. Timer dan listener permainan
 * dibersihkan saat selesai, dilewati, atau saat Mode Mudah diganti di tengah
 * permainan. Tanpa request eksternal: semua gambar digambar sendiri.
 */
(function () {

  var TYPES = [
    { id: 'masak', nama: 'Dapur Bersama Ibu', ikon: 'masak',
      desc: 'Jaga beberapa panci sekaligus: atur apinya, aduk sebelum lengket.',
      instruksi: 'Chevyta, ibu Mikayla, yang memegang panci panasnya; Mikayla kebagian mengatur api dan mengaduk dari sisi yang aman. Setiap masakan matang paling baik bila panasnya berada di pita hijau, dan pita itu berpindah setelah masakannya setengah jalan. Masakan yang lama tidak diaduk akan mulai lengket di dasar. Tidak ada masakan yang gagal total di dapur ini — yang dinilai hanya seberapa rapi kamu menjaganya.',
      kontrol: 'Sentuh atau klik tombol api dan Aduk di tiap panci. Keyboard: 1-4 memilih panci, panah atas-bawah mengatur api, Spasi mengaduk.' },
    { id: 'jahit', nama: 'Jahitan Selendang', ikon: 'jahit',
      desc: 'Telusuri garis kapur dengan jarum, tusukan demi tusukan.',
      instruksi: 'Pinggiran selendang yang terlepas ditandai garis kapur dan titik-titik tusukan. Gerakkan jarum mengikuti garisnya dari satu titik ke titik berikutnya. Makin dekat jarum dengan garis kapur sepanjang jalan, makin rapi jahitannya. Keluar jauh dari garis memutus kombo, tetapi jahitannya tetap bisa diteruskan.',
      kontrol: 'Seret jarumnya dengan jari atau mouse, atau gerakkan dengan tombol panah (tahan Shift untuk langkah lebih besar).' },
    { id: 'sanggul', nama: 'Kembang Goyang', ikon: 'sanggul',
      desc: 'Pasang kembang goyang di sanggul manekin: arah dulu, baru kedalaman.',
      instruksi: 'Kak Lia, pelatih di sanggar, meminjamkan kepala manekin untuk berlatih memasang kembang goyang sebelum berani memasangkannya ke teman. Setiap kembang punya arah tujuan yang ditandai garis putus-putus dan kedalaman tujuan di bilah bawah. Kunci dulu arah jarumnya yang berayun, lalu tusukkan saat penanda kedalaman berada di pita hijau.',
      kontrol: 'Sentuh tombol besar di bawah gambar, atau tekan Spasi. Dua tekanan untuk setiap kembang.' },
    { id: 'batik', nama: 'Melengkapi Motif Batik', ikon: 'batik',
      desc: 'Separuh motif sudah dimalam; lengkapi sisanya menurut simetrinya.',
      instruksi: 'Selembar kain latihan sudah dimalam separuhnya. Tugasmu melengkapi separuh yang kosong mengikuti aturan motifnya — dicerminkan, atau diputar setengah lingkaran pada tingkat tersulit. Pilih warna di palet lalu warnai petaknya. Tombol Celup dan Periksa mengunci petak yang sudah tepat, tetapi setiap celupan tambahan dan petak keliru mengurangi nilai sedikit.',
      kontrol: 'Sentuh atau klik petak, boleh juga diseret untuk mewarnai beberapa petak. Keyboard: 1-4 memilih warna, Tab dan Enter mewarnai petak.' },
    { id: 'tas-tampil', nama: 'Tas Tampil', ikon: 'tas-tampil',
      desc: 'Susun kostum dan perlengkapan ke dalam tas sampai semuanya muat.',
      instruksi: 'Besok tampil, dan tasnya hanya satu. Setiap barang memakan petak yang berbeda; kebanyakan boleh diputar, tetapi botol minum harus tetap tegak. Pilih barangnya, putar bila perlu, lalu pilih petak sudut kiri-atasnya. Barang yang sudah masuk boleh diangkat lagi dengan mengetuknya. Barang bertanda bonus tidak wajib, tetapi tas yang memuatnya nilainya lebih baik.',
      kontrol: 'Sentuh atau klik barang lalu petaknya. Keyboard: Tab dan Enter, tombol R memutar barang yang dipilih.' },
    { id: 'lampu', nama: 'Lampu Sorot', ikon: 'lampu',
      desc: 'Ikuti penari dengan lampu sorot dan ganti warnanya sesuai aba-aba.',
      instruksi: 'Malam ini Mikayla membantu di balkon lampu. Penari di panggung berpindah-pindah tempat, kadang maju, kadang mundur, kadang berhenti berpose. Jaga dia tetap di dalam lingkaran cahaya, dan ganti warna lampu setiap kali aba-aba di atas panggung berubah. Cahaya yang menempel lama tanpa lepas menaikkan kombo.',
      kontrol: 'Seret di gambar panggung untuk menggerakkan lampu, atau tahan tombol panah. Angka 1-3 mengganti warna lampu.' }
  ];
  var INFO = {};
  TYPES.forEach(function (t) { INFO[t.id] = t; });

  /* Akibat wajar tiap jenis, kunci sama dengan V2. Nilai baik diskalakan
     menurut skor, biaya tenaga tetap. */
  var EFFECTS = {
    'masak':      { ibu: 3, fokus: 2, mood: 3, kenyang: 5, stamina: -2, stres: -2 },
    'jahit':      { fokus: 4, mental: 2, stamina: -1, stres: -2 },
    'sanggul':    { fokus: 3, pelatih: 2, motivasi: 2, stamina: -1 },
    'batik':      { fokus: 4, mental: 3, mood: 2, stamina: -1, stres: -3 },
    'tas-tampil': { fokus: 3, mental: 2, motivasi: 2, stamina: -2 },
    'lampu':      { fokus: 3, kelompok: 3, pelatih: 2, stamina: -2 }
  };

  /* ================= util ================= */
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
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
  function jarak(x1, y1, x2, y2) { var dx = x2 - x1, dy = y2 - y1; return Math.sqrt(dx * dx + dy * dy); }

  /* Posisi penunjuk dalam koordinat canvas, apa pun ukuran tampilannya. */
  function posisiCanvas(canvas, e) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * canvas.width / Math.max(1, r.width),
      y: (e.clientY - r.top) * canvas.height / Math.max(1, r.height)
    };
  }

  /* ================= gambar sendiri ================= */
  var C = {
    marun: '#6e2418', merah: '#a33b2a', merahMuda: '#c45236', emas: '#e0a11c',
    emasTua: '#9a6a08', krem: '#fff3d6', kertas: '#f7dfae', hijau: '#1f5c4d',
    hijauMuda: '#2d7a63', kulit: '#c98a5e', kulitTua: '#a96f47', rambut: '#2b1a12',
    kayu: '#8a5a33', kayuTua: '#5e3b20', biru: '#3d6e8a', ungu: '#6b4470',
    sogan: '#7a4a1e', tinta: '#33241a'
  };
  function px(ctx, x, y, w, h, warna) {
    ctx.fillStyle = warna;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  /* Penari pixel art: sanggul + kembang goyang, kebaya, kain, selendang.
     cx = tengah badan, kaki = garis lantai, u = ukuran satu piksel. */
  function gambarPenari(ctx, cx, kaki, u, o) {
    o = o || {};
    var kebaya = o.kebaya || C.merah, kain = o.kain || C.hijau, sel = o.selendang || C.emas;
    ctx.save(); ctx.translate(cx, kaki);
    function r(x, y, w, h, warna) { px(ctx, x * u, y * u, w * u, h * u, warna); }
    ctx.fillStyle = 'rgba(46,26,18,.28)';
    ctx.beginPath(); ctx.ellipse(0, u * .4, u * 7, u * 1.2, 0, 0, 7); ctx.fill();
    var i, t;
    for (i = 0; i <= 24; i++) {
      t = i / 24;
      r(-13 + t * 26, -19 - Math.sin(t * Math.PI) * 8 + (o.ayun || 0) * Math.sin(t * Math.PI * 2),
        1.6, 2.2, i % 4 === 0 ? C.emasTua : sel);
    }
    r(-3.4, -1.2, 3.4, 1.2, C.kulitTua); r(1.2, -1.2, 3.8, 1.2, C.kulitTua);
    for (var y = 0; y < 12; y++) { var lebar = 6.4 + y * .34; r(-lebar / 2, -13.4 + y, lebar, 1.05, kain); }
    r(-5.1, -2.6, 10.2, 1.1, C.emasTua);
    for (var m = 0; m < 14; m++)
      r(-3.6 + Math.floor(m / 5) * 3.2 + (m % 2) * 1.2, -12.4 + (m % 5) * 2.1, .9, .9, 'rgba(224,161,28,.85)');
    r(-3.4, -20.4, 6.8, 7.2, kebaya); r(-3.4, -20.4, 6.8, .9, C.emas);
    r(-.45, -20.4, .9, 7.2, C.emas); r(-3.4, -14.2, 6.8, 1, C.marun);
    r(-1.1, -20.4, 2.2, 1.6, C.kulit);
    var a;
    for (a = 0; a < 7; a++) r(-4 - a * 1.25, -19.6 - a * .55, 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    for (a = 0; a < 7; a++) r(3 + a * 1.25, -19.2 + a * .28, 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    r(-1, -21.8, 2, 1.6, C.kulitTua);
    r(-2.5, -26.6, 5, 5.2, C.kulit); r(-2.5, -27.4, 5, 1.8, C.rambut);
    r(-2.9, -26.6, .9, 3.4, C.rambut); r(2, -26.6, .9, 3.4, C.rambut);
    r(-1.9, -29.6, 3.8, 2.4, C.rambut);
    [-3.4, -1.2, 1, 3.2].forEach(function (gx, k) {
      r(gx, -31.4 - (k % 2), .5, 2.2, C.emasTua);
      r(gx - .55, -32.4 - (k % 2), 1.6, 1.6, C.emas);
    });
    r(-1.7, -24.3, .9, .9, C.rambut); r(.9, -24.3, .9, .9, C.rambut);
    r(-.8, -22.5, 1.7, .6, '#8a3b2c');
    ctx.restore();
  }

  /* Spanduk kepala panel: latar kertas bermotif + benda khas tiap jenis. */
  function gambarSpanduk(canvas, type) {
    var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height, x, y, i;
    px(ctx, 0, 0, W, H, C.kertas);
    for (y = 0; y < H; y += 16) for (x = ((y / 16) % 2) * 16; x < W; x += 32) {
      ctx.fillStyle = 'rgba(163,59,42,.13)';
      ctx.beginPath(); ctx.moveTo(x + 8, y); ctx.lineTo(x + 16, y + 8);
      ctx.lineTo(x + 8, y + 16); ctx.lineTo(x, y + 8); ctx.closePath(); ctx.fill();
    }
    px(ctx, 0, H - 14, W, 14, C.kayuTua); px(ctx, 0, H - 18, W, 4, C.kayu);
    var mx = W / 2;
    if (type === 'masak') {
      [-120, 0, 120].forEach(function (d, k) {
        var cx = mx + d;
        for (i = 0; i < 5; i++) /* uap */
          px(ctx, cx - 26 + i * 13 + Math.sin(i * 2 + k) * 4, 12 + (i % 2) * 8, 5, 16, 'rgba(255,250,238,.9)');
        px(ctx, cx - 40, 52, 80, 8, '#4a4a52');                       /* bibir panci */
        px(ctx, cx - 36, 46, 72, 8, [C.emas, C.merahMuda, C.hijauMuda][k]);
        px(ctx, cx - 38, 60, 76, 34, '#5b5b66'); px(ctx, cx - 38, 60, 12, 34, '#7c7c8a');
        px(ctx, cx - 50, 58, 12, 6, '#3c3c44'); px(ctx, cx + 38, 58, 12, 6, '#3c3c44');
        for (i = 0; i < 6; i++) /* api */
          px(ctx, cx - 30 + i * 11, 96 - (i % 3) * 4, 7, 8 + (i % 3) * 4, i % 2 ? C.emas : C.merahMuda);
      });
    } else if (type === 'jahit') {
      px(ctx, mx - 170, 26, 340, 68, C.hijau); px(ctx, mx - 170, 26, 340, 7, C.emasTua);
      px(ctx, mx - 170, 87, 340, 7, C.emasTua);
      for (i = 0; i <= 40; i++) {
        var t = i / 40;
        px(ctx, mx - 155 + t * 310, 60 - Math.sin(t * Math.PI * 4) * 20, 6, 4, i % 2 ? C.krem : C.emas);
      }
      ctx.strokeStyle = '#c9ccd6'; ctx.lineWidth = 4; ctx.beginPath();
      ctx.moveTo(mx + 96, 96); ctx.lineTo(mx + 150, 22); ctx.stroke();
      ctx.strokeStyle = C.merah; ctx.lineWidth = 3; ctx.beginPath();
      ctx.moveTo(mx + 146, 28); ctx.quadraticCurveTo(mx + 196, 6, mx + 206, 52); ctx.stroke();
      px(ctx, mx + 196, 52, 22, 42, C.merah); px(ctx, mx + 193, 48, 28, 7, C.kayu);
      px(ctx, mx + 193, 92, 28, 7, C.kayu);
    } else if (type === 'sanggul') {
      ctx.fillStyle = C.kulit; ctx.beginPath(); ctx.ellipse(mx, 78, 34, 30, 0, 0, 7); ctx.fill();
      ctx.fillStyle = C.rambut; ctx.beginPath(); ctx.ellipse(mx, 66, 38, 30, 0, Math.PI, 0); ctx.fill();
      ctx.beginPath(); ctx.ellipse(mx, 38, 30, 20, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,243,214,.35)'; ctx.lineWidth = 3;
      [-16, 0, 16].forEach(function (d) {
        ctx.beginPath(); ctx.ellipse(mx + d, 38, 9, 17, .3, 0, 7); ctx.stroke();
      });
      [-62, -38, -14, 12, 36, 60].forEach(function (deg) {
        var a = (deg - 90) * Math.PI / 180;
        ctx.strokeStyle = C.emasTua; ctx.lineWidth = 3; ctx.beginPath();
        ctx.moveTo(mx, 40); ctx.lineTo(mx + Math.cos(a) * 62, 40 + Math.sin(a) * 62); ctx.stroke();
        px(ctx, mx + Math.cos(a) * 66 - 7, 40 + Math.sin(a) * 66 - 7, 14, 14, C.emas);
        px(ctx, mx + Math.cos(a) * 66 - 3, 40 + Math.sin(a) * 66 - 3, 6, 6, C.merah);
      });
      px(ctx, mx - 8, 100, 16, 8, C.kayuTua);
    } else if (type === 'batik') {
      var pola = ['..C.C..', '.CMMMC.', 'CMHHHMC', '.CMMMC.', '..C.C..'];
      var warna = { C: C.sogan, M: C.merah, H: C.hijau };
      px(ctx, mx - 150, 12, 300, 92, C.krem); px(ctx, mx - 150, 12, 300, 5, C.sogan);
      px(ctx, mx - 150, 99, 300, 5, C.sogan);
      [-1, 0, 1].forEach(function (k) {
        pola.forEach(function (baris, ry) {
          baris.split('').forEach(function (ch, rx) {
            if (warna[ch]) px(ctx, mx + k * 98 - 42 + rx * 12, 24 + ry * 14, 10, 12, warna[ch]);
          });
        });
      });
    } else if (type === 'tas-tampil') {
      px(ctx, mx - 110, 34, 220, 68, C.biru); px(ctx, mx - 110, 34, 220, 12, '#2c5468');
      px(ctx, mx - 110, 90, 220, 12, '#2c5468');
      ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 6; ctx.beginPath();
      ctx.arc(mx, 38, 42, Math.PI, 0); ctx.stroke();
      px(ctx, mx - 78, 34, 12, 68, C.emasTua); px(ctx, mx + 66, 34, 12, 68, C.emasTua);
      px(ctx, mx - 30, 56, 60, 34, '#2c5468'); px(ctx, mx - 30, 56, 60, 7, C.emas);
      px(ctx, mx + 118, 58, 54, 40, C.merah); px(ctx, mx + 118, 58, 54, 7, C.emas);
      px(ctx, mx - 176, 66, 48, 32, C.hijau); px(ctx, mx - 176, 66, 48, 6, C.emasTua);
      px(ctx, mx + 182, 44, 14, 54, C.hijauMuda); px(ctx, mx + 185, 36, 8, 9, C.marun);
    } else { /* lampu */
      px(ctx, 0, 0, W, H - 14, '#241612');
      for (x = 0; x < 70; x += 14) { px(ctx, x, 0, 9, H - 14, C.marun); px(ctx, W - x - 9, 0, 9, H - 14, C.marun); }
      ctx.fillStyle = 'rgba(255,222,150,.30)';
      ctx.beginPath(); ctx.moveTo(mx - 8, 0); ctx.lineTo(mx + 8, 0);
      ctx.lineTo(mx + 78, H - 16); ctx.lineTo(mx - 78, H - 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,236,180,.55)';
      ctx.beginPath(); ctx.ellipse(mx, H - 18, 78, 10, 0, 0, 7); ctx.fill();
      gambarPenari(ctx, mx, H - 16, 2.6, {});
    }
  }

  /* ================= rangka sesi ================= */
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
    /* Permainan yang memakai Spasi sendiri: cegah tombol yang sedang fokus
       ikut tertekan saat Spasi dilepas, supaya aksinya tidak dobel. */
    s.ambilSpasi = function () {
      s.on(document, 'keyup', function (e) { if (e.code === 'Space') e.preventDefault(); });
    };
    s.bersihkan = function () {
      s.timers.forEach(clearTimeout); s.timers = [];
      s.intervals.forEach(clearInterval); s.intervals = [];
      s.listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
      s.listeners = [];
    };

    container.innerHTML = '';
    var root = el('section', 'v3a');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Mini game ' + info.nama);
    var head = el('div', 'v3a-head');
    head.appendChild(el('div', 'v3a-kicker', info.nama + ' · Tingkat ' + s.diff));
    head.appendChild(el('h2', 'v3a-title', opts.title || info.nama));
    var spanduk = document.createElement('canvas');
    spanduk.className = 'v3a-banner'; spanduk.width = 480; spanduk.height = 120;
    spanduk.setAttribute('aria-hidden', 'true');
    gambarSpanduk(spanduk, type);
    var body = el('div', 'v3a-body');
    var foot = el('div', 'v3a-foot');
    root.appendChild(head); root.appendChild(spanduk); root.appendChild(body); root.appendChild(foot);
    container.appendChild(root);
    s.root = root; s.body = body;

    /* Kaki panel tidak pernah diganti: Mode Mudah dan Lewati selalu terlihat. */
    var easyBtn = tombol('v3a-btn v3a-easy', 'Mode Mudah', 'Mode Mudah: tempo lebih pelan dan target lebih longgar');
    easyBtn.setAttribute('aria-pressed', s.easy ? 'true' : 'false');
    var catatan = el('span', 'v3a-foot-note', 'Cerita tidak pernah terkunci mini game.');
    var skipBtn = tombol('v3a-btn ghost', 'Lewati', 'Lewati mini game ini tanpa hukuman');
    foot.appendChild(easyBtn); foot.appendChild(catatan);
    foot.appendChild(el('span', 'v3a-spacer')); foot.appendChild(skipBtn);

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
      var hud = el('div', 'v3a-hud'); var refs = {};
      (chips || []).forEach(function (c) {
        var chip = el('span', 'v3a-chip' + (c[2] ? ' ' + c[2] : ''));
        chip.appendChild(document.createTextNode(c[1] + ' '));
        var b = el('b', null, '—'); chip.appendChild(b);
        hud.appendChild(chip); refs[c[0]] = { chip: chip, nilai: b };
      });
      var status = el('p', 'v3a-status');
      status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
      if (chips && chips.length) body.appendChild(hud);
      body.appendChild(status);
      s.status = function (teks, cls) { status.textContent = teks; status.className = 'v3a-status' + (cls ? ' ' + cls : ''); };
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
      var kotak = el('div', 'v3a-hasil');
      kotak.appendChild(el('div', 'v3a-label', 'Nilai ' + info.nama));
      var angka = el('div', 'v3a-angka', String(score));
      angka.setAttribute('aria-label', 'Nilai ' + score + ' dari 100');
      kotak.appendChild(angka);
      var bintang = el('div', 'v3a-bintang'); bintang.setAttribute('aria-hidden', 'true');
      [40, 65, 88].forEach(function (ambang) {
        bintang.appendChild(el('i', score >= ambang ? 'nyala' : ''));
      });
      kotak.appendChild(bintang);
      var st = el('p', 'v3a-status' + (score >= 65 ? ' bagus' : ''), label);
      st.setAttribute('role', 'status');
      kotak.appendChild(st);
      body.appendChild(kotak);
      if (combo >= 3) {
        var hud = el('div', 'v3a-hud');
        var chip = el('span', 'v3a-chip emas');
        chip.appendChild(document.createTextNode('Kombo terpanjang '));
        chip.appendChild(el('b', null, String(combo)));
        hud.appendChild(chip); body.appendChild(hud);
      }
      var p = el('p', 'v3a-instruksi', pesan || '');
      p.style.textAlign = 'center';
      body.appendChild(p);
      var ok = tombol('v3a-btn primary lebar', 'Selesai');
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
      body.appendChild(el('p', 'v3a-instruksi', info.instruksi));
      var kartu = el('div', 'v3a-card');
      var a = el('p', null);
      a.appendChild(el('strong', null, 'Cara bermain: '));
      a.appendChild(document.createTextNode(info.kontrol));
      kartu.appendChild(a);
      var b = el('p', 'v3a-kecil', s.easy
        ? 'Mode Mudah aktif: tempo lebih pelan, target lebih longgar, dan ada bantuan tambahan. Ceritanya tetap sama.'
        : 'Terasa terlalu cepat atau sulit? Nyalakan Mode Mudah di bawah, kapan saja. Atau tekan Lewati — cerita tetap lanjut tanpa hukuman.');
      b.style.marginTop = '6px';
      kartu.appendChild(b);
      body.appendChild(kartu);
      var mulai = tombol('v3a-btn primary lebar', 'Mulai');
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

  /* ================= 1. MASAK — beberapa tungku sekaligus =================
   * Bukan soal memilih jawaban: panas tiap panci bergerak sendiri menuju
   * besar apinya, pita sasarannya berpindah di tengah, dan dasarnya makin
   * lengket bila dibiarkan. Pemain membagi perhatian antar-tungku. */
  GAMES.masak = function (s) {
    var MENU = [
      { nama: 'Sayur asem', warna: '#b56a24', awal: [60, 85], akhir: [38, 62],
        matang: 'Asamnya segar, jagungnya empuk.' },
      { nama: 'Nasi liwet', warna: '#e8d9a8', awal: [45, 70], akhir: [28, 50],
        matang: 'Serehnya wangi sampai ke teras.' },
      { nama: 'Telur balado', warna: '#a33b2a', awal: [55, 80], akhir: [40, 64],
        matang: 'Sambalnya mengilap, tidak gosong.' },
      { nama: 'Teh rempah', warna: '#6e3b1e', awal: [68, 90], akhir: [45, 68],
        matang: 'Jahe dan cengkehnya terasa hangat.' }
    ];
    var jumlah = s.easy ? 2 : s.diff + 1;                 /* 2 / 3 / 4 tungku */
    var longgar = s.easy ? 9 : 0;
    var batasMs = (s.easy ? 125 : 100 - s.diff * 5) * 1000;
    var API = [5, 30, 55, 80, 100];                       /* panas tujuan tiap tingkat api */
    var NAMA_API = ['mati', 'kecil', 'sedang', 'besar', 'paling besar'];
    var kombo = 0, komboMaks = 0, dipilih = 0, jalanMs = 0, selesai = false;

    var panci = MENU.slice(0, jumlah).map(function (m, i) {
      return { menu: m, i: i, panas: 24 + i * 6, api: 2, matang: 0, lengket: 8 + i * 9,
               mutu: 100, fase: 0, beres: false, refs: null };
    });
    function pita(p) {
      var z = p.fase ? p.menu.akhir : p.menu.awal;
      return [Math.max(0, z[0] - longgar), Math.min(100, z[1] + longgar)];
    }

    s.kerangka([['skor', 'Kematangan'], ['kombo', 'Kombo aduk', 'emas'], ['waktu', 'Sisa']]);
    var kisi = el('div', 'v3a-tungku');
    s.body.appendChild(kisi);
    s.body.appendChild(el('p', 'v3a-kecil',
      'Pita hijau di bilah panas adalah sasarannya, dan ia turun setelah masakan setengah jalan — ' +
      'kecilkan apinya saat itu. Aduk sebelum bilah lengket penuh. Keyboard: 1-' + jumlah +
      ' memilih panci, panah atas-bawah api, Spasi aduk.'));

    function bilah(cls) {
      var m = el('div', 'v3a-meter ' + cls);
      var zona = el('span', 'v3a-zona'); var isi = el('i'); var jarum = el('span', 'v3a-jarum');
      m.appendChild(zona); m.appendChild(isi); m.appendChild(jarum);
      return { kotak: m, zona: zona, isi: isi, jarum: jarum };
    }
    function barisMeter(nama, b) {
      var row = el('div', 'v3a-meter-row');
      row.appendChild(el('span', 'v3a-meter-nama', nama));
      row.appendChild(b.kotak);
      return row;
    }

    panci.forEach(function (p) {
      var kartu = el('div', 'v3a-panci');
      var kepala = el('div', 'v3a-panci-kepala');
      kepala.appendChild(el('strong', null, p.menu.nama));
      var tanda = el('span', 'v3a-panci-tanda', 'tungku ' + (p.i + 1));
      kepala.appendChild(tanda);
      kartu.appendChild(kepala);
      var wajan = el('div', 'v3a-wajan');
      var kuah = el('div', 'v3a-kuah'); kuah.style.background = p.menu.warna;
      var gelembung = el('div', 'v3a-gelembung');
      for (var g = 0; g < 7; g++) {
        var b = el('i');
        b.style.left = (8 + g * 13) + '%';
        b.style.animationDelay = (g * .17) + 's';
        gelembung.appendChild(b);
      }
      wajan.appendChild(kuah); wajan.appendChild(gelembung);
      var apiEl = el('div', 'v3a-api');
      for (var f = 0; f < 4; f++) apiEl.appendChild(el('i'));
      kartu.appendChild(wajan); kartu.appendChild(apiEl);
      var mPanas = bilah('panas'), mMatang = bilah('matang'), mLengket = bilah('lengket');
      mMatang.zona.style.display = 'none'; mMatang.jarum.style.display = 'none';
      mLengket.zona.style.display = 'none'; mLengket.jarum.style.display = 'none';
      mPanas.isi.style.display = 'none';
      kartu.appendChild(barisMeter('Panas', mPanas));
      kartu.appendChild(barisMeter('Matang', mMatang));
      kartu.appendChild(barisMeter('Lengket', mLengket));
      var kendali = el('div', 'v3a-kendali');
      var kurang = tombol('v3a-btn', '−', 'Kecilkan api ' + p.menu.nama);
      var aduk = tombol('v3a-btn hijau', 'Aduk', 'Aduk ' + p.menu.nama);
      var tambah = tombol('v3a-btn', '+', 'Besarkan api ' + p.menu.nama);
      kurang.addEventListener('click', function () { ubahApi(p, -1); });
      tambah.addEventListener('click', function () { ubahApi(p, 1); });
      aduk.addEventListener('click', function () { adukPanci(p); });
      kartu.addEventListener('pointerdown', function () { dipilih = p.i; gambar(); });
      kendali.appendChild(kurang); kendali.appendChild(aduk); kendali.appendChild(tambah);
      kartu.appendChild(kendali);
      kisi.appendChild(kartu);
      p.refs = { kartu: kartu, tanda: tanda, gelembung: gelembung, api: apiEl,
                 panas: mPanas, matang: mMatang, lengket: mLengket,
                 tombol: [kurang, aduk, tambah] };
    });

    function ubahApi(p, d) {
      if (selesai || p.beres) return;
      dipilih = p.i;
      p.api = clamp(p.api + d, 0, 4);
      s.sfx('klik');
      s.status('Api ' + p.menu.nama.toLowerCase() + ': ' + NAMA_API[p.api] + '.');
      gambar();
    }
    function adukPanci(p) {
      if (selesai || p.beres) return;
      dipilih = p.i;
      var tepat = p.lengket >= 50 && p.lengket < 100;
      var telat = p.lengket >= 100;
      p.lengket = 0;
      p.panas = Math.max(0, p.panas - 3);       /* sendok kayu menurunkan panas sedikit */
      if (tepat) {
        kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar');
        s.status('Diaduk pas sebelum lengket. Ibu mengangguk dari talenan.', 'bagus');
      } else if (telat) {
        kombo = 0; s.sfx('klik');
        s.status('Dasarnya sempat lengket, tetapi terangkat semua. Tidak apa-apa.');
      } else {
        s.sfx('klik');
        s.status(p.menu.nama + ' diaduk. Belum perlu sebenarnya, tetapi wanginya naik.');
      }
      gambar();
    }

    function gambar() {
      panci.forEach(function (p) {
        var r = p.refs, z = pita(p);
        r.kartu.className = 'v3a-panci' + (dipilih === p.i ? ' pilih' : '') + (p.beres ? ' beres' : '');
        r.tanda.textContent = p.beres ? 'matang' : p.fase ? 'api kecil saja' : 'tungku ' + (p.i + 1);
        r.panas.zona.style.left = z[0] + '%';
        r.panas.zona.style.width = (z[1] - z[0]) + '%';
        r.panas.jarum.style.left = 'calc(' + clamp(p.panas, 0, 100) + '% - 2px)';
        r.panas.jarum.className = 'v3a-jarum' +
          (p.panas >= z[0] && p.panas <= z[1] ? ' pas' : p.panas > z[1] + 10 ? ' panas-sekali' : '');
        r.matang.isi.style.width = clamp(p.matang, 0, 100) + '%';
        r.lengket.isi.style.width = clamp(p.lengket, 0, 100) + '%';
        r.lengket.isi.className = p.lengket >= 85 ? 'bahaya' : p.lengket >= 55 ? 'waspada' : '';
        r.gelembung.className = 'v3a-gelembung' + (p.beres ? '' : p.panas > 78 ? ' deras' : p.panas > 45 ? ' ada' : '');
        Array.prototype.forEach.call(r.api.children, function (n, i) {
          n.className = !p.beres && i < p.api ? 'nyala' : '';
        });
        r.tombol.forEach(function (b) { b.disabled = p.beres; });
      });
      var rata = panci.reduce(function (a, p) { return a + p.matang; }, 0) / panci.length;
      s.chip('skor', Math.round(rata) + '%');
      s.chip('kombo', String(kombo));
      s.chip('waktu', Math.max(0, Math.ceil((batasMs - jalanMs) / 1000)) + ' dtk');
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v3a-chip ' + (kombo >= 4 ? 'kombo-panas' : 'emas');
    }

    function tamat(habisWaktu) {
      if (selesai) return;
      selesai = true;
      var nilai = panci.reduce(function (a, p) {
        return a + (p.matang / 100) * (45 + 55 * p.mutu / 100);
      }, 0) / panci.length + Math.min(6, komboMaks);
      var semua = panci.every(function (p) { return p.beres; });
      s.hasil(nilai, komboMaks, semua
        ? 'Semua terangkat tepat waktu. ' + panci.map(function (p) { return p.menu.matang; }).join(' ') +
          ' Chevyta menyendokkan yang pertama untuk Mikayla — juru aduk makan duluan, katanya.'
        : habisWaktu
          ? 'Waktunya habis sebelum semuanya matang, jadi ibu mengambil alih tungku yang tersisa sambil tertawa. ' +
            'Makan malam tetap lengkap; menjaga beberapa panci sekaligus memang pekerjaan yang terlihat gampang dari jauh.'
          : 'Makan malam tersaji, dan dapurnya wangi.');
    }

    var tLalu = performance.now();
    s.every(function () {
      if (selesai) return;
      var now = performance.now(), dt = Math.min(250, now - tLalu) / 1000;
      tLalu = now; jalanMs += dt * 1000;
      panci.forEach(function (p) {
        if (p.beres) return;
        /* panas mengejar besar apinya, dengan goyangan kecil tungku rumahan */
        p.panas += (API[p.api] - p.panas) * Math.min(1, dt * (s.easy ? .22 : .3));
        p.panas = clamp(p.panas + (Math.random() - .5) * dt * 3, 0, 100);
        var z = pita(p), diPita = p.panas >= z[0] && p.panas <= z[1];
        var dekat = p.panas >= z[0] - 13 && p.panas <= z[1] + 13;
        p.matang += dt * (diPita ? (s.easy ? 3.6 : 3.2) : dekat ? 1.3 : p.panas > 30 ? .25 : 0);
        if (p.panas > 38) p.lengket += dt * (2.6 + s.diff * .7 + (p.panas - 38) * .045) * (s.easy ? .65 : 1);
        if (p.panas > z[1] + 12) p.mutu -= dt * 1.4;
        if (p.lengket >= 100) { p.lengket = 100; p.mutu -= dt * 1.8; }
        p.mutu = clamp(p.mutu, 25, 100);
        if (!p.fase && p.matang >= 55) {
          p.fase = 1;
          s.status(p.menu.nama + ' sudah setengah jalan — kecilkan apinya, kata ibu.');
          s.note(5, .12);
        }
        if (p.matang >= 100) {
          p.matang = 100; p.beres = true; p.lengket = 0; s.sfx('benar');
          s.status(p.menu.nama + ' matang. ' + p.menu.matang, 'bagus');
        }
      });
      gambar();
      if (panci.every(function (p) { return p.beres; })) tamat(false);
      else if (jalanMs >= batasMs) tamat(true);
    }, 100);

    s.ambilSpasi();
    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= jumlah) { dipilih = n - 1; gambar(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); ubahApi(panci[dipilih], 1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); ubahApi(panci[dipilih], -1); }
      else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) adukPanci(panci[dipilih]); }
    });
    gambar();
    s.status('Ibu sudah menumis bumbunya. Sisanya bagianmu: api dan sendok kayu.');
  };

  /* ================= 2. JAHIT — menelusuri garis kapur =================
   * Ketepatan jalan jarumnya yang dinilai, bukan kecepatan menekan: setiap
   * gerakan diukur simpangannya dari garis, titik tusukan harus dilewati
   * berurutan, dan jarum tidak bisa melompat ke titik berikutnya. */
  GAMES.jahit = function (s) {
    var W = 480, H = 300;
    var radius = s.easy ? 30 : 26 - s.diff * 2;
    var GARIS = [
      { nama: 'Pinggiran selendang', kain: C.hijau, benang: C.emas,
        fn: function (t) { return 158 - Math.sin(t * Math.PI * 3) * 52; } },
      { nama: 'Kelim kain', kain: '#5b3a63', benang: '#f3c96b',
        fn: function (t) { return 158 - (Math.abs(((t * 5) % 1) * 2 - 1) - .5) * 128; } },
      { nama: 'Lengkung manset kebaya', kain: C.merah, benang: C.krem,
        fn: function (t) { return 196 - Math.sin(t * Math.PI) * 108 + Math.sin(t * Math.PI * 6) * 13; } }
    ];
    var daftar = GARIS.slice(0, s.easy ? 2 : s.diff === 1 ? 2 : 3);
    var perGaris = (s.easy ? 9 : 9 + s.diff * 3);
    var gi = 0, titik = [], berikut = 0, jarum = { x: 0, y: 0 }, jejak = [];
    var simpangTotal = 0, sampel = 0, kombo = 0, komboMaks = 0, tersesat = false;
    var menyeret = false, jeda = false;

    s.kerangka([['skor', 'Kerapian'], ['kombo', 'Kombo', 'emas'], ['garis', 'Jahitan']]);
    var canvas = document.createElement('canvas');
    canvas.className = 'v3a-canvas v3a-seret'; canvas.width = W; canvas.height = H;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'application');
    canvas.setAttribute('aria-label', 'Kain dengan garis kapur. Seret jarum mengikuti garisnya, atau gunakan tombol panah.');
    s.body.appendChild(canvas);
    s.body.appendChild(el('p', 'v3a-kecil',
      'Mulai dari jarumnya, lalu ikuti titik yang menyala. Pelan dan dekat garis lebih baik daripada cepat. ' +
      'Tombol panah juga bisa; tahan Shift untuk langkah lebih besar.'));
    var ctx = canvas.getContext('2d');

    function siapkan() {
      var g = daftar[gi];
      titik = [];
      for (var i = 0; i < perGaris; i++) {
        var t = i / (perGaris - 1);
        titik.push({ x: 46 + t * (W - 92), y: clamp(g.fn(t), 46, H - 46) });
      }
      berikut = 1;
      jarum = { x: titik[0].x, y: titik[0].y };
      jejak = [{ x: jarum.x, y: jarum.y }];
      tersesat = false; jeda = false;
      s.status(g.nama + '. Jarumnya sudah di titik pertama.');
      gambar();
    }
    /* Jarak ke ruas garis terdekat — inilah yang dinilai. */
    function simpangan(x, y) {
      var terbaik = 1e9;
      for (var i = 0; i < titik.length - 1; i++) {
        var a = titik[i], b = titik[i + 1];
        var dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1;
        var t = clamp(((x - a.x) * dx + (y - a.y) * dy) / L, 0, 1);
        terbaik = Math.min(terbaik, jarak(x, y, a.x + dx * t, a.y + dy * t));
      }
      return terbaik;
    }
    function kerapatan() {
      if (!sampel) return 100;
      return clamp(100 - (simpangTotal / sampel) * (s.easy ? 1.15 : 1.5), 0, 100);
    }

    function gambar() {
      var g = daftar[gi];
      px(ctx, 0, 0, W, H, '#e9d3a4');
      px(ctx, 18, 22, W - 36, H - 44, g.kain);
      var x, y, i;
      for (y = 30; y < H - 26; y += 18) for (x = 26 + ((y / 18 | 0) % 2) * 18; x < W - 26; x += 36)
        px(ctx, x, y, 4, 4, 'rgba(255,243,214,.20)');
      px(ctx, 18, 22, W - 36, 6, C.emasTua); px(ctx, 18, H - 28, W - 36, 6, C.emasTua);
      /* garis kapur */
      ctx.strokeStyle = 'rgba(255,250,238,.75)'; ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 6]); ctx.beginPath();
      titik.forEach(function (p, k) { if (k) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
      ctx.stroke(); ctx.setLineDash([]);
      /* benang yang sudah terjahit: jalan jarum yang sebenarnya */
      if (jejak.length > 1) {
        ctx.strokeStyle = g.benang; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
        ctx.beginPath();
        jejak.forEach(function (p, k) { if (k) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
        ctx.stroke();
      }
      titik.forEach(function (p, k) {
        var sudah = k < berikut, tujuan = k === berikut;
        ctx.beginPath();
        ctx.fillStyle = sudah ? C.emas : tujuan ? '#fff6e1' : 'rgba(255,246,225,.45)';
        ctx.arc(p.x, p.y, tujuan ? 8 : 5, 0, 7); ctx.fill();
        if (tujuan) {
          ctx.strokeStyle = C.emas; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(p.x, p.y, radius * .62, 0, 7); ctx.stroke();
        }
        if (sudah) { ctx.fillStyle = C.marun; ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill(); }
      });
      /* jarum + benang ke lubangnya */
      ctx.strokeStyle = C.merahMuda; ctx.lineWidth = 2.5; ctx.beginPath();
      ctx.moveTo(jarum.x + 26, jarum.y - 34);
      ctx.quadraticCurveTo(jarum.x + 62, jarum.y - 58, jarum.x + 84, jarum.y - 18); ctx.stroke();
      ctx.strokeStyle = '#d7dae4'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(jarum.x, jarum.y); ctx.lineTo(jarum.x + 30, jarum.y - 40); ctx.stroke();
      ctx.strokeStyle = '#8d92a4'; ctx.lineWidth = 2; ctx.beginPath();
      ctx.ellipse(jarum.x + 26, jarum.y - 34, 3.4, 6.5, -.65, 0, 7); ctx.stroke();
      for (i = 0; i < 3; i++) px(ctx, 30 + i * 10, H - 20, 6, 6, [C.merah, C.emas, C.hijauMuda][i]);
      s.chip('skor', Math.round(kerapatan()) + '');
      s.chip('kombo', String(kombo));
      s.chip('garis', (gi + 1) + '/' + daftar.length + ' · titik ' + Math.min(berikut, titik.length - 1) + '/' + (titik.length - 1));
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v3a-chip ' + (kombo >= 6 ? 'kombo-panas' : 'emas');
    }

    function gerakkan(nx, ny) {
      if (jeda || berikut >= titik.length) return;
      nx = clamp(nx, 14, W - 14); ny = clamp(ny, 14, H - 14);
      var langkah = jarak(jarum.x, jarum.y, nx, ny);
      if (langkah < 1.5) return;
      /* gerakan panjang dipecah supaya simpangannya terukur jujur dan
         titik tusukan tidak terlewat begitu saja */
      var potong = Math.max(1, Math.ceil(langkah / 7));
      var x0 = jarum.x, y0 = jarum.y;
      for (var i = 1; i <= potong; i++) {
        var x = x0 + (nx - x0) * i / potong, y = y0 + (ny - y0) * i / potong;
        var d = simpangan(x, y);
        simpangTotal += Math.min(70, d); sampel++;
        if (d > 48 && !tersesat) {
          tersesat = true; kombo = 0;
          s.status('Jarumnya jauh dari garis kapur. Kembali pelan-pelan, benangnya tidak akan putus.');
        } else if (d <= 26) tersesat = false;
        jejak.push({ x: x, y: y });
        jarum = { x: x, y: y };
        while (berikut < titik.length && jarak(x, y, titik[berikut].x, titik[berikut].y) <= radius) {
          berikut++;
          if (!tersesat) { kombo++; komboMaks = Math.max(komboMaks, kombo); }
          s.note(2 + (berikut % 5), .1);
          if (berikut < titik.length && berikut % 5 === 0)
            s.status('Tusukan ' + berikut + ' masuk. ' + (kerapatan() >= 82 ? 'Rapi sekali.' : 'Terus, jangan buru-buru.'), 'bagus');
        }
        if (berikut >= titik.length) break;
      }
      if (jejak.length > 900) jejak = jejak.filter(function (_, k) { return k % 2 === 0 || k === jejak.length - 1; });
      gambar();
      if (berikut >= titik.length) {
        jeda = true; menyeret = false; s.sfx('benar');
        if (gi + 1 < daftar.length) {
          s.status(daftar[gi].nama + ' selesai. Berikutnya: ' + daftar[gi + 1].nama.toLowerCase() + '.', 'bagus');
          s.later(function () { gi++; siapkan(); }, 1150);
        } else {
          var nilai = kerapatan() + Math.min(5, komboMaks * .3);
          s.later(function () {
            s.hasil(nilai, komboMaks, nilai >= 85
              ? 'Jahitannya nyaris tidak kelihatan. Selendangnya berkibar lagi tanpa ada yang tahu pernah terlepas.'
              : nilai >= 65
                ? 'Ada satu-dua tusukan yang miring, tetapi pinggirannya kuat lagi. Dari bangku penonton tidak akan ada yang melihatnya.'
                : 'Jahitannya berkelok-kelok seperti jalan pulang, tetapi kainnya utuh lagi. Ibu bilang jahitan pertama semua orang memang begitu.');
          }, 700);
        }
      }
    }

    s.on(canvas, 'pointerdown', function (e) {
      var p = posisiCanvas(canvas, e);
      if (jarak(p.x, p.y, jarum.x, jarum.y) > 74) {
        s.status('Pegang jarumnya dulu — jarum tidak bisa melompat ke titik berikutnya.');
        return;
      }
      menyeret = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    s.on(canvas, 'pointermove', function (e) {
      if (!menyeret) return;
      var p = posisiCanvas(canvas, e);
      gerakkan(p.x, p.y);
      e.preventDefault();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      s.on(canvas, ev, function () { menyeret = false; });
    });
    s.keys(function (e) {
      var langkah = e.shiftKey ? 16 : 7, dx = 0, dy = 0;
      if (e.key === 'ArrowLeft') dx = -langkah;
      else if (e.key === 'ArrowRight') dx = langkah;
      else if (e.key === 'ArrowUp') dy = -langkah;
      else if (e.key === 'ArrowDown') dy = langkah;
      else return;
      e.preventDefault();
      gerakkan(jarum.x + dx, jarum.y + dy);
    });
    siapkan();
  };

  /* ================= 3. SANGGUL — arah lalu kedalaman =================
   * Dua keputusan berwaktu untuk satu kembang: jarum yang berayun dikunci
   * arahnya, baru kedalamannya. Kembang yang sudah terpasang tetap terlihat,
   * jadi sanggulnya terbentuk satu demi satu. */
  GAMES.sanggul = function (s) {
    var W = 480, H = 334, CX = 240, CY = 118;
    var TUJUAN = [
      { sudut: -58, dalam: 62 }, { sudut: -36, dalam: 72 }, { sudut: -14, dalam: 58 },
      { sudut: 10, dalam: 76 }, { sudut: 32, dalam: 64 }, { sudut: 54, dalam: 70 },
      { sudut: 0, dalam: 82 }
    ];
    var daftar = TUJUAN.slice(0, s.easy ? 5 : 4 + s.diff);
    var kecepatan = s.easy ? .85 : 1.05 + s.diff * .38;      /* ayunan per detik */
    var pitaDalam = s.easy ? 15 : 13 - s.diff * 2;
    var idx = 0, tahap = 'arah', sudutTerkunci = 0, terpasang = [];
    var poin = 0, kombo = 0, komboMaks = 0, jeda = false;
    var tMulai = performance.now(), sudutKini = 0, dalamKini = 0;

    s.kerangka([['skor', 'Nilai'], ['kombo', 'Kombo', 'emas'], ['kembang', 'Kembang']]);
    var canvas = document.createElement('canvas');
    canvas.className = 'v3a-canvas'; canvas.width = W; canvas.height = H;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Kepala manekin dengan sanggul. Garis putus-putus menunjukkan arah kembang goyang berikutnya.');
    s.body.appendChild(canvas);
    var aksi = tombol('v3a-btn primary lebar', 'Kunci Arah');
    s.body.appendChild(aksi);
    s.body.appendChild(el('p', 'v3a-kecil',
      'Tekanan pertama mengunci arah jarum yang berayun, tekanan kedua menusukkannya saat penanda ' +
      'kedalaman di pita hijau. Spasi juga bisa. Terlalu dangkal akan lepas saat menari, terlalu dalam tidak nyaman.'));
    var ctx = canvas.getContext('2d');

    function ujung(sudut, panjang) {
      var a = (sudut - 90) * Math.PI / 180;
      return { x: CX + Math.cos(a) * panjang, y: CY + Math.sin(a) * panjang };
    }
    function gambarKembang(sudut, dalam, warna, pudar) {
      var pangkal = ujung(sudut, 18 + (100 - dalam) * .18);
      var kepala = ujung(sudut, 88 + (100 - dalam) * .3);
      ctx.globalAlpha = pudar ? .55 : 1;
      ctx.strokeStyle = C.emasTua; ctx.lineWidth = 3.5; ctx.beginPath();
      ctx.moveTo(pangkal.x, pangkal.y); ctx.lineTo(kepala.x, kepala.y); ctx.stroke();
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3;
        px(ctx, kepala.x + Math.cos(a) * 10 - 5, kepala.y + Math.sin(a) * 10 - 5, 10, 10, warna);
      }
      px(ctx, kepala.x - 6, kepala.y - 6, 12, 12, C.emas);
      px(ctx, kepala.x - 3, kepala.y - 3, 6, 6, C.merah);
      ctx.globalAlpha = 1;
    }
    function gambar() {
      px(ctx, 0, 0, W, H, '#f2dcb2');
      var x, i;
      for (x = 0; x < W; x += 34) px(ctx, x, 0, 5, H, 'rgba(138,90,51,.14)');
      px(ctx, 0, 274, W, 12, C.kayuTua); px(ctx, 0, 274, W, 4, C.kayu);
      /* cermin sanggar di belakang */
      px(ctx, CX - 128, 18, 256, 238, '#cfe0dc'); px(ctx, CX - 128, 18, 256, 8, C.kayuTua);
      px(ctx, CX - 128, 18, 8, 238, C.kayuTua); px(ctx, CX + 120, 18, 8, 238, C.kayuTua);
      for (i = 0; i < 4; i++) {
        ctx.fillStyle = 'rgba(255,255,255,.28)';
        ctx.beginPath();
        ctx.moveTo(CX - 110 + i * 58, 256); ctx.lineTo(CX - 60 + i * 58, 26);
        ctx.lineTo(CX - 38 + i * 58, 26); ctx.lineTo(CX - 88 + i * 58, 256);
        ctx.closePath(); ctx.fill();
      }
      /* leher dan dudukan manekin, lalu kepala tampak belakang */
      px(ctx, CX - 16, 232, 32, 34, C.kulitTua);
      px(ctx, CX - 58, 264, 116, 10, C.kayuTua); px(ctx, CX - 8, 240, 16, 26, C.kayu);
      ctx.fillStyle = C.kulit;
      ctx.beginPath(); ctx.ellipse(CX, 206, 62, 58, 0, 0, 7); ctx.fill();
      px(ctx, CX - 70, 198, 12, 22, C.kulit); px(ctx, CX + 58, 198, 12, 22, C.kulit);
      ctx.fillStyle = C.rambut;
      ctx.beginPath(); ctx.ellipse(CX, 196, 66, 62, 0, Math.PI * .96, Math.PI * 2.04); ctx.fill();
      ctx.beginPath(); ctx.ellipse(CX, 196, 66, 40, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,243,214,.22)'; ctx.lineWidth = 3;
      for (i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(CX + i * 17, 232);
        ctx.quadraticCurveTo(CX + i * 21, 182, CX + i * 8, CY + 16);
        ctx.stroke();
      }
      /* sanggulnya */
      ctx.fillStyle = '#3a2417';
      ctx.beginPath(); ctx.ellipse(CX, CY, 47, 34, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,243,214,.34)'; ctx.lineWidth = 3.5;
      [-28, -14, 0, 14, 28].forEach(function (d) {
        ctx.beginPath(); ctx.ellipse(CX + d, CY, 11, 29, .28, 0, 7); ctx.stroke();
      });
      px(ctx, CX - 47, CY + 28, 94, 7, C.emasTua);           /* tali sanggul */
      terpasang.forEach(function (k) { gambarKembang(k.sudut, k.dalam, k.bagus ? '#f3c96b' : '#c9a45c', false); });

      if (idx < daftar.length && !jeda) {
        var t = daftar[idx];
        var a = ujung(t.sudut, 30), b = ujung(t.sudut, 106);
        ctx.strokeStyle = C.hijau; ctx.lineWidth = 3; ctx.setLineDash([7, 6]);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = C.hijauMuda; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(b.x, b.y, 17, 0, 7); ctx.stroke();
        if (tahap === 'arah') gambarKembang(sudutKini, 46, '#f3c96b', true);
        else gambarKembang(sudutTerkunci, dalamKini, '#f3c96b', true);
      }
      /* bilah kedalaman */
      var bx = 70, bw = W - 140, by = H - 22;
      px(ctx, 0, H - 48, W, 48, '#fdf0d2');
      px(ctx, 0, H - 48, W, 3, C.emasTua);
      px(ctx, bx, by, bw, 13, '#e8d5ae');
      if (idx < daftar.length) {
        var t2 = daftar[idx];
        px(ctx, bx + bw * (t2.dalam - pitaDalam) / 100, by, bw * pitaDalam * 2 / 100, 13, 'rgba(45,122,99,.55)');
        px(ctx, bx + bw * t2.dalam / 100 - 1.5, by - 3, 3, 19, C.hijau);
      }
      if (tahap === 'dalam' && !jeda) px(ctx, bx + bw * dalamKini / 100 - 3, by - 5, 6, 23, C.merah);
      ctx.fillStyle = C.tinta; ctx.font = 'bold 11px Verdana, sans-serif';
      ctx.fillText('kedalaman: dangkal', bx, by - 7);
      ctx.textAlign = 'right'; ctx.fillText('dalam', bx + bw, by - 6); ctx.textAlign = 'left';
      s.chip('skor', idx ? String(Math.round(poin / idx)) : '—');
      s.chip('kombo', String(kombo));
      s.chip('kembang', Math.min(idx + 1, daftar.length) + '/' + daftar.length);
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v3a-chip ' + (kombo >= 3 ? 'kombo-panas' : 'emas');
    }

    s.every(function () {
      if (jeda || idx >= daftar.length) return;
      var t = (performance.now() - tMulai) / 1000;
      if (tahap === 'arah') sudutKini = Math.sin(t * kecepatan * Math.PI * 2 - Math.PI / 2) * 74;
      else dalamKini = 50 - Math.cos(t * (kecepatan + .25) * Math.PI * 2) * 50;
      gambar();
    }, 30);

    function tekan() {
      if (jeda || idx >= daftar.length) return;
      if (tahap === 'arah') {
        sudutTerkunci = sudutKini;
        tahap = 'dalam'; tMulai = performance.now(); dalamKini = 0;
        aksi.textContent = 'Tusukkan';
        s.sfx('klik');
        var beda = Math.abs(sudutTerkunci - daftar[idx].sudut);
        s.status(beda <= 7 ? 'Arahnya pas. Sekarang kedalamannya.'
          : beda <= 18 ? 'Arahnya sedikit melenceng, masih bisa diselamatkan kedalamannya.'
          : 'Arahnya jauh dari garis. Tusukkan saja, nanti dibetulkan Kak Lia.');
        gambar();
        return;
      }
      var t = daftar[idx];
      var errSudut = Math.abs(sudutTerkunci - t.sudut);
      var errDalam = Math.abs(dalamKini - t.dalam);
      var nilai = clamp(100 - errSudut * (s.easy ? 1.1 : 1.5) - errDalam * (s.easy ? .7 : 1), 5, 100);
      poin += nilai;
      terpasang.push({ sudut: sudutTerkunci, dalam: dalamKini, bagus: nilai >= 75 });
      if (nilai >= 75) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
      else { kombo = 0; s.sfx('klik'); }
      idx++; jeda = true;
      s.status(nilai >= 88 ? 'Kembangnya duduk manis dan bergoyang pas.'
        : nilai >= 70 ? 'Terpasang kuat. Goyangannya akan kelihatan dari jauh.'
        : dalamKini < t.dalam - 18 ? 'Agak dangkal — yang seperti ini bisa lepas di tengah tarian.'
        : dalamKini > t.dalam + 18 ? 'Terlalu dalam. Di kepala sungguhan ini akan terasa mengganggu.'
        : 'Terpasang, walau miring sedikit dari kawan-kawannya.',
        nilai >= 70 ? 'bagus' : '');
      gambar();
      s.later(function () {
        jeda = false;
        if (idx >= daftar.length) {
          var akhir = poin / daftar.length;
          s.hasil(akhir, komboMaks, akhir >= 85
            ? 'Kak Lia memutar manekinnya sekali, lalu mengangguk. "Besok kamu yang memasangkan punya teman-temanmu."'
            : akhir >= 65
              ? 'Sanggulnya rapi dari depan, sedikit ramai dari samping. Kak Lia membetulkan dua kembang sambil menunjukkan caranya memegang pangkalnya.'
              : 'Kembangnya terpasang semua, walau tidak ada dua yang sepakat soal arah. Manekin memang ada untuk itu — besok dicoba lagi.');
          return;
        }
        tahap = 'arah'; tMulai = performance.now();
        aksi.textContent = 'Kunci Arah';
        s.status('Kembang ke-' + (idx + 1) + '. Ikuti garis putus-putus yang baru.');
        gambar();
      }, 950);
    }
    aksi.addEventListener('click', tekan);
    s.ambilSpasi();
    s.keys(function (e) {
      if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) tekan(); }
    });
    s.status('Manekinnya diam saja, untungnya. Kembang pertama di sisi kiri.');
    gambar();
  };

  /* ================= 4. BATIK — separuh motif yang hilang =================
   * Bukan menyalin contoh yang utuh: separuhnya memang tidak ada, dan
   * pemain harus memakai aturan simetrinya. Tingkat 3 diputar 180 derajat,
   * yang terasa sangat berbeda dari cermin. */
  GAMES.batik = function (s) {
    var tingkat = s.easy ? Math.max(1, s.diff - 1) : s.diff;
    var WARNA = [
      { id: '.', nama: 'Krem kain', cls: 'krem' },
      { id: 'C', nama: 'Cokelat sogan', cls: 'sogan' },
      { id: 'M', nama: 'Merah bata', cls: 'merah' },
      { id: 'H', nama: 'Hijau lumut', cls: 'hijau' }
    ];
    /* Separuh yang sudah dimalam, ditulis tangan. Cermin: kolom terakhir
       adalah sumbu tengahnya. Putar: baris-baris atas saja. */
    var POLA = {
      1: { jenis: 'cermin', nama: 'Kembang kecil', separuh: [
        '..C.', '.CMM', 'CHMC', '.CMM', '..C.', 'C.C.'] },
      2: { jenis: 'cermin', nama: 'Sulur dan kembang', separuh: [
        'C..C.', '.CMCM', '..MHC', 'CMHHM', '..MHC', '.CMCM', 'C..C.'] },
      3: { jenis: 'putar', nama: 'Mega mendung latihan', separuh: [
        'CM..C...', '.MH.CM.C', '..C.HM..', 'C.MC..HM'] }
    };
    var pola = POLA[tingkat];
    var target = [], diberi = [];
    (function bangun() {
      var r, c;
      if (pola.jenis === 'cermin') {
        var lebarSeparuh = pola.separuh[0].length, lebar = lebarSeparuh * 2 - 1;
        pola.separuh.forEach(function (baris) {
          var t = [], d = [];
          for (c = 0; c < lebar; c++) {
            var sumber = c < lebarSeparuh ? c : lebar - 1 - c;
            t.push(baris[sumber]); d.push(c < lebarSeparuh);
          }
          target.push(t); diberi.push(d);
        });
      } else {
        var lebar2 = pola.separuh[0].length, tinggi = pola.separuh.length * 2;
        for (r = 0; r < tinggi; r++) {
          var t2 = [], d2 = [];
          for (c = 0; c < lebar2; c++) {
            if (r < pola.separuh.length) { t2.push(pola.separuh[r][c]); d2.push(true); }
            else { t2.push(pola.separuh[tinggi - 1 - r][lebar2 - 1 - c]); d2.push(false); }
          }
          target.push(t2); diberi.push(d2);
        }
      }
    })();
    var tinggi = target.length, lebar = target[0].length;
    var isi = [], terkunci = [], keliru = [], r, c;
    for (r = 0; r < tinggi; r++) {
      isi.push([]); terkunci.push([]); keliru.push([]);
      for (c = 0; c < lebar; c++) {
        isi[r].push(diberi[r][c] ? target[r][c] : '.');
        terkunci[r].push(diberi[r][c]); keliru[r].push(false);
      }
    }
    var warnaKini = 'C', celupan = 0, totalKeliru = 0, komboMaks = 0, mengecat = false, selesai = false;
    var jumlahKosong = 0;
    diberi.forEach(function (baris) { baris.forEach(function (d) { if (!d) jumlahKosong++; }); });

    s.kerangka([['skor', 'Petak tepat'], ['kombo', 'Kombo', 'emas'], ['celup', 'Celupan']]);
    var kartu = el('div', 'v3a-card');
    kartu.appendChild(el('div', 'v3a-siapa', 'Motif ' + pola.nama.toLowerCase()));
    kartu.appendChild(el('p', 'v3a-kecil', pola.jenis === 'cermin'
      ? 'Aturannya: sisi kanan adalah cermin sisi kiri. Petak paling kiri berpasangan dengan petak paling kanan, dan seterusnya. Kolom tengahnya sudah dimalam.'
      : 'Aturannya: separuh bawah adalah separuh atas yang diputar setengah lingkaran. Sudut kiri-atas berpasangan dengan sudut kanan-bawah.'));
    s.body.appendChild(kartu);

    var palet = el('div', 'v3a-palet');
    s.body.appendChild(palet);
    var kain = el('div', 'v3a-kain');
    kain.style.gridTemplateColumns = 'repeat(' + lebar + ', 1fr)';
    kain.style.maxWidth = (lebar * 62) + 'px';
    s.body.appendChild(kain);
    var baris = el('div', 'v3a-row');
    var celup = tombol('v3a-btn primary', 'Celup dan Periksa');
    var sudahi = tombol('v3a-btn ghost', 'Selesai Apa Adanya');
    baris.appendChild(celup); baris.appendChild(sudahi);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'v3a-kecil',
      'Pilih warna, lalu ketuk atau seret di petak yang kosong. Angka 1-4 mengganti warna. ' +
      'Petak yang sudah tepat terkunci sesudah dicelup.' +
      (s.easy ? ' Mode Mudah: titik kecil menandai petak yang memang perlu warna.' : '')));

    var tombolWarna = WARNA.map(function (w, i) {
      var b = tombol('v3a-warna ' + w.cls, '', 'Warna ' + (i + 1) + ': ' + w.nama);
      b.appendChild(el('span', 'v3a-warna-nama', w.nama));
      b.appendChild(el('span', 'v3a-sub', String(i + 1)));
      b.addEventListener('click', function () { pilihWarna(w.id); });
      palet.appendChild(b);
      return b;
    });
    function pilihWarna(id) {
      warnaKini = id; s.sfx('klik');
      WARNA.forEach(function (w, i) {
        tombolWarna[i].className = 'v3a-warna ' + w.cls + (w.id === id ? ' pilih' : '');
        tombolWarna[i].setAttribute('aria-pressed', w.id === id ? 'true' : 'false');
      });
    }

    var petak = [];
    for (r = 0; r < tinggi; r++) {
      petak.push([]);
      for (c = 0; c < lebar; c++) {
        (function (r, c) {
          var b = tombol('v3a-petak', '', '');
          b.addEventListener('click', function () { cat(r, c); });
          b.addEventListener('pointerdown', function (e) {
            if (terkunci[r][c]) return;
            mengecat = true; cat(r, c); e.preventDefault();
          });
          b.addEventListener('pointerenter', function () { if (mengecat) cat(r, c); });
          kain.appendChild(b);
          petak[r].push(b);
        })(r, c);
      }
    }
    s.on(document, 'pointerup', function () { mengecat = false; });

    function namaWarna(id) {
      var w = WARNA.filter(function (x) { return x.id === id; })[0];
      return w ? w.nama : id;
    }
    function gambar() {
      var tepatTerkunci = 0;
      for (var r = 0; r < tinggi; r++) for (var c = 0; c < lebar; c++) {
        var w = WARNA.filter(function (x) { return x.id === isi[r][c]; })[0];
        var b = petak[r][c];
        b.className = 'v3a-petak ' + w.cls
          + (diberi[r][c] ? ' diberi' : '')
          + (!diberi[r][c] && terkunci[r][c] ? ' terkunci' : '')
          + (keliru[r][c] ? ' keliru' : '')
          + (s.easy && !terkunci[r][c] && target[r][c] !== '.' ? ' perlu-warna' : '');
        b.disabled = terkunci[r][c];
        b.setAttribute('aria-label',
          'Baris ' + (r + 1) + ' kolom ' + (c + 1) + ', ' + namaWarna(isi[r][c]).toLowerCase()
          + (diberi[r][c] ? ', sudah dimalam' : terkunci[r][c] ? ', sudah tepat' : keliru[r][c] ? ', belum tepat' : ''));
        if (!diberi[r][c] && terkunci[r][c]) tepatTerkunci++;
      }
      s.chip('skor', tepatTerkunci + '/' + jumlahKosong);
      s.chip('kombo', String(komboMaks));
      s.chip('celup', String(celupan));
      return tepatTerkunci;
    }
    function cat(r, c) {
      if (selesai || terkunci[r][c] || isi[r][c] === warnaKini) return;
      isi[r][c] = warnaKini; keliru[r][c] = false;
      s.note(3 + WARNA.map(function (w) { return w.id; }).indexOf(warnaKini), .07);
      gambar();
    }
    function nilaiAkhir(tepat) {
      return clamp(tepat / jumlahKosong * 100 - totalKeliru * 1.6 - Math.max(0, celupan - 1) * 4, 0, 100);
    }
    function tamat(utuh) {
      if (selesai) return;
      selesai = true;
      var tepat = 0;
      for (var r = 0; r < tinggi; r++) for (var c = 0; c < lebar; c++)
        if (!diberi[r][c] && isi[r][c] === target[r][c]) tepat++;
      var nilai = nilaiAkhir(tepat);
      s.hasil(nilai, komboMaks, utuh && celupan <= 1
        ? 'Sekali celup dan motifnya utuh. Cantingnya bahkan tidak menetes sekali pun.'
        : utuh
          ? 'Motifnya utuh sesudah ' + celupan + ' celupan. Kain latihan ini boleh dipakai membungkus sanggul.'
          : 'Kainnya diangkat sebelum motifnya lengkap — ' + tepat + ' dari ' + jumlahKosong +
            ' petak sudah tepat. Kain latihan memang untuk salah.');
    }
    celup.addEventListener('click', function () {
      if (selesai) return;
      celupan++;
      var baru = 0, salah = 0, beruntun = 0;
      for (var r = 0; r < tinggi; r++) for (var c = 0; c < lebar; c++) {
        if (diberi[r][c] || terkunci[r][c]) continue;
        if (isi[r][c] === target[r][c]) {
          terkunci[r][c] = true; keliru[r][c] = false; baru++;
          beruntun++; komboMaks = Math.max(komboMaks, beruntun);
        } else {
          keliru[r][c] = true; salah++; totalKeliru++; beruntun = 0;
        }
      }
      var tepat = gambar();
      if (tepat >= jumlahKosong) { s.sfx('benar'); tamat(true); return; }
      s.sfx(salah ? 'klik' : 'benar');
      s.status(baru + ' petak baru terkunci, ' + salah + ' masih belum tepat (berbingkai merah). ' +
        (pola.jenis === 'cermin' ? 'Bandingkan lagi dengan cerminnya di sisi kiri.'
                                  : 'Ingat: diputar, bukan dicerminkan.'),
        salah ? '' : 'bagus');
    });
    sudahi.addEventListener('click', function () { tamat(false); });
    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= WARNA.length) pilihWarna(WARNA[n - 1].id);
    });
    pilihWarna('C');
    gambar();
    s.status('Malamnya masih hangat. Mulai dari petak yang pasangannya paling gampang dilihat.');
  };

  /* ================= 5. TAS TAMPIL — teka-teki ruang =================
   * Barang persegi panjang, boleh diputar kecuali botol, dan tasnya selalu
   * terbukti muat: tiap tingkat dirancang dari susunan yang memang jadi,
   * lalu diberi beberapa petak longgar. */
  GAMES['tas-tampil'] = function (s) {
    /* [nama, lebar, tinggi, warna, bonus?, takBolehDiputar?] */
    var TINGKAT = {
      1: { lebar: 6, tinggi: 4, barang: [
        ['Kostum', 3, 2, '#a33b2a'], ['Kotak sanggul', 2, 2, '#9a6a08'],
        ['Selendang', 2, 2, '#e0a11c'], ['Bekal', 2, 1, '#1f5c4d'],
        ['Botol minum', 1, 2, '#3d6e8a', false, true], ['Sandal', 2, 1, '#6b4470'],
        ['Handuk kecil', 1, 2, '#2d7a63', true], ['Jepit cadangan', 1, 1, '#c45236', true]] },
      2: { lebar: 7, tinggi: 5, barang: [
        ['Kostum', 3, 2, '#a33b2a'], ['Kain', 3, 2, '#1f5c4d'],
        ['Kotak sanggul', 2, 2, '#9a6a08'], ['Selendang', 2, 2, '#e0a11c'],
        ['Pouch kembang', 2, 2, '#6b4470'], ['Botol minum', 1, 2, '#3d6e8a', false, true],
        ['Handuk', 1, 2, '#2d7a63'], ['Bekal', 2, 1, '#b56a24'], ['Sandal', 2, 1, '#5b3a63'],
        ['Buku catatan', 2, 1, '#7a4a1e', true], ['Jepit cadangan', 1, 1, '#c45236', true]] },
      3: { lebar: 8, tinggi: 5, barang: [
        ['Kostum', 3, 2, '#a33b2a'], ['Kain', 3, 2, '#1f5c4d'],
        ['Kotak sanggul', 2, 2, '#9a6a08'], ['Selendang', 2, 2, '#e0a11c'],
        ['Pouch kembang', 2, 2, '#6b4470'], ['Tas bekal', 3, 2, '#b56a24'],
        ['Botol minum', 1, 2, '#3d6e8a', false, true], ['Sandal', 2, 1, '#5b3a63'],
        ['Handuk', 2, 1, '#2d7a63'], ['Buku catatan', 2, 1, '#7a4a1e', true],
        ['Jepit cadangan', 1, 1, '#c45236', true]] }
    };
    var cfg = TINGKAT[s.easy ? Math.max(1, s.diff - 1) : s.diff];
    var L = cfg.lebar, T = cfg.tinggi;
    var barang = cfg.barang.map(function (b, i) {
      return { id: i, nama: b[0], w: b[1], h: b[2], warna: b[3], bonus: !!b[4],
               tegak: !!b[5], diputar: false, x: null, y: null };
    });
    var dipilih = null, bayangan = null, gagal = 0, kombo = 0, komboMaks = 0;
    var ingatkan = false, selesai = false;

    function ukuran(b) { return b.diputar ? { w: b.h, h: b.w } : { w: b.w, h: b.h }; }
    function penghuni(x, y) {
      var ketemu = null;
      barang.forEach(function (b) {
        if (b.x == null) return;
        var u = ukuran(b);
        if (x >= b.x && x < b.x + u.w && y >= b.y && y < b.y + u.h) ketemu = b;
      });
      return ketemu;
    }
    function muat(b, x, y) {
      var u = ukuran(b);
      if (x < 0 || y < 0 || x + u.w > L || y + u.h > T) return false;
      for (var j = y; j < y + u.h; j++) for (var i = x; i < x + u.w; i++)
        if (penghuni(i, j)) return false;
      return true;
    }
    function wajibMasuk() { return barang.filter(function (b) { return !b.bonus && b.x != null; }).length; }
    function wajibTotal() { return barang.filter(function (b) { return !b.bonus; }).length; }

    s.kerangka([['skor', 'Barang wajib'], ['kombo', 'Kombo', 'emas'], ['bonus', 'Bonus']]);
    var tas = el('div', 'v3a-tas');
    tas.style.gridTemplateColumns = 'repeat(' + L + ', 1fr)';
    tas.style.maxWidth = (L * 72) + 'px';
    s.body.appendChild(tas);
    var nampan = el('div', 'v3a-nampan');
    s.body.appendChild(nampan);
    var baris = el('div', 'v3a-row');
    var putar = tombol('v3a-btn', 'Putar Barang');
    var tutup = tombol('v3a-btn primary', 'Tutup Tas');
    baris.appendChild(putar); baris.appendChild(tutup);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'v3a-kecil',
      'Pilih barang di bawah, lalu pilih petak sudut kiri-atasnya di tas. Ketuk barang yang sudah ' +
      'masuk untuk mengangkatnya lagi. Tombol R memutar; botol minum harus tetap tegak.'));

    var sel = [];
    for (var y = 0; y < T; y++) {
      sel.push([]);
      for (var x = 0; x < L; x++) {
        (function (x, y) {
          var b = tombol('v3a-sel-tas', '', '');
          b.addEventListener('click', function () { ketukSel(x, y); });
          b.addEventListener('pointerenter', function () { bayangan = { x: x, y: y }; gambarTas(); });
          b.addEventListener('focus', function () { bayangan = { x: x, y: y }; gambarTas(); });
          tas.appendChild(b);
          sel[y].push(b);
        })(x, y);
      }
    }
    tas.addEventListener('pointerleave', function () { bayangan = null; gambarTas(); });

    function gambarTas() {
      var jejak = {};
      if (dipilih && bayangan) {
        var u = ukuran(dipilih), sah = muat(dipilih, bayangan.x, bayangan.y);
        for (var j = bayangan.y; j < Math.min(T, bayangan.y + u.h); j++)
          for (var i = bayangan.x; i < Math.min(L, bayangan.x + u.w); i++)
            jejak[i + ',' + j] = sah ? 'bayang-sah' : 'bayang-sempit';
      }
      for (var y = 0; y < T; y++) for (var x = 0; x < L; x++) {
        var b = penghuni(x, y), n = sel[y][x];
        n.className = 'v3a-sel-tas' + (b ? ' isi' : '') + (jejak[x + ',' + y] ? ' ' + jejak[x + ',' + y] : '');
        n.style.background = b ? b.warna : '';
        /* nama hanya di petak kiri-atas barangnya, sisanya polos */
        n.textContent = b && b.x === x && b.y === y ? b.nama : '';
        n.setAttribute('aria-label', 'Petak kolom ' + (x + 1) + ' baris ' + (y + 1)
          + (b ? ', berisi ' + b.nama.toLowerCase() + '. Ketuk untuk mengangkatnya.'
               : dipilih ? ', kosong. Ketuk untuk menaruh ' + dipilih.nama.toLowerCase() + ' di sini.' : ', kosong'));
      }
    }
    function gambarNampan() {
      nampan.innerHTML = '';
      var sisa = barang.filter(function (b) { return b.x == null; });
      if (!sisa.length) nampan.appendChild(el('p', 'v3a-kecil', 'Semua barang sudah di dalam tas.'));
      sisa.forEach(function (b) {
        var u = ukuran(b);
        var n = tombol('v3a-barang' + (dipilih === b ? ' pilih' : ''), '',
          b.nama + ', ' + u.w + ' kali ' + u.h + ' petak' + (b.bonus ? ', barang bonus' : '')
          + (b.tegak ? ', tidak boleh diputar' : ''));
        var mini = el('span', 'v3a-mini');
        mini.style.gridTemplateColumns = 'repeat(' + u.w + ', 11px)';
        for (var i = 0; i < u.w * u.h; i++) {
          var k = el('i'); k.style.background = b.warna; mini.appendChild(k);
        }
        n.appendChild(mini);
        n.appendChild(el('span', 'v3a-barang-nama', b.nama));
        n.appendChild(el('span', 'v3a-sub',
          u.w + '×' + u.h + (b.bonus ? ' · bonus' : '') + (b.tegak ? ' · tetap tegak' : '')));
        n.addEventListener('click', function () {
          dipilih = dipilih === b ? null : b;
          s.sfx('klik');
          s.status(dipilih ? b.nama + ' di tangan. Pilih petak sudut kiri-atasnya.'
                           : 'Barang diletakkan lagi.');
          gambar();
        });
        nampan.appendChild(n);
      });
    }
    function gambar() {
      gambarTas(); gambarNampan();
      s.chip('skor', wajibMasuk() + '/' + wajibTotal());
      s.chip('kombo', String(kombo));
      s.chip('bonus', barang.filter(function (b) { return b.bonus && b.x != null; }).length
        + '/' + barang.filter(function (b) { return b.bonus; }).length);
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v3a-chip ' + (kombo >= 4 ? 'kombo-panas' : 'emas');
      putar.disabled = !dipilih || dipilih.tegak || dipilih.w === dipilih.h;
    }
    function putarBarang() {
      if (!dipilih) { s.status('Pilih dulu barangnya, baru diputar.'); return; }
      if (dipilih.tegak) { s.status('Botol minum tetap tegak — tutupnya tidak serapat itu.'); return; }
      if (dipilih.w === dipilih.h) { s.status(dipilih.nama + ' sama saja diputar bagaimana pun.'); return; }
      dipilih.diputar = !dipilih.diputar;
      s.sfx('klik'); gambar();
    }
    function ketukSel(x, y) {
      if (selesai) return;
      var ada = penghuni(x, y);
      if (ada && (!dipilih || !muat(dipilih, x, y))) {
        ada.x = null; ada.y = null; dipilih = ada;
        s.sfx('klik');
        s.status(ada.nama + ' diangkat lagi. Cari tempat yang lebih baik.');
        gambar();
        return;
      }
      if (!dipilih) { s.status('Pilih dulu barangnya di bawah tas.'); return; }
      if (!muat(dipilih, x, y)) {
        gagal++; kombo = 0; s.sfx('klik');
        s.status(dipilih.nama + ' tidak muat di situ. Coba diputar, atau geser yang lain dulu.', 'kurang');
        gambar();
        return;
      }
      dipilih.x = x; dipilih.y = y;
      kombo++; komboMaks = Math.max(komboMaks, kombo);
      var nama = dipilih.nama;
      dipilih = null; bayangan = null;
      s.sfx('benar');
      var sisaWajib = wajibTotal() - wajibMasuk();
      s.status(sisaWajib === 0
        ? nama + ' masuk, dan semua barang wajib sudah di dalam. Masih ada ruang untuk bonus?'
        : nama + ' masuk. Tinggal ' + sisaWajib + ' barang wajib lagi.', 'bagus');
      gambar();
    }
    putar.addEventListener('click', putarBarang);
    tutup.addEventListener('click', function () {
      if (selesai) return;
      var sisaWajib = wajibTotal() - wajibMasuk();
      if (sisaWajib > 0 && !ingatkan) {
        ingatkan = true;
        tutup.textContent = 'Tutup Saja';
        s.status('Masih ada ' + sisaWajib + ' barang wajib di luar tas. Tekan sekali lagi kalau memang mau ditutup.', 'kurang');
        return;
      }
      selesai = true;
      var bonus = barang.filter(function (b) { return b.bonus && b.x != null; }).length;
      var bonusTotal = barang.filter(function (b) { return b.bonus; }).length;
      var nilai = clamp(wajibMasuk() / wajibTotal() * 82
        + (bonusTotal ? bonus / bonusTotal * 13 : 13)
        + 5 - Math.min(10, gagal * 1.5), 0, 100);
      s.hasil(nilai, komboMaks, sisaWajib === 0 && bonus === bonusTotal
        ? 'Semuanya muat, termasuk jepit cadangannya, dan ritsletingnya menutup tanpa perlu diduduki.'
        : sisaWajib === 0
          ? 'Semua barang wajib masuk. Yang bonus ditinggal — tasnya ringan, dan itu juga keputusan yang baik.'
          : 'Tasnya ditutup dengan ' + sisaWajib + ' barang wajib masih di luar. Ibu akan menemukannya di meja dan menyusulkannya, tentu saja.');
    });
    s.keys(function (e) {
      if (e.key === 'r' || e.key === 'R') putarBarang();
    });
    gambar();
    s.status('Kostumnya yang paling besar. Biasanya yang besar dulu.');
  };

  /* ================= 6. LAMPU — mengikuti penari =================
   * Lampu sorot digerakkan terus-menerus mengikuti penari yang berpindah
   * tempat dan berpose, sementara aba-aba warnanya berubah di tengah jalan.
   * Yang dinilai waktu penari benar-benar berada di dalam cahaya. */
  GAMES.lampu = function (s) {
    var W = 480, H = 300, LANTAI = 262;
    var WARNA = [
      { nama: 'Emas', cahaya: '255,222,150', tombol: '#e0a11c' },
      { nama: 'Hijau', cahaya: '160,230,195', tombol: '#2d7a63' },
      { nama: 'Merah muda', cahaya: '255,180,160', tombol: '#c45236' }
    ];
    var durasiMs = (s.easy ? 26 : 26 + s.diff * 4) * 1000;
    var radius = s.easy ? 86 : 78 - s.diff * 7;
    var kecepatanPenari = s.easy ? 62 : 66 + s.diff * 26;    /* piksel per detik */
    var penari = { x: 120, y: LANTAI, tx: 330, ty: LANTAI, diamMs: 0, ayun: 0 };
    var lampu = { x: 240, y: LANTAI - 40 };
    var warnaKini = 0, warnaMinta = 0, gantiMs = 0;
    var jalanMs = 0, nilaiTotal = 0, warnaBenarMs = 0;
    var rentetMs = 0, komboMaks = 0, menyeret = false, selesai = false;
    var ditahan = {};

    s.kerangka([['skor', 'Di cahaya'], ['kombo', 'Kombo', 'emas'], ['waktu', 'Sisa']]);
    var aba = el('div', 'v3a-aba');
    aba.setAttribute('role', 'status');
    s.body.appendChild(aba);
    var canvas = document.createElement('canvas');
    canvas.className = 'v3a-canvas v3a-seret'; canvas.width = W; canvas.height = H;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'application');
    canvas.setAttribute('aria-label', 'Panggung gelap dengan satu penari. Seret untuk menggerakkan lampu sorot, atau tahan tombol panah.');
    s.body.appendChild(canvas);
    var barWaktu = el('div', 'v3a-waktu'); var isiWaktu = el('i');
    barWaktu.appendChild(isiWaktu); s.body.appendChild(barWaktu);
    var barisWarna = el('div', 'v3a-lampu-bar');
    s.body.appendChild(barisWarna);
    s.body.appendChild(el('p', 'v3a-kecil',
      'Seret di panggung untuk menggerakkan lampu, atau tahan tombol panah. Angka 1-3 mengganti ' +
      'warna. Penari yang mundur terlihat lebih kecil — lampunya ikut naik.'));
    var ctx = canvas.getContext('2d');

    var tombolWarna = WARNA.map(function (w, i) {
      var b = tombol('v3a-btn v3a-lampu-warna', (i + 1) + ' · ' + w.nama, 'Warna lampu ' + w.nama.toLowerCase());
      b.style.setProperty('--v3a-titik', w.tombol);
      b.addEventListener('click', function () { gantiWarna(i); });
      barisWarna.appendChild(b);
      return b;
    });
    function gantiWarna(i) {
      if (selesai || warnaKini === i) return;
      warnaKini = i; s.sfx('klik'); perbaruiAba();
    }
    function perbaruiAba() {
      aba.textContent = 'Aba-aba lampu: ' + WARNA[warnaMinta].nama.toLowerCase()
        + (warnaKini === warnaMinta ? ' — sudah pas' : ' — lampu masih ' + WARNA[warnaKini].nama.toLowerCase());
      aba.className = 'v3a-aba' + (warnaKini === warnaMinta ? ' pas' : '');
      tombolWarna.forEach(function (b, i) {
        b.className = 'v3a-btn v3a-lampu-warna' + (i === warnaKini ? ' pilih' : '');
        b.setAttribute('aria-pressed', i === warnaKini ? 'true' : 'false');
      });
    }
    function tujuanBaru() {
      penari.tx = 78 + Math.random() * (W - 156);
      /* tiga kedalaman panggung: depan, tengah, belakang */
      penari.ty = [LANTAI, LANTAI - 30, LANTAI - 58][Math.floor(Math.random() * 3)];
    }

    function gambar() {
      px(ctx, 0, 0, W, H, '#1d120e');
      var x, i;
      px(ctx, 0, LANTAI - 74, W, 74, '#2b1a12');                 /* latar panggung */
      for (x = 0; x < W; x += 40) px(ctx, x, LANTAI - 74, 4, 74, 'rgba(255,243,214,.06)');
      px(ctx, 0, LANTAI, W, H - LANTAI, '#4a2d18');              /* lantai kayu */
      for (x = 0; x < W; x += 32) px(ctx, x, LANTAI, 3, H - LANTAI, 'rgba(0,0,0,.35)');
      px(ctx, 0, LANTAI - 3, W, 3, '#6b4526');
      /* tanda lantai yang hanya kelihatan samar */
      for (i = 0; i < 6; i++) px(ctx, 66 + i * 70, LANTAI + 12, 16, 4, 'rgba(224,161,28,.35)');
      /* kerucut cahaya dari balkon */
      var rgb = WARNA[warnaKini].cahaya;
      ctx.fillStyle = 'rgba(' + rgb + ',.20)';
      ctx.beginPath();
      ctx.moveTo(W / 2 - 9, 0); ctx.lineTo(W / 2 + 9, 0);
      ctx.lineTo(lampu.x + radius, lampu.y + 46); ctx.lineTo(lampu.x - radius, lampu.y + 46);
      ctx.closePath(); ctx.fill();
      var grad = ctx.createRadialGradient(lampu.x, lampu.y, 6, lampu.x, lampu.y, radius);
      grad.addColorStop(0, 'rgba(' + rgb + ',.62)');
      grad.addColorStop(.72, 'rgba(' + rgb + ',.34)');
      grad.addColorStop(1, 'rgba(' + rgb + ',0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.ellipse(lampu.x, lampu.y, radius, radius * .92, 0, 0, 7); ctx.fill();
      /* penari: makin ke belakang makin kecil */
      var skala = 2.9 - (LANTAI - penari.y) / 58 * .75;
      gambarPenari(ctx, penari.x, penari.y, skala, { ayun: Math.sin(penari.ayun) * 1.6 });
      /* tirai di depan, jadi penari tidak pernah keluar panggung */
      for (x = 0; x < 58; x += 12) {
        px(ctx, x, 0, 8, H, x % 24 ? C.marun : '#571b11');
        px(ctx, W - x - 8, 0, 8, H, x % 24 ? C.marun : '#571b11');
      }
      px(ctx, 0, 0, W, 20, '#571b11');
      for (x = 6; x < W; x += 22) px(ctx, x, 20, 10, 8, C.emasTua);
      /* rumah lampu di balkon */
      px(ctx, W / 2 - 16, 0, 32, 16, '#33241a');
      px(ctx, W / 2 - 9, 12, 18, 7, 'rgb(' + rgb + ')');
      isiWaktu.style.width = clamp(100 - jalanMs / durasiMs * 100, 0, 100) + '%';
      s.chip('skor', jalanMs ? Math.round(nilaiTotal / jalanMs * 100) + '%' : '—');
      s.chip('kombo', Math.floor(rentetMs / 1000) + ' dtk');
      s.chip('waktu', Math.max(0, Math.ceil((durasiMs - jalanMs) / 1000)) + ' dtk');
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v3a-chip ' + (rentetMs >= 5000 ? 'kombo-panas' : 'emas');
    }

    var tLalu = performance.now();
    s.every(function () {
      if (selesai) return;
      var now = performance.now(), dtMs = Math.min(90, now - tLalu);
      tLalu = now; jalanMs += dtMs; gantiMs += dtMs;
      var dt = dtMs / 1000;
      penari.ayun += dt * 3.2;
      /* aba-aba warna berganti, tidak pernah ke warna yang sama */
      if (gantiMs >= (s.easy ? 9000 : 8000 - s.diff * 900)) {
        gantiMs = 0;
        var baru = Math.floor(Math.random() * (WARNA.length - 1));
        warnaMinta = baru >= warnaMinta ? baru + 1 : baru;
        perbaruiAba(); s.note(7, .14);
        s.status('Aba-aba baru: lampu ' + WARNA[warnaMinta].nama.toLowerCase() + '.');
      }
      /* penari berjalan ke tandanya, berpose sebentar, lalu pindah lagi */
      if (penari.diamMs > 0) penari.diamMs -= dtMs;
      else {
        var d = jarak(penari.x, penari.y, penari.tx, penari.ty);
        var langkah = kecepatanPenari * dt;
        if (d <= langkah + 2) {
          penari.x = penari.tx; penari.y = penari.ty;
          penari.diamMs = (s.easy ? 1500 : 1250 - s.diff * 220) + Math.random() * 700;
          tujuanBaru();
        } else {
          penari.x += (penari.tx - penari.x) / d * langkah;
          penari.y += (penari.ty - penari.y) / d * langkah;
        }
      }
      /* keyboard: lampu bergerak selama panahnya ditahan */
      var laju = (s.easy ? 260 : 310) * dt;
      if (ditahan.ArrowLeft) lampu.x -= laju;
      if (ditahan.ArrowRight) lampu.x += laju;
      if (ditahan.ArrowUp) lampu.y -= laju * .7;
      if (ditahan.ArrowDown) lampu.y += laju * .7;
      lampu.x = clamp(lampu.x, 40, W - 40);
      lampu.y = clamp(lampu.y, 96, LANTAI + 6);
      /* badan penari kira-kira 44 piksel di atas kakinya */
      var beda = jarak(lampu.x, lampu.y, penari.x, penari.y - 44);
      var terang = clamp(1 - beda / radius, 0, 1);
      nilaiTotal += terang * dtMs;
      if (warnaKini === warnaMinta) warnaBenarMs += dtMs;
      if (terang > .38 && warnaKini === warnaMinta) {
        rentetMs += dtMs;
        komboMaks = Math.max(komboMaks, Math.floor(rentetMs / 1000));
      } else rentetMs = 0;
      gambar();
      if (jalanMs >= durasiMs) {
        selesai = true;
        var cahaya = nilaiTotal / durasiMs;                    /* 0..1, tengah = 1 */
        var warna = warnaBenarMs / durasiMs;
        var nilai = clamp(cahaya * 118 * .78 + warna * 22, 0, 100);
        s.hasil(nilai, komboMaks, nilai >= 85
          ? 'Lampunya menempel seperti bayangan. Dari balkon, Mikayla baru sadar betapa hafalnya dia pada tarian ini — ia tahu penarinya mau ke mana sebelum penarinya bergerak.'
          : nilai >= 65
            ? 'Sesekali penarinya keluar dari cahaya di belokan, lalu ketemu lagi. Penonton mengira itu memang bagian dari pertunjukannya.'
            : 'Lampunya lebih sering mengejar daripada menemani. Kak Lia bilang mengoperasikan lampu itu juga menari, hanya alatnya lebih berat.');
      }
    }, 33);

    function pindah(e) {
      var p = posisiCanvas(canvas, e);
      lampu.x = clamp(p.x, 40, W - 40);
      lampu.y = clamp(p.y, 96, LANTAI + 6);
    }
    s.on(canvas, 'pointerdown', function (e) {
      menyeret = true; pindah(e);
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    s.on(canvas, 'pointermove', function (e) { if (menyeret) { pindah(e); e.preventDefault(); } });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      s.on(canvas, ev, function () { menyeret = false; });
    });
    s.keys(function (e) {
      if (e.key.indexOf('Arrow') === 0) { ditahan[e.key] = true; e.preventDefault(); return; }
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= WARNA.length) gantiWarna(n - 1);
    });
    s.on(document, 'keyup', function (e) { ditahan[e.key] = false; });
    s.on(window, 'blur', function () { ditahan = {}; menyeret = false; });
    tujuanBaru();
    penari.tx = 330; penari.ty = LANTAI;
    perbaruiAba();
    gambar();
    s.status('Musiknya mulai. Jaga penarinya di dalam cahaya.');
  };

  window.SelendangMiniGamePacks = window.SelendangMiniGamePacks || [];
  window.SelendangMiniGamePacks.push({
    types: TYPES.map(function (t) {
      return { id: t.id, nama: t.nama, desc: t.desc, ikon: t.ikon };
    }),
    start: start
  });
})();
