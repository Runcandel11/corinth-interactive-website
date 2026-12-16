// Interaksi V3 paket C — sanggar, ruang ganti, panggung, belakang panggung,
// Ancol, pemulihan, dan Wali Kota. Kak Lia adalah pelatih fiktif; Chevyta
// Larasati adalah ibu Mikayla. Bila, Tia, dan Sekar hanya muncul pada fase SMP,
// sesudah Mikayla memimpin Kelompok 3.
window.INTERACTIONS_V3_C = [
{id:"c01-cermin-berembun",judul:"Cermin yang Berembun",lokasi:"sanggar",npc:"pelatih",fase:["sd"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Sore itu cermin besar sanggar berembun karena udara di luar lembap dan kipas baru saja dinyalakan. Bayangan Mikayla tampak seperti gambar yang belum selesai diwarnai, separuh jelas dan separuh hilang di balik kabut tipis."},
{who:"Kak Lia",text:"Jangan langsung menari menghadap cermin yang begitu. Kita lap dulu pelan-pelan, sekalian pemanasan bahu. Kainnya ada di keranjang biru."},
{who:"Mikayla",text:"Kalau cerminnya masih buram, gerakanku kelihatan lebih bagus, Kak. Kesalahannya ikut sembunyi."},
{who:"Kak Lia",text:"Justru cermin bukan untuk mencari kesalahan saja. Dia membantu kamu melihat apakah bahumu sudah rileks dan senyummu tidak tertinggal di rumah."},
{choice:{prompt:"Mikayla memegang kain lap di depan cermin besar.",options:[
{text:"Melap sepetak demi sepetak sambil memeriksa postur",arah:"sehat",effects:{fokus:3,pelatih:2,mood:2},response:[{who:"narasi",text:"Setiap petak yang bersih memperlihatkan bagian tubuhnya yang tadi tegang. Mikayla menurunkan bahu, melonggarkan rahang, lalu tersenyum kecil pada bayangannya sendiri."},{who:"Kak Lia",text:"Nah, itu penari yang siap latihan, bukan patung yang menahan napas."}]},
{text:"Melap cepat-cepat sampai lengan pegal",arah:"paksa",effects:{stamina:-4,stres:2},response:[{who:"narasi",text:"Cerminnya bersih, tetapi lengan Mikayla bergetar halus ketika ia mengangkat selendang. Kak Lia menyuruhnya mengibaskan tangan dan minum dulu sebelum musik dimulai."},{who:"Mikayla",text:"Ternyata membersihkan cermin juga tidak perlu lomba cepat ya, Kak."}]}
]}},
{who:"narasi",text:"Ketika gamelan berbunyi, cermin itu sudah jernih. Mikayla masih melihat kekurangannya, tetapi ia juga melihat anak yang datang lagi hari ini."}
]},
{id:"c02-selendang-kusut",judul:"Simpul di Ujung Selendang",lokasi:"sanggar",npc:"rani",fase:["sd"],waktu:["sore"],menit:15,quest:{id:"selendang-rapi",tahap:1,judul:"Merawat selendang latihan",total:3},lines:[
{who:"narasi",text:"Selendang latihan Mikayla keluar dari tas dalam keadaan kusut, ujungnya membentuk simpul kecil yang keras kepala. Rani jongkok di sebelahnya sambil memegang selendangnya sendiri yang terlipat sangat rapi, hampir seperti baru disetrika."},
{who:"Rani",text:"Kamu masukin selendang kayak masukin mi ke mangkuk ya? Sini, jangan ditarik. Kalau ditarik, simpulnya makin galak."},
{who:"Mikayla",text:"Kemarin aku buru-buru, ada PR Matematika. Terus selendangnya aku gulung saja. Ternyata dia balas dendam."},
{who:"Rani",text:"Kata Kak Lia, kain juga perlu napas. Dilipat longgar, jangan ditindih buku tebal. Aku ajarin caraku, tapi kamu yang kerjain."},
{choice:{prompt:"Simpul kecil itu masih belum mau lepas.",options:[
{text:"Mengendurkan simpul perlahan mengikuti arahan Rani",arah:"sehat",effects:{kelompok:3,fokus:2,mood:2},response:[{who:"narasi",text:"Mikayla memutar kain sedikit demi sedikit sampai celahnya terbuka. Simpul itu akhirnya menyerah tanpa meninggalkan benang yang tertarik atau robek."},{who:"Rani",text:"Tuh kan. Sabar itu bukan lambat, sabar itu tidak bikin kerjaan baru."}]},
{text:"Minta Rani yang membukakan semuanya",arah:"abaikan",effects:{kelompok:1,fokus:-2},response:[{who:"Rani",text:"Boleh sekali ini, tapi besok kamu coba sendiri. Masa penari kalah sama simpul sekecil ini?"},{who:"narasi",text:"Mikayla memperhatikan jari Rani bekerja dan diam-diam menghafal caranya, meski tangannya sendiri tidak ikut belajar."}]}
]}},
{who:"narasi",text:"Selendang itu akhirnya terbentang lagi, ringan dan cerah. Mikayla berjanji dalam hati untuk tidak menjejalkan kain itu bersama buku pelajaran lagi."}
]},
{id:"c03-hitung-gambang",judul:"Menghitung Bunyi Gambang",lokasi:"sanggar",npc:"salsa",fase:["sd"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Sebelum latihan dimulai, Salsa duduk di dekat alat musik dan mengetuk lantai dengan ujung jari. Ia sedang menghitung pola bunyi yang kemarin membuatnya selalu masuk setengah ketukan terlalu cepat, bibirnya bergerak tanpa suara."},
{who:"Salsa",text:"Mikayla, dengar deh. Bagian ini kayak hujan di seng, cepat tapi ada jedanya. Aku selalu keburu muter sebelum jeda itu selesai."},
{who:"Mikayla",text:"Aku malah sering telat di situ. Mungkin kalau kita digabung, hasilnya pas. Kamu kelebihan semangat, aku kelebihan mikir."},
{who:"Salsa",text:"Ayo hitung bareng. Kamu pegang ketukan besarnya, aku yang isi kecil-kecilnya. Jangan ketawa kalau aku nyasar lagi."},
{choice:{prompt:"Mereka berdua mencoba menghitung pola irama itu.",options:[
{text:"Menepuk paha pelan dan memberi tanda pada jeda",arah:"sehat",effects:{kelompok:3,fokus:3,motivasi:2},response:[{who:"narasi",text:"Pada percobaan ketiga, tepukan mereka bertemu tepat di jeda yang sama. Salsa membelalakkan mata seperti baru menemukan kunci yang hilang seminggu."},{who:"Salsa",text:"Itu dia! Ternyata jedanya bukan kosong, jedanya memang bagian dari musiknya."}]},
{text:"Menghitung keras-keras sampai mengalahkan musik",arah:"paksa",effects:{fokus:-2,kelompok:1,stres:2},response:[{who:"narasi",text:"Suara hitungan mereka malah menutupi bunyi gambang. Kak Lia menoleh sambil tersenyum dan meminta volumenya diturunkan separuh."},{who:"Mikayla",text:"Oke, kita bukan pengeras suara. Ulangi, tapi bisik-bisik saja."}]}
]}},
{who:"narasi",text:"Saat latihan sungguhan dimulai, Mikayla masih bisa mendengar jeda kecil itu. Musik terasa tidak lagi mengejarnya, melainkan berjalan di sebelahnya."}
]},
{id:"c04-lantai-licin",judul:"Setetes Air di Lantai Kayu",lokasi:"sanggar",npc:"pelatih",fase:["semua"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Di dekat cermin ada genangan air sebesar telapak tangan, mungkin dari botol minum yang tutupnya kurang rapat. Lantai kayu di sekitarnya berkilau, dan anak-anak sebentar lagi akan berputar melewati titik itu tanpa melihat ke bawah."},
{who:"Mikayla",text:"Kak Lia, lantainya basah di sini. Kecil sih, tapi pas di tempat kita muter. Aku ambil kain pel dulu ya?"},
{who:"Kak Lia",text:"Bagus kamu lihat. Penari yang baik juga menjaga lantainya. Tolong tandai dulu pakai sandal supaya tidak ada yang lewat."},
{who:"narasi",text:"Mikayla meletakkan sandalnya sebagai tanda, lalu mengambil kain kering dari sudut ruangan. Beberapa teman berhenti dan menunggu tanpa disuruh, seperti mengerti bahwa jeda kecil ini penting."},
{choice:{prompt:"Airnya sudah dilap, tetapi kayu masih terasa lembap.",options:[
{text:"Menunggu sampai kering sambil pemanasan di tempat lain",arah:"sehat",effects:{fisik:3,pelatih:2,fokus:2},response:[{who:"Kak Lia",text:"Keputusan yang benar. Latihan bisa geser dua menit, pergelangan kaki tidak bisa diganti secepat itu."},{who:"narasi",text:"Mereka pemanasan di sisi ruangan yang kering. Ketika kembali, lantai itu sudah kesat dan aman dipijak."}]},
{text:"Menganggapnya cukup kering dan langsung mulai",arah:"abaikan",effects:{fisik:-3,stres:2},response:[{who:"narasi",text:"Baru satu putaran, telapak kaki Mikayla terasa meluncur sedikit. Ia berhenti sendiri sebelum Kak Lia sempat menegur, jantungnya berdegup lebih cepat."},{who:"Mikayla",text:"Belum kering ternyata. Kita tunggu saja, aku tidak mau ada yang jatuh."}]}
]}},
{who:"narasi",text:"Botol minum hari itu semua dipindah ke rak dekat pintu. Aturan kecil baru lahir dari genangan sebesar telapak tangan."}
]},
{id:"c05-botol-tertukar",judul:"Dua Botol Biru",lokasi:"sanggar",npc:"rani",fase:["sd"],waktu:["sore"],menit:10,lines:[
{who:"narasi",text:"Istirahat latihan, Mikayla dan Rani sama-sama meraih botol biru yang bentuknya nyaris kembar. Keduanya berhenti dengan tangan melayang, lalu saling pandang seperti sedang memperebutkan harta karun yang isinya hanya air putih."},
{who:"Rani",text:"Botolku ada stiker bintangnya. Eh, botolmu juga ada bintangnya? Kamu niru aku ya, Mikayla?"},
{who:"Mikayla",text:"Stikerku dari Ibu, biar tidak tertukar. Ternyata ibu-ibu di dunia ini punya ide yang sama persis."},
{who:"Rani",text:"Punyaku bintangnya miring ke kiri. Punyamu... juga miring. Wah, ini sudah kasus detektif sanggar."},
{choice:{prompt:"Dua botol biru itu harus dibedakan sebelum ada yang minum.",options:[
{text:"Memeriksa isi dan tanda kecil di tutup botol",arah:"sehat",effects:{fokus:2,kelompok:2,hidrasi:3},response:[{who:"narasi",text:"Di tutup botol Mikayla ada goresan kecil berbentuk garis, bekas jatuh di halaman sekolah. Misteri itu selesai tanpa ada yang perlu minum dari botol orang lain."},{who:"Rani",text:"Besok aku kasih pita merah di botolku. Bintang saja tidak cukup jadi KTP."}]},
{text:"Mengambil yang lebih penuh saja",arah:"konflik",effects:{kelompok:-3,mood:-2},response:[{who:"Rani",text:"Eh, jangan gitu dong. Kalau itu botolku, aku yang kehausan nanti. Kita cek dulu yang benar."},{who:"narasi",text:"Mikayla meletakkan botol itu kembali, agak malu. Mereka memeriksa tandanya bersama sampai ketemu pemilik masing-masing."}]}
]}},
{who:"narasi",text:"Air putih setelah latihan terasa sangat enak. Mikayla menandai botolnya dengan karet gelang kuning sebelum memasukkannya kembali ke tas."}
]},
{id:"c06-daun-sirih",judul:"Daun untuk Sirih Kuning",lokasi:"sanggar",npc:"pelatih",fase:["sd"],waktu:["sore"],menit:20,sekali:true,lines:[
{who:"narasi",text:"Kak Lia membawa seikat daun sirih sungguhan ke sanggar, bukan untuk ditarikan, melainkan untuk dilihat dan dicium baunya. Daun-daun itu hijau mengilap, bentuknya seperti hati yang ujungnya meruncing sopan."},
{who:"Kak Lia",text:"Kalian menarikan Sirih Kuning hampir tiap minggu. Hari ini kenalan dulu sama daunnya. Pegang pelan-pelan, rasakan tulangnya."},
{who:"Mikayla",text:"Baunya segar, Kak, kayak habis hujan. Ternyata daunnya tidak kuning ya? Aku kira warnanya kuning semua."},
{who:"Kak Lia",text:"Nama tarian menyimpan cerita dan lambang, tidak selalu warna yang persis. Yang penting kalian tahu tarian ini datang dari budaya yang hidup, bukan cuma gerakan."},
{choice:{prompt:"Mikayla memegang sehelai daun sirih di telapak tangannya.",options:[
{text:"Mengamati bentuknya lalu meniru lengkungnya dengan jari",arah:"sehat",effects:{fokus:3,motivasi:3,pelatih:2},response:[{who:"narasi",text:"Jari Mikayla mengikuti lengkung daun itu, dan tiba-tiba gerakan tangan yang selama ini ia hafal terasa punya alasan. Bukan sekadar posisi, melainkan tawaran yang ramah."},{who:"Mikayla",text:"Oh, jadi tangannya kayak lagi menyuguhkan sesuatu ya, Kak. Bukan cuma dibuka."}]},
{text:"Bertanya apakah daunnya boleh dibawa pulang",arah:"sehat",effects:{motivasi:2,ibu:2},response:[{who:"Kak Lia",text:"Boleh satu, selipkan di buku supaya kering. Tulis tanggalnya, biar kamu ingat hari ini."},{who:"narasi",text:"Mikayla memilih daun yang tulangnya paling jelas dan menyimpannya hati-hati di antara halaman buku catatan tari."}]}
]}},
{who:"narasi",text:"Latihan sore itu terasa berbeda. Setiap kali tangannya membuka, Mikayla membayangkan daun hijau mengilap dan bau segar sesudah hujan."}
]},
{id:"c07-jarak-kelompok",judul:"Melihat Kelompok Mahir",lokasi:"sanggar",npc:"salsa",fase:["sd"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Latihan Kelompok 1 selesai lebih cepat, dan dari pintu Mikayla bisa melihat anak-anak Kelompok 2 Mahir berlatih. Gerakan mereka rapat dan tenang, seperti satu tubuh besar yang hafal napasnya sendiri. Salsa berdiri di sebelahnya sambil memeluk tas."},
{who:"Salsa",text:"Mereka muter saja tidak ada yang nabrak. Aku kemarin muter sekali, selendangku nyangkut di bahu sendiri."},
{who:"Mikayla",text:"Aku pengin bisa kayak gitu. Tapi lihat jaraknya, rasanya jauh banget. Kayak mereka di lantai dua, kita masih di tangga."},
{who:"Salsa",text:"Tangga juga naik kok, asal tidak duduk terus di anak tangga pertama. Kamu kan paling cepat hafal di kelompok kita."},
{choice:{prompt:"Musik Kelompok 2 masih berjalan di dalam ruangan.",options:[
{text:"Menonton sambil mencatat satu hal yang ingin dipelajari",arah:"sehat",effects:{motivasi:4,fokus:3},response:[{who:"narasi",text:"Mikayla memilih satu hal saja: cara mereka berhenti tepat pada bunyi gong tanpa goyah. Satu tujuan kecil terasa jauh lebih mungkin daripada menelan seluruh tarian sekaligus."},{who:"Salsa",text:"Aku catat cara mereka senyum deh. Senyumku suka hilang kalau lagi mikir kaki."}]},
{text:"Membandingkan diri terus sampai semangat turun",arah:"abaikan",effects:{mood:-4,motivasi:-2},response:[{who:"narasi",text:"Semakin lama menonton dengan cara itu, semakin kecil Mikayla merasa. Salsa menyenggol lengannya dan mengajaknya beli minum sebelum pulang."},{who:"Salsa",text:"Mereka juga pernah jadi kita, tahu. Tidak ada yang lahir langsung hafal formasi."}]}
]}},
{who:"narasi",text:"Di perjalanan pulang, bunyi gong itu masih terngiang. Mikayla tidak tahu kapan ia akan naik kelompok, tetapi tangga itu sekarang terlihat bisa didaki."}
]},
{id:"c08-kipas-berbunyi",judul:"Kipas yang Ikut Berirama",lokasi:"sanggar",fase:["semua"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Kipas angin tua di sudut sanggar berbunyi tek-tek-tek setiap kali kepalanya berputar ke kiri. Anehnya, bunyi itu hampir selalu jatuh pada ketukan yang sama, seolah kipas itu diam-diam ikut latihan sejak bertahun-tahun lalu."},
{who:"Mikayla",text:"Dengar tidak? Kipasnya masuk pas di hitungan empat. Kalau musiknya mati, kita masih punya kipas."},
{who:"Rani",text:"Jangan-jangan dia anggota paling senior di sini. Tidak pernah absen, tidak pernah lupa selendang, cuma muter-muter saja kerjanya."},
{who:"narasi",text:"Anak-anak tertawa, dan Kak Lia membiarkan tawa itu sebentar sebelum mengangkat tangan. Ruangan yang panas terasa lebih ringan kalau ada yang bisa ditertawakan bersama."},
{choice:{prompt:"Bunyi tek-tek itu kembali terdengar di tengah jeda.",options:[
{text:"Memakai bunyinya sebagai penanda napas saat pemanasan",arah:"sehat",effects:{mood:3,fokus:2,stres:-2},response:[{who:"narasi",text:"Tarik napas saat kipas menoleh, hembuskan saat ia kembali. Pemanasan yang biasanya membosankan berubah jadi permainan kecil yang menenangkan."},{who:"Rani",text:"Oke, kipasnya resmi jadi asisten pemanasan. Gajinya listrik."}]},
{text:"Mengeluh bunyinya mengganggu konsentrasi",arah:"konflik",effects:{mood:-2,stres:2},response:[{who:"Kak Lia",text:"Di panggung nanti ada suara penonton, hujan, bahkan bayi menangis. Konsentrasi itu dilatih di tengah bunyi, bukan menunggu sepi."},{who:"narasi",text:"Mikayla mengangguk pelan. Tek-tek itu masih ada, tetapi sekarang terdengar seperti latihan tambahan, bukan gangguan."}]}
]}},
{who:"narasi",text:"Sampai latihan selesai, kipas tua itu tetap berputar setia. Mikayla menepuk rangkanya sekali sebagai ucapan terima kasih yang tidak dilihat siapa-siapa."}
]},
{id:"c09-papan-tulis",judul:"Tulisan Kak Lia di Papan",lokasi:"sanggar",npc:"pelatih",fase:["semua"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Di papan tulis kecil dekat cermin, Kak Lia menulis tiga kata dengan kapur kuning: napas, dengar, selesai. Tidak ada penjelasan panjang di bawahnya, dan anak-anak yang baru datang membaca papan itu seperti membaca teka-teki."},
{who:"Mikayla",text:"Kak, 'selesai' itu maksudnya apa? Napas sama dengar aku paham. Selesai itu kalau musiknya habis ya?"},
{who:"Kak Lia",text:"Selesai artinya setiap gerakan dituntaskan sebelum pindah. Banyak penari buru-buru ke gerakan berikutnya sampai yang sekarang tidak pernah benar-benar terjadi."},
{who:"Mikayla",text:"Kayak makan belum habis sudah ambil lagi ya. Atau ngomong belum selesai sudah dipotong."},
{choice:{prompt:"Tiga kata kuning itu menunggu untuk dicoba.",options:[
{text:"Memilih satu gerakan dan menuntaskannya perlahan",arah:"sehat",effects:{fokus:4,pelatih:2,motivasi:2},response:[{who:"narasi",text:"Mikayla mengangkat selendang, menahan lengkungnya sampai benar-benar jadi, baru menurunkannya. Gerakan sederhana itu tiba-tiba terasa utuh dan berwibawa."},{who:"Kak Lia",text:"Itu. Penonton mungkin tidak tahu namanya, tapi mereka merasakan bedanya."}]},
{text:"Menghafal tiga kata itu tanpa mencobanya",arah:"abaikan",effects:{fokus:1},response:[{who:"narasi",text:"Kata-katanya menempel di kepala, tetapi tubuh Mikayla belum ikut mengerti. Kak Lia menunjuk lantai latihan sambil tersenyum sabar."},{who:"Kak Lia",text:"Papan tulis tidak bisa menari, Kayla. Coba satu gerakan saja, pelan."}]}
]}},
{who:"narasi",text:"Kapur kuning itu tidak dihapus sampai akhir minggu. Setiap datang, Mikayla membacanya lagi: napas, dengar, selesai."}
]},
{id:"c10-rak-sandal",judul:"Gunung Sandal di Pintu",lokasi:"sanggar",npc:"rani",fase:["sd"],waktu:["sore"],menit:10,lines:[
{who:"narasi",text:"Di depan pintu sanggar, sandal anak-anak menumpuk seperti gunung kecil yang longsor. Ada yang terbalik, ada yang pasangannya hilang entah ke mana, dan satu sandal merah berdiri sendirian di puncak seperti bendera."},
{who:"Rani",text:"Setiap pulang kita main cari sandal sepuluh menit. Padahal raknya ada, cuma semua orang lempar saja pas datang."},
{who:"Mikayla",text:"Karena pas datang buru-buru pengin latihan, pas pulang baru menyesal. Kayak PR, ditunda-tunda terus numpuk."},
{who:"Rani",text:"Ayo beresin sekarang sebelum latihan. Dua menit saja, tapi yang lain harus lihat biar ikut malu."},
{choice:{prompt:"Gunung sandal itu menunggu di depan pintu.",options:[
{text:"Menata sandal berpasangan di rak bersama Rani",arah:"sehat",effects:{kelompok:3,mood:2,fokus:2},response:[{who:"narasi",text:"Melihat mereka berdua bekerja, tiga anak lain ikut jongkok membantu. Dalam beberapa menit rak itu rapi seperti etalase toko, dan pintu bisa dilewati tanpa melompat."},{who:"Kak Lia",text:"Sanggar yang rapi itu juga bagian dari latihan. Terima kasih, anak-anak."}]},
{text:"Mencari sandal sendiri saja lalu masuk",arah:"abaikan",effects:{kelompok:-2},response:[{who:"narasi",text:"Sandal Mikayla aman di rak, tetapi gunung itu tetap menghalangi pintu. Rani membereskannya sendirian sambil menghela napas panjang yang sengaja dikeraskan."},{who:"Mikayla",text:"Iya iya, aku bantu. Napasmu itu kedengaran sampai cermin, Ran."}]}
]}},
{who:"narasi",text:"Pulang latihan hari itu tidak ada acara mencari sandal. Semua orang pulang lebih cepat, dan gunung kecil itu tidak pernah setinggi itu lagi."}
]},
{id:"c11-latihan-hujan",judul:"Latihan di Bawah Hujan Sore",lokasi:"sanggar",npc:"pelatih",fase:["sd"],waktu:["sore"],cuaca:["hujan","gerimis"],menit:25,lines:[
{who:"narasi",text:"Hujan turun deras tepat saat latihan dimulai, memukul atap sanggar seperti ribuan jari kecil. Musik dari pengeras suara harus bersaing dengan bunyi air, dan jendela berembun sampai jalan di luar hilang sama sekali."},
{who:"Kak Lia",text:"Hari ini kita latihan mendengar. Musiknya tidak akan selalu keras. Kalau hujan menutupi bunyinya, pakai hitungan di kepala kalian."},
{who:"Mikayla",text:"Hitungan di kepalaku suka balapan, Kak. Apalagi kalau hujannya ramai begini, rasanya semua bunyi campur."},
{who:"Kak Lia",text:"Pegang bunyi yang paling rendah. Gong dan gendang besar itu jangkarnya. Yang lain boleh ramai, jangkarnya jangan lepas."},
{choice:{prompt:"Hujan makin deras dan musik terasa makin jauh.",options:[
{text:"Fokus pada bunyi gendang besar sebagai jangkar",arah:"sehat",effects:{fokus:4,mental:3,motivasi:2},response:[{who:"narasi",text:"Di tengah keramaian hujan, bunyi rendah itu memang tetap ada, sabar dan teratur. Kaki Mikayla menemukan tempatnya lagi tanpa perlu melihat teman di sebelah."},{who:"Mikayla",text:"Ketemu, Kak. Ternyata bunyinya tidak hilang, aku saja yang dengerin semuanya sekaligus."}]},
{text:"Menari mengikuti gerakan teman di depan saja",arah:"abaikan",effects:{fokus:-2,kelompok:1},response:[{who:"narasi",text:"Cara itu berhasil sampai teman di depannya sendiri ragu-ragu. Dua orang pun terlambat bersama-sama, seperti gerbong yang mengikuti lokomotif bingung."},{who:"Kak Lia",text:"Teman boleh jadi petunjuk, tapi musik tetap pemimpinnya. Coba lagi, dengarkan gendangnya."}]}
]}},
{who:"narasi",text:"Saat latihan selesai, hujan tinggal gerimis. Mikayla menunggu jemputan di teras sanggar sambil mendengarkan air menetes dari ujung atap, teratur seperti hitungan."}
]},
{id:"c12-janji-hitungan",judul:"Janji di Tangga Sanggar",lokasi:"sanggar",npc:"rani",fase:["sd"],waktu:["sore","malam"],menit:10,janji:{id:"janji-hitungan-rani",teks:"Membantu Rani melatih hitungan bagian tengah sebelum latihan berikutnya",hariLagi:2},lines:[
{who:"narasi",text:"Rani duduk di tangga sanggar sesudah latihan, mengikat tali sepatunya pelan sekali seperti tidak ingin pulang. Bagian tengah tarian tadi membuatnya tertinggal dua kali, dan wajahnya masih menyimpan kesal pada dirinya sendiri."},
{who:"Rani",text:"Aku hafal awalnya, hafal akhirnya. Tengahnya itu lho, kayak jalan yang lampunya mati. Tiba-tiba gelap, tiba-tiba sudah sampai."},
{who:"Mikayla",text:"Bagian tengah itu memang licik. Aku dulu juga nyasar di situ, sampai Kak Lia suruh aku hitung pakai nama makanan."},
{who:"Rani",text:"Nama makanan? Serius? Terus kamu jadi lapar tidak tiap latihan? Tapi kalau manjur, aku mau coba."},
{choice:{prompt:"Rani menatap Mikayla dengan harapan yang jelas.",options:[
{text:"Berjanji datang lebih awal dan melatihnya bersama",arah:"sehat",effects:{kelompok:4,mood:3,motivasi:2},response:[{who:"Mikayla",text:"Latihan berikutnya aku datang lebih awal. Kita bedah bagian tengah itu pelan-pelan, pakai hitungan makanan kalau perlu."},{who:"Rani",text:"Janji ya. Aku bawain roti. Bukan sogokan, ini bekal detektif hitungan."}]},
{text:"Menuliskan hitungannya di kertas untuk Rani",arah:"sehat",effects:{kelompok:2,fokus:2},response:[{who:"narasi",text:"Mikayla menulis hitungan itu di kertas bekas dengan tanda bintang pada bagian yang licik. Rani melipatnya hati-hati dan memasukkannya ke saku tas."},{who:"Rani",text:"Makasih. Tapi kalau kertasnya tidak cukup, aku tagih latihan bareng ya."}]}
]}},
{who:"narasi",text:"Mereka turun tangga bersama. Janji kecil itu terasa ringan dibawa pulang, seperti selendang yang dilipat dengan benar."}
]},
{id:"c13-peniti",judul:"Peniti yang Menyamar",lokasi:"ruang-ganti",npc:"salsa",fase:["sd"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Ruang ganti riuh oleh bunyi ritsleting, kain yang dikibaskan, dan anak-anak yang saling memanggil. Salsa berdiri mematung sambil memegang kain di bahunya, seperti patung yang takut bernapas terlalu dalam."},
{who:"Salsa",text:"Mikayla, tolong. Penitiku hilang, padahal tadi ada. Kalau kain ini lepas pas muter, aku jadi tarian baru."},
{who:"Mikayla",text:"Jangan gerak dulu. Peniti itu suka menyamar jadi bagian kostum. Kita cari pelan-pelan, dari kerah sampai bawah."},
{who:"narasi",text:"Mikayla memeriksa lipatan kain itu dengan hati-hati, jauh dari kulit Salsa. Di balik renda kecil dekat bahu, sesuatu yang logam berkilau tertangkap cahaya lampu."},
{choice:{prompt:"Peniti itu ketemu, masih tertutup dan aman.",options:[
{text:"Memasangnya kembali dengan rapi dan memeriksa dua kali",arah:"sehat",effects:{kelompok:3,fokus:3},response:[{who:"narasi",text:"Kain itu kini duduk manis di bahu Salsa. Mikayla memintanya mengangkat tangan dan berputar sekali untuk memastikan tidak ada yang tertarik."},{who:"Salsa",text:"Aman! Kamu resmi jadi penjaga peniti kelompok kita. Jabatannya seumur hidup."}]},
{text:"Meminta peniti cadangan saja biar cepat",arah:"abaikan",effects:{kelompok:1,stres:2},response:[{who:"Kak Lia",text:"Peniti hilang harus ketemu dulu, anak-anak. Benda tajam tidak boleh berkeliaran di ruang ganti."},{who:"narasi",text:"Mereka mencarinya bersama sampai ketemu di lipatan renda. Pelajaran kecil hari itu: cepat belum tentu aman."}]}
]}},
{who:"narasi",text:"Sejak itu, kotak peniti sanggar diberi tutup berwarna merah menyala. Tidak ada lagi peniti yang boleh menyamar tanpa ketahuan."}
]},
{id:"c14-sanggul-miring",judul:"Sanggul yang Condong ke Kiri",lokasi:"ruang-ganti",npc:"chevyta",fase:["sd"],waktu:["pagi","siang"],menit:15,lines:[
{who:"narasi",text:"Di depan cermin ruang ganti, sanggul Mikayla condong ke kiri seperti sedang menguping sesuatu. Chevyta, ibunya, berdiri di belakang sambil memegang sisir dan jepit, menahan tawa supaya anaknya tidak tersinggung."},
{who:"Mikayla",text:"Bu, jangan ketawa. Tadi pas dipasang lurus, terus aku nengok, dia ikut pindah. Sanggulku tidak setia."},
{who:"Chevyta",text:"Rambutmu licin, Kayla, jepitnya kurang satu. Duduk yang tenang, Ibu betulkan. Kepala jangan ikut menari dulu."},
{who:"narasi",text:"Tangan Ibu bekerja sabar, tidak menarik, tidak terburu-buru. Dari cermin Mikayla bisa melihat wajah ibunya yang serius, seperti sedang memperbaiki sesuatu yang jauh lebih penting daripada sanggul."},
{choice:{prompt:"Sanggul itu hampir lurus, tinggal jepit terakhir.",options:[
{text:"Duduk diam dan membiarkan Ibu menyelesaikannya",arah:"sehat",effects:{ibu:4,mood:3,stres:-2},response:[{who:"narasi",text:"Jepit terakhir masuk dengan bunyi kecil. Sanggul itu akhirnya duduk tegak, dan Mikayla menggerakkan kepala ke kiri-kanan untuk mengujinya."},{who:"Chevyta",text:"Nah. Sekarang sanggulnya setia. Kamu juga jangan kabur sebelum foto dulu ya."}]},
{text:"Terus bergerak karena tidak sabar melihat panggung",arah:"paksa",effects:{ibu:-2,stres:3},response:[{who:"Chevyta",text:"Kayla, kalau kepalamu jalan terus, Ibu ini seperti menjahit di atas perahu. Sebentar saja, napas dulu."},{who:"narasi",text:"Mikayla akhirnya diam, meski kakinya masih mengetuk lantai mengikuti musik dari ruangan sebelah."}]}
]}},
{who:"narasi",text:"Di cermin, ibu dan anak itu tampak mirip, terutama cara mereka sama-sama memiringkan kepala saat memeriksa hasil kerja."}
]},
{id:"c15-antre-cermin",judul:"Antrean Cermin Kecil",lokasi:"ruang-ganti",npc:"rani",fase:["semua"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Ruang ganti itu hanya punya satu cermin kecil untuk belasan anak. Antreannya mengular sampai dekat pintu, dan setiap anak merasa wajahnya adalah yang paling darurat untuk diperiksa lebih dulu."},
{who:"Rani",text:"Cerminku di rumah saja lebih besar. Ini cermin atau jendela pesawat? Yang kelihatan cuma separuh muka."},
{who:"Mikayla",text:"Kalau kita periksa satu-satu lama banget. Padahal kita bisa jadi cermin buat teman. Aku lihat kamu, kamu lihat aku."},
{who:"Rani",text:"Ide bagus, asal cerminku jujur. Jangan bilang rapi padahal hiasan kepalaku mau jatuh."},
{choice:{prompt:"Antrean cermin masih panjang dan waktu makin sempit.",options:[
{text:"Mengusulkan saling memeriksa berpasangan",arah:"sehat",effects:{kelompok:4,fokus:2,mood:2},response:[{who:"narasi",text:"Dalam sekejap antrean itu bubar menjadi pasangan-pasangan kecil yang saling memeriksa sanggul, selendang, dan hiasan. Cermin kecil itu akhirnya bisa bernapas."},{who:"Kak Lia",text:"Itu namanya kerja kelompok. Panggung juga begitu, kalian saling menjaga."}]},
{text:"Tetap mengantre sambil menggerutu",arah:"abaikan",effects:{stres:3,mood:-2},response:[{who:"narasi",text:"Antrean bergerak selambat siput yang sedang berpikir. Ketika giliran Mikayla tiba, musik pembuka sudah terdengar dari jauh."},{who:"Mikayla",text:"Besok kita jadi cermin satu sama lain saja. Ini tidak efisien sama sekali."}]}
]}},
{who:"narasi",text:"Sejak hari itu, memeriksa pasangan menjadi kebiasaan sebelum tampil. Cermin kecil itu tetap dipakai, tetapi tidak lagi jadi rebutan."}
]},
{id:"c16-label-kostum",judul:"Label Nama di Kerah",lokasi:"ruang-ganti",npc:"pelatih",fase:["sd"],waktu:["sore"],menit:20,quest:{id:"kostum-siap",tahap:1,judul:"Menyiapkan kostum tampil",total:3},lines:[
{who:"narasi",text:"Semua kostum tampil berwarna sama, dan sesudah dicuci mereka tampak seperti saudara kembar yang tidak mau mengaku. Kak Lia membagikan label kain kecil dan spidol khusus, lalu meminta setiap anak menulis namanya sendiri."},
{who:"Kak Lia",text:"Tulis nama di label, bukan di kostumnya. Kostum ini akan dipakai bertahun-tahun, mungkin oleh adik-adik kalian nanti."},
{who:"Mikayla",text:"Namaku panjang, Kak. Mikayla saja cukup? Atau harus lengkap biar resmi kayak paspor?"},
{who:"Kak Lia",text:"Mikayla cukup, yang penting terbaca. Label itu dijahit di kerah dalam, jadi penonton tidak perlu ikut membaca namamu."},
{choice:{prompt:"Label kain kecil dan spidol sudah di tangan Mikayla.",options:[
{text:"Menulis pelan-pelan supaya hurufnya jelas",arah:"sehat",effects:{fokus:3,pelatih:2},response:[{who:"narasi",text:"Huruf-huruf itu berdiri rapi, tidak ada yang berdesakan. Mikayla meniupnya sebentar supaya tinta kering sebelum label itu dijahitkan."},{who:"Kak Lia",text:"Bagus. Kostum yang dirawat dan dikenal pemiliknya biasanya awet lebih lama."}]},
{text:"Menulis cepat sampai hurufnya menyatu",arah:"abaikan",effects:{fokus:-2},response:[{who:"Rani",text:"Itu namamu atau tanda tangan dokter? Aku bacanya 'Mikalala'. Ulangi deh, labelnya masih banyak."},{who:"narasi",text:"Mikayla tertawa dan mengambil label baru. Kali ini ia menulis seperti sedang mengisi ijazah."}]}
]}},
{who:"narasi",text:"Label-label itu dijahit sore itu juga. Kostum-kostum kembar itu kini punya nama, dan ruang ganti dijanjikan akan lebih tenang."}
]},
{id:"c17-kancing-lepas",judul:"Kancing di Ujung Benang",lokasi:"ruang-ganti",npc:"pelatih",fase:["sd"],waktu:["sore"],menit:20,quest:{id:"kostum-siap",tahap:2,judul:"Menyiapkan kostum tampil",total:3},lines:[
{who:"narasi",text:"Saat mencoba kostumnya, Mikayla menemukan satu kancing yang bergelantungan di ujung benang terakhir. Kancing itu berayun-ayun setiap ia bergerak, seperti sedang memutuskan apakah akan ikut tampil atau pensiun lebih awal."},
{who:"Mikayla",text:"Kak Lia, kancingku mau kabur. Kalau lepas pas tampil bagaimana? Aku tidak bisa nari sambil megangin baju."},
{who:"Kak Lia",text:"Kita jahit sekarang. Kamu yang pegang kainnya, Kakak yang jahit. Perhatikan ya, suatu hari kamu harus bisa sendiri."},
{who:"narasi",text:"Jarum itu naik turun dengan tenang, benangnya membentuk silang kecil yang kuat. Mikayla memperhatikan seperti sedang menonton tarian versi sangat kecil."},
{choice:{prompt:"Kancing itu hampir terpasang kembali.",options:[
{text:"Bertanya cara mengikat simpul terakhirnya",arah:"sehat",effects:{fokus:3,pelatih:3,motivasi:2},response:[{who:"Kak Lia",text:"Simpulnya dua kali, jangan sekali. Sama kayak hafalan, pengulangan kecil bikin dia tidak gampang lepas."},{who:"narasi",text:"Mikayla mengangguk dan mencatatnya di kepala: kancing, benang, simpul dua kali. Ilmu ruang ganti yang sesungguhnya."}]},
{text:"Melamun melihat kostum lain yang berkilau",arah:"abaikan",effects:{fokus:-2},response:[{who:"Kak Lia",text:"Kayla, kainnya jangan ditarik. Kamu ini asisten jahit atau penonton pameran?"},{who:"narasi",text:"Mikayla buru-buru memegang kain itu dengan benar lagi, pipinya hangat karena ketahuan melamun."}]}
]}},
{who:"narasi",text:"Kancing itu akhirnya duduk kokoh. Mikayla menariknya pelan untuk menguji, dan kancing itu tidak berniat kabur lagi."}
]},
{id:"c18-tas-tampil",judul:"Daftar Isi Tas Tampil",lokasi:"ruang-ganti",npc:"chevyta",fase:["sd"],waktu:["pagi","siang"],menit:15,quest:{id:"kostum-siap",tahap:3,judul:"Menyiapkan kostum tampil",total:3},item:{id:"daftar-tas-tampil",nama:"Daftar isi tas tampil"},lines:[
{who:"narasi",text:"Tas tampil Mikayla terbuka lebar di bangku ruang ganti: kostum, selendang, jepit cadangan, botol minum, tisu, dan camilan dari Ibu. Chevyta memegang selembar kertas berisi daftar yang mereka buat bersama semalam."},
{who:"Chevyta",text:"Kita cek satu-satu ya. Bukan karena Ibu tidak percaya, tapi karena barang yang ketinggalan itu biasanya yang paling penting."},
{who:"Mikayla",text:"Kostum ada, selendang ada, jepit ada. Bu, camilannya kok dua? Aku kan cuma satu orang."},
{who:"Chevyta",text:"Satu buat kamu, satu buat teman yang lupa bawa. Selalu ada teman yang lupa bawa, percaya sama Ibu."},
{choice:{prompt:"Daftar itu tinggal dua baris terakhir.",options:[
{text:"Menyelesaikan pemeriksaan sampai baris terakhir",arah:"sehat",effects:{ibu:3,fokus:3,stres:-3},response:[{who:"narasi",text:"Semua tercentang. Tas itu ditutup dengan perasaan tenang yang langka, seperti pintu yang sudah dikunci dua kali."},{who:"Mikayla",text:"Enak ya, Bu, kalau tidak ada yang kepikiran. Kepalaku bisa dipakai buat nari saja."}]},
{text:"Menutup tas karena merasa sudah hafal isinya",arah:"abaikan",effects:{stres:3},response:[{who:"narasi",text:"Baru sampai pintu, Mikayla berhenti. Jepit cadangan ternyata masih di bangku, bersembunyi di bawah tisu."},{who:"Chevyta",text:"Daftar itu dibuat untuk dibaca, Kayla, bukan untuk dihafal lalu dilupakan."}]}
]}},
{who:"narasi",text:"Kertas daftar itu dilipat dan diselipkan di saku tas. Ia akan ikut ke banyak panggung sesudah hari itu."}
]},
{id:"c19-tangga-walkot",judul:"Tangga Besar Wali Kota",lokasi:"walkot",npc:"chevyta",fase:["sd"],waktu:["pagi","siang"],menit:15,sekali:true,lines:[
{who:"narasi",text:"Gedung Wali Kota Jakarta Timur tampak jauh lebih besar dari sanggar, dengan tangga lebar dan pilar-pilar tinggi. Mikayla berdiri di bawahnya memegang tas kostum, merasa dirinya sekecil semut yang diundang ke istana."},
{who:"Mikayla",text:"Bu, gedungnya gede banget. Lomba pertamaku kok langsung di tempat segini? Tidak bisa mulai dari balai RT dulu?"},
{who:"Chevyta",text:"Gedungnya memang besar, tapi lantainya sama saja, Kayla. Kaki kamu sudah tahu caranya menari di lantai mana pun."},
{who:"narasi",text:"Anak-anak dari sanggar lain berdatangan dengan kostum warna-warni. Udara penuh bunyi gamelan yang sedang disetel dan suara panitia memanggil nomor urut."},
{choice:{prompt:"Tangga besar itu menunggu untuk dinaiki.",options:[
{text:"Naik pelan-pelan sambil menghitung anak tangganya",arah:"sehat",effects:{mental:3,ibu:2,fokus:2},response:[{who:"narasi",text:"Menghitung membuat tangga itu terasa biasa saja: dua belas anak tangga, bukan gunung. Di atas, Mikayla menoleh dan melambai kecil pada Ibu."},{who:"Chevyta",text:"Tuh kan. Yang besar cuma gedungnya, bukan masalahnya."}]},
{text:"Berlari naik supaya cepat selesai gugupnya",arah:"paksa",effects:{stamina:-4,stres:2},response:[{who:"narasi",text:"Sampai di atas napas Mikayla memburu dan sanggulnya terasa goyang. Ia harus duduk sebentar sementara Ibu membetulkan jepitnya."},{who:"Mikayla",text:"Gugupnya tidak hilang, malah ditambah ngos-ngosan. Pelan-pelan saja deh."}]}
]}},
{who:"narasi",text:"Di dalam, gedung itu ternyata hanya ruangan dengan kursi dan panggung. Besar, tetapi tidak lagi menakutkan seperti dari bawah tangga."}
]},
{id:"c20-nomor-urut",judul:"Nomor di Dada",lokasi:"walkot",npc:"pelatih",fase:["sd"],waktu:["siang"],menit:15,lines:[
{who:"narasi",text:"Panitia membagikan nomor urut tampil yang harus dipasang rapi. Mikayla memegang nomor kelompoknya dengan dua tangan, seolah kertas itu bisa terbang kalau ia lengah sedikit saja."},
{who:"Kak Lia",text:"Nomor urut itu cuma giliran, bukan ramalan. Tampil awal atau akhir, tugas kalian sama: menari sebaik latihan terbaik kalian."},
{who:"Mikayla",text:"Tapi Kak, kalau kelompok sebelum kita bagus banget bagaimana? Nanti kita kelihatan biasa."},
{who:"Kak Lia",text:"Penonton tidak membawa penggaris, Kayla. Mereka membawa mata dan hati. Beri mereka tarian yang jujur, itu cukup."},
{choice:{prompt:"Kelompok sebelum mereka mulai menari di panggung.",options:[
{text:"Menonton dengan hormat dan bertepuk tangan",arah:"sehat",effects:{mental:4,kelompok:2,mood:2},response:[{who:"narasi",text:"Tarian kelompok itu memang bagus, dan anehnya Mikayla justru merasa tenang. Ternyata mengagumi orang lain tidak mengurangi apa pun dari dirinya."},{who:"Mikayla",text:"Mereka bagus ya, Kak. Sekarang giliran kita yang bagus dengan cara kita."}]},
{text:"Menutup telinga supaya tidak makin gugup",arah:"abaikan",effects:{stres:3,fokus:-2},response:[{who:"narasi",text:"Musik tetap terdengar lewat lantai dan telapak kaki. Gugupnya tidak pergi, hanya berubah jadi penasaran yang tertahan."},{who:"Kak Lia",text:"Buka telinganya, Kayla. Musik orang lain tidak akan mencuri musikmu."}]}
]}},
{who:"narasi",text:"Ketika nomor mereka dipanggil, Mikayla menarik napas panjang. Kertas nomor itu sekarang hanya kertas, dan kakinya tahu jalan ke panggung."}
]},
{id:"c21-pengeras-suara",judul:"Suara yang Menggema",lokasi:"walkot",npc:"rani",fase:["sd"],waktu:["siang"],menit:10,lines:[
{who:"narasi",text:"Pengeras suara di aula itu membuat setiap pengumuman terdengar dua kali, seperti ada orang tak terlihat yang mengulanginya dari langit-langit. Rani sampai memiringkan kepala setiap panitia berbicara."},
{who:"Rani",text:"Katanya kita kumpul di... apa? Pintu kiri atau pintu kici? Gemanya bikin aku dengar bahasa baru."},
{who:"Mikayla",text:"Kita tanya panitia yang dekat saja. Daripada menebak-nebak terus nyasar ke dapur gedung orang."},
{who:"Rani",text:"Ke dapur juga tidak apa-apa sih, siapa tahu ada kue. Tapi iya deh, tanya yang benar dulu."},
{choice:{prompt:"Pengumuman berikutnya kembali menggema di aula.",options:[
{text:"Bertanya sopan pada panitia terdekat",arah:"sehat",effects:{fokus:3,kelompok:2,stres:-2},response:[{who:"narasi",text:"Panitia itu menunjuk pintu kiri dengan ramah dan bahkan mengantar mereka separuh jalan. Ternyata bertanya jauh lebih cepat daripada menebak."},{who:"Rani",text:"Pintu kiri. Bukan kici. Telingaku resmi pensiun menebak."}]},
{text:"Mengikuti rombongan mana pun yang bergerak",arah:"abaikan",effects:{stres:3},response:[{who:"narasi",text:"Rombongan itu ternyata menuju tempat parkir. Mikayla dan Rani berbalik sambil tertawa malu, lalu akhirnya bertanya juga pada panitia."},{who:"Mikayla",text:"Pelajaran hari ini: ikut orang belum tentu sampai. Tanya itu gratis."}]}
]}},
{who:"narasi",text:"Mereka sampai di tempat kumpul tepat waktu. Gema aula itu masih ada, tetapi sekarang terdengar seperti bagian dari kemeriahan."}
]},
{id:"c22-ibu-di-kursi",judul:"Wajah Ibu di Antara Penonton",lokasi:"walkot",npc:"chevyta",fase:["sd"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Dari tepi panggung, kursi penonton tampak seperti lautan wajah yang tidak dikenal. Mikayla mencari satu wajah saja di antara semuanya, dan menemukannya di baris tengah: Ibu, duduk tegak dengan tas di pangkuan."},
{who:"narasi",text:"Chevyta tidak melambai berlebihan. Ia hanya mengangkat tangan kecil dan mengangguk, seperti mengatakan bahwa ia di sana dan tidak akan ke mana-mana."},
{who:"Mikayla",text:"(Ibu di sana. Oke. Kalau aku lupa gerakan, aku lihat Ibu saja. Ibu pasti hafal, dia nonton latihan terus.)"},
{who:"narasi",text:"Pikiran itu membuat Mikayla hampir tersenyum di saat yang tidak tepat. Gugupnya masih ada, tetapi sekarang gugup itu punya teman."},
{choice:{prompt:"Musik pembuka mulai berbunyi pelan.",options:[
{text:"Menjadikan wajah Ibu sebagai jangkar ketenangan",arah:"sehat",effects:{ibu:4,mental:4,stres:-3},response:[{who:"narasi",text:"Setiap kali ragu, mata Mikayla kembali sebentar ke baris tengah itu. Anggukan kecil Ibu selalu ada di sana, tepat pada waktunya."},{who:"Chevyta",text:"(Anak Ibu berani. Lihat itu, dia tersenyum. Dia ingat semuanya.)"}]},
{text:"Menghindari melihat penonton sama sekali",arah:"abaikan",effects:{stres:2,fokus:1},response:[{who:"narasi",text:"Mikayla menari menatap titik kosong di atas kepala penonton. Aman, tetapi rasanya seperti menari untuk dinding."},{who:"Mikayla",text:"(Lain kali aku lihat Ibu. Dinding tidak bisa tepuk tangan.)"}]}
]}},
{who:"narasi",text:"Tepuk tangan di akhir tarian terdengar hangat. Yang paling Mikayla ingat justru anggukan kecil dari baris tengah itu."}
]},
{id:"c23-air-belakang",judul:"Gelas Air Sesudah Tampil",lokasi:"walkot",npc:"salsa",fase:["sd"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Begitu turun panggung, tenggorokan Mikayla terasa kering seperti habis berlari di siang bolong. Di meja panitia ada air mineral dan kue kotak, dan anak-anak mengantre dengan kostum yang masih berkilau."},
{who:"Salsa",text:"Aku tadi senyum terus sampai pipiku pegal. Ternyata senyum juga olahraga. Mana airku, aku butuh seember."},
{who:"Mikayla",text:"Minum pelan-pelan, Sa. Kemarin Kak Lia bilang habis tampil jangan langsung meneguk kayak ikan."},
{who:"Salsa",text:"Ikan tidak meneguk, Mikayla. Ikan berenang di minumannya. Enak banget jadi ikan sekarang."},
{choice:{prompt:"Gelas air dingin itu sudah di tangan Mikayla.",options:[
{text:"Minum perlahan lalu duduk sebentar",arah:"sehat",effects:{hidrasi:5,stamina:3,mood:3},response:[{who:"narasi",text:"Air itu turun menyejukkan, dan denyut jantung Mikayla perlahan kembali biasa. Kue kotak dari panitia terasa seperti hadiah yang jujur."},{who:"Salsa",text:"Kuenya enak. Lomba berikutnya aku ikut lagi, demi kuenya juga."}]},
{text:"Langsung berlari mencari Ibu tanpa minum",arah:"paksa",effects:{hidrasi:-3,stamina:-3},response:[{who:"narasi",text:"Baru separuh aula, Mikayla merasa pusing ringan dan harus berhenti. Salsa menyusul sambil membawa dua gelas air."},{who:"Salsa",text:"Minum dulu, pelari. Ibumu tidak akan pindah gedung."}]}
]}},
{who:"narasi",text:"Mereka duduk di tangga samping sambil menghabiskan kue. Kostum masih dipakai, dan hari besar itu perlahan berubah jadi cerita."}
]},
{id:"c24-pulang-walkot",judul:"Pulang dari Gedung Besar",lokasi:"walkot",npc:"chevyta",fase:["sd"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Sore hari gedung Wali Kota tampak lebih ramah, cahayanya keemasan dan tangganya tidak lagi setinggi pagi tadi. Mikayla berjalan di samping Ibu sambil membawa tas kostum yang terasa lebih ringan dari sebelumnya."},
{who:"Chevyta",text:"Bagaimana lomba pertamamu? Ibu mau dengar dari kamu, bukan dari pengumuman panitia."},
{who:"Mikayla",text:"Aku gugup, terus musiknya mulai, terus aku ingat semuanya. Ada bagian yang aku hampir telat, tapi kakiku ingat duluan."},
{who:"Chevyta",text:"Itu namanya latihan yang bekerja. Kepala boleh gugup, badan tetap tahu jalannya."},
{choice:{prompt:"Mereka menuruni tangga besar itu berdua.",options:[
{text:"Menceritakan bagian favoritnya dengan semangat",arah:"sehat",effects:{ibu:4,mood:4,motivasi:3},response:[{who:"narasi",text:"Mikayla bercerita tentang gema aula, kue panitia, dan anggukan Ibu di baris tengah. Chevyta mendengarkan seperti semua itu berita paling penting hari ini."},{who:"Chevyta",text:"Simpan cerita itu baik-baik. Panggung pertama tidak datang dua kali."}]},
{text:"Mengeluh capek dan minta cepat pulang",arah:"abaikan",effects:{mood:-2,stamina:-2},response:[{who:"Chevyta",text:"Capek itu wajar, kamu sudah bekerja keras. Kita pulang, makan yang enak, terus istirahat."},{who:"narasi",text:"Di perjalanan, Mikayla tertidur sebentar dengan kepala bersandar. Ceritanya menunggu sampai makan malam."}]}
]}},
{who:"narasi",text:"Gedung besar itu mengecil di belakang mereka. Mikayla tahu ia akan mengingat tangganya seumur hidup."}
]},
{id:"c25-lampu-silau",judul:"Lampu yang Terlalu Semangat",lokasi:"panggung",npc:"pelatih",fase:["semua"],waktu:["sore","malam"],menit:15,lines:[
{who:"narasi",text:"Saat gladi bersih, lampu panggung menyala penuh dan Mikayla langsung menyipitkan mata. Penonton hilang menjadi gelap, sementara lantai di kakinya terang seperti siang hari yang dipindahkan ke dalam ruangan."},
{who:"Kak Lia",text:"Jangan menatap lampunya. Pandangan sedikit di atas kepala penonton, atau ke titik yang sudah kita sepakati. Mata juga perlu koreografi."},
{who:"Mikayla",text:"Rasanya kayak ditatap matahari, Kak. Terus aku jadi tidak lihat tanda di lantai."},
{who:"Kak Lia",text:"Tanda itu untuk kaki, bukan untuk ditatap terus. Badanmu sudah hafal jaraknya. Percaya sedikit sama latihanmu."},
{choice:{prompt:"Lampu itu masih menyala terang di depan Mikayla.",options:[
{text:"Mencoba titik pandang yang diajarkan Kak Lia",arah:"sehat",effects:{fokus:4,mental:3},response:[{who:"narasi",text:"Dengan pandangan sedikit terangkat, silau itu berkurang dan senyum Mikayla bisa keluar lagi. Panggung terasa miliknya, bukan milik lampu."},{who:"Kak Lia",text:"Nah, itu wajah penari. Bukan wajah orang yang baru bangun tidur."}]},
{text:"Menunduk terus supaya tidak silau",arah:"abaikan",effects:{fokus:-2,mental:-2},response:[{who:"narasi",text:"Gerakannya benar, tetapi wajahnya hilang dari penonton. Kak Lia menghentikan musik dengan lembut dan mengulang bagian itu sekali lagi."},{who:"Kak Lia",text:"Penonton datang melihat ceritanya, Kayla, dan ceritanya ada di wajahmu."}]}
]}},
{who:"narasi",text:"Ketika lampu dipadamkan, bintik-bintik terang masih menari di mata Mikayla sebentar. Ia berkedip dan tertawa kecil."}
]},
{id:"c26-selotip-lantai",judul:"Tanda Selotip Warna Hijau",lokasi:"panggung",npc:"rani",fase:["sd"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Di lantai panggung ada potongan selotip warna-warni, penanda posisi setiap kelompok. Bagian Mikayla berwarna hijau, kecil saja, tetapi bagi anak yang gugup tanda sekecil itu bisa terasa seperti pelampung."},
{who:"Rani",text:"Hijau punyamu, kuning punyaku. Kalau kita nyasar, cari warna kita. Kayak parkir, tapi buat penari."},
{who:"Mikayla",text:"Masalahnya pas musik jalan, aku lupa lihat lantai. Terus tiba-tiba aku sudah di warna orang lain."},
{who:"Rani",text:"Makanya gladi itu ada. Kita jalanin formasinya pelan-pelan sekarang, biar kaki kita hafal peta-nya."},
{choice:{prompt:"Panggung masih kosong sebelum gladi dimulai.",options:[
{text:"Berjalan mengikuti formasi tanpa musik",arah:"sehat",effects:{fokus:4,kelompok:3},response:[{who:"narasi",text:"Mereka berjalan dari tanda ke tanda seperti membaca peta harta karun. Ketika musik sungguhan berbunyi, kaki mereka sudah tahu belokannya."},{who:"Mikayla",text:"Oh, ternyata jaraknya cuma tiga langkah. Di kepalaku kemarin rasanya seberang kota."}]},
{text:"Menghafal warna saja tanpa mencobanya",arah:"abaikan",effects:{fokus:-2,stres:2},response:[{who:"narasi",text:"Warna hijau itu hafal di kepala, tetapi jaraknya belum hafal di kaki. Gladi pertama Mikayla sempat berhenti setengah langkah terlalu jauh."},{who:"Rani",text:"Sini, jalan bareng aku sekali. Kaki juga butuh contekan."}]}
]}},
{who:"narasi",text:"Selotip hijau itu akhirnya hanya jadi pengingat kecil. Yang bekerja sesungguhnya adalah langkah-langkah yang sudah dilatih."}
]},
{id:"c27-musik-terlambat",judul:"Musik yang Datang Terlambat",lokasi:"panggung",fase:["semua"],waktu:["sore","malam"],menit:10,lines:[
{who:"narasi",text:"Kelompok Mikayla sudah berdiri di posisi awal, senyum terpasang, selendang siap. Tetapi musik tidak kunjung berbunyi. Detik-detik terasa memanjang, dan dari belakang panggung terdengar bisik-bisik panik yang sopan."},
{who:"narasi",text:"Mikayla melirik Rani. Rani melirik Salsa. Salsa menatap lurus ke depan dengan senyum yang mulai terasa seperti pekerjaan berat."},
{who:"Mikayla",text:"(Jangan garuk hidung. Jangan betulkan sanggul. Penari itu patung yang bernapas. Napas saja, Kayla, musiknya pasti datang.)"},
{who:"narasi",text:"Penonton mulai berdeham. Seorang anak kecil di baris depan melambai, tidak tahu bahwa melambai balik bukan bagian dari koreografi."},
{choice:{prompt:"Keheningan di panggung itu makin panjang.",options:[
{text:"Tetap tenang dan bernapas mengikuti hitungan",arah:"sehat",effects:{mental:5,fokus:3,stres:-2},response:[{who:"narasi",text:"Ketika musik akhirnya berbunyi, kelompok itu mulai bersama-sama seolah tidak pernah menunggu. Kak Lia di sayap panggung mengacungkan jempol."},{who:"Kak Lia",text:"Itu profesional namanya. Panggung boleh kacau, penarinya jangan ikut kacau."}]},
{text:"Berbisik bertanya pada teman sebelah",arah:"abaikan",effects:{fokus:-3,stres:2},response:[{who:"narasi",text:"Bisikan itu menular seperti menguap. Ketika musik berbunyi tiba-tiba, dua anak masih menoleh dan masuk setengah ketukan terlambat."},{who:"Mikayla",text:"Pelajaran mahal: di panggung, diam itu juga gerakan."}]}
]}},
{who:"narasi",text:"Ternyata kabel pengeras suara hanya longgar. Mikayla belajar bahwa menunggu dengan tenang juga bagian dari menari."}
]},
{id:"c28-penonton-kecil",judul:"Lambaian dari Baris Depan",lokasi:"panggung",fase:["sd"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Di baris paling depan duduk anak perempuan kecil dengan pita merah, kakinya belum sampai ke lantai. Sepanjang tarian ia meniru gerakan tangan Mikayla dengan serius, seolah sedang mengikuti ujian yang sangat penting."},
{who:"narasi",text:"Setiap Mikayla membuka selendang, anak itu membuka tangannya. Setiap Mikayla berputar, anak itu memutar kepalanya sampai ibunya tertawa dan memeganginya."},
{who:"Mikayla",text:"(Dia niru aku. Aku harus nari yang benar, ada murid kecil di baris depan. Jangan sampai dia hafal kesalahanku.)"},
{who:"narasi",text:"Pikiran itu membuat gerakan Mikayla lebih hati-hati, tetapi juga lebih hangat. Panggung yang tadinya terasa seperti ujian berubah jadi tempat berbagi."},
{choice:{prompt:"Tarian mendekati bagian penutup yang ceria.",options:[
{text:"Menari dengan senyum yang ditujukan untuk penonton",arah:"sehat",effects:{mood:5,motivasi:4,mental:2},response:[{who:"narasi",text:"Di gerakan terakhir, anak berpita merah itu bertepuk tangan paling keras, sampai pitanya miring. Mikayla membungkuk hormat dengan hati penuh."},{who:"Mikayla",text:"(Ternyata ditonton itu tidak selalu menakutkan. Kadang rasanya kayak dikasih hadiah.)"}]},
{text:"Berusaha tidak melihat anak itu supaya fokus",arah:"abaikan",effects:{fokus:2,mood:-1},response:[{who:"narasi",text:"Tariannya rapi, tetapi Mikayla merasa melewatkan sesuatu yang manis. Di belakang panggung ia masih memikirkan pita merah itu."},{who:"Rani",text:"Kamu lihat anak kecil di depan? Dia penggemarmu. Besok-besok senyum ke dia."}]}
]}},
{who:"narasi",text:"Mikayla tidak pernah tahu nama anak itu. Tetapi setiap melihat pita merah, ia ingat alasan menari dengan sungguh-sungguh."}
]},
{id:"c29-panggung-kecil",judul:"Panggung di Balai Warga",lokasi:"panggung",npc:"salsa",fase:["sd"],waktu:["sore","malam"],menit:20,lines:[
{who:"narasi",text:"Tidak semua panggung sebesar gedung Wali Kota. Sore itu mereka tampil di balai warga, panggungnya rendah, penontonnya tetangga sendiri, dan bau jagung bakar dari luar ikut masuk tanpa izin."},
{who:"Salsa",text:"Panggungnya kecil, penontonnya dekat banget. Ibu-ibu di depan bisa lihat kalau jepitku miring."},
{who:"Mikayla",text:"Tapi mereka ramah, Sa. Tadi ada nenek yang bilang kostum kita bagus. Di gedung besar tidak ada yang ngomong gitu."},
{who:"Salsa",text:"Iya sih. Di sini rasanya kayak nari buat keluarga besar. Keluarga besar yang bawa jagung bakar."},
{choice:{prompt:"Formasi harus menyesuaikan panggung yang sempit.",options:[
{text:"Mengecilkan langkah tanpa mengecilkan semangat",arah:"sehat",effects:{fokus:3,kelompok:3,mood:3},response:[{who:"narasi",text:"Langkah mereka jadi lebih rapat, selendang tetap mekar. Penonton yang dekat justru bisa melihat detail gerakan tangan yang biasanya hilang dari jauh."},{who:"Kak Lia",text:"Penari yang baik membaca ruangnya. Kalian baru saja membuktikannya."}]},
{text:"Menari persis seperti di panggung besar",arah:"paksa",effects:{kelompok:-2,stres:2},response:[{who:"narasi",text:"Dua selendang sempat bersenggolan dan Rani hampir kehabisan lantai. Mereka menyesuaikan diri di tengah tarian sambil saling melirik."},{who:"Mikayla",text:"Panggung kecil butuh langkah kecil. Dicatat, tidak diulangi."}]}
]}},
{who:"narasi",text:"Sesudah tampil, warga membagikan jagung bakar. Mikayla memakannya dengan kostum yang sudah diganti, merasa panggung kecil punya kehangatan sendiri."}
]},
{id:"c30-kabel-melintang",judul:"Kabel di Jalur Masuk",lokasi:"belakang-panggung",npc:"pelatih",fase:["semua"],waktu:["sore","malam"],menit:10,lines:[
{who:"narasi",text:"Di jalur masuk panggung, sebuah kabel hitam melintang seperti ular yang sedang tidur. Anak-anak akan melewatinya dengan kostum panjang dan mata tertuju ke lampu, kombinasi yang tidak pernah berakhir baik."},
{who:"Mikayla",text:"Kak Lia, kabelnya di tengah jalan. Kalau kain kita nyangkut bagaimana? Kita bisa jatuh sebelum musik mulai."},
{who:"Kak Lia",text:"Mata yang bagus, Kayla. Kita panggil petugasnya, jangan pindahkan sendiri kabel yang tersambung listrik."},
{who:"narasi",text:"Petugas suara datang dengan lakban dan menempel kabel itu rata ke lantai, lalu menutupnya dengan karpet tipis. Jalur masuk pun kembali jadi jalan, bukan rintangan."},
{choice:{prompt:"Jalur masuk sudah aman, giliran mereka hampir tiba.",options:[
{text:"Mengingatkan teman-teman untuk tetap melihat jalan",arah:"sehat",effects:{kelompok:3,fisik:2,fokus:2},response:[{who:"narasi",text:"Kelompok itu masuk panggung dengan langkah yakin. Tidak ada kain yang tersangkut, tidak ada yang terkejut."},{who:"Kak Lia",text:"Keselamatan itu kerja tim. Hari ini kamu yang jaga timmu."}]},
{text:"Menganggap urusan selesai dan melamun",arah:"abaikan",effects:{fokus:-2},response:[{who:"narasi",text:"Kabelnya aman, tetapi Mikayla hampir melewatkan aba-aba masuk karena melamun. Rani menyenggolnya tepat pada waktunya."},{who:"Rani",text:"Penjaga kabelnya malah melamun. Ayo, giliran kita."}]}
]}},
{who:"narasi",text:"Sejak itu Mikayla selalu memeriksa jalur masuk lebih dulu. Kebiasaan kecil yang membuat banyak panggung terasa lebih aman."}
]},
{id:"c31-properti-bakul",judul:"Bakul yang Tertinggal",lokasi:"belakang-panggung",npc:"rani",fase:["sd"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Di belakang panggung, properti dari berbagai kelompok berjejer seperti pasar kecil: bakul, kipas, payung kertas, dan tampah. Rani menatap bakul kelompok mereka dengan curiga, seolah bakul itu bisa berjalan sendiri."},
{who:"Rani",text:"Bakul kita yang mana? Semuanya cokelat, semuanya anyaman. Kalau salah ambil, kita nari pakai bakul orang."},
{who:"Mikayla",text:"Punya kita ada pita hijaunya di pegangan. Kak Lia yang pasang, katanya biar tidak tertukar sama pasar."},
{who:"Rani",text:"Kak Lia memang sudah melihat masa depan. Ini dia, pita hijau. Bakul kita selamat dari penculikan."},
{choice:{prompt:"Properti harus siap sebelum giliran mereka.",options:[
{text:"Menata properti kelompok di satu sudut yang jelas",arah:"sehat",effects:{kelompok:3,fokus:3,stres:-2},response:[{who:"narasi",text:"Sudut kecil itu jadi markas mereka. Saat dipanggil, semua tangan meraih barang yang benar tanpa berebut atau panik."},{who:"Kak Lia",text:"Rapi di belakang panggung, tenang di atas panggung. Selalu begitu rumusnya."}]},
{text:"Membiarkan properti tercampur sampai dipanggil",arah:"abaikan",effects:{stres:4},response:[{who:"narasi",text:"Ketika nama kelompok dipanggil, pencarian bakul berubah jadi olahraga. Untung pita hijau itu ketemu di detik terakhir."},{who:"Mikayla",text:"Jantungku latihan dua kali hari ini. Besok properti kita pisahkan dari awal."}]}
]}},
{who:"narasi",text:"Bakul berpita hijau itu tampil dengan baik hari itu. Ia memang hanya bakul, tetapi bakul yang tahu tempatnya."}
]},
{id:"c32-tirai-berdebu",judul:"Bersin di Balik Tirai",lokasi:"belakang-panggung",npc:"salsa",fase:["sd"],waktu:["sore"],menit:10,lines:[
{who:"narasi",text:"Tirai panggung yang berat itu menyimpan debu bertahun-tahun. Begitu Mikayla berdiri di baliknya menunggu giliran, hidungnya mulai gatal dengan cara yang sangat tidak sopan."},
{who:"Salsa",text:"Jangan bersin sekarang. Musik kelompok sebelah lagi pelan-pelan. Bersinmu bisa jadi solo."},
{who:"Mikayla",text:"Aku juga tidak mau. Hidungku yang tidak bisa diajak kerja sama. Salsa, minggir sedikit, ini darurat."},
{who:"narasi",text:"Mikayla menunduk, menutup hidung dengan tisu dari saku, dan bersin sekecil yang ia bisa. Bunyinya tetap keluar, tetapi tertahan kain tirai yang tebal."},
{choice:{prompt:"Hidung Mikayla masih gatal dan giliran makin dekat.",options:[
{text:"Menjauh dari tirai dan minum air sebentar",arah:"sehat",effects:{fisik:2,stres:-2,hidrasi:2},response:[{who:"narasi",text:"Udara di dekat pintu belakang jauh lebih segar. Gatalnya reda, dan Mikayla kembali ke barisan dengan hidung yang sudah berdamai."},{who:"Salsa",text:"Selamat. Solo bersinnya batal, penonton kecewa tapi aku lega."}]},
{text:"Menahan bersin dengan wajah tegang",arah:"paksa",effects:{stres:3,fokus:-2},response:[{who:"narasi",text:"Wajah Mikayla berubah-ubah seperti sedang menghafal perkalian. Kak Lia melihatnya dan menyuruhnya menjauh dari tirai itu."},{who:"Kak Lia",text:"Badan itu didengarkan, Kayla, bukan dilawan. Ambil tisu, minum dulu."}]}
]}},
{who:"narasi",text:"Saat akhirnya tampil, hidung Mikayla tenang-tenang saja. Debu tirai kalah oleh tisu dan segelas air."}
]},
{id:"c33-urutan-berubah",judul:"Urutan yang Berubah Mendadak",lokasi:"belakang-panggung",npc:"pelatih",fase:["semua"],waktu:["siang","sore"],menit:15,lines:[
{who:"narasi",text:"Panitia datang dengan papan klip dan wajah minta maaf: satu kelompok belum tiba, jadi urutan tampil dimajukan. Kelompok Mikayla yang tadinya punya waktu setengah jam, sekarang hanya punya sepuluh menit."},
{who:"Kak Lia",text:"Dengar saya. Kostum sudah dipakai, properti sudah siap. Yang berubah cuma jamnya, bukan tariannya. Napas dulu semuanya."},
{who:"Mikayla",text:"Tapi Kak, aku belum pemanasan yang terakhir. Terus sanggulku belum dicek lagi."},
{who:"Kak Lia",text:"Pemanasan singkat kita lakukan sekarang, berpasangan cek sanggul. Sepuluh menit itu cukup kalau tidak dipakai panik."},
{choice:{prompt:"Sepuluh menit terakhir sebelum tampil dimulai.",options:[
{text:"Mengikuti pemanasan singkat dengan fokus",arah:"sehat",effects:{mental:4,fokus:3,stres:-3},response:[{who:"narasi",text:"Bahu diputar, pergelangan kaki digerakkan, sanggul diperiksa pasangan. Ketika dipanggil, kelompok itu siap seperti memang dijadwalkan begitu."},{who:"Kak Lia",text:"Lihat? Kalian lebih siap dari yang kalian kira."}]},
{text:"Menghabiskan waktu mengeluhkan panitia",arah:"konflik",effects:{stres:4,fokus:-3},response:[{who:"narasi",text:"Keluhan itu tidak menambah satu menit pun. Kak Lia memotongnya dengan tepukan tangan dan memulai pemanasan tanpa menunggu."},{who:"Kak Lia",text:"Panitia juga manusia, Kayla. Energi kita buat panggung saja."}]}
]}},
{who:"narasi",text:"Tarian itu berjalan baik. Mikayla belajar bahwa jadwal boleh berubah, asal persiapannya tidak ikut goyah."}
]},
{id:"c34-napas-sebelum-masuk",judul:"Tiga Napas di Sayap Panggung",lokasi:"belakang-panggung",fase:["semua"],waktu:["sore","malam"],syarat:{moodMaks:45},menit:10,lines:[
{who:"narasi",text:"Ada hari-hari ketika gugup datang lebih besar dari biasanya. Di sayap panggung yang gelap, Mikayla merasa perutnya penuh kupu-kupu yang tidak tahu sopan santun, dan musik kelompok lain terdengar sangat jauh."},
{who:"Mikayla",text:"(Kenapa hari ini beda? Kemarin aku bisa. Bagaimana kalau aku lupa di tengah? Bagaimana kalau semua orang lihat?)"},
{who:"narasi",text:"Ia teringat tiga kata di papan tulis sanggar: napas, dengar, selesai. Kata pertama memang napas, mungkin karena memang itu yang harus dilakukan paling dulu."},
{who:"narasi",text:"Selendang di tangannya terasa dingin. Lantai di bawah telapak kakinya nyata dan kokoh. Hal-hal kecil yang nyata itu membantu."},
{choice:{prompt:"Giliran kelompoknya tinggal satu tarian lagi.",options:[
{text:"Menarik tiga napas panjang dan merasakan lantai",arah:"sehat",effects:{mental:5,stres:-5,mood:3},response:[{who:"narasi",text:"Napas pertama masih gemetar, yang kedua lebih dalam, yang ketiga akhirnya sampai ke perut. Kupu-kupu itu tidak hilang, tetapi berhenti berteriak."},{who:"Mikayla",text:"(Gugup boleh ikut. Tapi dia duduk di belakang, aku yang nyetir.)"}]},
{text:"Mengulang seluruh tarian di kepala dengan panik",arah:"paksa",effects:{stres:4,fokus:-2},response:[{who:"narasi",text:"Menghafal dengan panik justru membuat bagian tengah terasa kabur. Rani menggenggam tangannya sebentar tanpa berkata apa-apa."},{who:"Rani",text:"Napas, Kayla. Kakimu hafal. Kepalamu saja yang lagi ramai."}]}
]}},
{who:"narasi",text:"Ketika lampu menyala untuk mereka, Mikayla melangkah masuk. Gugupnya ikut, tetapi duduk manis di belakang."}
]},
{id:"c35-duduk-menonton",judul:"Kursi di Pinggir Latihan",lokasi:"pemulihan",npc:"pelatih",fase:["sd"],waktu:["sore"],syarat:{cedera:true},menit:25,quest:{id:"kembali-bertahap",tahap:1,judul:"Kembali bertahap sesudah cedera",total:3},lines:[
{who:"narasi",text:"Selama cedera, tempat Mikayla di sanggar adalah kursi plastik di pinggir ruangan. Dari sana ia menonton teman-temannya berlatih tarian yang seharusnya ia tarikan juga, dan rasanya seperti menonton hujan dari balik jendela."},
{who:"Kak Lia",text:"Kamu boleh di sini, tapi tugasmu bukan bersedih. Kamu jadi mata Kakak hari ini. Perhatikan formasi bagian akhir, laporkan yang kamu lihat."},
{who:"Mikayla",text:"Aku pengin ikut, Kak. Kakiku sudah tidak sesakit kemarin. Sedikit saja tidak boleh?"},
{who:"Kak Lia",text:"Tidak boleh. Badan yang sedang sembuh tidak diajak tawar-menawar. Tugasmu sekarang sama pentingnya: melihat."},
{choice:{prompt:"Latihan berjalan dan kursi itu terasa sangat pinggir.",options:[
{text:"Mengamati formasi dan mencatat yang terlihat",arah:"sehat",effects:{mental:4,fokus:4,pelatih:3},response:[{who:"narasi",text:"Dari kursi itu Mikayla melihat hal yang tidak pernah ia lihat dari dalam tarian: barisan belakang selalu terlambat berbelok. Laporannya membuat Kak Lia mengangguk puas."},{who:"Kak Lia",text:"Mata penari itu juga dilatih, Kayla. Hari ini matamu naik kelas."}]},
{text:"Menunduk dan menolak menonton karena sedih",arah:"abaikan",effects:{mood:-4,mental:-2},response:[{who:"narasi",text:"Sedih itu wajar, dan Kak Lia tidak memarahinya. Tetapi sore itu terasa jauh lebih panjang dengan kepala menunduk."},{who:"Kak Lia",text:"Besok coba lihat lagi ya. Sedih boleh, tapi jangan tinggal sendirian di dalamnya."}]}
]}},
{who:"narasi",text:"Kursi plastik itu tetap bukan panggung. Tetapi hari itu Mikayla tahu ia masih bagian dari kelompok, meski kakinya sedang istirahat."}
]},
{id:"c36-buku-catatan",judul:"Buku Catatan Pemulihan",lokasi:"pemulihan",npc:"chevyta",fase:["sd"],waktu:["pagi","malam"],syarat:{cedera:true},menit:15,item:{id:"buku-pemulihan",nama:"Buku catatan pemulihan"},lines:[
{who:"narasi",text:"Chevyta membelikan buku catatan kecil bersampul kuning untuk masa pemulihan Mikayla. Isinya bukan nilai atau target, melainkan catatan sederhana: tidur jam berapa, badan terasa bagaimana, dan satu hal baik hari itu."},
{who:"Chevyta",text:"Bukan untuk menilai kamu. Supaya kita bisa lihat kemajuannya, karena sembuh itu pelan dan gampang terasa seperti tidak bergerak."},
{who:"Mikayla",text:"Hal baik hari ini apa ya, Bu? Aku kan cuma di rumah, tidak latihan, tidak ke mana-mana."},
{who:"Chevyta",text:"Kamu makan lahap, kamu ketawa pas nonton kartun, dan kamu tidak memaksa kakimu. Itu tiga hal baik, Kayla."},
{choice:{prompt:"Buku kuning itu terbuka di halaman hari ini.",options:[
{text:"Menulis dengan jujur, termasuk rasa bosannya",arah:"sehat",effects:{mental:4,ibu:3,mood:2},response:[{who:"narasi",text:"Tulisannya pendek dan jujur: bosan, tapi badan lebih enak dari kemarin. Melihat halaman-halaman sebelumnya, Mikayla sadar garisnya memang bergerak naik."},{who:"Mikayla",text:"Ternyata aku membaik ya, Bu. Pelan, tapi membaik."}]},
{text:"Menulis 'baik-baik saja' supaya cepat selesai",arah:"abaikan",effects:{mental:-2},response:[{who:"Chevyta",text:"Buku itu tidak akan marah kalau kamu jujur. Ibu juga tidak. Tulis yang sebenarnya saja."},{who:"narasi",text:"Mikayla mencoret tulisan itu dan menggantinya dengan kalimat yang lebih benar, meski lebih pendek."}]}
]}},
{who:"narasi",text:"Buku kuning itu tinggal di meja samping tempat tidur. Halaman-halamannya bertambah, dan begitu juga kesabaran Mikayla."}
]},
{id:"c37-teman-menjenguk",judul:"Rani dan Salsa Datang",lokasi:"pemulihan",npc:"rani",fase:["sd"],waktu:["sore"],syarat:{cedera:true},menit:30,lines:[
{who:"narasi",text:"Sore itu Rani dan Salsa datang menjenguk dengan membawa buah dan cerita sanggar yang ditumpuk seperti oleh-oleh. Mereka duduk melingkar, dan untuk pertama kalinya dalam beberapa hari, Mikayla tertawa sampai perutnya sakit."},
{who:"Salsa",text:"Kipas tua di sanggar bunyinya makin keras. Kami sepakat dia kangen kamu. Tek-tek-nya sekarang ada nada sedihnya."},
{who:"Rani",text:"Posisimu di formasi tidak ada yang berani ambil permanen. Kak Lia bilang itu tempat Mikayla, lagi dipinjam sebentar saja."},
{who:"Mikayla",text:"Aku kira kalian bakal lupa sama aku. Latihan jalan terus, aku di rumah terus."},
{choice:{prompt:"Buah-buahan itu sudah dikupas Ibu di piring.",options:[
{text:"Bertanya cerita latihan dan ikut tertawa",arah:"sehat",effects:{kelompok:5,mood:5,mental:3},response:[{who:"narasi",text:"Cerita mengalir: selotip lantai yang copot, musik yang salah putar, Kak Lia yang tetap tenang. Mikayla merasa ditarik kembali ke dalam lingkaran."},{who:"Rani",text:"Kamu sembuh yang benar ya. Kami tidak mau kamu balik setengah-setengah."}]},
{text:"Diam karena iri mendengar cerita latihan",arah:"abaikan",effects:{mood:-3,kelompok:-1},response:[{who:"narasi",text:"Iri itu manusiawi, dan teman-temannya merasakannya. Salsa mengganti topik ke kartun dan jajanan, tanpa membuat Mikayla merasa bersalah."},{who:"Salsa",text:"Tidak apa-apa kalau hari ini tidak mau dengar sanggar. Kami datang buat kamu, bukan buat laporan."}]}
]}},
{who:"narasi",text:"Ketika mereka pulang, rumah terasa lebih hangat. Sembuh ternyata juga butuh teman, bukan hanya istirahat."}
]},
{id:"c38-gerak-ringan",judul:"Gerak Ringan Sesuai Anjuran",lokasi:"pemulihan",npc:"chevyta",fase:["sd"],waktu:["pagi"],syarat:{cedera:true},menit:20,quest:{id:"kembali-bertahap",tahap:2,judul:"Kembali bertahap sesudah cedera",total:3},lines:[
{who:"narasi",text:"Tenaga kesehatan yang memeriksa Mikayla memberi anjuran gerak ringan yang boleh dilakukan di rumah, lengkap dengan batasnya. Chevyta menempelkan catatan anjuran itu di kulkas, di sebelah jadwal piket dan daftar belanja."},
{who:"Chevyta",text:"Kita ikuti catatannya persis ya. Tidak ditambah karena merasa kuat, tidak dikurangi karena malas. Badanmu yang menentukan, bukan semangatmu."},
{who:"Mikayla",text:"Gerakannya pelan banget, Bu. Kayak nenek-nenek senam pagi. Aku kan penari."},
{who:"Chevyta",text:"Penari yang sedang sembuh. Nenek-nenek senam pagi itu justru pintar, mereka tahu cara awet."},
{choice:{prompt:"Catatan anjuran itu menunggu di pintu kulkas.",options:[
{text:"Melakukan gerak ringan sesuai catatan, lalu berhenti",arah:"sehat",effects:{fisik:4,mental:3,ibu:2},response:[{who:"narasi",text:"Gerakan pelan itu ternyata terasa enak, seperti membuka jendela di ruangan yang pengap. Mikayla berhenti tepat di batasnya, meski merasa bisa lebih."},{who:"Chevyta",text:"Itu disiplin yang sesungguhnya, Kayla. Berhenti juga butuh tenaga."}]},
{text:"Menambah sendiri karena merasa sudah kuat",arah:"paksa",effects:{fisik:-4,stres:2},response:[{who:"narasi",text:"Sore harinya badan Mikayla protes dengan rasa tidak nyaman yang familiar. Ibu tidak memarahi, hanya menunjuk catatan di kulkas."},{who:"Mikayla",text:"Iya, Bu. Catatannya yang benar. Aku yang ngeyel."}]}
]}},
{who:"narasi",text:"Catatan di kulkas itu jadi pelatih sementara di rumah. Pelan, jelas, dan tidak bisa diajak tawar-menawar."}
]},
{id:"c39-hujan-pemulihan",judul:"Hujan dan Hari yang Lambat",lokasi:"pemulihan",fase:["sd"],waktu:["siang","sore"],cuaca:["hujan","gerimis"],syarat:{moodMaks:50},menit:25,lines:[
{who:"narasi",text:"Hujan membuat hari pemulihan terasa dua kali lebih lambat. Teman-temannya mungkin sedang latihan, sementara Mikayla menatap air yang mengalir di kaca jendela dan menghitung tetes yang balapan."},
{who:"Mikayla",text:"(Tetes yang kiri menang terus. Aku kapan menangnya? Kakiku masih harus istirahat, sanggar jalan terus tanpa aku.)"},
{who:"narasi",text:"Dari dapur terdengar bunyi Ibu memasak dan bau sup yang hangat. Radio kecil memutar lagu lama yang tidak Mikayla kenal, tetapi nadanya menenangkan."},
{who:"narasi",text:"Buku catatan kuningnya ada di meja. Pensil warna juga. Hari yang lambat ternyata punya banyak benda kecil yang menunggu dipakai."},
{choice:{prompt:"Hujan masih turun dan sore masih panjang.",options:[
{text:"Menggambar sanggar dari ingatan di buku kuning",arah:"sehat",effects:{mood:4,mental:4,fokus:2},response:[{who:"narasi",text:"Gambarnya tidak sempurna: cerminnya miring, kipasnya terlalu besar. Tetapi sanggar itu ada di halaman bukunya, dan Mikayla merasa lebih dekat."},{who:"Chevyta",text:"Bagus gambarnya. Kipasnya memang sebesar itu kalau lagi bunyi."}]},
{text:"Terus menatap jendela dan menghitung yang terlewat",arah:"abaikan",effects:{mood:-4},response:[{who:"narasi",text:"Menghitung yang terlewat tidak pernah membuat daftarnya lebih pendek. Ibu datang membawa sup hangat dan duduk di sebelahnya tanpa banyak bicara."},{who:"Chevyta",text:"Makan dulu. Hari yang berat lebih ringan kalau perutnya hangat."}]}
]}},
{who:"narasi",text:"Hujan reda menjelang magrib. Hari itu tidak jadi hari yang hebat, tetapi berhasil dilewati dengan baik."}
]},
{id:"c40-kembali-bertahap",judul:"Langkah Pertama Kembali",lokasi:"pemulihan",npc:"pelatih",fase:["sd"],waktu:["sore"],menit:25,quest:{id:"kembali-bertahap",tahap:3,judul:"Kembali bertahap sesudah cedera",total:3},lines:[
{who:"narasi",text:"Akhirnya tiba hari Mikayla boleh ikut latihan lagi, dengan syarat yang jelas: sebagian saja, tanpa lompatan, dan berhenti kalau badan memberi tanda. Lantai sanggar terasa seperti teman lama yang sudah lama tidak ditemui."},
{who:"Kak Lia",text:"Hari ini kamu ikut pemanasan dan bagian awal. Sesudah itu duduk, jadi mata Kakak lagi. Kita naik tangga satu-satu, bukan melompat."},
{who:"Mikayla",text:"Aku deg-degan, Kak. Bukan takut lupa, tapi takut kakiku protes lagi di tengah-tengah."},
{who:"Kak Lia",text:"Kalau dia protes, kita dengarkan. Itu bukan gagal, itu informasi. Penari yang awet adalah penari yang mendengar badannya."},
{choice:{prompt:"Musik pemanasan mulai dan barisan terbentuk.",options:[
{text:"Ikut sesuai batas lalu duduk dengan rela",arah:"sehat",effects:{fisik:4,mental:5,pelatih:3,motivasi:3},response:[{who:"narasi",text:"Bagian awal itu terasa seperti pulang. Ketika waktunya duduk, Mikayla duduk tanpa drama, dan teman-temannya bertepuk tangan kecil untuknya."},{who:"Rani",text:"Selamat datang kembali, Kayla. Kursimu kami simpan, tapi lantainya lebih kangen."}]},
{text:"Diam-diam ikut satu bagian tambahan",arah:"paksa",effects:{fisik:-4,pelatih:-3},response:[{who:"Kak Lia",text:"Kayla. Kakak lihat. Perjanjian kita jelas, dan itu buat kebaikanmu, bukan buat Kakak."},{who:"narasi",text:"Mikayla duduk dengan wajah panas. Ia tahu Kak Lia benar, dan justru karena itu rasanya tidak enak."}]}
]}},
{who:"narasi",text:"Tangga kembali itu memang satu-satu. Tetapi setiap anak tangga terasa kokoh, dan Mikayla tidak lagi terburu-buru."}
]},
{id:"c41-janji-berhenti",judul:"Janji pada Badan Sendiri",lokasi:"pemulihan",npc:"chevyta",fase:["semua"],waktu:["malam"],menit:10,janji:{id:"janji-dengar-badan",teks:"Berhenti dan bilang pada Kak Lia atau Ibu kalau badan memberi tanda lelah",hariLagi:1},lines:[
{who:"narasi",text:"Malam sebelum kembali latihan penuh, Mikayla duduk bersama Ibu di tepi tempat tidur. Buku kuning pemulihannya hampir penuh, bukti perjalanan panjang yang dulu terasa tidak akan selesai."},
{who:"Chevyta",text:"Ibu cuma minta satu janji. Kalau badanmu memberi tanda, kamu berhenti dan bilang. Ke Kak Lia, ke Ibu, ke siapa pun yang dekat."},
{who:"Mikayla",text:"Dulu aku diam saja karena takut ketinggalan. Ternyata diam malah bikin aku ketinggalan lebih lama."},
{who:"Chevyta",text:"Kamu sudah belajar pelajaran yang mahal, Kayla. Sekarang tugasnya jangan sampai harus belajar dua kali."},
{choice:{prompt:"Buku kuning itu terbuka di halaman terakhir.",options:[
{text:"Menulis janjinya di halaman terakhir buku",arah:"sehat",effects:{mental:5,ibu:4,fisik:2},response:[{who:"narasi",text:"Tulisannya besar-besar: berhenti itu bukan kalah. Mikayla menggarisbawahinya dua kali, seperti simpul kancing yang diajarkan Kak Lia."},{who:"Chevyta",text:"Ibu bangga. Bukan karena kamu sembuh cepat, tapi karena kamu sembuh dengan benar."}]},
{text:"Berjanji di mulut saja sambil mengantuk",arah:"abaikan",effects:{ibu:1,mental:1},response:[{who:"Chevyta",text:"Janji sambil mengantuk itu gampang menguap. Besok pagi kita tulis sama-sama ya."},{who:"narasi",text:"Mikayla mengangguk dengan mata separuh tertutup. Ibu menyelimutinya dan mematikan lampu."}]}
]}},
{who:"narasi",text:"Buku kuning itu disimpan di laci, tidak dibuang. Beberapa pelajaran memang layak disimpan seumur hidup."}
]},
{id:"c42-angin-ancol",judul:"Angin Laut dan Selendang",lokasi:"ancol",npc:"pelatih",fase:["semua"],waktu:["siang","sore"],menit:15,quest:{id:"panggung-ancol",tahap:1,judul:"Tampil di Ancol",total:3},lines:[
{who:"narasi",text:"Ancol menyambut mereka dengan angin laut yang tidak kenal sopan santun. Selendang anak-anak berkibar ke segala arah, sanggul diuji ketahanannya, dan bau garam bercampur dengan bau jagung dari pedagang di kejauhan."},
{who:"Kak Lia",text:"Panggung terbuka itu beda, anak-anak. Angin adalah penari tambahan yang tidak diundang. Pegang selendang lebih dekat, langkah lebih mantap."},
{who:"Mikayla",text:"Selendangku pengin terbang sendiri, Kak. Dia kira dia layang-layang, bukan properti tari."},
{who:"Kak Lia",text:"Biarkan dia berkibar sedikit, itu justru bagus dilihat. Yang penting tanganmu yang memimpin, bukan anginnya."},
{choice:{prompt:"Angin bertiup lagi dari arah laut.",options:[
{text:"Berlatih memegang selendang melawan angin",arah:"sehat",effects:{fokus:4,mental:3,pelatih:2},response:[{who:"narasi",text:"Dengan pegangan yang lebih dekat dan pergelangan yang rileks, selendang itu berhenti melawan dan mulai menari bersama angin."},{who:"Mikayla",text:"Oh, ternyata angin bisa diajak kerja sama. Asal tidak dilawan habis-habisan."}]},
{text:"Menggenggam selendang erat-erat sampai kaku",arah:"paksa",effects:{stres:3,fokus:-2},response:[{who:"narasi",text:"Gerakannya jadi kaku seperti robot yang takut kehilangan kain. Kak Lia memintanya mengendurkan jari dan bernapas."},{who:"Kak Lia",text:"Kuat itu bukan kaku, Kayla. Pohon yang kaku justru patah kena angin."}]}
]}},
{who:"narasi",text:"Di kejauhan laut berkilau. Mikayla merasa panggung hari ini lebih besar dari gedung mana pun, karena langitnya ikut jadi atap."}
]},
{id:"c43-panggung-iicf",judul:"Panggung Festival di Ancol",lokasi:"ancol",npc:"rani",fase:["semua"],waktu:["sore"],menit:20,quest:{id:"panggung-ancol",tahap:2,judul:"Tampil di Ancol",total:3},sekali:true,lines:[
{who:"narasi",text:"Festival IICF di Ancol ramai oleh rombongan tari dari banyak tempat. Kostum-kostum berbeda warna dan bentuk berbaur di area tunggu, dan bahasa obrolan terdengar bermacam-macam seperti pasar yang gembira."},
{who:"Rani",text:"Lihat itu, hiasan kepalanya tinggi banget. Terus yang sebelah sana kostumnya kayak burung. Kita ini kecil banget ya, Kayla."},
{who:"Mikayla",text:"Kecil, tapi kita bawa Betawi. Mereka bawa rumah mereka, kita bawa rumah kita. Adil kan?"},
{who:"Rani",text:"Kamu kalau ngomong suka kayak orang dewasa. Tapi iya, aku jadi tidak minder. Rumah kita juga bagus."},
{choice:{prompt:"Rombongan lain lewat sambil tersenyum pada mereka.",options:[
{text:"Membalas senyum dan mengagumi kostum mereka",arah:"sehat",effects:{mental:4,mood:4,kelompok:2},response:[{who:"narasi",text:"Senyum dibalas senyum, dan seorang penari dari rombongan lain mengacungkan jempol. Festival ternyata bukan tempat saling mengalahkan, melainkan saling memperlihatkan rumah."},{who:"Mikayla",text:"Nanti pas kita tampil, aku mau nari kayak lagi ngenalin Jakarta ke teman baru."}]},
{text:"Menunduk karena merasa kalah meriah",arah:"abaikan",effects:{mood:-3,mental:-2},response:[{who:"Rani",text:"Hei, kepala naik. Selendang kita juga cerah, senyum kita juga mahal. Jangan disembunyikan."},{who:"narasi",text:"Mikayla mengangkat kepala perlahan. Keramaian itu tetap besar, tetapi ia punya tempat di dalamnya."}]}
]}},
{who:"narasi",text:"Ketika nama rombongan mereka dipanggil, angin laut sedang bersahabat. Mikayla melangkah ke panggung membawa rumahnya."}
]},
{id:"c44-tarian-lain",judul:"Menonton Tarian dari Jauh",lokasi:"ancol",npc:"salsa",fase:["semua"],waktu:["sore","malam"],menit:25,lines:[
{who:"narasi",text:"Sesudah tampil, mereka boleh menonton rombongan lain dari kursi penonton. Ada tarian yang gerakannya cepat seperti kilat, ada yang lambat dan anggun seperti air mengalir. Salsa tidak berhenti berkomentar dengan suara berbisik."},
{who:"Salsa",text:"Yang itu tangannya bisa muter kayak gitu bagaimana caranya? Terus yang tadi, matanya ikut nari. Aku mau belajar semuanya."},
{who:"Mikayla",text:"Satu-satu, Sa. Kalau semua dipelajari sekarang, besok kita lupa tarian sendiri. Tapi iya, dunia ini luas banget ya."},
{who:"Salsa",text:"Di sanggar rasanya tari itu ya yang kita latih. Di sini ternyata tari itu ratusan macam, semuanya bagus."},
{choice:{prompt:"Rombongan berikutnya mulai dengan musik yang asing.",options:[
{text:"Menonton dengan perhatian dan mencatat yang dikagumi",arah:"sehat",effects:{motivasi:5,fokus:3,mental:2},response:[{who:"narasi",text:"Mikayla mencatat di kepala: ketepatan, kesabaran, keberanian tersenyum. Bukan gerakannya yang ia bawa pulang, melainkan semangat di baliknya."},{who:"Mikayla",text:"Mereka latihan bertahun-tahun juga pasti. Sama kayak kita, cuma rumahnya beda."}]},
{text:"Mengobrol terus sampai melewatkan tariannya",arah:"abaikan",effects:{fokus:-3},response:[{who:"narasi",text:"Ketika tepuk tangan meledak, Mikayla ikut bertepuk tanpa tahu apa yang baru saja terjadi. Rasanya seperti melewatkan halaman penting."},{who:"Salsa",text:"Kamu kelewatan bagian terbaiknya. Yang berikutnya diam ya, kita tonton benar-benar."}]}
]}},
{who:"narasi",text:"Langit Ancol berubah jingga. Mikayla pulang dengan kepala penuh tarian orang lain dan hati yang makin sayang pada tariannya sendiri."}
]},
{id:"c45-pasir-sandal",judul:"Pasir di Mana-mana",lokasi:"ancol",npc:"chevyta",fase:["semua"],waktu:["sore"],menit:10,lines:[
{who:"narasi",text:"Pasir Ancol ternyata punya kemampuan berpindah tempat yang luar biasa. Ia ada di sandal Mikayla, di saku tasnya, bahkan sebutir dua butir di lipatan selendang yang sudah dilipat rapi."},
{who:"Mikayla",text:"Bu, aku tidak main pasir sama sekali, tapi pasirnya ikut pulang. Ini pasir atau penumpang gelap?"},
{who:"Chevyta",text:"Namanya juga pantai, Kayla. Pasir itu oleh-oleh yang tidak perlu dibeli. Kibaskan dulu sebelum masuk tas semua."},
{who:"narasi",text:"Mereka berdiri di tempat yang teduh, mengibaskan kain dan menepuk-nepuk tas. Angin laut membantu, meski juga membawa pasir baru sebagai gantinya."},
{choice:{prompt:"Selendang itu masih menyimpan sedikit pasir.",options:[
{text:"Membersihkannya sabar sebelum dilipat kembali",arah:"sehat",effects:{fokus:2,ibu:2,mood:2},response:[{who:"narasi",text:"Selendang itu akhirnya bersih dan dilipat longgar seperti ajaran Rani dulu. Mikayla tersenyum mengingat simpul kecil yang pernah membuatnya kesal."},{who:"Chevyta",text:"Kamu sekarang merawat kainmu sendiri. Ibu lihat bedanya, Kayla."}]},
{text:"Menjejalkan semuanya ke tas karena lelah",arah:"abaikan",effects:{fokus:-2,stres:1},response:[{who:"Chevyta",text:"Besok pasirnya pindah ke kasur, terus kamu yang mengeluh. Dua menit saja, Ibu bantu."},{who:"narasi",text:"Dengan bantuan Ibu, tas itu beres juga. Lelah memang musuh kerapian yang paling sabar."}]}
]}},
{who:"narasi",text:"Sebutir pasir tetap ikut pulang di saku tas. Mikayla membiarkannya, sebagai bukti hari itu sungguhan terjadi."}
]},
{id:"c46-foto-ancol",judul:"Foto di Depan Laut",lokasi:"ancol",npc:"chevyta",fase:["semua"],waktu:["sore"],menit:10,quest:{id:"panggung-ancol",tahap:3,judul:"Tampil di Ancol",total:3},item:{id:"foto-ancol",nama:"Foto di depan laut Ancol"},lines:[
{who:"narasi",text:"Sebelum pulang, Chevyta meminta Mikayla berdiri di tempat yang latarnya laut dan langit sore. Kostumnya masih dipakai sebagian, selendangnya sudah di tas, dan angin membuat rambutnya tidak bisa diajak rapi."},
{who:"Chevyta",text:"Berdiri di situ, Kayla. Bukan buat pamer, buat kita ingat. Hari ini kamu menari di festival besar, di tepi laut."},
{who:"Mikayla",text:"Rambutku berantakan, Bu. Terus aku capek, senyumku sudah habis dipakai di panggung."},
{who:"Chevyta",text:"Justru itu fotonya jujur. Penari sesudah bekerja, bukan patung di etalase. Senyum kecil saja cukup."},
{choice:{prompt:"Kamera Ibu sudah siap dan angin masih bertiup.",options:[
{text:"Tersenyum kecil dan membiarkan angin apa adanya",arah:"sehat",effects:{ibu:4,mood:4},response:[{who:"narasi",text:"Foto itu menangkap Mikayla yang lelah, berantakan, dan bahagia. Bertahun-tahun kemudian, foto jujur itu justru yang paling sering dilihat."},{who:"Chevyta",text:"Nah. Itu anak Ibu yang baru menari di Ancol. Bukan siapa-siapa lagi."}]},
{text:"Meminta foto diulang sampai rambut rapi",arah:"paksa",effects:{stres:2,mood:-1},response:[{who:"narasi",text:"Angin laut menang setiap kali. Pada percobaan kelima Mikayla tertawa menyerah, dan justru tawa itu yang tertangkap kamera."},{who:"Mikayla",text:"Oke, anginnya yang menang. Tapi fotonya malah lucu ya, Bu."}]}
]}},
{who:"narasi",text:"Mereka berjalan ke tempat parkir sambil melihat foto itu sekali lagi. Laut di belakang Mikayla tampak seperti ikut tersenyum."}
]},
{id:"c47-pulang-senja",judul:"Senja Sesudah Festival",lokasi:"ancol",npc:"pelatih",fase:["semua"],waktu:["malam"],menit:15,lines:[
{who:"narasi",text:"Rombongan sanggar berkumpul sebelum pulang, menghitung anak dan tas seperti gembala yang teliti. Langit Ancol sudah ungu, dan lampu-lampu festival mulai menyala satu-satu di belakang mereka."},
{who:"Kak Lia",text:"Kalian menari dengan baik hari ini. Bukan karena sempurna, tapi karena kalian saling menjaga dari awal sampai akhir."},
{who:"Mikayla",text:"Kak, tadi anginnya kencang pas bagian tengah. Aku kira selendangku bakal kabur beneran."},
{who:"Kak Lia",text:"Tapi tanganmu yang memimpin, seperti yang kita latih. Kakak lihat dari pinggir. Kamu sudah jauh, Kayla."},
{choice:{prompt:"Bus rombongan sudah menunggu dengan pintu terbuka.",options:[
{text:"Membantu menghitung tas dan properti kelompok",arah:"sehat",effects:{pelatih:3,kelompok:3,mental:2},response:[{who:"narasi",text:"Mikayla menghitung bakul, kipas, dan tas kostum bersama Kak Lia. Tanggung jawab kecil itu terasa seperti kepercayaan yang sedang tumbuh."},{who:"Kak Lia",text:"Terima kasih. Kakak memang sedang memperhatikan siapa yang bisa diandalkan."}]},
{text:"Langsung naik dan memilih kursi paling nyaman",arah:"abaikan",effects:{stamina:2,kelompok:-1},response:[{who:"narasi",text:"Kursinya nyaman, tetapi dari jendela Mikayla melihat Kak Lia menghitung properti sendirian. Ia turun lagi untuk membantu sebentar."},{who:"Mikayla",text:"Sini Kak, aku bantu. Kursinya tidak akan kabur."}]}
]}},
{who:"narasi",text:"Bus bergerak meninggalkan Ancol. Mikayla tidak tahu kepercayaan apa yang menunggunya beberapa hari lagi, tetapi hatinya ringan."}
]},
{id:"c48-bila-gugup",judul:"Bila dan Pintu Sanggar",lokasi:"sanggar",npc:"bila",fase:["smp"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Bila, anggota baru Kelompok 3, berdiri di pintu sanggar sambil memeluk tasnya seperti perisai. Mikayla mengenal tatapan itu: tatapan anak yang ingin masuk tetapi takut semua orang akan menoleh."},
{who:"Mikayla",text:"Halo, Bila. Aku Mikayla, ketua kelompokmu. Dulu aku juga berdiri di pintu itu persis kayak kamu, bahkan sembunyi di belakang ibuku."},
{who:"Bila",text:"Kakak? Masa sih. Kakak kan sudah asisten pelatih. Aku kira Kakak dari dulu berani."},
{who:"Mikayla",text:"Berani itu dilatih, bukan bawaan lahir. Ayo masuk bareng aku, kita duduk di pinggir dulu. Tidak ada yang langsung disuruh nari sendirian."},
{choice:{prompt:"Bila masih ragu di ambang pintu sanggar.",options:[
{text:"Menemaninya duduk dan mengenalkan ruangan pelan-pelan",arah:"sehat",effects:{kelompok:5,mental:3,mood:3},response:[{who:"narasi",text:"Mikayla menunjukkan rak sandal, cermin besar, dan kipas tua yang berbunyi. Sanggar yang tadinya menakutkan berubah jadi tempat yang punya cerita lucu."},{who:"Bila",text:"Kipasnya beneran bunyi tek-tek. Oke, tempat ini tidak seseram bayanganku."}]},
{text:"Menyuruhnya cepat masuk karena latihan mulai",arah:"paksa",effects:{kelompok:-3,stres:2},response:[{who:"narasi",text:"Bila masuk dengan kepala menunduk dan bahu tegang. Mikayla langsung menyesal, teringat betapa sabarnya Kak Lia dulu padanya."},{who:"Mikayla",text:"Maaf ya, Bila. Kita pelan-pelan saja. Latihannya tidak akan lari."}]}
]}},
{who:"narasi",text:"Sore itu Bila ikut pemanasan sampai selesai. Kecil bagi orang lain, besar bagi anak yang tadi takut pada pintu."}
]},
{id:"c49-tia-cepat",judul:"Tia yang Selalu Mendahului Musik",lokasi:"sanggar",npc:"tia",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Tia adalah anggota Kelompok 3 yang paling bersemangat, dan semangatnya sering tiba setengah ketukan lebih awal dari musik. Gerakannya bagus, hanya saja musik seperti selalu mengejarnya dari belakang."},
{who:"Tia",text:"Kak Mikayla, aku sudah hafal semua gerakannya. Kenapa Kakak bilang aku kecepatan terus? Kan bagus kalau semangat."},
{who:"Mikayla",text:"Semangat itu bagus, Tia. Tapi menari itu kayak ngobrol sama musik. Kalau kamu motong terus, musiknya tidak sempat ngomong."},
{who:"Tia",text:"Terus aku harus nunggu? Nunggu itu membosankan, Kak. Badanku pengin gerak terus."},
{choice:{prompt:"Musik latihan diputar lagi dari awal.",options:[
{text:"Mengajak Tia mendengar jeda musik bersama",arah:"sehat",effects:{kelompok:4,fokus:3},response:[{who:"narasi",text:"Mikayla menepuk ketukan besar dan meminta Tia merasakan jeda di antaranya. Pada pengulangan ketiga, Tia masuk tepat waktu dan matanya membelalak senang."},{who:"Tia",text:"Oh! Jedanya itu ternyata enak. Kayak napas sebelum lompat."}]},
{text:"Menyuruhnya mengulang sampai benar sendiri",arah:"abaikan",effects:{kelompok:-2,stres:2},response:[{who:"narasi",text:"Tia mengulang dengan semangat yang sama dan kecepatan yang sama. Tanpa petunjuk, pengulangan hanya membuat kebiasaan itu makin kuat."},{who:"Mikayla",text:"Oke, cara itu salah. Sini, kita dengarkan musiknya bareng dulu."}]}
]}},
{who:"narasi",text:"Mikayla teringat Salsa kecil yang dulu juga mendahului musik. Ternyata mengajar adalah cara lain untuk mengingat perjalanan sendiri."}
]},
{id:"c50-sekar-cermin",judul:"Sekar yang Menghindari Cermin",lokasi:"sanggar",npc:"sekar",fase:["smp"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Sekar selalu memilih posisi paling belakang, jauh dari cermin besar. Gerakannya sebenarnya rapi, tetapi setiap kali bayangannya terlihat, ia langsung menunduk seperti tertangkap basah."},
{who:"Mikayla",text:"Sekar, kamu tahu tidak, gerakan tanganmu itu yang paling halus di kelompok ini? Sayang kalau cerminnya tidak boleh lihat."},
{who:"Sekar",text:"Aku malu, Kak. Kalau lihat cermin, aku jadi mikir yang jelek-jelek. Terus gerakanku malah kaku."},
{who:"Mikayla",text:"Kak Lia dulu bilang, cermin itu bukan hakim. Dia cuma teman yang jujur. Kita coba sebentar saja, aku di sebelahmu."},
{choice:{prompt:"Cermin besar itu menunggu di dinding sanggar.",options:[
{text:"Berlatih berdua di depan cermin, fokus pada satu hal",arah:"sehat",effects:{kelompok:4,mental:3,mood:3},response:[{who:"narasi",text:"Mereka hanya memperhatikan lengkung selendang, bukan segalanya. Sekar perlahan mengangkat kepala dan melihat sendiri betapa halusnya tangannya."},{who:"Sekar",text:"Ternyata tidak seburuk itu ya, Kak. Cerminku di kepala yang lebih galak."}]},
{text:"Membiarkannya selalu di belakang supaya nyaman",arah:"abaikan",effects:{kelompok:1},response:[{who:"narasi",text:"Nyaman hari ini, tetapi Sekar tidak pernah tahu kemampuannya sendiri. Mikayla mencatat dalam hati untuk mencobanya lagi minggu depan."},{who:"Mikayla",text:"Tidak apa-apa hari ini. Tapi suatu hari cermin itu harus kenalan sama kamu."}]}
]}},
{who:"narasi",text:"Pulang latihan, Sekar melewati cermin dan melirik bayangannya sebentar. Kali ini ia tidak menunduk."}
]},
{id:"c51-daftar-kelompok",judul:"Daftar Nama Kelompok 3",lokasi:"sanggar",npc:"pelatih",fase:["smp"],waktu:["sore"],menit:20,quest:{id:"pimpin-kelompok",tahap:1,judul:"Memimpin Kelompok 3",total:3},lines:[
{who:"narasi",text:"Kak Lia menyerahkan daftar nama Kelompok 3 kepada Mikayla, lengkap dengan catatan kecil di samping setiap nama. Kertas itu ringan, tetapi tanggung jawabnya terasa sampai ke bahu."},
{who:"Kak Lia",text:"Ketua kelompok itu bukan yang paling jago menari, Kayla. Tapi yang tahu siapa yang sedang kesulitan dan siapa yang butuh didorong."},
{who:"Mikayla",text:"Aku takut salah, Kak. Mereka kan adik-adik, kalau aku ngajarin yang keliru bagaimana?"},
{who:"Kak Lia",text:"Kakak tetap pelatihnya, kamu asistennya. Bertanya itu bagian dari pekerjaanmu, bukan tanda kamu tidak mampu."},
{choice:{prompt:"Daftar nama itu ada di tangan Mikayla.",options:[
{text:"Membaca catatan setiap anak dengan sungguh-sungguh",arah:"sehat",effects:{fokus:4,pelatih:3,mental:3},response:[{who:"narasi",text:"Bila pemalu, Tia terburu-buru, Sekar teliti tetapi ragu. Nama-nama itu berubah jadi anak-anak sungguhan dengan kebutuhan yang berbeda."},{who:"Mikayla",text:"Oke, Kak. Aku tidak akan ngajarin mereka dengan cara yang sama semua."}]},
{text:"Melipat daftar itu dan mengandalkan ingatan",arah:"abaikan",effects:{fokus:-3},response:[{who:"Kak Lia",text:"Ingatan itu bagus, tapi catatan itu dibuat supaya tidak ada anak yang terlewat. Baca dulu, Kayla."},{who:"narasi",text:"Mikayla membuka lagi kertas itu dan membacanya pelan-pelan. Kak Lia menunggu tanpa terburu-buru."}]}
]}},
{who:"narasi",text:"Daftar itu masuk ke map khusus di tas Mikayla. Sejak hari itu, ia datang ke sanggar bukan hanya untuk dirinya sendiri."}
]},
{id:"c52-formasi-bila",judul:"Tanda Lantai untuk Bila",lokasi:"sanggar",npc:"bila",fase:["smp"],waktu:["sore"],menit:20,quest:{id:"pimpin-kelompok",tahap:2,judul:"Memimpin Kelompok 3",total:3},lines:[
{who:"narasi",text:"Formasi baru membuat Bila bingung setiap kali kelompok berbelok. Ia selalu berhenti setengah detik untuk mencari tempatnya, dan setengah detik itu terasa seperti setahun bagi anak yang pemalu."},
{who:"Bila",text:"Kak, aku selalu nyasar di belokan itu. Yang lain sudah sampai, aku masih mikir. Aku memperlambat kelompok ya?"},
{who:"Mikayla",text:"Tidak. Kamu cuma belum punya peta. Dulu aku juga nyasar sampai dikasih tanda selotip hijau di lantai panggung."},
{who:"Bila",text:"Boleh aku dikasih tanda juga? Tapi jangan yang mencolok, nanti aku malu."},
{choice:{prompt:"Selotip warna-warni ada di laci sanggar.",options:[
{text:"Memberi tanda kecil untuk semua anak, bukan Bila saja",arah:"sehat",effects:{kelompok:5,fokus:3,mood:2},response:[{who:"narasi",text:"Setiap anak dapat warna sendiri, jadi tidak ada yang merasa ditandai sebagai yang lemah. Formasi itu tiba-tiba terbaca seperti peta yang ramah."},{who:"Bila",text:"Aku biru. Sekarang kakiku tahu mau ke mana, Kak."}]},
{text:"Menyuruh Bila menghafal dengan mengulang sendirian",arah:"paksa",effects:{kelompok:-2,stres:3},response:[{who:"narasi",text:"Mengulang sendirian di depan teman-teman membuat Bila makin tegang. Mikayla menghentikannya dan mengambil selotip warna."},{who:"Mikayla",text:"Salahku. Kita pakai tanda, semua orang. Itu cara yang benar."}]}
]}},
{who:"narasi",text:"Belokan itu akhirnya dilewati Bila tanpa berhenti. Senyumnya hari itu adalah bayaran terbaik untuk seorang asisten pelatih."}
]},
{id:"c53-pemanasan-pimpin",judul:"Memimpin Pemanasan Pertama",lokasi:"sanggar",fase:["smp"],waktu:["sore"],menit:20,quest:{id:"pimpin-kelompok",tahap:3,judul:"Memimpin Kelompok 3",total:3},lines:[
{who:"narasi",text:"Sore itu Kak Lia meminta Mikayla memimpin pemanasan Kelompok 3 sendirian. Belasan pasang mata menatapnya, dan Mikayla sadar berdiri di depan itu berbeda sekali dengan berdiri di barisan."},
{who:"Mikayla",text:"Oke semuanya, kita mulai dari napas. Ingat tiga kata di papan itu? Napas, dengar, selesai. Kita pakai hari ini."},
{who:"Tia",text:"Kak Mikayla galak tidak kayak Kak Lia? Aku tanya dulu biar siap mental."},
{who:"Mikayla",text:"Aku tidak galak, tapi aku teliti. Yang pemanasannya asal-asalan, badannya sendiri yang akan protes. Ayo, bahu dulu."},
{choice:{prompt:"Belasan anak menunggu aba-aba berikutnya.",options:[
{text:"Memimpin dengan tenang dan memeriksa setiap barisan",arah:"sehat",effects:{kelompok:4,mental:4,fokus:3},response:[{who:"narasi",text:"Mikayla berjalan di antara barisan, membetulkan bahu yang tegang dan memuji yang sudah benar. Pemanasan itu selesai tanpa ada yang tertinggal."},{who:"Kak Lia",text:"Bagus. Kamu tidak meniru Kakak, kamu jadi dirimu sendiri. Itu yang Kakak mau."}]},
{text:"Terburu-buru karena gugup ditatap banyak anak",arah:"paksa",effects:{stres:3,kelompok:-1},response:[{who:"narasi",text:"Beberapa gerakan terlewat dan anak-anak saling melirik bingung. Mikayla berhenti, menarik napas, dan mengulang dari bagian yang hilang."},{who:"Mikayla",text:"Maaf, ketua kalian juga manusia. Kita ulangi yang tadi, pelan-pelan."}]}
]}},
{who:"narasi",text:"Sesudah latihan, Bila berkata pemanasan tadi enak. Mikayla menyimpan kalimat itu seperti medali yang tidak perlu dipamerkan."}
]},
{id:"c54-salah-paham-tia",judul:"Tia yang Tersinggung",lokasi:"sanggar",npc:"tia",fase:["smp"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Koreksi Mikayla sore itu keluar lebih tajam dari yang ia maksud. Tia langsung diam, semangatnya padam seperti lilin ditiup, dan sisa latihan ia menari tanpa senyum sama sekali."},
{who:"Mikayla",text:"(Aku tadi ngomongnya keras ya? Aku cuma capek habis ulangan. Tapi Tia tidak tahu itu, dan bukan salah dia.)"},
{who:"narasi",text:"Sesudah latihan Tia membereskan tasnya cepat-cepat, menghindari tatapan Mikayla. Pintu sanggar tinggal beberapa langkah lagi."},
{who:"Mikayla",text:"Tia, tunggu sebentar. Kakak mau ngomong, bukan soal tarian. Soal cara Kakak ngomong tadi."},
{choice:{prompt:"Tia berhenti di dekat rak sandal, masih menunduk.",options:[
{text:"Meminta maaf dengan jelas tanpa mencari alasan",arah:"sehat",effects:{kelompok:5,mental:4,mood:2},response:[{who:"Mikayla",text:"Maaf ya. Koreksinya benar, tapi caranya salah. Kamu tidak pantas dibentak cuma karena Kakak capek."},{who:"Tia",text:"Iya, Kak. Aku juga tadi ngeyel sih. Tapi makasih sudah bilang. Aku kira Kakak benci aku."}]},
{text:"Menganggapnya akan lupa sendiri besok",arah:"abaikan",effects:{kelompok:-3,mood:-2},response:[{who:"narasi",text:"Tia pulang dengan diam, dan Mikayla membawa rasa tidak enak itu sampai ke rumah. Besoknya ia tetap harus meminta maaf, hanya lebih canggung."},{who:"Mikayla",text:"Ternyata maaf itu makin ditunda makin berat. Dicatat."}]}
]}},
{who:"narasi",text:"Menjadi ketua ternyata bukan hanya soal gerakan yang benar. Kadang yang paling penting adalah berani bilang maaf lebih dulu."}
]},
{id:"c55-evaluasi-asisten",judul:"Catatan Kak Lia untuk Asistennya",lokasi:"sanggar",npc:"pelatih",fase:["smp"],waktu:["sore","malam"],menit:20,lines:[
{who:"narasi",text:"Sesudah anak-anak pulang, Kak Lia meminta Mikayla tinggal sebentar. Sanggar yang sepi terasa berbeda, hanya ada bunyi kipas tua dan dua gelas teh yang masih mengepul."},
{who:"Kak Lia",text:"Kakak mau kasih catatan. Kamu sabar sama yang pemalu, itu kekuatanmu. Tapi kamu masih sungkan menegur yang asal-asalan."},
{who:"Mikayla",text:"Aku takut mereka tidak suka sama aku, Kak. Kalau aku tegas, nanti mereka bilang aku sok."},
{who:"Kak Lia",text:"Tegas dan galak itu beda. Anak-anak justru tenang kalau batasnya jelas. Yang bikin mereka cemas itu ketua yang berubah-ubah."},
{choice:{prompt:"Teh itu masih hangat dan sanggar sudah sepi.",options:[
{text:"Mendengarkan dan mencatat hal yang perlu diperbaiki",arah:"sehat",effects:{pelatih:4,mental:4,fokus:3},response:[{who:"narasi",text:"Mikayla menulis tiga hal di buku catatannya, termasuk yang tidak enak didengar. Kak Lia tersenyum melihat kesungguhan itu."},{who:"Kak Lia",text:"Dulu kamu anak yang sembunyi di belakang ibumu. Sekarang kamu mencatat cara memimpin. Kakak bangga, Kayla."}]},
{text:"Membela diri untuk setiap catatan",arah:"konflik",effects:{pelatih:-2,stres:2},response:[{who:"Kak Lia",text:"Kakak tidak sedang memarahi, Kayla. Catatan itu hadiah. Kalau ditolak terus, hadiahnya tidak sampai."},{who:"narasi",text:"Mikayla terdiam, lalu membuka buku catatannya. Mendengarkan ternyata juga keterampilan yang harus dilatih."}]}
]}},
{who:"narasi",text:"Mereka mengunci sanggar bersama. Di perjalanan pulang, catatan Kak Lia terasa bukan beban, melainkan peta."}
]},
{id:"c56-ujian-latihan",judul:"Ulangan dan Jadwal Latihan",lokasi:"sanggar",npc:"sekar",fase:["smp"],waktu:["sore"],menit:15,janji:{id:"janji-jadwal-sekar",teks:"Membantu Sekar menyusun jadwal belajar dan latihan minggu ini",hariLagi:1},lines:[
{who:"narasi",text:"Sekar datang latihan dengan wajah lelah dan buku pelajaran yang menyembul dari tas. Minggu ulangan di sekolahnya bertabrakan dengan persiapan tampil, dan ia tampak seperti membawa dua tas berat sekaligus."},
{who:"Sekar",text:"Kak, aku takut nilai aku turun, tapi aku juga tidak mau ketinggalan latihan. Ibuku sudah mulai nanya-nanya."},
{who:"Mikayla",text:"Aku pernah di posisi itu, bahkan pernah vakum buat lulus SD. Sekolah dan tari itu bukan musuh, Sekar, asal jadwalnya jujur."},
{who:"Sekar",text:"Kakak pernah vakum? Terus balik lagi bisa? Aku kira kalau berhenti sebentar, selesai sudah."},
{choice:{prompt:"Buku pelajaran Sekar masih menyembul dari tasnya.",options:[
{text:"Menyusun jadwal mingguan yang masuk akal bersama",arah:"sehat",effects:{kelompok:4,mental:3,fokus:3},response:[{who:"narasi",text:"Mereka membagi sore: latihan dua kali, belajar di hari lain, dan satu sore kosong untuk bernapas. Wajah Sekar perlahan kehilangan tegangnya."},{who:"Sekar",text:"Ternyata muat ya, Kak, kalau ditulis. Di kepala rasanya kayak tidak muat sama sekali."}]},
{text:"Menyuruhnya memilih salah satu saja",arah:"abaikan",effects:{kelompok:-2,mood:-2},response:[{who:"narasi",text:"Sekar menunduk, dan Mikayla sadar jawabannya terlalu gampang untuk masalah yang nyata. Ia mengambil kertas dan mulai menggambar jadwal."},{who:"Mikayla",text:"Tidak, lupakan itu. Kita susun jadwalnya. Kamu tidak harus membuang salah satu."}]}
]}},
{who:"narasi",text:"Jadwal itu ditempel Sekar di buku latihannya. Mikayla teringat masa vakumnya dan bersyukur pernah diajari berhenti dengan benar."}
]},
{id:"c57-selendang-lupa",judul:"Selendang yang Ketinggalan",lokasi:"sanggar",npc:"bila",fase:["smp"],waktu:["sore"],menit:10,quest:{id:"selendang-rapi",tahap:2,judul:"Merawat selendang latihan",total:3},lines:[
{who:"narasi",text:"Bila datang latihan dengan tangan kosong dan wajah hampir menangis. Selendangnya ketinggalan di rumah, dan bagi anak pemalu, kesalahan kecil di depan kelompok terasa seperti pengumuman besar."},
{who:"Bila",text:"Kak, maaf. Aku sudah siapin semalam, tapi tasnya ketukar. Aku pulang saja ya, daripada ganggu latihan."},
{who:"Mikayla",text:"Tidak ada yang pulang gara-gara selendang. Sanggar punya cadangan, dan semua penari pernah lupa sesuatu. Aku pernah lupa jepit, Rani pernah lupa sandal."},
{who:"Bila",text:"Kak Rani lupa sandal? Terus dia latihan pakai apa? Eh, kita kan memang nyeker ya."},
{choice:{prompt:"Lemari cadangan sanggar ada di sudut ruangan.",options:[
{text:"Meminjamkan selendang cadangan dan menenangkan Bila",arah:"sehat",effects:{kelompok:4,mood:3},response:[{who:"narasi",text:"Selendang cadangan itu warnanya sedikit beda, tetapi tidak ada yang mempermasalahkan. Bila berlatih sampai selesai dengan senyum yang kembali."},{who:"Bila",text:"Besok aku cek tas dua kali, Kak. Kayak daftar tas tampil Kakak itu."}]},
{text:"Menegurnya di depan kelompok supaya kapok",arah:"konflik",effects:{kelompok:-4,mood:-2},response:[{who:"narasi",text:"Mata Bila langsung berkaca-kaca dan Mikayla menyesal seketika. Ia menarik Bila ke pinggir dan meminta maaf dengan suara pelan."},{who:"Mikayla",text:"Maaf, Bila. Menegur itu ada tempatnya, dan di depan semua orang bukan tempatnya."}]}
]}},
{who:"narasi",text:"Sejak itu daftar isi tas ditempel di dinding sanggar untuk semua anak. Ilmu dari Ibu Mikayla menyebar tanpa ia sadari."}
]},
{id:"c58-kostum-kelompok3",judul:"Kostum untuk Kelompok 3",lokasi:"ruang-ganti",npc:"pelatih",fase:["smp"],waktu:["sore"],menit:25,quest:{id:"selendang-rapi",tahap:3,judul:"Merawat selendang latihan",total:3},lines:[
{who:"narasi",text:"Kostum-kostum Kelompok 3 dikeluarkan dari lemari sanggar, sebagian adalah kostum yang dulu dipakai Mikayla dan teman-temannya. Label nama lama masih ada di beberapa kerah, seperti surat dari masa lalu."},
{who:"Mikayla",text:"Kak, ini label namaku. Kostum ini yang kancingnya pernah mau kabur itu. Sekarang dipakai Bila ya?"},
{who:"Kak Lia",text:"Kostum yang dirawat memang hidup lama, Kayla. Tugasmu hari ini memastikan semuanya layak: kancing, peniti, label baru."},
{who:"narasi",text:"Anak-anak Kelompok 3 mencoba kostum mereka dengan mata berbinar. Ruang ganti penuh bunyi kain dan seruan kagum yang ditahan-tahan."},
{choice:{prompt:"Setumpuk kostum menunggu diperiksa satu-satu.",options:[
{text:"Memeriksa kancing dan jahitan setiap kostum",arah:"sehat",effects:{kelompok:4,fokus:4,pelatih:2},response:[{who:"narasi",text:"Dua kancing longgar ketemu sebelum jadi masalah di panggung. Mikayla menjahitnya sendiri kali ini, simpul dua kali seperti ajaran Kak Lia."},{who:"Kak Lia",text:"Lihat itu. Ilmu ruang ganti memang menular ke generasi berikutnya."}]},
{text:"Membagikan kostum tanpa memeriksa",arah:"abaikan",effects:{stres:3,kelompok:-1},response:[{who:"narasi",text:"Baru dicoba, satu kancing sudah bergelantungan menyedihkan. Mikayla mengumpulkan lagi kostum-kostum itu dan mulai memeriksa dari awal."},{who:"Mikayla",text:"Oke, tidak ada jalan pintas. Semua diperiksa, termasuk yang kelihatan baik-baik saja."}]}
]}},
{who:"narasi",text:"Label-label baru dijahit di samping yang lama. Kostum-kostum itu kini membawa dua generasi nama di kerahnya."}
]},
{id:"c59-sanggul-sekar",judul:"Sanggul Sekar yang Miring",lokasi:"ruang-ganti",npc:"sekar",fase:["smp"],waktu:["pagi","siang"],menit:15,lines:[
{who:"narasi",text:"Di ruang ganti, sanggul Sekar condong ke kiri dengan cara yang sangat familiar. Mikayla hampir tertawa, teringat sanggulnya sendiri dulu dan tangan Ibu yang sabar membetulkannya."},
{who:"Sekar",text:"Kak, sanggulku miring terus. Rambutku licin, jepitnya melorot. Aku malu, yang lain sudah rapi semua."},
{who:"Mikayla",text:"Duduk yang tenang, kepala jangan ikut menari dulu. Itu kata ibuku persis, sekarang giliran aku yang bilang."},
{who:"Sekar",text:"Ibu Kakak yang dulu betulkan sanggul Kakak? Terus sekarang Kakak betulkan punyaku. Kayak estafet ya."},
{choice:{prompt:"Jepit cadangan sudah di tangan Mikayla.",options:[
{text:"Membetulkan sanggul Sekar dengan sabar",arah:"sehat",effects:{kelompok:4,mood:3,ibu:2},response:[{who:"narasi",text:"Tangan Mikayla bekerja pelan, tidak menarik, persis seperti yang dulu ia rasakan. Sanggul itu akhirnya tegak dan Sekar mengujinya dengan menoleh kiri-kanan."},{who:"Sekar",text:"Setia sanggulnya sekarang. Makasih, Kak. Nanti aku ajarin adik-adik juga."}]},
{text:"Menyuruh Sekar membetulkannya sendiri cepat-cepat",arah:"paksa",effects:{kelompok:-2,stres:2},response:[{who:"narasi",text:"Sekar makin panik dan jepitnya jatuh ke lantai. Mikayla mengambil jepit itu dan duduk di belakangnya."},{who:"Mikayla",text:"Maaf. Sini, aku bantu. Dulu aku juga tidak bisa sendiri."}]}
]}},
{who:"narasi",text:"Di cermin, Mikayla melihat dirinya berdiri di tempat Ibu dulu berdiri. Estafet itu ternyata sungguhan."}
]},
{id:"c60-gladi-lampu",judul:"Gladi di Bawah Lampu",lokasi:"panggung",npc:"tia",fase:["smp"],waktu:["sore","malam"],menit:20,lines:[
{who:"narasi",text:"Gladi bersih Kelompok 3 adalah pertama kalinya anak-anak itu merasakan lampu panggung penuh. Tia menyipitkan mata, Bila memegang selendangnya erat-erat, dan Sekar mencari tanda lantai dengan pandangan."},
{who:"Mikayla",text:"Dengar Kakak. Lampunya memang silau, itu normal. Pandangan sedikit di atas penonton, kaki percaya sama tanda lantai."},
{who:"Tia",text:"Kak, penontonnya hilang semua. Yang kelihatan cuma terang. Kita nari buat siapa ini?"},
{who:"Mikayla",text:"Buat orang-orang di balik terang itu. Mereka ada, Tia, dan mereka datang buat kalian. Senyumnya jangan disimpan."},
{choice:{prompt:"Musik gladi akan dimulai sebentar lagi.",options:[
{text:"Mengulang bagian awal sekali dengan tenang",arah:"sehat",effects:{kelompok:4,fokus:4,mental:2},response:[{who:"narasi",text:"Pengulangan singkat itu menenangkan semua orang. Ketika musik sungguhan berbunyi, kelompok kecil itu bergerak seperti sudah kenal panggungnya."},{who:"Bila",text:"Kak, ternyata aku bisa. Lampunya tidak semenakutkan tadi."}]},
{text:"Langsung gladi penuh tanpa penyesuaian",arah:"paksa",effects:{stres:3,kelompok:-1},response:[{who:"narasi",text:"Dua anak kehilangan tanda lantai dan formasinya goyah. Mikayla menghentikan musik dan mengulang dengan cara yang lebih sabar."},{who:"Mikayla",text:"Salah Kakak, terlalu buru-buru. Kita kenalan dulu sama panggungnya."}]}
]}},
{who:"narasi",text:"Dari sayap panggung, Mikayla menonton kelompoknya dengan jantung berdegup. Ternyata menonton anak-anak sendiri lebih menegangkan daripada tampil."}
]},
{id:"c61-bila-menangis",judul:"Air Mata di Belakang Panggung",lokasi:"belakang-panggung",npc:"bila",fase:["smp"],waktu:["sore","malam"],syarat:{moodMaks:55},menit:15,lines:[
{who:"narasi",text:"Sepuluh menit sebelum tampil, Mikayla menemukan Bila di belakang tumpukan properti, menangis tanpa suara supaya tidak merusak riasan. Selendangnya diremas-remas seperti pegangan terakhir."},
{who:"Bila",text:"Kak, aku takut lupa. Di kepala aku kosong semua. Kalau aku salah, kelompok kita jelek gara-gara aku."},
{who:"Mikayla",text:"Dengar ya. Kepala kosong itu tandanya badanmu yang pegang kendali. Kamu latihan berminggu-minggu, kakimu hafal."},
{who:"Bila",text:"Kakak pernah kayak gini? Takut sampai nangis di belakang panggung?"},
{choice:{prompt:"Musik kelompok lain hampir selesai di luar sana.",options:[
{text:"Menemani Bila menarik tiga napas panjang",arah:"sehat",effects:{kelompok:5,mental:4,mood:3},response:[{who:"narasi",text:"Napas pertama tersendat, yang kedua lebih dalam, yang ketiga akhirnya tenang. Mikayla membetulkan selendang Bila yang kusut diremas."},{who:"Mikayla",text:"Gugup boleh ikut, Bila, tapi dia duduk di belakang. Kamu yang nyetir. Itu mantra Kakak dari dulu."}]},
{text:"Menyuruhnya berhenti menangis karena waktu sempit",arah:"paksa",effects:{kelompok:-3,stres:3},response:[{who:"narasi",text:"Bila menahan tangisnya sampai bahunya bergetar. Mikayla langsung melunak dan duduk di sebelahnya di lantai."},{who:"Mikayla",text:"Maaf. Menangis sebentar tidak apa-apa. Kita napas bareng, waktunya cukup."}]}
]}},
{who:"narasi",text:"Bila tampil malam itu tanpa satu pun gerakan hilang. Di belakang panggung sesudahnya, ia mencari Mikayla lebih dulu sebelum siapa pun."}
]},
{id:"c62-sesudah-tampil",judul:"Membereskan Panggung Bersama",lokasi:"belakang-panggung",fase:["smp"],waktu:["malam"],menit:20,lines:[
{who:"narasi",text:"Pertunjukan selesai, penonton pulang, dan belakang panggung berubah jadi lautan tas, properti, dan anak-anak yang lelah tetapi gembira. Kelompok 3 baru saja tampil dengan baik, dan mata mereka masih berbinar."},
{who:"Mikayla",text:"Sebelum pulang, kita bereskan sama-sama. Properti dihitung, kostum dilipat longgar, sampah dibuang. Penari yang baik meninggalkan tempat lebih rapi dari saat datang."},
{who:"Tia",text:"Kak, kita tadi bagus kan? Aku tidak kecepatan sama sekali. Aku dengar jedanya, kayak yang Kakak ajarin."},
{who:"Sekar",text:"Aku lihat penonton, Kak. Tidak menunduk. Ada ibu-ibu yang senyum ke aku, terus aku senyum balik."},
{choice:{prompt:"Tas-tas dan properti menunggu dibereskan.",options:[
{text:"Memimpin beres-beres sambil memuji satu-satu",arah:"sehat",effects:{kelompok:5,mood:4,mental:3},response:[{who:"narasi",text:"Setiap anak mendengar satu hal spesifik yang ia lakukan dengan baik malam itu. Beres-beres yang biasanya membosankan berubah jadi perayaan kecil."},{who:"Bila",text:"Kak Mikayla, terima kasih ya. Aku tidak akan lupa malam ini."}]},
{text:"Membiarkan anak-anak pulang dan membereskan sendiri",arah:"abaikan",effects:{stamina:-4,kelompok:-1},response:[{who:"narasi",text:"Baru separuh jalan, Kak Lia datang dan memanggil anak-anak kembali dengan lembut. Tanggung jawab memang harus dibagi, bukan dipikul sendiri."},{who:"Kak Lia",text:"Ketua yang baik bukan yang mengerjakan semuanya, Kayla. Tapi yang membuat semua orang ikut bekerja."}]}
]}},
{who:"narasi",text:"Belakang panggung itu akhirnya rapi. Mikayla mematikan lampu terakhir dan merasa perjalanan panjangnya baru saja membuka bab yang baru."}
]}
];
