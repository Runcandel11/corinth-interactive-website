// Interaksi dunia V4 — paket B: sekolah SD/SMP, lab IPA, ruang musik,
// perpustakaan, aula sekolah, lapangan, dan kantin.
// Chevyta Larasati adalah ibu Mikayla; Kak Lia adalah pelatih fiktif yang berbeda.
(function () {
  "use strict";
  var L = function (who, text) { return { who: who, text: text }; };
  var n = function (t) { return L("narasi", t); };
  var m = function (t) { return L("Mikayla", t); };
  var g = function (t) { return L("Guru", t); };
  var gi = function (t) { return L("Guru IPA", t); };
  var gm = function (t) { return L("Guru Musik", t); };
  var sd = function (t) { return L("Teman SD", t); };
  var smp = function (t) { return L("Teman SMP", t); };
  var pu = function (t) { return L("Pustakawan", t); };
  var ibu = function (t) { return L("Chevyta", t); };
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

  window.INTERACTIONS_V4_B = [

  I("v4b-kacang-1","Kapas, Air, dan Biji Kecil","kelas-sd","guru",["sd"],20,{waktu:["pagi","siang"],quest:{id:"v4b-kacang-hijau",tahap:1,judul:"Tiga Hari Menunggu Tunas",total:3}},[
    n("Di meja dekat jendela berjejer gelas plastik bekas yang sudah dicuci bersih. Setiap gelas punya nama di selotip kertas, dan tulisan Mikayla sedikit miring karena ia menulis sambil menahan gelas yang terus bergeser."),
    g("Kapasnya lembap saja, jangan sampai bijinya berenang. Tumbuhan butuh air, tapi ia juga butuh udara. Kalau kalian terlalu semangat menyiram, yang tumbuh malah bau apek."),
    m("Berarti membantu itu tidak selalu berarti menambah terus ya, Bu? Kadang cukup segini, lalu ditunggu."),
    g("Persis. Banyak hal rusak bukan karena kurang diperhatikan, melainkan karena dipegang terus. Sekarang hitung bijimu, catat tanggalnya, dan jangan tukar gelas dengan teman hanya karena gelasnya kelihatan lebih bagus."),
    n("Mikayla meletakkan lima biji kacang hijau berjauhan. Ia ingin masing-masing punya ruang, seperti penari dalam formasi yang tidak boleh saling menginjak selendang."),
    C("Sebelum gelas ditinggal di jendela, Mikayla menambahkan apa?",[
      O("Gambar kecil matahari di labelnya","sehat",{mood:3,fokus:2},[
        n("Mataharinya tidak bulat sempurna, tetapi label itu langsung mudah dikenali dari pintu. Mikayla tersenyum; percobaan boleh serius tanpa harus kelihatan galak.")]),
      O("Catatan jumlah air di buku IPA","sehat",{fokus:4,mental:2},[
        n("Ia menulis jam, jumlah biji, dan keadaan kapas. Kalau nanti hasilnya berbeda dari punya teman, setidaknya ia tahu apa yang sebenarnya ia lakukan hari ini.")])
    ])
  ]),

  I("v4b-kacang-2","Tunas yang Menoleh","lapangan","teman-sd",["sd"],15,{waktu:["pagi"],quest:{id:"v4b-kacang-hijau",tahap:2,judul:"Tiga Hari Menunggu Tunas",total:3},janji:{id:"v4b-siram-kacang",teks:"Menyiram kacang hijau kelas secukupnya besok pagi",hariLagi:1}},[
    sd("Kay, cepat sini! Gelasmu ada yang pecah kulitnya. Punyaku belum, padahal kita menanamnya bareng. Apa bijiku lagi tidur siang?"),
    n("Gelas-gelas itu dipindah sebentar ke tepi lapangan yang kena matahari pagi. Mikayla berjongkok, menjaga rok seragamnya tidak menyentuh tanah basah, lalu mendekatkan wajah tanpa menyentuh kapas."),
    m("Jangan digali ya. Kemarin Bu Guru bilang jangan dipegang terus. Mungkin bijimu cuma lebih pelan. Kita saja kalau menghafal gerakan tidak sama cepatnya."),
    sd("Iya sih. Tapi aku iri sedikit. Tunasmu miring ke arah matahari, kayak lagi menoleh kalau dipanggil. Besok kamu yang menyiram punya kita, mau tidak? Aku takut kebanyakan lagi."),
    {minigame:"berkebun",title:"Menyiram Tunas Secukupnya",difficulty:1},
    C("Mikayla menjawab permintaan temannya bagaimana?",[
      O("Menyanggupi dan mencatatnya di buku","sehat",{kelompok:3,fokus:2,mood:2},[
        m("Boleh, tapi kamu tetap ikut melihat. Biar kalau tunasmu muncul, kamu yang pertama tahu. Aku cuma pegang botol airnya, bukan jadi bos kebun.")]),
      O("Mengajak menyiram bergantian tiap pagi","sehat",{kelompok:4,mental:2},[
        n("Mereka membuat giliran sederhana di kertas kecil. Tidak ada yang merasa ditinggal dari percobaannya sendiri, dan botol air tidak akan berpindah tangan tanpa catatan.")])
    ])
  ]),

  I("v4b-kacang-3","Laporan yang Tidak Dibuat-buat","kelas-sd","guru",["sd"],20,{quest:{id:"v4b-kacang-hijau",tahap:3,judul:"Tiga Hari Menunggu Tunas",total:3},sekali:true,item:{id:"v4b-sketsa-tunas",nama:"Sketsa tunas kacang hijau"}},[
    n("Empat biji Mikayla bertunas, satu tetap diam di kapas. Di gelas sebelah, justru lima-limanya tumbuh tetapi batangnya pucat dan panjang. Kelas ramai membandingkan, seolah gelas plastik bisa ikut lomba."),
    g("Laporan yang baik tidak menyembunyikan biji yang tidak tumbuh. Tulis apa yang kalian lihat, bukan apa yang kalian harapkan. Dari situ baru kita bertanya kenapa."),
    m("Punya saya yang satu mungkin terlalu dalam di kapas, Bu. Tapi saya tidak yakin. Boleh ditulis mungkin?"),
    g("Boleh sekali. Kata mungkin itu jujur kalau buktinya belum cukup. Yang tidak boleh adalah mengarang sebab supaya laporan terdengar pintar."),
    n("Mikayla menggambar gelasnya apa adanya, termasuk biji kecil yang tidak berubah. Anehnya, gambar itu terasa lebih membanggakan daripada gambar sempurna yang bisa ia salin dari buku."),
    C("Di akhir laporan, Mikayla menulis kesimpulan apa?",[
      O("Tumbuh butuh waktu yang tidak sama","sehat",{mental:3,fokus:3},[
        n("Ia membaca kalimat itu dua kali. Rasanya bukan hanya tentang kacang hijau, dan mungkin memang tidak apa-apa kalau pelajaran sekolah ikut tinggal di kepala lebih lama.")]),
      O("Air cukup lebih baik daripada air berlebihan","sehat",{fokus:4,mental:2},[
        g("Bagus. Kamu menghubungkan catatan hari pertama dengan hasil hari ini. Itu namanya mengamati, bukan sekadar menunggu sesuatu terjadi.")])
    ])
  ]),

  I("v4b-kartu-kata-1","Kata yang Terdengar di Rumah","kelas-sd","guru",["sd"],20,{quest:{id:"v4b-kartu-kata",tahap:1,judul:"Kartu Kata dari Lingkungan Kami",total:3}},[
    g("Minggu ini kita membuat kartu kata dari bahasa yang kalian dengar di sekitar kalian. Bukan untuk menertawakan cara orang bicara, ya. Kita belajar bahwa satu kota bisa punya banyak suara."),
    n("Papan tulis dibagi tiga kolom: kata, arti, dan contoh kalimat yang sopan. Beberapa anak langsung mengusulkan kata lucu, lalu berhenti sendiri ketika guru menaikkan alis tanpa berkata apa-apa."),
    m("Kalau kata yang saya dengar di sanggar, boleh, Bu? Misalnya aba-aba hitungan atau nama gerak. Tapi artinya harus saya tanyakan dulu, saya tidak mau asal tulis."),
    g("Itu sikap yang benar. Tanyakan kepada orang yang paham, catat siapa sumbernya, lalu periksa lagi di perpustakaan kalau ada bukunya. Bahasa orang lain jangan dijadikan tebakan."),
    {minigame:"bahasa",title:"Memasangkan Kata dan Artinya",difficulty:1},
    C("Kartu pertama Mikayla akan berisi apa?",[
      O("Istilah gerak yang ia pahami betul","sehat",{fokus:3,motivasi:3},[
        n("Ia memilih kata yang bisa ia jelaskan tanpa meniru catatan teman. Di bawahnya ia menggambar selendang kecil, cukup sebagai petunjuk, bukan hiasan yang menutupi tulisan.")]),
      O("Sapaan sopan yang sering ia dengar","sehat",{kelompok:3,mental:2},[
        n("Contoh kalimatnya sederhana dan hangat. Mikayla menyadari menyapa dengan benar juga keterampilan, sama seperti mengingat hitungan sebelum musik dimulai.")])
    ])
  ]),

  I("v4b-kartu-kata-2","Memeriksa Arti, Bukan Menebak","perpustakaan","pustakawan",["sd"],20,{waktu:["siang","sore"],quest:{id:"v4b-kartu-kata",tahap:2,judul:"Kartu Kata dari Lingkungan Kami",total:3}},[
    n("Kamus besar di perpustakaan sampulnya sudah dilapisi plastik dan sudutnya tumpul. Mikayla membukanya dengan dua tangan, takut halamannya terlipat, sementara kartunya yang belum selesai terselip di buku catatan."),
    pu("Cari kata dasarnya dulu. Kalau kamu langsung mencari kata yang sudah diberi awalan, kamu bisa berputar-putar sampai bel pulang dan menyalahkan kamusnya."),
    m("Kemarin saya hampir menulis arti dari ingatan saja. Ternyata bunyinya mirip, tapi maksudnya beda. Untung belum dikumpulkan."),
    pu("Untungnya bukan karena kamu beruntung, tapi karena kamu memeriksa. Itu beda. Orang yang mau memeriksa biasanya tidak perlu terlalu sering berharap pada keberuntungan."),
    n("Mikayla menemukan entrinya, membaca contoh kalimatnya pelan-pelan, lalu membandingkannya dengan catatan dari sanggar. Keduanya sejalan, hanya cara menjelaskannya yang berbeda."),
    C("Supaya kartunya bisa dipercaya, Mikayla menambahkan apa?",[
      O("Nama sumber di sudut kartu","sehat",{fokus:4,mental:2},[
        n("Tulisannya kecil tetapi terbaca. Kalau ada teman yang bertanya, ia tidak perlu menjawab pokoknya begitu; ia bisa menunjukkan dari mana arti itu datang.")]),
      O("Contoh kalimat buatannya sendiri","sehat",{fokus:3,mood:3},[
        pu("Nah, itu baru paham. Menyalin arti itu mudah. Memakai katanya di kalimat yang masuk akal, itu yang menunjukkan kamu benar-benar mengerti.")])
    ])
  ]),

  I("v4b-kartu-kata-3","Kartu-kartu di Tali Jemuran","kelas-sd","teman-sd",["sd"],20,{quest:{id:"v4b-kartu-kata",tahap:3,judul:"Kartu Kata dari Lingkungan Kami",total:3},sekali:true},[
    n("Tali rafia dibentangkan di belakang kelas dan kartu-kartu kata dijepit berjajar seperti jemuran warna-warni. Angin dari jendela membuatnya bergoyang pelan, dan anak-anak berjalan menyusurinya dengan tangan di belakang punggung."),
    sd("Kartumu yang ada gambar selendangnya itu. Aku baru tahu nama gerak bisa beda-beda. Selama ini kupikir semua orang cuma bilang putar, ayun, selesai."),
    m("Aku juga baru sadar waktu menuliskannya. Di sanggar aku tinggal mengikuti Kak Lia. Begitu harus menjelaskan pakai kata, ternyata kepalaku harus bekerja dua kali."),
    sd("Kartuku tentang kata di pasar. Ibuku yang mengajari, lalu aku periksa lagi. Jangan ketawa ya, gambar keranjangku mirip ember bocor."),
    n("Mikayla membaca kartu temannya sampai selesai sebelum tersenyum. Gambarnya memang mirip ember, tetapi contoh kalimatnya jelas dan sumbernya tertulis rapi di bawah."),
    C("Sebelum kembali duduk, Mikayla memilih apa?",[
      O("Membaca tiga kartu yang belum ia kenal","sehat",{fokus:4,kelompok:2},[
        n("Ia mencatat satu kata baru di buku kecilnya. Bukan untuk dipamerkan, hanya karena kata itu terdengar ramah dan ia ingin mengingat artinya dengan benar.")]),
      O("Merapikan jepitan kartu yang miring","sehat",{mood:3,kelompok:3},[
        n("Barisan kartu kembali lurus. Hal kecil itu membuat hasil kerja sekelas terlihat dihargai, bukan sekadar digantung lalu dilupakan sesudah dinilai.")])
    ])
  ]),

  I("v4b-rak-cerita-1","Buku yang Salah Rumah","perpustakaan","pustakawan",["sd"],20,{quest:{id:"v4b-rak-cerita",tahap:1,judul:"Mengembalikan Buku ke Rumahnya",total:3}},[
    pu("Lihat ini. Buku cerita laut terselip di antara buku hitung-hitungan. Ada yang mengembalikannya dengan sangat percaya diri ke tempat yang sangat salah."),
    n("Mikayla memegang buku itu dan membaca label di punggungnya. Angka-angkanya dulu terlihat seperti kode rahasia; sekarang ia mulai paham bahwa setiap rak punya alamatnya sendiri."),
    m("Kalau bukunya hilang di rak yang salah, sama saja seperti hilang beneran ya, Bu? Orangnya merasa sudah mengembalikan, tapi tidak ada yang bisa menemukan."),
    pu("Tepat. Perpustakaan itu bukan gudang buku, tapi janji bahwa sesuatu bisa ditemukan lagi. Kamu mau membantu Ibu memeriksa satu rak pendek? Tidak usah semua, satu rak yang selesai lebih baik."),
    {minigame:"perpustakaan",title:"Mengurutkan Buku di Rak Pendek",difficulty:1},
    C("Mikayla mulai memeriksa dari mana?",[
      O("Dari label paling kiri, berurutan","sehat",{fokus:4,mental:2},[
        n("Pelan tetapi pasti. Dua buku ternyata tertukar tempat, dan Mikayla merasakannya seperti menemukan penari yang berdiri di tanda lantai orang lain.")]),
      O("Dari buku yang punggungnya menonjol","sehat",{fokus:3,mood:2},[
        n("Buku yang menonjol biasanya baru diselipkan terburu-buru. Dugaan itu benar dua kali, lalu Mikayla tetap memeriksa sisanya supaya tidak hanya mengandalkan tebakan.")])
    ])
  ]),

  I("v4b-rak-cerita-2","Pembatas dari Kertas Sisa","perpustakaan","teman-sd",["sd"],20,{quest:{id:"v4b-rak-cerita",tahap:2,judul:"Mengembalikan Buku ke Rumahnya",total:3},janji:{id:"v4b-kembalikan-buku-cerita",teks:"Mengembalikan buku cerita perpustakaan sebelum tanggalnya",hariLagi:3}},[
    sd("Aku suka buku ini, tapi halamannya ada yang dilipat orang. Kenapa sih orang melipat halaman? Kan bisa ingat nomornya. Eh, aku sendiri sering lupa nomor."),
    n("Di meja perpustakaan ada kotak kertas sisa warna-warni dari prakarya kelas lain. Mikayla mengambil selembar yang panjang, lalu mengukur dengan penggaris tanpa benar-benar membutuhkan ketepatan itu."),
    m("Kita buat pembatas saja. Yang sederhana, biar anak lain juga bisa ambil. Tulis jangan lipat halaman, tapi jangan galak-galak bunyinya."),
    sd("Tulis saja: aku menandai tempatmu, halaman tidak perlu dikorbankan. Terlalu panjang ya? Atau gambar ikan saja, soalnya rak cerita laut paling sering berantakan."),
    n("Mereka membuat beberapa pembatas sambil berbisik. Tidak semuanya lurus, tetapi semuanya cukup kuat dan tidak ada yang memakai lem berlebihan sampai menempel ke meja."),
    C("Pembatas buatan Mikayla dihias apa?",[
      O("Gelombang biru dan satu perahu kecil","sehat",{mood:4,fokus:2},[
        n("Perahunya kecil sekali di ujung atas. Mikayla membayangkan pembaca berikutnya tersenyum sebentar sebelum melanjutkan cerita dari halaman yang tepat.")]),
      O("Selendang kuning yang melengkung","sehat",{motivasi:3,mood:3},[
        sd("Itu kamu banget. Tapi jangan semua pembatas jadi selendang, nanti perpustakaannya dikira sanggar. Satu ini saja, yang lain ikan dan bintang.")])
    ])
  ]),

  I("v4b-rak-cerita-3","Rak yang Bisa Bernapas","perpustakaan","pustakawan",["sd"],15,{quest:{id:"v4b-rak-cerita",tahap:3,judul:"Mengembalikan Buku ke Rumahnya",total:3},sekali:true,item:{id:"v4b-pembatas-perahu",nama:"Pembatas buku perahu kecil"}},[
    n("Seminggu kemudian rak pendek itu masih rapi. Pembatas-pembatas kertas tinggal separuh, artinya benar-benar dipakai, dan buku cerita laut berdiri di alamatnya sendiri dengan punggung menghadap keluar."),
    pu("Kamu lihat? Tidak ada keajaiban. Hanya label yang dibaca dan orang yang tidak terburu-buru. Perpustakaan memang bekerja dengan cara membosankan seperti itu."),
    m("Tapi rasanya senang, Bu. Kayak habis merapikan tas tampil. Besoknya kalau butuh sesuatu, tanganku langsung tahu harus ke mana."),
    pu("Itu sebabnya Ibu tidak pernah mengejek anak yang merapikan. Rapi bukan soal kelihatan baik di depan orang. Rapi itu menolong dirimu yang akan datang nanti."),
    n("Mikayla mengambil satu pembatas perahu untuk buku pinjamannya sendiri. Ia mencatat tanggal kembali di buku kecil, bukan hanya mengandalkan ingatan yang suka penuh oleh hitungan tari."),
    C("Sebelum pergi, Mikayla melakukan apa?",[
      O("Menggeser penahan buku supaya tidak roboh","sehat",{kelompok:3,fokus:2},[
        n("Buku terakhir tidak lagi miring menekan tetangganya. Rak itu seperti bisa bernapas, dan Mikayla puas tanpa perlu ada yang melihatnya bekerja.")]),
      O("Menulis tanggal kembali di kalender kecil","sehat",{fokus:4,mental:2},[
        pu("Bagus. Janji yang ditulis lebih mudah ditepati daripada janji yang cuma diucapkan sambil lalu. Sampai jumpa sebelum tanggal itu, Mikayla.")])
    ])
  ]),

  I("v4b-jam-dinding","Jam yang Lima Menit Lebih Berani","kelas-sd","guru",["sd"],10,{waktu:["pagi","siang"]},[
    n("Jam dinding kelas menunjukkan waktu lima menit lebih cepat dari bel sekolah. Akibatnya setiap pelajaran terasa berakhir dua kali: sekali menurut jam, sekali menurut kenyataan yang jauh lebih pelan."),
    m("Bu, jamnya memang sengaja dicepatkan? Kata teman saya supaya kami tidak terlambat. Tapi saya jadi bingung kalau mau mengatur waktu mengerjakan soal."),
    g("Tidak sengaja, baterainya saja yang sudah tua dan Ibu lupa mengganti. Terima kasih sudah bertanya, bukan membuat teori sendiri seperti kelas sebelah."),
    n("Guru menurunkan jam itu hati-hati dan Mikayla memegang baterai barunya. Kaca jam berdebu di bagian dalam, dan angka enamnya punya noda kecil yang selama ini dikira serangga."),
    g("Sekarang samakan dengan jam kantor. Pelan-pelan memutar jarumnya, jangan dipaksa. Benda tua itu seperti badan orang, kalau dipaksa malah ada yang patah."),
    C("Sesudah jam kembali tepat, Mikayla merasakan apa?",[
      O("Lega karena waktu tidak lagi menipu","sehat",{mental:3,fokus:3},[
        n("Lima menit ternyata cukup besar kalau dipakai menunggu bel. Sekarang ia bisa membagi waktu soal tanpa merasa dikejar sesuatu yang tidak nyata.")]),
      O("Penasaran pada jam di ruangan lain","sehat",{fokus:3,mood:2},[
        m("Nanti saya perhatikan jam perpustakaan juga, Bu. Bukan mau membetulkan sendiri, cuma mau tahu. Kalau beda, saya bilang ke pustakawannya.")])
    ])
  ]),

  I("v4b-globe-retak","Samudra yang Ditambal Selotip","kelas-sd","teman-sd",["sd"],15,{},[
    n("Globe di lemari kelas punya retakan halus melintasi samudra, ditambal selotip bening yang sudah menguning. Kalau diputar, tambalan itu berbunyi kresek pelan seperti daun kering."),
    sd("Coba cari Jakarta. Kecil banget ya. Padahal naik kendaraan dari rumahku ke sekolah saja rasanya jauh, apalagi kalau macet dan aku kebelet."),
    m("Di globe kita cuma titik. Tapi titiknya ramai. Ada sekolah, sanggar, pasar, rumah kita. Kecil di peta bukan berarti tidak penting."),
    sd("Kamu ngomongnya kayak buku. Tapi benar juga. Eh, kalau globe ini diputar terus, selotipnya lepas tidak? Aku tidak mau dituduh merusak samudra."),
    n("Mereka memutarnya sekali saja, pelan, lalu berhenti di Indonesia. Mikayla meletakkan ujung jari di Jawa tanpa menekan, seolah menyapa tempat yang sangat ia kenal dari jauh."),
    C("Guru belum datang. Mikayla dan temannya melakukan apa?",[
      O("Menebak arah kota-kota di Jawa","sehat",{fokus:4,kelompok:2},[
        n("Sebagian tebakan mereka meleset jauh dan itu justru membuat mereka tertawa. Mereka memeriksa jawabannya di atlas, bukan berdebat sampai bel berbunyi.")]),
      O("Mengembalikan globe dengan hati-hati","sehat",{mental:3,kelompok:3},[
        n("Globe ditaruh kembali menghadap pintu. Benda bersama yang sudah retak tetap bisa dipakai bertahun-tahun kalau semua orang berhenti memperlakukannya seperti bola.")])
    ])
  ]),

  I("v4b-koridor-hujan","Antrean Payung di Koridor","sd","guru",["sd"],15,{waktu:["siang","sore"],cuaca:["hujan","gerimis"]},[
    n("Hujan turun tepat saat jam pulang, dan koridor sekolah berubah jadi antrean payung, jas hujan, dan anak-anak yang menatap gerbang seperti menatap pengumuman penting."),
    g("Yang belum dijemput, tunggu di dalam garis kuning. Jangan berdiri di ujung atap, airnya jatuh paling deras di situ dan sepatu kalian akan jadi korban pertama."),
    m("Bu, tas saya ada baju latihan. Kalau kehujanan sedikit tidak apa-apa, tapi bukunya yang saya takutkan. PR-nya sudah selesai, sayang kalau luntur."),
    g("Masukkan buku ke kantong plastik di laci kelas. Itu memang disediakan untuk hari seperti ini, bukan hiasan. Lalu tunggu hujannya mengecil, tidak ada hadiah untuk yang paling basah."),
    n("Mikayla membungkus bukunya dan duduk di bangku koridor. Bau hujan bercampur bau lantai basah dan bekal yang belum habis, bau sekolah yang akan ia ingat lama."),
    C("Sambil menunggu, Mikayla memilih apa?",[
      O("Menghitung tetesan dari ujung atap","sehat",{mental:3,mood:3},[
        n("Hitungannya selalu kacau di angka belasan, tetapi menunggu jadi tidak terasa seperti hukuman. Kadang diam memang bagian dari perjalanan pulang.")]),
      O("Membantu adik kelas membuka payungnya","sehat",{kelompok:4,mood:2},[
        n("Payung itu akhirnya terbuka dengan bunyi pop yang membuat mereka berdua kaget lalu tertawa. Mikayla mengingatkan supaya ujungnya tidak diarahkan ke wajah orang.")])
    ])
  ]),

  I("v4b-genangan-lapangan","Peta Genangan Sesudah Hujan","lapangan","teman-sd",["sd"],15,{waktu:["pagi"],cuaca:["berawan","gerimis"]},[
    sd("Jangan lewat situ, Kay. Genangan yang itu kelihatan dangkal, padahal kemarin kaus kaki aku basah sampai mata kaki. Lapangan ini punya jebakan."),
    n("Sesudah hujan semalam, lapangan sekolah penuh cermin kecil. Langit abu-abu terpantul di mana-mana, dan jalan menuju kelas harus dipilih seperti memilih pijakan di sungai."),
    m("Kita lewat tepi yang ada batunya saja. Pelan-pelan. Aku bawa tas latihan, kalau jatuh di lumpur, Ibu tidak marah sih, tapi cucianya kasihan."),
    sd("Kamu jalan kayak penari beneran, jinjit-jinjit. Aku ikut di belakangmu saja. Kalau kamu selamat, berarti jalannya aman. Kalau tidak, aku belajar dari kesalahanmu."),
    n("Mikayla menoleh dengan wajah pura-pura tersinggung, lalu tetap menunjuk batu mana yang goyang. Temannya mengikuti sambil memegang ujung tasnya sendiri erat-erat."),
    C("Di genangan terakhir yang paling lebar, Mikayla bagaimana?",[
      O("Memutar lewat selasar yang kering","sehat",{mental:3,fisik:2},[
        n("Jalannya lebih jauh sepuluh langkah, tetapi sepatu mereka kering sampai kelas. Tidak semua jalan pintas layak diambil, apalagi yang berakhir dengan kaus kaki basah.")]),
      O("Melangkah di batu besar satu-satu","sehat",{fisik:3,mood:3},[
        n("Ia menjaga keseimbangan tanpa terburu-buru dan menunggu temannya di seberang. Sampai di kelas, mereka merasa baru menyelesaikan perjalanan yang jauh lebih besar dari lapangan.")])
    ])
  ]),

  I("v4b-tali-bendera","Simpul di Tiang Bendera","lapangan","guru",["sd"],15,{waktu:["pagi"]},[
    n("Sebelum upacara, tali bendera kusut di dekat tiang. Beberapa anak menonton dari jauh dengan wajah khawatir, seolah simpul kecil itu bisa membatalkan seluruh hari Senin."),
    g("Mikayla, tolong pegang ujung talinya. Jangan ditarik, cukup tahan supaya Ibu bisa melihat simpulnya. Tali kusut itu kalau ditarik paksa malah makin yakin dia benar."),
    m("Seperti selendang yang nyangkut di peniti ya, Bu. Harus dicari dulu nyangkutnya di mana, bukan langsung ditarik sampai bunyi."),
    g("Kamu belajar banyak dari sanggar rupanya. Nah, lihat, simpulnya cuma satu. Yang membuatnya kelihatan parah adalah semua orang menarik dari arah berbeda."),
    n("Tali itu terurai dalam hitungan detik. Mikayla menggulung sisanya rapi dan menyerahkannya kepada petugas upacara, yang mengangguk terima kasih dengan wajah sangat lega."),
    C("Saat barisan mulai dibentuk, Mikayla berdiri bagaimana?",[
      O("Tegak tetapi bahunya tetap rileks","sehat",{fisik:3,mental:2},[
        n("Ia ingat berdiri lama tidak harus berarti mengunci lutut. Badannya tahu cara siaga tanpa menyiksa diri, pelajaran yang datang dari banyak latihan.")]),
      O("Mengingatkan teman minum dulu","sehat",{kelompok:3,hidrasi:3},[
        n("Mereka minum secukupnya sebelum masuk barisan. Hal sepele, tetapi matahari pagi di lapangan tidak pernah peduli siapa yang lupa sarapan dan minum.")])
    ])
  ]),

  I("v4b-istirahat-kasti","Menonton dari Tepi Lapangan","lapangan","teman-sd",["sd"],20,{waktu:["siang"],cuaca:["cerah","berawan"]},[
    n("Jam istirahat, lapangan dibagi tanpa garis resmi: separuh untuk kasti, separuh untuk anak-anak yang sekadar berlari karena duduk seharian terasa terlalu lama."),
    sd("Kamu ikut tidak, Kay? Kurang satu orang. Tapi kalau kamu capek bilang saja, jangan ikut cuma karena tidak enak. Kemarin kamu latihan sampai sore, kan?"),
    m("Hari ini aku nonton saja sambil makan bekal. Kakiku bukan sakit, cuma minta hari yang pelan. Aku bisa jadi wasit garis kalau mau, yang galak tapi adil."),
    sd("Boleh! Wasit kemarin matanya ke kantin terus. Kamu duduk di sini, ini garisnya. Kalau bolanya lewat sini, teriak yang kencang ya."),
    n("Mikayla duduk di bangku semen yang teduh, membuka bekalnya, dan benar-benar memperhatikan. Menolak ikut ternyata tidak membuatnya dikeluarkan dari permainan."),
    C("Ada bola yang keluar garis tipis sekali. Mikayla bagaimana?",[
      O("Mengatakan apa yang ia lihat dengan jujur","sehat",{kelompok:3,mental:3},[
        n("Tim yang dirugikan mengeluh sebentar, lalu menerima karena Mikayla tidak memihak siapa pun. Wasit yang tenang ternyata lebih dipercaya daripada wasit yang berteriak.")]),
      O("Meminta pemain mengulang tanpa ribut","sehat",{kelompok:4,mood:2},[
        sd("Oke, ulang saja. Kamu wasit paling tidak drama yang pernah ada. Besok kalau kamu mau main, tempatmu masih ada, tenang saja.")])
    ])
  ]),

  I("v4b-peta-jakarta-sd","Jalan Pulang di Atas Kertas","perpustakaan","pustakawan",["sd"],20,{},[
    n("Atlas kota terbuka di meja perpustakaan, halamannya penuh garis jalan dan nama daerah dengan huruf kecil. Mikayla mencari daerah sekolahnya dengan jari, bergerak dari sungai ke jalan besar."),
    pu("Jangan mulai dari yang kecil. Temukan dulu jalan besar yang kamu kenal, baru turun ke jalan yang lebih kecil. Peta itu dibaca dari yang besar ke yang rinci."),
    m("Oh, ini jalan yang biasa saya lewati. Di peta lurus sekali, padahal rasanya banyak belokan dan warung. Warungnya tidak digambar, Bu."),
    pu("Peta tidak bisa memuat semuanya, jadi pembuatnya memilih. Itu sebabnya peta berguna sekaligus tidak lengkap. Kamu tetap butuh ingatanmu sendiri tentang warung dan pohon besar itu."),
    {minigame:"peta-jakarta",title:"Menemukan Rute di Peta Jakarta",difficulty:1},
    C("Sesudah menemukan sekolahnya, Mikayla mencari apa lagi?",[
      O("Arah sanggar dari sekolah","sehat",{fokus:4,motivasi:2},[
        n("Jaraknya di kertas hanya beberapa sentimeter. Mikayla tersenyum membayangkan semua sore yang ia tempuh di dalam jarak sekecil itu.")]),
      O("Sungai terdekat dari rumahnya","sehat",{fokus:3,mental:3},[
        n("Garis biru tipis itu ternyata berkelok jauh melewati banyak daerah. Kota yang ia kenal sepotong-sepotong mulai tersambung jadi satu gambar besar.")])
    ])
  ]),

  I("v4b-pianika","Napas yang Tidak Boleh Serakah","ruang-musik","guru-musik",["sd"],20,{},[
    n("Ruang musik berbau kayu dan debu kapur. Pianika-pianika berjejer di lemari, selangnya digulung tidak sama rapi, dan satu pianika punya stiker bintang yang sudah separuh lepas."),
    gm("Tiupnya jangan seperti meniup lilin ulang tahun. Napas panjang, rata. Kalau kamu serakah di awal, nada terakhirnya yang kasihan."),
    m("Di tari juga begitu, Pak. Kalau tenaga dihabiskan di awal, bagian akhir yang paling dilihat orang malah lemas. Kak Lia sering bilang simpan napas."),
    gm("Nah, kamu sudah punya pelajarannya, tinggal dipindah ke alat lain. Coba lagi empat nada itu. Dengarkan teman di sebelahmu juga, musik kelompok bukan lomba siapa paling terdengar."),
    {minigame:"alat-musik",title:"Empat Nada Pianika yang Rata",difficulty:1},
    C("Nada terakhir akhirnya utuh. Mikayla mau apa?",[
      O("Mengulang sekali lagi lebih pelan","sehat",{fokus:4,mental:2},[
        n("Pengulangan yang pelan membuat jarinya berhenti menebak. Ia mulai mendengar bunyinya sendiri di antara bunyi teman-teman, tidak hilang, tidak menonjol.")]),
      O("Membersihkan selang pianikanya","sehat",{mental:3,kelompok:2},[
        gm("Bagus. Alat bersama dirawat bersama. Anak yang mau membersihkan alatnya biasanya juga mau mendengarkan, itu pasangan yang jarang berpisah.")])
    ])
  ]),

  I("v4b-aula-sd-irama","Tepuk yang Menjawab","aula-sekolah","guru-musik",["sd"],20,{waktu:["siang","sore"]},[
    n("Aula sekolah kosong terasa jauh lebih besar daripada saat penuh kursi. Suara langkah Mikayla memantul dari dinding, dan kipas angin di langit-langit berputar dengan bunyi yang tidak rata."),
    gm("Kita latihan sahut irama. Bapak tepuk pola pendek, kalian jawab sama persis. Yang sulit bukan tepuknya, tapi menunggu sampai pola saya benar-benar selesai."),
    m("Saya sering mau mulai duluan kalau sudah tahu gerakannya, Pak. Di sanggar juga begitu. Rasanya menunggu itu seperti menahan sesuatu yang sudah mau lari."),
    gm("Menunggu adalah bagian dari musiknya, Mikayla. Diam yang tepat itu bukan kosong. Coba dengarkan gema aula ini, ia juga menjawab, tapi selalu terlambat sedikit."),
    {minigame:"sahut-irama",title:"Sahut Tepuk di Aula",difficulty:1},
    C("Pola terakhir lebih panjang. Mikayla menghadapinya bagaimana?",[
      O("Menghitung dalam hati sebelum menjawab","sehat",{fokus:4,mental:2},[
        n("Ia membiarkan gema selesai dulu, baru menjawab. Tepuknya bersih, dan ia merasakan kepuasan aneh dari tidak terburu-buru membuktikan bisa.")]),
      O("Menonton tangan guru sampai akhir","sehat",{fokus:3,motivasi:3},[
        gm("Itu dia. Mata dan telinga kerja sama. Kamu tidak menebak akhir polanya, kamu benar-benar melihatnya selesai.")])
    ])
  ]),

  I("v4b-kembalian-kantin","Uang Kecil di Telapak Tangan","kantin","penjual",["sd"],10,{waktu:["siang"]},[
    n("Kantin jam istirahat berbunyi seperti banyak hal sekaligus: sendok, plastik, anak yang memanggil temannya, dan penjual yang hafal pesanan setengah sekolah tanpa mencatat."),
    jual("Roti dan air mineral ya, Nak. Ini kembaliannya. Hitung dulu sebelum pergi, jangan percaya begitu saja sama Ibu, Ibu juga manusia yang bisa salah hitung."),
    m("Biasanya saya langsung masukkan kantong, Bu. Kalau kurang, saya baru sadar di kelas dan malu mau kembali."),
    jual("Makanya hitung di sini, pelan-pelan. Tidak ada yang marah kalau kamu memeriksa uangmu sendiri. Yang bikin antrean lama itu anak yang baru mikir mau beli apa setelah sampai depan."),
    {minigame:"antrean-kantin",title:"Menghitung Kembalian di Kantin",difficulty:1},
    C("Kembaliannya ternyata tepat. Mikayla bagaimana?",[
      O("Berterima kasih dan menyimpannya rapi","sehat",{fokus:3,mood:3},[
        n("Uang kecil itu masuk ke saku tas yang sama setiap hari. Mikayla merasa sedikit lebih besar, bukan karena uangnya, tapi karena ia memeriksa tanpa malu.")]),
      O("Menyisihkan sebagian untuk tabungan","sehat",{mental:3,fokus:3},[
        n("Ia memisahkan satu koin untuk celengan di rumah. Jajan hari ini tetap dinikmati, dan sebagian kecil hari ini ikut menolong rencana lain nanti.")])
    ])
  ]),

  I("v4b-teman-baru-sd","Bangku Kosong di Baris Ketiga","kelas-sd","teman-sd",["sd"],15,{waktu:["pagi"]},[
    n("Anak baru itu berdiri di depan kelas memegang tas dengan dua tangan, seperti tasnya bisa melindunginya dari tiga puluh pasang mata. Guru menunjuk bangku kosong di baris ketiga, tidak jauh dari Mikayla."),
    m("Hai, aku Mikayla. Itu tempat pensil bersama kalau kamu lupa bawa. Kamar mandinya di ujung koridor, kantin di bawah. Kalau bingung, tanya aku saja."),
    sd("Makasih. Di sekolah lamaku, aku duduk paling belakang. Di sini semua orang kelihatan sudah punya teman masing-masing. Aku takut mengganggu."),
    m("Kami juga dulu tidak kenal. Pelan-pelan saja, tidak harus langsung punya banyak teman hari ini. Nanti istirahat kalau mau, kamu bisa ikut kami ke kantin. Kalau mau sendiri dulu juga tidak apa-apa."),
    n("Anak itu mengangguk dan akhirnya meletakkan tasnya di lantai, bukan di pangkuan. Mikayla kembali ke bukunya, memberi ruang tanpa pura-pura tidak peduli."),
    C("Saat kerja berpasangan diumumkan, Mikayla bagaimana?",[
      O("Mengajak anak baru itu jadi pasangan","sehat",{kelompok:4,mood:3},[
        n("Mereka membagi tugas dengan canggung pada awalnya, lalu menemukan ritme. Anak baru itu ternyata rapi menggambar tabel, dan Mikayla senang tidak mengerjakan semuanya sendiri.")]),
      O("Membiarkannya memilih sendiri dulu","sehat",{kelompok:3,mental:3},[
        n("Ia memilih bangku di sebelahnya, dan Mikayla tersenyum dari jauh. Diterima tidak selalu berarti ditarik; kadang cukup diberi pilihan yang aman.")])
    ])
  ]),

  I("v4b-tugas-kelompok-sd","Yang Menggambar, yang Menulis","kelas-sd","teman-sd",["sd"],20,{},[
    sd("Kamu yang tulis semua ya, Kay, tulisanmu rapi. Aku yang gambar. Dia yang presentasi. Sudah, adil kan?"),
    m("Tunggu, menulis semua itu paling lama. Kemarin aku juga yang menulis. Rapi bukan berarti harus selalu aku."),
    n("Meja kelompok mereka penuh kertas karton, spidol yang tutupnya hilang satu, dan tugas yang sebenarnya tidak besar tetapi mulai terasa seperti urusan negara."),
    sd("Iya sih. Aku cuma takut tulisanku jelek terus nilainya kurang. Tapi kalau kamu terus yang nulis, aku tidak latihan-latihan juga."),
    m("Kita bagi per bagian saja. Aku tulis judul dan kesimpulan, kamu isi tengahnya. Kalau ada yang miring, tidak apa-apa, ini tugas kelompok, bukan cetakan."),
    C("Pembagian baru disepakati. Mikayla menambahkan apa?",[
      O("Daftar siapa mengerjakan apa","sehat",{fokus:3,kelompok:4},[
        n("Daftar kecil di pojok karton membuat tidak ada yang bisa pura-pura lupa. Anehnya, suasana justru lebih ringan setelah semuanya tertulis jelas.")]),
      O("Waktu istirahat di tengah pengerjaan","sehat",{mental:3,stamina:3},[
        n("Mereka berhenti sebentar untuk minum dan meregangkan tangan. Tugas yang dikerjakan orang lelah biasanya harus dikerjakan dua kali.")])
    ])
  ]),

  I("v4b-cedera-perpus","Kursi Dekat Jendela","perpustakaan","pustakawan",["sd"],20,{syarat:{cedera:true}},[
    n("Saat teman-temannya ke lapangan, Mikayla berjalan pelan ke perpustakaan. Kakinya sedang tidak boleh diajak berunding, dan ia belajar bahwa menuruti batas itu tidak sama dengan menyerah."),
    pu("Duduk di dekat jendela saja, tidak usah naik tangga kecil itu. Bilang buku apa yang kamu mau, Ibu ambilkan. Minta tolong itu bukan manja, apalagi sedang pemulihan."),
    m("Saya bosan, Bu. Di rumah bosan, di sekolah lihat teman lari juga bosan. Tapi kalau saya paksa, kata Ibu saya dan Kak Lia, sembuhnya malah lebih lama."),
    pu("Bosan itu boleh diakui. Yang penting bosannya tidak menyetir keputusanmu. Ini buku tentang penari dan musisi, ada gambar alat musiknya. Baca pelan-pelan, tidak ada yang mengejar."),
    n("Mikayla membuka buku itu dan membiarkan sore berjalan tanpa dirinya di lapangan. Sedihnya tidak hilang, tetapi duduk di kursi itu terasa seperti pilihan, bukan hukuman."),
    C("Sebelum bel masuk, Mikayla melakukan apa?",[
      O("Mencatat satu hal baru dari buku itu","sehat",{mental:3,fokus:3,motivasi:2},[
        n("Catatannya pendek. Hari yang tidak bisa dipakai latihan ternyata masih bisa dipakai mengerti musik yang selama ini hanya ia dengar dari jauh.")]),
      O("Beristirahat sambil melihat ke luar","sehat",{mental:4,stamina:3},[
        n("Ia tidak memaksa dirinya produktif setiap menit. Kadang pemulihan memang hanya duduk, minum, dan membiarkan badan bekerja tanpa diganggu.")])
    ])
  ]),

  I("v4b-wali-jadwal","Pertanyaan Ibu Wali Kelas","sd","guru",["sd"],15,{waktu:["siang","sore"]},[
    g("Mikayla, Ibu mau tanya sebentar. Minggu ini kamu kelihatan mengantuk dua kali di pelajaran terakhir. Jadwal latihanmu sedang padat, ya?"),
    n("Koridor sudah sepi dan suara sapu penjaga sekolah terdengar dari ujung. Mikayla memegang tali tasnya, menyiapkan jawaban yang jujur, bukan jawaban yang terdengar rajin."),
    m("Iya, Bu, ada latihan tambahan. Tapi saya juga kemarin tidur terlalu malam karena mengerjakan PR setelah pulang. Harusnya PR-nya saya cicil dari siang."),
    g("Terima kasih sudah jujur. Ibu tidak melarang kamu menari, kamu tahu itu. Ibu cuma mau kamu dan orang tuamu tahu kalau sekolah mulai kena. Mau Ibu bantu lihat jadwal minggumu?"),
    {minigame:"jadwal",title:"Menata Ulang Minggu yang Padat",difficulty:1},
    C("Mikayla menerima tawaran itu bagaimana?",[
      O("Menunjukkan jadwalnya apa adanya","sehat",{mental:3,fokus:3,ibu:2},[
        n("Di atas kertas, minggunya memang penuh, tetapi ada dua sela kecil yang selama ini habis tanpa ia sadari. Melihatnya tertulis membuat masalahnya bisa diatur.")]),
      O("Berjanji bercerita dulu ke ibu di rumah","sehat",{ibu:4,mental:3},[
        m("Nanti malam saya cerita ke Ibu dulu, Bu. Biar yang mengatur bukan saya sendiri diam-diam. Besok saya kabari Ibu lagi.")])
    ])
  ]),

  I("v4b-kotak-saran","Kotak Kayu di Dekat Kantor","sd","guru",["sd"],15,{},[
    n("Kotak saran di dekat kantor terbuat dari kayu dan lubangnya sempit. Kebanyakan anak melewatinya begitu saja, seolah kotak itu bagian dari dinding yang tidak pernah dibuka siapa pun."),
    m("Bu, kotak ini beneran dibaca? Kalau saya tulis saran, nanti dibaca atau cuma masuk lalu hilang?"),
    g("Dibaca setiap Jumat. Tidak semua saran bisa dilakukan, tapi semua dibaca. Saran yang baik itu jelas masalahnya dan sopan bunyinya. Bukan cuma kantinnya jauh, titik."),
    n("Mikayla memikirkan keran air minum di dekat lapangan yang alirannya kecil sekali. Anak-anak antre lama, lalu sebagian menyerah dan kembali ke kelas tanpa minum cukup."),
    m("Kalau saya tulis soal keran air, saya tulis juga kapan antrinya paling panjang ya, Bu. Biar yang membaca tahu ini bukan karangan saya."),
    C("Mikayla menulis sarannya bagaimana?",[
      O("Singkat, jelas, dan memakai namanya","sehat",{fokus:3,kelompok:3,mental:2},[
        n("Ia menandatangani kertas kecil itu tanpa ragu. Saran yang sopan tidak perlu bersembunyi, dan ia ingin bisa ditanya kalau ada yang kurang jelas.")]),
      O("Mengajak teman yang juga merasakan","sehat",{kelompok:4,fokus:2},[
        n("Dua temannya menambahkan kalimat masing-masing. Kotak kayu itu tiba-tiba terasa seperti pintu kecil yang memang bisa diketuk.")])
    ])
  ]),

  I("v4b-semut-lapangan","Barisan Paling Disiplin","lapangan","teman-sd",["sd"],10,{waktu:["pagi","siang"],cuaca:["cerah","panas"]},[
    sd("Kay, lihat semutnya. Mereka bawa remah roti yang lebih besar dari badannya. Kalau aku disuruh bawa tas sebesar itu, aku sudah protes dari gerbang."),
    n("Di tepi lapangan, barisan semut bergerak dari bawah bangku ke celah semen. Tidak ada yang menabrak, tidak ada yang berhenti untuk mengeluh, dan remah roti itu berpindah tangan tanpa drama."),
    m("Mereka gantian, lihat. Yang capek mundur, yang lain maju. Di sanggar Kak Lia juga bilang formasi bagus itu bukan yang paling kuat di depan terus."),
    sd("Kamu bisa menghubungkan semut dengan tari. Hebat juga. Tapi benar sih, kemarin tugas kelompok kita berantakan karena semua mau pegang spidol yang sama."),
    n("Mereka menonton sampai remah terakhir masuk celah. Istirahat hampir habis, dan Mikayla merasa baru menonton pertunjukan kecil yang tidak meminta tepuk tangan."),
    C("Sebelum kembali ke kelas, Mikayla melakukan apa?",[
      O("Membuang bungkus jajannya ke tempat sampah","sehat",{mental:3,kelompok:2},[
        n("Semut boleh bekerja, tetapi lapangan tidak perlu diberi pekerjaan tambahan oleh manusia. Bangku itu ia tinggalkan lebih bersih daripada saat ia datang.")]),
      O("Menggambar barisan semut di buku kecil","sehat",{fokus:3,mood:3},[
        n("Gambarnya hanya titik-titik dan satu remah besar. Cukup untuk mengingat bahwa kerja sama kadang terlihat sangat kecil dari jauh.")])
    ])
  ]),

  I("v4b-bekal-ibu","Catatan di Bawah Tutup Bekal","kantin","teman-sd",["sd"],15,{waktu:["siang"]},[
    n("Di bawah tutup kotak bekalnya ada kertas kecil terlipat. Tulisan ibunya pendek saja: makan pelan-pelan, minum yang cukup, sore ini tidak usah buru-buru. Mikayla membacanya dua kali."),
    sd("Ibumu suka nulis catatan ya? Ibuku kalau pesan, lewat suara dari dapur. Kedengaran sampai gerbang, tidak perlu kertas."),
    m("Tidak setiap hari. Justru karena jarang, aku senang. Kayak Ibu ikut duduk sebentar, padahal Ibu di rumah. Bekalnya juga masih hangat sedikit."),
    sd("Makan yang benar ya, jangan sambil baca buku terus. Kemarin kamu makan sambil menghafal, nasinya hampir masuk ke halaman PR."),
    n("Mikayla menutup bukunya dan makan sungguhan. Kantin ramai, temannya bercerita tentang kucing tetangga, dan siang itu tidak perlu diisi apa-apa lagi supaya terasa cukup."),
    C("Sesudah makan, Mikayla menyimpan catatan itu di mana?",[
      O("Di saku buku jurnalnya","sehat",{ibu:4,mood:3},[
        n("Kertas kecil itu bergabung dengan tiket dan label lain yang ia simpan. Bukan barang berharga bagi orang lain, tetapi harinya ada di situ.")]),
      O("Kembali ke kotak bekal untuk dibalas","sehat",{ibu:4,mental:2},[
        m("Nanti di rumah aku tulis balasannya di belakangnya. Biar Ibu tahu catatannya sampai dan bekalnya habis dengan benar.")])
    ])
  ]),

  I("v4b-perpus-sepi","Sepi yang Tidak Menakutkan","perpustakaan",null,["sd"],15,{waktu:["siang","sore"],syarat:{moodMaks:55}},[
    n("Ada hari ketika Mikayla tidak sedih karena satu hal besar, hanya lelah oleh banyak hal kecil yang datang bersamaan. Perpustakaan pada jam seperti ini sepi, dan sepi itu tidak menuntutnya tersenyum."),
    n("Ia memilih buku bergambar yang sudah pernah ia baca. Cerita yang sudah dikenal terasa seperti jalan pulang: tidak ada belokan mengejutkan, dan ia boleh berjalan sepelan yang ia mau."),
    m("Tidak apa-apa hari ini pelan. Besok juga masih ada. Aku tidak harus membereskan semua perasaanku sebelum bel pulang."),
    n("Cahaya dari jendela bergeser sedikit demi sedikit di atas meja. Di luar, anak-anak berteriak di lapangan, tetapi suara itu jauh dan tidak menariknya ke mana-mana."),
    n("Ketika bel berbunyi, Mikayla mengembalikan buku ke raknya dengan benar. Hatinya belum ringan sepenuhnya, namun ia tahu tempat yang aman untuk duduk sebentar, dan itu pengetahuan yang berguna."),
    C("Sebelum keluar, Mikayla memilih apa?",[
      O("Minum air dan mencuci muka","sehat",{hidrasi:4,mental:3},[
        n("Air dingin di wajahnya seperti menutup satu halaman dengan rapi. Ia pulang dengan langkah biasa, tidak pura-pura ceria, tidak juga tenggelam.")]),
      O("Menulis satu kalimat di jurnal","sehat",{mental:4,fokus:2},[
        n("Kalimatnya jujur dan pendek. Menuliskannya membuat lelah itu punya batas, bukan kabut yang memenuhi seluruh hari.")])
    ])
  ]),

  I("v4b-piket-perpus-sd","Debu di Rak Paling Atas","perpustakaan","pustakawan",["sd"],15,{waktu:["sore"]},[
    pu("Kamu tidak usah naik ke rak atas. Pegang lap ini, bersihkan meja baca saja. Membantu itu ada batas amannya, dan Ibu tidak mau ada anak jatuh demi debu."),
    n("Sore di perpustakaan berbau kertas hangat. Mikayla mengelap meja satu per satu, menemukan penghapus berbentuk stroberi dan pensil tanpa ujung yang ditinggalkan seseorang."),
    m("Barang hilang selalu banyak ya, Bu. Penghapus ini lucu, pasti ada yang mencari. Ditaruh di kotak dekat pintu itu?"),
    pu("Iya, dan tulis tanggal ditemukannya. Kalau cuma ditumpuk, nanti tidak ada yang tahu mana yang baru. Kamu rapi, Mikayla, tapi ingat pulang tepat waktu juga bagian dari rapi."),
    n("Mikayla menaruh penghapus stroberi itu di kotak barang hilang dengan catatan kecil. Ia membayangkan pemiliknya menemukannya besok dan merasa hari itu sedikit lebih baik."),
    C("Pekerjaan sore itu ditutup dengan apa?",[
      O("Merapikan kursi ke bawah meja","sehat",{kelompok:3,mental:2},[
        n("Ruangan yang ditinggalkan rapi menyambut orang berikutnya tanpa kata-kata. Mikayla menyukai kebaikan kecil yang tidak diketahui siapa pelakunya.")]),
      O("Pulang sebelum terlalu sore","sehat",{mental:3,stamina:3,ibu:2},[
        pu("Itu pilihan yang Ibu suka. Membantu yang baik tidak membuat orang di rumah khawatir menunggu. Sampai besok, Mikayla.")])
    ])
  ]),

  I("v4b-mikroskop-1","Dunia di Ujung Lensa","lab-ipa","guru-ipa",["smp"],25,{quest:{id:"v4b-mikroskop",tahap:1,judul:"Melihat yang Tidak Kelihatan",total:3}},[
    n("Laboratorium IPA berbau sabun dan logam bersih. Mikroskop di meja Mikayla lebih berat daripada kelihatannya, dan guru sudah mengingatkan dua kali supaya diangkat dari lengannya, bukan dari tabungnya."),
    gi("Mulai dari perbesaran paling kecil. Anak yang langsung mencari yang paling besar biasanya cuma menemukan kabut, lalu menyalahkan preparatnya. Pelan-pelan, atur cahayanya dulu."),
    m("Seperti menghafal tarian dari garis besarnya ya, Bu. Kalau langsung detail jari, saya malah kehilangan arah badannya ke mana."),
    gi("Persis, dan Ibu senang kamu menghubungkannya sendiri. Sekarang letakkan preparat bawang merahnya. Jangan sentuh kaca penutupnya dengan jari, sidik jarimu akan ikut jadi bahan pengamatan."),
    {minigame:"eksperimen-ipa",title:"Memfokuskan Mikroskop",difficulty:1},
    C("Bayangan mulai jelas. Mikayla melakukan apa dulu?",[
      O("Mengatur fokus halus sedikit demi sedikit","sehat",{fokus:5,mental:2},[
        n("Dinding-dinding sel muncul seperti susunan bata merah muda yang sangat rapi. Mikayla menahan napas sebentar, kagum bahwa kulit bawang menyimpan arsitektur seperti itu.")]),
      O("Memanggil teman sekelompok melihat","sehat",{kelompok:4,fokus:2},[
        m("Sini, lihat dulu sebelum aku geser. Gantian ya, jangan pegang mejanya. Kalau goyang sedikit saja, gambarnya lari jauh.")])
    ])
  ]),

  I("v4b-mikroskop-2","Sketsa yang Jujur","lab-ipa","teman-smp",["smp"],20,{quest:{id:"v4b-mikroskop",tahap:2,judul:"Melihat yang Tidak Kelihatan",total:3},janji:{id:"v4b-bawa-sketsa-sel",teks:"Membawa sketsa sel yang sudah dirapikan untuk laporan kelompok",hariLagi:2}},[
    smp("Gambarku kok kayak tembok miring? Di buku selnya rapi banget. Aku gambar ulang dari buku saja ya, biar bagus."),
    m("Jangan. Bu Guru bilang sketsa itu yang kita lihat, bukan yang di buku. Punyaku juga ada sel yang gepeng di pojok. Itu beneran ada tadi."),
    n("Di kertas laporan mereka ada dua gambar yang tidak sama persis, karena preparatnya memang bergeser di antara dua pengamatan. Mikayla memberi label dengan garis lurus memakai penggaris."),
    smp("Oke, tapi kamu bantu rapikan labelnya ya. Aku yang tulis penjelasannya. Besok lusa kamu bawa sketsa bersihnya, janji? Aku takut kertas ini ketindih buku terus hilang."),
    n("Mikayla memasukkan sketsa itu ke map plastik, bukan diselipkan asal di buku. Pengalaman kehilangan catatan latihan sudah mengajarinya cukup mahal."),
    C("Supaya laporan kelompoknya adil, Mikayla mengusulkan apa?",[
      O("Setiap orang menandatangani bagiannya","sehat",{kelompok:4,fokus:3},[
        n("Tidak ada yang bisa bersembunyi dan tidak ada yang mengambil kerja orang lain. Kelompok kecil itu tiba-tiba terasa seperti tim sungguhan.")]),
      O("Memeriksa label bersama sebelum pulang","sehat",{fokus:4,kelompok:2},[
        smp("Untung diperiksa. Panahku menunjuk ke tempat kosong. Kamu memang menyebalkan soal detail, Kay, tapi menyebalkan yang menyelamatkan nilai.")])
    ])
  ]),

  I("v4b-mikroskop-3","Pertanyaan sesudah Praktikum","lab-ipa","guru-ipa",["smp"],20,{quest:{id:"v4b-mikroskop",tahap:3,judul:"Melihat yang Tidak Kelihatan",total:3},sekali:true,item:{id:"v4b-sketsa-sel",nama:"Sketsa sel bawang merah"}},[
    n("Laporan kelompok Mikayla dikembalikan dengan catatan tinta hijau di pinggirnya. Bukan coretan marah, hanya dua pertanyaan dan satu kata yang digarisbawahi: jujur."),
    gi("Ibu suka sketsa kalian karena tidak menyalin buku. Sekarang jawab pertanyaan Ibu: kenapa sel di tepi preparat kelihatan berbeda dari yang di tengah?"),
    m("Mungkin karena kulit bawangnya terlipat sedikit di tepi, Bu, jadi cahayanya tidak sama. Kami tulis mungkin karena tidak mengulang pengamatannya."),
    gi("Jawaban yang tahu batasnya sendiri. Itu lebih ilmiah daripada jawaban panjang yang pura-pura yakin. Kalau ada waktu minggu depan, kalian boleh mengulang dengan preparat baru."),
    n("Mikayla menempel catatan itu di buku IPA-nya. Ia mulai paham bahwa sains dan tari sama-sama menghargai pengamatan yang jujur, hanya alatnya yang berbeda."),
    C("Sebelum meninggalkan lab, Mikayla memilih apa?",[
      O("Mengembalikan mikroskop sesuai urutan","sehat",{mental:3,kelompok:3},[
        n("Lensa diturunkan, kabel digulung, penutup dipasang. Meja lab yang bersih adalah terima kasih paling jelas kepada kelas berikutnya.")]),
      O("Mencatat pertanyaan untuk praktikum berikut","sehat",{fokus:4,motivasi:3},[
        gi("Tulis yang besar di halaman pertama. Pertanyaan bagus yang tidak dicatat biasanya kalah oleh bel istirahat.")])
    ])
  ]),

  I("v4b-ansambel-1","Bagian yang Tidak Menonjol","ruang-musik","guru-musik",["smp"],25,{quest:{id:"v4b-ansambel",tahap:1,judul:"Ansambel Kecil Ruang Musik",total:3}},[
    n("Ruang musik SMP punya piano tua, beberapa gitar sekolah, dan papan tulis yang masih menyimpan sisa notasi dari kelas sebelumnya. Guru membagi bagian ansambel kecil tanpa upacara besar."),
    gm("Mikayla, kamu pegang pola ritme yang berulang. Tidak menonjol, tapi kalau kamu berhenti, semua orang sadar ada yang hilang. Mau coba?"),
    m("Mau, Pak. Di sanggar saya sering di depan sekarang. Sekali-sekali jadi yang menjaga dari belakang kayaknya bagus juga buat saya."),
    gm("Itu jawaban orang yang mulai mengerti kelompok. Dengarkan basnya, jangan kejar melodinya. Tugasmu membuat yang lain berani, bukan ikut berlari."),
    {minigame:"sahut-irama",title:"Menjaga Pola Ritme Ansambel",difficulty:2},
    C("Latihan pertama selesai. Mikayla merasakan apa?",[
      O("Bangga pada bagian yang stabil","sehat",{mental:4,kelompok:3},[
        n("Tidak ada yang bertepuk tangan untuk pola berulang, tetapi lagu itu berdiri di atasnya. Mikayla mengingat anggota Kelompok 3 yang jarang terlihat dan berjanji lebih memperhatikan.")]),
      O("Ingin mencatat hitungannya","sehat",{fokus:4,motivasi:2},[
        n("Ia menulis hitungan masuknya di partitur dengan pensil tipis. Kebiasaan sanggar ternyata berguna di ruangan mana pun yang punya irama.")])
    ])
  ]),

  I("v4b-ansambel-2","Masuk Terlambat Satu Ketuk","ruang-musik","teman-smp",["smp"],20,{quest:{id:"v4b-ansambel",tahap:2,judul:"Ansambel Kecil Ruang Musik",total:3},janji:{id:"v4b-latihan-ansambel",teks:"Datang latihan ansambel berikutnya tepat waktu",hariLagi:2}},[
    smp("Maaf, aku masuk terlambat terus di bagian tengah. Aku dengar melodinya, terus kepalaku ikut menyanyi, tanganku lupa tugasnya sendiri."),
    m("Aku juga pernah begitu di tari. Coba jangan dengarkan semuanya. Pilih satu suara buat pegangan, misalnya ketukanku. Kalau ketukanku sudah dua kali, kamu masuk."),
    n("Mereka mengulang bagian tengah itu tanpa guru, pelan dan tanpa saling menyalahkan. Ruang musik sore itu hanya berisi mereka berdua dan kipas angin yang berdecit tidak berirama."),
    smp("Eh, bisa. Sekali lagi ya, tapi jangan lebih cepat dulu. Aku mau badanku hafal rasanya, bukan cuma kepalaku yang tahu."),
    n("Mikayla mengangguk dan menjaga temponya tetap sabar. Mengajar teman sebaya ternyata mirip memimpin Kelompok 3: yang dibutuhkan bukan suara paling keras, melainkan pegangan yang tidak goyang."),
    C("Sesudah tiga kali berhasil, Mikayla mengusulkan apa?",[
      O("Berhenti selagi berhasil","sehat",{mental:4,kelompok:3},[
        m("Cukup dulu. Kalau diteruskan sampai capek, yang diingat badanmu malah salahnya. Besok kita sambung dari yang sudah benar ini.")]),
      O("Mencoba sekali dengan tempo asli","sehat",{fokus:3,motivasi:3},[
        n("Tempo asli terasa menakutkan hanya pada dua ketuk pertama. Sesudah itu tangan temannya menemukan jalannya sendiri, dan mereka tertawa lega bersamaan.")])
    ])
  ]),

  I("v4b-ansambel-3","Dimainkan untuk Kelas Sendiri","aula-sekolah","guru-musik",["smp"],25,{quest:{id:"v4b-ansambel",tahap:3,judul:"Ansambel Kecil Ruang Musik",total:3},sekali:true},[
    n("Ansambel kecil itu akhirnya dimainkan di aula untuk kelas mereka sendiri, tanpa panggung tinggi dan tanpa pengumuman besar. Kursi disusun melengkung, dan guru duduk di baris belakang seperti penonton biasa."),
    gm("Ingat, ini bukan ujian keberanian. Mainkan seperti latihan terakhir kalian: dengarkan satu sama lain. Kalau ada yang salah, jangan berhenti untuk minta maaf di tengah lagu."),
    m("Siap, Pak. Saya jaga polanya. Yang lain boleh bernapas, saya tidak akan lari."),
    n("Lagu itu berjalan dengan satu kesalahan kecil yang tertutup oleh kelompoknya sendiri. Mikayla merasakannya lewat ketukan di tangannya: tidak ada yang panik, tidak ada yang menoleh menyalahkan."),
    n("Tepuk tangan kelas mereka sederhana dan hangat. Tidak ada gelar apa pun di ruangan itu, hanya kepuasan menyelesaikan sesuatu bersama sampai nada terakhir."),
    C("Sesudah alat dibereskan, Mikayla memilih apa?",[
      O("Mengucapkan terima kasih ke kelompoknya","sehat",{kelompok:5,mood:3},[
        n("Ia menyebut satu hal baik dari setiap orang, termasuk yang bagiannya paling sepi. Kebiasaan itu akan ia bawa pulang ke sanggar tanpa ragu.")]),
      O("Menulis catatan di jurnal malam ini","sehat",{mental:3,motivasi:4},[
        m("Hari ini aku belajar jadi latar yang kuat. Ternyata rasanya tidak kalah dari berdiri di depan. Itu harus kuingat waktu memimpin nanti.")])
    ])
  ]),

  I("v4b-aula-1","Daftar di Papan Aula","aula-sekolah","guru",["smp"],25,{quest:{id:"v4b-aula-budaya",tahap:1,judul:"Menyiapkan Aula untuk Hari Budaya",total:3}},[
    n("Di papan aula tertulis daftar persiapan hari budaya sekolah: kursi, kabel, air minum, ruang tunggu, dan satu baris yang digarisbawahi dua kali, jangan sampai ada yang tampil tanpa makan."),
    g("Mikayla, kamu biasa di belakang panggung. Menurutmu apa yang paling sering dilupakan orang yang hanya memikirkan acara dari depan?"),
    m("Tempat duduk buat yang menunggu, Bu. Dan air. Orang kira penampil cuma butuh panggung, padahal menunggu sambil berdiri itu menghabiskan tenaga sebelum mulai."),
    g("Tulis itu di daftar. Pengalamanmu berguna di sini, bukan cuma gerakan tarimu. Kita buat acara yang ramah untuk yang tampil dan yang menonton. Aula yang baik tidak membuat siapa pun merasa jadi beban hanya karena butuh duduk dan minum."),
    {minigame:"manajemen-pertunjukan",title:"Menyusun Persiapan Aula",difficulty:1},
    C("Mikayla mengambil tanggung jawab apa?",[
      O("Ruang tunggu dan air minum","sehat",{kelompok:4,mental:3},[
        n("Ia menghitung kursi dan memastikan ada jalan keluar yang tidak tertutup tas. Hal-hal membosankan itulah yang membuat hari acara terasa tenang.")]),
      O("Urutan tampil dan pengingat waktu","sehat",{fokus:4,kelompok:2},[
        g("Boleh, tapi ingat memberi jeda. Jadwal yang tidak punya napas akan molor sambil menyalahkan semua orang.")])
    ])
  ]),

  I("v4b-aula-2","Kabel yang Diselotip","aula-sekolah","teman-smp",["smp"],20,{quest:{id:"v4b-aula-budaya",tahap:2,judul:"Menyiapkan Aula untuk Hari Budaya",total:3}},[
    smp("Kabel speakernya lewat tengah jalan. Aku sudah hampir kesandung dua kali, dan aku yang memasangnya. Ini memalukan sekaligus berbahaya."),
    m("Kita putar lewat tepi dinding saja, lalu selotip yang masih menyeberang. Di sanggar, kabel di lantai itu musuh penari. Satu kesandung bisa mengubah seluruh hari."),
    n("Mereka bekerja berdua, satu memegang kabel, satu menempel selotip lantai dengan rapi. Aula yang tadinya penuh barang mulai punya jalan yang jelas untuk kaki manusia."),
    smp("Kamu serius banget soal lantai. Tapi aku mulai paham. Kamu melihat ruangan dari kaki dulu, ya? Aku dari dekorasinya. Untung kita satu kelompok, jadi aulanya aman sekaligus tidak kelihatan seperti gudang."),
    {minigame:"lampu",title:"Mengarahkan Lampu Aula",difficulty:1},
    C("Sesudah kabel aman, Mikayla memeriksa apa lagi?",[
      O("Tangga kecil ke panggung","sehat",{fisik:3,kelompok:3},[
        n("Anak tangga kedua goyang sedikit dan langsung dilaporkan ke guru. Tidak ada yang boleh menemukan masalah itu dengan kakinya sendiri di hari acara.")]),
      O("Pintu keluar yang tertutup kursi","sehat",{mental:3,kelompok:4},[
        n("Kursi-kursi digeser sampai pintu terbuka penuh. Aula yang aman tidak terlihat heroik, dan memang begitulah seharusnya.")])
    ])
  ]),

  I("v4b-aula-3","Hari Budaya yang Sederhana","aula-sekolah","guru",["smp"],25,{quest:{id:"v4b-aula-budaya",tahap:3,judul:"Menyiapkan Aula untuk Hari Budaya",total:3},sekali:true},[
    n("Hari budaya sekolah berjalan tanpa kemewahan: pembacaan puisi, ansambel kelas, tarian daerah dari beberapa kelompok, dan stan makanan kelas yang antreannya lebih panjang dari acaranya."),
    g("Lihat ruang tunggunya, Mikayla. Semua duduk, semua minum, tidak ada yang menangis karena kostumnya tertinggal. Daftar membosankanmu bekerja."),
    m("Saya senang, Bu. Biasanya saya yang ditolong orang di belakang panggung. Hari ini saya tahu rasanya jadi orang yang memastikan semuanya ada."),
    n("Ketika giliran kelompok tari sekolah selesai, Mikayla membantu melipat selendang pinjaman dan menghitungnya dua kali. Tidak ada peringkat diumumkan, dan aula tetap penuh tepuk tangan."),
    n("Sore itu kursi ditumpuk bersama-sama. Mikayla pulang dengan tangan berdebu dan kepala penuh catatan tentang cara merawat acara, bukan hanya cara tampil di dalamnya."),
    C("Sebelum pulang, Mikayla menyempatkan apa?",[
      O("Makan dan minum dengan benar","sehat",{kenyang:5,hidrasi:4,stamina:2},[
        n("Ia tidak melewatkan makan demi beres-beres. Pelajaran yang ia tulis di papan aula berlaku juga untuk dirinya sendiri, dan ia menepatinya.")]),
      O("Mengucapkan terima kasih ke petugas aula","sehat",{kelompok:4,mood:3},[
        g("Mereka akan ingat itu, Mikayla. Banyak orang ingat panggungnya, sedikit yang ingat orang yang membuka pintunya pagi-pagi.")])
    ])
  ]),

  I("v4b-antrean-1","Yang Menyerobot dengan Senyum","kantin","penjual",["smp"],15,{waktu:["siang"],quest:{id:"v4b-antrean-adil",tahap:1,judul:"Antrean yang Adil di Kantin",total:3}},[
    n("Antrean kantin SMP bergerak seperti ular yang ragu. Di depan Mikayla, seorang anak menyelip sambil tersenyum dan berkata cuma titip satu, padahal titipannya ternyata untuk empat orang."),
    jual("Nak, titip itu boleh, tapi antreannya tetap satu orang satu tempat. Kalau semua titip empat, yang di belakang tidak akan pernah sampai. Kasihan yang sudah menunggu."),
    m("Bu, kalau dibuat dua jalur bagaimana? Satu untuk yang sudah tahu mau beli apa, satu untuk yang masih memilih. Yang lama itu biasanya yang masih mikir di depan."),
    jual("Idemu masuk akal. Tapi Ibu tidak bisa mengatur sekolah sendirian. Bicarakan dengan guru piket, jangan cuma jadi keluhan di antrean. Kamu berani?"),
    {minigame:"antrean-kantin",title:"Menjaga Antrean Tetap Bergerak",difficulty:2},
    C("Mikayla menanggapi tantangan itu bagaimana?",[
      O("Menyanggupi bicara ke guru piket","sehat",{mental:3,kelompok:4},[
        n("Ia mencatat jam antrean terpanjang di ponsel catatannya, bukan hanya membawa perasaan kesal. Usulan yang punya pengamatan lebih mudah didengarkan.")]),
      O("Mengajak teman sekelas ikut mengusulkan","sehat",{kelompok:5,fokus:2},[
        m("Kalau cuma aku, kedengarannya kayak aku yang tidak sabar. Kalau kami bertiga bawa catatan, itu namanya usul, bukan ngambek.")])
    ])
  ]),

  I("v4b-antrean-2","Menghitung Menit Istirahat","kantin","teman-smp",["smp"],20,{waktu:["siang"],quest:{id:"v4b-antrean-adil",tahap:2,judul:"Antrean yang Adil di Kantin",total:3},janji:{id:"v4b-usul-antrean",teks:"Menyampaikan usul dua jalur kantin ke guru piket",hariLagi:1}},[
    smp("Istirahat dua puluh menit, antre sepuluh menit, makan lima menit, sisanya lari ke kelas. Perutku protes, Kay. Makan terburu-buru itu tidak enak sama sekali."),
    m("Makanya kita catat beneran. Jam berapa antrean paling panjang, berapa orang, dan di mana macetnya. Bu Guru piket lebih dengar angka daripada keluhan."),
    n("Mereka berdiri di tepi kantin dengan buku kecil, merasa seperti peneliti lapangan yang objeknya bau gorengan. Dua anak bertanya apakah mereka sedang dihukum, dan mereka tertawa."),
    smp("Macetnya di pembayaran, lihat. Uang besar semua, kembaliannya lama. Kalau ada pengingat siapkan uang pas, mungkin lebih cepat."),
    n("Mikayla menulis itu juga. Masalah yang diamati dari dekat ternyata punya lebih dari satu sebab, dan usul mereka jadi lebih masuk akal daripada sekadar menambah jalur."),
    C("Catatan mereka ditutup dengan apa?",[
      O("Tiga usul kecil yang bisa dicoba","sehat",{fokus:4,kelompok:3},[
        n("Bukan rencana besar yang menakutkan, hanya jalur, pengingat uang pas, dan menu yang ditempel sebelum antrean. Kecil, tetapi bisa dimulai minggu ini.")]),
      O("Janji menemui guru piket besok","sehat",{mental:3,kelompok:4},[
        smp("Besok ya, jangan ditunda sampai kita lupa rasanya antre. Aku yang bawa catatannya, kamu yang mulai bicara. Adil.")])
    ])
  ]),

  I("v4b-antrean-3","Dua Jalur, Satu Papan Menu","kantin","penjual",["smp"],15,{waktu:["siang"],quest:{id:"v4b-antrean-adil",tahap:3,judul:"Antrean yang Adil di Kantin",total:3},sekali:true},[
    n("Seminggu kemudian ada papan menu di awal antrean dan garis selotip membagi dua jalur. Tidak sempurna, masih ada yang bingung, tetapi antrean bergerak dan tidak ada lagi yang memilih menu di depan kasir."),
    jual("Lihat hasil catatan kalian. Ibu sampai bisa napas di jam istirahat. Yang titip empat itu sekarang antre beneran, walau wajahnya masih kaget."),
    m("Saya juga kaget usul kecil bisa jalan, Bu. Kemarin saya kira harus jadi orang penting dulu baru didengar."),
    jual("Orang yang mengamati dengan benar itu sudah penting, Nak. Sekarang makan yang tenang. Kamu sudah menolong banyak perut, termasuk perutmu sendiri."),
    n("Mikayla duduk dengan makanannya dan benar-benar punya waktu menghabiskannya. Sepuluh menit yang kembali itu terasa seperti hadiah yang ia buat bersama teman-temannya."),
    C("Waktu istirahat yang tersisa dipakai apa?",[
      O("Mengobrol tanpa melihat jam terus","sehat",{mood:4,kelompok:3},[
        n("Obrolan mereka sampai ke hal-hal tidak penting yang justru membuat pertemanan. Sekolah ternyata juga dibangun dari menit-menit seperti ini.")]),
      O("Kembali ke kelas tanpa berlari","sehat",{mental:3,stamina:3},[
        n("Jalan biasa ke kelas terasa mewah. Mikayla menyimpan pelajaran itu: sistem yang adil memberi orang waktu untuk menjadi manusia.")])
    ])
  ]),

  I("v4b-pohon-1","Pohon yang Daunnya Menguning","lapangan","guru-ipa",["smp"],20,{waktu:["pagi","siang"],quest:{id:"v4b-pohon-lapangan",tahap:1,judul:"Merawat Peneduh Lapangan",total:3}},[
    n("Pohon peneduh di sudut lapangan daunnya menguning di satu sisi. Bangku di bawahnya biasanya paling diperebutkan, tetapi minggu ini anak-anak mulai menghindar karena daun kering berjatuhan ke bekal."),
    gi("Sebelum menyimpulkan pohonnya sakit, kita amati dulu. Tanahnya kering atau basah? Ada luka di batangnya? Sisi mana yang kena matahari paling lama?"),
    m("Tanahnya keras sekali, Bu, dan ada bekas tali di batang bawah. Mungkin dulu diikat sesuatu lalu lupa dilepas. Kasihan, dia tidak bisa bilang."),
    gi("Makanya kita yang harus melihat. Catat pengamatanmu, lalu kita tanya petugas sekolah kapan terakhir disiram dan dipupuk. Jangan langsung memberi apa-apa tanpa tahu masalahnya."),
    n("Mikayla berjongkok mencatat keadaan tanah dan batang. Pohon itu selama ini hanya latar istirahatnya; hari ini ia jadi makhluk hidup yang punya riwayat."),
    C("Pengamatan pertama ditutup dengan apa?",[
      O("Foto dan catatan tanggalnya","sehat",{fokus:4,mental:2},[
        n("Tanpa catatan, minggu depan tidak ada yang tahu apakah pohonnya membaik atau hanya perasaan mereka yang berubah. Mikayla mulai menyukai bukti sederhana.")]),
      O("Melepas sisa tali dengan izin guru","sehat",{kelompok:3,fisik:2,mood:3},[
        gi("Pelan-pelan, jangan melukai kulitnya. Nah. Kadang menolong itu bukan menambah sesuatu, tapi melepaskan yang mengikat.")])
    ])
  ]),

  I("v4b-pohon-2","Jadwal Siram yang Masuk Akal","lapangan","teman-smp",["smp"],20,{waktu:["pagi","sore"],quest:{id:"v4b-pohon-lapangan",tahap:2,judul:"Merawat Peneduh Lapangan",total:3},janji:{id:"v4b-siram-pohon",teks:"Menyiram pohon peneduh lapangan sesuai jadwal kelompok",hariLagi:2}},[
    smp("Kalau kita siram setiap hari yang banyak, cepat sembuh tidak? Aku bisa bawa ember besar. Tenagaku lagi banyak, habis sarapan dua piring."),
    m("Kata Bu Guru jangan berlebihan. Aku pernah belajar dari kacang hijau waktu SD: dibantu terus-terusan juga bisa rusak. Kita ikut jadwalnya saja, pagi dan secukupnya."),
    n("Mereka menggemburkan tanah di sekitar batang dengan sekop kecil sekolah, hati-hati tidak mengenai akar. Tanahnya memang keras seperti tidak pernah diajak bicara bertahun-tahun."),
    {minigame:"berkebun",title:"Menggemburkan Tanah Peneduh",difficulty:2},
    smp("Oke, jadwalnya kita tempel di kelas. Aku Senin, kamu Rabu, dia Jumat. Kalau hujan, libur siram. Pohonnya juga berhak tidak kebanjiran. Dan yang menyiram jangan sambil main air, nanti tanahnya becek dan kita yang dimarahi petugas sekolah."),
    C("Mikayla menambahkan aturan apa di jadwal itu?",[
      O("Catat keadaan daun tiap menyiram","sehat",{fokus:4,kelompok:2},[
        n("Catatan kecil itu membuat giliran siram bukan sekadar tugas, tetapi pengamatan yang bersambung. Mereka mulai merasa bertanggung jawab pada sesuatu yang hidup.")]),
      O("Ganti orang bila ada yang berhalangan","sehat",{kelompok:4,mental:3},[
        m("Kalau aku latihan sampai sore, aku kabari sebelumnya, bukan hilang. Jadwal yang baik itu yang tahu manusia bisa berhalangan.")])
    ])
  ]),

  I("v4b-pohon-3","Daun Baru di Sisi yang Kuning","lapangan","guru",["smp"],15,{waktu:["pagi"],quest:{id:"v4b-pohon-lapangan",tahap:3,judul:"Merawat Peneduh Lapangan",total:3},sekali:true},[
    n("Beberapa minggu kemudian, di sisi yang dulu menguning muncul daun-daun baru yang lebih terang. Tidak dramatis, tidak seperti di film, tetapi cukup membuat kelompok kecil itu berhenti dan menunjuk bersamaan."),
    g("Kalian lihat? Tidak ada yang bisa mengklaim ini hasil satu orang. Yang menyiram, yang mencatat, yang melepas tali, semuanya ikut. Termasuk pohonnya sendiri."),
    m("Saya senang dia tidak harus cepat-cepat sembuh buat kami, Bu. Kami cuma memberi keadaan yang benar, sisanya dia yang bekerja pelan-pelan."),
    n("Bangku di bawahnya mulai diperebutkan lagi. Mikayla duduk sebentar di ujungnya, merasakan teduh yang dulu ia anggap sudah seharusnya ada."),
    n("Ia memikirkan badannya sendiri, latihan, dan istirahat. Keadaan yang benar dan waktu yang cukup ternyata bukan pelajaran yang hanya berlaku untuk pohon."),
    C("Sebelum masuk kelas, Mikayla melakukan apa?",[
      O("Memperbarui catatan terakhir kelompok","sehat",{fokus:3,kelompok:3,mental:2},[
        n("Catatan itu ditutup dengan tanggal dan keadaan daun baru. Tugas sekolah yang selesai dengan bukti terasa lebih memuaskan daripada tugas yang sekadar dikumpulkan.")]),
      O("Duduk menikmati teduhnya sebentar","sehat",{mental:4,mood:4},[
        g("Nikmati. Kalian merawatnya tanpa mengharapkan apa-apa, dan sekarang dia mengembalikan teduh. Itu pertukaran yang adil.")])
    ])
  ]),

  I("v4b-kubis-ungu","Indikator dari Dapur","lab-ipa","guru-ipa",["smp"],25,{},[
    n("Air rebusan kubis ungu di gelas kimia warnanya seperti senja yang diencerkan. Di meja lab berjejer cairan rumah tangga yang aman: cuka, air sabun encer, air jeruk, dan air biasa sebagai pembanding."),
    gi("Tebak dulu warnanya berubah ke mana, tulis tebakanmu, baru uji. Ilmuwan yang tidak berani menebak tidak akan pernah tahu dia salah di mana."),
    m("Saya tebak cuka jadi merah muda, Bu. Air sabun saya tidak yakin. Boleh tulis tidak yakin di tabel tebakan?"),
    gi("Boleh, asal sesudah diuji kamu tulis hasilnya apa adanya. Dan ingat, di lab tidak ada yang mencicipi apa pun, walaupun bahannya dari dapur. Itu aturan tanpa pengecualian."),
    {minigame:"eksperimen-ipa",title:"Uji Warna Kubis Ungu",difficulty:2},
    C("Warna-warna itu berjejer seperti pelangi kecil. Mikayla bagaimana?",[
      O("Memotret urutannya untuk laporan","sehat",{fokus:4,mood:2},[
        n("Foto itu ia beri label segera, selagi masih ingat gelas mana yang mana. Bukti tanpa label hanya gambar cantik yang membingungkan.")]),
      O("Membandingkan tebakan dan hasil","sehat",{mental:3,fokus:4},[
        m("Tebakanku benar satu, salah dua. Tapi sekarang aku tahu kenapa. Rasanya lebih enak daripada benar semua karena menyalin.")])
    ])
  ]),

  I("v4b-kacamata-lab","Kacamata yang Mengembun","lab-ipa","teman-smp",["smp"],15,{},[
    smp("Kacamata labku mengembun, Kay. Aku kelihatan kayak ilmuwan di film tapi tidak bisa lihat apa-apa. Ini aman dari cairan, tidak aman dari meja."),
    m("Longgarkan talinya sedikit, jangan dilepas. Bu Guru bilang kalau mengembun, mundur dulu dari meja, baru betulkan. Jangan betulkan sambil pegang gelas."),
    n("Temannya mundur dua langkah dengan tangan terangkat seperti menyerah pada sains. Mikayla menjaga gelas kelompok mereka tetap di tengah meja, jauh dari tepi."),
    smp("Oke, jelas lagi. Kamu hafal aturan lab kayak hafal hitungan tari. Aku curiga kamu diam-diam suka peraturan."),
    m("Aku suka peraturan yang masuk akal. Di sanggar juga begitu: pemanasan dulu, lantai dicek, baru gerak besar. Bukan buat menakut-nakuti, buat pulang dengan utuh."),
    C("Praktikum dilanjutkan. Mikayla mengambil peran apa?",[
      O("Pembaca langkah kerja kelompok","sehat",{fokus:4,kelompok:3},[
        n("Ia membacakan langkah satu-satu dan menunggu selesai sebelum lanjut. Kelompoknya paling pelan, tetapi tidak ada yang harus mengulang dari awal.")]),
      O("Pencatat hasil pengamatan","sehat",{fokus:3,mental:3},[
        smp("Tulisanmu bisa dibaca manusia, itu keunggulan besar. Catat juga yang gagal tadi ya, kata Bu Guru yang gagal juga data.")])
    ])
  ]),

  I("v4b-model-sendi","Engsel di Dalam Lutut","lab-ipa","guru-ipa",["smp"],20,{},[
    n("Model rangka di sudut lab kehilangan satu jari dan sudah lama jadi bahan bercanda. Hari ini guru memutar model lututnya pelan, dan kelas berhenti bercanda untuk memperhatikan."),
    gi("Sendi itu bukan engsel pintu yang bisa dipaksa ke semua arah. Ia punya arah kerja dan batas. Otot yang hangat dan kuat menolongnya, otot yang lelah membiarkannya bekerja sendirian."),
    m("Makanya pemanasan itu bukan formalitas ya, Bu. Dulu saya kira pemanasan cuma supaya pelatih senang. Sekarang saya lihat alasannya di model ini."),
    gi("Dan istirahat juga bagian dari latihan, bukan lawan latihan. Badan yang dipakai menari bertahun-tahun harus dirawat seperti alat musik yang mahal."),
    n("Mikayla menatap model lutut itu lama. Ia tidak merasa ditakuti; ia merasa diberi peta tentang rumah yang ia tinggali setiap hari."),
    C("Sesudah pelajaran, Mikayla mencatat apa?",[
      O("Alasan pemanasan untuk Kelompok 3","sehat",{motivasi:4,kelompok:3},[
        n("Ia ingin menjelaskan ke anggota kelompoknya dengan alasan, bukan hanya perintah. Anak yang paham kenapa biasanya tidak perlu diawasi terus.")]),
      O("Pertanyaan tentang otot dan istirahat","sehat",{fokus:4,mental:2},[
        gi("Tanyakan minggu depan, Ibu siapkan gambarnya. Rasa ingin tahu tentang badan sendiri itu modal penari yang panjang umurnya.")])
    ])
  ]),

  I("v4b-air-hujan-lab","Sampel dari Talang Sekolah","lab-ipa","teman-smp",["smp"],20,{cuaca:["hujan","gerimis","berawan"]},[
    n("Hujan pagi meninggalkan air di ember penampung dekat talang. Guru mengizinkan mereka mengamati kejernihannya dibandingkan air keran, dengan syarat tangan dicuci sesudahnya dan tidak ada yang bermain air."),
    smp("Air hujan kok tidak sejernih yang kukira. Ada debu-debunya. Padahal jatuhnya dari langit, harusnya bersih dong."),
    m("Langit di atas kota kan banyak debunya. Terus dia lewat atap dan talang. Perjalanannya yang membawa kotoran, bukan hujannya yang salah."),
    n("Mereka menyaring sampel itu dengan kertas saring dan melihat sisa halus tertinggal. Gelas pembanding di sebelahnya membuat perbedaan itu tidak bisa dibantah."),
    smp("Jadi air bersih itu hasil perjalanan yang dijaga. Kayak bekal, kalau kotaknya kotor, isinya ikut kasihan. Oke, aku mulai paham bab ini."),
    C("Laporan singkat mereka ditutup dengan apa?",[
      O("Kesimpulan tentang talang yang perlu dibersihkan","sehat",{fokus:4,kelompok:2},[
        n("Usul itu mereka sampaikan ke guru dengan sopan. Pengamatan kecil di lab ternyata bisa menolong sekolah sungguhan di luar lab.")]),
      O("Perbandingan gambar sebelum dan sesudah saring","sehat",{fokus:3,mental:3},[
        n("Dua gambar sederhana menjelaskan lebih banyak daripada paragraf panjang. Mikayla memberi label tanggal dan cuaca, karena hujan besok bisa berbeda.")])
    ])
  ]),

  I("v4b-metronom","Alat Kecil yang Tidak Bisa Dibujuk","ruang-musik","guru-musik",["smp"],20,{},[
    n("Metronom kayu di atas piano berdetak dengan kesabaran yang menyebalkan. Ia tidak peduli siapa yang gugup, siapa yang ingin cepat selesai, atau siapa yang merasa sudah hafal."),
    gm("Kalian benci metronom karena dia jujur. Dia tidak mempercepat karena kalian semangat, tidak melambat karena kalian capek. Coba berteman dengannya sekali ini."),
    m("Di tari musiknya hidup, Pak, ada napasnya. Metronom rasanya kaku. Tapi saya paham, kalau dasarnya belum stabil, napasnya malah jadi berantakan."),
    gm("Tepat. Kebebasan itu datang sesudah ketepatan, bukan sebelumnya. Mainkan delapan ketuk saja sampai benar-benar duduk di detaknya, baru kita bicara rasa. Rasa tanpa ketepatan itu seperti selendang indah yang diikat asal: kelihatan berani, tetapi lepas di tengah jalan."),
    {minigame:"ritme",title:"Duduk di Detak Metronom",difficulty:2},
    C("Detak itu akhirnya terasa seperti teman. Mikayla bagaimana?",[
      O("Meminta tempo dinaikkan sedikit","sehat",{motivasi:3,fokus:3},[
        n("Sedikit saja, bukan melompat. Mikayla belajar menaikkan kesulitan seperti menaiki tangga, bukan meloncati pagar.")]),
      O("Mengulang di tempo yang sama","sehat",{mental:4,fokus:3},[
        gm("Pilihan dewasa. Menguasai satu tempo sampai bosan itu yang membuat tempo berikutnya tidak menakutkan.")])
    ])
  ]),

  I("v4b-partitur-hilang","Halaman Kedua yang Pergi","ruang-musik","teman-smp",["smp"],15,{},[
    smp("Halaman keduaku hilang, Kay. Aku ingat awalnya, ingat akhirnya, tengahnya kabur. Ini kayak mimpi buruk tapi di ruang musik."),
    m("Jangan panik dulu. Cek mapmu, cek bawah piano, cek tempat fotokopi kemarin. Barang hilang biasanya tidak jauh, cuma kita yang sudah lari di kepala."),
    n("Mereka mencari dengan urutan, bukan membongkar seluruh ruangan. Halaman itu ternyata terselip di buku lagu kelas lain, terlipat rapi oleh seseorang yang mengira itu miliknya."),
    smp("Ketemu! Kamu tenang banget. Aku sudah mau menghafal ulang sambil menangis. Di sanggar kamu juga begini kalau ada yang kehilangan peniti?"),
    m("Peniti hilang itu acara tetap. Makanya sekarang aku bawa cadangan dan daftar isi tas. Tenang itu bukan bakat, itu hasil pernah panik berkali-kali."),
    C("Supaya tidak terulang, Mikayla menyarankan apa?",[
      O("Memberi nomor dan nama di tiap halaman","sehat",{fokus:3,kelompok:3},[
        n("Pensil kecil di pojok halaman menyelamatkan banyak sore. Temannya langsung menulis namanya di semua lembar, kali ini tanpa disuruh dua kali.")]),
      O("Memotret partitur sebagai cadangan","sehat",{mental:3,fokus:3},[
        smp("Cadangan digital. Kamu memang anak belakang panggung sejati. Oke, sekarang latihan, halaman kedua sudah pulang ke rumahnya.")])
    ])
  ]),

  I("v4b-napas-musik","Bernapas sebelum Frasa","ruang-musik","guru-musik",["smp"],20,{waktu:["siang","sore"]},[
    gm("Perhatikan penyanyi dan peniup yang baik. Mereka bernapas sebelum butuh, bukan sesudah kehabisan. Napas yang terlambat selalu terdengar seperti panik."),
    n("Kelas mencoba menyanyikan frasa pendek dengan tanda napas yang ditulis di papan. Sebagian anak mengambil napas terlalu banyak sampai bahunya naik, lalu tertawa sendiri."),
    m("Di tari saya juga belajar itu, Pak. Kalau napasnya diatur, gerak besar tidak terasa seperti dikejar. Tapi dulu saya kira napas itu urusan otomatis."),
    gm("Otomatis sampai kamu gugup. Di panggung, yang otomatis bisa hilang. Makanya kita latih sampai badan ingat sendiri, bahkan waktu kepala ramai."),
    n("Mikayla mencoba lagi, membiarkan bahunya tetap turun. Frasa itu selesai tanpa sisa tenaga yang tercecer, dan ia mengerti kenapa Kak Lia selalu bicara soal napas."),
    C("Latihan napas itu Mikayla bawa ke mana?",[
      O("Ke pemanasan Kelompok 3","sehat",{kelompok:4,motivasi:3},[
        n("Ia membayangkan mengajarkannya tanpa membuat anggota kelompoknya merasa diuji. Bernapas bersama bisa jadi cara paling sederhana memulai latihan dengan tenang.")]),
      O("Ke hari-hari ujian sekolah","sehat",{mental:4,fokus:2},[
        m("Sebelum soal pertama juga perlu napas ternyata. Bukan cuma sebelum musik mulai. Kepala yang panik tidak bisa membaca soal dengan benar.")])
    ])
  ]),

  I("v4b-referensi-proyek","Tiga Sumber, Bukan Satu","perpustakaan","pustakawan",["smp"],25,{janji:{id:"v4b-kembalikan-referensi",teks:"Mengembalikan buku referensi perpustakaan tepat waktu",hariLagi:4}},[
    pu("Proyekmu tentang kesenian daerah, ya? Jangan ambil satu buku lalu selesai. Satu sumber itu satu sudut pandang. Ambil tiga, lalu lihat mana yang mereka sepakati."),
    m("Tapi tiga buku bisa beda-beda, Bu. Nanti saya bingung mana yang benar. Di sanggar saja satu gerak bisa dijelaskan dua cara."),
    pu("Bingung yang jujur itu awal berpikir. Tulis bedanya, jangan disembunyikan. Guru lebih menghargai siswa yang melihat perbedaan daripada yang menyalin satu halaman dengan rapi."),
    {minigame:"perpustakaan",title:"Mencari Tiga Sumber Proyek",difficulty:2},
    n("Mikayla menemukan buku tari, majalah budaya lama, dan ensiklopedia kota. Ketiganya tidak bercerita persis sama, dan justru di situ proyeknya mulai terasa hidup. Ia mencatat halaman tiap buku sebelum lupa, karena mencari ulang satu kalimat bisa menghabiskan seluruh sore."),
    C("Catatan proyeknya disusun bagaimana?",[
      O("Tabel persamaan dan perbedaan sumber","sehat",{fokus:5,mental:2},[
        n("Tabel itu membuat kepalanya berhenti berputar. Ia bisa melihat mana fakta yang kuat dan mana yang masih perlu ditanyakan kepada Kak Lia.")]),
      O("Pertanyaan untuk ditanyakan di sanggar","sehat",{motivasi:3,fokus:3,pelatih:2},[
        pu("Bagus. Buku dan orang yang menjalani itu dua jenis sumber. Hormati keduanya, jangan adu seperti ayam.")])
    ])
  ]),

  I("v4b-belajar-ujian","Meja Panjang sebelum Ujian","perpustakaan","teman-smp",["smp"],25,{waktu:["sore"]},[
    n("Menjelang ujian, meja panjang perpustakaan penuh buku, botol minum, dan wajah-wajah yang menghafal dengan bibir bergerak. Mikayla duduk di ujung dengan jadwal belajar yang ia buat sendiri."),
    smp("Kamu belajarnya per dua puluh lima menit terus istirahat? Aku kalau sudah duduk, maunya tiga jam sekalian. Terus kepalaku panas dan tidak ingat apa-apa."),
    m("Aku dulu juga begitu, di latihan dan di belajar. Ternyata yang diingat badan itu yang diulang dengan jeda. Istirahatnya bukan hadiah, itu bagian caranya."),
    {minigame:"belajar",title:"Sesi Belajar dengan Jeda",difficulty:2},
    n("Timer kecil mereka berbunyi pelan. Mereka berdiri, minum, melihat ke luar jendela sebentar, lalu duduk lagi tanpa merasa bersalah karena berhenti."),
    C("Sesi berikutnya Mikayla mulai dari mana?",[
      O("Materi yang paling belum ia kuasai","sehat",{fokus:4,mental:3},[
        n("Menghadapi yang sulit selagi kepala segar terasa lebih ringan daripada menyimpannya untuk malam. Dua soal pertama bahkan ternyata bisa ia kerjakan.")]),
      O("Mengajari temannya satu bagian","sehat",{kelompok:4,fokus:3},[
        smp("Kalau kamu yang jelaskan, aku paham. Terus kamu sendiri jadi lebih hafal kan? Ini kerja sama yang mencurigakan adilnya.")])
    ])
  ]),

  I("v4b-kartu-perpus-smp","Kartu yang Hampir Kedaluwarsa","perpustakaan","pustakawan",["smp"],10,{},[
    pu("Kartu perpustakaanmu hampir habis masa berlakunya, Mikayla. Perpanjang sekarang saja, dua menit. Jangan tunggu sampai kamu butuh buku penting lalu kartunya menolak bekerja."),
    m("Saya kira kartu itu berlaku selamanya, Bu. Fotonya saja masih foto saya yang lebih kecil. Pipinya beda."),
    pu("Semua orang di kartu perpustakaan lebih kecil dari aslinya. Itu bukti waktu berjalan dan kamu masih datang. Tanda tangan di sini, yang sama dengan biasanya."),
    n("Mikayla menandatangani kartu baru dengan hati-hati. Tanda tangannya belum gaya, masih namanya yang ditulis rapi, dan ia tidak merasa perlu membuatnya terlihat dewasa."),
    n("Kartu lama dikembalikan kepadanya sebagai kenang-kenangan kecil. Ia menyelipkannya di jurnal, di antara catatan sekolah dan sanggar yang makin sulit dipisahkan."),
    C("Kartu baru itu langsung dipakai untuk apa?",[
      O("Meminjam buku yang sudah lama diincar","sehat",{mood:4,fokus:2},[
        n("Buku itu akhirnya ada di rak sesudah berminggu-minggu dipinjam orang. Mikayla memeluknya sebentar seperti bertemu teman yang ditunggu.")]),
      O("Memeriksa daftar pinjamannya","sehat",{mental:3,fokus:3},[
        pu("Bersih, tidak ada yang telat. Kebiasaan mengembalikan tepat waktu itu akan menolongmu di tempat yang jauh lebih besar dari perpustakaan.")])
    ])
  ]),

  I("v4b-presentasi-kelompok","Siapa yang Bicara Duluan","kelas-smp","teman-smp",["smp"],20,{},[
    smp("Kamu saja yang presentasi semua, Kay. Kamu biasa di panggung, tidak gugup. Kami pegang kartonnya saja di belakang."),
    m("Di panggung aku menari, bukan menjelaskan tabel. Dan kalau aku semua, guru tahu kalian tidak ikut paham. Kita bagi per bagian, aku mulai duluan biar kalian lihat caranya."),
    n("Kelompok mereka berlatih di pojok kelas dengan suara kecil. Bagian tersulit ternyata bukan materinya, melainkan menyerahkan giliran tanpa saling menatap bingung."),
    smp("Oke, aku bagian data. Tapi kalau aku lupa, jangan langsung diambil alih ya. Kasih aku tiga detik. Tiga detik itu lama kalau di depan, tapi aku butuh."),
    m("Setuju. Di sanggar juga begitu, yang lupa gerak jangan langsung ditutup orang lain kalau masih bisa kembali. Kita jaga satu sama lain, bukan menggantikan."),
    C("Latihan terakhir mereka ditutup dengan apa?",[
      O("Tanda tangan kecil untuk giliran bicara","sehat",{kelompok:4,fokus:3},[
        n("Anggukan kecil di akhir tiap bagian membuat presentasi itu mengalir. Hal sepele yang dilatih ternyata yang paling terlihat rapi dari luar.")]),
      O("Satu pertanyaan pura-pura dari guru","sehat",{fokus:4,mental:2},[
        n("Mereka bergantian menjawab tanpa panik. Besok mungkin pertanyaannya berbeda, tetapi rasanya ditanya sudah tidak asing lagi.")])
    ])
  ]),

  I("v4b-guru-tanggung-jawab","Dua Dunia, Satu Kalender","kelas-smp","guru",["smp"],20,{waktu:["sore"]},[
    g("Ibu dengar kamu sekarang memimpin kelompok di sanggar dan membantu melatih. Itu tanggung jawab besar untuk anak SMP. Sekolahmu bagaimana, masih bisa bernapas?"),
    m("Kadang padat, Bu. Tapi sekarang saya tulis semuanya di satu kalender. Dulu jadwal sekolah dan sanggar saya pisah, jadi sering tabrakan diam-diam."),
    g("Itu kemajuan yang Ibu suka dengar. Kalau suatu minggu terlalu penuh, bilang sebelum terlambat, bukan sesudah tugasnya tidak masuk. Guru bisa membantu orang yang memberi kabar."),
    n("Mikayla mengangguk. Ia belajar bahwa meminta pengertian di awal berbeda dari meminta maaf di akhir, dan yang pertama jauh lebih menghormati semua orang."),
    n("Di luar kelas, sekolah mulai sepi. Ia memasukkan buku ke tas dengan urutan yang sama seperti ia menata tas tampil: yang penting paling mudah diambil."),
    C("Minggu padat berikutnya, Mikayla berjanji pada diri sendiri apa?",[
      O("Memberi kabar sebelum kewalahan","sehat",{mental:4,ibu:2,pelatih:2},[
        n("Ke guru, ke ibu, ke Kak Lia. Orang-orang yang menyayanginya tidak bisa menolong jadwal yang disembunyikan sampai meledak.")]),
      O("Menjaga satu sore tanpa rencana","sehat",{mental:3,stamina:4,mood:2},[
        g("Sore kosong itu bukan malas, Mikayla. Itu ruang supaya hidupmu tidak hanya berisi kewajiban yang berjejer.")])
    ])
  ]),

  I("v4b-papan-pengumuman-smp","Tanggal yang Dilingkari Merah","kelas-smp","teman-smp",["smp"],15,{waktu:["pagi"]},[
    n("Papan pengumuman kelas penuh kertas yang saling menimpa: jadwal piket, lomba antarkelas, dan tanggal pengumpulan tugas yang dilingkari merah oleh seseorang yang jelas-jelas panik."),
    smp("Itu tanggal tugas kita bukan? Aku kira minggu depan. Kalau itu besok, aku harus mengubah seluruh rencana hidupku hari ini."),
    m("Cek tahunnya dulu. Kertas itu sudah menguning. Ini pengumuman lama yang tidak ada yang berani cabut karena takut masih penting."),
    n("Mereka membaca tanggalnya dan tertawa lega. Lalu, karena sudah terlanjur berdiri di sana, mereka memilah papan itu: yang masih berlaku di kiri, yang sudah lewat diturunkan."),
    smp("Papan pengumuman yang isinya masa lalu semua itu namanya museum. Sekarang kelihatan mana yang beneran harus dikerjakan minggu ini."),
    C("Sesudah papan itu bersih, Mikayla menambahkan apa?",[
      O("Tanggal-tanggal minggu ini dengan jelas","sehat",{fokus:4,kelompok:3},[
        n("Tiga baris saja, besar dan terbaca dari bangku belakang. Kelas yang tahu jadwalnya adalah kelas yang lebih sedikit paniknya.")]),
      O("Catatan piket yang selama ini tersembunyi","sehat",{kelompok:4,mental:2},[
        n("Nama-nama piket akhirnya terlihat lagi. Beberapa anak mengeluh pura-pura, tetapi tidak ada lagi alasan tidak tahu giliran.")])
    ])
  ]),

  I("v4b-tangga-ramai","Arus di Tangga Sekolah","smp","guru",["smp"],10,{waktu:["siang"]},[
    n("Bel istirahat mengubah tangga sekolah jadi dua arus yang tidak sepakat. Yang turun mau cepat ke kantin, yang naik membawa buku dan bekal, dan di tengah selalu ada yang berhenti untuk mengobrol."),
    g("Sebelah kiri turun, sebelah kanan naik, dan yang mau cerita silakan di selasar. Tangga itu bukan tempat rapat, anak-anak."),
    m("Bu, kalau diberi garis tengah seperti di kantin bagaimana? Kemarin usul antrean kami jalan. Tangga ini mungkin cuma butuh petunjuk yang kelihatan."),
    g("Kamu mulai melihat sekolah sebagai sistem, ya. Tulis usulmu, bawa ke guru piket. Tapi sekarang jalan dulu, kamu sendiri menghalangi arus sambil bicara dengan Ibu."),
    n("Mikayla tertawa dan menyingkir ke selasar. Ia memperhatikan arus itu sebentar: masalahnya bukan anak nakal, hanya banyak orang tanpa kesepakatan kecil."),
    C("Usul tangga itu Mikayla apakan?",[
      O("Ditulis singkat untuk guru piket","sehat",{kelompok:4,fokus:3},[
        n("Satu paragraf dan satu gambar sederhana. Ia tidak menuntut, hanya menunjukkan apa yang ia lihat setiap hari di tangga itu.")]),
      O("Dibicarakan dulu dengan teman sekelas","sehat",{kelompok:3,mental:3},[
        n("Ternyata banyak yang merasakan hal sama. Usul yang datang dari pengamatan bersama selalu lebih kuat daripada keluhan satu orang.")])
    ])
  ]),

  I("v4b-gerbang-pulang","Hujan Rintik di Gerbang","smp","teman-smp",["smp"],15,{waktu:["sore"],cuaca:["gerimis","hujan"],janji:{id:"v4b-bawa-payung-cadangan",teks:"Membawa payung cadangan di tas sekolah minggu ini",hariLagi:1}},[
    smp("Payungku ketinggalan di kelas, dan kelasnya sudah dikunci. Aku ini contoh manusia yang tidak belajar dari musim hujan."),
    m("Pakai payungku berdua sampai halte. Tas latihanku yang di tengah ya, isinya baju dan selendang. Kamu yang pegang gagangnya, kamu lebih tinggi sedikit."),
    n("Mereka berjalan rapat di bawah payung yang sebenarnya untuk satu orang. Bahu luar mereka sama-sama kena rintik, dan itu terasa adil dengan cara yang lucu."),
    smp("Besok aku bawa payung cadangan, janji. Dan kamu juga ya, biar kalau aku lupa lagi, kita tidak jadi ikan asin berdua."),
    n("Di halte, hujan justru berhenti, seperti biasa. Mikayla mengguncang payungnya pelan dan memastikan tas latihannya kering sebelum naik kendaraan."),
    C("Perjalanan pulang itu ditutup dengan apa?",[
      O("Catatan payung cadangan di daftar tas","sehat",{fokus:3,mental:3},[
        n("Daftar isi tasnya bertambah satu baris. Pengalaman basah sedikit hari ini berubah jadi persiapan yang tenang untuk minggu berikutnya.")]),
      O("Pesan ke ibu bahwa ia baik-baik saja","sehat",{ibu:4,mood:2},[
        m("Bu, aku sudah di jalan pulang, tidak kehujanan. Tas latihan aman. Nanti aku cerita soal payung untuk dua orang yang sebenarnya untuk satu.")])
    ])
  ]),

  I("v4b-pemanasan-lapangan","Pagi sebelum Olahraga","lapangan","guru",["smp"],20,{waktu:["pagi"],cuaca:["cerah","berawan"]},[
    n("Lapangan pagi masih menyimpan dingin di rumputnya. Kelas Mikayla berbaris untuk olahraga, sebagian masih mengantuk, sebagian sudah berlari kecil tanpa disuruh."),
    g("Pemanasan yang benar dulu. Mikayla, kamu yang pimpin hitungannya hari ini. Tunjukkan ke teman-temanmu bahwa pemanasan bukan hukuman sebelum permainan."),
    m("Siap, Bu. Kita mulai dari leher dan bahu, pelan. Yang badannya tidak enak, bilang, jangan ikut gerak besar. Tidak ada nilai untuk pura-pura kuat."),
    {minigame:"pemanasan",title:"Memimpin Pemanasan Kelas",difficulty:2},
    n("Barisan itu mengikuti hitungannya dengan lebih serius daripada biasanya. Mungkin karena yang memimpin benar-benar percaya pada yang ia ucapkan. Ia sendiri tidak memaksakan gerak yang belum siap, dan kelas meniru ketenangan itu tanpa disuruh."),
    C("Sesudah pemanasan, Mikayla mengingatkan apa?",[
      O("Minum sebelum mulai permainan","sehat",{hidrasi:4,kelompok:3},[
        n("Botol-botol minum dibuka bersamaan. Hal kecil yang diingatkan dengan tenang ternyata lebih dituruti daripada teriakan dari tepi lapangan.")]),
      O("Berhenti bila ada yang nyeri","sehat",{fisik:3,mental:3,kelompok:2},[
        g("Dengar itu. Badan kalian akan dipakai lama, bukan cuma jam olahraga ini. Yang jujur soal nyeri itu yang berani.")])
    ])
  ]),

  I("v4b-bangku-lapangan-smp","Bekal di Bawah Peneduh","lapangan","teman-smp",["smp"],20,{waktu:["siang"]},[
    smp("Bekalmu selalu kelihatan niat, Kay. Ada nasi, ada lauk, ada buah. Ibuku kalau buru-buru, bekalku roti dan doa."),
    m("Ibu bilang anak yang latihan sore tidak boleh makan asal. Tapi roti juga tidak apa-apa, yang penting kamu makan dan minum. Mau buahku separuh?"),
    n("Mereka duduk di bangku bawah pohon peneduh yang pernah dirawat kelompok Mikayla. Lapangan ramai di kejauhan, tetapi bangku itu punya ketenangannya sendiri."),
    smp("Kamu tidak pernah komentar soal makanan orang ya. Teman lain suka bilang bekal siapa paling sedikit. Itu menyebalkan sebenarnya."),
    m("Makanan itu urusan rumah masing-masing. Yang penting kita semua punya tenaga buat hari ini. Sudah, makan. Nanti keburu bel dan kamu protes lagi soal waktu."),
    C("Istirahat siang itu dihabiskan bagaimana?",[
      O("Berbagi buah dan cerita kelas","sehat",{kelompok:4,kenyang:3,mood:3},[
        n("Buah separuh itu tidak membuat siapa pun kenyang berlebihan, hanya membuat siang terasa dibagi dengan benar di antara dua teman.")]),
      O("Duduk tenang melihat lapangan","sehat",{mental:4,stamina:3},[
        n("Tidak semua istirahat harus ramai. Mikayla membiarkan kepalanya kosong sebentar, dan sore latihan nanti akan berterima kasih.")])
    ])
  ]),

  I("v4b-menu-baru-kantin","Soto di Daftar Menu","kantin","penjual",["smp"],15,{waktu:["siang"]},[
    jual("Hari ini ada soto ayam, Nak. Ibu coba menu baru, tapi jangan tanya enak atau tidak sebelum coba. Yang kemarin bilang aneh, hari ini antre paling depan."),
    m("Saya coba, Bu. Yang hangat-hangat enak habis pelajaran di lab yang dingin. Nasinya biasa saja, saya sore latihan, perlu tenaga yang benar."),
    n("Mangkuk soto itu mengepul di meja kantin. Mikayla makan pelan-pelan, membiarkan hangatnya bekerja, sementara antrean dua jalur di belakangnya bergerak tanpa ribut."),
    jual("Bagaimana? Jujur saja, Ibu tidak baper. Kalau kurang garam, Ibu betulkan besok. Kalau kamu bilang enak cuma karena sopan, Ibu tidak belajar apa-apa."),
    m("Enak, Bu, kuahnya ringan. Mungkin jeruk nipisnya ditambah di meja saja, biar yang suka asam bisa atur sendiri. Itu saja usul saya."),
    C("Sesudah makan, Mikayla melakukan apa?",[
      O("Mengembalikan mangkuk ke tempatnya","sehat",{kelompok:3,mental:2,kenyang:4},[
        n("Meja yang ditinggalkan bersih adalah terima kasih yang bisa dilihat. Penjual kantin mengangguk dari jauh sambil tetap melayani antrean.")]),
      O("Mencatat menu itu untuk hari latihan","sehat",{fokus:3,kenyang:4,mood:2},[
        n("Makanan hangat sebelum sore yang panjang masuk daftar andalannya. Merawat tenaga ternyata juga soal tahu di mana makan dengan benar.")])
    ])
  ]),

  I("v4b-kursi-lipat-aula","Bunyi Kursi yang Ditumpuk","aula-sekolah","teman-smp",["smp"],15,{waktu:["sore"]},[
    n("Sesudah acara kelas selesai, aula menyisakan kursi lipat di mana-mana dan gema yang belum mau pulang. Sebagian anak sudah hilang dengan kecepatan yang mengagumkan."),
    smp("Kita lagi yang beres-beres. Yang lain kalau acara selesai, langsung teleportasi. Aku tidak marah, aku cuma mencatat untuk keadilan semesta."),
    m("Kita tumpuk per sepuluh, jangan lebih. Tumpukan tinggi itu berbahaya dan susah diambil. Habis ini kita bilang ke Bu Guru soal giliran beres-beres, biar adil."),
    n("Bunyi kursi lipat yang ditumpuk berirama hampir seperti musik perkusi. Mereka bekerja tanpa banyak bicara, dan aula perlahan kembali jadi ruangan kosong yang rapi."),
    smp("Kamu selalu mengubah keluhan jadi usul ya. Menyebalkan, tapi aula ini memang jadi bersih dan besok mungkin gilirannya adil."),
    C("Pekerjaan itu ditutup dengan apa?",[
      O("Memeriksa tidak ada barang tertinggal","sehat",{fokus:3,kelompok:3},[
        n("Satu botol minum dan satu jaket ditemukan di baris belakang. Keduanya dititipkan ke guru, bukan dibiarkan jadi misteri aula.")]),
      O("Minum dan duduk sebentar sebelum pulang","sehat",{hidrasi:4,stamina:3,mental:2},[
        m("Duduk dulu lima menit. Beres-beres juga kerja badan. Kita tidak harus lari pulang seperti dikejar acara berikutnya.")])
    ])
  ]),

  I("v4b-bahasa-smp","Memperkenalkan Tarian dalam Bahasa Lain","kelas-smp","guru",["smp"],20,{},[
    g("Tugas bahasa minggu ini: perkenalkan satu hal dari hidupmu dalam paragraf pendek. Bukan terjemahan kata per kata, tapi maksudnya sampai. Mikayla, kamu mau tentang apa?"),
    m("Tentang menari Betawi, Bu. Tapi ada kata yang tidak ada padanannya persis. Selendang bisa dijelaskan, tapi rasanya tidak sama kalau cuma disebut kain panjang."),
    g("Itu justru pelajarannya. Kadang kita menjaga kata aslinya lalu menjelaskannya. Bahasa lain tidak harus menghapus bahasa kita untuk bisa dimengerti."),
    {minigame:"bahasa",title:"Menyusun Paragraf Perkenalan",difficulty:2},
    n("Mikayla menulis paragrafnya pelan-pelan, menjaga kata selendang dan sanggar tetap di tempatnya, lalu memberi penjelasan singkat sesudahnya. Tulisannya terasa seperti dirinya, hanya memakai baju bahasa yang lain. Ia membaca ulang ejaannya pelan-pelan, karena cerita yang jujur tetap berhak ditulis dengan rapi dan jelas."),
    C("Paragraf itu ditutup dengan kalimat apa?",[
      O("Tentang latihan dan kesabaran","sehat",{fokus:4,motivasi:3},[
        n("Kalimat terakhirnya sederhana dan benar. Mikayla membacanya keras-keras sekali, mendengar hidupnya sendiri dalam bunyi yang baru.")]),
      O("Tentang ibu dan pelatihnya","sehat",{ibu:3,pelatih:3,mental:2},[
        g("Bagus. Kamu tidak menulis seolah berhasil sendirian. Itu paragraf yang jujur, dalam bahasa apa pun.")])
    ])
  ])

  ];
})();
