'use strict';
/* PATH OF ETERNITY — Dunia Hidup: ingatan NPC, peristiwa dunia, siklus hidup NPC.
   NPC mengingat pemain, gosip, dan dunianya; NPC menua, wafat, dan digantikan
   generasi baru yang dibangkitkan prosedural. Semua teks orisinal. */
(function () {
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));

  var DAY_SEC = 600; // 1 hari dunia = 10 menit nyata
  var SEASONS = ['Musim Semi Roh', 'Musim Panas Api', 'Musim Gugur Emas', 'Musim Dingin Giok'];
  var WEATHER = [
    { id: 'cerah', name: 'langit cerah berawan tipis', w: 30 },
    { id: 'hujan-qi', name: 'hujan qi lembut', w: 14 },
    { id: 'kabut', name: 'kabut roh tebal', w: 12 },
    { id: 'angin', name: 'angin gunung kencang', w: 12 },
    { id: 'hujan', name: 'hujan deras', w: 10 },
    { id: 'petir', name: 'badai petir jauh', w: 6 },
    { id: 'salju', name: 'salju roh turun perlahan', w: 5 },
    { id: 'pelangi', name: 'pelangi ganda di ufuk', w: 4 },
    { id: 'gerhana-qi', name: 'arus qi bergejolak aneh', w: 4 },
    { id: 'bintang', name: 'hujan bintang semalam suntuk', w: 3 }
  ];
  var MOODS = ['tenang', 'bersemangat', 'gelisah', 'bangga', 'lelah', 'penasaran', 'waspada', 'gembira', 'melankolis', 'berambisi', 'santai', 'murung'];
  var GOALS = [
    'menembus realm berikutnya sebelum musim berganti', 'mengumpulkan batu roh untuk membeli pil',
    'mencari tanaman roh langka di pegunungan', 'melatih murid barunya', 'menempa senjata pusaka keluarga',
    'berdamai dengan rival lamanya', 'membuka toko kecil di pasar kultivator', 'mempelajari formasi kuno',
    'menangkap beast roh untuk pendamping', 'menyelesaikan dendam lama klannya', 'menulis kitab pengalaman hidupnya',
    'mencari warisan leluhur yang hilang', 'menaikkan jabatan di faksinya', 'menyembuhkan luka lama akibat tribulation',
    'mengantar barang berharga antarwilayah', 'bermeditasi di tempat sepi selama sebulan', 'mencari pasangan kultivasi',
    'mengumpulkan inti beast untuk alchemy', 'memperbaiki atap kediamannya', 'mengajari anak-anak desa membaca kitab'
  ];
  var LIFESPAN = [80, 130, 220, 420, 700, 1100, 1800, 3000, 5000, 8000, 15000, 30000, 60000, 120000, 300000, 1000000];
  var DEED_WEIGHT = { breakthroughRealm: 8, tribulation: 10, bossKill: 7, worldBoss: 12, arenaStreak: 6, rankUp: 6, divinePill: 7, immortalCraft: 7, beastEvolve: 6, soulbound: 5, storyQuest: 8, wealth: 4, sectWar: 9, exploreSecret: 6 };
  var DEED_TEXT = {
    breakthroughRealm: 'menembus realm baru', tribulation: 'bertahan dari tribulation langit', bossKill: 'menumbangkan boss wilayah',
    worldBoss: 'mengalahkan world boss', arenaStreak: 'meraih rentetan kemenangan arena', rankUp: 'naik jabatan besar',
    divinePill: 'meracik pil kualitas Divine', immortalCraft: 'menempa perlengkapan tingkat dewa', beastEvolve: 'mengevolusikan beast rohnya',
    soulbound: 'mencapai ikatan Soulbound dengan companion', storyQuest: 'menyelesaikan babak besar cerita dunia',
    wealth: 'mengumpulkan kekayaan mencolok', sectWar: 'memenangkan perang sekte', exploreSecret: 'menemukan area rahasia kuno'
  };

  function rngFn(rng) { return typeof rng === 'function' ? rng : Math.random; }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }
  function chance(r, p) { return r() < p; }
  function hashStr(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seeded(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function data() { return POE.DATA || {}; }
  function arr(k) { var d = data()[k]; return Array.isArray(d) ? d : []; }
  function realmName(idx) { var r = arr('REALMS')[idx]; return r ? r.name : ['Mortal', 'Qi Refining', 'Foundation Establishment', 'Golden Core', 'Nascent Soul'][idx] || 'realm tinggi'; }
  function regionById(id) { return arr('REGIONS').find(function (x) { return x.id === id; }) || null; }
  function orgName(kind, r) {
    var list = arr(kind === 'clan' ? 'CLANS' : 'SECTS');
    if (list.length) return pick(r, list).name;
    return kind === 'clan' ? pick(r, ['Klan Anggara', 'Klan Wijaya', 'Klan Prameswari']) : pick(r, ['Sekte Pedang Langit', 'Sekte Teratai Emas', 'Sekte Bulan Bayangan']);
  }
  function regionName(r) {
    var list = arr('REGIONS');
    return list.length ? pick(r, list).name : pick(r, ['Desa Fana', 'Hutan Azure', 'Gunung Roh']);
  }

  /* ---------- pembangkit NPC prosedural ---------- */
  var SURNAMES = ['Anggara', 'Wijaya', 'Prameswari', 'Kusuma', 'Nugraha', 'Saputra', 'Hartawan', 'Mahardika', 'Puspita', 'Rahardjo', 'Salim', 'Tanuwijaya', 'Limanto', 'Hartono', 'Gunawan', 'Santoso', 'Halim', 'Wibowo', 'Nugroho', 'Pramudya', 'Laksana', 'Cahyadi', 'Firmansyah', 'Hidayat', 'Nugraheni', 'Setiawan', 'Kurniawan', 'Pranata', 'Yudhistira', 'Ardiansyah', 'Ferdinand', 'Valiant', 'Aurora', 'Baskara', 'Candra', 'Dirgantara', 'Erlangga', 'Fajar', 'Galih', 'Hakim', 'Irawan', 'Jatmika', 'Kartika', 'Lesmana', 'Mahesa', 'Nareswara', 'Oktaviani', 'Permata', 'Raksasa', 'Surya', 'Tirtayasa', 'Utama', 'Wicaksana', 'Yasa', 'Zahra', 'Angkasa', 'Bayu', 'Cakrawala', 'Dewangga', 'Elang'];
  var GIVEN = ['Arka', 'Bima', 'Citra', 'Damar', 'Elisa', 'Fikri', 'Gita', 'Hadi', 'Intan', 'Jaya', 'Kirana', 'Laras', 'Made', 'Nadia', 'Oka', 'Putri', 'Raka', 'Sinta', 'Tegar', 'Umi', 'Vina', 'Wira', 'Yuda', 'Zahra', 'Agung', 'Bulan', 'Cahya', 'Dewi', 'Eko', 'Fitri', 'Galang', 'Hana', 'Ilham', 'Juwita', 'Krisna', 'Laksmi', 'Maya', 'Nanda', 'Oscar', 'Pandu', 'Ratna', 'Satria', 'Tania', 'Umar', 'Vera', 'Wulan', 'Yoga', 'Zaki', 'Ananda', 'Bagas', 'Cakra', 'Dian', 'Erlin', 'Farhan', 'Gilang', 'Hesti', 'Indra', 'Joko', 'Kania', 'Lintang', 'Mega', 'Naufal', 'Olivia', 'Prama', 'Rania', 'Sekar', 'Tirta', 'Utari', 'Vicky', 'Wahyu', 'Yani', 'Zidan', 'Alya', 'Bayu', 'Celine', 'Dimas', 'Elang', 'Fanya', 'Guntur', 'Hilda'];
  var EPITHETS = ['Si Pedang Tenang', 'Penjaga Gerbang', 'Pemburu Kabut', 'Si Tangan Emas', 'Penjaga Lentera', 'Si Mata Elang', 'Pengembara Sunyi', 'Si Kaki Angin', 'Penempa Fajar', 'Si Hati Giok', 'Pembaca Bintang', 'Si Suara Lonceng', 'Penjaga Sungai', 'Si Bayangan Bulan', 'Peracik Embun', 'Si Tinju Batu', 'Penunggang Bangau', 'Si Rambut Perak', 'Penjaga Perpustakaan', 'Si Lidah Madu', 'Pemburu Beast', 'Si Api Kecil', 'Penjaga Makam Kuno', 'Si Langkah Seribu', 'Peramal Pasar', 'Si Jubah Hijau', 'Penjaga Menara', 'Si Senyum Tipis', 'Pengumpul Herba', 'Si Mata Air', 'Penjaga Jembatan', 'Si Awan Berjalan', 'Pembuat Formasi', 'Si Guntur Kecil', 'Penjaga Hutan', 'Si Bintang Jatuh', 'Peramu Teh Roh', 'Si Pisau Dapur', 'Penjaga Kandang Beast', 'Si Ombak Tenang'];
  var ROLES = ['Kepala Desa', 'Pedagang Keliling', 'Penempa', 'Peracik Pil', 'Penjaga Gerbang', 'Guru Kultivasi', 'Pemburu Beast', 'Penjaga Perpustakaan', 'Pengembara', 'Tetua Klan', 'Murid Sekte', 'Pengawal Karavan', 'Petani Herba Roh', 'Peramal', 'Penjaga Makam Kuno', 'Pemilik Kedai Teh', 'Pembuat Formasi', 'Pengumpul Material', 'Penyembuh', 'Penjaga Beast', 'Kurir Antarwilayah', 'Penulis Kronik', 'Pemain Guqin', 'Nelayan Danau Roh'];
  var BG_ORIGIN = ['lahir di desa kecil di kaki gunung', 'keturunan keluarga pedagang batu roh', 'anak yatim yang diangkat tetua sekte', 'berasal dari klan yang hampir punah', 'tumbuh di pasar kultivator yang ramai', 'lahir di keluarga penempa turun-temurun', 'dibesarkan pertapa di hutan bambu', 'berasal dari kota pelabuhan yang jauh', 'anak penjaga gerbang wilayah', 'keturunan peracik pil terkenal', 'tumbuh di asrama murid luar sekte', 'berasal dari suku pemburu beast', 'lahir saat hujan bintang di atas desanya', 'dibesarkan neneknya yang mantan kultivator', 'berasal dari keluarga petani herba roh', 'anak kurir antarwilayah', 'tumbuh di menara penjaga perbatasan', 'keturunan penulis kronik dunia', 'berasal dari kampung nelayan danau roh', 'dibesarkan di kedai teh langganan kultivator', 'anak pembuat formasi keliling', 'berasal dari keluarga pengawal karavan', 'tumbuh di perpustakaan kuno berdebu', 'keturunan penjaga makam leluhur', 'lahir di keluarga pemain guqin', 'dibesarkan beast roh tua di pegunungan', 'berasal dari dusun yang pernah diserang beast', 'anak penyembuh desa', 'tumbuh di bengkel tempa ayahnya', 'berasal dari keluarga peramal bintang'];
  var BG_EVENT = ['pernah selamat dari serangan beast saat kecil', 'kehilangan kakaknya dalam perang sekte', 'menemukan kitab rusak di reruntuhan', 'pernah ditolong kultivator misterius', 'gagal breakthrough dua kali dan bangkit lagi', 'memenangkan turnamen kecil di desanya', 'pernah tersesat sebulan di hutan roh', 'menyaksikan tribulation tetua dari jauh', 'pernah bekerja untuk klan besar lalu keluar', 'menyelamatkan karavan dari perampok', 'menemukan telur beast yang menetas di tangannya', 'pernah ditipu pedagang pasar gelap', 'bertemu companion legendaris sekali seumur hidup', 'mengalami gerhana qi yang mengubah root-nya', 'pernah menjadi murid luar lalu dikeluarkan', 'menemukan mata air roh tersembunyi', 'kehilangan seluruh hartanya karena wabah beast', 'pernah mengantar pil ke wilayah berbahaya', 'dikejar rivalnya bertahun-tahun', 'menemukan peta makam kuno', 'pernah bermeditasi setahun di gua', 'menyembuhkan tetua yang sekarat', 'gagal masuk sekte impiannya', 'pernah melihat naga melintas di langit', 'membantu memadamkan kebakaran pasar', 'pernah ditawari jadi pewaris klan lain', 'menemukan pedang patah berukir kuno', 'selamat dari badai petir tribulation orang lain', 'pernah berdagang sampai ke benua abadi', 'menguburkan gurunya dengan tangannya sendiri'];
  var BG_DREAM = ['bermimpi mendirikan sekte kecilnya sendiri', 'ingin melihat Celestial Realm sekali saja', 'bertekad membangkitkan nama keluarganya', 'ingin hidup tenang tanpa perang', 'bermimpi meracik pil Divine pertamanya', 'ingin menempa senjata yang dikenang dunia', 'bertekad melindungi desanya dari beast', 'ingin menulis kronik lengkap dunia kultivasi', 'bermimpi menangkap beast legendaris', 'ingin membalas budi pada penolongnya', 'bertekad menembus Golden Core sebelum tua', 'ingin membuka kedai teh terbaik sewilayah', 'bermimpi berkeliling 50 wilayah dunia', 'ingin menemukan warisan leluhurnya', 'bertekad menjadi tetua yang disegani', 'ingin menyembuhkan penyakit lama ibunya', 'bermimpi melihat hujan bintang sekali lagi', 'ingin mengajari seribu murid', 'bertekad berdamai dengan masa lalunya', 'ingin hidup seribu tahun', 'bermimpi namanya disebut dalam gosip pasar', 'ingin membangun jembatan antarwilayah', 'bertekad mengalahkan rival lamanya secara terhormat', 'ingin menemukan pasangan kultivasi sehidup semati', 'bermimpi memiliki kediaman di gunung roh', 'ingin memetakan area rahasia dunia', 'bertekad tidak mengulangi kesalahan gurunya', 'ingin pensiun sebagai legenda setempat', 'bermimpi mendengar guqin dari surga', 'ingin membuktikan root biasa pun bisa abadi'];
  var ROOT_W = [['metal', 13], ['wood', 13], ['water', 13], ['fire', 13], ['earth', 13], ['wind', 9], ['lightning', 7], ['ice', 7], ['yin', 5], ['yang', 5], ['chaos', 0.1]];
  var QUAL_W = [['common', 42], ['uncommon', 28], ['rare', 17], ['epic', 8], ['legendary', 3.5], ['mythic', 1.5]];

  function weighted(r, pairs) {
    var total = pairs.reduce(function (s, p) { return s + p[1]; }, 0), x = r() * total;
    for (var i = 0; i < pairs.length; i++) { x -= pairs[i][1]; if (x <= 0) return pairs[i][0]; }
    return pairs[pairs.length - 1][0];
  }
  function trait(r) { return Math.max(0, Math.min(100, Math.round((r() + r() + r()) / 3 * 100))); }

  function generationSpace() {
    var names = SURNAMES.length * GIVEN.length * (EPITHETS.length + 1);
    var traits = Math.pow(101, 5);
    var backgrounds = BG_ORIGIN.length * BG_EVENT.length * BG_DREAM.length;
    var roots = ROOT_W.length * QUAL_W.length;
    var total = names * traits * backgrounds * roots * ROLES.length;
    return { names: names, traits: traits, backgrounds: backgrounds, rootCombos: roots, roles: ROLES.length, total: total };
  }

  function ensure(state) {
    if (!state.world || typeof state.world !== 'object') state.world = {};
    var w = state.world;
    if (typeof w.dayCount !== 'number') w.dayCount = 1;
    if (typeof w.dayProgress !== 'number') w.dayProgress = 0;
    if (typeof w.season !== 'string') w.season = SEASONS[Math.floor((w.dayCount - 1) / 90) % 4];
    if (!w.weather || typeof w.weather !== 'object') w.weather = { id: 'cerah', name: WEATHER[0].name };
    if (!Array.isArray(w.events)) w.events = [];
    if (!Array.isArray(w.chronicle)) w.chronicle = [];
    if (!w.regionThreat || typeof w.regionThreat !== 'object') w.regionThreat = {};
    if (!w.sectRelations || typeof w.sectRelations !== 'object') w.sectRelations = {};
    if (typeof w.marketMood !== 'number') w.marketMood = 0; // -100 lesu .. +100 bergairah
    if (typeof w.lastTickDay !== 'number') w.lastTickDay = w.dayCount;
    if (!w.deadNpcIds || typeof w.deadNpcIds !== 'object') w.deadNpcIds = {};
    if (!Array.isArray(w.generatedNpcs)) w.generatedNpcs = [];
    if (typeof w.npcCounter !== 'number') w.npcCounter = 0;
    if (!state.npcMind || typeof state.npcMind !== 'object') state.npcMind = {};
    return w;
  }

  function mindFor(state, npc) {
    ensure(state);
    var m = state.npcMind[npc.id];
    if (!m) {
      var sr = seeded(hashStr(npc.id));
      var realmIdx = typeof npc.realmIdx === 'number' ? npc.realmIdx
        : Math.min(6, Math.floor(Math.pow(sr(), 2) * 7));
      var life = LIFESPAN[realmIdx] || 80;
      m = state.npcMind[npc.id] = {
        met: false, talks: 0, lastSeenDay: null, firstRealmIdx: null, opinion: 0,
        mood: pick(sr, MOODS), goal: pick(sr, GOALS),
        locationRegionId: npc.regionId || null, memories: [], heard: [], recentLines: [],
        realmIdx: realmIdx, age: typeof npc.age === 'number' ? npc.age : Math.round(life * (0.18 + sr() * 0.55)),
        gen: npc.gen || 1, alive: true
      };
    }
    if (!Array.isArray(m.memories)) m.memories = [];
    if (!Array.isArray(m.heard)) m.heard = [];
    if (!Array.isArray(m.recentLines)) m.recentLines = [];
    return m;
  }

  function addMemory(m, state, kind, text, weight) {
    m.memories.push({ t: state.world.dayCount, kind: kind, text: text, weight: weight || 1 });
    if (m.memories.length > 30) {
      m.memories.sort(function (a, b) { return (b.weight - a.weight) || (b.t - a.t); });
      m.memories = m.memories.slice(0, 30);
    }
  }

  function livingNpcs(state) {
    ensure(state);
    var base = arr('NPCS').filter(function (n) { return !state.world.deadNpcIds[n.id]; });
    var gen = state.world.generatedNpcs.filter(function (n) { return n.alive !== false; });
    return base.concat(gen);
  }
  function populationTarget() { return arr('NPCS').length || 15; }

  function generateNpc(state, rng, roleHint) {
    ensure(state);
    var r = rngFn(rng);
    var hint = roleHint || {};
    var existing = {};
    livingNpcs(state).forEach(function (n) { existing[n.name] = 1; });
    var name = '', surname = '', given = '', epithet = '';
    for (var tries = 0; tries < 60; tries++) {
      surname = hint.surname && tries < 8 ? hint.surname : pick(r, SURNAMES);
      given = pick(r, GIVEN);
      epithet = chance(r, 0.45) ? pick(r, EPITHETS) : '';
      name = given + ' ' + surname + (epithet ? ' ' + epithet : '');
      if (!existing[name]) break;
      if (tries === 59) name = name + ' ' + pick(r, EPITHETS);
    }
    var realmIdx = typeof hint.realmIdx === 'number' ? hint.realmIdx
      : Math.min(9, Math.floor(Math.pow(r(), 2.4) * 10));
    var life = LIFESPAN[realmIdx] || 80;
    var age = typeof hint.age === 'number' ? hint.age : Math.max(16, Math.round(life * (0.16 + r() * 0.5)));
    var sects = arr('SECTS'), clans = arr('CLANS'), regions = arr('REGIONS');
    var faction = chance(r, 0.4) && sects.length ? { kind: 'sect', id: pick(r, sects).id, name: '' }
      : chance(r, 0.5) && clans.length ? { kind: 'clan', id: pick(r, clans).id, name: '' } : null;
    if (faction) {
      var f = (faction.kind === 'sect' ? sects : clans).find(function (x) { return x.id === faction.id; });
      faction.name = f ? f.name : '';
    }
    state.world.npcCounter++;
    var npc = {
      id: 'gen-npc-' + state.world.npcCounter + '-' + hashStr(name + state.world.dayCount).toString(36),
      name: name, surname: surname, given: given, epithet: epithet,
      role: hint.role || pick(r, ROLES),
      regionId: hint.regionId || (regions.length ? pick(r, regions).id : null),
      desc: '', lines: [], generated: true, alive: true,
      gen: hint.gen || 1, predecessorId: hint.predecessorId || null,
      relationToPredecessor: hint.relation || null,
      traits: { keberanian: trait(r), keramahan: trait(r), ambisi: trait(r), kesetiaan: trait(r), keingintahuan: trait(r) },
      rootId: weighted(r, ROOT_W), rootQuality: weighted(r, QUAL_W),
      realmIdx: realmIdx, age: age, faction: faction,
      background: 'Ia ' + pick(r, BG_ORIGIN) + ', ' + pick(r, BG_EVENT) + ', dan kini ' + pick(r, BG_DREAM) + '.',
      appearanceSeed: Math.floor(r() * 1e9)
    };
    npc.desc = npc.name + ', ' + npc.role.toLowerCase() + ' realm ' + realmName(realmIdx) + '. ' + npc.background;
    state.world.generatedNpcs.push(npc);
    var m = mindFor(state, npc);
    m.age = age; m.realmIdx = realmIdx; m.gen = npc.gen;
    if (hint.predecessorName) {
      addMemory(m, state, 'predecessor',
        'mewarisi tempat ' + hint.predecessorName + ' sebagai ' + (hint.relation || 'penerusnya'), 9);
      m.opinion = 5;
    }
    return npc;
  }

  /* ---------- peristiwa dunia ---------- */
  var EVENT_KINDS = [
    { kind: 'turnamen', w: 10, make: function (r) { return 'Turnamen murid ' + orgName('sect', r) + ' digelar di ' + regionName(r) + '; ' + pick(r, ['murid tak dikenal mengejutkan para tetua', 'juara bertahan akhirnya tumbang', 'hadiah pil langka diperebutkan ratusan peserta', 'seorang murid luar menembus babak final']) + '.'; } },
    { kind: 'konflik', w: 9, make: function (r) { return orgName('sect', r) + ' dan ' + orgName('clan', r) + ' bersitegang soal ' + pick(r, ['tambang batu roh', 'wilayah herba', 'penghinaan di turnamen', 'warisan reruntuhan', 'jalur karavan']) + ' di dekat ' + regionName(r) + '.'; } },
    { kind: 'aliansi', w: 7, make: function (r) { return orgName('clan', r) + ' menjalin aliansi dengan ' + orgName('sect', r) + ' lewat ' + pick(r, ['pernikahan dua pewaris', 'sumpah darah di altar leluhur', 'perdagangan pil dan senjata', 'pertahanan bersama melawan beast']) + '.'; } },
    { kind: 'panen', w: 8, make: function (r) { return 'Panen herba roh melimpah di ' + regionName(r) + '; harga tanaman ' + pick(r, ['anjlok separuh', 'diburu peracik pil dari jauh', 'membuat petani tersenyum lebar']) + '.'; } },
    { kind: 'wabah-beast', w: 8, make: function (r) { return 'Gerombolan beast roh menyerang pinggiran ' + regionName(r) + '; ' + pick(r, ['pengawal karavan disiagakan', 'pemburu beast berdatangan', 'warga mengungsi ke balai desa', 'tetua setempat turun tangan']) + '.'; } },
    { kind: 'pasar-naik', w: 8, make: function (r) { return 'Harga batu roh dan pil naik di pasar ' + regionName(r) + ' karena ' + pick(r, ['permintaan turnamen', 'tambang baru belum dibuka', 'karavan terlambat tiba', 'spekulasi pedagang besar']) + '.'; } },
    { kind: 'pasar-turun', w: 8, make: function (r) { return 'Harga material turun di ' + regionName(r) + '; ' + pick(r, ['pedagang melepas stok besar-besaran', 'panen melimpah menekan harga', 'pembeli menahan batu roh mereka']) + '.'; } },
    { kind: 'breakthrough-tetua', w: 6, make: function (r) { return 'Seorang tetua ' + orgName('sect', r) + ' berhasil breakthrough; langit di atas ' + regionName(r) + ' ' + pick(r, ['bercahaya semalaman', 'bergemuruh tanpa hujan', 'dipenuhi bangau roh']) + '.'; } },
    { kind: 'wilayah-bahaya', w: 7, make: function (r) { return regionName(r) + ' makin berbahaya: ' + pick(r, ['beast elite terlihat berkeliaran', 'kabut beracun muncul di lembah', 'perampok kultivator menghadang jalan', 'arus qi kacau membuat formasi gagal']) + '.'; } },
    { kind: 'wilayah-aman', w: 6, make: function (r) { return regionName(r) + ' kembali aman setelah ' + pick(r, ['patroli sekte membersihkan beast', 'perampok ditangkap tetua', 'kabut beracun menghilang', 'jembatan baru selesai dibangun']) + '.'; } },
    { kind: 'reruntuhan', w: 5, make: function (r) { return 'Reruntuhan kuno terbuka di ' + regionName(r) + '; ' + pick(r, ['beberapa faksi berebut masuk lebih dulu', 'formasi penjaga masih aktif', 'konon ada warisan kultivator kuno di dalamnya', 'pintu batunya hanya terbuka saat bulan penuh']) + '.'; } },
    { kind: 'festival', w: 6, make: function (r) { return 'Festival lentera roh digelar di ' + regionName(r) + '; ' + pick(r, ['kedai teh penuh sampai tengah malam', 'anak-anak menerbangkan lentera harapan', 'pemain guqin dari jauh tampil', 'pasar malam dipenuhi pedagang pil']) + '.'; } },
    { kind: 'beast-langka', w: 5, make: function (r) { return 'Beast roh langka terlihat di ' + regionName(r) + '; ' + pick(r, ['pemburu dari berbagai klan berdatangan', 'tetua melarang memburunya', 'jejaknya menghilang di sungai', 'konon ia penjaga warisan kuno']) + '.'; } },
    { kind: 'perang-sekte', w: 3, make: function (r) { return 'Perang terbuka pecah antara ' + orgName('sect', r) + ' dan ' + orgName('sect', r) + ' di ' + regionName(r) + '; ' + pick(r, ['murid-murid dievakuasi', 'aliansi lain memilih diam', 'pasar setempat tutup sementara', 'para tetua berunding di bawah gencatan rapuh']) + '.'; } }
  ];

  function pushEvent(state, kind, text, regionId) {
    var ev = { t: state.world.dayCount, kind: kind, text: text, regionId: regionId || null };
    state.world.events.push(ev);
    if (state.world.events.length > 60) state.world.events = state.world.events.slice(-60);
    return ev;
  }

  function rollWeather(r, seasonIdx) {
    var pool = WEATHER.map(function (w) {
      var weight = w.w;
      if (seasonIdx === 3 && w.id === 'salju') weight *= 4;
      if (seasonIdx === 1 && (w.id === 'petir' || w.id === 'hujan')) weight *= 1.8;
      if (seasonIdx === 0 && w.id === 'hujan-qi') weight *= 1.8;
      if (seasonIdx === 2 && w.id === 'angin') weight *= 1.8;
      return [w, weight];
    });
    return weighted(r, pool.map(function (p) { return [p[0].id, p[1]]; }));
  }

  /* ---------- kematian & penggantian ---------- */
  var DEATH_CAUSES = [
    ['usia tua', 'wafat dengan tenang dikelilingi murid dan keluarganya'],
    ['tribulation gagal', 'gugur saat tribulation langit yang tak sanggup ia tahan'],
    ['serangan beast', 'gugur melawan beast roh yang menyerang wilayahnya'],
    ['perang sekte', 'gugur dalam perang antar faksi'],
    ['sakit lama', 'wafat setelah sakit lama yang tak kunjung sembuh'],
    ['pembunuhan', 'ditemukan tewas misterius; pelakunya belum diketahui'],
    ['luka kultivasi', 'wafat karena luka kultivasi lama yang kambuh'],
    ['kecelakaan perjalanan', 'gugur dalam perjalanan antarwilayah yang berbahaya']
  ];

  function deathChance(state, npc, m) {
    var life = LIFESPAN[m.realmIdx] || 80;
    var frac = m.age / life;
    var p = 0.00003; // bahaya dasar harian
    if (frac > 0.8) p += Math.pow(frac - 0.8, 2) * 0.006;
    if (frac > 1) p += 0.002;
    var threat = 1;
    var reg = regionById(m.locationRegionId);
    if (reg) threat = reg.threat || 1;
    threat += state.world.regionThreat[m.locationRegionId] || 0;
    p += Math.max(0, threat - 1) * 0.00001;
    var war = state.world.events.slice(-3).some(function (e) { return e.kind === 'perang-sekte'; });
    if (war) p += 0.0001;
    return Math.min(0.02, p);
  }

  function killNpc(state, npc, r, news) {
    var m = mindFor(state, npc);
    var life = LIFESPAN[m.realmIdx] || 80;
    var causePool = m.age / life > 0.85
      ? [DEATH_CAUSES[0], DEATH_CAUSES[0], DEATH_CAUSES[4], DEATH_CAUSES[6]]
      : DEATH_CAUSES.slice(1);
    var cause = pick(r, causePool);
    m.alive = false;
    if (npc.generated) npc.alive = false; else state.world.deadNpcIds[npc.id] = state.world.dayCount;
    var entry = { day: state.world.dayCount, npcId: npc.id, name: npc.name, role: npc.role, cause: cause[0], age: Math.round(m.age), gen: m.gen || npc.gen || 1 };
    state.world.chronicle.push(entry);
    if (state.world.chronicle.length > 80) state.world.chronicle = state.world.chronicle.slice(-80);
    var text = npc.name + ' (' + npc.role + ', gen-' + entry.gen + ') ' + cause[1] + ' pada usia ' + entry.age + ' tahun.';
    pushEvent(state, 'kematian', text, m.locationRegionId);
    news.push(text);
    if (state.fame && Array.isArray(state.fame.gossip)) {
      state.fame.gossip.push({ t: Date.now(), text: 'Kabar duka menyebar: ' + text, source: 'dunia', heat: 40 });
      if (state.fame.gossip.length > 40) state.fame.gossip = state.fame.gossip.slice(-40);
    }
    // NPC lain mengingatnya
    livingNpcs(state).forEach(function (other) {
      var om = mindFor(state, other);
      if (om.met || chance(r, 0.35)) addMemory(om, state, 'death', npc.name + ' telah wafat (' + cause[0] + ')', 6);
      if (om.mood && chance(r, 0.4)) om.mood = pick(r, ['melankolis', 'murung', 'tenang', 'waspada']);
    });
    // pengganti: kadang pewaris
    var heir = chance(r, 0.4);
    var surname = npc.surname || String(npc.name).split(' ').slice(-1)[0];
    var replacement = generateNpc(state, r, {
      role: chance(r, 0.7) ? npc.role : undefined,
      regionId: m.locationRegionId || npc.regionId,
      gen: (m.gen || npc.gen || 1) + 1,
      predecessorId: npc.id, predecessorName: npc.name,
      relation: heir ? pick(r, ['muridnya', 'anaknya', 'keponakannya', 'pewaris yang ia tunjuk']) : 'penerusnya',
      surname: heir && chance(r, 0.6) ? surname : undefined,
      age: heir ? undefined : undefined
    });
    var rtext = replacement.name + ' mengambil tempat ' + npc.name + ' sebagai ' + replacement.role.toLowerCase() +
      ' (generasi ke-' + replacement.gen + ').';
    pushEvent(state, 'pengganti', rtext, replacement.regionId);
    news.push(rtext);
    return replacement;
  }

  /* ---------- tick dunia ---------- */
  function tick(state, dtSec, rng) {
    ensure(state);
    var r = rngFn(rng);
    var w = state.world;
    w.dayProgress += Math.max(0, dtSec || 0);
    var days = Math.floor(w.dayProgress / DAY_SEC);
    if (days <= 0) return [];
    w.dayProgress -= days * DAY_SEC;
    days = Math.min(days, 1000);
    var news = [];
    for (var d = 0; d < days; d++) {
      w.dayCount++;
      var seasonIdx = Math.floor((w.dayCount - 1) / 90) % 4;
      var newSeason = SEASONS[seasonIdx];
      if (newSeason !== w.season) {
        w.season = newSeason;
        var st = newSeason + ' tiba; ' + pick(r, ['udara berubah terasa di kulit', 'arus qi bergeser mengikuti musim', 'para petani herba bersiap', 'festival musim disiapkan di banyak wilayah']) + '.';
        pushEvent(state, 'musim', st); news.push(st);
      }
      if (chance(r, 0.55)) {
        var wid = rollWeather(r, seasonIdx);
        var wobj = WEATHER.find(function (x) { return x.id === wid; }) || WEATHER[0];
        w.weather = { id: wobj.id, name: wobj.name };
      }
      w.marketMood = Math.max(-100, Math.min(100, w.marketMood + (r() - 0.5) * 14));
      // peristiwa dunia: 0-2 per hari
      var nEv = chance(r, 0.75) ? 1 : 0;
      if (chance(r, 0.25)) nEv++;
      for (var e = 0; e < nEv; e++) {
        var kind = weighted(r, EVENT_KINDS.map(function (k) { return [k.kind, k.w]; }));
        var def = EVENT_KINDS.find(function (k) { return k.kind === kind; });
        var text = def.make(r);
        pushEvent(state, kind, text);
        news.push(text);
        if (kind === 'pasar-naik') w.marketMood = Math.min(100, w.marketMood + 18);
        if (kind === 'pasar-turun') w.marketMood = Math.max(-100, w.marketMood - 18);
        if (kind === 'wilayah-bahaya' || kind === 'wabah-beast') {
          var regs = arr('REGIONS');
          if (regs.length) { var rg = pick(r, regs); w.regionThreat[rg.id] = Math.min(5, (w.regionThreat[rg.id] || 0) + 1); }
        }
        if (kind === 'wilayah-aman') {
          var regs2 = arr('REGIONS');
          if (regs2.length) { var rg2 = pick(r, regs2); w.regionThreat[rg2.id] = Math.max(0, (w.regionThreat[rg2.id] || 0) - 1); }
        }
      }
      // NPC hidup: pindah, mood, tujuan, menua, gosip menyebar
      var living = livingNpcs(state);
      living.forEach(function (npc) {
        var m = mindFor(state, npc);
        m.age += 1 / 365;
        if (npc.generated) npc.age = Math.round(m.age);
        if (chance(r, 0.03)) {
          var regs3 = arr('REGIONS');
          if (regs3.length) {
            var dest = pick(r, regs3);
            if (dest.id !== m.locationRegionId) {
              m.locationRegionId = dest.id;
              if (m.met) addMemory(m, state, 'move', 'pindah ke ' + dest.name, 2);
            }
          }
        }
        if (chance(r, 0.08)) m.mood = pick(r, MOODS);
        if (chance(r, 0.03)) m.goal = pick(r, GOALS);
        // gosip ketenaran menyebar ke NPC
        if (state.fame && Array.isArray(state.fame.gossip) && state.fame.gossip.length && chance(r, 0.12)) {
          var g = pick(r, state.fame.gossip);
          var gh = hashStr(g.text).toString(36);
          if (m.heard.indexOf(gh) < 0) {
            m.heard.push(gh);
            if (m.heard.length > 40) m.heard = m.heard.slice(-40);
            addMemory(m, state, 'gossip', 'mendengar gosip: ' + g.text, 5);
          }
        }
        // ingatan memudar perlahan (yang ringan hilang)
        if (chance(r, 0.02) && m.memories.length > 6) {
          m.memories = m.memories.filter(function (mem) { return mem.weight >= 4 || chance(r, 0.7); });
        }
      });
      // kematian (cek sesudah semua hidup bergerak)
      var snapshot = livingNpcs(state);
      snapshot.forEach(function (npc) {
        var m = mindFor(state, npc);
        if (m.alive === false) return;
        if (chance(r, deathChance(state, npc, m))) killNpc(state, npc, r, news);
      });
      // jaga populasi stabil
      var guard = 0;
      while (livingNpcs(state).length < populationTarget() && guard++ < 10) {
        var born = generateNpc(state, r, {});
        var bt = born.name + ', ' + born.role.toLowerCase() + ' baru, tiba di dunia kultivasi.';
        pushEvent(state, 'pendatang', bt, born.regionId); news.push(bt);
      }
    }
    w.lastTickDay = w.dayCount;
    return news;
  }

  /* ---------- aksi besar pemain diingat NPC ---------- */
  function recordDeed(state, type, detail, rng) {
    ensure(state);
    var r = rngFn(rng);
    var weight = DEED_WEIGHT[type] || 5;
    var what = (detail && String(detail)) || DEED_TEXT[type] || 'melakukan hal besar';
    var text = (state.name || 'Kultivator itu') + ' ' + what;
    state.world.lastDeed = { t: state.world.dayCount, type: type, text: text };
    var remembered = 0;
    livingNpcs(state).forEach(function (npc) {
      var m = mindFor(state, npc);
      var knows = m.met || chance(r, 0.3 + Math.min(0.5, weight / 20));
      if (knows) {
        addMemory(m, state, 'deed', text, weight);
        m.opinion = Math.min(100, m.opinion + Math.round(weight * (m.met ? 0.8 : 0.4)));
        remembered++;
      }
    });
    return remembered;
  }

  /* ---------- dialog yang mengingat ---------- */
  var GREET_FIRST = ['Wajah baru. Siapa namamu, kawan?', 'Hm, belum pernah kulihat kau di sini.', 'Selamat datang. Jarang ada pendatang sejauh ini.', 'Kau bukan orang sini, ya?', 'Permisi, kita belum berkenalan.', 'Aura kultivasimu terasa asing bagiku.', 'Pendatang baru selalu membawa cerita.', 'Duduklah. Orang baru selalu menarik.'];
  var GREET_KNOWN = ['Ah, {name}. Lama tidak bertemu.', '{name}! Kukira kau sudah pergi jauh.', 'Kembali juga kau, {name}.', 'Wajah yang kukenal. Apa kabar, {name}?', '{name}, duduk. Teh masih hangat.', 'Sudah kuduga kau akan lewat sini lagi, {name}.', 'Halo lagi, {name}. Dunia sempit, ya?', '{name}. Auramu terasa berubah sejak terakhir kita bertemu.'];
  var GREET_WARM = ['{name}, sahabatku! Kemari, kemari.', 'Akhirnya kau datang juga, {name}. Aku merindukan obrolan kita.', '{name}! Hari ini terasa lebih baik karena kau mampir.', 'Kawan lama. Duduk, ceritakan perjalananmu, {name}.'];
  var GREET_COLD = ['Oh. Kau lagi.', 'Hm. Ada perlu apa?', 'Cepat saja, aku sibuk.', 'Kita tidak sedekat itu, kawan.'];
  var TOPICS = [
    'Harga pil di pasar {market}.', 'Beast di perbatasan makin berani akhir-akhir ini.', 'Aku dengar turnamen berikutnya hadiahnya besar.',
    'Herba roh musim ini kualitasnya bagus.', 'Karavan dari jauh terlambat lagi.', 'Tetua-tua mulai membicarakan perang.',
    'Anak-anak desa makin banyak yang ingin berkultivasi.', 'Tambang batu roh baru ditemukan, katanya.', 'Formasi penjaga wilayah diperkuat kemarin.',
    'Kedai teh di ujung jalan selalu penuh gosip.', 'Bangau roh terlihat terbang ke utara.', 'Harga senjata naik sejak konflik terakhir.',
    'Ada murid muda yang menembus realm dengan cepat.', 'Reruntuhan tua itu masih belum ada yang berani masuk.', 'Musim ini arus qi terasa lebih pekat.',
    'Pedagang keliling membawa barang aneh dari benua jauh.'
  ];
  var CLOSINGS = ['Hati-hati di jalan, {name}.', 'Sampai bertemu lagi.', 'Jangan lupa istirahat; kultivasi bukan lari.', 'Kalau butuh bantuan, carilah aku.', 'Langit memberkatimu.', 'Jaga dirimu baik-baik.', 'Mampir lagi kapan-kapan.', 'Semoga Dao-mu lancar.'];

  function opinionLabel(op) {
    if (op >= 60) return 'kagum';
    if (op >= 30) return 'hangat';
    if (op >= 10) return 'ramah';
    if (op > -10) return 'netral';
    if (op > -30) return 'dingin';
    return 'tidak suka';
  }

  function npcLine(state, npc, rng) {
    ensure(state);
    var r = rngFn(rng);
    var m = mindFor(state, npc);
    var w = state.world;
    var player = state.name || 'kawan';
    var traits = npc.traits || { keramahan: 50, keberanian: 50, ambisi: 50, kesetiaan: 50, keingintahuan: 50 };
    var firstTime = !m.met;
    var daysSince = m.lastSeenDay == null ? null : w.dayCount - m.lastSeenDay;
    var realmNow = state.realmIdx || 0;

    function build() {
      var parts = [];
      var greetPool = firstTime ? GREET_FIRST
        : m.opinion >= 30 ? GREET_WARM
        : m.opinion <= -10 ? GREET_COLD : GREET_KNOWN;
      parts.push(pick(r, greetPool).replace('{name}', player));

      var middles = [];
      var priority = [];
      if (!firstTime && daysSince != null) {
        if (daysSince === 0) middles.push(pick(r, ['Baru tadi kita bicara, sudah kembali lagi?', 'Kau memang betah di sini, ya.']));
        else if (daysSince === 1) middles.push('Kemarin kita baru bertemu, rasanya baru sebentar.');
        else if (daysSince < 10) middles.push(daysSince + ' hari sejak terakhir kita bertemu. Waktu cepat berlalu.');
        else if (daysSince < 60) middles.push('Sudah ' + daysSince + ' hari sejak terakhir kau mampir. Kukira kau menetap di wilayah lain.');
        else middles.push('Bertahun-tahun rasanya — ' + daysSince + ' hari dunia sejak terakhir kita bertemu. Kau berubah banyak.');
      }
      if (m.firstRealmIdx != null && realmNow > m.firstRealmIdx) {
        priority.push(pick(r, [
          'Dulu saat pertama bertemu kau masih ' + realmName(m.firstRealmIdx) + ', sekarang sudah ' + realmName(realmNow) + '. Luar biasa.',
          'Aku ingat kau yang dulu, masih ' + realmName(m.firstRealmIdx) + '. Lihat dirimu sekarang: ' + realmName(realmNow) + '.',
          'Perjalananmu dari ' + realmName(m.firstRealmIdx) + ' ke ' + realmName(realmNow) + ' tidak main-main.'
        ]));
      }
      var deedMem = m.memories.filter(function (x) { return x.kind === 'deed' || x.kind === 'gossip'; })
        .sort(function (a, b) { return b.weight - a.weight; })[0];
      if (deedMem && chance(r, 0.8)) {
        priority.push(pick(r, [
          'Omong-omong, aku dengar kabar besar: ' + deedMem.text + '. Benarkah itu?',
          'Orang-orang membicarakanmu. Katanya ' + deedMem.text + '.',
          'Namamu disebut di kedai teh. ' + deedMem.text + ', begitu kata mereka.',
          'Aku masih ingat kabar itu: ' + deedMem.text + '.'
        ]));
      }
      var deathMem = m.memories.filter(function (x) { return x.kind === 'death'; }).slice(-1)[0];
      if (deathMem && chance(r, 0.5)) {
        middles.push(pick(r, [
          'Dunia kehilangan lagi: ' + deathMem.text + '. Rasanya baru kemarin ia lewat sini.',
          'Kau sudah dengar? ' + deathMem.text + '. Jalan kultivasi memang tak kenal ampun.'
        ]));
      }
      if (npc.predecessorId && chance(r, 0.5)) {
        var pred = m.memories.filter(function (x) { return x.kind === 'predecessor'; })[0];
        if (pred) middles.push('Aku ' + pred.text + '. Beban nama besar itu tidak ringan, tapi kujalani.');
      }
      var ev = w.events.slice(-5);
      if (ev.length && chance(r, 0.75)) {
        var e = pick(r, ev);
        middles.push(pick(r, ['Kabar terbaru: ', 'Kau sudah dengar? ', 'Dunia sedang ramai: ', 'Baru-baru ini, ']) + e.text);
      }
      middles.push(pick(r, [
        'Cuaca hari ini ' + w.weather.name + ', khas ' + w.season + '.',
        w.season + ' begini, ' + w.weather.name + ' membuat kultivasi terasa ' + pick(r, ['lebih ringan', 'lebih berat', 'aneh', 'menenangkan']) + '.',
        'Di ' + w.season + ' ini, ' + w.weather.name + ' sudah biasa bagiku.'
      ]));
      var loc = regionById(m.locationRegionId);
      if (loc) {
        var threat = (loc.threat || 1) + (w.regionThreat[loc.id] || 0);
        middles.push(threat >= 4
          ? loc.name + ' sedang tidak aman. Kalau kau ke sana, jangan sendirian.'
          : pick(r, [loc.name + ' cukup tenang akhir-akhir ini.', 'Aku betah di ' + loc.name + '; orang-orangnya baik.', loc.name + ' berubah banyak sejak kau terakhir ke sini.']));
      }
      middles.push(pick(r, [
        'Aku sendiri sedang ' + m.goal + '.',
        'Akhir-akhir ini pikiranku penuh: aku ingin ' + m.goal + '.',
        'Jangan tanya kabarku; aku sibuk ' + m.goal + '.'
      ]));
      middles.push('Perasaanku hari ini ' + m.mood + ', entah kenapa.');
      if (traits.keingintahuan >= 70) middles.push(pick(r, ['Ceritakan wilayah terjauh yang pernah kau datangi!', 'Benarkah di atas sana ada Celestial Realm?', 'Apa rahasia breakthrough cepatmu? Aku penasaran setengah mati.']));
      if (traits.ambisi >= 70) middles.push(pick(r, ['Suatu hari namaku akan disebut di seluruh dunia, lihat saja.', 'Aku tidak akan kalah darimu, ' + player + '. Tunggu saja.']));
      if (traits.keberanian <= 30) middles.push(pick(r, ['Jujur saja, aku takut beast makin dekat ke sini.', 'Kalau ada perang, aku orang pertama yang bersembunyi.']));
      if (traits.kesetiaan >= 70 && npc.faction) middles.push('Apa pun kata orang, aku setia pada ' + npc.faction.name + '.');
      if (npc.background && chance(r, 0.35)) middles.push(npc.background);
      if (Array.isArray(npc.lines) && npc.lines.length && chance(r, 0.4)) middles.push(pick(r, npc.lines));
      middles.push(pick(r, TOPICS).replace('{market}', w.marketMood > 25 ? 'melambung' : w.marketMood < -25 ? 'anjlok' : 'stabil saja'));
      if (m.opinion >= 60) middles.push(pick(r, ['Bagiku kau sudah seperti legenda berjalan, ' + player + '.', 'Anak-anak desa meniru gayamu, tahu tidak?']));
      if (m.opinion <= -20) middles.push('Maaf, aku masih belum bisa percaya padamu sepenuhnya.');

      // pilih 2-3 kalimat tengah yang berbeda
      var shuffled = middles.slice();
      for (var i = shuffled.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp; }
      var take = 2 + (chance(r, 0.5) ? 1 : 0);
      parts = parts.concat(priority.slice(0, 2)).concat(shuffled.slice(0, Math.max(1, take - priority.length)));
      if (chance(r, 0.6)) parts.push(pick(r, CLOSINGS).replace('{name}', player));
      return parts.join(' ');
    }

    var line = '', h = '';
    for (var attempt = 0; attempt < 10; attempt++) {
      line = build();
      h = hashStr(line).toString(36);
      if (m.recentLines.indexOf(h) < 0) break;
    }
    m.recentLines.push(h);
    if (m.recentLines.length > 20) m.recentLines = m.recentLines.slice(-20);

    // memperbarui ingatan & opini
    if (firstTime) {
      m.met = true;
      m.firstRealmIdx = realmNow;
      addMemory(m, state, 'meet', 'pertama bertemu ' + player + ' saat ia masih ' + realmName(realmNow), 5);
    } else if (chance(r, 0.4)) {
      addMemory(m, state, 'talk', 'berbincang dengan ' + player + ' di ' + w.season, 2);
    }
    m.talks++;
    m.lastSeenDay = w.dayCount;
    m.opinion = Math.max(-100, Math.min(100, m.opinion + (traits.keramahan >= 60 ? 2 : traits.keramahan <= 30 ? 0 : 1)));
    return line;
  }

  function npcStatus(state, npc) {
    ensure(state);
    var m = mindFor(state, npc);
    var loc = regionById(m.locationRegionId);
    var last = m.memories.slice().sort(function (a, b) { return (b.weight - a.weight) || (b.t - a.t); })[0];
    return {
      met: m.met, talks: m.talks, opinion: m.opinion, opinionLabel: opinionLabel(m.opinion),
      mood: m.mood, goal: m.goal, locationName: loc ? loc.name : 'tidak diketahui',
      memoriesCount: m.memories.length, lastMemory: last ? last.text : null,
      age: Math.round(m.age), realmIdx: m.realmIdx, realmName: realmName(m.realmIdx),
      alive: m.alive !== false && !state.world.deadNpcIds[npc.id],
      gen: m.gen || npc.gen || 1,
      daysSinceSeen: m.lastSeenDay == null ? null : state.world.dayCount - m.lastSeenDay,
      traits: npc.traits || null, background: npc.background || npc.desc || ''
    };
  }

  POE.World = {
    ensure: ensure, tick: tick, recordDeed: recordDeed, npcLine: npcLine, npcStatus: npcStatus,
    generateNpc: generateNpc, livingNpcs: livingNpcs, generationSpace: generationSpace,
    DAY_SEC: DAY_SEC, SEASONS: SEASONS
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
