'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — mini game V4, paket A.
 *
 * Enam mekanik yang sungguh berbeda, didorong ke window.SelendangMiniGamePacks:
 *   koreografi-bebas       menyusun frasa tari di linimasa (transisi, ragam,
 *                          puncak, anggaran tenaga), lalu menontonnya ditarikan
 *   sahut-irama            panggilan-jawaban: dengarkan pola alat + jedanya,
 *                          lalu sahuti dengan urutan dan jarak ketukan yang sama
 *   manajemen-pertunjukan  menugaskan kru ke pekerjaan berketergantungan dan
 *                          bertenggat sementara jam menuju tirai berjalan
 *   antrean-kantin         merakit nampan pesanan dari stok terbatas untuk
 *                          antrean yang kesabarannya terus berkurang
 *   resep-bertahap         satu masakan lima tahap fisik: menakar dengan
 *                          menahan tuangan, memotong di tanda, memasukkan bahan
 *                          pada jendelanya, mengaduk melingkar, membumbui lewat
 *                          cicipan berumpan-balik
 *   rias-panggung          menyapu kuas di bagan wajah manekin; dinilai dari
 *                          cakupan, tumpahan, ketipisan, dan simetri
 *
 * Kontrak sama V2/V3. opts {title, difficulty (1-3), easy, sim, onSfx};
 * done dipanggil SEKALI dengan {type, score (0-100), combo, skipped, easy,
 * effects, pesan}. start mengembalikan true hanya bila jenisnya milik paket
 * ini. Sentuh, mouse, dan keyboard di semua jenis; Mode Mudah dan Lewati
 * selalu terlihat di kaki panel; timer dan listener dibersihkan saat selesai,
 * dilewati, atau Mode Mudah diganti. Tanpa request eksternal, tanpa emoji:
 * semua gambar digambar sendiri di canvas/CSS.
 */
