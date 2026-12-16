// Interaksi dunia V3 A — rumah, keluarga, makan, jalan, taman, pasar, warung.
// Sampingan fiktif yang tidak mengubah fakta inti. Chevyta adalah ibu Mikayla;
// Kak Lia adalah pelatih fiktif yang berbeda.
(function () {
  var L = function (who, text) { return { who: who, text: text }; };
  var N = function (t) { return L("narasi", t); };
  var M = function (t) { return L("Mikayla", t); };
  var I = function (t) { return L("Chevyta", t); };
  var C = function (prompt) {
    var opts = Array.prototype.slice.call(arguments, 1);
    return { choice: { prompt: prompt, options: opts.map(function (o) {
      return { text: o[0], arah: o[1], effects: o[2], response: [o[3]] };
    }) } };
  };

  window.INTERACTIONS_V3_A = [
  { id:"a-telur-kecap", judul:"Telur Kecap Pagi Ini", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["pagi"], menit:20, lines:[
    N("Di dapur, Chevyta membalik telur di wajan kecil. Kuningnya masih lembut, pinggirnya mulai keriting, dan bau kecap manis naik bersama uap nasi."),
    M("Bu, telurnya kelihatan enak banget. Aku boleh minta yang pinggirnya paling garing?"),
    I("Boleh. Tapi duduk dulu, minum air, jangan sarapan sambil berdiri dan memegang tas seperti mau kabur."),
    N("Mikayla menurunkan tasnya ke kursi. Perutnya berbunyi pelan, cukup jelas untuk membuat ibunya menoleh sambil menahan senyum."),
    C("Pagi masih cukup panjang. Mikayla...",
      ["Duduk dan makan pelan-pelan","sehat",{kenyang:6,mood:3,stamina:3},N("Ia mengunyah tanpa buru-buru, menceritakan mimpi aneh tentang selendang yang dipakai kucing, dan baru sadar pagi ternyata tidak sesempit yang ia kira.")],
      ["Minta tambah nasi sedikit","sehat",{kenyang:8,ibu:2,mood:2},I("Nah, begitu. Kalau masih lapar bilang saja. Ibu lebih senang nambahin nasi daripada dengar perutmu konser di jalan.")],
      ["Bantu menuang air untuk berdua","sehat",{ibu:3,hidrasi:4,mood:2},N("Mikayla mengisi dua gelas, meletakkan satu di dekat piring ibunya, lalu merasa sarapan berdua lebih enak daripada makan sendirian sambil berlari.")]),
    N("Telur kecap itu sederhana, tetapi cukup membuat langkah pertama hari ini terasa mantap. Tas boleh berat; perut tidak perlu ikut kosong.")] },

  { id:"a-sop-1", judul:"Sop Pertama: Cuci Sayurnya", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["siang","sore"], menit:30, quest:{id:"masak-sop-ibu",tahap:1,judul:"Masak Sop Bersama Ibu",total:3}, lines:[
    N("Wortel, kentang, buncis, dan seledri berjajar di meja dapur. Chevyta menyerahkan baskom biru kepada Mikayla seperti menyerahkan tugas resmi."),
    I("Hari ini kamu asisten dapur. Tugas pertama bukan motong, tapi nyuci sayur sampai tanahnya benar-benar pergi."),
    M("Asisten dapur kedengarannya keren. Ada seragamnya tidak, Bu?"),
    I("Ada. Celemek kotak-kotak itu, kalau kamu mau. Talinya jangan diikat kayak kostum tari, nanti susah dilepas."),
    C("Mikayla mulai dari...",
      ["Wortel yang masih berpasir","sehat",{fokus:3,ibu:2},N("Ia menggosok wortel satu per satu di bawah air. Pasir kecil turun ke dasar baskom, dan warna oranyenya jadi jauh lebih cerah.")],
      ["Buncis, sambil membuang ujungnya","sehat",{fokus:2,mood:3},M("Ini kayak menyiapin barisan. Yang bengkok tetap ikut, kan, Bu? Sayur juga tidak harus sempurna.")],
      ["Memakai celemek dulu dengan bangga","sehat",{mood:4,ibu:3},N("Celemek itu kebesaran sampai menutup lutut. Chevyta melipat talinya, lalu mengangguk seolah asisten barunya memang sudah pantas bertugas.")]),
    N("Air cucian terakhir bening. Chevyta memeriksa baskom, mengangguk, dan Mikayla merasa lolos ujian kecil yang tidak ada panggungnya."),
    I("Bagus. Besok atau nanti, kalau sopnya jadi, kamu yang bantu ngaduk dan nyicip.")] },

  { id:"a-sop-2", judul:"Sop Kedua: Cicip Dulu", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["siang","sore","malam"], menit:25, quest:{id:"masak-sop-ibu",tahap:2,judul:"Masak Sop Bersama Ibu",total:3}, lines:[
    N("Panci sop mendidih pelan. Potongan kentang berputar, seledri mengapung, dan Chevyta menahan tutupnya dengan lap supaya uap tidak menyambar tangan."),
    I("Ngaduknya pelan saja. Ini sop, bukan lagi ngusir nyamuk. Sendoknya pegang dari ujung, jangan dekat-dekat uap."),
    M("Baunya sudah enak. Berarti sudah matang, ya?"),
    I("Belum tentu. Bau bisa bohong, kentang tidak. Tusuk satu, kalau masih keras berarti kita sabar sebentar lagi."),
    C("Mikayla memeriksa panci dengan...",
      ["Menusuk kentang paling besar","sehat",{fokus:3,mental:2},N("Garpu masuk perlahan, belum semulus yang ia harapkan. Ia menutup panci lagi tanpa mengeluh, walau perutnya jelas ingin mempercepat waktu.")],
      ["Mencicip kuah di sendok kecil","sehat",{mood:3,ibu:2},M("Kurang garam sedikit, Bu. Sedikit banget. Aku bilang sedikit karena takut Ibu masukin segenggam.")],
      ["Menabur bawang goreng belakangan","sehat",{fokus:2,mood:2},I("Pintar. Bawang goreng terakhir, biar tetap wangi. Kamu mulai kedengaran kayak orang dapur beneran.")]),
    N("Beberapa menit kemudian kentangnya empuk. Chevyta mematikan kompor dan membiarkan Mikayla melihat uap terakhir naik dari panci."),
    M("Ternyata sabar itu ada baunya. Baunya sop ayam.")] },

  { id:"a-sop-3", judul:"Sop Ketiga: Mangkok untuk Ibu", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["sore","malam"], menit:25, quest:{id:"masak-sop-ibu",tahap:3,judul:"Masak Sop Bersama Ibu",total:3}, item:{id:"catatan-sop-ibu",nama:"Catatan Sop Ibu"}, lines:[
    N("Sop sudah siap, tetapi Mikayla meminta ibunya duduk dulu. Kali ini ia yang mengambil mangkok, sendok sayur, dan lap untuk tumpahan kecil."),
    M("Ibu jangan berdiri. Asisten dapur mau naik pangkat jadi yang nyajiin."),
    I("Baik, Ibu duduk. Tapi kalau kuahnya tumpah, jangan panik. Lap dulu, drama belakangan."),
    N("Mikayla menuang perlahan. Satu potong wortel hampir melompat keluar, lalu kembali masuk mangkok seolah berubah pikiran pada detik terakhir."),
    C("Mangkok pertama ia berikan sambil...",
      ["Menaruh bawang goreng ekstra","sehat",{ibu:4,mood:3},I("Wah, Ibu dapat jatah spesial. Terima kasih, ya. Enak juga sesekali dilayani anak sendiri.")],
      ["Meminta ibu menilai rasanya","sehat",{mental:3,ibu:3},N("Chevyta mencicip, diam cukup lama untuk membuat Mikayla gelisah, lalu tersenyum. Katanya sop itu hangat, gurih, dan tidak kebanyakan garam.")],
      ["Menulis urutan masaknya di kertas","sehat",{fokus:4,ibu:2},N("Di kertas kecil ia menulis: cuci, sabar, cicip, bawang goreng terakhir. Bukan resep lengkap, tetapi cukup untuk mengingat sore ini.")]),
    N("Mereka makan berdua tanpa terburu-buru. Mikayla menyimpan catatannya di laci dapur, di antara karet gelang dan tutup botol yang entah milik apa."),
    I("Kapan-kapan kita masak yang lain. Asisten dapur Ibu ternyata bisa diandalkan.")] },

  { id:"a-bekal-label", judul:"Kotak Bekal Tanpa Nama", lokasi:"dapur", npc:"chevyta", fase:["sd","smp"], waktu:["pagi","malam"], menit:15, lines:[
    N("Kotak bekal Mikayla warnanya sama persis dengan punya beberapa teman. Kemarin ia hampir mengambil kotak orang lain karena tutupnya sama-sama biru."),
    M("Bu, bekalku perlu tanda. Kalau ketukar lagi, aku bisa makan bekal orang tanpa sengaja."),
    I("Jangan sampai. Kita kasih stiker kecil atau tali. Yang penting tidak gampang lepas waktu dicuci."),
    N("Chevyta membuka laci berisi stiker lama, pita, dan spidol yang sebagian sudah kering. Mikayla memeriksa semuanya seperti memilih properti panggung."),
    C("Tanda yang ia pilih...",
      ["Stiker bunga kuning di sudut tutup","sehat",{mood:3,fokus:2},N("Bunga kecil itu menempel miring sedikit. Justru karena miring, Mikayla yakin ia akan langsung mengenalinya di antara kotak lain.")],
      ["Pita merah di pegangan tas bekal","sehat",{mood:2,ibu:2},I("Merahnya kelihatan dari jauh. Tapi jangan ditarik-tarik, ya, itu tanda bekal, bukan selendang cadangan.")],
      ["Namanya ditulis rapi di selotip","sehat",{fokus:3,mental:2},N("Ia menulis MIKAYLA dengan huruf besar. Sederhana, jelas, dan tidak mungkin mengaku-ngaku sebagai kotak milik orang lain.")]),
    N("Masalah kecil selesai sebelum jadi masalah besar. Besok, waktu istirahat ramai, ia tidak perlu lagi membuka tiga kotak untuk mencari nasinya sendiri.")] },

  { id:"a-cuci-piring", judul:"Busa Sampai Siku", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["malam"], menit:20, lines:[
    N("Sesudah makan malam, piring menumpuk di wastafel. Chevyta sudah mengulurkan tangan ke spons ketika Mikayla mendahuluinya."),
    M("Aku aja, Bu. Ibu kan sudah masak. Aku bagian busa-busa."),
    I("Boleh. Tapi gelas dulu, baru piring berminyak. Dan sabunnya tidak usah sampai jadi gunung."),
    N("Peringatan itu datang terlambat sedikit. Busa sudah naik tinggi, menempel di siku Mikayla, dan satu gelembung mendarat tepat di hidungnya."),
    C("Di wastafel, Mikayla melanjutkan dengan...",
      ["Mengurangi sabun dan membilas rapi","sehat",{ibu:3,fokus:3},N("Ia bekerja berurutan: gelas, sendok, piring, lalu wajan. Gunung busa menyusut, wastafel akhirnya kelihatan lagi bentuk aslinya.")],
      ["Meminta ibu mengeringkan piring","sehat",{ibu:4,mood:3},N("Mereka jadi tim kecil. Mikayla mencuci, Chevyta mengelap, dan obrolan berpindah dari sekolah ke kucing gang yang suka tidur di pot.")],
      ["Menyanyi pelan supaya tidak bosan","sehat",{mood:4,stres:-3},M("Kalau piring bisa dengar, mungkin mereka bersih lebih cepat. Kalau tidak, ya aku yang lebih senang.")]),
    N("Piring terakhir masuk rak. Chevyta mengucapkan terima kasih tanpa ceramah panjang, dan itu membuat bantuan kecil tadi terasa benar-benar dihargai.")] },

  { id:"a-daftar-kulkas", judul:"Daftar di Pintu Kulkas", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["pagi","siang","sore"], menit:15, janji:{id:"bawa-daftar-belanja",teks:"Membawa daftar belanja ibu saat ke pasar berikutnya",hariLagi:2}, lines:[
    N("Di pintu kulkas ada kertas belanja yang tulisannya bertambah setiap hari: bawang, telur, sabun, lalu tanda tanya besar di samping kata kemiri."),
    M("Bu, tanda tanya ini maksudnya kemirinya habis atau Ibu lupa kemiri itu apa?"),
    I("Habis, mungkin. Coba cek toples bumbu. Ibu kemarin masak sambil mikirin banyak hal, jadi daftarnya ikut bingung."),
    N("Mikayla membuka toples satu per satu. Ketumbar masih ada, merica tinggal sedikit, dan kemiri memang hanya menyisakan remah di dasar."),
    C("Ia membantu dengan...",
      ["Menulis ulang daftar yang jelas","sehat",{fokus:4,ibu:3},N("Daftar baru dibagi dua: dapur dan kamar mandi. Chevyta membacanya lalu bilang tulisan Mikayla jauh lebih bisa dipercaya daripada coretan buru-burunya.")],
      ["Mengecek telur dan bawang juga","sehat",{fokus:3,ibu:2},M("Telur tinggal empat, bawang merah segenggam. Kalau tidak ditulis sekarang, nanti kita kaget sendiri pas mau masak.")],
      ["Berjanji membawa daftarnya ke pasar","sehat",{ibu:4,mental:2},I("Janji dicatat, ya. Daftarnya dibawa, bukan cuma difoto di kepala lalu hilang di tengah pasar.")]),
    N("Kertas baru ditempel lurus di kulkas. Hal sepele, tetapi dapur terasa lebih siap menghadapi beberapa hari ke depan.")] },

  { id:"a-teh-hujan", judul:"Teh Hangat Saat Hujan", lokasi:"ruang-keluarga", npc:"chevyta", fase:["semua"], waktu:["sore","malam"], cuaca:["hujan","gerimis"], menit:25, lines:[
    N("Hujan memukul genteng dengan ritme tidak beraturan. Di ruang keluarga, Chevyta membawa dua cangkir teh dan sepiring biskuit yang tinggal separuh."),
    I("Duduk sini. Di luar basah, di dalam kita bikin hangat. Kamu dari tadi mondar-mandir kayak nunggu hujan minta izin."),
    M("Aku cuma mikir jemuran. Sama sepatu. Sama besok jalanan becek atau tidak."),
    I("Banyak juga yang dipikir. Minum dulu, satu-satu saja khawatirnya, jangan rombongan."),
    C("Sambil memegang cangkir, Mikayla...",
      ["Menceritakan hari yang melelahkan","sehat",{ibu:4,stres:-4,mood:3},N("Ia bercerita tanpa menyusun kalimat rapi. Chevyta mendengarkan sampai selesai, tidak buru-buru memberi nasihat untuk setiap bagian.")],
      ["Menebak bunyi hujan di genteng","sehat",{mood:4,stres:-3},M("Yang itu kayak gendang kecil. Yang di talang air kayak orang lagi cuci piring banyak banget.")],
      ["Mengambil selimut untuk berdua","sehat",{ibu:3,mood:3,stamina:2},N("Selimut tipis menutup kaki mereka. Teh habis perlahan, dan hujan yang tadinya mengganggu berubah jadi latar yang menenangkan.")]),
    N("Tidak ada masalah yang selesai malam itu, tetapi semuanya terasa lebih kecil sesudah diucapkan di dekat ibu dan cangkir hangat.")] },

  { id:"a-pisang-goreng", judul:"Pisang Terakhir Dibagi Dua", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["sore"], menit:20, lines:[
    N("Pisang goreng di piring tinggal satu, masih hangat, tepungnya renyah di ujung. Mikayla dan Chevyta menatapnya pada saat yang sama."),
    M("Bu, kita lagi di situasi sulit."),
    I("Situasi sulit apa? Itu pisang, bukan soal ujian. Ambil saja kalau kamu mau."),
    M("Ibu juga mau, kan? Aku lihat tatapan Ibu. Itu tatapan orang yang pura-pura tidak mau."),
    C("Mikayla memutuskan...",
      ["Membelahnya sama besar","sehat",{ibu:4,mood:3,kenyang:2},N("Belahan pisau tidak betul-betul di tengah. Ia memberikan bagian yang sedikit lebih besar kepada ibunya dan berpura-pura tidak menyadarinya.")],
      ["Membuat teh dulu baru berbagi","sehat",{ibu:3,hidrasi:3,mood:3},I("Nah, ini baru ngemil beneran. Duduk, ada minumnya, bukan rebutan di depan kompor.")],
      ["Bertanya resep tepungnya","sehat",{fokus:3,ibu:2},N("Chevyta menyebut tepung, sedikit garam, dan air secukupnya. Kata secukupnya, menurut Mikayla, adalah misteri terbesar semua resep ibu.")]),
    N("Pisang terakhir habis dalam dua gigitan besar. Piring kosong, tetapi sore itu tidak terasa kurang apa-apa.")] },

  { id:"a-sarapan-buru", judul:"Lima Menit Lagi", lokasi:"dapur", npc:"chevyta", fase:["sd","smp"], waktu:["pagi"], menit:15, lines:[
    N("Jam dinding menunjukkan waktu berangkat makin dekat. Mikayla baru menemukan kaus kaki kedua, sementara roti dan susu sudah menunggu di meja."),
    I("Makan dulu. Sekolah tidak pindah hanya karena kamu duduk lima menit."),
    M("Tapi kalau aku telat, gerbangnya yang tidak mau nunggu, Bu."),
    I("Makanya semalam tas disiapin. Sekarang jangan tambah masalah dengan perut kosong, ya."),
    C("Pagi yang sempit itu, Mikayla memilih...",
      ["Makan roti sambil duduk tenang","sehat",{kenyang:5,stres:-2,fokus:2},N("Lima menit ternyata cukup. Ia menghabiskan roti, minum, dan masih sempat mengecek buku yang harus dibawa hari ini.")],
      ["Membawa roti sebagai bekal tambahan","sehat",{kenyang:3,ibu:2},N("Chevyta membungkus roti kedua dengan tisu makanan. Mikayla makan yang pertama di meja, bukan sambil memakai sepatu.")],
      ["Mengakui semalam ia menunda beres-beres","sehat",{mental:3,ibu:3},M("Iya, semalam aku bilang nanti, terus nanti-nya jadi pagi ini. Nanti malam aku siapin beneran.")]),
    N("Ia berangkat dengan perut terisi dan kepala lebih jernih. Buru-buru memang tidak selalu berarti harus mengorbankan sarapan.")] },

  { id:"a-kotak-baru", judul:"Sendok Kecil Warna Kuning", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["sore","malam"], menit:15, sekali:true, item:{id:"sendok-kuning",nama:"Sendok Bekal Kuning"}, lines:[
    N("Chevyta pulang membawa kantong kecil. Di dalamnya ada sendok bekal kuning dengan wadah bening, menggantikan sendok lama Mikayla yang retak di gagangnya."),
    I("Ibu lihat ini tadi. Kecil saja, tapi yang lama sudah tidak enak dipakai. Jangan dihilangkan di hari pertama, ya."),
    M("Warnanya kayak selendang. Bu, ini hadiah atau perlengkapan resmi?"),
    I("Dua-duanya boleh. Yang penting kamu makan bekal pakai sendok, bukan pakai tutup kotak seperti waktu itu."),
    C("Mikayla menerimanya dengan...",
      ["Memasukkannya langsung ke tas bekal","sehat",{ibu:3,mood:3,fokus:2},N("Sendok kuning masuk ke kantong depan. Ia menepuk tasnya sekali, seolah memberi tahu barang baru itu di mana rumahnya.")],
      ["Memeluk ibu sebentar","sehat",{ibu:5,mood:4},N("Chevyta tertawa kecil dan mengusap punggungnya. Hadiahnya memang murah, tetapi perhatian di baliknya tidak terasa kecil sama sekali.")],
      ["Berjanji mencucinya setiap pulang","sehat",{ibu:3,mental:2},M("Pulang langsung cuci, tidak ditinggal di tas sampai besok. Aku sudah belajar dari bau bekal minggu lalu.")]),
    N("Sendok kuning itu akan ikut ke sekolah, sanggar, dan perjalanan kecil lain. Untuk sekarang, ia menunggu rapi di tas bekal.")] },

  { id:"a-celengan-koin", judul:"Bunyi Koin di Celengan", lokasi:"kamar", npc:"chevyta", fase:["semua"], waktu:["sore","malam"], menit:15, lines:[
    N("Celengan Mikayla berbunyi lebih berat ketika digoyang. Koin sisa jajan dan uang kembalian kecil terkumpul pelan-pelan tanpa ia sadari."),
    M("Bu, dengar deh. Sudah kayak alat musik. Menurut Ibu isinya cukup buat apa?"),
    I("Tergantung kamu nabung buat apa. Kalau cuma digoyang tiap hari, cukup buat bikin berisik."),
    N("Mikayla duduk di lantai kamar, memikirkan buku, jepit rambut, dan hadiah kecil yang sejak lama ingin ia belikan untuk ibunya."),
    C("Soal celengannya, ia memutuskan...",
      ["Terus menabung untuk hadiah ibu","sehat",{ibu:3,mental:3,motivasi:2},N("Ia tidak menyebut rencananya keras-keras. Koin hari ini masuk dengan bunyi nyaring, dan rahasia kecil itu ikut tersimpan di dalam celengan.")],
      ["Mencatat uang masuk di buku kecil","sehat",{fokus:4,mental:2},N("Catatannya sederhana: tanggal, jumlah, dan dari mana sisanya. Untuk pertama kali menabung terasa seperti rencana, bukan kebetulan.")],
      ["Bertanya cara ibu mengatur belanja","sehat",{ibu:3,fokus:3},I("Yang penting didahulukan, yang lucu belakangan. Tapi sesekali yang lucu juga boleh, asal tidak ngambil jatah yang penting.")]),
    N("Celengan kembali ke rak. Mikayla tidak jadi membukanya, dan menahan diri ternyata memberi rasa bangga yang cukup menyenangkan.")] },

  { id:"a-selendang-kamar", judul:"Selendang di Sandaran Kursi", lokasi:"kamar", npc:"chevyta", fase:["semua"], waktu:["malam"], menit:20, lines:[
    N("Selendang latihan tergantung di sandaran kursi, ujungnya menyentuh lantai. Chevyta berhenti di pintu kamar sambil membawa keranjang pakaian."),
    I("Itu selendang mau istirahat di kursi terus, atau mau dilipat? Kasihan, dia sudah kerja keras juga."),
    M("Aku tadi mau lipat, terus keingat PR, terus lupa. Selendangnya sabar banget ya, Bu."),
    I("Barang memang sabar. Yang tidak sabar itu debu. Ayo, lipat sekarang, Ibu temenin sebentar."),
    C("Mikayla merapikannya sambil...",
      ["Memeriksa jahitan yang mulai longgar","sehat",{fokus:4,ibu:2},N("Ada benang kecil mencuat di tepi. Chevyta bilang jangan ditarik; nanti mereka perbaiki pelan-pelan sebelum robeknya membesar.")],
      ["Melipatnya serapi di sanggar","sehat",{mental:3,mood:2},N("Ia menyamakan ujung-ujungnya, menekan lipatan dengan telapak tangan, lalu meletakkannya di laci khusus, bukan di atas buku.")],
      ["Menceritakan latihan hari ini","sehat",{ibu:4,mood:3},M("Tadi Kak Lia bilang tanganku sudah lebih tenang. Aku senang, tapi tetap deg-degan kalau musiknya mulai cepat.")]),
    N("Kamar tidak langsung rapi seluruhnya, tetapi benda terpenting hari itu sudah pulang ke tempatnya. Kadang beres-beres memang mulai dari satu hal.")] },

  { id:"a-jurnal-mood", judul:"Halaman yang Sulit Ditulis", lokasi:"kamar", fase:["semua"], waktu:["malam"], syarat:{moodMaks:45}, menit:20, lines:[
    N("Jurnal Mikayla terbuka di halaman kosong. Pena sudah di tangan sejak tadi, tetapi yang tertulis baru tanggal dan satu coretan kecil di sudut."),
    M("Kalau lagi capek, kenapa nulis capek aja susah?"),
    N("Di luar kamar terdengar Chevyta mematikan televisi dan mengunci pintu. Rumah perlahan jadi tenang, menyisakan bunyi kipas dan napas Mikayla sendiri."),
    N("Ia membaca halaman minggu lalu. Ternyata hari buruk juga pernah lewat, dan sesudahnya ada hari biasa, lalu hari yang cukup menyenangkan."),
    C("Malam ini ia menulis...",
      ["Tiga kalimat jujur tanpa hiasan","sehat",{mental:4,stres:-3,mood:2},N("Hari ini berat. Aku capek dan sempat kesal. Besok aku mau mulai lebih pelan. Tidak puitis, tetapi dadanya terasa sedikit lebih longgar.")],
      ["Satu hal kecil yang masih baik","sehat",{mood:3,mental:3},N("Ia menulis tentang teh hangat dan sendok kuning. Hal baik tidak menghapus capeknya, hanya mengingatkan bahwa hari ini tidak seluruhnya buruk.")],
      ["Surat pendek untuk dirinya besok","sehat",{motivasi:3,mental:3},M("Besok jangan langsung marah sama diri sendiri, ya. Sarapan dulu. Yang lain dipikir sesudah itu.")]),
    N("Jurnal ditutup dan lampu meja dimatikan. Tidur tidak menyelesaikan semuanya, tetapi memberi tubuhnya kesempatan untuk mulai lagi.")] },

  { id:"a-foto-tampil", judul:"Foto yang Agak Miring", lokasi:"ruang-keluarga", npc:"chevyta", fase:["semua"], waktu:["sore","malam"], menit:20, lines:[
    N("Di rak ruang keluarga ada foto Mikayla sesudah tampil, bingkainya miring sedikit. Ia tersenyum lebar di foto itu, walau sanggulnya sudah mulai kendur."),
    M("Bu, kenapa foto yang ini dipajang? Rambutku berantakan, senyumku juga capek."),
    I("Justru itu. Ibu ingat kamu turun panggung langsung cari minum. Foto rapi banyak, yang jujur kayak gini lebih Ibu suka."),
    N("Mikayla mendekat. Di belakang dirinya yang lebih kecil ada tangan ibunya memegang botol air, ikut terekam tanpa sengaja."),
    C("Ia menanggapi dengan...",
      ["Meluruskan bingkainya pelan-pelan","sehat",{ibu:3,mood:3},N("Bingkai jadi lurus, fotonya tetap apa adanya. Mikayla memutuskan sanggul kendur bukan alasan untuk menyembunyikan kenangan baik.")],
      ["Bertanya apa yang ibu ingat hari itu","sehat",{ibu:4,mental:2},I("Kamu gugup sebelum naik, tapi begitu musik mulai, wajahmu berubah. Ibu bangga, sekaligus siap-siap pegang minum.")],
      ["Mengakui ia suka foto itu juga","sehat",{mood:4,ibu:3},M("Iya sih. Kelihatan capek, tapi kelihatan senang juga. Dua-duanya beneran kejadian.")]),
    N("Foto miring itu tetap di rak. Bukan bukti kesempurnaan, melainkan bukti bahwa usaha, capek, dan senang bisa berada dalam satu bingkai.")] },

  { id:"a-lampu-kedip", judul:"Lampu yang Berkedip", lokasi:"ruang-keluarga", npc:"chevyta", fase:["semua"], waktu:["malam"], menit:20, lines:[
    N("Lampu ruang keluarga berkedip dua kali, lalu menyala lagi seolah tidak terjadi apa-apa. Mikayla dan Chevyta sama-sama menatap ke atas."),
    M("Bu, lampunya lagi latihan kedip atau mau mati?"),
    I("Mungkin sudah tua. Kita catat, besok beli gantinya. Malam ini pakai lampu meja saja, jangan naik-naik kursi."),
    N("Mikayla mengambil lampu meja dari kamar. Cahayanya lebih kecil dan hangat, membuat ruang keluarga terasa seperti tenda rahasia."),
    C("Sisa malam mereka pakai untuk...",
      ["Membaca bergantian satu cerita","sehat",{ibu:4,mood:3,fokus:2},N("Chevyta membaca bagian awal, Mikayla melanjutkan dengan suara tokoh yang dibuat-buat. Lampu kecil ternyata cukup untuk dua orang dan satu buku.")],
      ["Menulis daftar belanja besok","sehat",{fokus:3,ibu:2},N("Bohlam masuk daftar paling atas, digarisbawahi dua kali. Di bawahnya Mikayla menambahkan biskuit, dengan alasan yang menurutnya sangat masuk akal.")],
      ["Bercerita tanpa televisi","sehat",{ibu:4,stres:-3},M("Ternyata kalau sepi, aku jadi banyak cerita. Ibu jangan ketiduran dulu, ini bagian pentingnya belum.")]),
    N("Lampu utama akhirnya dimatikan. Malam yang sempat terasa merepotkan berubah jadi malam pelan yang mungkin akan mereka ingat.")] },

  { id:"a-kemangi-1", judul:"Kemangi di Pot Kecil", lokasi:"teras", npc:"chevyta", fase:["semua"], waktu:["pagi","sore"], menit:20, quest:{id:"kemangi-teras",tahap:1,judul:"Kemangi di Teras",total:3}, lines:[
    N("Di teras ada pot kosong dan bibit kemangi dalam gelas plastik. Chevyta sudah menyiapkan tanah, tetapi menyerahkan sendok kebun kecil kepada Mikayla."),
    I("Ini proyek kamu. Ibu bantu, tapi yang nyiram jangan Ibu terus. Tanaman juga tahu siapa yang rajin."),
    M("Kalau aku lupa sehari, dia langsung ngambek tidak, Bu?"),
    I("Daunnya lemas, itu cara dia ngomong. Makanya taruh di tempat yang kamu lewati tiap pagi."),
    C("Mikayla menanamnya dengan...",
      ["Melubangi tanah pelan-pelan","sehat",{fokus:3,ibu:2},N("Ia memindahkan bibit tanpa menarik batangnya. Tanah menempel di jari, dan untuk sekali ini ia tidak buru-buru mencucinya.")],
      ["Memberi nama pada potnya","sehat",{mood:4,ibu:2},M("Namanya Ngi. Kemangi, tapi panggilannya Ngi. Kalau sudah besar, jangan sombong, ya.")],
      ["Menulis jadwal siram di kertas","sehat",{fokus:4,mental:2},N("Kertas kecil ditempel dekat pintu: pagi cek tanah, siram secukupnya. Jadwal sederhana lebih berguna daripada niat besar yang lupa.")]),
    N("Pot kemangi diletakkan di sudut teras yang kena matahari pagi. Kecil sekali, tetapi Mikayla sudah membayangkan daunnya di piring lalapan.")] },

  { id:"a-kemangi-2", judul:"Daun yang Mulai Berani", lokasi:"teras", npc:"chevyta", fase:["semua"], waktu:["pagi","sore"], menit:15, quest:{id:"kemangi-teras",tahap:2,judul:"Kemangi di Teras",total:3}, lines:[
    N("Kemangi di teras sudah lebih tinggi. Daun barunya muncul berpasangan, dan baunya keluar setiap Mikayla menyentuhnya tanpa sengaja."),
    M("Bu, Ngi tumbuh beneran. Aku kira dia cuma pura-pura hidup minggu lalu."),
    I("Karena kamu nyiram. Coba cek tanahnya, jangan asal tuang air kalau masih basah."),
    N("Mikayla menekan tanah dengan ujung jari. Lembap, tetapi tidak becek. Ada satu daun menguning di bawah, kecil dan sudah lemas."),
    C("Ia merawatnya dengan...",
      ["Membuang daun kuning pelan-pelan","sehat",{fokus:3,mental:2},N("Daun kuning lepas mudah. Chevyta bilang tanaman juga perlu melepas bagian yang sudah selesai supaya yang baru dapat tempat.")],
      ["Memutar pot ke arah matahari","sehat",{fokus:2,mood:3},N("Batang yang condong ke satu sisi kini menghadap cahaya lebih rata. Mikayla merasa seperti mengatur formasi, hanya penarinya tidak bergerak.")],
      ["Menghitung daun barunya","sehat",{mood:3,fokus:3},M("Kemarin delapan, sekarang dua belas. Ngi rajin juga, padahal kerjanya cuma diam di teras.")]),
    N("Ia menyiram sedikit saja, sesuai kebutuhan tanahnya. Merawat ternyata bukan soal memberi sebanyak-banyaknya, melainkan memperhatikan.")] },

  { id:"a-kemangi-3", judul:"Panen Pertama Ngi", lokasi:"teras", npc:"chevyta", fase:["semua"], waktu:["siang","sore"], menit:20, quest:{id:"kemangi-teras",tahap:3,judul:"Kemangi di Teras",total:3}, item:{id:"daun-kemangi-pertama",nama:"Kemangi Panen Pertama"}, lines:[
    N("Kemangi sudah rimbun sampai menutupi bibir pot. Chevyta membawa piring kecil dan gunting dapur, lalu menatap Mikayla menunggu izin."),
    I("Yang punya tanaman siapa? Ibu tidak mau panen tanpa izin pemiliknya."),
    M("Boleh, tapi jangan habis semua. Ngi harus tetap kelihatan kayak Ngi, bukan tinggal batang sedih."),
    I("Tenang, kita petik ujungnya saja. Nanti dia malah tumbuh cabang baru kalau dirawat benar."),
    C("Mikayla memetik sambil...",
      ["Memilih daun paling wangi","sehat",{mood:4,ibu:3,kenyang:2},N("Bau kemangi menempel di jarinya. Di meja makan, daun itu menemani nasi dan lauk, dan rasanya terasa lebih istimewa karena ia tahu asal-usulnya.")],
      ["Menyisakan bagian untuk tumbuh lagi","sehat",{mental:3,fokus:3},N("Potnya tetap hijau sesudah dipanen. Mikayla puas karena berhasil mengambil secukupnya tanpa menghabiskan semuanya sekaligus.")],
      ["Meminta ibu mengajari sambal sederhana","sehat",{ibu:4,fokus:2},I("Boleh, tapi kamu yang cuci daunnya. Sambalnya jangan pedas-pedas, Ibu tahu batas beranimu.")]),
    N("Panen pertama tidak banyak, hanya segenggam daun. Namun Mikayla makan sambil tersenyum, bangga pada hal kecil yang tumbuh karena dirawat.")] },

  { id:"a-jemuran-hujan", judul:"Jemuran dan Awan Gelap", lokasi:"teras", npc:"chevyta", fase:["semua"], waktu:["siang","sore"], cuaca:["berawan","gerimis","hujan"], menit:15, lines:[
    N("Awan gelap datang lebih cepat daripada perkiraan. Jemuran di teras bergoyang ditiup angin, dan tetes pertama jatuh tepat di lengan Mikayla."),
    I("Kayla, jemuran! Yang kering dulu, jangan yang paling gampang dijangkau saja."),
    M("Siap! Aku tim penyelamat baju. Seragam dulu, baru handuk!"),
    N("Mereka bergerak cepat di antara tali jemuran. Satu jepitan jatuh, kaus kaki hampir tertinggal, dan hujan mulai terdengar di atap tetangga."),
    C("Melawan hujan yang datang, Mikayla membantu dengan...",
      ["Mengangkat seragam dan kostum latihan","sehat",{ibu:3,stamina:2,fokus:3},N("Seragam selamat sebelum basah. Ia memeluk tumpukan pakaian kering seperti membawa harta, lalu berlari kecil masuk rumah.")],
      ["Mengecek jepitan yang tertinggal","sehat",{fokus:4,ibu:2},N("Di ujung tali masih ada satu kaus kaki basah sebelah. Mikayla mengambilnya dan mengaku tim penyelamat memang harus teliti sampai akhir.")],
      ["Melipat yang kering di ruang keluarga","sehat",{ibu:4,mood:2},I("Nah, sekalian dilipat. Kalau cuma ditumpuk, besok kita cari-carian lagi sambil buru-buru.")]),
    N("Hujan turun deras sesaat sesudah pintu ditutup. Mikayla dan ibunya tertawa karena menang tipis melawan cuaca sore itu.")] },

  { id:"a-janji-pagi", judul:"Janji Bangun Tanpa Drama", lokasi:"teras", npc:"chevyta", fase:["semua"], waktu:["malam"], menit:15, janji:{id:"bangun-tanpa-drama",teks:"Bangun dan bersiap tanpa menunda besok pagi",hariLagi:1}, lines:[
    N("Di teras, udara malam sudah lebih sejuk. Chevyta mengunci pagar sementara Mikayla menguap untuk ketiga kalinya dalam satu menit."),
    I("Besok pagi kita berangkat lebih awal. Kamu mau Ibu bangunkan berapa kali?"),
    M("Sekali aja. Beneran. Tapi kalau aku bilang lima menit lagi, Ibu jangan percaya."),
    I("Janji yang jujur. Kalau begitu tidur sekarang, jangan buka buku cerita lalu bilang satu halaman saja."),
    C("Mikayla menyiapkan paginya dengan...",
      ["Meletakkan seragam di kursi","sehat",{fokus:3,tidur:3,ibu:2},N("Seragam, kaus kaki, dan tas berjajar rapi. Pagi besok tidak perlu dimulai dengan berburu barang di seluruh kamar.")],
      ["Mengatur alarm jauh dari tempat tidur","sehat",{mental:3,fokus:2},M("Kalau alarmnya jauh, aku harus berdiri. Kejam sih, tapi mungkin itu yang aku butuhkan.")],
      ["Minum air lalu langsung tidur","sehat",{tidur:5,hidrasi:3,stamina:2},N("Ia menahan keinginan membaca satu halaman yang biasanya berubah jadi dua puluh. Lampu mati, dan tubuhnya berterima kasih.")]),
    N("Janji kecil itu tidak terdengar hebat, tetapi menepatinya besok akan membuat seluruh pagi terasa lebih ringan.")] },

  { id:"a-tas-besok", judul:"Tas untuk Besok", lokasi:"kamar", npc:"chevyta", fase:["sd","smp"], waktu:["malam"], menit:20, lines:[
    N("Jadwal pelajaran ditempel di dinding, tetapi tas Mikayla masih berisi buku hari ini, bungkus permen, dan penghapus yang bukan miliknya."),
    M("Bu, penghapus ini punya siapa ya? Kemarin pinjam, terus kebawa. Besok aku balikin."),
    I("Bagus, jangan sampai jadi koleksi. Sekalian cek PR dan botol minum, jangan cuma buku yang kelihatan."),
    N("Mikayla mengeluarkan semuanya ke lantai. Tas yang tadinya penuh ternyata separuhnya barang yang tidak perlu ikut ke sekolah."),
    C("Ia membereskannya dengan...",
      ["Mengecek jadwal satu per satu","sehat",{fokus:5,mental:2},N("Buku masuk sesuai urutan pelajaran. Ia bahkan menemukan lembar tugas yang terselip di buku gambar sejak dua hari lalu.")],
      ["Menyiapkan botol dan kotak bekal","sehat",{hidrasi:2,ibu:3,fokus:3},I("Botol dicuci, kotak bekal di dapur. Besok pagi tinggal isi, tidak pakai acara mencari tutupnya.")],
      ["Menulis pengingat mengembalikan penghapus","sehat",{mental:3,fokus:3},N("Kertas kecil ditempel di tas: balikin penghapus. Mikayla tahu ingatannya bagus untuk gerakan tari, tetapi barang kecil sering lolos.")]),
    N("Tas ditutup dan diletakkan dekat pintu kamar. Besok belum datang, tetapi sebagian bebannya sudah selesai malam ini.")] },

  { id:"a-bubur-cedera", judul:"Bubur di Hari Istirahat", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["pagi","siang"], syarat:{cedera:true}, menit:25, lines:[
    N("Mikayla duduk dengan kaki diluruskan di kursi lain, menatap dapur dari meja makan. Chevyta mengaduk bubur ayam pelan-pelan supaya tidak gosong di dasar."),
    M("Bu, aku bosen duduk. Aku boleh bantu motong daun bawang dari sini tidak?"),
    I("Boleh yang ringan dan duduk. Tapi jangan diam-diam berdiri karena merasa sudah enakan. Istirahat itu bagian dari sembuh."),
    N("Cedera membuat hari terasa panjang. Bukan hanya nyerinya, melainkan rasa tertinggal setiap kali ia membayangkan teman-temannya berlatih."),
    C("Sambil menunggu bubur, Mikayla...",
      ["Mengakui ia takut tertinggal","sehat",{ibu:5,mental:3,stres:-3},I("Takut itu wajar. Tapi maksa badan tidak bikin kamu cepat kembali. Kita pelan-pelan, Ibu temenin.")],
      ["Memotong daun bawang sambil duduk","sehat",{fokus:3,mood:2,ibu:2},N("Potongannya tidak sama besar, tetapi ia merasa berguna lagi. Chevyta menaburkannya di atas bubur tanpa mengoreksi satu pun.")],
      ["Makan sampai habis tanpa buru-buru","sehat",{kenyang:6,stamina:3,mood:2},N("Bubur hangat mengisi perutnya. Tubuh yang sedang pulih tetap butuh makan cukup, tidur cukup, dan kesabaran yang tidak selalu mudah.")]),
    N("Hari istirahat tidak berubah jadi hari menyenangkan, tetapi bubur buatan ibu membuatnya jauh lebih bisa dilewati.")] },

  { id:"a-kaki-bantal", judul:"Bantal Tinggi dan Buku Cerita", lokasi:"ruang-keluarga", npc:"chevyta", fase:["semua"], waktu:["siang","sore"], syarat:{cedera:true}, menit:30, lines:[
    N("Sofa ruang keluarga berubah jadi markas istirahat: bantal untuk kaki, botol minum di meja, dan buku cerita yang belum selesai sejak minggu lalu."),
    I("Kamu di sini dulu. Kalau butuh apa-apa panggil, jangan jalan sendiri cuma karena tidak enak minta tolong."),
    M("Aku tidak enak, Bu. Ibu jadi bolak-balik terus."),
    I("Ibu lebih tidak enak kalau kamu maksa lalu nyerinya tambah. Minta tolong itu bukan manja, itu tahu keadaan."),
    C("Mikayla mengisi waktu dengan...",
      ["Membaca sampai bab berikutnya","sehat",{fokus:3,stres:-3,mood:3},N("Cerita membawanya jauh dari sofa untuk sementara. Ketika buku ditutup, kakinya masih perlu istirahat, tetapi kepalanya tidak sepenuh tadi.")],
      ["Menghafal hitungan tanpa bergerak","sehat",{fokus:4,motivasi:2},N("Ia menghitung musik dalam hati dan membayangkan formasi. Ringan, tanpa memaksa tubuh, dan berhenti ketika mulai lelah.")],
      ["Meminta ibu duduk menemani","sehat",{ibu:5,mood:3},M("Bu, duduk sini sebentar aja. Aku cerita bukunya, Ibu tidak usah ngapa-ngapain.")]),
    N("Pemulihan memang lambat dan membosankan. Namun sore itu Mikayla belajar bahwa berhenti bukan berarti menyerah.")] },

  { id:"a-ketukan-ibu", judul:"Ketukan Pelan di Pintu", lokasi:"kamar", npc:"chevyta", fase:["semua"], waktu:["sore","malam"], syarat:{moodMaks:40}, menit:25, lines:[
    N("Mikayla sudah lama diam di kamar. Chevyta mengetuk pelan, tidak langsung masuk, lalu menunggu sampai ada jawaban dari dalam."),
    I("Ibu bawa air. Boleh masuk, atau Ibu taruh di depan pintu saja?"),
    M("Masuk aja, Bu. Tapi aku lagi tidak tahu mau cerita apa."),
    I("Tidak harus cerita sekarang. Ibu duduk sebentar, kamu minum dulu. Diam berdua juga boleh."),
    C("Sesudah beberapa menit, Mikayla...",
      ["Menceritakan bagian tersulit hari ini","sehat",{ibu:5,stres:-4,mental:3},N("Kata-katanya keluar tidak berurutan. Chevyta tidak memotong, hanya mengangguk dan sesekali mengusap tangan anaknya.")],
      ["Meminta dipeluk tanpa banyak bicara","sehat",{ibu:5,mood:3,stres:-3},N("Pelukan itu lama dan tenang. Mikayla menangis sedikit, lalu napasnya perlahan kembali teratur di bahu ibunya.")],
      ["Mengajak ibu makan camilan di dapur","sehat",{kenyang:3,mood:3,ibu:3},M("Aku lapar ternyata. Mungkin sedihnya tambah besar karena perutku kosong dari tadi.")]),
    N("Mood-nya tidak langsung cerah, tetapi ia tidak lagi menanggungnya sendirian di balik pintu kamar yang tertutup.")] },

  { id:"a-bekal-teman", judul:"Roti Cadangan untuk Rani", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["pagi","siang"], menit:15, lines:[
    N("Mikayla memasukkan roti cokelat kedua ke tas bekal. Chevyta melihatnya, lalu mengangkat alis tanpa langsung bertanya."),
    M("Ini buat Rani, Bu. Kemarin dia lupa bekal, terus cuma minum. Aku tidak enak lihatnya."),
    I("Boleh berbagi. Tapi bekalmu sendiri tetap cukup, ya? Baik sama teman jangan sampai kamu yang kelaparan."),
    N("Mikayla memeriksa kotaknya: nasi, lauk, buah kecil, dan air. Roti cadangan memang tambahan, bukan mengambil jatah makannya sendiri."),
    C("Ia menyiapkannya dengan...",
      ["Membungkus roti terpisah rapi","sehat",{kelompok:3,ibu:2,mood:3},N("Roti dibungkus bersih dan diberi nama Rani kecil di selotip. Sederhana, tetapi Mikayla senang membayangkan temannya bisa ikut makan.")],
      ["Menambah satu buah kecil","sehat",{kelompok:3,mood:2},I("Ambil jeruk yang itu. Kalau mau berbagi, sekalian yang bener, jangan sisa yang sudah penyok.")],
      ["Berjanji tidak memaksa Rani menerima","sehat",{mental:3,kelompok:2},M("Aku tawarin biasa aja. Kalau dia bawa bekal hari ini, rotinya bisa buat pulang atau dibagi lagi.")]),
    N("Tas bekal jadi sedikit lebih berat, tetapi hati Mikayla terasa ringan. Berbagi paling enak ketika tidak ada yang dikorbankan.")] },

  { id:"a-kostum-gantung", judul:"Kostum Jangan Dilipat Dulu", lokasi:"kamar", npc:"chevyta", fase:["semua"], waktu:["malam"], menit:20, lines:[
    N("Kostum latihan dan kain-kain kecil baru pulang dari sanggar. Mikayla hampir memasukkannya ke tas ketika Chevyta menahan tangannya pelan."),
    I("Angin-anginkan dulu. Kalau langsung dilipat waktu masih lembap, baunya nanti yang tampil duluan."),
    M("Bu, itu kalimat yang akan aku ingat selamanya."),
    I("Bagus. Gantung rapi, cek kancing dan jahitan. Besok lebih gampang kalau malam ini tidak asal tumpuk."),
    C("Mikayla memeriksanya dengan...",
      ["Menghitung aksesori kecil satu per satu","sehat",{fokus:5,ibu:2},N("Satu jepit hampir tertinggal di kantong tas. Ia memasukkannya ke kotak khusus dan merasa diselamatkan dari panik di hari tampil.")],
      ["Menandai jahitan yang perlu diperbaiki","sehat",{fokus:4,mental:2},N("Benang longgar diberi peniti kecil sebagai tanda. Bukan untuk dipakai begitu saja, melainkan supaya tidak lupa diperbaiki.")],
      ["Bertanya cara mencuci kainnya","sehat",{ibu:3,fokus:3},I("Pelan-pelan, jangan disikat kayak keset. Kostum itu teman kerja kamu, rawat yang benar.")]),
    N("Kostum tergantung rapi di belakang pintu. Kamar berbau sabun dan kain bersih, dan Mikayla bisa tidur tanpa daftar panik.")] },

  { id:"a-es-teh-teras", judul:"Es Teh Sesudah Panas", lokasi:"teras", npc:"chevyta", fase:["semua"], waktu:["siang","sore"], cuaca:["panas","cerah"], menit:20, lines:[
    N("Matahari membuat teras terang menyilaukan. Chevyta keluar membawa es teh, gelasnya berembun, dan duduk di bayangan paling sejuk."),
    I("Istirahat dulu. Dari tadi kamu bergerak terus. Panas begini, minum jangan nunggu haus banget."),
    M("Esnya bunyi enak, Bu. Kayak hadiah kecil buat orang yang kepanasan."),
    N("Mikayla menempelkan gelas dingin ke pipi sebentar, lalu tertawa karena embunnya menetes ke dagu."),
    C("Di teras itu ia...",
      ["Minum pelan sampai separuh","sehat",{hidrasi:6,stamina:3,stres:-2},N("Tenggorokannya lega. Kepala yang tadi terasa berat oleh panas perlahan jadi lebih jernih dan tidak mudah kesal.")],
      ["Mengipas ibu dengan kipas tangan","sehat",{ibu:4,mood:3},I("Wah, Ibu dapat angin pribadi. Jangan kencang-kencang, nanti teh Ibu ikut latihan tari.")],
      ["Memindahkan pot dari matahari langsung","sehat",{fokus:3,mood:2},N("Pot kemangi digeser ke bayangan. Mikayla merasa semua yang hidup di rumah ini memang butuh jeda dari panas.")]),
    N("Es teh habis, tetapi mereka masih duduk sebentar. Tidak semua istirahat harus menunggu tubuh benar-benar kelelahan.")] },

  { id:"a-hadiah-1", judul:"Rencana Rahasia di Kamar", lokasi:"kamar", fase:["semua"], waktu:["malam"], menit:15, quest:{id:"hadiah-untuk-ibu",tahap:1,judul:"Hadiah Kecil untuk Ibu",total:3}, lines:[
    N("Celengan dibuka di atas kasur, koin dan uang kertas kecil disusun berdasarkan nilai. Mikayla menghitung dua kali karena hasil pertama terasa terlalu bagus."),
    M("Cukup buat bunga kecil sama kue. Tidak usah besar, yang penting Ibu senang."),
    N("Ia membayangkan wajah Chevyta menerima hadiah tanpa alasan khusus. Bukan ulang tahun, bukan hari besar, hanya terima kasih yang selama ini sering tertunda."),
    N("Di kertas kecil ia menulis rencana: pasar, bunga segar, kue yang ibu suka, pulang sebelum bunga layu. Lalu kertas itu diselipkan di jurnal."),
    C("Ia menyiapkan kejutan dengan...",
      ["Memisahkan uang hadiah di amplop","sehat",{fokus:4,ibu:3,motivasi:2},N("Amplop cokelat diberi tanda bintang kecil. Uang jajan besok tetap terpisah, jadi rencana baik ini tidak membuat ia kelaparan.")],
      ["Menulis kartu terima kasih pendek","sehat",{ibu:4,mental:3},N("Tulisannya dihapus tiga kali. Akhirnya sederhana saja: terima kasih sudah selalu nemenin. Justru itu yang paling jujur.")],
      ["Meminta Rani menemani ke pasar","sehat",{kelompok:3,mood:3},M("Kalau sendiri aku bisa bingung milih bunga. Rani pasti punya pendapat, walaupun pendapatnya banyak banget.")]),
    N("Rencana rahasia selesai. Mikayla tidur dengan senyum kecil, membayangkan bunga yang belum dibeli sudah ada di meja dapur.")] },

  { id:"a-makan-berdua", judul:"Lauk Sederhana, Cerita Panjang", lokasi:"dapur", npc:"chevyta", fase:["semua"], waktu:["malam"], menit:30, lines:[
    N("Makan malam hari itu hanya nasi, sayur bening, tempe goreng, dan sambal sedikit. Tidak ada yang istimewa di meja, kecuali waktu yang tidak diburu-buru."),
    I("Hari ini Ibu mau dengar cerita yang tidak penting. Yang penting-penting biasanya kamu lapor sendiri."),
    M("Cerita tidak penting ya? Tadi ada cicak di kelas, terus semua orang pura-pura berani padahal mundur bareng."),
    N("Chevyta tertawa sampai harus meletakkan sendok. Mikayla melanjutkan cerita dengan detail yang mungkin dibesarkan sedikit demi penonton satu orang itu."),
    C("Obrolan meja makan berlanjut ke...",
      ["Hal lucu di sanggar","sehat",{ibu:4,mood:4},M("Kak Lia bilang wajah kami jangan tegang. Terus Salsa senyum terlalu lebar sampai kami semua ketawa dan ulang dari awal.")],
      ["Rencana akhir pekan sederhana","sehat",{ibu:3,motivasi:3},N("Mereka membicarakan pasar pagi dan masak bersama. Rencana kecil yang mungkin benar-benar terjadi terasa lebih hangat daripada janji besar.")],
      ["Pertanyaan tentang hari ibu","sehat",{ibu:5,mental:3},N("Chevyta sempat kaget ditanya balik. Lalu ia bercerita tentang harinya, dan Mikayla mendengarkan seperti ibunya selalu mendengarkannya.")]),
    N("Piring kosong, cerita belum habis. Kadang keluarga memang dibangun dari makan malam biasa yang diulang dengan penuh perhatian.")] },

  { id:"a-pasar-1", judul:"Daftar Belanja di Tangan", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi"], menit:30, quest:{id:"belanja-bumbu-ibu",tahap:1,judul:"Belanja Bumbu untuk Ibu",total:3}, lines:[
    N("Pasar pagi sudah ramai oleh suara timbangan, kantong plastik, dan penjual yang menawarkan sayur. Mikayla memegang daftar ibunya erat-erat supaya tidak tertukar dengan struk lama."),
    L("Penjual pasar","Cari apa, Dik? Bawangnya baru datang, masih kering. Daftarnya boleh Ibu lihat biar tidak ada yang kelewat?"),
    M("Boleh. Tapi aku mau coba cari sendiri dulu. Bawang merah, bawang putih, telur, kemiri... kemiri yang mana ya?"),
    N("Penjual itu tersenyum dan menunjuk deretan toples bumbu. Semuanya cokelat, kecil, dan menurut Mikayla sengaja mirip untuk menguji anak yang baru belajar belanja."),
    C("Mikayla mulai dengan...",
      ["Membaca daftar keras-keras pelan","sehat",{fokus:4,mental:2},N("Satu per satu barang masuk kantong dan dicoret dari daftar. Cara itu lambat sedikit, tetapi jauh lebih tenang daripada menebak-nebak.")],
      ["Bertanya beda kemiri dan ketumbar","sehat",{fokus:3,mood:3},L("Penjual pasar","Kemiri lebih besar, warnanya pucat. Ketumbar kecil-kecil. Tidak apa-apa tanya, daripada pulang bawa bumbu salah.")],
      ["Memilih bawang yang kering","sehat",{fokus:3,ibu:2},N("Ia mengingat pesan ibunya: jangan yang lembek. Penjual mengangguk melihat pilihannya, dan Mikayla merasa naik tingkat jadi pembeli sungguhan.")]),
    N("Kantong pertama terisi. Daftar masih menyisakan beberapa barang, dan pasar terasa sedikit kurang menakutkan daripada saat ia masuk.")] },

  { id:"a-pasar-2", judul:"Kemiri Bukan Ketumbar", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi","siang"], menit:25, quest:{id:"belanja-bumbu-ibu",tahap:2,judul:"Belanja Bumbu untuk Ibu",total:3}, lines:[
    N("Di lapak bumbu, bau rempah bercampur jadi satu: kunyit, jahe, daun salam, dan sesuatu yang membuat hidung Mikayla gatal."),
    M("Bu, kemirinya sedikit aja. Ibu saya bilang jangan kebanyakan, nanti toplesnya tidak muat."),
    L("Penjual pasar","Segini cukup. Kamu yang belanja sendiri? Pinter, daftarnya juga rapi. Biasanya anak-anak cuma ingat jajannya."),
    N("Mikayla menahan senyum bangga. Padahal di daftar paling bawah, dengan tulisan lebih kecil, memang ada kata kue yang ia tambahkan sendiri."),
    C("Sambil bumbu ditimbang, ia...",
      ["Mengecek sisa uang belanja","sehat",{fokus:5,mental:2},N("Uang dihitung di dalam dompet kecil, tidak dikeluarkan semua. Masih cukup untuk telur dan mungkin satu kue, asal tidak kalap.")],
      ["Bertanya cara menyimpan daun salam","sehat",{fokus:3,ibu:2},L("Penjual pasar","Keringkan dulu, simpan di toples rapat. Bilang sama ibumu, ini daunnya masih bagus, jangan ditinggal di kantong basah.")],
      ["Memastikan tidak ada bumbu yang tertukar","sehat",{fokus:4,mood:2},M("Kemiri besar pucat, ketumbar kecil. Aku hafal sekarang. Besok-besok aku tidak panik lagi di depan toples.")]),
    N("Kantong bumbu diikat rapi. Mikayla mencoret baris berikutnya dan berjalan ke lapak telur dengan langkah lebih percaya diri.")] },

  { id:"a-pasar-3", judul:"Kembalian yang Harus Pas", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi","siang"], menit:20, quest:{id:"belanja-bumbu-ibu",tahap:3,judul:"Belanja Bumbu untuk Ibu",total:3}, lines:[
    N("Telur sudah dibungkus hati-hati di bagian atas kantong. Penjual menghitung kembalian, sementara Mikayla ikut menghitung dalam hati dengan wajah sangat serius."),
    L("Penjual pasar","Ini kembaliannya. Hitung lagi ya, Dik, tidak apa-apa. Pembeli yang teliti itu bagus."),
    M("Sebentar... iya, pas. Terima kasih. Aku tadi takut salah hitung terus Ibu nanya di rumah."),
    N("Daftar belanja kini penuh coretan. Semua barang ada, telur belum pecah, dan uang kembalian masuk dompet tanpa tercecer."),
    C("Sebelum pulang, Mikayla...",
      ["Membeli satu kue untuk berdua","sehat",{ibu:3,mood:3,kenyang:2},N("Kue dipilih yang masih hangat dan dibungkus terpisah. Hadiah kecil dari sisa uang yang memang sudah diizinkan ibunya.")],
      ["Mengecek kantong sekali lagi","sehat",{fokus:5,mental:2},N("Bawang, bumbu, telur, sabun. Ia menyebut semuanya pelan-pelan, lalu mengangguk seperti petugas yang menyelesaikan tugas penting.")],
      ["Berterima kasih pada penjual","sehat",{mood:3,mental:2},L("Penjual pasar","Sama-sama. Nanti kalau belanja lagi, bawa daftar kayak tadi. Ibu di sini senang lihat anak yang siap.")]),
    N("Di rumah, Chevyta memeriksa belanjaan dan tersenyum. Bukan hanya karena lengkap, melainkan karena Mikayla pulang dengan cerita dan rasa percaya diri.")] },

  { id:"a-pasar-sayur", judul:"Sayur yang Masih Segar", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi"], menit:20, lines:[
    N("Bayam dan kangkung ditumpuk hijau di lapak sayur, sebagian masih basah oleh air semprotan. Mikayla bingung membedakan segar sungguhan dan sekadar basah."),
    M("Bu, kalau sayurnya basah berarti segar, ya? Atau cuma habis disiram biar kelihatan semangat?"),
    L("Penjual pasar","Lihat batangnya, Dik. Yang segar masih keras, daunnya tidak lemas. Nih, pegang yang ini sama yang itu."),
    N("Mikayla membandingkan dua ikat bayam. Satu tegak, satu terkulai seperti mengantuk. Perbedaannya ternyata jelas sesudah ditunjukkan."),
    C("Ia memilih sayur dengan...",
      ["Mengambil ikat yang batangnya keras","sehat",{fokus:4,ibu:2},N("Bayam pilihan masuk kantong. Mikayla merasa baru mempelajari ilmu rahasia orang pasar yang akan berguna setiap minggu.")],
      ["Bertanya sayur apa yang enak disop","sehat",{fokus:3,mood:2},L("Penjual pasar","Wortel sama buncis lagi bagus. Kalau ibumu masak sop, seledrinya jangan lupa, itu yang bikin wangi.")],
      ["Tidak membeli terlalu banyak","sehat",{mental:3,fokus:3},M("Cukup buat hari ini sama besok. Kalau kebanyakan, nanti sayurnya sedih di kulkas.")]),
    N("Penjual mengikat kantongnya dan menambahkan seledri kecil. Mikayla pulang membawa sayur segar dan pelajaran yang tidak ada di buku sekolah.")] },

  { id:"a-pasar-pisang", judul:"Sesisir Pisang Matang", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi","siang"], menit:20, lines:[
    N("Pisang kuning digantung berderet di lapak buah. Ada yang masih hijau di ujung, ada yang berbintik cokelat dan baunya manis dari jauh."),
    L("Penjual pasar","Buat digoreng atau dimakan langsung, Dik? Beda matangnya. Yang bintik itu manis, tapi jangan disimpan lama."),
    M("Buat pisang goreng. Ibu saya bisa bikin tepungnya renyah, tapi resepnya selalu bilang secukupnya."),
    N("Penjual tertawa dan menurunkan sesisir pisang yang matang merata. Mikayla memeriksanya seolah ia benar-benar tahu semua rahasia pisang."),
    C("Di lapak buah, ia memutuskan...",
      ["Mengambil yang matang untuk sore ini","sehat",{mood:3,kenyang:2,ibu:2},N("Pisang dibungkus koran supaya tidak memar. Mikayla sudah membayangkan dapur berbau gorengan hangat sesudah ia pulang.")],
      ["Menambah jeruk untuk bekal","sehat",{kenyang:3,fokus:2},N("Jeruk kecil dipilih yang kulitnya mulus. Bekal besok akan punya buah, bukan hanya nasi dan lauk yang itu-itu saja.")],
      ["Bertanya cara menyimpan pisang","sehat",{fokus:3,mental:2},L("Penjual pasar","Jangan masuk kulkas kalau belum matang bener. Taruh di meja saja, jauhkan dari yang sudah terlalu lembek.")]),
    N("Kantong buah terasa berat menyenangkan. Belanja makanan ternyata juga soal membayangkan siapa yang akan menikmatinya di rumah.")] },

  { id:"a-pasar-hujan", judul:"Pasar Sesudah Hujan", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi","siang"], cuaca:["hujan","gerimis"], menit:25, lines:[
    N("Lantai pasar basah dan licin sesudah hujan. Terpal meneteskan air di sudut-sudutnya, dan semua orang berjalan lebih pelan sambil memegang kantong."),
    L("Penjual pasar","Hati-hati, Dik, sebelah situ licin. Jalan yang kering saja, tidak usah buru-buru."),
    M("Terima kasih, Bu. Sepatuku sudah hampir jadi perahu dari tadi."),
    N("Mikayla memindahkan kantong telur ke tangan yang lebih aman. Ia tidak mau belanjaan ibunya berakhir jadi telur pecah di tengah pasar."),
    C("Ia menyelesaikan belanja dengan...",
      ["Berjalan pelan di jalur kering","sehat",{fokus:4,stamina:2},N("Langkahnya pendek-pendek dan hati-hati. Lambat sedikit jauh lebih baik daripada terpeleset membawa telur dan sayur.")],
      ["Berteduh sampai hujan reda","sehat",{stres:-3,mood:2},N("Di bawah terpal lapak, ia mengobrol dengan penjual tentang harga cabai dan kucing pasar yang tidur di kardus.")],
      ["Membeli kantong tambahan yang kuat","sehat",{fokus:3,mental:2},M("Kantong basah ini kelihatan mau menyerah. Kita ganti sebelum bawangnya kabur semua.")]),
    N("Hujan reda, pasar kembali berisik. Mikayla pulang dengan sepatu basah, belanjaan utuh, dan cerita tentang kucing kardus.")] },

  { id:"a-pasar-kue", judul:"Kue Warna-Warni", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi"], menit:20, lines:[
    N("Lapak kue tradisional penuh warna: klepon hijau, lapis merah putih, onde-onde berwijen, dan nagasari dibungkus daun pisang."),
    M("Bu, ini susah. Semuanya kelihatan enak, uang jajanku cuma cukup buat dua."),
    L("Penjual pasar","Pilih yang paling kamu pengin hari ini. Besok pasar masih di sini, kuenya tidak kabur ke kota lain."),
    N("Mikayla menatap klepon, lalu lapis, lalu kembali ke klepon. Keputusan kecil bisa terasa sangat besar kalau perut ikut berpendapat."),
    C("Akhirnya ia memilih...",
      ["Klepon untuk dirinya, lapis untuk ibu","sehat",{ibu:3,mood:4,kenyang:3},N("Dua kue dibungkus terpisah. Mikayla menahan diri tidak memakan jatah ibunya di jalan, walau bau daun pandannya menggoda.")],
      ["Onde-onde yang masih hangat","sehat",{mood:3,kenyang:3},M("Yang hangat aja. Kalau ditunda, nanti aku kepikiran terus sampai rumah.")],
      ["Bertanya nama kue yang belum ia kenal","sehat",{fokus:3,mood:2},L("Penjual pasar","Itu cenil, yang itu lupis. Makanan pasar banyak, Dik, pelan-pelan saja kenalnya.")]),
    N("Kue masuk kantong kecil di tangan. Pasar memang tempat belanja, tetapi juga tempat belajar bahwa pilihan enak tidak harus semuanya hari ini.")] },

  { id:"a-kantong-robek", judul:"Kantong yang Hampir Menyerah", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi","siang"], menit:15, lines:[
    N("Kantong belanja Mikayla mulai robek di sudut. Satu bawang mengintip keluar, siap melarikan diri ke lantai pasar."),
    M("Jangan sekarang. Kita sudah hampir selesai, masa bawangnya mau jalan-jalan sendiri."),
    L("Penjual pasar","Sini, Dik, Ibu dobelin kantongnya. Yang berat di bawah, telur tetap di atas, ya."),
    N("Penjual membantu memindahkan barang tanpa membuat Mikayla merasa bodoh. Kantong baru jauh lebih kuat dan pegangannya tidak memotong jari."),
    C("Mikayla menanggapi dengan...",
      ["Berterima kasih dan membeli seledri","sehat",{mood:3,ibu:2},N("Seledri memang ada di daftar. Ia senang bisa membelinya di lapak orang yang baru saja menyelamatkan bawangnya.")],
      ["Mengatur ulang isi kantong","sehat",{fokus:4,mental:2},N("Barang berat di bawah, yang mudah pecah di atas. Prinsip sederhana yang akan ia ingat setiap belanja berikutnya.")],
      ["Berjanji membawa tas kain lain kali","sehat",{mental:3,fokus:2},M("Di rumah ada tas kain Ibu. Besok-besok aku bawa, biar tidak drama kantong robek lagi.")]),
    N("Belanjaan selamat sampai pintu pasar. Bawang yang tadi ingin kabur kini diam di dasar kantong, kalah oleh persiapan yang lebih baik.")] },

  { id:"a-hadiah-2", judul:"Bunga untuk Ibu", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi","siang"], menit:25, quest:{id:"hadiah-untuk-ibu",tahap:2,judul:"Hadiah Kecil untuk Ibu",total:3}, lines:[
    N("Lapak bunga di sudut pasar berbau segar dan basah. Mawar, aster, dan bunga matahari kecil berdiri di ember-ember berisi air."),
    M("Bu, bunga buat ibu saya. Tidak usah besar, tapi yang awet beberapa hari. Uang saya segini."),
    L("Penjual pasar","Aster saja, Dik, warnanya cerah dan tahan. Ibu rangkaiin kecil yang rapi, tidak usah mahal-mahal."),
    N("Mikayla melihat penjual memotong tangkai dan membungkusnya dengan kertas cokelat. Rangkaian kecil itu tiba-tiba terlihat seperti hadiah sungguhan."),
    C("Ia melengkapi hadiah dengan...",
      ["Memilih aster kuning dan ungu","sehat",{ibu:3,mood:4},N("Kuningnya cerah seperti selendang, ungunya membuat rangkaian tidak terlalu ramai. Mikayla memegangnya tegak seperti membawa obor kecil.")],
      ["Membeli kue kesukaan ibu","sehat",{ibu:4,mood:3},N("Kue dibungkus terpisah dari bunga. Kejutan yang bisa dilihat dan dimakan, menurut Mikayla, adalah kejutan yang lengkap.")],
      ["Bertanya cara merawat bunganya","sehat",{fokus:3,ibu:2},L("Penjual pasar","Sampai rumah langsung masuk air bersih. Potong ujungnya sedikit, jangan taruh kena matahari langsung.")]),
    N("Bunga di tangan, kartu di tas, kue di kantong. Rencana rahasia Mikayla tinggal satu langkah lagi: pulang dan tidak membocorkannya di pintu.")] },

  { id:"a-hadiah-3", judul:"Bukan Hari Apa-Apa", lokasi:"ruang-keluarga", npc:"chevyta", fase:["semua"], waktu:["siang","sore"], menit:20, sekali:true, quest:{id:"hadiah-untuk-ibu",tahap:3,judul:"Hadiah Kecil untuk Ibu",total:3}, lines:[
    N("Mikayla masuk rumah dengan bunga disembunyikan di belakang punggung, cara yang sebenarnya tidak menyembunyikan apa pun karena bunganya lebih tinggi dari bahunya."),
    I("Itu apa di belakang kamu? Tanaman baru tumbuh dari punggung?"),
    M("Bu, pura-pura tidak lihat dulu. Ini kejutan. Bukan ulang tahun, bukan hari apa-apa. Aku cuma mau bilang terima kasih."),
    N("Chevyta menerima bunga dan kartu kecil itu. Ia membaca kartunya pelan-pelan, lalu diam sebentar lebih lama daripada biasanya."),
    C("Sesudah kartu dibaca, Mikayla...",
      ["Memeluk ibunya erat","sehat",{ibu:6,mood:5},I("Terima kasih, Sayang. Ibu senang banget. Bukan karena bunganya saja, tapi karena kamu mikirin Ibu.")],
      ["Menyiapkan vas dan air bersih","sehat",{ibu:4,fokus:3},N("Bunga masuk vas di meja ruang keluarga. Rumah yang sama tiba-tiba terasa lebih cerah hanya oleh aster kuning dan ungu.")],
      ["Membuka kue untuk dimakan berdua","sehat",{ibu:4,kenyang:3,mood:4},M("Kuene juga buat Ibu, tapi kalau Ibu mau berbagi, aku tidak akan nolak dengan keras.")]),
    N("Kartu kecil itu tidak dibuang Chevyta. Ia menyelipkannya di buku catatan dapur, di antara daftar belanja dan resep yang serba secukupnya.")] },

  { id:"a-warung-roti", judul:"Roti Terakhir di Rak", lokasi:"warung", npc:"penjual", fase:["semua"], waktu:["sore"], menit:15, lines:[
    N("Di rak warung tinggal satu roti cokelat dan beberapa roti tawar. Mikayla datang sesudah latihan dengan perut yang sudah protes sejak di jalan."),
    L("Penjual","Roti cokelatnya satu lagi, Dik. Tadi temanmu juga nyari, tapi dia ambil yang keju."),
    M("Berarti ini memang nunggu aku. Sama air mineral satu ya, Bu. Botolku habis."),
    N("Penjual mengambilkan roti dan air dingin. Mikayla menghitung uangnya di telapak tangan, tidak mau salah di depan antrean kecil."),
    C("Sesudah membayar, ia...",
      ["Makan di bangku depan warung","sehat",{kenyang:5,hidrasi:4,stamina:3},N("Ia duduk, bukan makan sambil berjalan. Roti habis pelan-pelan, dan kakinya yang capek ikut mendapat jeda sebentar.")],
      ["Menyimpan separuh untuk di rumah","sehat",{kenyang:3,mood:2},M("Separuh sekarang, separuh nanti. Kalau habis semua, sampai rumah aku cuma bawa cerita roti enak.")],
      ["Bertanya jam roti datang besok","sehat",{fokus:2,mood:3},L("Penjual","Pagi biasanya sudah ada. Kalau mau yang cokelat, jangan datang kesorean kayak hari ini.")]),
    N("Perut terisi, uang pas, dan jalan pulang terasa lebih pendek. Warung kecil memang sering menyelamatkan sore yang melelahkan.")] },

  { id:"a-warung-uang-pas", judul:"Uang yang Kurang Seribu", lokasi:"warung", npc:"penjual", fase:["sd","smp"], waktu:["siang","sore"], menit:15, lines:[
    N("Mikayla sudah memegang susu kotak dan biskuit ketika sadar uangnya kurang seribu. Ia membeku di depan kasir warung, malu dan bingung."),
    M("Bu, maaf, uangku kurang. Biskuitnya tidak jadi aja, ya. Susunya aja."),
    L("Penjual","Tidak apa-apa, Dik. Lain kali hitung dulu sebelum ambil. Mau ganti biskuit yang lebih kecil?"),
    N("Tidak ada yang menertawakannya. Penjual justru menunjukkan pilihan yang pas dengan uang di tangannya, tanpa membuat kejadian itu jadi besar."),
    C("Dengan uang yang ada, Mikayla memilih...",
      ["Susu dan biskuit kecil","sehat",{kenyang:4,hidrasi:3,mental:2},N("Belanjaannya tetap cukup untuk mengganjal perut. Ia belajar bahwa menyesuaikan pilihan bukan hal memalukan.")],
      ["Hanya susu, sisanya ditabung","sehat",{hidrasi:4,mental:3},M("Susunya aja. Sisa koinnya masuk celengan, biar kurang seribu hari ini ada gunanya.")],
      ["Menghitung ulang sebelum membayar","sehat",{fokus:4,mental:2},N("Ia menyebut harga satu per satu pelan-pelan. Kali ini pas, dan penjual mengangguk seperti guru yang melihat muridnya paham.")]),
    N("Ia keluar warung tanpa drama. Mengatur uang jajan ternyata juga keterampilan, sama seperti menghafal hitungan tari.")] },

  { id:"a-warung-kerupuk", judul:"Kerupuk Titipan Ibu", lokasi:"warung", npc:"penjual", fase:["semua"], waktu:["sore","malam"], menit:15, lines:[
    N("Chevyta menitip kerupuk untuk makan malam, tetapi warung punya empat macam kerupuk yang semuanya terlihat mirip di plastik besar."),
    M("Bu, Ibu saya biasanya beli yang mana ya? Yang putih, yang agak cokelat, atau yang bulat besar?"),
    L("Penjual","Ibumu yang itu, Dik, yang renyahnya awet. Kemarin dia juga bilang jangan yang terlalu asin."),
    N("Mikayla kagum penjual warung mengingat kebiasaan pelanggan. Warung kecil ternyata menyimpan banyak pengetahuan tentang dapur satu gang."),
    C("Ia membeli kerupuk sambil...",
      ["Memastikan plastiknya rapat","sehat",{fokus:3,ibu:2},N("Plastik diikat dua kali supaya kerupuk tidak melempem di jalan. Tugas titipan kecil pun pantas dikerjakan dengan benar.")],
      ["Menambah kecap botol kecil","sehat",{fokus:3,ibu:3},M("Kecap di rumah tinggal sedikit, aku ingat. Ibu pasti kaget aku bisa mikir sampai situ.")],
      ["Bertanya lauk apa yang masih ada","sehat",{mood:2,fokus:2},L("Penjual","Tempe bacem tinggal dua. Kalau ibumu tidak masak banyak, itu cukup buat tambahan.")]),
    N("Kerupuk sampai rumah tetap renyah. Chevyta mendengar bunyinya saat makan dan bilang utusan warungnya sudah bisa dipercaya.")] },

  { id:"a-warung-es", judul:"Es Teh Plastik Ikat Pojok", lokasi:"warung", npc:"penjual", fase:["semua"], waktu:["siang"], cuaca:["panas","cerah"], menit:15, lines:[
    N("Panas siang membuat jalanan berdebu dan tenggorokan Mikayla kering. Di warung, es teh dibuat dalam plastik, diikat di pojok, lengkap dengan sedotan."),
    L("Penjual","Manis biasa atau manis banget, Dik? Kamu kelihatan habis jalan jauh."),
    M("Biasa aja, Bu, esnya banyak. Aku mau duduk sebentar di sini boleh?"),
    N("Penjual mengangguk ke bangku kayu di bawah naungan. Gelas plastik dingin itu terasa seperti hadiah sesudah berjalan di bawah matahari."),
    C("Mikayla beristirahat dengan...",
      ["Minum pelan sampai tidak haus","sehat",{hidrasi:7,stamina:3,stres:-2},N("Ia tidak menghabiskannya sekali teguk. Dinginnya menyebar pelan, dan kepalanya berhenti terasa berat oleh panas.")],
      ["Mengisi botol minum juga","sehat",{hidrasi:5,fokus:3},M("Sekalian air putih buat jalan pulang. Ibu saya selalu bilang jangan cuma minum yang manis.")],
      ["Menunggu matahari sedikit turun","sehat",{stamina:3,stres:-3},N("Lima belas menit di bangku warung membuat perjalanan berikutnya jauh lebih masuk akal daripada memaksa berangkat sekarang.")]),
    N("Plastik es kosong dibuang ke tempat sampah. Mikayla melanjutkan jalan dengan langkah yang tidak lagi diseret panas.")] },

  { id:"a-warung-payung", judul:"Payung yang Tertinggal", lokasi:"warung", npc:"penjual", fase:["semua"], waktu:["sore"], cuaca:["hujan","gerimis","berawan"], menit:15, janji:{id:"kembalikan-payung-warung",teks:"Mengembalikan payung pinjaman warung besok",hariLagi:1}, lines:[
    N("Hujan turun tiba-tiba saat Mikayla di warung. Payungnya tertinggal di rumah, dan belanjaan di kantong tidak boleh basah semua."),
    L("Penjual","Pakai payung Ibu yang biru itu dulu, Dik. Besok balikin kalau lewat. Jangan sampai hilang, itu payung andalan."),
    M("Beneran boleh, Bu? Aku janji balikin besok. Aku tulis di tangan biar tidak lupa."),
    N("Payung biru itu besar, satu jerujinya sedikit bengkok, tetapi cukup melindungi Mikayla dan kantong belanja dari hujan deras."),
    C("Ia menerimanya dengan...",
      ["Mencatat janji di buku kecil","sehat",{mental:4,fokus:3},N("Di halaman pengingat ia menulis: payung biru warung, balikin besok. Janji yang dicatat lebih sulit hilang ditelan kesibukan.")],
      ["Menitipkan uang jaminan kecil","sehat",{mental:3,mood:2},L("Penjual","Tidak usah, Dik. Ibu kenal kamu sama ibumu. Yang penting payungnya pulang.")],
      ["Berjanji membawakan kue besok","sehat",{mood:3,kelompok:2},M("Besok aku balikin payungnya, sekalian beli jajan di sini. Biar Ibu tahu aku tidak cuma pinjam terus hilang.")]),
    N("Mikayla pulang kering di bawah payung pinjaman. Di rumah, payung biru diletakkan dekat pintu, bukan disembunyikan di sudut yang mudah dilupakan.")] },

  { id:"a-warung-balik-payung", judul:"Payung Biru Pulang", lokasi:"warung", npc:"penjual", fase:["semua"], waktu:["pagi","sore"], menit:15, lines:[
    N("Payung biru sudah kering dan dilipat rapi. Mikayla membawanya kembali ke warung sebelum ia sempat menunda dengan alasan apa pun."),
    M("Bu, payungnya pulang. Kemarin makasih banyak, belanjaanku selamat, akunya juga tidak jadi basah kuyup."),
    L("Penjual","Nah, ini baru anak yang bisa dipegang janjinya. Banyak yang pinjam payung lalu pura-pura lupa."),
    N("Penjual memeriksa payungnya sebentar, lalu meletakkannya kembali di sudut warung untuk orang berikutnya yang kehujanan."),
    C("Mikayla menutup urusan itu dengan...",
      ["Membeli jajan kecil di warung","sehat",{mood:3,kenyang:2,mental:2},N("Ia membeli roti dan mengucapkan terima kasih sekali lagi. Kebaikan kecil terasa lengkap kalau dibalas dengan perhatian.")],
      ["Menceritakan hujan kemarin","sehat",{mood:3,stres:-2},M("Hujannya deras banget, Bu. Payung ini kerja keras. Jeruji bengkoknya tetap kuat, hebat juga dia.")],
      ["Berjanji membawa payung sendiri","sehat",{mental:3,fokus:3},L("Penjual","Bagus. Tapi kalau kepepet lagi, payung biru ini masih di sini. Kamu sudah terbukti balikin.")]),
    N("Janji ditepati, dan kepercayaan penjual warung ikut bertambah. Hal kecil di gang sendiri ternyata berarti banyak.")] },

  { id:"a-warung-tutup", judul:"Warung Buka Lagi Nanti", lokasi:"warung", fase:["semua"], waktu:["siang"], menit:15, lines:[
    N("Pintu warung tertutup separuh, ada kertas tulisan tangan: istirahat, buka lagi nanti. Mikayla berdiri dengan daftar titipan ibunya di tangan."),
    M("Yah, tutup. Padahal cuma butuh sabun sama telur."),
    N("Di seberang jalan ada warung lain yang lebih jauh. Pulang dengan tangan kosong juga pilihan, tetapi ibunya menunggu sabun untuk mencuci."),
    N("Mikayla melihat jam, mengingat pesan ibu untuk tidak pergi terlalu jauh tanpa bilang, lalu memikirkan pilihan paling masuk akal."),
    C("Di depan warung tertutup, ia memutuskan...",
      ["Menunggu sambil duduk di tempat teduh","sehat",{mental:3,stres:-2},N("Tidak lama kemudian pintu warung dibuka lagi. Penjualnya kaget ia menunggu dengan sabar, lalu melayaninya lebih dulu.")],
      ["Pulang dan memberi tahu ibu dulu","sehat",{ibu:3,mental:3},I("Bagus kamu bilang dulu. Nanti sore saja belinya, tidak usah jalan jauh sendiri cuma buat sabun.")],
      ["Ke warung dekat yang sudah dikenal","sehat",{fokus:3,stamina:2},N("Warung kedua masih di gang yang sama. Harga sabunnya sama, dan Mikayla pulang tanpa membuat ibunya khawatir.")]),
    N("Rencana kecil yang berubah tidak harus jadi masalah. Yang penting ia berpikir dulu, bukan asal berjalan karena kesal.")] },

  { id:"a-pasar-timbangan", judul:"Jarum Timbangan", lokasi:"pasar", npc:"penjual-pasar", fase:["sd","smp"], waktu:["pagi"], menit:20, lines:[
    N("Timbangan di lapak beras dan gula punya jarum yang bergoyang lama sebelum berhenti. Mikayla menatapnya seperti menatap hasil ujian."),
    M("Bu, kalau jarumnya masih goyang, beratnya yang mana? Yang paling jauh atau yang terakhir?"),
    L("Penjual pasar","Tunggu sampai diam, Dik. Nih, satu kilo pas. Kalau Ibu buru-buru, nanti kamu yang rugi atau Ibu yang rugi."),
    N("Mikayla mengangguk serius. Di pasar, angka bukan cuma pelajaran matematika; angka menentukan uang ibunya cukup atau tidak."),
    C("Ia belajar dengan...",
      ["Menimbang gula dan membaca jarumnya","sehat",{fokus:5,mental:2},N("Jarum berhenti tepat di angka yang dituju. Mikayla merasa pelajaran satuan berat di sekolah akhirnya punya bukti nyata.")],
      ["Bertanya harga per setengah kilo","sehat",{fokus:4,ibu:2},M("Ibu saya cuma butuh setengah. Kalau beli sekilo, toplesnya penuh dan uangnya kepakai semua.")],
      ["Menghitung kembalian sebelum diberi","sehat",{fokus:4,mood:3},L("Penjual pasar","Pinter. Hitunganmu pas. Nanti ibumu bisa nitip belanja yang lebih susah sama kamu.")]),
    N("Kantong gula diikat rapi. Mikayla pulang dengan rasa bangga kecil karena matematika ternyata berguna di luar kelas.")] },

  { id:"a-pasar-cabai", judul:"Cabai Sedikit Saja", lokasi:"pasar", npc:"penjual-pasar", fase:["semua"], waktu:["pagi","siang"], menit:15, lines:[
    N("Cabai merah dan rawit ditumpuk menyala di lapak sayur. Mikayla mengingat pesan ibunya: sedikit saja, jangan sok berani pedas."),
    M("Bu, cabai merahnya sedikit. Ibu saya bilang segenggam kecil, bukan segenggam orang dewasa yang lagi semangat."),
    L("Penjual pasar","Ibumu tahu anaknya. Segini cukup buat sambal beberapa kali, tidak bikin kamu nangis di meja makan."),
    N("Mikayla tertawa. Ia memang suka sambal sedikit, tetapi pernah sok kuat dan akhirnya menghabiskan dua gelas air dalam satu makan."),
    C("Ia melengkapi belanja dengan...",
      ["Menambah tomat yang matang","sehat",{fokus:3,ibu:2},N("Tomat merah dipilih yang tidak terlalu lembek. Sambal ibunya akan segar, dan Mikayla tidak perlu berpura-pura tahan pedas.")],
      ["Bertanya beda cabai rawit dan keriting","sehat",{fokus:3,mood:2},L("Penjual pasar","Rawit kecil tapi galak. Keriting lebih panjang, pedasnya lebih sopan. Ingat itu kalau belanja lagi.")],
      ["Memisahkan cabai dari sayur lain","sehat",{fokus:4,mental:2},M("Cabainya kantong sendiri. Nanti bayamnya ikut pedas sebelum dimasak, kan kasihan.")]),
    N("Belanja selesai tanpa tantangan pedas yang tidak perlu. Makan enak tidak harus dibuktikan dengan menahan air mata.")] },

  { id:"a-warung-salsa", judul:"Jajan Bareng Salsa", lokasi:"warung", npc:"salsa", fase:["semua"], waktu:["sore"], menit:20, lines:[
    N("Salsa sudah di depan warung, menatap deretan jajan seperti sedang memilih formasi. Mikayla datang dengan tas latihan masih di bahu."),
    L("Salsa","Kayla, bantuin milih. Aku mau yang manis, tapi juga mau yang gurih. Uangku tidak setuju dua-duanya."),
    M("Kita beli beda, terus tukeran separuh. Kamu manis, aku gurih. Masalah selesai, persahabatan naik tingkat."),
    N("Penjual warung tersenyum mendengar negosiasi itu. Dua jajan dipilih, air minum tidak dilupakan, dan bangku depan warung jadi meja mereka."),
    C("Sambil makan, mereka...",
      ["Membahas latihan yang melelahkan","sehat",{kelompok:4,stres:-3,kenyang:3},L("Salsa","Tadi aku hampir salah arah lagi. Untung kamu bisikin hitungannya. Makasih ya, jangan bilang Kak Lia.")],
      ["Menertawakan pilihan jajan masing-masing","sehat",{mood:5,kelompok:3},N("Jajan gurih Mikayla ternyata lebih enak, jajan manis Salsa lebih cepat habis. Keduanya mengaku menang dengan alasan berbeda.")],
      ["Berjanji pulang sebelum gelap","sehat",{mental:3,kelompok:2},M("Habis ini pulang, ya. Kalau kelamaan, Ibu bisa nyariin dan jajan enak ini jadi ceramah panjang.")]),
    N("Bungkus jajan masuk tempat sampah. Sore sesudah latihan terasa lebih ringan karena dibagi dengan teman dan makanan kecil.")] },

  { id:"a-jalan-rani-bekal", judul:"Bekal yang Hampir Lupa", lokasi:"jalan", npc:"rani", fase:["semua"], waktu:["pagi","siang"], menit:20, lines:[
    N("Di jalan dekat sanggar, Rani berhenti tiba-tiba dan membongkar tasnya dengan wajah panik. Buku, kain, botol, tetapi kotak bekal tidak kelihatan."),
    L("Rani","Kayla, bekalku ketinggalan. Aku ingat banget tadi di meja, terus aku cuma menatapnya doang."),
    M("Tenang, aku bawa roti cadangan. Ibu selalu bilang bekal sendiri cukup dulu, baru boleh berbagi. Hari ini cukup."),
    N("Rani menerima roti itu seperti menerima penyelamat. Mereka duduk sebentar di bangku pinggir jalan yang teduh sebelum melanjutkan perjalanan."),
    C("Mikayla membantunya dengan...",
      ["Memberi roti dan jeruk kecil","sehat",{kelompok:5,mood:3},L("Rani","Makasih banget. Besok gantian aku yang bawa cadangan. Kita bikin sistem anti-lupa bekal.")],
      ["Mengingatkan untuk minum juga","sehat",{kelompok:3,hidrasi:2},N("Rani minum dari botolnya sendiri. Perut tidak kosong, kepala tidak pusing, dan latihan nanti tidak dimulai dengan badan lemas.")],
      ["Tidak mengejek lupa-nya","sehat",{kelompok:4,mental:2},M("Aku juga pernah lupa sendok, lupa kaus kaki, lupa banyak. Hari ini giliranmu aja, tidak usah malu.")]),
    N("Mereka berjalan lagi dengan langkah lebih santai. Teman yang baik kadang memang sesederhana roti cadangan di tas.")] },

  { id:"a-taman-layangan", judul:"Layangan di Pohon", lokasi:"taman", npc:"salsa", fase:["sd","smp"], waktu:["sore"], cuaca:["cerah","berawan"], menit:25, lines:[
    N("Layangan merah tersangkut di pohon taman, ekornya berkibar setiap angin lewat. Salsa menatapnya dengan rencana yang jelas terlalu berani."),
    L("Salsa","Kalau aku naik bangku, terus lompat sedikit..."),
    M("Tidak. Kita penari, bukan pemanjat pohon. Kalau jatuh, yang latihan besok cuma layangannya."),
    N("Mereka mencari cara yang aman: ranting panjang di tanah, bantuan orang dewasa di taman, dan kesabaran menunggu angin mengubah posisi layangan."),
    C("Akhirnya mereka...",
      ["Meminta bantuan penjaga taman","sehat",{mental:4,kelompok:3},N("Penjaga taman datang dengan galah panjang. Layangan turun tanpa ada yang memanjat, melompat, atau pura-pura jadi pahlawan.")],
      ["Menunggu angin sambil makan camilan","sehat",{mood:3,kenyang:2,stres:-2},L("Salsa","Strategi menunggu ini enak juga. Ada jajannya, tidak ada jatuh-jatuhnya.")],
      ["Merelakan layangan dan bermain lain","sehat",{mental:3,mood:3},N("Layangan tetap di pohon, tetapi sore mereka tidak rusak. Kadang berhenti sebelum celaka adalah keputusan paling pintar.")]),
    N("Taman mulai sejuk, anak-anak lain pulang satu per satu. Mikayla dan Salsa ikut pulang dengan lutut utuh dan cerita layangan.")] },

  { id:"a-jalan-kucing", judul:"Kucing Penjaga Gang", lokasi:"jalan", fase:["semua"], waktu:["pagi","sore"], menit:15, lines:[
    N("Kucing oranye yang sering tidur di pot tetangga kini duduk di tengah gang, menatap Mikayla seolah meminta kata sandi untuk lewat."),
    M("Permisi, Pak Penjaga. Aku cuma mau pulang, tidak bawa ikan, cuma bawa tas dan capek."),
    N("Kucing itu mengedip pelan, lalu menggeser badannya sedikit saja. Cukup untuk lewat, tidak cukup untuk merasa benar-benar diizinkan."),
    N("Di dekat pot ada mangkok air yang hampir kosong. Mikayla melihat botol minumnya, masih ada separuh."),
    C("Ia berhenti untuk...",
      ["Mengisi mangkok air kucing","sehat",{mood:4,mental:2},N("Kucing oranye minum tanpa terima kasih yang jelas, tetapi ekornya bergerak pelan. Mikayla menganggap itu persetujuan resmi.")],
      ["Duduk sebentar tanpa mengganggunya","sehat",{stres:-3,mood:3},N("Mereka diam berdua di gang yang teduh. Istirahat lima menit bersama kucing ternyata cukup menenangkan kepala.")],
      ["Memotret dari jauh untuk ibu","sehat",{mood:3,ibu:2},M("Bu pasti ketawa. Kucing ini mukanya kayak yang punya gang, kita semua cuma numpang lewat.")]),
    N("Mikayla melanjutkan jalan pulang. Kucing penjaga kembali ke potnya, tugas sore itu selesai dengan sangat santai.")] },

  { id:"a-taman-piknik", judul:"Piknik Kecil di Rumput", lokasi:"taman", npc:"chevyta", fase:["semua"], waktu:["pagi","sore"], cuaca:["cerah","berawan"], menit:40, lines:[
    N("Tikar kecil digelar di bawah pohon taman. Isinya tidak mewah: nasi bungkus, buah, air, dan kue pasar yang masih tersisa dua."),
    I("Piknik itu tidak harus jauh. Yang penting makan di luar, tidak buru-buru, dan semut tidak ikut diundang."),
    M("Semutnya sudah datang, Bu. Dia dengar kata kue dari jauh."),
    N("Chevyta memindahkan kue ke tengah tikar. Angin taman membuat daun-daun berbunyi, dan anak-anak bermain bola cukup jauh untuk tidak mengganggu."),
    C("Sambil makan, Mikayla...",
      ["Bercerita tanpa melihat jam","sehat",{ibu:5,mood:4,stres:-3},N("Cerita sekolah, sanggar, dan kucing gang keluar bergantian. Ibunya mendengarkan sambil mengupas jeruk untuk mereka berdua.")],
      ["Berbaring melihat awan","sehat",{stamina:3,mood:3,stres:-3},M("Awan yang itu kayak selendang. Yang itu kayak pangsit. Aku memang lagi lapar atau awannya yang begitu?")],
      ["Membereskan sampah piknik rapi","sehat",{mental:3,ibu:3},I("Nah, taman ditinggal bersih. Piknik enak itu yang tidak nyusahin orang sesudah kita pulang.")]),
    N("Tikar dilipat, perut kenyang, kepala ringan. Hari libur sederhana ternyata bisa terasa seperti liburan sungguhan.")] },

  { id:"a-jalan-genangan", judul:"Genangan Sesudah Hujan", lokasi:"jalan", npc:"rani", fase:["semua"], waktu:["siang","sore"], cuaca:["hujan","gerimis","berawan"], menit:20, lines:[
    N("Genangan besar menutup separuh jalan pulang, memantulkan langit kelabu. Rani sudah mengangkat ujung celananya, siap menerobos seperti petualang."),
    L("Rani","Lompat aja, Kayla. Jauhnya segitu doang, kita kan biasa lompat di latihan."),
    M("Di latihan lantainya kering dan ada Kak Lia. Di sini ada lumpur dan sepatu sekolahku cuma satu yang bersih."),
    N("Mereka melihat sisi jalan yang lebih tinggi, batu-batu kecil, dan jalur memutar yang sedikit lebih jauh tetapi kering."),
    C("Di depan genangan, Mikayla memilih...",
      ["Memutar lewat jalur kering","sehat",{mental:3,stamina:2},N("Jalannya lebih panjang lima menit, sepatu tetap kering. Rani mengaku keputusan membosankan itu ternyata keputusan yang benar.")],
      ["Melangkah di batu dengan hati-hati","sehat",{fokus:4,kelompok:2},N("Satu batu, lalu batu berikutnya, tangan saling menjaga keseimbangan. Mereka sampai di seberang tanpa cipratan besar.")],
      ["Menunggu air sedikit surut","sehat",{stres:-2,mood:2},L("Rani","Sambil nunggu, ceritain bekalmu besok apa. Biar aku ada alasan bawa bekal juga.")]),
    N("Genangan tertinggal di belakang. Pulang dengan sepatu kering memang tidak dramatis, tetapi sangat memuaskan.")] },

  { id:"a-halte-hujan", judul:"Berteduh di Halte", lokasi:"halte", npc:"chevyta", fase:["semua"], waktu:["sore"], cuaca:["hujan"], menit:25, lines:[
    N("Hujan deras menahan Mikayla dan Chevyta di halte. Air menetes dari atapnya seperti tirai, dan jalanan berubah jadi sungai kecil berisik."),
    I("Kita tunggu reda. Lari-lari di hujan cuma bikin basah lebih cepat dan bisa kepeleset."),
    M("Padahal di film orang lari di hujan kelihatan keren, Bu."),
    I("Di film ada yang nyiapin handuk sesudahnya. Kita adanya tas, belanjaan, dan sepatu yang harus kering besok."),
    C("Sambil menunggu, mereka...",
      ["Berbagi roti dari tas","sehat",{ibu:3,kenyang:3,mood:3},N("Roti dibagi dua di bangku halte. Hujan yang menahan mereka berubah jadi alasan untuk ngemil tanpa buru-buru.")],
      ["Menebak kapan hujan reda","sehat",{mood:3,stres:-2},M("Aku tebak sepuluh menit. Kalau salah, aku tebak lagi. Strategi yang tidak pernah kalah lama.")],
      ["Menghubungi rumah dan menenangkan diri","sehat",{mental:3,stres:-3},N("Tidak ada yang perlu khawatir. Mereka aman, kering, dan hanya perlu sabar sampai langit selesai dengan urusannya.")]),
    N("Hujan akhirnya mengecil jadi gerimis. Mereka berjalan pulang pelan-pelan, payung terbuka, sepatu masih bisa diselamatkan.")] },

  { id:"a-taman-teman-sd", judul:"PR di Bangku Taman", lokasi:"taman", npc:"teman-sd", fase:["sd"], waktu:["sore"], menit:30, lines:[
    N("Teman sekelas Mikayla membawa buku PR ke taman, berharap udara luar membuat soal matematika lebih ramah. Sejauh ini soal itu tetap sama sulitnya."),
    L("Teman sekelas","Kayla, kamu ngerti nomor empat tidak? Aku sudah baca tiga kali, angkanya kayak pindah-pindah."),
    M("Coba baca pelan-pelan. Aku juga kemarin bingung, terus Ibu bilang tulis dulu yang diketahui."),
    N("Mereka membuka buku di bangku, menahan halaman dari angin dengan kotak pensil. Camilan kecil diletakkan di tengah sebagai penyemangat resmi."),
    C("Di bangku PR itu, Mikayla membantu dengan...",
      ["Menjelaskan langkahnya, bukan jawabannya","sehat",{fokus:4,kelompok:3},N("Temannya mencoba sendiri sesudah langkah pertama ditunjukkan. Ketika jawabannya ketemu, wajahnya berubah seperti baru menang sesuatu.")],
      ["Mengerjakan soal lain bergantian","sehat",{fokus:3,mood:3},L("Teman sekelas","Ternyata PR bareng lebih cepat. Sendiri di rumah aku cuma menatap bukunya sampai ngantuk.")],
      ["Istirahat makan camilan dulu","sehat",{kenyang:2,stres:-3,fokus:2},M("Otak juga butuh jajan. Lima menit istirahat, habis itu nomor lima kita hadapi bareng.")]),
    N("PR selesai sebelum gelap. Taman tidak membuat soal jadi mudah, tetapi teman dan cara yang benar sangat membantu.")] },

  { id:"a-jalan-es", judul:"Gerobak Es di Ujung Jalan", lokasi:"jalan", npc:"penjual", fase:["semua"], waktu:["siang","sore"], cuaca:["panas","cerah"], menit:15, lines:[
    N("Gerobak es berhenti di ujung jalan, payungnya besar dan warnanya pudar oleh matahari. Anak-anak mengantre dengan uang koin di tangan."),
    L("Penjual","Es apa, Dik? Yang cokelat tinggal sedikit, yang jeruk masih banyak."),
    M("Jeruk aja. Yang dingin banget, tapi jangan sampai otakku kaget."),
    N("Penjual menyendok es, menuang sirup, dan menyerahkannya dengan sedotan. Dingin gelasnya langsung terasa di telapak tangan Mikayla."),
    C("Ia menikmatinya dengan...",
      ["Duduk di tempat teduh dulu","sehat",{hidrasi:5,stamina:2,mood:3},N("Es jeruk habis pelan-pelan di bawah pohon. Panas siang tidak hilang, tetapi tidak lagi terasa menyerang dari semua arah.")],
      ["Membelikan satu untuk ibu di rumah","sehat",{ibu:3,mood:3},M("Satu lagi dibungkus ya. Rumahku dekat, semoga sampai sana masih jadi es, bukan jus sedih.")],
      ["Minum air putih sesudahnya","sehat",{hidrasi:6,mental:2},N("Manisnya enak, air putihnya yang benar-benar menghilangkan haus. Pesan ibunya ternyata masuk akal juga.")]),
    N("Gerobak es berjalan lagi dengan bunyi bel kecil. Mikayla pulang lebih segar daripada saat ia datang.")] },

  { id:"a-taman-smp", judul:"Bekal dan Teman Baru", lokasi:"taman", npc:"teman-smp", fase:["smp"], waktu:["siang","sore"], menit:25, lines:[
    N("Di taman dekat sekolah, teman SMP Mikayla membuka bekal yang isinya sangat rapi. Mikayla membuka kotaknya sendiri, nasi dan lauk buatan ibunya."),
    L("Teman SMP","Bekalmu wangi. Ibumu masak sendiri ya? Aku sering beli, soalnya pagi di rumah selalu buru-buru."),
    M("Iya, tapi aku bantu siapin malamnya. Kalau tidak, Ibu juga bisa kewalahan. Mau coba tempenya?"),
    N("Tukar-menukar lauk kecil terjadi tanpa ribut-ribut. Obrolan yang tadinya canggung jadi lebih mudah sesudah ada makanan di tengah mereka."),
    C("Di bangku taman, Mikayla melanjutkan obrolan dengan...",
      ["Bertanya makanan kesukaan temannya","sehat",{kelompok:4,mood:3},N("Ternyata mereka sama-sama suka pisang goreng dan sama-sama tidak tahan pedas berlebihan. Kesamaan kecil yang menyenangkan.")],
      ["Menceritakan sanggar secukupnya","sehat",{kelompok:3,motivasi:2},M("Aku nari Betawi dari SD. Capek, tapi aku suka. Nanti kalau ada tampil dekat sini, aku kabarin.")],
      ["Berjanji makan bareng lagi","sehat",{kelompok:4,mental:2},L("Teman SMP","Besok aku bawa buah buat berdua. Biar tidak kamu terus yang berbagi.")]),
    N("Kotak bekal ditutup, pertemanan baru terasa sedikit lebih nyata. SMP memang besar, tetapi bangku taman bisa membuatnya lebih kecil.")] },

  { id:"a-taman-cedera", judul:"Duduk Saja di Taman", lokasi:"taman", npc:"chevyta", fase:["semua"], waktu:["pagi","sore"], syarat:{cedera:true}, menit:30, lines:[
    N("Taman pagi itu penuh orang berjalan dan anak-anak berlari. Mikayla duduk di bangku bersama Chevyta, kakinya tidak dipaksa ikut ramai."),
    M("Bu, lihat orang lari bikin aku pengin lari juga. Padahal jalan ke sini aja pelan banget."),
    I("Pengin itu boleh. Maksa yang tidak boleh. Hari ini kita ke taman buat udara segar, bukan buat buktiin apa-apa."),
    N("Mikayla menarik napas. Daun-daun bergerak, burung kecil melompat di rumput, dan bangku taman ternyata tidak seburuk yang ia bayangkan."),
    C("Ia mengisi waktu dengan...",
      ["Makan buah dan minum cukup","sehat",{kenyang:3,hidrasi:4,stamina:2},N("Buah potong dari rumah habis pelan-pelan. Tubuh yang pulih tetap dirawat dengan makanan, air, dan istirahat yang cukup.")],
      ["Menggambar pohon di buku kecil","sehat",{fokus:3,mood:3,stres:-3},M("Pohonnya miring, tapi dia memang miring sedikit. Aku cuma jujur sebagai seniman taman.")],
      ["Mengakui ia rindu menari","sehat",{ibu:5,mental:3},I("Ibu tahu. Rindu itu tanda kamu sayang sama tari. Sekarang sayang juga sama badanmu, ya.")]),
    N("Mereka pulang sebelum Mikayla kelelahan. Keluar rumah tanpa memaksa tubuh ternyata juga bagian penting dari pemulihan.")] },

  { id:"a-jalan-ibu-sore", judul:"Pulang Bareng Ibu", lokasi:"jalan", npc:"chevyta", fase:["semua"], waktu:["sore","malam"], menit:25, lines:[
    N("Langit sore berwarna oranye di ujung jalan. Chevyta berjalan di sisi luar, Mikayla di sisi dalam, tas latihan bergoyang pelan di bahunya."),
    I("Capek? Tasnya Ibu bawain sebentar kalau berat."),
    M("Tidak usah, Bu, masih kuat. Tapi kalau Ibu mau beliin roti di warung depan, aku tidak nolak."),
    I("Kamu ini capeknya selektif. Tas kuat, tapi roti harus dibantu. Ya sudah, sekalian buat di rumah."),
    C("Di perjalanan pulang, Mikayla...",
      ["Menceritakan hal terbaik hari ini","sehat",{ibu:4,mood:4},N("Ia bercerita tentang gerakan yang akhirnya terasa pas. Chevyta mendengarkan seperti itu berita terpenting di seluruh Jakarta.")],
      ["Mengamati langit sore berdua","sehat",{mood:3,stres:-3},M("Warnanya kayak kostum. Kalau panggung punya langit begini, lampunya tidak usah banyak-banyak.")],
      ["Membawakan kantong belanja ibu","sehat",{ibu:4,mental:2},N("Kantong kecil berpindah tangan. Mereka berbagi beban jalan pulang, seperti banyak hal lain di rumah mereka.")]),
    N("Gang rumah terlihat di depan. Jalan yang sama setiap hari bisa terasa berbeda kalau dilalui bersama orang yang tepat.")] },

  { id:"a-teras-bintang", judul:"Bintang di Atas Genteng", lokasi:"teras", npc:"chevyta", fase:["semua"], waktu:["malam"], cuaca:["cerah"], menit:25, lines:[
    N("Langit malam cukup bersih untuk melihat beberapa bintang di antara genteng dan kabel. Mikayla duduk di teras dengan cangkir susu hangat."),
    M("Bu, bintang di Jakarta malu-malu ya. Cuma kelihatan sedikit, itu pun harus dicari dulu."),
    I("Lampunya kebanyakan. Tapi yang sedikit itu tetap ada. Kayak waktu istirahat, harus dicari dan dijaga."),
    N("Chevyta duduk di sebelahnya. Suara gang sudah sepi, tinggal motor jauh dan cicak di dinding teras."),
    C("Malam itu Mikayla...",
      ["Membuat harapan kecil untuk besok","sehat",{motivasi:3,mental:3,mood:2},N("Harapannya sederhana: bangun tidak telat, latihan lancar, dan bekal enak. Hal kecil yang kalau terkumpul jadi hari yang baik.")],
      ["Bertanya mimpi ibunya dulu","sehat",{ibu:5,mental:2},N("Chevyta bercerita secukupnya, tanpa membuat malam jadi ceramah. Mikayla senang mengenal ibunya sedikit lebih dalam.")],
      ["Diam menikmati susu hangat","sehat",{stres:-4,tidur:3,mood:3},M("Tidak ngapa-ngapain ternyata enak juga, Bu. Aku baru sadar kalau lagi tidak buru-buru.")]),
    N("Susu habis, bintang masih di tempatnya. Mikayla masuk rumah dengan kepala tenang dan kantuk yang datang tepat waktu.")] }
  ];
})();
