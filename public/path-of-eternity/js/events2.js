/* PATH OF ETERNITY — Events2: mesin event kombinatorial (perjalanan, percakapan, klan, surga, keluarga, sekte, market).
   Skrip klasik, global window.POE, tanpa dependensi. Semua nama karakter pinyin China. */
(function () {
  'use strict';
  var POE = window.POE = window.POE || {};

  /* ---------- util ---------- */
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function ri(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function seen(state, key) {
    if (!state) return false;
    state._ev2seen = state._ev2seen || [];
    if (state._ev2seen.indexOf(key) >= 0) return true;
    state._ev2seen.push(key);
    if (state._ev2seen.length > 80) state._ev2seen.splice(0, state._ev2seen.length - 80);
    return false;
  }
  function fresh(state, make, keyOf) {
    var out = make(), tries = 0;
    while (seen(state, keyOf(out)) && tries < 12) { out = make(); tries++; }
    return out;
  }
  function scale(state) { var r = (state && state.realmIdx) || 0; return Math.pow(2.2, r); }
  function reward(state, kind) {
    var s = scale(state), r = {};
    if (kind === 'stone') r.spiritStone = Math.round(ri(20, 300) * s);
    else if (kind === 'cb') r.cb = Math.round(ri(30, 400) * s);
    else if (kind === 'rep') r.reputation = ri(2, 25);
    else if (kind === 'qi') r.qi = ri(5, 60);
    else if (kind === 'mix') { r.spiritStone = Math.round(ri(10, 150) * s); r.cb = Math.round(ri(10, 200) * s); }
    else if (kind === 'big') { r.spiritStone = Math.round(ri(300, 2000) * s); r.reputation = ri(10, 60); }
    return r;
  }

  /* ---------- nama pinyin ---------- */
  var SURNAMES = ['Lin','Wang','Li','Zhang','Liu','Chen','Yang','Huang','Zhou','Wu','Xu','Sun','Hu','Zhu','Gao','He','Guo','Ma','Luo','Liang','Song','Zheng','Xie','Han','Tang','Feng','Yu','Dong','Xiao','Cheng','Cao','Yuan','Deng','Fu','Shen','Zeng','Peng','Lu','Su','Jiang','Cai','Jia','Ding','Wei','Xue','Ye','Yan','Pan','Du','Dai','Xia'];
  var GIVEN = ['Wei','Fang','Lian','Hao','Mei','Jun','Xiu','Tao','Lan','Kai','Ying','Bo','Shan','Rui','Qing','Dong','Hua','Jian','Min','Xue','Lei','Feng','Yun','Hai','Zhen','An','Ping','Chao','Yue','Long','Hu','Yan','Song','Bai','He','Guo','Ma','Luo','Tan','Su'];
  function pinyinName() { return pick(SURNAMES) + ' ' + pick(GIVEN) + (Math.random() < 0.35 ? ' ' + pick(GIVEN) : ''); }

  /* ---------- kolam bersama ---------- */
  var MOODS = ['fajar keemasan','senja ungu','hujan qi gerimis','kabut tebal','angin persik','bulan purnama','badai jauh','salju pertama','panas terik','malam berbintang','hujan kelopak','gemuruh air terjun','hening mencekam','cahaya aurora','embun pagi','petir di kejauhan','angin bambu','matahari terbenam merah','langit tanpa awan','gerimis lentera'];
  var TWISTS = ['ternyata itu ujian dari tetua yang menyamar','ternyata ada formasi kuno yang baru terbangun','ternyata beast di dekatmu sedang melindungi anaknya','ternyata harta itu umpan sekte iblis','ternyata orang itu keturunan klanmu yang hilang','ternyata tempat itu bekas medan perang kuno','ternyata ada mata-mata sekte rival mengintai','ternyata qi di sini berputar berlawanan arah','ternyata benda itu kunci alam rahasia','ternyata semua ini mimpi yang ditanam iblis hati','ternyata tetua misterius itu mengujimu sejak awal','ternyata ada murid sampah yang diam-diam jenius','ternyata perampok itu mantan murid sekte','ternyata beast itu bisa bicara bahasa manusia','ternyata harta itu terkutuk pemilik sebelumnya','ternyata jalan pulang sudah ditutup formasi','ternyata hujan qi akan turun sebentar lagi','ternyata ada dua pihak berebut tempat yang sama','ternyata namamu sudah dikenal di daerah ini','ternyata musuh lama sedang menunggumu di sini'];
  var TRAITS = ['mesum','sampah kultivasi','jenius','setia','ambisius','penakut','dermawan','licik','rajin','pemarah','romantis','pemalas','berani','sombong','rendah hati','kikir','penyendiri','tukang gosip','beruntung','sial terus','berbakti','pemberontak','cerdas','polos','dingin','hangat','suka tidur','pecinta makanan','penggila pedang','keras kepala'];
  var ROLES = ['tetua sekte','murid luar','penjaga gerbang','alkemis','pandai besi','pedagang keliling','pemburu beast','penjinak beast','peramal','biksu pengembara','pendekar pengembara','kepala desa','penjual teh','penulis kitab','guru formasi','kapten karavan','tabib','penambang kristal','nelayan danau giok','pengemis misterius'];

  /* ---------- PERJALANAN ---------- */
  var J_PLACES = ['gua kristal','makam kaisar kuno','air terjun langit','kota reruntuhan','hutan bambu raksasa','danau giok','puncak pedang','lembah maple merah','rawa beracun','pulau melayang','gurun tulang beast','istana es','gunung api','desa terpencil','jembatan awan','kuil terbengkalai','tambang batu roh','sungai bawah tanah','taman herba liar','menara runtuh','pantai mutiara','hutan persik','jurang angin','padang rumput roh','kota pasar malam','benteng perbatasan','sarang naga tua','kolam teratai raksasa','gua lava','perpustakaan terkubur'];
  var J_SUBJECTS = ['peti harta bercahaya','tetua misterius berjanggut putih','beast terluka','formasi jebakan kuno','kitab teknik berdebu','pil divine melayang','pedang legendaris menancap','anak desa menangis','perampok kultivator','bangau roh terluka','portal alam rahasia','pohon buah roh','sumur qi kuno','patung leluhur menangis','cermin jiwa retak','telur beast berdenyut','rombongan karavan diserang','murid sekte rival','hantu kultivator kuno','hujan batu roh','kunci giok raksasa','peta harta terbakar separuh','sarang lebah roh','air mancur kehidupan','jembatan tali rapuh','gerbang batu berukir naga','kristal roh sebesar rumah','pendekar sekarat','gerombolan serigala roh','lentera terbang misterius'];
  var J_TEMPLATES = [
    'Di {place} saat {mood}, kamu menemukan {subject}. Saat mendekat, {twist}.',
    'Perjalanan membawamu ke {place}. Di tengah {mood}, {subject} menghadang jalanmu — dan {twist}.',
    '{mood} menyelimuti {place} ketika {subject} muncul di hadapanmu. Kamu segera sadar: {twist}.',
    'Kamu beristirahat di {place}, lalu {subject} menarik perhatianmu. Belum sempat bereaksi, {twist}.',
    'Jejak qi membawamu ke {place} pada {mood}. Di sana ada {subject}, dan {twist}.',
    'Di {place}, {subject} sudah menunggumu sejak {mood}. Hati-hati: {twist}.',
    'Suara aneh dari {place} membuatmu berhenti di {mood}. Ternyata {subject} — dan {twist}.',
    'Kamu tersesat di {place} saat {mood}, lalu bertemu {subject}. Sialnya, {twist}.',
    'Peta kuno menunjuk {place}. Sesampainya di {mood}, kamu melihat {subject}; {twist}.',
    'Di tepi {place}, {subject} bersinar di tengah {mood}. Kamu mendekat perlahan karena {twist}.'
  ];
  var J_CHOICES = [
    ['Dekati dengan hati-hati','Kamu melangkah pelan, qi terjaga. Kesabaranmu berbuah hasil.','mix'],
    ['Terobos dengan kekuatan','Kamu menerobos tanpa ragu. Debu beterbangan, tapi kamu menang.','stone'],
    ['Amati dari jauh lalu pergi','Kamu mencatat semuanya dan pergi dengan selamat, hati lebih jernih.','cb'],
    ['Tawarkan bantuan','Kebaikanmu dibalas dengan tulus oleh pihak yang kamu tolong.','rep'],
    ['Gunakan formasi pelindung','Formasimu menahan bahaya, memberi waktu mengambil keuntungan.','qi'],
    ['Negosiasi dengan tenang','Kata-katamu lebih tajam dari pedang. Kesepakatan tercapai.','mix'],
    ['Meditasi di tempat itu','Qi tempat ini meresap ke meridianmu.','cb'],
    ['Ambil risiko terbesar','Jantung berdegup kencang — dan keberuntungan memihakmu.','big'],
    ['Kirim sinyal ke sekte','Bantuan sekte datang, namamu makin harum.','rep'],
    ['Sembunyi dan dengarkan','Kamu mendengar rahasia yang tidak seharusnya kamu tahu.','cb']
  ];
  function journey(state) {
    return fresh(state, function () {
      var place = pick(J_PLACES), subject = pick(J_SUBJECTS);
      var text = pick(J_TEMPLATES).replace('{place}', place).replace('{subject}', subject)
        .replace('{mood}', pick(MOODS)).replace('{twist}', pick(TWISTS));
      var pool = J_CHOICES.slice(), choices = [];
      for (var i = 0; i < 3; i++) { var c = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        choices.push({ label: c[0], outcome: c[1], reward: reward(state, c[2]) }); }
      return { title: 'Perjalanan: ' + place.replace(/\b\w/g, function (ch) { return ch.toUpperCase(); }), text: text, choices: choices };
    }, function (e) { return 'j:' + hash(e.text); });
  }

  /* ---------- PERCAKAPAN ---------- */
  var C_TOPICS = ['harga batu roh yang naik','gosip sekte rival','murid sampah yang ternyata jenius','tetua yang mesum','hujan qi bulan lalu','beast langka di hutan','lelang market besok','tribulation yang gagal','klan yang baru berdiri','pernikahan dua sekte','pil divine yang meledak','pedang legendaris yang hilang','alam rahasia yang terbuka','surga yang makin ramai','keluarga di bumi','turnamen internal','formasi pelindung kota','herba roh langka','naga yang terlihat di danau','murid baru berbakat monster'];
  var C_LINES = [
    'Kamu dengar soal {topic}? Aku yang pertama tahu, jangan bilang siapa-siapa.',
    'Hmph, {topic} itu bukan urusanmu. Tapi... kalau kamu traktir teh, kuceritakan.',
    'Sejak {topic}, hidupku tidak tenang. Kamu sendiri bagaimana?',
    'Orang bilang {topic} pertanda zaman berubah. Aku sih percaya.',
    'Jangan remehkan {topic}. Kemarin ada yang breakthrough gara-gara itu.',
    'Aku bermimpi soal {topic} tiga malam berturut-turut. Aneh, kan?',
    'Kalau soal {topic}, akulah ahlinya di daerah ini. Tanya saja.',
    'Diam-diam saja ya... {topic} sebenarnya ulah orang dalam.',
    'Kamu kelihatan kuat. Soal {topic}, mau kerja sama denganku?',
    'Ah, {topic} lagi. Bosan aku. Tapi wajahmu membuatku ingin cerita.',
    'Tetua melarang membicarakan {topic}. Justru itu aku penasaran.',
    'Dulu aku sampah kultivasi, sekarang dengar {topic} saja aku semangat.'
  ];
  var C_REPLIES = [
    'Ceritakan lebih banyak, aku mendengarkan.',
    'Menarik. Lalu apa yang terjadi?',
    'Hati-hati, dinding pun punya telinga.',
    'Kalau begitu, kita harus bersiap.',
    'Terima kasih sudah memberitahuku.',
    'Jangan khawatir, rahasiamu aman denganku.',
    'Kamu memang tukang gosip sejati.',
    'Baik, aku akan mengingatnya.'
  ];
  function conversation(state, who) {
    return fresh(state, function () {
      var speaker = who && who.name ? who.name : pinyinName();
      var role = who && who.role ? who.role : pick(ROLES);
      var trait = who && who.trait ? who.trait : pick(TRAITS);
      var line = pick(C_LINES).replace('{topic}', pick(C_TOPICS));
      return { speaker: speaker + ' (' + role + ', ' + trait + ')', line: line, reply: pick(C_REPLIES) };
    }, function (e) { return 'c:' + hash(e.speaker + e.line); });
  }

  /* ---------- EVENT KATEGORI (klan/surga/keluarga/sekte/market) ---------- */
  var CATS = {
    clanEvent: {
      title: 'Urusan Klan',
      subjects: ['kelahiran keturunan berbakat','pernikahan anggota klan','pengkhianatan tetua','turnamen internal klan','murid sampah menantang jenius','penjaga klan menemukan mata-mata','ladang roh panen raya','patung leluhur bercahaya','tetua berebut warisan','anak klan hilang di hutan','klan rival mengirim utusan','formasi pelindung retak','perpustakaan klan kemalingan','keturunan mesum membuat ulah','jenius muda breakthrough','rombongan klan diserang di jalan','sumur qi klan mengering','tamu agung dari sekte besar','anggota klan memenangkan lelang','wabah penyakit di asrama klan'],
      templates: ['Di aula klan saat {mood}, terjadi {subject}. Para tetua menatapmu menunggu keputusan, apalagi {twist}.',
        'Kabar mengejutkan: {subject}. Sebagai patriark, kamu harus bertindak sebelum {mood} berakhir — terlebih {twist}.',
        '{subject} mengguncang klanmu di {mood}. Anggota klan berbisik-bisik karena {twist}.']
    },
    heavenEvent: {
      title: 'Urusan Surga',
      subjects: ['jamuan persik keabadian','jenderal langit merekrut pasukan','peri surga kehilangan mutiara','gerbang langit bergetar','pasar surga membuka lelang','naga langit mengamuk','kaisar langit memanggilmu','hujan qi surgawi','pencuri harta langit','turnamen para immortal','taman persik berbuah','penjara langit jebol','bangau surgawi membawa pesan','istana giok direnovasi','dewa kecil membuat ulah'],
      templates: ['Di surga saat {mood}, {subject} menjadi pembicaraan para immortal. Kamu terseret masuk karena {twist}.',
        '{subject} terjadi di lapisan langit tempatmu tinggal, tepat di {mood}. Para dewa melirikmu — {twist}.',
        'Utusan langit datang di {mood} membawa kabar {subject}. Kamu tidak bisa menolak karena {twist}.']
    },
    familyEvent: {
      title: 'Keluarga di Bumi',
      subjects: ['perampok kultivator mengancam desa keluarga','klan rival menuntut harta warisan','beast liar mendekati rumah keluarga','sekte iblis mengintai keluargamu','tuan muda rival mengganggu adikmu','pajak desa naik sepuluh kali lipat','sumur desa diracun','anak keluarga diculik','ladang keluarga dibakar','tetua desa meminta perlindunganmu'],
      templates: ['Dari bumi, proyeksi pesan tiba di {mood}: {subject}. Keluargamu menunggumu, dan {twist}.',
        'Kamu merasakan ikatan darah bergetar di {mood} — {subject}. Waktu tidak banyak karena {twist}.',
        'Burung pembawa pesan dari bumi jatuh di hadapanmu saat {mood}: {subject}, dan {twist}.']
    },
    sectEvent: {
      title: 'Urusan Sekte',
      subjects: ['ujian murid baru','tetua sekte breakthrough','sekte rival menantang duel','perpustakaan sekte membuka lantai terlarang','murid sampah diusir','lelang internal sekte','formasi gunung sekte melemah','kepala sekte memanggilmu','murid jenius menghilang','tungku alchemy meledak','pedang pusaka memilih tuan','mata-mata sekte iblis tertangkap'],
      templates: ['Di sekte saat {mood}, {subject} membuat semua murid heboh. Namamu disebut-sebut karena {twist}.',
        '{subject} terjadi di {mood}. Tetua sekte menugaskanmu menanganinya, apalagi {twist}.',
        'Lonceng sekte berbunyi di {mood}: {subject}. Kamu bergegas karena {twist}.']
    },
    marketEvent: {
      title: 'Market & Lelang',
      subjects: ['lelang harta legendaris','pedagang menjual pil palsu','harga giok melonjak','kios beast menjual telur naga','pedang kuno tanpa harga','tawar-menawar memanas','pencuri di tengah lelang','barang selundupan alam rahasia','kupon diskon misterius','pedagang tua menjual peta harta'],
      templates: ['Di market saat {mood}, {subject} menarik kerumunan. Kamu mendekat dan sadar {twist}.',
        '{subject} di {mood} membuat para kultivator berebut. Kesempatanmu datang karena {twist}.',
        'Suara juru lelang menggema di {mood}: {subject}. Dompetmu gatal, apalagi {twist}.']
    }
  };
  function catEvent(state, key) {
    var cat = CATS[key];
    return fresh(state, function () {
      var subject = pick(cat.subjects);
      var text = pick(cat.templates).replace('{subject}', subject).replace('{mood}', pick(MOODS)).replace('{twist}', pick(TWISTS));
      var pool = J_CHOICES.slice(), choices = [];
      for (var i = 0; i < 3; i++) { var c = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        choices.push({ label: c[0], outcome: c[1], reward: reward(state, c[2]) }); }
      return { title: cat.title + ': ' + subject.replace(/\b\w/g, function (ch) { return ch.toUpperCase(); }), text: text, choices: choices };
    }, function (e) { return key + ':' + hash(e.text); });
  }

  function combinationSpace() {
    var journeySpace = J_TEMPLATES.length * J_PLACES.length * J_SUBJECTS.length * MOODS.length * TWISTS.length;
    var convSpace = SURNAMES.length * GIVEN.length * GIVEN.length * ROLES.length * TRAITS.length * C_LINES.length * C_TOPICS.length * C_REPLIES.length;
    var catSpace = 0;
    Object.keys(CATS).forEach(function (k) { catSpace += CATS[k].templates.length * CATS[k].subjects.length * MOODS.length * TWISTS.length; });
    var choiceSpace = J_CHOICES.length * (J_CHOICES.length - 1) * (J_CHOICES.length - 2);
    return { journey: journeySpace, conversation: convSpace, categories: catSpace, choicesPerEvent: choiceSpace,
      total: journeySpace * choiceSpace + convSpace + catSpace * choiceSpace };
  }

  POE.Events2 = {
    journey: journey,
    conversation: conversation,
    clanEvent: function (state) { return catEvent(state, 'clanEvent'); },
    heavenEvent: function (state) { return catEvent(state, 'heavenEvent'); },
    familyEvent: function (state) { return catEvent(state, 'familyEvent'); },
    sectEvent: function (state) { return catEvent(state, 'sectEvent'); },
    marketEvent: function (state) { return catEvent(state, 'marketEvent'); },
    combinationSpace: combinationSpace
  };
})();