(function () {

  var TYPES = [
    { id: 'koreografi-bebas', nama: 'Frasa Tari Sendiri', ikon: 'koreografi-bebas',
      desc: 'Susun gerakanmu sendiri di linimasa, lalu tonton frasanya ditarikan.',
      instruksi: 'Kak Lia memberi satu frasa kosong untuk diisi Mikayla sendiri. Frasa yang enak ditarikan dibuka dengan hormat, punya satu puncak di tengah, tidak mengulang gerakan yang sama berturut-turut, berpindah tingkat badan dengan halus, dan tidak menghabiskan tenaga sebelum selesai. Tidak ada satu jawaban benar — daftar periksa di layar hanya menunjukkan apa yang sudah terpenuhi.',
      kontrol: 'Pilih kartu gerakan, lalu pilih petak hitungannya. Keyboard: 1-8 memilih gerakan, panah kiri-kanan memilih hitungan, Enter menaruhnya.' },
    { id: 'sahut-irama', nama: 'Sahut Irama', ikon: 'sahut-irama',
      desc: 'Dengarkan panggilan gendang dan kawannya, lalu sahuti persis jedanya.',
      instruksi: 'Pemain musik di sanggar memanggil dengan satu pola pendek, lalu berhenti. Tugasmu menyahut: alat yang sama, urutan yang sama, dan — ini yang paling terasa — jarak antar-ketukan yang sama, termasuk diamnya. Menekan semuanya secepat mungkin bukan sahutan, itu keributan.',
      kontrol: 'Sentuh atau klik alat musiknya. Keyboard: D, F, J, K untuk keempat alat.' },
    { id: 'manajemen-pertunjukan', nama: 'Tiga Puluh Menit Menuju Tirai', ikon: 'manajemen-pertunjukan',
      desc: 'Tugaskan kru ke pekerjaan belakang panggung sebelum tirai dibuka.',
      instruksi: 'Tirai dibuka pada waktunya, mau siap atau tidak. Sebagian pekerjaan menunggu pekerjaan lain, setiap orang lebih cepat di bidangnya, dan selalu ada satu-dua kejutan di tengah jalan. Kamu yang memegang daftarnya: putuskan siapa mengerjakan apa, dan apa yang boleh menunggu.',
      kontrol: 'Pilih orangnya, lalu pilih pekerjaannya. Keyboard: 1-4 memilih orang, Tab dan Enter memilih pekerjaan.' },
    { id: 'antrean-kantin', nama: 'Antrean Kantin', ikon: 'antrean-kantin',
      desc: 'Rakit nampan pesanan dari stok yang terbatas sebelum antrean menyerah.',
      instruksi: 'Istirahat kedua, dan Mikayla membantu di kantin sekolah. Setiap teman memesan gabungan yang berbeda, stok di rak tidak tak terbatas, dan kesabaran antrean berkurang selama kamu berpikir. Isi nampan persis seperti pesanan seseorang, lalu serahkan ke orang itu. Makanan di sini untuk dinikmati, bukan untuk dinilai.',
      kontrol: 'Sentuh makanan untuk menaruhnya di nampan, lalu sentuh temannya untuk menyerahkan. Keyboard: 1-6 makanan, Tab dan Enter untuk teman.' },
    { id: 'resep-bertahap', nama: 'Sayur Asem Lima Tahap', ikon: 'resep-bertahap',
      desc: 'Takar, potong, masukkan bahan pada waktunya, aduk, lalu bumbui lewat cicipan.',
      instruksi: 'Chevyta, ibu Mikayla, mengajari satu masakan dari awal sampai akhir — panci panas tetap di tangannya, sisanya bagian Mikayla. Lima tahap yang pekerjaannya berbeda-beda, dan hasil tahap awal ikut terbawa sampai mangkuk terakhir. Tidak ada tahap yang bisa menggagalkan makan malam.',
      kontrol: 'Tahan tombol untuk menuang, tekan pada tandanya untuk memotong, seret melingkar untuk mengaduk. Semua tahap juga bisa dengan keyboard; petunjuknya ada di tiap tahap.' },
    { id: 'rias-panggung', nama: 'Rias Ringan Panggung', ikon: 'rias-panggung',
      desc: 'Latihan menyapu kuas tipis-tipis di bagan wajah manekin.',
      instruksi: 'Di sanggar, anak-anak berlatih dulu di bagan wajah manekin, bukan di wajah teman. Rias panggung untuk penari seusia Mikayla itu ringan dan bersih: bedak tipis supaya lampu tidak membuat wajah pucat, sedikit warna di pipi, alis dirapikan, dan warna bibir yang natural. Terlalu tebal sama kurang baiknya dengan terlalu sedikit, dan kedua sisi sebaiknya seimbang.',
      kontrol: 'Seret kuasnya dengan jari atau mouse. Keyboard: tombol panah menggerakkan kuas, tahan Spasi untuk menyapu.' }
  ];
  var INFO = {};
  TYPES.forEach(function (t) { INFO[t.id] = t; });

  var EFFECTS = {
    'koreografi-bebas':       { fokus: 3, motivasi: 4, mental: 3, pelatih: 2, stamina: -2 },
    'sahut-irama':            { fokus: 4, mental: 2, kelompok: 2, stamina: -1 },
    'manajemen-pertunjukan':  { fokus: 3, kelompok: 4, pelatih: 3, motivasi: 2, stamina: -2, stres: 1 },
    'antrean-kantin':         { fokus: 3, mood: 3, kenyang: 4, stamina: -2 },
    'resep-bertahap':         { ibu: 4, fokus: 3, mood: 3, kenyang: 5, stamina: -2, stres: -2 },
    'rias-panggung':          { fokus: 4, mental: 2, kelompok: 2, stamina: -1, stres: -1 }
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
  function posisiCanvas(canvas, e) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * canvas.width / Math.max(1, r.width),
      y: (e.clientY - r.top) * canvas.height / Math.max(1, r.height)
    };
  }
  function acak(daftar) { return daftar[Math.floor(Math.random() * daftar.length)]; }

  var C = {
    marun: '#6e2418', merah: '#a33b2a', merahMuda: '#c45236', emas: '#e0a11c',
    emasTua: '#9a6a08', krem: '#fff3d6', kertas: '#f7dfae', hijau: '#1f5c4d',
    hijauMuda: '#2d7a63', kulit: '#d9a37c', kulitTua: '#b57f57', rambut: '#2b1a12',
    kayu: '#8a5a33', kayuTua: '#5e3b20', biru: '#3d6e8a', ungu: '#6b4470', tinta: '#33241a'
  };
  function px(ctx, x, y, w, h, warna) {
    ctx.fillStyle = warna;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  /* Penari pixel art dengan pose yang bisa diubah: tinggi badan (rendah/
     tegak/terangkat), arah hadap, bukaan selendang, dan angkatan lengan.
     cx = tengah badan, kaki = garis lantai, u = ukuran satu piksel. */
  function gambarPenari(ctx, cx, kaki, u, o) {
    o = o || {};
    var jongkok = o.jongkok || 0;              /* 0 tegak, 1 rendah */
    var angkat = o.angkat || 0;                /* piksel melayang */
    var bukaan = o.bukaan == null ? 1 : o.bukaan;
    var lengan = o.lengan || 0;                /* -1 turun .. 1 ke atas */
    ctx.save(); ctx.translate(cx, kaki);
    if (o.hadap < 0) ctx.scale(-1, 1);
    function r(x, y, w, h, warna) { px(ctx, x * u, y * u, w * u, h * u, warna); }
    ctx.fillStyle = 'rgba(46,26,18,.28)';
    ctx.beginPath(); ctx.ellipse(0, u * .5, u * (7 - angkat * .3), u * 1.2, 0, 0, 7); ctx.fill();
    ctx.translate(0, -angkat * u);
    var turun = jongkok * 6, i, t;
    /* selendang: lengkungan di belakang badan, lebarnya menurut bukaan */
    for (i = 0; i <= 26; i++) {
      t = i / 26;
      r((-14 + t * 28) * bukaan,
        -18 + turun - Math.sin(t * Math.PI) * (4 + bukaan * 6) + Math.sin(t * Math.PI * 2 + (o.fase || 0)) * 1.6,
        1.7, 2.3, i % 4 === 0 ? C.emasTua : C.emas);
    }
    r(-3.6, -1.2, 3.6, 1.2, C.kulitTua); r(1.4, -1.2 - (o.kakiAngkat || 0), 3.8, 1.2, C.kulitTua);
    var tinggiKain = 12 - turun;
    for (var y = 0; y < tinggiKain; y++) {
      var lebar = 6.4 + y * .4 + jongkok * 2.4;
      r(-lebar / 2, -1.4 - tinggiKain + y, lebar, 1.05, C.hijau);
    }
    r(-5.4 - jongkok, -2.8, 10.8 + jongkok * 2, 1.1, C.emasTua);
    for (var m = 0; m < 12; m++)
      r(-3.6 + Math.floor(m / 4) * 3.2 + (m % 2) * 1.2, -1.4 - tinggiKain + 1 + (m % 4) * (tinggiKain / 4), .9, .9, 'rgba(224,161,28,.85)');
    var bahu = -20.4 + turun;
    r(-3.4, bahu, 6.8, 7.4, C.merah); r(-3.4, bahu, 6.8, .9, C.emas);
    r(-.45, bahu, .9, 7.4, C.emas); r(-3.4, bahu + 6.2, 6.8, 1.1, C.marun);
    r(-1.1, bahu, 2.2, 1.6, C.kulit);
    var a;
    for (a = 0; a < 7; a++)
      r(-4 - a * 1.25 * bukaan, bahu + .8 - a * (.3 + lengan * .9), 1.7, 1.7, a < 3 ? C.merah : C.kulit);
    for (a = 0; a < 7; a++)
      r(3 + a * 1.25 * bukaan, bahu + 1.2 + a * (.25 - lengan * .8), 1.7, 1.7, a < 3 ? C.merah : C.kulit);
    r(-1, bahu - 1.4, 2, 1.6, C.kulitTua);
    r(-2.5, bahu - 6.2, 5, 5.2, C.kulit); r(-2.5, bahu - 7, 5, 1.8, C.rambut);
    r(-2.9, bahu - 6.2, .9, 3.4, C.rambut); r(2, bahu - 6.2, .9, 3.4, C.rambut);
    r(-1.9, bahu - 9.2, 3.8, 2.4, C.rambut);
    [-3.4, -1.2, 1, 3.2].forEach(function (gx, k) {
      r(gx, bahu - 11 - (k % 2), .5, 2.2, C.emasTua);
      r(gx - .55, bahu - 12 - (k % 2), 1.6, 1.6, C.emas);
    });
    r(-1.7, bahu - 3.9, .9, .9, C.rambut); r(.9, bahu - 3.9, .9, .9, C.rambut);
    r(-.8, bahu - 2.1, 1.7, .6, '#8a3b2c');
    ctx.restore();
  }

  function latarSanggar(ctx, W, H, lantai) {
    px(ctx, 0, 0, W, H, '#f2dcb2');
    var x, y;
    for (y = 0; y < lantai; y += 18) for (x = ((y / 18) % 2) * 18; x < W; x += 36) {
      ctx.fillStyle = 'rgba(163,59,42,.10)';
      ctx.beginPath(); ctx.moveTo(x + 9, y); ctx.lineTo(x + 18, y + 9);
      ctx.lineTo(x + 9, y + 18); ctx.lineTo(x, y + 9); ctx.closePath(); ctx.fill();
    }
    px(ctx, 0, lantai, W, H - lantai, C.kayu);
    for (x = 0; x < W; x += 46) px(ctx, x, lantai, 3, H - lantai, 'rgba(94,59,32,.55)');
    px(ctx, 0, lantai, W, 4, C.kayuTua);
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
    s.bersihkan = function () {
      s.timers.forEach(clearTimeout); s.timers = [];
      s.intervals.forEach(clearInterval); s.intervals = [];
      s.listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
      s.listeners = [];
    };

    container.innerHTML = '';
    var root = el('section', 'v4a');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Mini game ' + info.nama);
    var head = el('div', 'v4a-head');
    head.appendChild(el('div', 'v4a-kicker', info.nama + ' · Tingkat ' + s.diff));
    head.appendChild(el('h2', 'v4a-title', opts.title || info.nama));
    var body = el('div', 'v4a-body');
    var foot = el('div', 'v4a-foot');
    root.appendChild(head); root.appendChild(body); root.appendChild(foot);
    container.appendChild(root);
    s.root = root; s.body = body;

    /* Kaki panel tidak pernah diganti: Mode Mudah dan Lewati selalu terlihat. */
    var easyBtn = tombol('v4a-btn v4a-easy', 'Mode Mudah', 'Mode Mudah: tempo lebih pelan dan target lebih longgar');
    easyBtn.setAttribute('aria-pressed', s.easy ? 'true' : 'false');
    var catatan = el('span', 'v4a-foot-note', 'Cerita tidak pernah terkunci mini game.');
    var skipBtn = tombol('v4a-btn ghost', 'Lewati', 'Lewati mini game ini tanpa hukuman');
    foot.appendChild(easyBtn); foot.appendChild(catatan);
    foot.appendChild(el('span', 'v4a-spacer')); foot.appendChild(skipBtn);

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
      var hud = el('div', 'v4a-hud'); var refs = {};
      (chips || []).forEach(function (c) {
        var chip = el('span', 'v4a-chip' + (c[2] ? ' ' + c[2] : ''));
        chip.appendChild(document.createTextNode(c[1] + ' '));
        var b = el('b', null, '—'); chip.appendChild(b);
        hud.appendChild(chip); refs[c[0]] = { chip: chip, nilai: b };
      });
      var status = el('p', 'v4a-status');
      status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
      if (chips && chips.length) body.appendChild(hud);
      body.appendChild(status);
      s.status = function (teks, cls) { status.textContent = teks; status.className = 'v4a-status' + (cls ? ' ' + cls : ''); };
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
      if (score >= 65) s.sfx('lonceng');
      var label = score >= 88 ? 'Lengkungan yang indah'
        : score >= 70 ? 'Bagus — terus berlatih'
        : score >= 45 ? 'Cukup, masih bisa diasah'
        : 'Hari yang berat, dan itu tidak apa-apa';
      body.innerHTML = '';
      var kotak = el('div', 'v4a-hasil');
      kotak.appendChild(el('div', 'v4a-label', 'Nilai ' + info.nama));
      var angka = el('div', 'v4a-angka', String(score));
      angka.setAttribute('aria-label', 'Nilai ' + score + ' dari 100');
      kotak.appendChild(angka);
      var bintang = el('div', 'v4a-bintang'); bintang.setAttribute('aria-hidden', 'true');
      [40, 65, 88].forEach(function (ambang) {
        bintang.appendChild(el('i', score >= ambang ? 'nyala' : ''));
      });
      kotak.appendChild(bintang);
      var st = el('p', 'v4a-status' + (score >= 65 ? ' bagus' : ''), label);
      st.setAttribute('role', 'status');
      kotak.appendChild(st);
      body.appendChild(kotak);
      if (combo >= 3) {
        var hud = el('div', 'v4a-hud');
        var chip = el('span', 'v4a-chip emas');
        chip.appendChild(document.createTextNode('Kombo terpanjang '));
        chip.appendChild(el('b', null, String(combo)));
        hud.appendChild(chip); body.appendChild(hud);
      }
      var p = el('p', 'v4a-instruksi', pesan || '');
      p.style.textAlign = 'center';
      body.appendChild(p);
      var ok = tombol('v4a-btn primary lebar', 'Selesai');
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
      body.appendChild(el('p', 'v4a-instruksi', info.instruksi));
      var kartu = el('div', 'v4a-card');
      var a = el('p', null);
      a.appendChild(el('strong', null, 'Cara bermain: '));
      a.appendChild(document.createTextNode(info.kontrol));
      kartu.appendChild(a);
      var b = el('p', 'v4a-kecil', s.easy
        ? 'Mode Mudah aktif: tempo lebih pelan, target lebih longgar, dan ada bantuan tambahan. Ceritanya tetap sama.'
        : 'Terasa terlalu cepat atau sulit? Nyalakan Mode Mudah di bawah, kapan saja. Atau tekan Lewati — cerita tetap lanjut tanpa hukuman.');
      b.style.marginTop = '6px';
      kartu.appendChild(b);
      body.appendChild(kartu);
      var mulai = tombol('v4a-btn primary lebar', 'Mulai');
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

  /* ================= 1. KOREOGRAFI BEBAS — menyusun frasa =================
   * Bukan menghafal urutan orang lain: pemain menyusun frasanya sendiri dan
   * dinilai dari sifat frasanya — pembuka, penutup, puncak di tengah, ragam,
   * kehalusan perpindahan tingkat badan, pengulangan, dan anggaran tenaga.
   * Banyak susunan berbeda bisa bernilai penuh. */
  GAMES['koreografi-bebas'] = function (s) {
    var GERAK = [
      { id: 'sembah', nama: 'Sembah pembuka', tingkat: 2, tenaga: 1, peran: 'buka',
        pose: { bukaan: .45, lengan: -0.4 }, ket: 'hormat, tenang' },
      { id: 'silang', nama: 'Langkah silang', tingkat: 2, tenaga: 2,
        pose: { bukaan: .9, hadap: 1 }, ket: 'berpindah tempat' },
      { id: 'ayun', nama: 'Ayun selendang', tingkat: 2, tenaga: 2,
        pose: { bukaan: 1.25, lengan: .5 }, ket: 'lengkungan lebar' },
      { id: 'rendah', nama: 'Rendah bertumpu', tingkat: 1, tenaga: 2,
        pose: { jongkok: 1, bukaan: .8 }, ket: 'dekat lantai' },
      { id: 'putar', nama: 'Putar penuh', tingkat: 3, tenaga: 3, puncak: true,
        pose: { bukaan: 1.35, lengan: 1, kakiAngkat: 2 }, ket: 'puncak frasa' },
      { id: 'lompat', nama: 'Lompat kecil', tingkat: 3, tenaga: 3, puncak: true,
        pose: { angkat: 4, bukaan: 1.1, lengan: .8, kakiAngkat: 3 }, ket: 'puncak frasa' },
      { id: 'tahan', nama: 'Tahan napas', tingkat: 1, tenaga: 1,
        pose: { jongkok: .55, bukaan: .6, lengan: -0.2 }, ket: 'diam yang hidup' },
      { id: 'pose', nama: 'Pose akhir', tingkat: 2, tenaga: 1, peran: 'tutup',
        pose: { bukaan: 1.15, lengan: .7 }, ket: 'penutup frasa' }
    ];
    var N = s.easy ? 6 : [6, 8, 10][s.diff - 1];
    var anggaran = Math.round(N * (s.easy ? 2.5 : 2.2));
    var ragamSasar = s.easy ? 4 : Math.min(7, N - 1);
    var isi = new Array(N).fill(null);
    var pilihGerak = 0, pilihPetak = 0, memutar = false, poseKini = GERAK[0], fase = 0;

    s.kerangka([['skor', 'Perkiraan nilai'], ['kombo', 'Rangkaian halus', 'emas'], ['tenaga', 'Tenaga']]);
    var canvas = document.createElement('canvas');
    canvas.className = 'v4a-canvas'; canvas.width = 480; canvas.height = 210;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Penari di sanggar yang memperagakan gerakan terpilih');
    s.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');

    var garis = el('div', 'v4a-linimasa');
    garis.style.gridTemplateColumns = 'repeat(' + N + ', 1fr)';
    s.body.appendChild(garis);
    var petakEl = [];
    for (var i = 0; i < N; i++) (function (i) {
      var b = tombol('v4a-petak', '', 'Hitungan ' + (i + 1));
      b.dataset.petak = i;
      b.appendChild(el('span', 'v4a-petak-no', String(i + 1)));
      b.appendChild(el('span', 'v4a-petak-isi', '·'));
      b.addEventListener('click', function () { pilihPetak = i; taruh(i); });
      garis.appendChild(b); petakEl.push(b);
    })(i);

    var palet = el('div', 'v4a-palet');
    s.body.appendChild(palet);
    var gerakEl = GERAK.map(function (g, k) {
      var b = tombol('v4a-gerak', '', g.nama + ', tenaga ' + g.tenaga + ', ' + g.ket);
      b.dataset.gerak = g.id;
      b.appendChild(el('strong', null, g.nama));
      b.appendChild(el('span', 'v4a-gerak-ket', g.ket + ' · tenaga ' + g.tenaga +
        ' · ' + ['rendah', 'sedang', 'tinggi'][g.tingkat - 1]));
      b.appendChild(el('span', 'v4a-gerak-tombol', String(k + 1)));
      b.addEventListener('click', function () {
        if (memutar) return;
        pilihGerak = k; poseKini = g; s.sfx('klik'); gambar();
      });
      palet.appendChild(b);
      return b;
    });

    var periksa = el('ul', 'v4a-periksa');
    s.body.appendChild(periksa);
    var baris = el('div', 'v4a-baris');
    var kosongkan = tombol('v4a-btn ghost', 'Kosongkan');
    var putar = tombol('v4a-btn', 'Putar frasa');
    var tampil = tombol('v4a-btn primary', 'Tampilkan untuk Kak Lia');
    baris.appendChild(kosongkan); baris.appendChild(putar); baris.appendChild(tampil);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'v4a-kecil',
      'Perpindahan halus artinya tingkat badan berubah selangkah demi selangkah — dari rendah ' +
      'langsung melompat itu boleh sekali-sekali, tetapi badan akan protes bila terus-terusan. ' +
      'Tenaga yang lewat anggaran bukan kegagalan, hanya frasa yang melelahkan.'));

    function nilaiFrasa() {
      var terisi = isi.filter(Boolean);
      var tenaga = terisi.reduce(function (a, g) { return a + g.tenaga; }, 0);
      var ragam = new Set(terisi.map(function (g) { return g.id; })).size;
      var halus = 0, sambungan = 0, ulang = 0, rangkaian = 0, rangkaianMaks = 0;
      for (var k = 1; k < N; k++) {
        if (!isi[k] || !isi[k - 1]) { rangkaian = 0; continue; }
        sambungan++;
        var okHalus = Math.abs(isi[k].tingkat - isi[k - 1].tingkat) <= 1;
        var sama = isi[k].id === isi[k - 1].id;
        if (okHalus) halus++;
        if (sama) ulang++;
        rangkaian = okHalus && !sama ? rangkaian + 1 : 0;
        rangkaianMaks = Math.max(rangkaianMaks, rangkaian);
      }
      var puncakTengah = isi.some(function (g, k) { return g && g.puncak && k > 0 && k < N - 1; });
      var puncakBanyak = terisi.filter(function (g) { return g.puncak; }).length;
      var cek = [
        ['Dibuka sembah', !!(isi[0] && isi[0].peran === 'buka'), 14],
        ['Ditutup pose akhir', !!(isi[N - 1] && isi[N - 1].peran === 'tutup'), 14],
        ['Ada puncak di tengah', puncakTengah, 16],
        ['Puncak tidak berlebihan', puncakBanyak >= 1 && puncakBanyak <= Math.ceil(N / 3), 8],
        ['Ragam ' + ragam + '/' + ragamSasar + ' gerakan', ragam >= ragamSasar, 14],
        ['Tanpa pengulangan berturut-turut', terisi.length > 1 && ulang === 0, 10],
        ['Tenaga dalam anggaran', terisi.length === N && tenaga <= anggaran, 10]
      ];
      var poin = cek.reduce(function (a, c) { return a + (c[1] ? c[2] : 0); }, 0);
      /* kehalusan dinilai berjenjang, bukan lulus/gagal */
      poin += sambungan ? 14 * halus / sambungan : 0;
      if (tenaga > anggaran) poin -= Math.min(8, (tenaga - anggaran) * 2);
      return { poin: clamp(poin, 0, 100), cek: cek, tenaga: tenaga, ragam: ragam,
               halus: halus, sambungan: sambungan, rangkaian: rangkaianMaks,
               penuh: terisi.length === N };
    }

    function gambar() {
      latarSanggar(ctx, 480, 210, 172);
      /* cermin sanggar */
      px(ctx, 150, 14, 180, 150, '#cfe0dc'); px(ctx, 150, 14, 180, 6, C.kayuTua);
      px(ctx, 150, 14, 6, 150, C.kayuTua); px(ctx, 324, 14, 6, 150, C.kayuTua);
      ctx.fillStyle = 'rgba(255,255,255,.25)';
      ctx.beginPath(); ctx.moveTo(190, 164); ctx.lineTo(240, 20); ctx.lineTo(264, 20); ctx.lineTo(214, 164);
      ctx.closePath(); ctx.fill();
      var o = Object.assign({}, poseKini.pose, { fase: fase });
      gambarPenari(ctx, 240, 188, 5.1, o);
      ctx.fillStyle = C.tinta; ctx.font = 'bold 13px Verdana, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(poseKini.nama, 240, 204); ctx.textAlign = 'left';

      var n = nilaiFrasa();
      petakEl.forEach(function (b, k) {
        b.className = 'v4a-petak' + (isi[k] ? ' isi' : '') + (k === pilihPetak ? ' pilih' : '') +
          (isi[k] && isi[k].puncak ? ' puncak' : '');
        b.children[1].textContent = isi[k] ? isi[k].nama.split(' ')[0] : '·';
        b.setAttribute('aria-label', 'Hitungan ' + (k + 1) + (isi[k] ? ': ' + isi[k].nama : ': kosong'));
      });
      gerakEl.forEach(function (b, k) { b.classList.toggle('pilih', k === pilihGerak); });
      periksa.innerHTML = '';
      n.cek.forEach(function (c) {
        var li = el('li', c[1] ? 'ok' : '', (c[1] ? 'Sudah: ' : 'Belum: ') + c[0]);
        periksa.appendChild(li);
      });
      var liHalus = el('li', n.sambungan && n.halus === n.sambungan ? 'ok' : '',
        'Perpindahan halus ' + n.halus + '/' + Math.max(0, N - 1));
      periksa.appendChild(liHalus);
      s.chip('skor', n.penuh ? String(Math.round(n.poin)) : '—');
      s.chip('kombo', String(n.rangkaian));
      s.chip('tenaga', n.tenaga + '/' + anggaran);
      tampil.disabled = !n.penuh || memutar;
      putar.disabled = memutar || !isi.some(Boolean);
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v4a-chip ' + (n.rangkaian >= 4 ? 'kombo-panas' : 'emas');
    }

    function taruh(k) {
      if (memutar) return;
      isi[k] = GERAK[pilihGerak];
      poseKini = GERAK[pilihGerak];
      s.note(2 + GERAK[pilihGerak].tingkat, .1);
      if (k + 1 < N && !isi[k + 1]) pilihPetak = k + 1;
      var n = nilaiFrasa();
      s.status(n.penuh
        ? 'Frasanya penuh. Putar dulu untuk melihatnya, atau langsung tampilkan.'
        : 'Hitungan ' + (k + 1) + ': ' + GERAK[pilihGerak].nama.toLowerCase() + '.');
      gambar();
    }
    kosongkan.addEventListener('click', function () {
      if (memutar) return;
      isi = new Array(N).fill(null); pilihPetak = 0; s.sfx('klik');
      s.status('Linimasanya kosong lagi. Mulai dari mana pun.');
      gambar();
    });

    function mainkanFrasa(selesaiFn) {
      memutar = true; gambar();
      var k = 0;
      function langkah() {
        while (k < N && !isi[k]) k++;
        if (k >= N) { memutar = false; gambar(); if (selesaiFn) selesaiFn(); return; }
        poseKini = isi[k]; pilihPetak = k; fase = k * 1.3;
        s.note(1 + isi[k].tingkat * 2, .14);
        s.status('Hitungan ' + (k + 1) + ' — ' + isi[k].nama.toLowerCase() + '.');
        gambar();
        k++;
        s.later(langkah, s.easy ? 520 : 420);
      }
      langkah();
    }
    putar.addEventListener('click', function () { if (!memutar) mainkanFrasa(null); });
    tampil.addEventListener('click', function () {
      if (memutar || !nilaiFrasa().penuh) return;
      mainkanFrasa(function () {
        var n = nilaiFrasa();
        s.hasil(n.poin, n.rangkaian, n.poin >= 88
          ? 'Kak Lia menonton sampai selesai tanpa menyela sekali pun, lalu minta frasanya diulang — bukan karena ada yang salah, katanya, tetapi karena ia ingin melihatnya lagi.'
          : n.poin >= 65
            ? 'Frasanya berdiri sendiri. Kak Lia menandai satu perpindahan yang masih terasa melompat, lalu bilang sisanya jangan diubah.'
            : 'Ada bagian yang melelahkan dan bagian yang terasa sama terus, tetapi frasa ini buatan Mikayla sendiri dari hitungan pertama. Kak Lia menyuruhnya menyimpannya di jurnal, bukan membuangnya.');
      });
    });

    s.keys(function (e) {
      if (memutar) return;
      var angka = parseInt(e.key, 10);
      if (angka >= 1 && angka <= GERAK.length) {
        pilihGerak = angka - 1; poseKini = GERAK[pilihGerak]; gambar(); return;
      }
      if (e.key === 'ArrowLeft') { e.preventDefault(); pilihPetak = clamp(pilihPetak - 1, 0, N - 1); gambar(); petakEl[pilihPetak].focus(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); pilihPetak = clamp(pilihPetak + 1, 0, N - 1); gambar(); petakEl[pilihPetak].focus(); }
      else if (e.key === 'Enter' && document.activeElement === s.root) { e.preventDefault(); taruh(pilihPetak); }
      else if (e.key === ' ') { /* Spasi tetap milik tombol yang sedang fokus */ }
      else if (e.key.toLowerCase() === 't') taruh(pilihPetak);
    });
    gambar();
    s.status('Delapan gerakan, ' + N + ' hitungan, dan tidak ada satu susunan yang paling benar.');
  };

  /* ================= 2. SAHUT IRAMA — panggilan dan jawaban =================
   * Yang dinilai dua hal terpisah: alat/urutan yang disahut, dan JARAK
   * antar-ketukannya (termasuk diam panjang di tengah pola). Pola dibuat
   * baru tiap sesi dari ketukan dan jeda, bukan daftar hafalan tetap. */
  GAMES['sahut-irama'] = function (s) {
    var ALAT = [
      { id: 'gendang', nama: 'Gendang', kunci: 'd', nada: 1, warna: '#a33b2a', bentuk: 'gendang' },
      { id: 'gambang', nama: 'Gambang', kunci: 'f', nada: 4, warna: '#e0a11c', bentuk: 'gambang' },
      { id: 'kecrek', nama: 'Kecrek', kunci: 'j', nada: 6, warna: '#2d7a63', bentuk: 'kecrek' },
      { id: 'gong', nama: 'Gong kecil', kunci: 'k', nada: 0, warna: '#3d6e8a', bentuk: 'gong' }
    ];
    var RONDE = 3;
    var ketukMs = s.easy ? 560 : 500 - s.diff * 45;      /* satu ketukan dasar */
    var ronde = 0, pola = [], jawaban = [], fase = 'siap';
    var poinTotal = 0, kombo = 0, komboMaks = 0, dengarUlang = 0;

    s.kerangka([['skor', 'Nilai'], ['kombo', 'Kombo', 'emas'], ['ronde', 'Panggilan']]);
    var notasi = el('div', 'v4a-notasi');
    notasi.setAttribute('aria-label', 'Notasi panggilan');
    s.body.appendChild(notasi);
    var panggung = el('div', 'v4a-alat');
    s.body.appendChild(panggung);
    var alatEl = ALAT.map(function (a, k) {
      var b = tombol('v4a-alat-tombol', '', a.nama + ' (tombol ' + a.kunci.toUpperCase() + ')');
      b.dataset.alat = a.id;
      b.style.setProperty('--warna-alat', a.warna);
      var gambar = document.createElement('canvas');
      gambar.width = 110; gambar.height = 84; gambar.setAttribute('aria-hidden', 'true');
      gambarAlat(gambar.getContext('2d'), a);
      b.appendChild(gambar);
      b.appendChild(el('strong', null, a.nama));
      b.appendChild(el('span', 'v4a-kunci', a.kunci.toUpperCase()));
      b.addEventListener('click', function () { tekan(k); });
      panggung.appendChild(b);
      return b;
    });
    var baris = el('div', 'v4a-baris');
    var dengar = tombol('v4a-btn primary', 'Dengarkan panggilan');
    baris.appendChild(dengar);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'v4a-kecil',
      'Tunggu sampai panggilannya benar-benar berhenti, baru sahuti. Jarak lebar di notasi ' +
      'artinya diam yang lebih lama — diamnya juga bagian dari polanya.' +
      (s.easy ? ' Mode Mudah: notasinya tetap terlihat selama kamu menyahut.' :
        ' Notasinya hilang begitu giliranmu mulai; dengarkan ulang boleh, nilainya berkurang sedikit.')));

    function gambarAlat(ctx, a) {
      if (a.bentuk === 'gendang') {
        px(ctx, 18, 22, 74, 42, C.kayuTua); px(ctx, 18, 22, 74, 7, C.kayu);
        ctx.fillStyle = '#e8d5ae'; ctx.beginPath(); ctx.ellipse(20, 43, 9, 21, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(90, 43, 9, 21, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = C.emas; ctx.lineWidth = 3;
        for (var i = 0; i < 5; i++) {
          ctx.beginPath(); ctx.moveTo(24 + i * 15, 24); ctx.lineTo(38 + i * 15, 62); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(38 + i * 15, 24); ctx.lineTo(24 + i * 15, 62); ctx.stroke();
        }
      } else if (a.bentuk === 'gambang') {
        px(ctx, 8, 52, 94, 12, C.kayuTua);
        for (var g = 0; g < 7; g++) {
          px(ctx, 12 + g * 13, 16 + Math.abs(g - 3) * 3, 10, 40 - Math.abs(g - 3) * 5,
            g % 2 ? '#c98a3e' : '#e0a11c');
          px(ctx, 15 + g * 13, 20 + Math.abs(g - 3) * 3, 4, 4, C.kayuTua);
        }
        ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 4; ctx.beginPath();
        ctx.moveTo(78, 6); ctx.lineTo(62, 34); ctx.stroke();
        ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(60, 37, 7, 0, 7); ctx.fill();
      } else if (a.bentuk === 'kecrek') {
        px(ctx, 50, 8, 8, 66, C.kayuTua);
        [18, 36, 54].forEach(function (y, k) {
          ctx.fillStyle = k % 2 ? '#c9ccd6' : '#e0a11c';
          ctx.beginPath(); ctx.ellipse(34, y + 6, 20, 7, -.25, 0, 7); ctx.fill();
          ctx.beginPath(); ctx.ellipse(76, y + 6, 20, 7, .25, 0, 7); ctx.fill();
        });
      } else {
        px(ctx, 12, 6, 6, 72, C.kayuTua); px(ctx, 92, 6, 6, 72, C.kayuTua); px(ctx, 10, 6, 90, 7, C.kayu);
        ctx.fillStyle = '#b57f2a'; ctx.beginPath(); ctx.arc(55, 46, 30, 0, 7); ctx.fill();
        ctx.fillStyle = '#d9a03c'; ctx.beginPath(); ctx.arc(55, 46, 23, 0, 7); ctx.fill();
        ctx.fillStyle = '#8a5f14'; ctx.beginPath(); ctx.arc(55, 46, 9, 0, 7); ctx.fill();
        ctx.strokeStyle = C.marun; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(38, 12); ctx.lineTo(46, 22); ctx.moveTo(72, 12); ctx.lineTo(64, 22); ctx.stroke();
      }
    }

    function buatPola() {
      var panjang = s.easy ? 3 + ronde : 3 + s.diff + ronde;   /* 3-5 mudah, s.d. 8 sulit */
      pola = [];
      var t = 0, sebelum = -1;
      for (var i = 0; i < panjang; i++) {
        var alat;
        do { alat = Math.floor(Math.random() * ALAT.length); }
        while (alat === sebelum && Math.random() < .75);
        sebelum = alat;
        /* jeda 1, 1,5, atau 2 ketukan — diamnya yang membuat pola berkarakter */
        var jeda = i === 0 ? 0 : acak(s.easy ? [1, 1, 2] : [0.5, 1, 1, 1.5, 2]);
        t += jeda * ketukMs;
        pola.push({ alat: alat, t: t, jeda: jeda });
      }
      /* gong menutup panggilan terakhir, seperti di sanggar */
      if (ronde === RONDE - 1) pola[pola.length - 1].alat = 3;
    }

    function gambarNotasi(sembunyikan) {
      notasi.innerHTML = '';
      if (!pola.length) { notasi.appendChild(el('span', 'v4a-kecil', 'Panggilannya belum dimulai.')); return; }
      pola.forEach(function (n, k) {
        if (k) {
          var spasi = el('span', 'v4a-notasi-jeda');
          spasi.style.width = (6 + n.jeda * 16) + 'px';
          notasi.appendChild(spasi);
        }
        var titik = el('span', 'v4a-notasi-titik' + (jawaban.length > k ? ' sudah' : ''));
        if (!sembunyikan) {
          titik.style.background = ALAT[n.alat].warna;
          titik.dataset.alat = ALAT[n.alat].id;
          titik.title = ALAT[n.alat].nama;
        } else titik.classList.add('sembunyi');
        notasi.appendChild(titik);
      });
    }
    function hud() {
      s.chip('skor', ronde ? String(Math.round(poinTotal / ronde)) : '—');
      s.chip('kombo', String(kombo));
      s.chip('ronde', Math.min(ronde + 1, RONDE) + '/' + RONDE);
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v4a-chip ' + (kombo >= 5 ? 'kombo-panas' : 'emas');
      alatEl.forEach(function (b) { b.disabled = fase !== 'sahut'; });
    }
    function nyalakan(k) {
      alatEl[k].classList.add('bunyi');
      s.note(ALAT[k].nada, .2);
      s.later(function () { alatEl[k].classList.remove('bunyi'); }, 240);
    }

    function putarPanggilan(ulang) {
      if (fase === 'dengar') return;
      if (ulang) dengarUlang++;
      fase = 'dengar'; jawaban = [];
      dengar.disabled = true;
      gambarNotasi(false); hud();
      s.status('Dengarkan…');
      pola.forEach(function (n) {
        s.later(function () { nyalakan(n.alat); }, 350 + n.t);
      });
      s.later(function () {
        fase = 'sahut';
        dengar.disabled = false;
        dengar.textContent = 'Dengarkan lagi';
        gambarNotasi(!s.easy); hud();
        s.status('Giliranmu menyahut — ' + pola.length + ' ketukan, dengan diamnya sekalian.');
      }, 350 + pola[pola.length - 1].t + 520);
    }
    dengar.addEventListener('click', function () {
      putarPanggilan(fase === 'sahut');
    });

    function tekan(k) {
      if (fase !== 'sahut') return;
      nyalakan(k);
      jawaban.push({ alat: k, t: performance.now() });
      gambarNotasi(!s.easy);
      if (jawaban.length < pola.length) {
        s.status('Ketukan ' + jawaban.length + ' dari ' + pola.length + '.');
        return;
      }
      fase = 'nilai'; hud();
      /* urutan */
      var benar = 0;
      pola.forEach(function (n, i) {
        if (jawaban[i].alat === n.alat) { benar++; kombo++; komboMaks = Math.max(komboMaks, kombo); }
        else kombo = 0;
      });
      var poinUrutan = 62 * benar / pola.length;
      /* jarak antar-ketukan: dibandingkan satu per satu, longgar di Mode Mudah */
      var poinJeda = 0, jumlahJeda = Math.max(1, pola.length - 1);
      for (var i = 1; i < pola.length; i++) {
        var harap = pola[i].t - pola[i - 1].t;
        var dapat = jawaban[i].t - jawaban[i - 1].t;
        var meleset = Math.abs(dapat - harap) / Math.max(1, harap);
        poinJeda += clamp(1 - meleset * (s.easy ? .8 : 1.15), 0, 1);
      }
      poinJeda = 38 * poinJeda / jumlahJeda;
      var poin = clamp(poinUrutan + poinJeda - dengarUlang * 3, 0, 100);
      dengarUlang = 0;
      poinTotal += poin; ronde++;
      gambarNotasi(false); hud();
      s.status(benar === pola.length && poinJeda > 30
        ? 'Sahutannya mendarat persis di tempatnya, diamnya pun ikut.'
        : benar === pola.length
          ? 'Alatnya semua benar; jaraknya masih ada yang terburu-buru.'
          : 'Ada ' + (pola.length - benar) + ' alat yang tertukar. Pemain musiknya tersenyum dan mengangkat pemukul lagi.',
        poin >= 70 ? 'bagus' : '');
      if (poin >= 70) s.sfx('benar');
      s.later(function () {
        if (ronde >= RONDE) {
          var nilai = poinTotal / RONDE;
          s.hasil(nilai, komboMaks, nilai >= 85
            ? 'Panggilan terakhir ditutup gong dan sahutannya datang tepat sesudahnya. Pemain musiknya mengangguk ke Kak Lia: anak ini mendengarkan, katanya, bukan sekadar menghitung.'
            : nilai >= 60
              ? 'Sahutannya dikenali dari ujung sanggar. Yang masih dilatih tinggal keberanian untuk diam selama polanya diam.'
              : 'Beberapa sahutan datang terlalu cepat, seperti takut ketinggalan. Di sanggar tidak ada yang ketinggalan — polanya akan dipanggil lagi.');
          return;
        }
        buatPola(); fase = 'siap'; jawaban = [];
        dengar.textContent = 'Dengarkan panggilan';
        gambarNotasi(!s.easy); hud();
        s.status('Panggilan berikutnya lebih panjang. Siap?');
      }, 1500);
    }

    s.keys(function (e) {
      var k = ALAT.findIndex(function (a) { return a.kunci === e.key.toLowerCase(); });
      if (k >= 0 && !e.repeat) { e.preventDefault(); tekan(k); }
    });
    buatPola();
    gambarNotasi(!s.easy); hud();
    s.status('Pemain musiknya mengangkat pemukul. Tekan tombolnya bila kamu siap mendengarkan.');
  };

  /* ================= 3. MANAJEMEN PERTUNJUKAN — kru dan tenggat =================
   * Penjadwalan sungguhan: pekerjaan punya lama, tenggat, bidang, dan
   * ketergantungan; orang punya bidang cepatnya; jam berjalan terus dan dua
   * kejutan masuk di tengah. Yang dinilai kesiapan saat tirai dibuka. */
  GAMES['manajemen-pertunjukan'] = function (s) {
    var totalMenit = s.easy ? 44 : [40, 36, 33][s.diff - 1];
    var msPerMenit = s.easy ? 850 : 720;
    var ORANG = [
      { id: 'mikayla', nama: 'Mikayla', bidang: 'kelompok', ket: 'cepat menenangkan kelompok' },
      { id: 'rani', nama: 'Rani', bidang: 'kostum', ket: 'cepat soal kostum' },
      { id: 'salsa', nama: 'Salsa', bidang: 'panggung', ket: 'cepat di panggung' },
      { id: 'kaklia', nama: 'Kak Lia', bidang: 'musik', ket: 'cepat soal musik' }
    ].slice(0, s.easy ? 4 : 3 + (s.diff === 1 ? 1 : 0));
    /* Kak Lia selalu ada; yang berkurang di tingkat sulit adalah satu tangan */
    if (!ORANG.some(function (o) { return o.id === 'kaklia'; })) ORANG[2] = { id: 'kaklia', nama: 'Kak Lia', bidang: 'musik', ket: 'cepat soal musik' };

    var DASAR = [
      { id: 'alas', nama: 'Pasang alas lantai', bidang: 'panggung', lama: 6, tenggat: 16, penting: 3 },
      { id: 'musik', nama: 'Cek pengeras dan lagu', bidang: 'musik', lama: 5, tenggat: 14, penting: 3 },
      { id: 'kostum', nama: 'Gantung kostum per nama', bidang: 'kostum', lama: 6, tenggat: 18, penting: 2 },
      { id: 'air', nama: 'Air minum dan bekal', bidang: 'kelompok', lama: 4, tenggat: 24, penting: 2 },
      { id: 'penanda', nama: 'Penanda posisi di lantai', bidang: 'panggung', lama: 5, tenggat: 26, penting: 2, butuh: ['alas'] },
      { id: 'sanggul', nama: 'Sanggul dan kembang goyang', bidang: 'kostum', lama: 7, tenggat: 30, penting: 3, butuh: ['kostum'] },
      { id: 'gladi', nama: 'Gladi cahaya satu lagu', bidang: 'musik', lama: 6, tenggat: 32, penting: 3, butuh: ['musik', 'penanda'] },
      { id: 'pemanasan', nama: 'Pemanasan kelompok', bidang: 'kelompok', lama: 6, tenggat: 34, penting: 3, butuh: ['air'] },
      { id: 'foto', nama: 'Foto bersama sebelum tampil', bidang: 'kelompok', lama: 3, tenggat: 38, penting: 1, butuh: ['sanggul'] },
      { id: 'pintu', nama: 'Buka pintu penonton', bidang: 'panggung', lama: 3, tenggat: 40, penting: 2, butuh: ['gladi'] }
    ];
    var KEJUTAN = [
      { menit: 9, tugas: { id: 'kabel', nama: 'Kabel pengeras longgar', bidang: 'musik', lama: 4, tenggat: 22, penting: 3 },
        kabar: 'Pengerasnya berdengung. Kabelnya longgar di belakang tirai.' },
      { menit: 18, tugas: { id: 'selendang', nama: 'Selendang tertinggal di tas', bidang: 'kostum', lama: 4, tenggat: 32, penting: 2 },
        kabar: 'Satu selendang masih di tas di ruang ganti sebelah.' }
    ];
    var tugas = DASAR.slice(0, s.easy ? 8 : [8, 9, 10][s.diff - 1]).map(function (t) {
      return Object.assign({}, t, { maju: 0, oleh: null, beres: false, tepat: false });
    });
    var orang = ORANG.map(function (o) { return Object.assign({}, o, { tugas: null }); });
    var menit = 0, pilihOrang = 0, kombo = 0, komboMaks = 0, selesai = false, kejutanMasuk = 0;

    s.kerangka([['skor', 'Kesiapan'], ['kombo', 'Kombo tepat waktu', 'emas'], ['jam', 'Menuju tirai']]);
    var bilahJam = el('div', 'v4a-jam'); bilahJam.appendChild(el('i'));
    s.body.appendChild(bilahJam);
    var barisOrang = el('div', 'v4a-orang');
    s.body.appendChild(barisOrang);
    var orangEl = orang.map(function (o, k) {
      var b = tombol('v4a-orang-kartu', '', o.nama + ', ' + o.ket);
      b.dataset.orang = o.id;
      b.appendChild(el('span', 'v4a-wajah', o.nama.slice(0, 1)));
      b.appendChild(el('strong', null, o.nama));
      b.appendChild(el('span', 'v4a-orang-ket', o.ket));
      b.appendChild(el('span', 'v4a-orang-status', 'bebas'));
      b.addEventListener('click', function () { pilihOrang = k; s.sfx('klik'); gambar(); });
      barisOrang.appendChild(b);
      return b;
    });
    var daftarEl = el('div', 'v4a-tugas');
    var tugasEl = {};
    s.body.appendChild(daftarEl);
    var baris = el('div', 'v4a-baris');
    var tirai = tombol('v4a-btn primary', 'Buka tirai sekarang');
    baris.appendChild(tirai);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'v4a-kecil',
      'Orang yang bekerja di bidangnya selesai hampir separuh lebih cepat. Pekerjaan yang ' +
      'terkunci menunggu pekerjaan lain. Menugaskan ulang orang yang sedang bekerja memindahkan ' +
      'dia — kemajuan pekerjaan lamanya tidak hilang. Pemanasan dan air minum bukan hiasan daftar.'));

    function tugasById(id) { return tugas.find(function (t) { return t.id === id; }); }
    function terkunci(t) {
      return (t.butuh || []).some(function (id) { var b = tugasById(id); return b && !b.beres; });
    }
    function kesiapan() {
      var total = tugas.reduce(function (a, t) { return a + t.penting; }, 0) || 1;
      var dapat = tugas.reduce(function (a, t) {
        return a + (t.beres ? t.penting * (t.tepat ? 1 : .72) : t.penting * .25 * t.maju / t.lama);
      }, 0);
      return clamp(100 * dapat / total, 0, 100);
    }

    function gambar() {
      bilahJam.firstChild.style.width = clamp(100 * menit / totalMenit, 0, 100) + '%';
      bilahJam.className = 'v4a-jam' + (totalMenit - menit <= 6 ? ' mepet' : '');
      orangEl.forEach(function (b, k) {
        var o = orang[k];
        b.className = 'v4a-orang-kartu' + (k === pilihOrang ? ' pilih' : '') + (o.tugas ? ' sibuk' : '');
        b.children[3].textContent = o.tugas ? tugasById(o.tugas).nama : 'bebas';
      });
      /* elemen tugas persisten: jam berdetak tiap 200 ms, fokus keyboard
         dan klik yang sedang berjalan tidak boleh hilang karenanya */
      tugas.forEach(function (t) {
        var kunci = terkunci(t);
        var r = tugasEl[t.id];
        if (!r) {
          var b = tombol('v4a-tugas-kartu', '', t.nama);
          b.dataset.tugas = t.id;
          var kepala = el('span', 'v4a-tugas-kepala');
          kepala.appendChild(el('strong', null, t.nama));
          kepala.appendChild(el('span', 'v4a-tugas-bidang ' + t.bidang, t.bidang));
          b.appendChild(kepala);
          var meter = el('span', 'v4a-meter');
          var isiMeter = el('i'); meter.appendChild(isiMeter);
          b.appendChild(meter);
          var ket = el('span', 'v4a-tugas-ket', '');
          b.appendChild(ket);
          b.addEventListener('click', function () { tugaskan(t); });
          daftarEl.appendChild(b);
          r = tugasEl[t.id] = { b: b, isi: isiMeter, ket: ket };
        }
        r.b.className = 'v4a-tugas-kartu' + (t.beres ? ' beres' : kunci ? ' terkunci' : t.oleh ? ' jalan' : '');
        r.b.setAttribute('aria-label', t.nama + (t.beres ? ', selesai' : kunci ? ', menunggu pekerjaan lain' : ', ' + t.lama + ' menit'));
        r.isi.style.width = clamp(100 * t.maju / t.lama, 0, 100) + '%';
        r.ket.textContent = t.beres
          ? (t.tepat ? 'selesai tepat waktu' : 'selesai, agak mepet')
          : kunci ? 'menunggu: ' + t.butuh.map(function (id) { return tugasById(id).nama.toLowerCase(); }).join(', ')
          : (t.oleh ? orang.find(function (o) { return o.id === t.oleh; }).nama + ' \u00b7 ' : '') +
            Math.ceil(t.lama - t.maju) + ' menit lagi \u00b7 tenggat menit ' + t.tenggat +
            (menit > t.tenggat ? ' (lewat)' : '');
        r.b.disabled = t.beres || kunci || selesai;
      });
      s.chip('skor', Math.round(kesiapan()) + '%');
      s.chip('kombo', String(kombo));
      s.chip('jam', Math.max(0, totalMenit - Math.floor(menit)) + ' menit');
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v4a-chip ' + (kombo >= 3 ? 'kombo-panas' : 'emas');
    }

    function tugaskan(t) {
      if (selesai || t.beres || terkunci(t)) return;
      var o = orang[pilihOrang];
      if (o.tugas) { var lama = tugasById(o.tugas); if (lama) lama.oleh = null; }
      if (t.oleh && t.oleh !== o.id) {
        var lain = orang.find(function (x) { return x.id === t.oleh; });
        if (lain) lain.tugas = null;
      }
      o.tugas = t.id; t.oleh = o.id;
      s.sfx('klik');
      s.status(o.nama + ' mengerjakan ' + t.nama.toLowerCase() +
        (o.bidang === t.bidang ? ' — bidangnya sendiri, akan cepat.' : '.'));
      /* lompat ke orang bebas berikutnya supaya menugaskan terasa mengalir */
      var bebas = orang.findIndex(function (x) { return !x.tugas; });
      if (bebas >= 0) pilihOrang = bebas;
      gambar();
    }

    function tamat(dibukaSendiri) {
      if (selesai) return;
      selesai = true;
      var nilai = kesiapan();
      var belum = tugas.filter(function (t) { return !t.beres; });
      s.hasil(nilai, komboMaks, belum.length === 0
        ? 'Tirai dibuka dan tidak ada satu pun yang berlari di belakangnya. Kak Lia sempat duduk sebentar — itu hadiah paling langka di malam pertunjukan.'
        : nilai >= 70
          ? 'Tirai dibuka dengan ' + belum.map(function (t) { return t.nama.toLowerCase(); }).join(' dan ') +
            ' masih tertinggal, tetapi penarinya siap, musiknya bunyi, dan penonton tidak tahu apa-apa.'
          : 'Di belakang tirai masih ada yang berlari ketika musik mulai. Pertunjukannya tetap jalan — selalu jalan — tetapi daftar berikutnya akan ditulis lebih awal.');
    }
    tirai.addEventListener('click', function () { tamat(true); });

    var tLalu = performance.now();
    s.every(function () {
      if (selesai) return;
      var now = performance.now();
      var dMenit = Math.min(400, now - tLalu) / msPerMenit;
      tLalu = now; menit += dMenit;
      while (kejutanMasuk < KEJUTAN.length && menit >= KEJUTAN[kejutanMasuk].menit &&
             (s.easy ? kejutanMasuk < 1 : true)) {
        var k = KEJUTAN[kejutanMasuk++];
        tugas.push(Object.assign({}, k.tugas, { maju: 0, oleh: null, beres: false, tepat: false }));
        s.status(k.kabar, 'kurang'); s.sfx('klik');
      }
      orang.forEach(function (o) {
        if (!o.tugas) return;
        var t = tugasById(o.tugas);
        if (!t || t.beres) { o.tugas = null; return; }
        t.maju += dMenit * (o.bidang === t.bidang ? 1.55 : 1);
        if (t.maju >= t.lama) {
          t.maju = t.lama; t.beres = true; t.tepat = menit <= t.tenggat; t.oleh = null; o.tugas = null;
          if (t.tepat) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
          else kombo = 0;
          s.status(t.nama + ' selesai' + (t.tepat ? ' tepat waktu.' : ', mepet tetapi selesai.'),
            t.tepat ? 'bagus' : '');
          pilihOrang = orang.indexOf(o);
        }
      });
      gambar();
      if (tugas.every(function (t) { return t.beres; }) && menit >= 20) tamat(false);
      else if (menit >= totalMenit) tamat(false);
    }, 200);

    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= orang.length) { pilihOrang = n - 1; gambar(); }
    });
    gambar();
    s.status('Jamnya sudah jalan. Siapa mengerjakan apa lebih dulu?');
  };

  /* ================= 4. ANTREAN KANTIN — merakit pesanan =================
   * Bukan memilih satu jawaban: antrean datang terus dengan kesabaran yang
   * berkurang, pesanan adalah gabungan barang, stok rak terbatas dan harus
   * diisi ulang dengan jeda, dan nampan hanya memuat empat. */
  GAMES['antrean-kantin'] = function (s) {
    var MAKANAN = [
      { id: 'nasi', nama: 'Nasi', warna: '#e8d9a8', jenis: 'piring' },
      { id: 'telur', nama: 'Telur', warna: '#e0a11c', jenis: 'telur' },
      { id: 'sayur', nama: 'Sayur', warna: '#2d7a63', jenis: 'mangkuk' },
      { id: 'buah', nama: 'Buah', warna: '#c45236', jenis: 'buah' },
      { id: 'roti', nama: 'Roti', warna: '#c98a3e', jenis: 'roti' },
      { id: 'air', nama: 'Air', warna: '#3d6e8a', jenis: 'botol' }
    ];
    var NAMA = ['Dina', 'Citra', 'Bila', 'Tia', 'Sekar', 'Rani', 'Salsa', 'Nia', 'Putri', 'Ayu', 'Wulan', 'Intan'];
    var durasi = s.easy ? 75 : 70;                        /* detik giliran */
    var sabarAwal = s.easy ? 42 : [38, 32, 27][s.diff - 1];
    var datangTiap = s.easy ? 9 : [8, 7, 6][s.diff - 1];
    var maksPesanan = s.easy ? 2 : [2, 3, 3][s.diff - 1];
    var sasar = s.easy ? 6 : [7, 8, 9][s.diff - 1];
    var stok = {}, nampan = [], antre = [], nomor = 0, namaKe = 0;
    var jalan = 0, datangBerikut = datangTiap, isiUlangSiap = 0;
    var dilayani = 0, pergi = 0, poinSabar = 0, kombo = 0, komboMaks = 0, selesai = false;
    MAKANAN.forEach(function (m) { stok[m.id] = s.easy ? 6 : 5; });

    s.kerangka([['skor', 'Dilayani'], ['kombo', 'Kombo', 'emas'], ['waktu', 'Istirahat']]);
    var barisAntre = el('div', 'v4a-antre');
    s.body.appendChild(barisAntre);
    var nampanEl = el('div', 'v4a-nampan');
    nampanEl.setAttribute('aria-label', 'Nampan');
    s.body.appendChild(nampanEl);
    var rak = el('div', 'v4a-rak');
    s.body.appendChild(rak);
    var makananEl = {};
    MAKANAN.forEach(function (m, k) {
      var b = tombol('v4a-makanan', '', m.nama + ' (tombol ' + (k + 1) + ')');
      b.dataset.makanan = m.id;
      var c = document.createElement('canvas'); c.width = 64; c.height = 48;
      c.setAttribute('aria-hidden', 'true');
      gambarMakanan(c.getContext('2d'), m);
      b.appendChild(c);
      b.appendChild(el('strong', null, m.nama));
      b.appendChild(el('span', 'v4a-stok', ''));
      b.addEventListener('click', function () { ambil(m.id); });
      rak.appendChild(b); makananEl[m.id] = b;
    });
    var baris = el('div', 'v4a-baris');
    var kosongkan = tombol('v4a-btn ghost', 'Kembalikan nampan');
    var isiUlang = tombol('v4a-btn', 'Isi ulang rak');
    var tutup = tombol('v4a-btn primary', 'Akhiri giliran');
    baris.appendChild(kosongkan); baris.appendChild(isiUlang); baris.appendChild(tutup);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'v4a-kecil',
      'Nampan harus persis seperti pesanan orangnya — tidak kurang, tidak lebih. Isi ulang rak ' +
      'menambah dua dari tiap makanan, lalu harus menunggu sebentar. Yang kesabarannya habis ' +
      'akan pergi ke warung sebelah, tanpa marah.'));

    function gambarMakanan(ctx, m) {
      if (m.jenis === 'piring') {
        ctx.fillStyle = '#dfe6ea'; ctx.beginPath(); ctx.ellipse(32, 38, 27, 7, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff6e1'; ctx.beginPath(); ctx.ellipse(32, 30, 20, 13, 0, Math.PI, 0); ctx.fill();
        for (var i = 0; i < 14; i++) px(ctx, 17 + (i * 7) % 30, 20 + (i * 5) % 12, 4, 2, '#e0cf9e');
      } else if (m.jenis === 'telur') {
        ctx.fillStyle = '#dfe6ea'; ctx.beginPath(); ctx.ellipse(32, 38, 26, 7, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.ellipse(32, 30, 19, 11, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#e0a11c'; ctx.beginPath(); ctx.arc(32, 29, 8, 0, 7); ctx.fill();
        px(ctx, 28, 24, 4, 3, '#f3c96b');
      } else if (m.jenis === 'mangkuk') {
        px(ctx, 10, 24, 44, 6, '#2c5468');
        ctx.fillStyle = '#3d6e8a'; ctx.beginPath(); ctx.ellipse(32, 28, 22, 15, 0, 0, Math.PI); ctx.fill();
        [18, 28, 38, 46].forEach(function (x, k) {
          ctx.fillStyle = k % 2 ? '#2d7a63' : '#57a06b';
          ctx.beginPath(); ctx.ellipse(x, 20 - (k % 2) * 4, 8, 5, k * .6, 0, 7); ctx.fill();
        });
        px(ctx, 28, 14, 6, 6, '#c45236');
      } else if (m.jenis === 'buah') {
        ctx.fillStyle = '#c45236'; ctx.beginPath(); ctx.arc(26, 30, 14, 0, 7); ctx.fill();
        ctx.fillStyle = '#e0a11c'; ctx.beginPath(); ctx.arc(42, 33, 11, 0, 7); ctx.fill();
        px(ctx, 25, 10, 3, 8, C.kayuTua);
        ctx.fillStyle = '#2d7a63'; ctx.beginPath(); ctx.ellipse(34, 12, 8, 4, -.4, 0, 7); ctx.fill();
        px(ctx, 19, 22, 5, 7, 'rgba(255,246,225,.7)');
      } else if (m.jenis === 'roti') {
        ctx.fillStyle = '#c98a3e'; ctx.beginPath(); ctx.ellipse(32, 30, 25, 15, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#e3b36a'; ctx.beginPath(); ctx.ellipse(32, 26, 22, 11, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = '#a96f2a'; ctx.lineWidth = 3;
        [20, 32, 44].forEach(function (x) {
          ctx.beginPath(); ctx.moveTo(x - 4, 20); ctx.lineTo(x + 3, 30); ctx.stroke();
        });
      } else {
        px(ctx, 26, 14, 13, 30, '#9fc4d4'); px(ctx, 26, 22, 13, 22, '#3d6e8a');
        px(ctx, 29, 6, 7, 8, C.marun); px(ctx, 26, 28, 13, 7, '#fff3d6');
        px(ctx, 29, 16, 3, 26, 'rgba(255,255,255,.55)');
      }
    }

    function temanBaru() {
      var jumlah = 1 + Math.floor(Math.random() * maksPesanan);
      if (s.diff >= 2 && !s.easy) jumlah = Math.max(2, jumlah);
      var pesanan = [];
      var pilihan = MAKANAN.slice();
      for (var i = 0; i < jumlah; i++) {
        var k = Math.floor(Math.random() * pilihan.length);
        pesanan.push(pilihan.splice(k, 1)[0].id);
      }
      var t = { no: ++nomor, nama: NAMA[namaKe++ % NAMA.length], pesanan: pesanan,
                sabar: sabarAwal * (0.85 + Math.random() * .35), el: null };
      t.sabarPenuh = t.sabar;
      var b = tombol('v4a-teman', '', t.nama + ' memesan ' +
        pesanan.map(function (id) { return MAKANAN.find(function (m) { return m.id === id; }).nama; }).join(', '));
      b.dataset.teman = t.no;
      b.dataset.pesanan = pesanan.join(',');
      b.appendChild(el('span', 'v4a-wajah', t.nama.slice(0, 1)));
      b.appendChild(el('strong', null, t.nama));
      var daftar = el('span', 'v4a-pesanan');
      pesanan.forEach(function (id) {
        var m = MAKANAN.find(function (x) { return x.id === id; });
        var chip = el('span', 'v4a-pesanan-chip', m.nama);
        chip.style.setProperty('--warna-makanan', m.warna);
        chip.dataset.makanan = id;
        daftar.appendChild(chip);
      });
      b.appendChild(daftar);
      var meter = el('span', 'v4a-meter sabar'); meter.appendChild(el('i'));
      b.appendChild(meter);
      b.addEventListener('click', function () { serahkan(t); });
      t.el = b; t.meter = meter.firstChild; t.chips = daftar;
      antre.push(t); barisAntre.appendChild(b);
      return t;
    }

    function gambar() {
      antre.forEach(function (t) {
        t.meter.style.width = clamp(100 * t.sabar / t.sabarPenuh, 0, 100) + '%';
        t.meter.className = t.sabar / t.sabarPenuh < .25 ? 'bahaya' : t.sabar / t.sabarPenuh < .5 ? 'waspada' : '';
        var pas = sama(nampan, t.pesanan);
        t.el.classList.toggle('pas', pas && nampan.length > 0);
        Array.prototype.forEach.call(t.chips.children, function (chip) {
          chip.classList.toggle('ada', nampan.indexOf(chip.dataset.makanan) >= 0);
        });
      });
      nampanEl.innerHTML = '';
      nampanEl.appendChild(el('span', 'v4a-nampan-label', 'Nampan'));
      if (!nampan.length) nampanEl.appendChild(el('span', 'v4a-kecil', 'kosong — pilih makanan di rak'));
      nampan.forEach(function (id) {
        var m = MAKANAN.find(function (x) { return x.id === id; });
        var chip = el('span', 'v4a-pesanan-chip ada', m.nama);
        chip.style.setProperty('--warna-makanan', m.warna);
        nampanEl.appendChild(chip);
      });
      MAKANAN.forEach(function (m) {
        makananEl[m.id].children[2].textContent = 'stok ' + stok[m.id];
        makananEl[m.id].disabled = stok[m.id] <= 0 || nampan.length >= 4 || selesai;
        makananEl[m.id].classList.toggle('habis', stok[m.id] <= 0);
      });
      isiUlang.disabled = jalan < isiUlangSiap || selesai;
      isiUlang.textContent = jalan < isiUlangSiap
        ? 'Isi ulang rak (' + Math.ceil(isiUlangSiap - jalan) + ' dtk)' : 'Isi ulang rak';
      s.chip('skor', dilayani + '/' + sasar);
      s.chip('kombo', String(kombo));
      s.chip('waktu', Math.max(0, Math.ceil(durasi - jalan)) + ' dtk');
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v4a-chip ' + (kombo >= 3 ? 'kombo-panas' : 'emas');
    }
    function sama(a, b) {
      if (a.length !== b.length) return false;
      var x = a.slice().sort(), y = b.slice().sort();
      return x.every(function (v, i) { return v === y[i]; });
    }
    function ambil(id) {
      if (selesai || stok[id] <= 0 || nampan.length >= 4) return;
      if (nampan.indexOf(id) >= 0) { s.status('Sudah ada di nampan. Satu orang satu porsi tiap makanan.'); return; }
      stok[id]--; nampan.push(id); s.sfx('klik');
      var pas = antre.find(function (t) { return sama(nampan, t.pesanan); });
      s.status(pas ? 'Nampannya persis pesanan ' + pas.nama + '.' : 'Nampan: ' + nampan.length + ' isi.');
      gambar();
    }
    function serahkan(t) {
      if (selesai || antre.indexOf(t) < 0) return;
      if (!sama(nampan, t.pesanan)) {
        kombo = 0; s.sfx('klik');
        s.status(nampan.length
          ? t.nama + ' menggeleng sopan — itu bukan pesanannya.'
          : t.nama + ' memesan ' + t.pesanan.length + ' macam. Isi nampannya dulu.', 'kurang');
        gambar(); return;
      }
      dilayani++; kombo++; komboMaks = Math.max(komboMaks, kombo);
      poinSabar += t.sabar / t.sabarPenuh;
      nampan = [];
      antre.splice(antre.indexOf(t), 1); t.el.remove();
      s.sfx('benar');
      s.status(t.nama + ' membawa nampannya ke meja sambil bilang terima kasih.', 'bagus');
      if (antre.length < 2 && jalan < durasi - 6) temanBaru();
      gambar();
    }
    kosongkan.addEventListener('click', function () {
      nampan.forEach(function (id) { stok[id]++; });
      nampan = []; s.sfx('klik'); s.status('Nampannya dikembalikan ke rak. Mulai lagi.'); gambar();
    });
    isiUlang.addEventListener('click', function () {
      if (jalan < isiUlangSiap || selesai) return;
      MAKANAN.forEach(function (m) { stok[m.id] += 2; });
      isiUlangSiap = jalan + (s.easy ? 8 : 11);
      s.sfx('pilihan'); s.status('Ibu kantin mengeluarkan nampan baru dari dapur.'); gambar();
    });
    function tamat() {
      if (selesai) return;
      selesai = true;
      var nilai = clamp(78 * Math.min(1, dilayani / sasar) +
        (dilayani ? 16 * poinSabar / dilayani : 0) + Math.min(6, komboMaks) - pergi * 3, 0, 100);
      s.hasil(nilai, komboMaks, dilayani >= sasar
        ? 'Antreannya habis sebelum bel berbunyi. Ibu kantin menyisihkan satu roti untuk Mikayla — upah resmi, katanya.'
        : dilayani >= Math.ceil(sasar / 2)
          ? 'Sebagian besar kebagian sebelum bel. Yang belum, dititipi pesan untuk istirahat berikutnya.'
          : 'Bel berbunyi dan antreannya bubar dengan tertib. Mengingat pesanan banyak orang sekaligus ternyata pekerjaan yang sesungguhnya.');
    }
    tutup.addEventListener('click', tamat);

    var tLalu = performance.now();
    s.every(function () {
      if (selesai) return;
      var now = performance.now(), dt = Math.min(400, now - tLalu) / 1000;
      tLalu = now; jalan += dt;
      if (jalan >= datangBerikut && jalan < durasi - 5) {
        datangBerikut = jalan + datangTiap * (0.8 + Math.random() * .5);
        if (antre.length < 5) temanBaru();
      }
      antre.slice().forEach(function (t) {
        t.sabar -= dt;
        if (t.sabar <= 0) {
          antre.splice(antre.indexOf(t), 1); t.el.remove();
          pergi++; kombo = 0;
          s.status(t.nama + ' pergi ke warung sebelah. Besok dicoba lagi.');
        }
      });
      gambar();
      if (jalan >= durasi) tamat();
    }, 250);

    s.keys(function (e) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= MAKANAN.length) ambil(MAKANAN[n - 1].id);
    });
    temanBaru(); temanBaru(); temanBaru();
    gambar();
    s.status('Tiga teman sudah mengantre. Lihat pesanannya, rakit nampannya.');
  };

  /* ================= 5. RESEP BERTAHAP — satu masakan, lima pekerjaan =================
   * Berbeda dari menjaga tungku: di sini satu panci dikerjakan berurutan dan
   * tiap tahap pekerjaan fisiknya lain — menahan tuangan, memotong pada
   * tanda, memasukkan bahan pada jendelanya, mengaduk melingkar sungguhan,
   * lalu membumbui hanya dengan umpan balik cicipan. */
  GAMES['resep-bertahap'] = function (s) {
    var TAHAP = ['Menakar air', 'Memotong sayur', 'Bahan masuk bertahap', 'Mengaduk melingkar', 'Membumbui'];
    var nilaiTahap = [], tahapKe = 0, kombo = 0, komboMaks = 0;
    var timerTahap = [], kunciTahap = null;

    s.kerangka([['skor', 'Nilai sementara'], ['kombo', 'Tahap rapi beruntun', 'emas'], ['tahap', 'Tahap']]);
    var jejak = el('ol', 'v4a-tahap-jejak');
    s.body.appendChild(jejak);
    var panggung = el('div', 'v4a-tahap');
    s.body.appendChild(panggung);

    function tiap(fn, ms) { var id = s.every(fn, ms); timerTahap.push(id); return id; }
    function hud() {
      jejak.innerHTML = '';
      TAHAP.forEach(function (nama, k) {
        jejak.appendChild(el('li',
          k < tahapKe ? 'beres' : k === tahapKe ? 'kini' : '',
          nama + (nilaiTahap[k] != null ? ' · ' + Math.round(nilaiTahap[k]) : '')));
      });
      s.chip('skor', nilaiTahap.length
        ? String(Math.round(nilaiTahap.reduce(function (a, b) { return a + b; }, 0) / nilaiTahap.length)) : '—');
      s.chip('kombo', String(kombo));
      s.chip('tahap', Math.min(tahapKe + 1, 5) + '/5');
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v4a-chip ' + (kombo >= 3 ? 'kombo-panas' : 'emas');
    }
    function selesaiTahap(nilai, kabar) {
      timerTahap.forEach(function (id) { s.hentikan(id); }); timerTahap = [];
      kunciTahap = null;
      nilaiTahap[tahapKe] = clamp(nilai, 0, 100);
      if (nilai >= 75) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
      else kombo = 0;
      tahapKe++;
      if (tahapKe >= TAHAP.length) {
        var akhir = nilaiTahap.reduce(function (a, b) { return a + b; }, 0) / nilaiTahap.length;
        s.hasil(akhir, komboMaks, akhir >= 85
          ? 'Sayur asemnya segar dan jagungnya empuk. Chevyta mencicipi sekali, lalu mengambil mangkuk yang lebih besar untuk dirinya — pujian paling jujur di dapur ini.'
          : akhir >= 60
            ? 'Semangkuk sayur asem yang layak dibanggakan, dengan satu-dua potongan yang ukurannya berani berbeda. Ibu bilang resep keluarga memang dipelajari sambil makan hasilnya.'
            : 'Asamnya berani dan sayurnya tidak seragam, tetapi makan malam tetap lengkap dan tidak ada yang dibuang. Besok-besok tahapnya akan terasa lebih pendek.');
        return;
      }
      hud();
      s.status(kabar);
      MULAI[tahapKe]();
    }
    function tombolLanjut(teks, fn) {
      var b = tombol('v4a-btn primary', teks || 'Tahap berikutnya');
      b.addEventListener('click', fn);
      var baris = el('div', 'v4a-baris'); baris.appendChild(b);
      panggung.appendChild(baris);
      return b;
    }

    var MULAI = [
      /* ---- 1. menakar: tahan tuangan, lepas di pita ---- */
      function () {
        panggung.innerHTML = '';
        var pita = s.easy ? [54, 84] : [[58, 82], [62, 80], [65, 78]][s.diff - 1];
        var isi = 0, menuang = false, tumpah = 0;
        panggung.appendChild(el('p', 'v4a-instruksi',
          'Tahan tombolnya untuk menuang air ke panci, lepas saat permukaannya di pita hijau. ' +
          'Boleh ditambah sedikit-sedikit, tetapi air yang sudah masuk tidak bisa diambil lagi.'));
        var canvas = document.createElement('canvas');
        canvas.className = 'v4a-canvas kecil'; canvas.width = 480; canvas.height = 220;
        canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Panci dan gelas takar');
        panggung.appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var baris = el('div', 'v4a-baris');
        var tuang = tombol('v4a-btn hijau besar', 'Tahan untuk menuang');
        baris.appendChild(tuang); panggung.appendChild(baris);
        var lanjut = tombolLanjut('Airnya cukup', function () {
          var meleset = isi < pita[0] ? pita[0] - isi : isi > pita[1] ? isi - pita[1] : 0;
          selesaiTahap(100 - meleset * 2.4 - tumpah * 1.5,
            meleset === 0 ? 'Airnya pas di pita. Sekarang sayurnya.' : 'Ibu menyesuaikan apinya dengan air yang ada. Sekarang sayurnya.');
        });
        lanjut.disabled = true;
        function gambar() {
          px(ctx, 0, 0, 480, 220, '#f2dcb2'); px(ctx, 0, 188, 480, 32, C.kayuTua);
          /* panci */
          px(ctx, 150, 78, 190, 12, '#4a4a52'); px(ctx, 156, 90, 178, 94, '#5b5b66');
          px(ctx, 156, 90, 26, 94, '#7c7c8a');
          px(ctx, 128, 86, 24, 9, '#3c3c44'); px(ctx, 338, 86, 24, 9, '#3c3c44');
          var dasar = 180, tinggi = 92;
          px(ctx, 162, dasar - tinggi * isi / 100, 166, tinggi * isi / 100, '#5f93ad');
          px(ctx, 162, dasar - tinggi * isi / 100, 166, 4, '#9fc4d4');
          /* pita sasaran di sisi panci */
          px(ctx, 344, dasar - tinggi * pita[1] / 100, 16, tinggi * (pita[1] - pita[0]) / 100, 'rgba(45,122,99,.75)');
          px(ctx, 344, dasar - tinggi, 16, 3, C.marun);
          /* gelas takar miring di atas */
          ctx.save(); ctx.translate(238, 34); ctx.rotate(menuang ? .7 : .12);
          px(ctx, -34, -20, 68, 44, 'rgba(180,205,215,.85)');
          px(ctx, -34, 2, 68, 22, '#5f93ad'); px(ctx, -34, -20, 68, 5, '#8fb2c2');
          ctx.restore();
          if (menuang) {
            px(ctx, 258, 44, 7, Math.max(6, dasar - tinggi * isi / 100 - 44), 'rgba(95,147,173,.85)');
            for (var i = 0; i < 6; i++) px(ctx, 246 + (i * 9) % 34, dasar - tinggi * isi / 100 - 6 - (i % 3) * 4, 4, 4, '#9fc4d4');
          }
          ctx.fillStyle = C.tinta; ctx.font = 'bold 12px Verdana, sans-serif';
          ctx.fillText('pita air', 366, dasar - tinggi * (pita[0] + pita[1]) / 200 + 4);
          lanjut.disabled = isi <= 0;
        }
        var tLalu = performance.now();
        tiap(function () {
          var now = performance.now(), dt = Math.min(200, now - tLalu) / 1000; tLalu = now;
          if (menuang) {
            isi += dt * (s.easy ? 22 : 26 + s.diff * 5);
            if (isi > 100) { tumpah += isi - 100; isi = 100; s.status('Airnya meluber sedikit. Ibu sudah siap dengan lap.', 'kurang'); }
          }
          gambar();
        }, 40);
        function mulaiTuang(e) { if (e) e.preventDefault(); menuang = true; }
        function berhenti() { menuang = false; }
        s.on(tuang, 'pointerdown', mulaiTuang);
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { s.on(tuang, ev, berhenti); });
        kunciTahap = function (e, lepas) {
          if (e.code !== 'Space') return;
          e.preventDefault();
          if (lepas) berhenti(); else if (!e.repeat) mulaiTuang(null);
        };
        gambar();
        s.status('Gelas takarnya penuh. Tahan tombolnya, atau tahan Spasi.');
      },

      /* ---- 2. memotong: pisau bergerak, tanda berurutan ---- */
      function () {
        panggung.innerHTML = '';
        var TANDA = [92, 158, 232, 306, 382];
        var ke = 0, poin = [], t0 = performance.now(), xPisau = 60;
        var cepat = s.easy ? .55 : .7 + s.diff * .22;
        panggung.appendChild(el('p', 'v4a-instruksi',
          'Kacang panjang dan jagungnya sudah ditandai ibu. Tekan Potong saat pisau melewati ' +
          'tanda yang menyala — potongan yang seragam matangnya bersamaan. Jari selalu jauh dari mata pisau.'));
        var canvas = document.createElement('canvas');
        canvas.className = 'v4a-canvas kecil'; canvas.width = 480; canvas.height = 200;
        canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Talenan dengan sayur dan tanda potong');
        panggung.appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var baris = el('div', 'v4a-baris');
        var potong = tombol('v4a-btn hijau besar', 'Potong');
        baris.appendChild(potong); panggung.appendChild(baris);
        function gambar() {
          px(ctx, 0, 0, 480, 200, '#f2dcb2');
          px(ctx, 30, 92, 420, 76, '#c99a63'); px(ctx, 30, 92, 420, 8, '#a97c47');
          for (var i = 0; i < 9; i++) px(ctx, 40, 104 + i * 7, 400, 2, 'rgba(138,90,51,.35)');
          /* kacang panjang + jagung */
          [112, 126, 140].forEach(function (y, k) {
            px(ctx, 52, y, 376, 7, k % 2 ? '#2d7a63' : '#357a4a');
            for (var x = 70; x < 420; x += 34) px(ctx, x, y + 1, 5, 5, '#57a06b');
          });
          px(ctx, 196, 148, 92, 18, '#e0a11c');
          for (var j = 0; j < 12; j++) px(ctx, 200 + j * 8, 150 + (j % 2) * 7, 6, 6, '#f3c96b');
          TANDA.forEach(function (x, k) {
            if (k < ke) { px(ctx, x - 2, 104, 4, 58, '#8a5a33'); return; }
            ctx.strokeStyle = k === ke ? C.merah : 'rgba(163,59,42,.4)';
            ctx.lineWidth = k === ke ? 4 : 2.5; ctx.setLineDash([6, 5]);
            ctx.beginPath(); ctx.moveTo(x, 98); ctx.lineTo(x, 168); ctx.stroke(); ctx.setLineDash([]);
          });
          /* pisau */
          ctx.fillStyle = '#c9ccd6';
          ctx.beginPath(); ctx.moveTo(xPisau, 108); ctx.lineTo(xPisau + 58, 74);
          ctx.lineTo(xPisau + 62, 60); ctx.lineTo(xPisau + 8, 88); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 9; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(xPisau + 60, 66); ctx.lineTo(xPisau + 96, 44); ctx.stroke();
          px(ctx, xPisau - 1, 108, 3, 20, 'rgba(51,36,26,.5)');
        }
        tiap(function () {
          var t = (performance.now() - t0) / 1000;
          xPisau = 240 + Math.sin(t * cepat * Math.PI * 2 - Math.PI / 2) * 185;
          gambar();
        }, 30);
        function aksi() {
          if (ke >= TANDA.length) return;
          var meleset = Math.abs(xPisau - TANDA[ke]);
          poin.push(clamp(100 - meleset * (s.easy ? 1.1 : 1.6), 5, 100));
          ke++; s.sfx(meleset < 16 ? 'benar' : 'klik');
          s.status(meleset < 10 ? 'Persis di tanda.' : meleset < 28 ? 'Cukup seragam.' :
            'Potongan yang ini lebih berani ukurannya.', meleset < 28 ? 'bagus' : '');
          gambar();
          if (ke >= TANDA.length) {
            potong.disabled = true;
            s.later(function () {
              selesaiTahap(poin.reduce(function (a, b) { return a + b; }, 0) / poin.length,
                'Sayurnya terpotong. Airnya mulai berbunyi — bahan masuk satu-satu.');
            }, 650);
          }
        }
        potong.addEventListener('click', aksi);
        kunciTahap = function (e, lepas) {
          if (e.code === 'Space' && !lepas) { e.preventDefault(); if (!e.repeat) aksi(); }
        };
        gambar();
      },

      /* ---- 3. bahan masuk pada jendelanya ---- */
      function () {
        panggung.innerHTML = '';
        var LAMA = s.easy ? 18 : 15;
        var BAHAN = [
          { id: 'jagung', nama: 'Jagung', dari: 0, sampai: .22, ket: 'paling keras, masuk duluan' },
          { id: 'labu', nama: 'Labu siam', dari: .24, sampai: .46, ket: 'butuh waktu, tidak selama jagung' },
          { id: 'kacang', nama: 'Kacang panjang', dari: .48, sampai: .68, ket: 'supaya tetap hijau' },
          { id: 'daun', nama: 'Daun melinjo', dari: .7, sampai: .88, ket: 'terakhir, sebentar saja' }
        ];
        if (s.diff === 3 && !s.easy)
          BAHAN.splice(3, 0, { id: 'asam', nama: 'Asam jawa', dari: .58, sampai: .76, ket: 'sebelum daun' });
        var jalan = 0, masuk = {}, beres = false;
        panggung.appendChild(el('p', 'v4a-instruksi',
          'Pancinya mendidih dan waktunya jalan. Tiap bahan punya jendela hijau sendiri di ' +
          'linimasanya — masukkan saat penanda waktu berada di dalamnya.'));
        var daftar = el('div', 'v4a-jendela');
        panggung.appendChild(daftar);
        var barisEl = BAHAN.map(function (b) {
          var row = el('div', 'v4a-jendela-baris');
          var tombolBahan = tombol('v4a-btn', 'Masukkan ' + b.nama);
          tombolBahan.dataset.bahan = b.id;
          tombolBahan.addEventListener('click', function () { masukkan(b); });
          var jalur = el('div', 'v4a-jalur');
          var zona = el('span', 'v4a-zona');
          zona.style.left = b.dari * 100 + '%';
          zona.style.width = (b.sampai - b.dari) * 100 + '%';
          var kini = el('span', 'v4a-kini');
          var tanda = el('span', 'v4a-tanda-masuk');
          tanda.style.display = 'none';
          jalur.appendChild(zona); jalur.appendChild(tanda); jalur.appendChild(kini);
          row.appendChild(tombolBahan); row.appendChild(jalur);
          row.appendChild(el('span', 'v4a-kecil', b.ket));
          daftar.appendChild(row);
          return { b: b, tombol: tombolBahan, kini: kini, tanda: tanda };
        });
        var lanjut = tombolLanjut('Semua sudah masuk', tamat);
        lanjut.disabled = true;
        function masukkan(b) {
          if (masuk[b.id] != null || beres) return;
          masuk[b.id] = jalan / LAMA;
          var r = barisEl.find(function (x) { return x.b === b; });
          r.tombol.disabled = true;
          r.tanda.style.display = '';
          r.tanda.style.left = clamp(masuk[b.id] * 100, 0, 100) + '%';
          var pas = masuk[b.id] >= b.dari && masuk[b.id] <= b.sampai;
          s.sfx(pas ? 'benar' : 'klik');
          s.status(pas ? b.nama + ' masuk persis pada waktunya.'
            : masuk[b.id] < b.dari ? b.nama + ' masuk agak awal — akan lebih lunak.'
            : b.nama + ' masuk agak telat — masih akan matang.', pas ? 'bagus' : '');
          lanjut.disabled = Object.keys(masuk).length < BAHAN.length;
        }
        function tamat() {
          if (beres) return;
          beres = true;
          var poin = BAHAN.map(function (b) {
            var t = masuk[b.id];
            if (t == null) return 25;      /* ibu yang memasukkannya di akhir */
            var meleset = t < b.dari ? b.dari - t : t > b.sampai ? t - b.sampai : 0;
            return clamp(100 - meleset * 260, 15, 100);
          });
          selesaiTahap(poin.reduce(function (a, b) { return a + b; }, 0) / poin.length,
            'Semua bahan di panci. Sekarang diaduk pelan-pelan.');
        }
        var tLalu = performance.now();
        tiap(function () {
          var now = performance.now(); jalan += Math.min(300, now - tLalu) / 1000; tLalu = now;
          barisEl.forEach(function (r) { r.kini.style.left = clamp(100 * jalan / LAMA, 0, 100) + '%'; });
          if (jalan >= LAMA) tamat();
        }, 60);
        kunciTahap = function (e, lepas) {
          if (lepas) return;
          var n = parseInt(e.key, 10);
          if (n >= 1 && n <= BAHAN.length) masukkan(BAHAN[n - 1]);
        };
        s.status('Jagung duluan. Tombol 1-' + BAHAN.length + ' juga bisa.');
      },

      /* ---- 4. mengaduk melingkar sungguhan ---- */
      function () {
        panggung.innerHTML = '';
        var SASAR = s.easy ? 3 : 3 + s.diff;
        var putaran = 0, sudutTotal = 0, sudutLalu = null, cipratan = 0, menyeret = false;
        panggung.appendChild(el('p', 'v4a-instruksi',
          'Seret sendoknya melingkar di dalam panci, ' + SASAR + ' putaran penuh. ' +
          'Pelan saja — adukan yang terlalu kencang mencipratkan kuahnya.'));
        var canvas = document.createElement('canvas');
        canvas.className = 'v4a-canvas kecil v4a-seret'; canvas.width = 480; canvas.height = 260;
        canvas.tabIndex = 0;
        canvas.setAttribute('role', 'application');
        canvas.setAttribute('aria-label', 'Panci tampak atas. Seret melingkar untuk mengaduk, atau pakai tombol aduk.');
        panggung.appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var baris = el('div', 'v4a-baris');
        var adukTombol = tombol('v4a-btn', 'Aduk setengah putaran');
        baris.appendChild(adukTombol); panggung.appendChild(baris);
        var lanjut = tombolLanjut('Adukannya cukup', function () {
          selesaiTahap(clamp(100 * Math.min(1, putaran / SASAR) - cipratan * 4, 10, 100),
            'Kuahnya wangi. Tahap terakhir: bumbu, dan lidahmu yang menentukan.');
        });
        lanjut.disabled = true;
        var CX = 240, CY = 132, sendok = { x: CX + 82, y: CY };
        function gambar() {
          px(ctx, 0, 0, 480, 260, '#f2dcb2'); px(ctx, 0, 232, 480, 28, C.kayuTua);
          ctx.fillStyle = '#4a4a52'; ctx.beginPath(); ctx.arc(CX, CY, 116, 0, 7); ctx.fill();
          ctx.fillStyle = '#7c7c8a'; ctx.beginPath(); ctx.arc(CX, CY, 108, 0, 7); ctx.fill();
          ctx.fillStyle = '#b56a24'; ctx.beginPath(); ctx.arc(CX, CY, 100, 0, 7); ctx.fill();
          ctx.fillStyle = 'rgba(255,220,170,.35)';
          ctx.beginPath(); ctx.ellipse(CX - 34, CY - 44, 52, 18, -.5, 0, 7); ctx.fill();
          /* isi panci ikut berputar sebanyak adukanmu */
          for (var i = 0; i < 22; i++) {
            var a = i * 2.4 + sudutTotal, r = 18 + (i * 37) % 76;
            var x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r * .92;
            if (i % 4 === 0) px(ctx, x - 9, y - 6, 18, 12, '#e0a11c');           /* jagung */
            else if (i % 4 === 1) px(ctx, x - 12, y - 3, 24, 6, '#2d7a63');      /* kacang */
            else if (i % 4 === 2) px(ctx, x - 7, y - 7, 14, 14, '#a8c69a');      /* labu */
            else { ctx.fillStyle = '#357a4a'; ctx.beginPath(); ctx.ellipse(x, y, 9, 5, a, 0, 7); ctx.fill(); }
          }
          for (var c = 0; c < cipratan; c++)
            px(ctx, 90 + (c * 53) % 300, 236 + (c * 7) % 16, 7, 4, '#b56a24');
          /* sendok kayu */
          ctx.strokeStyle = C.kayu; ctx.lineWidth = 9; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(sendok.x, sendok.y);
          ctx.lineTo(sendok.x + (sendok.x - CX) * .55 + 26, sendok.y + (sendok.y - CY) * .55 - 34); ctx.stroke();
          ctx.fillStyle = '#a97c47';
          ctx.beginPath(); ctx.ellipse(sendok.x, sendok.y, 17, 12, Math.atan2(sendok.y - CY, sendok.x - CX), 0, 7); ctx.fill();
          ctx.fillStyle = C.tinta; ctx.font = 'bold 13px Verdana, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(putaran.toFixed(1) + ' / ' + SASAR + ' putaran' + (cipratan ? ' · cipratan ' + cipratan : ''), CX, 254);
          ctx.textAlign = 'left';
          lanjut.disabled = putaran < 1;
        }
        function tambahSudut(d) {
          sudutTotal += d;
          putaran += Math.abs(d) / (Math.PI * 2);
          gambar();
        }
        s.on(canvas, 'pointerdown', function (e) {
          menyeret = true; sudutLalu = null;
          try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
          e.preventDefault();
        });
        s.on(canvas, 'pointermove', function (e) {
          if (!menyeret) return;
          var p = posisiCanvas(canvas, e);
          sendok = { x: clamp(p.x, CX - 104, CX + 104), y: clamp(p.y, CY - 104, CY + 104) };
          if (jarak(p.x, p.y, CX, CY) > 34) {
            var sudut = Math.atan2(p.y - CY, p.x - CX);
            if (sudutLalu != null) {
              var d = sudut - sudutLalu;
              while (d > Math.PI) d -= Math.PI * 2;
              while (d < -Math.PI) d += Math.PI * 2;
              if (Math.abs(d) > .85) { cipratan++; s.status('Kuahnya menciprat. Pelan-pelan saja.', 'kurang'); }
              tambahSudut(clamp(d, -.9, .9));
            }
            sudutLalu = sudut;
          }
          gambar(); e.preventDefault();
        });
        ['pointerup', 'pointercancel'].forEach(function (ev) {
          s.on(canvas, ev, function () { menyeret = false; sudutLalu = null; });
        });
        adukTombol.addEventListener('click', function () {
          tambahSudut(Math.PI);
          sendok = { x: CX + Math.cos(sudutTotal) * 82, y: CY + Math.sin(sudutTotal) * 82 };
          s.sfx('klik'); gambar();
        });
        kunciTahap = function (e, lepas) {
          if (lepas) return;
          if (e.key.indexOf('Arrow') === 0) {
            e.preventDefault();
            tambahSudut(e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -.6 : .6);
            sendok = { x: CX + Math.cos(sudutTotal) * 82, y: CY + Math.sin(sudutTotal) * 82 };
            gambar();
          }
        };
        gambar();
        s.status('Seret melingkar di pancinya, atau pakai tombol panah.');
      },

      /* ---- 5. membumbui lewat cicipan ---- */
      function () {
        panggung.innerHTML = '';
        var RASA = [
          { id: 'asam', nama: 'Asam jawa', kurang: 'asamnya masih malu-malu', lebih: 'asamnya mendahului semuanya' },
          { id: 'garam', nama: 'Garam', kurang: 'hambar di belakang', lebih: 'garamnya terasa duluan' },
          { id: 'gula', nama: 'Gula merah', kurang: 'belum ada hangatnya', lebih: 'manisnya menutupi sayur' }
        ];
        var sasar = {}, kini = {}, cicip = s.easy ? 4 : 3;
        RASA.forEach(function (r) {
          sasar[r.id] = 2 + Math.floor(Math.random() * 3);   /* 2-4 dari 0-5 */
          kini[r.id] = 1;
        });
        panggung.appendChild(el('p', 'v4a-instruksi',
          'Ibu tidak pernah menakar bumbu dengan sendok yang sama dua kali. Atur ketiganya, ' +
          'cicipi, dengarkan apa kata lidahmu, lalu betulkan. Cicipannya ' + cicip + ' kali.'));
        var daftar = el('div', 'v4a-bumbu');
        panggung.appendChild(daftar);
        var umpan = el('p', 'v4a-card v4a-cicipan', 'Belum dicicipi.');
        var refs = {};
        RASA.forEach(function (r) {
          var row = el('div', 'v4a-bumbu-baris');
          row.appendChild(el('strong', null, r.nama));
          var kurang = tombol('v4a-btn', '−', 'Kurangi ' + r.nama);
          var titik = el('span', 'v4a-titik-rasa');
          for (var i = 0; i < 6; i++) titik.appendChild(el('i'));
          var tambah = tombol('v4a-btn', '+', 'Tambah ' + r.nama);
          tambah.dataset.bumbu = r.id;
          kurang.addEventListener('click', function () { kini[r.id] = clamp(kini[r.id] - 1, 0, 5); s.sfx('klik'); gambar(); });
          tambah.addEventListener('click', function () { kini[r.id] = clamp(kini[r.id] + 1, 0, 5); s.sfx('klik'); gambar(); });
          row.appendChild(kurang); row.appendChild(titik); row.appendChild(tambah);
          daftar.appendChild(row);
          refs[r.id] = titik;
        });
        panggung.appendChild(umpan);
        var baris = el('div', 'v4a-baris');
        var cicipBtn = tombol('v4a-btn hijau', 'Cicipi');
        var angkat = tombol('v4a-btn primary', 'Angkat dan sajikan');
        baris.appendChild(cicipBtn); baris.appendChild(angkat);
        panggung.appendChild(baris);
        function gambar() {
          RASA.forEach(function (r) {
            Array.prototype.forEach.call(refs[r.id].children, function (n, i) {
              n.className = i <= kini[r.id] ? 'nyala' : '';
            });
          });
          cicipBtn.disabled = cicip <= 0;
          cicipBtn.textContent = 'Cicipi (' + cicip + ' lagi)';
        }
        cicipBtn.addEventListener('click', function () {
          if (cicip <= 0) return;
          cicip--;
          var kata = RASA.map(function (r) {
            return kini[r.id] === sasar[r.id] ? r.nama.toLowerCase() + 'nya pas'
              : kini[r.id] < sasar[r.id] ? r.kurang : r.lebih;
          });
          umpan.textContent = 'Cicipan: ' + kata.join('; ') + '.';
          s.sfx(RASA.every(function (r) { return kini[r.id] === sasar[r.id]; }) ? 'benar' : 'klik');
          gambar();
        });
        angkat.addEventListener('click', function () {
          var poin = RASA.map(function (r) {
            return clamp(100 - Math.abs(kini[r.id] - sasar[r.id]) * (s.easy ? 26 : 34), 5, 100);
          });
          selesaiTahap(poin.reduce(function (a, b) { return a + b; }, 0) / poin.length, '');
        });
        gambar();
        s.status('Sendok cicipnya di tanganmu.');
      }
    ];

    s.keys(function (e) { if (kunciTahap) kunciTahap(e, false); });
    s.on(document, 'keyup', function (e) { if (kunciTahap) kunciTahap(e, true); });
    hud();
    MULAI[0]();
  };

  /* ================= 6. RIAS PANGGUNG — menyapu kuas =================
   * Melukis sungguhan di bagan wajah manekin: tiap langkah dinilai dari
   * cakupan daerahnya, sapuan yang tumpah keluar, ketipisan lapisan, dan
   * keseimbangan kiri-kanan. Rias ringan sesuai umur — terlalu tebal
   * mengurangi nilai sama seperti terlalu sedikit. */
  GAMES['rias-panggung'] = function (s) {
    var W = 480, H = 350, CX = 240, CY = 182;
    var LANGKAH = [
      { id: 'bedak', nama: 'Bedak tipis', warna: 'rgba(255,232,202,.26)', kuas: 30, ideal: .82,
        zona: [{ x: CX, y: CY + 14, rx: 84, ry: 94 }],
        ket: 'Sapu seluruh wajah tipis-tipis supaya lampu panggung tidak membuatnya pucat. Satu lapisan ringan saja.' },
      { id: 'pipi', nama: 'Warna pipi ringan', warna: 'rgba(216,120,104,.20)', kuas: 19, ideal: .7,
        zona: [{ x: CX - 52, y: CY + 34, rx: 34, ry: 20 }, { x: CX + 52, y: CY + 34, rx: 34, ry: 20 }],
        ket: 'Sedikit warna di kedua pipi, seimbang kiri dan kanan. Dari bangku penonton cukup terlihat segar.' },
      { id: 'alis', nama: 'Alis dirapikan', warna: 'rgba(70,44,30,.38)', kuas: 8, ideal: .68,
        zona: [{ x: CX - 40, y: CY - 44, rx: 31, ry: 8 }, { x: CX + 40, y: CY - 44, rx: 31, ry: 8 }],
        ket: 'Sikat dan rapikan alisnya mengikuti bentuk aslinya — bukan menggambar alis orang dewasa.' },
      { id: 'bibir', nama: 'Warna bibir natural', warna: 'rgba(178,84,76,.38)', kuas: 11, ideal: .78,
        zona: [{ x: CX, y: CY + 72, rx: 27, ry: 11 }],
        ket: 'Warna bibir yang natural dan rapi di dalam garisnya. Selesai itu, wajahnya tetap wajah anak sanggar.' }
    ];
    var langkahKe = 0, sapuan = LANGKAH.map(function () { return []; });
    var nilaiLangkah = [], kombo = 0, komboMaks = 0;
    var kuasPos = { x: CX, y: CY }, menyeret = false, terakhir = null;

    s.kerangka([['skor', 'Nilai sementara'], ['kombo', 'Langkah rapi beruntun', 'emas'], ['langkah', 'Langkah']]);
    var ketEl = el('p', 'v4a-instruksi');
    s.body.appendChild(ketEl);
    var canvas = document.createElement('canvas');
    canvas.className = 'v4a-canvas v4a-seret'; canvas.width = W; canvas.height = H;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'application');
    canvas.setAttribute('aria-label', 'Bagan wajah manekin. Seret untuk menyapu kuas, atau tombol panah dan Spasi.');
    s.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var baris = el('div', 'v4a-baris');
    var bersihkan = tombol('v4a-btn ghost', 'Bersihkan langkah ini');
    var berikut = tombol('v4a-btn primary', 'Langkah berikutnya');
    baris.appendChild(bersihkan); baris.appendChild(berikut);
    s.body.appendChild(baris);
    s.body.appendChild(el('p', 'v4a-kecil',
      'Garis putus-putus menunjukkan daerah langkah ini. Menyapu daerah yang sama berulang-ulang ' +
      'membuatnya terlalu tebal. Keyboard: panah menggerakkan kuas, tahan Spasi untuk menyapu.'));

    function diZona(z, x, y, longgar) {
      var dx = (x - z.x) / (z.rx + (longgar || 0)), dy = (y - z.y) / (z.ry + (longgar || 0));
      return dx * dx + dy * dy <= 1;
    }
    function radiusKuas(l) { return l.kuas * (s.easy ? 1.3 : 1); }

    function nilaiSatu(k) {
      var l = LANGKAH[k], titik = sapuan[k];
      if (!titik.length) return 0;
      var r = radiusKuas(l) * .85;
      var cakupanZona = l.zona.map(function (z) {
        var total = 0, kena = 0;
        for (var y = z.y - z.ry; y <= z.y + z.ry; y += 6)
          for (var x = z.x - z.rx; x <= z.x + z.rx; x += 6) {
            if (!diZona(z, x, y, 0)) continue;
            total++;
            if (titik.some(function (p) { return jarak(p.x, p.y, x, y) <= r; })) kena++;
          }
        return total ? kena / total : 0;
      });
      var cakupan = cakupanZona.reduce(function (a, b) { return a + b; }, 0) / cakupanZona.length;
      var tumpah = titik.filter(function (p) {
        return !l.zona.some(function (z) { return diZona(z, p.x, p.y, s.easy ? 14 : 7); });
      }).length / titik.length;
      /* ketipisan: sapuan yang jauh melebihi kebutuhan daerahnya = terlalu tebal */
      var luas = l.zona.reduce(function (a, z) { return a + Math.PI * z.rx * z.ry; }, 0);
      var perlu = Math.max(4, luas / (Math.PI * r * r) * 2.6);
      var tebal = clamp(titik.length / perlu - 1, 0, 1.6);
      var simetri = cakupanZona.length === 2 ? Math.abs(cakupanZona[0] - cakupanZona[1]) : 0;
      return clamp(100 - Math.abs(cakupan - l.ideal) * 115 - tumpah * 55 - tebal * 22 - simetri * 38, 0, 100);
    }

    function gambarWajah() {
      px(ctx, 0, 0, W, H, '#f7e8c8');
      var x, y;
      for (y = 0; y < H; y += 22) for (x = ((y / 22) % 2) * 22; x < W; x += 44) {
        ctx.fillStyle = 'rgba(31,92,77,.08)';
        ctx.beginPath(); ctx.moveTo(x + 11, y); ctx.lineTo(x + 22, y + 11);
        ctx.lineTo(x + 11, y + 22); ctx.lineTo(x, y + 11); ctx.closePath(); ctx.fill();
      }
      /* kertas bagan + cermin */
      px(ctx, 96, 12, 288, 326, '#fffaf0'); px(ctx, 96, 12, 288, 7, C.kayuTua);
      px(ctx, 96, 12, 7, 326, C.kayuTua); px(ctx, 377, 12, 7, 326, C.kayuTua);
      px(ctx, 96, 331, 288, 7, C.kayuTua);
      /* bahu kebaya dan leher */
      ctx.fillStyle = C.merah;
      ctx.beginPath(); ctx.ellipse(CX, H + 26, 118, 62, 0, Math.PI, 0); ctx.fill();
      px(ctx, CX - 4, H - 38, 8, 38, C.emas);
      px(ctx, CX - 17, CY + 96, 34, 42, C.kulitTua);
      /* sanggul */
      ctx.fillStyle = '#3a2417';
      ctx.beginPath(); ctx.ellipse(CX, CY - 126, 46, 30, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,243,214,.32)'; ctx.lineWidth = 3;
      [-26, -13, 0, 13, 26].forEach(function (d) {
        ctx.beginPath(); ctx.ellipse(CX + d, CY - 126, 10, 25, .28, 0, 7); ctx.stroke();
      });
      [-58, -34, -10, 14, 38, 60].forEach(function (deg) {
        var a = (deg - 90) * Math.PI / 180;
        ctx.strokeStyle = C.emasTua; ctx.lineWidth = 2.5; ctx.beginPath();
        ctx.moveTo(CX, CY - 128); ctx.lineTo(CX + Math.cos(a) * 52, CY - 128 + Math.sin(a) * 52); ctx.stroke();
        px(ctx, CX + Math.cos(a) * 56 - 6, CY - 128 + Math.sin(a) * 56 - 6, 12, 12, C.emas);
      });
      /* telinga, wajah, rambut */
      ctx.fillStyle = C.kulit;
      ctx.beginPath(); ctx.ellipse(CX - 90, CY + 8, 12, 20, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(CX + 90, CY + 8, 12, 20, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(CX, CY, 90, 114, 0, 0, 7); ctx.fill();
      gambarRambut();
    }
    /* Rambut disisir ke sanggul: garis rambut rendah dan rapi, sisi wajah
       tertutup rambut. Digambar ulang sesudah bedak/pipi supaya sapuan yang
       tumpah tidak membuat manekinnya tampak botak. */
    function gambarRambut() {
      ctx.fillStyle = '#3a2417';
      ctx.beginPath(); ctx.ellipse(CX, CY - 126, 46, 30, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,243,214,.32)'; ctx.lineWidth = 3;
      [-26, -13, 0, 13, 26].forEach(function (d) {
        ctx.beginPath(); ctx.ellipse(CX + d, CY - 126, 10, 25, .28, 0, 7); ctx.stroke();
      });
      [-58, -34, -10, 14, 38, 60].forEach(function (deg) {
        var a = (deg - 90) * Math.PI / 180;
        ctx.strokeStyle = C.emasTua; ctx.lineWidth = 2.5; ctx.beginPath();
        ctx.moveTo(CX, CY - 128); ctx.lineTo(CX + Math.cos(a) * 52, CY - 128 + Math.sin(a) * 52); ctx.stroke();
        px(ctx, CX + Math.cos(a) * 56 - 6, CY - 128 + Math.sin(a) * 56 - 6, 12, 12, C.emas);
      });
      ctx.fillStyle = C.rambut;
      ctx.beginPath(); ctx.ellipse(CX, CY - 68, 93, 52, 0, Math.PI, 0); ctx.fill();
      ctx.beginPath(); ctx.ellipse(CX, CY - 74, 78, 34, 0, 0, Math.PI); ctx.fill();
      ctx.beginPath(); ctx.ellipse(CX - 86, CY - 24, 15, 58, .1, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(CX + 86, CY - 24, 15, 58, -.1, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,243,214,.20)'; ctx.lineWidth = 2.5;
      for (var i = -4; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(CX + i * 17, CY - 66 + Math.abs(i) * 5);
        ctx.quadraticCurveTo(CX + i * 19, CY - 96, CX + i * 7, CY - 116);
        ctx.stroke();
      }
    }
    function gambarFitur() {
      /* alis asli samar, mata, hidung, bibir — digambar sesudah sapuan bedak/pipi */
      ctx.strokeStyle = 'rgba(70,44,30,.6)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      [-1, 1].forEach(function (arah) {
        ctx.beginPath();
        ctx.moveTo(CX + arah * 12, CY - 40);
        ctx.quadraticCurveTo(CX + arah * 40, CY - 52, CX + arah * 68, CY - 42);
        ctx.stroke();
        /* mata */
        ctx.fillStyle = '#fffaf0';
        ctx.beginPath(); ctx.ellipse(CX + arah * 38, CY - 14, 15, 8, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#2b1a12';
        ctx.beginPath(); ctx.arc(CX + arah * 38, CY - 14, 6, 0, 7); ctx.fill();
        px(ctx, CX + arah * 38 - 2, CY - 18, 4, 4, '#fffaf0');
        ctx.strokeStyle = 'rgba(43,26,18,.8)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(CX + arah * 38, CY - 15, 18, 10, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(160,105,72,.8)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(CX + 3, CY + 2);
      ctx.quadraticCurveTo(CX + 9, CY + 30, CX - 2, CY + 40);
      ctx.quadraticCurveTo(CX + 8, CY + 46, CX + 14, CY + 40); ctx.stroke();
      ctx.fillStyle = 'rgba(170,96,86,.75)';
      ctx.beginPath(); ctx.ellipse(CX, CY + 72, 25, 9, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(120,58,50,.7)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(CX - 23, CY + 72);
      ctx.quadraticCurveTo(CX, CY + 78, CX + 23, CY + 72); ctx.stroke();
    }
    function gambar() {
      gambarWajah();
      /* sapuan semua langkah, berurutan seperti dikerjakan */
      LANGKAH.forEach(function (l, k) {
        if (k === 2) { gambarRambut(); gambarFitur(); }  /* rambut+fitur di atas bedak dan pipi */
        ctx.fillStyle = l.warna;
        sapuan[k].forEach(function (p) {
          ctx.beginPath(); ctx.arc(p.x, p.y, radiusKuas(l), 0, 7); ctx.fill();
        });
      });
      if (langkahKe < 2) { gambarRambut(); gambarFitur(); }
      /* daerah langkah kini */
      if (langkahKe < LANGKAH.length) {
        var l = LANGKAH[langkahKe];
        ctx.strokeStyle = s.easy ? 'rgba(31,92,77,.9)' : 'rgba(31,92,77,.55)';
        ctx.lineWidth = 2.5; ctx.setLineDash([7, 6]);
        l.zona.forEach(function (z) {
          ctx.beginPath(); ctx.ellipse(z.x, z.y, z.rx, z.ry, 0, 0, 7); ctx.stroke();
        });
        ctx.setLineDash([]);
        /* kuas */
        ctx.strokeStyle = C.kayuTua; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(kuasPos.x + 12, kuasPos.y - 14);
        ctx.lineTo(kuasPos.x + 52, kuasPos.y - 58); ctx.stroke();
        ctx.fillStyle = '#c9ccd6';
        ctx.beginPath(); ctx.ellipse(kuasPos.x + 10, kuasPos.y - 12, 8, 12, .8, 0, 7); ctx.fill();
        ctx.fillStyle = l.warna;
        ctx.beginPath(); ctx.ellipse(kuasPos.x, kuasPos.y, 10, 13, .8, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(51,36,26,.45)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(kuasPos.x, kuasPos.y, radiusKuas(l), 0, 7); ctx.stroke();
        ketEl.textContent = l.nama + '. ' + l.ket;
      }
      s.chip('skor', nilaiLangkah.length
        ? String(Math.round(nilaiLangkah.reduce(function (a, b) { return a + b; }, 0) / nilaiLangkah.length)) : '—');
      s.chip('kombo', String(kombo));
      s.chip('langkah', Math.min(langkahKe + 1, LANGKAH.length) + '/' + LANGKAH.length);
      berikut.textContent = langkahKe >= LANGKAH.length - 1 ? 'Selesai — lihat hasilnya' : 'Langkah berikutnya';
      berikut.disabled = langkahKe >= LANGKAH.length || !sapuan[langkahKe].length;
      var chip = s.chipEl('kombo');
      if (chip) chip.className = 'v4a-chip ' + (kombo >= 3 ? 'kombo-panas' : 'emas');
    }

    function sapu(x, y) {
      if (langkahKe >= LANGKAH.length) return;
      if (terakhir && jarak(terakhir.x, terakhir.y, x, y) < 7) return;
      terakhir = { x: x, y: y };
      sapuan[langkahKe].push({ x: x, y: y });
      gambar();
    }
    s.on(canvas, 'pointerdown', function (e) {
      menyeret = true; terakhir = null;
      var p = posisiCanvas(canvas, e); kuasPos = p; sapu(p.x, p.y);
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    s.on(canvas, 'pointermove', function (e) {
      var p = posisiCanvas(canvas, e); kuasPos = p;
      if (menyeret) { sapu(p.x, p.y); e.preventDefault(); }
      else gambar();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      s.on(canvas, ev, function () { menyeret = false; terakhir = null; });
    });
    bersihkan.addEventListener('click', function () {
      if (langkahKe >= LANGKAH.length) return;
      sapuan[langkahKe] = []; terakhir = null; s.sfx('klik');
      s.status('Langkah ini dihapus dari bagan. Di wajah sungguhan tidak semudah itu — makanya latihan di bagan.');
      gambar();
    });
    berikut.addEventListener('click', function () {
      if (langkahKe >= LANGKAH.length || !sapuan[langkahKe].length) return;
      var nilai = nilaiSatu(langkahKe);
      nilaiLangkah[langkahKe] = nilai;
      if (nilai >= 72) { kombo++; komboMaks = Math.max(komboMaks, kombo); s.sfx('benar'); }
      else kombo = 0;
      var nama = LANGKAH[langkahKe].nama;
      langkahKe++; terakhir = null;
      if (langkahKe >= LANGKAH.length) {
        var akhir = nilaiLangkah.reduce(function (a, b) { return a + b; }, 0) / nilaiLangkah.length;
        s.hasil(akhir, komboMaks, akhir >= 82
          ? 'Ringan, rapi, dan kedua sisinya seimbang. Kak Lia bilang bagan ini boleh ditempel di cermin sanggar sebagai contoh — wajah penari yang tetap wajahnya sendiri, hanya tidak kalah oleh lampu.'
          : akhir >= 58
            ? 'Sudah pantas naik panggung. Satu sisi sedikit lebih berani dari sisi lain, tetapi dari bangku penonton yang terlihat hanya anak yang segar.'
            : 'Ada yang terlalu tebal dan ada yang nyaris tidak tersentuh. Untungnya ini bagan kertas; kuasnya akan lebih menurut sesudah beberapa latihan lagi.');
        return;
      }
      kuasPos = { x: LANGKAH[langkahKe].zona[0].x, y: LANGKAH[langkahKe].zona[0].y };
      s.status(nama + (nilai >= 72 ? ' rapi dan tipis.' : ' selesai — nanti dilatih lagi.'),
        nilai >= 72 ? 'bagus' : '');
      gambar();
    });

    s.keys(function (e) {
      var langkah = e.shiftKey ? 22 : 10, dx = 0, dy = 0;
      if (e.key === 'ArrowLeft') dx = -langkah;
      else if (e.key === 'ArrowRight') dx = langkah;
      else if (e.key === 'ArrowUp') dy = -langkah;
      else if (e.key === 'ArrowDown') dy = langkah;
      else if (e.code === 'Space') {
        e.preventDefault();
        terakhir = null; sapu(kuasPos.x, kuasPos.y);
        return;
      } else return;
      e.preventDefault();
      kuasPos = { x: clamp(kuasPos.x + dx, 20, W - 20), y: clamp(kuasPos.y + dy, 20, H - 20) };
      gambar();
    });
    gambar();
    s.status('Bagan wajahnya bersih. Mulai dari bedak, tipis saja.');
  };

  window.SelendangMiniGamePacks = window.SelendangMiniGamePacks || [];
  window.SelendangMiniGamePacks.push({
    types: TYPES.map(function (t) {
      return { id: t.id, nama: t.nama, desc: t.desc, ikon: t.ikon };
    }),
    start: start
  });
})();
