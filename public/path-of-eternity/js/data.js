/* PATH OF ETERNITY — Jalan Menuju Keabadian
   Data game (Lane DATA). Semua nama & teks orisinal Corinth Interactive.
   Koleksi besar (200 sekte, 100 klan, 50 wilayah, 200 monster, 300+ item)
   dibangkitkan DETERMINISTIK dari kombinasi kurasi + seeded RNG lokal,
   sehingga hasil selalu sama di setiap muatan (tanpa acak bebas). */
(function () {
  'use strict';
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : {});

  /* ---------- RNG deterministik ---------- */
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    var a = (typeof seed === 'string' ? hashStr(seed) : seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(arr, seed) {
    var r = rng(seed), a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function round(n) { return Math.round(n); }
  function hsl(h, s, l) { return 'hsl(' + ((h % 360) + 360) % 360 + ',' + s + '%,' + l + '%)'; }

  var D = {};

  /* ---------- REALMS: 16 realm x 10 sublevel ---------- */
  var realmDefs = [
    ['Mortal', 'Manusia Fana', 25, 1.35, false, '#9db3a8', ['Kultivasi dasar', 'Kediaman', 'Market desa']],
    ['Qi Refining', 'Pemurnian Qi', 120, 1.45, false, '#7fd4a8', ['Sekte', 'Klan', 'Alchemy dasar', 'Eksplorasi']],
    ['Foundation Establishment', 'Pendirian Fondasi', 650, 1.5, false, '#4fc3a1', ['Murid', 'Formasi', 'Companion', 'Arena']],
    ['Golden Core', 'Inti Emas', 3400, 1.55, true, '#f2c14e', ['Spiritual Beast', 'Blacksmith lanjutan', 'Dungeon']],
    ['Nascent Soul', 'Jiwa Baru Lahir', 18000, 1.6, true, '#e88ca0', ['Terbang pedang', 'Wilayah langit bawah']],
    ['Soul Transformation', 'Transformasi Jiwa', 95000, 1.62, true, '#c792ea', ['Domain jiwa', 'World Boss']],
    ['Void Refinement', 'Pemurnian Kehampaan', 520000, 1.65, true, '#7e9ff2', ['Lorong kehampaan', 'Harta kuno']],
    ['Body Integration', 'Penyatuan Tubuh', 2900000, 1.68, true, '#5ad0d8', ['Tubuh Dao', 'Sekte tier tinggi']],
    ['Mahayana', 'Mahayana', 16000000, 1.7, true, '#a8e063', ['Paviliun kenaikan', 'Klan agung']],
    ['Tribulation Transcendence', 'Melampaui Tribulasi', 92000000, 1.72, true, '#f2994a', ['Gerbang Surga', 'Tribulasi agung']],
    ['Immortal Ascension', 'Kenaikan Dewa', 540000000, 1.75, true, '#ffe29a', ['Surga', 'Batu Dewa', 'Istana langit']],
    ['True Immortal', 'Dewa Sejati', 3200000000, 1.78, true, '#ffd1dc', ['Benua Dewa', 'Formasi langit']],
    ['Golden Immortal', 'Dewa Emas', 20000000000, 1.8, true, '#f6d365', ['Kota langit', 'Relik dewa']],
    ['Immortal Monarch', 'Raja Dewa', 130000000000, 1.82, true, '#b8c6ff', ['Takhta langit', 'Legiun langit']],
    ['Immortal Emperor', 'Kaisar Dewa', 900000000000, 1.85, true, '#ff9a9e', ['Kekaisaran langit', 'Hukum Dao']],
    ['Dao Ancestor', 'Leluhur Dao', 6500000000000, 1.9, true, '#ffffff', ['Sumber Dao', 'Keabadian sejati']]
  ];
  D.REALMS = realmDefs.map(function (r, i) {
    return { id: slug(r[0]), name: r[0], nameId: r[1], sub: 10, subNames: ['Tingkat 1','Tingkat 2','Tingkat 3','Tingkat 4','Tingkat 5','Tingkat 6','Tingkat 7','Tingkat 8','Tingkat 9','Kesempurnaan Agung'],
      baseReq: r[2], growth: r[3], tribulation: r[4], color: r[5], unlock: r[6] };
  });

  /* ---------- SPIRITUAL ROOTS ---------- */
  var rootDefs = [
    ['metal', 'Akar Logam', 'Logam', 'Tajam dan tak mudah patah; unggul dalam teknik pedang dan penempaan.', 1.05, 1.2, 0.95, 1.0, 1.0],
    ['wood', 'Akar Kayu', 'Kayu', 'Hidup yang terus tumbuh; unggul dalam penyembuhan, herba, dan umur panjang.', 1.1, 0.95, 1.2, 0.95, 1.0],
    ['water', 'Akar Air', 'Air', 'Lembut namun mengikis gunung; unggul dalam pertahanan dan pemulihan energi.', 1.12, 0.95, 1.1, 1.0, 1.05],
    ['fire', 'Akar Api', 'Api', 'Membara tanpa padam; unggul dalam teknik api dan alchemy tungku panas.', 1.08, 1.25, 1.25, 1.05, 0.9],
    ['earth', 'Akar Tanah', 'Tanah', 'Kokoh bagai gunung; unggul dalam pertahanan tubuh dan formasi bumi.', 1.05, 1.0, 1.05, 0.85, 1.1],
    ['wind', 'Akar Angin', 'Angin', 'Bebas dan tak terikat; unggul dalam kecepatan dan teknik gerak.', 1.1, 1.05, 0.95, 1.35, 1.0],
    ['lightning', 'Akar Petir', 'Petir', 'Cepat bagai sambaran langit; unggul dalam teknik petir dan menghadapi tribulasi.', 1.12, 1.2, 0.9, 1.3, 1.35],
    ['ice', 'Akar Es', 'Es', 'Dingin dan jernih; unggul dalam teknik es dan menenangkan iblis hati.', 1.12, 1.1, 1.05, 1.0, 1.1],
    ['yin', 'Akar Yin', 'Yin', 'Bayangan bulan yang dalam; unggul dalam teknik jiwa dan malam hari.', 1.18, 1.1, 1.1, 1.05, 0.95],
    ['yang', 'Akar Yang', 'Yang', 'Cahaya matahari yang agung; unggul dalam teknik cahaya dan menekan kejahatan.', 1.18, 1.15, 1.05, 1.05, 1.05],
    ['chaos', 'Akar Kekacauan', 'Kekacauan', 'Sangat langka dan tak tertebak; potensi tanpa batas, tetapi menuntut fondasi yang jauh lebih berat.', 1.45, 1.3, 1.2, 1.15, 1.2]
  ];
  D.ROOTS = rootDefs.map(function (r) {
    return { id: r[0], name: r[1], element: r[2], desc: r[3],
      bonus: { cult: r[4], atk: r[5], alchemy: r[6], speed: r[7], trib: r[8] } };
  });
  D.ROOT_QUALITIES = [
    { id: 'common', name: 'Umum', mult: 1.0, weight: 46 },
    { id: 'uncommon', name: 'Tidak Umum', mult: 1.25, weight: 28 },
    { id: 'rare', name: 'Langka', mult: 1.6, weight: 15 },
    { id: 'epic', name: 'Epik', mult: 2.1, weight: 7 },
    { id: 'legendary', name: 'Legendaris', mult: 2.9, weight: 3 },
    { id: 'mythic', name: 'Mitik', mult: 4.0, weight: 1 }
  ];

  /* ---------- RESOURCES ---------- */
  var resDefs = [
    ['spiritStone', 'Batu Roh', 'currency', 'Mata uang utama dunia kultivasi; batu yang menyimpan qi murni.', 'stone', 1],
    ['spiritJade', 'Giok Roh', 'currency', 'Giok langka untuk barang premium dan bundle top up.', 'jade', 100],
    ['sectContrib', 'Kontribusi Sekte', 'currency', 'Jasa yang dicatat sekte untuk menukar teknik dan jabatan.', 'scroll', 0],
    ['clanContrib', 'Kontribusi Klan', 'currency', 'Jasa untuk klan; membuka gudang dan warisan keluarga.', 'banner', 0],
    ['reputation', 'Reputasi', 'currency', 'Nama baik di mata dunia kultivasi.', 'star', 0],
    ['merit', 'Poin Jasa', 'currency', 'Jasa kebajikan yang diakui Langit.', 'lotus', 0],
    ['food', 'Makanan', 'material', 'Bekal murid dan beast; perut kenyang, kultivasi tenang.', 'rice', 2],
    ['wood', 'Kayu Roh', 'material', 'Kayu dari pohon yang menyerap qi bertahun-tahun.', 'wood', 3],
    ['iron', 'Besi Hitam', 'material', 'Besi padat untuk senjata dan fasilitas.', 'iron', 5],
    ['copper', 'Tembaga Awan', 'material', 'Tembaga ringan penghantar energi formasi.', 'copper', 8],
    ['goldOre', 'Bijih Emas', 'material', 'Bijih emas untuk perhiasan dan ukiran rune.', 'gold', 20],
    ['spiritCrystal', 'Kristal Roh', 'material', 'Kristal qi padat untuk formasi dan terobosan.', 'crystal', 60],
    ['beastCore', 'Inti Beast', 'material', 'Inti energi dari beast spiritual; bahan pil dan evolusi.', 'core', 90],
    ['spiritHerb', 'Herba Roh', 'material', 'Tanaman obat yang tumbuh di tanah ber-qi.', 'herb', 12],
    ['mysticEssence', 'Esensi Mistis', 'material', 'Esensi langka dari reruntuhan dan kejadian aneh.', 'essence', 250],
    ['immortalStone', 'Batu Dewa', 'material', 'Batu dari Surga; hanya berguna bagi yang telah naik.', 'immortal', 5000]
  ];
  D.RESOURCES = resDefs.map(function (r) {
    return { id: r[0], name: r[1], kind: r[2], desc: r[3], icon: r[4], sellPrice: r[5] };
  });

  D.RARITIES = [
    { id: 'common', name: 'Umum', color: '#b8c4bb', mult: 1 },
    { id: 'rare', name: 'Langka', color: '#5aa9e6', mult: 1.6 },
    { id: 'epic', name: 'Epik', color: '#b07fe8', mult: 2.6 },
    { id: 'legendary', name: 'Legendaris', color: '#f2a541', mult: 4.2 },
    { id: 'mythic', name: 'Mitik', color: '#e84a6f', mult: 7 },
    { id: 'immortal', name: 'Dewa', color: '#ffe29a', mult: 12 },
    { id: 'divine', name: 'Ilahi', color: '#ffffff', mult: 20 }
  ];

  /* ---------- ORIGINS (total 35 poin) ---------- */
  D.ORIGINS = [
    { id: 'rakyat', name: 'Rakyat Biasa', desc: 'Lahir di desa kecil, hidup sederhana, tekad sebesar gunung.', stats: { str: 5, dex: 5, life: 5, vital: 5, fortune: 5, absorb: 5, percep: 5 } },
    { id: 'yatim', name: 'Anak Yatim', desc: 'Dibesarkan jalanan; keberuntungan dan penyerapan qi di atas rata-rata.', stats: { str: 4, dex: 5, life: 3, vital: 4, fortune: 7, absorb: 10, percep: 2 } },
    { id: 'petani', name: 'Anak Petani', desc: 'Tubuh kuat hasil membajak sawah sejak kecil.', stats: { str: 8, dex: 6, life: 3, vital: 3, fortune: 3, absorb: 5, percep: 7 } },
    { id: 'pemburu', name: 'Pemburu Muda', desc: 'Terbiasa menembus hutan dan menghadapi beast liar.', stats: { str: 6, dex: 7, life: 1, vital: 7, fortune: 4, absorb: 8, percep: 2 } },
    { id: 'pelajar', name: 'Pelajar Miskin', desc: 'Bertahun-tahun membaca kitab kuno; persepsi dan keberuntungan tinggi.', stats: { str: 4, dex: 4, life: 6, vital: 2, fortune: 10, absorb: 3, percep: 6 } }
  ];

  /* ---------- TECHNIQUES (kultivasi) ---------- */
  var techDefs = [
    ['napas-dasar', 'Napas Dasar Sembilan Putaran', 0, 1.0, 'Teknik pernapasan paling dasar; fondasi segala jalan.', {}],
    ['sutra-sungai', 'Sutra Sungai Mengalir', 1, 1.25, 'Qi mengalir tanpa henti bagai sungai ke laut.', { spiritStone: 300 }],
    ['kitab-bulan', 'Kitab Bulan Tenang', 1, 1.35, 'Menenangkan hati, memperdalam penyerapan malam hari.', { spiritStone: 800, spiritHerb: 20 }],
    ['api-dalam', 'Api Dalam Dantian', 2, 1.6, 'Menyalakan tungku kecil di dantian untuk memurnikan qi.', { spiritStone: 2500 }],
    ['pedang-langit', 'Napas Pedang Langit', 2, 1.75, 'Setiap napas setajam bilah pedang.', { spiritStone: 5000, iron: 60 }],
    ['teratai-emas', 'Teratai Emas Mekar', 3, 2.2, 'Teratai qi mekar di lautan kesadaran.', { spiritStone: 20000, spiritCrystal: 10 }],
    ['petir-sembilan', 'Sembilan Guntur Tubuh', 3, 2.5, 'Melatih tubuh dengan guntur kecil setiap putaran.', { spiritStone: 45000, beastCore: 15 }],
    ['kehampaan', 'Sutra Kehampaan', 5, 3.4, 'Mengosongkan diri agar Dao mengisi.', { spiritStone: 300000, mysticEssence: 20 }],
    ['bintang-utara', 'Formasi Bintang Utara', 6, 4.5, 'Menarik qi bintang ke dalam meridian.', { spiritStone: 1200000, spiritCrystal: 80 }],
    ['naga-tidur', 'Naga Tidur di Awan', 7, 6.0, 'Napas panjang bagai naga yang tidur seribu tahun.', { spiritStone: 5000000, mysticEssence: 60 }],
    ['matahari-terbit', 'Matahari Terbit di Timur', 8, 8.0, 'Qi yang murni bagai fajar pertama dunia.', { spiritStone: 20000000, immortalStone: 5 }],
    ['dao-tanpa-nama', 'Dao Tanpa Nama', 10, 12.0, 'Teknik yang tak bisa ditulis; hanya bisa dihayati.', { immortalStone: 100, mysticEssence: 200 }],
    ['kekacauan-awal', 'Kekacauan Awal Semesta', 12, 18.0, 'Meniru napas pertama alam semesta sebelum langit dan bumi terpisah.', { immortalStone: 800 }],
    ['keabadian', 'Sutra Keabadian Sejati', 14, 28.0, 'Jalan terakhir menuju Leluhur Dao.', { immortalStone: 5000 }]
  ];
  D.TECHNIQUES = techDefs.map(function (t) {
    return { id: t[0], name: t[1], reqRealmIdx: t[2], cultMult: t[3], desc: t[4], learnCost: t[5] };
  });

  /* ---------- SKILLS (>=30) ---------- */
  var skillDefs = [
    ['pukulan-qi', 'Pukulan Qi', 'martial', 'Netral', 0, 0, 1.2, 'Pukulan yang dialiri qi.'],
    ['tendangan-angin', 'Tendangan Angin Puyuh', 'martial', 'Angin', 1, 3, 1.8, 'Tendangan berputar secepat angin puyuh.'],
    ['telapak-besi', 'Telapak Besi Hitam', 'martial', 'Logam', 2, 4, 2.4, 'Telapak sekeras besi hitam.'],
    ['tinju-guntur', 'Tinju Guntur', 'martial', 'Petir', 3, 5, 3.2, 'Tinju yang meledak bagai guntur.'],
    ['jurus-naga', 'Jurus Naga Menggeliat', 'martial', 'Air', 5, 6, 4.5, 'Gerakan tubuh seluwes naga di awan.'],
    ['pedang-dasar', 'Pedang Dasar Tiga Belas Gerakan', 'sword', 'Logam', 0, 0, 1.3, 'Fondasi segala ilmu pedang.'],
    ['pedang-daun', 'Pedang Daun Jatuh', 'sword', 'Kayu', 1, 3, 1.9, 'Tebasan ringan yang sulit ditebak arahnya.'],
    ['pedang-es', 'Pedang Es Seribu Jarum', 'sword', 'Es', 2, 4, 2.6, 'Bilah pedang membeku dan menusuk dari segala arah.'],
    ['pedang-api', 'Pedang Api Menelan Langit', 'sword', 'Api', 3, 5, 3.6, 'Api menyelimuti bilah hingga langit memerah.'],
    ['pedang-petir', 'Pedang Petir Sembilan Langit', 'sword', 'Petir', 5, 6, 5.0, 'Satu tebasan, sembilan sambaran.'],
    ['pedang-kehampaan', 'Pedang Pembelah Kehampaan', 'sword', 'Kekacauan', 7, 8, 7.5, 'Membelah ruang itu sendiri.'],
    ['bola-api', 'Bola Api Roh', 'spell', 'Api', 1, 3, 2.0, 'Bola api yang dibentuk dari qi murni.'],
    ['panah-es', 'Panah Es Abadi', 'spell', 'Es', 2, 4, 2.7, 'Panah es yang tak pernah mencair.'],
    ['sambaran-langit', 'Sambaran Langit', 'spell', 'Petir', 3, 5, 3.8, 'Memanggil petir kecil dari awan.'],
    ['akar-mengikat', 'Akar Seribu Ikatan', 'spell', 'Kayu', 2, 5, 1.6, 'Akar roh mengikat kaki musuh.'],
    ['gelombang-tanah', 'Gelombang Tanah Berguncang', 'spell', 'Tanah', 3, 6, 3.4, 'Tanah bergelombang menghantam musuh.'],
    ['pisau-angin', 'Pisau Angin Tak Terlihat', 'spell', 'Angin', 4, 4, 4.2, 'Angin yang terkompresi menjadi pisau.'],
    ['bayangan-yin', 'Bayangan Yin Menelan', 'spell', 'Yin', 5, 6, 5.2, 'Bayangan dingin menggerogoti jiwa musuh.'],
    ['cahaya-yang', 'Cahaya Yang Membakar', 'spell', 'Yang', 5, 6, 5.4, 'Cahaya agung membakar segala kejahatan.'],
    ['perisai-qi', 'Perisai Qi', 'defense', 'Netral', 0, 4, 0, 'Selubung qi yang menahan serangan.'],
    ['kulit-batu', 'Kulit Batu Gunung', 'defense', 'Tanah', 1, 6, 0, 'Kulit mengeras bagai batu gunung.'],
    ['cermin-air', 'Cermin Air Pembalik', 'defense', 'Air', 3, 7, 0, 'Memantulkan sebagian serangan musuh.'],
    ['lonceng-emas', 'Lonceng Emas Pelindung', 'defense', 'Logam', 4, 8, 0, 'Lonceng emas raksasa melindungi tubuh.'],
    ['sembuh-daun', 'Daun Penyembuh', 'defense', 'Kayu', 1, 6, 0, 'Qi kayu memulihkan luka.'],
    ['hujan-penyembuh', 'Hujan Penyembuh Langit', 'defense', 'Air', 4, 9, 0, 'Hujan lembut yang menyembuhkan.'],
    ['matahari-jatuh', 'Matahari Jatuh', 'ultimate', 'Api', 6, 12, 10.0, 'Menjatuhkan matahari kecil ke medan tempur.'],
    ['naga-langit', 'Naga Langit Turun', 'ultimate', 'Petir', 7, 14, 13.0, 'Naga petir turun dari sembilan langit.'],
    ['seribu-pedang', 'Seribu Pedang Kembali ke Asal', 'ultimate', 'Logam', 8, 15, 16.0, 'Seribu pedang qi menghujani musuh.'],
    ['kehancuran-dao', 'Kehancuran Dao', 'ultimate', 'Kekacauan', 10, 18, 24.0, 'Hukum Dao runtuh di sekeliling musuh.'],
    ['napas-panjang', 'Napas Panjang Seribu Tahun', 'cultivation', 'Netral', 0, 0, 0, 'Mempercepat kultivasi secara pasif.'],
    ['hati-jernih', 'Hati Jernih Bagai Cermin', 'passive', 'Es', 1, 0, 0, 'Mengurangi peluang cedera saat terobosan.'],
    ['tubuh-baja', 'Tubuh Baja', 'passive', 'Logam', 2, 0, 0, 'Pertahanan tubuh meningkat permanen.'],
    ['langkah-awan', 'Langkah Awan', 'passive', 'Angin', 2, 0, 0, 'Kecepatan gerak meningkat permanen.'],
    ['mata-roh', 'Mata Roh', 'passive', 'Yin', 3, 0, 0, 'Melihat kelemahan musuh; peluang kritis naik.'],
    ['jiwa-teratai', 'Jiwa Teratai', 'passive', 'Kayu', 4, 0, 0, 'Pemulihan HP dan energi meningkat.'],
    ['darah-naga', 'Darah Naga', 'passive', 'Api', 6, 0, 0, 'Serangan dan HP meningkat besar.']
  ];
  D.SKILLS = skillDefs.map(function (s, i) {
    var o = { id: s[0], name: s[1], type: s[2], element: s[3], reqRealmIdx: s[4], cooldownSec: s[5],
      damageMult: s[6], desc: s[7],
      learnCost: s[4] === 0 ? {} : { spiritStone: round(200 * Math.pow(6, s[4])) } };
    if (s[2] === 'defense') { o.shieldMult = 0.8 + s[4] * 0.35; o.healMult = (s[0].indexOf('sembuh') >= 0 || s[0].indexOf('penyembuh') >= 0) ? 0.6 + s[4] * 0.2 : 0; }
    if (s[2] === 'cultivation') o.cultBonus = 0.15;
    if (s[2] === 'passive') o.cultBonus = 0.03 + s[4] * 0.01;
    return o;
  });

  /* ---------- FACILITIES ---------- */
  var facDefs = [
    ['cultivation-chamber', 'Ruang Kultivasi', 'Ruang sunyi berformasi pengumpul qi.', { wood: 20, spiritStone: 100 }, { cult: 0.02 }],
    ['alchemy-room', 'Ruang Alchemy', 'Tungku pil dan rak herba yang tertata rapi.', { wood: 30, iron: 10, spiritStone: 250 }, { alchemy: 0.03 }],
    ['blacksmith-workshop', 'Bengkel Tempa', 'Landasan, tungku api, dan palu roh.', { iron: 40, wood: 20, spiritStone: 250 }, { forge: 0.03 }],
    ['spiritual-garden', 'Kebun Roh', 'Petak herba yang disiram air ber-qi.', { wood: 25, spiritHerb: 10, spiritStone: 150 }, { herbProd: 0.5 }],
    ['library', 'Perpustakaan Kitab', 'Ribuan kitab teknik dan catatan leluhur.', { wood: 60, spiritStone: 500 }, { cult: 0.01, skillExp: 0.02 }],
    ['beast-sanctuary', 'Suaka Beast', 'Kandang luas dan kolam untuk beast spiritual.', { wood: 50, food: 50, spiritStone: 400 }, { beastExp: 0.03 }],
    ['meditation-pavilion', 'Paviliun Meditasi', 'Paviliun di tepi kolam teratai untuk menenangkan hati.', { wood: 40, spiritStone: 350 }, { cult: 0.015, trib: 0.01 }],
    ['storage', 'Gudang Penyimpanan', 'Gudang berformasi ruang; kapasitas simpanan membesar.', { wood: 30, iron: 15, spiritStone: 200 }, { storage: 0.25 }],
    ['formation-hall', 'Aula Formasi', 'Tempat merancang dan memperkuat formasi kediaman.', { copper: 30, spiritCrystal: 2, spiritStone: 800 }, { cult: 0.02, defense: 0.02 }],
    ['apprentice-residence', 'Asrama Murid', 'Tempat tinggal murid; makin besar, makin banyak murid.', { wood: 80, food: 40, spiritStone: 300 }, { apprenticeCap: 1, prod: 0.02 }]
  ];
  D.FACILITIES = facDefs.map(function (f) {
    return { id: f[0], name: f[1], desc: f[2], baseCost: f[3], growth: 1.55, bonusPerLevel: f[4] };
  });

  /* ---------- RANKS & MISSIONS ---------- */
  var sectRankDefs = [
    ['outer', 'Murid Luar', 0, 0], ['inner', 'Murid Dalam', 200, 50], ['core', 'Murid Inti', 800, 200],
    ['elite', 'Murid Elit', 2500, 600], ['deacon', 'Diaken', 7000, 1500], ['elder', 'Tetua', 20000, 4000],
    ['grand-elder', 'Tetua Agung', 60000, 12000], ['vice-master', 'Wakil Ketua Sekte', 180000, 35000],
    ['sect-master', 'Ketua Sekte', 500000, 100000]
  ];
  D.SECT_RANKS = sectRankDefs.map(function (r) { return { id: r[0], name: r[1], contrib: r[2], rep: r[3] }; });
  D.CLAN_RANKS = [
    { id: 'anggota', name: 'Anggota Klan', contrib: 0 },
    { id: 'anggota-inti', name: 'Anggota Inti', contrib: 300 },
    { id: 'pengurus', name: 'Pengurus Klan', contrib: 1200 },
    { id: 'tetua-klan', name: 'Tetua Klan', contrib: 5000 },
    { id: 'tetua-agung-klan', name: 'Tetua Agung Klan', contrib: 20000 },
    { id: 'wakil-patriark', name: 'Wakil Patriark', contrib: 80000 },
    { id: 'patriark', name: 'Patriark Klan', contrib: 300000 }
  ];
  var missionDefs = [
    ['jaga-gerbang', 'Menjaga Gerbang Sekte', 'Berdiri menjaga gerbang dan menyambut tamu.', 120, 0, 1],
    ['kumpul-herba', 'Mengumpulkan Herba Roh', 'Memetik herba di lereng gunung sekte.', 300, 0, 1.6],
    ['antar-material', 'Mengantar Material', 'Mengantar peti material ke paviliun tetua.', 240, 0, 1.3],
    ['basmi-beast', 'Membasmi Beast Liar', 'Mengusir beast yang mengganggu desa binaan.', 600, 1, 3],
    ['lindungi-murid', 'Melindungi Murid Baru', 'Mengawal murid baru dalam perjalanan pulang.', 900, 1, 4],
    ['kawal-pedagang', 'Mengawal Pedagang', 'Mengawal karavan pedagang melewati hutan.', 1200, 2, 6],
    ['selidiki-reruntuhan', 'Menyelidiki Reruntuhan', 'Memeriksa reruntuhan kuno yang baru ditemukan.', 1800, 2, 9],
    ['patroli-wilayah', 'Patroli Wilayah Sekte', 'Berpatroli memastikan tidak ada penyusup.', 1500, 3, 12],
    ['turnamen-murid', 'Turnamen Antar Murid', 'Bertanding dalam turnamen internal sekte.', 2400, 3, 18],
    ['buruan-elite', 'Perburuan Beast Elite', 'Memburu beast elite yang mengancam tambang.', 3600, 4, 30],
    ['ekspedisi-rahasia', 'Ekspedisi Rahasia', 'Misi rahasia dari ketua sekte; jangan bertanya.', 5400, 5, 55],
    ['perang-sekte', 'Perang Antar Sekte', 'Membela sekte dalam perang wilayah.', 7200, 6, 110],
    ['jaga-formasi', 'Menjaga Formasi Pelindung', 'Memelihara formasi pelindung gunung sekte.', 2700, 4, 22],
    ['diplomasi', 'Utusan Diplomasi', 'Menjadi utusan ke sekte tetangga.', 4200, 5, 45]
  ];
  D.SECT_MISSIONS = missionDefs.map(function (m) {
    return { id: m[0], name: m[1], desc: m[2], durSec: m[3], reqRank: m[4],
      reward: { sectContrib: round(20 * m[5]), reputation: round(5 * m[5]), spiritStone: round(80 * m[5]), merit: round(2 * m[5]) } };
  });
  var clanMissionDefs = [
    ['kerja-ladang', 'Mengurus Ladang Klan', 'Membantu panen di ladang keluarga.', 180, 1],
    ['jaga-gudang', 'Menjaga Gudang Klan', 'Mengawasi gudang harta keluarga semalam.', 300, 1.5],
    ['antar-surat', 'Mengantar Surat Keluarga', 'Mengantar surat penting ke cabang klan lain.', 420, 2],
    ['latih-muda', 'Melatih Generasi Muda', 'Mengajari dasar kultivasi anak-anak klan.', 600, 3],
    ['tambang-klan', 'Mengawasi Tambang Klan', 'Memastikan tambang keluarga berjalan aman.', 900, 4.5],
    ['dagang-klan', 'Mengawal Dagangan Klan', 'Mengawal barang dagangan keluarga ke kota.', 1200, 6],
    ['buruan-klan', 'Perburuan Bersama Klan', 'Berburu beast bersama anggota klan.', 1800, 10],
    ['sengketa', 'Menyelesaikan Sengketa', 'Menjadi penengah sengketa dua cabang keluarga.', 2400, 15],
    ['warisan', 'Menjaga Warisan Leluhur', 'Menjaga ruang warisan leluhur klan.', 3600, 26],
    ['ekspedisi-klan', 'Ekspedisi Klan', 'Ekspedisi besar mencari sumber daya baru.', 5400, 48],
    ['perang-klan', 'Membela Klan', 'Membela kehormatan klan dalam konflik wilayah.', 7200, 90]
  ];
  D.CLAN_MISSIONS = clanMissionDefs.map(function (m) {
    return { id: m[0], name: m[1], desc: m[2], durSec: m[3],
      reward: { clanContrib: round(20 * m[4]), spiritStone: round(70 * m[4]), merit: round(2 * m[4]), reputation: round(3 * m[4]) } };
  });

  /* ---------- ITEMS (>=300 unik) ---------- */
  var items = [];
  var rarityIds = D.RARITIES.map(function (r) { return r.id; });
  function rarityForTier(t) { return rarityIds[Math.min(rarityIds.length - 1, Math.max(0, t))]; }

  /* Pil: 9 kategori x 7 tingkat = 63 */
  var pillCats = [
    ['qi', 'Pengumpul Qi', { cultBuff: 1.5, durSec: 1800 }, 'Mempercepat kultivasi sementara.'],
    ['fondasi', 'Pendirian Fondasi', { breakthrough: 0.08 }, 'Meningkatkan peluang terobosan Fondasi.'],
    ['inti-emas', 'Inti Emas', { breakthrough: 0.1 }, 'Meningkatkan peluang membentuk Inti Emas.'],
    ['sembuh', 'Penyembuh Luka', { heal: 0.5 }, 'Memulihkan luka dan HP.'],
    ['pulih-roh', 'Pemulihan Roh', { energy: 0.6 }, 'Memulihkan energi spiritual.'],
    ['terobosan', 'Terobosan', { breakthrough: 0.12 }, 'Meningkatkan peluang terobosan realm.'],
    ['tempa-tubuh', 'Penempa Tubuh', { atkBuff: 1.2, durSec: 3600 }, 'Menguatkan tubuh dan serangan sementara.'],
    ['panjang-umur', 'Panjang Umur', { life: 1 }, 'Menambah vitalitas dan umur.'],
    ['pelindung-tribulasi', 'Pelindung Tribulasi', { tribShield: 0.25 }, 'Mengurangi bahaya tribulasi langit.']
  ];
  var pillTiers = ['Tingkat Fana', 'Tingkat Bumi', 'Tingkat Langit', 'Tingkat Roh', 'Tingkat Dewa Muda', 'Tingkat Dewa', 'Tingkat Ilahi'];
  pillCats.forEach(function (c) {
    pillTiers.forEach(function (tierName, t) {
      var eff = {};
      Object.keys(c[2]).forEach(function (k) {
        eff[k] = k === 'durSec' ? c[2][k] * (1 + t * 0.5) : +(c[2][k] * (1 + t * 0.45)).toFixed(3);
      });
      items.push({ id: 'pill-' + c[0] + '-' + (t + 1), name: 'Pil ' + c[1] + ' ' + tierName, type: 'pill',
        rarity: rarityForTier(t), tier: t + 1, desc: c[3] + ' (' + tierName + ')', effect: eff,
        sellPrice: round(40 * Math.pow(7, t)), buyPrice: round(90 * Math.pow(7, t)) });
    });
  });

  /* Material elemental: 11 elemen x 9 wujud = 99 */
  var elements = ['Logam', 'Kayu', 'Air', 'Api', 'Tanah', 'Angin', 'Petir', 'Es', 'Yin', 'Yang', 'Kekacauan'];
  var matForms = [
    ['herba', 'Herba', 'Daun obat yang menyerap qi elemen'], ['bunga', 'Bunga', 'Bunga langka yang mekar di tanah ber-qi'],
    ['buah', 'Buah Roh', 'Buah yang menyimpan energi elemen'], ['akar', 'Akar', 'Akar tua penuh energi elemen'],
    ['kristal', 'Kristal', 'Kristal qi berelemen'], ['batu', 'Batu', 'Batu tambang berelemen'],
    ['esensi', 'Esensi', 'Esensi murni elemen'], ['sisik', 'Sisik', 'Sisik beast berelemen'],
    ['inti', 'Inti', 'Inti beast berelemen']
  ];
  elements.forEach(function (el, ei) {
    matForms.forEach(function (f, fi) {
      var t = (ei + fi) % 7;
      items.push({ id: 'mat-' + f[0] + '-' + slug(el), name: f[1] + ' ' + el, type: 'material',
        rarity: rarityForTier(t), tier: t + 1, element: el,
        desc: f[2] + ' ' + el.toLowerCase() + '; bahan alchemy dan penempaan.',
        effect: {}, sellPrice: round(15 * Math.pow(5, t)), buyPrice: round(35 * Math.pow(5, t)) });
    });
  });

  /* Konsumsi: makanan, teh, arak, eliksir (48) */
  var consumeKinds = [
    ['nasi-roh', 'Nasi Roh', { food: 20 }], ['sup-herba', 'Sup Herba Gunung', { heal: 0.2, food: 10 }],
    ['teh-awan', 'Teh Awan Pagi', { cultBuff: 1.2, durSec: 900 }], ['arak-bulan', 'Arak Bulan Purnama', { atkBuff: 1.15, durSec: 1800 }],
    ['buah-dewa', 'Buah Dewa Kecil', { cb: 500 }], ['madu-lebah-roh', 'Madu Lebah Roh', { energy: 0.4 }],
    ['daging-beast', 'Daging Beast Panggang', { heal: 0.35, atkBuff: 1.1, durSec: 1200 }],
    ['eliksir-jernih', 'Eliksir Hati Jernih', { breakthrough: 0.05 }]
  ];
  var consumeGrades = ['', ' Pilihan', ' Istimewa', ' Langka', ' Legendaris', ' Ilahi'];
  consumeKinds.forEach(function (c) {
    consumeGrades.forEach(function (g, t) {
      var eff = {};
      Object.keys(c[2]).forEach(function (k) { eff[k] = k === 'durSec' ? c[2][k] : +(c[2][k] * Math.pow(4, t)).toFixed(3); });
      items.push({ id: 'konsumsi-' + c[0] + '-' + (t + 1), name: c[1] + g, type: 'consumable',
        rarity: rarityForTier(t), tier: t + 1, desc: 'Konsumsi kultivator' + (g ? ' kelas' + g.toLowerCase() : '') + '; efek langsung saat dipakai.',
        effect: eff, sellPrice: round(25 * Math.pow(6, t)), buyPrice: round(60 * Math.pow(6, t)) });
    });
  });

  /* Buku teknik: 11 elemen x 4 jenis = 44 */
  var bookKinds = [['kitab', 'Kitab Teknik'], ['sutra', 'Sutra'], ['manual', 'Manual Rahasia'], ['catatan', 'Catatan Leluhur']];
  elements.forEach(function (el, ei) {
    bookKinds.forEach(function (b, bi) {
      var t = (ei * 2 + bi) % 7;
      items.push({ id: 'buku-' + b[0] + '-' + slug(el), name: b[1] + ' ' + el, type: 'book',
        rarity: rarityForTier(t), tier: t + 1, element: el,
        desc: 'Buku berisi pemahaman elemen ' + el.toLowerCase() + '; dibaca untuk pengalaman teknik.',
        effect: { skillExp: 100 * Math.pow(5, t) }, sellPrice: round(120 * Math.pow(6, t)), buyPrice: round(300 * Math.pow(6, t)) });
    });
  });

  /* Harta / relik (44) */
  var treasureNames = ['Cermin', 'Lonceng', 'Mutiara', 'Genta', 'Kipas', 'Payung', 'Papan', 'Botol', 'Tungku', 'Segel', 'Jimat'];
  var treasureEpithets = ['Sembilan Langit', 'Bulan Perak', 'Naga Tidur', 'Teratai Emas'];
  treasureNames.forEach(function (n, ni) {
    treasureEpithets.forEach(function (e, ei) {
      var t = (ni + ei * 2) % 7;
      items.push({ id: 'harta-' + slug(n) + '-' + slug(e), name: n + ' ' + e, type: 'treasure',
        rarity: rarityForTier(Math.max(2, t)), tier: t + 1,
        desc: 'Harta kuno yang menyimpan qi; dipakai untuk bonus kultivasi sesaat atau dijual mahal.',
        effect: { cultBuff: +(1.3 + t * 0.25).toFixed(2), durSec: 3600 * (t + 1) },
        sellPrice: round(800 * Math.pow(8, t)) });
    });
  });

  /* Telur beast (22) */
  var eggKinds = ['Naga', 'Phoenix', 'Harimau', 'Kura-kura', 'Rubah', 'Serigala', 'Bangau', 'Ular', 'Kuda', 'Rusa', 'Elang'];
  eggKinds.forEach(function (n, ni) {
    ['Roh', 'Langit'].forEach(function (g, gi) {
      var t = (ni + gi * 3) % 7;
      items.push({ id: 'telur-' + slug(n) + '-' + slug(g), name: 'Telur ' + n + ' ' + g, type: 'egg',
        rarity: rarityForTier(Math.max(1, t)), tier: t + 1,
        desc: 'Telur beast spiritual; tetaskan di Suaka Beast.',
        effect: { hatch: slug(n) }, sellPrice: round(1500 * Math.pow(7, t)) });
    });
  });

  /* Token (36) */
  var tokenKinds = ['Masuk Sekte', 'Masuk Klan', 'Ujian Tetua', 'Reruntuhan Kuno', 'Arena Langit', 'Pasar Gelap', 'Gerbang Surga', 'Perburuan Beast', 'Turnamen Agung'];
  var tokenGrades = ['Perunggu', 'Perak', 'Emas', 'Giok'];
  tokenKinds.forEach(function (n, ni) {
    tokenGrades.forEach(function (g, gi) {
      items.push({ id: 'token-' + slug(n) + '-' + slug(g), name: 'Token ' + n + ' ' + g, type: 'token',
        rarity: rarityForTier(gi + (ni % 3)), tier: gi + 1,
        desc: 'Token resmi ' + n.toLowerCase() + ' kelas ' + g.toLowerCase() + '; membuka kesempatan khusus.',
        effect: { reputation: 10 * Math.pow(4, gi) }, sellPrice: round(200 * Math.pow(6, gi)) });
    });
  });

  D.ITEMS = items;

  /* ---------- RECIPES alchemy (>=20): 9 kategori x 3 tingkat = 27 ---------- */
  D.RECIPES = [];
  pillCats.forEach(function (c, ci) {
    [0, 2, 4].forEach(function (t, ti) {
      var ing = { spiritHerb: 5 + t * 8 + ci };
      if (t >= 2) ing.beastCore = 1 + t;
      if (t >= 4) { ing.mysticEssence = 2; ing.spiritCrystal = 3; }
      D.RECIPES.push({ id: 'resep-' + c[0] + '-' + (t + 1),
        name: 'Resep Pil ' + c[1] + ' ' + pillTiers[t], pillItemId: 'pill-' + c[0] + '-' + (t + 1),
        ingredients: ing, reqRealmIdx: Math.min(12, t * 2 + (ci % 2)),
        timeSec: 60 * (t + 1) * (ti + 1), success: Math.max(0.45, 0.9 - t * 0.07),
        desc: 'Meracik ' + ('Pil ' + c[1] + ' ' + pillTiers[t]) + ' di tungku alchemy.' });
    });
  });

  /* ---------- EQUIPMENT (>=30) + SETS ---------- */
  var slots = [
    ['sword', 'Pedang'], ['spear', 'Tombak'], ['saber', 'Golok'], ['staff', 'Tongkat'],
    ['armor', 'Zirah'], ['helmet', 'Helm'], ['boots', 'Sepatu'], ['ring', 'Cincin'],
    ['necklace', 'Kalung'], ['bracelet', 'Gelang'], ['artifact', 'Artefak']
  ];
  var equipMats = ['Besi Hitam', 'Giok Hijau', 'Perak Bulan', 'Emas Naga', 'Kristal Bintang', 'Tulang Beast', 'Kayu Petir'];
  var equipEpithets = ['Pemula', 'Penjaga Gunung', 'Pembelah Awan', 'Penakluk Beast', 'Warisan Leluhur', 'Langit Kesembilan', 'Dao Abadi'];
  D.EQUIPMENT = [];
  slots.forEach(function (s, si) {
    equipMats.forEach(function (m, mi) {
      var t = mi; /* 0..6 sejajar rarity */
      var isWeapon = ['sword', 'spear', 'saber', 'staff'].indexOf(s[0]) >= 0;
      var scale = Math.pow(6, t);
      D.EQUIPMENT.push({
        id: 'equip-' + s[0] + '-' + (mi + 1),
        name: s[1] + ' ' + m + ' ' + equipEpithets[mi],
        slot: s[0], rarity: rarityForTier(t), reqRealmIdx: Math.min(14, t * 2),
        stats: {
          atk: isWeapon ? round(8 * scale) : round(1.5 * scale),
          def: isWeapon ? round(1 * scale) : round(5 * scale),
          hp: round(30 * scale), crit: +(0.01 + t * 0.008).toFixed(3),
          critDmg: +(0.05 + t * 0.04).toFixed(2), cultEff: +(0.01 + t * 0.015).toFixed(3),
          resist: +(0.01 + t * 0.01).toFixed(3)
        },
        craft: { ingredients: { iron: 10 + t * 25, wood: 5 + t * 10, spiritStone: round(150 * Math.pow(7, t)) }, timeSec: 120 * (t + 1) },
        desc: s[1] + ' dari ' + m.toLowerCase() + ', ditempa untuk kultivator tingkat ' + pillTiers[t] + '.'
      });
    });
  });
  var setDefs = [
    ['set-penjaga-gunung', 'Set Penjaga Gunung', 1, { def: 0.08 }, { def: 0.2, hp: 0.15 }],
    ['set-pembelah-awan', 'Set Pembelah Awan', 2, { atk: 0.08 }, { atk: 0.2, crit: 0.05 }],
    ['set-penakluk-beast', 'Set Penakluk Beast', 3, { atk: 0.12 }, { atk: 0.28, cult: 0.1 }],
    ['set-warisan-leluhur', 'Set Warisan Leluhur', 4, { cult: 0.12 }, { cult: 0.3, atk: 0.15 }],
    ['set-langit-kesembilan', 'Set Langit Kesembilan', 5, { cult: 0.2, atk: 0.15 }, { cult: 0.5, atk: 0.35, def: 0.25 }]
  ];
  D.EQUIP_SETS = setDefs.map(function (sd) {
    var pieces = ['sword', 'armor', 'helmet', 'boots'].map(function (slot) { return 'equip-' + slot + '-' + (sd[2] + 1); });
    pieces.forEach(function (pid) {
      D.EQUIPMENT.forEach(function (e) { if (e.id === pid) e.setId = sd[0]; });
    });
    return { id: sd[0], name: sd[1], pieces: pieces, bonus2: sd[3], bonus4: sd[4] };
  });

  /* ---------- TITLES (>=12) ---------- */
  var titleDefs = [
    ['pemula-dao', 'Pemula Jalan Dao', 1.02, 1.0, 'Memulai perjalanan kultivasi.'],
    ['pemburu-beast', 'Pemburu Beast', 1.0, 1.08, 'Membunuh 50 beast.'],
    ['alkemis-muda', 'Alkemis Muda', 1.06, 1.0, 'Meracik 50 pil.'],
    ['pandai-besi', 'Pandai Besi Roh', 1.04, 1.05, 'Menempa 50 perlengkapan.'],
    ['penjelajah', 'Penjelajah Seribu Gunung', 1.08, 1.04, 'Menjelajah 100 kali.'],
    ['murid-elit', 'Murid Elit Sekte', 1.1, 1.06, 'Mencapai jabatan Murid Elit.'],
    ['tetua-klan', 'Tetua Klan Terhormat', 1.1, 1.08, 'Mencapai jabatan Tetua Klan.'],
    ['penakluk-tribulasi', 'Penakluk Tribulasi', 1.15, 1.12, 'Selamat dari tribulasi langit.'],
    ['sahabat-beast', 'Sahabat Beast', 1.08, 1.1, 'Beast mencapai evolusi tahap akhir.'],
    ['hati-teratai', 'Hati Teratai', 1.12, 1.0, 'Companion mencapai ikatan jiwa.'],
    ['raja-arena', 'Raja Arena', 1.05, 1.2, 'Memenangkan 100 pertarungan arena.'],
    ['dewa-muda', 'Dewa Muda', 1.25, 1.2, 'Mencapai realm Kenaikan Dewa.'],
    ['kaisar-langit', 'Kaisar Langit', 1.6, 1.5, 'Bundle top up tertinggi / pencapaian Kaisar Dewa.'],
    ['leluhur-dao', 'Leluhur Dao', 2.5, 2.0, 'Mencapai realm tertinggi.'],
    ['donatur-emas', 'Donatur Emas Corinth', 1.3, 1.15, 'Bundle top up kelas emas.'],
    ['legenda-abadi', 'Legenda Abadi', 2.0, 1.8, 'Bundle top up legendaris.']
  ];
  D.TITLES = titleDefs.map(function (t) {
    return { id: t[0], name: t[1], bonus: { cult: t[2], atk: t[3] }, desc: t[4], source: t[4] };
  });

  /* ---------- REGIONS: 50 wilayah, ilustrasi unik per wilayah ---------- */
  var featuredRegions = [
    ['desa-fana', 'Desa Fana', 'Desa kecil di kaki gunung; tempat perjalanan dimulai.', 'desa', 'gerbang-desa', 95],
    ['hutan-azure', 'Hutan Azure', 'Hutan biru kehijauan yang dipenuhi qi kayu.', 'hutan', 'pohon-raksasa', 150],
    ['gunung-roh', 'Gunung Roh', 'Gunung suci tempat sekte-sekte besar berdiri.', 'gunung', 'paviliun-puncak', 210],
    ['reruntuhan-kuno', 'Reruntuhan Kuno', 'Sisa peradaban kultivator zaman dahulu.', 'reruntuhan', 'gerbang-runtuh', 40],
    ['lembah-bulan-darah', 'Lembah Bulan Darah', 'Lembah merah tempat sekte iblis berkuasa.', 'lembah-merah', 'bulan-merah', 0],
    ['gurun-beku', 'Padang Beku Abadi', 'Hamparan es yang tak pernah mencair.', 'salju', 'istana-es', 195],
    ['jurang-naga', 'Jurang Naga', 'Jurang dalam tempat naga kuno tidur.', 'jurang', 'tulang-naga', 260],
    ['gurun-langit', 'Gurun Langit', 'Gurun emas dengan fatamorgana istana langit.', 'gurun', 'piramida-pasir', 45],
    ['benua-dewa', 'Benua Dewa', 'Benua para dewa sesudah kenaikan.', 'surga', 'istana-awan', 55],
    ['alam-langit', 'Alam Langit Kesembilan', 'Lapisan langit tertinggi; rumah Leluhur Dao.', 'surga-tinggi', 'gerbang-surga', 280]
  ];
  var regionNames40 = [
    'Sungai Seribu Teratai', 'Danau Cermin Bulan', 'Hutan Bambu Berbisik', 'Gunung Api Tidur', 'Pulau Awan Melayang',
    'Rawa Kabut Hitam', 'Lembah Angin Menderu', 'Pantai Mutiara Roh', 'Hutan Pinus Salju', 'Kawah Bintang Jatuh',
    'Padang Rumput Emas', 'Jurang Petir Abadi', 'Kota Bawah Tanah', 'Taman Bunga Dewa', 'Sungai Lava Merah',
    'Gunung Pedang Patah', 'Danau Es Kristal', 'Hutan Jamur Bercahaya', 'Lembah Kupu-kupu Roh', 'Pulau Kura-kura Raksasa',
    'Gurun Garam Putih', 'Hutan Akar Raksasa', 'Puncak Sembilan Awan', 'Kuil Terbalik', 'Sungai Bintang',
    'Ladang Herba Liar', 'Tambang Kristal Dalam', 'Hutan Bayangan', 'Lembah Gema', 'Danau Api Biru',
    'Gunung Tulang Beast', 'Padang Bunga Racun', 'Kota Awan Perak', 'Jembatan Pelangi', 'Hutan Waktu Lambat',
    'Lembah Naga Kecil', 'Pantai Badai Abadi', 'Kawah Bulan', 'Taman Batu Melayang', 'Pintu Kehampaan'
  ];
  var biomes = ['hutan', 'gunung', 'danau', 'gurun', 'salju', 'rawa', 'pulau', 'reruntuhan', 'lembah', 'surga', 'jurang', 'padang'];
  var landmarks = ['pohon-raksasa', 'air-terjun', 'gerbang-batu', 'menara-kuno', 'jembatan-awan', 'patung-raksasa', 'gua-kristal', 'paviliun-danau', 'tulang-naga', 'istana-runtuh', 'batu-melayang', 'pohon-teratai'];
  var regionResourcePool = ['spiritHerb', 'wood', 'iron', 'copper', 'goldOre', 'spiritCrystal', 'beastCore', 'mysticEssence', 'food', 'spiritStone'];
  var regionDefs = featuredRegions.map(function (r) { return { id: r[0], name: r[1], desc: r[2], biome: r[3], landmark: r[4], hue: r[5], featured: true }; });
  regionNames40.forEach(function (name, i) {
    regionDefs.push({ id: slug(name), name: name, featured: false,
      desc: name + ' — wilayah kultivasi tingkat ' + (i + 1) + ' yang menyimpan sumber daya dan bahaya tersendiri.',
      biome: biomes[i % biomes.length], landmark: landmarks[(i * 5 + 3) % landmarks.length],
      hue: (i * 47 + 20) % 360 });
  });
  /* Urutkan progresi: unggulan awal di depan, sisanya menaik; 2 wilayah surga unggulan di akhir. */
  var orderedRegions = regionDefs.slice(0, 8).concat(regionDefs.slice(10), regionDefs.slice(8, 10));
  D.REGIONS = orderedRegions.map(function (r, i) {
    var threat = i + 1;
    return {
      id: r.id, name: r.name, desc: r.desc, featured: !!r.featured,
      reqRealmIdx: Math.min(15, Math.floor(i / 3.4)), threat: threat,
      resources: [regionResourcePool[i % 10], regionResourcePool[(i + 3) % 10], regionResourcePool[(i + 7) % 10]],
      monsters: [], bossId: null,
      sky: [hsl(r.hue, 55, 16), hsl(r.hue + 40, 65, 34), hsl(r.hue + 80, 70, 55)],
      ground: hsl(r.hue + 120, 35, 22), accent: hsl(r.hue + 180, 85, 65),
      secret: 'Area rahasia ' + r.name + ': formasi kuno yang hanya terbuka bagi yang beruntung.',
      biome: r.biome, seed: hashStr('region:' + r.id), landmark: r.landmark
    };
  });

  /* ---------- MONSTERS: tepat 200 (4 per wilayah) ---------- */
  var speciesByBiome = {
    desa: [['wolf', 'Serigala'], ['fox', 'Rubah'], ['spider', 'Laba-laba'], ['golem', 'Golem Tanah'], ['bird', 'Burung Gagak'], ['tiger', 'Harimau'], ['serpent', 'Ular'], ['ghost', 'Arwah']],
    hutan: [['wolf', 'Serigala Hutan'], ['fox', 'Rubah Ekor Sembilan Muda'], ['spider', 'Laba-laba Sutra'], ['tiger', 'Harimau Belang'], ['serpent', 'Ular Hijau'], ['bird', 'Elang Hutan'], ['golem', 'Raksasa Pohon'], ['ghost', 'Roh Pohon']],
    gunung: [['bird', 'Elang Gunung'], ['golem', 'Golem Batu'], ['tiger', 'Macan Gunung'], ['dragon', 'Naga Kecil Gunung'], ['wolf', 'Serigala Puncak'], ['crystal', 'Kristal Hidup'], ['ghost', 'Roh Pendaki'], ['serpent', 'Ular Karang']],
    reruntuhan: [['ghost', 'Arwah Penjaga'], ['golem', 'Patung Penjaga'], ['spider', 'Laba-laba Makam'], ['demon', 'Iblis Reruntuhan'], ['crystal', 'Kristal Kutukan'], ['serpent', 'Ular Makam'], ['bird', 'Kelelawar Makam'], ['turtle', 'Kura-kura Batu']],
    'lembah-merah': [['demon', 'Iblis Bulan Darah'], ['wolf', 'Serigala Darah'], ['ghost', 'Arwah Pendendam'], ['spider', 'Laba-laba Darah'], ['serpent', 'Ular Darah'], ['fox', 'Rubah Iblis'], ['bird', 'Gagak Darah'], ['tiger', 'Harimau Iblis']],
    salju: [['wolf', 'Serigala Salju'], ['tiger', 'Harimau Putih Salju'], ['bird', 'Burung Hantu Es'], ['golem', 'Raksasa Es'], ['fox', 'Rubah Salju'], ['crystal', 'Kristal Es Hidup'], ['dragon', 'Naga Es Muda'], ['ghost', 'Roh Beku']],
    jurang: [['dragon', 'Naga Jurang'], ['serpent', 'Ular Jurang'], ['spider', 'Laba-laba Jurang'], ['ghost', 'Arwah Jurang'], ['demon', 'Iblis Jurang'], ['bird', 'Kelelawar Jurang'], ['crystal', 'Kristal Jurang'], ['turtle', 'Kura-kura Jurang']],
    gurun: [['serpent', 'Ular Pasir'], ['spider', 'Kalajengking Pasir'], ['golem', 'Golem Pasir'], ['bird', 'Elang Gurun'], ['fox', 'Rubah Gurun'], ['ghost', 'Roh Fatamorgana'], ['tiger', 'Macan Gurun'], ['crystal', 'Kristal Matahari']],
    surga: [['dragon', 'Naga Langit'], ['bird', 'Bangau Dewa'], ['tiger', 'Harimau Langit'], ['turtle', 'Kura-kura Langit'], ['fox', 'Rubah Langit'], ['crystal', 'Kristal Langit'], ['ghost', 'Roh Dewa'], ['demon', 'Iblis Langit Jatuh']],
    'surga-tinggi': [['dragon', 'Naga Dao'], ['bird', 'Phoenix Langit'], ['tiger', 'Harimau Dao'], ['turtle', 'Kura-kura Dao'], ['crystal', 'Kristal Dao'], ['ghost', 'Roh Leluhur'], ['demon', 'Iblis Kehampaan'], ['fox', 'Rubah Sembilan Langit']],
    danau: [['serpent', 'Ular Danau'], ['turtle', 'Kura-kura Danau'], ['bird', 'Bangau Danau'], ['fox', 'Rubah Danau'], ['crystal', 'Kristal Danau'], ['ghost', 'Roh Danau'], ['dragon', 'Naga Danau Muda'], ['spider', 'Laba-laba Air']],
    rawa: [['serpent', 'Ular Rawa'], ['spider', 'Laba-laba Rawa'], ['ghost', 'Arwah Rawa'], ['turtle', 'Kura-kura Rawa'], ['wolf', 'Serigala Rawa'], ['demon', 'Iblis Rawa'], ['bird', 'Burung Rawa'], ['golem', 'Raksasa Lumpur']],
    pulau: [['bird', 'Elang Pulau'], ['turtle', 'Kura-kura Pulau'], ['dragon', 'Naga Laut Muda'], ['serpent', 'Ular Laut'], ['fox', 'Rubah Pulau'], ['crystal', 'Kristal Karang'], ['ghost', 'Arwah Pelaut'], ['tiger', 'Harimau Pulau']],
    lembah: [['wolf', 'Serigala Lembah'], ['fox', 'Rubah Lembah'], ['bird', 'Elang Lembah'], ['tiger', 'Harimau Lembah'], ['serpent', 'Ular Lembah'], ['golem', 'Golem Lembah'], ['ghost', 'Roh Lembah'], ['spider', 'Laba-laba Lembah']],
    padang: [['wolf', 'Serigala Padang'], ['tiger', 'Harimau Padang'], ['bird', 'Elang Padang'], ['fox', 'Rubah Padang'], ['golem', 'Golem Padang'], ['serpent', 'Ular Padang'], ['crystal', 'Kristal Padang'], ['ghost', 'Roh Pengembara']]
  };
  var monsterAdj = ['Liar', 'Buas', 'Kuno', 'Raksasa', 'Bayangan', 'Api', 'Es', 'Petir', 'Racun', 'Emas', 'Perak', 'Hitam', 'Putih', 'Merah', 'Biru', 'Hijau', 'Ungu', 'Bulan', 'Matahari', 'Bintang', 'Kabut', 'Badai', 'Darah', 'Jiwa', 'Tulang', 'Kristal', 'Roh', 'Iblis', 'Dewa', 'Dao', 'Kekacauan', 'Kehampaan', 'Sembilan', 'Seribu', 'Abadi', 'Terkutuk', 'Suci', 'Jahat', 'Lapar', 'Tidur', 'Terbangun', 'Penjaga', 'Pemburu', 'Penguasa', 'Raja', 'Ratu', 'Leluhur', 'Purba', 'Mistis', 'Rohani'];
  var lootPool = ['spiritStone', 'beastCore', 'spiritHerb', 'iron', 'wood', 'spiritCrystal', 'mysticEssence', 'food', 'copper', 'goldOre'];
  var usedMonsterNames = {};
  D.MONSTERS = [];
  D.REGIONS.forEach(function (region, ri) {
    var pool = speciesByBiome[region.biome] || speciesByBiome.hutan;
    var r = rng('monster:' + region.id);
    for (var k = 0; k < 4; k++) {
      var tier = k === 3 ? 'boss' : (k === 2 ? 'elite' : 'normal');
      var sp = pool[Math.floor(r() * pool.length)];
      var adj = monsterAdj[Math.floor(r() * monsterAdj.length)];
      var name = sp[1] + ' ' + adj;
      var guard = 0;
      while (usedMonsterNames[name] && guard < 60) {
        adj = monsterAdj[Math.floor(r() * monsterAdj.length)];
        sp = pool[Math.floor(r() * pool.length)];
        name = sp[1] + ' ' + adj;
        guard++;
      }
      if (usedMonsterNames[name]) name = name + ' dari ' + region.name;
      if (tier === 'boss') name = 'Penguasa ' + name;
      if (usedMonsterNames[name]) name = name + ' ' + region.name;
      usedMonsterNames[name] = true;
      var level = 1 + ri * 3 + k * 2;
      var scale = Math.pow(1.32, ri) * (tier === 'boss' ? 6 : tier === 'elite' ? 2.6 : 1);
      var id = 'monster-' + (ri * 4 + k + 1);
      var lootItem = D.ITEMS[Math.floor(r() * 120)];
      D.MONSTERS.push({
        id: id, name: name, regionId: region.id, tier: tier, level: level,
        stats: { hp: round(60 * scale * (0.9 + r() * 0.4)), atk: round(7 * scale * (0.9 + r() * 0.4)),
          def: round(3 * scale * (0.9 + r() * 0.4)), speed: round(5 + ri * 0.7 + r() * 4),
          crit: +(0.03 + r() * 0.1).toFixed(3) },
        loot: [
          { id: lootPool[ri % lootPool.length], chance: 0.9, min: round(5 * scale), max: round(15 * scale) },
          { id: 'beastCore', chance: tier === 'normal' ? 0.25 : 0.8, min: 1, max: tier === 'boss' ? 5 : 2 },
          { id: lootItem.id, chance: tier === 'boss' ? 0.65 : 0.18, min: 1, max: 1 }
        ],
        exp: round(30 * scale), shape: sp[0],
        color: hsl(hashStr(name) % 360, 60, 55),
        desc: name + ' yang menghuni ' + region.name + '; ' + (tier === 'boss' ? 'penguasa wilayah ini, jangan diremehkan.' : tier === 'elite' ? 'lebih kuat dari beast biasa.' : 'beast liar yang umum ditemui.')
      });
      region.monsters.push(id);
      if (tier === 'boss') region.bossId = id;
    }
  });
  /* World boss tambahan ditandai dari boss wilayah tertinggi */
  D.MONSTERS[D.MONSTERS.length - 1].tier = 'worldBoss';

  /* ---------- SECTS: tepat 200 (10 unggulan + 190 deterministik) ---------- */
  var sectSpecialties = ['Pedang', 'Alchemy', 'Formasi', 'Beast', 'Petir', 'Api', 'Es', 'Bayangan', 'Penyembuhan', 'Tubuh', 'Jiwa', 'Kekacauan'];
  var sectSkillBySpec = {
    'Pedang': ['pedang-dasar', 'pedang-daun'], 'Alchemy': ['napas-panjang', 'sembuh-daun'],
    'Formasi': ['perisai-qi', 'kulit-batu'], 'Beast': ['pukulan-qi', 'darah-naga'],
    'Petir': ['tinju-guntur', 'sambaran-langit'], 'Api': ['bola-api', 'pedang-api'],
    'Es': ['panah-es', 'pedang-es'], 'Bayangan': ['bayangan-yin', 'langkah-awan'],
    'Penyembuhan': ['sembuh-daun', 'hujan-penyembuh'], 'Tubuh': ['telapak-besi', 'tubuh-baja'],
    'Jiwa': ['mata-roh', 'hati-jernih'], 'Kekacauan': ['pedang-kehampaan', 'kehancuran-dao']
  };
  var featuredSects = [
    ['Pedang Langit', 'Sekte Pedang Langit', 'Pedang adalah hati; hati yang jernih memotong segala keraguan.', 'Pedang', 10],
    ['Naga Azure', 'Sekte Naga Azure', 'Mengikuti arus naga timur yang tak pernah berhenti.', 'Beast', 9],
    ['Api Abadi', 'Sekte Api Abadi', 'Api yang tak pernah padam adalah tekad yang tak pernah menyerah.', 'Api', 9],
    ['Alchemy Langit', 'Paviliun Alchemy Langit', 'Satu pil yang benar lebih berharga dari seribu pedang.', 'Alchemy', 8],
    ['Bulan Bayangan', 'Sekte Bulan Bayangan', 'Bergerak dalam bayangan, menyerang sebelum terlihat.', 'Bayangan', 8],
    ['Teratai Emas', 'Istana Teratai Emas', 'Kesucian teratai yang mekar di lumpur dunia.', 'Penyembuhan', 8],
    ['Kaisar Petir', 'Sekte Kaisar Petir', 'Petir adalah hukuman langit; kami adalah tangannya.', 'Petir', 9],
    ['Seribu Beast', 'Lembah Seribu Beast', 'Manusia dan beast adalah saudara seperjalanan.', 'Beast', 7],
    ['Formasi Langit', 'Sekte Formasi Langit', 'Alam semesta adalah formasi terbesar; kami mempelajarinya.', 'Formasi', 8],
    ['Bulan Darah Iblis', 'Sekte Iblis Bulan Darah', 'Kekuatan di atas segalanya; yang lemah adalah mangsa.', 'Kekacauan', 9]
  ];
  var leaderSurnames = ['Li', 'Wang', 'Zhang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhou', 'Wu', 'Xu', 'Sun', 'Hu', 'Zhu', 'Gao', 'Lin', 'He', 'Guo', 'Ma', 'Luo', 'Liang', 'Song', 'Zheng', 'Xie', 'Han', 'Tang', 'Feng', 'Yu', 'Dong', 'Xiao', 'Cheng'];
  var leaderGiven = ['Wei', 'Fang', 'Lei', 'Na', 'Tao', 'Jie', 'Min', 'Chao', 'Yan', 'Ping', 'Gang', 'Mei', 'Xiu', 'Lan', 'Hong', 'Yun', 'Feng', 'Long', 'Hu', 'Bao', 'Jian', 'Qiang', 'Rui', 'Shan', 'Tian', 'Wen', 'Xin', 'Yi', 'Zhen', 'An'];
  function leaderName(seedStr) {
    var r = rng(seedStr);
    return leaderSurnames[Math.floor(r() * leaderSurnames.length)] + ' ' + leaderGiven[Math.floor(r() * leaderGiven.length)];
  }
  function sectBonus(tier, spec) {
    var b = { cult: +(1 + tier * 0.03).toFixed(3), atk: +(1 + tier * 0.02).toFixed(3) };
    if (spec === 'Alchemy') b.alchemy = +(1 + tier * 0.04).toFixed(3);
    if (spec === 'Pedang' || spec === 'Petir' || spec === 'Api') b.atk = +(1 + tier * 0.045).toFixed(3);
    if (spec === 'Penyembuhan') b.heal = +(1 + tier * 0.05).toFixed(3);
    if (spec === 'Formasi') b.def = +(1 + tier * 0.04).toFixed(3);
    if (spec === 'Beast') b.beast = +(1 + tier * 0.05).toFixed(3);
    return b;
  }
  D.SECTS = featuredSects.map(function (s, i) {
    return { id: 'sekte-' + slug(s[0]), name: s[1], philosophy: s[2], leader: leaderName('sect-leader:' + s[0]),
      specialty: s[3], tier: s[4], featured: true,
      desc: s[1] + ' — sekte unggulan berspesialisasi ' + s[3].toLowerCase() + '. ' + s[2],
      reqRealm: Math.max(1, s[4] - 2), reqRealmIdx: Math.max(1, s[4] - 2),
      bonus: sectBonus(s[4], s[3]), skills: sectSkillBySpec[s[3]].slice(),
      color: hsl(i * 36 + 140, 65, 55) };
  });
  var sectPrefix = ['Awan', 'Bintang', 'Bulan', 'Matahari', 'Angin', 'Hujan', 'Salju', 'Kabut', 'Badai', 'Petir', 'Api', 'Es', 'Sungai', 'Danau', 'Gunung', 'Hutan', 'Bambu', 'Teratai', 'Naga', 'Phoenix', 'Harimau', 'Bangau', 'Rubah', 'Pedang', 'Cermin', 'Lonceng', 'Giok', 'Emas', 'Perak', 'Kristal'];
  var sectCore = ['Langit', 'Abadi', 'Suci', 'Roh', 'Dao', 'Kuno', 'Rahasia', 'Tinggi', 'Dalam', 'Jauh', 'Tenang', 'Jernih', 'Agung', 'Mulia', 'Perkasa', 'Bijaksana', 'Setia', 'Berani', 'Sabar', 'Tekun'];
  var sectKind = ['Sekte', 'Paviliun', 'Istana', 'Lembah', 'Gunung', 'Ordo', 'Perguruan', 'Padepokan'];
  var philosophyParts = [
    ['Ketekunan mengalahkan bakat', 'yang tekun akan sampai'],
    ['Hati yang tenang melihat Dao', 'ketenangan adalah kekuatan'],
    ['Pedang disimpan untuk melindungi', 'bukan untuk menyombong'],
    ['Alam adalah guru terbesar', 'dengarkan bisikannya'],
    ['Satu langkah setiap hari', 'gunung pun terlampaui'],
    ['Kekuatan tanpa kebijaksanaan adalah bencana', 'kebijaksanaan tanpa kekuatan adalah mimpi'],
    ['Langit memberi jalan bagi yang berusaha', 'bukan bagi yang menunggu'],
    ['Tubuh adalah kuil', 'jiwa adalah apinya'],
    ['Kesetiaan pada sekte adalah kehormatan', 'pengkhianatan adalah kehancuran'],
    ['Rahasia Dao ada di hal kecil', 'perhatikan dengan saksama']
  ];
  var sectCombos = [];
  sectPrefix.forEach(function (p) { sectCore.forEach(function (c) { sectKind.forEach(function (k) { sectCombos.push([p, c, k]); }); }); });
  sectCombos = shuffled(sectCombos, 'sect-combos-v1');
  var usedSectNames = {};
  D.SECTS.forEach(function (s) { usedSectNames[s.name] = true; });
  var sectIdx = 0;
  while (D.SECTS.length < 200 && sectIdx < sectCombos.length) {
    var combo = sectCombos[sectIdx++];
    var sname = combo[2] + ' ' + combo[0] + ' ' + combo[1];
    if (usedSectNames[sname]) continue;
    usedSectNames[sname] = true;
    var n = D.SECTS.length;
    var tier = 1 + (n % 10);
    var spec = sectSpecialties[n % sectSpecialties.length];
    var phil = philosophyParts[n % philosophyParts.length];
    D.SECTS.push({
      id: 'sekte-' + slug(combo[0] + '-' + combo[1] + '-' + combo[2]),
      name: sname, philosophy: phil[0] + '; ' + phil[1] + '.',
      leader: leaderName('sect-leader:' + sname), specialty: spec, tier: tier, featured: false,
      desc: sname + ' — sekte tier ' + tier + ' berspesialisasi ' + spec.toLowerCase() + ' dengan filosofi: ' + phil[0].toLowerCase() + '.',
      reqRealm: Math.max(0, tier - 2), reqRealmIdx: Math.max(0, tier - 2),
      bonus: sectBonus(tier, spec), skills: sectSkillBySpec[spec].slice(),
      color: hsl(hashStr(sname) % 360, 60, 55)
    });
  }

  /* ---------- CLANS: tepat 100 ---------- */
  var clanSurnames = ['Lin','Wang','Li','Zhang','Liu','Chen','Yang','Huang','Zhou','Wu','Xu','Sun','Hu','Zhu','Gao','He','Guo','Ma','Luo','Liang','Song','Zheng','Xie','Han','Tang','Feng','Yu','Dong','Xiao','Cheng','Cao','Yuan','Deng','Fu','Shen','Zeng','Peng','Lu','Su','Jiang','Cai','Jia','Ding','Wei','Xue','Ye','Yan','Pan','Du','Dai','Xia'];
  var clanEpithets = ['Naga Emas', 'Teratai Putih', 'Pedang Perak', 'Awan Tinggi', 'Sungai Panjang', 'Gunung Kokoh', 'Bulan Purnama', 'Matahari Terbit', 'Bintang Utara', 'Angin Timur', 'Api Abadi', 'Es Abadi', 'Petir Langit', 'Hutan Dalam', 'Danau Tenang', 'Bambu Hijau', 'Giok Hijau', 'Kristal Bening', 'Harimau Putih', 'Bangau Putih'];
  var clanCombos = [];
  clanSurnames.forEach(function (s) { clanEpithets.forEach(function (e) { clanCombos.push([s, e]); }); });
  clanCombos = shuffled(clanCombos, 'clan-combos-v1');
  var clanSpecs = ['Perdagangan', 'Penempaan', 'Alchemy', 'Pertanian Roh', 'Perburuan Beast', 'Formasi', 'Pengawalan', 'Pertambangan', 'Pengobatan', 'Kultivasi Pedang'];
  D.CLANS = clanCombos.slice(0, 100).map(function (c, i) {
    var tier = 1 + (i % 10);
    var el = elements[i % elements.length];
    var spec = clanSpecs[i % clanSpecs.length];
    return {
      id: 'klan-' + slug(c[0] + '-' + c[1]),
      name: 'Klan ' + c[0] + ' ' + c[1],
      patriarch: c[0] + ' ' + leaderName('clan-patriarch:' + c[0] + c[1]).split(' ')[1],
      element: el, specialty: spec, tier: tier,
      desc: 'Klan ' + c[0] + ' ' + c[1] + ' — keluarga kultivator berelemen ' + el.toLowerCase() + ' yang terkenal dalam ' + spec.toLowerCase() + '.',
      reqRealmIdx: Math.max(0, tier - 3),
      bonus: { cult: +(1 + tier * 0.02).toFixed(3), atk: +(1 + tier * 0.015).toFixed(3), prod: +(1 + tier * 0.04).toFixed(3) },
      members: 40 + tier * tier * 18 + (hashStr(c[0] + c[1]) % 120),
      power: round(1000 * Math.pow(2.1, tier)),
      color: hsl(hashStr('clan:' + c[0] + c[1]) % 360, 55, 55)
    };
  });

  /* ---------- NPCS (>=15) ---------- */
  var npcDefs = [
    ['Wang Weiye', 'Kepala Desa', 0], ['Liu Suyin', 'Tabib Desa', 0], ['Lao Xuanji', 'Pertapa', 1],
    ['Liang Shangren', 'Pedagang Keliling', 0], ['Jian Wuji', 'Tetua', 2], ['Mei Yaolan', 'Pengumpul Herba', 1],
    ['Lie Shanhu', 'Pemburu Beast', 3], ['Feng Danqing', 'Alkemis', 2], ['Tie Huoyan', 'Pandai Besi', 4],
    ['Tian Menjiang', 'Penjaga Langit', 48], ['Xue Yuehou', 'Pemimpin Sekte Iblis', 4],
    ['Lian Seng', 'Biksu Pengembara', 10], ['Xing Yunzi', 'Peramal', 12], ['Ma Xingyun', 'Pedagang Besar', 15],
    ['Zhen Fashi', 'Ahli Formasi', 20], ['Shou Yelan', 'Penjinak', 25], ['Yun Xiaoxian', 'Dewa Muda', 40],
    ['Shu Wenlan', 'Sejarawan', 8], ['Cha Guilan', 'Penjual Teh', 5], ['Qi Tianyou', 'Kultivator Cilik', 6]
  ];
  D.NPCS = npcDefs.map(function (n, i) {
    return { id: 'npc-' + slug(n[0]), name: n[0], role: n[1], regionId: D.REGIONS[n[2]].id,
      desc: n[0] + ', ' + n[1].toLowerCase() + ' yang dikenal di ' + D.REGIONS[n[2]].name + '.',
      lines: [
        'Jalan kultivasi itu panjang, Nak. Jangan terburu-buru.',
        'Langit tidak pernah menutup jalan bagi yang tekun berusaha.',
        'Kalau kau kuat, lindungilah yang lemah. Itu Dao-ku.',
        'Dulu aku juga mulai dari manusia biasa, sama sepertimu.'
      ] };
  });

  /* ---------- COMPANIONS (>=10) ---------- */
  var companionDefs = [
    ['Mei Lin', 'Gadis Herba', 'Ceria dan rajin', 'Kayu', 1, 'kayu'],
    ['Xiao Yan', 'Pendekar Api', 'Berapi-api dan setia', 'Api', 2, 'api'],
    ['Bai Xue', 'Putri Es', 'Dingin di luar, hangat di dalam', 'Es', 3, 'es'],
    ['Lei Zhen', 'Anak Petir', 'Cepat dan blak-blakan', 'Petir', 3, 'petir'],
    ['Yue Ying', 'Bayangan Bulan', 'Pendiam dan misterius', 'Yin', 4, 'yin'],
    ['Yang Guang', 'Ksatria Matahari', 'Terang dan berani', 'Yang', 4, 'yang'],
    ['Shui Ling', 'Roh Sungai', 'Lembut dan penyembuh', 'Air', 2, 'air'],
    ['Jin Gang', 'Raksasa Besi', 'Kuat dan polos', 'Logam', 2, 'logam'],
    ['Tu Shan', 'Penjaga Gunung', 'Sabar dan kokoh', 'Tanah', 3, 'tanah'],
    ['Feng Wu', 'Penari Angin', 'Bebas dan lincah', 'Angin', 3, 'angin'],
    ['Long Aotian', 'Keturunan Naga', 'Sombong tetapi berbakat luar biasa', 'Kekacauan', 6, 'kekacauan'],
    ['Hua Xian', 'Dewi Bunga', 'Anggun dan bijaksana', 'Kayu', 7, 'kayu']
  ];
  D.COMPANIONS = companionDefs.map(function (c, i) {
    return { id: 'companion-' + slug(c[0]), name: c[0], title: c[1], personality: c[2],
      background: c[0] + ' adalah ' + c[1].toLowerCase() + ' berelemen ' + c[3].toLowerCase() + ' yang bertemu denganmu dalam perjalanan kultivasi.',
      realmIdx: c[4], element: c[3],
      bonus: { cult: +(1.03 + c[4] * 0.02).toFixed(3), atk: +(1.02 + c[4] * 0.015).toFixed(3) },
      giftLikes: ['mat-herba-' + c[5], 'mat-bunga-' + c[5], 'pill-qi-2'],
      story: [
        c[0] + ' mulai percaya padamu setelah melihat ketekunanmu berkultivasi.',
        c[0] + ' menceritakan masa lalunya dan alasan ia menempuh jalan Dao.',
        c[0] + ' bersumpah menemanimu sampai keabadian, apa pun yang terjadi.'
      ],
      color: hsl(i * 33 + 160, 65, 60), hair: hsl(i * 47, 40, 25) };
  });

  /* ---------- BEASTS (>=10) ---------- */
  var beastDefs = [
    ['naga-azure', 'Naga Azure', 'Mitik', 'Air', 'dragon'], ['phoenix-vermilion', 'Phoenix Vermilion', 'Mitik', 'Api', 'bird'],
    ['harimau-putih', 'Harimau Putih', 'Legendaris', 'Logam', 'tiger'], ['kura-hitam', 'Kura-kura Hitam', 'Legendaris', 'Air', 'turtle'],
    ['rubah-sembilan', 'Rubah Ekor Sembilan', 'Mitik', 'Yin', 'fox'], ['roc-emas', 'Roc Emas', 'Legendaris', 'Angin', 'bird'],
    ['phoenix-langit', 'Phoenix Langit', 'Ilahi', 'Yang', 'bird'], ['serigala-roh', 'Serigala Roh', 'Epik', 'Angin', 'wolf'],
    ['ular-petir', 'Ular Petir', 'Epik', 'Petir', 'serpent'], ['rusa-teratai', 'Rusa Teratai', 'Langka', 'Kayu', 'fox'],
    ['bangau-awan', 'Bangau Awan', 'Langka', 'Angin', 'bird'], ['kristal-hidup', 'Kristal Hidup', 'Epik', 'Tanah', 'crystal']
  ];
  D.BEASTS = beastDefs.map(function (b, i) {
    var gradeMult = { 'Langka': 1, 'Epik': 1.8, 'Legendaris': 3.2, 'Mitik': 5.5, 'Ilahi': 9 }[b[2]];
    return { id: b[0], name: b[1], grade: b[2], element: b[3], shape: b[4],
      desc: b[1] + ' — beast spiritual kelas ' + b[2].toLowerCase() + ' berelemen ' + b[3].toLowerCase() + '.',
      baseStats: { hp: round(120 * gradeMult), atk: round(14 * gradeMult), def: round(8 * gradeMult), speed: round(8 + gradeMult * 2) },
      skills: ['Serangan ' + b[3], 'Aura ' + b[1].split(' ')[0], 'Ledakan Roh'],
      evolutions: [b[1] + ' Muda', b[1] + ' Dewasa', b[1] + ' Agung'],
      color: hsl(i * 31 + 120, 65, 55) };
  });

  /* ---------- QUESTS (>=24) ---------- */
  var questDefs = [
    ['main-warisan', 'Warisan Kultivator Kuno', 'main', 'cultivateSec', null, 60, 0, { spiritStone: 200 }],
    ['main-qi-pertama', 'Qi Pertama', 'main', 'realmIdx', null, 1, 0, { spiritStone: 500, spiritHerb: 10 }],
    ['main-masuk-sekte', 'Bergabung dengan Sekte', 'main', 'sectMission', null, 1, 1, { sectContrib: 100 }],
    ['main-fondasi', 'Mendirikan Fondasi', 'main', 'realmIdx', null, 2, 1, { spiritStone: 5000 }],
    ['main-inti-emas', 'Membentuk Inti Emas', 'main', 'realmIdx', null, 3, 2, { spiritCrystal: 10 }],
    ['main-tribulasi', 'Menghadapi Tribulasi', 'main', 'breakthrough', null, 30, 3, { mysticEssence: 10 }],
    ['main-naik-surga', 'Naik ke Surga', 'main', 'realmIdx', null, 10, 8, { immortalStone: 50 }],
    ['main-rahasia-dao', 'Rahasia Heavenly Dao', 'main', 'realmIdx', null, 14, 12, { immortalStone: 1000 }],
    ['side-beast-desa', 'Beast Mengganggu Desa', 'side', 'kill', null, 10, 0, { spiritStone: 300, food: 20 }],
    ['side-herba-tabib', 'Herba untuk Tabib', 'side', 'explore', null, 3, 0, { spiritHerb: 15 }],
    ['side-pil-pertama', 'Pil Pertamamu', 'side', 'alchemy', null, 1, 1, { spiritStone: 400 }],
    ['side-tempa-pertama', 'Tempaan Pertamamu', 'side', 'craft', null, 1, 1, { iron: 30 }],
    ['side-murid-pertama', 'Murid Pertama', 'side', 'apprentice', null, 1, 2, { food: 50 }],
    ['side-kediaman', 'Mengembangkan Kediaman', 'side', 'facilityLevel', null, 10, 1, { wood: 100 }],
    ['side-sahabat', 'Sahabat Seperjalanan', 'side', 'companionTalk', null, 10, 2, { reputation: 50 }],
    ['side-beast-sahabat', 'Merawat Beast', 'side', 'beastFeed', null, 10, 3, { beastCore: 5 }],
    ['side-pedagang', 'Belanja di Market', 'side', 'marketBuy', null, 5, 0, { spiritStone: 250 }],
    ['sect-misi-10', 'Sepuluh Misi Sekte', 'sect', 'sectMission', null, 10, 1, { sectContrib: 500 }],
    ['sect-misi-100', 'Seratus Misi Sekte', 'sect', 'sectMission', null, 100, 3, { sectContrib: 8000, reputation: 500 }],
    ['daily-kultivasi', 'Kultivasi Harian', 'daily', 'cultivateSec', null, 1800, 0, { spiritStone: 300 }],
    ['daily-buru', 'Perburuan Harian', 'daily', 'kill', null, 5, 0, { beastCore: 2, spiritStone: 200 }],
    ['daily-jelajah', 'Jelajah Harian', 'daily', 'explore', null, 1, 1, { spiritHerb: 10 }],
    ['weekly-terobosan', 'Terobosan Mingguan', 'weekly', 'breakthrough', null, 3, 1, { spiritCrystal: 3 }],
    ['weekly-alchemy', 'Alchemy Mingguan', 'weekly', 'alchemy', null, 10, 1, { spiritHerb: 40 }],
    ['weekly-tempa', 'Penempaan Mingguan', 'weekly', 'craft', null, 5, 1, { iron: 80 }],
    ['hidden-pertapa', 'Pertapa Misterius', 'hidden', 'explore', null, 25, 2, { mysticEssence: 5 }],
    ['hidden-gua', 'Gua Tersembunyi', 'hidden', 'explore', null, 60, 4, { spiritCrystal: 20, mysticEssence: 10 }],
    ['hidden-warisan', 'Warisan Kuno', 'hidden', 'kill', null, 500, 5, { mysticEssence: 50 }]
  ];
  D.QUESTS = questDefs.map(function (q) {
    return { id: q[0], name: q[1], type: q[2], desc: q[1] + ' — selesaikan untuk mendapatkan hadiah.',
      objective: { kind: q[3], target: q[4], qty: q[5] }, reward: q[6 + 1] || q[7], reqRealmIdx: q[6],
      story: q[2] === 'main' ? 'Bagian dari cerita utama perjalanan menuju keabadian.' : undefined };
  });

  /* ---------- ACHIEVEMENTS (>=20) ---------- */
  var achDefs = [
    ['kultivasi-1jam', 'Satu Jam Kultivasi', 'cultivateSec', 3600], ['kultivasi-1hari', 'Sehari Penuh Kultivasi', 'cultivateSec', 86400],
    ['terobosan-10', 'Sepuluh Terobosan', 'breakthrough', 10], ['terobosan-100', 'Seratus Terobosan', 'breakthrough', 100],
    ['buru-100', 'Pemburu Seratus Beast', 'kill', 100], ['buru-1000', 'Pemburu Seribu Beast', 'kill', 1000],
    ['jelajah-50', 'Penjelajah Lima Puluh Kali', 'explore', 50], ['jelajah-500', 'Penjelajah Lima Ratus Kali', 'explore', 500],
    ['pil-50', 'Lima Puluh Pil', 'alchemy', 50], ['pil-500', 'Lima Ratus Pil', 'alchemy', 500],
    ['tempa-50', 'Lima Puluh Tempaan', 'craft', 50], ['tempa-500', 'Lima Ratus Tempaan', 'craft', 500],
    ['misi-100', 'Seratus Misi Sekte', 'sectMission', 100], ['ngobrol-100', 'Seratus Percakapan', 'companionTalk', 100],
    ['rawat-beast-100', 'Merawat Beast Seratus Kali', 'beastFeed', 100], ['belanja-100', 'Seratus Kali Belanja', 'marketBuy', 100],
    ['realm-fondasi', 'Mencapai Fondasi', 'realmIdx', 2], ['realm-inti', 'Mencapai Inti Emas', 'realmIdx', 3],
    ['realm-dewa', 'Mencapai Kenaikan Dewa', 'realmIdx', 10], ['realm-kaisar', 'Mencapai Kaisar Dewa', 'realmIdx', 14],
    ['murid-10', 'Sepuluh Murid', 'apprentice', 10], ['fasilitas-50', 'Kediaman Megah', 'facilityLevel', 50]
  ];
  D.ACHIEVEMENTS = achDefs.map(function (a, i) {
    return { id: a[0], name: a[1], desc: a[1] + ' — pencapaian kultivator sejati.',
      objective: { kind: a[2], qty: a[3] },
      reward: { spiritStone: round(500 * Math.pow(1.6, i)), reputation: 20 + i * 10 } };
  });

  /* ---------- EVENTS eksplorasi (>=8) ---------- */
  var eventDefs = [
    ['peti-harta', 'Peti Harta Karun', 'Kau menemukan peti tua terkubur di bawah pohon raksasa.'],
    ['pertapa', 'Pertapa Misterius', 'Seorang pertapa tua menawarkan petunjuk kultivasi.'],
    ['gua-rahasia', 'Gua Tersembunyi', 'Di balik air terjun ada gua yang dipenuhi kristal roh.'],
    ['serangan-beast', 'Disergap Beast', 'Beast liar melompat dari semak-semak!'],
    ['herba-langka', 'Herba Langka', 'Herba langka tumbuh di tepi jurang.'],
    ['kultivator-terluka', 'Kultivator Terluka', 'Seorang kultivator terluka meminta bantuanmu.'],
    ['warisan-kuno', 'Warisan Kuno', 'Kau menemukan sisa warisan kultivator kuno.'],
    ['formasi-aneh', 'Formasi Aneh', 'Lingkaran formasi kuno berdenyut dengan qi pekat.'],
    ['pedagang-aneh', 'Pedagang Aneh', 'Pedagang misterius menawarkan barang langka.'],
    ['hujan-qi', 'Hujan Qi', 'Hujan qi turun; udara terasa sangat pekat.']
  ];
  D.EVENTS = eventDefs.map(function (e, i) {
    return { id: e[0], name: e[1], text: e[2], choices: [
      { label: 'Ambil kesempatan ini', effect: { spiritStone: 200 * (i + 1), mysticEssence: i % 3 } },
      { label: 'Berkultivasi di tempat ini', effect: { cb: 300 * (i + 1) } },
      { label: 'Pergi dengan hati-hati', effect: { reputation: 5 } }
    ] };
  });

  /* ---------- STORY (>=12 bab) ---------- */
  var storyTitles = [
    'Manusia Biasa', 'Warisan di Gua', 'Langkah Pertama', 'Masuk Sekte', 'Konflik Antar Sekte',
    'Organisasi Iblis', 'Kultivator Korup', 'Perang Antar Wilayah', 'Rahasia Heavenly Dao',
    'Peradaban Kuno', 'Asal-usul Akar Roh', 'Gerbang Surga', 'Kekaisaran Langit', 'Misteri Keabadian'
  ];
  D.STORY = storyTitles.map(function (t, i) {
    return { id: 'bab-' + (i + 1), title: 'Bab ' + (i + 1) + ': ' + t, reqRealmIdx: Math.min(15, i),
      text: 'Perjalananmu berlanjut: ' + t.toLowerCase() + ' membuka babak baru dalam jalan menuju keabadian. ' +
        'Konflik sekte, rahasia Heavenly Dao, dan misteri akar roh perlahan terungkap seiring realm-mu naik.' };
  });

  /* ---------- TRIBULATIONS ---------- */
  D.TRIBULATIONS = [
    { id: 'petir', name: 'Tribulasi Petir', desc: 'Sembilan sambaran petir langit menguji tubuhmu.', element: 'Petir', powerMult: 1.0 },
    { id: 'api', name: 'Tribulasi Api', desc: 'Api langit membakar segala ketidakmurnian.', element: 'Api', powerMult: 1.15 },
    { id: 'iblis-hati', name: 'Tribulasi Iblis Hati', desc: 'Bayangan masa lalumu menyerang jiwa.', element: 'Yin', powerMult: 1.25 },
    { id: 'angin', name: 'Tribulasi Angin', desc: 'Angin kehampaan mengikis tubuh dan jiwa.', element: 'Angin', powerMult: 1.1 },
    { id: 'lima-elemen', name: 'Tribulasi Lima Elemen', desc: 'Logam, kayu, air, api, tanah menyerang bergantian.', element: 'Kekacauan', powerMult: 1.5 },
    { id: 'penghakiman', name: 'Penghakiman Langit', desc: 'Langit sendiri menghakimi jalan yang kau tempuh.', element: 'Yang', powerMult: 2.0 }
  ];

  /* ---------- DAILY LOGIN 7 hari ---------- */
  D.DAILY_LOGIN = [
    { day: 1, reward: { spiritStone: 500 } },
    { day: 2, reward: { spiritHerb: 20, food: 30 } },
    { day: 3, reward: { spiritJade: 20 } },
    { day: 4, reward: { beastCore: 5, iron: 50 } },
    { day: 5, reward: { spiritCrystal: 3 } },
    { day: 6, reward: { spiritJade: 50, mysticEssence: 2 } },
    { day: 7, reward: { spiritJade: 120, spiritCrystal: 10, mysticEssence: 5 } }
  ];

  /* ---------- BUNDLES top up: tepat 40, Rp5.000 .. Rp1.800.000 ---------- */
  var bundlePrices = [5000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 60000, 75000,
    90000, 100000, 125000, 150000, 175000, 200000, 250000, 300000, 350000, 400000,
    450000, 500000, 550000, 600000, 650000, 700000, 750000, 800000, 850000, 900000,
    950000, 1000000, 1100000, 1200000, 1300000, 1400000, 1500000, 1600000, 1700000, 1800000];
  var bundleNames = [
    'Bekal Pemula Dao', 'Kantong Batu Roh', 'Paket Giok Kecil', 'Pil Semangat', 'Bekal Murid Sekte',
    'Kotak Herba Roh', 'Pengganda Kultivasi Sehari', 'Paket Penjelajah', 'Kotak Beast Muda', 'Giok Teratai',
    'Pengganda Kultivasi Seminggu', 'Paket Alkemis', 'Paket Pandai Besi', 'Kotak Kristal Roh', 'Bekal Fondasi',
    'Pengganda Inti Emas', 'Kotak Warisan Kecil', 'Paket Tetua Muda', 'Giok Naga', 'Pengganda Sebulan',
    'Kotak Harta Kuno', 'Paket Penguasa Wilayah', 'Telur Beast Langka', 'Pengganda Jiwa Baru',
    'Kotak Esensi Mistis', 'Paket Wakil Ketua Sekte', 'Giok Langit', 'Pengganda Transformasi Jiwa',
    'Kotak Relik Dewa Muda', 'Paket Patriark Klan', 'Telur Beast Legendaris', 'Pengganda Kehampaan',
    'Kotak Batu Dewa', 'Paket Mahayana', 'Giok Kekaisaran', 'Pengganda Kenaikan Dewa',
    'Kotak Warisan Leluhur', 'Paket Kaisar Langit', 'Legenda Abadi', 'Takhta Leluhur Dao'
  ];
  D.BUNDLES = bundlePrices.map(function (price, i) {
    var t = i / (bundlePrices.length - 1); /* 0..1 */
    var pillTier = Math.min(7, 1 + Math.floor(t * 7));
    var contents = {
      resources: {
        spiritJade: round(price / 100 * (1 + t * 1.5)),
        spiritStone: round(price * (8 + t * 120)),
        spiritHerb: round(10 + t * 900),
        beastCore: round(2 + t * 400),
        spiritCrystal: round(t * 300),
        mysticEssence: round(t * t * 250),
        immortalStone: i >= 28 ? round((i - 27) * (i - 27) * 8) : 0,
        merit: round(10 + t * 2000),
        reputation: round(20 + t * 4000)
      },
      items: {},
      buffs: [{ kind: 'cult', mult: +(1.5 + t * 8.5).toFixed(2), durSec: round(3600 * (1 + t * 167)) },
              { kind: 'atk', mult: +(1.2 + t * 2.8).toFixed(2), durSec: round(3600 * (1 + t * 71)) }]
    };
    contents.items['pill-qi-' + pillTier] = 3 + i * 2;
    contents.items['pill-terobosan-' + pillTier] = 1 + Math.floor(i / 2);
    contents.items['pill-pelindung-tribulasi-' + pillTier] = Math.floor(i / 3);
    if (i >= 8) contents.items['telur-naga-roh'] = 1 + Math.floor((i - 8) / 10);
    if (i >= 22) contents.items['telur-phoenix-langit'] = 1 + Math.floor((i - 22) / 8);
    if (i >= 30) contents.items['harta-cermin-sembilan-langit'] = 1;
    if (i >= 34) contents.titles = ['donatur-emas'];
    if (i >= 37) contents.titles = ['donatur-emas', 'kaisar-langit'];
    if (i >= 38) contents.titles = ['donatur-emas', 'kaisar-langit', 'legenda-abadi'];
    if (i >= 20) contents.permMult = +(1 + (i - 19) * 0.06).toFixed(2); /* pengganda permanen, top = 2,2x */
    if (i >= 15) contents.offlineCapHours = 24 + Math.floor((i - 14) * 2.4); /* top = 84 jam */
    if (i >= 10) contents.companionGift = 'mat-bunga-kayu';
    return {
      id: 'bundle-' + (i + 1), name: bundleNames[i], priceIDR: price,
      tag: i === 39 ? 'TERTINGGI' : i >= 34 ? 'SULTAN' : i >= 24 ? 'POPULER' : i >= 12 ? 'HEMAT' : 'PEMULA',
      desc: bundleNames[i] + ': giok, batu roh, pil tingkat ' + pillTier + ', pengganda kultivasi x' +
        contents.buffs[0].mult + (contents.permMult ? ', pengganda permanen x' + contents.permMult : '') +
        (contents.titles ? ', gelar ber-buff' : '') + '. Isi setimpal harga, makin besar makin untung.',
      contents: contents
    };
  });

  POE.DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})();
