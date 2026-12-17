'use strict';
/* PATH OF ETERNITY — Gosip & Perbincangan (Corinth Interactive)
   Menu gosip yang bisa dibaca + perbincangan bebas: pemain mengetik
   sendiri, balasan dihitung algoritma matematika (hash teks + kontak +
   jumlah chat sebagai seed PRNG, deteksi maksud, kepribadian, ingatan
   topik, affinity). Semua nama orang pinyin, tanpa emoji. */
(function () {
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));

  /* ---------- matematika dasar: hash + PRNG ---------- */
  function hashStr(s) {
    var h = 2166136261;
    s = String(s == null ? '' : s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var a = (typeof seed === 'string' ? hashStr(seed) : seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function data() { return POE.DATA || {}; }
  function fill(tpl, ctx) {
    return tpl.replace(/\{(\w+)\}/g, function (m, k) { return ctx[k] != null ? ctx[k] : m; });
  }

  /* ---------- bahan nama & tempat ---------- */
  var SURNAMES = ['Lin','Wang','Liu','Zhang','Chen','Yang','Huang','Zhou','Wu','Xu','Sun','Hu','Zhu','Gao','He','Guo','Ma','Luo','Liang','Song','Zheng','Xie','Han','Tang','Feng','Yu','Dong','Xiao','Cheng','Cao','Yuan','Deng','Jiang','Cai','Jia','Ding','Wei','Xue','Ye','Yan','Yu','Pan','Du','Dai','Xia','Zhong','Wang','Tian','Ren','Jiang','Fan','Fang','Shi','Yao','Tan','Liao','Zou','Xiong','Jin','Lu','Hao','Kong','Bai','Cui','Kang','Mao','Qiu','Qin','Jiang','Shi','Gu','Hou','Shao','Meng','Long','Wan','Duan','Zhang','Qian','Tang','Yin','Li','Yi','Chang','Wu','Mo','He','Lai','Gong','Wen'];
  var GIVEN = ['Wei','Qiang','Lei','Jun','Tao','Chao','Feng','Bo','Kai','Hao','Long','Jian','Peng','Gang','Ming','Mei','Xiu','Lan','Fang','Jing','Ying','Hua','Li','Na','Qing','Yue','Xue','Ling','Yan','Rou','Dong','Xi','Nan','Bei','Chun','Qiu','Shan','Shui','Yun','Yu','Xing','Chen','Guang','Hui','Rui','Xiang','Zhi','An','Ping','Kang','Ning','Yuan','Fang','Zhen','Bao','Yu','Jin','Yin','Tong','Tie','Shi','Mu','Lin','Sen','Hai','Jiang','He','Hu','Xi','Quan','Yuan'];
  var ROLES = ['pedagang teh','murid sekte','penjaga gerbang','pengumpul herba','pandai besi','tabib keliling','pemburu beast','penjual pil','tetua pensiunan','pengemis misterius','penyanyi jalanan','tukang perahu','penjaga perpustakaan','alkemis muda','penempa senjata','peramal','penjinak beast','guru bela diri','penulis kronik','kurir terbang','pemilik penginapan','petani roh','nelayan danau','penambang kristal','murid luar sekte','penjaga pasar malam'];
  var PLACES = ['kedai teh Pasar Giok','gerbang kota','papan pengumuman sekte','pasar malam','dermaga kapal terbang','perpustakaan kota','arena duel','balai lelang','penginapan Bangau Putih','tangga gunung sekte','ladang herba','jembatan awan','menara lonceng','kedai arak','pemandian air panas','gerbang klan','alun-alun kota','paviliun musik','toko pil','bengkel pandai besi','danau teratai','hutan bambu','kuil leluhur','pos penjaga perbatasan','pasar beast','aula misi'];
  var DETAILS = ['sambil berbisik-bisik','dengan mata berbinar','sambil menggeleng tak percaya','dan semua yang mendengar terdiam','lalu buru-buru pergi sebelum ketahuan','sambil tertawa kecil','dengan wajah serius','dan kabar itu menyebar sebelum matahari terbenam','sambil menunjuk ke arah langit','lalu memesan teh lagi untuk melanjutkan cerita','dan tidak ada yang berani menyangkal','sambil menghitung batu roh di sakunya','dengan suara gemetar','dan para murid langsung heboh','sambil menulisnya di buku kronik','lalu bersumpah demi leluhurnya','dan kedai teh mendadak ramai','sambil melirik kiri-kanan'];
  var BEASTS = ['naga sungai','harimau api','rubah ekor sembilan','kura-kura kuno','phoenix muda','serigala petir','ular giok','golem batu','bangau langit','qilin perak','buaya rawa hitam','kelelawar gua','singa emas','kuda angin','ikan koi raksasa'];
  var ITEMS = ['pil teratai emas','pedang giok dingin','cincin ruang kuno','herba seribu tahun','kristal bintang jatuh','gulungan teknik rahasia','armor sisik naga','telur beast langka','tombak petir','cermin jiwa','lentera roh','kunci makam kuno'];

  function pinyinName(r) { return pick(r, SURNAMES) + ' ' + pick(r, GIVEN); }
  function playerRealm(state) {
    var realms = data().REALMS || [];
    var idx = Math.max(0, Math.min(realms.length - 1, state.realmIdx || 0));
    var name = realms[idx] ? realms[idx].name : 'Mortal';
    return name + ' Level ' + (state.sub || 1);
  }

  /* ---------- template gosip per kategori ---------- */
  var GOSSIP = {
    pemain: [
      'Kudengar {player} sudah mencapai {realm}. Dulu dia cuma {bg}, sekarang namanya disebut-sebut di {place}.',
      'Orang-orang bilang {player} berlatih tanpa tidur tiga hari. Pantas saja auranya berubah.',
      'Ada yang melihat {player} menolak tawaran sekte besar dengan sopan. Berani sekali, atau memang sudah punya jalan sendiri?',
      '{player} katanya memberi batu roh ke murid miskin di {place}. Kebaikan seperti itu jarang di dunia kultivasi.',
      'Tetua-tetuaku bertanya siapa {player}. Latar belakangnya {bg}, tapi tekadnya tidak main-main.',
      'Kabarnya {player} hampir breakthrough di tengah pasar. Qi-nya sampai membuat lentera bergoyang.',
      'Seseorang menantang {player} duel, tapi dia memilih mentraktir teh. Lawannya malah jadi segan.',
      '{player} disebut-sebut dalam ramalan {name}. Katanya jalannya menuju keabadian tidak akan sepi.',
      'Anak-anak di {place} mulai meniru gaya meditasi {player}. Lucu, tapi juga mengharukan.',
      'Kalau {player} terus seperti ini, klan-klan besar pasti mulai mengirim undangan.'
    ],
    sekte: [
      '{sect} membuka ujian masuk bulan ini. Antreannya sampai ke {place}, katanya.',
      'Murid {sect} memenangkan lomba antar-sekte. Hadiahnya {item}, membuat sekte lain iri.',
      'Ada murid {sect} yang diremehkan bertahun-tahun, kemarin tiba-tiba breakthrough dua tingkat sekaligus.',
      'Master {sect} terlihat turun gunung sendiri. Biasanya itu tanda ada urusan besar.',
      '{sect} dan sekte tetangga berselisih soal ladang herba. Semoga tidak sampai perang.',
      'Perpustakaan {sect} kemalingan gulungan. Penjaganya masih mencari pelakunya.',
      'Murid baru {sect} jumlahnya ribuan tahun ini. Asramanya sampai dibangun lagi.',
      'Tetua {sect} mengumumkan sayembara: siapa menemukan {item} akan diangkat jadi murid inti.',
      'Di {sect}, murid yang dulu dianggap sampah kini dipuja. Dunia memang berputar.',
      '{sect} mengadakan jamuan untuk para tetua. Arak rohnya disebut-sebut terbaik se-wilayah.'
    ],
    klan: [
      'Klan {clan} melahirkan jenius baru. Akar rohnya langka, para tetua sampai berebut jadi gurunya.',
      'Patriark klan {clan} membangun menara ujian baru. Keturunannya pasti makin kuat.',
      'Klan {clan} dan klan rival berdamai lewat pernikahan. Pesta di {place} berlangsung tiga hari.',
      'Ada anggota klan {clan} yang diusir karena malas berlatih. Sekarang dia jadi pedagang sukses, ironis.',
      'Kekuatan klan {clan} naik pesat sejak patung leluhurnya diberkati formasi baru.',
      'Keturunan klan {clan} jumlahnya ratusan, dan yang berbakat makin banyak tiap generasi.',
      'Klan {clan} membuka ladang roh untuk umum seminggu. Harga herba langsung turun.',
      'Penjaga klan {clan} menangkap mata-mata di {place}. Untung ketahuan sebelum beraksi.',
      'Tetua klan {clan} wafat di usia sangat tua. Seluruh kota berkabung.',
      'Anak pemilik klan {clan} menolak dijodohkan. Katanya mau fokus kultivasi dulu.'
    ],
    npc: [
      '{npc} terlihat di {place} membawa {item}. Entah dari mana dia mendapatkannya.',
      'Katanya {npc} dulu pernah mencapai realm tinggi, lalu memilih hidup sederhana.',
      '{npc} menolong karavan yang diserang beast. Para pedagang berhutang budi padanya.',
      'Ada yang bilang {npc} menyimpan peta makam kuno. Banyak yang mengincarnya.',
      '{npc} menolak hadiah besar dari klan kaya. Alasannya cuma ingin tenang.',
      'Murid-murid muda sering meminta nasihat {npc} di {place}. Jawabannya selalu singkat tapi dalam.',
      '{npc} dan rival lamanya berdamai sambil minum teh. Usia memang melunakkan hati.',
      'Kabarnya {npc} akan pergi jauh mengembara. {place} pasti terasa sepi tanpa dia.'
    ],
    companion: [
      '{comp} terlihat berlatih di {place} sampai fajar. Ketekunannya membuat murid lain malu.',
      'Banyak yang mengagumi {comp}, tapi dia hanya tersenyum dan kembali berlatih.',
      '{comp} menolak lamaran tuan muda klan besar. Katanya hatinya sudah ada yang menjaga.',
      'Kabarnya {comp} menemukan {item} saat menjelajah. Keberuntungannya memang luar biasa.',
      '{comp} menolong desa yang diganggu beast. Namanya kini dipuji di {place}.',
      'Ada yang melihat {comp} menangis di makam leluhurnya. Di balik kuatnya, dia juga manusia.',
      '{comp} dan {name} berduel persahabatan. Penonton di {place} sampai lupa bernapas.',
      'Tetua sekte memuji bakat {comp}. Katanya dia calon legenda generasi ini.'
    ],
    pasar: [
      'Harga {item} di pasar naik tiga kali lipat. Para alkemis mulai panik.',
      'Pedagang di {place} kehabisan pil pemulihan. Musim berburu beast memang selalu begini.',
      'Ada lelang rahasia malam ini. Barang utamanya {item}, penjaganya berlapis formasi.',
      'Batu roh palsu beredar di pasar. Periksa baik-baik sebelum membayar.',
      'Karavan besar tiba dari jauh membawa herba langka. {place} langsung ramai.',
      'Harga telur beast turun karena musim menetas. Saatnya para penjinak berbelanja.',
      'Toko pil di {place} memberi diskon untuk murid sekte. Antreannya panjang sekali.',
      'Seorang pembeli misterius memborong semua {item}. Tidak ada yang tahu siapa dia.'
    ],
    surga: [
      'Di Surga, istana awan mengadakan jamuan persik keabadian. Para dewa muda berebut undangan.',
      'Kabar dari langit: ada kultivator Bumi yang naik ke Surga minggu ini. Petirnya terlihat dari {place}.',
      'Pasukan langit berpatroli di perbatasan Surga dan Bumi. Sepertinya ada iblis yang menyusup.',
      'Keluarga di Bumi diganggu saat pelindungnya di Surga. Untung proyeksi jiwanya turun tepat waktu.',
      'Sungai bintang di Surga meluap. Para dewa memanen kristal bintang yang hanyut.',
      'Kaisar langit mencari murid dari Bumi. Seluruh sekte besar langsung menyiapkan calon terbaik.',
      'Turun dari Surga ke Bumi itu susah dan mahal. Tidak semua dewa berani mencobanya.',
      'Kebun persik Surga berbuah lagi. Satu buahnya bisa menambah umur seratus tahun, katanya.'
    ],
    monster: [
      '{beast} terlihat di dekat {place}. Para pemburu sudah memasang perangkap formasi.',
      'Boss wilayah mengamuk semalam. Untung para tetua cepat datang menenangkan.',
      'Seorang kultivator muda mengalahkan {beast} sendirian. Namanya langsung terkenal.',
      'Kawanan beast bergerak ke selatan. Desa-desa di perbatasan diminta waspada.',
      '{beast} yang langka melahirkan anak. Para penjinak berebut ingin melihatnya.',
      'Inti beast dari {beast} dijual mahal di lelang. Alkemis dan penempa berebut menawar.',
      'Jejak {beast} ditemukan di {place}. Ukurannya sebesar rumah, kata saksi mata.',
      'Beast peliharaan seseorang berevolusi di tengah pasar. Semua orang terpana.'
    ],
    turnamen: [
      'Turnamen antar-sekte dimulai bulan depan. Hadiah utamanya {item}.',
      'Juara bertahan turnamen kalah dari pendatang baru di {place}. Penonton sampai berdiri.',
      'Lomba alchemy tahun ini pesertanya ribuan. Pil terbaik akan dipersembahkan ke istana.',
      'Arena duel membuka kelas untuk kultivator muda. Yang diremehkan punya kesempatan membuktikan diri.',
      'Pertandingan final turnamen berlangsung sampai fajar. Keduanya sama-sama tidak mau menyerah.',
      'Hadiah lomba sekte tahun ini luar biasa besar. Murid-murid berlatih dua kali lebih keras.',
      'Seorang murid sampah mengalahkan jenius sekte di turnamen. {place} heboh semalaman.',
      'Turnamen klan ditunda karena hujan petir tribulation. Para tetua bilang itu pertanda baik.'
    ],
    pernikahan: [
      '{name} dan {name2} menikah di {place}. Dua klan besar akhirnya bersatu.',
      'Pernikahan anak pemilik sekte dihadiri para tetua dari jauh. Hadiahnya menumpuk seperti gunung.',
      'Sepasang kultivator yang berlatih bersama seratus tahun akhirnya menikah. Mengharukan.',
      'Ada yang melamar di tengah turnamen, di depan ribuan penonton. Lamarannya diterima.',
      'Keluarga besar mencari jodoh untuk pewarisnya. Syaratnya cuma satu: berani dan setia.',
      'Pesta pernikahan di {place} menyajikan pil umur panjang untuk para tamu tua.',
      'Dua rival lama menikahkan anak mereka demi perdamaian. Semoga langgeng.',
      'Kabarnya pasangan baru itu langsung mendirikan klan sendiri. Ambisius sekali.'
    ],
    jenius: [
      'Bayi yang baru lahir di {place} menunjukkan tanda akar roh langka. Para tetua berebut datang.',
      'Anak berusia sepuluh tahun sudah mencapai Qi Refining. Jenius seperti ini muncul seratus tahun sekali.',
      'Murid yang dianggap sampah ternyata punya tubuh khusus tersembunyi. Sekte menyesal pernah meremehkannya.',
      'Seorang gadis desa memahami teknik pedang hanya dengan sekali melihat. Para guru tercengang.',
      'Jenius muda dari klan kecil menolak semua undangan sekte besar. Dia ingin membangun klannya sendiri.',
      'Kelahiran jenius diiringi hujan bunga di {place}. Orang-orang bilang itu berkah langit.',
      'Anak kaisar menunjukkan bakat kultivasi luar biasa. Istana mulai menyiapkan guru terbaik.',
      'Keturunan dewa jatuh yang bersembunyi akhirnya menunjukkan kekuatannya. Dunia mulai membicarakannya.'
    ],
    dunia: [
      'Musim berganti, qi di udara terasa lebih pekat. Saat yang baik untuk breakthrough.',
      'Formasi kuno di {place} menyala sendiri semalam. Para ahli formasi berkumpul menelitinya.',
      'Hujan meteor terlihat di seluruh wilayah. Konon membawa keberuntungan bagi yang berlatih.',
      'Makam kuno baru ditemukan di pegunungan. Sekte-sekte mengirim tim penjelajah.',
      'Sungai roh meluap membawa herba langka ke {place}. Warga memanen dengan gembira.',
      'Angin dari Surga bertiup ke Bumi. Para kultivator tua bilang zaman baru akan dimulai.',
      'Pohon kuno di {place} berbunga setelah seribu tahun. Baunya menenangkan jiwa.',
      'Bayangan besar melintasi bulan semalam. Ada yang bilang itu naga kuno yang bangun.'
    ]
  };
  var GOSSIP_CATS = Object.keys(GOSSIP);

  function gossipContext(state, r) {
    var d = data();
    var sects = d.SECTS || [], clans = d.CLANS || [], npcs = d.NPCS || [], comps = d.COMPANIONS || [];
    var bg = state.background && state.background.name ? state.background.name.toLowerCase() : 'orang biasa';
    return {
      player: state.name || 'kultivator misterius',
      realm: playerRealm(state),
      bg: bg,
      sect: sects.length ? pick(r, sects).name : 'Sekte Awan Tinggi',
      clan: clans.length ? String(pick(r, clans).name).replace(/^Klan\s+/i, '') : 'Lin Bambu Hijau',
      npc: npcs.length ? pick(r, npcs).name : pinyinName(r),
      comp: comps.length ? pick(r, comps).name : pinyinName(r),
      name: pinyinName(r),
      name2: pinyinName(r),
      place: pick(r, PLACES),
      beast: pick(r, BEASTS),
      item: pick(r, ITEMS)
    };
  }

  function makeGossip(state, r) {
    var cat = pick(r, GOSSIP_CATS);
    var tpl = pick(r, GOSSIP[cat]);
    var ctx = gossipContext(state, r);
    var text = fill(tpl, ctx);
    if (r() < 0.45) text += ' ' + pick(r, DETAILS).replace(/^./, function (c) { return c.toUpperCase(); }) + '.';
    return {
      t: Date.now(),
      from: pinyinName(r) + ' (' + pick(r, ROLES) + ')',
      place: ctx.place,
      text: text,
      heat: 1 + Math.floor(Math.pow(r(), 1.8) * 100),
      cat: cat
    };
  }

  /* ---------- API gosip ---------- */
  function ensure(state) {
    if (!state.social || typeof state.social !== 'object') state.social = {};
    var s = state.social;
    if (!Array.isArray(s.gossip)) s.gossip = [];
    if (!s.chats || typeof s.chats !== 'object') s.chats = {};
    if (!s.affinity || typeof s.affinity !== 'object') s.affinity = {};
    if (!s.topics || typeof s.topics !== 'object') s.topics = {};
    if (s.gossip.length === 0) refreshGossip(state, 8);
    return s;
  }

  function refreshGossip(state, n) {
    if (!state.social || !Array.isArray(state.social.gossip)) {
      state.social = state.social || {};
      state.social.gossip = state.social.gossip || [];
      state.social.chats = state.social.chats || {};
      state.social.affinity = state.social.affinity || {};
      state.social.topics = state.social.topics || {};
    }
    n = Math.max(1, Math.min(30, n || 1));
    var seen = {};
    state.social.gossip.forEach(function (g) { seen[g.text] = 1; });
    var fresh = [];
    var seedBase = hashStr((state.name || '') + ':' + Date.now() + ':' + state.social.gossip.length + ':' + Math.random());
    for (var i = 0; i < n; i++) {
      var g = null;
      for (var tries = 0; tries < 24; tries++) {
        var r = rng(seedBase + i * 7919 + tries * 104729);
        g = makeGossip(state, r);
        if (!seen[g.text]) break;
      }
      seen[g.text] = 1;
      fresh.push(g);
      state.social.gossip.push(g);
    }
    while (state.social.gossip.length > 60) state.social.gossip.shift();
    return fresh;
  }

  /* ---------- kontak bawaan ---------- */
  var PERSONALITIES = ['ramah', 'dingin', 'sombong', 'lucu', 'bijak', 'mesum', 'pemalu'];
  function contacts(state) {
    var d = data(), out = [];
    (d.NPCS || []).forEach(function (n) {
      out.push({ id: n.id, name: n.name, role: n.role, personality: PERSONALITIES[hashStr('npc:' + n.name) % PERSONALITIES.length] });
    });
    (d.COMPANIONS || []).forEach(function (c) {
      out.push({ id: c.id, name: c.name, role: c.title || 'Companion', personality: PERSONALITIES[hashStr('comp:' + c.name) % PERSONALITIES.length] });
    });
    return out;
  }

  /* ---------- deteksi maksud ---------- */
  var INTENTS = [
    ['hinaan', /(bodoh|tolol|goblok|benci|pergi sana|diam kau|menyebalkan|jelek|payah|lemah|sampah|pengecut|brengsek|sialan|marah|kesal|jengkel)/i, -6],
    ['cinta', /(cinta|sayang|suka padamu|menikah|nikah|pacar|kekasih|jatuh hati|merindukanmu|rindu padamu|cantik sekali|tampan sekali|jodoh)/i, 3],
    ['minta_bantuan', /(tolong|bantu|bantuan|pinjam|minta uang|minta batu|beri aku|kasih aku|sedekah|lapar|tidak punya uang|miskin sekali)/i, 1],
    ['dagang', /(harga|beli|jual|dagang|tawar|diskon|berapa|pasar|barang|pil|senjata|murah|mahal)/i, 1],
    ['tanya_kabar', /(apa kabar|bagaimana harimu|sehat|baik-baik saja|sedang apa|lagi apa)/i, 3],
    ['gosip', /(gosip|kabar terbaru|berita terbaru|dengar-dengar|katanya|ada apa|terjadi apa|info terbaru)/i, 2],
    ['perang', /(perang|boss|monster|beast|duel|bertarung|lawan|musuh|serang|arena|turnamen|lomba)/i, 1],
    ['sekte', /(sekte|murid|master sekte|tetua sekte|ujian masuk|misi sekte)/i, 1],
    ['klan', /(klan|keluarga|keturunan|patriark|leluhur|anakku|istri|suami)/i, 1],
    ['kultivasi', /(kultivasi|realm|breakthrough|qi|meditasi|latihan|akar roh|root|tribulation|naik tingkat|kuat|lemahku|dao)/i, 2],
    ['pujian', /(hebat|luar biasa|keren|pintar|bijaksana|kuat sekali|mengagumkan|terbaik|salut|bangga padamu|indah)/i, 5],
    ['terima_kasih', /(terima kasih|makasih|syukurlah|berterima kasih)/i, 4],
    ['lelucon', /(haha|wkwk|lucu|bercanda|joke|lelucon|guyon)/i, 3],
    ['tanya_nama', /(namamu|nama kamu|siapa kamu|siapa namamu|kenalkan)/i, 2],
    ['pamit', /(pamit|selamat tinggal|sampai jumpa|pergi dulu|aku pergi|dadah|bye)/i, 1],
    ['sapa', /(halo|hai|hei|selamat pagi|selamat siang|selamat sore|selamat malam|assalamualaikum|permisi|yo\b)/i, 3]
  ];
  function detectIntent(text) {
    var t = String(text || '').toLowerCase();
    for (var i = 0; i < INTENTS.length; i++) {
      if (INTENTS[i][1].test(t)) return { intent: INTENTS[i][0], delta: INTENTS[i][2] };
    }
    if (t.indexOf('?') >= 0) return { intent: 'pertanyaan', delta: 1 };
    return { intent: 'lainnya', delta: 1 };
  }

  /* ---------- template balasan ---------- */
  var REPLIES = {
    sapa: [
      'Halo juga, {player}. Senang melihatmu di {place}.',
      'Hai. Angin hari ini membawa kabar baik, sepertinya.',
      'Selamat datang. Duduklah, tehnya masih hangat.',
      'Halo, kultivator. Aura qi-mu terasa lebih tenang hari ini.',
      'Hai hai. Jarang-jarang ada yang menyapaku duluan.',
      'Salam. Semoga jalan Dao-mu lancar hari ini.',
      'Halo. Kau terlihat bersemangat, ada kabar baik?',
      'Hai, {player}. Dunia kultivasi memang sempit, kita bertemu lagi.'
    ],
    tanya_kabar: [
      'Kabarku baik. Baru saja selesai berlatih, badan masih hangat oleh qi.',
      'Baik-baik saja. Kemarin sempat kehujanan di perjalanan, tapi itu biasa.',
      'Sehat. Justru aku yang khawatir padamu, wajahmu terlihat lelah.',
      'Lumayan. Urusanku lancar, tinggal menunggu kabar dari jauh.',
      'Baik. Hari ini aku membantu beberapa murid muda, rasanya menyenangkan.',
      'Tidak buruk. Teh pagi ini enak, itu sudah cukup membuatku senang.',
      'Kabarku seperti sungai, mengalir saja. Kau sendiri bagaimana?',
      'Baik, terima kasih sudah bertanya. Jarang ada yang peduli.'
    ],
    tanya_nama: [
      'Namaku {name}. Ingat baik-baik ya, {player}.',
      'Aku {name}, {role}. Senang berkenalan denganmu.',
      '{name}. Nama sederhana untuk orang sederhana sepertiku.',
      'Panggil saja aku {name}. Di {place} semua orang mengenalku.',
      'Namaku {name}. Dan namamu sudah kudengar dari gosip pasar.',
      'Aku {name}. Kalau butuh sesuatu, cari saja aku di sekitar sini.'
    ],
    minta_bantuan: [
      'Hmm, aku tidak bisa memberi banyak, tapi nasihatku gratis: jangan menyerah.',
      'Kalau soal batu roh, aku juga sedang pas-pasan. Coba ambil misi di papan pengumuman.',
      'Bantuan kecil bisa kuusahakan. Ceritakan dulu masalahmu pelan-pelan.',
      'Dunia kultivasi memang keras. Tapi meminta bantuan bukan tanda lemah.',
      'Aku kenal pedagang yang butuh pengawal karavan. Bayarannya lumayan untukmu.',
      'Sedikit teh dan tempat duduk, itu yang bisa kuberikan sekarang.',
      'Coba tanya di {place}, biasanya ada pekerjaan harian untuk kultivator muda.',
      'Kalau kau benar-benar kesulitan, aku pinjami sedikit. Kembalikan saat sudah mampu.'
    ],
    dagang: [
      'Harga di pasar sedang naik. Kalau mau murah, datanglah pagi-pagi sekali.',
      'Untukmu, harga teman. Tapi jangan bilang-bilang ke pembeli lain.',
      'Barang bagus memang mahal, tapi yang murah sering mengecewakan. Pilih dengan bijak.',
      'Aku dengar {item} sedang dicari banyak orang. Harganya pasti melonjak.',
      'Tawar-menawar itu seni. Mulailah dari separuh harga, lalu bertemu di tengah.',
      'Di {place} ada pedagang jujur, namanya sudah kukenal bertahun-tahun.',
      'Jangan beli pil dari penjual yang tidak jelas. Nyawamu lebih mahal dari diskon.',
      'Kalau kau punya herba langka, aku kenal alkemis yang berani membayar tinggi.'
    ],
    sekte: [
      'Sekte itu seperti keluarga besar. Ada yang menyayangi, ada yang meremehkan, tapi semua menguji tekadmu.',
      'Murid baru biasanya diremehkan dulu. Yang bertahan akan dipuja kemudian.',
      'Misi sekte memang melelahkan, tapi kontribusinya sepadan.',
      'Kalau mau masuk sekte besar, siapkan mental. Ujian masuknya tidak main-main.',
      'Tetua sekteku galak, tapi ilmunya dalam. Aku bersyukur pernah diajar beliau.',
      'Lomba antar-murid sebentar lagi. Aku penasaran siapa yang akan bersinar tahun ini.',
      'Jangan hanya mengejar nama sekte besar. Guru yang cocok lebih penting.',
      'Di sekte, reputasi dibangun bertahun-tahun dan runtuh dalam sehari. Jaga sikapmu.'
    ],
    klan: [
      'Klan yang kuat lahir dari keturunan yang dirawat, bukan hanya dari patriarknya.',
      'Anak-anak klan sekarang bakatnya makin bagus. Fasilitas klan memang berpengaruh.',
      'Satu klan satu marga, itu kebanggaan kami. Nama keluarga harus dijaga.',
      'Menara ujian dan patung leluhur bukan hiasan. Keduanya membentuk generasi berikutnya.',
      'Keturunan ada yang jenius, ada yang dianggap sampah. Tugas klan merawat semuanya.',
      'Patriark yang bijak tahu kapan tegas dan kapan memaafkan.',
      'Keluargaku sederhana, tapi kami saling menjaga. Itu kekayaan sebenarnya.',
      'Kalau kau mendirikan klan nanti, ingat: loyalitas lebih mahal dari batu roh.'
    ],
    kultivasi: [
      'Breakthrough jangan dipaksakan. Fondasi yang retak akan menyusahkanmu di realm tinggi.',
      'Qi yang tenang lebih kuat dari qi yang meledak-ledak. Meditasilah dengan sabar.',
      'Akar roh bukan segalanya. Aku kenal kultivator berakar biasa yang melampaui jenius.',
      'Setiap basis kultivasi menambah umurmu. Jalan ini panjang, nikmati prosesnya.',
      'Kalau latihanmu buntu, berjalanlah ke alam. Dao sering berbisik di tempat sunyi.',
      'Tribulation itu menakutkan, tapi langit tidak memberi ujian melebihi kemampuanmu.',
      'Realm tinggi bukan tujuan akhir. Hati yang damai, itu keabadian yang sebenarnya.',
      'Latihanmu terasa dari auramu, {player}. Teruskan, jangan kendor.'
    ],
    cinta: [
      'Kata-katamu manis, {player}. Tapi hatiku perlu waktu, jangan terburu-buru.',
      'Di dunia kultivasi, cinta sejati itu langka. Kalau kau serius, buktikan dengan perbuatan.',
      'Aku tersipu mendengarnya. Berlatihlah yang kuat, lalu kita bicara lagi.',
      'Menikah itu urusan seumur hidup yang panjang, apalagi umur kita bisa ratusan tahun.',
      'Kau berani juga. Banyak yang hanya berani memandang dari jauh.',
      'Kalau takdir mempertemukan kita terus, mungkin memang ada jodoh di sana.',
      'Jangan hanya pandai berkata-kata. Temani aku berlatih, itu lebih berarti.',
      'Hmm, jantungku berdebar sedikit. Jangan besar kepala dulu ya.'
    ],
    pujian: [
      'Terima kasih, pujianmu membuatku semangat berlatih lagi.',
      'Ah, kau berlebihan. Tapi aku senang mendengarnya.',
      'Pujian dari {player} itu berharga. Akan kuingat.',
      'Hehe, wajahku jadi panas. Terima kasih ya.',
      'Kau pandai membuat orang senang. Itu bakat yang langka.',
      'Aku masih jauh dari hebat, tapi kata-katamu menguatkanku.',
      'Senang ada yang menghargai usahaku selama ini.',
      'Pujianmu kubalas dengan doa: semoga breakthrough-mu lancar.'
    ],
    hinaan: [
      'Kata-katamu kasar, {player}. Aku tidak akan membalas dengan cara yang sama.',
      'Hati-hati. Di dunia kultivasi, mulut yang tajam bisa mengundang masalah.',
      'Kalau kau marah, tarik napas dulu. Qi yang kacau merugikan dirimu sendiri.',
      'Aku dengar itu. Semoga suatu hari kau menyesal pernah mengatakannya.',
      'Menghina orang tidak membuatmu lebih kuat. Ingat itu.',
      'Baiklah, aku pergi saja. Kita bicara lagi saat kepalamu dingin.',
      'Dulu aku juga pernah diremehkan. Lihat saja nanti siapa yang tertawa.',
      'Kata-kata seperti itu kembali ke pengirimnya, cepat atau lambat.'
    ],
    pamit: [
      'Sampai jumpa, {player}. Jaga dirimu di jalan.',
      'Pergilah dengan tenang. Angin baik menyertaimu.',
      'Dadah. Kalau lewat {place} lagi, mampirlah minum teh.',
      'Selamat jalan. Semoga latihanmu membuahkan hasil.',
      'Sampai bertemu lagi. Dunia ini sempit untuk kultivator.',
      'Baiklah, aku juga harus kembali berlatih. Hati-hati ya.'
    ],
    terima_kasih: [
      'Sama-sama. Membantu sesama kultivator itu kewajiban.',
      'Tidak perlu berterima kasih. Suatu hari giliranmu menolong orang lain.',
      'Senang bisa membantu, {player}.',
      'Ah, hal kecil saja. Jangan sungkan lain kali.',
      'Terima kasih kembali sudah percaya padaku.',
      'Kebaikan itu berputar. Hari ini aku, besok mungkin kau.'
    ],
    gosip: [
      'Gosip terbaru? {gossip}',
      'Kudengar kabar menarik: {gossip}',
      'Orang-orang di {place} membicarakan ini: {gossip}',
      'Jangan bilang siapa-siapa ya. {gossip}',
      'Kabar yang sedang panas: {gossip}',
      'Baru saja kudengar dari pedagang keliling: {gossip}',
      'Dunia memang tidak pernah sepi. {gossip}'
    ],
    perang: [
      'Perang hanya menguntungkan yang menjual senjata. Aku lebih suka damai.',
      'Boss wilayah itu kuat. Jangan hadapi sendirian kalau realm-mu belum cukup.',
      'Duel persahabatan boleh, tapi jangan sampai ada yang cedera parah.',
      'Beast liar makin berani akhir-akhir ini. Bawa pil pemulihan kalau menjelajah.',
      'Turnamen itu panggung bagus untuk membuktikan diri, asal jangan sombong.',
      'Kalau perang klan pecah, yang menderita selalu rakyat kecil.',
      'Strategi mengalahkan kekuatan kasar. Pelajari medan sebelum bertarung.',
      'Aku pernah melihat {beast} dari dekat. Sampai sekarang masih merinding.'
    ],
    lelucon: [
      'Haha, kau ini ada-ada saja, {player}.',
      'Lucu juga. Tetua sekteku pasti cemberut mendengarnya.',
      'Hahaha. Sudah lama aku tidak tertawa seperti ini.',
      'Kau berbakat jadi pencerita di kedai teh.',
      'Wkwk, perutku sakit. Berhenti, berhenti.',
      'Guyonanmu mengingatkanku pada murid paling nakal di sekte.'
    ],
    pertanyaan: [
      'Pertanyaan bagus. Jawabannya tergantung seberapa jauh kau sudah berjalan di jalan Dao.',
      'Hmm, aku perlu berpikir dulu. Dunia kultivasi jarang hitam-putih.',
      'Menurutku, yang penting bukan jawabannya, tapi keberanianmu bertanya.',
      'Coba tanyakan pada tetua di {place}. Beliau lebih bijak dariku.',
      'Aku tidak tahu pasti, tapi firasatku bilang semuanya akan baik-baik saja.',
      'Pertanyaan seperti itu dulu juga menggangguku. Waktu yang akan menjawabnya.',
      'Kalau kau mencari jawaban cepat, kau akan kecewa. Dao itu perlahan.',
      'Menarik. Ceritakan lebih banyak, mungkin aku bisa membantu memikirkannya.'
    ],
    lainnya: [
      'Begitu ya. Ceritakan lebih lanjut, aku mendengarkan.',
      'Hmm, menarik. Di {place} jarang ada yang membicarakan hal seperti itu.',
      'Aku paham maksudmu, {player}. Dunia memang penuh kejutan.',
      'Kata-katamu membuatku berpikir. Teruskan.',
      'Ya, aku juga pernah merasakan hal yang sama.',
      'Baiklah. Sambil minum teh, ceritamu terdengar lebih masuk akal.',
      'Tidak semua hal perlu jawaban sekarang. Kadang cukup didengarkan.',
      'Kau orang yang menarik untuk diajak bicara, {player}.'
    ]
  };

  /* bumbu kepribadian: pembuka + penutup */
  var FLAVOR = {
    ramah: { open: ['Senang sekali kau mampir. ', 'Wah, ada {player}. ', ''], close: [' Semoga harimu menyenangkan.', ' Jangan sungkan mampir lagi ya.', ''] },
    dingin: { open: ['Hm. ', 'Singkat saja. ', ''], close: [' Itu saja.', ' Jangan buang waktuku.', ''] },
    sombong: { open: ['Kau beruntung bisa bicara denganku. ', 'Dengarkan baik-baik. ', ''], close: [' Ingat, tidak semua orang kuajak bicara.', ' Belajarlah dari yang lebih hebat.', ''] },
    lucu: { open: ['Hehe, ', 'Wah wah wah. ', ''], close: [' Jangan terlalu serius, nanti cepat tua.', ' Hehe.', ''] },
    bijak: { open: ['Dengarkan, anak muda. ', 'Seperti kata leluhur, ', ''], close: [' Renungkan itu baik-baik.', ' Dao tidak pernah terburu-buru.', ''] },
    mesum: { open: ['Aduh, {player} datang juga. ', 'Hmm, kau lagi. ', ''], close: [' Jangan lupa tersenyum untukku ya.', ' Kau membuat hariku lebih hangat.', ''] },
    pemalu: { open: ['Eh... hai. ', 'A-aku agak gugup, tapi... ', 'Um... ', ''], close: [' Maaf kalau aku gugup.', ' Terima kasih sudah mau bicara denganku.', ''] }
  };

  var TOPIC_LABEL = {
    sapa: 'sapaan', tanya_kabar: 'kabar', tanya_nama: 'perkenalan', minta_bantuan: 'bantuan',
    dagang: 'dagang', sekte: 'sekte', klan: 'klan', kultivasi: 'kultivasi', cinta: 'perasaan',
    pujian: 'pujian', hinaan: 'pertengkaran', pamit: 'perpisahan', terima_kasih: 'terima kasih',
    gosip: 'gosip', perang: 'perang dan beast', lelucon: 'lelucon', pertanyaan: 'pertanyaan', lainnya: 'obrolan'
  };

  function reply(state, contact, text) {
    ensure(state);
    contact = contact || { id: 'asing', name: 'Orang Asing', role: 'pengembara', personality: 'ramah' };
    var id = contact.id || contact.name;
    var history = state.social.chats[id];
    if (!Array.isArray(history)) history = state.social.chats[id] = [];
    var chatCount = history.length;
    var det = detectIntent(text);
    var seed = hashStr(String(text || '') + '|' + id + '|' + chatCount + '|' + (state.name || ''));
    var r = rng(seed);
    var personality = FLAVOR[contact.personality] ? contact.personality : PERSONALITIES[hashStr(String(contact.name || id)) % PERSONALITIES.length];
    var prevTopic = state.social.topics[id];
    var templates = REPLIES[det.intent] || REPLIES.lainnya;
    var ctx = gossipContext(state, r);
    ctx.name = contact.name || 'Orang Asing';
    ctx.role = contact.role || 'pengembara';
    var latest = state.social.gossip[state.social.gossip.length - 1];
    ctx.gossip = latest ? latest.text : 'belum ada kabar baru hari ini.';
    var core = fill(pick(r, templates), ctx);
    var flavor = FLAVOR[personality];
    var out = fill(pick(r, flavor.open), ctx) + core + fill(pick(r, flavor.close), ctx);
    if (prevTopic && prevTopic !== det.intent && r() < 0.35 && det.intent !== 'pamit') {
      out += ' Oh iya, soal ' + (TOPIC_LABEL[prevTopic] || prevTopic) + ' yang tadi kita bicarakan, aku masih memikirkannya.';
    }
    if (r() < 0.3 && out.indexOf(state.name || '\0') < 0 && state.name) {
      out = state.name + ', ' + out.charAt(0).toLowerCase() + out.slice(1);
    }
    var cur = typeof state.social.affinity[id] === 'number' ? state.social.affinity[id] : 50;
    var delta = det.delta;
    if (personality === 'dingin' && delta > 0) delta = Math.max(1, delta - 1);
    if (personality === 'ramah' && delta > 0) delta += 1;
    if (personality === 'sombong' && det.intent === 'pujian') delta += 2;
    if (personality === 'pemalu' && det.intent === 'cinta') delta += 2;
    var affinity = Math.max(0, Math.min(100, cur + delta));
    state.social.affinity[id] = affinity;
    state.social.topics[id] = det.intent;
    history.push({ t: Date.now(), from: 'player', text: String(text || '') });
    history.push({ t: Date.now(), from: contact.name || id, text: out });
    while (history.length > 60) history.shift();
    return { text: out, affinity: affinity, delta: affinity - cur, intent: det.intent };
  }

  function combinationSpace() {
    var templates = 0;
    GOSSIP_CATS.forEach(function (c) { templates += GOSSIP[c].length; });
    var replyTemplates = 0;
    Object.keys(REPLIES).forEach(function (k) { replyTemplates += REPLIES[k].length; });
    var d = data();
    var gossipSpace = templates * SURNAMES.length * GIVEN.length * ROLES.length * PLACES.length * DETAILS.length *
      Math.max(1, (d.SECTS || []).length) * Math.max(1, (d.CLANS || []).length);
    var replySpace = replyTemplates * PERSONALITIES.length * 3 * 3;
    return { gossipTemplates: templates, replyTemplates: replyTemplates, gossipSpace: gossipSpace, replySpace: replySpace, total: gossipSpace + replySpace };
  }

  POE.Social = {
    ensure: ensure,
    refreshGossip: refreshGossip,
    reply: reply,
    contacts: contacts,
    combinationSpace: combinationSpace
  };
})();
