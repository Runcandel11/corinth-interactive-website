'use strict';
/* PATH OF ETERNITY — GENESIS: dunia menciptakan kontennya sendiri (Corinth Interactive).
   Mesin random matematika: nama kombinatorial, rarity berdistribusi berbobot,
   statistik rumus skala tier/realm mengikuti kurva data yang ada. Konten hasil
   ciptaan didaftarkan ke POE.DATA dan disimpan persisten di state.generated,
   jadi dunia terus bertambah tanpa perlu update dari pengembang. */
(function () {
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));
  function DATA() { return POE.DATA || {}; }
  function arr(k) { var d = DATA()[k]; return Array.isArray(d) ? d : []; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pick(rng, list) { return list[Math.floor(rng() * list.length)]; }
  function ri(rng, a, b) { return a + Math.floor(rng() * (b - a + 1)); }
  function jitter(rng, amt) { return 1 + (rng() * 2 - 1) * amt; }
  function round2(v) { return Math.round(v * 100) / 100; }
  function hsl(rng, s, l) { return 'hsl(' + ri(rng, 0, 359) + ',' + (s || 60) + '%,' + (l || 55) + '%)'; }

  var ELEMENTS = ['Logam', 'Kayu', 'Air', 'Api', 'Tanah', 'Angin', 'Petir', 'Es', 'Yin', 'Yang', 'Kekacauan'];
  var TIER_WORDS = ['Fana', 'Bumi', 'Langit', 'Roh', 'Dewa Muda', 'Dewa', 'Ilahi'];
  var RARITIES = [
    { id: 'common', w: 55, mult: 1 }, { id: 'rare', w: 25, mult: 1.25 },
    { id: 'epic', w: 11, mult: 1.55 }, { id: 'legendary', w: 5.5, mult: 1.9 },
    { id: 'mythic', w: 2.2, mult: 2.3 }, { id: 'immortal', w: 0.9, mult: 2.8 },
    { id: 'divine', w: 0.4, mult: 3.4 }
  ];
  function rollRarity(rng, luck) {
    var total = 0, i, weights = RARITIES.map(function (r, idx) {
      var w = r.w * Math.pow(1 + (luck || 0), idx); total += w; return w;
    });
    var roll = rng() * total;
    for (i = 0; i < RARITIES.length; i++) { roll -= weights[i]; if (roll <= 0) return RARITIES[i]; }
    return RARITIES[0];
  }

  var PREFIX = ['Sembilan', 'Seribu', 'Tujuh', 'Delapan', 'Satu', 'Dua Belas', 'Tiga Ratus', 'Abadi', 'Kuno', 'Suci',
    'Gelap', 'Terang', 'Diam', 'Mengalir', 'Membara', 'Membeku', 'Berbisik', 'Bernyanyi', 'Menari', 'Tidur',
    'Terbangun', 'Hilang', 'Kembali', 'Patah', 'Utuh', 'Dalam', 'Tinggi', 'Jauh', 'Dekat', 'Sunyi',
    'Raja', 'Ratu', 'Leluhur', 'Dewa', 'Iblis', 'Naga', 'Phoenix', 'Bulan', 'Matahari', 'Bintang',
    'Awan', 'Hujan', 'Salju', 'Embun', 'Kabut', 'Ombak', 'Gunung', 'Sungai', 'Danau', 'Hutan',
    'Giok', 'Emas', 'Perak', 'Kristal', 'Besi', 'Kayu', 'Batu', 'Api', 'Petir', 'Angin'];
  var SUFFIX = ['Keabadian', 'Dao', 'Langit', 'Bumi', 'Semesta', 'Takdir', 'Waktu', 'Ruang', 'Jiwa', 'Roh',
    'Hati', 'Mimpi', 'Bayangan', 'Cahaya', 'Kegelapan', 'Kelahiran Kembali', 'Pencerahan', 'Kebangkitan', 'Kejatuhan', 'Kesunyian',
    'Seribu Tahun', 'Sepuluh Ribu Tahun', 'Tujuh Samudra', 'Sembilan Surga', 'Tiga Dunia', 'Enam Jalur', 'Lima Elemen', 'Empat Musim', 'Dua Kutub', 'Satu Napas',
    'Leluhur', 'Pertapa', 'Pengembara', 'Penjaga', 'Pemburu', 'Pencari', 'Pewaris', 'Penguasa', 'Pelayan', 'Saksi'];
  var CORES = {
    item: ['Herba', 'Bunga', 'Buah Roh', 'Akar', 'Kristal', 'Batu', 'Esensi', 'Sisik', 'Tulang', 'Darah Kental',
      'Embun Pagi', 'Air Mata', 'Benang Sutra', 'Kulit Kayu', 'Jamur', 'Lumut', 'Pasir', 'Debu Bintang', 'Cangkang', 'Tanduk',
      'Bulu', 'Cakar', 'Mata', 'Jantung', 'Sumsum', 'Getah', 'Madu', 'Garam Roh', 'Arang Suci', 'Tanah Liat'],
    consumable: ['Anggur Roh', 'Teh Awan', 'Sup Tulang', 'Roti Biji Teratai', 'Sari Buah', 'Dendeng Beast', 'Bubur Ginseng', 'Air Sumur Roh', 'Kue Bulan', 'Permen Giok'],
    book: ['Kitab', 'Sutra', 'Gulungan', 'Catatan', 'Risalah', 'Peta', 'Kronik', 'Ajaran', 'Rahasia', 'Manual'],
    treasure: ['Cermin', 'Lonceng', 'Mutiara', 'Kipas', 'Labu', 'Menara Mini', 'Piringan', 'Kunci', 'Segel', 'Mahkota',
      'Jubah', 'Tongkat', 'Kalung Manik', 'Peti', 'Botol', 'Lentera', 'Payung', 'Sisir', 'Jepit Rambut', 'Kantong Semesta'],
    token: ['Token', 'Lencana', 'Plakat', 'Medali', 'Tanda', 'Cap', 'Koin', 'Jimat', 'Liontin', 'Cincin Segel'],
    egg: ['Telur Beast', 'Telur Roh', 'Telur Purba', 'Telur Suci', 'Telur Liar'],
    pill: ['Pil Pengumpul Qi', 'Pil Fondasi', 'Pil Inti Emas', 'Pil Penyembuh', 'Pil Pemulih Roh', 'Pil Terobosan',
      'Pil Penempa Tubuh', 'Pil Umur Panjang', 'Pil Pelindung Tribulasi', 'Pil Pembersih Meridian', 'Pil Penenang Hati', 'Pil Penguat Darah',
      'Pil Mata Langit', 'Pil Napas Naga', 'Pil Embun Surga', 'Pil Api Dalam', 'Pil Es Jiwa', 'Pil Angin Cepat'],
    sword: ['Pedang'], spear: ['Tombak'], saber: ['Golok'], staff: ['Tongkat'],
    armor: ['Zirah', 'Jubah Perang'], helmet: ['Helm', 'Mahkota Perang'], boots: ['Sepatu', 'Sandal Awan'],
    ring: ['Cincin'], necklace: ['Kalung'], bracelet: ['Gelang'], artifact: ['Artefak', 'Harta Roh'],
    technique: ['Sutra', 'Teknik Napas', 'Kitab', 'Jalan', 'Metode', 'Rahasia', 'Ajaran', 'Pola'],
    skill: ['Pukulan', 'Tendangan', 'Tebasan', 'Telapak', 'Jari', 'Tinju', 'Seni', 'Gerakan', 'Ledakan', 'Gelombang',
      'Badai', 'Hujan', 'Tarian', 'Langkah', 'Cengkeraman', 'Semburan', 'Pusaran', 'Panah Qi', 'Perisai', 'Aura'],
    monster: ['Rubah', 'Serigala', 'Ular', 'Laba-laba', 'Kura-kura', 'Burung', 'Harimau', 'Naga Muda', 'Iblis', 'Hantu',
      'Golem', 'Kalajengking', 'Kelelawar', 'Babi Hutan', 'Rusa', 'Kera', 'Buaya', 'Elang', 'Singa', 'Beruang',
      'Kelabang', 'Kodok', 'Ikan Aneh', 'Kupu-kupu', 'Semut Raksasa', 'Kumbang', 'Cacing Tanah', 'Tikus Roh', 'Kambing Gunung', 'Kerbau'],
    beast: ['Naga', 'Phoenix', 'Harimau', 'Kura-kura', 'Rubah', 'Serigala', 'Roc', 'Qilin', 'Kirin', 'Burung Bangau',
      'Singa', 'Rusa', 'Kuda', 'Elang', 'Ular', 'Kura-kura Naga', 'Kelelawar Emas', 'Kupu-kupu Roh'],
    sect: ['Sekte', 'Ordo', 'Paviliun', 'Istana', 'Lembah', 'Gunung', 'Menara', 'Akademi', 'Kuil', 'Persaudaraan'],
    clan: ['Klan'],
    region: ['Lembah', 'Hutan', 'Gunung', 'Danau', 'Padang', 'Jurang', 'Pulau', 'Rawa', 'Gurun', 'Puncak',
      'Teluk', 'Ngarai', 'Dataran', 'Kepulauan', 'Semenanjung', 'Kawah', 'Gua', 'Air Terjun', 'Padang Rumput', 'Hutan Bambu'],
    title: ['Penakluk', 'Penjaga', 'Pencari', 'Pemburu', 'Pewaris', 'Saksi', 'Pengembara', 'Penempa', 'Peracik', 'Penjinak',
      'Pembelah', 'Penembus', 'Pengumpul', 'Penyeberang', 'Pembangkit', 'Penidur', 'Pembisik', 'Penari', 'Penyanyi', 'Penjaga Gerbang']
  };
  var SURNAMES = ['Lin', 'Xie', 'Liu', 'Chen', 'Wang', 'Zhang', 'Li', 'Yang', 'Huang', 'Zhou', 'Wu', 'Xu', 'Sun', 'Hu', 'Zhu',
    'Anggara', 'Tirta', 'Wijaya', 'Saputra', 'Pratama', 'Nugraha', 'Santoso', 'Hartono', 'Gunawan', 'Salim', 'Halim', 'Kusuma', 'Rahmadani', 'Firmansyah', 'Setiawan'];
  var GIVEN = ['An', 'Lei', 'Xin', 'Yan', 'Feng', 'Yun', 'Hao', 'Mei', 'Ling', 'Xiu', 'Jian', 'Tao', 'Wei', 'Qing', 'Ran',
    'Bagas', 'Raka', 'Dimas', 'Arka', 'Bimo', 'Sinta', 'Rani', 'Dewi', 'Ayu', 'Putri', 'Galih', 'Wira', 'Tegar', 'Laras', 'Mega'];
  var SPECIALTIES = ['Pedang', 'Alchemy', 'Penempaan', 'Beast', 'Formasi', 'Perdagangan', 'Pertanian Roh', 'Pengobatan', 'Seni Bela Diri', 'Rune', 'Astrologi', 'Musik Dao', 'Kaligrafi', 'Tombak', 'Pertahanan', 'Eksplorasi'];
  var PHILOSOPHY_A = ['Jalan dao dimulai dari', 'Hati yang jernih adalah', 'Seribu tahun kultivasi kalah oleh', 'Langit memberi, bumi menerima, manusia', 'Yang lembut mengalahkan yang keras, seperti', 'Satu napas yang benar lebih berharga daripada', 'Kemuliaan sejati lahir dari', 'Siapa menaklukkan dirinya, ia menaklukkan', 'Air yang tenang memantulkan', 'Pedang terbaik adalah yang tidak pernah'];
  var PHILOSOPHY_B = ['satu langkah yang jujur.', 'cermin bagi semesta.', 'satu momen pencerahan.', 'belajar bersyukur.', 'air yang melubangi batu.', 'seribu jurus yang kosong.', 'kesabaran tanpa pamrih.', 'seluruh dunia.', 'bulan dan bintang.', 'dihunus tanpa alasan.'];
  var BIOMES = ['desa', 'hutan', 'gunung', 'reruntuhan', 'lembah-merah', 'salju', 'jurang', 'gurun', 'danau', 'rawa', 'pulau', 'lembah', 'surga', 'padang', 'surga-tinggi'];
  var LANDMARKS = ['gerbang-desa', 'pohon-raksasa', 'paviliun-puncak', 'gerbang-runtuh', 'bulan-merah', 'istana-es', 'tulang-naga', 'piramida-pasir', 'menara-kuno', 'air-terjun', 'gua-kristal', 'pohon-teratai', 'jembatan-awan', 'istana-runtuh', 'gerbang-batu', 'paviliun-danau', 'patung-raksasa', 'batu-melayang', 'istana-awan', 'gerbang-surga'];
  var SHAPES = ['fox', 'spider', 'serpent', 'crystal', 'golem', 'wolf', 'turtle', 'bird', 'dragon', 'demon', 'ghost', 'tiger'];
  var RES_POOL = ['spiritHerb', 'wood', 'iron', 'copper', 'goldOre', 'spiritCrystal', 'beastCore', 'mysticEssence', 'food', 'immortalStone'];
  var KIND_ARRAY = { item: 'ITEMS', pill: 'ITEMS', equipment: 'EQUIPMENT', technique: 'TECHNIQUES', skill: 'SKILLS',
    monster: 'MONSTERS', quest: 'QUESTS', title: 'TITLES', beast: 'BEASTS', sect: 'SECTS', clan: 'CLANS',
    regionDiscovery: 'REGIONS', recipe: 'RECIPES' };
  var KINDS = Object.keys(KIND_ARRAY);

  function ensure(state) {
    if (!state.generated || typeof state.generated !== 'object') state.generated = {};
    KINDS.forEach(function (k) { if (!Array.isArray(state.generated[k])) state.generated[k] = []; });
    if (typeof state.genesisCounter !== 'number') state.genesisCounter = 0;
    return state;
  }
  function realmOf(state, ctx) {
    if (ctx && typeof ctx.realmIdx === 'number') return clamp(ctx.realmIdx, 0, 15);
    return clamp((state && state.realmIdx) || 0, 0, 15);
  }
  function tierOf(state, ctx, rng) {
    if (ctx && ctx.tier) return clamp(Math.round(ctx.tier), 1, 7);
    var base = 1 + Math.floor(realmOf(state, ctx) / 2);
    var roll = rng();
    var off = roll < 0.18 ? -1 : roll > 0.85 ? 1 : 0;
    return clamp(base + off, 1, 7);
  }
  function nameTaken(state, kind, name) {
    var list = arr(KIND_ARRAY[kind]);
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return true;
    if (state && state.generated) {
      for (var k in state.generated) {
        var g = state.generated[k] || [];
        for (var j = 0; j < g.length; j++) if (g[j].name === name) return true;
      }
    }
    return false;
  }
  function makeName(state, kind, corePool, rng, element) {
    for (var attempt = 0; attempt < 60; attempt++) {
      var style = rng();
      var core = pick(rng, corePool);
      var name;
      if (style < 0.3) name = core + ' ' + pick(rng, PREFIX) + ' ' + pick(rng, SUFFIX);
      else if (style < 0.55) name = core + ' ' + (element || pick(rng, ELEMENTS)) + ' ' + pick(rng, SUFFIX);
      else if (style < 0.8) name = pick(rng, PREFIX) + ' ' + core + ' ' + pick(rng, SUFFIX);
      else name = core + ' ' + pick(rng, PREFIX) + ' ' + (element || pick(rng, ELEMENTS));
      if (!nameTaken(state, kind, name)) return name;
    }
    return pick(rng, corePool) + ' ' + pick(rng, PREFIX) + ' ' + pick(rng, SUFFIX) + ' Jilid ' + ri(rng, 2, 999);
  }
  function nextId(state, kind, rng) {
    ensure(state);
    state.genesisCounter += 1;
    return 'gen-' + kind + '-' + state.genesisCounter.toString(36) + Math.floor(rng() * 1679616).toString(36);
  }
  function sellBase(tier, rarity, typeFactor, rng) {
    return Math.max(1, Math.round(15 * Math.pow(5, tier - 1) * rarity.mult * (typeFactor || 1) * jitter(rng, 0.15)));
  }
  function personName(rng) { return pick(rng, SURNAMES) + ' ' + pick(rng, GIVEN); }

  /* ---------- generator per kind ---------- */
  function genItem(state, rng, ctx, forceType) {
    var tier = tierOf(state, ctx, rng);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var element = pick(rng, ELEMENTS);
    var type = forceType || pick(rng, ['material', 'material', 'consumable', 'book', 'treasure', 'token', 'egg']);
    var pool = type === 'material' ? CORES.item : CORES[type];
    var name = makeName(state, 'item', pool, rng, element);
    var effect = {}, desc = '', factor = 1;
    if (type === 'material') {
      desc = 'Bahan berelemen ' + element.toLowerCase() + ' tingkat ' + TIER_WORDS[tier - 1] + ', lahir dari dunia yang terus berubah; bahan alchemy dan penempaan.';
    } else if (type === 'consumable') {
      factor = 1.5;
      var heal = round2(clamp(0.12 + tier * 0.05, 0, 0.6) * Math.min(rarity.mult, 1.6));
      effect = { heal: heal, food: tier * 2, durSec: 900 * tier };
      desc = 'Santapan roh tingkat ' + TIER_WORDS[tier - 1] + '; memulihkan HP dan mengenyangkan murid.';
    } else if (type === 'book') {
      factor = 3;
      var cb = Math.round(40 * Math.pow(6, tier - 1) * rarity.mult);
      effect = { cb: cb, skillExp: tier * 10 };
      desc = 'Tulisan kultivator tak dikenal; membacanya memberi ' + cb + ' Cultivation Base.';
    } else if (type === 'treasure') {
      factor = 4;
      effect = { buff: { kind: 'cult', mult: round2(1.3 + tier * 0.25 * Math.min(rarity.mult, 2)), durSec: 3600 * tier },
        cultBuff: round2(1.3 + tier * 0.25), durSec: 3600 * tier };
      desc = 'Harta roh tingkat ' + TIER_WORDS[tier - 1] + '; qi di sekitarnya terasa lebih pekat.';
    } else if (type === 'token') {
      factor = 2;
      effect = { reputation: tier * 5, resources: { reputation: tier * 5, merit: tier * 2 } };
      desc = 'Tanda kehormatan tingkat ' + TIER_WORDS[tier - 1] + '; menunjukkannya menaikkan nama baikmu.';
    } else if (type === 'egg') {
      factor = 20;
      var beasts = arr('BEASTS');
      effect = { hatch: element.toLowerCase() };
      if (beasts.length) effect.beastId = pick(rng, beasts).id;
      desc = 'Telur beast spiritual berelemen ' + element.toLowerCase() + '; tetaskan di Suaka Beast.';
    }
    var sell = sellBase(tier, rarity, factor, rng);
    return { id: nextId(state, 'item', rng), name: name, type: type, rarity: rarity.id, tier: tier,
      element: element, desc: desc, effect: effect, sellPrice: sell, buyPrice: Math.round(sell * 2.25), generated: true };
  }

  function genPill(state, rng, ctx) {
    var tier = tierOf(state, ctx, rng);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var core = pick(rng, CORES.pill);
    var name = core + ' ' + pick(rng, PREFIX) + ' Tingkat ' + TIER_WORDS[tier - 1];
    if (nameTaken(state, 'pill', name)) name = makeName(state, 'pill', CORES.pill, rng) + ' Tingkat ' + TIER_WORDS[tier - 1];
    var rm = Math.min(rarity.mult, 2);
    var effect = {}, desc = '';
    if (core.indexOf('Pengumpul Qi') >= 0 || core.indexOf('Napas Naga') >= 0 || core.indexOf('Embun Surga') >= 0) {
      var mult = round2((1.2 + tier * 0.3) * rm);
      effect = { cultBuff: mult, durSec: 1800 * tier, buff: { kind: 'cult', mult: mult, durSec: 1800 * tier } };
      desc = 'Mempercepat kultivasi sementara. (Tingkat ' + TIER_WORDS[tier - 1] + ')';
    } else if (core.indexOf('Terobosan') >= 0 || core.indexOf('Fondasi') >= 0 || core.indexOf('Inti Emas') >= 0) {
      var ch = round2(clamp(0.05 + tier * 0.03, 0, 0.3) * rm);
      effect = { breakthrough: ch, breakthroughChance: ch, durSec: 3600 };
      desc = 'Menaikkan peluang breakthrough. (Tingkat ' + TIER_WORDS[tier - 1] + ')';
    } else if (core.indexOf('Tribulasi') >= 0) {
      var sh = round2(clamp(0.2 + tier * 0.09, 0, 0.85) * Math.min(rm, 1.4));
      effect = { tribShield: sh, tribulationShield: sh, durSec: 3600 };
      desc = 'Mengurangi bahaya tribulasi langit. (Tingkat ' + TIER_WORDS[tier - 1] + ')';
    } else if (core.indexOf('Penyembuh') >= 0 || core.indexOf('Umur Panjang') >= 0 || core.indexOf('Darah') >= 0) {
      effect = { heal: round2(clamp(0.25 + tier * 0.08, 0, 0.9)), life: tier };
      desc = 'Memulihkan luka dan menambah esensi hidup. (Tingkat ' + TIER_WORDS[tier - 1] + ')';
    } else if (core.indexOf('Penempa Tubuh') >= 0 || core.indexOf('Api Dalam') >= 0) {
      var am = round2((1.15 + tier * 0.15) * rm);
      effect = { atkBuff: am, durSec: 1800 * tier, buff: { kind: 'atk', mult: am, durSec: 1800 * tier } };
      desc = 'Menguatkan tubuh dan serangan sementara. (Tingkat ' + TIER_WORDS[tier - 1] + ')';
    } else {
      var qi = Math.round(30 * Math.pow(5, tier - 1) * rarity.mult);
      effect = { energy: qi, qi: qi, cb: Math.round(qi / 2) };
      desc = 'Memulihkan energi roh dan menjernihkan meridian. (Tingkat ' + TIER_WORDS[tier - 1] + ')';
    }
    var sell = sellBase(tier, rarity, 2.7, rng);
    return { id: nextId(state, 'pill', rng), name: name, type: 'pill', rarity: rarity.id, tier: tier,
      desc: desc, effect: effect, sellPrice: sell, buyPrice: Math.round(sell * 2.25), generated: true };
  }

  var SLOT_FACTOR = { sword: [1, 0.12, 3.75], spear: [1.1, 0.1, 3.4], saber: [1.15, 0.08, 3.2], staff: [0.9, 0.15, 4],
    armor: [0.15, 1, 22], helmet: [0.1, 0.6, 12], boots: [0.2, 0.4, 8], ring: [0.5, 0.2, 5],
    necklace: [0.4, 0.25, 6], bracelet: [0.35, 0.3, 6], artifact: [0.7, 0.35, 7] };
  function genEquipment(state, rng, ctx) {
    var tier = tierOf(state, ctx, rng);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var slot = (ctx && ctx.slot) || pick(rng, Object.keys(SLOT_FACTOR));
    var reqRealmIdx = clamp((tier - 1) * 2 + ri(rng, 0, 1), 0, 15);
    var element = pick(rng, ELEMENTS);
    var name = makeName(state, 'equipment', CORES[slot], rng, element);
    var baseAtk = 8 * Math.pow(6, reqRealmIdx / 2);
    var adj = clamp(0.85 + (rarity.mult - 1) * 0.18, 0.85, 1.3) * jitter(rng, 0.08);
    var f = SLOT_FACTOR[slot];
    var stats = {
      atk: Math.max(1, Math.round(baseAtk * f[0] * adj)),
      def: Math.max(1, Math.round(baseAtk * f[1] * adj)),
      hp: Math.max(5, Math.round(baseAtk * f[2] * adj)),
      crit: round2(clamp(0.01 + reqRealmIdx * 0.004 + (rarity.mult - 1) * 0.004, 0, 0.12)),
      critDmg: round2(clamp(0.05 + reqRealmIdx * 0.02, 0, 0.5)),
      cultEff: round2(clamp(0.01 + reqRealmIdx * 0.0075, 0, 0.15)),
      resist: round2(clamp(0.01 + reqRealmIdx * 0.005, 0, 0.12))
    };
    var ing = { iron: Math.round(10 * Math.pow(3.5, tier - 1)), wood: Math.round(5 * Math.pow(3.5, tier - 1)),
      spiritStone: Math.round(150 * Math.pow(7, tier - 1) * rarity.mult) };
    if (tier >= 3) ing.spiritCrystal = tier - 1;
    if (tier >= 5) ing.immortalStone = tier - 3;
    return { id: nextId(state, 'equipment', rng), name: name, slot: slot, rarity: rarity.id, tier: tier,
      reqRealmIdx: reqRealmIdx, stats: stats,
      craft: { ingredients: ing, timeSec: 120 * Math.pow(2, tier - 1) },
      desc: CORES[slot][0] + ' berelemen ' + element.toLowerCase() + ' tingkat ' + TIER_WORDS[tier - 1] + ', lahir dari tempaan dan takdir dunia.', generated: true };
  }

  function genTechnique(state, rng, ctx) {
    var realm = realmOf(state, ctx);
    var reqRealmIdx = clamp(realm + ri(rng, -1, 1), 0, 15);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var name = makeName(state, 'technique', CORES.technique, rng);
    var curve = Math.pow(1.28, reqRealmIdx);
    var mult = round2(clamp(curve * clamp(0.9 + (rarity.mult - 1) * 0.12, 0.9, 1.18) * jitter(rng, 0.06), 1, 30));
    return { id: nextId(state, 'technique', rng), name: name, reqRealmIdx: reqRealmIdx, cultMult: mult,
      rarity: rarity.id, desc: 'Teknik kultivasi yang baru ditemukan dunia; qi mengalir mengikuti pola ' + pick(rng, SUFFIX).toLowerCase() + '.',
      learnCost: reqRealmIdx === 0 ? {} : { spiritStone: Math.round(300 * Math.pow(4, reqRealmIdx) * rarity.mult) }, generated: true };
  }

  function genSkill(state, rng, ctx) {
    var realm = realmOf(state, ctx);
    var reqRealmIdx = clamp(realm + ri(rng, -1, 1), 0, 15);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var type = pick(rng, ['martial', 'sword', 'spell', 'defense', 'ultimate', 'passive', 'cultivation']);
    var element = pick(rng, ELEMENTS.concat(['Netral']));
    var name = makeName(state, 'skill', CORES.skill, rng, element === 'Netral' ? null : element);
    var dmg = 0, cd = 0;
    var adj = clamp(0.9 + (rarity.mult - 1) * 0.1, 0.9, 1.15);
    if (type === 'martial') { dmg = (1.2 + reqRealmIdx * 0.35) * adj; cd = ri(rng, 0, 3); }
    else if (type === 'sword') { dmg = (1.5 + reqRealmIdx * 0.45) * adj; cd = ri(rng, 2, 5); }
    else if (type === 'spell') { dmg = (1.8 + reqRealmIdx * 0.55) * adj; cd = ri(rng, 3, 7); }
    else if (type === 'defense') { dmg = (0.8 + reqRealmIdx * 0.2) * adj; cd = ri(rng, 5, 9); }
    else if (type === 'ultimate') { dmg = Math.min(26, (4 + reqRealmIdx * 1.6) * adj); cd = ri(rng, 14, 22); }
    return { id: nextId(state, 'skill', rng), name: name, type: type, element: element, reqRealmIdx: reqRealmIdx,
      cooldownSec: cd, damageMult: round2(dmg), rarity: rarity.id,
      desc: 'Jurus ' + type + ' berelemen ' + element.toLowerCase() + ' yang baru lahir di dunia kultivasi.',
      learnCost: reqRealmIdx === 0 ? {} : { spiritStone: Math.round(400 * Math.pow(4, reqRealmIdx) * rarity.mult) }, generated: true };
  }

  function genMonster(state, rng, ctx) {
    var realm = realmOf(state, ctx);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var tierName = (ctx && ctx.monsterTier) || (rng() < 0.62 ? 'normal' : rng() < 0.78 ? 'elite' : rng() < 0.97 ? 'boss' : 'worldBoss');
    var level = clamp(Math.round(1 + realm * 6 + ri(rng, -2, 6) + (tierName === 'boss' ? 4 : tierName === 'worldBoss' ? 10 : 0)), 1, 120);
    var regions = arr('REGIONS').filter(function (r) { return (r.reqRealmIdx || 0) <= realm + 1; });
    var region = (ctx && ctx.regionId && arr('REGIONS').filter(function (r) { return r.id === ctx.regionId; })[0]) ||
      (regions.length ? pick(rng, regions) : null);
    var name = makeName(state, 'monster', CORES.monster, rng);
    var tierMult = tierName === 'normal' ? 1 : tierName === 'elite' ? 2.2 : tierName === 'boss' ? 5 : 12;
    var atk = 6.5 * Math.pow(1.108, level) * Math.sqrt(tierMult) * clamp(0.9 + (rarity.mult - 1) * 0.1, 0.9, 1.15);
    var loot = [{ id: 'spiritStone', chance: 0.9, min: Math.round(5 * Math.pow(1.11, level)), max: Math.round(15 * Math.pow(1.11, level)) },
      { id: 'beastCore', chance: 0.25, min: 1, max: 1 + Math.floor(level / 25) }];
    var mats = arr('ITEMS').filter(function (i) { return i.type === 'material' && i.tier <= 1 + Math.floor(realm / 2) + 1; });
    if (mats.length) loot.push({ id: pick(rng, mats).id, chance: 0.18, min: 1, max: 1 });
    return { id: nextId(state, 'monster', rng), name: name, regionId: region ? region.id : 'desa-fana',
      tier: tierName, level: level, rarity: rarity.id,
      stats: { hp: Math.round(9.5 * atk * Math.sqrt(tierMult)), atk: Math.round(atk), def: Math.round(atk * 0.45),
        speed: ri(rng, 6, 14) + Math.floor(level / 8), crit: round2(0.03 + rng() * 0.1) },
      loot: loot, exp: Math.round(25 * Math.pow(1.11, level) * tierMult),
      shape: pick(rng, SHAPES), color: hsl(rng), element: pick(rng, ELEMENTS),
      desc: name + ' yang baru muncul' + (region ? ' di ' + region.name : '') + '; dunia belum lama mengenalnya.', generated: true };
  }

  var QUEST_KINDS = [['kill', 'Membasmi Beast', 5, 30], ['explore', 'Menjelajah Wilayah', 2, 10],
    ['alchemy', 'Meracik Pil', 1, 8], ['craft', 'Menempa Perlengkapan', 1, 6], ['sectMission', 'Misi Sekte', 1, 8],
    ['cultivateSec', 'Berkultivasi', 300, 3600], ['companionTalk', 'Berbicara dengan Companion', 1, 6],
    ['beastFeed', 'Memberi Makan Beast', 1, 10], ['marketBuy', 'Berbelanja di Market', 1, 8], ['breakthrough', 'Breakthrough', 1, 3]];
  function genQuest(state, rng, ctx) {
    var realm = realmOf(state, ctx);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var qk = pick(rng, QUEST_KINDS);
    var qty = ri(rng, qk[2], qk[3]);
    var name = qk[1] + ' ' + pick(rng, PREFIX) + ' ' + pick(rng, SUFFIX);
    if (nameTaken(state, 'quest', name)) name = makeName(state, 'quest', [qk[1]], rng);
    var reward = { spiritStone: Math.round(150 * Math.pow(3.2, realm) * rarity.mult * jitter(rng, 0.2)) };
    if (rng() < 0.6) reward[pick(rng, ['spiritHerb', 'beastCore', 'merit', 'reputation'])] = Math.round((3 + realm * 2) * rarity.mult);
    if (rarity.id === 'mythic' || rarity.id === 'immortal' || rarity.id === 'divine') reward.spiritJade = Math.round(5 * rarity.mult * (realm + 1));
    return { id: nextId(state, 'quest', rng), name: name,
      type: pick(rng, ['side', 'side', 'daily', 'weekly', 'hidden']),
      desc: name + ' — permintaan baru yang muncul dari dunia yang hidup. Selesaikan ' + qty + ' kali untuk hadiahnya.',
      objective: { kind: qk[0], target: null, qty: qty }, reward: reward, reqRealmIdx: clamp(realm - ri(rng, 0, 1), 0, 15),
      rarity: rarity.id, story: 'Quest ciptaan dunia; tidak ada yang tahu siapa yang pertama memintanya.', generated: true };
  }

  function genTitle(state, rng, ctx) {
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var name = makeName(state, 'title', CORES.title, rng);
    var idx = RARITIES.indexOf(rarity);
    return { id: nextId(state, 'title', rng), name: name, rarity: rarity.id,
      bonus: { cult: round2(clamp(1.01 + idx * 0.035 + rng() * 0.02, 1, 1.35)),
               atk: round2(clamp(1.01 + idx * 0.03 + rng() * 0.02, 1, 1.3)) },
      desc: 'Gelar yang baru dikenal dunia; orang mulai menyebut namamu bersamanya.',
      source: 'Ditemukan dunia melalui perbuatan dan gosip.', generated: true };
  }

  var BEAST_GRADES = ['Langka', 'Epik', 'Legendaris', 'Mitik', 'Ilahi'];
  function genBeast(state, rng, ctx) {
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var gradeIdx = clamp(Math.round(RARITIES.indexOf(rarity) * 0.7 + (rng() < 0.3 ? 1 : 0)), 0, 4);
    var element = pick(rng, ELEMENTS);
    var core = pick(rng, CORES.beast);
    var name = core + ' ' + pick(rng, PREFIX) + ' ' + element;
    if (nameTaken(state, 'beast', name)) name = makeName(state, 'beast', CORES.beast, rng, element);
    var hp = Math.round(120 * Math.pow(1.8, gradeIdx) * jitter(rng, 0.1));
    var atk = Math.round(14 * Math.pow(1.8, gradeIdx) * jitter(rng, 0.1));
    return { id: nextId(state, 'beast', rng), name: name, grade: BEAST_GRADES[gradeIdx], element: element,
      shape: pick(rng, SHAPES), rarity: rarity.id,
      desc: name + ' — beast spiritual kelas ' + BEAST_GRADES[gradeIdx].toLowerCase() + ' berelemen ' + element.toLowerCase() + ', spesies yang baru dikenal dunia.',
      baseStats: { hp: hp, atk: atk, def: Math.round(atk * 0.57), speed: 12 + gradeIdx * 2 + ri(rng, 0, 3) },
      skills: ['Serangan ' + element, 'Aura ' + core, pick(rng, CORES.skill) + ' ' + pick(rng, SUFFIX)],
      evolutions: [name + ' Muda', name + ' Dewasa', name + ' Agung'],
      color: hsl(rng, 65, 55), generated: true };
  }

  function genSect(state, rng, ctx) {
    var realm = realmOf(state, ctx);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var tier = clamp(1 + Math.floor(realm * 0.7) + ri(rng, -1, 2), 1, 10);
    var specialty = pick(rng, SPECIALTIES);
    var name = pick(rng, CORES.sect) + ' ' + pick(rng, PREFIX) + ' ' + pick(rng, SUFFIX);
    if (nameTaken(state, 'sect', name)) name = makeName(state, 'sect', CORES.sect, rng);
    var philosophy = pick(rng, PHILOSOPHY_A) + ' ' + pick(rng, PHILOSOPHY_B);
    var skills = arr('SKILLS').filter(function (s) { return (s.reqRealmIdx || 0) <= realm + 2; });
    var bonus = { cult: round2(clamp(1 + tier * 0.028 + (rarity.mult - 1) * 0.02, 1, 1.3)),
                  atk: round2(clamp(1 + tier * 0.04 + (rarity.mult - 1) * 0.03, 1, 1.45)) };
    if (specialty === 'Beast') bonus.beast = round2(clamp(1 + tier * 0.04, 1, 1.45));
    if (specialty === 'Alchemy') bonus.alchemy = round2(clamp(1 + tier * 0.04, 1, 1.45));
    return { id: nextId(state, 'sect', rng), name: name, philosophy: philosophy, leader: personName(rng),
      specialty: specialty, tier: tier, rarity: rarity.id,
      desc: name + ' — sekte yang baru berdiri berspesialisasi ' + specialty.toLowerCase() + '. ' + philosophy,
      reqRealm: clamp(tier - 2, 0, 15), reqRealmIdx: clamp(tier - 2, 0, 15), bonus: bonus,
      skills: skills.length ? [pick(rng, skills).id, pick(rng, skills).id] : [], color: hsl(rng, 65, 55), generated: true };
  }

  function genClan(state, rng, ctx) {
    var realm = realmOf(state, ctx);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var tier = clamp(1 + Math.floor(realm * 0.7) + ri(rng, -1, 2), 1, 10);
    var element = pick(rng, ELEMENTS);
    var specialty = pick(rng, SPECIALTIES);
    var family = pick(rng, SURNAMES);
    var name = 'Klan ' + family + ' ' + pick(rng, PREFIX) + ' ' + pick(rng, SUFFIX);
    if (nameTaken(state, 'clan', name)) name = makeName(state, 'clan', CORES.clan, rng, element);
    var members = Math.round(80 * Math.pow(1.55, tier) * jitter(rng, 0.3));
    return { id: nextId(state, 'clan', rng), name: name, patriarch: personName(rng) + ' ' + family,
      element: element, specialty: specialty, tier: tier, rarity: rarity.id,
      desc: name + ' — keluarga kultivator berelemen ' + element.toLowerCase() + ' yang baru naik daun dalam ' + specialty.toLowerCase() + '.',
      reqRealmIdx: clamp(tier - 2, 0, 15),
      bonus: { cult: round2(clamp(1 + tier * 0.018 + (rarity.mult - 1) * 0.015, 1, 1.2)),
               atk: round2(clamp(1 + tier * 0.022, 1, 1.25)),
               prod: round2(clamp(1 + tier * 0.038, 1, 1.4)) },
      members: members, power: Math.round(members * 21 * Math.pow(1.6, tier) * jitter(rng, 0.2)),
      color: hsl(rng, 55, 55), generated: true };
  }

  function genRegion(state, rng, ctx) {
    var realm = realmOf(state, ctx);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var biome = pick(rng, BIOMES);
    var name = makeName(state, 'regionDiscovery', CORES.region, rng);
    var hue = ri(rng, 0, 359);
    var resources = [];
    while (resources.length < 3) { var r = pick(rng, RES_POOL); if (resources.indexOf(r) < 0) resources.push(r); }
    return { id: nextId(state, 'regionDiscovery', rng), name: name,
      desc: 'Wilayah yang baru ditemukan dunia; belum ada peta yang menggambarkannya dengan benar.',
      reqRealmIdx: clamp(realm + ri(rng, -1, 1), 0, 15),
      threat: clamp(1 + realm * 2 + ri(rng, 0, 4), 1, 40), resources: resources,
      monsters: [], bossId: null, rarity: rarity.id,
      sky: ['hsl(' + hue + ',55%,16%)', 'hsl(' + ((hue + 40) % 360) + ',65%,34%)', 'hsl(' + ((hue + 80) % 360) + ',70%,55%)'],
      ground: 'hsl(' + ((hue + 120) % 360) + ',35%,22%)', accent: hsl(rng, 85, 65),
      secret: 'Area rahasia ' + name + ': ' + pick(rng, ['formasi kuno yang hanya terbuka bagi yang beruntung.',
        'makam kultivator yang namanya terhapus waktu.', 'mata air roh yang belum pernah disentuh.',
        'taman herba yang dijaga beast tua.', 'reruntuhan gerbang menuju tempat lain.']),
      biome: biome, seed: Math.floor(rng() * 1e9), landmark: pick(rng, LANDMARKS), generated: true };
  }

  function genRecipe(state, rng, ctx) {
    var tier = tierOf(state, ctx, rng);
    var rarity = rollRarity(rng, ctx && ctx.luck);
    var pills = arr('ITEMS').filter(function (i) { return i.type === 'pill' && i.tier <= tier + 1; });
    var pill = pills.length && rng() < 0.7 ? pick(rng, pills) : null;
    var embedded = null;
    if (!pill) { embedded = genPill(state, rng, Object.assign({}, ctx, { tier: tier })); pill = embedded; }
    var ingredients = { spiritHerb: Math.round(5 * Math.pow(2.1, tier - 1) * jitter(rng, 0.2)) };
    if (tier >= 2) ingredients.beastCore = tier - 1;
    if (tier >= 4) ingredients.mysticEssence = tier - 2;
    if (tier >= 6) ingredients.immortalStone = tier - 4;
    var recipeName = 'Resep ' + pill.name;
    if (nameTaken(state, 'recipe', recipeName)) recipeName += ' Varian ' + pick(rng, PREFIX) + ' ' + pick(rng, SUFFIX);
    if (nameTaken(state, 'recipe', recipeName)) recipeName += ' Jilid ' + ri(rng, 2, 999);
    var obj = { id: nextId(state, 'recipe', rng), name: recipeName, pillItemId: pill.id,
      ingredients: ingredients, reqRealmIdx: clamp((tier - 1) * 2, 0, 15),
      timeSec: 60 * Math.pow(2, tier - 1), success: round2(clamp(0.92 - tier * 0.035, 0.5, 0.95)),
      rarity: rarity.id, desc: 'Meracik ' + pill.name + ' di tungku alchemy; resep yang baru ditemukan dunia.', generated: true };
    if (embedded) obj._pill = embedded;
    return obj;
  }

  var GENERATORS = { item: genItem, pill: genPill, equipment: genEquipment, technique: genTechnique,
    skill: genSkill, monster: genMonster, quest: genQuest, title: genTitle, beast: genBeast,
    sect: genSect, clan: genClan, regionDiscovery: genRegion, recipe: genRecipe };

  function generate(state, kind, rng, ctx) {
    rng = rng || Math.random;
    state = state || {};
    ensure(state);
    if (!GENERATORS[kind]) kind = 'item';
    return GENERATORS[kind](state, rng, ctx || {});
  }

  function inject(kind, obj) {
    var key = KIND_ARRAY[kind];
    if (!key) return false;
    var d = DATA();
    if (!Array.isArray(d[key])) d[key] = [];
    for (var i = 0; i < d[key].length; i++) if (d[key][i].id === obj.id) return false;
    d[key].push(obj);
    return true;
  }
  function register(state, kind, obj) {
    ensure(state);
    if (!obj || !KIND_ARRAY[kind]) return obj;
    if (obj._pill) { register(state, 'pill', obj._pill); delete obj._pill; }
    var exists = state.generated[kind].some(function (o) { return o.id === obj.id; });
    if (!exists) state.generated[kind].push(obj);
    inject(kind, obj);
    if (kind === 'monster' && obj.regionId) {
      var region = arr('REGIONS').filter(function (r) { return r.id === obj.regionId; })[0];
      if (region && Array.isArray(region.monsters) && region.monsters.indexOf(obj.id) < 0) region.monsters.push(obj.id);
    }
    return obj;
  }
  function restore(state) {
    ensure(state);
    var count = 0;
    KINDS.forEach(function (kind) {
      state.generated[kind].forEach(function (obj) { if (inject(kind, obj)) count++; });
    });
    return count;
  }

  var CONTEXTS = {
    explore: { chance: 0.18, kinds: ['item', 'monster', 'regionDiscovery', 'quest', 'beast', 'equipment', 'title'] },
    alchemy: { chance: 0.12, kinds: ['pill', 'recipe', 'item'] },
    craft: { chance: 0.12, kinds: ['equipment', 'item', 'technique'] },
    breakthrough: { chance: 0.25, kinds: ['technique', 'skill', 'title', 'sect', 'clan'] },
    world: { chance: 0.08, kinds: ['sect', 'clan', 'monster', 'quest', 'regionDiscovery', 'beast', 'item'] },
    market: { chance: 0.10, kinds: ['item', 'pill', 'equipment', 'quest'] }
  };
  var NEWS = {
    item: ['Sebuah benda baru dikenal dunia: {name}. Para pedagang mulai membicarakannya.',
      'Di pasar, orang berbisik tentang {name} yang belum pernah ada di katalog mana pun.'],
    pill: ['Pil baru berhasil diracik untuk pertama kalinya: {name}.',
      'Aroma {name} tercium dari tungku alchemy; resepnya belum tertulis di kitab mana pun.'],
    equipment: ['Perlengkapan baru lahir dari tempaan dan takdir: {name}.',
      'Para penempa mengerumuni {name}; bentuknya belum pernah dibuat sebelumnya.'],
    technique: ['Teknik kultivasi baru ditemukan: {name}. Sekte-sekte mulai berebut mempelajarinya.',
      'Seorang pertapa meninggalkan catatan tentang {name} sebelum menghilang.'],
    skill: ['Jurus baru tercipta: {name}. Arena mulai membicarakannya.',
      'Saksi mata melihat jurus yang belum pernah ada: {name}.'],
    monster: ['Beast baru muncul di dunia: {name}. Pemburu mulai memasang perangkap.',
      'Jejak aneh ditemukan; para tetua menamainya {name}.'],
    quest: ['Permintaan baru menyebar dari mulut ke mulut: {name}.',
      'Papan pengumuman memuat tugas yang tak ada pengirimnya: {name}.'],
    title: ['Gelar baru mulai disebut orang: {name}.',
      'Para pencerita warung teh menciptakan sebutan baru: {name}.'],
    beast: ['Spesies beast baru dikenal dunia: {name}.',
      'Telur aneh menetas di alam liar; anaknya dinamai {name}.'],
    sect: ['Sekte baru berdiri: {name}. Murid-murid mulai berdatangan.',
      'Bendera baru berkibar di pegunungan: {name} resmi berdiri.'],
    clan: ['Klan baru naik daun: {name}. Keluarga-keluarga lama mulai waspada.',
      'Nama {name} mulai disebut dalam perjamuan para patriark.'],
    regionDiscovery: ['Wilayah baru ditemukan: {name}. Para penjelajah berebut memetakannya.',
      'Kabut yang menutupi {name} akhirnya terangkat.'],
    recipe: ['Resep baru ditemukan: {name}. Para alkemis mengantre menyalinnya.',
      'Catatan resep {name} muncul di pasar gelap.']
  };

  function maybeDiscover(state, context, rng) {
    rng = rng || Math.random;
    ensure(state);
    var cfg = CONTEXTS[context] || CONTEXTS.world;
    if (rng() >= cfg.chance) return null;
    var kind = pick(rng, cfg.kinds);
    var obj = generate(state, kind, rng, { luck: 0.04 });
    register(state, kind, obj);
    if (kind === 'regionDiscovery') {
      for (var i = 0; i < 2; i++) {
        var m = generate(state, 'monster', rng, { regionId: obj.id, monsterTier: 'normal' });
        register(state, 'monster', m);
      }
      var boss = generate(state, 'monster', rng, { regionId: obj.id, monsterTier: 'boss' });
      register(state, 'monster', boss);
      obj.bossId = boss.id;
    }
    var granted = false;
    if ((kind === 'item' || kind === 'pill') && rng() < 0.7) {
      state.inventory = state.inventory || {};
      state.inventory[obj.id] = (state.inventory[obj.id] || 0) + 1;
      granted = true;
    } else if (kind === 'equipment' && rng() < 0.5) {
      state.equipment = state.equipment || { owned: {}, equipped: {} };
      state.equipment.owned = state.equipment.owned || {};
      if (!state.equipment.owned[obj.id]) state.equipment.owned[obj.id] = { enhance: 0, refine: 0, enchant: 0 };
      granted = true;
    } else if (kind === 'title' && rng() < 0.5) {
      state.titles = state.titles || [];
      if (state.titles.indexOf(obj.id) < 0) state.titles.push(obj.id);
      granted = true;
    }
    var news = pick(rng, NEWS[kind]).replace('{name}', obj.name) +
      (granted ? ' Dan entah bagaimana, ia kini menjadi milikmu.' : '');
    if (Array.isArray(state.log)) {
      state.log.push({ t: Date.now(), text: news, kind: 'genesis' });
      if (state.log.length > 80) state.log = state.log.slice(-80);
    }
    return { kind: kind, obj: obj, news: news, granted: granted };
  }

  function combinationSpace() {
    var P = PREFIX.length, S = SUFFIX.length, E = ELEMENTS.length, R = RARITIES.length, T = 7;
    function space(coreCount, extra) { return P * S * E * R * T * coreCount * (extra || 1); }
    var out = {
      item: space(CORES.item.length + CORES.consumable.length + CORES.book.length + CORES.treasure.length + CORES.token.length + CORES.egg.length),
      pill: CORES.pill.length * P * T * R,
      equipment: space(13, 11),
      technique: space(CORES.technique.length),
      skill: space(CORES.skill.length, 7),
      monster: space(CORES.monster.length, 4),
      quest: QUEST_KINDS.length * P * S * R,
      title: space(CORES.title.length),
      beast: CORES.beast.length * P * E * BEAST_GRADES.length * R,
      sect: CORES.sect.length * P * S * SPECIALTIES.length * PHILOSOPHY_A.length * PHILOSOPHY_B.length * R,
      clan: SURNAMES.length * P * S * E * SPECIALTIES.length * R,
      regionDiscovery: space(CORES.region.length, BIOMES.length),
      recipe: CORES.pill.length * P * T * R
    };
    out.total = KINDS.reduce(function (sum, k) { return sum + out[k]; }, 0);
    return out;
  }

  POE.Genesis = { generate: generate, register: register, restore: restore, ensure: ensure,
    maybeDiscover: maybeDiscover, combinationSpace: combinationSpace, KINDS: KINDS.slice() };
  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
