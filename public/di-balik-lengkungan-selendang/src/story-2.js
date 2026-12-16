window.STORY_PART2 = [
{id:6,title:"Belajar Mendengar Tubuh",subtitle:"Kelas 5 — pemulihan dan keberanian untuk berhenti",scenes:[
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"sedih"}],lines:[
{who:"narasi",text:"Pagi pertama tanpa jadwal latihan terasa lebih sunyi daripada kamar kosong. Selendang Mikayla terlipat rapi di kursi, tetapi rapi itu justru mengganggu, seolah benda yang biasanya hidup di tangannya kini hanya menjadi pajangan."},
{who:"narasi",text:"Ia sudah terbangun pada jam yang sama seperti biasanya. Tubuhnya hafal rutinitas, tetapi rasa nyeri yang kemarin memaksanya berhenti masih mengingatkannya bahwa hafal bukan berarti sanggup. Mikayla duduk lama di tepi tempat tidur, menatap lantai."},
{who:"Mikayla",text:"Kalau aku diam terus, nanti aku ketinggalan. Kalau aku gerak, katanya salah. Terus aku harus apa?"},
{who:"narasi",text:"Tidak ada yang menjawab. Di luar kamar, suara sendok beradu dengan gelas. Ibu sudah bangun. Mikayla ingin keluar dengan wajah biasa saja, tetapi ia juga tahu Ibu akan bertanya apakah nyerinya sudah berkurang, dan pertanyaan itu terasa seperti ujian."},
{who:"narasi",text:"Selama ini Mikayla menyukai ujian yang jawabannya bisa ia latih. Hafalkan gerakan, ulangi sampai bersih, tersenyum pada hitungan yang tepat. Pemulihan tidak bekerja seperti itu. Tidak ada hitungan delapan yang membuat tubuh tiba-tiba kembali seperti semula."},
{who:"Mikayla",text:"Cuma gerak pelan saja harusnya boleh, kan? Biar tanganku nggak lupa."},
{who:"narasi",text:"Ia mengangkat tangan perlahan, membentuk lengkungan yang sangat ia kenal. Gerakan kecil itu membuat dadanya sesak, bukan karena sakit, melainkan karena rindu yang datang terlalu cepat. Baru sehari berhenti, ia sudah merasa jauh dari sanggar."},
{choice:{prompt:"Mikayla ingin membuktikan dirinya masih bisa. Apa yang ia lakukan pagi ini?",options:[
{text:"Berhenti setelah gerakan ringan dan mencatat rasanya",arah:"sehat",effects:{fisik:4,mental:3,motivasi:2},flag:"catatan_pemulihan",response:[{who:"narasi",text:"Mikayla mengambil buku tulis lama dan menulis tanggal, rasa nyeri, dan gerakan ringan yang baru ia coba. Tulisan itu tidak membuatnya sembuh, tetapi memberi bentuk pada sesuatu yang tadinya hanya berputar di kepala."},{who:"Mikayla",text:"Oke. Hari ini bukan hari latihan. Hari ini hari ngecek badan."},{who:"narasi",text:"Ia menutup buku itu dengan perasaan aneh. Masih sedih, tetapi tidak lagi sepenuhnya tidak berdaya."}]},
{text:"Mengulang satu rangkaian penuh diam-diam di kamar",arah:"paksa",effects:{fisik:-7,mental:-3,motivasi:2},flag:"latihan_diam_diam",response:[{who:"narasi",text:"Awalnya gerakan itu terasa seperti pulang. Lalu nyeri datang lagi, lebih tegas dari kemarin, dan Mikayla berhenti di tengah hitungan dengan napas tertahan. Ia duduk cepat-cepat sebelum Ibu mendengar."},{who:"Mikayla",text:"Nggak apa-apa. Tadi cuma kaget saja."},{who:"narasi",text:"Ia mengatakannya kepada kamar kosong, dan bahkan kamar kosong pun sepertinya tidak percaya."}]},
{text:"Menolak sarapan dan mengurung diri karena kesal",arah:"konflik",effects:{ibu:-5,mental:-5,fisik:-2},response:[{who:"Chevyta",text:"Mikayla, makan dulu. Badan kamu butuh tenaga buat pulih."},{who:"Mikayla",text:"Buat apa? Latihan juga nggak boleh."},{who:"narasi",text:"Pintu kamar tidak dibanting. Kesunyian sesudahnya justru lebih berat, dan Mikayla menyesal sebelum ia mau mengakuinya."}]}
]}},
{who:"narasi",text:"Di meja makan, Ibu tidak langsung membahas sanggar. Ia menuangkan teh hangat dan menanyakan PR sekolah, seolah hari itu hari biasa. Mikayla semula curiga, lalu sadar mungkin Ibu juga sedang belajar: bagaimana menolong anak yang tidak mau merasa ditolong."},
{who:"Chevyta",text:"Ibu tahu kamu takut ketinggalan. Tapi istirahat itu bukan berhenti jadi penari, Mikayla."},
{who:"Mikayla",text:"Teman-teman tetap latihan. Mereka bakal hafal duluan, terus aku masuk lagi kayak anak baru."},
{who:"Chevyta",text:"Kamu pernah jadi anak baru dan kamu bisa. Yang Ibu takutkan bukan kamu tertinggal satu gerakan. Ibu takut kamu menganggap sakit itu musuh yang harus dilawan sendirian."},
{who:"narasi",text:"Mikayla mengaduk tehnya sampai gula yang sudah larut pun tidak punya alasan untuk diaduk lagi. Ia ingin membantah, tetapi kalimat Ibu terlalu dekat dengan yang ia rasakan."}
]},
{bg:"sanggar-sepi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"sedih"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Beberapa hari kemudian Mikayla datang ke sanggar hanya untuk menonton. Keputusan itu terdengar dewasa saat diucapkan di rumah. Di depan pintu sanggar, dengan musik bocor dari celah jendela, keputusan itu terasa seperti hukuman yang ia pilih sendiri."},
{who:"narasi",text:"Rani dan Salsa sedang mengulang bagian yang Mikayla kenal betul. Ia tahu kapan kepala harus menoleh, kapan selendang harus ditahan sepersekian detik lebih lama. Mengetahui tanpa bisa melakukan ternyata punya rasa sakitnya sendiri."},
{who:"Rani",text:"Mikayla! Akhirnya datang. Salsa dari kemarin bilang lantai sanggar kangen sama kamu."},
{who:"Salsa",text:"Aku nggak bilang gitu. Aku bilang tempatmu kosong, terus Rani nangis dikit."},
{who:"Rani",text:"Itu keringat. Latihan kami berat, tahu."},
{who:"narasi",text:"Mikayla tertawa, dan tawa itu mengejutkannya. Ia kira datang ke sanggar hanya akan membuatnya sedih. Ternyata teman-temannya masih teman-temannya, bahkan ketika ia duduk di pinggir dengan botol minum dan tanpa selendang."},
{who:"Kak Lia",text:"Bagus kamu datang. Hari ini tugasmu bukan menari. Tugasmu melihat. Penari yang baik juga belajar dari pinggir ruangan."},
{who:"Mikayla",text:"Melihat saja rasanya lama banget, Kak."},
{who:"Kak Lia",text:"Memang. Tapi coba perhatikan napas mereka sebelum berputar. Dulu kamu sering menahan napas di bagian itu. Dari sini kelihatan jelas."},
{who:"narasi",text:"Mikayla memperhatikan. Benar saja, bahu Rani naik sebelum putaran, dan Salsa selalu menarik napas terlalu cepat. Hal-hal kecil yang tidak pernah ia sadari ketika ia sendiri sibuk menghitung. Pinggir ruangan, ternyata, juga punya pelajaran."},
{choice:{prompt:"Latihan memasuki bagian favorit Mikayla. Ia duduk di pinggir. Apa yang ia lakukan?",options:[
{text:"Mencatat detail gerakan dan napas teman-temannya",arah:"sehat",effects:{mental:4,pelatih:3,motivasi:3},flag:"belajar_dari_pinggir",response:[{who:"narasi",text:"Buku catatan Mikayla terisi panah, hitungan, dan pengingat kecil: jangan tahan napas, bahu turun, selendang jangan ditarik. Ia pulang membawa sesuatu, bukan hanya rasa tertinggal."},{who:"Kak Lia",text:"Itu baru penari. Badan istirahat, mata tetap belajar."},{who:"Mikayla",text:"Mataku capek juga, Kak. Tapi capek yang enak."}]},
{text:"Pulang lebih awal tanpa pamit karena tidak tahan menonton",arah:"abaikan",effects:{kelompok:-5,pelatih:-4,mental:-2},flag:"pergi_tanpa_pamit",response:[{who:"narasi",text:"Mikayla menyelinap keluar saat musik masih bermain. Di jalan pulang ia merasa lega selama lima menit, lalu bersalah selama sisa perjalanan. Ponsel Ibu bergetar: Rani bertanya Mikayla ke mana."},{who:"Mikayla",text:"Bilang saja aku capek, Bu."},{who:"narasi",text:"Itu tidak sepenuhnya bohong. Itu juga tidak sepenuhnya jujur."}]},
{text:"Ikut berdiri dan mencoba bagian itu sekali saja",arah:"paksa",effects:{fisik:-6,pelatih:-3,motivasi:2},response:[{who:"narasi",text:"Musik belum selesai ketika Kak Lia menghentikan latihan. Bukan dengan marah, melainkan dengan suara tenang yang membuat seluruh ruangan ikut diam."},{who:"Kak Lia",text:"Sekali saja itu kalimat yang membuat kamu cedera, Mikayla. Duduk lagi, ya."},{who:"narasi",text:"Mikayla duduk. Wajahnya panas, dan nyeri kecil yang muncul terasa seperti teguran kedua."}]}
]}},
{who:"narasi",text:"Sesudah latihan, Rani duduk di sebelah Mikayla sambil membuka ikat rambutnya. Salsa menyodorkan permen dari tasnya, lalu menariknya kembali dengan wajah serius yang jelas dibuat-buat."},
{who:"Salsa",text:"Syaratnya satu. Kamu nggak boleh bilang kami bakal ninggalin kamu. Kami ini setia, kayak selendang yang nggak pernah hilang."},
{who:"Rani",text:"Selendangku hilang dua kali."},
{who:"Salsa",text:"Itu karena kamu, bukan karena selendangnya."},
{who:"narasi",text:"Mikayla tertawa lagi. Di dalam tawa itu ada rasa terima kasih yang tidak ia ucapkan. Anak kelas lima tidak selalu punya kalimat untuk hal-hal besar, tetapi ia menyimpan permen itu sampai di rumah, seolah itu janji kecil."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pemulihan berjalan seperti antrean panjang di loket yang hanya dibuka satu. Ada hari ketika Mikayla bangun dan merasa jauh lebih baik, lalu sore harinya nyeri kecil kembali mengingatkannya untuk tidak sombong. Ada hari ketika ia bosan setengah mati."},
{who:"narasi",text:"Ibu membuat jadwal sederhana di kertas dan menempelnya di kulkas: tidur cukup, makan teratur, gerakan ringan sesuai anjuran, dan tidak ada latihan diam-diam. Poin terakhir ditulis dengan huruf lebih besar. Mikayla pura-pura tidak melihatnya.",jika:"latihan_diam_diam"},
{who:"narasi",text:"Ibu membuat jadwal sederhana di kertas dan menempelnya di kulkas: tidur cukup, makan teratur, gerakan ringan sesuai anjuran, dan waktu khusus untuk mengeluh. Poin terakhir membuat Mikayla tertawa pertama kali minggu itu.",tanpa:"latihan_diam_diam"},
{who:"Chevyta",text:"Ibu juga salah kemarin. Ibu terlalu sering nanya kamu sudah sembuh belum. Itu pasti bikin kamu tertekan."},
{who:"Mikayla",text:"Iya. Kayak ada yang nungguin aku cepat-cepat beres."},
{who:"Chevyta",text:"Maaf ya. Ibu cemas, tapi cemasnya Ibu bukan tugas kamu buat diselesaikan."},
{who:"narasi",text:"Mikayla menatap Ibunya lama. Selama ini ia mengira orang dewasa selalu tahu caranya. Ternyata Ibu juga bisa keliru, lalu memperbaikinya tanpa drama. Itu pelajaran yang diam-diam menempel lebih kuat daripada nasihat mana pun."},
{who:"Mikayla",text:"Aku juga kadang bilang nggak sakit padahal sakit. Soalnya aku takut dilarang lebih lama."},
{who:"Chevyta",text:"Kalau begitu kita sama-sama belajar jujur. Kamu soal badanmu, Ibu soal cemasnya Ibu."},
{choice:{prompt:"Sore itu nyeri Mikayla muncul lagi setelah hari yang terasa baik. Apa yang ia katakan?",options:[
{text:"Jujur kepada Ibu dan mengurangi kegiatan hari itu",arah:"sehat",effects:{fisik:4,ibu:4,mental:3},flag:"jujur_soal_nyeri",response:[{who:"Mikayla",text:"Bu, hari ini agak nyeri lagi. Aku nggak mau pura-pura nggak apa-apa."},{who:"Chevyta",text:"Terima kasih sudah bilang. Kita pelankan hari ini, bukan berarti kita mundur."},{who:"narasi",text:"Anehnya, mengaku membuat nyeri itu terasa lebih kecil. Bukan hilang, hanya tidak lagi harus ia tanggung sendirian."}]},
{text:"Menyembunyikannya agar jadwal kembali tidak ditunda",arah:"paksa",effects:{fisik:-6,mental:-4,ibu:-2},flag:"sembunyi_nyeri",response:[{who:"narasi",text:"Mikayla tersenyum setiap Ibu menoleh dan mengendurkan wajahnya setiap Ibu berbalik. Akting itu melelahkan lebih dari latihan mana pun yang pernah ia jalani."},{who:"Mikayla",text:"Besok juga hilang. Pasti."},{who:"narasi",text:"Tubuhnya tidak menandatangani janji itu."}]},
{text:"Menyalahkan Ibu karena jadwal pemulihan terasa mengekang",arah:"konflik",effects:{ibu:-6,mental:-4},response:[{who:"Mikayla",text:"Ibu sih yang bikin aku berhenti lama banget. Coba dari dulu aku tetap latihan."},{who:"narasi",text:"Ibu terdiam. Mikayla tahu kalimat itu tidak adil bahkan sebelum selesai ia ucapkan, tetapi kesal memang sering mencari alamat yang salah."},{who:"Chevyta",text:"Kamu boleh kesal. Tapi jangan ubah kesal jadi tuduhan, ya."}]}
]}},
{who:"narasi",text:"Malamnya, Mikayla membuka buku catatannya. Halaman-halamannya tidak berisi kemenangan. Isinya tanggal, rasa badan, gerakan ringan, dan sesekali gambar selendang kecil di pinggir. Namun ketika dibaca berurutan, halaman itu menunjukkan sesuatu yang tidak terasa dari hari ke hari: ia bergerak maju, pelan sekali."},
{who:"Mikayla",text:"Pelan juga maju, kan?"},
{who:"narasi",text:"Ia menulis kalimat itu di halaman terakhir, lalu menggarisbawahinya dua kali. Bukan karena ia sudah percaya sepenuhnya. Justru karena ia butuh membacanya lagi besok."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Hari kembali latihan akhirnya datang, tetapi tidak seperti adegan film. Tidak ada musik megah. Kak Lia hanya berkata Mikayla boleh ikut pemanasan dan sebagian latihan, lalu berhenti sebelum lelah. Kata sebagian itu dulu akan terasa seperti hinaan. Kini terasa seperti pintu yang dibuka hati-hati."},
{who:"Kak Lia",text:"Aturannya jelas. Kalau badanmu bilang cukup, kamu berhenti. Bukan menunggu Kakak yang menyuruh. Mengerti?"},
{who:"Mikayla",text:"Mengerti, Kak."},
{who:"Rani",text:"Aku jadi pengawas. Kalau Mikayla mulai sok kuat, aku tiup peluit."},
{who:"Salsa",text:"Kamu nggak punya peluit."},
{who:"Rani",text:"Aku bisa bersiul. Jelek sih, tapi efektif."},
{who:"narasi",text:"Pemanasan dimulai. Mikayla bergerak lebih pelan dari biasanya, memperhatikan setiap sendi seperti memeriksa teman lama satu per satu. Ada rasa canggung, ada rasa takut, tetapi di bawah keduanya ada kegembiraan yang bergetar pelan: ia kembali."},
{who:"narasi",text:"Ketika musik dimainkan, tubuhnya mengingat lebih banyak daripada yang ia khawatirkan. Tidak semuanya. Satu peralihan terasa asing, dan Mikayla tertinggal setengah hitungan. Dulu ia akan mengulanginya sepuluh kali saat itu juga."},
{choice:{prompt:"Satu peralihan gerakan terasa asing dan Mikayla tertinggal. Apa yang ia lakukan?",options:[
{text:"Meminta Kak Lia mengulang pelan satu kali, lalu istirahat",arah:"sehat",effects:{fisik:3,pelatih:4,mental:3},response:[{who:"Kak Lia",text:"Bagus. Minta diulang itu bukan lemah. Itu cara belajar yang benar."},{who:"narasi",text:"Peralihan itu dijelaskan tanpa musik, pelan-pelan, sampai Mikayla mengangguk. Ia duduk sesudahnya, dan untuk pertama kalinya duduk tidak terasa seperti kalah."},{who:"Mikayla",text:"Ternyata berhenti sendiri rasanya beda."}]},
{text:"Mengulanginya berkali-kali sampai menyusul teman-teman",arah:"paksa",effects:{fisik:-8,mental:-3,motivasi:2},flag:"kambuh_ringan",response:[{who:"narasi",text:"Pengulangan keempat terasa bersih. Pengulangan kelima membawa nyeri lama kembali seperti tamu yang tahu jalan pulang. Kak Lia menghentikannya dan latihan Mikayla hari itu selesai lebih cepat."},{who:"Kak Lia",text:"Kamu baru saja menukar satu gerakan dengan dua hari istirahat. Mahal, kan?"},{who:"narasi",text:"Mikayla tidak menjawab. Hitungannya terlalu jelas untuk dibantah."}]},
{text:"Pura-pura sudah bisa dan menghindari bagian itu",arah:"abaikan",effects:{pelatih:-5,kelompok:-4,mental:-2},response:[{who:"narasi",text:"Mikayla mengangguk seolah paham, lalu selalu berada di barisan belakang saat bagian itu dimainkan. Rani menyadarinya, tetapi tidak berkata apa-apa. Kebohongan kecil itu duduk di antara mereka sepanjang latihan."},{who:"Mikayla",text:"Nanti juga bisa sendiri."},{who:"narasi",text:"Ia tahu itu bukan rencana. Itu hanya penundaan yang diberi nama bagus."}]}
]}},
{who:"narasi",text:"Di akhir latihan, Kak Lia mengumpulkan semua orang. Ia bicara tentang batas, bukan sebagai tembok, melainkan sebagai tanda jalan. Penari yang mengenal batasnya bisa menari lama. Penari yang memusuhi tubuhnya sendiri biasanya berhenti lebih dulu, bukan karena kurang berbakat, tetapi karena kehabisan badan untuk diajak kerja sama."},
{who:"Kak Lia",text:"Istirahat itu bagian dari latihan. Bukan hadiah setelah latihan. Ingat itu."},
{who:"narasi",text:"Mikayla menulis kalimat itu di bukunya malam itu juga. Di bawahnya ia menambahkan dengan huruf kecil: jangan lupa lagi, ya."}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"rani",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Minggu-minggu berikutnya tidak lurus. Ada latihan yang terasa ringan dan membuat Mikayla pulang sambil bersenandung. Ada latihan yang membuatnya diam di perjalanan pulang, menghitung berapa banyak yang masih harus ia kejar."},
{who:"narasi",text:"Nyeri yang sempat kembali karena ia memaksakan diri membuatnya harus melambat lagi beberapa hari. Ia kesal pada dirinya sendiri, tetapi kali ini ia tidak menyembunyikannya.",jika:"kambuh_ringan"},
{who:"narasi",text:"Catatan dari pinggir ruangan ternyata berguna. Mikayla tahu persis di mana napasnya dulu tertahan, dan ia memperbaikinya sebelum kebiasaan lama kembali.",jika:"belajar_dari_pinggir"},
{who:"Rani",text:"Kamu tahu nggak, waktu kamu nggak ada, kami kira kamu bakal berhenti nari."},
{who:"Mikayla",text:"Aku juga sempat takut gitu."},
{who:"Salsa",text:"Terus kenapa kamu nggak bilang? Kami kan bisa nemenin galau. Galau bareng itu lebih hemat."},
{who:"narasi",text:"Mikayla tertawa sampai harus berhenti berjalan. Salsa selalu punya cara membuat hal berat terdengar seperti urusan warung. Tetapi di balik candanya ada teguran yang benar: Mikayla terlalu sering menanggung sendiri, lalu heran kenapa rasanya berat."},
{who:"Mikayla",text:"Aku takut kalian anggap aku drama. Atau kalian sudah maju, terus aku cuma ngerepotin."},
{who:"Rani",text:"Mikayla, kamu ngerepotin itu kalau kamu hilang tanpa kabar. Kalau kamu cerita, itu namanya teman."},
{choice:{prompt:"Teman-temannya membuka pintu percakapan yang selama ini Mikayla hindari. Bagaimana ia menjawab?",options:[
{text:"Mengakui takut tertinggal dan meminta ditemani berlatih pelan",arah:"sehat",effects:{kelompok:5,mental:4,motivasi:3},flag:"percaya_teman",response:[{who:"Mikayla",text:"Aku takut banget ketinggalan. Kalau aku latihan pelan, kalian mau nemenin nggak? Nggak usah lama-lama."},{who:"Salsa",text:"Nah, gitu dong. Jadwalnya kita atur. Yang penting ada jajannya."},{who:"narasi",text:"Permintaan itu ternyata tidak membuat Mikayla terlihat kecil. Itu membuat persahabatan mereka terlihat nyata."}]},
{text:"Mengalihkan pembicaraan dan menyimpan takutnya sendiri",arah:"abaikan",effects:{kelompok:-5,mental:-3},response:[{who:"Mikayla",text:"Udah, bahas yang lain saja. Kalian sudah makan belum?"},{who:"narasi",text:"Rani dan Salsa bertukar pandang, lalu menurut. Jalan pulang tetap ramai, tetapi ada satu hal yang berjalan sendirian di dalam dada Mikayla."},{who:"narasi",text:"Ia menyebutnya kuat. Padahal itu hanya sepi."}]},
{text:"Tersinggung dan bilang mereka tidak akan mengerti",arah:"konflik",effects:{kelompok:-6,mental:-5},response:[{who:"Mikayla",text:"Kalian nggak cedera, jadi kalian nggak bakal ngerti."},{who:"Rani",text:"Kami memang nggak ngerti rasanya. Tapi kami lagi coba ngerti kamunya."},{who:"narasi",text:"Kalimat itu membuat Mikayla diam. Ia ingin minta maaf, tetapi gengsinya berjalan lebih cepat daripada keberaniannya hari itu."}]}
]}},
{who:"narasi",text:"Sore itu langit Jakarta berwarna oranye kotor khas kota besar, dan bertiga mereka berjalan melewati penjual gorengan yang aromanya menguji iman siapa pun. Mikayla membeli satu, membaginya tiga, dan merasa hidupnya pelan-pelan kembali punya rasa selain jadwal pemulihan."},
{who:"narasi",text:"Ia belum kembali sepenuhnya. Ia tahu itu. Tetapi untuk pertama kalinya sejak cedera, belum tidak terdengar seperti tidak akan."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"tengah",expr:"tekad"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Latihan keseimbangan menjadi ujian kesabaran Mikayla yang sesungguhnya. Berdiri tenang, bernapas, membiarkan tubuh menemukan titik tengahnya tanpa dipaksa. Bagi anak yang menyukai gerakan besar, diam yang benar ternyata jauh lebih sulit."},
{who:"Kak Lia",text:"Jangan lawan goyangnya. Dengarkan dulu, baru sesuaikan. Badanmu bukan musuh yang harus dikalahkan."},
{who:"Mikayla",text:"Kalau aku dengarkan terus, kapan geraknya, Kak?"},
{who:"Kak Lia",text:"Justru yang mendengar itu yang tahu kapan harus gerak."},
{who:"narasi",text:"Mikayla menarik napas. Ia teringat kamar sunyi di pagi pertama, buku catatan, teh yang diaduk terlalu lama, dan permen dari Salsa. Pemulihan ternyata bukan jeda dari ceritanya. Pemulihan adalah bagian ceritanya, bagian yang mengajarkannya hal yang panggung mana pun tidak bisa ajarkan."},
{minigame:"seimbang",title:"Menemukan Titik Tengah",difficulty:1},
{who:"narasi",text:"Sesudah latihan, Kak Lia berkata Mikayla boleh kembali mengikuti latihan penuh secara bertahap, dengan syarat ia tetap jujur soal badannya. Tidak ada tepuk tangan. Rani hanya mengangkat kedua jempolnya, dan Salsa pura-pura menghapus air mata yang tidak ada."},
{who:"Salsa",text:"Selamat datang kembali, legenda pinggir ruangan."},
{who:"Mikayla",text:"Aku belum legenda. Aku baru lulus pelajaran duduk."},
{choice:{prompt:"Mikayla diizinkan kembali bertahap. Janji apa yang ia buat untuk dirinya?",options:[
{text:"Berlatih sungguh-sungguh, tetapi berhenti saat tubuh memberi tanda",arah:"sehat",effects:{fisik:5,mental:4,motivasi:4},flag:"janji_batas",response:[{who:"narasi",text:"Malam itu Mikayla menulis janjinya di halaman baru: aku mau menari lama, jadi aku harus menjaga badanku hari ini. Ia membacanya dua kali sebelum tidur."},{who:"Chevyta",text:"Ibu bangga bukan karena kamu cepat kembali. Ibu bangga karena kamu kembali dengan cara yang benar."},{who:"Mikayla",text:"Aku juga, Bu. Sedikit."}]},
{text:"Mengejar semua ketertinggalan secepat mungkin",arah:"paksa",effects:{fisik:-6,motivasi:3,mental:-2},response:[{who:"narasi",text:"Di kepala Mikayla, kalender latihan langsung terisi penuh. Ia tahu itu berbahaya, tetapi rasa tertinggal memang pandai menyamar jadi semangat."},{who:"Mikayla",text:"Kali ini aku hati-hati. Tapi tetap harus cepat."},{who:"narasi",text:"Dua kalimat itu belum tentu bisa tinggal serumah."}]},
{text:"Menolak tampil lagi karena takut cedera terulang",arah:"netral",effects:{mental:-2,motivasi:-3,fisik:2},response:[{who:"narasi",text:"Ketakutan itu masuk akal, dan Mikayla tidak memaksakan jawaban malam itu. Ia hanya melipat selendangnya pelan-pelan, seolah memberi dirinya waktu untuk berubah pikiran."},{who:"Chevyta",text:"Nggak usah diputuskan sekarang. Takut juga boleh duduk dulu."},{who:"narasi",text:"Mikayla mengangguk. Besok masih ada."}]}
]}},
{who:"narasi",text:"Di perjalanan pulang, selendang di tas Mikayla terasa ringan. Ia tidak lagi anak yang mengira kuat berarti tidak pernah berhenti. Ia anak yang pernah berhenti, pernah takut, pernah keliru, lalu belajar kembali dengan cara yang lebih jujur. Dan diam-diam, itu membuatnya lebih siap untuk panggung besar yang belum ia ketahui akan datang."}
]}
]},
{id:7,title:"Di Hadapan Menteri Kebudayaan",subtitle:"Kelas 6 — panggung besar dan napas yang ditahan kota",scenes:[
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"tekad"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Kabar itu datang pada sore yang biasa saja. Kipas sanggar berputar malas, seseorang kehilangan peniti, dan Salsa sedang berdebat dengan Rani soal siapa yang terakhir meminjam karet rambut. Lalu Kak Lia meminta semua orang duduk."},
{who:"Kak Lia",text:"Kita akan tampil di acara kebudayaan besar. Tamu kehormatannya Menteri Kebudayaan. Jadi latihan kita beberapa minggu ini akan lebih rapi dari biasanya."},
{who:"narasi",text:"Ruangan meledak oleh suara yang tidak rapi sama sekali. Ada yang berteriak, ada yang menutup mulut, ada yang langsung bertanya apakah mereka akan masuk televisi. Mikayla diam. Kata Menteri berputar di kepalanya seperti lampu panggung yang terlalu terang."},
{who:"Rani",text:"Menteri beneran, Kak? Bukan nama orang yang kebetulan Menteri?"},
{who:"Kak Lia",text:"Menteri beneran, Rani."},
{who:"Salsa",text:"Berarti aku harus senyum yang mana? Senyum biasa atau senyum yang giginya kelihatan semua?"},
{who:"Kak Lia",text:"Senyum penari yang tahu gerakannya. Itu saja dulu."},
{who:"narasi",text:"Mikayla kelas enam sekarang. Ia sudah tampil sangat banyak, dari panggung kecil sampai acara yang penontonnya tidak ia kenal. Tetapi kabar ini berbeda. Ini bukan sekadar tampil. Ini menari di hadapan orang yang pekerjaannya menjaga kebudayaan satu negara, dan tarian Betawi yang ia pelajari sejak kelas empat tiba-tiba terasa jauh lebih besar dari dirinya."},
{who:"Mikayla",text:"Kalau aku salah di depan Menteri, salahnya jadi salah nasional nggak, Kak?"},
{who:"Kak Lia",text:"Salah tetap salah satu hitungan, Mikayla. Tidak naik pangkat hanya karena yang menonton penting."},
{who:"narasi",text:"Semua tertawa. Mikayla ikut tertawa, tetapi di dalam dadanya ada sesuatu yang mulai berlari. Ia ingin tampil sempurna. Ia juga ingat pelajaran kelas lima: sempurna yang dipaksakan bisa menagih harga yang mahal."},
{choice:{prompt:"Kabar panggung besar itu membuat Mikayla gelisah. Apa langkah pertamanya?",options:[
{text:"Menyusun jadwal latihan dan istirahat bersama Kak Lia",arah:"sehat",effects:{fisik:4,pelatih:4,mental:3},flag:"jadwal_panggung_besar",response:[{who:"Kak Lia",text:"Bagus. Kita kejar rapi, bukan kejar capek. Ada bedanya."},{who:"narasi",text:"Jadwal itu ditempel di buku catatan Mikayla, lengkap dengan hari ringan yang tidak boleh ia curi untuk latihan tambahan. Melihatnya tertulis membuat dadanya sedikit lebih longgar."},{who:"Mikayla",text:"Oke. Besar panggungnya, tapi caranya tetap manusiawi."}]},
{text:"Berjanji latihan tambahan setiap malam tanpa bilang siapa pun",arah:"paksa",effects:{fisik:-7,mental:-3,motivasi:3},flag:"latihan_malam_rahasia",response:[{who:"narasi",text:"Janji itu terasa gagah selama lima menit. Malam pertama saja matanya sudah berat, dan gerakan yang ia ulang dalam keadaan mengantuk justru semakin tidak bersih."},{who:"Mikayla",text:"Sedikit lagi. Menteri nggak nonton anak yang setengah-setengah."},{who:"narasi",text:"Ia lupa bahwa Menteri juga tidak meminta anak kelas enam mengorbankan tidurnya."}]},
{text:"Pulang dan marah-marah karena Ibu bertanya terlalu banyak",arah:"konflik",effects:{ibu:-5,mental:-4},response:[{who:"Chevyta",text:"Acaranya kapan? Kostumnya bagaimana? Kamu tampil jam berapa?"},{who:"Mikayla",text:"Bu, aku juga belum tahu! Jangan ditanya terus!"},{who:"narasi",text:"Ibu berhenti bertanya. Mikayla mendapat sunyi yang ia minta, lalu menyesal karena sunyi itu tidak terasa seperti menang."}]}
]}},
{who:"narasi",text:"Malam itu Mikayla membuka buku catatannya dari masa pemulihan. Di halaman lama tertulis: pelan juga maju. Ia tersenyum kecil. Anak yang menulis itu pasti tidak menyangka, setahun kemudian, ia akan bersiap menari di hadapan Menteri Kebudayaan."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"rani",pos:"tengah",expr:"lelah"},{id:"salsa",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Latihan menuju acara besar punya ketegangan yang khas. Bukan karena gerakannya baru, melainkan karena semua orang tiba-tiba melihat kesalahan kecil seperti dengan kaca pembesar. Selendang yang terlambat sepersekian detik terasa seperti pengumuman di pengeras suara."},
{who:"Kak Lia",text:"Ulang dari peralihan. Bukan karena kalian jelek. Karena bagian ini harus jadi kebiasaan, bukan keberuntungan."},
{who:"narasi",text:"Mikayla menyukai kalimat itu. Kebiasaan bisa dilatih. Keberuntungan tidak bisa dipesan. Ia mengulang peralihan itu dengan napas yang ia jaga, bahu turun, persis seperti catatan lamanya dari pinggir ruangan."},
{who:"narasi",text:"Catatan masa cedera itu kini bekerja untuknya. Ia tahu kapan napasnya tertahan dan kapan tubuhnya mulai bernegosiasi.",jika:"belajar_dari_pinggir"},
{who:"Rani",text:"Aku sudah mimpi latihan tiga kali. Di mimpi pun Kak Lia bilang ulang."},
{who:"Salsa",text:"Aku mimpi selendangku jadi ular. Tapi ularnya sopan, sih. Ikut hitungan."},
{who:"Mikayla",text:"Kalau ularnya ikut hitungan, dia lebih rapi dari kita bertiga."},
{who:"narasi",text:"Tawa mereka pecah di sela istirahat, dan Kak Lia membiarkannya. Ia tahu kelompok yang masih bisa tertawa belum kehilangan dirinya. Ketegangan boleh ada, tetapi tidak boleh mengambil alih ruangan."},
{who:"narasi",text:"Namun sore itu satu anggota terus tertinggal di bagian yang sama. Wajahnya semakin kecil setiap kali musik berhenti. Mikayla mengenal rasa itu: rasa menjadi alasan semua orang mengulang. Dulu ia pernah berdiri di tempat itu."},
{choice:{prompt:"Seorang anggota terus tertinggal dan mulai menahan tangis. Apa yang Mikayla lakukan?",options:[
{text:"Menemaninya mengulang pelan saat istirahat, tanpa menggurui",arah:"sehat",effects:{kelompok:5,mental:3,pelatih:2},flag:"temani_anggota",response:[{who:"Mikayla",text:"Aku dulu juga bingung di bagian ini. Kita coba pelan saja, nggak pakai musik."},{who:"Anggota",text:"Kamu nggak kesal harus ngulang terus gara-gara aku?"},{who:"Mikayla",text:"Kita satu kelompok. Yang tampil nanti bukan aku doang."},{who:"narasi",text:"Beberapa menit kemudian peralihan itu mulai masuk. Bukan sempurna, tetapi masuk. Wajah anggota itu berubah seperti lampu yang dinyalakan pelan."}]},
{text:"Diam saja, itu urusan pelatih",arah:"abaikan",effects:{kelompok:-5,mental:-2},response:[{who:"narasi",text:"Mikayla menatap botol minumnya dan membiarkan momen itu lewat. Latihan berlanjut, tetapi ada yang tertinggal lebih jauh dari sekadar satu gerakan."},{who:"Rani",text:"Kasihan juga dia."},{who:"narasi",text:"Mikayla mengangguk, dan anggukan itu terasa murah."}]},
{text:"Mengulang bagiannya sendiri berkali-kali agar tidak ikut terlihat jelek",arah:"paksa",effects:{fisik:-6,kelompok:-3,motivasi:2},response:[{who:"narasi",text:"Mikayla berlatih sendiri di sudut sampai napasnya pendek. Gerakannya bersih, tetapi kelompoknya tidak menjadi lebih utuh karenanya."},{who:"Kak Lia",text:"Panggung besar itu melihat kelompok, Mikayla. Bukan hanya yang paling bersih."},{who:"narasi",text:"Teguran itu lembut, dan karena lembut justru menempel."}]}
]}},
{who:"narasi",text:"Di akhir latihan, Kak Lia mengingatkan hal yang tidak ada di hitungan mana pun: mereka membawa tarian Betawi, tarian yang hidup jauh sebelum mereka lahir dan akan hidup sesudah mereka dewasa. Tugas mereka bukan menjadi hebat sendirian. Tugas mereka menjaga tarian itu tetap hidup selama beberapa menit di panggung."},
{who:"Mikayla",text:"Berat juga ya, Kak."},
{who:"Kak Lia",text:"Berat kalau dipikul sendiri. Makanya kalian kelompok."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di rumah, persiapan acara besar ternyata juga punya panggungnya sendiri: meja makan. Ada daftar barang, kostum yang harus dicek, alas kaki, peniti cadangan, dan Ibu yang memeriksa semuanya dua kali seperti petugas bandara yang sangat sayang pada penumpangnya."},
{who:"Chevyta",text:"Kostum sudah. Selendang sudah. Peniti? Ibu masukkan ekstra. Kalau peniti bisa tampil, peniti kita paling siap."},
{who:"Mikayla",text:"Bu, aku deg-degan."},
{who:"Chevyta",text:"Ibu tahu."},
{who:"Mikayla",text:"Bukan deg-degan biasa. Ini deg-degan yang ada Menterinya."},
{who:"narasi",text:"Ibu duduk. Ia tidak langsung berkata jangan takut, kalimat yang biasanya tidak pernah menolong siapa pun. Ia hanya menunggu, dan menunggu itu memberi Mikayla ruang untuk berkata jujur."},
{who:"Mikayla",text:"Aku takut mengecewakan Kak Lia. Takut salah. Takut badanku tiba-tiba ingat cedera dulu. Takut semua orang lihat aku nggak sehebat yang mereka kira."},
{who:"Chevyta",text:"Dengarkan Ibu. Kamu tidak berutang penampilan sempurna kepada siapa pun. Kamu anak kelas enam yang berlatih sungguh-sungguh. Itu sudah cukup alasan untuk bangga, apa pun yang terjadi di panggung."},
{who:"narasi",text:"Mikayla ingin percaya. Sebagian dirinya percaya. Sebagian lagi masih menghitung kemungkinan salah seperti menghitung anak tangga dalam gelap."},
{choice:{prompt:"Malam sebelum gladi, kepala Mikayla penuh. Apa yang ia pilih?",options:[
{text:"Menyiapkan tas, mandi air hangat, dan tidur lebih awal",arah:"sehat",effects:{fisik:5,mental:4,ibu:3},response:[{who:"narasi",text:"Tas yang rapi di dekat pintu membuat besok terasa lebih bisa dihadapi. Mikayla tidur dengan deg-degan yang masih ada, tetapi deg-degan yang sudah diberi selimut."},{who:"Chevyta",text:"Besok kita berangkat pelan-pelan. Nggak ada yang perlu diburu-buru."},{who:"Mikayla",text:"Kecuali Menterinya, Bu."},{who:"Chevyta",text:"Menteri juga manusia. Beliau juga pernah deg-degan."}]},
{text:"Bertengkar soal kostum yang menurutnya kurang rapi",arah:"konflik",effects:{ibu:-6,mental:-5},response:[{who:"Mikayla",text:"Ini lipatannya nggak enak, Bu! Nanti kelihatan dari jauh!"},{who:"Chevyta",text:"Mikayla, yang kamu takutkan bukan lipatan. Jangan jadikan Ibu sasaran takutmu."},{who:"narasi",text:"Mikayla terdiam. Ibu benar, dan benar itu menyebalkan ketika seseorang sedang ingin marah saja."}]},
{text:"Tidak membalas pesan kelompok soal titik kumpul",arah:"abaikan",effects:{kelompok:-5,pelatih:-4,mental:-2},flag:"abaikan_pesan_gladi",response:[{who:"narasi",text:"Pesan-pesan itu menumpuk: jam kumpul, barang bawaan, pengingat sarapan. Mikayla membacanya sekilas lalu menutup ponsel, yakin ia sudah tahu semuanya."},{who:"Mikayla",text:"Besok juga ketemu di sana."},{who:"narasi",text:"Keyakinan tanpa membaca adalah jenis keyakinan yang sering menagih di pagi hari."}]}
]}},
{who:"narasi",text:"Sebelum tidur, Mikayla menatap selendangnya yang terlipat di atas tas. Ia teringat pertama kali datang ke sanggar kelas empat, hanya ingin melihat, lalu mendadak dites dan ternyata hafal Sirih Kuning. Hidupnya sejak itu seperti selendang itu: dilipat, dibuka, ditarik ke arah yang tidak ia duga."},
{who:"Mikayla",text:"Besok kita nari yang benar ya. Nggak usah jadi orang lain."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"tekad"},{id:"rani",pos:"tengah",expr:"lelah"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Belakang panggung acara besar berbau bedak, kain baru, dan makanan kotak yang belum sempat dimakan siapa pun. Orang dewasa berjalan cepat dengan tanda pengenal di leher. Di suatu tempat, pengeras suara memanggil kelompok lain. Semua terasa resmi dan sedikit menakutkan."},
{who:"narasi",text:"Mikayla hampir salah titik kumpul pagi itu karena pesan yang tidak ia baca tuntas. Rani menemukannya, menarik tangannya, dan tidak mengungkitnya lagi. Kebaikan itu membuat Mikayla lebih malu daripada teguran.",jika:"abaikan_pesan_gladi"},
{who:"Petugas",text:"Kelompok tari Betawi, siap di sayap kanan sepuluh menit lagi. Tolong tetap bersama pendamping."},
{who:"Rani",text:"Sepuluh menit. Aku bisa deg-degan tiga kali dalam sepuluh menit."},
{who:"Salsa",text:"Hemat, Ran. Deg-degannya sekali saja tapi berkualitas."},
{who:"narasi",text:"Kostum Mikayla sopan dan pas, selendangnya terpasang rapi, rambutnya tidak bergerak bahkan ketika ia menggeleng. Ia melihat pantulannya sekilas di kaca dan hampir tidak mengenali anak yang menatap balik: lebih besar, lebih tenang dari yang ia rasakan."},
{who:"Kak Lia",text:"Dengarkan. Di luar sana ada tamu kehormatan, ada kamera, ada banyak orang penting. Tapi musiknya musik yang sama. Lantainya lantai. Teman di sebelah kalian tetap teman yang sama."},
{who:"Mikayla",text:"Kalau lupa di tengah, Kak?"},
{who:"Kak Lia",text:"Lihat temanmu, ambil hitungan berikutnya, lanjut. Penari bukan yang tidak pernah salah. Penari itu yang tahu cara pulang ke musik."},
{who:"narasi",text:"Cara pulang ke musik. Mikayla menyimpan kalimat itu seperti peniti cadangan. Di balik tirai, suara penonton terdengar seperti hujan jauh. Seseorang mengumumkan acara, dan nama-nama tamu kehormatan disebut dengan hormat. Ketika jabatan Menteri Kebudayaan terdengar, tangan Mikayla dingin."},
{choice:{prompt:"Sepuluh menit sebelum tampil, tangan Mikayla dingin. Apa yang ia lakukan?",options:[
{text:"Bernapas pelan dan mengingatkan kelompok pada hitungan awal",arah:"sehat",effects:{mental:5,kelompok:4,motivasi:3},flag:"tenang_belakang_panggung",response:[{who:"Mikayla",text:"Kita mulai dari napas, bukan dari takut. Hitungan awal ingat, kan? Kita masuk bareng."},{who:"Rani",text:"Kamu kayak Kak Lia versi kecil."},{who:"Mikayla",text:"Jangan bilang-bilang. Nanti aku ditagih jadi pelatih."},{who:"narasi",text:"Mereka tertawa kecil, dan tawa itu menghangatkan tangan yang dingin."}]},
{text:"Mengulang gerakan sulit berkali-kali di koridor sempit",arah:"paksa",effects:{fisik:-6,mental:-3},response:[{who:"narasi",text:"Koridor itu bukan sanggar. Mikayla hampir menabrak petugas, napasnya memburu, dan gerakan yang tadinya ia kuasai mulai terasa asing karena diulang dalam panik."},{who:"Kak Lia",text:"Cukup. Simpan tenagamu untuk panggung, bukan untuk koridor."},{who:"narasi",text:"Mikayla berhenti, tetapi jantungnya butuh waktu untuk ikut berhenti."}]},
{text:"Menjauh dari kelompok dan tidak ikut lingkaran doa",arah:"abaikan",effects:{kelompok:-6,mental:-3},response:[{who:"narasi",text:"Dari jauh Mikayla melihat teman-temannya bergandengan sebentar. Ia bilang pada dirinya ia butuh sendiri. Mungkin benar. Tetapi ketika musik hampir mulai, sendiri terasa lebih dingin dari yang ia kira."},{who:"Salsa",text:"Mikayla, sini. Kurang satu."},{who:"narasi",text:"Ia datang terlambat ke lingkaran itu, dan lingkaran itu tetap membukakan tempat."}]}
]}},
{who:"narasi",text:"Petugas mengangkat tangan. Tanda mereka bersiap. Di balik tirai, lampu panggung menyala lebih terang, dan celah kecil di antara kain menunjukkan lautan kursi. Mikayla tidak mencari wajah siapa pun. Ia mencari hitungan pertama."}
]},
{bg:"panggung-besar",chars:[{id:"mikayla-tari-sd",pos:"tengah",expr:"tekad"},{id:"rani",pos:"kiri",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Musik mulai. Dan seperti selalu, dunia menyusut menjadi hal-hal yang bisa dipegang: lantai di bawah kaki, selendang di tangan, teman di kiri dan kanan, hitungan yang berjalan seperti sungai yang sudah ia kenal arusnya."},
{who:"narasi",text:"Panggung besar itu ternyata tidak menelan mereka. Lampu memang terang, penonton memang banyak, dan di barisan kehormatan duduk tamu-tamu penting termasuk Menteri Kebudayaan. Tetapi tarian Betawi yang mereka bawa lebih tua dari rasa takut Mikayla, dan tarian itu tahu caranya berdiri di panggung mana pun."},
{who:"narasi",text:"Mikayla tersenyum bukan karena disuruh. Ia tersenyum karena peralihan yang dulu membuatnya tertinggal kini lewat begitu saja, bersih, seperti pintu yang akhirnya hafal kuncinya. Di sebelahnya, anggota yang pernah ia temani berlatih masuk tepat pada hitungan.",jika:"temani_anggota"},
{who:"narasi",text:"Ada satu detik ketika selendangnya terasa lebih berat dari biasanya. Dulu detik seperti itu bisa merusak segalanya. Kini Mikayla bernapas, menyesuaikan, dan pulang ke musik. Tidak ada yang tahu. Atau mungkin Kak Lia tahu, dari sayap panggung, dan justru karena itu ia bangga."},
{minigame:"ritme",title:"Menari di Panggung Besar",difficulty:2},
{who:"narasi",text:"Gerakan terakhir selesai bersamaan. Hening sepersekian detik, lalu tepuk tangan datang seperti ombak yang sopan lalu membesar. Mikayla menunduk hormat bersama kelompoknya. Ketika ia mengangkat kepala, lampu masih terang, tetapi tidak lagi menakutkan. Lampu itu hanya lampu. Yang besar adalah yang baru saja mereka lakukan bersama."},
{who:"Rani",text:"Kita barusan nari di depan Menteri. Aku nggak pingsan. Catat itu."},
{who:"Salsa",text:"Aku juga nggak. Kita semua lulus pelajaran nggak pingsan."},
{who:"Mikayla",text:"Aku tadi sempat takut banget. Terus musiknya mulai, dan takutnya kayak... duduk di belakang."},
{choice:{prompt:"Turun dari panggung, semua orang masih bergetar oleh lega. Apa yang Mikayla lakukan pertama?",options:[
{text:"Memeluk kelompok dan berterima kasih kepada Kak Lia",arah:"sehat",effects:{kelompok:5,pelatih:4,mental:4},flag:"syukur_panggung_besar",response:[{who:"Mikayla",text:"Makasih ya, Kak. Tadi aku ingat kata Kakak. Pulang ke musik."},{who:"Kak Lia",text:"Dan kamu pulang dengan bagus. Kalian semua."},{who:"narasi",text:"Pelukan kelompok itu berantakan, penuh selendang dan tawa, dan Mikayla tidak ingin cepat-cepat melepaskannya."}]},
{text:"Kesal karena satu detik selendangnya terasa tidak sempurna",arah:"konflik",effects:{mental:-6,motivasi:-2},response:[{who:"Mikayla",text:"Tadi selendangku sempat nggak enak. Pasti kelihatan."},{who:"Rani",text:"Mikayla, kita baru tampil di depan Menteri dan kamu bahas satu detik?"},{who:"narasi",text:"Ia tahu Rani benar. Tetapi perfeksionisme memang pencuri yang datang justru saat pesta belum selesai."}]},
{text:"Diam dan menyimpan semuanya sendiri",arah:"netral",effects:{mental:2,motivasi:2},response:[{who:"narasi",text:"Mikayla duduk sebentar, membiarkan suara belakang panggung lewat. Ada hal-hal yang perlu dirasakan dulu sebelum diceritakan. Ia tersenyum sendiri, dan itu juga sah."},{who:"Mikayla",text:"Kita bisa."},{who:"narasi",text:"Dua kata itu cukup untuk sore itu."}]}
]}},
{who:"narasi",text:"Tidak ada pidato panjang untuk mereka, tidak ada adegan seperti film. Hanya acara yang berlanjut, petugas yang mengatur kelompok berikutnya, dan anak-anak sanggar yang membuka kostum dengan tangan masih sedikit gemetar. Justru itu yang membuatnya nyata: hari terbesar dalam hidup Mikayla tetap punya peniti, botol minum, dan teman yang kehilangan karet rambut."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di rumah, Ibu sudah menyiapkan makanan kesukaan Mikayla. Bukan perayaan besar. Hanya meja makan, teh hangat, dan pertanyaan yang akhirnya boleh ditanyakan karena acaranya sudah lewat."},
{who:"Chevyta",text:"Ceritakan dari awal. Ibu mau dengar versi lengkap, termasuk deg-degannya."},
{who:"Mikayla",text:"Deg-degannya panjang, Bu. Tarinya sebentar."},
{who:"Chevyta",text:"Hidup memang begitu. Persiapannya panjang, momennya sebentar. Makanya momennya dijaga."},
{who:"narasi",text:"Mikayla bercerita: koridor belakang panggung, tangan dingin, kalimat Kak Lia, lampu besar, barisan kehormatan, dan detik ketika musik mengambil alih. Ia tidak melebih-lebihkan. Cerita itu tidak butuh dilebih-lebihkan."},
{who:"Mikayla",text:"Aku nggak lihat wajah Menteri jelas-jelas. Aku cuma tahu beliau ada di sana. Terus aku mikir, tarian kita didengar sama orang yang jaga kebudayaan. Rasanya kayak... tarian Betawi itu penting beneran, bukan cuma penting buat sanggar."},
{who:"Chevyta",text:"Memang penting beneran. Dan hari ini kamu ikut menjaganya."},
{who:"narasi",text:"Mikayla menatap selendangnya yang sudah dicuci dan digantung. Kelas empat ia hanya anak yang ingin melihat sanggar. Kelas lima ia anak yang cedera dan takut selesai. Kelas enam, ia menari di hadapan Menteri Kebudayaan. Kalau hidup adalah tarian, hidupnya jelas tidak kekurangan peralihan."},
{choice:{prompt:"Sebelum tidur, Mikayla membuka buku catatannya. Apa yang ia tulis tentang hari ini?",options:[
{text:"Bahwa ia bangga pada kelompoknya dan pada caranya pulang ke musik",arah:"sehat",effects:{mental:5,motivasi:5,kelompok:3},flag:"kenangan_menteri",response:[{who:"narasi",text:"Ia menulis tanggal, nama teman-temannya, dan satu kalimat besar: hari ini kami menari di hadapan Menteri Kebudayaan, dan kami tetap jadi kami. Lalu ia menggambar selendang kecil di pinggir halaman."},{who:"Mikayla",text:"Biar Mikayla yang besar ingat."},{who:"narasi",text:"Ia menutup buku itu dengan hati penuh yang tenang."}]},
{text:"Daftar semua kesalahan kecil agar tidak terulang",arah:"paksa",effects:{fisik:-5,mental:-4,motivasi:2},response:[{who:"narasi",text:"Daftar itu panjang dan tidak adil. Mikayla menulis sampai matanya perih, mengubah hari terbesarnya menjadi laporan kekurangan."},{who:"Mikayla",text:"Besok aku perbaiki semua."},{who:"narasi",text:"Besok, tubuhnya akan menagih tidur yang malam ini ia curi."}]},
{text:"Tidak menulis apa-apa dan langsung tidur",arah:"netral",effects:{fisik:3,mental:2},response:[{who:"narasi",text:"Kadang kenangan tidak butuh ditulis malam itu juga. Mikayla tidur cepat, dan dalam tidurnya musik masih bermain pelan, seperti sanggar yang lampunya belum dimatikan."},{who:"Chevyta",text:"Selamat tidur, penari Ibu."},{who:"narasi",text:"Ia tidak mendengarnya. Tetapi rumah mendengarnya."}]}
]}},
{who:"narasi",text:"Yang Mikayla belum tahu malam itu: panggung besar bukan akhir bab. Sesudah cahaya sebesar itu, hidup akan memintanya melakukan hal yang jauh lebih sunyi. Berhenti sebentar, bukan karena cedera, melainkan karena sekolah, ujian, dan kelulusan yang juga harus ia hadapi. Dan sunyi, ternyata, bisa lebih sulit dari lampu panggung."}
]}
]},
{id:8,title:"Tiga Bulan dalam Keheningan",subtitle:"Vakum dari sanggar, fokus lulus SD",scenes:[
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"sedih"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Keputusan vakum itu tidak datang sebagai larangan. Ia datang sebagai kalender. Ujian akhir SD semakin dekat, tugas menumpuk, dan setiap sore terasa harus memilih: sanggar atau buku. Mikayla membenci kalender yang memaksanya memilih antara dua hal yang sama-sama dirinya."},
{who:"Chevyta",text:"Tiga bulan, Mikayla. Fokus lulus dulu. Sanggar nggak akan pindah ke bulan."},
{who:"Mikayla",text:"Tiga bulan itu lama, Bu. Dulu tiga bulan aku naik kelompok."},
{who:"narasi",text:"Itu benar, dan karena benar justru menyakitkan. Dulu, dalam waktu sekitar tiga bulan, ia naik dari Kelompok 1 ke Kelompok 2 Mahir tanpa ujian kenaikan. Tiga bulan dalam hidupnya pernah berarti lompatan. Kini tiga bulan berarti diam."},
{who:"Chevyta",text:"Ibu nggak bilang ini gampang. Ibu bilang ini perlu. Lulus SD juga panggung kamu, cuma lampunya beda."},
{who:"Mikayla",text:"Lampu ujian nggak ada musiknya."},
{who:"Chevyta",text:"Ada. Bunyi pensil. Kurang meriah memang."},
{who:"narasi",text:"Mikayla tertawa pendek, lalu sedih lagi. Ia tahu Ibu tidak sepenuhnya salah. Ia juga tahu dirinya tidak sepenuhnya rela. Dua hal itu bisa benar bersamaan, dan anak kelas enam sedang belajar menampung keduanya."},
{who:"narasi",text:"Kak Lia sudah diberi tahu. Ia tidak menahan, tidak juga melepas dengan dingin. Ia hanya berkata sanggar akan menunggu, dan Mikayla harus lulus dengan baik karena penari juga butuh kepala yang terisi. Kalimat itu terdengar dewasa dan menyebalkan sekaligus."},
{choice:{prompt:"Vakum tiga bulan sudah diputuskan. Bagaimana Mikayla menyikapinya malam itu?",options:[
{text:"Membuat jadwal belajar dan menandai hari kembali di kalender",arah:"sehat",effects:{mental:4,ibu:4,motivasi:3},flag:"tandai_hari_kembali",response:[{who:"narasi",text:"Lingkaran merah di kalender itu kecil, tetapi Mikayla menatapnya lama. Vakum yang punya tanggal selesai terasa berbeda dari vakum yang menggantung."},{who:"Mikayla",text:"Tiga bulan. Habis itu aku pulang ke sanggar."},{who:"Chevyta",text:"Dan sanggar akan kenal kamu lagi. Tenang saja."}]},
{text:"Berjanji latihan diam-diam setiap malam agar tidak tertinggal",arah:"paksa",effects:{fisik:-6,mental:-4,motivasi:2},flag:"vakum_palsu",response:[{who:"narasi",text:"Rencana itu terdengar seperti perlawanan yang gagah. Kenyataannya, belajar seharian lalu berlatih diam-diam hanya membuat keduanya setengah-setengah dan tidurnya yang membayar."},{who:"Mikayla",text:"Aku bisa dua-duanya. Aku harus bisa."},{who:"narasi",text:"Kata harus memang sering menyamar jadi semangat, padahal ia hanya takut yang diberi seragam."}]},
{text:"Menuduh Ibu tidak peduli pada tariannya",arah:"konflik",effects:{ibu:-7,mental:-5},response:[{who:"Mikayla",text:"Ibu memang dari dulu pengin aku berhenti nari, kan?"},{who:"narasi",text:"Ibu terdiam lama. Ibu yang mengantar, menunggu, menyiapkan kostum, dan menemaninya cedera itu dituduh tidak peduli. Mikayla langsung tahu ia kelewatan."},{who:"Chevyta",text:"Kamu boleh sedih, Mikayla. Tapi kalimat itu tidak benar, dan kamu tahu."}]}
]}},
{who:"narasi",text:"Malam itu selendang Mikayla dilipat dan disimpan di lemari. Bukan dibuang, bukan disembunyikan. Hanya disimpan, seperti buku bagus yang harus menunggu liburan. Mikayla menutup lemari pelan-pelan, seolah bunyi keras bisa membangunkan sesuatu."}
]},
{bg:"sekolah-sd",chars:[{id:"mikayla-sd",pos:"tengah",expr:"lelah"}],lines:[
{who:"narasi",text:"Sekolah di bulan-bulan terakhir SD punya bau kertas fotokopi dan ketegangan yang menular. Guru-guru bicara tentang ujian seperti bicara tentang cuaca besar yang pasti datang. Teman-teman sekelas membandingkan nilai latihan soal seolah itu skor pertandingan."},
{who:"narasi",text:"Mikayla belajar sungguh-sungguh. Ia anak yang tahu caranya mengulang sampai hafal; sanggar mengajarkannya itu. Rumus dan hafalan ia perlakukan seperti gerakan: pecah jadi bagian kecil, ulangi, sambungkan. Ternyata tari diam-diam membantunya bahkan ketika ia jauh dari sanggar."},
{who:"Mikayla",text:"Hitungan delapan buat matematika. Nggak nyambung, tapi kok membantu ya."},
{who:"narasi",text:"Yang sulit bukan belajarnya. Yang sulit adalah sore hari. Jam-jam yang dulu milik sanggar kini kosong dan terasa panjang. Tubuhnya masih menoleh ke arah tas latihan setiap jam tertentu, seperti kucing yang hafal jam makan."},
{who:"narasi",text:"Kadang dari kejauhan ia mendengar musik tradisional dari acara sekolah atau televisi tetangga, dan kakinya bergerak sendiri di bawah meja. Ia menghentikannya, lalu merasa bersalah karena menghentikannya. Rindu memang tidak sopan; ia datang tanpa mengetuk."},
{who:"Rani",text:"Mikayla, sanggar kangen. Salsa bilang tempatmu sekarang dipakai tasnya. Tasnya naik pangkat."},
{who:"narasi",text:"Pesan Rani itu membuat Mikayla tersenyum di tengah latihan soal. Lalu senyum itu berubah jadi sesuatu yang lebih rumit. Dunia sanggar tetap berjalan tanpanya. Itu wajar. Wajar tidak selalu terasa ringan."},
{choice:{prompt:"Pesan dari sanggar datang di tengah belajar. Apa yang Mikayla lakukan?",options:[
{text:"Membalas hangat, lalu kembali belajar sesuai jadwal",arah:"sehat",effects:{kelompok:4,mental:3,motivasi:3},flag:"tetap_terhubung",response:[{who:"Mikayla",text:"Bilang ke tas Salsa, tempat itu cuma dipinjam. Aku balik habis lulus."},{who:"narasi",text:"Ia meletakkan ponsel, menarik napas, dan kembali ke soal berikutnya. Rindu tidak hilang, tetapi rindu itu kini punya alamat dan tanggal."},{who:"Rani",text:"Siap. Tasnya sudah diperingatkan."}]},
{text:"Tidak membalas berminggu-minggu agar tidak kepikiran",arah:"abaikan",effects:{kelompok:-6,mental:-3},flag:"jauhi_sanggar",response:[{who:"narasi",text:"Pesan-pesan itu menumpuk tanpa jawaban. Awalnya Mikayla merasa itu cara fokus. Lama-lama, tidak membalas justru membuatnya lebih kepikiran daripada membalas."},{who:"Mikayla",text:"Nanti saja kalau sudah lulus."},{who:"narasi",text:"Nanti adalah kata yang bisa tumbuh jadi jarak kalau dibiarkan."}]},
{text:"Memaksakan belajar sampai larut setiap malam tanpa jeda",arah:"paksa",effects:{fisik:-6,mental:-5},response:[{who:"narasi",text:"Mata perih, kepala berat, dan soal yang kemarin bisa ia kerjakan tiba-tiba terasa asing. Tubuh yang dulu ia pelajari untuk didengar kini berteriak dengan cara lain."},{who:"Chevyta",text:"Mikayla, istirahat itu bagian dari belajar juga. Kamu pernah dengar kalimat mirip itu di sanggar."},{who:"narasi",text:"Ia pernah. Dan ia tahu Ibu benar."}]}
]}},
{who:"narasi",text:"Sore itu hujan turun di Jakarta, hujan yang membuat jalanan mengkilap dan semua orang terlambat. Mikayla menatap jendela kelas yang berembun dan menggambar selendang kecil dengan jarinya. Gambar itu hilang dalam semenit. Ia menggambarnya lagi."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"sedih"}],lines:[
{who:"narasi",text:"Bulan kedua vakum adalah yang terpanjang. Bulan pertama masih ada tekad baru. Bulan ketiga nanti ada ujian yang jelas. Bulan kedua hanya berisi pengulangan: belajar, rindu, belajar lagi, dan bertanya apakah tangannya masih ingat lengkungan yang benar."},
{who:"narasi",text:"Suatu malam Mikayla membuka buku catatannya. Di sana ada masa cedera, kalimat Kak Lia, dan halaman panggung besar di hadapan Menteri Kebudayaan. Ia membacanya seperti membaca surat dari dirinya yang lain.",jika:"kenangan_menteri"},
{who:"narasi",text:"Suatu malam Mikayla membuka buku catatannya. Halaman-halamannya penuh hitungan dan pengingat napas. Ia membacanya seperti membaca surat dari dirinya yang lain, diri yang setiap sore punya sanggar.",tanpa:"kenangan_menteri"},
{who:"Mikayla",text:"Kamu masih penari nggak sih, kalau lagi nggak nari?"},
{who:"narasi",text:"Pertanyaan itu besar untuk kamar sekecil itu. Selama ini Mikayla mengenal dirinya lewat jadwal latihan dan panggung. Tanpa keduanya, siapa dia? Anak yang belajar ujian. Anak yang rindu. Mungkin itu juga cukup, tetapi ia belum yakin."},
{who:"narasi",text:"Ibu mengetuk pintu membawa susu hangat. Ia melihat buku catatan yang terbuka dan tidak berpura-pura tidak melihatnya."},
{who:"Chevyta",text:"Kangen ya?"},
{who:"Mikayla",text:"Banget. Kadang aku takut pas balik nanti aku sudah nggak bisa apa-apa."},
{who:"Chevyta",text:"Kamu pernah cedera dan kembali. Kamu pernah jadi anak baru dan hafal Sirih Kuning di tes mendadak. Badanmu itu pintar, Mikayla. Dia nggak lupa semudah itu."},
{choice:{prompt:"Rindu itu memuncak malam ini. Apa yang Mikayla pilih?",options:[
{text:"Bercerita jujur kepada Ibu dan meminta ditemani sebentar",arah:"sehat",effects:{ibu:5,mental:4},flag:"rindu_diceritakan",response:[{who:"narasi",text:"Mereka duduk di tepi tempat tidur dan bicara tentang sanggar seperti bicara tentang kampung halaman. Ibu mendengarkan tanpa memperbaiki apa pun, dan itu ternyata yang Mikayla butuhkan."},{who:"Mikayla",text:"Makasih nggak bilang sabar doang, Bu."},{who:"Chevyta",text:"Sabar itu gampang diucapkan orang yang nggak nunggu."}]},
{text:"Mengunci pintu dan menangis sendirian sampai tertidur",arah:"konflik",effects:{ibu:-5,mental:-6},response:[{who:"narasi",text:"Susu hangat itu dingin di luar pintu. Mikayla menangis sampai lelah, dan lelah itu ia sebut lega, padahal besok paginya matanya bengkak dan kepalanya berat."},{who:"Mikayla",text:"Aku nggak apa-apa."},{who:"narasi",text:"Kalimat itu semakin sering ia pakai untuk hal yang tidak benar."}]},
{text:"Mengabaikan jadwal belajar dan pesan sanggar seminggu karena malas segalanya",arah:"abaikan",effects:{mental:-4,motivasi:-5,kelompok:-5},response:[{who:"narasi",text:"Buku-buku itu tertutup, dan rasa bersalah menumpuk lebih cepat daripada materi ujian. Vakum dari sanggar berubah jadi vakum dari segalanya, dan itu bukan istirahat. Itu tenggelam pelan-pelan."},{who:"Chevyta",text:"Kita mulai lagi dari yang kecil ya. Satu halaman saja hari ini."},{who:"narasi",text:"Satu halaman itu terasa mungkin. Ibu memang pandai mengecilkan gunung."}]}
]}},
{who:"narasi",text:"Sebelum tidur, Mikayla menatap lingkaran merah di kalender. Jaraknya sudah tidak sejauh dulu. Ia menghitung minggu dengan jari, lalu berhenti menghitung dan membiarkan malam berjalan sendiri."}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Ada hal tak terduga dari tiga bulan keheningan itu: Mikayla jadi lebih sering berada di dapur. Ia belajar memotong bawang tanpa menangis terlalu banyak, tahu kapan nasi matang dari bunyinya, dan menemukan bahwa Ibu bersenandung ketika memasak, lagu lama yang tidak pernah selesai."},
{who:"Mikayla",text:"Bu, dulu Ibu pengin jadi apa?"},
{who:"Chevyta",text:"Banyak. Pernah pengin ini, pernah pengin itu. Hidup Ibu belok-belok, kayak tarian kamu. Tapi belok bukan berarti salah jalan."},
{who:"Mikayla",text:"Ibu nyesel nggak?"},
{who:"Chevyta",text:"Kadang capek, iya. Nyesel punya kamu? Nggak pernah, sedetik pun nggak."},
{who:"narasi",text:"Mikayla menunduk menatap bawang yang ia potong tidak rata. Ada kalimat-kalimat Ibu yang ia simpan tanpa tahu akan dipakai kapan. Kelak, ketika ia lebih besar dan hidupnya sendiri berbelok, kalimat itu akan kembali seperti musik yang hafal."},
{who:"narasi",text:"Ibu juga tidak selalu benar di bulan-bulan itu. Pernah ia terlalu cemas soal nilai latihan soal sampai Mikayla merasa rumah berubah jadi ruang ujian kedua. Mereka bertengkar kecil, lalu Ibu minta maaf duluan. Mikayla belajar lagi: sayang bukan berarti tidak pernah keliru."},
{who:"Chevyta",text:"Ibu minta maaf ya, kemarin Ibu kelewatan. Nilai kamu bukan harga kamu."},
{who:"Mikayla",text:"Aku juga kemarin ngomongnya kasar."},
{choice:{prompt:"Suasana dapur hangat, tetapi ujian semakin dekat. Bagaimana Mikayla menghabiskan sore itu?",options:[
{text:"Membantu Ibu memasak, lalu belajar dengan kepala lebih ringan",arah:"sehat",effects:{ibu:5,mental:4,fisik:2},response:[{who:"narasi",text:"Makanan sore itu sederhana dan enak karena dibuat berdua. Sesudahnya Mikayla belajar tanpa merasa dikejar. Ternyata kepala juga butuh pemanasan, sama seperti badan."},{who:"Mikayla",text:"Besok aku bantu lagi ya, Bu. Tapi bawang tetap musuhku."},{who:"Chevyta",text:"Musuh yang enak kalau sudah digoreng."}]},
{text:"Menolak membantu, mengurung diri, dan tidak membalas kelompok",arah:"abaikan",effects:{ibu:-5,mental:-3,kelompok:-4},response:[{who:"narasi",text:"Buku itu terbuka, tetapi halaman yang sama dibaca empat kali. Dari dapur terdengar Ibu bersenandung sendiri, dan Mikayla merasa kehilangan sesuatu yang tidak ada di materi ujian."},{who:"Mikayla",text:"Fokus. Fokus."},{who:"narasi",text:"Fokus yang dipaksakan kadang hanya nama lain dari lelah."}]},
{text:"Berlatih gerakan penuh di dapur sampai hampir menabrak meja",arah:"paksa",effects:{fisik:-5,ibu:-3,mental:-2},response:[{who:"Chevyta",text:"Mikayla! Dapur bukan sanggar. Itu ada panci panas."},{who:"narasi",text:"Mikayla berhenti dengan jantung berdebar. Rindunya nyata, tetapi rindu yang tidak hati-hati bisa jadi cedera baru, dan ia sudah pernah belajar harga pelajaran itu."},{who:"Mikayla",text:"Maaf, Bu. Kakiku jalan sendiri."}]}
]}},
{who:"narasi",text:"Malam itu Mikayla sadar tiga bulan ini tidak kosong. Ia kehilangan sore-sore sanggar, tetapi ia mendapat dapur, percakapan, dan versi Ibunya yang selama ini tertutup jadwal. Keheningan ternyata juga punya isinya, kalau seseorang mau mendengarkan."}
]},
{bg:"sekolah-sd",chars:[{id:"mikayla-sd",pos:"tengah",expr:"tekad"}],lines:[
{who:"narasi",text:"Hari ujian datang seperti hari tampil: persiapan panjang, momennya ternyata berjalan saja. Mikayla duduk, menarik napas, dan memperlakukan soal pertama seperti hitungan pertama. Jangan lihat seluruh panggung. Lihat langkah ini dulu."},
{who:"narasi",text:"Ada soal yang mudah, ada yang membuatnya menatap langit-langit. Ia tidak panik. Panik, ia tahu dari belakang panggung, hanya membuat tangan dingin. Ia lewati yang sulit, kembali lagi nanti, persis seperti pulang ke musik."},
{who:"Mikayla",text:"Satu-satu. Kayak latihan. Satu-satu."},
{who:"narasi",text:"Di hari terakhir ujian, teman-teman sekelas bersorak seperti baru dilepas dari sesuatu yang besar. Mikayla ikut tertawa, tetapi di dalam dadanya ada hitungan lain yang selesai: tiga bulan. Vakum itu berakhir. Ia boleh pulang."},
{who:"narasi",text:"Namun anehnya, lega itu bercampur takut. Selama vakum, sanggar adalah hadiah di ujung jalan. Kini ujung jalan itu nyata, dan pertanyaan lama kembali: apakah badannya masih ingat? Apakah tempatnya masih ada?"},
{who:"Rani",text:"UJIAN SELESAI? KAMU BEBAS? Salsa, tasmu harus pindah!"},
{who:"Salsa",text:"Tasku sudah pamit dengan hormat. Mikayla, kami tunggu. Jangan pakai alasan lupa jalan ke sanggar."},
{who:"narasi",text:"Mikayla menatap pesan itu lama, tersenyum sampai pipinya pegal. Tempatnya masih ada. Teman-temannya menjaganya, bahkan ketika ia tidak selalu membalas."},
{choice:{prompt:"Ujian selesai dan sanggar menunggu. Apa langkah pertama Mikayla?",options:[
{text:"Beristirahat sehari, lalu datang ke sanggar dengan rencana bertahap",arah:"sehat",effects:{fisik:4,mental:4,kelompok:3},flag:"kembali_bertahap",response:[{who:"narasi",text:"Sehari istirahat itu bukan penundaan. Itu cara Mikayla menghormati tiga bulan yang baru ia lewati dan badan yang akan ia ajak menari lagi."},{who:"Chevyta",text:"Kamu lulus ujian dan lulus sabar. Dua-duanya susah."},{who:"Mikayla",text:"Yang sabar lebih susah, Bu."}]},
{text:"Langsung latihan penuh hari itu juga untuk membuktikan diri",arah:"paksa",effects:{fisik:-7,mental:-3,motivasi:3},response:[{who:"narasi",text:"Tiga bulan tanpa latihan penuh tidak bisa dibayar dalam satu sore. Napas Mikayla habis lebih cepat, dan Kak Lia harus menghentikannya sebelum ia menyakiti dirinya lagi."},{who:"Kak Lia",text:"Kamu kembali bukan untuk membuktikan. Kamu kembali untuk menari lama."},{who:"narasi",text:"Mikayla mengangguk, malu karena pelajaran lama harus diulang."}]},
{text:"Menunda kembali karena takut sudah tidak bisa",arah:"konflik",effects:{mental:-6,motivasi:-4,kelompok:-3},response:[{who:"narasi",text:"Hari-hari libur lewat dan Mikayla selalu punya alasan. Besok saja. Nanti saja. Takut memang pandai membuat jadwal."},{who:"Chevyta",text:"Mikayla, takut itu boleh ikut. Tapi jangan dia yang nyetir."},{who:"narasi",text:"Kalimat Ibu itu akhirnya menggerakkannya, pelan-pelan."}]}
]}},
{who:"narasi",text:"Kelulusan SD dirayakan sederhana di rumah. Tidak ada pesta besar, hanya makanan enak, foto keluarga, dan Ibu yang menatap ijazah Mikayla seperti menatap panggung lain yang berhasil dilewati anaknya. Mikayla kelas enam selesai. Liburan menuju SMP terbentang di depan, dan di liburan itu, tanpa ia duga, ada panggung yang jauh lebih luas menunggu."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"pelatih",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Pintu sanggar berbunyi sama seperti dulu. Kipasnya sama, lantainya sama, bau kayu dan keringat latihannya sama. Yang berubah adalah Mikayla: lebih tinggi sedikit, lebih sabar banyak, dan membawa tiga bulan keheningan di dalam dadanya seperti bekal."},
{who:"Kak Lia",text:"Selamat lulus. Sekarang, kita lihat badanmu ingat apa saja. Pelan-pelan, tidak usah pamer."},
{who:"narasi",text:"Musik dimainkan. Detik pertama canggung. Detik kedua lebih baik. Lalu, seperti sungai yang menemukan alurnya, gerakan itu kembali. Bukan semuanya sempurna, tetapi kembali. Mikayla hampir menangis di tengah hitungan, lalu mengubahnya jadi senyum."},
{who:"Rani",text:"Tuh kan. Badanmu nggak amnesia."},
{who:"Salsa",text:"Tasku resmi pensiun dari tempatmu. Dia sedih tapi bangga."},
{who:"Mikayla",text:"Aku kangen banget sama kalian. Sama lantai ini juga. Lantainya jangan bilang-bilang ya."},
{who:"narasi",text:"Kak Lia membiarkan mereka tertawa, lalu mengumpulkan kelompok dengan wajah yang Mikayla kenal: wajah kabar besar. Dulu wajah itu membawa panggung Menteri. Mikayla menahan napas tanpa sadar, lalu ingat untuk bernapas."},
{who:"Kak Lia",text:"Liburan ini kita ada kesempatan tampil di acara tari internasional di Ancol. IICF International Dance. Banyak penari, banyak gaya, dunia yang lebih luas dari sanggar kita."},
{who:"narasi",text:"Ruangan meledak lagi, seperti dulu. Mikayla menatap selendangnya. Tiga bulan ia menunggu untuk kembali, dan kepulangannya disambut dunia yang lebih besar. Hidup memang suka memberi peralihan tanpa aba-aba."},
{choice:{prompt:"Baru kembali, Mikayla langsung mendengar kabar IICF di Ancol. Bagaimana ia menyambutnya?",options:[
{text:"Senang, tetapi meminta latihan bertahap agar badannya siap",arah:"sehat",effects:{fisik:4,pelatih:4,motivasi:5},flag:"siap_iicf",response:[{who:"Kak Lia",text:"Itu jawaban penari yang sudah belajar. Kita siapkan sama-sama."},{who:"Mikayla",text:"Aku mau tampil bagus, Kak. Tapi aku juga mau tetap bisa nari sesudahnya."},{who:"narasi",text:"Dulu kalimat kedua itu tidak akan terucap. Tiga bulan keheningan dan satu cedera telah mengajarkannya."}]},
{text:"Diam saja dan tidak ikut bersemangat bersama kelompok",arah:"abaikan",effects:{kelompok:-5,motivasi:-3},response:[{who:"narasi",text:"Teman-temannya bersorak dan Mikayla hanya menatap lantai. Ia sebenarnya senang, tetapi takutnya lebih cepat bicara daripada senangnya."},{who:"Rani",text:"Mikayla? Kamu nggak senang?"},{who:"Mikayla",text:"Senang. Cuma... kaget."},{who:"narasi",text:"Kaget itu jujur. Hanya saja belum lengkap."}]},
{text:"Berjanji mengejar tiga bulan dalam seminggu",arah:"paksa",effects:{fisik:-6,mental:-3,motivasi:3},response:[{who:"Kak Lia",text:"Tidak. Tiga bulan tidak dikejar seminggu, Mikayla. Kita sudah pernah bicara harga cara itu."},{who:"narasi",text:"Mikayla menunduk. Semangatnya nyata, tetapi semangat juga butuh diarahkan, seperti selendang butuh tangan yang tahu kapan menahan."},{who:"Mikayla",text:"Iya, Kak. Pelan tapi pasti."}]}
]}},
{who:"narasi",text:"Sore itu Mikayla pulang dengan tas latihan di bahu, pertama kalinya dalam tiga bulan. Tas itu terasa ringan dan berat sekaligus: ringan karena ia kembali, berat karena Ancol menunggu. Di jalan, ia bersenandung pelan, lagu yang tidak selesai, seperti Ibu di dapur."}
]}
]},
{id:9,title:"Kembali Menari",subtitle:"Liburan SD ke SMP — IICF International Dance di Ancol",scenes:[
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Liburan antara SD dan SMP adalah negeri perbatasan. Mikayla bukan lagi anak SD, belum juga anak SMP. Di negeri itu, jadwalnya hanya satu yang jelas: latihan menuju IICF International Dance di Ancol."},
{who:"narasi",text:"Kembali berlatih sesudah vakum ternyata bukan soal mengingat gerakan saja. Staminanya harus dibangun lagi, kelenturannya ditawar pelan-pelan, dan kepercayaan dirinya naik turun seperti sinyal ponsel di perjalanan."},
{who:"Kak Lia",text:"Kita tidak mengejar Mikayla yang dulu. Kita membangun Mikayla yang sekarang. Bedanya besar."},
{who:"Mikayla",text:"Mikayla yang sekarang napasnya lebih pendek, Kak."},
{who:"Kak Lia",text:"Untuk minggu ini. Minggu depan kita lihat lagi."},
{who:"narasi",text:"Rani dan Salsa menemaninya tanpa membuat itu terasa seperti belas kasihan. Mereka mengulang bagian yang sama, mengeluh dengan dramatis yang sama, dan membagi jajanan dengan aturan yang sama: yang terakhir datang, terakhir memilih."},
{who:"Salsa",text:"Aturan jajanan itu hukum sanggar. Menteri pun nggak bisa ubah."},
{who:"Rani",text:"Jangan bawa-bawa Menteri buat gorengan, Sal."},
{who:"narasi",text:"Mikayla tertawa sampai harus mengulang hitungan. Ia merindukan ini lebih dari panggung mana pun: ruangan yang mengenalnya, teman yang tidak perlu ia jelaskan apa-apa, dan lelah yang enak sesudah latihan yang benar."},
{choice:{prompt:"Stamina Mikayla belum kembali sepenuhnya. Bagaimana ia berlatih minggu ini?",options:[
{text:"Mengikuti tahapan Kak Lia dan mencatat kemajuan kecil",arah:"sehat",effects:{fisik:5,pelatih:4,mental:3},flag:"stamina_kembali",response:[{who:"narasi",text:"Catatannya sederhana: hari ini napas lebih panjang, hari ini peralihan bersih dua kali. Kemajuan kecil yang ditulis ternyata tidak terasa kecil."},{who:"Mikayla",text:"Pelan juga maju. Aku kenal kalimat ini."},{who:"Kak Lia",text:"Dan sekarang kamu membuktikannya dua kali."}]},
{text:"Menambah latihan sendiri sampai kakinya gemetar",arah:"paksa",effects:{fisik:-8,mental:-3,motivasi:2},flag:"kelelahan_iicf",response:[{who:"narasi",text:"Gemetar itu bukan tanda hebat. Itu tanda badan yang baru kembali lalu langsung ditagih utang tiga bulan. Besoknya Mikayla harus latihan ringan, dan ia kesal pada dirinya sendiri."},{who:"Mikayla",text:"Aku tahu aturannya. Kenapa aku langgar terus ya?"},{who:"narasi",text:"Karena tahu dan sabar adalah dua pelajaran yang berbeda."}]},
{text:"Marah kepada Rani yang mengingatkannya untuk istirahat",arah:"konflik",effects:{kelompok:-6,mental:-4},response:[{who:"Mikayla",text:"Kamu bukan pelatihku, Ran!"},{who:"Rani",text:"Iya. Aku temanmu. Makanya aku ingetin."},{who:"narasi",text:"Mikayla terdiam. Teguran teman memang kadang terasa seperti cermin, dan cermin tidak selalu menyenangkan."}]}
]}},
{who:"narasi",text:"Menjelang hari tampil, gerakan mereka mulai utuh lagi. Bukan utuh yang dipaksakan, melainkan utuh yang tumbuh. Mikayla merasakannya di napasnya yang tidak lagi tertahan dan di senyumnya yang tidak lagi dibuat-buat."}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Perjalanan ke Ancol dimulai pagi-pagi, ketika Jakarta belum sepenuhnya bangun dan jalanan masih memberi ampun. Tas kostum di pangkuan Mikayla, Ibu di sebelahnya, dan kota bergerak pelan di luar jendela seperti film yang diputar untuk mereka berdua."},
{who:"Chevyta",text:"Deg-degan?"},
{who:"Mikayla",text:"Deg-degan yang enak. Beda sama yang dulu."},
{who:"Chevyta",text:"Bedanya apa?"},
{who:"Mikayla",text:"Dulu aku takut salah. Sekarang aku penasaran. Katanya penarinya dari mana-mana, Bu. Gaya tarinya beda-beda."},
{who:"narasi",text:"Ibu tersenyum. Anak yang dulu mengukur dirinya dari kesalahan kini mulai mengukur dunia dari rasa ingin tahu. Itu pertumbuhan yang tidak tercatat di ijazah mana pun, tetapi Ibu mencatatnya."},
{who:"narasi",text:"Di perjalanan, Mikayla teringat semua panggungnya: lomba pertama di Wali Kota Jakarta Timur, perform yang sangat banyak sampai ia tidak menghitung lagi, cedera, vakum, dan panggung besar kelas enam. Setiap panggung mengajarinya hal berbeda. Ancol, ia rasa, akan mengajarinya tentang luas."},
{who:"Chevyta",text:"Nanti kalau lihat penari yang hebat banget, jangan langsung merasa kecil ya. Lihat itu buat belajar, bukan buat menghukum diri."},
{who:"Mikayla",text:"Ibu tahu saja isi kepalaku."},
{who:"Chevyta",text:"Ibu yang bikin kepalanya. Sedikit-sedikit tahu."},
{choice:{prompt:"Di perjalanan, Mikayla membayangkan penari-penari hebat di Ancol. Apa yang ia putuskan?",options:[
{text:"Menonton sebanyak mungkin dan mencatat hal yang ia pelajari",arah:"sehat",effects:{mental:4,motivasi:5},flag:"mata_terbuka",response:[{who:"Mikayla",text:"Aku mau lihat semuanya. Yang beda dari kita juga."},{who:"Chevyta",text:"Itu cara penari tumbuh. Bukan cuma latihan, tapi juga melihat dunia."},{who:"narasi",text:"Mikayla menyiapkan buku catatannya di tas, di sebelah peniti cadangan. Dua-duanya alat bertahan hidup versi sanggar."}]},
{text:"Tidak mau menonton kelompok lain agar tidak minder",arah:"abaikan",effects:{mental:-3,motivasi:-4,kelompok:-4},response:[{who:"Mikayla",text:"Aku di ruang ganti saja nanti. Biar fokus."},{who:"narasi",text:"Fokus itu alasan yang bagus. Tetapi Mikayla tahu sebagian alasannya adalah takut merasa kecil, dan takut yang dituruti biasanya membesar."},{who:"Chevyta",text:"Pikirkan lagi nanti di sana ya."}]},
{text:"Mengulang gerakan di kursi kendaraan sampai pusing",arah:"paksa",effects:{fisik:-5,mental:-3},response:[{who:"Chevyta",text:"Mikayla, kendaraan jalan, kamu nari di kursi. Nanti mual baru tahu."},{who:"narasi",text:"Ia berhenti, tetapi kepalanya sudah ringan dengan cara yang tidak enak. Pelajaran lama datang dalam bentuk baru: simpan tenaga untuk panggung."},{who:"Mikayla",text:"Iya, Bu. Aku lihat jendela saja."}]}
]}},
{who:"narasi",text:"Ketika Ancol semakin dekat, udara berubah. Ada bau laut yang samar di antara bau kota, dan langit terasa lebih lebar. Mikayla menempelkan dahinya ke jendela sebentar. Dunia tari yang selama ini sebesar sanggar ternyata punya pantai."}
]},
{bg:"ancol",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"IICF International Dance menyambut mereka dengan keramaian yang berbeda dari acara mana pun yang pernah Mikayla datangi. Kostum warna-warni dari berbagai daerah dan gaya, musik yang bocor dari panggung lain, bahasa dan logat yang bercampur di udara Ancol yang hangat."},
{who:"Rani",text:"Lihat itu. Kostumnya beda banget. Gerakannya pasti beda juga."},
{who:"Salsa",text:"Aku merasa sanggar kita kecil. Tapi kecil yang lucu, kan?"},
{who:"Mikayla",text:"Kecil bukan berarti nggak penting. Kita bawa Betawi ke sini."},
{who:"narasi",text:"Ia mengucapkannya dengan yakin, lalu terkejut sendiri oleh keyakinan itu. Di tengah dunia yang luas, tarian daerahnya tidak mengecil. Tarian itu justru menemukan tempatnya: satu warna di antara banyak warna, dan warna itu tidak perlu menjadi warna lain."},
{who:"narasi",text:"Mereka menonton kelompok lain sebentar. Ada gerakan yang cepat seperti kipas, ada yang pelan seperti air, ada yang membuat penonton menahan napas. Mikayla mencatat bukan gerakannya, melainkan rasanya: berani, tenang, gembira. Tari ternyata bahasa yang punya banyak logat.",jika:"mata_terbuka"},
{who:"narasi",text:"Dari kejauhan musik kelompok lain terdengar. Mikayla semula ingin menghindar, tetapi rasa penasarannya menang sedikit demi sedikit. Dunia yang luas ternyata tidak semenakutkan bayangannya.",tanpa:"mata_terbuka"},
{who:"Kak Lia",text:"Lihat baik-baik. Setiap kelompok membawa rumahnya masing-masing. Kita juga. Tugas kita bukan jadi mereka. Tugas kita membawa rumah kita dengan bangga."},
{who:"narasi",text:"Mikayla menatap selendang di tasnya. Rumah. Sanggar, dapur Ibu, Jakarta, Betawi. Semua itu terlipat di dalam kain yang akan ia bentangkan di panggung Ancol."},
{choice:{prompt:"Kelompok lain tampil memukau dan penonton bersorak. Apa yang Mikayla rasakan dan lakukan?",options:[
{text:"Bertepuk tangan tulus dan belajar dari keberanian mereka",arah:"sehat",effects:{mental:5,motivasi:4,kelompok:3},response:[{who:"narasi",text:"Tepuk tangan Mikayla keras dan jujur. Mengagumi orang lain ternyata tidak mengurangi dirinya sedikit pun. Itu pelajaran yang akan ia pakai seumur hidup."},{who:"Salsa",text:"Kamu nggak minder?"},{who:"Mikayla",text:"Sedikit. Tapi mindernya kalah sama kagumnya."}]},
{text:"Membandingkan diri sampai semangatnya runtuh",arah:"konflik",effects:{mental:-7,motivasi:-4},response:[{who:"Mikayla",text:"Kita nggak akan sekeren itu."},{who:"Rani",text:"Kita nggak harus sekeren itu. Kita harus jadi kita yang paling rapi."},{who:"narasi",text:"Mikayla mengangguk, tetapi perbandingan itu masih duduk di dadanya seperti penonton yang tidak diundang."}]},
{text:"Pergi menjauh dan melewatkan briefing kelompok",arah:"abaikan",effects:{kelompok:-6,pelatih:-5},flag:"lewat_briefing",response:[{who:"narasi",text:"Ketika kembali, kelompoknya sudah tahu urutan masuk dan titik berdiri. Mikayla harus bertanya bisik-bisik, dan Kak Lia menatapnya dengan kecewa yang tenang."},{who:"Kak Lia",text:"Luas itu buat dilihat, Mikayla. Bukan buat hilang."},{who:"narasi",text:"Ia menunduk. Teguran itu adil."}]}
]}},
{who:"narasi",text:"Petugas acara memanggil kelompok mereka untuk bersiap. Jantung Mikayla berdetak lebih cepat, tetapi kali ini detaknya seperti genderang yang mengajak, bukan alarm yang memperingatkan."}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"tekad"},{id:"rani",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Ruang ganti penuh cermin, peniti, dan anak-anak dari berbagai kelompok yang sama-sama deg-degan dalam bahasa masing-masing. Mikayla memasang kostumnya yang sopan dan rapi, mengecek selendangnya dua kali, lalu membantu Rani yang peniti cadangannya, seperti biasa, hilang."},
{who:"Rani",text:"Penitiku kabur. Dia takut panggung internasional."},
{who:"Mikayla",text:"Pakai punyaku. Ibu masukkan ekstra. Ibu memang peramal peniti."},
{who:"Salsa",text:"Ibumu itu pelatih bayangan kita. Bagian logistik dan perasaan."},
{who:"narasi",text:"Mikayla tertawa. Benar juga. Ibu tidak pernah mengajarinya satu gerakan pun, tetapi tanpa Ibu, berapa banyak panggung yang tidak akan pernah ia capai? Antar-jemput, kostum, makanan, dan kalimat-kalimat yang menahannya ketika ia mau runtuh."},
{who:"narasi",text:"Kelelahan dari latihan berlebihan minggu itu masih terasa di kakinya. Ia duduk sebentar, bernapas, dan tidak berpura-pura segar.",jika:"kelelahan_iicf"},
{who:"Kak Lia",text:"Dengarkan. Ini panggung pertama Mikayla sesudah vakum, dan panggung besar buat kita semua. Tidak ada yang harus membuktikan apa-apa sendirian. Masuk bareng, nari bareng, pulang ke musik bareng."},
{who:"Mikayla",text:"Kak, kalau aku gugup di tengah?"},
{who:"Kak Lia",text:"Lihat temanmu. Kamu sudah tahu caranya. Kamu sudah pernah melakukannya di panggung yang lebih menakutkan."},
{who:"narasi",text:"Benar. Ia sudah menari di hadapan Menteri Kebudayaan. Ia sudah cedera dan kembali, vakum dan kembali. Gugup hari ini bukan musuh baru. Gugup hanya teman lama yang berisik."},
{choice:{prompt:"Beberapa menit sebelum tampil di Ancol, apa yang Mikayla lakukan?",options:[
{text:"Memimpin napas pelan bersama kelompok",arah:"sehat",effects:{kelompok:5,mental:4,pelatih:3},flag:"pimpin_napas",response:[{who:"Mikayla",text:"Tarik napas bareng ya. Kita masuk dari napas, bukan dari takut."},{who:"narasi",text:"Kak Lia memperhatikan dari pintu tanpa menyela. Ada sesuatu yang ia lihat hari itu pada Mikayla, sesuatu yang belum ia ucapkan."},{who:"Salsa",text:"Kamu makin kayak pelatih kecil, Mik."}]},
{text:"Latihan gerakan sulit terus sampai berkeringat sebelum tampil",arah:"paksa",effects:{fisik:-6,mental:-3},response:[{who:"narasi",text:"Keringat itu datang sebelum musik. Kak Lia menghentikannya dan menyuruhnya duduk, dan Mikayla menurut dengan kesal pada kebiasaan lamanya sendiri."},{who:"Kak Lia",text:"Tenagamu buat panggung. Selalu buat panggung."},{who:"Mikayla",text:"Iya, Kak. Maaf."}]},
{text:"Mengabaikan anggota yang gugup di sebelahnya",arah:"abaikan",effects:{kelompok:-5,mental:-2},response:[{who:"narasi",text:"Anggota itu meremas selendangnya sendiri sampai kusut. Mikayla melihatnya, lalu menatap cermin lagi. Momen untuk menolong lewat begitu saja, dan ia merasakannya."},{who:"Mikayla",text:"Fokus ke diri sendiri dulu."},{who:"narasi",text:"Padahal kelompok yang kuat justru lahir dari momen-momen kecil seperti itu."}]}
]}},
{who:"narasi",text:"Nama kelompok mereka dipanggil. Mikayla berdiri, merapikan selendangnya sekali lagi, dan berjalan menuju cahaya Ancol bersama orang-orang yang paling ia percaya di dunia tari."}
]},
{bg:"panggung",chars:[{id:"mikayla-tari-sd",pos:"tengah",expr:"senang"},{id:"rani",pos:"kiri",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Panggung Ancol terbuka ke udara dan langit. Penontonnya campur: keluarga, penari lain, pengunjung yang berhenti karena musik. Di kejauhan, laut ada di suatu tempat, dan angin sesekali menyentuh selendang mereka seperti ikut menari."},
{who:"narasi",text:"Musik Betawi mulai, dan Mikayla merasa pulang di tempat yang asing. Itu keajaiban tarian daerah: ia membawa rumah ke mana pun, bahkan ke panggung internasional di tepi laut, bahkan sesudah tiga bulan keheningan."},
{who:"narasi",text:"Gerakannya tidak hanya hafal. Gerakannya hidup. Ia tersenyum kepada penonton yang tidak ia kenal, menoleh tepat pada hitungan, dan merasakan kelompoknya bergerak seperti satu napas yang dibagi-bagi."},
{minigame:"ritme",title:"IICF International Dance — Ancol",difficulty:2},
{who:"narasi",text:"Tepuk tangan penonton Ancol hangat dan panjang. Mikayla menunduk hormat, dan ketika mengangkat kepala, ia melihat Ibu di antara penonton, bertepuk tangan paling sungguh-sungguh seperti selalu. Tiga bulan vakum, satu kelulusan, dan kini ini. Dadanya penuh sampai hampir tumpah."},
{who:"Rani",text:"Kita barusan tampil di acara internasional. Aku mau tulis di buku harian pakai huruf besar."},
{who:"Salsa",text:"Aku mau makan. Perayaan itu harus ada makannya, itu hukum."},
{who:"Mikayla",text:"Aku tadi nggak mikir takut sama sekali. Aku cuma mikir, ini rumahku, dan aku bawa ke sini."},
{choice:{prompt:"Sesudah tampil, kelompok lain masih menari. Apa yang Mikayla pilih?",options:[
{text:"Menonton sampai selesai dan berkenalan seperlunya dengan penari lain",arah:"sehat",effects:{mental:4,motivasi:5,kelompok:3},flag:"dunia_lebih_luas",response:[{who:"narasi",text:"Sore itu Mikayla melihat lebih banyak cara manusia bergerak mengikuti musik daripada yang pernah ia bayangkan. Setiap gaya punya rumahnya. Ia pulang dengan kepala penuh dan hati yang lebih luas."},{who:"Mikayla",text:"Ternyata dunia tari gede banget. Dan kita ada di dalamnya."},{who:"Kak Lia",text:"Itu pelajaran hari ini. Simpan baik-baik."}]},
{text:"Kesal karena kelompok lain mendapat sorakan lebih keras",arah:"konflik",effects:{mental:-6,kelompok:-3},response:[{who:"Mikayla",text:"Sorakan buat mereka lebih keras dari buat kita."},{who:"Salsa",text:"Mikayla, ini festival, bukan lomba sorakan."},{who:"narasi",text:"Ia tahu Salsa benar. Iri kecil itu manusiawi, tetapi ia tidak mau iri itu mencuri sore Ancolnya."}]},
{text:"Duduk sendiri menikmati laut dan lega",arah:"netral",effects:{mental:3,fisik:2},response:[{who:"narasi",text:"Angin Ancol mengeringkan keringat di dahinya. Mikayla duduk sebentar, membiarkan hari itu mengendap. Kadang bahagia tidak perlu ramai."},{who:"Mikayla",text:"Aku kembali."},{who:"narasi",text:"Dua kata itu, di tepi laut, terasa seperti janji yang ditepati."}]}
]}},
{who:"narasi",text:"Matahari Ancol mulai turun ketika mereka berkemas. Kostum dilipat, peniti dikumpulkan, foto kelompok diambil dengan gaya yang tidak ada yang kompak. Mikayla menatap panggung sekali lagi sebelum pergi. Ia datang sebagai anak yang baru vakum. Ia pulang sebagai penari yang melihat dunia."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di rumah malam itu, cerita Ancol tumpah di meja makan seperti biasa: kostum warna-warni, musik dari panggung lain, angin laut, dan Salsa yang hukum perayaannya selalu soal makanan. Ibu mendengarkan sambil tersenyum seperti penonton paling setia."},
{who:"Mikayla",text:"Bu, ternyata tari itu banyak banget macamnya. Dan semuanya penting. Kita nggak harus jadi yang paling hebat buat jadi penting."},
{who:"Chevyta",text:"Itu kalimat orang besar, Mikayla."},
{who:"Mikayla",text:"Aku kan mau SMP. Harus mulai besar sedikit."},
{who:"narasi",text:"SMP. Kata itu menggantung di udara. Sekolah baru, teman baru, jadwal baru. Mikayla belum tahu bagaimana membagi hidupnya nanti, tetapi malam itu ia terlalu bahagia untuk cemas terlalu jauh."},
{who:"narasi",text:"Kak Lia mengirim pesan ke kelompok: terima kasih untuk hari ini, istirahat yang cukup, dan Mikayla diminta datang sedikit lebih awal pada latihan berikutnya. Hanya itu. Tidak ada penjelasan."},
{who:"Mikayla",text:"Bu, Kak Lia nyuruh aku datang lebih awal. Aku salah apa ya?"},
{who:"Chevyta",text:"Belum tentu salah. Kadang dipanggil lebih awal itu karena dipercaya."},
{who:"narasi",text:"Mikayla menatap pesan itu lama. Diperpercaya. Kata itu bergetar pelan di dadanya, seperti musik dari panggung sebelah yang belum ia lihat."},
{choice:{prompt:"Pesan Kak Lia membuat Mikayla penasaran. Bagaimana ia menghabiskan malam itu?",options:[
{text:"Tidur cukup dan datang lebih awal dengan kepala jernih",arah:"sehat",effects:{fisik:4,mental:4,pelatih:3},response:[{who:"narasi",text:"Ia menyiapkan tas, mengatur alarm, dan tidur dengan penasaran yang sehat. Besok akan menjawab besok."},{who:"Mikayla",text:"Apa pun itu, aku dengarkan dulu."},{who:"narasi",text:"Itu juga pelajaran dari cedera dan vakum: dengarkan dulu."}]},
{text:"Cemas semalaman dan mengarang kemungkinan terburuk",arah:"konflik",effects:{mental:-6,fisik:-3},response:[{who:"narasi",text:"Di kepalanya, ia dikeluarkan dari kelompok tiga kali dan dimarahi lima kali sebelum tengah malam. Padahal pesan itu hanya satu kalimat sopan."},{who:"Mikayla",text:"Kenapa otakku dramatis banget sih?"},{who:"narasi",text:"Karena ia peduli. Peduli memang kadang berisik."}]},
{text:"Berlatih sampai larut agar siap apa pun yang terjadi",arah:"paksa",effects:{fisik:-6,mental:-3,motivasi:2},response:[{who:"narasi",text:"Ia berlatih dalam lelah, dan lelah tidak pernah membuat siapa pun lebih siap. Ibu akhirnya mengetuk pintu dan menyuruhnya tidur dengan suara yang tidak bisa ditawar."},{who:"Chevyta",text:"Siap itu termasuk tidur, Mikayla."},{who:"Mikayla",text:"Iya, Bu."}]}
]}},
{who:"narasi",text:"Beberapa hari sesudah Ancol, Mikayla akan datang lebih awal ke sanggar dan mendengar permintaan yang mengubah tempatnya di ruangan itu selamanya. Tetapi malam ini, ia hanya anak yang baru kembali menari, tidur dengan bau laut yang masih samar di rambutnya dan selendang yang terlipat rapi, siap untuk apa pun berikutnya."}
]}
]},
{id:10,title:"Sebuah Kepercayaan Baru",subtitle:"Ketua Kelompok 3, asisten pelatih, dan awal SMP",scenes:[
{bg:"sanggar-sepi",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sanggar yang sepi punya bunyi sendiri: kipas yang belum dinyalakan, lantai yang dingin, dan cahaya sore yang masuk miring dari jendela. Mikayla datang lebih awal seperti diminta, beberapa hari sesudah Ancol, dengan pertanyaan yang sudah ia bawa tidur."},
{who:"Kak Lia",text:"Duduk, Mikayla. Kakak mau bicara serius, tapi bukan marah. Wajahmu jangan kayak mau dihukum."},
{who:"Mikayla",text:"Aku kira aku salah sesuatu di Ancol, Kak."},
{who:"Kak Lia",text:"Justru sebaliknya. Di Ancol Kakak lihat kamu menenangkan kelompok, membantu teman, dan menari seperti orang yang tahu kenapa dia menari. Itu tidak bisa diajarkan dalam seminggu."},
{who:"narasi",text:"Mikayla teringat napas pelan di ruang ganti dan peniti cadangan untuk Rani. Hal-hal kecil yang ia kira biasa saja. Ternyata Kak Lia melihatnya, dan yang ia lihat bukan hanya penari.",jika:"pimpin_napas"},
{who:"Kak Lia",text:"Kakak minta kamu jadi Ketua Kelompok 3. Sekalian membantu Kakak sebagai asisten pelatih. Kamu yang menjaga latihan mereka, mengingatkan hitungan, dan jadi contoh cara berlatih yang benar."},
{who:"narasi",text:"Ruangan sepi itu tiba-tiba terasa sangat besar. Ketua Kelompok 3. Asisten pelatih. Mikayla yang dulu hanya ingin melihat sanggar, yang pernah cedera karena tidak tahu batas, yang baru saja vakum tiga bulan, kini diminta menjaga orang lain."},
{who:"Mikayla",text:"Kak, aku baru mau masuk SMP. Aku masih sering gugup. Aku juga pernah maksa badan sampai cedera."},
{who:"Kak Lia",text:"Justru karena itu. Kamu tahu harga memaksa. Kamu tahu rasanya tertinggal. Ketua yang baik bukan yang tidak pernah jatuh, Mikayla. Ketua yang baik itu yang ingat rasanya jatuh."},
{choice:{prompt:"Kepercayaan besar itu diletakkan di depan Mikayla. Bagaimana ia menjawab?",options:[
{text:"Menerima dengan jujur soal takutnya dan meminta dibimbing",arah:"sehat",effects:{pelatih:5,mental:4,motivasi:5},flag:"terima_kepercayaan",response:[{who:"Mikayla",text:"Aku mau, Kak. Tapi aku takut salah. Kalau aku keliru, Kakak tegur ya, jangan dibiarkan."},{who:"Kak Lia",text:"Itu kalimat ketua. Kita belajar sama-sama."},{who:"narasi",text:"Mikayla mengangguk, dan anggukan itu terasa seperti pintu baru yang dibuka dari dalam."}]},
{text:"Menerima lalu berjanji akan latihan paling keras dari semua orang",arah:"paksa",effects:{fisik:-6,mental:-3,motivasi:3},response:[{who:"Mikayla",text:"Aku akan latihan paling banyak, Kak. Biar pantas."},{who:"Kak Lia",text:"Pantas itu bukan paling capek, Mikayla. Ingat pelajaranmu sendiri."},{who:"narasi",text:"Ia tersipu. Kebiasaan lama memang suka datang memakai baju tanggung jawab."}]},
{text:"Menolak karena merasa tidak akan pernah cukup baik",arah:"konflik",effects:{mental:-6,pelatih:-3,motivasi:-3},response:[{who:"Mikayla",text:"Aku nggak bisa, Kak. Nanti mereka kecewa."},{who:"Kak Lia",text:"Pikirkan dulu beberapa hari. Takut boleh bicara, tapi jangan takut yang memutuskan sendirian."},{who:"narasi",text:"Mikayla pulang membawa pertanyaan itu seperti tas yang lebih berat dari biasanya. Jawabannya akan datang, pelan-pelan, seperti semua hal penting dalam hidupnya."}]}
]}},
{who:"narasi",text:"Ketika teman-temannya datang, Rani langsung tahu ada sesuatu dari wajah Mikayla. Salsa menebak tiga hal yang semuanya salah dan satu yang hampir benar. Ketika kabar itu akhirnya diucapkan, sanggar yang sepi berubah ramai dalam sekejap."},
{who:"Salsa",text:"KETUA KELOMPOK 3? Asisten pelatih? Mikayla, kamu naik pangkat melewati tas aku!"},
{who:"Rani",text:"Aku bangga. Tapi kalau kamu jadi galak, aku tiup peluit imajinerku."},
{who:"Mikayla",text:"Aku nggak akan galak. Aku cuma... akan sering bilang napas. Kayak Kak Lia versi kecil."}
]},
{bg:"sekolah-smp",chars:[{id:"mikayla-smp",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Hari-hari pertama di SMP di Jakarta terasa seperti sanggar baru dengan aturan yang belum ia hafal. Gedungnya berbeda, wajah-wajahnya baru, dan Mikayla kembali menjadi anak baru, peran yang sebenarnya sudah pernah ia mainkan dan menangkan."},
{who:"narasi",text:"Di sekolah, tidak ada yang tahu ia baru menari di Ancol atau pernah tampil di hadapan Menteri Kebudayaan. Ia hanya anak baru dengan tas yang rapi dan keberanian yang ia simpan baik-baik. Anehnya, itu terasa melegakan. Ia boleh dikenal dari awal lagi."},
{who:"Mikayla",text:"Anak baru lagi. Oke. Aku pernah jadi anak baru dan hasilnya lumayan."},
{who:"narasi",text:"Pelajaran SMP lebih banyak, guru-gurunya berganti tiap mata pelajaran, dan tugas datang seperti latihan tambahan yang tidak bisa ditawar. Mikayla cepat sadar: membagi waktu sekolah dan sanggar akan menjadi tarian tersendiri, dengan hitungan yang tidak boleh ia lewatkan."},
{who:"narasi",text:"Di sanggar ia ketua. Di sekolah ia murid baru yang masih mencari kantin. Dua peran itu kadang bertabrakan di kepalanya, dan ia belajar bahwa manusia memang bisa menjadi beberapa hal sekaligus tanpa harus sempurna di semuanya."},
{who:"Chevyta",text:"Bagaimana sekolah barunya?"},
{who:"Mikayla",text:"Besar, Bu. Aku belum hafal semuanya. Tapi aku nggak hilang, itu kemajuan."},
{who:"Chevyta",text:"Tidak hilang di minggu pertama itu prestasi keluarga kita."},
{choice:{prompt:"Sekolah baru dan tanggung jawab sanggar datang bersamaan. Apa strategi Mikayla?",options:[
{text:"Membuat jadwal mingguan sekolah, sanggar, dan istirahat",arah:"sehat",effects:{mental:5,fisik:3,ibu:3},flag:"jadwal_smp",response:[{who:"narasi",text:"Jadwal itu ditempel di kamar, dengan warna berbeda untuk sekolah, sanggar, dan waktu kosong yang sengaja dikosongkan. Waktu kosong, ia pelajari, juga harus dijadwalkan agar tidak dicuri."},{who:"Mikayla",text:"Kalau nggak ditulis, nanti aku kira aku bisa semuanya."},{who:"Chevyta",text:"Dan kamu manusia, bukan jadwal berjalan."}]},
{text:"Mengabaikan tugas sekolah demi sanggar",arah:"abaikan",effects:{mental:-4,ibu:-5,pelatih:-4},flag:"tugas_terbengkalai",response:[{who:"narasi",text:"Tugas-tugas itu menumpuk diam-diam, seperti peniti yang hilang satu-satu. Ketika akhirnya terlihat, tumpukannya membuat Mikayla panik di dua dunia sekaligus."},{who:"Mikayla",text:"Aku kira sanggar lebih penting."},{who:"Chevyta",text:"Dua-duanya hidup kamu. Jangan suruh mereka berkelahi."}]},
{text:"Mengisi setiap jam kosong dengan latihan tambahan",arah:"paksa",effects:{fisik:-7,mental:-4},response:[{who:"narasi",text:"Ketua baru itu ingin membuktikan diri, dan pembuktian itu menagih tidurnya. Di kelas ia mengantuk, di sanggar ia tidak setajam biasanya. Dua dunia sama-sama mendapat sisa."},{who:"Kak Lia",text:"Ketua yang lelah bukan contoh yang baik, Mikayla."},{who:"narasi",text:"Teguran itu singkat dan tepat sasaran."}]}
]}},
{who:"narasi",text:"Sore itu Mikayla pulang dari sekolah dengan seragam yang masih terasa baru dan kepala penuh nama guru. Di tasnya ada buku pelajaran dan selendang. Dua dunia dalam satu tas. Ia tersenyum sendiri di jalan. Mungkin memang begitu hidupnya sekarang."}
]},
{bg:"sanggar",chars:[{id:"mikayla-smp",pos:"tengah",expr:"tekad"},{id:"anggota1",pos:"kiri",expr:"netral"},{id:"anggota2",pos:"kanan",expr:"sedih"}],lines:[
{who:"narasi",text:"Latihan pertama sebagai Ketua Kelompok 3 membuat Mikayla gugup dengan cara yang baru. Dulu ia gugup soal gerakannya sendiri. Kini ia gugup soal ruangan: apakah semua datang, apakah pemanasan cukup, apakah ada yang diam-diam menahan sakit seperti dulu ia pernah."},
{who:"Mikayla",text:"Kita pemanasan dulu ya. Yang badannya nggak enak, bilang. Nggak akan dimarahi. Aku serius."},
{who:"Anggota",text:"Kak Mikayla, kalau aku lupa gerakan di tengah bagaimana?"},
{who:"narasi",text:"Kak Mikayla. Panggilan itu membuatnya berhenti sepersekian detik. Ia masih merasa anak yang sama, tetapi di mata anggota itu, ia adalah orang yang tahu jawaban. Ia menarik napas dan menjawab dengan kalimat yang dulu menyelamatkannya."},
{who:"Mikayla",text:"Lihat temanmu, ambil hitungan berikutnya, lanjut. Penari itu yang tahu cara pulang ke musik."},
{who:"narasi",text:"Dari pintu, Kak Lia tersenyum kecil dan tidak menyela. Kalimat itu kini berpindah tangan, seperti selendang yang diwariskan."},
{who:"narasi",text:"Latihan berjalan tidak mulus-mulus amat. Ada yang bercanda terlalu lama, ada yang tertinggal, ada yang ingin mengulang terus sampai lelah. Mikayla melihat dirinya yang dulu di mana-mana, dan itu membuatnya sabar sekaligus ingin tertawa."},
{choice:{prompt:"Seorang anggota memaksa mengulang gerakan sulit walau sudah lelah. Apa yang Ketua Mikayla lakukan?",options:[
{text:"Menghentikannya dengan lembut dan menjelaskan harga memaksa",arah:"sehat",effects:{kelompok:5,pelatih:4,mental:3},flag:"ketua_yang_menjaga",response:[{who:"Mikayla",text:"Cukup dulu ya. Aku pernah maksa kayak gitu dan bayarnya mahal. Kita mau kamu nari lama, bukan nari capek."},{who:"Anggota",text:"Kakak pernah cedera?"},{who:"Mikayla",text:"Pernah. Makanya aku galak soal istirahat."},{who:"narasi",text:"Anggota itu duduk, dan ruangan belajar sesuatu yang tidak ada di gerakan mana pun."}]},
{text:"Membiarkannya karena takut dianggap ketua yang mengekang",arah:"abaikan",effects:{kelompok:-6,pelatih:-4},response:[{who:"narasi",text:"Anggota itu terus mengulang sampai napasnya habis dan gerakannya berantakan. Mikayla tahu ia seharusnya menghentikan. Diamnya bukan kebaikan; diamnya adalah takut yang menyamar."},{who:"Kak Lia",text:"Menjaga itu tugasmu, Mikayla. Bahkan kalau tidak populer."},{who:"narasi",text:"Ia mengangguk, malu, dan mencatatnya."}]},
{text:"Memarahinya di depan semua orang",arah:"konflik",effects:{kelompok:-7,mental:-4},response:[{who:"Mikayla",text:"Sudah dibilang berhenti ya berhenti!"},{who:"narasi",text:"Ruangan diam dengan cara yang tidak enak. Mikayla langsung tahu suaranya terlalu keras. Tegas dan marah ternyata dua hal yang harus ia pelajari bedanya."},{who:"Anggota",text:"Maaf, Kak."},{who:"narasi",text:"Maaf itu terdengar kecil, dan Mikayla menyesal lebih besar."}]}
]}},
{who:"narasi",text:"Di akhir latihan, anggota-anggota itu pamit satu-satu. Mikayla mematikan kipas, merapikan ruangan, dan berdiri sebentar di sanggar yang mulai sepi. Dulu ia anak yang datang hanya untuk melihat. Kini ia yang mengunci rasa ruangan ini di dalam dadanya sebelum pulang."}
]},
{bg:"dapur",chars:[{id:"mikayla-smp",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Menjadi ketua, asisten pelatih, dan anak SMP baru sekaligus ternyata melelahkan dengan cara yang tidak terlihat di foto mana pun. Ada hari ketika Mikayla pulang dan hanya ingin diam, tetapi tugas sekolah menunggu dan pesan kelompok sanggar bergetar terus."},
{who:"narasi",text:"Tugas yang sempat terbengkalai itu akhirnya ia cicil satu-satu, dengan Ibu duduk tidak jauh, tidak mengerjakan untuknya, hanya menemani.",jika:"tugas_terbengkalai"},
{who:"Mikayla",text:"Bu, ternyata dipercaya itu capek ya."},
{who:"Chevyta",text:"Capek. Tapi capek yang kamu pilih sendiri itu beda rasanya, kan?"},
{who:"Mikayla",text:"Beda. Aku nggak mau berhenti. Aku cuma mau... napas sebentar."},
{who:"narasi",text:"Ibu membuatkan teh dan tidak memberi ceramah. Ia sudah belajar kapan anaknya butuh kata dan kapan butuh ditemani diam. Mikayla juga sudah belajar memintanya, dan itu kemajuan yang besar untuk mereka berdua."},
{who:"Chevyta",text:"Ibu bangga sama kamu. Bukan cuma karena jadi ketua. Karena kamu tahu bilang capek sebelum runtuh."},
{who:"Mikayla",text:"Dulu aku runtuh dulu baru bilang ya, Bu."},
{who:"Chevyta",text:"Dulu kamu kelas lima. Sekarang kamu belajar."},
{choice:{prompt:"Lelah itu nyata, jadwal tetap penuh. Apa yang Mikayla lakukan minggu ini?",options:[
{text:"Bicara kepada Kak Lia dan mengatur ulang beban latihannya",arah:"sehat",effects:{pelatih:4,fisik:4,mental:4},flag:"atur_beban",response:[{who:"Kak Lia",text:"Bagus kamu bilang. Asisten pelatih juga manusia. Kita atur supaya kamu tetap bisa sekolah dan tetap bisa nari."},{who:"narasi",text:"Jadwal baru itu tidak membuat Mikayla merasa gagal. Itu membuatnya merasa dijaga oleh sistem yang ia bantu jaga."},{who:"Mikayla",text:"Ternyata minta diatur ulang bukan berarti menyerah."}]},
{text:"Menahan semuanya sendiri agar terlihat mampu",arah:"paksa",effects:{fisik:-7,mental:-5},response:[{who:"narasi",text:"Mampu yang dipamerkan itu mahal. Mikayla mulai lupa hal-hal kecil, kesal pada hal-hal kecil, dan tidur dengan kepala yang tidak pernah benar-benar mati."},{who:"Rani",text:"Kamu kayak ponsel yang baterainya merah tapi tetap dipakai main."},{who:"narasi",text:"Perbandingan itu menyebalkan karena benar."}]},
{text:"Melampiaskan lelah kepada Ibu di rumah",arah:"konflik",effects:{ibu:-6,mental:-5},response:[{who:"Mikayla",text:"Ibu nggak ngerti capeknya aku!"},{who:"Chevyta",text:"Mungkin Ibu nggak ngerti semuanya. Tapi Ibu bukan musuhmu, Mikayla."},{who:"narasi",text:"Mikayla masuk kamar dengan pintu yang ditutup terlalu keras. Lelah memang sering mencari alamat yang salah, dan ia sudah pernah belajar itu."}]}
]}},
{who:"narasi",text:"Malam itu Mikayla menulis di buku catatannya, buku yang sama sejak cedera: jadi ketua bukan berarti paling kuat. Jadi ketua berarti paling jujur soal batas, termasuk batas sendiri. Ia menggarisbawahinya, seperti dulu ia menggarisbawahi pelan juga maju."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-smp",pos:"tengah",expr:"senang"},{id:"anggota1",pos:"kiri",expr:"senang"},{id:"anggota2",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Minggu-minggu berjalan, dan Kelompok 3 mulai punya bunyinya sendiri. Mereka tahu pemanasan Mikayla, tahu ia akan bertanya soal badan sebelum soal gerakan, dan tahu bercanda boleh asal hitungan tidak dikorbankan."},
{who:"Anggota",text:"Kak Mikayla, hari ini aku nggak lupa peralihannya!"},
{who:"Mikayla",text:"Aku lihat. Bagus. Itu hasil kamu sabar, bukan hasil kamu maksa."},
{who:"narasi",text:"Wajah anggota itu bersinar dengan cara yang Mikayla kenal betul. Dulu wajah itu wajahnya sendiri di cermin sanggar. Kini ia melihatnya di orang lain, dan rasanya ternyata tidak kalah besar."},
{who:"Rani",text:"Kamu sadar nggak, kamu sekarang ngomong kayak Kak Lia terus?"},
{who:"Salsa",text:"Sebentar lagi kamu bilang istirahat itu bagian dari latihan."},
{who:"Mikayla",text:"Istirahat itu bagian dari latihan. Tuh, sudah."},
{who:"narasi",text:"Mereka tertawa, dan anggota-anggota Kelompok 3 ikut tertawa tanpa tahu seluruh sejarah kalimat itu. Tidak apa-apa. Pelajaran yang baik memang bisa diwariskan tanpa harus menceritakan lukanya setiap kali."},
{who:"narasi",text:"Sore itu Kak Lia meminta Mikayla memimpin satu bagian latihan penuh. Jantungnya berdetak cepat, tetapi tangannya tahu apa yang harus dilakukan. Ia berdiri di depan, menarik napas, dan ruangan mengikutinya."},
{minigame:"pimpin",title:"Memimpin Kelompok 3",difficulty:1},
{choice:{prompt:"Sesudah memimpin latihan, seorang anggota bertanya apakah Mikayla pernah takut. Apa jawabnya?",options:[
{text:"Jujur: sering takut, dan takut tidak harus menyetir",arah:"sehat",effects:{kelompok:5,mental:4,motivasi:3},flag:"jujur_pada_kelompok",response:[{who:"Mikayla",text:"Sering. Takut cedera, takut tertinggal, takut salah di panggung besar. Takut boleh ikut, tapi jangan dia yang nyetir."},{who:"narasi",text:"Kalimat Ibu itu kini hidup di sanggar. Anggota-anggota itu mengangguk seperti baru diberi peniti cadangan untuk hati mereka."},{who:"Anggota",text:"Makasih, Kak. Aku kira Kakak nggak pernah takut."}]},
{text:"Berpura-pura tidak pernah takut agar terlihat hebat",arah:"abaikan",effects:{kelompok:-5,mental:-3},response:[{who:"Mikayla",text:"Nggak kok. Biasa saja."},{who:"narasi",text:"Kebohongan kecil itu membuat jarak yang tidak perlu. Anggota itu mengangguk, tetapi matanya berkata ia merasa sendirian dengan takutnya."},{who:"Mikayla",text:"Harusnya aku jujur tadi."},{who:"narasi",text:"Ia mencatatnya untuk lain kali. Ketua juga belajar."}]},
{text:"Menjawab ketus karena lelah",arah:"konflik",effects:{kelompok:-6,mental:-4},response:[{who:"Mikayla",text:"Sudah, fokus latihan saja."},{who:"narasi",text:"Anggota itu menunduk. Mikayla langsung menyesal, tetapi latihan sudah berjalan lagi dan momen itu lewat dengan rasa yang tertinggal."},{who:"Kak Lia",text:"Besok perbaiki ya. Ketua yang baik juga tahu minta maaf."}]}
]}},
{who:"narasi",text:"Di perjalanan pulang, Mikayla memikirkan betapa jauh ruangan sanggar itu membawanya: dari anak yang menonton, menjadi anak yang dites mendadak, cedera, vakum, panggung besar, Ancol, dan kini ketua. Setiap babak dulu terasa seperti akhir. Ternyata semuanya hanya peralihan."}
]},
{bg:"rumah",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Malam itu di rumah, Mikayla mengerjakan tugas SMP di meja yang sama tempat ia dulu menangisi vakum. Selendangnya terlipat di tas, jadwalnya tertempel di kamar, dan Ibu bersenandung di dapur, lagu lama yang tidak pernah selesai."},
{who:"Chevyta",text:"Ketua Kelompok 3 sudah makan belum? Asisten pelatih juga harus makan, itu aturan Ibu."},
{who:"Mikayla",text:"Aturan Ibu lebih galak dari Kak Lia."},
{who:"Chevyta",text:"Ibu pelatih bayangan bagian logistik dan perasaan. Kata Salsa begitu."},
{who:"narasi",text:"Mikayla tertawa sampai pensilnya berhenti. Ia menatap Ibunya dan tiba-tiba sadar: setiap kepercayaan yang ia terima di sanggar berdiri di atas kepercayaan yang lebih dulu ada di rumah. Ibu yang mengantar anak kelas empat hanya untuk melihat sanggar, tanpa tahu melihat itu akan mengubah segalanya."},
{who:"Mikayla",text:"Bu, makasih ya. Dulu Ibu izinkan aku lihat sanggar. Terus semuanya jadi begini."},
{who:"Chevyta",text:"Ibu cuma membuka pintu, Mikayla. Yang jalan, yang jatuh, yang bangun, itu kamu."},
{who:"Mikayla",text:"Tapi Ibu selalu ada di pinggir ruangan."},
{who:"Chevyta",text:"Dan akan selalu. Bahkan kalau kamu sudah jadi ketua, asisten pelatih, atau apa pun nanti."},
{choice:{prompt:"Babak baru hidup Mikayla sudah berjalan. Janji apa yang ia pegang?",options:[
{text:"Menjaga kelompoknya, sekolahnya, dan badannya dengan jujur",arah:"sehat",effects:{mental:5,motivasi:5,ibu:4,kelompok:3},flag:"janji_ketua",response:[{who:"narasi",text:"Janji itu tidak megah. Janji itu harian: tidur cukup, belajar sungguh-sungguh, latihan dengan batas, dan jujur sebelum runtuh. Justru karena harian, janji itu bisa ditepati."},{who:"Mikayla",text:"Pelan juga maju. Dan sekarang aku ngajak orang lain maju juga."},{who:"narasi",text:"Ia menulisnya di buku catatan, di halaman baru yang masih banyak kosongnya."}]},
{text:"Membuktikan diri dengan menjadi yang paling sibuk",arah:"paksa",effects:{fisik:-6,mental:-4,motivasi:2},response:[{who:"narasi",text:"Sibuk memang terlihat seperti penting. Mikayla tahu bedanya, tetapi tahu dan sabar masih dua pelajaran yang terus ia ulang."},{who:"Chevyta",text:"Jangan sampai Ibu harus jadi pengawas peluit seperti Rani."},{who:"Mikayla",text:"Iya, Bu. Aku ingat."}]},
{text:"Menjauh dari teman lama karena merasa sudah berbeda",arah:"abaikan",effects:{kelompok:-6,mental:-3},response:[{who:"narasi",text:"Rani dan Salsa tetap Rani dan Salsa, tetapi Mikayla mulai jarang bercanda bersama mereka. Jabatan kecil bisa membuat jarak besar kalau tidak dijaga."},{who:"Salsa",text:"Ketua sibuk ya sekarang."},{who:"narasi",text:"Candaan itu ada perihnya, dan Mikayla mendengarnya."}]}
]}},
{who:"narasi",text:"Sebelum tidur, Mikayla menatap jadwal di kamarnya: SMP-nya di Jakarta, sanggar, Kelompok 3, istirahat. Hidupnya penuh, tetapi penuh yang ia pilih dan ia jaga. Di balik lengkungan selendangnya kini ada anak yang tidak hanya menari. Ada anak yang dipercaya, dan sedang belajar pantas atas kepercayaan itu, satu hitungan jujur pada satu waktu."}
]}
]}
];
