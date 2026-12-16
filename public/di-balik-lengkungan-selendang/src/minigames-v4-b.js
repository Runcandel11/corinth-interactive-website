'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — mini game V4, pack B.
 *
 * Mendorong satu pack ke window.SelendangMiniGamePacks:
 *   { types: [{id, nama, desc, ikon}], start(container, type, opts, done) }
 * start mengembalikan true bila jenisnya milik pack ini, false bila bukan
 * (tanpa menyentuh container). Kontrak opts/done sama V2:
 *   opts : {title, difficulty (1-3), easy, sim, onSfx}
 *   done : dipanggil SEKALI dengan
 *          {type, score (0-100), combo, skipped, easy, effects, pesan}
 *
 * Enam mekanik yang sungguh berbeda satu sama lain dan dari pack lama:
 *   perpustakaan           menyisipkan buku ke celah rak menurut kode panggil
 *   eksperimen-ipa         merancang percobaan bandul yang adil, membaca data,
 *                          lalu menarik kesimpulan
 *   peta-jakarta           merangkai jadwal angkutan: transit, tenggat, ongkos
 *   bahasa                 menyusun ubin kata menjadi kalimat jurnal yang utuh
 *   berkebun               mengelola petak kebun beberapa hari dengan tenaga terbatas
 *   improvisasi-selendang  menggambar pita selendang bebas menembus cincin irama
 * Semua bisa dimainkan sentuh, mouse, dan keyboard; Mode Mudah dan Lewati
 * selalu terlihat di kaki panel. Tanpa request eksternal, tanpa emoji:
 * seluruh gambar digambar sendiri. Semua timer dan listener permainan
 * dibersihkan saat selesai, dilewati, atau Mode Mudah diganti.
 * Peta dan jadwal di sini bahan latihan sederhana, bukan jadwal sungguhan.
 */
