'use strict';
/* PATH OF ETERNITY — Mesin Narasi Kombinatorial (Corinth Interactive)
   Perintah bos: tiap kejadian ratusan kemungkinan berbeda, dialog NPC
   ribuan ragam agar tidak monoton. Semua teks orisinal Bahasa Indonesia,
   disusun dari fragmen (jenis x aktor x tempat x benda x cuaca x twist)
   dan anti-ulang lewat hash 50 dialog terakhir di state.dialogueSeen. */
(function () {
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));

  /* ---------- util ---------- */
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
  function data() { return POE.DATA || {}; }
  function byId(list, id) {
    if (!Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  var REALM_FALLBACK = ['Mortal', 'Qi Refining', 'Foundation Establishment', 'Golden Core', 'Nascent Soul',
    'Soul Transformation', 'Void Refinement', 'Body Integration', 'Mahayana', 'Tribulation Transcendence',
    'Immortal Ascension', 'True Immortal', 'Golden Immortal', 'Immortal Monarch', 'Immortal Emperor', 'Dao Ancestor'];
  function realmName(state) {
    var r = (data().REALMS || [])[state && state.realmIdx || 0];
    return r ? r.name : REALM_FALLBACK[Math.min(15, (state && state.realmIdx) || 0)];
  }
  function orgName(state, kind) {
    var mine = state && state[kind];
    if (!mine || !mine.id) return null;
    var o = byId(kind === 'sect' ? data().SECTS : data().CLANS, mine.id);
    return o ? o.name : null;
  }
  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  /* Anti-ulang: coba hasilkan kalimat yang hash-nya belum ada di 50 terakhir. */
  function fresh(state, gen) {
    var seen = null;
    if (state && typeof state === 'object') {
      if (!Array.isArray(state.dialogueSeen)) state.dialogueSeen = [];
      seen = state.dialogueSeen;
    }
    var out = gen();
    if (seen) {
      var tries = 0;
      while (seen.indexOf(hash(out)) !== -1 && tries < 16) { out = gen(); tries++; }
      seen.push(hash(out));
      while (seen.length > 50) seen.shift();
    }
    return out;
  }
  function fill(tpl, ctx) {
    return tpl.replace(/\{(\w+)\}/g, function (m, k) { return ctx[k] != null ? ctx[k] : m; });
  }
  function timeWord() {
    var h = new Date().getHours();
    if (h < 4) return 'tengah malam';
    if (h < 6) return 'fajar';
    if (h < 11) return 'pagi';
    if (h < 15) return 'siang';
    if (h < 18) return 'sore';
    if (h < 20) return 'senja';
    return 'malam';
  }

  /* ---------- fragmen bersama ---------- */
  var WEATHER = [
    'Kabut tipis menggantung rendah', 'Angin gunung berhembus membawa aroma pinus',
    'Langit jernih tanpa sehelai awan', 'Gerimis halus membasahi batu-batu tua',
    'Awan kelabu berarak pelan', 'Sinar matahari menembus celah pepohonan',
    'Petir jauh bergemuruh di balik pegunungan', 'Embun roh berkilau di ujung daun',
    'Angin kencang membuat jubahmu berkibar', 'Bulan pucat mengintip di siang bolong',
    'Udara terasa pekat oleh energi roh', 'Kelopak bunga beterbangan tanpa sebab'
  ];
  var ACTORS = [
    'seorang pertapa berambut putih', 'kultivator pengembara berjubah tambal',
    'gadis penjual ramuan bermata tajam', 'kakek buta yang memegang tongkat giok',
    'murid sekte yang tersesat', 'pemburu beast berpengalaman', 'biksu muda yang tersenyum tenang',
    'pedagang keliling bermuatan penuh', 'pendekar wanita berpedang tipis',
    'anak desa yang berani', 'penjaga makam kuno', 'alkemis eksentrik berbau belerang',
    'kultivator iblis yang menyamar', 'nelayan tua penangkap ikan roh',
    'penambang yang baru naik dari lubang tambang', 'tabib keliling bergendong kotak obat',
    'pemain kecapi buta di bawah pohon', 'mantan tetua sekte yang mengasingkan diri',
    'sepasang kultivator kembar', 'pengemis yang ternyata ahli formasi',
    'penjaga gerbang yang mengantuk', 'guru bela diri desa', 'peramal berkerudung ungu',
    'pencuri kecil yang ketakutan'
  ];
  var PLACES = [
    'di bawah pohon pinus raksasa', 'di tepi sungai yang airnya berkilau',
    'di reruntuhan paviliun tua', 'di mulut gua yang menghembuskan udara dingin',
    'di jembatan batu berlumut', 'di ladang rumput roh yang bergoyang',
    'di kaki air terjun yang bergemuruh', 'di persimpangan jalan setapak',
    'di bekas medan pertempuran kuno', 'di taman batu yang sunyi',
    'di bawah gerbang torii yang retak', 'di tebing yang menghadap jurang awan',
    'di sumur tua yang airnya hitam', 'di hutan bambu yang berdesir',
    'di makam tanpa nama', 'di altar batu yang dipenuhi sesaji kering',
    'di gubuk jerami yang hampir roboh', 'di danau kecil berair jernih',
    'di tangga batu menuju kuil kosong', 'di pasar malam yang baru bubar',
    'di kebun obat liar', 'di gua es yang berkilauan', 'di padang ilalang setinggi dada',
    'di bawah pohon persik yang berbunga di luar musim'
  ];
  var THINGS = [
    'sebuah peti kayu berukir awan', 'pedang patah yang masih berdenyut energi',
    'botol giok berisi pil berkilau', 'peta kulit binatang yang sudah menguning',
    'lonceng perunggu kecil', 'batu roh sebesar kepalan tangan',
    'kitab teknik tanpa sampul', 'cermin perunggu yang memantulkan bayangan terlambat',
    'telur beast yang hangat', 'kunci tembaga berkarat', 'kantung sutra berisi biji roh',
    'jimat kertas yang belum terbakar', 'seruling bambu berukir naga',
    'bendera formasi yang robek', 'tungku alchemy mini', 'botol berisi air mata phoenix',
    'giok transmisi yang retak', 'timbangan emas kecil', 'topeng kayu berwajah iblis',
    'seikat rumput roh langka', 'kerang yang berbisik saat ditempel ke telinga',
    'rantai besi pengekang beast', 'payung kertas yang tidak basah oleh hujan',
    'sepasang sepatu bersulam awan'
  ];
  var TWISTS = [
    'Namun bayanganmu di tanah bergerak setengah detik lebih lambat dari tubuhmu.',
    'Tiba-tiba semua suara hutan berhenti, seolah dunia menahan napas.',
    'Ada jejak kaki segar yang mengarah ke tempat itu, lalu hilang begitu saja.',
    'Energi roh di sekitarmu berputar membentuk pusaran kecil yang tidak wajar.',
    'Dari kejauhan terdengar lonceng kuil yang seharusnya sudah runtuh seratus tahun lalu.',
    'Seekor bangau putih melintas dan menjatuhkan sehelai bulu tepat di kakimu.',
    'Tanah di bawahmu bergetar halus, seperti ada sesuatu yang terbangun jauh di bawah.',
    'Kamu mencium aroma obat langka yang tidak mungkin tumbuh di wilayah ini.',
    'Sebuah formasi kuno menyala redup begitu kamu melangkah mendekat.',
    'Angin membalik halaman kitab yang tidak kamu buka.',
    'Ada yang mengawasimu dari balik kabut, tetapi niatnya tidak terasa jahat.',
    'Batu-batu di sekeliling tersusun membentuk pola yang mirip rasi bintang.',
    'Suhu udara turun mendadak, napasmu berubah jadi uap putih.',
    'Kamu mendengar namamu dipanggil dengan suara yang sangat mirip suaramu sendiri.',
    'Seekor rubah berekor dua menatapmu, lalu berlari seolah ingin diikuti.',
    'Air di genangan terdekat beriak membentuk huruf kuno yang cepat hilang.',
    'Jimat di sakumu terasa hangat tanpa sebab.',
    'Kamu menemukan ukiran baru di batu tua: tanggal hari ini, ditulis ratusan tahun lalu.',
    'Langit di atas tempat itu berwarna sedikit lebih ungu dari langit lainnya.',
    'Ada sisa api unggun yang masih hangat, padahal tidak ada orang di sekitar.',
    'Burung-burung beterbangan membentuk lingkaran sempurna di atas kepalamu.',
    'Kamu merasa waktu berjalan lebih lambat di titik ini.',
    'Sebuah suara tua berbisik dari dalam tanah: "Akhirnya ada yang datang."',
    'Bayangan pohon-pohon di sini semuanya mengarah ke satu titik yang sama.'
  ];

  /* ---------- kejadian eksplorasi: 20 jenis ---------- */
  var KINDS = [
    { id: 'chest', title: 'Peti Tersembunyi', risk: 0.35,
      open: ['{weather} di {region}. {place}, kamu menemukan {thing} yang terkubur separuh di tanah.',
        'Langkahmu tersandung akar, dan di baliknya tersembunyi {thing} {place}.',
        'Di {region}, {actor} pernah menyembunyikan sesuatu {place} — dan hari ini kamu menemukannya: {thing}.'],
      choices: [['Bongkar paksa sekarang', 'Cepat, tapi mungkin ada jebakan'], ['Periksa formasi pengamannya dulu', 'Lebih aman, hasil lebih terjaga'], ['Tandai lokasi dan pergi', 'Tanpa risiko, dapat reputasi penjelajah']] },
    { id: 'hermit', title: 'Pertapa Misterius', risk: 0.1,
      open: ['{weather}. {place} di {region}, {actor} duduk bermeditasi sambil memegang {thing}.',
        '{actor} membuka mata saat kamu mendekat {place}. "Duduklah," katanya. "Tehku belum habis."',
        'Di {region}, {place}, {actor} menawarimu duduk dan bercerita tentang masa mudanya.'],
      choices: [['Minta petunjuk kultivasi', 'Peluang pencerahan dan CB besar'], ['Tukar bekal dengan ceritanya', 'Aman, dapat merit dan kabar dunia'], ['Bungkuk hormat lalu lanjut jalan', 'Tanpa risiko']] },
    { id: 'cave', title: 'Gua Tersembunyi', risk: 0.45,
      open: ['{weather} di {region}. {place} terbuka mulut gua yang tidak ada di peta mana pun, dan di dalamnya berkilau {thing}.',
        'Batu besar bergeser saat kamu bersandar {place} — sebuah gua rahasia menganga di {region}.',
        'Jejak energi roh menuntunmu {place}; sebuah gua kuno menunggu di {region}.'],
      choices: [['Masuk sampai ke ruang terdalam', 'Hadiah besar, risiko besar'], ['Jelajahi mulut gua saja', 'Hasil sedang, aman'], ['Segel kembali gua itu', 'Merit besar, tanpa hadiah materi']] },
    { id: 'ambush', title: 'Serangan Mendadak', risk: 0.6,
      open: ['{weather}. Baru saja kamu tiba {place} di {region}, semak-semak bergoyang — sesuatu menerjang ke arahmu!',
        'Di {region}, {place}, kamu merasakan niat membunuh. {actor} yang bersembunyi akhirnya menampakkan diri.',
        'Suara geraman memecah kesunyian {place}. Jalan pulangmu di {region} terhalang.'],
      choices: [['Hadapi langsung', 'Rampasan perang atau cedera'], ['Lempar umpan lalu menyelinap', 'Kehilangan sedikit, lolos aman'], ['Mundur perlahan', 'Selamat, tanpa hasil']] },
    { id: 'herb', title: 'Tanaman Roh Langka', risk: 0.25,
      open: ['{weather}. {place} di {region} tumbuh tanaman roh yang daunnya berdenyut cahaya, di samping {thing}.',
        'Aroma manis menuntunmu {place}. Di {region} ini, tanaman langka sedang mekar sempurna.',
        '{actor} pernah berkata tanaman seperti ini hanya mekar sekali dalam enam puluh tahun — dan kamu menemukannya {place}.'],
      choices: [['Panen seluruhnya sekarang', 'Bahan alchemy melimpah, mungkin dijaga beast'], ['Petik sebagian dengan hati-hati', 'Hasil sedang, tanaman tetap hidup'], ['Rawat dan tandai untuk nanti', 'Merit dan reputasi']] },
    { id: 'rescue', title: 'Kultivator Minta Tolong', risk: 0.4,
      open: ['{weather} di {region}. {place}, {actor} tergeletak terluka sambil menggenggam {thing}.',
        'Teriakan minta tolong terdengar {place}. Di {region}, seseorang terjebak formasi yang rusak.',
        '{actor} melambai lemah dari {place}. "Tolong... mereka masih mengejarku."'],
      choices: [['Tolong dan lindungi sampai aman', 'Reputasi dan hadiah besar, berisiko'], ['Beri pil dan tunjukkan jalan pulang', 'Aman, merit sedang'], ['Pura-pura tidak melihat', 'Tanpa risiko, tanpa apa-apa']] },
    { id: 'legacy', title: 'Warisan Kuno', risk: 0.3,
      open: ['{weather}. {place} di {region}, segel kuno retak dan menampakkan {thing} yang berdenyut seperti jantung.',
        'Darahmu menetes ke batu {place} — dan warisan kultivator kuno di {region} terbangun karenanya.',
        'Di {region}, {actor} meninggalkan warisan {place} untuk orang yang berjodoh. Hari ini, itu kamu.'],
      choices: [['Terima warisan sepenuhnya', 'CB dan harta besar, ujian menyakitkan'], ['Ambil sebagian yang aman', 'Hasil sedang tanpa ujian'], ['Tolak dan segel kembali', 'Merit besar']] },
    { id: 'ruins', title: 'Reruntuhan Berbisik', risk: 0.45,
      open: ['{weather} di {region}. Reruntuhan {place} masih menyimpan {thing} di antara puing-puingnya.',
        'Dinding runtuh {place} menampakkan ruang rahasia yang belum tersentuh sejak dinasti lama.',
        'Di {region}, reruntuhan ini konon menelan tiga tim penjelajah. {place}, pintunya terbuka untukmu.'],
      choices: [['Gali ruang rahasianya', 'Harta kuno atau jebakan kuno'], ['Kumpulkan yang di permukaan', 'Aman, hasil sedang'], ['Catat ukirannya lalu pergi', 'CB dari pemahaman sejarah']] },
    { id: 'blackmarket', title: 'Pasar Gelap', risk: 0.35,
      open: ['{weather}. {place} di {region}, {actor} membuka lapak tanpa papan nama. Dagangannya termasuk {thing}.',
        'Sandi rahasia yang kamu dengar di kedai ternyata benar: pasar gelap buka {place} malam ini.',
        'Di {region}, {actor} berbisik, "Barang bagus, harga teman. Tapi jangan tanya asalnya."'],
      choices: [['Beli barang paling mencurigakan', 'Bisa jackpot, bisa barang palsu'], ['Beli bahan biasa saja', 'Harga miring, aman'], ['Laporkan ke penjaga kota', 'Reputasi dan merit']] },
    { id: 'formation', title: 'Ujian Formasi', risk: 0.5,
      open: ['{weather} di {region}. Kamu melangkah {place} dan formasi kuno menyala — ujian dimulai, hadiahnya {thing}.',
        'Formasi ilusi menelanmu {place}. Di {region}, hanya yang berhati jernih yang bisa keluar membawa hadiah.',
        '{actor} meninggalkan formasi ujian {place}. Pusatnya berkilau menggoda.'],
      choices: [['Pecahkan inti formasinya', 'Hadiah penuh atau cedera jiwa'], ['Ikuti jalur aman formasi', 'Hadiah kecil, selamat'], ['Mundur sebelum terjebak', 'Tanpa hasil']] },
    { id: 'beast', title: 'Beast Liar', risk: 0.5,
      open: ['{weather}. {place} di {region}, seekor beast liar menjaga {thing} dan menatapmu tanpa berkedip.',
        'Beast muda yang terluka meringkuk {place}. Induknya entah di mana.',
        'Di {region}, jejak cakar raksasa berakhir {place} — pemiliknya masih di dekat sini.'],
      choices: [['Tantang beast itu', 'Inti beast dan harta, atau cedera'], ['Beri makan dan dekati pelan-pelan', 'Peluang beast jinak dan hadiah'], ['Hindari wilayahnya', 'Aman']] },
    { id: 'portal', title: 'Portal Tak Stabil', risk: 0.55,
      open: ['{weather} di {region}. Udara robek {place} membentuk portal yang berdenyut; di seberangnya terlihat {thing}.',
        'Portal kecil berputar {place}, sesekali memuntahkan batu roh dari entah mana.',
        'Di {region}, ruang di {place} terlipat. Sekali melangkah, kamu bisa tiba di mana saja.'],
      choices: [['Masuk ke dalam portal', 'Hasil tak terduga, risiko tak terduga'], ['Jangkau barang di tepi portal', 'Hasil sedang, cukup aman'], ['Tutup portal dengan formasi', 'Merit besar']] },
    { id: 'tomb', title: 'Makam Kultivator', risk: 0.4,
      open: ['{weather}. {place} di {region} berdiri makam kultivator zaman dulu, dan di atasnya tergeletak {thing}.',
        'Nisan tanpa nama {place} bergetar halus saat kamu lewat, seolah menyapa.',
        'Di {region}, makam ini dijaga {actor} yang sudah sangat tua. Ia mengangguk padamu.'],
      choices: [['Masuk ke ruang makam', 'Warisan atau kutukan'], ['Bersihkan makam dan berdoa', 'Merit dan berkah kecil'], ['Lewati dengan hormat', 'Tanpa hasil']] },
    { id: 'falls', title: 'Air Terjun Roh', risk: 0.15,
      open: ['{weather} di {region}. Air terjun {place} mengalirkan energi roh pekat; di batunya tergeletak {thing}.',
        'Di bawah air terjun {place}, tekanan airnya cukup untuk menempa tubuh kultivator.',
        '{actor} dulu berkultivasi di air terjun {region} ini selama tiga tahun tanpa berhenti.'],
      choices: [['Berkultivasi di bawah terjunan', 'CB besar, tubuh babak belur'], ['Minum dan tampung air rohnya', 'Qi dan bahan alchemy'], ['Istirahat di tepinya', 'Pulih dan merit kecil']] },
    { id: 'auction', title: 'Lelang Jalanan', risk: 0.3,
      open: ['{weather}. {place} di {region}, {actor} melelang {thing} di hadapan kerumunan kecil.',
        'Lelang dadakan pecah {place}. Barang terakhirnya membuat semua orang terdiam.',
        'Di {region}, lelang ini tidak tercatat di balai mana pun — dan justru itu menariknya.'],
      choices: [['Ikut menawar agresif', 'Barang langka atau kantong bolong'], ['Tawar sekali dengan santai', 'Peluang kecil, risiko kecil'], ['Tonton saja dan catat harga', 'Pengetahuan pasar, reputasi']] },
    { id: 'duel', title: 'Tantangan Duel', risk: 0.5,
      open: ['{weather} di {region}. {place}, {actor} menancapkan pedang ke tanah. "Duel. Yang kalah menyerahkan {thing}."',
        'Kultivator muda menghadangmu {place}. "Kudengar namamu. Buktikan."',
        'Di {region}, arena dadakan terbentuk {place} dan semua mata menatapmu.'],
      choices: [['Terima duel sampai tuntas', 'Hadiah dan nama besar, atau cedera'], ['Duel persahabatan tiga jurus', 'Hasil sedang, aman'], ['Tolak dengan sopan', 'Reputasi tetap terjaga']] },
    { id: 'spring', title: 'Mata Air Penyembuh', risk: 0.1,
      open: ['{weather}. {place} di {region} memancar mata air yang uapnya berbau obat; di tepinya ada {thing}.',
        'Mata air roh {place} konon menyembuhkan luka lama dan membuka meridian tersumbat.',
        '{actor} meninggalkan tanda di {place}: "Air ini untuk yang membutuhkan."'],
      choices: [['Rendam dan serap energinya', 'CB dan pemulihan besar'], ['Tampung airnya untuk pil', 'Bahan alchemy langka'], ['Bersihkan mata air untuk orang lain', 'Merit dan reputasi']] },
    { id: 'caravan', title: 'Karavan Terjebak', risk: 0.35,
      open: ['{weather} di {region}. Karavan dagang terjebak lumpur {place}; muatannya termasuk {thing}.',
        '{actor} memimpin karavan yang rodanya patah {place}. Bandit bisa datang kapan saja.',
        'Di {region}, karavan ini membawa barang untuk sekte besar — dan sedang dalam masalah.'],
      choices: [['Kawal karavan sampai kota', 'Bayaran besar, risiko bandit'], ['Bantu perbaiki roda saja', 'Bayaran sedang, aman'], ['Tukar bekal lalu pergi', 'Hasil kecil']] },
    { id: 'omen', title: 'Pertanda Langit', risk: 0.2,
      open: ['{weather} di {region}. {place}, langit membentuk pola aneh dan {thing} jatuh dari atas.',
        'Bintang jatuh siang bolong {place}. Semua kultivator di {region} menengadah.',
        'Awan berbentuk naga melintas di atas {place}, lalu hujan batu roh turun sebentar.'],
      choices: [['Kejar titik jatuhnya', 'Harta langit atau bahaya langit'], ['Kumpulkan sisa-sisanya di sekitar', 'Hasil sedang'], ['Bermeditasi di bawah pertanda', 'Pencerahan dan CB']] },
    { id: 'shrine', title: 'Kuil Terlupakan', risk: 0.25,
      open: ['{weather}. Kuil kecil {place} di {region} masih terawat, padahal tidak ada desa di dekat sini. Di altarnya: {thing}.',
        'Lonceng kuil {place} berbunyi sendiri saat kamu tiba, tiga kali.',
        'Di {region}, kuil ini dipersembahkan untuk dewa yang namanya sudah dilupakan semua orang.'],
      choices: [['Masuk dan berdoa di altar', 'Berkah atau ujian hati'], ['Tinggalkan sesaji', 'Merit dan reputasi'], ['Perbaiki atap kuil yang bocor', 'Merit besar, hasil kecil']] }
  ];

  POE.Narrative = {};

  POE.Narrative.exploreEvent = function (state, region, rng) {
    rng = rng || Math.random;
    state = state || {};
    var kind = pick(rng, KINDS);
    var ctx = {
      region: (region && region.name) || 'wilayah tak bernama',
      actor: pick(rng, ACTORS), place: pick(rng, PLACES),
      thing: pick(rng, THINGS), weather: pick(rng, WEATHER),
      realm: realmName(state), name: state.name || 'Kultivator'
    };
    var text = fresh(state, function () {
      return fill(pick(rng, kind.open), ctx) + ' ' + pick(rng, TWISTS);
    });
    return {
      id: kind.id + '-' + hash(text),
      kindId: kind.id,
      title: kind.title + ' — ' + ctx.region,
      text: text,
      regionId: region && region.id || null,
      threat: (region && typeof region.threat === 'number') ? region.threat : ((state.realmIdx || 0) + 1),
      choices: kind.choices.map(function (c) { return { label: c[0], hint: c[1] }; })
    };
  };

  /* Efek pilihan: berskala threat wilayah & realm, tidak pernah negatif. */
  POE.Narrative.applyChoice = function (state, event, idx, rng) {
    rng = rng || Math.random;
    if (!state || !event) return { ok: false, msg: 'Kejadian tidak valid.', rewards: {} };
    state.resources = state.resources || {};
    state.inventory = state.inventory || {};
    var kind = byId(KINDS, event.kindId) || KINDS[0];
    var threat = Math.max(1, event.threat || 1);
    var realmIdx = state.realmIdx || 0;
    var scale = threat * Math.pow(2.1, realmIdx) ;
    var rewards = {};
    function give(res, qty) {
      qty = Math.max(1, Math.round(qty));
      state.resources[res] = (state.resources[res] || 0) + qty;
      rewards[res] = (rewards[res] || 0) + qty;
    }
    function giveItem() {
      var items = (data().ITEMS || []).filter(function (i) {
        return i.rarity === 'common' || i.rarity === 'rare' || i.rarity === 'epic';
      });
      if (!items.length) return null;
      var it = pick(rng, items);
      state.inventory[it.id] = (state.inventory[it.id] || 0) + 1;
      rewards.itemId = it.id;
      return it;
    }
    function giveCb(mult) {
      var cb = Math.round((30 + rng() * 70) * scale * mult);
      state.cb = (state.cb || 0) + cb;
      rewards.cb = (rewards.cb || 0) + cb;
      return cb;
    }
    var msg;
    if (idx === 0) { /* berani */
      if (rng() < kind.risk) {
        var mins = 5 + Math.floor(rng() * 11);
        state.injuryUntil = Math.max(state.injuryUntil || 0, Date.now() + mins * 60000);
        rewards.injuryMin = mins;
        give('spiritStone', 8 * scale);
        msg = 'Kamu memaksakan diri dan berhasil lolos, tetapi tubuhmu cedera. Efisiensi kultivasi turun selama ' + mins + ' menit. Sedikit batu roh tetap kamu bawa pulang.';
      } else {
        give('spiritStone', (40 + rng() * 80) * scale);
        give(rng() < 0.5 ? 'spiritHerb' : 'beastCore', (2 + rng() * 5) * Math.max(1, threat / 2));
        giveCb(1.6);
        var it1 = rng() < 0.55 ? giveItem() : null;
        if (rng() < 0.4 && POE.addBuff) { POE.addBuff(state, 'cult', 1.5, 1800, event.title); rewards.buff = 'cult x1.5 30mnt'; }
        msg = 'Keberanianmu terbayar! ' + (it1 ? 'Kamu memperoleh ' + it1.name + ' beserta ' : 'Kamu membawa pulang ') +
          'batu roh, bahan langka, dan pencerahan kultivasi dari ' + event.title + '.';
      }
    } else if (idx === 1) { /* hati-hati */
      give('spiritStone', (18 + rng() * 30) * scale);
      give('spiritHerb', (1 + rng() * 3) * Math.max(1, threat / 2));
      giveCb(0.8);
      var it2 = rng() < 0.3 ? giveItem() : null;
      give('merit', 1 + Math.floor(rng() * 3));
      msg = 'Dengan hati-hati kamu menyelesaikan ' + event.title + ' tanpa luka' +
        (it2 ? ', bahkan menemukan ' + it2.name : '') + '. Hasilnya lumayan dan meritmu bertambah.';
    } else { /* amati / pergi */
      giveCb(0.5);
      give('reputation', 1 + Math.floor(rng() * 4));
      give('merit', 2 + Math.floor(rng() * 4));
      if (rng() < 0.25) give('spiritStone', 6 * scale);
      msg = 'Kamu memilih jalan bijak di ' + event.title + '. Namamu harum, merit bertambah, dan pemahamanmu tentang Dao makin dalam.';
    }
    if (state.stats) state.stats.explores = (state.stats.explores || 0) + 1;
    return { ok: true, msg: msg, rewards: rewards };
  };

  /* ---------- dialog NPC: sapaan x mood x topik peran x konteks x penutup ---------- */
  var GREET = [
    'Ah, {name}.', 'Kultivator {name}, akhirnya datang juga.', 'Selamat {time}, {name}.',
    'Wajah baru? Oh, {name}.', 'Hmm, aura {realm}... kamu {name}, kan?',
    'Masuk, masuk, {name}.', '{name}! Sudah lama tidak kelihatan.',
    'Salam, sesama penempuh Dao.', 'Kamu tampak lebih kuat dari terakhir kali, {name}.',
    'Duduk dulu, {name}.', 'Angin apa yang membawamu kemari, {name}?',
    'Aku sudah menebak kamu akan datang hari ini, {name}.', 'Halo, {name}.',
    'Kultivator {realm} sepertimu jarang mampir.', 'Nah, ini dia orangnya. {name}.',
    'Jubahmu berdebu, {name}. Habis dari jauh?'
  ];
  var MOOD = [
    'katanya sambil tersenyum lebar', 'katanya dengan nada lelah', 'katanya sambil mengusap janggut',
    'katanya setengah berbisik', 'katanya dengan mata berbinar', 'katanya sambil tertawa kecil',
    'katanya dengan dahi berkerut', 'katanya sambil menuang teh', 'katanya tanpa menoleh dari pekerjaannya',
    'katanya sambil menepuk bahumu', 'katanya dengan nada bangga', 'katanya sambil menghela napas panjang'
  ];
  var TOPICS_GENERIC = [
    'Harga batu roh naik lagi minggu ini, semua orang mengeluh.',
    'Kabarnya ada warisan kuno yang segelnya mulai retak di pegunungan.',
    'Kultivator muda sekarang maunya serba cepat, padahal Dao tidak bisa diburu.',
    'Kemarin ada beast liar turun ke ladang, untung cepat diusir.',
    'Musim hujan roh sebentar lagi; tanaman obat akan melimpah.',
    'Sekte-sekte besar sedang merekrut murid, suasananya ramai sekali.',
    'Aku dengar klan-klan lama mulai bergerak lagi setelah seratus tahun diam.',
    'Tribulasi petir di gunung sebelah kemarin terlihat dari sini, mengerikan.',
    'Pil kualitas Perfect terakhir kali muncul sepuluh tahun lalu di kota ini.',
    'Jalan ke wilayah berikutnya katanya dijaga formasi kuno.',
    'Ada kultivator iblis menyamar jadi pedagang, hati-hati kalau bertransaksi.',
    'Bangau putih terbang rendah pagi ini, pertanda baik katanya.',
    'Sumur tua di ujung jalan airnya berubah manis, aneh sekali.',
    'Turnamen antar-sekte akan digelar; semua orang berlatih keras.',
    'Harga rumput roh jatuh karena panen raya di lembah.',
    'Kakekku dulu bilang, realm tinggi bukan soal bakat, tapi soal tidak berhenti.',
    'Portal kecil muncul lagi di hutan, jangan dekat-dekat.',
    'Pasar malam minggu depan katanya ada lelang barang langka.',
    'Murid-murid baru sekte sebelah sombongnya bukan main.',
    'Aku bermimpi naga semalam. Entah pertanda apa.'
  ];
  var TOPICS_ROLE = [
    [/pedagang|toko|pasar|merchant/i, [
      'Barangku segar semua, baru datang dari karavan kemarin.',
      'Untukmu harga teman, tapi jangan bilang-bilang.',
      'Stok pilku menipis; alkemis langgananku sedang naik realm.',
      'Kalau punya inti beast, aku beli harga tinggi hari ini saja.',
      'Giok roh sedang langka, yang punya pasti kaya mendadak.']],
    [/besi|tempa|blacksmith|pandai/i, [
      'Pedang bagus lahir dari sabar, bukan dari api besar.',
      'Bijih besimu kualitasnya lumayan; mau kutempa jadi apa?',
      'Palu ini sudah menemaniku empat puluh tahun.',
      'Enhancement gagal itu biasa; yang penting jangan menyerah.',
      'Baja dingin dari utara sedang kutunggu kirimannya.']],
    [/alkem|pil|obat|tabib/i, [
      'Pil yang baik tidak meledak di tungku; kalau meledak, itu pelajaran.',
      'Rumput roh tahun ini kualitasnya di atas rata-rata.',
      'Jangan minum pil breakthrough sebelum fondasimu kokoh.',
      'Resep kuno itu separuhnya omong kosong, separuhnya harta karun.',
      'Tanganku masih bau belerang dari racikan semalam.']],
    [/penjaga|gerbang|guard/i, [
      'Kota ini aman selama aku berjaga. Kurang lebih.',
      'Tadi malam ada bayangan melompati tembok; cepat sekali.',
      'Kalau keluar kota, bawa jimat. Beast sedang musim kawin, galak-galaknya.',
      'Kapten bilang patroli ditambah minggu ini.',
      'Aku sudah hafal semua wajah di kota ini, termasuk wajahmu.']],
    [/guru|tetua|elder|master/i, [
      'Duduk. Napasmu masih kasar; fondasi belum selesai.',
      'Realm bukan tangga untuk dipamerkan, tapi jalan untuk dijalani.',
      'Muridku yang paling berbakat justru yang paling malas. Sayang sekali.',
      'Dao yang bisa dijelaskan bukan Dao yang sejati, tapi kita coba saja.',
      'Seratus tahun lalu aku juga sepertimu: tidak sabaran.']],
    [/petani|ladang|kebun/i, [
      'Padi roh tahun ini gemuk-gemuk, syukur.',
      'Hama tikus roh menyerang lagi; kucingku kewalahan.',
      'Tanah di sini subur karena dekat mata air roh.',
      'Kalau hujan roh turun minggu ini, panenku dua kali lipat.',
      'Tanganku kapalan, tapi hatiku tenang. Itu juga kultivasi, kan?']],
    [/pemburu|hunter/i, [
      'Jejak beast besar mengarah ke sungai; jangan ke sana sendirian.',
      'Inti beast kualitas bagus sedang dicari alkemis kota.',
      'Busurku baru kupasang tali urat naga tanah.',
      'Beast yang terluka lebih berbahaya dari beast yang lapar.',
      'Aku pernah melihat rubah berekor sembilan. Sekali. Tidak akan kulupa.']],
    [/biksu|pendeta|kuil/i, [
      'Teh ini dari daun yang kupetik sendiri di belakang kuil.',
      'Semua makhluk sedang menempuh jalannya masing-masing.',
      'Lonceng kuil berbunyi tiga kali pagi ini tanpa dipukul siapa pun.',
      'Karma itu seperti utang; selalu menemukan jalan pulang.',
      'Duduklah sebentar. Dunia tidak akan lari.']],
    [/murid|disciple/i, [
      'Kakak seperguruan, ajari aku jurus yang kemarin!',
      'Tetua bilang aku harus menyapu halaman seratus hari. Seratus!',
      'Aku baru naik satu sublevel, rasanya seperti terbang.',
      'Pil dari dapur sekte rasanya seperti kapur, tapi manjur.',
      'Suatu hari aku akan jadi tetua. Catat kata-kataku.']],
    [/nelayan|ikan/i, [
      'Ikan roh di danau ini makin pintar; umpanku dicuri terus.',
      'Air danau semalam bercahaya. Pasti ada harta di dasarnya.',
      'Perahuku tua, tapi tidak pernah tenggelam. Seperti aku.',
      'Kalau dapat ikan sisik emas, hidupku berubah.',
      'Angin dari danau membawa bau hujan roh.']],
    [/bangsawan|tuan|nona/i, [
      'Keluargaku sudah menjaga kota ini tujuh generasi.',
      'Undangan jamuan klan sudah kusimpan untukmu.',
      'Politik sekte itu melelahkan; untung ada teh.',
      'Anakku baru diterima di sekte besar. Aku bangga sekali.',
      'Jangan percaya senyum orang istana, termasuk senyumku.']],
    [/pengemis/i, [
      'Koin kecil untuk perut tua ini, kultivator baik hati?',
      'Aku dulu juga kultivator. Dulu. Cerita panjang.',
      'Di bawah jembatan sana ada formasi yang tidak disadari siapa pun.',
      'Orang kaya memberiku koin; orang miskin memberiku roti. Yang kedua lebih berkesan.',
      'Tidur di bawah langit itu juga meditasi, kalau dipikir-pikir.']]
  ];
  var CONTEXT = [
    'Apalagi di {time} seperti ini, {weather}.',
    'Kultivator {realm} sepertimu pasti paham maksudku.',
    'Sejak kamu bergabung dengan {sect}, namamu sering disebut orang.',
    'Klan {clan} pasti bangga punya anggota sepertimu.',
    '{weather} — hari yang bagus untuk berkultivasi.',
    'Di musim seperti ini, {weather}, semua orang jadi waspada.',
    'Kalau kamu terus naik realm secepat ini, tetua pun akan melirik.',
    'Jalanmu masih panjang, {name}, tapi langkahmu sudah benar.',
    'Dunia kultivasi sedang tidak tenang belakangan ini.',
    'Aku dengar wilayah-wilayah jauh mulai terbuka untuk kultivator sekelasmu.',
    'Orang-orang membicarakanmu di kedai teh kemarin.',
    '{weather}, dan entah kenapa aku teringat masa mudaku.',
    'Realm {realm} bukan akhir; itu baru pintu berikutnya.',
    'Hati-hati di jalan pulang, {time} begini beast mulai keluar.',
    'Kamu membawa aura yang berbeda dari kultivator kebanyakan.',
    'Semoga Dao mempertemukan kita lagi dalam keadaan lebih baik.'
  ];
  var CLOSER = [
    'Sudah, jangan lama-lama di sini. Jalanmu menunggu.',
    'Kalau butuh apa-apa, kembali saja kemari.',
    'Sampaikan salamku untuk gurumu.',
    'Jaga dirimu baik-baik di luar sana.',
    'Nanti kalau naik realm, traktir aku teh.',
    'Pergilah, dan jangan menoleh ke belakang.',
    'Aku harus kembali bekerja. Senang bertemu denganmu.',
    'Ingat kata-kataku ini, suatu hari berguna.',
    'Semoga perjalananmu lancar, {name}.',
    'Sampai jumpa di puncak jalan kultivasi.',
    'Hati-hati, dan jangan percaya semua orang.',
    'Kalau menemukan rumput roh langka, ingat aku.',
    'Dao menyertaimu, {name}.',
    'Sudah sana, jangan ganggu orang tua ini lagi. Ha!'
  ];

  function ctxOf(state, rng) {
    return {
      name: (state && state.name) || 'Kultivator',
      realm: realmName(state || {}),
      sect: orgName(state, 'sect') || 'sektemu',
      clan: orgName(state, 'clan') || 'klanmu',
      weather: pick(rng, WEATHER).toLowerCase(),
      time: timeWord()
    };
  }

  POE.Narrative.npcLine = function (state, npc, rng) {
    rng = rng || Math.random;
    npc = npc || {};
    var role = String(npc.role || '');
    var topics = TOPICS_GENERIC;
    for (var i = 0; i < TOPICS_ROLE.length; i++) {
      if (TOPICS_ROLE[i][0].test(role)) { topics = TOPICS_ROLE[i][1].concat(TOPICS_GENERIC.slice(0, 6)); break; }
    }
    return fresh(state, function () {
      var ctx = ctxOf(state, rng);
      return fill(pick(rng, GREET), ctx) + ' ' + pick(rng, topics) + ' ' +
        fill(pick(rng, CONTEXT), ctx) + '" ' + pick(rng, MOOD) + '. "' +
        fill(pick(rng, CLOSER), ctx) + '"';
    });
  };

  /* ---------- companion ---------- */
  var COMP_STAGE = [
    ['Kita baru saling kenal, {name}. Jangan berharap banyak dulu.', 'Aku masih menilai apakah kamu bisa dipercaya.', 'Jaga jarak yang sopan, ya.'],
    ['Kamu ternyata tidak seburuk kesan pertamaku.', 'Ngobrol denganmu lumayan menyenangkan.', 'Kapan-kapan ajak aku menjelajah lagi.'],
    ['Sebagai teman, aku akan jujur: kamu berkembang pesat.', 'Aku mulai terbiasa dengan kehadiranmu.', 'Kalau ada masalah, ceritakan padaku.'],
    ['Kamu salah satu dari sedikit orang yang kupercaya.', 'Di sisimu, jalan kultivasi terasa tidak sepi.', 'Aku akan menjaga punggungmu, selalu.'],
    ['Kita sudah melewati banyak hal bersama, {name}.', 'Tanpamu, mungkin aku sudah menyerah di tengah jalan.', 'Ke mana pun Dao membawamu, aku ikut.'],
    ['Jiwa kita sudah terikat; jarak tidak berarti apa-apa lagi.', 'Bahkan surga pun tidak bisa memisahkan kita.', 'Kamu adalah rumahku di jalan keabadian ini.']
  ];
  var COMP_TOPIC = [
    'Aku bermimpi tentang kampung halamanku semalam.',
    'Teknik barumu kemarin mengesankan, sungguh.',
    'Kadang aku bertanya-tanya, apa yang ada di ujung jalan ini.',
    'Beast peliharaanmu menatapku terus tadi. Lucu.',
    'Aku menemukan tempat meditasi yang bagus di dekat kediaman.',
    'Sekte-sekte besar mulai melirikmu; berhati-hatilah.',
    'Teh buatanmu makin enak saja.',
    'Aku ingin melihat Celestial Realm dengan mata kepalaku sendiri.',
    'Luka lamaku kambuh kalau cuaca seperti ini.',
    'Kamu ingat pertama kali kita bertemu? Aku masih ingat jelas.',
    'Jangan terlalu memaksakan breakthrough; aku khawatir.',
    'Ada lagu lama yang terus terngiang di kepalaku hari ini.',
    'Klan dan sekte sama-sama menuntut loyalitasmu; pilih dengan bijak.',
    'Aku berlatih jurus baru diam-diam. Nanti kutunjukkan.',
    'Dunia ini luas, dan kita baru melihat seujung kuku.',
    'Kalau kita mencapai keabadian, apa yang akan kamu lakukan pertama kali?'
  ];
  var COMP_CLOSE = [
    'Sudah, ayo lanjut berkultivasi.', 'Istirahatlah, kamu terlihat lelah.',
    'Aku di sini kalau kamu butuh.', 'Jangan lupa makan, kultivator juga manusia.',
    'Sampai nanti, {name}.', 'Jaga dirimu. Itu perintah.',
    'Ayo, jalan masih panjang.', 'Aku percaya padamu.',
    'Besok kita latihan bersama lagi.', 'Tidur yang nyenyak malam ini.',
    'Kamu tidak sendirian, ingat itu.', 'Dao menyertai kita berdua.'
  ];
  POE.Narrative.companionLine = function (state, comp, stage, rng) {
    rng = rng || Math.random;
    stage = Math.max(0, Math.min(5, stage || 0));
    var personality = comp && comp.personality ? String(comp.personality) : '';
    return fresh(state, function () {
      var ctx = ctxOf(state, rng);
      var extra = personality && rng() < 0.35 ? ' (' + personality.split('.')[0] + '.)' : '';
      return fill(pick(rng, COMP_STAGE[stage]), ctx) + ' ' + pick(rng, COMP_TOPIC) + ' ' +
        fill(pick(rng, CONTEXT), ctx) + ' ' + fill(pick(rng, COMP_CLOSE), ctx) + extra;
    });
  };

  /* ---------- ambient ---------- */
  var AMBIENT = {
    sect: ['Lonceng sekte berdentang dari paviliun utama.', 'Murid-murid berlatih pedang di lapangan berdebu.', 'Tetua berjalan pelan sambil membaca kitab.'],
    clan: ['Anak-anak klan berlarian di halaman kediaman.', 'Patriark sedang menerima tamu di aula utama.', 'Bendera klan berkibar di menara pengawas.'],
    dwelling: ['Murid-muridmu bekerja sambil bersenandung.', 'Aroma obat dari ruang alchemy menyebar ke seluruh kediaman.', 'Formasi pengumpul Qi berdenyut lembut.'],
    market: ['Pedagang berteriak menawarkan dagangannya.', 'Aroma sate dan teh melayang di udara pasar.', 'Tawar-menawar sengit terdengar di lapak sebelah.'],
    explore: ['Jejak beast masih segar di tanah.', 'Suara hutan berubah-ubah seperti napas raksasa.', 'Energi roh di sini lebih pekat dari biasanya.'],
    home: ['Bangau melintas di atas gerbang surga.', 'Kelopak bunga beterbangan di halaman meditasi.', 'Air terjun jauh terdengar seperti musik.']
  };
  var AMBIENT_MID = [
    'Seseorang tertawa di kejauhan.', 'Angin membawa suara kecapi yang samar.',
    'Dua kultivator berdebat soal teknik di sudut jalan.', 'Seekor kucing roh tidur di atas genting.',
    'Bau hujan roh tercium dari arah gunung.', 'Anak kecil menirukan gerakan pedang dengan ranting.',
    'Seorang murid berlari membawa gulungan pesan.', 'Lentera-lentera mulai dinyalakan satu per satu.',
    'Suara palu pandai besi berdentang berirama.', 'Burung-burung pulang ke sarang di pohon pinus.',
    'Seorang kakek bermain catur sendirian, melawan dirinya sendiri.', 'Kabut tipis merayap masuk dari gerbang.',
    'Aroma pil yang baru jadi membuat perutmu berbunyi.', 'Beast peliharaan seseorang menggeram pelan.',
    'Kultivator muda berlatih melayang, lalu jatuh dengan memalukan.', 'Doa sore terdengar dari kuil kecil di ujung jalan.',
    'Seorang alkemis mengumpat karena tungkunya meledak lagi.', 'Anak-anak mengejar kupu-kupu roh yang bercahaya.',
    'Penjual bakpao berteriak lebih keras dari penjual pedang.', 'Seekor bangau mendarat di atap dan menatap semua orang dengan angkuh.',
    'Dua murid berlatih formasi dan tidak sengaja mengunci guru mereka.', 'Aroma teh melati menguar dari kedai di pojok.',
    'Seorang pemburu memamerkan tanduk beast sebesar lengan.', 'Lonceng angin berdenting tanpa angin yang terasa.'
  ];
  POE.Narrative.ambientLine = function (state, context, rng) {
    rng = rng || Math.random;
    var openers = AMBIENT[context] || AMBIENT.home;
    return fresh(state, function () {
      var ctx = ctxOf(state, rng);
      return pick(rng, openers) + ' ' + pick(rng, AMBIENT_MID) + ' ' + fill(pick(rng, CONTEXT), ctx);
    });
  };

  /* ---------- breakthrough / tribulation / combat ---------- */
  var BT_OK = ['Meridianmu meledak terbuka satu per satu!', 'Qi di sekitarmu berputar jadi pusaran emas!',
    'Langit seolah membuka mata dan menatapmu!', 'Tubuhmu terasa ringan seperti kapas!',
    'Dantianmu berdenyut seperti matahari kecil!', 'Suara retakan terdengar dari dalam jiwamu — itu batas lama yang pecah!'];
  var BT_FAIL = ['Qi-mu berbalik arah dan menghantam meridian!', 'Pusaran energi buyar di detik terakhir!',
    'Rasa sakit menusuk dari dantian ke seluruh tubuh!', 'Langit bergemuruh, seolah mengejek kegagalanmu!',
    'Darah segar menyembur dari mulutmu!', 'Formasi di sekelilingmu retak dan padam!'];
  var BT_MID = ['Keringat membasahi jubahmu.', 'Tanah di bawahmu retak membentuk pola laba-laba.',
    'Bangau-bangau beterbangan panik dari pepohonan.', 'Energi roh dari radius seratus langkah tersedot ke tubuhmu.',
    'Bayanganmu memanjang dan menari di dinding.', 'Suara lonceng tak terlihat berdentang di kepalamu.',
    'Kelopak bunga berputar mengelilingimu seperti badai kecil.', 'Udara bergetar hingga gigimu ikut bergemeletuk.'];
  var BT_CLOSE_OK = ['Realm baru tercapai. Jalan keabadian makin dekat!', 'Kamu bukan lagi orang yang sama seperti semenit lalu.',
    'Kekuatan baru mengalir di setiap nadimu.', 'Surga mencatat namamu satu tingkat lebih tinggi.'];
  var BT_CLOSE_FAIL = ['Kamu gagal, tapi tidak hancur. Itu yang penting.', 'Dao tidak menghukum yang berusaha; ia hanya menunggu.',
    'Istirahat, pulihkan diri, coba lagi. Semua kultivator besar pernah gagal.', 'Kegagalan ini akan jadi fondasi keberhasilan berikutnya.'];
  POE.Narrative.breakthroughLine = function (state, success, rng) {
    rng = rng || Math.random;
    return fresh(state, function () {
      var ctx = ctxOf(state, rng);
      return pick(rng, success ? BT_OK : BT_FAIL) + ' ' + pick(rng, BT_MID) + ' ' +
        fill(pick(rng, CONTEXT), ctx) + ' ' + pick(rng, success ? BT_CLOSE_OK : BT_CLOSE_FAIL);
    });
  };

  var TRIB_SKY = ['Awan hitam menelan matahari dalam sekejap.', 'Langit robek oleh cahaya ungu yang menyilaukan.',
    'Angin berhenti total; dunia menahan napas.', 'Petir menari di antara awan seperti naga marah.',
    'Tekanan langit membuat lututmu hampir menekuk.', 'Suara gemuruh datang dari segala arah sekaligus.'];
  var TRIB_BODY = ['Kulitmu terasa terbakar dari dalam.', 'Meridianmu bergetar menahan hantaman langit.',
    'Kamu menggertakkan gigi sampai berdarah.', 'Qi pelindungmu retak lapis demi lapis.',
    'Jantungmu berdetak seirama dengan gemuruh langit.', 'Setiap napas terasa seperti menelan bara.'];
  var TRIB_CLOSE = ['Langit belum selesai denganmu.', 'Satu gelombang lagi. Bertahanlah.',
    'Inilah harga menuju keabadian.', 'Kalau lolos, namamu akan dikenang langit.',
    'Jangan menunduk. Tatap langit itu balik.', 'Dao menguji, bukan membenci.'];
  POE.Narrative.tribulationLine = function (state, type, wave, rng) {
    rng = rng || Math.random;
    var typeName = type || 'Heavenly Tribulation';
    return fresh(state, function () {
      var ctx = ctxOf(state, rng);
      return typeName + ' gelombang ke-' + (wave || 1) + ' turun! ' + pick(rng, TRIB_SKY) + ' ' +
        pick(rng, TRIB_BODY) + ' ' + fill(pick(rng, CONTEXT), ctx) + ' ' + pick(rng, TRIB_CLOSE);
    });
  };

  var COMBAT_OPEN = ['{monster} menggeram dan menerjang!', '{monster} mengelilingimu mencari celah!',
    'Mata {monster} menyala merah di kegelapan!', '{monster} menghentakkan tanah hingga bergetar!',
    '{monster} membuka rahangnya lebar-lebar!', 'Aura membunuh {monster} membuat udara membeku!'];
  var COMBAT_MID = ['Debu beterbangan menutupi pandangan.', 'Batu-batu kecil melayang karena tekanan energi.',
    'Suara benturan menggema ke seluruh lembah.', 'Percikan api menari di udara.',
    'Tanah retak di bawah kaki kalian berdua.', 'Angin berputar mengikuti gerakanmu.',
    'Bayangan kalian berkelebat terlalu cepat untuk diikuti mata.', 'Qi dan niat membunuh bertabrakan di udara.'];
  var COMBAT_CLOSE = ['Jangan lengah sedetik pun!', 'Satu kesalahan bisa fatal.',
    'Rasakan ritme pertarungannya.', 'Dao pedangmu diuji di sini.',
    'Bertahan atau menyerang, putuskan sekarang!', 'Inilah jalan kultivator yang sesungguhnya.'];
  POE.Narrative.combatFlavor = function (state, monster, rng) {
    rng = rng || Math.random;
    var name = (monster && monster.name) || 'Monster liar';
    return fresh(state, function () {
      var ctx = ctxOf(state, rng);
      return fill(pick(rng, COMBAT_OPEN), { monster: name }) + ' ' + pick(rng, COMBAT_MID) + ' ' +
        fill(pick(rng, CONTEXT), ctx) + ' ' + pick(rng, COMBAT_CLOSE);
    });
  };

  /* ---------- hitungan kombinasi (konservatif, dari fragmen nyata) ---------- */
  POE.Narrative.combinationCounts = function () {
    var roleTopics = 0;
    TOPICS_ROLE.forEach(function (r) { roleTopics += r[1].length; });
    return {
      exploreEvent: KINDS.length * 3 * ACTORS.length * PLACES.length * THINGS.length * WEATHER.length * TWISTS.length,
      exploreKinds: KINDS.length,
      npcLine: GREET.length * (TOPICS_GENERIC.length + roleTopics) * CONTEXT.length * MOOD.length * CLOSER.length,
      companionLine: 3 * COMP_TOPIC.length * CONTEXT.length * COMP_CLOSE.length,
      ambientLine: 3 * AMBIENT_MID.length * CONTEXT.length,
      breakthroughLine: (BT_OK.length + BT_FAIL.length) * BT_MID.length * CONTEXT.length * (BT_CLOSE_OK.length + BT_CLOSE_FAIL.length),
      tribulationLine: TRIB_SKY.length * TRIB_BODY.length * CONTEXT.length * TRIB_CLOSE.length,
      combatFlavor: COMBAT_OPEN.length * COMBAT_MID.length * CONTEXT.length * COMBAT_CLOSE.length
    };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
