'use strict';
/* PATH OF ETERNITY — Ketenaran & Gosip (Corinth Interactive)
   Perintah bos: karakter yang melakukan sesuatu yang besar bisa dikenal
   klan/sekte, atau menjadi bahan gosip di seluruh dunia kultivasi. */
(function () {
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));

  var TIERS = [
    { name: 'Tak Dikenal', threshold: 0, marketDiscount: 0, contribBonus: 0, inviteChance: 0.05 },
    { name: 'Terdengar Samar', threshold: 50, marketDiscount: 0.01, contribBonus: 0.02, inviteChance: 0.12 },
    { name: 'Dikenal Setempat', threshold: 200, marketDiscount: 0.02, contribBonus: 0.05, inviteChance: 0.2 },
    { name: 'Nama Naik Daun', threshold: 600, marketDiscount: 0.03, contribBonus: 0.08, inviteChance: 0.3 },
    { name: 'Terkenal Se-Wilayah', threshold: 1500, marketDiscount: 0.05, contribBonus: 0.12, inviteChance: 0.42 },
    { name: 'Disegani Klan-Klan', threshold: 4000, marketDiscount: 0.07, contribBonus: 0.18, inviteChance: 0.55 },
    { name: 'Nama Mengguncang Dunia', threshold: 10000, marketDiscount: 0.1, contribBonus: 0.25, inviteChance: 0.7 },
    { name: 'Legenda Hidup', threshold: 25000, marketDiscount: 0.15, contribBonus: 0.4, inviteChance: 0.9 }
  ];

  /* Poin dasar tiap aksi besar; diskala realm pemain. */
  var DEEDS = {
    breakthroughRealm: { base: 40, label: 'naik realm', phrase: 'baru saja menembus realm baru' },
    tribulation: { base: 80, label: 'melewati tribulation', phrase: 'bertahan melewati tribulation langit' },
    bossKill: { base: 30, label: 'membunuh boss', phrase: 'menumbangkan boss yang lama ditakuti' },
    worldBoss: { base: 150, label: 'menumbangkan world boss', phrase: 'ikut menumbangkan world boss' },
    arenaStreak: { base: 25, label: 'rentetan kemenangan arena', phrase: 'menyapu bersih arena tanpa kalah' },
    rankUp: { base: 20, label: 'naik jabatan', phrase: 'naik jabatan di organisasinya' },
    divinePill: { base: 35, label: 'meracik pil Divine', phrase: 'meracik pil kualitas Divine' },
    immortalCraft: { base: 45, label: 'menempa perlengkapan abadi', phrase: 'menempa perlengkapan tingkat abadi' },
    beastEvolve: { base: 30, label: 'evolusi beast', phrase: 'membuat beast rohnya berevolusi' },
    soulbound: { base: 40, label: 'ikatan jiwa', phrase: 'mencapai ikatan jiwa Soulbound dengan companion-nya' },
    storyQuest: { base: 25, label: 'bab cerita besar', phrase: 'menyelesaikan peristiwa besar dalam perjalanan hidupnya' },
    wealth: { base: 20, label: 'kekayaan mencolok', phrase: 'mengeluarkan kekayaan yang membuat pedagang melongo' },
    sectWar: { base: 60, label: 'perang sekte', phrase: 'berperan menentukan dalam perang antar sekte' },
    exploreSecret: { base: 30, label: 'menemukan area rahasia', phrase: 'menemukan area rahasia yang lama hilang' }
  };

  var SOURCES = [
    'Seorang pedagang keliling', 'Bibi pemilik warung teh', 'Penjaga gerbang kota', 'Murid luar sebuah sekte',
    'Tukang tempa tua', 'Pengembara berjubah abu', 'Penjual pil di pasar', 'Sais kereta kuda roh',
    'Nelayan danau roh', 'Penjaga perpustakaan', 'Pemburu beast', 'Tabib keliling',
    'Murid inti yang baru pulang misi', 'Penjaga kedai arak', 'Peramal pasar', 'Petani tanaman roh',
    'Pengawal karavan dagang', 'Biksu pengembara', 'Penulis catatan dunia kultivasi', 'Anak penjual permen giok',
    'Tetua desa', 'Penyanyi pengamen', 'Penjaga gudang klan', 'Kultivator lepas yang baru turun gunung'
  ];
  var PLACES = [
    'warung teh di tepi jalan', 'pasar pagi', 'gerbang kota', 'kedai arak', 'dermaga sungai roh',
    'balai lelang', 'tangga naik gunung sekte', 'penginapan para kultivator', 'jembatan awan', 'lapangan latihan',
    'toko pil', 'bengkel tempa', 'perpustakaan kota', 'paviliun teh', 'pos jaga karavan',
    'kuil kecil di kaki gunung', 'pasar malam lentera', 'gudang klan', 'tepi danau roh', 'persimpangan jalan dagang'
  ];
  var EXAGGERATIONS = [
    'katanya langit sampai berubah warna tiga kali',
    'konon qi di sekitarnya berputar seperti naga bangun tidur',
    'saksi mata bilang tanah ikut bergetar pelan',
    'katanya burung bangau berputar-putar di atasnya semalaman',
    'konon para tetua sampai keluar dari pengasingan untuk melihat',
    'katanya awan membentuk pusaran raksasa di langit',
    'saksi bilang pedangnya berdengung sendiri',
    'konon harum pilnya tercium sampai desa sebelah',
    'katanya beast liar di hutan menunduk semua',
    'konon lonceng kuil berbunyi tanpa disentuh',
    'katanya bayangannya tampak punya aura keemasan',
    'konon formasi kuno di dekatnya menyala sendiri',
    'saksi bilang ia melakukannya sambil tersenyum tenang',
    'katanya tidak ada satu pun yang berani berkedip',
    'konon namanya langsung ditulis di papan pengumuman kota',
    'katanya para pedagang berebut menawarkan diskon',
    'konon tetua klan besar mengutus orang untuk mencari tahu asal-usulnya',
    'saksi bilang qi-nya terasa sampai ke tulang',
    'katanya hujan rintik berhenti tepat di atas kepalanya',
    'konon ia menolak semua hadiah dan hanya meminta secangkir teh'
  ];
  var REACTIONS = [
    'Beberapa klan kecil langsung membicarakannya di balai keluarga.',
    'Murid-murid sekte menjadikannya bahan obrolan saat latihan.',
    'Para pedagang mulai menyimpan barang terbaik siapa tahu ia mampir.',
    'Tetua desa mengangguk-angguk, seolah sudah menduganya sejak lama.',
    'Anak-anak menirukan gayanya dengan ranting kayu.',
    'Nama itu kini disebut dengan nada lebih pelan, tanda segan.',
    'Ada yang bersumpah pernah melihatnya sebelum terkenal, ada yang mengarang.',
    'Papan gosip kota penuh coretan tentang dirinya.',
    'Beberapa keluarga mulai mempertimbangkan menjodohkan anaknya.',
    'Para kultivator lepas menjadikannya tolok ukur ambisi.',
    'Warung teh itu kini memasang plakat: pernah disinggahi orang besar.',
    'Klan-klan tetangga saling bertanya siapa yang lebih dulu mengenalnya.',
    'Penulis catatan dunia kultivasi menambah satu halaman khusus.',
    'Orang-orang mulai menebak realm berikutnya yang akan ia capai.',
    'Sebagian iri, sebagian bangga, semua membicarakannya.',
    'Undangan jamuan mulai berdatangan dari berbagai penjuru.',
    'Para penjaga gerbang kini memberi hormat lebih dalam.',
    'Harga barang yang pernah ia sentuh ikut naik di lelang.',
    'Murid baru sekte menjadikannya panutan diam-diam.',
    'Bahkan bibi warung teh hafal urutan kejadiannya di luar kepala.'
  ];
  var OPENERS = [
    'bercerita dengan mata berbinar', 'berbisik sambil mencondongkan badan', 'bercerita untuk kesepuluh kalinya hari ini',
    'mengawali gosip pagi ini', 'berkata sambil menuang teh', 'bercerita seolah menyaksikan sendiri',
    'menyebar kabar terbaru', 'berbisik pelan tapi jelas terdengar semua orang', 'bercerita dengan gestur besar',
    'mengabarkan dengan bangga', 'bercerita sambil menggeleng tak percaya', 'membuka obrolan dengan kabar panas'
  ];

  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
  function hashText(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function ensure(state) {
    if (!state.fame || typeof state.fame !== 'object') state.fame = {};
    var f = state.fame;
    if (typeof f.points !== 'number') f.points = 0;
    if (!Array.isArray(f.deeds)) f.deeds = [];
    if (!Array.isArray(f.knownByClans)) f.knownByClans = [];
    if (!Array.isArray(f.knownBySects)) f.knownBySects = [];
    if (!Array.isArray(f.gossip)) f.gossip = [];
    if (!Array.isArray(f.invitations)) f.invitations = [];
    return f;
  }

  function tierIndex(points) {
    var idx = 0;
    for (var i = 0; i < TIERS.length; i++) if (points >= TIERS[i].threshold) idx = i;
    return idx;
  }
  function tier(state) {
    var f = ensure(state);
    var idx = tierIndex(f.points);
    var t = TIERS[idx];
    var next = TIERS[idx + 1] || null;
    return {
      index: idx, name: t.name, points: f.points, threshold: t.threshold,
      nextThreshold: next ? next.threshold : null, nextName: next ? next.name : null,
      marketDiscount: t.marketDiscount, contribBonus: t.contribBonus, inviteChance: t.inviteChance
    };
  }
  function knownCount(state) {
    var f = ensure(state);
    return { clans: f.knownByClans.length, sects: f.knownBySects.length, total: f.knownByClans.length + f.knownBySects.length };
  }

  function gossipText(state, deed, detailText, rng) {
    var name = state.name || 'Kultivator misterius';
    var phrase = deed.phrase + (detailText ? ' (' + detailText + ')' : '');
    return pick(rng, SOURCES) + ' di ' + pick(rng, PLACES) + ' ' + pick(rng, OPENERS) + ': "' +
      name + ' ' + phrase + ' — ' + pick(rng, EXAGGERATIONS) + '." ' + pick(rng, REACTIONS);
  }

  /* Pilih organisasi yang belum mengenal pemain; prioritaskan tier sebanding realm. */
  function chooseOrgs(list, knownIds, count, realmIdx, rng) {
    if (!Array.isArray(list) || count <= 0) return [];
    var targetTier = Math.max(1, Math.min(10, Math.round(realmIdx / 15 * 9) + 1));
    var pool = list.filter(function (o) { return o && o.id && knownIds.indexOf(o.id) === -1; });
    pool.sort(function (a, b) {
      var da = Math.abs((a.tier || 1) - targetTier) + rng() * 2.5;
      var db = Math.abs((b.tier || 1) - targetTier) + rng() * 2.5;
      return da - db;
    });
    return pool.slice(0, count);
  }

  function record(state, type, detail, rng) {
    rng = typeof rng === 'function' ? rng : Math.random;
    var f = ensure(state);
    var deed = DEEDS[type] || { base: 15, label: String(type || 'aksi besar'), phrase: 'melakukan sesuatu yang besar' };
    var detailText = '';
    var magnitude = 1;
    if (typeof detail === 'string') detailText = detail;
    else if (detail && typeof detail === 'object') {
      detailText = detail.text || detail.name || '';
      if (typeof detail.magnitude === 'number' && detail.magnitude > 0) magnitude = Math.min(5, detail.magnitude);
    }
    var realmIdx = Math.max(0, Math.min(15, state.realmIdx || 0));
    var gained = Math.round(deed.base * (1 + realmIdx * 0.45) * magnitude * (0.85 + rng() * 0.3));
    var beforeTier = tierIndex(f.points);
    f.points += gained;
    f.deeds.push({ t: Date.now(), type: type, detail: detailText, points: gained });
    if (f.deeds.length > 60) f.deeds = f.deeds.slice(-60);

    var news = [];
    var afterTier = tierIndex(f.points);
    if (afterTier > beforeTier) {
      news.push('Nama ' + (state.name || 'kamu') + ' naik tingkat ketenaran: ' + TIERS[afterTier].name + '.');
    }

    /* Klan & sekte mulai mengenal nama pemain. */
    var data = POE.DATA || {};
    var clanCount = Math.max(1, Math.min(12, Math.round(gained / 40)));
    var sectCount = Math.max(0, Math.min(10, Math.round(gained / 55)));
    var newClans = chooseOrgs(data.CLANS, f.knownByClans, clanCount, realmIdx, rng);
    var newSects = chooseOrgs(data.SECTS, f.knownBySects, sectCount, realmIdx, rng);
    var inviteChance = TIERS[afterTier].inviteChance;
    function register(orgs, knownArr, kind) {
      orgs.forEach(function (org) {
        knownArr.push(org.id);
        news.push(org.name + ' kini mengenal nama ' + (state.name || 'kamu') + '.');
        var alreadyInvited = f.invitations.some(function (inv) { return inv.orgKind === kind && inv.orgId === org.id; });
        var isMember = kind === 'clan'
          ? (state.clan && state.clan.id === org.id)
          : (state.sect && state.sect.id === org.id);
        if (!alreadyInvited && !isMember && rng() < inviteChance) {
          f.invitations.push({ orgKind: kind, orgId: org.id, t: Date.now() });
          news.push(org.name + ' mengirim undangan bergabung untukmu.');
        }
      });
    }
    register(newClans, f.knownByClans, 'clan');
    register(newSects, f.knownBySects, 'sect');
    if (f.invitations.length > 20) f.invitations = f.invitations.slice(-20);

    /* Gosip menyebar: 1-3 kabar, anti-ulang. */
    var seen = {};
    f.gossip.forEach(function (g) { seen[hashText(g.text)] = true; });
    if (Array.isArray(state.dialogueSeen)) state.dialogueSeen.forEach(function (h) { seen[h] = true; });
    var gossipCount = 1 + Math.floor(rng() * 3);
    for (var i = 0; i < gossipCount; i++) {
      var text = null;
      for (var attempt = 0; attempt < 12; attempt++) {
        var candidate = gossipText(state, deed, detailText, rng);
        if (!seen[hashText(candidate)]) { text = candidate; break; }
      }
      if (!text) continue;
      seen[hashText(text)] = true;
      f.gossip.push({ t: Date.now(), text: text, source: type, heat: Math.min(100, 30 + gained) });
      news.push(text);
    }
    if (f.gossip.length > 40) f.gossip = f.gossip.slice(-40);

    return { points: f.points, gained: gained, tier: tier(state), news: news };
  }

  function decay(state, dtSec) {
    var f = ensure(state);
    if (!dtSec || dtSec <= 0) return;
    var factor = Math.exp(-dtSec / (3 * 24 * 3600)); /* heat meluruh ~3 hari */
    f.gossip.forEach(function (g) { g.heat = (g.heat || 0) * factor; });
    f.gossip = f.gossip.filter(function (g) { return g.heat >= 0.05; });
  }

  function gossipLine(state, rng) {
    rng = typeof rng === 'function' ? rng : Math.random;
    var f = ensure(state);
    var active = f.gossip.filter(function (g) { return (g.heat || 0) >= 1; });
    if (!active.length) return null;
    var total = active.reduce(function (sum, g) { return sum + g.heat; }, 0);
    var roll = rng() * total;
    for (var i = 0; i < active.length; i++) {
      roll -= active[i].heat;
      if (roll <= 0) return active[i].text;
    }
    return active[active.length - 1].text;
  }

  function combinationCounts() {
    return {
      gossip: SOURCES.length * PLACES.length * OPENERS.length * EXAGGERATIONS.length * REACTIONS.length,
      deedTypes: Object.keys(DEEDS).length,
      tiers: TIERS.length
    };
  }

  POE.Fame = {
    ensure: ensure, record: record, tier: tier, knownCount: knownCount,
    decay: decay, gossipLine: gossipLine, combinationCounts: combinationCounts,
    TIERS: TIERS, DEED_TYPES: Object.keys(DEEDS)
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
