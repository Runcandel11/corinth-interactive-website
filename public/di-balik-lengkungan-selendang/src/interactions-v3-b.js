// Interaksi dunia V3 — paket B: sekolah SD/SMP, kelas, perpustakaan, kantin, halte.
// Chevyta Larasati adalah ibu Mikayla; Kak Lia adalah pelatih fiktif yang berbeda.
(function () {
  "use strict";
  var L = function (who, text) { return { who: who, text: text }; };
  var n = function (t) { return L("narasi", t); };
  var m = function (t) { return L("Mikayla", t); };
  var g = function (t) { return L("Guru", t); };
  var sd = function (t) { return L("Teman SD", t); };
  var smp = function (t) { return L("Teman SMP", t); };
  var pu = function (t) { return L("Pustakawan", t); };
  var ibu = function (t) { return L("Chevyta", t); };
  var lia = function (t) { return L("Kak Lia", t); };
  var jual = function (t) { return L("Penjual Kantin", t); };
  var O = function (text, arah, effects, response) {
    return { text: text, arah: arah, effects: effects, response: response };
  };
  var C = function (prompt, options) { return { choice: { prompt: prompt, options: options } }; };
  var I = function (id, judul, lokasi, npc, fase, menit, extra, lines) {
    var o = { id: id, judul: judul, lokasi: lokasi };
    if (npc) o.npc = npc;
    o.fase = fase; o.menit = menit;
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    o.lines = lines;
    return o;
  };

  window.INTERACTIONS_V3_B = [

  I("b01-papan-piket","Nama di Papan Piket","kelas-sd","guru",["sd"],15,{waktu:["pagi"]},[
    n("Papan piket di samping papan tulis miring sedikit, seperti lelah digantung bertahun-tahun. Nama Mikayla tertulis dengan spidol biru di baris hari ini, di antara dua nama yang hurufnya jauh lebih rapi."),
    g("Mikayla, kamu piket hari ini. Penghapus papan ada di laci meja guru, sapu di pojok. Tidak perlu buru-buru, yang penting kelas siap sebelum bel kedua."),
    m("Siap, Bu. Tapi tulisan kemarin di papan masih ada separuh. Itu memang mau disimpan, atau boleh saya hapus semua?"),
    g("Hapus saja. Itu contoh soal yang sudah dibahas. Oh iya, kalau kapurnya habis, jangan diam saja seperti minggu lalu. Bilang ke Ibu, biar tidak ada yang menulis pakai ujung penghapus."),
    n("Mikayla tertawa kecil. Ia mengambil penghapus dan mulai dari sudut kiri atas, bergerak pelan seperti sedang menghafal urutan gerak. Debu kapur menempel di ujung jarinya, putih dan kering."),
    C("Papan hampir bersih. Apa yang Mikayla kerjakan berikutnya?",[
      O("Menyapu pojok kelas sekalian","sehat",{mental:2,mood:2,stamina:-2},[
        n("Ia menyapu remah kertas dan serutan pensil ke satu titik, lalu membuangnya. Kelas terasa lebih lega, dan ia puas melihat lantai pojok yang biasanya paling berantakan kini bersih.")]),
      O("Menata kapur dan penghapus di laci","sehat",{fokus:3,mental:1},[
        n("Kapur yang patah ia kumpulkan, yang utuh ia susun sejajar. Hal kecil, tetapi Mikayla suka perasaan ketika sesuatu yang acak akhirnya punya tempatnya sendiri.")])
    ])
  ]),

  I("b02-pensil-pendek","Pensil yang Sudah Terlalu Pendek","kelas-sd","teman-sd",["sd"],10,{},[
    n("Di tengah pelajaran menulis, teman sebangku Mikayla memegang pensil yang panjangnya tinggal seukuran jari kelingking. Ia menulis dengan tiga jari menekuk aneh, lalu menghela napas setiap dua kata."),
    sd("Kay, lihat pensilku. Diraut terus sampai jadi begini. Kata mamaku masih bisa dipakai, tapi tanganku pegal banget."),
    m("Itu bukan pensil lagi, itu kenang-kenangan. Kamu nulisnya jadi miring semua, nanti gurunya kira kamu ngantuk."),
    sd("Aku memang ngantuk sedikit. Tapi serius, kalau aku minta pensil baru sekarang, pasti disuruh tunggu sampai yang ini benar-benar habis. Padahal ini sudah habis menurutku."),
    n("Mikayla membuka kotak pensilnya. Ada dua pensil cadangan, satu bergambar bintang dan satu polos. Ia menatap keduanya sebentar, seperti sedang memilih siapa yang akan pergi bertugas."),
    C("Mikayla mau membantu bagaimana?",[
      O("Meminjamkan pensil bintang untuk hari ini","sehat",{kelompok:2,mood:3},[
        sd("Beneran yang bintang? Makasih ya. Nanti pulang sekolah aku kembalikan, janji. Tulisanku langsung kelihatan lebih pintar, kan?"),
        n("Mikayla mengangguk sok serius. Pensil memang tidak membuat siapa pun lebih pintar, tetapi tangan yang tidak pegal jelas membantu.")]),
      O("Memberikan pensil polos untuk disimpan","sehat",{kelompok:3,mood:2},[
        sd("Ini buat aku? Kamu yakin? Nanti kalau pensilmu hilang, jangan nangis ke aku ya. Eh, bercanda. Makasih banyak, Kay."),
        n("Ia langsung menulis judul dengan huruf besar yang rapi. Mikayla merasa kotak pensilnya lebih ringan, tetapi hatinya justru penuh.")])
    ])
  ]),

  I("b03-pr-matematika-1","Soal Nomor Tujuh","kelas-sd","guru",["sd"],20,{quest:{id:"b-pr-tujuh",tahap:1,judul:"Menaklukkan Soal Nomor Tujuh",total:3}},[
    n("Buku PR Mikayla terbuka di halaman yang sama sejak semalam. Soal satu sampai enam sudah selesai, tetapi nomor tujuh seperti menatap balik dengan sengaja. Angka-angkanya tidak besar, hanya susunannya membingungkan."),
    m("Bu, saya sudah coba tiga kali. Jawabannya beda semua. Yang satu terlalu besar, yang satu malah lebih kecil dari soalnya."),
    g("Bagus, berarti kamu benar-benar mencoba, bukan menyalin. Coba ceritakan dulu soalnya pakai bahasamu sendiri. Jangan lihat angkanya dulu, lihat ceritanya."),
    m("Ada kotak kue, isinya sama banyak, lalu sebagian dibagikan... eh, tunggu. Berarti yang dicari bukan totalnya dulu, ya? Saya dari kemarin langsung mengalikan semuanya."),
    g("Nah, itu dia. Kamu terburu-buru karena angkanya kelihatan gampang. Sekarang tulis dulu apa yang diketahui, baru apa yang ditanyakan. Pelan saja, Ibu tunggu."),
    C("Mikayla mengambil pensil. Cara apa yang ia pakai?",[
      O("Menggambar kotaknya di kertas coretan","sehat",{fokus:4,mental:2},[
        n("Kotak-kotak kecil berjejer di kertas. Tiba-tiba soal itu tidak lagi menakutkan; ia bisa melihat mana yang dibagikan dan mana yang tersisa, seperti melihat formasi dari atas.")]),
      O("Menulis diketahui dan ditanyakan dulu","sehat",{fokus:3,mental:3},[
        n("Dua baris rapi membuat kepalanya berhenti berputar. Mikayla menyadari ia sering melompat ke jawaban, padahal langkah pertama justru yang paling menolong.")])
    ])
  ]),

  I("b04-pr-matematika-2","Coretan yang Hampir Benar","perpustakaan","teman-sd",["sd"],20,{quest:{id:"b-pr-tujuh",tahap:2,judul:"Menaklukkan Soal Nomor Tujuh",total:3}},[
    n("Di perpustakaan yang sepi, Mikayla menunjukkan kertas coretannya. Temannya mencondongkan badan, membaca angka-angka itu sambil menggerakkan bibir tanpa suara, kebiasaan yang selalu muncul kalau ia sedang berpikir keras."),
    sd("Menurutku caramu sudah benar sampai sini. Tapi yang ini, kenapa kamu kurangi lagi? Kotak yang sudah dibagikan kan tidak ikut dihitung dua kali."),
    m("Oh! Itu sebabnya jawabanku kecil terus. Aku mengurangi hal yang sama dua kali, seperti minta maaf dua kali untuk kesalahan yang sama."),
    sd("Perbandinganmu aneh, tapi aku paham. Coba hitung ulang dari baris ini saja. Jangan hapus semua, sayang coretanmu sudah rapi."),
    n("Mikayla menarik garis tipis di bawah baris yang keliru. Ia tidak menghapusnya; kata gurunya, kesalahan yang terlihat lebih berguna daripada halaman bersih yang tidak mengajarkan apa-apa."),
    C("Hitungan ulang selesai. Mikayla mau apa?",[
      O("Meminta temannya memeriksa sekali lagi","sehat",{fokus:3,kelompok:2},[
        sd("Sudah masuk akal sekarang. Besok kalau guru tanya, kamu bisa jelaskan sendiri. Jangan bilang aku yang mengerjakan, ya, ini tetap kerjamu."),
        n("Mikayla tersenyum. Dibantu ternyata tidak sama dengan digantikan, dan bedanya terasa menyenangkan.")]),
      O("Mencoba satu soal serupa sendiri","sehat",{fokus:4,motivasi:2},[
        n("Ia mengganti angkanya dan mengerjakan versi buatannya sendiri. Ketika hasilnya masuk akal, ia menepuk meja pelan, merayakan tanpa mengganggu pembaca lain.")])
    ])
  ]),

  I("b05-pr-matematika-3","Menjelaskan di Depan Kelas","kelas-sd","guru",["sd"],15,{quest:{id:"b-pr-tujuh",tahap:3,judul:"Menaklukkan Soal Nomor Tujuh",total:3},sekali:true},[
    n("Pagi ini guru menanyakan siapa yang mau menjelaskan soal nomor tujuh. Kelas langsung sibuk menatap meja masing-masing, seolah meja kayu tiba-tiba sangat menarik. Mikayla merasakan jantungnya berdetak lebih cepat."),
    g("Tidak harus sempurna. Ibu justru mau dengar cara berpikirnya, termasuk bagian yang sempat membuat bingung. Ada yang berani?"),
    n("Mikayla teringat coretannya, kotak-kotak kecil, dan baris yang ia kurangi dua kali. Ia mengangkat tangan sebelum keberaniannya sempat berubah pikiran. Lututnya sedikit gemetar saat berjalan ke depan."),
    m("Awalnya saya langsung mengalikan semua angka, Bu. Ternyata harus diceritakan dulu soalnya. Yang dibagikan tidak boleh dihitung dua kali."),
    g("Itu penjelasan yang jujur. Banyak orang salah di tempat yang sama, jadi terima kasih sudah menunjukkannya. Silakan lanjutkan di papan, pelan-pelan saja."),
    C("Di depan papan, Mikayla memilih cara menjelaskan.",[
      O("Menggambar kotak seperti di coretannya","sehat",{mental:3,fokus:3,motivasi:2},[
        n("Beberapa teman mengangguk ketika kotak terakhir digambar. Mikayla sadar gambar sederhana kadang lebih jelas daripada rumus panjang, dan ia pulang ke bangkunya dengan langkah ringan.")]),
      O("Menulis langkahnya satu per satu","sehat",{mental:2,fokus:4},[
        n("Ia berhenti di tiap baris dan bertanya dalam hati apakah langkah itu masuk akal. Ketika selesai, tidak ada tepuk tangan besar, hanya rasa lega yang bersih.")])
    ])
  ]),

  I("b06-bekal-tertukar","Kotak Bekal yang Tertukar","kantin","teman-sd",["sd"],15,{waktu:["siang"]},[
    n("Kotak bekal Mikayla berwarna hijau muda, persis seperti milik temannya. Di meja kantin yang ramai, keduanya terbuka hampir bersamaan, lalu dua pasang mata saling menatap dengan bingung."),
    sd("Kay... ini nasi goreng siapa? Bekalku harusnya mi goreng. Jangan-jangan kita tertukar dari tadi pagi waktu tas kita berdekatan?"),
    m("Pantas kotakku terasa lebih ringan. Ibuku kalau bikin nasi goreng pasti ada telur dadar iris di atasnya. Yang di depanmu itu punyaku."),
    sd("Untung belum ada yang makan. Aku sudah mau ambil telurnya, loh. Maaf ya, aku kira mamaku lagi berbaik hati ganti menu."),
    n("Mereka menukar kotak dengan keseriusan kecil yang berlebihan, seperti serah terima penting. Anak di meja sebelah ikut tertawa tanpa tahu persis apa yang lucu."),
    C("Bekal sudah kembali ke pemiliknya. Lalu?",[
      O("Menawarkan seiris telur dadar","sehat",{kelompok:3,mood:3,kenyang:2},[
        sd("Nah, kalau ditawari begini kan enak. Ambil juga mi gorengku sedikit. Kita anggap saja ini hari tukar lauk resmi."),
        n("Makan siang jadi lebih ramai dari rencana. Mikayla makan pelan-pelan, menikmati bekal ibu dan cerita konyol yang menyertainya.")]),
      O("Menempelkan stiker penanda di kotak","sehat",{fokus:2,mood:2,kenyang:3},[
        n("Stiker bintang kecil kini menempel di tutup kotak hijau Mikayla. Masalah selesai sebelum terulang, dan makan siang tetap hangat.")])
    ])
  ]),

  I("b07-antre-kantin","Antrean yang Tidak Bergerak","kantin","penjual",["semua"],15,{waktu:["siang"]},[
    n("Antrean kantin mengular sampai dekat pot tanaman. Mikayla sudah berdiri cukup lama sampai hafal bunyi sendok di wajan dan urutan anak-anak di depannya. Perutnya mulai mengingatkan dengan sopan, lalu kurang sopan."),
    jual("Sabar ya, Nak, kompornya satu yang lagi rewel. Yang sudah pesan es teh bisa ambil di samping. Yang mau nasi, tetap di barisan ini, jangan menyalip teman."),
    m("Iya, Bu. Saya tetap di sini. Tapi boleh tanya, lauknya masih ada apa saja? Biar pas giliran saya tidak lama mikir."),
    jual("Pintar. Masih ada ayam, telur balado, sama sayur sop. Tempe gorengnya baru mau diangkat. Kamu pikirkan dari sekarang, nanti tinggal sebut."),
    n("Anak di belakang Mikayla ikut mendengarkan dan mengangguk-angguk, rupanya pertanyaan itu menolong lebih dari satu orang. Antrean bergerak selangkah, lalu selangkah lagi."),
    C("Giliran Mikayla tiba. Ia memilih apa?",[
      O("Nasi, telur balado, dan sayur sop","sehat",{kenyang:6,mood:2,hidrasi:2},[
        n("Kuah sopnya hangat dan wortelnya empuk. Mikayla makan sambil duduk, tidak sambil berjalan, karena makanan hangat pantas diberi waktu.")]),
      O("Nasi ayam dan tempe yang baru matang","sehat",{kenyang:7,mood:3},[
        n("Tempenya masih renyah di pinggir. Penantian panjang tadi terasa terbayar, dan Mikayla tidak lupa mengucapkan terima kasih sebelum mencari tempat duduk.")])
    ])
  ]),

  I("b08-uang-kembalian","Kembalian yang Kelebihan","kantin","penjual",["sd"],10,{waktu:["siang"]},[
    n("Mikayla menghitung uang kembalian di telapak tangan sambil menjauhi antrean. Koin dan lembaran kecil itu jumlahnya lebih banyak dari yang seharusnya. Ia menghitung ulang, berharap dirinya yang salah."),
    m("Bu, maaf, kembaliannya kelebihan. Saya tadi bayar pakai uang ini, harusnya kembali segini saja. Yang ini bukan punya saya."),
    jual("Aduh, iya, Ibu salah ambil tadi karena ramai. Terima kasih sudah balik, Nak. Banyak yang mungkin diam saja. Kamu anak jujur."),
    m("Kalau saya diam, nanti saya kepikiran terus, Bu. Makanannya jadi tidak enak. Lebih baik balik sebentar, antreannya juga belum panjang lagi."),
    n("Penjual kantin tersenyum lebar dan menyelipkan permen jahe kecil ke tangan Mikayla sebagai terima kasih. Bukan bayaran, katanya, hanya karena hari ini ada yang membuat pekerjaannya lebih ringan."),
    C("Mikayla menerima permen jahe itu dengan cara apa?",[
      O("Berterima kasih dan menyimpannya untuk nanti","sehat",{mood:3,mental:2},[
        n("Permen itu masuk saku seragam. Mikayla berjalan kembali ke kelas dengan perasaan bersih, seperti habis merapikan sesuatu di dalam dirinya.")]),
      O("Membaginya cerita ke teman, bukan permennya","sehat",{mood:2,kelompok:2},[
        n("Temannya mendengarkan sambil mengunyah. Cerita kecil tentang kembalian ternyata cukup menarik kalau diceritakan dengan jeda yang tepat.")])
    ])
  ]),

  I("b09-buku-sobek","Halaman yang Hampir Lepas","perpustakaan","pustakawan",["sd"],15,{quest:{id:"b-buku-cerita",tahap:1,judul:"Merawat Buku Cerita Favorit",total:3}},[
    n("Buku cerita tentang pasar malam itu sampulnya sudah lemas, tanda dibaca banyak anak. Saat Mikayla membuka halaman tengah, selembar kertas bergeser keluar seperti mau pergi sendiri."),
    m("Bu, halamannya hampir lepas. Bukan saya yang menyobek, tapi tadi waktu dibuka sudah begini. Saya takut kalau diteruskan malah copot."),
    pu("Terima kasih sudah bilang, bukan disembunyikan. Buku yang sering dibaca memang begitu. Sini, kita lihat jilidnya. Ini masih bisa diselamatkan kalau ditangani sekarang."),
    m("Sayang kalau dibuang. Ceritanya seru, gambar bianglalanya bagus. Teman-teman juga sering pinjam yang ini, kan?"),
    pu("Betul, ini salah satu yang paling laris. Ibu akan perbaiki pakai selotip khusus dan lem kertas. Kamu mau bantu memegang halamannya supaya lurus?"),
    C("Mikayla membantu dengan cara apa?",[
      O("Memegang halaman lurus tanpa bergerak","sehat",{fokus:4,mental:2},[
        n("Ia menahan napas sebentar, seperti sedang menjaga pose tari. Selotip menempel rapi, dan halaman itu kembali menjadi bagian dari cerita, bukan lembaran lepas.")]),
      O("Mencatat buku rusak di daftar perbaikan","sehat",{fokus:3,kelompok:2},[
        n("Tulisannya masuk buku catatan perpustakaan dengan tanggal hari ini. Rasanya resmi, seperti ia baru saja ikut menjaga sesuatu yang dipakai banyak orang.")])
    ])
  ]),

  I("b10-buku-sobek-2","Rak Perbaikan","perpustakaan","pustakawan",["sd"],20,{quest:{id:"b-buku-cerita",tahap:2,judul:"Merawat Buku Cerita Favorit",total:3}},[
    n("Di belakang meja pustakawan ada rak kecil yang jarang diperhatikan anak-anak. Isinya buku-buku menunggu giliran diperbaiki: sampul terlipat, label hilang, halaman yang ditandai kertas kecil."),
    pu("Kamu datang lagi. Buku pasar malam kemarin sudah kering lemnya. Mau lihat teman-temannya di rak perbaikan? Jangan kaget, antreannya panjang."),
    m("Banyak juga ya, Bu. Yang ini labelnya hilang, yang itu sampulnya kayak habis kehujanan. Anak-anak pinjamnya kasar-kasar amat."),
    pu("Tidak selalu kasar. Kadang tasnya penuh, kadang adiknya ikut membaca. Tugas kita bukan marah, tapi membuat buku siap dibaca lagi. Kamu boleh bantu yang ringan-ringan."),
    n("Mikayla melihat tumpukan label kosong dan stempel perpustakaan. Ada pekerjaan yang butuh ketelitian, ada yang butuh kesabaran. Keduanya terdengar seperti latihan yang ia kenal."),
    C("Pekerjaan apa yang Mikayla ambil?",[
      O("Menulis label rak yang hilang","sehat",{fokus:4,mood:2},[
        n("Hurufnya ia tulis pelan-pelan agar terbaca dari jauh. Tiga buku kembali punya alamat, dan pustakawan mengangguk puas melihat kerapihannya.")]),
      O("Merapikan halaman yang terlipat","sehat",{mental:3,fokus:2},[
        n("Lipatan dibuka satu per satu, ditekan lembut dengan telapak tangan. Bekasnya masih ada, tetapi buku-buku itu tidak lagi terlihat seperti habis bertengkar.")])
    ])
  ]),

  I("b11-buku-sobek-3","Buku Itu Kembali ke Rak","perpustakaan","pustakawan",["sd"],15,{quest:{id:"b-buku-cerita",tahap:3,judul:"Merawat Buku Cerita Favorit",total:3},item:{id:"pembatas-buku-bintang",nama:"Pembatas buku bintang"}},[
    n("Buku pasar malam berdiri di meja pustakawan dengan sampul yang sudah dilapisi plastik bening. Warnanya terlihat lebih cerah, seperti baru mandi. Halaman tengahnya kini menempel kuat."),
    pu("Sudah siap dipinjam lagi. Karena kamu yang melapor dan ikut membantu, kamu boleh jadi yang pertama meminjam setelah diperbaiki. Ini pembatas buku bintang, biar halamannya tidak dilipat."),
    m("Beneran buat saya, Bu? Makasih. Saya memang belum selesai baca, kemarin berhenti pas bagian hujan di pasar malam. Penasaran banget."),
    pu("Baca sampai selesai, lalu kembalikan tepat waktu. Buku yang dirawat bersama biasanya umurnya panjang. Kamu sudah membuktikan itu minggu ini."),
    n("Mikayla menyelipkan pembatas bintang di halaman tempat ia berhenti. Benda kecil, tetapi rasanya seperti medali untuk pekerjaan yang tidak dilihat banyak orang."),
    C("Sebelum pulang, Mikayla melakukan apa?",[
      O("Membaca dua halaman di pojok baca","sehat",{mood:4,fokus:2},[
        n("Hujan di dalam cerita turun, lampu pasar malam dipadamkan satu-satu. Mikayla menutup buku tepat di bagian yang membuat penasaran, menyimpan sisanya untuk di rumah.")]),
      O("Mengembalikan buku lain yang sudah selesai","sehat",{mental:3,mood:2},[
        n("Ia memastikan tidak ada kertas tugas terselip di dalamnya. Perpustakaan terasa seperti tempat yang rapi karena semua orang ikut sedikit-sedikit.")])
    ])
  ]),

  I("b12-hujan-halte-sd","Hujan di Halte Depan Sekolah","halte","teman-sd",["sd"],20,{cuaca:["hujan"],waktu:["siang","sore"]},[
    n("Hujan turun tiba-tiba, jenis hujan Jakarta yang tidak memberi aba-aba. Anak-anak berdesakan di halte depan sekolah, tas dipeluk di dada, sepatu mulai basah di ujungnya."),
    sd("Kay, payungmu mana? Tadi pagi kan cerah banget, aku juga tidak bawa. Mamaku pasti bilang, tuh kan, sudah diingatkan."),
    m("Payungku ada, tapi kecil. Kalau kita berdua, yang satu pasti kehujanan separuh. Mending tunggu sebentar, hujan segede ini biasanya tidak lama."),
    sd("Biasanya. Tapi kalau lama, kita jadi penghuni halte. Aku sudah lapar, bekalku habis dari istirahat pertama."),
    n("Air mengalir di tepi jalan membawa daun dan bungkus permen. Mikayla menatap jam di pos satpam, menghitung apakah menunggu masih masuk akal atau harus menelepon ibu."),
    C("Hujan belum reda. Mikayla memilih apa?",[
      O("Menunggu sambil berbagi biskuit cadangan","sehat",{kelompok:3,kenyang:2,mood:3},[
        n("Biskuit dari saku tas dibagi dua sama rata. Menunggu sambil mengunyah terasa jauh lebih pendek daripada menunggu sambil mengeluh.")]),
      O("Minta izin satpam menelepon ibu","sehat",{ibu:3,mental:2},[
        ibu("Tunggu di tempat yang kering, jangan nekat lari. Ibu jemput, sekalian temanmu kalau searah. Sepatu basah itu tidak sepadan dengan demam."),
        n("Mikayla mengangguk meski ibu tidak melihat. Ada lega tersendiri ketika orang dewasa mengambil alih keputusan.")])
    ])
  ]),

  I("b13-gerimis-pagi","Gerimis Sebelum Bel","sd",null,["sd"],10,{cuaca:["gerimis"],waktu:["pagi"]},[
    n("Gerimis pagi membuat halaman sekolah berkilau seperti baru dipel. Anak-anak berjalan hati-hati di ubin licin, sebagian memeluk tas, sebagian justru sengaja menginjak genangan kecil dengan sepatu yang sudah terlanjur basah."),
    n("Mikayla berhenti di bawah atap koridor dan memeriksa isi tasnya. Buku PR aman di dalam map plastik, bekal tidak miring, kaus kaki cadangan yang ibu selipkan ternyata berguna juga suatu hari nanti."),
    m("Ibu selalu benar soal kaus kaki cadangan. Menyebalkan, tapi benar."),
    n("Ia mengatakannya pelan sambil tersenyum sendiri. Bau tanah basah bercampur bau kantin yang mulai memasak. Bel belum berbunyi, dan untuk sekali ini Mikayla tidak terburu-buru ke mana-mana."),
    n("Di lapangan, bendera basah menggantung lemas di tiangnya. Guru piket lewat membawa payung besar dan mengingatkan anak-anak agar tidak berlari di koridor. Pagi berjalan pelan, dan Mikayla membiarkannya begitu."),
    n("Ia duduk di bangku koridor, membuka buku cerita sebentar. Dua halaman sebelum bel rasanya seperti mencuri waktu yang memang miliknya.")
  ]),

  I("b14-salah-kelas","Salah Masuk Kelas","sd","guru",["sd"],10,{waktu:["pagi"],sekali:true},[
    n("Mikayla masuk kelas sambil membaca jadwal di tangan, duduk di bangku yang ia kira bangkunya, lalu sadar semua wajah di ruangan itu lebih besar darinya. Ini kelas kakak kelas. Perutnya langsung terasa kosong."),
    g("Nak, kamu mencari siapa? Kelas ini sedang mau ulangan. Wajahmu seperti baru sadar sesuatu yang penting."),
    m("Maaf, Bu, saya salah kelas. Pintunya mirip, saya tadi sambil lihat jadwal. Saya keluar sekarang, maaf mengganggu."),
    g("Tidak apa-apa, semua orang pernah. Kelasmu dua pintu dari sini, yang ada hiasan bintang di jendelanya. Jalan pelan saja, tidak usah lari karena malu."),
    n("Beberapa kakak kelas tersenyum, bukan menertawakan. Mikayla keluar dengan pipi hangat, lalu menemukan hiasan bintang itu memang terlihat jelas kalau ia mengangkat kepala."),
    C("Sesampainya di kelas sendiri, Mikayla bagaimana?",[
      O("Menceritakannya sambil tertawa","sehat",{mood:3,kelompok:2,mental:2},[
        n("Teman-temannya tertawa dan dua orang mengaku pernah melakukan hal yang sama. Rasa malu yang diceritakan ternyata menyusut jadi cerita lucu biasa.")]),
      O("Duduk dulu dan menenangkan diri","sehat",{mental:3,fokus:2},[
        n("Ia menarik napas, mengeluarkan buku pelajaran pertama, dan membiarkan pipinya dingin sendiri. Hari belum rusak hanya karena dua pintu yang mirip.")])
    ])
  ]),

  I("b15-teman-menangis","Teman yang Diam di Tangga","sd","teman-sd",["sd"],15,{},[
    n("Di tangga menuju lantai dua, teman Mikayla duduk sendirian memeluk tas. Matanya merah, tetapi ia cepat-cepat mengusap wajah ketika mendengar langkah kaki, seolah menangis adalah sesuatu yang harus disembunyikan."),
    m("Kamu kenapa? Kalau tidak mau cerita juga tidak apa-apa. Aku duduk di sini saja sebentar, boleh? Tangganya cukup lebar kok."),
    sd("Nilai ulanganku jelek. Padahal aku sudah belajar. Aku takut dimarahi di rumah. Kamu jangan bilang siapa-siapa ya, Kay."),
    m("Tidak akan. Tapi nilai jelek satu kali itu bukan berarti kamu bodoh. Aku juga pernah. Rasanya memang tidak enak, apalagi kalau sudah belajar beneran."),
    n("Mereka diam sebentar, mendengarkan suara anak-anak di lapangan. Kadang menemani tidak butuh kalimat pintar; cukup tidak pergi ketika orang lain sedang tidak baik-baik saja."),
    C("Mikayla menawarkan apa?",[
      O("Belajar bareng sebelum ulangan berikutnya","sehat",{kelompok:3,mental:2,fokus:2},[
        sd("Mau. Tapi jangan yang susah-susah dulu ya. Aku mau paham yang dasar dulu, biar tidak panik lagi di tengah ulangan."),
        n("Janji kecil itu membuat tangga terasa tidak sesepi tadi. Mereka turun bersama ketika bel berbunyi.")]),
      O("Menemani ke guru untuk bertanya","sehat",{mental:3,kelompok:2},[
        n("Guru mendengarkan tanpa memarahi dan menunjukkan bagian yang perlu diulang. Teman Mikayla keluar ruangan dengan mata kering dan rencana yang jelas.")])
    ])
  ]),

  I("b16-poster-kelas","Poster yang Miring","kelas-sd","guru",["sd"],15,{},[
    n("Poster jadwal pelajaran di dinding kelas miring ke kanan sejak minggu lalu. Setiap hari Mikayla melihatnya dan berpikir seseorang pasti akan membetulkannya. Hari ini ia sadar, seseorang itu mungkin dirinya."),
    m("Bu, posternya boleh saya luruskan? Selotipnya yang sebelah sudah lepas. Saya tidak sampai kalau tidak naik kursi, tapi saya minta izin dulu."),
    g("Terima kasih sudah minta izin. Jangan naik kursi sendiri. Ibu ambilkan tangga kecil, kamu yang pegang posternya, Ibu yang menempel. Kerja sama."),
    m("Siap. Saya pegang yang bawah ya, Bu. Eh, ini lurusnya segini atau segini? Mata saya bilang segini, tapi dindingnya yang miring jangan-jangan."),
    g("Dindingnya lurus, posternya yang drama. Sedikit lagi ke kiri. Nah, tahan di situ. Kamu punya mata yang teliti, Mikayla, itu berguna di banyak tempat."),
    C("Poster sudah lurus. Mikayla merasakan apa?",[
      O("Puas melihat dinding yang rapi","sehat",{mood:3,fokus:2},[
        n("Hal sekecil poster lurus ternyata bisa membuat kelas terasa lebih terurus. Mikayla kembali ke bangku dengan senyum yang ia simpan sendiri.")]),
      O("Memeriksa hiasan kelas lain sekalian","sehat",{fokus:3,mental:2},[
        n("Satu hiasan bintang juga hampir lepas. Ia melaporkannya sebelum jatuh, dan guru menyebutnya patroli dinding hari ini.")])
    ])
  ]),

  I("b17-janji-buku","Janji Mengembalikan Atlas","perpustakaan","pustakawan",["sd"],10,{janji:{id:"b-janji-atlas",teks:"Mengembalikan atlas perpustakaan tepat waktu",hariLagi:3}},[
    n("Atlas besar itu beratnya seperti bantal berisi batu. Mikayla memeluknya dengan dua tangan sementara pustakawan mencatat namanya di kartu pinjam dengan tulisan yang sangat rapi."),
    pu("Atlas ini hanya boleh tiga hari, karena banyak yang antre untuk tugas peta. Kamu sanggup mengembalikan tepat waktu? Jangan sampai temanmu menunggu."),
    m("Sanggup, Bu. Saya tulis di buku tugas saya sekarang juga. Kalau cuma diingat-ingat, saya suka lupa pas lagi banyak latihan."),
    pu("Itu cara yang benar. Janji yang ditulis lebih kuat daripada janji yang diucapkan sambil lalu. Hati-hati membawanya, jangan sampai kehujanan."),
    n("Mikayla memasukkan atlas ke tas dengan posisi tegak, di antara buku pelajaran dan map. Ia membayangkan peta-peta di dalamnya: sungai biru, gunung cokelat, dan kota-kota yang belum pernah ia kunjungi."),
    C("Di rumah nanti, Mikayla mulai dari mana?",[
      O("Mengerjakan tugas peta malam ini juga","sehat",{fokus:4,mental:2},[
        n("Tugas selesai sebelum atlas sempat menjadi beban pikiran. Sisa dua hari bisa dipakai membaca peta yang tidak ditugaskan siapa pun.")]),
      O("Membuka peta Jakarta dulu karena penasaran","sehat",{mood:3,fokus:2},[
        n("Ia mencari daerah rumahnya dan sekolahnya, lalu Ancol di tepi laut. Kota yang ia kenal ternyata jauh lebih besar dari rute hariannya.")])
    ])
  ]),

  I("b18-peta-buta","Peta Buta dan Ibu Kota","kelas-sd","teman-sd",["sd"],20,{},[
    n("Latihan peta buta membuat kelas gaduh dengan cara yang sopan. Semua orang menebak nama provinsi sambil menunjuk-nunjuk kertas, dan separuh tebakan terdengar sangat yakin padahal salah."),
    sd("Kay, yang ini apa? Bentuknya kayak sepatu. Aku dari tadi bilang ini, tapi kata yang lain bukan. Kamu kan baru pinjam atlas."),
    m("Aku juga tidak hafal semua. Tapi kalau lihat tetangganya, harusnya ini di sebelah sini. Coba kita urutkan dari yang kita tahu pasti dulu."),
    sd("Cara kamu kayak menyusun formasi tari ya. Yang pasti dulu, baru yang ragu. Oke, yang ini aku yakin, ini juga. Berarti yang kayak sepatu itu..."),
    n("Pelan-pelan peta itu terisi. Bukan karena mereka tiba-tiba hafal, tetapi karena tebakan yang liar diganti urutan yang masuk akal. Guru lewat dan mengangguk melihat coretan mereka."),
    C("Tersisa dua provinsi yang ragu. Mereka bagaimana?",[
      O("Bertanya ke guru sebelum menebak","sehat",{fokus:3,mental:2},[
        g("Bagus, kalian bertanya setelah berusaha. Lihat garis pantainya, itu petunjuknya. Sekarang coba lagi, Ibu yakin kalian bisa."),
        n("Petunjuk kecil itu cukup. Peta selesai tanpa satu pun jawaban asal bunyi.")]),
      O("Mengecek atlas di perpustakaan saat istirahat","sehat",{fokus:4,kelompok:2},[
        n("Mereka berlari kecil ke perpustakaan dan kembali dengan jawaban plus fakta tambahan yang tidak ditanyakan. Rasa penasaran memang suka berbonus.")])
    ])
  ]),

  I("b19-bola-lapangan","Bola yang Menggelinding ke Kaki","sd","teman-sd",["sd"],10,{waktu:["siang"]},[
    n("Bola plastik menggelinding keluar dari permainan di lapangan dan berhenti tepat di kaki Mikayla. Anak-anak yang bermain menoleh bersamaan, menunggu bola itu kembali dengan cara apa pun."),
    sd("Kay, tendang ke sini! Pelan saja, jangan sampai ke atap lagi kayak kemarin. Kemarin bolanya nyangkut sampai satpam yang ambil."),
    m("Aku penari, bukan pemain bola. Kakiku biasa buat langkah, bukan buat nendang. Tapi coba ya, pelan-pelan."),
    n("Ia menendang dengan sisi kaki, hati-hati seperti menyentuh sesuatu yang mudah pecah. Bola menggelinding lurus, tidak kencang, dan sampai tepat ke tengah permainan. Beberapa anak bersorak berlebihan."),
    sd("Tuh kan bisa! Ikut main tidak? Kurang satu orang nih. Tidak usah lari kencang, jaga yang di sini saja."),
    C("Istirahat masih ada waktu. Mikayla ikut?",[
      O("Ikut sebentar, jaga area yang ringan","sehat",{fisik:2,mood:4,kelompok:3,stamina:-3},[
        n("Ia berlari kecil, tertawa lebih banyak daripada menyentuh bola. Badan yang bergerak untuk bersenang-senang rasanya berbeda dari badan yang berlatih.")]),
      O("Menonton sambil makan bekal","sehat",{kenyang:4,mood:2},[
        n("Dari pinggir lapangan permainan terlihat seperti tarian tanpa musik. Mikayla mengunyah pelan, sesekali bertepuk tangan untuk siapa pun yang berhasil.")])
    ])
  ]),

  I("b20-cedera-sekolah","Duduk di Pinggir Lapangan","sd","guru",["sd"],15,{syarat:{cedera:true}},[
    n("Pelajaran olahraga berjalan tanpa Mikayla hari ini. Ia duduk di bangku pinggir lapangan dengan botol minum di pangkuan, menonton teman-temannya pemanasan. Ada rasa tertinggal yang sulit dijelaskan ke siapa pun."),
    g("Kamu tidak apa-apa duduk di sini? Ibu tahu rasanya tidak enak menonton saja. Tapi badan yang sedang pulih memang butuh waktu, bukan dipaksa."),
    m("Saya tahu, Bu. Cuma kadang saya mikir, kalau saya berhenti lama, nanti ketinggalan semuanya. Di sekolah, di sanggar, semuanya."),
    g("Ketinggalan sebentar itu bukan hilang selamanya. Kamu masih bisa bantu Ibu mencatat giliran, atau pegang stopwatch. Ikut serta itu banyak bentuknya."),
    n("Mikayla menatap stopwatch di tangan guru. Benda kecil itu tiba-tiba terasa seperti undangan, bukan hadiah hiburan. Ia mengangguk dan menggeser duduknya lebih dekat."),
    C("Mikayla mengambil peran apa hari ini?",[
      O("Memegang stopwatch dan mencatat giliran","sehat",{fokus:3,mental:3,kelompok:2},[
        n("Ia menyebut nama dengan jelas dan mencatat waktu tanpa salah. Teman-temannya berterima kasih, dan bangku pinggir lapangan tidak lagi terasa seperti hukuman.")]),
      O("Menjaga botol minum dan tas teman","sehat",{mental:2,kelompok:3},[
        n("Hal sederhana, tetapi tidak ada botol yang tertukar hari ini. Mikayla belajar bahwa berguna tidak selalu berarti bergerak paling banyak.")])
    ])
  ]),

  I("b21-tangga-cedera","Tangga yang Terasa Lebih Tinggi","sd","teman-sd",["sd"],10,{syarat:{cedera:true}},[
    n("Tangga sekolah yang biasanya biasa saja hari ini terasa lebih tinggi. Mikayla berhenti di bawah, mengatur tasnya, dan membiarkan anak-anak lain lewat duluan supaya ia tidak terburu-buru."),
    sd("Kay, tasmu sini aku bawakan sampai atas. Jangan bilang tidak usah, aku lihat kamu dari tadi nunggu tangga sepi."),
    m("Aku bisa sendiri sebenarnya. Pelan-pelan saja. Tapi... ya sudah, tolong yang ini saja. Buku-bukunya berat banget hari ini."),
    sd("Nah gitu dong. Minta tolong itu tidak bikin kamu jadi lemah. Nanti kalau aku yang kenapa-kenapa, gantian kamu yang bawakan tasku."),
    n("Mereka naik pelan-pelan, selangkah demi selangkah, sambil membicarakan PR dan menu kantin. Tangga yang sama, tetapi ditemani rasanya jauh lebih pendek."),
    C("Sampai di atas, Mikayla berkata apa?",[
      O("Berterima kasih tanpa merasa malu","sehat",{mental:3,kelompok:3},[
        n("Terima kasih yang sederhana ternyata cukup. Temannya mengembalikan tas dan langsung berlari ke kelas, seolah menolong adalah hal paling biasa di dunia.")]),
      O("Berjanji mentraktir es teh nanti","sehat",{kelompok:3,mood:3},[
        sd("Dicatat ya, es teh. Tapi nanti saja kalau kamu sudah enakan. Aku tidak mau ditraktir orang yang jalannya masih pelan-pelan."),
        n("Mikayla tertawa. Janji es teh itu ringan, dan justru karena itu terasa hangat.")])
    ])
  ]),

  I("b22-salah-paham-pensil","Pensil yang Dikira Hilang","kelas-sd","teman-sd",["sd"],15,{},[
    n("Pensil bintang Mikayla tidak ada di kotak pensil. Ia ingat jelas meminjamkannya beberapa hari lalu, dan sekarang temannya duduk dua bangku dari sana, tertawa seperti tidak terjadi apa-apa."),
    m("Eh, pensil bintangku yang kemarin kamu pinjam, sudah dikembalikan belum ya? Di kotakku tidak ada. Aku cari-cari dari tadi."),
    sd("Sudah kok, kemarin aku taruh di meja kamu pas kamu ke toilet. Masa kamu lupa? Aku tidak mungkin simpan pensil orang, Kay."),
    n("Suasana jadi canggung sebentar. Mikayla merasakan tuduhannya tadi terdengar lebih tajam dari maksudnya. Ia membuka tas dan memeriksa saku depan, saku samping, lalu map tugasnya."),
    m("Ketemu. Di map tugas. Maaf ya, aku tadi ngomongnya kayak nuduh. Aku yang lupa naruh, bukan kamu yang tidak mengembalikan."),
    C("Temannya masih diam. Mikayla melanjutkan bagaimana?",[
      O("Minta maaf sekali lagi dengan jelas","sehat",{mental:3,kelompok:3},[
        sd("Ya sudah, tidak apa-apa. Lain kali cari dulu yang bener sebelum nanya dengan nada begitu. Aku juga tadi agak sewot, maaf."),
        n("Dua maaf bertemu di tengah. Bangku-bangku itu kembali terasa seperti kelas biasa, bukan medan perang kecil.")]),
      O("Mengajak jajan bareng saat istirahat","sehat",{kelompok:2,mood:3},[
        n("Es teh dan gorengan tidak menyelesaikan semua hal, tetapi duduk berdua setelah salah paham adalah tanda bahwa pertemanan mereka lebih besar dari sebatang pensil.")])
    ])
  ]),

  I("b23-kelompok-tugas-1","Kelompok Tugas yang Ricuh","kelas-sd","guru",["sd"],20,{quest:{id:"b-kliping",tahap:1,judul:"Kliping Kelompok",total:3}},[
    n("Tugas kliping kelompok diumumkan, dan kelas langsung ricuh oleh suara anak-anak memilih teman. Mikayla mendapatkan kelompok berisi anak yang rajin, anak yang lucu, dan anak yang biasanya hilang saat dibutuhkan."),
    g("Klipingnya tentang lingkungan sekitar sekolah. Bagi tugasnya yang adil, jangan satu orang mengerjakan semua. Ibu akan tanya siapa mengerjakan apa."),
    m("Kita bagi sekarang saja ya. Aku bisa cari gambar dan tulis keterangan. Siapa yang mau wawancara penjaga sekolah? Siapa yang bikin sampul?"),
    sd("Aku sampul, gambarku bagus. Tapi jangan suruh aku nulis panjang-panjang, tulisanku kayak cakar ayam kalau buru-buru."),
    n("Pembagian tugas ditulis di kertas dan ditempel di buku Mikayla. Belum ada yang dikerjakan, tetapi semua orang tahu bagiannya. Itu awal yang lebih baik dari biasanya."),
    C("Mikayla memastikan pembagiannya dengan cara apa?",[
      O("Membacakan ulang tugas tiap orang","sehat",{fokus:3,kelompok:3},[
        n("Satu anak ternyata salah dengar bagiannya. Kesalahan itu ketahuan sekarang, bukan malam sebelum dikumpulkan. Mikayla merasa seperti ketua kecil yang berhasil.")]),
      O("Menentukan hari kumpul berikutnya","sehat",{mental:2,fokus:3,kelompok:2},[
        n("Hari dan jam disepakati sebelum semua bubar. Tugas kelompok yang punya jadwal terasa setengah selesai, meski kertasnya masih kosong.")])
    ])
  ]),

  I("b24-kelompok-tugas-2","Yang Belum Mengerjakan","perpustakaan","teman-sd",["sd"],20,{quest:{id:"b-kliping",tahap:2,judul:"Kliping Kelompok",total:3}},[
    n("Di perpustakaan, kliping kelompok hampir jadi kecuali satu halaman kosong yang mencolok. Bagian wawancara belum ada. Pemilik tugasnya duduk menunduk, memainkan ujung kertas."),
    sd("Aku malu mau wawancara penjaga sekolah sendirian. Kemarin aku sudah sampai posnya, terus balik lagi. Maaf, aku tidak bilang-bilang."),
    m("Kenapa tidak bilang dari kemarin? Kita bisa temani. Aku juga deg-degan kalau harus tanya orang dewasa sendirian, itu wajar kok."),
    sd("Aku takut kalian marah. Ternyata lebih takut lagi lihat halaman kosong ini. Kalau ditemani, aku berani. Pertanyaannya sudah aku tulis semua."),
    n("Mikayla membaca daftar pertanyaan itu. Rapi dan masuk akal. Yang kurang bukan kemampuan, hanya keberanian untuk langkah pertama, dan itu bisa dipinjamkan dari teman."),
    C("Mereka menyelesaikan wawancara bagaimana?",[
      O("Pergi berdua, temannya yang bertanya","sehat",{kelompok:4,mental:2},[
        n("Penjaga sekolah menjawab dengan ramah dan bercerita lebih banyak dari yang ditanyakan. Halaman kosong itu akhirnya jadi halaman paling menarik di kliping.")]),
      O("Latihan bertanya dulu di perpustakaan","sehat",{fokus:3,kelompok:3},[
        n("Mikayla berpura-pura jadi penjaga sekolah dengan suara diberat-beratkan. Setelah dua kali latihan dan banyak tawa, wawancara sungguhan terasa mudah.")])
    ])
  ]),

  I("b25-kelompok-tugas-3","Kliping yang Dikumpulkan","kelas-sd","guru",["sd"],15,{quest:{id:"b-kliping",tahap:3,judul:"Kliping Kelompok",total:3},sekali:true},[
    n("Kliping kelompok Mikayla sampulnya bergambar pohon besar di halaman sekolah. Lemnya sedikit berlebih di satu sudut, tetapi semua halaman terisi dan tidak ada nama yang tertinggal di daftar anggota."),
    g("Ibu suka halaman wawancaranya. Siapa yang mengerjakan ini? Ceritanya hidup, tidak seperti menyalin dari buku."),
    sd("Saya, Bu, ditemani Mikayla. Awalnya saya malu, ternyata Bapak penjaga sekolah baik banget. Beliau cerita pohon itu ditanam sebelum kami lahir."),
    m("Sampulnya dia yang gambar, keterangan gambar saya, yang lain cari bahan. Kami bagi-bagi beneran, Bu, tidak ada yang kerja sendirian."),
    g("Itu yang Ibu mau dengar. Nilai itu penting, tapi cara kalian bekerja sama juga Ibu catat. Kliping ini akan dipajang di belakang kelas minggu ini."),
    C("Kliping mereka dipajang. Mikayla merasakan apa?",[
      O("Bangga pada kelompoknya, bukan dirinya saja","sehat",{kelompok:4,mood:3,mental:2},[
        n("Ia melihat teman-temannya menunjuk bagian masing-masing ke anak lain. Kebanggaan yang dibagi ternyata tidak berkurang, malah bertambah.")]),
      O("Mencatat cara bagi tugas untuk lain kali","sehat",{fokus:3,mental:3},[
        n("Di buku catatannya ia menulis: bagi tugas jelas, tanya yang diam, temani yang takut. Pelajaran itu terasa berguna jauh di luar kliping.")])
    ])
  ]),

  I("b26-ujian-pagi","Pagi Sebelum Ulangan","kelas-sd","teman-sd",["sd"],15,{waktu:["pagi"]},[
    n("Pagi ulangan selalu punya bunyi sendiri: halaman buku dibalik cepat, ada yang menghafal sambil berjalan, ada yang pura-pura santai padahal kakinya bergoyang terus di bawah meja."),
    sd("Kay, kamu sudah belajar? Aku belajar sampai malam, tapi sekarang rasanya semua hilang. Kepalaku kosong kayak papan yang baru dihapus."),
    m("Itu biasanya cuma panik. Coba sebut satu yang kamu ingat. Satu saja. Nanti yang lain ikut keluar, kayak hafalan gerakan."),
    sd("Yang ini aku ingat. Terus yang ini juga. Eh, ternyata aku ingat banyak. Kamu kenapa tenang banget sih?"),
    m("Aku juga deg-degan, cuma tidak kelihatan saja. Ibuku bilang, kalau sudah belajar, tugas kita tinggal bernapas dan baca soal pelan-pelan."),
    C("Bel hampir berbunyi. Mikayla melakukan apa?",[
      O("Menutup buku dan bernapas pelan","sehat",{mental:3,fokus:3,stres:-3},[
        n("Menghafal di menit terakhir hanya menambah panik. Mikayla menata pensil dan penghapus, lalu menunggu soal datang dengan kepala yang lebih jernih.")]),
      O("Mengulang satu halaman ringkasan saja","sehat",{fokus:4,stres:-1},[
        n("Ringkasan buatannya sendiri cukup. Ia tidak membuka bab baru, tidak mengejar yang belum dikuasai. Yang ada di kepalanya biarlah bekerja.")])
    ])
  ]),

  I("b27-botol-minum","Botol Minum yang Tertinggal","sd","guru",["sd"],10,{waktu:["sore"]},[
    n("Botol minum biru berdiri sendirian di bangku koridor, seperti penumpang yang ketinggalan kereta. Mikayla mengenalinya: itu milik anak kelas sebelah yang tadi buru-buru pulang karena dijemput."),
    m("Bu, ini botol minum teman saya ketinggalan. Saya titip di ruang guru boleh? Kalau saya bawa pulang, besok dia bingung nyari."),
    g("Boleh, taruh di meja piket dan tulis namanya di kertas kecil. Kamu tahu namanya? Tulis juga kelasnya supaya gampang dikembalikan."),
    m("Tahu, Bu. Dia yang kemarin bantu saya bawakan tas. Sekarang gantian saya yang bantu, meski cuma botol minum."),
    n("Kertas kecil ditempel dengan selotip. Hal sepele, tetapi Mikayla membayangkan wajah temannya besok pagi ketika botol itu ketemu. Kebaikan kecil punya jadwalnya sendiri."),
    C("Sebelum pulang, Mikayla memeriksa apa?",[
      O("Isi tasnya sendiri supaya tidak ada yang tertinggal","sehat",{fokus:3,mental:2},[
        n("Buku tugas ada, kotak bekal ada, botol minumnya sendiri ada. Ia pulang dengan tas yang lengkap dan hati yang ringan.")]),
      O("Bangku koridor lain, barangkali ada barang lain","sehat",{kelompok:2,fokus:2},[
        n("Hanya ada penghapus tanpa nama. Ia serahkan sekalian ke meja piket. Koridor sore itu bersih dari barang ketinggalan.")])
    ])
  ]),

  I("b28-perpustakaan-sepi","Pojok Baca yang Sepi","perpustakaan",null,["semua"],20,{},[
    n("Pojok baca di dekat jendela adalah tempat terbaik di perpustakaan, dan semua anak tahu itu. Hari ini entah kenapa kosong. Mikayla duduk cepat-cepat sebelum keberuntungan berubah pikiran."),
    n("Cahaya sore jatuh miring ke halaman buku. Di luar, suara lapangan terdengar jauh dan lembut, seperti dari dunia lain. Di dalam, hanya ada bunyi halaman dan pendingin ruangan yang berdengung pelan."),
    m("Sepuluh menit saja. Habis itu PR. Janji sama diri sendiri."),
    n("Ia membaca lebih dari sepuluh menit, tentu saja. Cerita yang bagus memang tidak menghormati janji kecil. Tetapi ketika akhirnya menutup buku, kepalanya terasa lebih segar, bukan lebih lelah."),
    n("Mikayla mengembalikan buku ke rak yang benar, bukan asal selip. Ia sudah belajar dari pustakawan bahwa buku yang salah rak sama saja dengan buku yang hilang."),
    n("Di pintu perpustakaan ia berhenti sebentar. Tempat ini tidak pernah menuntut apa-apa darinya, dan mungkin itu sebabnya ia selalu kembali.")
  ]),

  I("b29-rekomendasi-buku","Buku yang Direkomendasikan","perpustakaan","pustakawan",["semua"],15,{},[
    n("Mikayla berdiri di depan rak cerita cukup lama sampai pustakawan menghampirinya. Memilih buku baru ternyata lebih sulit daripada membaca ulang buku lama yang sudah jelas enak."),
    pu("Bingung pilih? Ceritakan buku terakhir yang kamu suka. Ibu carikan yang rasanya mirip, tapi ceritanya beda. Jangan yang itu-itu lagi."),
    m("Saya suka yang tokohnya anak biasa tapi berani. Tidak harus punya kekuatan super. Yang penting dia berusaha, terus teman-temannya bantu."),
    pu("Kalau begitu coba yang ini. Tentang anak yang menjaga perpustakaan keliling di kampungnya. Atau yang ini, tentang tim sepak bola anak perempuan. Dua-duanya bagus."),
    n("Dua sampul di tangan Mikayla. Satu bergambar gerobak buku, satu bergambar lapangan sore. Ia membaca halaman belakang keduanya dengan serius seperti juri."),
    C("Buku mana yang Mikayla bawa pulang?",[
      O("Perpustakaan keliling","sehat",{mood:3,fokus:3},[
        pu("Pilihan bagus. Nanti ceritakan ke Ibu bagian mana yang paling kamu suka. Ibu penasaran pendapatmu, bukan cuma cap kembalinya."),
        n("Mikayla mengangguk. Buku yang akan dibicarakan rasanya berbeda dari buku yang hanya dibaca sendirian.")]),
      O("Tim sepak bola anak perempuan","sehat",{mood:3,motivasi:3},[
        n("Ia bukan pemain bola, tetapi cerita tentang latihan dan tim selalu terasa dekat. Sampul lapangan sore itu masuk ke tasnya dengan mantap.")])
    ])
  ]),

  I("b30-halte-sore","Menunggu Jemputan","halte","chevyta",["sd"],15,{waktu:["sore"]},[
    n("Halte sore hari isinya anak-anak yang menunggu dan orang-orang yang baru pulang kerja. Mikayla duduk di ujung bangku, tas di pangkuan, memperhatikan kendaraan lewat satu per satu."),
    n("Ia hafal bunyi kendaraan ibunya dari jauh, atau setidaknya ia merasa hafal. Beberapa kali ia menoleh karena bunyi yang mirip, lalu kembali menatap jalan dengan sabar yang dibuat-buat."),
    ibu("Maaf lama, jalanan macet di depan pasar. Kamu sudah makan bekalmu? Wajahmu kayak orang yang menahan cerita dari tadi."),
    m("Ibu tahu saja. Tadi di sekolah ada kejadian lucu, terus PR-ku dapat pujian, terus aku mau cerita semuanya tapi urutannya sudah kacau."),
    ibu("Ceritakan yang paling lucu dulu, sisanya menyusul. Ibu punya waktu sepanjang jalan pulang, dan macetnya sepertinya mau membantu kita."),
    C("Di perjalanan pulang, Mikayla mulai dari mana?",[
      O("Kejadian lucu di kelas","sehat",{ibu:3,mood:4},[
        n("Chevyta tertawa di tengah kemacetan. Mikayla menyadari cerita yang disimpan seharian rasanya lebih enak ketika akhirnya ada yang mendengarkan.")]),
      O("Pujian untuk PR-nya","sehat",{ibu:3,motivasi:3},[
        ibu("Ibu bangga, bukan cuma karena nilainya. Kamu mengerjakan sendiri dan bertanya waktu bingung. Itu yang penting."),
        n("Pujian ibu berbeda dari pujian guru. Yang ini tinggal lebih lama.")])
    ])
  ]),

  I("b31-angkot","Uang Pas untuk Pulang","halte",null,["smp"],15,{waktu:["sore"]},[
    n("Di halte, Mikayla menyiapkan uang pas di genggaman sebelum kendaraan datang. Kebiasaan itu ia pelajari dari ibu: jangan membongkar tas di tengah keramaian, jangan membuat orang lain menunggu."),
    n("Sore di sekitar sekolahnya ramai dengan anak sekolah dari berbagai seragam. Ada yang tertawa keras, ada yang menatap ponsel, ada yang makan gorengan sambil berdiri. Mikayla merasa menjadi bagian dari kota yang besar."),
    m("Dulu aku diantar terus. Sekarang bisa pulang sendiri. Kecil sih, tapi rasanya gede."),
    n("Ia memeriksa rute sekali lagi di kepalanya, meski sudah hafal. Turun di tempat biasa, menyeberang di zebra cross, jalan di sisi yang terang. Aturan ibu berbaris rapi seperti formasi."),
    n("Kendaraannya datang. Mikayla naik dengan tertib, memilih tempat duduk dekat jendela, dan membiarkan kota lewat sambil ia mengistirahatkan kepala."),
    n("Pulang sendiri ternyata bukan soal berani-beranian. Ini soal dipercaya, dan menjaga kepercayaan itu dengan hal-hal kecil yang benar.")
  ]),

  I("b32-smp-pertama","Koridor yang Lebih Panjang","smp","teman-smp",["smp"],15,{waktu:["pagi"],sekali:true},[
    n("Koridor SMP terasa dua kali lebih panjang dari SD, dan semua orang terlihat tahu mau ke mana. Mikayla memegang jadwal kelas seperti peta harta karun, berusaha tidak terlihat bingung."),
    smp("Kamu kelas berapa? Wajahmu wajah orang yang lagi nyari ruangan. Tenang, minggu pertama semua orang begitu, termasuk aku."),
    m("Aku nyari laboratorium. Di jadwal tulisannya di lantai dua, tapi tangga yang mana? Di sini tangganya banyak banget."),
    smp("Yang dekat perpustakaan. Ayo, aku juga mau ke arah sana. Nanti aku tunjukkan sekalian kantin yang antreannya paling masuk akal."),
    n("Mereka berjalan melewati papan pengumuman, rak piala, dan anak-anak yang lebih besar. Mikayla mencatat penanda di kepalanya: perpustakaan, tangga, jendela besar, lalu laboratorium."),
    C("Sampai di tujuan, Mikayla bagaimana?",[
      O("Berterima kasih dan menanyakan nama kelasnya","sehat",{kelompok:3,mood:3},[
        n("Ternyata mereka sekelas di dua pelajaran. Sekolah besar itu tiba-tiba punya satu wajah yang dikenal, dan itu mengubah banyak hal.")]),
      O("Menggambar denah kecil di buku catatan","sehat",{fokus:4,mental:2},[
        n("Denah buatannya tidak bagus, tetapi berguna. Besok ia tidak akan berdiri bingung di koridor yang sama.")])
    ])
  ]),

  I("b33-loker","Loker yang Macet","smp","teman-smp",["smp"],10,{},[
    n("Pintu loker Mikayla tidak mau terbuka. Ia sudah memasukkan kunci, memutarnya, menariknya dengan sopan, lalu dengan kurang sopan. Buku pelajaran berikutnya ada di dalam, tentu saja."),
    smp("Loker baris ini memang suka macet kalau isinya penuh. Coba dorong dulu pintunya ke dalam, baru putar kuncinya. Trik dari kakak kelas."),
    m("Dorong dulu? Itu kebalikan dari yang aku lakukan dari tadi. Oke, coba. Kalau tetap tidak bisa, aku lapor ke guru piket."),
    n("Klik. Pintu terbuka seperti tidak pernah bermasalah. Di dalam, tas latihan dan buku-buku berdesakan dengan akrab. Mikayla menatap kekacauan kecil itu dengan rasa bersalah."),
    smp("Tuh kan. Loker itu kayak orang, kalau sesak napas dia ngambek. Rapikan sedikit, nanti dia baik lagi."),
    C("Mikayla merapikan lokernya bagaimana?",[
      O("Memisahkan buku sekolah dan perlengkapan tari","sehat",{fokus:3,mental:3},[
        n("Dua dunia Mikayla kini punya sisinya masing-masing di loker yang sama. Ia tersenyum melihatnya; memang begitu hidupnya berjalan.")]),
      O("Membawa pulang barang yang tidak perlu","sehat",{mental:2,fokus:3},[
        n("Tiga buku lama dan botol kosong keluar dari loker. Pintunya menutup dengan bunyi yang sehat, dan Mikayla berjanji tidak menumpuk lagi.")])
    ])
  ]),

  I("b34-pr-smp-bentrok","PR dan Jadwal Latihan","kelas-smp","guru",["smp"],20,{},[
    n("Tugas besar diumumkan dengan tenggat yang jatuh tepat di minggu paling sibuk Mikayla. Ia menatap kalender di buku catatannya, di mana latihan dan tenggat sekolah berdiri berdesakan."),
    m("Bu, boleh saya tanya soal tugasnya? Saya tidak minta dikurangi. Saya cuma mau pastikan bagian mana yang paling penting, karena minggu ini jadwal saya penuh."),
    g("Pertanyaan yang dewasa. Yang wajib itu isinya dan sumbernya. Hiasan itu bonus, jangan sampai kamu begadang demi pita dan glitter."),
    m("Syukurlah. Saya tadi sudah membayangkan menempel glitter jam dua belas malam. Berarti saya kerjakan isinya dulu, sedikit-sedikit tiap hari."),
    g("Itu cara yang benar. Tugas besar itu ditaklukkan dengan cicilan, bukan dengan panik semalam. Kalau ada yang bingung, tanya sebelum tenggat, jangan sesudahnya."),
    C("Mikayla menyusun rencananya bagaimana?",[
      O("Membagi tugas jadi bagian harian kecil","sehat",{fokus:4,mental:3,stres:-3},[
        n("Empat kotak kecil di kalender terasa jauh lebih ramah daripada satu tenggat besar. Mikayla pulang dengan rencana, bukan dengan kecemasan.")]),
      O("Mulai dari bagian tersulit malam ini","sehat",{fokus:3,motivasi:3},[
        n("Bagian tersulit ternyata tidak sesulit bayangannya setelah dimulai. Sisa tugas terasa seperti turunan setelah tanjakan.")])
    ])
  ]),

  I("b35-kerja-kelompok-smp-1","Presentasi Kelompok","kelas-smp","teman-smp",["smp"],20,{quest:{id:"b-presentasi",tahap:1,judul:"Presentasi Pertama di SMP",total:3}},[
    n("Kelompok presentasi Mikayla berisi empat orang dengan empat gaya bekerja yang berbeda. Ada yang cepat, ada yang teliti, ada yang penuh ide, dan ada yang diam tetapi gambarnya bagus."),
    smp("Kita harus presentasi minggu depan. Aku tidak mau jadi yang bicara, ya. Aku kalau di depan kelas langsung lupa bahasa Indonesia."),
    m("Kita bagi sesuai kekuatan saja. Kamu yang bikin slide, aku bisa buka dan tutup. Tapi semua harus paham isinya, jaga-jaga kalau ditanya guru."),
    smp("Setuju. Tapi jangan sampai ada yang kerja sendirian terus yang lain cuma numpang nama. Aku pernah jadi yang kerja sendirian, rasanya tidak enak."),
    n("Mereka menulis pembagian di papan kecil kelompok. Mikayla teringat kliping SD dulu dan tersenyum sendiri; pelajaran lama ternyata masih berlaku, hanya skalanya lebih besar."),
    C("Mikayla mengambil bagian apa?",[
      O("Membuka presentasi dan menyusun alur","sehat",{mental:3,fokus:3,kelompok:2},[
        n("Alur yang jelas membuat semua orang tahu tempatnya. Mikayla merasa seperti menyusun formasi, hanya kali ini yang bergerak adalah gagasan.")]),
      O("Mencari sumber dan memeriksa fakta","sehat",{fokus:4,mental:2},[
        n("Perpustakaan dan buku pelajaran jadi markasnya. Ia menolak menyalin mentah-mentah; sumber yang baik harus dipahami dulu.")])
    ])
  ]),

  I("b36-kerja-kelompok-smp-2","Slide yang Terlalu Ramai","perpustakaan","teman-smp",["smp"],20,{quest:{id:"b-presentasi",tahap:2,judul:"Presentasi Pertama di SMP",total:3}},[
    n("Slide kelompok mereka penuh sesak: tujuh warna, empat jenis huruf, dan teks sebanyak esai. Di layar laptop perpustakaan, semuanya berteriak minta diperhatikan sekaligus."),
    smp("Bagus kan? Meriah. Aku masukkan semua yang kita punya biar guru tahu kita kerja keras."),
    m("Kerja kerasnya kelihatan, tapi isinya malah susah dibaca. Kalau semua penting, akhirnya tidak ada yang penting. Kita kurangi yuk, bukan karena jelek, tapi biar jelas."),
    smp("Hmm. Aku capek-capek bikin, sih. Tapi iya juga, aku sendiri pusing bacanya. Kamu bantu pilih mana yang dibuang?"),
    n("Mereka memangkas bersama, bukan Mikayla sendiri yang menghapus kerja orang. Satu warna utama, teks seperlunya, gambar yang benar-benar menolong. Slide itu mulai bernapas."),
    C("Hasil akhirnya bagaimana menurut mereka?",[
      O("Lebih sederhana dan jauh lebih jelas","sehat",{kelompok:3,fokus:3,mood:2},[
        smp("Oke, aku akui ini lebih bagus. Lain kali aku tidak akan memasukkan seluruh isi kepala ke satu slide."),
        n("Kritik yang disampaikan baik-baik ternyata tidak merusak pertemanan. Mikayla mencatat itu dalam hati.")]),
      O("Tetap menyimpan versi meriah sebagai cadangan","sehat",{mental:2,kelompok:3},[
        n("Versi ramai disimpan dengan nama lucu. Kerja keras temannya tidak dibuang, hanya tidak ditampilkan. Bedanya penting bagi yang membuat.")])
    ])
  ]),

  I("b37-kerja-kelompok-smp-3","Hari Presentasi","kelas-smp","guru",["smp"],20,{quest:{id:"b-presentasi",tahap:3,judul:"Presentasi Pertama di SMP",total:3},sekali:true},[
    n("Hari presentasi, kelompok Mikayla menunggu giliran dengan cara masing-masing: ada yang membaca catatan, ada yang mengatur napas, ada yang memeriksa kabel untuk ketiga kalinya."),
    g("Kelompok berikutnya, silakan. Ingat, bicara ke teman-teman kalian, bukan ke layar. Layarnya sudah tahu isinya."),
    m("Selamat pagi. Kelompok kami akan menjelaskan dengan singkat, lalu kami siap kalau ada pertanyaan. Kami bagi tugas, jadi silakan tanya siapa saja."),
    n("Suaranya gemetar di kalimat pertama, lalu menemukan ritmenya. Bertahun-tahun tampil di depan orang ternyata menolong, meski kali ini tidak ada musik dan tidak ada selendang."),
    smp("Bagian saya yang ini. Eh, maaf, saya ulangi pelan-pelan. Jadi intinya begini, dan gambarnya bisa dilihat di sini."),
    C("Ada pertanyaan sulit dari guru. Kelompok mereka bagaimana?",[
      O("Mikayla menjawab bagian yang ia kuasai","sehat",{mental:3,fokus:3,motivasi:2},[
        n("Ia menjawab sejauh yang ia tahu dan mengakui bagian yang belum mereka teliti. Guru mengangguk; kejujuran ilmiah ternyata juga dinilai.")]),
      O("Memberi kesempatan teman yang meneliti","sehat",{kelompok:4,mental:2},[
        n("Teman yang pendiam itu menjawab dengan jelas dan panjang. Kelas terkejut, dan Mikayla bangga tidak mengambil panggung yang bukan miliknya.")])
    ])
  ]),

  I("b38-perpustakaan-smp","Rak yang Lebih Tinggi","perpustakaan","pustakawan",["smp"],15,{},[
    n("Perpustakaan SMP lebih besar dan lebih sunyi. Rak-raknya tinggi, baunya campuran kertas dan pendingin ruangan. Mikayla berdiri di depan katalog, merasa kecil dengan cara yang menyenangkan."),
    pu("Baru pertama kali ke sini? Kartu anggotanya sudah jadi? Ibu tunjukkan caranya mencari buku, biar kamu tidak muter-muter seperti anak baru pada umumnya."),
    m("Sudah, Bu, ini kartunya. Saya mau cari buku tentang tari tradisional kalau ada, sama novel yang tidak terlalu tebal buat permulaan."),
    pu("Tari ada di rak seni, lantai ini juga. Novel tipis banyak, tapi jangan remehkan yang tipis. Kadang yang tipis justru yang tinggal lama di kepala."),
    n("Mikayla mengikuti petunjuk nomor rak seperti mengikuti peta. Sistem yang awalnya terlihat rumit ternyata masuk akal setelah dijelaskan sekali dengan benar."),
    C("Mikayla pulang membawa apa?",[
      O("Buku tari tradisional dan satu novel","sehat",{fokus:3,mood:3,motivasi:2},[
        n("Dua buku, dua dunia. Ia sudah membayangkan membaca yang satu dengan pensil di tangan, yang lain dengan bantal di punggung.")]),
      O("Novel tipis yang direkomendasikan pustakawan","sehat",{mood:4,mental:2},[
        pu("Nanti kalau selesai, ceritakan pendapatmu. Ibu suka dengar pembaca baru menemukan buku pertamanya di sini."),
        n("Mikayla mengangguk. Perpustakaan baru itu mulai terasa seperti tempatnya juga.")])
    ])
  ]),

  I("b39-buku-tari","Membaca Tentang Tari Sendiri","perpustakaan",null,["smp"],20,{},[
    n("Buku tari tradisional itu tebal dan penuh foto lama. Mikayla membuka bab tentang Betawi dengan hati-hati, seperti membuka album keluarga yang bukan keluarganya tetapi terasa dekat."),
    n("Ada foto penari dengan selendang, ada penjelasan tentang musik pengiring, ada sejarah yang jauh lebih tua dari sanggar mana pun yang ia kenal. Gerakan yang ia hafal dengan badan ternyata punya cerita panjang."),
    m("Jadi gerakan ini bukan cuma gerakan. Ada maksudnya dari dulu. Kak Lia pernah bilang begitu, sekarang aku baru benar-benar paham."),
    n("Ia mencatat beberapa hal di buku kecilnya, bukan untuk tugas, hanya karena sayang kalau hilang. Pengetahuan yang dicari sendiri rasanya berbeda dari yang disuapkan."),
    n("Di halaman terakhir bab itu ada foto panggung sederhana dengan penonton duduk di tanah. Mikayla menatapnya lama. Tari ini hidup jauh sebelum ia lahir, dan akan hidup sesudahnya."),
    n("Ia menutup buku pelan-pelan. Menjadi bagian kecil dari sesuatu yang panjang ternyata tidak membuatnya merasa kecil. Justru sebaliknya.")
  ]),

  I("b40-kantin-smp","Meja Kantin yang Penuh","kantin","teman-smp",["smp"],15,{waktu:["siang"]},[
    n("Kantin SMP pada jam istirahat adalah ujian kesabaran dan strategi. Semua meja penuh, antrean panjang, dan waktu istirahat terasa menyusut setiap kali Mikayla melihat jam."),
    smp("Kay, sini! Kami geser-geser, masih muat satu orang kalau kamu tidak keberatan sempit. Tasmu taruh di bawah saja."),
    m("Makasih, aku sudah muter dua kali bawa nampan ini. Rasanya kayak lomba cari kursi, tapi hadiahnya cuma tempat makan."),
    smp("Di sini memang begitu. Besok-besok kalau kamu keluar kelas duluan, gantian kamu yang jaga meja buat kami. Sistemnya begitu, saling tolong."),
    n("Meja sempit itu penuh cerita kelas, keluhan PR, dan tukar-menukar lauk. Mikayla makan sambil mendengarkan, sesekali ikut tertawa. Diterima di meja orang ternyata hal besar di sekolah baru."),
    C("Mikayla membalas kebaikan itu bagaimana?",[
      O("Berjanji menjaga meja besok","sehat",{kelompok:3,mood:3},[
        n("Janji sederhana, tetapi di kantin yang penuh itu mata uang yang berharga. Teman-teman barunya mengangguk puas seperti baru membuat perjanjian penting.")]),
      O("Membagi kerupuk dari bekalnya","sehat",{kelompok:3,kenyang:2,mood:2},[
        n("Kerupuk ibu memang selalu lebih banyak dari kebutuhan satu orang. Mikayla curiga ibu memang sengaja, dan ia berterima kasih dalam hati.")])
    ])
  ]),

  I("b41-janji-meja","Menjaga Meja Kantin","kantin","teman-smp",["smp"],15,{waktu:["siang"],janji:{id:"b-janji-meja",teks:"Menjaga meja kantin untuk teman-teman",hariLagi:1}},[
    n("Kelas Mikayla selesai lebih cepat hari ini, dan ia langsung teringat janjinya. Ia berjalan cepat ke kantin, memilih meja dekat jendela, lalu menaruh tas dan botol minum sebagai tanda wilayah."),
    n("Menjaga meja ternyata pekerjaan yang menegangkan. Setiap anak yang lewat dengan nampan menatap kursi kosong itu dengan harapan, dan Mikayla harus tersenyum sambil menggeleng sopan."),
    m("Maaf, ini sudah ada orangnya. Mereka lagi antre. Sebentar lagi datang, kok."),
    smp("Kay! Kamu beneran jaga meja. Yang dekat jendela lagi. Kamu resmi jadi anggota tetap meja ini, tidak ada acara resmi tapi sah."),
    n("Mereka datang membawa nampan dan cerita. Mikayla merasa konyol karena bangga pada hal sekecil meja, tetapi janji yang ditepati memang selalu terasa besar dari dalam."),
    C("Makan siang itu Mikayla bagaimana?",[
      O("Mendengarkan cerita kelas mereka","sehat",{kelompok:3,mood:3,kenyang:3},[
        n("Ia belum kenal semua nama yang disebut, tetapi pelan-pelan peta pertemanan sekolah baru itu terisi. Makan siang adalah kelas yang tidak ada di jadwal.")]),
      O("Bercerita soal sanggar ketika ditanya","sehat",{kelompok:2,motivasi:3,mood:2},[
        smp("Kamu ketua kelompok tari? Pantes kamu rapi banget soal jadwal. Nanti kalau ada pentas sekolah, kamu harus ikut, ya."),
        n("Mikayla tersenyum malu. Dua dunianya bersentuhan sebentar, dan ternyata tidak apa-apa.")])
    ])
  ]),

  I("b42-salah-paham-chat","Pesan yang Salah Nada","kelas-smp","teman-smp",["smp"],15,{},[
    n("Pesan di grup kelompok itu pendek saja, tetapi nadanya terasa ketus. Teman Mikayla membaca ulang dengan wajah berubah, lalu suasana meja mereka jadi dingin tanpa ada yang berteriak."),
    smp("Dia marah sama aku? Aku kan cuma tanya tugasnya sudah sampai mana. Jawabnya kayak aku nagih utang saja."),
    m("Mungkin dia lagi capek atau buru-buru. Pesan teks itu tidak punya nada suara, jadi kita yang mengisi nadanya sendiri. Seringnya kita isi yang paling jelek."),
    smp("Iya juga. Tapi tetap tidak enak dibacanya. Aku mau balas ketus juga rasanya."),
    m("Jangan dulu. Tanya langsung saja nanti pas ketemu. Kalau memang ada masalah, lebih jelas. Kalau cuma salah nada, selesai dalam semenit."),
    C("Mereka memutuskan apa?",[
      O("Bertanya langsung saat istirahat","sehat",{mental:3,kelompok:3},[
        n("Ternyata yang mengirim pesan sedang di kendaraan dan mengetik seadanya. Salah paham itu runtuh begitu saja, diganti tawa karena drama yang tidak perlu.")]),
      O("Membalas dengan tenang dan jelas","sehat",{mental:2,fokus:3},[
        n("Balasan yang tenang membuat percakapan kembali normal. Mikayla belajar bahwa tidak semua api kecil perlu disiram bensin.")])
    ])
  ]),

  I("b43-guru-bk","Mampir ke Ruang Guru","smp","guru",["smp"],20,{},[
    n("Mikayla berdiri di depan ruang guru lebih lama dari yang perlu. Ia tidak berbuat salah, ia hanya mau bertanya soal izin kegiatan. Tetapi pintu ruang guru memang punya aura menegangkan di sekolah mana pun."),
    g("Masuk saja, Nak, jangan berdiri di pintu seperti patung. Ada perlu apa? Wajahmu seperti mau mengaku dosa besar."),
    m("Tidak, Bu, saya mau tanya prosedur izin kalau ada kegiatan di luar sekolah. Saya ikut sanggar tari, kadang ada penampilan. Saya mau tahu caranya yang benar dari awal."),
    g("Bagus, bertanya sebelum kejadian itu langka. Surat dari orang tua, disampaikan beberapa hari sebelumnya, tugas yang tertinggal tetap dikerjakan. Itu saja kuncinya."),
    n("Mikayla mencatat semuanya. Hal yang ia bayangkan rumit ternyata sederhana kalau ditanyakan langsung. Ia berterima kasih dan keluar dengan langkah jauh lebih ringan."),
    C("Sesudah itu Mikayla melakukan apa?",[
      O("Menyampaikan ke ibu malam ini","sehat",{ibu:3,mental:2,fokus:2},[
        ibu("Bagus kamu tanya sendiri. Ibu siapkan suratnya kalau perlu, kamu yang jaga tugasmu. Kita bagi tugas seperti biasa."),
        n("Kesepakatan kecil di rumah itu membuat jadwal padat terasa bisa dikelola.")]),
      O("Menyimpan catatan prosedur di map penting","sehat",{fokus:4,mental:2},[
        n("Map penting Mikayla bertambah satu halaman. Ia suka perasaan siap sebelum dibutuhkan.")])
    ])
  ]),

  I("b44-hujan-smp","Hujan Deras di Sekolah","halte","teman-smp",["smp"],20,{cuaca:["hujan"],waktu:["sore"]},[
    n("Hujan sore di sekitar sekolahnya turun seperti ditumpahkan. Halte penuh anak sekolah yang basah di ujung seragam, dan jalanan berubah jadi sungai kecil yang membawa apa saja."),
    smp("Payungku kebalik kena angin tadi. Sekarang bentuknya kayak mangkuk. Aku resmi menyerah sama cuaca hari ini."),
    m("Payungku masih selamat, tapi kecil. Kita tunggu saja dulu. Ibuku bilang hujan sederas ini tidak lama, yang lama itu macet sesudahnya."),
    smp("Ibumu bijak. Eh, kamu ada latihan hari ini? Kalau hujan begini sanggar tetap jalan?"),
    m("Tetap, tapi Kak Lia selalu bilang keselamatan dulu. Kalau memang tidak bisa lewat, kabari, jangan nekat. Aku sudah kirim pesan tadi."),
    C("Hujan mulai mengecil. Mereka bagaimana?",[
      O("Berbagi payung sampai tempat yang kering","sehat",{kelompok:3,mood:3},[
        n("Payung kecil untuk dua orang berarti dua bahu basah, tetapi mereka tertawa sepanjang jalan. Kadang tidak sempurna itu justru yang diingat.")]),
      O("Menunggu benar-benar reda sambil jajan hangat","sehat",{kenyang:3,mood:3,mental:2},[
        n("Gorengan hangat di halte yang basah rasanya dua kali lebih enak. Mereka pulang ketika langit akhirnya menyerah.")])
    ])
  ]),

  I("b45-payung-quest-1","Payung yang Tertinggal","smp","teman-smp",["smp"],10,{quest:{id:"b-payung",tahap:1,judul:"Payung Biru di Koridor",total:2}},[
    n("Payung biru bersandar di dinding koridor sejak pagi, tidak ada yang mengambil. Mikayla melewatinya tiga kali hari ini, dan pada kali ketiga ia berhenti."),
    smp("Itu payung siapa sih? Dari kemarin di situ. Kalau hujan lagi nanti, pemiliknya pasti nyari-nyari sambil basah."),
    m("Kita titip ke piket saja yuk. Tapi cek dulu ada namanya tidak. Kadang orang nulis nama di gagangnya."),
    n("Di gagang payung ada stiker kecil dengan inisial dan kelas. Bukan nama lengkap, tetapi cukup untuk memulai pencarian kecil yang masuk akal."),
    smp("Kelas sebelah itu. Besok kita tanyakan ke ketua kelasnya saja. Lebih cepat daripada pengumuman yang tidak didengar siapa-siapa."),
    C("Mikayla menyimpan payung itu di mana malam ini?",[
      O("Dititipkan ke guru piket dengan catatan","sehat",{mental:3,fokus:2},[
        n("Catatan kecil ditempel di gagangnya. Payung biru itu kini punya alamat sementara dan harapan pulang.")]),
      O("Dibawa ke kelas dan ditaruh di pojok aman","sehat",{kelompok:2,mental:2},[
        n("Ia memberi tahu teman-teman sekelas agar tidak ada yang mengklaim asal-asalan. Besok pencarian dilanjutkan.")])
    ])
  ]),

  I("b46-payung-quest-2","Pemilik Payung Biru","smp","teman-smp",["smp"],10,{quest:{id:"b-payung",tahap:2,judul:"Payung Biru di Koridor",total:2},sekali:true},[
    n("Ketua kelas sebelah mengenali inisial di gagang payung dalam dua detik. Pemiliknya datang dengan wajah lega yang berlebihan untuk sebuah payung, sampai Mikayla ikut tersenyum."),
    smp("Itu punyaku! Aku kira hilang di kendaraan. Ibuku sudah mau belikan yang baru sambil ngomel. Makasih banget ya, kalian nyariin segala."),
    m("Tidak nyari jauh-jauh kok, payungnya yang menunggu di koridor. Kami cuma baca stiker di gagangnya. Untung kamu nulis inisial."),
    smp("Itu ide ibuku. Ternyata berguna juga. Mulai sekarang semua barangku aku kasih nama, termasuk penghapus."),
    n("Mereka tertawa membayangkan penghapus berlabel. Mikayla berjalan kembali ke kelas dengan perasaan bahwa sekolah besar ini pelan-pelan jadi tempat di mana orang saling menjaga barang."),
    C("Mikayla meniru ide itu bagaimana?",[
      O("Memberi nama pada barang-barang pentingnya","sehat",{fokus:3,mental:2},[
        n("Botol minum, payung, dan map tugas kini punya label kecil. Pencegahan yang membosankan, tetapi ia tahu rasanya kehilangan barang.")]),
      O("Mengingatkan kelompok tarinya soal label","sehat",{kelompok:3,fokus:2},[
        n("Di sanggar, selendang dan perlengkapan sering tertukar. Ide dari koridor sekolah itu ternyata bisa pulang bersamanya ke dunia yang lain.")])
    ])
  ]),

  I("b47-mading-1","Papan Mading yang Kosong","smp","guru",["smp"],15,{quest:{id:"b-mading",tahap:1,judul:"Mading Bulan Ini",total:3}},[
    n("Papan mading di koridor masih memajang pengumuman bulan lalu. Kertasnya melengkung di sudut, dan tidak ada yang berhenti membacanya lagi. Guru berdiri di depannya sambil menghela napas."),
    g("Mading ini butuh napas baru. Kelas kalian kebagian bulan ini. Temanya bebas asal sopan dan berguna. Ada yang mau usul?"),
    m("Bagaimana kalau tentang kegiatan siswa di luar sekolah, Bu? Ada yang olahraga, musik, tari, robotik. Biar teman-teman tahu sekolah ini isinya macam-macam."),
    g("Ide bagus. Tapi ingat, mading itu dibaca sambil lewat. Judul besar, tulisan singkat, gambar yang jelas. Jangan tempel esai lima halaman."),
    n("Mikayla mencatat tema dan tenggatnya. Di kepalanya papan kosong itu mulai terisi: foto kegiatan, wawancara pendek, jadwal ekstrakurikuler, dan satu pojok untuk karya siswa."),
    C("Mikayla memulai dari mana?",[
      O("Mendata kegiatan teman-teman sekelas","sehat",{kelompok:3,fokus:3},[
        n("Ternyata kelasnya menyimpan pemain catur, pelukis, dan anak yang merawat kebun sekolah. Mikayla terkejut betapa sedikit yang ia tahu tentang orang-orang di sekitarnya.")]),
      O("Membuat sketsa tata letak papan","sehat",{fokus:4,mental:2},[
        n("Kotak-kotak di kertas menentukan mana yang besar dan mana yang kecil. Mading yang direncanakan tidak akan berakhir seperti tempelan asal.")])
    ])
  ]),

  I("b48-mading-2","Wawancara Singkat","perpustakaan","teman-smp",["smp"],20,{quest:{id:"b-mading",tahap:2,judul:"Mading Bulan Ini",total:3}},[
    n("Di perpustakaan, Mikayla mewawancarai teman yang merawat kebun sekolah. Anak itu pendiam di kelas, tetapi begitu bicara soal tanaman, kalimatnya mengalir tanpa henti."),
    smp("Orang kira kebun itu cuma siram-siram saja. Padahal tanahnya harus dicek, daun yang sakit dibuang, jadwal pupuknya dicatat. Kayak ngurus kelas kecil yang hijau."),
    m("Itu kalimat bagus buat mading. Aku tulis ya. Terus, apa yang paling kamu suka dari kebun sekolah?"),
    smp("Pagi hari sebelum ramai. Tanamannya diam, tapi hidup. Aku jadi tenang sebelum pelajaran. Eh, itu terlalu puitis tidak buat mading?"),
    m("Justru itu yang bikin orang berhenti membaca. Mading yang isinya pengumuman semua tidak ada yang ingat. Yang ada manusianya, itu yang tinggal."),
    C("Mikayla menulis wawancara itu bagaimana?",[
      O("Singkat, dengan kutipan terbaiknya","sehat",{fokus:3,kelompok:3},[
        n("Tiga paragraf pendek dan satu kutipan besar. Mikayla belajar memotong tanpa menghilangkan jiwa cerita orang lain.")]),
      O("Meminta foto kebun pagi hari","sehat",{mood:3,fokus:2},[
        n("Foto kebun yang masih berembun akan jadi gambar utama mading. Temannya tersenyum bangga, mungkin pertama kali karyanya dipajang.")])
    ])
  ]),

  I("b49-mading-3","Mading yang Dibaca Orang","smp","guru",["smp"],15,{quest:{id:"b-mading",tahap:3,judul:"Mading Bulan Ini",total:3},sekali:true},[
    n("Mading baru terpasang pagi ini, dan untuk pertama kalinya dalam sebulan ada anak-anak yang berhenti di depannya. Mikayla pura-pura lewat dua kali hanya untuk melihat reaksinya."),
    g("Saya lihat mading kalian. Wawancara kebunnya bagus, tata letaknya bersih. Siapa yang mengoordinasikan?"),
    m("Kami bareng-bareng, Bu. Saya yang wawancara dan susun, yang lain gambar, foto, dan tulis jadwal. Tidak ada yang kerja sendirian."),
    g("Kelihatan. Mading yang dikerjakan satu orang biasanya capek dilihatnya. Yang ini ramai tapi rapi. Pertahankan cara kerja begitu."),
    n("Di koridor, anak kebun itu sedang ditanya teman-teman soal tanamannya. Mikayla melihatnya dari jauh dan merasa mading itu sudah melakukan tugasnya lebih dari sekadar hiasan dinding."),
    C("Mikayla menyimpan kenangan ini bagaimana?",[
      O("Memotret mading untuk ditunjukkan ke ibu","sehat",{ibu:2,mood:4},[
        n("Chevyta pasti akan bertanya detailnya satu per satu. Mikayla sudah menyiapkan ceritanya sepanjang jalan pulang.")]),
      O("Mencatat ide tema untuk bulan berikutnya","sehat",{fokus:3,motivasi:3},[
        n("Ide datang ketika pekerjaan selesai, seperti biasanya. Ia tulis sebelum hilang, meski giliran kelasnya sudah lewat.")])
    ])
  ]),

  I("b50-bahasa-inggris","Menghafal Kosakata","kelas-smp","teman-smp",["smp"],15,{},[
    n("Daftar kosakata bahasa Inggris minggu ini panjangnya tidak sopan. Mikayla menatapnya seperti menatap koreografi baru: mustahil dihafal sekaligus, masuk akal kalau dipotong-potong."),
    smp("Empat puluh kata. Empat puluh. Kepalaku sudah penuh sama rumus dan nama-nama kerajaan. Ini mau ditaruh di mana lagi?"),
    m("Kita bagi empat hari, sepuluh-sepuluh. Terus bikin kalimat konyol biar nempel. Kata yang cuma dibaca itu gampang kabur, kata yang dipakai itu tinggal."),
    smp("Kalimat konyol itu keahlianku. Oke, kata pertama... ini bisa jadi kalimat tentang kucing kantin. Kamu siap dengar yang aneh-aneh?"),
    n("Sepuluh kata pertama berubah jadi cerita kucing kantin yang sangat tidak masuk akal dan justru karena itu mudah diingat. Mereka tertawa sampai guru menoleh."),
    C("Cara belajar mereka dilanjutkan bagaimana?",[
      O("Saling menguji tanpa melihat daftar","sehat",{fokus:4,kelompok:2},[
        n("Delapan dari sepuluh benar. Dua yang salah justru jadi yang paling diingat sesudahnya, karena kesalahan memang guru yang cerewet.")]),
      O("Membuat kartu kata kecil","sehat",{fokus:3,mental:2},[
        n("Kartu-kartu itu bisa dibuka di halte dan di sela latihan. Belajar yang dicicil di celah hari terasa tidak seperti beban.")])
    ])
  ]),

  I("b51-olahraga-smp","Pemanasan yang Benar","smp","guru",["smp"],15,{waktu:["pagi"]},[
    n("Pelajaran olahraga pagi ini dimulai dengan pemanasan yang dilakukan separuh kelas dengan malas. Mikayla, yang tahu harga badan yang tidak disiapkan, bergerak dengan benar tanpa bermaksud pamer."),
    g("Lihat Mikayla, pemanasannya sungguhan. Bukan soal gaya, ini soal tidak cedera. Badan itu alat kalian seumur hidup, jangan dipakai asal-asalan."),
    m("Saya belajar dari pengalaman, Bu. Dulu saya pernah memaksa badan terus-terusan. Sekarang saya tahu pemanasan dan istirahat itu bagian dari latihan, bukan gangguan."),
    g("Itu kalimat yang Ibu mau semua dengar. Istirahat itu bagian dari latihan. Catat di kepala kalian, bukan cuma di buku."),
    n("Beberapa teman mulai pemanasan dengan lebih serius. Mikayla tidak merasa jadi contoh yang menyebalkan; ia hanya anak yang pernah belajar dengan cara yang sakit dan tidak ingin orang lain mengulanginya."),
    C("Sesudah olahraga, Mikayla melakukan apa?",[
      O("Pendinginan dan minum yang cukup","sehat",{fisik:3,hidrasi:4,mental:2},[
        n("Ia meregangkan badan pelan-pelan dan menghabiskan air minumnya. Badan yang dirawat sesudah dipakai akan siap dipakai lagi besok.")]),
      O("Mengajari teman peregangan sederhana","sehat",{kelompok:3,fisik:2},[
        n("Bukan gaya-gayaan, hanya yang dasar dan aman. Mengajar hal kecil di lapangan sekolah rasanya mirip mengajar di sanggar.")])
    ])
  ]),

  I("b52-bekal-smp","Bekal Ibu di Sekolah Baru","kantin","teman-smp",["smp"],15,{waktu:["siang"]},[
    n("Kotak bekal Mikayla dibuka dan bau masakan ibu langsung mengalahkan bau kantin. Teman-teman semeja menoleh seperti ada pengumuman penting."),
    smp("Kay, ibumu masak apa itu? Baunya tidak sopan enaknya. Aku yang sudah kenyang saja jadi lapar lagi."),
    m("Ayam kecap sama sayur. Ibuku selalu bawakan lebih, katanya buat jaga-jaga. Jaga-jaganya ternyata kalian. Ambil saja, ini memang kebanyakan buat aku."),
    smp("Ibumu itu strategi pertemanan yang jenius. Sampaikan makasih ya. Besok aku bawakan sambal buatan mamaku, biar adil."),
    n("Bekal yang dibagi di meja kantin berubah jadi percakapan tentang masakan rumah masing-masing. Mikayla menyadari makanan ibu membawa rumah ke sekolah, dan sekarang rumah itu dikenal teman-temannya."),
    C("Mikayla membalas rencana temannya bagaimana?",[
      O("Menyepakati hari tukar bekal","sehat",{kelompok:3,kenyang:3,mood:3},[
        n("Hari tukar bekal resmi ditetapkan dengan serius yang berlebihan. Meja kantin mereka punya tradisi sendiri sekarang.")]),
      O("Menceritakan ke ibu malam ini","sehat",{ibu:3,mood:3},[
        ibu("Bilang ke teman-temanmu, Ibu senang masakannya habis. Itu pujian paling jujur buat yang masak."),
        n("Chevyta tersenyum sambil mencuci kotak bekal yang kosong bersih.")])
    ])
  ]),

  I("b53-perpus-tugas","Mencari Sumber Tugas","perpustakaan","pustakawan",["smp"],20,{},[
    n("Tugas sejarah Mikayla butuh dua sumber yang bukan dari internet. Ia berdiri di rak referensi dengan daftar topik, merasa seperti detektif yang petunjuknya berupa nomor panggil."),
    pu("Cari apa, Nak? Wajahmu wajah anak yang disuruh pakai buku dan tidak tahu mulai dari mana. Sini, Ibu ajarkan caranya sekali, sesudah itu kamu bisa sendiri."),
    m("Tentang Jakarta zaman dulu, Bu. Saya mau yang ada foto atau cerita penduduknya, bukan cuma tanggal-tanggal. Tugasnya boleh begitu kata guru."),
    pu("Kalau begitu rak ini dan yang itu. Lihat daftar isinya dulu, jangan baca dari halaman satu. Buku referensi itu dipakai, bukan ditamatkan."),
    n("Nasihat sederhana itu menghemat satu jam. Mikayla menemukan bab tentang pasar dan pertunjukan rakyat zaman dulu, dan tugas sejarahnya tiba-tiba terasa dekat dengan hidupnya."),
    C("Mikayla mencatat sumbernya bagaimana?",[
      O("Menulis kutipan dan nomor halamannya","sehat",{fokus:4,mental:2},[
        n("Catatan yang rapi akan menyelamatkannya saat menulis daftar pustaka. Ia sudah cukup sering melihat orang panik di akhir.")]),
      O("Membaca satu bab ekstra karena penasaran","sehat",{mood:3,fokus:3},[
        n("Bab tentang pertunjukan rakyat tidak ditugaskan, tetapi Mikayla membacanya sampai selesai. Rasa penasaran tidak pernah sia-sia.")])
    ])
  ]),

  I("b54-teman-sakit","Catatan untuk yang Sakit","kelas-smp","teman-smp",["smp"],15,{janji:{id:"b-janji-catatan",teks:"Mengirim catatan pelajaran untuk teman yang sakit",hariLagi:1}},[
    n("Bangku di samping Mikayla kosong dua hari ini. Temannya sakit, dan pelajaran terus berjalan tanpa menunggu siapa pun. Mikayla menulis catatannya lebih rapi dari biasanya hari ini."),
    smp("Kamu nulisnya rapi banget hari ini. Biasanya juga rapi sih, tapi ini rapi yang mencurigakan. Buat yang sakit itu ya?"),
    m("Iya. Kasihan kalau dia masuk terus ketinggalan semuanya. Aku fotokan catatannya nanti, sama daftar tugasnya. Biar dia bisa istirahat tanpa cemas."),
    smp("Aku bantu yang pelajaran tadi pagi ya, catatanku lengkap yang itu. Kita kirim bareng saja biar tidak ada yang kelewat."),
    n("Dua catatan dari dua orang ternyata saling melengkapi. Mikayla menyadari menolong teman yang sakit bukan cuma soal kertas, tetapi soal membuat orang merasa tidak ditinggalkan."),
    C("Pesan yang menyertai catatan itu bagaimana?",[
      O("Singkat dan tidak menekan","sehat",{kelompok:3,mental:2},[
        n("Isinya hanya: istirahat dulu, ini catatannya kalau sudah enakan. Tidak ada tuntutan, tidak ada drama. Kadang itu yang paling dibutuhkan orang sakit.")]),
      O("Ditambah cerita lucu dari kelas","sehat",{kelompok:3,mood:3},[
        n("Cerita lucu hari ini ikut terkirim. Balasannya datang cepat: tertawa dan terima kasih. Bangku kosong itu terasa tidak sejauh tadi.")])
    ])
  ]),

  I("b55-ulangan-smp","Nilai yang Tidak Sesuai Harapan","kelas-smp","guru",["smp"],15,{},[
    n("Kertas ulangan itu kembali dengan nilai yang lebih rendah dari harapan Mikayla. Tidak jelek, hanya tidak seperti yang ia bayangkan setelah belajar sungguh-sungguh. Rasanya tetap mengganjal."),
    g("Kamu kelihatan kecewa. Mau kita lihat sama-sama di mana kurangnya? Nilai itu laporan, bukan vonis. Yang penting kamu tahu bagian mana yang perlu diperbaiki."),
    m("Mau, Bu. Saya kira saya sudah paham bab ini. Ternyata yang saya hafal contohnya, bukan caranya. Pas soalnya diganti sedikit, saya bingung."),
    g("Itu pengamatan yang tepat, dan banyak siswa tidak sampai ke situ. Berikutnya, latihan dengan soal yang diubah-ubah. Paham itu kalau tetap bisa meski angkanya ganti."),
    n("Mikayla menandai dua soal yang salah di buku catatannya. Kecewa itu masih ada, tetapi sekarang punya arah. Ia lebih suka kecewa yang berguna daripada senang yang kosong."),
    C("Malam ini Mikayla melakukan apa?",[
      O("Mengulang bab itu dengan soal berbeda","sehat",{fokus:4,mental:3},[
        n("Tiga soal baru, dikerjakan pelan-pelan. Ketika yang ketiga benar tanpa melihat contoh, ia tahu pahamnya sudah berpindah tempat.")]),
      O("Istirahat dulu, mengulang besok pagi","sehat",{mental:3,stres:-3,tidur:2},[
        n("Kepala yang lelah tidak belajar dengan baik. Mikayla tidur cukup dan mengulang dengan otak yang segar, dan itu keputusan yang benar.")])
    ])
  ]),

  I("b56-halte-pagi-smp","Halte Pagi dan Kartu Kata","halte",null,["smp"],10,{waktu:["pagi"]},[
    n("Halte pagi isinya orang-orang yang masih setengah mengantuk. Mikayla mengeluarkan kartu kata bahasa Inggris dari saku tas, memanfaatkan sepuluh menit yang biasanya terbuang untuk menatap jalan."),
    n("Sepuluh kata, diulang dua kali. Kucing kantin dari kalimat konyol temannya muncul lagi di kepalanya dan ia tersenyum sendiri di antara orang-orang yang serius."),
    m("Belajar di halte. Ibuku pasti bangga, atau malah bilang aku kebanyakan gaya."),
    n("Kendaraan datang tepat ketika kartu terakhir selesai. Mikayla naik dengan perasaan hari sudah dimulai dengan benar, bukan dengan terburu-buru."),
    n("Di jendela, kota pagi lewat dengan cahaya yang masih lembut. Ia tidak membuka kartu lagi; ada waktunya belajar, ada waktunya melihat keluar jendela."),
    n("Keseimbangan kecil itu ia jaga seperti menjaga formasi: tidak semua celah harus diisi, tidak semua menit harus produktif.")
  ]),

  I("b57-cerita-guru","Guru Bercerita di Akhir Pelajaran","kelas-sd","guru",["sd"],15,{},[
    n("Lima menit terakhir pelajaran biasanya paling ribut. Hari ini guru menutup buku dan berkata ia akan bercerita saja, dan kelas langsung diam dengan kecepatan yang mencurigakan."),
    g("Dulu waktu Ibu seumur kalian, Ibu takut sekali tampil di depan kelas. Sampai suatu hari Ibu lupa hafalan puisi di tengah-tengah, di depan semua orang."),
    sd("Terus Ibu bagaimana? Nangis? Lari? Pura-pura pingsan?"),
    g("Ibu diam, lalu guru Ibu bilang, tidak apa-apa, mulai lagi dari yang kamu ingat. Dan Ibu bisa. Sejak itu Ibu tahu, lupa itu bukan akhir dunia."),
    n("Mikayla mendengarkan dengan badan condong ke depan. Cerita guru tentang takut ternyata lebih menenangkan daripada nasihat untuk tidak takut. Orang dewasa pun pernah gemetar di depan kelas."),
    C("Bel berbunyi. Mikayla membawa pulang apa?",[
      O("Kalimat itu untuk dirinya sendiri","sehat",{mental:4,motivasi:2},[
        n("Mulai lagi dari yang kamu ingat. Ia mengulanginya dalam hati sepanjang koridor. Kalimat itu akan berguna di panggung mana pun.")]),
      O("Keberanian bertanya lain kali","sehat",{mental:3,fokus:2},[
        n("Guru yang pernah takut terasa lebih mudah ditanya. Mikayla berjanji pada diri sendiri tidak menyimpan bingung sendirian lagi.")])
    ])
  ]),

  I("b58-es-teh","Es Teh Sesudah Olahraga","kantin","penjual",["sd"],10,{waktu:["siang"],cuaca:["panas","cerah"]},[
    n("Sesudah olahraga, kantin diserbu anak-anak yang haus. Es teh dalam wadah besar berkeringat di luar gelasnya, dan Mikayla mengantre dengan uang pas sudah di tangan."),
    jual("Es teh satu? Kamu yang kemarin kembalikan uang kelebihan itu kan? Ibu ingat. Ini, Ibu kasih esnya yang banyak."),
    m("Makasih, Bu. Tapi jangan banyak-banyak, nanti tehnya tawar. Yang sedang saja, yang penting dingin."),
    jual("Anak ini tahu maunya. Bagus. Duduk dulu sana, jangan minum sambil lari. Perutmu bukan botol yang bisa dikocok."),
    n("Mikayla duduk di bangku kantin dan minum pelan-pelan. Dinginnya turun sampai ke perut dan membuat siang yang panas terasa bisa ditawar."),
    C("Sesudah hausnya hilang, Mikayla bagaimana?",[
      O("Mengisi botol minum untuk sisa hari","sehat",{hidrasi:5,mental:2},[
        n("Botol penuh adalah persiapan sederhana yang selalu ia syukuri nanti. Ibu benar soal banyak hal kecil.")]),
      O("Duduk sebentar menikmati kantin yang mulai sepi","sehat",{mood:3,stres:-2,hidrasi:3},[
        n("Kantin sesudah ramai punya ketenangannya sendiri. Mikayla menghabiskan es tehnya tanpa terburu-buru ke mana pun.")])
    ])
  ]),

  I("b59-buku-terlambat","Buku yang Hampir Terlambat","perpustakaan","pustakawan",["smp"],10,{},[
    n("Tanggal kembali di kartu buku itu hari ini. Mikayla menemukannya di dasar tas pagi tadi dan sejak itu buku itu seperti berdetak pelan di punggungnya sepanjang pelajaran."),
    m("Bu, saya kembalikan hari ini, pas tanggalnya. Maaf mepet. Saya selesai bacanya semalam, tapi baru ingat tadi pagi kalau hari ini batasnya."),
    pu("Mepet itu masih tepat waktu, Nak. Yang Ibu tidak suka itu yang hilang tanpa kabar. Bagaimana bukunya? Kamu suka?"),
    m("Suka banget. Akhirnya tidak seperti yang saya kira, tapi justru itu bagusnya. Saya sampai baca ulang bab terakhirnya dua kali."),
    pu("Itu tanda buku yang baik. Lain kali kalau butuh waktu lebih, perpanjang saja sebelum batasnya. Aturan perpustakaan itu bisa diajak bicara, asal jangan diam."),
    C("Mikayla meminjam buku berikutnya bagaimana?",[
      O("Minta rekomendasi yang mirip","sehat",{mood:3,fokus:2},[
        n("Pustakawan mengambil satu buku tanpa berpikir lama. Orang yang menjaga ribuan cerita memang tahu jalan pintasnya.")]),
      O("Mencatat tanggal kembali di kalender","sehat",{fokus:4,mental:2},[
        n("Tanggal itu kini punya kotak sendiri di kalender Mikayla. Mepet sekali cukup; ia tidak mau menjadikannya kebiasaan.")])
    ])
  ]),

  I("b60-diskusi-budaya","Diskusi Tentang Budaya","kelas-smp","guru",["smp"],20,{},[
    n("Pelajaran hari ini membahas budaya daerah, dan guru bertanya siapa yang punya pengalaman langsung. Beberapa kepala menoleh ke Mikayla sebelum ia sempat memutuskan mau angkat tangan atau tidak."),
    g("Mikayla, kamu menari Betawi ya? Mau cerita sedikit? Tidak harus panjang, yang kamu alami sendiri saja."),
    m("Saya mulai kelas empat SD, Bu. Awalnya cuma melihat sanggar, terus dites hafal Sirih Kuning. Sekarang saya ikut membantu mengajar yang lebih kecil juga."),
    smp("Susah tidak sih hafal gerakannya? Aku hafal koreografi senam saja sudah kacau di tengah."),
    m("Susah kalau dihafal sekaligus. Kalau dipotong-potong dan diulang, badan lama-lama ingat sendiri. Sama kayak pelajaran sebenarnya, cuma ini pakai musik."),
    C("Kelas terlihat tertarik. Mikayla melanjutkan bagaimana?",[
      O("Menjelaskan makna selendang dengan sederhana","sehat",{motivasi:3,kelompok:2,mental:2},[
        n("Ia bicara tanpa menggurui, seperti bercerita ke teman. Budaya yang diceritakan pelakunya terasa hidup, bukan sekadar bab di buku.")]),
      O("Mengajak teman lain bercerita budayanya","sehat",{kelompok:4,mental:2},[
        n("Ternyata kelas itu penuh cerita: ada yang main musik daerah, ada yang belajar bahasa kakeknya. Mikayla senang tidak jadi satu-satunya contoh.")])
    ])
  ]),

  I("b61-wali-kelas","Ditanya Wali Kelas","kelas-smp","guru",["smp"],15,{},[
    n("Wali kelas memanggil Mikayla sesudah pelajaran, dan jantungnya langsung memeriksa daftar kemungkinan kesalahan. Ternyata tidak ada kesalahan; guru hanya ingin bertanya kabar."),
    g("Ibu dengar jadwalmu padat, sekolah dan sanggar. Nilai kamu baik, tapi Ibu mau tanya yang tidak ada di rapor. Kamu tidur cukup? Kamu masih punya waktu main?"),
    m("Cukup, Bu, ibu saya ketat soal tidur. Main juga masih, cuma memang tidak sebanyak teman-teman. Tapi saya suka yang saya jalani, jadi tidak terasa dikorbankan."),
    g("Bagus. Tapi ingat, kalau suatu hari terasa terlalu banyak, bilang. Ke ibu kamu, ke pelatihmu, ke Ibu di sekolah. Anak rajin itu sering lupa boleh minta tolong."),
    n("Mikayla mengangguk pelan. Ditanya kabar oleh guru ternyata berbeda dari dinilai. Ia keluar kelas dengan perasaan dilihat sebagai manusia, bukan hanya siswa."),
    C("Malam ini Mikayla melakukan apa?",[
      O("Menceritakan percakapan itu ke ibu","sehat",{ibu:3,mental:3},[
        ibu("Gurumu baik. Dan dia benar, kamu boleh bilang kalau capek. Di rumah ini capek itu bukan kegagalan."),
        n("Kalimat itu tinggal lama di kepala Mikayla, lebih lama dari pelajaran hari ini.")]),
      O("Memeriksa jadwal minggunya dengan jujur","sehat",{mental:3,fokus:2,stres:-2},[
        n("Jadwalnya padat tetapi masih ada celah untuk bernapas. Ia menjaga celah itu seperti menjaga janji.")])
    ])
  ]),

  I("b62-hujan-perpus","Hujan di Luar Jendela Perpustakaan","perpustakaan",null,["semua"],20,{cuaca:["hujan","gerimis"]},[
    n("Hujan membuat jendela perpustakaan berembun dan dunia di luar jadi buram. Di dalam, lampu terasa lebih hangat, dan semua orang membaca sedikit lebih pelan dari biasanya."),
    n("Mikayla memilih meja dekat jendela dengan buku dan catatan tugasnya. Bunyi hujan di atap seperti musik pengiring yang tidak menuntut gerakan apa pun darinya."),
    m("Kalau hujan begini, PR juga terasa lebih ramah. Aneh, tapi biarin saja."),
    n("Ia mengerjakan tugasnya satu per satu, sesekali menatap air yang mengalir di kaca. Tidak ada yang terburu-buru pulang dalam hujan sederas ini, dan ketidakterburu-buruan itu menular."),
    n("Pustakawan lewat dan menyalakan lampu meja yang belum menyala. Hal kecil, tetapi ruangan itu terasa diurus oleh seseorang yang peduli."),
    n("Ketika hujan mengecil, tugas Mikayla selesai. Ia menutup buku dengan puas. Beberapa sore memang dirancang untuk perpustakaan dan hujan.")
  ]),

  I("b63-halte-teman-pagi","Berangkat Bareng","halte","teman-sd",["sd"],10,{waktu:["pagi"]},[
    n("Pagi ini teman Mikayla sudah menunggu di halte dengan tas yang terlihat lebih berat dari badannya. Mereka berangkat bareng kalau jadwalnya pas, dan pagi ini pas."),
    sd("Kay! Kamu bawa buku gambar tidak? Hari ini menggambar, aku baru ingat pas sudah di halte. Kalau kamu juga lupa, kita tamat berdua."),
    m("Bawa. Dan aku bawa kertas cadangan, karena ibuku selalu selipkan. Kamu pakai punyaku satu. Tapi pensil warna kita bagi, punyaku tidak lengkap."),
    sd("Pensil warnaku lengkap! Kita ini tim yang sempurna. Kamu kertas, aku warna. Nanti gambar kita pasti paling niat sekelas."),
    n("Mereka naik kendaraan sambil merencanakan gambar masing-masing dengan serius yang berlebihan. Perjalanan pagi yang biasanya membosankan jadi rapat tim kecil."),
    C("Di kelas nanti, Mikayla menggambar apa?",[
      O("Panggung dengan penari dan selendang","sehat",{mood:3,motivasi:3},[
        n("Gambarnya tidak sempurna, tetapi selendangnya melengkung dengan benar. Ia tahu persis bagaimana lengkungan itu seharusnya.")]),
      O("Halaman sekolah sesudah hujan","sehat",{mood:3,fokus:2},[
        n("Genangan dan bendera basah masuk ke kertasnya. Guru berhenti lebih lama di mejanya dan mengangguk-angguk.")])
    ])
  ]),

  I("b64-piket-smp","Piket Kelas di SMP","kelas-smp","teman-smp",["smp"],15,{waktu:["sore"]},[
    n("Piket sore di SMP ternyata tidak jauh beda dari SD, hanya orang-orangnya lebih tinggi dan keluhannya lebih kreatif. Mikayla dan dua teman menatap kelas yang ditinggalkan tiga puluh manusia."),
    smp("Siapa yang meninggalkan bungkus makanan di laci? Ini laci atau tempat sampah rahasia? Aku mau tahu pelakunya."),
    m("Kita bersihkan saja dulu, detektifnya besok. Kamu sapu, aku papan dan meja guru, yang satu buang sampah. Sepuluh menit selesai kalau tidak pakai mengeluh."),
    smp("Kamu memang ketua kelompok tari ya. Nada membagi tugasnya sudah terlatih. Oke, aku sapu. Tapi besok aku tetap cari pelaku laci itu."),
    n("Kelas bersih dalam dua belas menit. Mikayla memeriksa jendela dan lampu sebelum keluar, kebiasaan dari sanggar yang ternyata berguna di mana saja."),
    C("Sebelum pulang, mereka bagaimana?",[
      O("Menulis pengingat sopan di papan","sehat",{kelompok:2,mental:3},[
        n("Tulisannya singkat dan tidak menuduh siapa pun: tolong jaga laci masing-masing. Besok kelas akan membacanya, dan mungkin satu orang akan tersenyum malu.")]),
      O("Pulang bareng sambil jajan di depan sekolah","sehat",{mood:3,kenyang:2,kelompok:3},[
        n("Piket yang selesai pantas dirayakan kecil-kecilan. Mereka pulang dengan tangan bersih dan perut tidak kosong.")])
    ])
  ])

  ];
})();
