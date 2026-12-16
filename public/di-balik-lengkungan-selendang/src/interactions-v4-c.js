// Interaksi V4 paket C — sanggar dan Kak Lia, Kelompok 3 bersama Dina dan
// Citra, panggung, belakang panggung, stasiun, pasar malam, rumah Rani,
// Ancol, dan taman. Kak Lia pelatih fiktif; Chevyta Larasati ibu Mikayla.
// Dina dan Citra hanya tampil pada fase SMP, sesudah Kelompok 3 terbentuk.
window.INTERACTIONS_V4_C = [
{id:"v4c-01-papan-kosong",judul:"Papan yang Baru Dikosongkan",lokasi:"sanggar",npc:"pelatih",fase:["semua"],waktu:["sore"],menit:20,quest:{id:"v4c-papan-jadwal",tahap:1,judul:"Menyusun papan jadwal sanggar",total:3},lines:[
{who:"narasi",text:"Papan putih di sanggar sore itu bersih sampai bayangan jendela terlihat di permukaannya. Di meja bawahnya tergeletak kartu-kartu kertas berwarna, sebagian bertuliskan latihan, sebagian lagi masih kosong dan menunggu diputuskan."},
{who:"Kak Lia",text:"Kayla, bantu Kakak berpikir. Jadwal lama selalu penuh, tapi tidak pernah ada kotak untuk istirahat dan pulang. Padahal dua hal itu juga bagian dari latihan."},
{who:"Mikayla",text:"Berarti minum dan makan juga ditulis, Kak? Biar tidak dianggap sisa waktu kalau masih sempat?"},
{who:"Kak Lia",text:"Persis. Yang tidak ditulis sering hilang lebih dulu. Sekarang, menurutmu kartu apa yang harus dipasang sebelum yang lain?"},
{choice:{prompt:"Kartu-kartu berwarna itu tersebar di meja.",options:[
{text:"Memasang pemanasan, jeda minum, dan jam pulang lebih dulu",arah:"sehat",effects:{pelatih:3,fokus:3,fisik:2},response:[{who:"narasi",text:"Tiga kartu itu menjadi tiang papan. Latihan tari akhirnya mengisi ruang di antaranya, bukan menelan seluruh sore seperti biasanya."},{who:"Kak Lia",text:"Bagus. Jadwal yang baik tahu kapan harus berhenti, bukan cuma kapan mulai."}]},
{text:"Memenuhi papan dengan pengulangan gerakan",arah:"paksa",effects:{stres:3,pelatih:-1,fokus:1},response:[{who:"narasi",text:"Baru separuh papan terisi, Mikayla sendiri sudah lelah membacanya. Kak Lia tidak marah; ia hanya menunjuk ruang kosong yang nyaris tidak tersisa."},{who:"Mikayla",text:"Iya, Kak. Ini jadwal, bukan hukuman. Kita longgarkan lagi."}]},
{text:"Menyerahkan semua kartu kembali kepada Kak Lia",arah:"abaikan",effects:{pelatih:-2,fokus:-2},response:[{who:"Kak Lia",text:"Kakak bisa menyusunnya sendiri, tapi Kakak bertanya karena kamu yang menjalani latihannya. Coba satu kartu saja dulu."},{who:"narasi",text:"Mikayla mengambil kartu jeda minum dengan ragu, lalu memasangnya di tengah papan."}]}
]}},
{minigame:"jadwal",title:"Menyusun Papan Jadwal Sanggar",difficulty:1},
{who:"narasi",text:"Ketika anak-anak lain datang, papan itu belum selesai, tetapi sudah terasa lebih manusiawi. Ada ruang untuk bernapas di antara warna-warnanya."}
]},
{id:"v4c-02-rekaman-lama",judul:"Suara Latihan dari Perekam Kecil",lokasi:"sanggar",npc:"salsa",fase:["sd"],waktu:["sore"],menit:20,quest:{id:"v4c-arsip-bunyi",tahap:1,judul:"Merawat arsip bunyi sanggar",total:3},lines:[
{who:"narasi",text:"Salsa menemukan perekam kecil di laci meja Kak Lia, lengkap dengan label kertas yang hurufnya sudah memudar. Setelah izin diberikan, mereka menekan tombol putar dan mendengar hitungan latihan dari waktu yang jauh sebelum Mikayla bergabung."},
{who:"Salsa",text:"Dengar deh, yang menghitung bukan Kak Lia. Suaranya lebih tua. Terus ada anak ketawa di belakang, persis kayak kita kalau salah muter."},
{who:"Mikayla",text:"Berarti dari dulu juga ada yang salah muter. Aku kira penari zaman dulu langsung bisa semua."},
{who:"Salsa",text:"Labelnya cuma kebaca separuh. Kalau kita asal tulis ulang, nanti orang mengira ini tarian lain. Mending kita tanya Kak Lia dulu, atau dengarkan sampai habis?"},
{choice:{prompt:"Rekaman tua itu masih berputar pelan.",options:[
{text:"Mendengarkan sampai selesai lalu mencatat yang pasti saja",arah:"sehat",effects:{fokus:4,kelompok:2,motivasi:2},response:[{who:"narasi",text:"Di akhir rekaman terdengar tepuk tangan dan suara kursi digeser. Mereka menulis tanggal yang terbaca dan membiarkan bagian yang ragu tetap kosong."},{who:"Salsa",text:"Kosong itu lebih jujur daripada karangan ya. Nanti Kak Lia mungkin ingat."}]},
{text:"Menebak isi label supaya cepat beres",arah:"abaikan",effects:{fokus:-3,kelompok:-1},response:[{who:"narasi",text:"Tebakan mereka terdengar meyakinkan selama sepuluh detik, sampai musiknya berubah sama sekali. Salsa mencoret tulisan itu sebelum sempat ditempel."},{who:"Mikayla",text:"Untung belum ditempel. Arsip kok pakai ramalan."}]}
]}},
{minigame:"sahut-irama",title:"Menjawab Ketukan Rekaman Lama",difficulty:1},
{who:"narasi",text:"Perekam itu dikembalikan ke laci dengan label baru di samping label lama. Yang lama tidak dibuang, karena pudar pun ia masih bagian dari cerita."}
]},
{id:"v4c-03-kain-pudar",judul:"Warna yang Dimakan Matahari",lokasi:"sanggar",npc:"pelatih",fase:["semua"],waktu:["siang","sore"],menit:15,lines:[
{who:"narasi",text:"Sehelai kain latihan yang tergantung dekat jendela ternyata punya dua warna: sisi yang menghadap matahari pucat, sisi yang terlindung lipatan masih cerah. Mikayla membentangkannya seperti membuka halaman buku yang separuhnya terbakar cahaya."},
{who:"Kak Lia",text:"Itu sebabnya Kakak selalu bilang jangan jemur kain warna terang lama-lama. Matahari rajin sekali, dia tidak tahu kapan harus berhenti."},
{who:"Mikayla",text:"Masih bisa dipakai latihan, Kak? Sayang kalau dibuang. Kainnya masih lembut, cuma warnanya saja yang capek."},
{who:"Kak Lia",text:"Bisa. Untuk latihan tidak apa-apa. Yang penting kita pindahkan raknya, supaya kain berikutnya tidak ikut pudar diam-diam."},
{choice:{prompt:"Rak kain itu masih berdiri di jalur matahari sore.",options:[
{text:"Memindahkan rak bersama-sama ke dinding yang teduh",arah:"sehat",effects:{pelatih:3,fokus:2,mood:2},response:[{who:"narasi",text:"Rak itu bergeser sejengkal demi sejengkal agar kainnya tidak jatuh. Di tempat baru, warna-warna itu tampak lebih tenang dan tidak silau."},{who:"Kak Lia",text:"Nah. Merawat alat latihan juga pekerjaan penari, bukan pekerjaan orang lain."}]},
{text:"Menutup kain dengan koran seadanya",arah:"abaikan",effects:{fokus:-2,pelatih:-1},response:[{who:"narasi",text:"Koran itu melorot begitu kipas berputar. Mikayla menatapnya, lalu mengaku bahwa jalan pintasnya bahkan tidak bertahan satu menit."},{who:"Mikayla",text:"Oke, raknya saja yang pindah. Korannya tidak bisa dipercaya."}]}
]}},
{who:"narasi",text:"Kain yang pudar tetap dipakai sore itu. Di tangan Mikayla ia masih melengkung indah, seolah warna bukan satu-satunya hal yang membuat kain berarti."}
]},
{id:"v4c-04-mata-di-pintu",judul:"Mata Kecil di Celah Pintu",lokasi:"sanggar",npc:"rani",fase:["sd"],waktu:["sore"],menit:15,janji:{id:"v4c-janji-sapa-pintu",teks:"Menyapa anak yang mengintip latihan dan menemaninya bicara dengan Kak Lia",hariLagi:2},lines:[
{who:"narasi",text:"Di celah pintu sanggar ada sepasang mata yang cepat-cepat hilang setiap musik berhenti. Rani menyenggol lengan Mikayla dan menunjuk dengan dagu, berusaha tidak terlihat menunjuk."},
{who:"Rani",text:"Itu anak yang kemarin juga lewat. Dia lihat kita kayak lihat akuarium. Dulu kamu juga begitu kan, sebelum ikut tes?"},
{who:"Mikayla",text:"Iya. Aku dulu takut kalau masuk, semua orang langsung tahu aku tidak bisa apa-apa. Padahal memang itu gunanya sanggar."},
{who:"Rani",text:"Kita panggil saja? Tapi jangan teriak, nanti dia kabur kayak kucing ketahuan nyuri ikan."},
{choice:{prompt:"Celah pintu itu terbuka sedikit lagi.",options:[
{text:"Keluar pelan dan menawarkan duduk menonton di dalam",arah:"sehat",effects:{kelompok:3,mood:3,mental:2},response:[{who:"narasi",text:"Anak itu mundur selangkah, lalu mengangguk ketika Mikayla bilang menonton saja juga boleh. Ia duduk paling dekat pintu, siap kabur, tetapi tidak jadi kabur."},{who:"Mikayla",text:"Kalau mau tanya-tanya, nanti aku temani ke Kak Lia. Tidak harus hari ini."}]},
{text:"Membuka pintu lebar-lebar sambil berseru",arah:"konflik",effects:{kelompok:-2,mood:-2},response:[{who:"narasi",text:"Anak itu terlonjak dan berlari ke ujung gang. Rani menutup muka dengan selendang, antara kasihan dan ingin tertawa."},{who:"Rani",text:"Kayla, itu bukan menyambut tamu. Itu menyalakan alarm kebakaran."}]}
]}},
{who:"narasi",text:"Musik latihan berjalan lagi. Mikayla teringat dirinya yang dulu berdiri di luar, dan betapa besar arti satu pintu yang dibuka pelan-pelan."}
]},
{id:"v4c-05-jam-mati",judul:"Jam Dinding yang Berhenti",lokasi:"sanggar",npc:"salsa",fase:["semua"],waktu:["sore"],menit:10,lines:[
{who:"narasi",text:"Jam dinding sanggar berhenti di angka yang sama sejak Mikayla datang, tetapi baru ada yang sadar ketika Salsa bertanya kenapa latihan terasa panjang sekali. Jarum detiknya bergetar di tempat, seperti ingin jalan tetapi lupa caranya."},
{who:"Salsa",text:"Pantas aku merasa kita latihan selamanya. Ternyata jamnya yang menyerah duluan. Baterainya habis kali ya?"},
{who:"Mikayla",text:"Kalau jamnya mati, kita tidak tahu kapan jeda minum. Kak Lia pasti pakai jam tangan, tapi kita juga perlu lihat sendiri."},
{who:"Salsa",text:"Aku bisa ambil tangga kecil. Tapi kamu jangan naik sambil pakai selendang, nanti selendangnya ikut jadi hiasan dinding."},
{choice:{prompt:"Jam itu tergantung lebih tinggi dari jangkauan mereka.",options:[
{text:"Meminta Kak Lia menurunkan jam dan mengganti baterai",arah:"sehat",effects:{fisik:2,pelatih:2,fokus:2},response:[{who:"narasi",text:"Kak Lia menurunkan jam dengan hati-hati sementara mereka memegangi tangga. Baterai baru membuat jarum detik melompat lagi, kecil dan tegas."},{who:"Salsa",text:"Selamat datang kembali, waktu. Kami kangen jeda minum."}]},
{text:"Memanjat kursi yang bergoyang",arah:"paksa",effects:{fisik:-3,stres:3},response:[{who:"narasi",text:"Kursi itu berderit sebelum Mikayla sempat berdiri tegak. Salsa langsung memegangi sandarannya dan menyuruhnya turun saat itu juga."},{who:"Mikayla",text:"Iya, iya, turun. Jam mati tidak sepadan sama kaki keseleo."}]}
]}},
{who:"narasi",text:"Sore itu jeda minum datang tepat waktu. Ternyata waktu yang terlihat membuat latihan terasa lebih adil bagi semua orang."}
]},
{id:"v4c-06-karpet-digulung",judul:"Debu di Bawah Karpet",lokasi:"sanggar",fase:["semua"],waktu:["pagi","siang"],menit:25,lines:[
{who:"narasi",text:"Hari bersih-bersih sanggar dimulai dengan karpet besar yang digulung dari dua ujung. Di bawahnya ada debu halus, satu jepit rambut, dan potongan pita yang tidak ada yang mengaku punya."},
{who:"Kak Lia",text:"Pelan-pelan, jangan dikibaskan. Debunya nanti pindah ke hidung kita semua. Gulung ke dalam, lalu sapu dari sudut."},
{who:"Mikayla",text:"Ternyata lantai yang kita injak tiap hari menyimpan rahasia. Jepit ini mungkin sudah menunggu ditemukan berbulan-bulan."},
{who:"Rani",text:"Kalau jepit bisa ngomong, dia sudah hafal semua tarian. Dia dengar latihan dari bawah karpet."},
{choice:{prompt:"Sapu dan pengki menunggu di sudut ruangan.",options:[
{text:"Menyapu bergiliran dan membuka jendela lebar-lebar",arah:"sehat",effects:{kelompok:3,mood:2,fisik:1},response:[{who:"narasi",text:"Udara masuk membawa bau pohon dari luar. Pekerjaan yang dibagi rata selesai sebelum ada yang sempat mengeluh panjang."},{who:"Kak Lia",text:"Ruangan bersih, napas juga bersih. Latihan berikutnya akan terasa beda."}]},
{text:"Menyapu semuanya sendiri supaya cepat",arah:"paksa",effects:{stamina:-4,kelompok:-1},response:[{who:"narasi",text:"Mikayla selesai dengan lengan pegal dan bersin tiga kali. Rani menyodorkan air minum sambil menggeleng seperti ibu-ibu kecil."},{who:"Rani",text:"Cepat sih. Tapi kamu sekarang lebih capek dari karpetnya."}]}
]}},
{minigame:"bersih-sanggar",title:"Bersih-Bersih Sanggar Bersama",difficulty:1},
{who:"narasi",text:"Karpet dibentangkan lagi di lantai yang kesat. Jepit rambut tak bertuan itu masuk kotak barang hilang, menunggu pemiliknya sadar."}
]},
{id:"v4c-07-buku-kaki",judul:"Catatan Kaki Kiri dan Kanan",lokasi:"sanggar",npc:"salsa",fase:["sd"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Buku catatan Salsa penuh gambar telapak kaki kecil, sebagian diberi panah, sebagian lagi dicoret sampai kertasnya hampir sobek. Ia menunjuk satu halaman dengan wajah seperti detektif yang kehilangan tersangka."},
{who:"Salsa",text:"Di sini aku tulis kaki kanan dulu. Di halaman sebelah, kaki kiri dulu. Salah satu dari aku yang kemarin pasti berbohong."},
{who:"Mikayla",text:"Atau dua-duanya benar, tapi bagiannya beda. Yang satu sesudah putaran, yang satu sebelum. Coba lihat musiknya."},
{who:"Salsa",text:"Aku tidak tulis musiknya. Aku cuma tulis kakinya. Ternyata kaki tanpa musik itu kayak alamat tanpa nama jalan."},
{choice:{prompt:"Dua halaman itu terbuka berdampingan.",options:[
{text:"Mencocokkan catatan dengan bunyi musik bagian demi bagian",arah:"sehat",effects:{fokus:4,kelompok:2},response:[{who:"narasi",text:"Begitu musik diputar pelan, kedua catatan itu ternyata tidak bertengkar. Salsa menambahkan tanda bunyi di tiap halaman dengan pensil warna."},{who:"Salsa",text:"Mulai sekarang kakiku harus bawa alamat lengkap."}]},
{text:"Menghapus salah satu halaman",arah:"abaikan",effects:{fokus:-3,kelompok:-1},response:[{who:"narasi",text:"Penghapus sudah terangkat ketika Mikayla ragu. Menghapus memang membuat buku rapi, tetapi pertanyaannya tetap tinggal di kepala."},{who:"Mikayla",text:"Jangan dihapus dulu deh. Kita belum tahu mana yang salah."}]}
]}},
{who:"narasi",text:"Latihan sore itu Salsa hanya sekali tertukar kaki. Ia tersenyum pada bukunya seperti pada teman yang akhirnya bicara jelas."}
]},
{id:"v4c-08-gendang-kendor",judul:"Bunyi yang Turun Setengah",lokasi:"sanggar",npc:"pelatih",fase:["semua"],waktu:["sore"],menit:20,quest:{id:"v4c-arsip-bunyi",tahap:2,judul:"Merawat arsip bunyi sanggar",total:3},lines:[
{who:"narasi",text:"Bunyi gendang sore itu terdengar lebih rendah dari biasanya, empuk dan agak malas. Kak Lia mengetuk permukaannya sekali, mendengarkan, lalu mengangguk seperti dokter yang sudah tahu keluhan pasiennya."},
{who:"Kak Lia",text:"Kulitnya kendor karena udara lembap. Ini bukan rusak, cuma perlu dirawat orang yang memang bisa. Kita tidak utak-atik sendiri."},
{who:"Mikayla",text:"Berarti hari ini latihan pakai rekaman, Kak? Atau kita tetap pakai gendang yang bunyinya lagi ngantuk?"},
{who:"Kak Lia",text:"Kita pakai rekaman untuk tempo, dan gendangnya istirahat. Alat musik juga tidak boleh dipaksa, sama seperti penarinya."},
{choice:{prompt:"Gendang itu menunggu di sudut ruangan.",options:[
{text:"Menulis catatan perawatan dan menyimpannya jauh dari jendela",arah:"sehat",effects:{pelatih:3,fokus:3,mental:2},response:[{who:"narasi",text:"Catatan kecil ditempel di kotaknya: bunyi turun, jangan dipakai dulu. Mikayla menggesernya dari dinding yang lembap dengan dua tangan."},{who:"Kak Lia",text:"Bagus. Yang merawat alatnya, biasanya juga awet menarinya."}]},
{text:"Mengetuk lebih keras supaya bunyinya naik",arah:"paksa",effects:{pelatih:-2,stres:2},response:[{who:"narasi",text:"Bunyinya hanya jadi lebih keras, bukan lebih benar. Kak Lia menahan tangan Mikayla dengan lembut sebelum ketukan ketiga."},{who:"Kak Lia",text:"Keras itu bukan obat, Kayla. Untuk gendang, juga untuk badan."}]}
]}},
{minigame:"alat-musik",title:"Mendengarkan Bunyi Alat Musik",difficulty:2},
{who:"narasi",text:"Rekaman mengambil alih sore itu. Mikayla sesekali melirik gendang yang beristirahat, dan tidak merasa itu kekalahan."}
]},
{id:"v4c-09-pisang-rebus",judul:"Kotak Pisang dari Ibu",lokasi:"sanggar",npc:"chevyta",fase:["sd"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Chevyta datang menjemput lebih awal dengan kotak makan yang masih hangat. Di dalamnya pisang rebus tersusun rapi, jumlahnya jelas lebih banyak daripada yang bisa dihabiskan Mikayla sendirian."},
{who:"Chevyta",text:"Ibu rebus kebanyakan. Bagikan ke teman-temanmu kalau mereka mau, tapi tanya dulu. Tidak semua orang suka pisang rebus."},
{who:"Mikayla",text:"Rani pasti mau. Salsa biasanya bilang kenyang, terus ambil dua. Kak Lia juga boleh ditawari kan, Bu?"},
{who:"Chevyta",text:"Boleh. Makanan yang dibagi itu tidak jadi kurang, Kayla. Yang penting kamu juga makan, bukan cuma membagikan."},
{choice:{prompt:"Kotak hangat itu terbuka di teras sanggar.",options:[
{text:"Menawarkan berkeliling lalu duduk makan bersama",arah:"sehat",effects:{ibu:3,kelompok:3,mood:3},response:[{who:"narasi",text:"Salsa benar-benar mengambil dua setelah berkata kenyang. Mereka makan di teras sambil menunggu langit berubah warna, tanpa buru-buru."},{who:"Rani",text:"Pisang rebus ibumu manis banget. Bilang terima kasih ya, Kayla."}]},
{text:"Membagikan semuanya dan lupa bagian sendiri",arah:"abaikan",effects:{stamina:-3,ibu:-1,kelompok:2},response:[{who:"narasi",text:"Kotak itu kosong ketika perut Mikayla berbunyi. Chevyta tertawa kecil dan mengeluarkan satu pisang yang memang ia simpan terpisah."},{who:"Chevyta",text:"Ibu sudah duga. Baik ke orang lain boleh, lupa diri sendiri jangan."}]}
]}},
{who:"narasi",text:"Pulang sore itu Mikayla membawa kotak kosong yang ringan. Perutnya hangat, dan teras sanggar masih menyimpan bau pisang rebus."}
]},
{id:"v4c-10-kartu-warna",judul:"Kartu Ungu untuk Hari Libur",lokasi:"sanggar",npc:"pelatih",fase:["semua"],waktu:["sore"],menit:15,quest:{id:"v4c-papan-jadwal",tahap:2,judul:"Menyusun papan jadwal sanggar",total:3},lines:[
{who:"narasi",text:"Papan jadwal itu hampir selesai, tetapi semua kartunya berwarna cerah yang menuntut sesuatu: latihan, tampil, beres-beres. Mikayla memegang kartu ungu terakhir yang masih kosong dan belum tahu harus menulis apa."},
{who:"Kak Lia",text:"Satu warna belum dipakai. Menurutmu hari yang tidak ada latihannya perlu kartu juga, atau dibiarkan kosong saja?"},
{who:"Mikayla",text:"Kalau kosong, nanti ada yang merasa harus mengisinya. Aku dulu begitu, Kak. Hari kosong rasanya kayak salah."},
{who:"Kak Lia",text:"Kalau begitu tuliskan. Istirahat yang ditulis lebih sulit dicuri orang, termasuk dicuri diri sendiri."},
{choice:{prompt:"Kartu ungu itu menunggu tulisan.",options:[
{text:"Menulis hari libur dan memasangnya tanpa minta maaf",arah:"sehat",effects:{mental:4,pelatih:3,mood:2},response:[{who:"narasi",text:"Kartu ungu itu tampak paling tenang di antara warna lain. Mikayla memasangnya lurus, tidak miring, tidak disembunyikan di pojok."},{who:"Kak Lia",text:"Nah. Libur bukan hadiah karena sudah capek. Libur bagian dari rencananya."}]},
{text:"Menulis latihan tambahan bila sempat",arah:"paksa",effects:{stres:3,mental:-2},response:[{who:"narasi",text:"Tulisan itu belum kering, tetapi Mikayla sudah bisa membayangkan dirinya merasa bersalah setiap hari ungu datang. Ia mengambil kartu baru."},{who:"Mikayla",text:"Tidak jadi, Kak. Bila sempat itu ujungnya selalu harus."}]}
]}},
{who:"narasi",text:"Anak-anak yang membaca papan itu menunjuk kartu ungu lebih dulu. Ternyata semua orang butuh izin untuk beristirahat, bahkan yang tidak berani memintanya."}
]},
{id:"v4c-11-dina-kepagian",judul:"Dina Datang Sebelum Pintu Dibuka",lokasi:"sanggar",npc:"dina",fase:["smp"],waktu:["siang","sore"],menit:15,quest:{id:"v4c-buku-sapa",tahap:1,judul:"Buku sapa Kelompok 3",total:3},lines:[
{who:"narasi",text:"Dina sudah duduk di undakan sanggar ketika Mikayla tiba, tasnya dipeluk seperti bantal dan sepatunya masih rapi berpasangan. Ia datang setengah jam lebih awal, tetapi wajahnya justru seperti orang yang takut terlambat."},
{who:"Dina",text:"Kak Mikayla, maaf, aku kepagian ya? Aku takut salah jam. Di rumah aku lihat jadwalnya tiga kali, tetap saja tidak tenang."},
{who:"Mikayla",text:"Tidak perlu minta maaf karena datang awal, Din. Tapi menunggu sendirian sambil cemas juga tidak enak. Kita buat cara supaya kamu tidak menebak-nebak."},
{who:"Dina",text:"Aku sering begitu. Kalau ada yang belum jelas, kepalaku mengisinya dengan yang paling menakutkan."},
{choice:{prompt:"Pintu sanggar baru saja dibuka Mikayla.",options:[
{text:"Menulis jam datang yang nyaman di buku sapa kelompok",arah:"sehat",effects:{kelompok:4,mental:2,mood:2},response:[{who:"narasi",text:"Di halaman pertama buku kecil itu Mikayla menulis jam pintu dibuka, jam pemanasan, dan nomor yang boleh ditanya. Dina menyalinnya dengan tulisan sangat rapi."},{who:"Dina",text:"Kalau tertulis begini, kepalaku tidak bisa mengarang yang aneh-aneh."}]},
{text:"Bilang saja jangan cemas",arah:"abaikan",effects:{kelompok:-2,mental:-1},response:[{who:"narasi",text:"Dina mengangguk cepat, terlalu cepat. Mikayla tahu anggukan itu bukan berarti cemasnya hilang, hanya berarti ia tidak mau merepotkan."},{who:"Mikayla",text:"Eh, maksudku bukan begitu. Kita tuliskan jamnya saja ya, biar jelas."}]}
]}},
{who:"narasi",text:"Anggota lain datang satu-satu. Dina tidak lagi memeluk tasnya, dan buku sapa itu mendapat halaman pertamanya."}
]},
{id:"v4c-12-citra-menggambar",judul:"Gerakan yang Digambar Citra",lokasi:"sanggar",npc:"citra",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Citra tidak mencatat gerakan dengan kata-kata. Bukunya penuh orang-orangan kecil berselendang, panah melengkung, dan matahari mungil di sudut halaman untuk menandai bagian yang ia sukai."},
{who:"Citra",text:"Kalau ditulis tangan kanan naik, aku malah bingung kanan siapa. Kalau digambar, aku langsung lihat. Kakak tidak marah kan catatanku begini?"},
{who:"Mikayla",text:"Kenapa marah? Ini malah jelas. Yang ini kenapa orangnya punya tiga lengan, Cit?"},
{who:"Citra",text:"Itu lengan yang sama, Kak, tapi bergerak. Kayak foto yang buram. Aku belum tahu cara menggambar gerak yang cepat."},
{choice:{prompt:"Orang-orangan berselendang itu memenuhi halaman.",options:[
{text:"Meminta Citra menjelaskan gambarnya sambil memperagakan",arah:"sehat",effects:{kelompok:4,fokus:3},response:[{who:"narasi",text:"Citra berdiri dan menggerakkan lengannya mengikuti panah buatannya sendiri. Ternyata ia hafal lebih banyak daripada yang ia kira."},{who:"Citra",text:"Oh, aku bisa ternyata. Gambarnya yang mengingatkan badanku."}]},
{text:"Menyuruhnya mencatat seperti yang lain",arah:"konflik",effects:{kelompok:-3,mood:-2},response:[{who:"narasi",text:"Citra menutup bukunya pelan-pelan. Mikayla langsung menyesal melihat matahari mungil itu hilang di balik sampul."},{who:"Mikayla",text:"Maaf, Cit. Cara belajarmu tidak salah. Aku yang buru-buru menyamakan."}]}
]}},
{minigame:"koreografi-bebas",title:"Membaca Gerakan dari Gambar Citra",difficulty:1},
{who:"narasi",text:"Sore itu dua anggota lain ikut menggambar panah di catatan mereka. Buku Citra diam-diam jadi guru kecil di sanggar."}
]},
{id:"v4c-13-pertanyaan-dina",judul:"Pertanyaan yang Disimpan Tiga Hari",lokasi:"sanggar",npc:"dina",fase:["smp"],waktu:["sore"],menit:15,janji:{id:"v4c-janji-kotak-tanya",teks:"Menyiapkan kotak pertanyaan Kelompok 3 sebelum latihan berikutnya",hariLagi:3},lines:[
{who:"narasi",text:"Sesudah latihan, Dina menunggu sampai ruangan hampir kosong. Ia memegang ujung selendangnya dan bertanya dengan suara yang nyaris kalah oleh kipas angin."},
{who:"Dina",text:"Kak, sebenarnya dari tiga hari lalu aku mau tanya. Kalau aku salah di tengah tampil, aku harus berhenti atau lanjut? Aku takut pertanyaannya bodoh."},
{who:"Mikayla",text:"Itu pertanyaan yang bagus sekali, Din. Jawabannya lanjut, cari musiknya, masuk lagi di ketukan berikutnya. Penonton lebih ingat senyum daripada salah kecil."},
{who:"Dina",text:"Kenapa aku simpan tiga hari ya. Selama itu aku latihan sambil takut terus."},
{choice:{prompt:"Kipas angin masih berputar di ruangan yang sepi.",options:[
{text:"Mengusulkan kotak pertanyaan tanpa nama untuk kelompok",arah:"sehat",effects:{kelompok:4,mental:3},response:[{who:"narasi",text:"Mata Dina membesar. Kotak tanpa nama berarti pertanyaan bisa datang tanpa harus berani lebih dulu, dan keberanian bisa menyusul belakangan."},{who:"Dina",text:"Aku mau bantu menghias kotaknya, Kak. Yang warnanya tidak menakutkan."}]},
{text:"Menjawab seperlunya lalu buru-buru pulang",arah:"abaikan",effects:{kelompok:-2,mood:-1},response:[{who:"narasi",text:"Dina mengangguk dan pergi, tetapi Mikayla merasa ada pertanyaan lain yang ikut pulang bersamanya, belum sempat keluar."},{who:"Mikayla",text:"Besok aku tanya lagi. Satu jawaban belum tentu cukup."}]}
]}},
{who:"narasi",text:"Di perjalanan pulang Mikayla memikirkan kotak sepatu bekas di rumah. Kadang memimpin bukan soal menjawab, tapi membuat pertanyaan berani datang."}
]},
{id:"v4c-14-tempo-citra",judul:"Citra dan Tempo yang Sabar",lokasi:"sanggar",npc:"citra",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Citra selalu tertinggal setengah ketukan di bagian putaran, bukan karena tidak bisa, melainkan karena ia menikmati bunyi sebelumnya terlalu lama. Teman-temannya sudah berputar ketika ia baru bersiap."},
{who:"Citra",text:"Musiknya enak, Kak. Aku dengarkan dulu, baru ingat harus muter. Terus aku kejar-kejaran sama yang lain."},
{who:"Mikayla",text:"Berarti telingamu bagus, tinggal diajak kerja sama. Kita cari bunyi yang jadi tanda bersiap, bukan tanda mulai."},
{who:"Citra",text:"Kayak lampu kuning ya, Kak? Bukan jalan, tapi siap-siap jalan."},
{choice:{prompt:"Musik bagian putaran diputar lagi dari awal.",options:[
{text:"Menandai bunyi persiapan dan melatihnya pelan-pelan",arah:"sehat",effects:{kelompok:3,fokus:4},response:[{who:"narasi",text:"Pada pengulangan keempat, Citra berputar bersama yang lain tanpa kehilangan senyumnya. Ia menunjuk pengeras suara seperti menemukan teman lama."},{who:"Citra",text:"Itu bunyinya! Dia bilang siap, bukan bilang lari."}]},
{text:"Mempercepat musik supaya Citra terpaksa mengejar",arah:"paksa",effects:{kelompok:-2,stres:3,fisik:-1},response:[{who:"narasi",text:"Citra justru makin kacau dan berhenti di tengah, napasnya pendek. Mikayla mematikan musik dan meminta maaf dengan jujur."},{who:"Mikayla",text:"Cara itu salah, Cit. Kita kembali ke tempo pelan."}]}
]}},
{minigame:"sahut-irama",title:"Mencari Bunyi Tanda Bersiap",difficulty:2},
{who:"narasi",text:"Citra menggambar lampu kuning kecil di bukunya malam itu. Tempo, ternyata, bisa diajarkan tanpa membuat siapa pun merasa lambat."}
]},
{id:"v4c-15-giliran-memimpin",judul:"Giliran Memimpin Pemanasan",lokasi:"sanggar",npc:"bila",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Mikayla mengumumkan pemanasan hari ini dipimpin bergiliran, dan ruangan langsung ramai oleh suara anak-anak yang menunjuk temannya sendiri. Bila menunduk paling dalam, seolah lantai bisa menyembunyikannya."},
{who:"Bila",text:"Kak, kalau aku salah hitung di depan, semua orang ikut salah dong. Itu tanggung jawabnya besar banget."},
{who:"Mikayla",text:"Kalau salah hitung, kita tertawa, lalu ulangi. Pemanasan bukan ujian, Bil. Dan aku berdiri di sampingmu, bukan menonton dari jauh."},
{who:"Dina",text:"Aku juga takut, tapi kalau Bila berani, habis ini aku mau coba satu gerakan saja."},
{choice:{prompt:"Barisan pemanasan menunggu aba-aba pertama.",options:[
{text:"Memberi tiap anak satu gerakan kecil untuk dipimpin",arah:"sehat",effects:{kelompok:5,mental:2,mood:3},response:[{who:"narasi",text:"Satu gerakan ternyata cukup kecil untuk berani. Bila memimpin putaran bahu dengan suara yang makin lama makin jelas."},{who:"Bila",text:"Ternyata di depan tidak semenakutkan itu kalau tidak sendirian."}]},
{text:"Memimpin semuanya sendiri seperti biasa",arah:"abaikan",effects:{kelompok:-2,fokus:1},response:[{who:"narasi",text:"Pemanasan berjalan rapi dan cepat, tetapi tidak ada yang belajar hal baru. Mikayla mencatat dalam hati untuk tidak mengambil jalan mudah itu lagi."},{who:"Citra",text:"Besok giliran kami ya, Kak? Aku sudah siap gambar gerakannya."}]}
]}},
{minigame:"pemanasan",title:"Pemanasan Bergiliran Kelompok 3",difficulty:2},
{who:"narasi",text:"Sore itu Kelompok 3 terasa kurang seperti barisan dan lebih seperti lingkaran. Semua orang pernah berdiri di tengahnya, walau sebentar."}
]},
{id:"v4c-16-kotak-properti",judul:"Kotak yang Isinya Misteri",lokasi:"sanggar",npc:"citra",fase:["smp"],waktu:["siang","sore"],menit:25,quest:{id:"v4c-kotak-properti",tahap:1,judul:"Merapikan kotak properti Kelompok 3",total:3},lines:[
{who:"narasi",text:"Kotak properti Kelompok 3 hanya bisa ditutup kalau diduduki. Di dalamnya kipas, pita, selendang cadangan, dan benda-benda yang bahkan Kak Lia perlu berpikir dulu untuk mengingat gunanya."},
{who:"Citra",text:"Ini kipasnya ada tujuh, Kak, tapi yang bagus cuma lima. Yang dua lagi bunyinya kayak pintu tua kalau dibuka."},
{who:"Mikayla",text:"Jangan dibuang dulu. Kita pisahkan: siap pakai, perlu diperbaiki, dan tanya Kak Lia. Yang terakhir itu pasti paling banyak."},
{who:"Dina",text:"Aku suka kategori tanya Kak Lia. Rasanya aman, tidak harus memutuskan sendiri."},
{choice:{prompt:"Isi kotak itu tersebar di karpet seperti pasar kecil.",options:[
{text:"Menghitung dan memberi label tiap kelompok benda",arah:"sehat",effects:{kelompok:3,fokus:4},response:[{who:"narasi",text:"Label tulisan Dina rapi, gambar kecil Citra membantu yang malas membaca. Kotak itu akhirnya bisa ditutup tanpa diduduki siapa pun."},{who:"Citra",text:"Kotaknya sekarang punya peta. Tidak ada lagi harta karun hilang."}]},
{text:"Menjejalkan kembali semuanya",arah:"abaikan",effects:{fokus:-3,stres:2},response:[{who:"narasi",text:"Tutup kotak itu terangkat lagi begitu tangan dilepas, seperti menolak berbohong. Mereka bertiga menatapnya dan tertawa kalah."},{who:"Mikayla",text:"Oke, kotak ini lebih jujur dari kita. Kita rapikan beneran."}]}
]}},
{who:"narasi",text:"Di tutup kotak ditempel daftar isi. Lain kali ada yang bertanya kipasnya di mana, jawabannya tidak perlu berupa kepanikan."}
]},
{id:"v4c-17-jepit-cadangan",judul:"Jepit Cadangan untuk Semua",lokasi:"ruang-ganti",npc:"dina",fase:["smp"],waktu:["sore"],menit:10,lines:[
{who:"narasi",text:"Dina membawa sekantong jepit rambut hitam dan meletakkannya di meja ruang ganti dengan hati-hati, seperti menyerahkan dokumen penting. Jumlahnya cukup untuk tiga kelompok sekaligus."},
{who:"Dina",text:"Kemarin jepitku hilang satu dan aku panik sampai mau nangis. Jadi aku beli banyak. Buat semua, Kak, biar tidak ada yang panik kayak aku."},
{who:"Mikayla",text:"Ini pikiran yang baik banget, Din. Tapi kamu tidak harus menanggung semuanya sendiri. Kita jadikan ini kotak bersama, isinya diisi bergiliran."},
{who:"Dina",text:"Boleh. Aku cuma mau yang pertama saja. Rasanya enak bisa menolong sebelum ada yang butuh."},
{choice:{prompt:"Kantong jepit itu menunggu tempat tetapnya.",options:[
{text:"Membuat kotak cadangan bersama dengan daftar giliran",arah:"sehat",effects:{kelompok:4,mood:3},response:[{who:"narasi",text:"Kotak kecil itu diberi label jepit dan peniti cadangan. Nama Dina ditulis pertama, bukan sebagai beban, melainkan sebagai yang memulai."},{who:"Citra",text:"Giliranku bulan depan. Aku gambar jepitnya di daftar ya."}]},
{text:"Menyimpannya di tas Mikayla saja",arah:"abaikan",effects:{kelompok:-1,fokus:-1},response:[{who:"narasi",text:"Baru seminggu, Mikayla sendiri lupa jepit itu ada di kantong tas yang mana. Cadangan yang tidak ditemukan sama saja tidak ada."},{who:"Mikayla",text:"Kita taruh di meja saja. Yang bersama harus bisa ditemukan bersama."}]}
]}},
{who:"narasi",text:"Kotak kecil itu tidak pernah terlihat penting, sampai hari seseorang kehilangan jepit lima menit sebelum tampil. Lalu semua orang tahu nilainya."}
]},
{id:"v4c-18-urutan-citra",judul:"Citra Ingat Musiknya",lokasi:"sanggar",npc:"citra",fase:["smp"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Tanpa musik, Citra berdiri diam di tengah ruangan dan mengaku urutan gerakannya hilang semua. Begitu bunyi pertama terdengar, tangannya bergerak sendiri seperti ditarik benang yang tidak terlihat."},
{who:"Citra",text:"Aneh ya, Kak. Kalau disuruh sebutkan, aku tidak bisa. Kalau musiknya jalan, badanku ingat. Itu curang tidak?"},
{who:"Mikayla",text:"Bukan curang. Itu namanya ingatan badan. Penari memang menyimpan banyak hal bukan di kata-kata."},
{who:"Citra",text:"Tapi kalau musiknya berhenti di tengah tampil? Badanku ikut berhenti dong."},
{choice:{prompt:"Musik dimatikan sebentar untuk mencoba.",options:[
{text:"Melatih melanjutkan gerakan dengan hitungan sendiri",arah:"sehat",effects:{kelompok:3,fokus:4,mental:2},response:[{who:"narasi",text:"Citra menghitung lirih sambil bergerak, goyah di dua tempat, tetapi sampai di akhir. Ia menatap tangannya dengan bangga yang hati-hati."},{who:"Citra",text:"Ternyata musiknya juga ada di dalam kepalaku. Cuma lebih pelan."}]},
{text:"Menyuruhnya menghafal nama gerakan malam ini juga",arah:"paksa",effects:{stres:3,kelompok:-2},response:[{who:"narasi",text:"Wajah Citra langsung tegang seperti diberi ulangan mendadak. Mikayla menarik ucapannya sebelum tugas itu jadi beban sungguhan."},{who:"Mikayla",text:"Tidak malam ini. Kita bangun pelan-pelan dari yang sudah kamu bisa."}]}
]}},
{who:"narasi",text:"Latihan ditutup dengan musik penuh. Citra menari sampai selesai, dan kali ini ia tahu ia tidak hanya ditolong bunyi."}
]},
{id:"v4c-19-tempat-barisan",judul:"Dua Anak, Satu Tanda Lantai",lokasi:"sanggar",npc:"dina",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Dina dan Citra berhenti di tanda lantai yang sama, saling pandang, lalu sama-sama mundur seperti dua orang sopan di pintu sempit. Formasi bubar bukan karena bertengkar, melainkan karena terlalu sungkan."},
{who:"Dina",text:"Itu tempat Citra, Kak. Aku yang salah jalan. Mungkin. Atau kemarin memang aku di situ, aku tidak yakin."},
{who:"Citra",text:"Di gambarku aku di kiri. Tapi gambarnya aku buat sambil mengantuk, jadi kirinya bisa saja kanan."},
{who:"Mikayla",text:"Kita tidak cari siapa salah. Kita jalan lagi dari musik sebelumnya, pelan, dan lihat kaki kalian sebenarnya menuju ke mana."},
{choice:{prompt:"Tanda lantai itu masih kosong di antara mereka.",options:[
{text:"Mengulang peralihan formasi dengan tempo separuh",arah:"sehat",effects:{kelompok:4,fokus:3},response:[{who:"narasi",text:"Ternyata jalur mereka bersilangan di satu titik yang memang sempit. Mikayla menggeser tanda sejengkal dan masalah itu selesai tanpa air mata."},{who:"Dina",text:"Jadi bukan aku yang bodoh. Tandanya yang memang terlalu dekat."}]},
{text:"Menentukan tempat dengan cepat tanpa mencoba",arah:"konflik",effects:{kelompok:-3,stres:2},response:[{who:"narasi",text:"Keputusan cepat itu membuat Citra diam sepanjang sisa latihan. Mikayla menyadari adil yang terburu-buru tetap terasa tidak adil."},{who:"Mikayla",text:"Maaf ya. Besok kita coba jalurnya sama-sama, bukan aku putuskan sendiri."}]}
]}},
{minigame:"formasi",title:"Peralihan Formasi Dina dan Citra",difficulty:2},
{who:"narasi",text:"Tanda lantai yang digeser sejengkal itu mengajarkan Mikayla sesuatu: kadang yang perlu diperbaiki bukan anaknya, melainkan tandanya."}
]},
{id:"v4c-20-diamati-kak-lia",judul:"Kak Lia Duduk di Belakang",lokasi:"sanggar",npc:"pelatih",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Biasanya Kak Lia berdiri di depan. Sore ini ia duduk di kursi paling belakang dengan buku catatan tertutup, dan membiarkan Mikayla memimpin Kelompok 3 dari pemanasan sampai pendinginan."},
{who:"Mikayla",text:"Kak, Kakak benar-benar tidak mau ikut campur? Kalau aku salah ngomong bagaimana?"},
{who:"Kak Lia",text:"Kalau berbahaya, Kakak bicara. Kalau cuma tidak sempurna, itu bagianmu belajar. Asisten pelatih juga perlu ruang, Kayla."},
{who:"narasi",text:"Latihan berjalan dengan dua kekacauan kecil dan satu tawa besar. Setiap kali Mikayla melirik ke belakang, Kak Lia hanya mengangguk, tidak memberi jawaban."},
{choice:{prompt:"Pendinginan selesai dan anak-anak mulai berkemas.",options:[
{text:"Meminta catatan Kak Lia dan mendengarkan sampai habis",arah:"sehat",effects:{pelatih:4,mental:3,fokus:2},response:[{who:"Kak Lia",text:"Kamu bagus menenangkan Dina. Yang perlu dilatih: jangan minta maaf setiap memberi arahan. Arahanmu jelas, percaya saja."},{who:"Mikayla",text:"Aku memang bilang maaf terus ya, Kak. Oke, itu yang aku latih berikutnya."}]},
{text:"Menghindari evaluasi karena takut dikritik",arah:"abaikan",effects:{pelatih:-2,mental:-2},response:[{who:"narasi",text:"Mikayla pulang dengan pertanyaan yang lebih besar daripada kritik apa pun. Di jalan ia menyesal tidak bertanya selagi kesempatannya ada."},{who:"Mikayla",text:"Besok aku tanya. Tidak tahu itu lebih capek daripada dikoreksi."}]}
]}},
{who:"narasi",text:"Kursi belakang itu dikembalikan ke sudut. Mikayla merasa dipercaya bukan karena dipuji, melainkan karena dibiarkan mencoba."}
]},
{id:"v4c-21-kartu-absen",judul:"Kartu untuk yang Tidak Datang",lokasi:"sanggar",npc:"citra",fase:["smp"],waktu:["sore"],menit:15,quest:{id:"v4c-buku-sapa",tahap:2,judul:"Buku sapa Kelompok 3",total:3},lines:[
{who:"narasi",text:"Satu anggota Kelompok 3 tidak datang karena demam, dan formasinya terasa berlubang sepanjang latihan. Citra terus melirik tempat kosong itu seperti lubang tersebut bisa bicara."},
{who:"Citra",text:"Kak, kalau dia kembali nanti, dia ketinggalan bagian baru. Terus dia merasa sendirian. Aku pernah begitu di sekolah, rasanya tidak enak."},
{who:"Mikayla",text:"Kita buatkan kartu ringkasan saja. Gambar gerakan barunya dari kamu, tulisan jam latihan berikutnya dari Dina. Bukan tugas, cuma jembatan."},
{who:"Dina",text:"Tulis juga semoga lekas sembuh, jangan latihan dulu. Biar dia tidak merasa harus mengejar sambil sakit."},
{choice:{prompt:"Kertas kartu itu masih kosong di meja.",options:[
{text:"Membuat kartu ringkasan yang hangat tanpa beban",arah:"sehat",effects:{kelompok:5,mood:3},response:[{who:"narasi",text:"Kartu itu penuh orang-orangan Citra dan tulisan rapi Dina. Di bawahnya semua anggota menandatangani nama dengan ukuran yang tidak ada yang sama."},{who:"Citra",text:"Kalau aku sakit, aku juga mau dikirimi yang begini."}]},
{text:"Menitipkan pesan supaya ia mengejar sendiri di rumah",arah:"paksa",effects:{kelompok:-3,mental:-1},response:[{who:"narasi",text:"Dina menunduk dan tidak jadi menulis. Mikayla mendengar sendiri betapa dingin bunyi pesannya, lalu mengubahnya."},{who:"Mikayla",text:"Tidak, lupakan. Yang sakit tugasnya sembuh. Kita yang menyusul dia nanti."}]}
]}},
{who:"narasi",text:"Kartu itu dititipkan sore itu juga. Tempat kosong di formasi tetap kosong, tetapi tidak lagi terasa dilupakan."}
]},
{id:"v4c-22-dina-minta-ekstra",judul:"Dina Minta Latihan Tambahan",lokasi:"sanggar",npc:"dina",fase:["smp"],waktu:["sore","malam"],menit:15,janji:{id:"v4c-janji-batas-dina",teks:"Menemani Dina menyusun jadwal latihan yang aman bersama Kak Lia",hariLagi:2},lines:[
{who:"narasi",text:"Dina menunggu Mikayla selesai mengunci lemari, lalu meminta latihan tambahan setiap hari sampai tampil. Suaranya mantap, tetapi matanya lelah, dan Mikayla mengenali gabungan itu dari cermin masa lalunya sendiri."},
{who:"Dina",text:"Aku mau bagus, Kak. Kalau yang lain latihan tiga kali, aku lima kali. Aku tidak apa-apa capek, asal tidak salah di panggung."},
{who:"Mikayla",text:"Din, aku pernah berpikir persis begitu waktu kelas lima. Ujungnya aku cedera dan malah tidak bisa latihan lama. Capek itu bukan bukti sayang sama tari."},
{who:"Dina",text:"Terus aku harus bagaimana? Kalau diam di rumah, aku kepikiran terus. Rasanya kayak malas."},
{choice:{prompt:"Lampu sanggar tinggal satu yang menyala.",options:[
{text:"Menawarkan jadwal aman plus latihan musik dan catatan",arah:"sehat",effects:{kelompok:4,mental:4,fisik:2},response:[{who:"narasi",text:"Mereka menyusun hari gerak, hari mendengarkan musik, dan hari libur sungguhan. Dina pulang membawa rencana, bukan sekadar larangan."},{who:"Dina",text:"Kalau tertulis, liburnya terasa resmi. Aku tidak merasa malas."}]},
{text:"Mengizinkan tambahan asal tidak bilang Kak Lia",arah:"paksa",effects:{fisik:-3,pelatih:-3,kelompok:-1},response:[{who:"narasi",text:"Kalimat itu bahkan terdengar salah di telinga Mikayla sendiri. Ia menggeleng sebelum Dina sempat tersenyum."},{who:"Mikayla",text:"Tidak. Rahasia dari pelatih itu tanda rencananya tidak sehat. Kita bicara bertiga."}]}
]}},
{who:"narasi",text:"Di jalan pulang Mikayla bersyukur pengalamannya yang sakit bisa jadi pagar untuk orang lain, bukan hanya kenangan yang disimpan sendiri."}
]},
{id:"v4c-23-selendang-citra",judul:"Selendang yang Diajak Bermain",lokasi:"sanggar",npc:"citra",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Sesudah latihan resmi selesai, Citra masih memutar selendangnya membuat gelombang, lalu lingkaran, lalu sesuatu yang ia sebut sungai yang lupa jalan pulang. Anak-anak lain berhenti berkemas untuk menonton."},
{who:"Citra",text:"Kak, ini tidak apa-apa kan? Aku tidak sedang merusak tariannya. Aku cuma mau tahu kain ini bisa apa saja."},
{who:"Mikayla",text:"Tidak apa-apa. Justru penari yang kenal kainnya tidak akan panik kalau selendangnya berubah arah di panggung."},
{who:"Kak Lia",text:"Lima menit bermain selendang. Syaratnya satu: tidak ada yang menertawakan bentuk buatan temannya."},
{choice:{prompt:"Selendang-selandang mulai melayang di ruangan.",options:[
{text:"Memimpin improvisasi dengan tema air, angin, dan daun",arah:"sehat",effects:{kelompok:4,mood:4,fokus:2},response:[{who:"narasi",text:"Ruangan itu sebentar menjadi sungai, lalu halaman berangin. Dina yang biasanya kaku akhirnya membuat gelombang paling panjang."},{who:"Dina",text:"Kak, ternyata kalau tidak ada yang salah, tanganku berani."}]},
{text:"Mengoreksi setiap bentuk yang tidak baku",arah:"konflik",effects:{kelompok:-3,mood:-3},response:[{who:"narasi",text:"Selendang-selandang turun satu-satu seperti bendera yang menyerah. Mikayla sadar ia baru saja mengubah bermain menjadi ujian."},{who:"Mikayla",text:"Maaf, maaf. Lupakan koreksiku. Ini waktunya kain yang bicara."}]}
]}},
{minigame:"improvisasi-selendang",title:"Improvisasi Selendang Kelompok 3",difficulty:1},
{who:"narasi",text:"Lima menit itu molor jadi sepuluh, dan tidak ada yang menyesal. Kadang latihan terbaik datang menyamar sebagai bermain."}
]},
{id:"v4c-24-papan-selesai",judul:"Papan Jadwal Dibaca Bersama",lokasi:"sanggar",npc:"pelatih",fase:["smp"],waktu:["sore"],menit:15,quest:{id:"v4c-papan-jadwal",tahap:3,judul:"Menyusun papan jadwal sanggar",total:3},lines:[
{who:"narasi",text:"Papan jadwal yang dulu kosong kini dibaca Kelompok 3 seperti peta harta karun. Ada kartu latihan, kartu tampil, kartu ungu hari libur, dan ruang kecil di bawah untuk perubahan yang pasti akan datang."},
{who:"Citra",text:"Kak Mikayla, yang ungu itu beneran libur? Tidak ada latihan rahasia? Aku mau gambar di kalenderku kalau beneran."},
{who:"Mikayla",text:"Beneran libur. Kalau ada perubahan, kartunya dipindah di depan semua orang, bukan diumumkan mendadak lewat bisik-bisik."},
{who:"Kak Lia",text:"Dan kalau ada yang bentrok dengan sekolah, bilang dari sekarang. Jadwal ini melayani kita, bukan sebaliknya."},
{choice:{prompt:"Dina mengangkat tangan setengah-setengah.",options:[
{text:"Memberi waktu Dina menyampaikan bentrok jadwalnya",arah:"sehat",effects:{kelompok:4,pelatih:2,mental:2},response:[{who:"narasi",text:"Dina menyebut hari ulangannya dengan suara kecil tetapi jelas. Satu kartu digeser, dan tidak ada drama sama sekali."},{who:"Dina",text:"Ternyata bilang dari awal itu jauh lebih ringan daripada takut seminggu."}]},
{text:"Menutup pertemuan karena waktu mepet",arah:"abaikan",effects:{kelompok:-2,stres:2},response:[{who:"narasi",text:"Tangan Dina turun lagi. Mikayla melihatnya di detik terakhir dan menahan semua orang sebelum bubar."},{who:"Mikayla",text:"Sebentar. Dina mau bicara. Jadwal yang baik menunggu satu menit."}]}
]}},
{who:"narasi",text:"Papan itu difoto untuk dibagikan ke orang tua. Warna ungu di tengahnya tampak seperti janji yang akhirnya berani ditulis besar-besar."}
]},
{id:"v4c-25-kursi-belakang",judul:"Mendengar dari Kursi Paling Belakang",lokasi:"panggung",npc:"pelatih",fase:["semua"],waktu:["siang","sore"],menit:20,lines:[
{who:"narasi",text:"Sebelum gladi, Kak Lia menyuruh Mikayla duduk di kursi penonton paling belakang. Dari sana panggung terlihat kecil, dan gerakan tangan yang di sanggar terasa besar ternyata nyaris hilang."},
{who:"Kak Lia",text:"Penonton belakang juga membayar dengan waktunya, Kayla. Mereka berhak melihat cerita yang sama dengan baris depan."},
{who:"Mikayla",text:"Berarti gerakanku harus lebih jelas, Kak, bukan lebih keras? Dari sini yang kelihatan justru arah badan dan selendangnya."},
{who:"Kak Lia",text:"Persis. Jelas itu soal arah dan niat. Keras cuma bikin capek."},
{choice:{prompt:"Panggung kosong itu menunggu dicoba lagi.",options:[
{text:"Mengulang bagian tangan dengan arah yang lebih tegas",arah:"sehat",effects:{fokus:4,pelatih:3},response:[{who:"narasi",text:"Dari belakang, lengkungan selendang itu kini terbaca seperti kalimat yang hurufnya cukup besar. Kak Lia mengangkat jempol dari jauh."},{who:"Mikayla",text:"Oh, begini rasanya menari untuk seluruh ruangan, bukan cuma cermin."}]},
{text:"Membesarkan semua gerakan sampai berlebihan",arah:"paksa",effects:{stamina:-3,fokus:-2},response:[{who:"narasi",text:"Gerakannya jadi ramai tetapi ceritanya kabur, seperti orang berteriak semua kata sekaligus. Mikayla tertawa dan mengulang lebih tenang."},{who:"Kak Lia",text:"Nah, kamu dengar sendiri bedanya. Itu pelajaran yang tidak bisa Kakak teriakkan."}]}
]}},
{who:"narasi",text:"Mikayla kembali ke panggung dengan mata penonton di kepalanya. Ruangan besar itu tidak lagi terasa seperti lawan."}
]},
{id:"v4c-26-tangga-panggung",judul:"Anak Tangga yang Berbunyi",lokasi:"belakang-panggung",fase:["semua"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Anak tangga kedua menuju panggung berbunyi krek setiap diinjak, dan sedikit bergoyang ke kiri. Anak-anak akan naik dari sana sambil membawa selendang dan memakai kostum yang tidak ramah tangga."},
{who:"Mikayla",text:"Kak Lia, tangga ini bunyi. Mungkin kuat, tapi yang naik nanti gugup semua. Gugup ditambah tangga goyang itu resep jatuh."},
{who:"Kak Lia",text:"Kita bilang ke panitia sekarang, bukan sesudah ada yang terpeleset. Tolong tandai dulu, jangan ada yang naik."},
{who:"narasi",text:"Mikayla berdiri di kaki tangga seperti petugas lalu lintas kecil sementara Kak Lia mencari panitia. Beberapa anak mengeluh, tetapi tidak ada yang memaksa lewat."},
{choice:{prompt:"Panitia datang membawa alat dan papan cadangan.",options:[
{text:"Menunggu tangga diperkuat sambil mengatur jalur lain",arah:"sehat",effects:{fisik:3,pelatih:2,kelompok:2},response:[{who:"narasi",text:"Papan tambahan dipasang dan bunyi krek itu hilang. Gladi terlambat sepuluh menit, tetapi semua kaki naik dengan tenang."},{who:"Kak Lia",text:"Sepuluh menit yang murah untuk pergelangan kaki semua orang."}]},
{text:"Membiarkan anak-anak naik pelan-pelan saja",arah:"abaikan",effects:{fisik:-3,stres:3},response:[{who:"narasi",text:"Anak pertama goyah dan memegang dinding. Mikayla langsung menghentikan antrean, jantungnya berdegup lebih keras dari bunyi tangga."},{who:"Mikayla",text:"Tidak. Kita tunggu diperbaiki. Pelan-pelan bukan perbaikan."}]}
]}},
{who:"narasi",text:"Malam tampil, tidak ada yang memikirkan tangga itu lagi. Keamanan yang berhasil memang biasanya tidak terlihat."}
]},
{id:"v4c-27-rias-sederhana",judul:"Rias yang Masih Seperti Diri Sendiri",lokasi:"ruang-ganti",npc:"dina",fase:["smp"],waktu:["sore"],menit:20,lines:[
{who:"narasi",text:"Di meja rias ada bedak, pensil alis, dan perona pipi yang warnanya terlihat berani sekali di dalam wadah. Dina menatap cermin, lalu menatap Mikayla, seperti meminta izin untuk tetap jadi dirinya."},
{who:"Dina",text:"Kak, aku tidak mau kelihatan seperti orang lain. Tapi kata orang rias panggung harus tebal, kalau tidak, wajahnya hilang kena lampu."},
{who:"Mikayla",text:"Rias panggung itu supaya ekspresimu sampai ke penonton, Din, bukan supaya kamu berubah jadi orang dewasa. Kita pakai secukupnya, yang sopan dan nyaman."},
{who:"Kak Lia",text:"Dan kulit yang gatal atau perih langsung bilang. Tidak ada penampilan yang sepadan sama wajah yang sakit."},
{choice:{prompt:"Kuas bedak itu terangkat ragu-ragu.",options:[
{text:"Merias tipis dan mengeceknya dari jauh",arah:"sehat",effects:{kelompok:4,mood:3,mental:2},response:[{who:"narasi",text:"Dari ujung ruangan, senyum Dina tetap terbaca jelas. Di cermin, ia masih Dina, hanya sedikit lebih berani."},{who:"Dina",text:"Ini aku. Cuma versi yang berani naik panggung."}]},
{text:"Meniru rias paling tebal yang terlihat",arah:"abaikan",effects:{mood:-3,kelompok:-1},response:[{who:"narasi",text:"Dina mengedip-ngedip tidak nyaman dan terus ingin menggosok wajah. Mikayla mengambil kapas basah sebelum air matanya ikut campur."},{who:"Mikayla",text:"Kita ulangi yang ringan. Nyaman itu juga bagian dari tampil bagus."}]}
]}},
{minigame:"rias-panggung",title:"Rias Panggung yang Sederhana",difficulty:1},
{who:"narasi",text:"Meja rias dirapikan, kuas dibersihkan. Cermin itu memantulkan anak-anak yang siap tampil tanpa kehilangan wajah mereka sendiri."}
]},
{id:"v4c-28-dua-sayap",judul:"Masuk dari Dua Sayap",lokasi:"belakang-panggung",npc:"citra",fase:["smp"],waktu:["sore","malam"],menit:20,lines:[
{who:"narasi",text:"Tarian malam ini masuk dari dua sisi panggung sekaligus, dan itu berarti separuh kelompok tidak bisa melihat separuh lainnya. Citra di sayap kiri terus mengintip tirai seperti mengintip masa depan."},
{who:"Citra",text:"Kak, kalau yang kanan telat, kami yang kiri kelihatan salah. Kalau kami yang telat, mereka yang kelihatan salah. Ini tidak adil buat semua."},
{who:"Mikayla",text:"Makanya kita tidak mengandalkan mata. Kita mengandalkan bunyi yang sama. Ketukan besar ketiga, dua-duanya jalan."},
{who:"Dina",text:"Aku hitung dalam hati ya, Kak. Kalau aku hitung keras-keras, penonton baris depan ikut dengar."},
{choice:{prompt:"Dua sayap panggung menunggu tanda yang sama.",options:[
{text:"Melatih masuk hanya dengan tanda musik, tanpa melihat",arah:"sehat",effects:{kelompok:4,fokus:4},response:[{who:"narasi",text:"Pada percobaan ketiga, dua barisan itu muncul seperti satu pikiran. Citra tersenyum lebar dari seberang panggung."},{who:"Citra",text:"Musiknya jadi jembatan kami, Kak."}]},
{text:"Mengintip tirai untuk menyamakan langkah",arah:"abaikan",effects:{fokus:-3,stres:2},response:[{who:"narasi",text:"Tirai bergoyang mencurigakan dan langkah pertama mereka justru terlambat. Mikayla menutup celah itu dengan lembut."},{who:"Mikayla",text:"Telinga saja. Mata kita simpan untuk penonton."}]}
]}},
{minigame:"manajemen-pertunjukan",title:"Mengatur Masuk dari Dua Sayap",difficulty:2},
{who:"narasi",text:"Ketika tampil sungguhan, ketukan ketiga datang seperti janji yang ditepati. Dua sayap itu bergerak bersama."}
]},
{id:"v4c-29-penonton-kecil",judul:"Tangis Kecil di Baris Depan",lokasi:"panggung",fase:["semua"],waktu:["sore","malam"],menit:10,lines:[
{who:"narasi",text:"Di tengah tarian yang tenang, seorang anak kecil di baris depan menangis karena mengantuk. Ibunya menggendongnya keluar pelan-pelan, tetapi beberapa penari sudah terlanjur melirik dan kehilangan senyum."},
{who:"narasi",text:"Mikayla merasakan musik berjalan terus, tidak ikut panik. Selendangnya masih di udara, dan pilihan ada di tangannya sendiri: ikut terganggu, atau menjaga cerita untuk penonton yang tinggal."},
{who:"Kak Lia",text:"Nanti Kakak bilang begini: panggung itu hidup. Ada tangis, ada batuk, ada lampu ponsel. Penari yang matang tidak berperang dengan kehidupan."},
{choice:{prompt:"Bagian paling tenang tarian sedang berjalan.",options:[
{text:"Bernapas dan kembali ke musik tanpa mengerutkan dahi",arah:"sehat",effects:{mental:4,fokus:3,mood:2},response:[{who:"narasi",text:"Senyum Mikayla kembali lebih dulu, lalu senyum teman-temannya menyusul seperti lampu yang dinyalakan berurutan."},{who:"narasi",text:"Anak kecil itu tertidur di gendongan ibunya sebelum tarian selesai."}]},
{text:"Menatap baris depan dengan kesal",arah:"konflik",effects:{mood:-3,fokus:-3,mental:-1},response:[{who:"narasi",text:"Kesal itu terbaca lebih jelas daripada gerakannya. Mikayla menyesal bahkan sebelum musik berhenti."},{who:"Mikayla",text:"Dia cuma anak mengantuk. Aku yang penari, aku yang harus lebih besar hatinya."}]}
]}},
{who:"narasi",text:"Tepuk tangan akhir tetap hangat. Mikayla belajar bahwa pertunjukan yang hidup tidak pernah benar-benar sunyi, dan itu tidak apa-apa."}
]},
{id:"v4c-30-selendang-cadangan",judul:"Selendang Cadangan di Tas Biru",lokasi:"belakang-panggung",npc:"bila",fase:["smp"],waktu:["sore"],menit:15,quest:{id:"v4c-kotak-properti",tahap:2,judul:"Merapikan kotak properti Kelompok 3",total:3},lines:[
{who:"narasi",text:"Selendang Bila tersangkut pengait tas dan benangnya tertarik membentuk garis panjang yang menyedihkan. Ia memegangnya dengan dua tangan seperti memegang kabar buruk."},
{who:"Bila",text:"Kak, ini kelihatan dari penonton tidak? Aku bisa lipat bagian rusaknya ke dalam. Atau aku tidak usah tampil saja?"},
{who:"Mikayla",text:"Kamu tetap tampil. Kita punya cadangan di tas biru, memang untuk hari seperti ini. Yang rusak kita perbaiki nanti, bukan ditangisi sekarang."},
{who:"Bila",text:"Cadangannya beneran ada? Aku kira daftar di kotak itu cuma tulisan biar kelihatan rapi."},
{choice:{prompt:"Tas biru itu ada di bawah meja properti.",options:[
{text:"Mengambil cadangan dan mencatat yang rusak",arah:"sehat",effects:{kelompok:4,fokus:2,mood:3},response:[{who:"narasi",text:"Selendang cadangan itu bersih dan terlipat longgar. Bila bernapas seperti baru diizinkan menghirup udara lagi."},{who:"Bila",text:"Ternyata rapi itu menolong beneran, bukan cuma buat foto."}]},
{text:"Menambal benang tertarik dengan peniti seadanya",arah:"abaikan",effects:{stres:3,kelompok:-1},response:[{who:"narasi",text:"Peniti itu justru membuat kainnya kaku di satu titik. Mikayla melepasnya dan mengambil tas biru yang dari tadi menunggu."},{who:"Mikayla",text:"Cadangan ada untuk dipakai, Bil. Bukan untuk disimpan selamanya."}]}
]}},
{minigame:"tas-tampil",title:"Menyiapkan Tas Cadangan Pertunjukan",difficulty:2},
{who:"narasi",text:"Bila tampil tanpa memikirkan benang yang tertarik. Di daftar kotak, satu baris baru ditulis: perbaiki selendang, jangan lupa."}
]},
{id:"v4c-31-air-di-sayap",judul:"Botol-Botol di Sayap Panggung",lokasi:"belakang-panggung",npc:"tia",fase:["smp"],waktu:["sore","malam"],menit:10,lines:[
{who:"narasi",text:"Di sayap panggung botol minum berjejer tanpa nama, dan Tia yang baru selesai menari meraih yang paling dekat tanpa melihat. Mikayla menahan tangannya tepat sebelum tutupnya dibuka."},
{who:"Tia",text:"Kak, aku haus banget. Semua botol isinya air putih juga. Bedanya apa sih?"},
{who:"Mikayla",text:"Bedanya itu botol orang. Kita sudah pernah punya drama botol kembar di sanggar, aku tidak mau sekuelnya di panggung."},
{who:"Tia",text:"Oke, oke. Tapi botolku yang mana? Kemarin aku bilang mau kasih tanda, terus lupa."},
{choice:{prompt:"Deretan botol itu tampak sama semua.",options:[
{text:"Mencari botol Tia lalu memberi label nama untuk semua",arah:"sehat",effects:{kelompok:3,hidrasi:3,fokus:2},response:[{who:"narasi",text:"Selotip kertas dan spidol menyelesaikan masalah dalam lima menit. Setiap botol pulang dengan nama, setiap penari minum dengan tenang."},{who:"Tia",text:"Botolku sekarang punya KTP. Tidak akan nyasar lagi."}]},
{text:"Membiarkan semua minum dari yang mana saja",arah:"abaikan",effects:{kelompok:-2,hidrasi:1},response:[{who:"narasi",text:"Dua anak langsung protes botolnya berkurang. Mikayla mengangkat tangan dan mengakui jalan pintas itu memang ide buruk."},{who:"Mikayla",text:"Label nama. Sekarang. Sebelum ada sidang botol."}]}
]}},
{who:"narasi",text:"Sayap panggung itu tetap sempit dan ramai, tetapi satu sumber keributan sudah pensiun malam itu."}
]},
{id:"v4c-32-pembawa-acara",judul:"Nama yang Hampir Tertukar",lokasi:"belakang-panggung",npc:"pelatih",fase:["semua"],waktu:["sore","malam"],menit:10,lines:[
{who:"narasi",text:"Pembawa acara membaca daftar penampil dengan cepat dan nyaris menukar urutan dua kelompok. Di belakang tirai, anak-anak yang belum siap langsung menatap Kak Lia seperti menatap cuaca."},
{who:"Kak Lia",text:"Tenang. Kayla, temani Kakak bicara ke panitia. Kita koreksi dengan sopan, bukan dengan panik. Orang yang salah baca juga manusia."},
{who:"Mikayla",text:"Aku bawa daftar urutan kita ya, Kak. Yang ada jam dan nama tariannya. Biar tidak cuma adu ingatan."},
{who:"narasi",text:"Panitia memeriksa dua daftar itu berdampingan. Ternyata kertas pembawa acara adalah versi lama yang belum diganti sejak gladi."},
{choice:{prompt:"Mikrofon sudah di tangan pembawa acara.",options:[
{text:"Menyerahkan daftar terbaru dan berterima kasih",arah:"sehat",effects:{pelatih:3,fokus:3,mental:2},response:[{who:"narasi",text:"Pembawa acara tersenyum lega, bukan tersinggung. Urutan yang benar diumumkan, dan anak-anak di balik tirai bisa bernapas lagi."},{who:"Kak Lia",text:"Begitu caranya. Jelas, sopan, bawa bukti."}]},
{text:"Menggerutu keras di belakang panggung",arah:"konflik",effects:{stres:3,pelatih:-2},response:[{who:"narasi",text:"Gerutuan itu terdengar sampai baris depan. Kak Lia menatap Mikayla sekali, dan tatapan itu cukup."},{who:"Mikayla",text:"Maaf, Kak. Panikku lebih keras dari pikiranku."}]}
]}},
{who:"narasi",text:"Pertunjukan berjalan sesuai urutan. Mikayla menyimpan daftar terbaru itu di tas, berjaga-jaga untuk kertas lama berikutnya."}
]},
{id:"v4c-33-lampu-sorot",judul:"Lingkaran Cahaya yang Berpindah",lokasi:"panggung",npc:"sekar",fase:["smp"],waktu:["sore","malam"],menit:20,lines:[
{who:"narasi",text:"Lampu sorot panggung membuat lingkaran terang yang tidak sebesar dugaan Sekar. Ia berdiri di tepinya, separuh wajahnya terang dan separuhnya lagi hilang dalam gelap."},
{who:"Sekar",text:"Kak, kalau aku geser ke tengah, formasinya rusak. Kalau aku tetap di sini, aku kayak hantu separuh. Pilih yang mana?"},
{who:"Mikayla",text:"Kita tidak pilih dua-duanya. Kita bicara sama petugas lampu dan geser tanda lantai sedikit. Panggung itu kerja sama, bukan ujian sendiri-sendiri."},
{who:"Sekar",text:"Petugas lampunya mau dengarkan anak-anak? Biasanya orang dewasa sibuk semua."},
{choice:{prompt:"Lingkaran cahaya itu masih memotong formasi.",options:[
{text:"Meminta penyesuaian lampu dengan sopan saat gladi",arah:"sehat",effects:{kelompok:3,fokus:3,mental:2},response:[{who:"narasi",text:"Petugas lampu justru senang diberi tahu sebelum acara mulai. Lingkaran itu melebar, dan semua wajah kembali punya dua sisi."},{who:"Sekar",text:"Ternyata bertanya itu tidak merepotkan. Malah menolong."}]},
{text:"Menari saja dalam gelap separuh",arah:"abaikan",effects:{mood:-2,kelompok:-1},response:[{who:"narasi",text:"Foto gladi menunjukkan Sekar nyaris tidak terlihat. Mikayla menatap foto itu dan memutuskan diam bukan pilihan yang adil."},{who:"Mikayla",text:"Tidak. Kamu latihan berminggu-minggu, kamu harus terlihat."}]}
]}},
{minigame:"lampu",title:"Menata Lampu Sorot Formasi",difficulty:2},
{who:"narasi",text:"Malam tampil, cahaya itu memeluk seluruh formasi. Sekar tersenyum ke arah lampu seperti berterima kasih pada teman baru."}
]},
{id:"v4c-34-tirai-tersangkut",judul:"Tirai yang Enggan Terbuka",lokasi:"belakang-panggung",fase:["smp"],waktu:["malam"],menit:10,lines:[
{who:"narasi",text:"Tirai panggung tersangkut di tengah relnya, membuka hanya separuh seperti mulut yang ragu. Musik pengantar sudah diputar pelan dan penonton mulai berbisik."},
{who:"Kak Lia",text:"Jangan ditarik paksa, nanti relnya yang kalah. Panitia sedang naik dari sisi lain. Kita beri mereka waktu dan tetap tenang di sini."},
{who:"Mikayla",text:"Anak-anak mulai gugup, Kak. Aku ajak napas bareng saja ya? Daripada mereka menatap tirai kayak menatap bencana."},
{who:"Dina",text:"Kak, kalau tirainya tidak terbuka sama sekali, kita menari di depan tirai? Itu bisa tidak sih?"},
{choice:{prompt:"Bisik penonton makin terdengar dari balik kain.",options:[
{text:"Memimpin napas bersama dan menyiapkan rencana cadangan",arah:"sehat",effects:{mental:4,kelompok:3,fokus:2},response:[{who:"narasi",text:"Baru napas ketiga, tirai itu meluncur terbuka dengan bunyi lega. Anak-anak masuk panggung lebih tenang daripada sebelum masalah datang."},{who:"Dina",text:"Aneh, gugupku malah hilang gara-gara tirai."}]},
{text:"Menarik tirai sekuat tenaga",arah:"paksa",effects:{stres:4,fisik:-2},response:[{who:"narasi",text:"Relnya berderit mengancam dan panitia berteriak jangan dari atas. Mikayla melepas kain itu seperti melepas setrika panas."},{who:"Kak Lia",text:"Yang tersangkut butuh dicari sebabnya, Kayla. Bukan dilawan."}]}
]}},
{who:"narasi",text:"Pertunjukan malam itu dimulai terlambat tiga menit dan selesai dengan tepuk tangan panjang. Tirai, ternyata, hanya minta diperhatikan sebentar."}
]},
{id:"v4c-35-catatan-sesudah-tampil",judul:"Tiga Hal Baik, Satu Pekerjaan",lokasi:"belakang-panggung",npc:"pelatih",fase:["smp"],waktu:["malam"],menit:15,quest:{id:"v4c-arsip-bunyi",tahap:3,judul:"Merawat arsip bunyi sanggar",total:3},lines:[
{who:"narasi",text:"Sesudah tampil, Kak Lia tidak langsung membongkar kesalahan. Ia meminta tiap anak menyebut tiga hal yang berjalan baik, dan baru sesudah itu satu hal yang mau diperbaiki."},
{who:"Citra",text:"Aku masuk tepat di ketukan ketiga, aku senyum terus, selendangku tidak nyangkut. Yang mau kuperbaiki... aku masih takut lihat penonton baris depan."},
{who:"Kak Lia",text:"Itu catatan yang jujur. Kayla, giliranmu sebagai yang memimpin. Bukan sebagai yang paling keras pada diri sendiri."},
{who:"Mikayla",text:"Tiga hal baik ya, Kak. Biasanya kepalaku langsung loncat ke yang salah. Oke... kami tenang waktu tirai macet. Itu satu."},
{choice:{prompt:"Buku catatan kelompok terbuka di pangkuan Mikayla.",options:[
{text:"Menulis tiga hal baik dan satu pekerjaan dengan jujur",arah:"sehat",effects:{mental:4,pelatih:3,kelompok:2},response:[{who:"narasi",text:"Tulisan itu terasa seimbang seperti napas yang benar. Satu pekerjaan untuk latihan berikutnya tampak kecil dan bisa dikerjakan, bukan gunung."},{who:"Kak Lia",text:"Arsip kita bukan cuma bunyi, Kayla. Cara kita belajar juga perlu disimpan."}]},
{text:"Menulis daftar kesalahan sepanjang halaman",arah:"paksa",effects:{mental:-3,stres:3},response:[{who:"narasi",text:"Halaman itu penuh, tetapi tidak ada satu pun yang bisa dikerjakan besok pagi. Kak Lia membalik ke halaman baru tanpa membuang yang lama."},{who:"Kak Lia",text:"Sekarang tiga hal baik dulu. Kesalahanmu tidak akan kabur."}]}
]}},
{who:"narasi",text:"Buku itu masuk tas bersama kostum yang dilipat longgar. Malam itu Mikayla pulang membawa pekerjaan, bukan hukuman."}
]},
{id:"v4c-36-hitung-pulang",judul:"Menghitung Sebelum Pulang",lokasi:"belakang-panggung",npc:"dina",fase:["smp"],waktu:["malam"],menit:15,quest:{id:"v4c-kotak-properti",tahap:3,judul:"Merapikan kotak properti Kelompok 3",total:3},lines:[
{who:"narasi",text:"Belakang panggung sesudah acara adalah negeri barang tertinggal: satu kipas di kursi, pita di lantai, botol tanpa pemilik di dekat cermin. Dina memegang daftar kotak properti seperti peta penyelamatan."},
{who:"Dina",text:"Kipas harusnya lima yang bagus, Kak. Di kotak baru empat. Yang satu lagi pasti masih jalan-jalan di ruangan ini."},
{who:"Mikayla",text:"Kita cari berdasarkan daftar, bukan berdasarkan panik. Kamu baca, Citra cek gambarnya, aku yang keliling."},
{who:"Citra",text:"Kipas kelima itu yang ada gambar bunganya. Tadi kulihat di dekat tirai, dekat sepatu seseorang."},
{choice:{prompt:"Ruangan itu makin sepi dan lampu mulai dimatikan.",options:[
{text:"Menyisir ruangan sekali dengan daftar di tangan",arah:"sehat",effects:{kelompok:4,fokus:3},response:[{who:"narasi",text:"Kipas berbunga itu ditemukan di bawah kursi, pita kembali ke kotak, botol bertemu pemiliknya. Daftar itu dicentang sampai baris terakhir."},{who:"Dina",text:"Semua pulang. Barang juga punya rumah ya, Kak."}]},
{text:"Pulang saja dan berharap panitia menyimpan",arah:"abaikan",effects:{fokus:-2,kelompok:-2},response:[{who:"narasi",text:"Baru sampai pintu, Mikayla sudah membayangkan kipas itu hilang selamanya. Ia berbalik, dan yang lain ikut berbalik tanpa mengeluh."},{who:"Mikayla",text:"Lima menit lagi. Masa depan kita akan berterima kasih."}]}
]}},
{who:"narasi",text:"Kotak properti ditutup dengan bunyi puas. Di tutupnya, daftar isi itu kini punya tanggal dan tiga tanda tangan kecil."}
]},
{id:"v4c-37-peta-jalur",judul:"Garis-Garis Berwarna di Stasiun",lokasi:"stasiun",npc:"petugas-stasiun",fase:["semua"],waktu:["pagi","siang"],menit:20,quest:{id:"v4c-peta-pulang",tahap:1,judul:"Membaca peta pulang dengan aman",total:3},lines:[
{who:"narasi",text:"Peta jalur di dinding stasiun penuh garis berwarna yang bersilangan seperti selendang banyak penari. Mikayla mencari nama stasiun tujuannya dengan jari, lalu kehilangan garisnya di persimpangan pertama."},
{who:"Petugas Stasiun",text:"Cari dulu warna jalurnya, Dek, baru nama stasiunnya. Kalau ikut semua garis sekaligus, memang pusing. Satu warna saja yang diikuti."},
{who:"Mikayla",text:"Kayak menari ya, Pak. Dengar satu bunyi penanda, jangan semua alat sekaligus."},
{who:"Petugas Stasiun",text:"Nah, itu perumpamaan yang bagus. Sekarang coba, dari sini kamu turun di mana dan pindah atau tidak?"},
{choice:{prompt:"Jari Mikayla berhenti di persimpangan garis.",options:[
{text:"Mengikuti satu warna pelan-pelan sampai tujuan",arah:"sehat",effects:{fokus:4,mental:2},response:[{who:"narasi",text:"Garis itu ternyata tidak serumit kelihatannya kalau diikuti sendirian. Mikayla menyebut stasiun tujuannya dengan yakin."},{who:"Petugas Stasiun",text:"Betul. Dan kalau ragu di jalan, tanya petugas. Itu memang pekerjaan kami."}]},
{text:"Menghafal semua nama stasiun sekaligus",arah:"paksa",effects:{stres:3,fokus:-2},response:[{who:"narasi",text:"Nama-nama itu bertabrakan di kepala Mikayla dalam sepuluh detik. Petugas itu tertawa ramah dan menunjuk satu garis lagi."},{who:"Mikayla",text:"Satu warna saja. Oke, aku ulangi dari awal."}]}
]}},
{minigame:"peta-jakarta",title:"Membaca Peta Jalur Stasiun",difficulty:1},
{who:"narasi",text:"Kereta datang dengan bunyi rem yang panjang. Mikayla naik sambil memegang warna jalurnya di kepala, tenang seperti memegang ketukan."}
]},
{id:"v4c-38-kartu-di-saku",judul:"Kartu yang Bersembunyi",lokasi:"stasiun",npc:"chevyta",fase:["semua"],waktu:["pagi","siang"],menit:10,lines:[
{who:"narasi",text:"Di depan gerbang stasiun, kartu perjalanan Mikayla tidak ada di kantong tas yang biasanya. Antrean di belakang bergerak, dan panik kecil mulai naik dari perut ke tenggorokan."},
{who:"Chevyta",text:"Keluar dari antrean dulu, Kayla. Mencari barang sambil ditunggu orang itu resep makin tidak ketemu. Napas, lalu ingat terakhir kamu pegang di mana."},
{who:"Mikayla",text:"Terakhir di... warung tadi? Aku bayar air, terus kartunya aku... saku celana? Aku tidak pernah taruh di saku."},
{who:"Chevyta",text:"Yang tidak pernah itu justru dicek juga. Panik suka menyembunyikan barang di tempat yang paling dekat."},
{choice:{prompt:"Tas Mikayla terbuka di bangku stasiun.",options:[
{text:"Memeriksa satu-satu dengan tenang, termasuk saku",arah:"sehat",effects:{mental:3,ibu:3,fokus:2},response:[{who:"narasi",text:"Kartu itu memang di saku, hangat dan tidak bersalah. Mikayla menatapnya seperti menatap teman yang bersembunyi terlalu bagus."},{who:"Chevyta",text:"Mulai sekarang satu rumah untuk kartu. Kantong depan, selalu."}]},
{text:"Membongkar tas sampai isinya tumpah",arah:"paksa",effects:{stres:3,mood:-2},response:[{who:"narasi",text:"Selendang, buku, dan kotak bekal berantakan di bangku, kartunya tetap tidak muncul. Chevyta menepuk saku Mikayla dengan lembut."},{who:"Mikayla",text:"Di saku. Tentu saja di saku. Maaf ya, tas."}]}
]}},
{who:"narasi",text:"Gerbang itu berbunyi dan terbuka. Mikayla memasukkan kartu ke kantong depan dengan upacara kecil yang hanya ia yang tahu."}
]},
{id:"v4c-39-titik-temu",judul:"Titik Temu di Bawah Jam",lokasi:"stasiun",npc:"rani",fase:["semua"],waktu:["siang","sore"],menit:15,quest:{id:"v4c-peta-pulang",tahap:2,judul:"Membaca peta pulang dengan aman",total:3},lines:[
{who:"narasi",text:"Peron sore itu ramai oleh orang pulang kerja, dan Rani yang tadi berjalan di samping Mikayla tiba-tiba hilang ditelan arus manusia. Hanya tas kuningnya yang sesekali terlihat, lalu hilang lagi."},
{who:"narasi",text:"Jantung Mikayla berdegup cepat, tetapi ia teringat pesan ibunya: kalau terpisah, jangan ikut arus. Berhenti di tempat yang jelas dan mudah ditemukan."},
{who:"Mikayla",text:"Jam besar. Aku tunggu di bawah jam besar. Rani pasti ingat, kami pernah janji begitu."},
{choice:{prompt:"Arus penumpang masih mengalir di kedua sisi.",options:[
{text:"Menunggu di bawah jam dan meminta bantuan petugas",arah:"sehat",effects:{mental:4,fokus:3,kelompok:2},response:[{who:"narasi",text:"Petugas mengumumkan nama Rani dengan pengeras suara. Dua menit kemudian tas kuning itu muncul, pemiliknya berlari kecil sambil melambai."},{who:"Rani",text:"Aku juga mau ke jam besar! Ternyata janji kita beneran kepakai."}]},
{text:"Menerobos arus mencari ke segala arah",arah:"paksa",effects:{stres:4,stamina:-2},response:[{who:"narasi",text:"Mikayla hanya berputar dan makin tidak tahu arah. Ia berhenti, mencari jam besar, dan mulai lagi dari rencana yang benar."},{who:"Mikayla",text:"Berhenti dulu. Yang hilang arah tidak boleh menambah kecepatan."}]}
]}},
{who:"narasi",text:"Mereka naik kereta berikutnya, bukan yang direncanakan. Terlambat satu kereta terasa murah sekali dibanding hilang di stasiun."}
]},
{id:"v4c-40-kereta-tertunda",judul:"Pengumuman yang Mengubah Sore",lokasi:"stasiun",fase:["semua"],waktu:["sore"],menit:15,janji:{id:"v4c-janji-kabari-lia",teks:"Mengabari Kak Lia setiap perjalanan latihan berubah dari rencana",hariLagi:1},lines:[
{who:"narasi",text:"Pengeras suara stasiun mengumumkan kereta tertunda, dan seluruh peron menghela napas bersamaan seperti satu orang besar. Mikayla menatap jam: latihan mulai empat puluh menit lagi, dan jaraknya tidak pendek."},
{who:"Mikayla",text:"Kalau aku diam saja, Kak Lia mengira aku tidak datang. Kalau aku kabari, beliau bisa mulai pemanasan tanpa aku."},
{who:"narasi",text:"Ponsel di tangannya terasa berat oleh rasa tidak enak. Mengabari keterlambatan memang tidak menyenangkan, tetapi membiarkan orang menunggu tanpa kabar jauh lebih tidak enak."},
{choice:{prompt:"Layar ponsel itu menyala di tangannya.",options:[
{text:"Mengabari Kak Lia dan Ibu dengan jujur dan singkat",arah:"sehat",effects:{pelatih:3,ibu:2,mental:3},response:[{who:"narasi",text:"Balasan Kak Lia datang cepat: tidak apa-apa, hati-hati di jalan, pemanasan sendiri nanti. Bahu Mikayla turun sejengkal."},{who:"Mikayla",text:"Ternyata yang berat itu menundanya, bukan mengabarinya."}]},
{text:"Berharap kereta datang dan tidak ada yang sadar",arah:"abaikan",effects:{stres:4,pelatih:-1},response:[{who:"narasi",text:"Setiap menit tanpa kabar terasa dua kali lebih panjang. Akhirnya Mikayla tetap mengirim pesan, hanya lebih cemas daripada seharusnya."},{who:"Mikayla",text:"Lain kali kabari di menit pertama. Cemasnya tidak usah ditabung."}]}
]}},
{minigame:"perjalanan",title:"Mengatur Ulang Perjalanan ke Sanggar",difficulty:2},
{who:"narasi",text:"Kereta akhirnya datang. Mikayla tiba terlambat tetapi disambut biasa saja, karena kabar baik memang bisa mendahului orangnya."}
]},
{id:"v4c-41-bunyi-roda",judul:"Irama dari Rel Kereta",lokasi:"stasiun",npc:"salsa",fase:["semua"],waktu:["siang","sore"],menit:10,lines:[
{who:"narasi",text:"Di dalam kereta yang berjalan, bunyi roda di sambungan rel berulang rapi: tak-tak, jeda, tak-tak lagi. Salsa mengetuk lututnya mengikuti, lalu menatap Mikayla dengan mata berbinar."},
{who:"Salsa",text:"Dengar tidak? Keretanya punya ketukan. Kalau relnya lurus, bunyinya rapi. Kalau belok, bunyinya berubah."},
{who:"Mikayla",text:"Kamu bisa menemukan musik di mana saja ya, Sa. Di sanggar, di hujan, sekarang di kereta."},
{who:"Salsa",text:"Musiknya memang di mana-mana. Kita saja yang sering tidak dengarkan karena sibuk lihat ponsel."},
{choice:{prompt:"Kereta melambat mendekati stasiun berikutnya.",options:[
{text:"Mendengarkan dan menepuk pola bunyinya bersama",arah:"sehat",effects:{fokus:3,mood:3,kelompok:2},response:[{who:"narasi",text:"Tepukan mereka pelan, tidak mengganggu penumpang lain. Perjalanan yang biasa berubah jadi latihan telinga yang menyenangkan."},{who:"Salsa",text:"Nanti di sanggar aku ceritakan ke Kak Lia. Kereta juga guru irama."}]},
{text:"Memasang earphone dan menutup semua bunyi",arah:"abaikan",effects:{mood:-1,fokus:-1},response:[{who:"narasi",text:"Salsa tetap mengetuk lututnya sendirian, tetap senang. Mikayla merasa melewatkan sesuatu yang kecil tetapi nyata."},{who:"Mikayla",text:"Eh, tunggu. Aku ikut dengar deh, satu stasiun saja."}]}
]}},
{who:"narasi",text:"Mereka turun sambil masih membawa bunyi tak-tak itu di kepala. Kota yang ramai ternyata tidak selalu berarti bising."}
]},
{id:"v4c-42-tas-berat",judul:"Tangga dan Tas Kostum",lokasi:"stasiun",npc:"chevyta",fase:["semua"],waktu:["sore","malam"],menit:10,lines:[
{who:"narasi",text:"Tangga stasiun terlihat lebih tinggi ketika tas kostum menggantung di bahu Mikayla. Kostum, selendang cadangan, dan kotak bekal kosong ternyata punya berat yang kompak."},
{who:"Chevyta",text:"Sini, Ibu bawa yang satu. Kamu baru selesai tampil, badanmu bukan gerobak."},
{who:"Mikayla",text:"Aku bisa kok, Bu. Ini tas aku, masa Ibu yang bawa terus."},
{who:"Chevyta",text:"Bisa dan harus itu beda, Kayla. Menerima bantuan tidak membuatmu kurang penari."},
{choice:{prompt:"Tangga itu menunggu di depan mereka.",options:[
{text:"Membagi beban dan naik pelan-pelan berdua",arah:"sehat",effects:{ibu:4,fisik:2,mental:2},response:[{who:"narasi",text:"Dengan beban separuh, tangga itu kembali jadi tangga biasa. Di atas, Mikayla masih punya tenaga untuk bercerita soal panggung."},{who:"Chevyta",text:"Nah, cerita itu yang Ibu mau dengar. Bukan napas ngos-ngosan."}]},
{text:"Memaksa membawa semuanya sendiri",arah:"paksa",effects:{stamina:-4,fisik:-2,ibu:-1},response:[{who:"narasi",text:"Di tengah tangga Mikayla berhenti dan menyerahkan satu tas tanpa kata. Chevyta menerimanya tanpa bilang sudah Ibu bilang juga."},{who:"Mikayla",text:"Makasih, Bu. Lain kali aku bagi dari bawah."}]}
]}},
{who:"narasi",text:"Kereta malam itu tidak terlalu ramai. Mikayla menyandarkan kepala sebentar, aman di samping ibunya dan tas-tas yang sudah dibagi adil."}
]},
{id:"v4c-43-mengajari-jalur",judul:"Giliran Mikayla Menjelaskan",lokasi:"stasiun",npc:"dina",fase:["smp"],waktu:["siang","sore"],menit:15,quest:{id:"v4c-peta-pulang",tahap:3,judul:"Membaca peta pulang dengan aman",total:3},lines:[
{who:"narasi",text:"Dina berdiri di depan peta jalur stasiun dengan wajah yang sangat dikenal Mikayla: wajah orang yang melihat semua garis sekaligus. Jarinya melayang, tidak berani menyentuh warna mana pun."},
{who:"Dina",text:"Kak, aku selalu diantar. Sekarang aku mau belajar pulang sendiri yang dekat saja, tapi petanya kayak mi tumpah."},
{who:"Mikayla",text:"Satu warna saja, Din. Itu kata petugas dulu ke aku. Cari warna jalurmu, ikuti pelan-pelan, yang lain anggap tidak ada."},
{who:"Dina",text:"Kalau aku salah naik bagaimana? Aku bisa sampai ujung dunia."},
{choice:{prompt:"Peta besar itu menunggu jari Dina.",options:[
{text:"Menemani Dina membaca jalur dan rencana kalau salah",arah:"sehat",effects:{kelompok:4,fokus:3,mental:2},response:[{who:"narasi",text:"Mereka juga menyusun rencana cadangan: turun di stasiun berikutnya, tanya petugas, kabari rumah. Dina mengangguk makin mantap."},{who:"Dina",text:"Kalau ada rencana salahnya, aku tidak takut mulai."}]},
{text:"Menunjuk kereta yang benar tanpa menjelaskan",arah:"abaikan",effects:{kelompok:-1,fokus:-1},response:[{who:"narasi",text:"Dina naik kereta yang benar hari itu, tetapi besoknya peta itu tetap jadi mi tumpah. Mikayla berjanji mengajarinya sungguhan."},{who:"Mikayla",text:"Besok kita baca petanya bareng ya. Aku tidak mau cuma jadi penunjuk arah."}]}
]}},
{who:"narasi",text:"Dina melambai dari dalam kereta. Mikayla merasa pelajaran petugas stasiun itu baru saja berpindah tangan dengan baik."}
]},
{id:"v4c-44-lampu-pasar-malam",judul:"Lampu Warna di Atas Lapangan",lokasi:"pasar-malam",npc:"chevyta",fase:["semua"],waktu:["malam"],menit:20,quest:{id:"v4c-malam-bersama-ibu",tahap:1,judul:"Malam di pasar malam bersama Ibu",total:3},lines:[
{who:"narasi",text:"Pasar malam di lapangan menyala seperti kotak perhiasan yang tumpah: lampu merah, kuning, hijau, bergoyang pelan ditiup angin. Bau jagung bakar dan suara musik dari wahana bercampur jadi satu sambutan."},
{who:"Chevyta",text:"Kita jalan pelan-pelan saja ya. Tidak harus semua dicoba malam ini. Pasar malamnya tidak akan kabur."},
{who:"Mikayla",text:"Bu, lihat lampu yang itu. Warnanya kayak selendang Kelompok 3 kalau kena lampu panggung. Aku mau foto buat Citra, dia suka warna."},
{who:"Chevyta",text:"Foto boleh. Tapi habis itu ponselnya masuk tas. Malam ini kita lihat pakai mata, bukan cuma layar."},
{choice:{prompt:"Deretan tenda dan wahana terbentang di depan.",options:[
{text:"Memotret sekali lalu menikmati pasar malam sungguhan",arah:"sehat",effects:{ibu:4,mood:4},response:[{who:"narasi",text:"Tanpa layar, suara dan bau pasar malam terasa lebih dekat. Mikayla menggandeng tangan ibunya seperti waktu kecil, dan tidak merasa malu."},{who:"Chevyta",text:"Nah, begini. Ibu kangen jalan sama kamu tanpa jadwal."}]},
{text:"Memotret semuanya sampai lupa melihat",arah:"abaikan",effects:{mood:-2,ibu:-1},response:[{who:"narasi",text:"Galeri ponselnya penuh, tetapi Mikayla tidak ingat rasa jagung bakarnya. Ia memasukkan ponsel ke tas dengan sadar."},{who:"Mikayla",text:"Cukup fotonya. Sekarang giliran aku yang ada di sini."}]}
]}},
{who:"narasi",text:"Lampu-lampu itu bergoyang terus di atas mereka. Malam yang tidak dijadwalkan ternyata bisa jadi yang paling diingat."}
]},
{id:"v4c-45-kerak-telor",judul:"Wajan Kecil Penjual Jajan",lokasi:"pasar-malam",npc:"penjual-jajan",fase:["semua"],waktu:["malam"],menit:15,quest:{id:"v4c-malam-bersama-ibu",tahap:2,judul:"Malam di pasar malam bersama Ibu",total:3},lines:[
{who:"narasi",text:"Di tenda kecil, penjual jajan menuang adonan ke wajan mungil lalu membaliknya menghadap bara dengan gerakan yang sudah ribuan kali ia lakukan. Mikayla menonton seperti menonton tarian lain."},
{who:"Penjual Jajan",text:"Kerak telornya mau yang telur bebek atau ayam, Dek? Yang sabar menunggu, hasilnya lebih renyah."},
{who:"Mikayla",text:"Bapak membalik wajannya rapi banget. Itu latihan berapa lama sampai tidak tumpah?"},
{who:"Penjual Jajan",text:"Bertahun-tahun, Dek. Dulu juga pernah tumpah. Semua yang kelihatan gampang itu pernah susah."},
{choice:{prompt:"Bara api berdesis pelan di bawah wajan.",options:[
{text:"Menunggu dengan sabar dan makan selagi hangat",arah:"sehat",effects:{mood:4,ibu:2,stamina:2},response:[{who:"narasi",text:"Kerak telor itu renyah di pinggir dan gurih di tengah. Mikayla dan ibunya berbagi di bangku plastik sambil menonton orang lalu-lalang."},{who:"Chevyta",text:"Makanan yang ditunggu dengan sabar memang beda rasanya."}]},
{text:"Meminta dibuatkan cepat-cepat",arah:"paksa",effects:{mood:-2,stres:1},response:[{who:"narasi",text:"Penjual itu hanya tersenyum dan tetap bekerja dengan temponya. Mikayla malu sendiri sudah menyuruh bara api terburu-buru."},{who:"Mikayla",text:"Maaf, Pak. Santai saja, kami tidak dikejar apa-apa."}]}
]}},
{who:"narasi",text:"Wajan kecil itu kembali terisi adonan untuk pembeli berikutnya. Mikayla membawa pulang pelajaran tentang tempo, selain perut yang hangat."}
]},
{id:"v4c-46-komidi-putar",judul:"Kuda-Kudaan yang Berputar Pelan",lokasi:"pasar-malam",npc:"chevyta",fase:["semua"],waktu:["malam"],menit:15,lines:[
{who:"narasi",text:"Komidi putar di tengah lapangan berputar dengan musik yang sedikit sumbang tetapi gembira. Anak-anak kecil melambai setiap melewati orang tua mereka, seperti baru pulang dari perjalanan jauh."},
{who:"Chevyta",text:"Kamu mau naik, Kayla? Dulu kamu takut yang kuda, maunya yang bangku saja."},
{who:"Mikayla",text:"Sekarang aku penari, Bu, masa takut muter. Tapi... yang bangku juga enak sih. Bisa lihat semua lampu."},
{who:"Chevyta",text:"Tidak ada yang harus dibuktikan ke komidi putar. Pilih yang membuatmu senang, bukan yang kelihatan berani."},
{choice:{prompt:"Komidi putar melambat untuk penumpang baru.",options:[
{text:"Naik bangku bersama Ibu dan menikmati lampunya",arah:"sehat",effects:{ibu:4,mood:4,mental:2},response:[{who:"narasi",text:"Dari bangku yang berputar pelan, pasar malam terlihat seperti panggung besar tanpa penonton. Chevyta tertawa setiap musiknya sumbang."},{who:"Mikayla",text:"Ternyata senang itu tidak perlu kuda, Bu."}]},
{text:"Memaksa naik wahana paling kencang",arah:"paksa",effects:{stamina:-3,mood:-3},response:[{who:"narasi",text:"Turun dari wahana kencang itu Mikayla pusing dan harus duduk lama. Ibunya membelikan air tanpa mengomel."},{who:"Chevyta",text:"Badanmu sudah bicara. Lain kali dengarkan sebelum naik."}]}
]}},
{who:"narasi",text:"Musik komidi putar terus berputar di belakang mereka. Mikayla berjalan pulang dengan kepala ringan, bukan pusing."}
]},
{id:"v4c-47-gerabah-warna",judul:"Celengan Tanah yang Belum Berwarna",lokasi:"pasar-malam",fase:["semua"],waktu:["malam"],menit:25,lines:[
{who:"narasi",text:"Di tikar panjang, anak-anak mewarnai celengan tanah liat dengan cat air yang warnanya sudah bercampur di palet. Mikayla memilih celengan berbentuk rumah kecil dan duduk bersila di antara anak-anak yang lebih kecil darinya."},
{who:"Chevyta",text:"Rumahnya mau warna apa, Kayla? Ibu tebak ada ungunya, seperti kartu liburmu itu."},
{who:"Mikayla",text:"Atapnya merah, pintunya ungu. Biar yang masuk rumah ini ingat istirahat. Jendelanya kuning, kayak lampu pasar malam."},
{who:"narasi",text:"Anak di sebelahnya menumpahkan cat hijau ke tikar dan menatapnya ngeri. Mikayla menggeser lap ke arahnya tanpa membuat keributan."},
{choice:{prompt:"Cat di atap rumah kecil itu belum kering.",options:[
{text:"Mewarnai pelan dan membantu anak sebelah membersihkan",arah:"sehat",effects:{mood:4,mental:2,ibu:2},response:[{who:"narasi",text:"Rumah kecil itu selesai dengan pintu ungu yang sedikit miring. Anak sebelah menunjukkan celengannya yang hijau semua, bangga sekali."},{who:"Mikayla",text:"Punyamu kayak rumah di dalam hutan. Bagus."}]},
{text:"Terburu-buru sampai warnanya bercampur semua",arah:"abaikan",effects:{mood:-2,fokus:-2},response:[{who:"narasi",text:"Atap merahnya berubah cokelat keruh. Mikayla menatapnya, lalu memutuskan rumah itu tetap dibawa pulang sebagai pengingat."},{who:"Chevyta",text:"Cat juga butuh tempo ya, Kayla. Sama seperti tari."}]}
]}},
{minigame:"batik",title:"Mewarnai Gerabah di Pasar Malam",difficulty:1},
{who:"narasi",text:"Celengan rumah itu dibungkus koran dengan hati-hati. Pintu ungunya akan menghadap kamar Mikayla mulai malam ini."}
]},
{id:"v4c-48-gerimis-tenda",judul:"Gerimis di Atas Tenda Jajan",lokasi:"pasar-malam",npc:"penjual-jajan",fase:["semua"],waktu:["malam"],cuaca:["gerimis","hujan"],menit:15,quest:{id:"v4c-malam-bersama-ibu",tahap:3,judul:"Malam di pasar malam bersama Ibu",total:3},lines:[
{who:"narasi",text:"Gerimis datang tanpa pengumuman, membuat lampu pasar malam berbintik-bintik dan orang-orang berlari kecil mencari tenda. Mikayla dan ibunya berteduh di tenda jajan yang tadi, bersama enam orang asing yang tiba-tiba jadi tetangga."},
{who:"Penjual Jajan",text:"Masuk saja, masuk. Tenda saya kecil tapi hujannya lebih kecil. Yang penting barangnya jangan kena tampias."},
{who:"Mikayla",text:"Bu, celenganku aman di tas. Tapi jalan pulang pasti becek. Kita tunggu reda atau terobos saja?"},
{who:"Chevyta",text:"Kita tunggu sambil minum yang hangat. Hujan gerimis biasanya cuma mampir, tidak menginap."},
{choice:{prompt:"Gerimis mengetuk-ngetuk atap tenda.",options:[
{text:"Berteduh, minum hangat, dan mengobrol dengan penjual",arah:"sehat",effects:{ibu:3,mood:3,mental:2},response:[{who:"narasi",text:"Penjual itu bercerita pasar malam berpindah-pindah lapangan sejak ia muda. Ketika gerimis reda, Mikayla merasa baru saja mendengar sejarah kota dari tenda jajan."},{who:"Penjual Jajan",text:"Hati-hati jalan licin, Dek. Penari kakinya harus dijaga."}]},
{text:"Menerobos gerimis supaya cepat sampai rumah",arah:"paksa",effects:{stamina:-2,mood:-2},response:[{who:"narasi",text:"Baru separuh lapangan, sandal Mikayla sudah penuh lumpur dan celengan di tasnya berguncang. Mereka kembali berteduh juga akhirnya."},{who:"Chevyta",text:"Hujannya menang ronde ini. Tidak apa-apa, kita minum dulu."}]}
]}},
{who:"narasi",text:"Lapangan yang basah memantulkan semua lampu jadi dua kali lebih banyak. Pasar malam sesudah gerimis ternyata lebih cantik daripada sebelumnya."}
]},
{id:"v4c-49-pr-di-rumah-rani",judul:"PR di Meja Makan Rani",lokasi:"rumah-rani",npc:"rani",fase:["semua"],waktu:["siang","sore"],menit:30,quest:{id:"v4c-tugas-berdua",tahap:1,judul:"Menyelesaikan tugas berdua di rumah Rani",total:3},lines:[
{who:"narasi",text:"Meja makan rumah Rani berubah jadi meja belajar: buku terbuka, penggaris, dan segelas teh yang sudah tidak mengepul. Rani menatap soal cerita seperti soal itu baru saja menghinanya secara pribadi."},
{who:"Rani",text:"Soal ini panjang banget, Kayla. Ada kereta, ada jam, ada orang yang entah kenapa beli jeruk banyak sekali. Aku benci orang itu."},
{who:"Mikayla",text:"Kita baca pelan-pelan. Biasanya soal panjang itu cuma soal pendek yang pakai kostum. Cari dulu yang ditanya."},
{who:"Rani",text:"Kamu ngomong kayak Kak Lia versi Matematika. Oke, yang ditanya jam sampai. Jeruknya cuma pengganggu."},
{choice:{prompt:"Soal cerita itu masih memenuhi setengah halaman.",options:[
{text:"Menggarisbawahi yang penting dan mengerjakan bertahap",arah:"sehat",effects:{fokus:4,kelompok:3},response:[{who:"narasi",text:"Begitu pengganggunya disingkirkan, soalnya menyusut jadi dua baris hitungan. Rani menatapnya tidak percaya."},{who:"Rani",text:"Segitu doang? Jeruk-jeruk itu menipuku selama ini."}]},
{text:"Menyalin jawaban Mikayla supaya cepat selesai",arah:"abaikan",effects:{fokus:-3,kelompok:-1},response:[{who:"narasi",text:"Rani menutup bukunya sendiri sebelum menyalin. Ia tahu besok di kelas tidak ada Mikayla di sebelahnya."},{who:"Rani",text:"Jangan deh. Ajarin caranya saja, walau lama."}]}
]}},
{minigame:"belajar",title:"Membedah Soal Cerita Berdua",difficulty:2},
{who:"narasi",text:"Teh yang dingin itu akhirnya diminum juga. PR selesai, dan meja makan kembali jadi meja makan."}
]},
{id:"v4c-50-tanaman-ibu-rani",judul:"Pot-Pot di Teras Rani",lokasi:"rumah-rani",npc:"ibu-rani",fase:["semua"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Teras rumah Rani penuh pot yang tidak ada yang seragam: ember bekas, kaleng biskuit, dan satu pot tanah yang retak tetapi diikat kawat dengan rapi. Ibu Rani menyiramnya satu-satu sambil menyebut nama tiap tanaman seperti menyebut tetangga."},
{who:"Ibu Rani",text:"Yang ini daun pandan, yang itu cabai yang pelit buahnya. Yang di pojok itu Rani yang tanam waktu kecil, sekarang lebih tinggi dari yang menanam."},
{who:"Mikayla",text:"Tante hafal semuanya. Di rumah aku cuma tahu tanaman Ibu yang di dapur, itu pun aku tidak tahu namanya."},
{who:"Ibu Rani",text:"Tanaman itu seperti anak sanggar, Kayla. Ada yang cepat besar, ada yang lama diam saja lalu tiba-tiba berbunga. Yang penting disiram terus, bukan ditarik supaya cepat tinggi."},
{who:"Rani",text:"Ibu kalau ngomong tanaman selalu jadi pelajaran hidup. Tapi anehnya selalu benar."},
{who:"Mikayla",text:"Aku mau ingat yang itu, Tante. Disiram terus, bukan ditarik. Itu berlaku buat anak-anak sanggar juga."},
{who:"Ibu Rani",text:"Nah, kamu sudah dapat intinya. Ini, bawa pulang anakan pandan satu. Taruh di dapur ibumu, biar wangi."},
{who:"narasi",text:"Anakan pandan itu dibungkus tanah basah dan kantong plastik. Mikayla membawanya pulang dengan dua tangan, seperti membawa anggota kelompok yang paling kecil dan paling sabar."}
]},
{id:"v4c-51-ruang-sempit",judul:"Menari Tanpa Menggeser Kursi",lokasi:"rumah-rani",npc:"rani",fase:["semua"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Ruang keluarga Rani tidak besar, dan meja di tengahnya tidak boleh digeser karena baru saja dirapikan. Rani ingin menunjukkan bagian gerakan yang ia lupa, tetapi putaran penuh jelas tidak muat di sana."},
{who:"Rani",text:"Kalau aku muter di sini, aku nabrak lemari. Kalau tidak latihan, besok aku lupa lagi. Rumahku tidak mendukung karierku."},
{who:"Mikayla",text:"Kita latihan tangannya saja, kakinya jalan di tempat. Kak Lia bilang gerakan bisa dipecah. Yang penting urutannya masuk kepala."},
{who:"Rani",text:"Menari versi hemat tempat ya. Oke, kamu hitung, aku yang gerak. Jangan ketawa kalau selendangku kena kipas."},
{choice:{prompt:"Kipas angin berputar tidak jauh dari mereka.",options:[
{text:"Melatih urutan tangan dan hitungan di tempat",arah:"sehat",effects:{fokus:3,kelompok:3,fisik:1},response:[{who:"narasi",text:"Tanpa putaran, Rani justru menemukan bagian yang selalu ia lewati. Ia mengulanginya tiga kali sampai tangannya hafal."},{who:"Rani",text:"Ternyata yang lupa itu tanganku, bukan kakiku. Ketemu juga biang masalahnya."}]},
{text:"Memaksa putaran penuh di ruang sempit",arah:"paksa",effects:{fisik:-2,stres:2},response:[{who:"narasi",text:"Selendang Rani menyapu tumpukan majalah sampai berantakan. Mereka membereskannya sambil tertawa dan kapok."},{who:"Mikayla",text:"Ruangnya sudah bicara. Kita dengarkan ruangnya."}]}
]}},
{who:"narasi",text:"Kursi-kursi tetap di tempatnya, majalah kembali rapi. Latihan kecil itu membuktikan sanggar bisa dibawa pulang, asal tahu ukurannya."}
]},
{id:"v4c-52-singkong-keju",judul:"Bekal dari Dapur Rani",lokasi:"rumah-rani",npc:"ibu-rani",fase:["semua"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Dari dapur rumah Rani keluar piring singkong kukus dengan parutan keju dan susu kental sedikit. Ibu Rani meletakkannya di antara buku-buku seperti menaruh tanda baca yang bisa dimakan."},
{who:"Ibu Rani",text:"Makan dulu, anak-anak penari. Otak yang lapar itu gampang menyerah sama soal Matematika."},
{who:"Mikayla",text:"Makasih, Tante. Di rumah, Ibu juga begitu. Belum selesai cerita, makanan sudah datang duluan."},
{who:"Ibu Rani",text:"Ibu-ibu memang satu tim, Kayla. Kami tahu anak yang bilang tidak lapar biasanya lapar."},
{choice:{prompt:"Singkong hangat itu mengepul di tengah meja.",options:[
{text:"Makan bersama dan meminta resep sederhananya",arah:"sehat",effects:{mood:3,stamina:3,kelompok:2},response:[{who:"narasi",text:"Resepnya ternyata cuma tiga langkah, ditulis Rani di kertas sobekan. Mikayla menyimpannya di buku catatan tari, di antara hitungan dan formasi."},{who:"Rani",text:"Buku tarimu sekarang ada singkongnya. Lengkap sudah."}]},
{text:"Menolak karena merasa merepotkan",arah:"abaikan",effects:{stamina:-2,mood:-1},response:[{who:"narasi",text:"Ibu Rani tetap menaruh satu potong di piring kecil di depan Mikayla, tanpa memaksa. Perut Mikayla akhirnya mengaku lebih jujur daripada mulutnya."},{who:"Mikayla",text:"...Makasih, Tante. Ternyata aku lapar beneran."}]}
]}},
{who:"narasi",text:"Piring itu kosong sebelum soal terakhir selesai. Belajar berdua memang lebih ringan kalau ada dapur yang menjaga."}
]},
{id:"v4c-53-rani-cemas-ulangan",judul:"Rani dan Ulangan Besok",lokasi:"rumah-rani",npc:"rani",fase:["semua"],waktu:["sore","malam"],menit:20,quest:{id:"v4c-tugas-berdua",tahap:2,judul:"Menyelesaikan tugas berdua di rumah Rani",total:3},lines:[
{who:"narasi",text:"Rani membolak-balik buku catatannya terlalu cepat untuk membaca apa pun. Ulangan besok membuat semua halaman terlihat sama pentingnya, yang berarti tidak ada yang benar-benar masuk."},
{who:"Rani",text:"Kayla, kalau aku begadang, aku bisa baca semua. Kopi Ibu ada di dapur. Aku sudah rencana dari tadi."},
{who:"Mikayla",text:"Rani, kamu penari. Kamu tahu badan yang tidak tidur itu menari kayak apa. Otak juga sama, dia cuma tidak kelihatan saja goyangnya."},
{who:"Rani",text:"Tapi kalau aku tidur, ada halaman yang belum kubaca. Halaman itu akan menghantuiku."},
{choice:{prompt:"Buku catatan itu terbuka di halaman yang sama sejak tadi.",options:[
{text:"Membuat ringkasan satu halaman lalu berhenti tepat waktu",arah:"sehat",effects:{kelompok:4,mental:3,fokus:2},response:[{who:"narasi",text:"Satu halaman ringkasan ternyata memuat hampir semuanya. Rani menutup buku dengan bunyi tegas yang mengejutkan dirinya sendiri."},{who:"Rani",text:"Oke. Tidur itu juga belajar. Aku akan pura-pura percaya sampai beneran percaya."}]},
{text:"Menemani begadang sampai semua halaman habis",arah:"paksa",effects:{stamina:-4,mental:-2},response:[{who:"narasi",text:"Jam sebelas, tulisan di buku mulai berenang. Ibu Rani mematikan lampu ruang belajar tanpa negosiasi."},{who:"Ibu Rani",text:"Ulangan itu besok pagi, bukan malam ini. Tidur, dua-duanya."}]}
]}},
{who:"narasi",text:"Mikayla pulang dengan ringkasan yang sama di tasnya. Persahabatan kadang berarti menyuruh teman berhenti, bukan menemaninya tumbang."}
]},
{id:"v4c-54-pulang-sebelum-gelap",judul:"Janji Pulang Sebelum Gelap",lokasi:"rumah-rani",npc:"rani",fase:["semua"],waktu:["sore"],menit:10,quest:{id:"v4c-tugas-berdua",tahap:3,judul:"Menyelesaikan tugas berdua di rumah Rani",total:3},janji:{id:"v4c-janji-jam-pulang",teks:"Pulang dari rumah Rani sebelum gelap atau mengabari Ibu lebih dulu",hariLagi:1},lines:[
{who:"narasi",text:"Langit di jendela rumah Rani sudah oranye ketika tugas terakhir selesai. Rani masih ingin menunjukkan satu video tarian lagi, lalu satu lagi, seperti semua video di dunia mengantre."},
{who:"Rani",text:"Satu lagi saja, Kayla. Yang ini pendek. Terus yang sesudahnya juga pendek. Pokoknya pendek semua."},
{who:"Mikayla",text:"Aku janji sama Ibu pulang sebelum gelap, Ran. Kalau mau lebih lama, aku harus kabari dulu, bukan hilang begitu saja."},
{who:"Rani",text:"Ibumu galak ya soal jam? Ibuku juga. Mereka satu tim, ingat?"}
,
{choice:{prompt:"Langit oranye itu makin gelap di tepinya.",options:[
{text:"Pulang tepat waktu dan menyimpan video untuk besok",arah:"sehat",effects:{ibu:4,mental:2,kelompok:1},response:[{who:"narasi",text:"Rani mengantar sampai pagar dan melambai seperti melepas kereta. Mikayla sampai rumah selagi langit masih punya warna."},{who:"Chevyta",text:"Tepat waktu. Ibu suka janji yang tidak perlu diingatkan."}]},
{text:"Tinggal lebih lama tanpa mengabari",arah:"abaikan",effects:{ibu:-3,stres:3},response:[{who:"narasi",text:"Video ketiga belum selesai ketika ponsel Mikayla bergetar: Ibu bertanya di mana. Rasa senangnya langsung berubah jadi bersalah."},{who:"Mikayla",text:"Aku pulang sekarang, Ran. Lain kali aku kabari dari awal."}]}
]}},
{who:"narasi",text:"Jalan pulang sore itu pendek dan terang. Janji kecil yang ditepati ternyata membuat besok lebih mudah diizinkan."}
]},
{id:"v4c-55-dermaga-pagi",judul:"Ancol Sebelum Ramai",lokasi:"ancol",npc:"chevyta",fase:["semua"],waktu:["pagi"],menit:20,lines:[
{who:"narasi",text:"Pagi hari Ancol masih sepi, lautnya datar seperti belum bangun benar. Perahu-perahu kecil bergoyang di dermaga dan petugas kebersihan menyapu jalan yang sebentar lagi penuh manusia."},
{who:"Chevyta",text:"Enak ya datang pagi. Lautnya seperti punya kita berdua, padahal cuma belum ada yang datang."},
{who:"Mikayla",text:"Bu, dulu waktu festival, tempat ini ramai banget sampai aku tidak dengar lautnya. Sekarang lautnya yang paling keras."},
{who:"Chevyta",text:"Tempat yang sama bisa jadi dua tempat, tergantung jamnya. Kayak sanggar sebelum dan sesudah anak-anak datang."},
{choice:{prompt:"Dermaga panjang itu kosong sampai ujung.",options:[
{text:"Berjalan pelan sampai ujung sambil bercerita",arah:"sehat",effects:{ibu:4,mood:3,mental:2},response:[{who:"narasi",text:"Di ujung dermaga mereka diam sebentar, tidak perlu mengisi semua sunyi dengan kata. Angin pagi membawa bau garam yang bersih."},{who:"Mikayla",text:"Kita harus sering-sering begini, Bu. Tanpa acara, tanpa jadwal."}]},
{text:"Berlari sampai ujung supaya sekalian olahraga",arah:"paksa",effects:{stamina:-3,ibu:-1},response:[{who:"narasi",text:"Mikayla sampai di ujung dengan napas pendek dan ibunya tertinggal jauh di belakang. Ia berjalan kembali dengan malu."},{who:"Chevyta",text:"Pagi ini bukan latihan, Kayla. Pagi ini jalan-jalan."}]}
]}},
{who:"narasi",text:"Ketika pengunjung pertama mulai datang, mereka sudah dalam perjalanan pulang. Laut pagi itu tinggal di kepala Mikayla sepanjang hari."}
]},
{id:"v4c-56-burung-dan-bekal",judul:"Burung yang Mengincar Bekal",lokasi:"ancol",npc:"salsa",fase:["semua"],waktu:["siang","sore"],menit:15,lines:[
{who:"narasi",text:"Seekor burung laut berdiri tidak jauh dari tikar mereka dengan sikap sangat sopan dan mata yang jelas-jelas mengincar roti Salsa. Setiap Salsa menoleh, burung itu pura-pura melihat laut."},
{who:"Salsa",text:"Kayla, burung itu mengintai rotiku. Dia pikir aku tidak sadar. Aktingnya bagus, tapi aku penari, aku tahu akting."},
{who:"Mikayla",text:"Jangan dikasih roti ya, Sa. Kata papan di sana, makanan manusia tidak bagus buat mereka. Dia cuma tidak bisa baca papan."},
{who:"Salsa",text:"Kasihan sih. Tapi oke, aku akan makan rotiku dengan perasaan bersalah yang wajar."},
{choice:{prompt:"Burung itu maju selangkah, lalu pura-pura diam.",options:[
{text:"Menutup bekal dan membiarkan burung mencari makan alaminya",arah:"sehat",effects:{mental:2,mood:3,kelompok:2},response:[{who:"narasi",text:"Burung itu akhirnya terbang ke arah air dan menyambar sesuatu yang memang makanannya. Salsa bertepuk tangan kecil."},{who:"Salsa",text:"Tuh kan, dia bisa sendiri. Rotiku selamat, burungnya juga."}]},
{text:"Melempar remah roti karena kasihan",arah:"abaikan",effects:{mood:-1,fokus:-1},response:[{who:"narasi",text:"Satu remah mengundang lima burung lain dalam hitungan detik. Tikar mereka berubah jadi rapat burung yang ribut."},{who:"Mikayla",text:"Papan larangan itu ternyata tahu apa yang dia bicarakan."}]}
]}},
{who:"narasi",text:"Bekal habis dengan tenang sesudah itu. Burung pertama masih sesekali lewat, mungkin masih berharap, mungkin cuma lewat."}
]},
{id:"v4c-57-peta-kawasan",judul:"Peta Besar di Pintu Ancol",lokasi:"ancol",npc:"pelatih",fase:["semua"],waktu:["siang"],menit:15,lines:[
{who:"narasi",text:"Peta kawasan di dekat pintu masuk menunjukkan Ancol jauh lebih besar daripada panggung dan pantai yang Mikayla kenal. Ada danau, pasar seni, dan jalan-jalan melengkung yang belum pernah ia lewati."},
{who:"Kak Lia",text:"Kita selalu datang untuk tampil lalu pulang. Hari ini tidak ada jadwal. Menurutmu kita mulai dari mana, Kayla?"},
{who:"Mikayla",text:"Pasar seni, Kak. Aku mau lihat orang membuat sesuatu dengan tangan. Terus danau kalau masih ada tenaga."},
{who:"Kak Lia",text:"Kalau masih ada tenaga. Kakak suka kalimat itu. Dulu kamu tidak pernah bilang begitu."},
{choice:{prompt:"Peta besar itu penuh kemungkinan.",options:[
{text:"Memilih dua tempat dan menyisakan waktu pulang",arah:"sehat",effects:{pelatih:3,mood:3,fokus:2},response:[{who:"narasi",text:"Dua tempat yang dinikmati sungguhan mengalahkan enam tempat yang dilewati berlari. Di pasar seni Mikayla menonton pengrajin bekerja lama sekali."},{who:"Mikayla",text:"Tangan orang yang ahli itu kayak menari juga ya, Kak."}]},
{text:"Berusaha mengelilingi semuanya dalam sehari",arah:"paksa",effects:{stamina:-4,mood:-2},response:[{who:"narasi",text:"Di tempat keempat, kaki Mikayla sudah protes dan semua pemandangan terlihat sama. Kak Lia mengajak duduk dan minum."},{who:"Kak Lia",text:"Ancol tidak akan pindah, Kayla. Kita bisa kembali."}]}
]}},
{minigame:"foto",title:"Memotret Sudut Ancol yang Tenang",difficulty:1},
{who:"narasi",text:"Peta itu ditinggalkan dengan dua tempat tercoret di kepala. Sisanya jadi alasan untuk datang lagi, bukan utang."}
]},
{id:"v4c-58-kapal-jauh",judul:"Kapal di Garis Cakrawala",lokasi:"ancol",fase:["smp"],waktu:["sore"],menit:15,lines:[
{who:"narasi",text:"Jauh di laut, sebuah kapal besar bergerak begitu pelan sampai Mikayla harus menandainya dengan tiang lampu untuk membuktikan kapal itu sungguhan berpindah. Sore itu ia duduk sendiri sebentar di bangku menghadap air, buku jurnal terbuka di pangkuan."},
{who:"Mikayla",text:"Kapal sebesar itu saja kelihatan diam kalau dari jauh. Mungkin latihanku juga begitu. Dari hari ke hari rasanya tidak bergerak, padahal sudah jauh."},
{who:"narasi",text:"Ia menulis kalimat itu di jurnalnya, lalu di bawahnya menulis hal-hal kecil yang dulu tidak bisa ia lakukan: masuk sanggar tanpa takut, menghitung musik sendiri, memimpin pemanasan, bilang pada Kak Lia kalau badan lelah."},
{who:"Mikayla",text:"Wah. Kalau ditulis begini, ternyata kapalnya sudah jalan jauh juga."},
{who:"narasi",text:"Angin membalik halaman jurnalnya ke catatan lama yang tulisannya masih seperti anak kecil. Mikayla tidak menutupnya buru-buru. Anak kecil itu yang membawanya sampai ke bangku ini, dan ia berterima kasih padanya dengan cara yang tidak perlu diucapkan keras-keras."},
{who:"narasi",text:"Ketika ibunya memanggil dari kejauhan, kapal itu sudah melewati tiang lampu penandanya. Mikayla menutup jurnal dan berlari kecil menyusul, ringan seperti halaman yang baru selesai ditulis."}
]},
{id:"v4c-59-bayangan-pohon",judul:"Panggung dari Bayangan Pohon",lokasi:"taman",npc:"citra",fase:["smp"],waktu:["sore"],menit:20,quest:{id:"v4c-sudut-taman",tahap:1,judul:"Sudut taman Kelompok 3",total:3},lines:[
{who:"narasi",text:"Bayangan pohon besar di taman membentuk lingkaran teduh yang hampir sempurna, dan Citra langsung menyebutnya panggung alami. Rumput di bawahnya empuk, tidak seperti lantai sanggar yang jujur dan keras."},
{who:"Citra",text:"Kak, kita latihan di sini saja sesekali. Penontonnya pohon, tidak ada yang menghakimi. Burung paling-paling ikut bunyi."},
{who:"Mikayla",text:"Gerak ringan saja ya, rumput itu tidak rata. Kaki penari tidak boleh kaget sama lubang tersembunyi."},
{who:"Citra",text:"Oke, tangan dan selendang saja. Kakiku jadi penonton hari ini."},
{choice:{prompt:"Lingkaran teduh itu menunggu di tengah taman.",options:[
{text:"Berlatih gerak tangan dan napas di bawah pohon",arah:"sehat",effects:{kelompok:3,mood:4,mental:2},response:[{who:"narasi",text:"Angin ikut menggerakkan selendang mereka, kadang membantu, kadang mengacaukan dengan lucu. Citra tertawa lebih banyak daripada latihan biasanya."},{who:"Citra",text:"Pohon ini pelatih yang baik, Kak. Dia tidak pernah bilang ulangi."}]},
{text:"Memaksa latihan putaran penuh di rumput",arah:"paksa",effects:{fisik:-3,stres:2},response:[{who:"narasi",text:"Satu lubang kecil membuat Citra goyah dan duduk mendadak. Ia tidak apa-apa, tetapi Mikayla langsung menghentikan putaran."},{who:"Mikayla",text:"Rumput bukan lantai. Kita hormati bedanya."}]}
]}},
{minigame:"improvisasi-selendang",title:"Selendang dan Angin Taman",difficulty:1},
{who:"narasi",text:"Bayangan pohon itu bergeser pelan mengikuti sore. Mereka pulang sebelum panggung alaminya bubar sama sekali."}
]},
{id:"v4c-60-bangku-jurnal",judul:"Bangku yang Jadi Meja Tulis",lokasi:"taman",fase:["smp"],waktu:["sore"],menit:15,quest:{id:"v4c-sudut-taman",tahap:2,judul:"Sudut taman Kelompok 3",total:3},janji:{id:"v4c-janji-jurnal-taman",teks:"Menulis jurnal seminggu sekali di bangku taman",hariLagi:7},lines:[
{who:"narasi",text:"Bangku taman yang menghadap kolam kecil itu sudah tiga kali jadi tempat Mikayla menulis jurnal tanpa direncanakan. Sore ini ia sadar bangku itu diam-diam sudah jadi miliknya, seperti kursi langganan di kelas."},
{who:"Mikayla",text:"Aneh, di kamar aku malah susah nulis. Di sini ada suara air, orang lewat, tapi kepalaku lebih rapi."},
{who:"narasi",text:"Halaman jurnalnya hari ini tentang hal yang belum beres: jadwal yang bentrok, teman yang masih cemas, gerakan yang belum halus. Menuliskannya tidak menyelesaikan apa-apa, tetapi memindahkannya dari kepala ke kertas."},
{choice:{prompt:"Kolam kecil itu beriak ditiup angin sore.",options:[
{text:"Menulis sampai kepala ringan lalu menutup jurnal",arah:"sehat",effects:{mental:4,mood:3,fokus:2},response:[{who:"narasi",text:"Masalah-masalah itu tetap ada, tetapi ukurannya jadi wajar. Mikayla menulis janji kecil di pojok halaman: kembali ke bangku ini seminggu lagi."},{who:"Mikayla",text:"Bangku ini terapi yang tidak pakai janji temu."}]},
{text:"Menulis sambil terus memeriksa ponsel",arah:"abaikan",effects:{fokus:-2,mental:-1},response:[{who:"narasi",text:"Tiga kalimat, lima kali melihat layar. Mikayla akhirnya memasukkan ponsel ke dasar tas dan mulai lagi dari awal."},{who:"Mikayla",text:"Jurnalnya kalah saing sama notifikasi. Kita jauhkan saingannya."}]}
]}},
{who:"narasi",text:"Ia pulang sebelum taman gelap. Bangku itu tinggal sendiri menghadap kolam, menunggu minggu depan dengan sabar."}
]},
{id:"v4c-61-buku-sapa-penuh",judul:"Halaman Terakhir Buku Sapa",lokasi:"taman",npc:"dina",fase:["smp"],waktu:["sore"],menit:20,quest:{id:"v4c-buku-sapa",tahap:3,judul:"Buku sapa Kelompok 3",total:3},lines:[
{who:"narasi",text:"Buku sapa Kelompok 3 yang dimulai dari jam datang Dina kini hampir penuh: ada kartu untuk yang sakit, gambar formasi Citra, dan daftar pertanyaan yang dulu tidak berani ditanyakan keras-keras."},
{who:"Dina",text:"Kak, halaman pertamanya jam pintu dibuka. Aku yang dulu takut kepagian. Sekarang aku yang menulis jadwal buat anak baru."},
{who:"Citra",text:"Buku ini kayak foto kelompok, tapi isinya cara kita saling menolong. Halaman terakhirnya buat apa, Kak?"},
{who:"Mikayla",text:"Buat yang belum datang. Anak berikutnya yang mengintip di pintu sanggar dan mengira dia sendirian yang takut."},
{choice:{prompt:"Halaman terakhir itu masih kosong dan bersih.",options:[
{text:"Menulis surat sambutan bersama untuk anggota berikutnya",arah:"sehat",effects:{kelompok:5,mental:3,mood:3},response:[{who:"narasi",text:"Dina menulis jam dan nomor yang boleh ditanya, Citra menggambar orang-orangan melambai, Mikayla menulis kalimat terakhir: takut itu boleh, kamu tetap ditunggu."},{who:"Dina",text:"Kalau dulu aku baca ini, aku tidak akan menunggu sendirian di undakan."}]},
{text:"Menyimpan buku itu sebagai kenangan saja",arah:"abaikan",effects:{kelompok:-1,mood:-1},response:[{who:"narasi",text:"Buku itu terasa terlalu hidup untuk jadi kenangan. Citra sudah menggambar di pojok halaman sebelum ada yang memutuskan."},{who:"Citra",text:"Ups. Tanganku jalan sendiri. Berarti bukunya memang belum selesai."}]}
]}},
{who:"narasi",text:"Buku sapa kedua akan dimulai minggu depan. Yang pertama tinggal di sanggar, di rak yang bisa dijangkau anak paling kecil sekalipun."}
]},
{id:"v4c-62-sudut-taman",judul:"Sudut Taman Kelompok 3",lokasi:"taman",npc:"citra",fase:["smp"],waktu:["sore"],menit:20,quest:{id:"v4c-sudut-taman",tahap:3,judul:"Sudut taman Kelompok 3",total:3},lines:[
{who:"narasi",text:"Pohon besar, bangku jurnal, dan kolam kecil itu akhirnya punya nama di antara mereka: sudut taman Kelompok 3. Sore ini mereka datang bukan untuk latihan, melainkan untuk piknik kecil sesudah minggu yang panjang."},
{who:"Citra",text:"Aku bawa roti, Dina bawa buah yang sudah dipotong rapi banget, Kak Mikayla bawa apa?"},
{who:"Mikayla",text:"Aku bawa singkong keju, resep Ibu Rani. Dan tikar. Ketua kelompok harus berguna juga di luar sanggar."},
{who:"Dina",text:"Kak, ini tidak apa-apa kan, kumpul tanpa latihan? Dulu aku kira kelompok itu cuma buat menari."},
{choice:{prompt:"Tikar terbentang di bawah pohon besar.",options:[
{text:"Piknik santai dan bercerita di luar soal tari",arah:"sehat",effects:{kelompok:5,mood:4,mental:3},response:[{who:"narasi",text:"Mereka bicara soal sekolah, kucing tetangga, dan cita-cita yang berubah-ubah. Tari hanya muncul sesekali, seperti teman yang tidak perlu selalu jadi pusat."},{who:"Dina",text:"Ternyata aku suka kalian juga waktu tidak menari."}]},
{text:"Mengubah piknik jadi latihan tambahan",arah:"paksa",effects:{kelompok:-3,mood:-3},response:[{who:"narasi",text:"Wajah Citra dan Dina langsung padam seperti lampu yang dimatikan. Mikayla buru-buru duduk dan mengambil roti."},{who:"Mikayla",text:"Bercanda. Tikar ini zona bebas hitungan. Makan."}]}
]}},
{who:"narasi",text:"Sore turun pelan di sudut taman itu. Kelompok 3 pulang dengan tikar dilipat dan perut kenyang, lebih kompak daripada latihan mana pun bisa membuat mereka."}
]}
];
