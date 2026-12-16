/* DI BALIK LENGKUNGAN SELENDANG — sistem simulasi hidup (murni data/logika).
 *
 * Memasang window.SelendangSim. Bisa dimuat di browser (script biasa) dan di
 * Node dengan menyediakan global `window` lebih dulu, misalnya:
 *   globalThis.window = globalThis; await import('../src/sim.js');
 *
 * API (sesuai docs/SPEC-V2.md):
 *   create(fase)                          -> sim baru
 *   migrate(sim)                          -> sim lengkap/aman dari save lama
 *   clampSim(sim)                         -> sim (semua nilai dijepit wajar)
 *   applyEffects(sim, effects, stats)     -> {ok,pesan,perubahan}
 *   FOODS, SHOPS, ACTIVITIES, WEATHER     -> data
 *   buy(sim, foodId, shopId)              -> {ok,pesan,perubahan,harga}
 *   eat(sim, foodId, opts)                -> {ok,pesan,perubahan}
 *   share(sim, foodId, who)               -> {ok,pesan,perubahan}
 *   doActivity(sim, id, ctx)              -> {ok,pesan,perubahan,cedera?}
 *   sleep(sim)                            -> {ok,pesan,perubahan}
 *   advanceTime(sim, menit)               -> {ok,pesan,perubahan}
 *   trainingLoad(sim, intensitas, opts)   -> {ok,pesan,risiko,hasil,cedera,perubahan}
 *   recover(sim, aksi)                    -> {ok,pesan,perubahan}
 *   moodLabel(sim), bodyLabel(sim), dateLabel(sim)
 *   setPhase(sim, fase, chapterKey)       -> {ok,pesan,perubahan}
 *   randomEvent(sim)                      -> {ok,id,judul,pesan,perubahan}
 *   performance(sim)                      -> {skor,label,bisaTampil,rincian,pesan}
 *
 * Tambahan yang jelas untuk engine:
 *   triggerStoryInjury(sim, pilihan)
 *     Memicu cedera cerita kelas 5 (latihan berlebihan) dari adegan cerita,
 *     BUKAN dari lemparan acak. `pilihan` boleh string arah pilihan pemain
 *     ('sehat' | 'konflik' | 'abaikan' | 'paksa') atau objek {arah:'paksa'}.
 *     Arah yang lebih hati-hati membuat masa pemulihan lebih singkat karena
 *     keluhan cepat diceritakan ke ibu dan pelatih; arah 'paksa' paling lama.
 *     Idempoten selama cedera cerita masih berjalan (tidak menumpuk).
 *     Sesudah itu batas aktivitas, recover(), dan pemulihan bertahap lewat
 *     sleep() berjalan seperti cedera biasa, jadi selalu ada jalan pulih.
 *   saveMoney(sim, jumlah) / withdrawSavings(sim, jumlah)
 *     Celengan: memindah uang saku ke tabungan dan mengambilnya lagi.
 *   foodById(id), shopById(id), activityById(id), weatherLabel(sim),
 *   priceAt(food, shopId), RECOVERY_ACTIONS, PHASES
 *
 * Catatan ctx latihan: doActivity(sim,'latihan-berat',
 *   {pemanasan:true, pendinginan:true, durasi:90}) — pemanasan/pendinginan
 *   bawaan true (dipimpin pelatih); adegan cerita yang memaksa boleh
 *   mengesetnya false. trainingLoad() menerapkan beban apa adanya (termasuk
 *   saat tubuh sedang bermasalah, untuk pilihan cerita 'paksa'); jalur pemain
 *   biasa sebaiknya lewat doActivity(), yang menegakkan batas cedera.
 *
 * Prinsip yang dijaga di seluruh berkas:
 *   - Makanan rumah selalu gratis dan selalu tersedia; periksa dan jalan
 *     pulih tidak pernah dikunci uang. Nol softlock lapar/uang/cedera.
 *   - Makan selalu positif: tidak ada efek negatif dari makanan apa pun.
 *   - Cedera tidak diromantiskan; pemulihan digambarkan umum dan didampingi
 *     orang dewasa, tanpa petunjuk penanganan yang spesifik.
 *   - Semua keacakan lewat benih di sim.benih: benih sama, hasil sama.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------- util */
  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : d; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, num(v, lo))); }
  function c100(v) { return clamp(Math.round(num(v, 0) * 10) / 10, 0, 100); }
  function rupiah(n) { return 'Rp' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  // RNG deterministik (LCG 32-bit). Benih tinggal di sim supaya ikut tersimpan.
  function rng(sim) {
    sim.benih = (Math.imul(sim.benih >>> 0, 1664525) + 1013904223) >>> 0;
    return sim.benih / 4294967296;
  }
  function pick(sim, arr) { return arr[Math.floor(rng(sim) * arr.length) % arr.length]; }

  var NUM_FIELDS = ['stamina', 'kenyang', 'hidrasi', 'mood', 'stres', 'tidur',
    'kesehatan', 'nyeri', 'risiko', 'motivasi', 'fokus', 'uang', 'tabungan'];
  var ABILITIES = ['hafalan', 'ritme', 'teknik', 'ekspresi', 'kepemimpinan'];

  function snapshot(sim) {
    var s = {};
    NUM_FIELDS.forEach(function (k) { s[k] = sim[k]; });
    ABILITIES.forEach(function (k) { s[k] = sim.kemampuan[k]; });
    s.pr = sim.sekolah.pr; s.pemahaman = sim.sekolah.pemahaman;
    return s;
  }
  function diff(before, sim) {
    var after = snapshot(sim), out = {};
    Object.keys(after).forEach(function (k) {
      var d = Math.round((after[k] - before[k]) * 10) / 10;
      if (d !== 0) out[k] = d;
    });
    return out;
  }
  function addJurnal(sim, teks) {
    sim.jurnal.push({ hari: sim.hari, tanggal: sim.tanggalLabel, fase: sim.fase, teks: teks });
    if (sim.jurnal.length > 240) sim.jurnal.splice(0, sim.jurnal.length - 240);
  }
  function capai(sim, id, teks) {
    if (!sim.pencapaian[id]) { sim.pencapaian[id] = { hari: sim.hari, fase: sim.fase, teks: teks }; }
  }

  /* ---------------------------------------------------------- kalender */
  var HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
    'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var HARI_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  // Awal tiap fase (tanpa tahun: tahun kelahiran tidak dikarang).
  var PHASES = [
    { id: 'kelas-4-sd', nama: 'Kelas 4 SD', tanggal: 4, bulan: 7, saku: 10000 },
    { id: 'kelas-5-sd', nama: 'Kelas 5 SD', tanggal: 3, bulan: 7, saku: 10000 },
    { id: 'kelas-6-sd', nama: 'Kelas 6 SD', tanggal: 2, bulan: 7, saku: 12000 },
    { id: 'liburan', nama: 'Liburan SD ke SMP', tanggal: 22, bulan: 5, saku: 10000 },
    { id: 'kelas-7-smp', nama: 'Kelas 7 SMP', tanggal: 13, bulan: 6, saku: 15000 }
  ];
  function phaseInfo(fase) {
    var f = String(fase || '').toLowerCase();
    if (/liburan|ancol|iicf/.test(f)) return PHASES[3];
    if (/smp|kelas 7|kelas-7|ketua|asisten/.test(f)) return PHASES[4];
    if (/kelas 6|kelas-6|menteri|lulus/.test(f)) return PHASES[2];
    if (/kelas 5|kelas-5|cedera/.test(f)) return PHASES[1];
    return PHASES[0];
  }

  var WEATHER = [
    { id: 'cerah', nama: 'Cerah', ikon: 'ikon-cuaca-cerah', desc: 'Langit Jakarta bersih, angin pagi masih sejuk.' },
    { id: 'berawan', nama: 'Berawan', ikon: 'ikon-cuaca-berawan', desc: 'Awan tipis menahan terik; enak untuk berjalan.' },
    { id: 'panas', nama: 'Panas terik', ikon: 'ikon-cuaca-panas', desc: 'Udara pengap dan matahari menyengat; botol minum jangan jauh.' },
    { id: 'hujan', nama: 'Hujan', ikon: 'ikon-cuaca-hujan', desc: 'Hujan turun di gang dan jalan raya; payung dan waktu cadangan perlu.' },
    { id: 'gerimis', nama: 'Gerimis', ikon: 'ikon-cuaca-gerimis', desc: 'Gerimis halus membasahi genteng dan daun pisang.' }
  ];
  function rollWeather(sim) {
    var b = sim.kalender.bulan; // musim hujan kira-kira Nov..Feb
    var basah = (b >= 10 || b <= 1);
    var tabel = basah
      ? [['hujan', 30], ['gerimis', 20], ['berawan', 25], ['cerah', 18], ['panas', 7]]
      : [['cerah', 38], ['berawan', 28], ['panas', 20], ['gerimis', 8], ['hujan', 6]];
    var r = rng(sim) * 100, acc = 0;
    for (var i = 0; i < tabel.length; i++) { acc += tabel[i][1]; if (r < acc) return tabel[i][0]; }
    return 'cerah';
  }
  function weatherLabel(sim) {
    var w = WEATHER.filter(function (x) { return x.id === sim.cuaca; })[0];
    return w ? w.nama : 'Cerah';
  }

  function dateLabel(sim) {
    var k = sim.kalender;
    return HARI[k.hariPekan] + ', ' + k.tanggal + ' ' + BULAN[k.bulan] + ' — ' + sim.fase;
  }
  function jamLabel(menit) {
    var j = Math.floor(menit / 60), m = menit % 60;
    return (j < 10 ? '0' : '') + j + '.' + (m < 10 ? '0' : '') + m;
  }

  /* ------------------------------------------------------------- makanan */
  // harga = harga beli wajar anak (rupiah); di rumah dan bekal selalu 0.
  // Semua efek >= 0: makan tidak pernah dihukum.
  function F(id, nama, kategori, sumber, harga, kenyang, hidrasi, stamina, mood, ikon, desc) {
    return { id: id, nama: nama, kategori: kategori, sumber: sumber, harga: harga,
      kenyang: kenyang, hidrasi: hidrasi, stamina: stamina, mood: mood, ikon: ikon, desc: desc };
  }
  var FOODS = [
    F('nasi-ayam-sayur', 'Nasi ayam dan sayur', 'makanan-utama', ['rumah'], 0, 46, 8, 14, 6, 'ikon-nasi', 'Masakan ibu: ayam ungkep, sayur bening bayam, sambal sedikit di pinggir piring.'),
    F('nasi-telur-dadar', 'Nasi telur dadar', 'makanan-utama', ['rumah', 'bekal'], 0, 38, 6, 11, 5, 'ikon-nasi', 'Telur dadar tebal dengan daun bawang, lauk andalan pagi yang buru-buru.'),
    F('sup-ayam-sayur', 'Sup ayam sayur', 'makanan-utama', ['rumah'], 0, 34, 22, 10, 7, 'ikon-sup', 'Kuah hangat berisi wortel, kentang, dan suwiran ayam.'),
    F('sayur-asem-nasi', 'Nasi sayur asem', 'makanan-utama', ['rumah', 'warung'], 10000, 40, 20, 10, 6, 'ikon-sup', 'Sayur asem Jakarta dengan melinjo dan jagung, asamnya menyegarkan.'),
    F('semur-tahu-telur', 'Semur tahu telur', 'makanan-utama', ['rumah', 'warung'], 10000, 42, 8, 12, 7, 'ikon-lauk', 'Semur Betawi manis gurih, kuahnya kental menyelimuti nasi.'),
    F('nasi-uduk', 'Nasi uduk', 'makanan-utama', ['warung', 'pasar', 'kantin'], 8000, 44, 6, 13, 8, 'ikon-nasi', 'Nasi uduk Betawi dengan bihun, orek tempe, telur balado, dan kerupuk.'),
    F('bubur-ayam', 'Bubur ayam', 'makanan-utama', ['warung', 'pasar', 'rumah'], 10000, 36, 18, 10, 7, 'ikon-sup', 'Bubur pagi dengan suwiran ayam, cakwe, dan kerupuk; diaduk atau tidak, terserah.'),
    F('lontong-sayur', 'Lontong sayur', 'makanan-utama', ['warung', 'pasar'], 10000, 42, 16, 11, 7, 'ikon-sup', 'Lontong dengan sayur labu siam dan telur, sarapan khas Betawi.'),
    F('soto-ayam', 'Soto ayam', 'makanan-utama', ['warung', 'rumah'], 12000, 40, 24, 11, 7, 'ikon-sup', 'Kuah kuning hangat, bihun, dan perasan jeruk nipis.'),
    F('soto-betawi', 'Soto Betawi', 'makanan-utama', ['warung'], 15000, 48, 20, 14, 9, 'ikon-sup', 'Kuah santan dan susu yang gurih dengan tomat dan emping; jatah hari istimewa.'),
    F('ketoprak', 'Ketoprak', 'makanan-utama', ['warung'], 12000, 44, 8, 12, 8, 'ikon-lauk', 'Ketupat, tahu, bihun, dan tauge disiram bumbu kacang bawang putih.'),
    F('gado-gado', 'Gado-gado', 'makanan-utama', ['warung', 'kantin'], 12000, 42, 10, 12, 7, 'ikon-sayur', 'Sayuran rebus, tahu, tempe, dan telur dengan bumbu kacang kental.'),
    F('nasi-kuning', 'Nasi kuning', 'makanan-utama', ['kantin', 'pasar'], 10000, 44, 6, 13, 8, 'ikon-nasi', 'Nasi kuning dengan ayam suwir, kering tempe, dan irisan telur.'),
    F('nasi-campur-kantin', 'Nasi campur kantin', 'makanan-utama', ['kantin'], 10000, 46, 6, 13, 6, 'ikon-nasi', 'Pilih lauk sendiri di etalase kantin: ayam, telur, atau tempe orek.'),
    F('ayam-goreng-nasi', 'Nasi ayam goreng', 'makanan-utama', ['kantin', 'warung'], 12000, 48, 6, 14, 8, 'ikon-lauk', 'Ayam goreng renyah dengan lalap timun dan sambal terpisah.'),
    F('mi-goreng-sayur', 'Mi goreng sayur', 'makanan-utama', ['rumah', 'kantin'], 8000, 38, 6, 11, 7, 'ikon-mi', 'Mi goreng dengan sawi, wortel, dan telur orak-arik.'),
    F('bihun-goreng', 'Bihun goreng', 'makanan-utama', ['kantin', 'pasar'], 7000, 34, 6, 10, 6, 'ikon-mi', 'Bihun tipis dengan bakso iris dan daun bawang.'),
    F('siomay', 'Siomay bumbu kacang', 'jajanan', ['kantin', 'warung'], 8000, 30, 6, 9, 8, 'ikon-jajanan', 'Siomay, kentang, dan pare dengan bumbu kacang dan jeruk limau.'),
    F('bakso-kecil', 'Bakso sapi mangkuk kecil', 'jajanan', ['kantin', 'warung'], 10000, 34, 20, 10, 9, 'ikon-sup', 'Kuah kaldu hangat dan bakso kenyal, favorit sepulang sekolah.'),
    F('kerak-telor', 'Kerak telor', 'jajanan', ['pasar', 'warung'], 12000, 32, 4, 10, 10, 'ikon-jajanan', 'Jajanan Betawi dari ketan dan telur dengan serundeng, dimasak di wajan kecil.'),
    F('kue-cucur', 'Kue cucur', 'jajanan', ['pasar'], 3000, 14, 2, 6, 7, 'ikon-kue', 'Kue gula merah berserat, pinggirnya renyah dan tengahnya lembut.'),
    F('kue-ape', 'Kue ape', 'jajanan', ['pasar', 'kantin'], 3000, 12, 2, 5, 7, 'ikon-kue', 'Kue cubit besar berpinggir tipis, harum pandan.'),
    F('kue-lapis', 'Kue lapis', 'jajanan', ['pasar', 'rumah'], 3000, 14, 3, 6, 7, 'ikon-kue', 'Lapis-lapis warna yang dikupas satu-satu sambil mengobrol.'),
    F('onde-onde', 'Onde-onde', 'jajanan', ['pasar', 'kantin'], 3000, 15, 2, 6, 7, 'ikon-kue', 'Bola ketan wijen berisi kacang hijau manis.'),
    F('lemper-ayam', 'Lemper ayam', 'jajanan', ['pasar', 'bekal', 'kantin'], 5000, 24, 3, 8, 6, 'ikon-jajanan', 'Ketan gurih berisi ayam suwir, dibungkus daun pisang.'),
    F('risoles', 'Risoles sayur', 'jajanan', ['kantin', 'pasar'], 4000, 18, 3, 7, 7, 'ikon-jajanan', 'Kulit tipis renyah berisi ragout sayur.'),
    F('pastel', 'Pastel bihun', 'jajanan', ['kantin', 'pasar'], 4000, 18, 3, 7, 6, 'ikon-jajanan', 'Pastel renyah dengan bihun dan wortel, dimakan dengan cabai rawit bila berani.'),
    F('bakwan-sayur', 'Bakwan sayur', 'jajanan', ['warung', 'kantin', 'rumah'], 2000, 12, 2, 5, 6, 'ikon-jajanan', 'Bakwan jagung dan kol yang baru diangkat dari wajan.'),
    F('tahu-isi', 'Tahu isi', 'jajanan', ['warung', 'kantin'], 2000, 14, 3, 6, 6, 'ikon-jajanan', 'Tahu goreng berisi tauge dan wortel.'),
    F('pisang-goreng', 'Pisang goreng', 'jajanan', ['rumah', 'warung', 'pasar'], 3000, 16, 3, 7, 8, 'ikon-kue', 'Pisang kepok goreng, paling enak saat hujan di luar jendela.'),
    F('ubi-rebus', 'Ubi rebus', 'camilan', ['rumah', 'pasar'], 3000, 20, 5, 8, 5, 'ikon-camilan', 'Ubi manis kukus, sederhana dan mengenyangkan.'),
    F('jagung-rebus', 'Jagung rebus', 'camilan', ['pasar', 'rumah'], 4000, 18, 8, 7, 6, 'ikon-camilan', 'Jagung manis hangat dengan sedikit garam.'),
    F('kacang-rebus', 'Kacang rebus', 'camilan', ['pasar', 'warung'], 5000, 14, 4, 7, 5, 'ikon-camilan', 'Kacang tanah rebus untuk teman menunggu angkot.'),
    F('telur-rebus', 'Telur rebus', 'camilan', ['rumah', 'bekal'], 0, 16, 3, 8, 4, 'ikon-camilan', 'Telur rebus bekal, dikupas pelan-pelan supaya mulus.'),
    F('roti-isi-cokelat', 'Roti isi cokelat', 'camilan', ['kantin', 'pasar', 'bekal'], 5000, 20, 3, 8, 8, 'ikon-roti', 'Roti empuk dengan isian cokelat di tengahnya.'),
    F('biskuit-gandum', 'Biskuit gandum', 'camilan', ['kantin', 'bekal', 'pasar'], 4000, 12, 1, 6, 5, 'ikon-roti', 'Biskuit renyah penyelamat jeda latihan.'),
    F('kerupuk-udang', 'Kerupuk udang', 'camilan', ['warung', 'kantin'], 2000, 6, 0, 3, 6, 'ikon-camilan', 'Kerupuk besar yang bunyinya terdengar satu meja.'),
    F('pisang', 'Pisang', 'buah', ['rumah', 'pasar', 'bekal'], 3000, 14, 8, 9, 5, 'ikon-buah', 'Pisang raja matang dari pasar, bekal latihan yang setia.'),
    F('jeruk', 'Jeruk', 'buah', ['rumah', 'pasar', 'bekal', 'kantin'], 4000, 8, 16, 6, 6, 'ikon-buah', 'Jeruk manis yang gampang dibagi per ruas dengan teman.'),
    F('pepaya', 'Pepaya potong', 'buah', ['rumah', 'pasar', 'kantin'], 5000, 12, 18, 6, 6, 'ikon-buah', 'Pepaya oranye dingin dari kulkas.'),
    F('semangka', 'Semangka', 'buah', ['pasar', 'rumah', 'kantin'], 5000, 8, 26, 5, 8, 'ikon-buah', 'Seiris semangka merah di hari panas Jakarta.'),
    F('salak', 'Salak pondoh', 'buah', ['pasar', 'rumah'], 5000, 10, 8, 5, 5, 'ikon-buah', 'Salak manis yang kulitnya dikupas hati-hati.'),
    F('buah-potong', 'Buah potong campur', 'buah', ['kantin', 'pasar'], 6000, 12, 20, 7, 7, 'ikon-buah', 'Melon, pepaya, dan semangka dalam gelas plastik kantin.'),
    F('kolak-pisang', 'Kolak pisang', 'jajanan', ['rumah', 'pasar'], 6000, 20, 16, 8, 8, 'ikon-sup', 'Kolak pisang dan ubi dengan kuah santan gula merah.'),
    F('bubur-kacang-ijo', 'Bubur kacang ijo', 'jajanan', ['rumah', 'warung', 'pasar'], 6000, 24, 14, 9, 7, 'ikon-sup', 'Bubur kacang ijo hangat dengan santan di atasnya.'),
    F('bekal-nasi-ayam', 'Bekal nasi ayam', 'bekal', ['bekal'], 0, 46, 8, 14, 8, 'ikon-bekal', 'Kotak bekal dari ibu: nasi, ayam, sayur, dan catatan kecil di tutupnya.'),
    F('bekal-roti-telur', 'Bekal roti telur', 'bekal', ['bekal'], 0, 30, 5, 10, 7, 'ikon-bekal', 'Roti lapis telur dan timun, dibungkus rapi sebelum berangkat.'),
    F('air-putih', 'Air putih', 'minuman', ['rumah', 'bekal', 'kantin', 'warung', 'pasar'], 3000, 0, 34, 4, 3, 'ikon-air', 'Botol minum yang selalu diisi ulang di rumah dan sanggar.'),
    F('susu-kotak', 'Susu kotak', 'minuman', ['kantin', 'pasar', 'bekal'], 6000, 10, 20, 8, 6, 'ikon-minuman', 'Susu kotak dingin sepulang latihan.'),
    F('teh-manis-hangat', 'Teh manis hangat', 'minuman', ['rumah', 'warung', 'kantin'], 4000, 2, 24, 5, 6, 'ikon-minuman', 'Teh hangat di gelas belimbing, teman mengerjakan PR.'),
    F('jus-jeruk', 'Jus jeruk', 'minuman', ['kantin', 'warung', 'pasar'], 8000, 6, 30, 7, 8, 'ikon-minuman', 'Jeruk peras segar dengan es batu.'),
    F('es-selendang-mayang', 'Es selendang mayang', 'minuman', ['pasar', 'warung'], 8000, 16, 26, 7, 10, 'ikon-minuman', 'Minuman Betawi warna-warni dengan kuah santan dan gula merah; namanya seperti selendang tari.'),
    F('wedang-jahe', 'Wedang jahe', 'minuman', ['rumah', 'warung'], 5000, 3, 22, 5, 7, 'ikon-minuman', 'Jahe hangat buatan ibu saat hujan dan badan pegal.'),
    F('es-cendol', 'Es cendol', 'minuman', ['pasar', 'warung', 'kantin'], 7000, 14, 26, 6, 9, 'ikon-minuman', 'Cendol pandan, santan, dan gula merah cair.')
  ];
  function foodById(id) { return FOODS.filter(function (f) { return f.id === id; })[0] || null; }

  var SHOPS = [
    { id: 'rumah', nama: 'Dapur rumah', ikon: 'ikon-rumah', jamBuka: 0, jamTutup: 1440, gratis: true,
      desc: 'Masakan ibu selalu ada. Pulang selarut apa pun, nasi dan lauk tidak pernah dikunci.' },
    { id: 'bekal', nama: 'Kotak bekal', ikon: 'ikon-bekal', jamBuka: 300, jamTutup: 960, gratis: true,
      desc: 'Bekal yang disiapkan pagi ini; satu kotak utama setiap hari, camilan bekal boleh menyusul.' },
    { id: 'kantin', nama: 'Kantin sekolah', ikon: 'ikon-kantin', jamBuka: 390, jamTutup: 900, hariSekolahSaja: true,
      desc: 'Etalase kaca, antrean jam istirahat, dan ibu kantin yang hafal pesanan langganan.' },
    { id: 'warung', nama: 'Warung dekat sanggar', ikon: 'ikon-warung', jamBuka: 360, jamTutup: 1260,
      desc: 'Warung nasi dan jajanan di mulut gang, buka dari pagi sampai malam.' },
    { id: 'pasar', nama: 'Pasar tradisional', ikon: 'ikon-pasar', jamBuka: 300, jamTutup: 780,
      desc: 'Kue basah, buah, dan kerak telor; paling ramai sebelum siang.' }
  ];
  function shopById(id) { return SHOPS.filter(function (s) { return s.id === id; })[0] || null; }
  function priceAt(food, shopId) {
    var s = shopById(shopId);
    return (s && s.gratis) ? 0 : food.harga;
  }

  /* ----------------------------------------------------------- aktivitas */
  function A(id, nama, kategori, durasi, ikon, desc, extra) {
    var a = { id: id, nama: nama, kategori: kategori, durasi: durasi, ikon: ikon, desc: desc };
    if (extra) Object.keys(extra).forEach(function (k) { a[k] = extra[k]; });
    return a;
  }
  var ACTIVITIES = [
    A('sekolah', 'Sekolah', 'sekolah', 300, 'ikon-sekolah', 'Pelajaran, istirahat, dan cerita teman sebangku. Pulang membawa PR.', { hariSekolahSaja: true, jamMulai: 330, jamSelesai: 660 }),
    A('kerjakan-pr', 'Kerjakan PR', 'sekolah', 60, 'ikon-buku', 'Menyelesaikan tugas sebelum menumpuk jadi gunung.'),
    A('belajar', 'Belajar dan mengulang pelajaran', 'sekolah', 60, 'ikon-buku', 'Membaca ulang catatan dan berlatih soal pelan-pelan.'),
    A('perpustakaan', 'Baca buku di perpustakaan', 'sekolah', 45, 'ikon-buku', 'Buku cerita dan ensiklopedia tari nusantara di sudut yang tenang.'),
    A('latihan-ringan', 'Latihan ringan', 'latihan', 60, 'ikon-selendang', 'Mengulang gerak dasar dan kelenturan dengan tempo santai.', { intensitas: 'ringan' }),
    A('latihan-sedang', 'Latihan sanggar', 'latihan', 90, 'ikon-selendang', 'Latihan kelompok seperti biasa: pemanasan, koreografi, pendinginan.', { intensitas: 'sedang' }),
    A('latihan-berat', 'Latihan berat menjelang tampil', 'latihan', 120, 'ikon-selendang', 'Pengulangan penuh berkali-kali. Kemajuan besar, beban tubuh juga besar.', { intensitas: 'berat' }),
    A('hafalan-gerak', 'Hafalan gerak tanpa musik', 'latihan', 40, 'ikon-hafalan', 'Menandai urutan gerak di kepala dan di buku catatan; kaki ikut istirahat.'),
    A('observasi-sanggar', 'Mengamati latihan di sanggar', 'sanggar', 60, 'ikon-sanggar', 'Duduk di pinggir, mencatat hitungan dan formasi. Tetap belajar walau tidak menari.'),
    A('bantu-sanggar', 'Membantu di sanggar', 'sanggar', 60, 'ikon-sanggar', 'Menyiapkan selendang, menyapu lantai, dan membantu adik kelompok.'),
    A('pimpin-kelompok', 'Memimpin kelompok', 'sanggar', 75, 'ikon-pimpin', 'Memimpin pemanasan dan membagi hitungan untuk anggota kelompok.', { intensitas: 'ringan' }),
    A('rawat-kostum', 'Merawat kostum dan selendang', 'sanggar', 40, 'ikon-kostum', 'Menjahit kancing longgar, melipat selendang, mengecek hiasan kepala.'),
    A('istirahat', 'Istirahat', 'pulih', 60, 'ikon-istirahat', 'Berbaring, memejamkan mata, dan membiarkan badan mengejar napas.'),
    A('tidur-siang', 'Tidur siang sebentar', 'pulih', 45, 'ikon-istirahat', 'Tidur pendek sesudah makan siang.'),
    A('jalan-santai', 'Jalan santai di taman', 'pulih', 40, 'ikon-taman', 'Berjalan pelan di bawah pohon, melihat kucing taman dan anak bermain.'),
    A('keluarga', 'Waktu bersama ibu', 'keluarga', 60, 'ikon-rumah', 'Mengobrol di dapur sambil membantu mengupas bawang atau melipat baju.'),
    A('bantu-ibu', 'Membantu ibu di rumah', 'keluarga', 45, 'ikon-rumah', 'Menyapu, menyiram tanaman, dan membereskan kamar sendiri.'),
    A('teman', 'Bermain dengan teman', 'teman', 60, 'ikon-teman', 'Rani, Salsa, dan tawa yang tidak ada hubungannya dengan hitungan tari.'),
    A('perjalanan', 'Perjalanan', 'perjalanan', 45, 'ikon-jalan', 'Jalan kaki dan angkot; macet Jakarta ikut menentukan suasana hati.'),
    A('jurnal', 'Menulis jurnal', 'pulih', 30, 'ikon-jurnal', 'Menulis hari ini apa adanya, termasuk bagian yang berat.'),
    A('musik', 'Mendengarkan musik gambang', 'pulih', 40, 'ikon-musik', 'Mendengarkan gambang kromong dan menepuk iramanya di lutut.'),
    A('gambar', 'Menggambar kostum impian', 'pulih', 40, 'ikon-jurnal', 'Menggambar selendang dan hiasan kepala di buku sketsa.')
  ];
  function activityById(id) { return ACTIVITIES.filter(function (a) { return a.id === id; })[0] || null; }

  var RECOVERY_ACTIONS = [
    { id: 'istirahat', nama: 'Istirahat penuh', ikon: 'ikon-istirahat', desc: 'Menghentikan latihan dan memberi tubuh waktu.' },
    { id: 'kompres', nama: 'Kompres didampingi ibu', ikon: 'ikon-pulih', desc: 'Merawat bagian yang nyeri di rumah bersama ibu, sesuai arahan orang dewasa.' },
    { id: 'periksa', nama: 'Periksa ditemani ibu', ikon: 'ikon-klinik', desc: 'Ibu mengantar periksa; pulang membawa rencana pemulihan yang jelas. Tidak dikunci uang saku.' },
    { id: 'gerakan-terbimbing', nama: 'Gerakan ringan terbimbing', ikon: 'ikon-pulih', desc: 'Gerakan sangat ringan didampingi orang dewasa, hanya saat tahapnya sudah boleh.' },
    { id: 'ngobrol-ibu', nama: 'Cerita ke ibu', ikon: 'ikon-rumah', desc: 'Mengatakan yang terasa berat, bukan menyimpannya sendiri.' },
    { id: 'jurnal', nama: 'Tulis jurnal pemulihan', ikon: 'ikon-jurnal', desc: 'Mencatat kemajuan kecil hari ini.' },
    { id: 'musik', nama: 'Dengarkan musik', ikon: 'ikon-musik', desc: 'Tetap dekat dengan irama walau kaki beristirahat.' }
  ];

  /* -------------------------------------------------------------- create */
  function create(fase) {
    var info = phaseInfo(fase);
    var sim = {
      hari: 1, tanggalLabel: '', fase: fase || info.nama, menit: 360, cuaca: 'cerah',
      stamina: 82, kenyang: 62, hidrasi: 70, mood: 68, stres: 22, tidur: 78,
      kesehatan: 86, nyeri: 0, risiko: 5, motivasi: 66, fokus: 64,
      uang: info.saku, tabungan: 0,
      tas: { 'air-putih': 1, 'pisang': 1 },
      cedera: { status: 'sehat', bagian: '', tingkat: 0, hariSisa: 0, kambuh: 0, diperiksa: false },
      kemampuan: { hafalan: 34, ritme: 32, teknik: 28, ekspresi: 30, kepemimpinan: 18 },
      sekolah: { pr: 15, pemahaman: 58, energiBelajar: 70 },
      jurnal: [], pencapaian: {}, benih: 20260804,
      // keadaan tambahan (ikut tersimpan, aman diabaikan UI lama)
      kalender: { tanggal: info.tanggal, bulan: info.bulan, hariPekan: 0 },
      chapterKey: '', bebanHariIni: 0, bebanKemarin: 0, poinPulih: 0,
      bekalDiambil: false, bekalHariIni: 0, kejadianHariIni: false, kompresHariIni: 0,
      hariRentan: 0, sekolahHariIni: false,
      statistik: { makan: 0, berbagi: 0, latihan: 0, hariTidur: 0, kejadian: 0, cedera: 0 }
    };
    sim.cuaca = rollWeather(sim);
    sim.tanggalLabel = dateLabel(sim);
    return sim;
  }

  var CEDERA_STATUS = ['sehat', 'pegal', 'nyeri', 'cedera-ringan', 'cedera-cerita'];
  function clampSim(sim) {
    if (!sim || typeof sim !== 'object') return create();
    ['stamina', 'kenyang', 'hidrasi', 'mood', 'stres', 'tidur', 'kesehatan',
      'nyeri', 'risiko', 'motivasi', 'fokus'].forEach(function (k) { sim[k] = c100(sim[k]); });
    sim.uang = Math.max(0, Math.round(num(sim.uang, 0)));
    sim.tabungan = Math.max(0, Math.round(num(sim.tabungan, 0)));
    sim.hari = Math.max(1, Math.round(num(sim.hari, 1)));
    sim.menit = ((Math.round(num(sim.menit, 360)) % 1440) + 1440) % 1440;
    sim.benih = (num(sim.benih, 20260804) >>> 0) || 20260804;
    if (!sim.kemampuan || typeof sim.kemampuan !== 'object') sim.kemampuan = {};
    ABILITIES.forEach(function (k) { sim.kemampuan[k] = c100(num(sim.kemampuan[k], 25)); });
    if (!sim.sekolah || typeof sim.sekolah !== 'object') sim.sekolah = {};
    sim.sekolah.pr = c100(num(sim.sekolah.pr, 0));
    sim.sekolah.pemahaman = c100(num(sim.sekolah.pemahaman, 55));
    sim.sekolah.energiBelajar = c100(num(sim.sekolah.energiBelajar, 65));
    if (!sim.cedera || typeof sim.cedera !== 'object') sim.cedera = {};
    if (CEDERA_STATUS.indexOf(sim.cedera.status) < 0) sim.cedera.status = 'sehat';
    sim.cedera.tingkat = CEDERA_STATUS.indexOf(sim.cedera.status);
    sim.cedera.bagian = String(sim.cedera.bagian || '');
    sim.cedera.hariSisa = clamp(Math.round(num(sim.cedera.hariSisa, 0)), 0, 60);
    sim.cedera.kambuh = Math.max(0, Math.round(num(sim.cedera.kambuh, 0)));
    sim.cedera.diperiksa = !!sim.cedera.diperiksa;
    if (sim.cedera.status === 'sehat') { sim.cedera.hariSisa = 0; sim.cedera.bagian = ''; }
    if (!sim.tas || typeof sim.tas !== 'object') sim.tas = {};
    Object.keys(sim.tas).forEach(function (k) {
      var n = Math.floor(num(sim.tas[k], 0));
      if (!foodById(k) || n <= 0) delete sim.tas[k]; else sim.tas[k] = Math.min(n, 20);
    });
    if (!Array.isArray(sim.jurnal)) sim.jurnal = [];
    if (!sim.pencapaian || typeof sim.pencapaian !== 'object') sim.pencapaian = {};
    if (!sim.kalender || typeof sim.kalender !== 'object') {
      var i = phaseInfo(sim.fase);
      sim.kalender = { tanggal: i.tanggal, bulan: i.bulan, hariPekan: 0 };
    }
    sim.kalender.bulan = clamp(Math.round(num(sim.kalender.bulan, 7)), 0, 11);
    sim.kalender.tanggal = clamp(Math.round(num(sim.kalender.tanggal, 1)), 1, HARI_BULAN[sim.kalender.bulan]);
    sim.kalender.hariPekan = ((Math.round(num(sim.kalender.hariPekan, 0)) % 7) + 7) % 7;
    if (!WEATHER.some(function (w) { return w.id === sim.cuaca; })) sim.cuaca = 'cerah';
    ['bebanHariIni', 'bebanKemarin', 'poinPulih', 'kompresHariIni', 'hariRentan', 'bekalHariIni']
      .forEach(function (k) { sim[k] = Math.max(0, num(sim[k], 0)); });
    if (!sim.statistik || typeof sim.statistik !== 'object') sim.statistik = {};
    ['makan', 'berbagi', 'latihan', 'hariTidur', 'kejadian', 'cedera']
      .forEach(function (k) { sim.statistik[k] = Math.max(0, Math.round(num(sim.statistik[k], 0))); });
    sim.fase = String(sim.fase || 'Kelas 4 SD');
    sim.tanggalLabel = dateLabel(sim);
    return sim;
  }

  function migrate(sim) {
    if (!sim || typeof sim !== 'object') return create();
    var dasar = create(sim.fase);
    Object.keys(dasar).forEach(function (k) { if (sim[k] === undefined) sim[k] = dasar[k]; });
    return clampSim(sim);
  }

  /* -------------------------------------------------------------- effects */
  var SIM_EFFECTS = ['stamina', 'kenyang', 'hidrasi', 'mood', 'stres', 'tidur',
    'kesehatan', 'nyeri', 'risiko', 'motivasi', 'fokus', 'uang', 'tabungan'];
  var STAT_EFFECTS = ['fisik', 'mental', 'ibu', 'pelatih', 'kelompok', 'motivasi'];
  function applyEffects(sim, effects, stats) {
    clampSim(sim);
    var before = snapshot(sim), perubahanStats = {};
    effects = (effects && typeof effects === 'object') ? effects : {};
    Object.keys(effects).forEach(function (k) {
      var v = num(effects[k], 0);
      if (!v) return;
      if (SIM_EFFECTS.indexOf(k) >= 0) sim[k] += v;
      else if (ABILITIES.indexOf(k) >= 0) sim.kemampuan[k] += v;
      else if (k === 'pr' || k === 'pemahaman' || k === 'energiBelajar') sim.sekolah[k] += v;
      if (stats && STAT_EFFECTS.indexOf(k) >= 0) {
        stats[k] = c100(num(stats[k], 55) + v);
        perubahanStats[k] = v;
      }
    });
    clampSim(sim);
    return { ok: true, pesan: '', perubahan: diff(before, sim), perubahanStats: perubahanStats };
  }

  /* ------------------------------------------------------------ hari baru */
  function turunkanCedera(sim) {
    // Pemulihan bertahap: cerita -> ringan -> nyeri -> pegal -> sehat.
    var c = sim.cedera, i = CEDERA_STATUS.indexOf(c.status);
    if (i <= 0) return;
    c.status = CEDERA_STATUS[i - 1];
    c.tingkat = i - 1;
    c.hariSisa = [0, 2, 3, 4, 0][i - 1];
    sim.nyeri = Math.min(sim.nyeri, [4, 18, 34, 52, 70][i - 1]);
    if (c.status === 'sehat') {
      c.bagian = ''; c.diperiksa = false; sim.hariRentan = 5; // masa rentan kambuh
      sim.mood += 8; sim.motivasi += 6;
      addJurnal(sim, 'Badan terasa utuh lagi. Pelan-pelan dulu, kata ibu dan Kak Lia.');
      capai(sim, 'pulih', 'Pulih dan kembali menari dengan hati-hati');
    } else {
      addJurnal(sim, 'Pemulihan naik satu tahap: sekarang ' + c.status.replace('-', ' ') + '.');
    }
  }
  function newDay(sim) {
    sim.hari += 1;
    var k = sim.kalender;
    k.hariPekan = (k.hariPekan + 1) % 7;
    k.tanggal += 1;
    if (k.tanggal > HARI_BULAN[k.bulan]) { k.tanggal = 1; k.bulan = (k.bulan + 1) % 12; }
    sim.cuaca = rollWeather(sim);
    sim.bebanKemarin = sim.bebanHariIni; sim.bebanHariIni = 0;
    sim.bekalDiambil = false; sim.bekalHariIni = 0; sim.kejadianHariIni = false;
    sim.kompresHariIni = 0; sim.sekolahHariIni = false;
    if (sim.hariRentan > 0) sim.hariRentan -= 1;
    // Uang saku berkala: hari sekolah penuh, akhir pekan lebih kecil.
    var saku = phaseInfo(sim.fase).saku;
    sim.uang += (k.hariPekan <= 4) ? saku : Math.round(saku / 2);
    // Bekal kecil dan botol minum selalu disiapkan ulang di rumah.
    if (!sim.tas['air-putih']) sim.tas['air-putih'] = 1;
    if (k.hariPekan <= 4 && !sim.tas['pisang']) sim.tas['pisang'] = 1;
    // Cedera selalu maju minimal satu hari; perawatan mempercepatnya.
    if (sim.cedera.status !== 'sehat') {
      var maju = 1 + (sim.poinPulih >= 3 ? 1 : 0);
      sim.cedera.hariSisa -= maju;
      sim.nyeri = Math.max(0, sim.nyeri - 5 - sim.poinPulih * 2);
      if (sim.cedera.hariSisa <= 0) turunkanCedera(sim);
    } else {
      sim.nyeri = Math.max(0, sim.nyeri - 12);
    }
    sim.poinPulih = 0;
    sim.risiko = Math.max(4, sim.risiko * 0.55);
    sim.tanggalLabel = dateLabel(sim);
  }

  function advanceTime(sim, menit) {
    clampSim(sim);
    var before = snapshot(sim);
    var sisa = clamp(Math.round(num(menit, 0)), 0, 60 * 24 * 7);
    while (sisa > 0) {
      var langkah = Math.min(sisa, 1440 - sim.menit);
      var jam = langkah / 60;
      var panas = sim.cuaca === 'panas' ? 1.35 : 1;
      sim.kenyang -= 4.2 * jam;
      sim.hidrasi -= 5.2 * jam * panas;
      sim.stamina -= 1.4 * jam;
      sim.sekolah.energiBelajar -= 1.2 * jam;
      if (sim.kenyang < 25) { sim.mood -= 1.1 * jam; sim.stres += 0.9 * jam; sim.fokus -= 1.2 * jam; }
      if (sim.hidrasi < 25) { sim.fokus -= 1.4 * jam; sim.stamina -= 1.2 * jam; }
      if (sim.kenyang < 15 || sim.hidrasi < 15) sim.kesehatan = Math.max(25, sim.kesehatan - 0.5 * jam);
      if (sim.menit + langkah > 1260) sim.tidur -= 2 * jam; // terjaga terlalu malam
      sim.menit += langkah; sisa -= langkah;
      if (sim.menit >= 1440) { sim.menit = 0; newDay(sim); }
    }
    clampSim(sim);
    return { ok: true, pesan: 'Sekarang pukul ' + jamLabel(sim.menit) + '.', perubahan: diff(before, sim) };
  }

  function sleep(sim) {
    clampSim(sim);
    var before = snapshot(sim);
    var durasiJam = ((1440 - sim.menit) + 360) / 60;
    var kualitas = 42 + Math.min(durasiJam, 10) * 6
      - Math.max(0, sim.stres - 45) * 0.25
      - sim.nyeri * 0.18
      - (sim.kenyang < 20 ? 8 : 0)
      + (sim.menit >= 1140 && sim.menit <= 1350 ? 6 : 0); // tidur jam wajar anak
    sim.tidur = clamp(kualitas, 30, 100);
    sim.stamina = clamp(38 + sim.tidur * 0.62 - sim.nyeri * 0.12, 35, 100);
    sim.fokus = clamp(30 + sim.tidur * 0.6 - Math.max(0, sim.stres - 50) * 0.2, 25, 100);
    sim.sekolah.energiBelajar = clamp(32 + sim.tidur * 0.62, 30, 100);
    sim.stres = Math.max(8, sim.stres - 16 - sim.tidur * 0.08);
    sim.mood += sim.tidur >= 70 ? 6 : 1;
    sim.kesehatan += (sim.kenyang >= 25 ? 5 : 2) + (sim.cedera.status === 'sehat' ? 2 : 0);
    sim.kenyang = Math.max(18, sim.kenyang - 26); // pagi lapar itu wajar; dapur selalu buka
    sim.hidrasi = Math.max(22, sim.hidrasi - 20);
    sim.statistik.hariTidur += 1;
    sim.menit = 360;
    newDay(sim);
    clampSim(sim);
    return { ok: true, perubahan: diff(before, sim),
      pesan: 'Bangun pukul 06.00. ' + dateLabel(sim) + ', cuaca ' + weatherLabel(sim).toLowerCase() +
        '. Uang saku dan bekal hari ini sudah disiapkan.' };
  }

  /* --------------------------------------------------------- beli/makan */
  function shopOpen(sim, shop) {
    if (shop.hariSekolahSaja && sim.kalender.hariPekan > 4)
      return { ok: false, pesan: shop.nama + ' tutup di akhir pekan. Dapur rumah dan warung tetap buka.' };
    if (sim.menit < shop.jamBuka || sim.menit >= shop.jamTutup)
      return { ok: false, pesan: shop.nama + ' buka pukul ' + jamLabel(shop.jamBuka) + '–' +
        jamLabel(shop.jamTutup % 1440) + '. Dapur rumah selalu buka dan gratis.' };
    return { ok: true };
  }
  function buy(sim, foodId, shopId) {
    clampSim(sim);
    var food = foodById(foodId), shop = shopById(shopId || 'warung');
    if (!food) return { ok: false, pesan: 'Makanan itu tidak ada di daftar.' };
    if (!shop) return { ok: false, pesan: 'Tempat itu tidak ada.' };
    if (food.sumber.indexOf(shop.id) < 0)
      return { ok: false, pesan: food.nama + ' tidak dijual di ' + shop.nama.toLowerCase() + '.' };
    var buka = shopOpen(sim, shop);
    if (!buka.ok) return buka;
    if (shop.id === 'bekal' && sim.bekalHariIni >= 3)
      return { ok: false, pesan: 'Bekal hari ini sudah habis dibagi-bagi. Dapur rumah tetap gratis dan warung masih buka.' };
    if (shop.id === 'bekal' && food.kategori === 'bekal' && sim.bekalDiambil)
      return { ok: false, pesan: 'Kotak bekal hari ini sudah diambil. Besok ibu menyiapkan lagi; dapur rumah tetap gratis.' };
    var harga = priceAt(food, shop.id);
    if (sim.uang < harga)
      return { ok: false, harga: harga, pesan: 'Uang saku belum cukup untuk ' + food.nama.toLowerCase() +
        ' (' + rupiah(harga) + '). Makanan rumah selalu gratis, dan uang saku datang lagi besok pagi.' };
    var before = snapshot(sim);
    sim.uang -= harga;
    sim.tas[food.id] = (sim.tas[food.id] || 0) + 1;
    if (shop.id === 'bekal') { sim.bekalHariIni += 1; if (food.kategori === 'bekal') sim.bekalDiambil = true; }
    clampSim(sim);
    return { ok: true, harga: harga, perubahan: diff(before, sim),
      pesan: harga ? food.nama + ' dibeli seharga ' + rupiah(harga) + ' dan masuk tas.'
                   : food.nama + ' diambil tanpa bayar dan masuk tas.' };
  }

  function eat(sim, foodId, opts) {
    clampSim(sim);
    opts = (typeof opts === 'string') ? { sumber: opts } : (opts || {});
    var food = foodById(foodId);
    if (!food) return { ok: false, pesan: 'Makanan itu tidak ada di daftar.' };
    var dari = '';
    if (sim.tas[food.id] > 0 && opts.sumber !== 'rumah') {
      sim.tas[food.id] -= 1; if (!sim.tas[food.id]) delete sim.tas[food.id];
      dari = 'tas';
    } else if (food.sumber.indexOf('rumah') >= 0) {
      dari = 'rumah'; // selalu gratis, selalu ada
    } else if (opts.sumber === 'bekal' || food.sumber.indexOf('bekal') >= 0) {
      var b = buy(sim, food.id, 'bekal');
      if (!b.ok) return b;
      return eat(sim, food.id, {});
    } else {
      return { ok: false, pesan: food.nama + ' belum ada di tas. Beli dulu, atau makan masakan rumah yang selalu gratis.' };
    }
    var before = snapshot(sim);
    var sudahKenyang = sim.kenyang >= 92 && food.kenyang > 12;
    sim.kenyang += food.kenyang;
    sim.hidrasi += food.hidrasi;
    sim.stamina += food.stamina;
    sim.mood += food.mood;
    sim.stres -= Math.min(6, food.mood * 0.6);
    sim.fokus += (food.kenyang > 0 || food.hidrasi > 15) ? 4 : 1;
    sim.kesehatan += food.kategori === 'buah' || food.kategori === 'makanan-utama' ? 2 : 1;
    sim.sekolah.energiBelajar += Math.round(food.stamina * 0.5);
    sim.statistik.makan += 1;
    if (food.id === 'es-selendang-mayang') capai(sim, 'selendang-mayang', 'Mencicipi es selendang mayang');
    if (sim.statistik.makan >= 30) capai(sim, 'makan-teratur', 'Makan teratur tiga puluh kali');
    clampSim(sim);
    return { ok: true, dari: dari, perubahan: diff(before, sim),
      pesan: food.nama + (dari === 'rumah' ? ' dari dapur rumah' : '') + ' habis dengan nikmat.' +
        (sudahKenyang ? ' Perut penuh dan hati senang.' : '') };
  }

  function share(sim, foodId, who) {
    clampSim(sim);
    var food = foodById(foodId);
    if (!food) return { ok: false, pesan: 'Makanan itu tidak ada di daftar.' };
    if (!(sim.tas[food.id] > 0))
      return { ok: false, pesan: food.nama + ' belum ada di tas, jadi belum bisa dibagi.' };
    var before = snapshot(sim);
    sim.tas[food.id] -= 1; if (!sim.tas[food.id]) delete sim.tas[food.id];
    // Berbagi tetap ikut mencicipi sedikit; yang besar adalah rasa dekatnya.
    sim.kenyang += Math.round(food.kenyang * 0.35);
    sim.hidrasi += Math.round(food.hidrasi * 0.35);
    sim.mood += 9; sim.stres -= 6; sim.motivasi += 3;
    sim.statistik.berbagi += 1;
    if (sim.statistik.berbagi >= 5) capai(sim, 'suka-berbagi', 'Berbagi bekal lima kali');
    clampSim(sim);
    var nama = String(who || 'teman');
    nama = nama.charAt(0).toUpperCase() + nama.slice(1);
    return { ok: true, perubahan: diff(before, sim),
      pesan: food.nama + ' dibagi dengan ' + nama + '. Rasanya jadi dua kali lebih enak.' };
  }

  function saveMoney(sim, jumlah) {
    clampSim(sim);
    var n = Math.min(sim.uang, Math.max(0, Math.round(num(jumlah, 0))));
    if (!n) return { ok: false, pesan: 'Belum ada uang saku yang bisa masuk celengan hari ini.' };
    var before = snapshot(sim);
    sim.uang -= n; sim.tabungan += n; sim.mood += 2;
    if (sim.tabungan >= 50000) capai(sim, 'celengan', 'Celengan mencapai Rp50.000');
    clampSim(sim);
    return { ok: true, perubahan: diff(before, sim), pesan: rupiah(n) + ' masuk celengan.' };
  }
  function withdrawSavings(sim, jumlah) {
    clampSim(sim);
    var n = Math.min(sim.tabungan, Math.max(0, Math.round(num(jumlah, 0))));
    if (!n) return { ok: false, pesan: 'Celengan masih kosong. Uang saku besok pagi tetap datang.' };
    var before = snapshot(sim);
    sim.tabungan -= n; sim.uang += n;
    clampSim(sim);
    return { ok: true, perubahan: diff(before, sim), pesan: rupiah(n) + ' diambil dari celengan.' };
  }

  /* -------------------------------------------------------------- cedera */
  var INTENSITAS = {
    ringan: { tingkat: 1, beban: 18, risiko: 2.5, stamina: 12, durasi: 60 },
    sedang: { tingkat: 2, beban: 38, risiko: 7, stamina: 24, durasi: 90 },
    berat: { tingkat: 3, beban: 68, risiko: 15, stamina: 40, durasi: 120 }
  };
  function intensitasInfo(v) {
    if (typeof v === 'number') return [null, 'ringan', 'sedang', 'berat'][clamp(Math.round(v), 1, 3)];
    return INTENSITAS[v] ? v : 'sedang';
  }
  function hitungRisiko(sim, nama, opts) {
    var t = INTENSITAS[nama];
    var r = t.risiko;
    r += Math.max(0, sim.bebanHariIni + sim.bebanKemarin * 0.5 - 35) * 0.22; // beban menumpuk
    if (opts.pemanasan === false) r += 9; else r -= 3;
    if (opts.pendinginan === false) r += 5; else r -= 2;
    r += Math.max(0, 70 - sim.tidur) * 0.28;          // kurang tidur
    r += Math.max(0, 45 - sim.kenyang) * 0.22;        // belum makan
    r += Math.max(0, 45 - sim.hidrasi) * 0.22;        // kurang minum
    r += Math.max(0, 50 - sim.stamina) * 0.30;        // sudah lelah
    r -= Math.max(0, sim.kemampuan.teknik - 30) * 0.10; // teknik melindungi
    r += sim.nyeri * 0.22;
    r += sim.cedera.tingkat * 9;
    if (sim.hariRentan > 0) r += 10;                  // baru pulih: rentan kambuh
    if (sim.cuaca === 'panas') r += 2.5;
    if (opts.durasi && opts.durasi > t.durasi) r += (opts.durasi - t.durasi) / 15;
    return clamp(Math.round(r * 10) / 10, 0.5, 88);
  }
  function pasangCedera(sim, status, hariSisa, nyeri, bagian) {
    sim.cedera.status = status;
    sim.cedera.tingkat = CEDERA_STATUS.indexOf(status);
    sim.cedera.hariSisa = hariSisa;
    sim.cedera.bagian = bagian || sim.cedera.bagian || 'kaki';
    sim.cedera.diperiksa = false;
    sim.nyeri = Math.max(sim.nyeri, nyeri);
    sim.statistik.cedera += 1;
  }

  function trainingLoad(sim, intensitas, opts) {
    clampSim(sim);
    opts = opts || {};
    var nama = intensitasInfo(intensitas), t = INTENSITAS[nama];
    var before = snapshot(sim);
    var risiko = hitungRisiko(sim, nama, opts);
    sim.risiko = risiko;
    var lemparan = rng(sim) * 100;
    var statusAwal = sim.cedera.status;
    var hasil = 'aman', pesan = '';

    sim.bebanHariIni += t.beban;
    sim.stamina -= t.stamina;
    sim.kenyang -= t.tingkat * 5;
    sim.hidrasi -= t.tingkat * 8 * (sim.cuaca === 'panas' ? 1.3 : 1);
    sim.statistik.latihan += 1;

    if (lemparan < risiko) {
      var parah = risiko - lemparan;
      if (statusAwal !== 'sehat' || sim.hariRentan > 0) {
        // Memaksa saat belum pulih / baru pulih: kambuh.
        var naik = Math.min(3, Math.max(2, CEDERA_STATUS.indexOf(statusAwal) + 1));
        pasangCedera(sim, CEDERA_STATUS[naik], naik >= 3 ? 6 : 4, naik >= 3 ? 58 : 42);
        sim.cedera.kambuh += 1;
        hasil = 'kambuh';
        pesan = 'Kaki yang belum benar-benar pulih protes lagi. Kak Lia menghentikan latihan dan ibu dihubungi. Bukan akhir apa-apa, hanya berarti pemulihan mulai lagi dengan lebih sabar.';
      } else if (parah > 26 && nama === 'berat') {
        pasangCedera(sim, 'cedera-ringan', 5, 55, pick(sim, ['kaki', 'pergelangan kaki', 'betis']));
        hasil = 'cedera-ringan';
        pesan = 'Ada nyeri tajam saat putaran terakhir. Latihan berhenti di situ, ibu datang menjemput, dan beberapa hari ke depan isinya istirahat.';
      } else if (parah > 10) {
        pasangCedera(sim, 'nyeri', 3, 40, pick(sim, ['kaki', 'betis', 'punggung']));
        hasil = 'nyeri';
        pesan = 'Badan memberi tanda yang jelas: nyeri yang tidak hilang sesudah pendinginan. Latihan berat ditunda dulu.';
      } else {
        pasangCedera(sim, 'pegal', 2, 22, pick(sim, ['kaki', 'bahu', 'betis']));
        hasil = 'pegal';
        pesan = 'Pegal di mana-mana sesudah latihan. Makan, minum, dan tidur cukup biasanya membereskannya.';
      }
      sim.mood -= hasil === 'pegal' ? 3 : 10;
      sim.stres += hasil === 'pegal' ? 3 : 10;
      addJurnal(sim, pesan);
    } else {
      if (nama === 'berat') sim.nyeri += 6; // lelah wajar, bukan cedera
      pesan = 'Latihan ' + nama + ' selesai tanpa keluhan. Badan lelah dengan cara yang menyenangkan.';
      sim.mood += nama === 'ringan' ? 4 : 6;
      sim.motivasi += 3;
    }
    clampSim(sim);
    return { ok: true, pesan: pesan, risiko: risiko, hasil: hasil,
      cedera: JSON.parse(JSON.stringify(sim.cedera)), perubahan: diff(before, sim) };
  }

  function triggerStoryInjury(sim, pilihan) {
    clampSim(sim);
    var arah = (pilihan && typeof pilihan === 'object') ? (pilihan.arah || pilihan.pilihan) : pilihan;
    if (sim.cedera.status === 'cedera-cerita')
      return { ok: false, pesan: 'Cedera cerita sedang berjalan; pemulihannya tidak ditumpuk.',
        cedera: JSON.parse(JSON.stringify(sim.cedera)) };
    var before = snapshot(sim);
    var lama = { sehat: 7, konflik: 10, abaikan: 12, paksa: 14 }[arah] || 10;
    pasangCedera(sim, 'cedera-cerita', lama, 68, 'kaki');
    sim.mood -= 14; sim.stres += 14; sim.motivasi -= 6; sim.stamina -= 15;
    sim.risiko = 60;
    var pesan = 'Latihan yang berlebihan akhirnya menagih janji: kaki Mikayla cedera dan menari harus berhenti dulu. ' +
      (arah === 'sehat'
        ? 'Karena keluhannya cepat diceritakan, ibu dan Kak Lia langsung menyusun jalan pulih.'
        : 'Ibu dan Kak Lia tetap menyusun jalan pulih, selangkah demi selangkah.');
    addJurnal(sim, pesan);
    clampSim(sim);
    return { ok: true, pesan: pesan, cedera: JSON.parse(JSON.stringify(sim.cedera)),
      perubahan: diff(before, sim) };
  }

  function recover(sim, aksi) {
    clampSim(sim);
    var id = (aksi && typeof aksi === 'object') ? aksi.id : aksi;
    var before = snapshot(sim);
    var c = sim.cedera, pesan = '';
    if (id === 'istirahat') {
      sim.poinPulih += 2; sim.stamina += 16; sim.stres -= 7; sim.nyeri -= 4;
      advanceTime(sim, 60);
      pesan = 'Istirahat penuh, tanpa rasa bersalah. Tubuh juga sedang berlatih: berlatih pulih.';
    } else if (id === 'kompres') {
      if (c.status === 'sehat') return { ok: false, pesan: 'Tidak ada yang perlu dikompres hari ini; badan sedang baik.' };
      if (sim.kompresHariIni >= 2) return { ok: false, pesan: 'Sudah cukup untuk hari ini, kata ibu. Istirahat dan tidur meneruskan sisanya.' };
      sim.kompresHariIni += 1; sim.poinPulih += 2; sim.nyeri -= 8; sim.mood += 3;
      advanceTime(sim, 30);
      pesan = 'Ibu menemani merawat ' + (c.bagian || 'kaki') + ' yang nyeri sambil bercerita tentang pasar pagi.';
    } else if (id === 'periksa') {
      if (c.status === 'sehat' || c.status === 'pegal')
        return { ok: false, pesan: 'Keluhannya masih ringan; ibu mengawasi di rumah dan siap mengantar kapan pun perlu.' };
      if (c.diperiksa) return { ok: false, pesan: 'Rencana pemulihan dari pemeriksaan terakhir masih berjalan.' };
      c.diperiksa = true; sim.poinPulih += 3; sim.stres -= 10; sim.mood += 5;
      advanceTime(sim, 90);
      pesan = 'Ibu mengantar periksa. Pulangnya ada rencana yang jelas: istirahat dulu, lalu naik tahap pelan-pelan. Ketidakpastian yang paling melelahkan sudah hilang.';
      addJurnal(sim, pesan);
    } else if (id === 'gerakan-terbimbing') {
      if (c.tingkat >= 3)
        return { ok: false, pesan: 'Tahap ini masih tahap istirahat. Gerakan terbimbing menunggu sampai nyerinya turun.' };
      sim.poinPulih += 2; sim.nyeri -= 5; sim.mood += 6; sim.motivasi += 4; sim.stamina -= 4;
      advanceTime(sim, 30);
      pesan = 'Gerakan sangat ringan didampingi orang dewasa. Kecil, tetapi terasa seperti kembali.';
    } else if (id === 'ngobrol-ibu') {
      sim.mood += 10; sim.stres -= 12; sim.motivasi += 4; sim.poinPulih += 1;
      advanceTime(sim, 45);
      pesan = 'Cerita semuanya ke ibu, termasuk takut tertinggal. Ibu mendengarkan sampai selesai.';
    } else if (id === 'jurnal') {
      sim.mood += 6; sim.stres -= 8; sim.fokus += 4;
      advanceTime(sim, 30);
      addJurnal(sim, 'Menulis jurnal pemulihan: hari ini ' + bodyLabel(sim).toLowerCase() + '.');
      pesan = 'Kemajuan kecil hari ini tercatat. Besok bisa dibandingkan.';
    } else if (id === 'musik') {
      sim.mood += 8; sim.stres -= 8; sim.kemampuan.ritme += 1;
      advanceTime(sim, 40);
      pesan = 'Gambang kromong dari pengeras suara kecil. Jari ikut menepuk hitungan.';
    } else {
      return { ok: false, pesan: 'Aksi pemulihan itu tidak dikenal.' };
    }
    clampSim(sim);
    return { ok: true, pesan: pesan, perubahan: diff(before, sim),
      cedera: JSON.parse(JSON.stringify(sim.cedera)) };
  }

  /* ----------------------------------------------------------- aktivitas */
  // Kenaikan melambat mendekati batas: 200 hari latihan teratur membuat
  // penari yang kuat, bukan angka sempurna di semua kolom.
  function naikKemampuan(sim, k, dasar) {
    var ruang = Math.max(0, 1 - sim.kemampuan[k] / 100);
    var faktor = 0.5 * ruang * (0.6 + sim.fokus / 125)
      * (sim.kenyang < 20 || sim.tidur < 40 ? 0.6 : 1);
    sim.kemampuan[k] += dasar * faktor;
  }
  // Pemahaman juga melambat di atas, dan gunung PR yang ditinggalkan
  // membuat pelajaran baru lebih sulit menempel.
  function naikPemahaman(sim, dasar) {
    var ruang = Math.max(0, 1 - sim.sekolah.pemahaman / 100);
    sim.sekolah.pemahaman += dasar * ruang * (sim.sekolah.pr > 75 ? 0.55 : 1);
  }
  function batasCedera(sim, a) {
    var c = sim.cedera;
    if (!a.intensitas) return null;
    if (c.tingkat >= 3)
      return 'Kak Lia menggeleng dengan lembut: selama ' + c.status.replace('-', ' ') +
        ', tidak ada latihan fisik. Mengamati sanggar, hafalan gerak, musik, dan jurnal tetap terbuka.';
    if (c.status === 'nyeri' && a.intensitas !== 'ringan')
      return 'Nyeri belum pergi, jadi latihan ' + a.intensitas + ' ditunda. Latihan ringan yang diubah, observasi, atau istirahat masih boleh.';
    if (c.status === 'pegal' && a.intensitas === 'berat')
      return 'Badan masih pegal; latihan berat hari ini bukan ide yang disetujui siapa pun. Ringan atau sedang saja.';
    if (sim.hariRentan > 0 && a.intensitas === 'berat')
      return 'Baru pulih, jadi Kak Lia menunda latihan berat beberapa hari lagi. Ringan dan sedang boleh, berat menunggu.';
    return null;
  }

  function doActivity(sim, id, ctx) {
    clampSim(sim);
    ctx = ctx || {};
    var a = activityById(id);
    if (!a) return { ok: false, pesan: 'Aktivitas itu tidak ada.' };
    if (a.hariSekolahSaja && sim.kalender.hariPekan > 4)
      return { ok: false, pesan: 'Hari ini akhir pekan; sekolah libur.' };
    if (id === 'sekolah' && sim.sekolahHariIni)
      return { ok: false, pesan: 'Sekolah hari ini sudah selesai.' };
    if (a.jamMulai !== undefined && (sim.menit < a.jamMulai || sim.menit > a.jamSelesai))
      return { ok: false, pesan: a.nama + ' mulai pagi hari. Besok masih ada, dan PR bisa dikerjakan sekarang.' };
    var batas = batasCedera(sim, a);
    if (batas) return { ok: false, pesan: batas, cedera: JSON.parse(JSON.stringify(sim.cedera)) };
    if (a.intensitas === 'berat' && sim.stamina < 18)
      return { ok: false, pesan: 'Tenaga hampir habis. Makan, minum, atau istirahat dulu; sanggar tidak lari ke mana-mana.' };
    if (a.intensitas && sim.menit >= 1260)
      return { ok: false, pesan: 'Sudah malam. Latihan menunggu besok; tidur juga bagian dari latihan.' };

    var before = snapshot(sim);
    var pesan = '', hasilLatihan = null;
    var durasi = ctx.durasi || a.durasi;

    if (a.intensitas) {
      hasilLatihan = trainingLoad(sim, a.intensitas,
        { pemanasan: ctx.pemanasan, pendinginan: ctx.pendinginan, durasi: durasi });
      var skala = { ringan: 1, sedang: 1.7, berat: 2.5 }[a.intensitas];
      if (hasilLatihan.hasil === 'aman' || hasilLatihan.hasil === 'pegal') {
        naikKemampuan(sim, 'teknik', 1.6 * skala);
        naikKemampuan(sim, 'hafalan', 1.3 * skala);
        naikKemampuan(sim, 'ritme', 1.2 * skala);
        naikKemampuan(sim, 'ekspresi', 0.9 * skala);
        if (id === 'pimpin-kelompok') naikKemampuan(sim, 'kepemimpinan', 3.2);
      }
      pesan = hasilLatihan.pesan;
      if (id === 'pimpin-kelompok' && hasilLatihan.hasil === 'aman')
        pesan = 'Memimpin pemanasan dan hitungan kelompok. Ada yang salah arah, semua tertawa, lalu benar bersama-sama.';
    } else if (id === 'sekolah') {
      sim.sekolahHariIni = true;
      var siap = (sim.tidur + sim.kenyang + sim.fokus) / 3;
      naikPemahaman(sim, siap >= 55 ? 0.9 : 0.22);
      sim.sekolah.pr += 22;
      sim.sekolah.energiBelajar -= 26;
      sim.stamina -= 16; sim.stres += sim.sekolah.pr > 70 ? 8 : 3;
      sim.mood += 3; sim.fokus -= 10;
      pesan = siap >= 55
        ? 'Hari sekolah yang utuh: pelajaran masuk, istirahat ramai, PR baru di tas.'
        : 'Sekolah sambil mengantuk. Pelajaran tetap dicatat, walau tangan lebih lambat dari biasanya.';
    } else if (id === 'kerjakan-pr') {
      if (sim.sekolah.pr <= 0) { sim.mood += 3; pesan = 'PR sudah bersih. Waktu ini jadi milik sendiri.'; }
      else {
        var selesai = 18 + sim.fokus * 0.22 + sim.sekolah.energiBelajar * 0.12;
        sim.sekolah.pr -= selesai;
        naikPemahaman(sim, 0.6);
        sim.sekolah.energiBelajar -= 14; sim.fokus -= 8;
        sim.stres -= sim.sekolah.pr <= 0 ? 12 : 4;
        sim.mood += sim.sekolah.pr <= 0 ? 8 : 3;
        pesan = sim.sekolah.pr <= 0 ? 'PR selesai semua. Tas terasa lebih ringan.' : 'PR berkurang banyak; sisanya jelas bentuknya.';
      }
    } else if (id === 'belajar') {
      naikPemahaman(sim, 0.55 + sim.fokus * 0.004);
      sim.sekolah.energiBelajar -= 13; sim.fokus -= 6; sim.motivasi += 2;
      pesan = 'Catatan dibaca ulang dan soal latihan dikerjakan tanpa buru-buru.';
    } else if (id === 'perpustakaan') {
      naikPemahaman(sim, 0.4); sim.mood += 6; sim.stres -= 6; sim.fokus += 4;
      naikKemampuan(sim, 'ekspresi', 0.7);
      pesan = 'Buku tari nusantara dan satu cerita anak. Perpustakaan selalu lebih sejuk dari luar.';
    } else if (id === 'hafalan-gerak') {
      naikKemampuan(sim, 'hafalan', 2.6); naikKemampuan(sim, 'ritme', 1);
      sim.fokus -= 5; sim.motivasi += 3;
      pesan = 'Urutan gerak ditandai di buku catatan sampai bisa dibayangkan dengan mata terpejam.';
    } else if (id === 'observasi-sanggar') {
      naikKemampuan(sim, 'hafalan', 1.8); naikKemampuan(sim, 'teknik', 0.9);
      naikKemampuan(sim, 'kepemimpinan', 1.1);
      sim.mood += sim.cedera.tingkat >= 3 ? 2 : 5; sim.motivasi += 4;
      pesan = 'Dari pinggir lantai, formasi justru terlihat paling jelas. Catatan hitungan bertambah tiga halaman.';
    } else if (id === 'bantu-sanggar') {
      naikKemampuan(sim, 'kepemimpinan', 2.2);
      sim.mood += 6; sim.stamina -= 7; sim.motivasi += 3;
      pesan = 'Selendang dilipat, lantai disapu, adik kelompok dibantu mengikat sampur.';
    } else if (id === 'rawat-kostum') {
      sim.mood += 5; sim.stres -= 5; sim.fokus += 3; naikKemampuan(sim, 'ekspresi', 0.6);
      pesan = 'Kancing yang longgar dijahit ulang dan selendang dilipat mengikuti lipatan lamanya.';
    } else if (id === 'istirahat') {
      sim.stamina += 18; sim.stres -= 8; sim.nyeri -= 4; sim.poinPulih += 2; sim.fokus += 5;
      pesan = 'Berbaring tanpa layar dan tanpa hitungan. Badan berterima kasih dengan caranya.';
    } else if (id === 'tidur-siang') {
      sim.stamina += 22; sim.tidur += 8; sim.fokus += 9; sim.stres -= 6; sim.poinPulih += 1;
      pesan = 'Tidur siang pendek; bangun sebelum pusing, segar secukupnya.';
    } else if (id === 'jalan-santai') {
      sim.mood += sim.cuaca === 'hujan' ? 3 : 8; sim.stres -= 9; sim.stamina -= 4; sim.nyeri -= 2;
      pesan = sim.cuaca === 'hujan'
        ? 'Jalan pelan dengan payung, menghirup bau tanah basah.'
        : 'Taman sore, kucing yang sama di bangku yang sama, dan kepala yang lebih ringan.';
    } else if (id === 'keluarga') {
      sim.mood += 11; sim.stres -= 12; sim.motivasi += 4; sim.poinPulih += 1;
      pesan = 'Ngobrol dengan ibu di dapur. Tidak semua masalah selesai, tetapi tidak ada yang dipikul sendiri.';
    } else if (id === 'bantu-ibu') {
      sim.mood += 6; sim.stamina -= 6; sim.motivasi += 2;
      pesan = 'Rumah lebih rapi dan ibu sempat duduk minum teh selagi hangat.';
    } else if (id === 'teman') {
      sim.mood += 12; sim.stres -= 11; sim.stamina -= 6; sim.motivasi += 3;
      pesan = 'Rani dan Salsa, jajanan yang dibagi, dan tawa sampai lupa jam.';
    } else if (id === 'perjalanan') {
      var macet = rng(sim) < (sim.cuaca === 'hujan' ? 0.55 : 0.3);
      sim.stamina -= macet ? 10 : 6; sim.stres += macet ? 7 : 1;
      sim.hidrasi -= sim.cuaca === 'panas' ? 8 : 4;
      if (macet) durasi += 25;
      pesan = macet
        ? 'Macet Jakarta mengambil jatahnya. Sampai juga, hanya lebih lambat.'
        : 'Perjalanan lancar; sopir angkotnya hafal gang-gang kecil.';
    } else if (id === 'jurnal') {
      sim.mood += 6; sim.stres -= 9; sim.fokus += 5;
      addJurnal(sim, 'Jurnal: ' + moodLabel(sim).toLowerCase() + ', ' + bodyLabel(sim).toLowerCase() + '.');
      pesan = 'Hari ini ditulis apa adanya.';
    } else if (id === 'musik') {
      sim.mood += 8; sim.stres -= 8; naikKemampuan(sim, 'ritme', 1.6);
      pesan = 'Gambang kromong diputar dua kali; yang kedua sambil memejamkan mata.';
    } else if (id === 'gambar') {
      sim.mood += 8; sim.stres -= 7; naikKemampuan(sim, 'ekspresi', 1);
      pesan = 'Selendang ungu dan hiasan kepala baru lahir di buku sketsa.';
    }

    advanceTime(sim, durasi);
    clampSim(sim);
    var out = { ok: true, pesan: pesan, perubahan: diff(before, sim), aktivitas: a.id };
    if (hasilLatihan) { out.risiko = hasilLatihan.risiko; out.hasil = hasilLatihan.hasil; out.cedera = hasilLatihan.cedera; }
    return out;
  }

  /* ------------------------------------------------------ label dan fase */
  function moodLabel(sim) {
    var m = sim.mood - sim.stres * 0.35;
    if (m >= 62) return 'Ceria dan ringan';
    if (m >= 45) return 'Baik-baik saja';
    if (m >= 28) return 'Agak berat, masih berjalan';
    if (m >= 12) return 'Lelah dan mudah menangis';
    return 'Butuh dipeluk dan istirahat';
  }
  function bodyLabel(sim) {
    var c = sim.cedera;
    if (c.status === 'cedera-cerita') return 'Cedera ' + (c.bagian || 'kaki') + ', sedang pemulihan (' + c.hariSisa + ' hari tahap ini)';
    if (c.status === 'cedera-ringan') return 'Cedera ringan di ' + (c.bagian || 'kaki') + ' (' + c.hariSisa + ' hari tahap ini)';
    if (c.status === 'nyeri') return 'Nyeri di ' + (c.bagian || 'kaki') + ', latihan berat ditunda';
    if (c.status === 'pegal') return 'Pegal sesudah latihan';
    if (sim.stamina < 25) return 'Sehat, tetapi tenaga hampir habis';
    if (sim.kenyang < 25) return 'Sehat dan lapar';
    if (sim.hidrasi < 25) return 'Sehat dan haus';
    return 'Sehat dan siap';
  }

  function setPhase(sim, fase, chapterKey) {
    clampSim(sim);
    var before = snapshot(sim);
    var baru = fase && String(fase) !== sim.fase;
    sim.chapterKey = String(chapterKey || sim.chapterKey || '');
    if (!baru) return { ok: true, pesan: dateLabel(sim), perubahan: {} };
    var info = phaseInfo(fase);
    sim.fase = String(fase);
    sim.kalender = { tanggal: info.tanggal, bulan: info.bulan, hariPekan: 0 };
    sim.menit = 360;
    sim.cuaca = rollWeather(sim);
    // Bulan-bulan berlalu di antara fase: badan pulih, kemampuan dan
    // tabungan tetap, PR mulai dari lembar baru.
    sim.cedera = { status: 'sehat', bagian: '', tingkat: 0, hariSisa: 0,
      kambuh: sim.cedera.kambuh, diperiksa: false };
    sim.nyeri = 0; sim.hariRentan = 0; sim.bebanHariIni = 0; sim.bebanKemarin = 0;
    sim.stamina = Math.max(sim.stamina, 80); sim.kenyang = Math.max(sim.kenyang, 62);
    sim.hidrasi = Math.max(sim.hidrasi, 70); sim.tidur = Math.max(sim.tidur, 76);
    sim.kesehatan = Math.max(sim.kesehatan, 82); sim.stres = Math.min(sim.stres, 30);
    sim.sekolah.pr = 10; sim.sekolah.energiBelajar = Math.max(sim.sekolah.energiBelajar, 70);
    sim.uang += info.saku;
    sim.bekalDiambil = false; sim.bekalHariIni = 0; sim.kejadianHariIni = false; sim.sekolahHariIni = false;
    if (!sim.tas['air-putih']) sim.tas['air-putih'] = 1;
    sim.tanggalLabel = dateLabel(sim);
    addJurnal(sim, 'Fase baru: ' + sim.fase + '.');
    clampSim(sim);
    return { ok: true, pesan: dateLabel(sim), perubahan: diff(before, sim) };
  }

  /* ------------------------------------------------------ kejadian acak */
  // Adil: kebanyakan hangat atau netral, setback kecil dan tidak pernah
  // mengambil uang, makanan terakhir, atau jalan pulih. Sekali sehari.
  var EVENTS = [
    { id: 'jeruk-rani', judul: 'Jeruk dari Rani', terapkan: function (s) { s.tas.jeruk = (s.tas.jeruk || 0) + 1; s.mood += 6; },
      pesan: 'Rani menyelipkan jeruk ke tas. "Buat sesudah latihan," katanya.' },
    { id: 'masakan-favorit', judul: 'Masakan favorit', terapkan: function (s) { s.mood += 8; s.kenyang += 10; },
      pesan: 'Ibu memasak lauk favorit tanpa diminta. Rumah berbau bawang goreng.' },
    { id: 'pujian-guru', judul: 'Catatan yang rapi', syarat: function (s) { return s.sekolah.pr < 45; },
      terapkan: function (s) { s.motivasi += 7; s.mood += 6; naikPemahaman(s, 0.5); },
      pesan: 'Guru menyebut catatan Mikayla sebagai contoh di depan kelas.' },
    { id: 'selendang-baru', judul: 'Selendang cadangan', terapkan: function (s) { s.motivasi += 6; s.mood += 5; },
      pesan: 'Kak Lia menemukan selendang cadangan yang warnanya persis selendang Mikayla.' },
    { id: 'hujan-sore', judul: 'Hujan sore', terapkan: function (s) { s.cuaca = 'hujan'; s.stres += 3; },
      pesan: 'Hujan turun tiba-tiba. Semua orang menunggu di teras sanggar sambil bercerita.' },
    { id: 'macet', judul: 'Macet di jalan besar', terapkan: function (s) { s.stres += 5; s.stamina -= 4; },
      pesan: 'Jalanan padat merayap. Untung ada biskuit dan jendela angkot untuk melamun.' },
    { id: 'kucing-taman', judul: 'Kucing taman', terapkan: function (s) { s.mood += 7; s.stres -= 5; },
      pesan: 'Kucing taman memilih pangkuan Mikayla untuk tidur sepuluh menit.' },
    { id: 'gambang-jauh', judul: 'Gambang dari kejauhan', terapkan: function (s) { s.kemampuan.ritme += 1; s.mood += 5; },
      pesan: 'Dari gang sebelah terdengar latihan gambang kromong. Kaki ikut mengetuk sendiri.' },
    { id: 'adik-kelompok', judul: 'Ditanya adik kelompok', terapkan: function (s) { s.kemampuan.kepemimpinan += 1.4; s.motivasi += 5; },
      pesan: 'Adik kelompok bertanya cara memegang selendang. Menjelaskannya ternyata membuat Mikayla lebih paham.' },
    { id: 'bekal-lebih', judul: 'Bekal dilebihkan', terapkan: function (s) { s.tas['pisang-goreng'] = (s.tas['pisang-goreng'] || 0) + 1; s.mood += 5; },
      pesan: 'Di bawah kotak bekal ada pisang goreng tambahan, masih hangat.' },
    { id: 'lupa-karet', judul: 'Karet rambut hilang', terapkan: function (s) { s.stres += 3; s.mood += 2; },
      pesan: 'Karet rambut entah ke mana; Salsa meminjamkan cadangannya sebelum diminta.' },
    { id: 'tidur-nyenyak', judul: 'Angin malam yang baik', terapkan: function (s) { s.tidur += 6; s.stamina += 6; },
      pesan: 'Malam tadi sejuk dan sunyi. Bangun rasanya seperti habis liburan kecil.' }
  ];
  function randomEvent(sim) {
    clampSim(sim);
    if (sim.kejadianHariIni)
      return { ok: false, id: '', judul: '', pesan: 'Kejadian hari ini sudah lewat; sisanya hari biasa yang baik.', perubahan: {} };
    var before = snapshot(sim);
    var layak = EVENTS.filter(function (e) { return !e.syarat || e.syarat(sim); });
    var e = pick(sim, layak);
    sim.kejadianHariIni = true;
    sim.statistik.kejadian += 1;
    e.terapkan(sim);
    addJurnal(sim, e.judul + '. ' + e.pesan);
    clampSim(sim);
    return { ok: true, id: e.id, judul: e.judul, pesan: e.pesan, perubahan: diff(before, sim) };
  }

  /* --------------------------------------------------------- performance */
  function performance(sim) {
    clampSim(sim);
    var k = sim.kemampuan;
    var rincian = {
      kemampuan: Math.round(k.hafalan * 0.28 + k.teknik * 0.28 + k.ritme * 0.22 +
        k.ekspresi * 0.16 + k.kepemimpinan * 0.06),
      tenaga: Math.round(sim.stamina * 0.45 + sim.tidur * 0.3 + sim.kenyang * 0.12 + sim.hidrasi * 0.13),
      hati: Math.round(sim.mood * 0.45 + sim.motivasi * 0.3 + sim.fokus * 0.25),
      beban: Math.round(sim.nyeri * 0.55 + sim.stres * 0.25 + sim.cedera.tingkat * 7)
    };
    var skor = clamp(Math.round(rincian.kemampuan * 0.52 + rincian.tenaga * 0.26 +
      rincian.hati * 0.22 - rincian.beban * 0.35), 0, 100);
    var bisaTampil = sim.cedera.tingkat < 3;
    var label = !bisaTampil ? 'Istirahat dulu, panggung menunggu'
      : skor >= 80 ? 'Siap bersinar'
      : skor >= 65 ? 'Siap dan tenang'
      : skor >= 50 ? 'Cukup siap'
      : skor >= 35 ? 'Bisa, dengan tenaga yang dijaga'
      : 'Butuh makan, tidur, dan pelukan dulu';
    return { skor: skor, label: label, bisaTampil: bisaTampil, rincian: rincian,
      pesan: bisaTampil
        ? 'Kemampuan ' + rincian.kemampuan + ', tenaga ' + rincian.tenaga + ', hati ' + rincian.hati + '.'
        : 'Menari ditunda sampai pemulihan selesai; kemampuan yang sudah dibangun tidak hilang.' };
  }

  var api = {
    create: create, migrate: migrate, clampSim: clampSim, applyEffects: applyEffects,
    FOODS: FOODS, SHOPS: SHOPS, ACTIVITIES: ACTIVITIES, WEATHER: WEATHER,
    RECOVERY_ACTIONS: RECOVERY_ACTIONS, PHASES: PHASES,
    buy: buy, eat: eat, share: share, doActivity: doActivity, sleep: sleep,
    advanceTime: advanceTime, trainingLoad: trainingLoad, recover: recover,
    moodLabel: moodLabel, bodyLabel: bodyLabel, dateLabel: dateLabel,
    setPhase: setPhase, randomEvent: randomEvent, performance: performance,
    triggerStoryInjury: triggerStoryInjury,
    saveMoney: saveMoney, withdrawSavings: withdrawSavings,
    foodById: foodById, shopById: shopById, activityById: activityById,
    weatherLabel: weatherLabel, priceAt: priceAt, jamLabel: jamLabel
  };
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.SelendangSim = api;
})();