(function () {

  var TYPES = [
    { id: 'perpustakaan', nama: 'Rak yang Tertib', ikon: 'perpustakaan',
      desc: 'Sisipkan buku yang baru kembali ke celah rak yang tepat menurut kode panggilnya.',
      instruksi: 'Buku-buku yang baru dikembalikan menunggu di troli perpustakaan. Setiap buku punya kode panggil: angka dulu, baru tiga huruf. Raknya sudah urut dari kode terkecil di atas sampai terbesar di bawah — tugasmu memilih celah yang tepat untuk buku di troli, bukan sekadar rak yang benar. Bila angkanya sama, hurufnyalah yang menentukan.',
      kontrol: 'Sentuh atau klik celah di antara buku. Keyboard: Tab lalu Enter, atau angka 1-9 untuk celah dari atas.' },
    { id: 'eksperimen-ipa', nama: 'Bandul di Lab IPA', ikon: 'eksperimen-ipa',
      desc: 'Rancang percobaan yang adil: ubah satu hal saja, ukur ayunannya, lalu simpulkan.',
      instruksi: 'Guru IPA bertanya apa yang membuat bandul berayun lebih cepat atau lebih lambat. Bandul A sudah dipasang; kamu mengatur Bandul B. Percobaan yang adil hanya mengubah SATU hal yang sedang ditanyakan, sedangkan hal lain harus sama persis. Jalankan ayunannya, baca waktu sepuluh ayunan, lalu pilih kesimpulan yang benar-benar didukung data.',
      kontrol: 'Sentuh atau klik tombol setelan, Jalankan, lalu kesimpulan. Keyboard: Tab lalu Enter.' },
    { id: 'peta-jakarta', nama: 'Jadwal di Peta Jakarta', ikon: 'peta-jakarta',
      desc: 'Rangkai bus dan kereta dari papan jadwal supaya sampai sebelum tenggat dan ongkosnya masuk akal.',
      instruksi: 'Ini peta dan jadwal latihan yang disederhanakan, bukan jadwal sungguhan. Dari titik berangkat, pilih angkutan yang berangkat sesudah kamu tiba — pindah angkutan butuh waktu empat menit. Rute tercepat belum tentu termurah, dan angkutan yang tampak dekat bisa membawamu memutar. Kamu boleh membatalkan langkah terakhir kapan saja.',
      kontrol: 'Sentuh atau klik kartu angkutan di papan jadwal. Keyboard: Tab lalu Enter; tombol Batalkan Langkah untuk mundur.' },
    { id: 'bahasa', nama: 'Kalimat di Jurnal', ikon: 'bahasa',
      desc: 'Susun ubin kata yang tercampur menjadi kalimat jurnal yang utuh dan enak dibaca.',
      instruksi: 'Beberapa kalimat di jurnal Mikayla terpotong menjadi ubin kata saat ia menyalinnya ke buku baru. Baca petunjuk isinya, lalu susun kata-katanya kembali — perhatikan huruf besar di awal, koma, dan titik di akhir. Pada tingkat tersulit ada kata pengganggu yang memang tidak ikut kalimatnya.',
      kontrol: 'Sentuh atau klik kata untuk memasangnya, sentuh lagi kata yang terpasang untuk melepasnya. Keyboard: Tab lalu Enter.' },
    { id: 'berkebun', nama: 'Kebun Kecil di Rumah', ikon: 'berkebun',
      desc: 'Rawat petak sayur dan melati beberapa hari: air, rumput liar, kompos, dan panen.',
      instruksi: 'Kebun kecil di rumah tidak bisa dirawat semuanya sekaligus; setiap hari tenaganya terbatas. Kangkung haus dan cepat besar, cabai lambat, tomat dan melati di tengah-tengah. Tanah yang kering atau penuh rumput liar menahan pertumbuhan, kompos membantu beberapa hari, dan hujan ringan menyiram semuanya. Panen yang sudah matang, lalu bibit baru langsung ditanam.',
      kontrol: 'Pilih alat, lalu sentuh atau klik petaknya. Keyboard: Tab lalu Enter; angka 1-4 memilih alat.' },
    { id: 'improvisasi-selendang', nama: 'Improvisasi Selendang', ikon: 'improvisasi-selendang',
      desc: 'Gambar lengkungan selendangmu sendiri menembus cincin emas mengikuti frasa musik.',
      instruksi: 'Kali ini tidak ada koreografi yang harus dihafal. Cincin emas muncul satu demi satu mengikuti frasa musik, dan ujung selendangmu bebas mengambil jalan apa pun untuk menembusnya sebelum cincinnya memudar. Lengkungan yang mengalir tanpa patah terasa lebih hidup daripada garis yang terburu-buru — tetapi tidak ada improvisasi yang salah, yang ada hanya yang belum selesai.',
      kontrol: 'Seret ujung selendang dengan jari atau mouse. Keyboard: tombol panah menggerakkan ujung selendang.' }
  ];
  var INFO = {};
  TYPES.forEach(function (t) { INFO[t.id] = t; });

  /* Akibat wajar tiap jenis; kunci hanya yang diizinkan SPEC.
     Nilai baik diskalakan menurut skor, biaya tenaga tetap. */
  var EFFECTS = {
    'perpustakaan':           { fokus: 4, mental: 2, stres: -2, stamina: -1 },
    'eksperimen-ipa':         { fokus: 4, mental: 3, motivasi: 2, stamina: -1 },
    'peta-jakarta':           { fokus: 3, mental: 2, motivasi: 2, stamina: -2 },
    'bahasa':                 { fokus: 3, mental: 3, mood: 2, stres: -2 },
    'berkebun':               { fisik: 2, ibu: 3, mood: 3, stres: -3, stamina: -2 },
    'improvisasi-selendang':  { fisik: 3, fokus: 3, motivasi: 3, mood: 2, stamina: -3 }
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
  function jam(menit) {
    var j = Math.floor(menit / 60), m = menit % 60;
    return (j < 10 ? '0' : '') + j + '.' + (m < 10 ? '0' : '') + m;
  }
  function buatCanvas(w, h, label) {
    var c = document.createElement('canvas');
    c.className = 'mg4b-canvas'; c.width = w; c.height = h;
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', label);
    return c;
  }
  function posisi(e, canvas) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * canvas.width / Math.max(1, r.width),
      y: (e.clientY - r.top) * canvas.height / Math.max(1, r.height)
    };
  }

  var C = {
    marun: '#6e2418', merah: '#a33b2a', emas: '#e0a11c', emasTua: '#9a6a08',
    krem: '#fff3d6', hijau: '#1f5c4d', hijauMuda: '#2d7a63', kulit: '#d9a37e',
    rambut: '#2b1a12', kayu: '#8a5a33', kayuTua: '#5e3b20', biru: '#3d6e8a',
    ungu: '#6b4470', tosca: '#2b7a78', tanah: '#6b4630'
  };
  function px(ctx, x, y, w, h, warna) {
    ctx.fillStyle = warna; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function lingkaran(ctx, x, y, r, warna) {
    ctx.fillStyle = warna; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }

  /* Penari pixel art orisinal ringkas untuk spanduk dan panggung improvisasi:
     sanggul + kembang goyang, kebaya, kain, selendang. Jelas perempuan,
     sopan, badan utuh. cx = tengah, kaki = garis lantai, u = ukuran piksel. */
  function gambarPenari(ctx, cx, kaki, u, o) {
    o = o || {};
    var kebaya = o.kebaya || C.merah, kain = o.kain || C.hijau;
    ctx.save(); ctx.translate(cx, kaki);
    function r(x, y, w, h, warna) { px(ctx, x * u, y * u, w * u, h * u, warna); }
    ctx.fillStyle = 'rgba(46,26,18,.25)';
    ctx.beginPath(); ctx.ellipse(0, u * .4, u * 7, u * 1.2, 0, 0, 7); ctx.fill();
    if (o.selendang !== false) {
      for (var i = 0; i <= 24; i++) {
        var t = i / 24;
        r(-13 + t * 26, -18 - Math.sin(t * Math.PI) * 9, 1.6, 2.2, i % 4 === 0 ? C.emasTua : C.emas);
      }
    }
    r(-3.4, -1.2, 3.4, 1.2, '#bd855c'); r(1.2, -1.2, 3.8, 1.2, '#bd855c');
    for (var y = 0; y < 12; y++) { var lebar = 6.4 + y * .34; r(-lebar / 2, -13.4 + y, lebar, 1.05, kain); }
    r(-5.1, -2.6, 10.2, 1.1, C.emasTua);
    for (var m = 0; m < 12; m++) r(-3.4 + (m % 4) * 2.2, -12.2 + Math.floor(m / 4) * 3.4, .9, .9, 'rgba(224,161,28,.85)');
    r(-3.4, -20.4, 6.8, 7.2, kebaya);
    r(-3.4, -20.4, 6.8, .9, C.emas); r(-.45, -20.4, .9, 7.2, C.emas);
    r(-3.4, -14.2, 6.8, 1, C.marun); r(-1.1, -20.4, 2.2, 1.6, C.kulit);
    var a;
    for (a = 0; a < 7; a++) r(-4 - a * 1.25, -19.6 - a * .6, 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    for (a = 0; a < 7; a++) r(3 + a * 1.25, -19.2 - a * .3, 1.7, 1.7, a < 3 ? kebaya : C.kulit);
    r(-1, -21.8, 2, 1.6, '#bd855c');
    r(-2.5, -26.6, 5, 5.2, C.kulit);
    r(-2.5, -27.4, 5, 1.8, C.rambut);
    r(-2.9, -26.6, .9, 3.4, C.rambut); r(2, -26.6, .9, 3.4, C.rambut);
    r(-1.9, -29.6, 3.8, 2.4, C.rambut);
    [-3.4, -1.2, 1, 3.2].forEach(function (gx, j) {
      r(gx, -31.4 - (j % 2), .5, 2.2, C.emasTua);
      r(gx - .55, -32.4 - (j % 2), 1.6, 1.6, C.emas);
    });
    r(-1.7, -24.3, .9, .9, C.rambut); r(.9, -24.3, .9, .9, C.rambut);
    r(-.8, -22.5, 1.7, .6, '#8a3b2c');
    ctx.restore();
  }

  /* Spanduk tiap jenis, digambar sendiri. */
  function gambarSpanduk(canvas, type) {
    var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height, i, j;
    ['#f7dfae', '#f3d193', '#eec27c', '#e6b06a'].forEach(function (c, k) { px(ctx, 0, k * H / 4, W, H / 4 + 1, c); });
    px(ctx, 0, H - 20, W, 20, C.kayu); px(ctx, 0, H - 20, W, 3, C.kayuTua);
    var warna = [C.merah, C.hijau, C.biru, C.ungu, C.emas, C.tosca];
    if (type === 'perpustakaan') {
      for (j = 0; j < 2; j++) {
        px(ctx, 36, 14 + j * 48, 408, 6, C.kayuTua);
        for (i = 0; i < 22; i++) {
          if (j === 0 && i === 11) continue;              /* celah yang menunggu */
          var h = 34 + (i * 7 + j * 3) % 8;
          px(ctx, 44 + i * 18, 14 + j * 48 - h + 6, 13, h, warna[(i + j * 2) % 6]);
          px(ctx, 44 + i * 18, 20 + j * 48 - h + 6, 13, 3, C.krem);
        }
      }
      px(ctx, 226, 66, 30, 40, C.merah); px(ctx, 226, 72, 30, 5, C.emas);
    } else if (type === 'eksperimen-ipa') {
      [150, 330].forEach(function (x, k) {
        px(ctx, x - 70, 12, 140, 6, C.kayuTua); px(ctx, x - 70, 12, 7, 88, C.kayuTua);
        var sudut = k ? .55 : -.35, p = k ? 62 : 46;
        ctx.strokeStyle = '#33241a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, 18);
        ctx.lineTo(x + Math.sin(sudut) * p, 18 + Math.cos(sudut) * p); ctx.stroke();
        lingkaran(ctx, x + Math.sin(sudut) * p, 18 + Math.cos(sudut) * p, k ? 13 : 16, k ? C.biru : C.merah);
        lingkaran(ctx, x + Math.sin(sudut) * p - 4, 14 + Math.cos(sudut) * p, 4, 'rgba(255,243,214,.8)');
      });
    } else if (type === 'peta-jakarta') {
      px(ctx, 24, 8, 432, 92, '#fdf0d2'); px(ctx, 24, 8, 432, 5, C.kayuTua);
      ctx.strokeStyle = '#9fc3cf'; ctx.lineWidth = 9; ctx.beginPath();
      ctx.moveTo(90, 8); ctx.bezierCurveTo(140, 40, 110, 70, 170, 100); ctx.stroke();
      var titik = [[70, 78], [150, 48], [225, 70], [290, 34], [360, 58], [425, 26]];
      ctx.lineWidth = 5;
      [[0, 1, C.merah], [1, 2, C.merah], [2, 3, C.hijau], [3, 4, C.hijau], [4, 5, C.biru], [1, 3, C.emasTua]]
        .forEach(function (r) {
          ctx.strokeStyle = r[2]; ctx.beginPath();
          ctx.moveTo(titik[r[0]][0], titik[r[0]][1]); ctx.lineTo(titik[r[1]][0], titik[r[1]][1]); ctx.stroke();
        });
      titik.forEach(function (t, k) {
        lingkaran(ctx, t[0], t[1], 10, C.krem);
        ctx.strokeStyle = C.marun; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(t[0], t[1], 10, 0, 7); ctx.stroke();
        if (k === 5) lingkaran(ctx, t[0], t[1], 4, C.emas);
      });
    } else if (type === 'bahasa') {
      px(ctx, 70, 10, 340, 92, '#fffaf0'); px(ctx, 70, 10, 10, 92, C.merah);
      var kata = [86, 52, 70, 44, 96, 58, 40, 78, 62, 48];
      var x = 100, y = 26;
      kata.forEach(function (w, k) {
        if (x + w > 390) { x = 100; y += 30; }
        px(ctx, x, y, w, 20, k === 4 ? C.emas : '#f3e2c0');
        px(ctx, x, y, w, 3, C.kayu);
        for (i = 0; i < w / 9; i++) px(ctx, x + 7 + i * 9, y + 8, 5, 5, '#725c4c');
        x += w + 10;
      });
    } else if (type === 'berkebun') {
      lingkaran(ctx, 428, 26, 18, C.emas);
      for (j = 0; j < 2; j++) for (i = 0; i < 6; i++) {
        var bx = 44 + i * 72, by = 58 + j * 30;
        px(ctx, bx, by + 14, 58, 12, C.tanah);
        var tinggi = 14 + (i * 11 + j * 7) % 26;
        ctx.strokeStyle = C.hijau; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(bx + 29, by + 15); ctx.lineTo(bx + 29, by + 15 - tinggi); ctx.stroke();
        [-1, 1].forEach(function (d) {
          ctx.fillStyle = C.hijauMuda; ctx.beginPath();
          ctx.ellipse(bx + 29 + d * 11, by + 8 - tinggi * .6, 12, 6, d * -.5, 0, 7); ctx.fill();
        });
        if ((i + j) % 3 === 0) lingkaran(ctx, bx + 29, by + 12 - tinggi, 6, C.merah);
      }
    } else {
      px(ctx, 0, 0, W, H - 20, '#571b11');
      [[90, 34], [180, 18], [285, 30], [385, 16]].forEach(function (t) {
        ctx.strokeStyle = C.emas; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(t[0], t[1] + 14, 17, 0, 7); ctx.stroke();
      });
      ctx.strokeStyle = C.emas; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(60, 72); ctx.bezierCurveTo(120, 10, 210, 84, 285, 44);
      ctx.bezierCurveTo(340, 16, 380, 30, 425, 58); ctx.stroke();
      gambarPenari(ctx, 240, H - 4, 2.7, { selendang: false });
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
    var root = el('section', 'mg4b');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Mini game ' + info.nama);
    var head = el('div', 'mg4b-head');
    head.appendChild(el('div', 'mg4b-kicker', info.nama + ' · Tingkat ' + s.diff));
    head.appendChild(el('h2', 'mg4b-title', opts.title || info.nama));
    var spanduk = document.createElement('canvas');
    spanduk.className = 'mg4b-banner'; spanduk.width = 480; spanduk.height = 120;
    spanduk.setAttribute('aria-hidden', 'true');
    gambarSpanduk(spanduk, type);
    var body = el('div', 'mg4b-body');
    var foot = el('div', 'mg4b-foot');
    root.appendChild(head); root.appendChild(spanduk); root.appendChild(body); root.appendChild(foot);
    container.appendChild(root);
    s.root = root; s.body = body;

    /* Kaki panel tidak pernah diganti: Mode Mudah dan Lewati selalu terlihat. */
    var easyBtn = tombol('mg4b-btn mg4b-easy', 'Mode Mudah', 'Mode Mudah: target lebih longgar dan bantuan tambahan');
    easyBtn.setAttribute('aria-pressed', s.easy ? 'true' : 'false');
    var catatan = el('span', 'mg4b-foot-note', 'Cerita tidak pernah terkunci mini game.');
    var skipBtn = tombol('mg4b-btn ghost', 'Lewati', 'Lewati mini game ini tanpa hukuman');
    foot.appendChild(easyBtn); foot.appendChild(catatan);
    foot.appendChild(el('span', 'mg4b-spacer')); foot.appendChild(skipBtn);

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
      var hud = el('div', 'mg4b-hud'); var refs = {};
      (chips || []).forEach(function (c) {
        var chip = el('span', 'mg4b-chip' + (c[2] ? ' ' + c[2] : ''));
        chip.appendChild(document.createTextNode(c[1] + ' '));
        var b = el('b', null, '—'); chip.appendChild(b);
        hud.appendChild(chip); refs[c[0]] = { chip: chip, nilai: b };
      });
      var status = el('p', 'mg4b-status');
      status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
      if (chips && chips.length) body.appendChild(hud);
      body.appendChild(status);
      s.status = function (teks, cls) { status.textContent = teks; status.className = 'mg4b-status' + (cls ? ' ' + cls : ''); };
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
      var kotak = el('div', 'mg4b-hasil');
      kotak.appendChild(el('div', 'mg4b-label', 'Nilai ' + info.nama));
      var angka = el('div', 'mg4b-angka', String(score));
      angka.setAttribute('aria-label', 'Nilai ' + score + ' dari 100');
      kotak.appendChild(angka);
      var bintang = el('div', 'mg4b-bintang'); bintang.setAttribute('aria-hidden', 'true');
      [40, 65, 88].forEach(function (ambang) {
        bintang.appendChild(el('i', score >= ambang ? 'nyala' : ''));
      });
      kotak.appendChild(bintang);
      var st = el('p', 'mg4b-status' + (score >= 65 ? ' bagus' : ''), label);
      st.setAttribute('role', 'status');
      kotak.appendChild(st);
      body.appendChild(kotak);
      if (combo >= 3) {
        var hud = el('div', 'mg4b-hud');
        var chip = el('span', 'mg4b-chip emas');
        chip.appendChild(document.createTextNode('Kombo terpanjang '));
        chip.appendChild(el('b', null, String(combo)));
        hud.appendChild(chip); body.appendChild(hud);
      }
      var p = el('p', 'mg4b-instruksi', pesan || '');
      p.style.textAlign = 'center';
      body.appendChild(p);
      var ok = tombol('mg4b-btn primary lebar', 'Selesai');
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
      body.appendChild(el('p', 'mg4b-instruksi', info.instruksi));
      var kartu = el('div', 'mg4b-card');
      var a = el('p', null);
      a.appendChild(el('strong', null, 'Cara bermain: '));
      a.appendChild(document.createTextNode(info.kontrol));
      kartu.appendChild(a);
      var b = el('p', 'mg4b-kecil', s.easy
        ? 'Mode Mudah aktif: target lebih longgar dan ada bantuan tambahan. Ceritanya tetap sama.'
        : 'Terasa terlalu sulit? Nyalakan Mode Mudah di bawah, kapan saja. Atau tekan Lewati — cerita tetap lanjut tanpa hukuman.');
      b.style.marginTop = '6px';
      kartu.appendChild(b);
      body.appendChild(kartu);
      var mulai = tombol('mg4b-btn primary lebar', 'Mulai');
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

  /* ================= 1. PERPUSTAKAAN — menyisipkan menurut kode ================= */
  GAMES.perpustakaan = function (s) {
    /* Daftar sudah urut; rak awal mengambil sebagian, troli sisanya.
       Tingkat 3 sengaja penuh kode angka yang sama, jadi huruf menentukan. */
    var DAFTAR = {
      1: [
        [398.2, 'CER', 'Cerita Rakyat dari Jakarta'], [499.2, 'BAH', 'Bahasa Indonesia Kelas Sekolah'],
        [510, 'MAT', 'Matematika yang Menyenangkan'], [530, 'FIS', 'Fisika di Sekitar Kita'],
        [580, 'TUM', 'Tumbuhan di Pekarangan'], [613, 'SEH', 'Sehat dan Bugar Setiap Hari'],
        [641.5, 'MAS', 'Masakan Rumah Sederhana'], [745.5, 'KRA', 'Kerajinan Kain dan Benang'],
        [780, 'MUS', 'Musik Tradisi Nusantara'], [793.3, 'TAR', 'Tari Betawi untuk Pemula'],
        [808, 'MEN', 'Menulis Jurnal Harian'], [899.2, 'SAS', 'Sastra Indonesia Pilihan'],
        [912, 'PET', 'Peta dan Atlas Indonesia'], [959.8, 'SEJ', 'Sejarah Jakarta Singkat']
      ],
      2: [
        [390.4, 'ADA', 'Adat dan Perayaan Betawi'], [398.2, 'CER', 'Cerita Rakyat dari Jakarta'],
        [398.9, 'PAN', 'Pantun dan Peribahasa'], [499.2, 'BAH', 'Bahasa Indonesia Kelas Sekolah'],
        [507.8, 'PER', 'Percobaan IPA yang Aman'], [530.1, 'AYA', 'Ayunan, Cahaya, dan Bunyi'],
        [580.3, 'KEB', 'Kebun Kecil di Kota'], [613.7, 'TID', 'Tidur Cukup, Badan Pulih'],
        [641.5, 'BEK', 'Bekal Sekolah Buatan Rumah'], [677.2, 'BAT', 'Batik dan Warna Kain'],
        [746.4, 'JAH', 'Menjahit dengan Tangan'], [780.9, 'GAM', 'Gambang dan Kromong'],
        [793.3, 'TAR', 'Tari Betawi untuk Pemula'], [793.8, 'PAN', 'Panggung Kecil, Berani Tampil'],
        [808.4, 'JUR', 'Jurnal Harian Penari'], [959.8, 'JAK', 'Jakarta dari Masa ke Masa']
      ],
      3: [
        [398.2, 'ADA', 'Adat Betawi di Kampung Kota'], [398.2, 'CER', 'Cerita Rakyat dari Jakarta'],
        [398.2, 'OND', 'Ondel-Ondel dan Arak-Arakan'], [398.2, 'PAN', 'Pantun Sahut-Sahutan'],
        [507.8, 'AYA', 'Ayunan dan Bandul'], [507.8, 'CAH', 'Cahaya dan Bayangan'],
        [507.8, 'TAN', 'Tanaman Tumbuh di Kelas'], [780.9, 'GAM', 'Gambang Kromong'],
        [780.9, 'GEN', 'Gendang dan Irama'], [780.9, 'REB', 'Rebab yang Bernyanyi'],
        [793.3, 'LEN', 'Lenggang dan Selendang'], [793.3, 'SIR', 'Sirih Kuning dan Tari Betawi'],
        [793.3, 'TAR', 'Tari Betawi untuk Pemula'], [793.3, 'TOP', 'Topeng dan Gerak Tangan'],
        [959.8, 'ANC', 'Ancol dan Pesisir Jakarta'], [959.8, 'JAK', 'Jakarta dari Masa ke Masa'],
        [959.8, 'KOT', 'Kota Tua dan Sungainya']
      ]
    };
    var tingkat = s.easy ? 1 : s.diff;
    var semua = DAFTAR[tingkat].map(function (b, i) {
      return { angka: b[0], huruf: b[1], judul: b[2], kode: b[0] + ' ' + b[1],
               warna: [C.merah, C.hijau, C.biru, C.ungu, C.tosca, C.emasTua][i % 6] };
    });
    function banding(a, b) { return a.angka - b.angka || (a.huruf < b.huruf ? -1 : a.huruf > b.huruf ? 1 : 0); }
    var jumlahTroli = s.easy ? 4 : 4 + s.diff;
    /* Troli diambil menyebar supaya celah jawabannya tidak menumpuk di satu ujung. */
    var calon = semua.filter(function (_, i) { return i % 2 === 1; });
    var troli = shuffle(calon).slice(0, jumlahTroli);
    var rak = semua.filter(function (b) { return troli.indexOf(b) < 0; }).sort(banding);
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0, salah = 0, terkunci = false;

    s.kerangka([['buku', 'Buku'], ['skor', 'Nilai'], ['kombo', 'Kombo', 'emas']]);
    var troliEl = el('div', 'mg4b-troli'); s.body.appendChild(troliEl);
    var rakEl = el('div', 'mg4b-rak');
    rakEl.setAttribute('aria-label', 'Rak buku, urut dari kode terkecil sampai terbesar');
    s.body.appendChild(rakEl);

    function hud() {
      s.chip('buku', Math.min(idx + 1, troli.length) + ' / ' + troli.length);
      s.chip('skor', idx ? Math.round(poin / idx) : '—');
      s.komboChip(kombo);
    }
    function barisBuku(b, cls) {
      var n = el('div', 'mg4b-buku' + (cls ? ' ' + cls : ''));
      var punggung = el('span', 'mg4b-punggung');
      punggung.style.background = b.warna;
      n.appendChild(punggung);
      n.appendChild(el('span', 'mg4b-kode', b.kode));
      n.appendChild(el('span', 'mg4b-judul-buku', b.judul));
      return n;
    }
    function celahBenar() {
      var b = troli[idx], n = 0;
      while (n < rak.length && banding(rak[n], b) < 0) n++;
      return n;
    }
    function gambar(baru) {
      var b = troli[idx];
      troliEl.innerHTML = '';
      troliEl.appendChild(el('div', 'mg4b-label', 'Di troli — carikan celahnya'));
      if (b) {
        var kartu = barisBuku(b, 'troli');
        kartu.dataset.kode = b.kode;
        troliEl.appendChild(kartu);
        if (s.easy) {
          var sebelum = rak[celahBenar() - 1], sesudah = rak[celahBenar()];
          troliEl.appendChild(el('p', 'mg4b-kecil', 'Bantuan: kodenya '
            + (sebelum ? 'lebih besar dari ' + sebelum.kode : 'paling kecil di rak ini')
            + (sesudah ? ' dan lebih kecil dari ' + sesudah.kode : ' dan paling besar di rak ini') + '.'));
        }
      }
      rakEl.innerHTML = '';
      for (var i = 0; i <= rak.length; i++) {
        (function (celah) {
          var label = celah === 0 ? 'Sisipkan paling atas'
            : celah === rak.length ? 'Sisipkan paling bawah'
            : 'Sisipkan antara ' + rak[celah - 1].kode + ' dan ' + rak[celah].kode;
          var g = tombol('mg4b-celah', '+ ' + (s.easy ? label : 'Sisipkan di sini'), label);
          g.dataset.celah = celah;
          g.disabled = terkunci || !b;
          g.addEventListener('click', function () { pilih(celah); });
          rakEl.appendChild(g);
        })(i);
        if (i < rak.length) {
          var n = barisBuku(rak[i], rak[i] === baru ? 'baru' : '');
          n.dataset.kode = rak[i].kode;
          rakEl.appendChild(n);
        }
      }
      hud();
    }
    function pilih(celah) {
      if (terkunci || s.state !== 'main' || !troli[idx]) return;
      var benar = celahBenar(), b = troli[idx];
      if (celah !== benar) {
        salah++; kombo = 0; s.sfx('salah');
        s.status(celah < benar
          ? 'Terlalu ke atas — kode ' + b.kode + ' masih lebih besar dari buku di bawah celah itu.'
          : 'Terlalu ke bawah — kode ' + b.kode + ' lebih kecil dari buku di atas celah itu.', 'kurang');
        hud();
        return;
      }
      terkunci = true;
      var nilai = Math.max(s.easy ? 55 : 40, 100 - salah * (s.easy ? 15 : 25));
      poin += nilai;
      if (!salah) { kombo++; komboMaks = Math.max(komboMaks, kombo); }
      rak.splice(celah, 0, b);
      s.sfx('benar');
      s.status(salah ? 'Nah, di situ rumahnya. Pustakawan mengangguk dari mejanya.'
        : 'Langsung tepat. Rak yang tertib membuat buku mudah ditemukan lagi.', 'bagus');
      idx++; salah = 0;
      gambar(b);
      s.later(function () {
        terkunci = false;
        if (idx >= troli.length) {
          var skor = poin / troli.length;
          s.hasil(skor, komboMaks, skor >= 80
            ? 'Troli kosong dan raknya rapi dari ujung ke ujung. Pustakawan meminjamkan satu buku tari untuk dibawa pulang.'
            : 'Semua buku sudah pulang ke raknya, beberapa sempat mampir di celah yang keliru dulu. Perpustakaan tetap senang dibantu.');
        } else { gambar(); s.status('Buku berikutnya dari troli. Angka dulu, baru hurufnya.'); }
      }, 850);
    }
    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 9 && n - 1 <= rak.length) { e.preventDefault(); pilih(n - 1); }
    });
    s.status('Angka dulu, baru hurufnya. Pilih celah untuk buku di troli.');
    gambar();
  };

  /* ================= 2. EKSPERIMEN IPA — percobaan yang adil ================= */
  GAMES['eksperimen-ipa'] = function (s) {
    var VARIABEL = [
      { id: 'panjang', nama: 'Panjang tali', satuan: ' cm', nilai: [30, 50, 70] },
      { id: 'massa', nama: 'Massa bandul', satuan: ' gram', nilai: [50, 100, 200] },
      { id: 'sudut', nama: 'Sudut awal', satuan: ' derajat', nilai: [10, 20, 30] }
    ];
    var DASAR = { panjang: 50, massa: 100, sudut: 20 };
    var RONDE = {
      panjang: { tanya: 'Apakah panjang tali mengubah waktu ayunan bandul?',
        benar: 'Tali yang lebih panjang berayun lebih lambat',
        keliru: ['Tali yang lebih panjang berayun lebih cepat', 'Panjang tali tidak berpengaruh sama sekali'] },
      massa: { tanya: 'Apakah massa bandul mengubah waktu ayunannya?',
        benar: 'Massa bandul tidak mengubah waktu ayunan',
        keliru: ['Bandul yang lebih berat selalu jauh lebih cepat', 'Bandul yang lebih berat selalu jauh lebih lambat'] },
      sudut: { tanya: 'Apakah sudut awal yang kecil mengubah waktu ayunan?',
        benar: 'Sudut awal yang kecil hampir tidak mengubah waktu ayunan',
        keliru: ['Sudut dua kali lipat membuat ayunan dua kali lebih cepat', 'Sudut awal adalah satu-satunya yang berpengaruh'] }
    };
    var urutan = (s.easy || s.diff === 1) ? ['panjang', 'massa'] : ['massa', 'panjang', 'sudut'];
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0;
    var setelan = null, fase = 'atur', kotor = 0, data = null, animasi = null, t0 = 0;

    s.kerangka([['ronde', 'Percobaan'], ['skor', 'Nilai'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg4b-minta'); s.body.appendChild(minta);
    var canvas = buatCanvas(480, 240, 'Dua bandul di lab IPA: Bandul A tetap, Bandul B kamu yang mengatur');
    s.body.appendChild(canvas);
    var panel = el('div', 'mg4b-panel'); s.body.appendChild(panel);
    var ctx = canvas.getContext('2d');

    /* Periode sungguhan (g = 9,8), dengan koreksi sudut kecil yang jujur. */
    function periode(p) {
      var t = 2 * Math.PI * Math.sqrt((p.panjang / 100) / 9.8);
      var rad = p.sudut * Math.PI / 180;
      return t * (1 + rad * rad / 16);
    }
    function hud() {
      s.chip('ronde', Math.min(idx + 1, urutan.length) + ' / ' + urutan.length);
      s.chip('skor', idx ? Math.round(poin / idx) : '—');
      s.komboChip(kombo);
    }
    function gambarBandul(x, p, warna, nama, kini) {
      px(ctx, x - 82, 18, 164, 7, C.kayuTua);
      px(ctx, x - 82, 18, 8, 190, C.kayuTua);
      px(ctx, x - 92, 206, 184, 8, C.kayu);
      var panjangPx = 58 + p.panjang * 1.55;
      var ayun = fase === 'jalan'
        ? Math.sin((kini - t0) / 1000 / periode(p) * Math.PI * 2) * p.sudut * Math.PI / 180
        : p.sudut * Math.PI / 180 * .9;
      var bx = x + Math.sin(ayun) * panjangPx, by = 25 + Math.cos(ayun) * panjangPx;
      ctx.strokeStyle = 'rgba(114,92,76,.45)'; ctx.lineWidth = 2; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.arc(x, 25, panjangPx, Math.PI / 2 - .55, Math.PI / 2 + .55); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#33241a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, 25); ctx.lineTo(bx, by); ctx.stroke();
      var r = 11 + Math.sqrt(p.massa) * .75;
      lingkaran(ctx, bx, by, r, warna);
      lingkaran(ctx, bx - r * .35, by - r * .35, r * .28, 'rgba(255,243,214,.85)');
      ctx.fillStyle = C.marun; ctx.font = '700 15px Verdana, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(nama, x, 232);
    }
    function gambar() {
      px(ctx, 0, 0, 480, 214, '#e9e4d2'); px(ctx, 0, 214, 480, 26, '#b9a888');
      [26, 178, 330].forEach(function (x) { px(ctx, x, 12, 116, 64, 'rgba(184,205,210,.7)'); px(ctx, x, 12, 116, 5, C.kayuTua); });
      var kini = performance.now();
      gambarBandul(125, DASAR, C.merah, 'Bandul A (tetap)', kini);
      gambarBandul(360, setelan, C.biru, 'Bandul B (setelanmu)', kini);
    }
    function mulai() {
      var v = urutan[idx];
      setelan = { panjang: DASAR.panjang, massa: DASAR.massa, sudut: DASAR.sudut };
      if (!s.easy && s.diff === 3) {
        /* Tingkat tersulit: bandul bekas kelompok lain, satu setelan lain ikut bergeser. */
        var lain = VARIABEL.filter(function (x) { return x.id !== v; })[idx % 2];
        setelan[lain.id] = lain.nilai.filter(function (n) { return n !== DASAR[lain.id]; })[0];
      }
      fase = 'atur'; kotor = 0; data = null;
      minta.textContent = RONDE[v].tanya;
      minta.dataset.variabel = v;
      s.status(s.easy || s.diff === 1
        ? 'Ubah hanya ' + VARIABEL.filter(function (x) { return x.id === v; })[0].nama.toLowerCase() + ' Bandul B; yang lain samakan dengan A.'
        : 'Rancang percobaan yang adil untuk pertanyaan itu, lalu jalankan.');
      panelAtur(); hud(); gambar();
    }
    function panelAtur() {
      panel.innerHTML = '';
      VARIABEL.forEach(function (v) {
        var baris = el('div', 'mg4b-setelan');
        baris.appendChild(el('span', 'mg4b-setelan-nama', v.nama + ' B'));
        baris.appendChild(el('span', 'mg4b-kecil', 'A: ' + DASAR[v.id] + v.satuan));
        var grup = el('div', 'mg4b-seg');
        v.nilai.forEach(function (n) {
          var b = tombol('mg4b-seg-btn' + (setelan[v.id] === n ? ' aktif' : ''), n + v.satuan);
          b.dataset.variabel = v.id; b.dataset.nilai = n;
          b.setAttribute('aria-pressed', setelan[v.id] === n ? 'true' : 'false');
          b.disabled = fase !== 'atur';
          b.addEventListener('click', function () {
            setelan[v.id] = n; s.sfx('klik'); panelAtur(); gambar();
          });
          grup.appendChild(b);
        });
        baris.appendChild(grup);
        panel.appendChild(baris);
      });
      var jalan = tombol('mg4b-btn primary lebar', 'Jalankan Sepuluh Ayunan');
      jalan.disabled = fase !== 'atur';
      jalan.addEventListener('click', jalankan);
      panel.appendChild(jalan);
      if (data) {
        var tabel = el('div', 'mg4b-data');
        tabel.appendChild(el('div', 'mg4b-label', 'Waktu sepuluh ayunan'));
        tabel.appendChild(el('p', null, 'Bandul A: ' + data.a.toFixed(1).replace('.', ',') + ' detik'));
        tabel.appendChild(el('p', null, 'Bandul B: ' + data.b.toFixed(1).replace('.', ',') + ' detik'));
        panel.appendChild(tabel);
      }
    }
    function jalankan() {
      if (fase !== 'atur' || s.state !== 'main') return;
      var berubah = VARIABEL.map(function (v) { return v.id; })
        .filter(function (id) { return setelan[id] !== DASAR[id]; });
      fase = 'jalan'; t0 = performance.now(); panelAtur();
      s.status('Stopwatch jalan… hitung ayunannya bersama kelompokmu.');
      s.sfx('pilihan');
      animasi = s.every(function () { if (s.state === 'main') gambar(); }, 33);
      s.later(function () {
        if (animasi) { s.hentikan(animasi); animasi = null; }
        if (s.state !== 'main') return;
        data = { a: periode(DASAR) * 10, b: periode(setelan) * 10 };
        var adil = berubah.length === 1 && berubah[0] === urutan[idx];
        if (!adil) {
          kotor++; fase = 'atur'; s.sfx('salah');
          s.status(berubah.length === 0
            ? 'Kedua bandul sama persis, jadi belum ada yang diuji. Ubah satu hal pada Bandul B.'
            : berubah.length > 1
              ? 'Belum adil: ' + berubah.length + ' hal berubah sekaligus, jadi tidak ketahuan mana penyebabnya.'
              : 'Yang kamu ubah bukan hal yang ditanyakan. Samakan lagi yang lain dengan Bandul A.', 'kurang');
          panelAtur(); gambar();
          return;
        }
        fase = 'simpulkan'; s.sfx('benar');
        s.status('Percobaannya adil. Sekarang baca datanya dan pilih kesimpulan yang didukung angka itu.', 'bagus');
        panelAtur(); gambar();
        var r = RONDE[urutan[idx]];
        shuffle([r.benar].concat(r.keliru)).forEach(function (teks) {
          var b = tombol('mg4b-btn lebar mg4b-kesimpulan', teks);
          b.addEventListener('click', function () { simpulkan(teks === r.benar, b); });
          panel.appendChild(b);
        });
      }, s.easy ? 1500 : 1900);
    }
    function simpulkan(benar, btn) {
      if (fase !== 'simpulkan') return;
      if (!benar) {
        kotor++; btn.disabled = true; btn.classList.add('keliru'); s.sfx('salah');
        s.status('Data di tabel belum mendukung kesimpulan itu. Bandingkan lagi waktu A dan B.', 'kurang');
        return;
      }
      fase = 'selesai-ronde';
      var nilai = Math.max(35, 100 - kotor * 20);
      poin += nilai;
      if (!kotor) { kombo++; komboMaks = Math.max(komboMaks, kombo); } else kombo = 0;
      idx++; hud(); s.sfx('benar');
      s.status('Ditulis rapi di lembar kerja, lengkap dengan angkanya.', 'bagus');
      panel.innerHTML = '';
      var lanjut = tombol('mg4b-btn primary lebar', idx >= urutan.length ? 'Lihat Hasil Lab' : 'Percobaan Berikutnya');
      lanjut.addEventListener('click', function () {
        if (idx >= urutan.length) {
          var skor = poin / urutan.length;
          s.hasil(skor, komboMaks, skor >= 80
            ? 'Lembar kerja kelompok Mikayla paling rapi di kelas: satu variabel, data jelas, kesimpulan yang tidak melebihi bukti.'
            : 'Bandulnya sempat diatur ulang beberapa kali, tetapi kesimpulan akhirnya berdiri di atas data, bukan tebakan.');
        } else mulai();
      });
      panel.appendChild(lanjut);
      lanjut.focus();
    }
    mulai();
  };

  /* ================= 3. PETA JAKARTA — merangkai jadwal angkutan ================= */
  GAMES['peta-jakarta'] = function (s) {
    function t(j, m) { return j * 60 + m; }
    /* [angkutan, dari, ke, berangkat, tiba, ongkos, catatan?] — jadwal latihan. */
    var SKENARIO = [
      { judul: 'Dari Sekolah ke Ancol untuk melihat panggung tepi laut',
        dari: 'Sekolah', ke: 'Ancol', mulai: t(8, 0), tenggat: t(9, 20), anggaran: 12000,
        titik: { 'Sekolah': [66, 152], 'Terminal': [146, 88], 'Stasiun Kecil': [184, 168], 'Stasiun Besar': [258, 118],
                 'Simpang Kota': [338, 176], 'Kota': [322, 62], 'Ancol': [428, 32] },
        layanan: [
          ['Bus kota', 'Sekolah', 'Terminal', t(8, 3), t(8, 12), 3500],
          ['Bus kota', 'Sekolah', 'Stasiun Kecil', t(8, 5), t(8, 18), 3500],
          ['Bus kota', 'Sekolah', 'Stasiun Besar', t(8, 10), t(8, 35), 3500],
          ['Kereta', 'Stasiun Kecil', 'Simpang Kota', t(8, 22), t(8, 38), 3000],
          ['Kereta', 'Stasiun Kecil', 'Kota', t(8, 25), t(8, 42), 3000],
          ['Bus kota', 'Terminal', 'Kota', t(8, 18), t(8, 45), 3500],
          ['Bus kota', 'Terminal', 'Ancol', t(8, 20), t(9, 18), 3500, 'jalur padat pagi ini'],
          ['Bus kota', 'Stasiun Besar', 'Kota', t(8, 45), t(8, 58), 3500],
          ['Bus kota', 'Kota', 'Ancol', t(8, 50), t(9, 8), 3500],
          ['Bus kota', 'Kota', 'Ancol', t(9, 5), t(9, 25), 3500],
          ['Kereta', 'Simpang Kota', 'Terminal', t(8, 50), t(9, 5), 3000],
          ['Bus kota', 'Terminal', 'Ancol', t(9, 12), t(9, 52), 3500]
        ] },
      { judul: 'Dari Simpang Kota ke Ragunan, tugas kelompok siang ini',
        dari: 'Simpang Kota', ke: 'Ragunan', mulai: t(13, 0), tenggat: t(14, 35), anggaran: 13000,
        titik: { 'Simpang Kota': [420, 44], 'Manggarai': [300, 40], 'Cawang': [356, 112], 'Tebet': [262, 96],
                 'Blok M': [128, 92], 'Pasar Minggu': [238, 166], 'Ragunan': [92, 172] },
        layanan: [
          ['Bus kota', 'Simpang Kota', 'Tebet', t(13, 4), t(13, 30), 3500],
          ['Kereta', 'Simpang Kota', 'Manggarai', t(13, 6), t(13, 18), 3000],
          ['Bus kota', 'Simpang Kota', 'Cawang', t(13, 8), t(13, 24), 3500],
          ['Kereta', 'Manggarai', 'Tebet', t(13, 24), t(13, 31), 3000],
          ['Bus kota', 'Manggarai', 'Blok M', t(13, 26), t(13, 58), 3500],
          ['Bus kota', 'Cawang', 'Tebet', t(13, 30), t(13, 46), 3500],
          ['Bus kota', 'Cawang', 'Pasar Minggu', t(13, 32), t(13, 55), 3500],
          ['Bus kota', 'Tebet', 'Blok M', t(13, 38), t(14, 2), 3500],
          ['Bus kota', 'Tebet', 'Pasar Minggu', t(13, 45), t(14, 10), 3500],
          ['Bus kota', 'Pasar Minggu', 'Ragunan', t(14, 2), t(14, 18), 3500],
          ['Bus kota', 'Blok M', 'Pasar Minggu', t(14, 5), t(14, 25), 3500],
          ['Bus kota', 'Blok M', 'Ragunan', t(14, 8), t(14, 32), 3500],
          ['Bus kota', 'Pasar Minggu', 'Ragunan', t(14, 38), t(14, 55), 3500]
        ] },
      { judul: 'Pulang dari Kota ke Sekolah saat hujan ringan',
        dari: 'Kota', ke: 'Sekolah', mulai: t(16, 0), tenggat: t(17, 10), anggaran: 10000,
        titik: { 'Kota': [76, 42], 'Stasiun Besar': [168, 92], 'Stasiun Kecil': [238, 150], 'Terminal': [322, 76],
                 'Simpang Kota': [428, 158], 'Sekolah': [356, 146] },
        layanan: [
          ['Bus kota', 'Kota', 'Stasiun Besar', t(16, 5), t(16, 28), 3500],
          ['Kereta', 'Kota', 'Stasiun Kecil', t(16, 7), t(16, 24), 3000],
          ['Bus langsung', 'Kota', 'Sekolah', t(16, 10), t(16, 40), 3500, 'DIBATALKAN sore ini'],
          ['Bus kota', 'Kota', 'Terminal', t(16, 12), t(16, 48), 3500, 'macet di jalan layang'],
          ['Kereta', 'Stasiun Kecil', 'Simpang Kota', t(16, 30), t(16, 48), 3000],
          ['Bus kota', 'Stasiun Kecil', 'Sekolah', t(16, 32), t(16, 46), 3500],
          ['Bus kota', 'Stasiun Besar', 'Terminal', t(16, 36), t(16, 52), 3500],
          ['Bus kota', 'Stasiun Besar', 'Sekolah', t(16, 38), t(17, 2), 3500],
          ['Kereta', 'Simpang Kota', 'Terminal', t(16, 56), t(17, 14), 3000],
          ['Bus kota', 'Terminal', 'Sekolah', t(16, 58), t(17, 8), 3500],
          ['Bus kota', 'Terminal', 'Sekolah', t(17, 22), t(17, 32), 3500]
        ] }
    ];
    var daftar = SKENARIO.slice(0, (s.easy || s.diff === 1) ? 2 : 3);
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0;
    var rute = [], selesaiRonde = false;

    s.kerangka([['ronde', 'Perjalanan'], ['jam', 'Jam'], ['ongkos', 'Ongkos'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg4b-minta'); s.body.appendChild(minta);
    var petaEl = el('div', 'mg4b-peta'); s.body.appendChild(petaEl);
    var ruteEl = el('div', 'mg4b-rute'); s.body.appendChild(ruteEl);
    var papan = el('div', 'mg4b-panel'); s.body.appendChild(papan);

    /* Dijepit: sesudah perjalanan terakhir idx melewati daftar, HUD tetap
       menampilkan perjalanan yang baru selesai. */
    function skenario() { return daftar[Math.min(idx, daftar.length - 1)]; }
    function anggaran() { return skenario().anggaran - (!s.easy && s.diff === 3 ? 1500 : 0); }
    function diSini() { return rute.length ? rute[rute.length - 1][2] : skenario().dari; }
    function jamKini() { return rute.length ? rute[rute.length - 1][4] : skenario().mulai; }
    function ongkos() { return rute.reduce(function (a, r) { return a + r[5]; }, 0); }
    function hud() {
      s.chip('ronde', Math.min(idx + 1, daftar.length) + ' / ' + daftar.length);
      s.chip('jam', jam(jamKini()));
      s.chip('ongkos', rupiah(ongkos()) + ' / ' + rupiah(anggaran()));
      s.komboChip(kombo);
    }
    function gambarPeta() {
      var sc = skenario(), NS = 'http://www.w3.org/2000/svg';
      petaEl.innerHTML = '';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 480 205');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Peta latihan dari ' + sc.dari + ' ke ' + sc.ke + '. Kamu sekarang di ' + diSini() + '.');
      function bentuk(tag, attr, teks) {
        var n = document.createElementNS(NS, tag);
        Object.keys(attr).forEach(function (k) { n.setAttribute(k, attr[k]); });
        if (teks != null) n.textContent = teks;
        svg.appendChild(n); return n;
      }
      bentuk('rect', { x: 0, y: 0, width: 480, height: 205, fill: '#fdf0d2' });
      bentuk('path', { d: 'M40 0 C90 60 60 130 120 205', fill: 'none', stroke: '#9fc3cf', 'stroke-width': 12, opacity: .7 });
      bentuk('text', { x: 452, y: 22, 'text-anchor': 'middle', class: 'mg4b-peta-utara' }, 'U');
      bentuk('path', { d: 'M452 28 L446 44 L452 40 L458 44 Z', fill: '#6e2418' });
      var sudah = {};
      sc.layanan.forEach(function (r) {
        var kunci = [r[1], r[2]].sort().join('|');
        if (sudah[kunci]) return;
        sudah[kunci] = 1;
        var dilewati = rute.some(function (x) { return [x[1], x[2]].sort().join('|') === kunci; });
        bentuk('line', { x1: sc.titik[r[1]][0], y1: sc.titik[r[1]][1], x2: sc.titik[r[2]][0], y2: sc.titik[r[2]][1],
          stroke: dilewati ? '#a33b2a' : r[0] === 'Kereta' ? '#1f5c4d' : '#c9a45c',
          'stroke-width': dilewati ? 6 : 4, 'stroke-linecap': 'round',
          'stroke-dasharray': r[6] && /DIBATALKAN/.test(r[6]) ? '3 7' : 'none' });
      });
      Object.keys(sc.titik).forEach(function (nama) {
        var t = sc.titik[nama];
        bentuk('circle', { cx: t[0], cy: t[1], r: nama === diSini() ? 13 : 9,
          fill: nama === sc.ke ? '#e0a11c' : nama === diSini() ? '#a33b2a' : '#fff6e1',
          stroke: '#6e2418', 'stroke-width': 3 });
        bentuk('text', { x: t[0], y: t[1] - 16, 'text-anchor': 'middle', class: 'mg4b-peta-nama' }, nama);
      });
      petaEl.appendChild(svg);
    }
    function gambar() {
      var sc = skenario();
      minta.textContent = sc.judul + '. Sampai sebelum ' + jam(sc.tenggat)
        + ', ongkos diusahakan tidak lebih dari ' + rupiah(anggaran()) + '.';
      gambarPeta();
      ruteEl.innerHTML = '';
      ruteEl.appendChild(el('span', 'mg4b-rute-titik', sc.dari + ' ' + jam(sc.mulai)));
      rute.forEach(function (r) {
        ruteEl.appendChild(el('span', 'mg4b-rute-panah', '— ' + r[0] + ' ' + jam(r[3]) + ' →'));
        ruteEl.appendChild(el('span', 'mg4b-rute-titik', r[2] + ' ' + jam(r[4])));
      });
      papan.innerHTML = '';
      if (selesaiRonde) { hud(); return; }
      papan.appendChild(el('div', 'mg4b-label', 'Papan jadwal di ' + diSini()
        + (rute.length ? ' (pindah angkutan butuh 4 menit)' : '')));
      var palingAwal = jamKini() + (rute.length ? 4 : 0);
      var pilihan = sc.layanan.filter(function (r) { return r[1] === diSini(); })
        .sort(function (a, b) { return a[3] - b[3]; });
      var ada = false;
      pilihan.forEach(function (r) {
        var batal = r[6] && /DIBATALKAN/.test(r[6]);
        var mepet = r[3] < palingAwal;
        if (mepet && r[3] < jamKini() - 20) return;      /* yang sudah lama lewat tidak memenuhi papan */
        ada = ada || (!batal && !mepet);
        var b = tombol('mg4b-layanan' + (r[0] === 'Kereta' ? ' kereta' : ''));
        b.dataset.dari = r[1]; b.dataset.ke = r[2];
        b.dataset.berangkat = r[3]; b.dataset.tiba = r[4];
        b.appendChild(el('span', 'mg4b-layanan-jam', jam(r[3]) + ' → ' + jam(r[4])));
        b.appendChild(el('span', 'mg4b-layanan-nama', r[0] + ' ke ' + r[2]));
        b.appendChild(el('span', 'mg4b-kecil', rupiah(r[5])
          + (r[6] ? ' · ' + r[6] : '') + (mepet && !batal ? ' · tidak terkejar' : '')));
        b.disabled = !!(batal || mepet);
        b.addEventListener('click', function () { naik(r); });
        papan.appendChild(b);
      });
      if (!ada) {
        papan.appendChild(el('p', 'mg4b-instruksi',
          'Tidak ada angkutan lanjutan yang terkejar dari sini. Batalkan langkah terakhir dan coba rangkaian lain — itulah gunanya membaca papan sampai akhir.'));
      }
      if (rute.length) {
        var mundur = tombol('mg4b-btn ghost lebar', 'Batalkan Langkah Terakhir');
        mundur.addEventListener('click', function () {
          rute.pop(); s.sfx('klik');
          s.status('Selangkah mundur. Kamu kembali di ' + diSini() + ', jam ' + jam(jamKini()) + '.');
          gambar();
        });
        papan.appendChild(mundur);
      }
      hud();
    }
    function naik(r) {
      if (selesaiRonde || s.state !== 'main') return;
      rute.push(r); s.sfx('pilihan');
      var sc = skenario();
      if (diSini() !== sc.ke) {
        s.status('Tiba di ' + diSini() + ' jam ' + jam(jamKini()) + '. Baca papan lanjutannya.');
        gambar();
        return;
      }
      selesaiRonde = true;
      var tepat = jamKini() <= sc.tenggat;
      var hemat = ongkos() <= anggaran();
      var nilai = tepat
        ? clamp(66 + Math.min(15, (sc.tenggat - jamKini()) * .6)
            + (hemat ? 11 : Math.max(0, 11 - (ongkos() - anggaran()) / 700))
            + Math.max(0, 8 - Math.max(0, rute.length - 2) * 3), 0, 100)
        : clamp(58 - (jamKini() - sc.tenggat) * .7 + (hemat ? 6 : 0), 25, 64);
      poin += nilai;
      if (tepat && hemat) { kombo++; komboMaks = Math.max(komboMaks, kombo); } else kombo = 0;
      s.sfx(tepat ? 'benar' : 'salah');
      gambar();
      s.status(tepat
        ? 'Sampai di ' + sc.ke + ' jam ' + jam(jamKini()) + ', ongkos ' + rupiah(ongkos()) + '. Masih sempat minum dulu.'
        : 'Sampai juga di ' + sc.ke + ', tetapi jam ' + jam(jamKini()) + ' — lewat dari tenggat ' + jam(sc.tenggat) + '.',
        tepat ? 'bagus' : 'kurang');
      idx++;
      var lanjut = tombol('mg4b-btn primary lebar', idx >= daftar.length ? 'Lihat Hasil Perjalanan' : 'Perjalanan Berikutnya');
      lanjut.addEventListener('click', function () {
        if (idx >= daftar.length) {
          var skor = poin / daftar.length;
          s.hasil(skor, komboMaks, skor >= 80
            ? 'Papan jadwal tidak lagi menakutkan: tenggat, transit, dan ongkos dibaca sebelum kaki melangkah.'
            : 'Semua perjalanan sampai, sebagian dengan putaran tambahan. Jakarta memang mengajarkan orang membaca jadwal dua kali.');
        } else {
          rute = []; selesaiRonde = false;
          s.status('Perjalanan baru. Perhatikan jam transitnya, bukan hanya jam berangkat pertama.');
          gambar();
        }
      });
      papan.appendChild(lanjut);
      lanjut.focus();
      hud();
    }
    s.status('Pilih angkutan pertama dari papan jadwal. Ingat, pindah angkutan butuh empat menit.');
    gambar();
  };

  /* ================= 4. BAHASA — menyusun ubin kata ================= */
  GAMES.bahasa = function (s) {
    var KALIMAT = {
      1: [
        ['Tentang jurnal sepulang latihan', 'Sepulang latihan, Mikayla menulis jurnal sebelum tidur.'],
        ['Tentang selendang yang disimpan Ibu', 'Ibu menyimpan selendang kuning di lemari ruang keluarga.'],
        ['Tentang pemanasan sebelum musik', 'Kak Lia meminta semua penari pemanasan sebelum musik dimulai.'],
        ['Tentang buku yang ditemukan Rani', 'Di perpustakaan, Rani menemukan buku tentang musik Betawi.'],
        ['Tentang bekal pagi ini', 'Bekal pagi ini berisi nasi, telur, dan pisang.'],
        ['Tentang hujan di jalan pulang', 'Hujan turun pelan saat kami menunggu di halte.'],
        ['Tentang kebun kecil di rumah', 'Kangkung di kebun kecil kami tumbuh paling cepat.'],
        ['Tentang cermin sanggar', 'Cermin sanggar memperlihatkan lengkungan selendang yang belum rapi.']
      ],
      2: [
        ['Tentang hari pertama yang masih diingat', 'Sore itu, dari pintu sanggar, Mikayla pertama kali melihat selendang kuning berputar.'],
        ['Tentang istirahat yang juga bagian latihan', 'Kak Lia selalu mengingatkan bahwa istirahat juga bagian dari latihan yang benar.'],
        ['Tentang tas yang disiapkan semalam', 'Semalam, Ibu membantu Mikayla memeriksa kostum, peniti, dan botol minum di tas tampil.'],
        ['Tentang kelompok yang saling menunggu', 'Penari yang sudah hafal menunggu temannya tanpa membuat siapa pun merasa tertinggal.'],
        ['Tentang panggung di tepi laut', 'Di Ancol, angin sore menggerakkan ujung selendang sebelum musik benar-benar dimulai.'],
        ['Tentang PR yang selesai lebih dulu', 'Karena PR selesai sebelum magrib, Mikayla bisa membaca jurnal lamanya dengan tenang.'],
        ['Tentang keberanian yang pelan-pelan', 'Keberanian ternyata tidak datang sekaligus, melainkan tumbuh dari latihan yang diulang dengan sabar.'],
        ['Tentang teman baru di sekolah', 'Teman baru di kelas mengajari Mikayla jalan pintas menuju perpustakaan sekolah.']
      ],
      3: [
        ['Tentang kepercayaan yang dijaga', 'Menjadi ketua kelompok bukan soal berdiri paling depan, melainkan memastikan tidak ada teman yang ditinggalkan di belakang.', ['kemarin', 'sendirian']],
        ['Tentang badan yang harus didengarkan', 'Ketika lututnya memberi tanda lelah, Mikayla berhenti, minum air, dan bercerita kepada Ibu.', ['terus', 'diam-diam']],
        ['Tentang kota yang ikut membesarkan', 'Jakarta yang padat dan bising tetap menyimpan sanggar kecil tempat Mikayla belajar menari.', ['jauh', 'asing']],
        ['Tentang musik yang menunggu penari', 'Gambang tidak pernah terburu-buru; ia menunggu napas penari sebelum frasa berikutnya dimulai.', ['berhenti', 'keras']],
        ['Tentang surat untuk diri yang lebih muda', 'Kalau bisa menitip pesan, Mikayla akan berkata bahwa pelan bukan berarti tertinggal.', ['cepat', 'menang']],
        ['Tentang rumah sesudah panggung', 'Sesudah tepuk tangan selesai, yang paling dirindukan justru makan malam hangat bersama Ibu.', ['sepi', 'jauh']],
        ['Tentang mengajar pemula', 'Mengajar anak yang baru datang membuat Mikayla ingat betapa gugupnya hari pertamanya dulu.', ['mudah', 'sempurna']],
        ['Tentang selendang yang sama', 'Selendang yang sama telah menemani latihan, hujan, panggung kecil, dan sore yang panjang.', ['baru', 'hilang']]
      ]
    };
    var tingkat = s.easy ? 1 : s.diff;
    var daftar = shuffle(KALIMAT[tingkat]).slice(0, s.easy ? 3 : 3 + s.diff);
    var idx = 0, poin = 0, kombo = 0, komboMaks = 0;
    var target = [], terpasang = [], sisa = [], percobaan = 0, petunjuk = 0, beres = false;

    s.kerangka([['ronde', 'Kalimat'], ['skor', 'Nilai'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg4b-minta'); s.body.appendChild(minta);
    var jalur = el('div', 'mg4b-jalur-kalimat');
    jalur.setAttribute('aria-label', 'Kalimat yang sedang kamu susun');
    s.body.appendChild(jalur);
    var kolam = el('div', 'mg4b-kolam-kata');
    kolam.setAttribute('aria-label', 'Ubin kata yang belum terpasang');
    s.body.appendChild(kolam);
    var baris = el('div', 'mg4b-row'); s.body.appendChild(baris);
    var petunjukBtn = tombol('mg4b-btn', 'Petunjuk Kata Berikutnya');
    var periksaBtn = tombol('mg4b-btn primary', 'Periksa Kalimat');
    baris.appendChild(petunjukBtn); baris.appendChild(periksaBtn);
    var bawah = el('div', 'mg4b-panel'); s.body.appendChild(bawah);

    function hud() {
      s.chip('ronde', Math.min(idx + 1, daftar.length) + ' / ' + daftar.length);
      s.chip('skor', idx ? Math.round(poin / idx) : '—');
      s.komboChip(kombo);
    }
    function gambar(tanda) {
      jalur.innerHTML = '';
      if (!terpasang.length) jalur.appendChild(el('span', 'mg4b-kecil', 'Sentuh kata di bawah untuk mulai menyusun…'));
      terpasang.forEach(function (kata, i) {
        var b = tombol('mg4b-kata terpasang' + (tanda ? (kata === target[i] ? ' tepat' : ' geser') : ''), kata,
          'Lepas kata ' + kata);
        b.disabled = beres;
        b.addEventListener('click', function () {
          terpasang.splice(i, 1); sisa.push(kata); s.sfx('klik'); gambar();
        });
        jalur.appendChild(b);
      });
      for (var i = terpasang.length; i < target.length; i++) jalur.appendChild(el('span', 'mg4b-celah-kata'));
      kolam.innerHTML = '';
      sisa.forEach(function (kata, i) {
        var b = tombol('mg4b-kata', kata, 'Pasang kata ' + kata);
        b.disabled = beres || terpasang.length >= target.length;
        b.addEventListener('click', function () {
          sisa.splice(i, 1); terpasang.push(kata); s.sfx('klik'); gambar();
        });
        kolam.appendChild(b);
      });
      periksaBtn.disabled = beres || terpasang.length !== target.length;
      petunjukBtn.disabled = beres || terpasang.length >= target.length;
      hud();
    }
    function mulai() {
      var k = daftar[idx];
      target = k[1].split(' ');
      terpasang = []; percobaan = 0; petunjuk = 0; beres = false;
      sisa = shuffle(target.concat(s.easy ? [] : (k[2] || [])));
      if (sisa.join(' ') === target.join(' ')) sisa.reverse();
      minta.textContent = k[0] + ' (' + target.length + ' kata'
        + (!s.easy && k[2] ? ', ada ' + k[2].length + ' kata pengganggu' : '') + ').';
      bawah.innerHTML = '';
      if (s.easy) {                       /* kata pertama sudah dipasangkan */
        terpasang.push(target[0]);
        sisa.splice(sisa.indexOf(target[0]), 1);
      }
      s.status('Huruf besar membuka kalimat, titik menutupnya.');
      gambar();
    }
    function selesaikan(nilai, teks) {
      beres = true; poin += nilai;
      if (nilai >= 90) { kombo++; komboMaks = Math.max(komboMaks, kombo); } else if (nilai < 60) kombo = 0;
      idx++; gambar(true);
      s.status(teks, nilai >= 60 ? 'bagus' : '');
      bawah.innerHTML = '';
      var lanjut = tombol('mg4b-btn primary lebar', idx >= daftar.length ? 'Lihat Hasil Jurnal' : 'Kalimat Berikutnya');
      lanjut.addEventListener('click', function () {
        if (idx >= daftar.length) {
          var skor = poin / daftar.length;
          s.hasil(skor, komboMaks, skor >= 80
            ? 'Jurnalnya tersalin rapi, koma dan titiknya di tempat yang benar. Beberapa kalimat bahkan terasa lebih indah dibaca ulang.'
            : 'Semua kalimat kembali utuh, sebagian sesudah dibongkar beberapa kali. Menulis memang begitu: disusun, dibaca, diperbaiki.');
        } else mulai();
      });
      bawah.appendChild(lanjut);
      lanjut.focus();
      hud();
    }
    petunjukBtn.addEventListener('click', function () {
      if (beres || terpasang.length >= target.length) return;
      /* Petunjuk hanya benar bila awal kalimatnya sudah benar; bila belum,
         kembalikan dulu kata yang menyimpang supaya petunjuknya jujur. */
      var i = 0;
      while (i < terpasang.length && terpasang[i] === target[i]) i++;
      sisa = sisa.concat(terpasang.splice(i));
      var kata = target[i];
      sisa.splice(sisa.indexOf(kata), 1);
      terpasang.push(kata);
      petunjuk++; s.sfx('pilihan');
      s.status('Kata berikutnya: “' + kata + '”. Lanjutkan dari sana.');
      gambar();
    });
    periksaBtn.addEventListener('click', function () {
      if (beres || terpasang.length !== target.length) return;
      percobaan++;
      var tepat = terpasang.filter(function (k, i) { return k === target[i]; }).length;
      if (tepat === target.length) {
        s.sfx('benar');
        selesaikan(Math.max(40, 100 - (percobaan - 1) * 20 - petunjuk * 8),
          percobaan === 1 && !petunjuk ? 'Sekali susun, langsung mengalir seperti aslinya.'
            : 'Utuh lagi. Dibaca keras-keras, kalimatnya enak didengar.');
        return;
      }
      s.sfx('salah');
      gambar(true);
      if (percobaan >= 3) {
        bawah.innerHTML = '';
        var lihat = tombol('mg4b-btn hijau lebar', 'Lihat Susunan Aslinya dan Lanjut');
        lihat.addEventListener('click', function () {
          terpasang = target.slice();
          sisa = sisa.filter(function (k) { return target.indexOf(k) < 0; });
          selesaikan(35, 'Susunan aslinya dibuka. Membacanya pelan-pelan juga belajar.');
        });
        bawah.appendChild(lihat);
        s.status(tepat + ' dari ' + target.length + ' kata sudah di tempatnya. Boleh terus mencoba, atau lihat susunan aslinya.', 'kurang');
      } else {
        s.status(tepat + ' dari ' + target.length + ' kata sudah tepat (yang hijau). Lepas yang masih bergeser dan coba lagi.', 'kurang');
      }
    });
    mulai();
  };

  /* ================= 5. BERKEBUN — mengelola petak beberapa hari ================= */
  GAMES.berkebun = function (s) {
    var JENIS = {
      kangkung: { nama: 'Kangkung', laju: 23, haus: 3, buah: '#2d7a63', kata: 'haus, cepat besar' },
      tomat:    { nama: 'Tomat', laju: 15, haus: 2, buah: '#b83a26', kata: 'suka tanah lembap' },
      cabai:    { nama: 'Cabai', laju: 11, haus: 2, buah: '#d94f2a', kata: 'lambat, sabar' },
      melati:   { nama: 'Melati', laju: 13, haus: 2, buah: '#fff6e1', kata: 'bunganya untuk sanggul' }
    };
    var ALAT = [
      ['siram', 'Siram'], ['rumput', 'Cabut Rumput'], ['kompos', 'Kompos'], ['panen', 'Panen']
    ];
    var CUACA = ['Cerah', 'Berawan', 'Hujan ringan', 'Cerah', 'Panas', 'Berawan', 'Hujan ringan'];
    var hariTotal = s.easy ? 5 : 5 + s.diff;
    var tenagaHari = s.easy ? 8 : s.diff === 3 ? 6 : 7;
    var jumlah = (s.easy || s.diff === 1) ? 9 : 12;
    var urutanJenis = ['kangkung', 'tomat', 'melati', 'cabai', 'kangkung', 'tomat',
                       'cabai', 'melati', 'kangkung', 'tomat', 'melati', 'cabai'];
    var awalTumbuh = [86, 58, 40, 66, 30, 78, 24, 52, 70, 36, 62, 46];
    var petak = [];
    for (var i = 0; i < jumlah; i++) {
      petak.push({
        jenis: urutanJenis[i], tumbuh: awalTumbuh[i],
        air: [1, 2, 1, 2, 1, 1, 2, 1, 2, 1, 1, 2][i],
        rumput: i % 4 === 2, kompos: 0, sehat: 92
      });
    }
    var hari = 1, tenaga = tenagaHari, alat = 'siram';
    var panen = 0, kombo = 0, komboMaks = 0, beres = false;

    s.kerangka([['hari', 'Hari'], ['cuaca', 'Cuaca'], ['tenaga', 'Tenaga'], ['panen', 'Panen'], ['kombo', 'Kombo', 'emas']]);
    var alatEl = el('div', 'mg4b-alat'); alatEl.setAttribute('role', 'group');
    alatEl.setAttribute('aria-label', 'Pilih alat kebun');
    s.body.appendChild(alatEl);
    var kebunEl = el('div', 'mg4b-kebun'); s.body.appendChild(kebunEl);
    var akhirBtn = tombol('mg4b-btn primary lebar', 'Akhiri Hari Ini');
    s.body.appendChild(akhirBtn);
    s.body.appendChild(el('p', 'mg4b-kecil',
      'Kangkung haus dan cepat besar; cabai lambat; tomat dan melati di tengah-tengah. '
      + 'Tanah kering atau penuh rumput liar menahan pertumbuhan. Kompos bekerja dua hari. '
      + 'Besok cuaca bisa berubah — sisakan perhatian untuk yang paling butuh.'));

    function hud() {
      s.chip('hari', Math.min(hari, hariTotal) + ' / ' + hariTotal);
      s.chip('cuaca', CUACA[(hari - 1) % CUACA.length]);
      s.chip('tenaga', tenaga);
      s.chip('panen', panen);
      s.komboChip(kombo);
    }
    function gambarTanaman(canvas, p) {
      var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
      px(ctx, 0, 0, W, H, p.air >= 2 ? '#5a3a28' : p.air === 1 ? '#6b4630' : '#8a6a4a');
      var i;
      for (i = 0; i < 14; i++) px(ctx, (i * 37) % W, H - 8 - (i * 13) % 20, 5, 3, 'rgba(46,26,18,.5)');
      if (p.air === 0) { ctx.strokeStyle = 'rgba(46,26,18,.65)'; ctx.lineWidth = 2;
        [[8, 62, 30, 56], [48, 66, 74, 58]].forEach(function (g) {
          ctx.beginPath(); ctx.moveTo(g[0], g[1]); ctx.lineTo(g[2], g[3]); ctx.stroke(); }); }
      var tinggi = 8 + p.tumbuh / 100 * 46, cx = W / 2;
      ctx.strokeStyle = p.sehat < 55 ? '#7a7a45' : C.hijau; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, H - 6); ctx.quadraticCurveTo(cx - 4, H - tinggi * .6, cx, H - 6 - tinggi); ctx.stroke();
      var daun = 2 + Math.floor(p.tumbuh / 22);
      for (i = 0; i < daun; i++) {
        var d = i % 2 ? 1 : -1, y = H - 12 - (tinggi - 8) * (i + 1) / (daun + 1);
        ctx.fillStyle = p.sehat < 55 ? '#94945c' : (i % 2 ? C.hijauMuda : '#3f8a4d');
        ctx.beginPath(); ctx.ellipse(cx + d * 13, y, 13, 6, d * -.55, 0, 7); ctx.fill();
      }
      if (p.tumbuh >= 68) {
        var n = p.tumbuh >= 100 ? 5 : 3;
        for (i = 0; i < n; i++) {
          lingkaran(ctx, cx + [-16, 15, -6, 18, 0][i], H - 14 - tinggi * [.55, .72, .92, .4, 1][i],
            p.jenis === 'melati' ? 5 : 6, JENIS[p.jenis].buah);
        }
      }
      if (p.rumput) {
        ctx.strokeStyle = '#a9a04a'; ctx.lineWidth = 3;
        for (i = 0; i < 9; i++) {
          var x = 8 + i * 9;
          ctx.beginPath(); ctx.moveTo(x, H - 4);
          ctx.quadraticCurveTo(x + (i % 2 ? 7 : -7), H - 18, x + (i % 2 ? 12 : -12), H - 26 - (i % 3) * 5);
          ctx.stroke();
        }
      }
      for (i = 0; i < p.air; i++) {
        ctx.fillStyle = '#7fb6c9'; ctx.beginPath();
        ctx.ellipse(10 + i * 11, 9, 4, 6, 0, 0, 7); ctx.fill();
      }
      if (p.kompos) px(ctx, W - 24, 4, 18, 9, C.emasTua);
    }
    function gambar() {
      alatEl.innerHTML = '';
      ALAT.forEach(function (a) {
        var b = tombol('mg4b-btn mg4b-alat-btn' + (alat === a[0] ? ' aktif' : ''), a[1]);
        b.dataset.alat = a[0];
        b.setAttribute('aria-pressed', alat === a[0] ? 'true' : 'false');
        b.addEventListener('click', function () { alat = a[0]; s.sfx('klik'); gambar(); });
        alatEl.appendChild(b);
      });
      kebunEl.innerHTML = '';
      petak.forEach(function (p, i) {
        var j = JENIS[p.jenis];
        var keadaan = p.tumbuh >= 100 ? 'siap panen' : p.air === 0 ? 'tanahnya kering'
          : p.rumput ? 'ada rumput liar' : 'tumbuh tenang';
        var b = tombol('mg4b-petak' + (p.tumbuh >= 100 ? ' matang' : '') + (p.air === 0 ? ' kering' : ''), null,
          'Petak ' + (i + 1) + ', ' + j.nama + ', tumbuh ' + Math.round(p.tumbuh)
          + ' persen, air ' + p.air + ' dari 3' + (p.rumput ? ', ada rumput liar' : '')
          + (p.kompos ? ', berkompos' : '') + '. Pakai alat yang dipilih.');
        b.dataset.petak = i; b.dataset.jenis = p.jenis;
        b.dataset.tumbuh = Math.round(p.tumbuh); b.dataset.air = p.air;
        b.dataset.rumput = p.rumput ? '1' : '0';
        var c = document.createElement('canvas');
        c.width = 88; c.height = 72; c.setAttribute('aria-hidden', 'true');
        gambarTanaman(c, p);
        b.appendChild(c);
        b.appendChild(el('span', 'mg4b-petak-nama', j.nama + ' ' + Math.round(p.tumbuh) + '%'));
        b.appendChild(el('span', 'mg4b-kecil', keadaan));
        var bilah = el('span', 'mg4b-bilah');
        var isi = el('i'); isi.style.width = clamp(p.tumbuh, 0, 100) + '%';
        bilah.appendChild(isi); b.appendChild(bilah);
        b.disabled = beres;
        b.addEventListener('click', function () { pakai(i); });
        kebunEl.appendChild(b);
      });
      akhirBtn.textContent = hari >= hariTotal ? 'Akhiri Hari Terakhir' : 'Akhiri Hari Ini';
      hud();
    }
    function gagal(teks) { kombo = 0; s.sfx('salah'); s.status(teks, 'kurang'); hud(); }
    function pakai(i) {
      if (beres || s.state !== 'main') return;
      var p = petak[i], j = JENIS[p.jenis];
      if (tenaga <= 0) return gagal('Tenaga hari ini sudah habis. Akhiri hari, kebunnya tetap tumbuh semalam.');
      if (alat === 'siram') {
        if (p.air >= 3) return gagal('Tanah ' + j.nama.toLowerCase() + ' itu sudah basah sekali. Airnya lebih berguna di petak lain.');
        p.air = clamp(p.air + 2, 0, 3);
        s.status(j.nama + ' disiram pelan-pelan sampai tanahnya gelap lagi.', 'bagus');
      } else if (alat === 'rumput') {
        if (!p.rumput) return gagal('Di petak ' + j.nama.toLowerCase() + ' itu tidak ada rumput liar.');
        p.rumput = false;
        s.status('Rumput liar di sekitar ' + j.nama.toLowerCase() + ' dicabut sampai akarnya.', 'bagus');
      } else if (alat === 'kompos') {
        if (p.kompos) return gagal(j.nama + ' itu masih bekerja dengan kompos kemarin.');
        p.kompos = 2;
        s.status('Segenggam kompos untuk ' + j.nama.toLowerCase() + '. Ibu bilang tanah juga perlu makan.', 'bagus');
      } else {
        if (p.tumbuh < 100) return gagal(j.nama + ' itu baru ' + Math.round(p.tumbuh) + ' persen. Belum waktunya dipanen.');
        panen++;
        s.status(p.jenis === 'melati'
          ? 'Melati dipetik pagi ini — cukup untuk sanggul latihan berikutnya.'
          : j.nama + ' dipanen dan masuk keranjang dapur. Bibit baru langsung ditanam.', 'bagus');
        p.tumbuh = 6; p.air = Math.max(p.air, 1); p.rumput = false; p.kompos = 0; p.sehat = 96;
      }
      tenaga--; kombo++; komboMaks = Math.max(komboMaks, kombo);
      s.sfx('benar');
      gambar();
    }
    akhirBtn.addEventListener('click', function () {
      if (beres || s.state !== 'main') return;
      var cuaca = CUACA[(hari - 1) % CUACA.length];
      petak.forEach(function (p) {
        var j = JENIS[p.jenis];
        var faktorAir = p.air === 0 ? .22 : p.air === 1 ? .78 : p.air === 2 ? 1 : (j.haus === 3 ? 1 : .86);
        p.tumbuh = clamp(p.tumbuh + j.laju * faktorAir * (p.rumput ? .55 : 1) + (p.kompos ? 6 : 0), 0, 100);
        p.sehat = clamp(p.sehat + (p.air === 0 ? -9 : 3) + (p.rumput ? -5 : 0), 25, 100);
        if (p.kompos) p.kompos--;
        p.air = cuaca === 'Hujan ringan' ? clamp(p.air + 1, 0, 3)
          : clamp(p.air - (cuaca === 'Panas' ? 2 : 1), 0, 3);
      });
      if (hari >= hariTotal) {
        beres = true;
        var sehat = petak.reduce(function (a, p) { return a + p.sehat; }, 0) / petak.length;
        var matang = petak.filter(function (p) { return p.tumbuh >= 100; }).length;
        var target = s.easy ? 4 : 4 + s.diff;
        var skor = clamp(16 + Math.min(1, (panen + matang * .5) / target) * 42
          + sehat * .28 + Math.min(14, petak.reduce(function (a, p) { return a + p.tumbuh; }, 0) / petak.length * .14), 0, 100);
        s.hasil(skor, komboMaks, skor >= 78
          ? 'Keranjang dapur penuh ' + panen + ' kali panen, dan melatinya wangi. Ibu memasak sebagian malam ini.'
          : 'Kebunnya hidup dan ' + panen + ' kali memberi panen. Beberapa petak sempat kehausan, tetapi tidak ada yang menyerah.');
        return;
      }
      hari++; tenaga = tenagaHari; kombo = 0;   /* kombo perawatan dihitung per hari */
      var bersih = shuffle(petak.filter(function (p) { return !p.rumput; }));
      bersih.slice(0, s.easy ? 1 : 1 + s.diff).forEach(function (p) { p.rumput = true; });
      var besok = CUACA[(hari - 1) % CUACA.length];
      s.sfx('pilihan');
      s.status('Hari ' + hari + ', cuaca ' + besok.toLowerCase() + '.'
        + (cuaca === 'Hujan ringan' ? ' Hujan semalam menyiram semuanya.' : '')
        + (besok === 'Panas' ? ' Hari ini panas — tanah cepat kering.' : '')
        + ' Rumput liar baru muncul di beberapa petak.');
      gambar();
    });
    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 4) { alat = ALAT[n - 1][0]; gambar(); }
    });
    s.status('Pilih alat, lalu petaknya. Tenaga hari ini terbatas, jadi dahulukan yang kering dan yang siap panen.');
    gambar();
  };

  /* ================= 6. IMPROVISASI — pita bebas menembus cincin irama ================= */
  GAMES['improvisasi-selendang'] = function (s) {
    var W = 480, H = 320;
    var FRASA = [
      { nama: 'Lengkungan panjang', titik: [[70, 196], [128, 104], [220, 62], [322, 62], [402, 112],
                                            [420, 202], [338, 252], [240, 218], [150, 254]] },
      { nama: 'Gelombang gambang', titik: [[62, 84], [142, 184], [222, 82], [302, 184], [392, 84],
                                           [428, 186], [340, 254], [240, 172], [142, 254]] },
      { nama: 'Putaran penutup', titik: [[240, 52], [342, 82], [402, 162], [350, 242], [240, 266],
                                         [130, 242], [76, 162], [130, 82], [240, 142]] }
    ];
    var perFrasa = s.easy ? 6 : 6 + s.diff;
    var jendela = s.easy ? 2300 : 2050 - s.diff * 220;    /* ms sebelum cincin memudar */
    var radius = s.easy ? 36 : 33 - s.diff * 3;
    var frasa = 0, cincin = -1, jalan = false, batas = 0;
    var poin = 0, total = 0, kena = 0, kombo = 0, komboMaks = 0;
    var ujung = { x: 240, y: 180 }, sasaran = { x: 240, y: 180 }, jejak = [];
    var kilat = null, terakhir = performance.now();

    s.kerangka([['frasa', 'Frasa'], ['cincin', 'Cincin'], ['skor', 'Nilai'], ['kombo', 'Kombo', 'emas']]);
    var minta = el('p', 'mg4b-minta'); s.body.appendChild(minta);
    var canvas = buatCanvas(W, H, 'Panggung improvisasi: seret ujung selendang menembus cincin emas yang muncul');
    canvas.tabIndex = 0; s.body.appendChild(canvas);
    var bawah = el('div', 'mg4b-panel'); s.body.appendChild(bawah);
    var ctx = canvas.getContext('2d');

    function titikKini() { return jalan && cincin >= 0 ? FRASA[frasa].titik[cincin] : null; }
    function hud() {
      s.chip('frasa', Math.min(frasa + 1, FRASA.length) + ' / ' + FRASA.length);
      s.chip('cincin', kena + ' / ' + (FRASA.length * perFrasa));
      s.chip('skor', total ? Math.round(poin / total) : '—');
      s.komboChip(kombo);
    }
    function gambar() {
      var kini = performance.now();
      px(ctx, 0, 0, W, 268, '#571b11'); px(ctx, 0, 268, W, 52, '#7a4c26');
      var i;
      for (i = 0; i < 8; i++) px(ctx, i * 64, 272, 3, 48, 'rgba(46,26,18,.4)');
      for (i = 0; i < 6; i++) px(ctx, 14 + i * 82, 12, 48, 8, 'rgba(224,161,28,.8)');
      px(ctx, 0, 0, 24, 268, 'rgba(46,14,8,.7)'); px(ctx, W - 24, 0, 24, 268, 'rgba(46,14,8,.7)');
      /* lampu panggung yang lembut */
      var grad = ctx.createRadialGradient(240, 170, 30, 240, 170, 240);
      grad.addColorStop(0, 'rgba(255,220,150,.34)'); grad.addColorStop(1, 'rgba(255,220,150,0)');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, 300);
      var t = titikKini();
      if (t) {
        var sisa = clamp((batas - kini) / jendela, 0, 1);
        /* cincin berikutnya samar, supaya lengkungan bisa direncanakan */
        var berikut = FRASA[frasa].titik[cincin + 1];
        if (berikut && cincin + 1 < perFrasa) {
          ctx.strokeStyle = 'rgba(255,243,214,.35)'; ctx.lineWidth = 3; ctx.setLineDash([5, 7]);
          ctx.beginPath(); ctx.arc(berikut[0], berikut[1], radius * .8, 0, 7); ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.strokeStyle = sisa < .3 ? '#e88f5c' : C.emas; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(t[0], t[1], radius, 0, 7); ctx.stroke();
        /* lingkaran ketukan yang menyusut: waktu yang tersisa */
        ctx.strokeStyle = 'rgba(255,243,214,.9)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(t[0], t[1], radius + 8 + sisa * 34, 0, 7); ctx.stroke();
        lingkaran(ctx, t[0], t[1], 5, C.krem);
      }
      if (kilat && kini < kilat.sampai) {
        ctx.strokeStyle = 'rgba(255,220,130,.9)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(kilat.x, kilat.y, radius + (kilat.sampai - kini) / 12, 0, 7); ctx.stroke();
      }
      gambarPenari(ctx, 240, 316, 4.2, { selendang: false });
      /* pita selendang: dari tangan penari menyusuri jejak ujungnya */
      var jalur = [{ x: 272, y: 232 }].concat(jejak.slice().reverse(), [ujung]);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      [13, 8].forEach(function (lebar, lapis) {
        ctx.strokeStyle = lapis ? C.emas : 'rgba(154,106,8,.85)';
        ctx.lineWidth = lebar; ctx.beginPath();
        jalur.forEach(function (p, j) { if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
        ctx.stroke();
      });
      lingkaran(ctx, ujung.x, ujung.y, 9, C.krem);
      lingkaran(ctx, ujung.x, ujung.y, 5, C.merah);
    }
    function tombolMulai(teks) {
      bawah.innerHTML = '';
      var b = tombol('mg4b-btn primary lebar', teks);
      b.addEventListener('click', function () {
        bawah.innerHTML = '';
        cincin = -1; jalan = true;
        minta.textContent = FRASA[frasa].nama + ' — tembus cincin emasnya satu demi satu.';
        s.status('Musik mulai. Seret ujung selendangnya, atau pakai tombol panah.');
        canvas.focus();
        cincinBerikutnya();
      });
      bawah.appendChild(b);
      return b;
    }
    function cincinBerikutnya() {
      cincin++;
      if (cincin >= perFrasa) { selesaiFrasa(); return; }
      batas = performance.now() + jendela;
      var t = FRASA[frasa].titik[cincin];
      /* Keadaan cincin di dataset: dipakai harness dan pembaca keadaan. */
      canvas.dataset.cincinX = t[0]; canvas.dataset.cincinY = t[1];
      canvas.dataset.cincin = cincin; canvas.dataset.frasa = frasa;
      hud();
    }
    function selesaiFrasa() {
      jalan = false;
      delete canvas.dataset.cincinX; delete canvas.dataset.cincinY;
      frasa++; hud();
      if (frasa >= FRASA.length) {
        var skor = total ? poin / total : 0;
        s.hasil(skor, komboMaks, skor >= 78
          ? 'Tiga frasa tanpa koreografi, dan selendangnya tidak pernah kehilangan musik. Kak Lia bertepuk tangan dari samping cermin.'
          : 'Beberapa cincin memudar sebelum selendangnya sampai, tetapi lengkungannya milik Mikayla sendiri. Itu inti improvisasi.');
        return;
      }
      s.status('Frasa selesai. Tarik napas dulu — frasa berikutnya menunggu kamu, bukan sebaliknya.', 'bagus');
      minta.textContent = FRASA[frasa].nama + ' siap saat kamu siap.';
      tombolMulai('Mulai Frasa Berikutnya').focus();
    }
    function langkah() {
      if (s.state !== 'main') return;
      var kini = performance.now(), dt = Math.min(.08, (kini - terakhir) / 1000);
      terakhir = kini;
      /* Ujung selendang mengejar jari dengan kecepatan kain, bukan teleportasi. */
      var dx = sasaran.x - ujung.x, dy = sasaran.y - ujung.y;
      var jarak = Math.hypot(dx, dy), maks = (s.easy ? 640 : 580) * dt;
      if (jarak > 1) {
        var f = Math.min(1, maks / jarak);
        ujung.x += dx * f; ujung.y += dy * f;
      }
      jejak.push({ x: ujung.x, y: ujung.y });
      if (jejak.length > 26) jejak.shift();
      var t = titikKini();
      if (t) {
        if (Math.hypot(ujung.x - t[0], ujung.y - t[1]) <= radius) {
          var sisa = clamp((batas - kini) / jendela, 0, 1);
          poin += 72 + sisa * 28; total++; kena++;
          kombo++; komboMaks = Math.max(komboMaks, kombo);
          kilat = { x: t[0], y: t[1], sampai: kini + 320 };
          s.note([1, 2, 3, 5, 6][cincin % 5], .24, 'gambang');
          if (kombo >= 4) s.status('Mengalir terus — selendangnya seperti tahu musiknya sendiri.', 'bagus');
          cincinBerikutnya();
        } else if (kini >= batas) {
          total++; kombo = 0; s.sfx('salah');
          s.status('Satu cincin memudar. Frasanya tidak berhenti, dan kamu juga tidak perlu.');
          cincinBerikutnya();
        }
      }
      gambar();
    }
    var menyeret = false;
    s.on(canvas, 'pointerdown', function (e) {
      e.preventDefault(); canvas.focus(); menyeret = true;
      sasaran = posisi(e, canvas);
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    s.on(canvas, 'pointermove', function (e) { if (menyeret) sasaran = posisi(e, canvas); });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      s.on(canvas, ev, function () { menyeret = false; });
    });
    s.keys(function (e) {
      var d = e.shiftKey ? 18 : 42, dipakai = true;
      if (e.key === 'ArrowLeft') sasaran.x -= d;
      else if (e.key === 'ArrowRight') sasaran.x += d;
      else if (e.key === 'ArrowUp') sasaran.y -= d;
      else if (e.key === 'ArrowDown') sasaran.y += d;
      else dipakai = false;
      if (dipakai) {
        e.preventDefault();
        sasaran.x = clamp(sasaran.x, 16, W - 16);
        sasaran.y = clamp(sasaran.y, 16, H - 16);
      }
    });
    s.every(langkah, 33);
    minta.textContent = FRASA[0].nama + ' siap saat kamu siap.';
    s.status('Tidak ada yang harus dihafal. Cincin berikutnya tampak samar supaya lengkunganmu bisa direncanakan.');
    tombolMulai('Mulai Frasa Pertama');
    hud(); gambar();
  };

  window.SelendangMiniGamePacks = window.SelendangMiniGamePacks || [];
  window.SelendangMiniGamePacks.push({
    types: TYPES.map(function (t) {
      return { id: t.id, nama: t.nama, desc: t.desc, ikon: t.ikon };
    }),
    start: start
  });
})();
