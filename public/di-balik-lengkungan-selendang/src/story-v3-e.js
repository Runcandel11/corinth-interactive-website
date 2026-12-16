window.STORY_V3_E = [
{id:"y17",insertAfterKey:"9",fase:"Liburan SD ke SMP",title:"Angin yang Ikut Pulang",subtitle:"Malam sesudah Ancol — perjalanan pulang yang diulang pelan-pelan oleh ingatan",scenes:[
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"lelah"}],lines:[
{who:"narasi",text:"Malam itu tidur Mikayla tidak langsung dalam. Badannya sudah berbaring di kamar sendiri, rambut panjangnya tergerai di bantal, tetapi sebagian kepalanya masih berdiri di tepi panggung Ancol dengan selendang yang disentuh angin laut."},
{who:"narasi",text:"Pesan Kak Lia sudah dibaca. Makan malam sudah selesai. Yang tersisa hanya rasa garam samar di udara kamar, kaki yang pegal dengan cara yang wajar, dan ingatan yang ingin memutar perjalanan pulang sekali lagi sebelum benar-benar istirahat."},
{who:"Mikayla",text:"Oke. Sekali lagi saja. Sesudah itu tidur sungguhan."},
{who:"narasi",text:"Ingatan itu mulai bukan dari tepuk tangan, melainkan dari bunyi sesudahnya. Musik kelompok lain dari kejauhan, sandal yang beradu dengan lantai, tas kostum yang dibuka, dan Salsa yang bertanya kepada siapa pun yang mau mendengar apakah perut juga boleh ikut merayakan."},
{who:"narasi",text:"Mikayla masih mengenakan kostum ketika turun dari area panggung. Sanggarnya belum bubar, penonton belum seluruhnya pergi, dan langit Ancol berubah jingga pelan-pelan. Ia mencari wajah Ibu di antara orang-orang yang berdiri, seperti yang selalu ia lakukan sesudah tampil, sejak lomba pertamanya bertahun-tahun lalu."},
{who:"Chevyta",text:"Di sini, Mikayla. Ibu tidak pindah. Kamu saja yang sekarang menarinya jauh."},
{who:"narasi",text:"Chevyta berdiri dekat pagar pembatas dengan botol minum cadangan dan tisu di tangan. Rambutnya tertiup angin sore, senyumnya lelah tetapi utuh. Di wajah Ibu, Mikayla melihat versi lain dari pertunjukan tadi: bukan hitungan dan formasi, melainkan anak yang kembali."},
{who:"Mikayla",text:"Bu, aku tadi lihat Ibu waktu menunduk. Ibu tepuk tangannya paling kencang."},
{who:"Chevyta",text:"Ibu memang tidak bisa tepuk tangan setengah-setengah. Minum dulu. Cerita boleh menyusul."},
{choice:{prompt:"Di tepi panggung, kepala Mikayla penuh cerita dan tenggorokannya kering. Apa yang ia lakukan lebih dulu?",options:[
{text:"Minum pelan-pelan, lalu memeluk Ibu sebelum bercerita",arah:"sehat",effects:{hidrasi:5,stamina:3,ibu:3,mood:3},flag:"y17_minum_dulu",response:[{who:"narasi",text:"Air itu rasanya biasa saja, tetapi membuat dunia berhenti berputar. Mikayla baru sadar sejak musik berhenti ia belum benar-benar mengembuskan napas panjang."},{who:"Chevyta",text:"Nah. Sekarang ceritakan. Ibu mau dengar versi yang napasnya sudah kembali."},{who:"Mikayla",text:"Versi itu lebih bagus, Bu. Ada anginnya, ada lautnya, nggak ada paniknya."}]},
{text:"Bercerita semuanya sekaligus sambil berjalan cepat",arah:"paksa",effects:{stamina:-4,hidrasi:-4,stres:3,mood:1},response:[{who:"narasi",text:"Ceritanya tumpah tanpa titik: angin, musik, penonton, selendang Rani, wajah Salsa. Di tengah kalimat kelima, tenggorokannya menyerah dan batuk kecil memotong semuanya."},{who:"Chevyta",text:"Cerita yang bagus juga butuh minum, Mikayla. Ibu tidak akan kabur."}]},
{text:"Menahan semuanya karena takut terlihat berlebihan",arah:"abaikan",effects:{mental:-3,ibu:-2,mood:-3,stres:2},response:[{who:"narasi",text:"Ia hanya bilang tampilnya lancar, padahal dadanya penuh sampai ke tenggorokan. Ibu mengangguk, tetapi matanya tahu ada cerita yang sedang ditahan di pintu."},{who:"Mikayla",text:"Nanti di rumah saja, Bu. Mungkin."}]}]}}
]},
{bg:"ancol",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Tempat berkumpul kelompok mereka berubah menjadi pasar kecil sesudah tampil. Tas terbuka di mana-mana, selendang dilipat asal oleh yang lelah, peniti dicari oleh yang selalu kehilangan peniti, dan seseorang menanyakan sandal siapa yang tertinggal dekat kursi plastik."},
{who:"Rani",text:"Peniti pinjamanmu masih di aku, Kay. Dia selamat dari panggung internasional. Aku kembalikan dengan hormat."},
{who:"Mikayla",text:"Simpan dulu sampai di rumah. Kalau pindah tangan sekarang, dia pasti hilang untuk kedua kalinya."},
{who:"Salsa",text:"Peniti itu sudah punya riwayat perjalanan lebih seru dari aku. Tas aku juga kenapa tiba-tiba lebih penuh, ya? Tadi pagi isinya sama."},
{who:"narasi",text:"Kostum yang sudah dipakai memang selalu terasa lebih besar daripada kostum yang belum dipakai. Ada keringat, ada angin laut, ada lipatan yang tidak mau kembali rapi. Mikayla duduk, membuka tasnya lebar-lebar, dan memutuskan berkemas seperti orang yang besok masih harus membuka tas itu lagi."},
{who:"narasi",text:"Ia memisahkan selendang dari kostum, menaruh handuk kecil di kantong luar, dan memeriksa jepit rambutnya satu-satu. Pekerjaan kecil itu menenangkannya. Panggung boleh sebesar Ancol, tetapi pulang tetap dimulai dari ritsleting yang tidak dipaksa.",jika:"y17_minum_dulu"},
{who:"narasi",text:"Kak Lia berkeliling tanpa meninggikan suara. Ia hanya menunjuk tas yang belum tertutup, botol yang tertinggal, dan anak yang masih memakai aksesori kepala padahal sudah siap pulang. Ketelitian pelatih ternyata tidak berhenti ketika musik berhenti."},
{who:"Kak Lia",text:"Cek barangmu sendiri, lalu cek tempat dudukmu. Yang tertinggal di Ancol tidak akan pulang sendiri, seberapa pun bagusnya dia menari."},
{minigame:"tas-tampil",title:"Berkemas Sesudah Panggung Ancol",difficulty:2},
{who:"narasi",text:"Ketika tas-tas akhirnya tertutup, kelompok itu terlihat jauh lebih biasa. Tidak ada lagi kostum lengkap dan wajah panggung. Hanya anak-anak lelah dengan rambut yang mulai lepas dari sanggul, membawa pulang sesuatu yang tidak kelihatan di tas mana pun."},
{choice:{prompt:"Sebuah selendang cadangan masih tergeletak di kursi dan tidak ada yang mengaku. Apa yang Mikayla lakukan?",options:[
{text:"Mengangkatnya dan bertanya ke kelompok sebelum ada yang beranjak",arah:"sehat",effects:{kelompok:4,pelatih:2,fokus:3,mood:2},flag:"y17_selendang_kembali",response:[{who:"narasi",text:"Pemiliknya ternyata sudah berjalan lima langkah sambil yakin tasnya lengkap. Ia kembali dengan wajah malu dan terima kasih yang sungguh-sungguh."},{who:"Kak Lia",text:"Bagus. Pulang itu juga bagian dari tampil. Kita pulang lengkap."}]},
{text:"Memasukkannya ke tas sendiri supaya cepat, urusan siapa pemiliknya belakangan",arah:"abaikan",effects:{kelompok:-3,stres:3,fokus:-2},response:[{who:"narasi",text:"Tasnya jadi lebih sesak dan kepalanya ikut sesak. Sepanjang jalan nanti ia akan terus ingat ada kain asing yang belum ia kembalikan."},{who:"Mikayla",text:"Nanti di sanggar saja. Semoga aku ingat. Semoga."}]},
{text:"Menegur keras siapa pun yang ceroboh meninggalkannya",arah:"konflik",effects:{kelompok:-4,mental:-2,stres:4,mood:-2},response:[{who:"narasi",text:"Suaranya keluar lebih tajam daripada yang ia maksud. Anak yang kehilangan selendang itu menunduk, dan sore yang hangat mendadak punya sudut yang dingin."},{who:"Rani",text:"Kay, kita semua capek. Selendangnya ketemu, itu yang penting."}]}]}}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sebelum benar-benar meninggalkan area acara, Mikayla kembali sebentar ke ruang ganti untuk mengambil ikat rambut yang ia kira tertinggal. Ruangan yang tadi penuh deg-degan kini setengah kosong. Cermin-cerminnya memantulkan kursi, tisu, dan sisa bedak yang tidak punya pemilik."},
{who:"narasi",text:"Di dekat pintu, seorang penari dari kelompok lain sedang berjuang menutup tasnya. Mereka tidak berbagi bahasa yang sama dengan lancar, tetapi ritsleting yang macet adalah bahasa yang dimengerti semua penari di mana pun."},
{who:"Mikayla",text:"Sini, aku pegang tasnya. Kamu tarik pelan-pelan."},
{who:"narasi",text:"Ia mengatakannya sambil memperagakan dengan tangan. Anak itu mengerti, tertawa kecil, dan bersama-sama mereka membujuk ritsleting itu sampai tertutup. Tidak ada perkenalan panjang. Hanya anggukan, senyum, dan gerakan tangan terima kasih yang terasa cukup."},
{who:"narasi",text:"Tadi ia menonton kelompok-kelompok lain sampai selesai dan berkenalan seperlunya. Sore ini ia belajar kelanjutannya: dunia yang luas ternyata juga berisi tas yang macet dan anak yang sama lelahnya.",jika:"dunia_lebih_luas"},
{who:"Rani",text:"Kamu baru saja berteman lewat ritsleting. Itu masuk buku harian aku juga, pakai huruf besar."},
{who:"Mikayla",text:"Buku harianmu nanti isinya huruf besar semua. Nggak ada yang kecil."},
{who:"Rani",text:"Hari ini memang nggak ada yang kecil, Kay. Bahkan penitinya ikut besar."},
{who:"narasi",text:"Mikayla menatap cermin terakhir kali. Rias panggungnya sudah dibersihkan sekenanya, rambutnya turun dari sanggul dan diikat seadanya. Anak di cermin itu bukan lagi anak kelas empat yang datang hanya untuk melihat sanggar, tetapi juga bukan orang besar. Ia berada tepat di antaranya, dan sore ini tempat itu terasa baik."},
{choice:{prompt:"Ruang ganti hampir kosong dan rombongan sudah menunggu. Apa yang Mikayla bawa dari ruangan itu?",options:[
{text:"Ikat rambutnya, dan satu napas tenang sebelum menyusul",arah:"sehat",effects:{mental:3,mood:3,stres:-3,fokus:2},flag:"y17_napas_ruang_ganti",response:[{who:"narasi",text:"Ia tidak berlari. Ia berjalan keluar dengan langkah anak yang tahu rombongannya tidak akan meninggalkannya, dan tahu dirinya tidak perlu membuktikan apa-apa lagi hari ini."},{who:"Mikayla",text:"Selesai. Panggungnya selesai, akunya masih utuh."}]},
{text:"Berlatih satu putaran lagi di depan cermin untuk memastikan tadi tidak salah",arah:"paksa",effects:{fisik:-4,stamina:-5,stres:4,mental:-2},response:[{who:"narasi",text:"Putaran itu goyah sedikit karena kakinya memang sudah lelah. Keraguan kecil yang tidak perlu ikut masuk ke tasnya, padahal pertunjukan tadi sudah selesai dengan baik."},{who:"Rani",text:"Kay. Panggungnya sudah bubar. Kakimu juga berhak bubar."}]},
{text:"Membandingkan dirinya dengan semua penari yang ia lihat hari ini",arah:"abaikan",effects:{mental:-4,motivasi:-3,mood:-3},response:[{who:"narasi",text:"Daftar perbandingan itu panjang dan tidak adil, seperti biasanya. Ia lupa bahwa tadi siang ia sendiri yang bilang kecil bukan berarti tidak penting."},{who:"Mikayla",text:"Mereka hebat-hebat banget. Aku tadi cukup nggak, ya?"}]}]}}
]},
{bg:"ancol",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"salsa",pos:"tengah",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di luar, matahari sudah turun lebih jauh dan bau makanan dari deretan penjual mulai mengalahkan bau laut. Salsa berhenti berjalan dengan cara yang sangat dramatis, seperti perutnya baru saja menemukan tujuan hidup."},
{who:"Salsa",text:"Aku mencium jagung bakar. Itu bukan bau, itu panggilan."},
{who:"Chevyta",text:"Makan malam tetap di rumah. Tetapi perjalanan pulang itu panjang, jadi camilan kecil masuk akal. Yang tidak masuk akal itu menahan lapar supaya terlihat kuat."},
{who:"narasi",text:"Mikayla tersenyum mendengar kalimat Ibu. Dulu ia pernah menganggap makan sebagai hal yang bisa ditunda demi latihan. Sekarang ia tahu badan yang baru menari di panggung internasional tetap badan yang sama dengan badan yang butuh jagung bakar dan air putih."},
{who:"narasi",text:"Mereka membeli camilan secukupnya dan duduk sebentar menghadap arah laut yang mulai gelap. Rani meniup jagungnya terlalu semangat, Salsa sudah gigitan ketiga, dan Ibu membagi tisu seperti petugas logistik yang tidak pernah pensiun."},
{who:"Mikayla",text:"Bu, tadi waktu nari anginnya masuk ke selendangku. Rasanya kayak selendangnya nari duluan, aku nyusul."},
{who:"Chevyta",text:"Dari tempat Ibu, kelihatannya kamu yang memimpin anginnya. Penonton memang selalu lebih baik hati daripada penarinya."},
{who:"Salsa",text:"Aku setuju sama Ibu. Angin itu cuma figuran. Kita bintang tamunya, jagung ini pemeran pendukung terbaik."},
{who:"narasi",text:"Mikayla tertawa sampai bahunya turun. Lelah yang sejak tadi menempel di lehernya berubah menjadi lelah yang enak, lelah sesudah pekerjaan selesai dan perut tidak lagi kosong. Di kejauhan lampu-lampu Ancol mulai menyala satu-satu."},
{choice:{prompt:"Camilan hampir habis dan kendaraan rombongan belum siap. Bagaimana Mikayla memakai waktu menunggu?",options:[
{text:"Duduk, meluruskan kaki, dan menikmati sore tanpa mengulang gerakan",arah:"sehat",effects:{stamina:4,kenyang:4,mood:3,fisik:2},flag:"y17_duduk_di_laut",response:[{who:"narasi",text:"Tidak ada yang harus diperbaiki dalam sepuluh menit itu. Laut tidak meminta hitungan, dan Mikayla untuk sekali ini tidak menawarkannya."},{who:"Chevyta",text:"Bagus. Ibu suka melihatmu diam tanpa merasa bersalah."}]},
{text:"Menghabiskan camilan sambil berdiri dan memeriksa tas berkali-kali",arah:"paksa",effects:{stamina:-3,stres:4,kenyang:2,fokus:-2},response:[{who:"narasi",text:"Tasnya tidak berubah pada pemeriksaan kedua maupun ketiga. Yang berubah hanya jagungnya, yang keburu dingin sebelum sempat dinikmati."},{who:"Salsa",text:"Tasmu nggak akan kabur, Kay. Jagung hangat yang kabur."}]},
{text:"Menolak camilan dan bilang nanti saja di rumah",arah:"abaikan",effects:{kenyang:-6,stamina:-3,mood:-3,ibu:-2},response:[{who:"narasi",text:"Ia mengatakannya dengan yakin, lalu menyesalinya dalam diam setiap kali bau jagung lewat. Perjalanan pulang yang panjang terasa lebih panjang dengan perut kosong."},{who:"Chevyta",text:"Ibu simpan satu di tas. Bukan buat memaksa. Buat kalau kamu berubah pikiran."}]}]}}
]},
{bg:"halte",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Tempat menunggu kendaraan ramai oleh rombongan lain yang juga sedang pulang. Ada kostum yang digendong, alat musik yang dibungkus hati-hati, anak yang tertidur di bahu ibunya, dan pelatih-pelatih di mana-mana yang menghitung anak dengan wajah yang sama persis dengan wajah Kak Lia."},
{who:"Kak Lia",text:"Semua dekat-dekat. Jangan ada yang jalan sendiri. Mikayla, tolong lihat barisan belakang, ya. Kakak cek kendaraan dulu."},
{who:"narasi",text:"Permintaan itu kecil dan diucapkan sambil lalu. Tetapi Mikayla merasakannya mendarat di tempat yang baru. Bukan disuruh menari lebih baik. Bukan diingatkan hitungan. Ia diminta melihat orang lain."},
{who:"narasi",text:"Di ruang ganti tadi ia memimpin napas pelan untuk kelompoknya. Mungkin Kak Lia mengingat itu. Mungkin juga Kak Lia hanya butuh mata tambahan. Mikayla belum tahu, dan sore itu ia tidak berani menebak terlalu jauh.",jika:"pimpin_napas"},
{who:"Mikayla",text:"Rani di sini, Salsa di sini. Yang tasnya biru jangan jauh-jauh, ya. Botol minum siapa ini di bangku?"},
{who:"Rani",text:"Wah. Suaramu barusan suara orang yang pegang daftar hadir."},
{who:"Mikayla",text:"Jangan gitu. Aku cuma disuruh lihat belakang."},
{who:"Rani",text:"Iya, dan kamu lihatnya sungguhan. Beda sama orang yang disuruh lihat lalu main ponsel."},
{who:"narasi",text:"Botol minum itu menemukan pemiliknya, anak yang tasnya biru kembali ke barisan, dan tidak ada kejadian besar apa pun. Justru itu yang membuat Mikayla diam sebentar. Menjaga orang ternyata kebanyakan berisi kejadian besar yang tidak jadi terjadi."},
{choice:{prompt:"Kak Lia belum kembali dan barisan mulai gelisah. Apa yang Mikayla lakukan?",options:[
{text:"Tetap di tempat, mengajak yang lain duduk dan minum selagi menunggu",arah:"sehat",effects:{kelompok:4,pelatih:3,mental:2,stres:-2},flag:"y17_jaga_barisan",response:[{who:"narasi",text:"Tidak ada pidato. Hanya duduk, minum, dan cerita kecil soal jagung bakar. Ketika Kak Lia kembali, barisannya masih utuh dan jauh lebih tenang."},{who:"Kak Lia",text:"Terima kasih, Mikayla. Begini caranya menjaga. Tidak berisik, tapi ada."}]},
{text:"Menyusul Kak Lia sendiri karena tidak sabar menunggu kabar",arah:"paksa",effects:{kelompok:-3,stamina:-3,stres:4},response:[{who:"narasi",text:"Ia baru berjalan beberapa langkah ketika sadar barisan yang dititipkan kepadanya kini tidak ada yang melihat. Ia kembali dengan wajah panas."},{who:"Mikayla",text:"Oke, itu tadi hampir jadi kesalahan yang rapi banget."}]},
{text:"Duduk membelakangi barisan dan mengurus lelahnya sendiri",arah:"abaikan",effects:{kelompok:-4,pelatih:-2,mood:-2},response:[{who:"narasi",text:"Tidak ada yang hilang, untungnya. Tetapi ketika Kak Lia bertanya apakah semua lengkap, Mikayla harus menghitung ulang dari awal dengan malu."},{who:"Kak Lia",text:"Lain kali kalau dititipi, dilihat sungguhan, ya."}]}]}}
]},
{bg:"transportasi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kendaraan rombongan akhirnya bergerak ketika langit sudah ungu. Mikayla duduk di sebelah Ibu, tas kostum di dekat kakinya, dan Jakarta malam mulai menyalakan lampu-lampunya seperti panggung lain yang jauh lebih besar dan jauh lebih macet."},
{who:"narasi",text:"Di bangku-bangku lain, cerita hari itu diputar ulang dengan versi yang makin seru setiap kali diceritakan. Anginnya makin kencang, penontonnya makin banyak, dan peniti Rani hampir menjadi tokoh utama. Mikayla mendengarkan sambil tersenyum ke jendela."},
{who:"Chevyta",text:"Kakimu bagaimana? Yang jujur, bukan yang sopan."},
{who:"Mikayla",text:"Pegal. Tapi pegal biasa, Bu. Bukan yang kayak kelas lima. Aku tahu bedanya sekarang."},
{who:"narasi",text:"Ibu mengangguk dan tidak menanyakan dua kali. Kepercayaan itu terasa lebih besar daripada nasihat apa pun. Dulu Mikayla menyembunyikan sakit sampai badannya yang bicara. Sekarang ia melapor sebelum ditanya lengkap."},
{who:"Chevyta",text:"Bagus. Sampai rumah mandi air hangat, makan, lalu tidur. Besok tidak ada yang harus kamu buktikan."},
{who:"Mikayla",text:"Besok aku mau bangun siang. Boleh, kan? Liburan."},
{who:"Chevyta",text:"Boleh. Ibu bahkan akan pura-pura tidak dengar kalau kamu bangun pagi."},
{who:"narasi",text:"Kendaraan bergoyang pelan, dan kelopak mata Mikayla mulai berat. Tetapi kota di luar jendela terlalu sayang untuk dilewatkan seluruhnya: lampu jalan, warung yang masih buka, orang-orang pulang dari hari mereka masing-masing."},
{minigame:"perjalanan",title:"Jalan Pulang dari Ancol",difficulty:1},
{choice:{prompt:"Perjalanan masih panjang dan mata Mikayla mulai berat. Apa yang ia pilih?",options:[
{text:"Menyandarkan kepala dan tidur sebentar, tas aman di dekat kaki",arah:"sehat",effects:{stamina:5,tidur:3,mood:2,stres:-3},flag:"y17_tidur_di_jalan",response:[{who:"narasi",text:"Ia tertidur dengan bunyi kendaraan sebagai musik latar. Ibu membetulkan letak tasnya tanpa membangunkannya, pekerjaan logistik terakhir hari itu."},{who:"Chevyta",text:"Tidur saja. Rumah tidak akan pindah."}]},
{text:"Memaksa mata tetap terbuka supaya tidak melewatkan apa pun",arah:"paksa",effects:{stamina:-5,fokus:-3,stres:3,mood:-2},response:[{who:"narasi",text:"Ia memang melihat semuanya, tetapi tidak mengingat hampir apa pun. Lampu-lampu kota lewat seperti hitungan yang tidak sempat ia hafal."},{who:"Mikayla",text:"Aku nggak ngantuk. Aku cuma... berkedip lama."}]},
{text:"Membuka ponsel dan membaca ulang semua pesan sampai pusing",arah:"abaikan",effects:{fokus:-4,stres:3,stamina:-3},response:[{who:"narasi",text:"Layar yang terang di kendaraan yang bergoyang membuat kepalanya ringan dengan cara yang tidak enak. Ia mematikannya juga akhirnya, tetapi terlambat sepuluh menit."},{who:"Chevyta",text:"Ponselnya juga tampil hari ini? Kasihan, dia juga butuh istirahat."}]}]}}
]},
{bg:"transportasi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di tengah perjalanan, kendaraan melambat dan rombongan yang tadi mengantuk bangun lagi satu-satu. Rani mengeluarkan buku catatan kecilnya, yang ternyata memang ia bawa ke mana-mana, dan mulai menulis dengan huruf yang benar-benar besar."},
{who:"Rani",text:"Dengar ini. Hari ini kami tampil di Ancol. Anginnya ikut nari. Penitiku selamat. Mikayla berteman lewat ritsleting."},
{who:"Salsa",text:"Tulis juga jagung bakarnya. Sejarah harus lengkap. Kalau nggak, anak cucu kita ngira kita pulang lapar."},
{who:"Mikayla",text:"Kita belum SMP, Sal. Anak cucu kejauhan."},
{who:"Salsa",text:"Sejarah itu harus visioner, Kay."},
{who:"narasi",text:"Mikayla tertawa, lalu diam memperhatikan Rani menulis. Ia sendiri punya buku catatan di rumah, buku yang sama sejak masa cedera, penuh kalimat yang ia garis bawahi. Hari ini pantas masuk ke buku itu, tetapi ia belum tahu kalimatnya apa."},
{who:"narasi",text:"Mungkin bukan soal panggung internasionalnya. Mungkin soal ini: ia menari, ia makan, ia menjaga barisan, ia pulang utuh. Hal-hal yang dulu terasa seperti empat hidup berbeda, hari ini muat dalam satu hari yang sama."},
{who:"Rani",text:"Kamu mau tulis apa di bukumu nanti? Satu kalimat saja. Yang paling penting."},
{who:"Mikayla",text:"Belum tahu. Kepalaku masih di Ancol, badanku sudah di jalan pulang."},
{choice:{prompt:"Rani menunggu dengan pensil terangkat. Kalimat apa yang akhirnya Mikayla pilih untuk hari ini?",options:[
{text:"Aku kembali menari, dan kali ini aku pulang tanpa meninggalkan diriku",arah:"sehat",effects:{mental:4,motivasi:3,mood:3,fokus:2},flag:"y17_kalimat_ancol",response:[{who:"narasi",text:"Rani menuliskannya tanpa bercanda, yang bagi Rani adalah bentuk hormat tertinggi. Salsa mengangguk pelan, lalu menambahkan gambar jagung kecil di pojok halaman."},{who:"Salsa",text:"Kalimatnya dalam. Jagungnya biar seimbang."}]},
{text:"Harus lebih hebat lagi, tidak boleh puas",arah:"paksa",effects:{motivasi:2,mental:-4,stres:5,mood:-2},response:[{who:"narasi",text:"Pensil Rani berhenti. Kalimat itu terdengar seperti Mikayla yang lama, yang mengira puas adalah musuh dan lelah adalah bukti."},{who:"Rani",text:"Kay. Hari ini belum selesai, kamu sudah menagih hari besok."}]},
{text:"Tidak usah ditulis, hari ini biasa saja",arah:"abaikan",effects:{mental:-3,motivasi:-3,mood:-3},response:[{who:"narasi",text:"Ia mengatakannya sambil menatap jendela, dan tidak satu pun temannya percaya. Hari yang biasa tidak membuat orang tersenyum ke lampu jalan."},{who:"Salsa",text:"Biasa saja katanya. Padahal angin laut masih nempel di rambutmu."}]}]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Rombongan berpisah di titik yang sudah disepakati, di bawah lampu jalan yang membuat semua orang terlihat lebih lelah daripada sebenarnya. Tas-tas diturunkan satu-satu, nama-nama dipanggil, dan Kak Lia menghitung anak untuk terakhir kalinya hari itu."},
{who:"Kak Lia",text:"Sampai rumah langsung istirahat. Tidak ada latihan tambahan malam ini, tidak ada mengulang gerakan di kamar. Yang melanggar, Kakak tahu. Kaki kalian yang akan melapor."},
{who:"Salsa",text:"Kak, kalau aku mengulang bagian makannya saja boleh?"},
{who:"Kak Lia",text:"Bagian makan boleh. Itu satu-satunya pengulangan yang Kakak izinkan malam ini."},
{who:"narasi",text:"Semua tertawa dengan sisa tenaga. Mikayla memperhatikan Kak Lia berdiri sampai anak terakhir dijemput atau beranjak bersama orang tuanya. Pelatih ternyata pulang paling akhir, seperti Ibu yang tidur paling akhir. Ada orang-orang yang tugasnya memastikan orang lain sampai."},
{who:"narasi",text:"Tadi di tempat menunggu, Kak Lia bilang menjaga itu tidak berisik, tetapi ada. Malam ini Mikayla melihat kalimat itu berdiri di bawah lampu jalan dengan daftar nama di tangan.",jika:"y17_jaga_barisan"},
{who:"Mikayla",text:"Kak Lia, makasih buat hari ini. Aku senang banget bisa kembali nari di panggung kayak tadi."},
{who:"Kak Lia",text:"Kakak juga senang lihat kamu hari ini, Mikayla. Bukan cuma menarinya. Istirahat yang benar, ya. Nanti kita bicara lagi di sanggar."},
{who:"narasi",text:"Kalimat terakhir itu diucapkan ringan, hampir seperti pamit biasa. Mikayla belum tahu bahwa malam ini juga akan ada pesan yang memintanya datang lebih awal. Ia hanya mengangguk, menggandeng tasnya, dan berjalan ke arah Ibu."},
{choice:{prompt:"Kata-kata Kak Lia menggantung sedikit di kepala Mikayla. Bagaimana ia membawanya pulang?",options:[
{text:"Menyimpannya sebagai terima kasih, tanpa mengarang artinya malam ini",arah:"sehat",effects:{mental:3,pelatih:3,stres:-3,mood:2},flag:"y17_tidak_mengarang",response:[{who:"narasi",text:"Ia membiarkan kalimat itu menjadi kalimat baik saja. Tidak semua hal harus dipecahkan sebelum tidur, pelajaran yang mahal dan akhirnya ia punya."},{who:"Mikayla",text:"Nanti di sanggar. Oke. Nanti saja."}]},
{text:"Memutar ulang kalimat itu sepanjang jalan mencari arti tersembunyi",arah:"paksa",effects:{stres:5,fokus:-3,mental:-3,stamina:-2},response:[{who:"narasi",text:"Bukan cuma menarinya. Empat kata itu ia bedah seperti koreografi, sampai lelahnya bertambah satu lapis yang tidak perlu."},{who:"Chevyta",text:"Kepalamu berisik sekali untuk orang yang katanya ngantuk."}]},
{text:"Menganggapnya basa-basi dan membuangnya begitu saja",arah:"abaikan",effects:{pelatih:-2,mental:-2,mood:-2},response:[{who:"narasi",text:"Ia mengangkat bahu terlalu cepat. Padahal sebagian dirinya tahu Kak Lia bukan orang yang memuji untuk mengisi udara."},{who:"Mikayla",text:"Paling juga ngomong gitu ke semua orang."}]}]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sisa perjalanan pulang hanya milik Mikayla dan Ibu. Jalanan yang dikenal terasa berbeda sesudah seharian di tempat asing: warung di tikungan yang sama, pohon yang sama, lampu yang sama, tetapi anak yang melewatinya sudah menari di tepi laut hari ini."},
{who:"Mikayla",text:"Bu, aneh ya. Tadi pagi jalan ini biasa saja. Sekarang kayak jalan yang sama tapi aku yang beda."},
{who:"Chevyta",text:"Memang begitu cara hari besar bekerja. Jalannya tidak berubah. Yang pulang yang berubah."},
{who:"narasi",text:"Tas kostum terasa makin berat di langkah-langkah terakhir, seperti semua tas pada umumnya. Ibu menawarkan membawakannya, dan Mikayla berhenti sebentar sebelum menjawab, karena jawaban lamanya selalu tidak usah, aku bisa."},
{who:"narasi",text:"Ia teringat duduk menghadap laut tadi, membiarkan kakinya lurus tanpa merasa bersalah. Menerima bantuan ternyata satu keluarga dengan itu: bukan menyerah, hanya jujur soal berat.",jika:"y17_duduk_di_laut"},
{who:"Chevyta",text:"Ibu tidak menawarkan karena kamu lemah. Ibu menawarkan karena tasnya memang berat dan rumah masih beberapa menit."},
{who:"Mikayla",text:"Ibu selalu tahu cara bikin bantuan kedengaran masuk akal."},
{who:"Chevyta",text:"Karena bantuan memang masuk akal. Yang tidak masuk akal itu menggendong semuanya sendiri lalu heran kenapa capek."},
{who:"narasi",text:"Di kejauhan, rumah mereka mulai kelihatan. Lampu teras menyala, kecil dan kuning, tidak sebesar lampu panggung mana pun. Tetapi malam itu Mikayla tidak menukarnya dengan lampu Ancol seluruhnya."},
{choice:{prompt:"Tas itu berat dan Ibu sudah mengulurkan tangan. Apa yang Mikayla lakukan?",options:[
{text:"Menyerahkan tas kostum dan membawa botol minum saja",arah:"sehat",effects:{ibu:4,stamina:3,mental:3,mood:2},flag:"y17_terima_bantuan",response:[{who:"narasi",text:"Bahunya langsung berterima kasih. Ia berjalan di samping Ibu dengan tangan yang bebas, dan untuk sekali ini bebas tidak terasa seperti kalah."},{who:"Mikayla",text:"Ternyata pulang itu bisa dibagi dua ya, Bu."},{who:"Chevyta",text:"Hampir semua hal bisa, Mikayla. Kamu saja yang baru belajar."}]},
{text:"Menolak dan menggendong semuanya sampai pintu",arah:"paksa",effects:{fisik:-4,stamina:-5,ibu:-2,stres:3},response:[{who:"narasi",text:"Ia sampai juga, tentu saja. Ia selalu sampai. Tetapi bahunya berdenyut dan Ibu berjalan di sampingnya dengan tangan kosong dan wajah yang menahan komentar."},{who:"Chevyta",text:"Sampai, kan? Sekarang duduk. Ibu ambilkan air."}]},
{text:"Menyerahkan tasnya sambil kesal pada diri sendiri",arah:"konflik",effects:{mental:-3,ibu:-2,mood:-3,stres:2},response:[{who:"narasi",text:"Tasnya berpindah tangan, tetapi rasa kesalnya tetap ia gendong sendiri. Itu beban yang paling tidak perlu dari seluruh hari itu."},{who:"Mikayla",text:"Masa tas sendiri saja nggak kuat."}]}]}}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"lelah"}],lines:[
{who:"narasi",text:"Ingatan itu berhenti di lampu teras, karena sesudahnya Mikayla sudah tahu: mandi, makan malam, cerita yang tumpah di meja, dan pesan Kak Lia yang membuat penasaran duduk di ujung tempat tidur. Kamarnya kembali sunyi. Ancol kembali jauh."},
{who:"narasi",text:"Tetapi tidak sejauh tadi pagi. Sekarang Ancol adalah tempat yang pernah ia datangi, panggung yang pernah ia injak, angin yang pernah masuk ke selendangnya. Dunia yang luas itu ternyata bisa dibawa pulang dan dilipat rapi di tas kostum."},
{who:"Mikayla",text:"Besok bangun siang. Besok nggak membuktikan apa-apa. Kata Ibu boleh."},
{who:"narasi",text:"Ia menarik selimut sampai ke bahu. Kaki yang pegal wajar, perut yang kenyang, kepala yang akhirnya berhenti memutar hitungan. Di luar kamar, rumah berjalan pelan menuju malamnya sendiri."},
{who:"narasi",text:"Kalimat yang ia titipkan di buku Rani ikut berbaring bersamanya: ia kembali menari, dan kali ini ia pulang tanpa meninggalkan dirinya. Besok kalimat itu akan ia tulis di bukunya sendiri.",jika:"y17_kalimat_ancol"},
{who:"narasi",text:"Soal datang lebih awal ke sanggar, ia belum tahu apa-apa. Mungkin teguran, mungkin kepercayaan, mungkin hanya jadwal yang berubah. Malam ini pertanyaan itu boleh menunggu di luar selimut, bersama tas kostum yang belum dibongkar."},
{who:"Mikayla",text:"Selamat malam, Ancol. Makasih sudah nggak menakutkan."},
{who:"narasi",text:"Tidurnya kali ini datang sungguhan, dalam dan tanpa koreografi. Bau laut yang samar di rambutnya akan hilang besok pagi, tetapi yang dibawa angin itu pulang tidak ikut hilang. Ia akan bangun lebih siang, dengan kaki yang masih mengingat panggung, dan liburan yang baru saja mulai berubah bentuk."},
{choice:{prompt:"Sebelum benar-benar tertidur, satu pikiran terakhir lewat. Apa yang Mikayla pegang?",options:[
{text:"Hari ini cukup, dan cukup itu ternyata besar",arah:"sehat",effects:{mental:4,mood:3,tidur:4,stres:-3},flag:"y17_cukup_besar",response:[{who:"narasi",text:"Pikiran itu tidak menagih apa-apa. Ia hanya duduk sebentar di dadanya, hangat seperti lampu teras, lalu ikut tidur."},{who:"Mikayla",text:"Cukup. Besar. Dua-duanya bisa."}]},
{text:"Besok harus mulai lagi dari nol supaya tidak tertinggal",arah:"paksa",effects:{stres:5,tidur:-3,mental:-3,motivasi:1},response:[{who:"narasi",text:"Pikiran lama itu mencoba masuk seperti biasa. Ia terlalu lelah untuk melawannya dengan rapi, tetapi cukup sadar untuk tidak memberinya selimut."},{who:"Mikayla",text:"Besok libur. Jangan mulai-mulai dulu."}]},
{text:"Semoga tidak ada yang berubah sesudah ini",arah:"abaikan",effects:{mental:-2,motivasi:-3,mood:-2},response:[{who:"narasi",text:"Harapan itu kecil dan sedikit takut. Padahal perubahan sudah berjalan ke arahnya sejak pesan Kak Lia masuk, pelan-pelan, seperti angin dari laut."},{who:"Mikayla",text:"Yang biasa-biasa saja dulu, ya. Tolong."}]}]}}
]}
]},
{id:"y18",insertAfterKey:"x12",fase:"Liburan SD ke SMP",title:"Setengah Hari Menunggu Jawaban",subtitle:"Latihan digeser ke sore, dan rasa penasaran harus belajar menunggu dengan baik",scenes:[
{bg:"sanggar-sepi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pintu sanggar terbuka dengan bunyi yang dikenal, tetapi ruangan di baliknya tidak seperti yang Mikayla bayangkan semalaman. Kursi-kursi ditumpuk di satu sudut, tangga lipat berdiri dekat kipas angin, dan Kak Lia sedang menggulung kabel pemutar musik dengan wajah orang yang rencananya baru saja diubah orang lain."},
{who:"Kak Lia",text:"Mikayla. Kamu datang pagi sekali. Kakak baru mau kirim pesan ke kelompok."},
{who:"Mikayla",text:"Kak Lia bilang datang lebih awal. Aku... lebih awalnya sungguhan, ya?"},
{who:"Kak Lia",text:"Sungguhan sekali. Dengar, kipas ruangan ini diperbaiki pagi ini, jadi latihan kita digeser ke sore. Kakak juga baru dapat kabarnya. Maaf, kamu sudah jalan jauh-jauh."},
{who:"narasi",text:"Rasa penasaran yang sejak semalam duduk rapi di dada Mikayla langsung berdiri. Latihan sore berarti jawabannya juga sore. Setengah hari lagi dengan pertanyaan yang sama, dan tidak ada musik yang bisa mengalihkannya."},
{who:"Mikayla",text:"Terus... yang Kak Lia mau bicarakan sama aku?" },
{who:"Kak Lia",text:"Tetap jadi. Sore ini, setengah jam sebelum yang lain datang. Kakak tidak mau bicara penting sambil ada tangga dan debu kipas di tengah ruangan."},
{who:"narasi",text:"Penting. Kata itu mendarat pelan tetapi jelas. Bukan teguran kecil soal peniti, berarti. Mikayla mengangguk seperti anak yang tenang, padahal di dalam kepalanya kata penting sedang berputar mencari tempat duduk."},
{who:"narasi",text:"Semalam ia tidur cukup dan pagi ini ia datang dengan kepala jernih. Dua hal itu sekarang terasa seperti bekal yang memang disiapkan untuk hari yang panjang.",jika:"x12_tidur_cukup"},
{choice:{prompt:"Jawabannya ditunda sampai sore. Apa yang Mikayla lakukan dengan rasa penasarannya?",options:[
{text:"Mengangguk dan bertanya jam berapa tepatnya ia harus kembali",arah:"sehat",effects:{pelatih:3,fokus:3,mental:2,stres:-2},flag:"y18_tanya_jam",response:[{who:"narasi",text:"Pertanyaan praktis itu menolong. Sore yang tadinya sebesar kabut berubah menjadi satu jam yang jelas, dan kabut selalu mengecil kalau diberi jam."},{who:"Kak Lia",text:"Setengah jam sebelum latihan. Tidak usah lebih pagi dari itu. Kakak serius soal yang ini."}]},
{text:"Meminta dibicarakan sekarang saja, di antara tangga dan debu",arah:"paksa",effects:{pelatih:-2,stres:5,mental:-2},response:[{who:"narasi",text:"Kak Lia menatapnya lama, tidak marah, hanya tahu persis anak seperti apa yang sedang berdiri di depannya. Mikayla langsung menyesal sudah mendesak."},{who:"Kak Lia",text:"Sore, Mikayla. Hal baik juga perlu ruangan yang benar."}]},
{text:"Pura-pura tidak penasaran sama sekali",arah:"abaikan",effects:{mental:-3,stres:3,mood:-2},response:[{who:"narasi",text:"Ia mengangkat bahu terlalu santai untuk anak yang datang paling pagi se-sanggar. Kak Lia tidak membongkar pura-puranya, dan itu justru membuat pura-pura itu terasa lebih berat dibawa pulang."},{who:"Mikayla",text:"Oh, sore juga nggak apa-apa, Kak. Aku santai kok. Santai banget."}]}]}}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sebelum pulang, Mikayla melihat selendang-selendang latihan yang masih tergantung dekat jendela, persis di jalur debu kalau kipas itu dibongkar. Ia menunjuknya tanpa berpikir panjang."},
{who:"Mikayla",text:"Kak, itu mending dipindah dulu. Nanti debunya nempel semua. Aku bantu, ya? Aku sudah di sini juga."},
{who:"Kak Lia",text:"Boleh. Tapi bantu yang ringan saja. Kamu bukan tukang kipas, dan Kakak tidak mau ibumu datang menagih anaknya yang berdebu."},
{who:"narasi",text:"Mereka memindahkan selendang ke lemari, menutup pemutar musik dengan kain, dan menggeser kotak peniti serta jepit rambut ke sudut yang aman. Pekerjaan kecil, tetapi ruangan itu pelan-pelan terlihat seperti ruangan yang dijaga, bukan ruangan yang ditinggal."},
{minigame:"bersih-sanggar",title:"Mengamankan Sanggar Sebelum Perbaikan",difficulty:1},
{who:"Kak Lia",text:"Kamu tahu letak semua barang di sini, ya. Kotak jepit saja Kakak sering lupa."},
{who:"Mikayla",text:"Aku dari kelas empat di sini, Kak. Ruangan ini sudah kayak... bukan rumah, tapi tetangga dekat."},
{who:"Kak Lia",text:"SMP nanti bagaimana? Jadwalmu akan berubah. Sekolah baru, tugas baru. Sanggar masih muat?" },
{who:"narasi",text:"Pertanyaan itu terdengar biasa, tetapi Mikayla merasa sedang ditimbang dengan timbangan yang lembut. Ia tidak menjawab dengan janji besar. Ia menjawab dengan yang ia tahu: ia mau tetap menari, dan ia sudah belajar bahwa mau saja tidak cukup tanpa jadwal dan istirahat."},
{choice:{prompt:"Kak Lia bertanya soal SMP dan sanggar. Jawaban apa yang Mikayla berikan?",options:[
{text:"Jujur: mau tetap menari, tetapi harus belajar mengatur waktu",arah:"sehat",effects:{pelatih:4,mental:3,fokus:3,motivasi:2},flag:"y18_jujur_jadwal",response:[{who:"narasi",text:"Kak Lia mengangguk pelan, seperti jawaban itu yang memang ia tunggu. Bukan janji gagah, melainkan kepala yang tahu hidupnya akan berubah."},{who:"Kak Lia",text:"Itu jawaban orang yang bisa dititipi. Ingat kalimatmu sendiri itu, ya."}]},
{text:"Berjanji sanggar selalu nomor satu, apa pun yang terjadi",arah:"paksa",effects:{stres:5,mental:-3,pelatih:-2,motivasi:2},response:[{who:"narasi",text:"Janji itu keluar terlalu besar untuk ruangan yang sedang berdebu. Kak Lia tidak menepuk bahunya. Ia hanya menatap Mikayla sampai janji itu terasa berat di mulutnya sendiri."},{who:"Kak Lia",text:"Jangan janji yang tidak bisa kamu pegang. Sekolahmu juga hidupmu."}]},
{text:"Mengangkat bahu dan bilang lihat nanti saja",arah:"abaikan",effects:{pelatih:-3,motivasi:-3,fokus:-2},response:[{who:"narasi",text:"Jawaban itu mengambang dan tidak mendarat di mana-mana. Kak Lia melanjutkan menggulung kabel, dan Mikayla merasa baru saja melewatkan sesuatu yang tidak ia lihat."},{who:"Mikayla",text:"Maksudku... ya, nanti. Pokoknya nanti."}]}]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Jalan pulang di pagi yang sama terasa aneh. Warung di tikungan baru selesai membuka etalase, anak-anak liburan mulai keluar, dan Mikayla berjalan berlawanan arah dengan rencananya sendiri. Ia berangkat untuk mendapat jawaban. Ia pulang membawa setengah hari."},
{who:"Mikayla",text:"Penting. Kata Kak Lia penting. Penting itu bisa apa saja. Penting itu bisa jadwal baru. Bisa kelompok baru. Bisa aku disuruh istirahat lebih banyak."},
{who:"narasi",text:"Kepalanya menyusun daftar kemungkinan seperti menyusun formasi, lalu membongkarnya lagi. Ia teringat pesan Rani pagi ini, semangat, nanti cerita, dan gambar kerupuk Salsa tanpa penjelasan. Ia mengeluarkan ponselnya di bawah pohon."},
{who:"narasi",text:"Ia menulis bahwa latihan digeser sore dan ia tetap diminta datang lebih awal. Rani membalas dengan tiga tanda tanya. Salsa membalas dengan usul makan siang bersama, karena bagi Salsa menunggu tanpa makan adalah olahraga yang tidak perlu."},
{who:"Mikayla",text:"Oke. Makan siang bareng. Tapi jangan tebak-tebakan yang bikin aku makin deg-degan."},
{who:"narasi",text:"Salsa berjanji tebak-tebakannya akan sopan. Rani berjanji membawa buku catatan, untuk berjaga-jaga kalau hari ini ternyata pantas pakai huruf besar. Mikayla tertawa sendiri di trotoar, dan setengah hari itu mendadak punya bentuk."},
{who:"narasi",text:"Sore di taman kemarin masih hangat di ingatannya: kerupuk terakhir Salsa, tawa Rani, janji membiarkan besok menjawab besok. Besok itu kini hari ini, hanya jamnya yang digeser.",jika:"x12_sore_taman"},
{who:"narasi",text:"Ia berjalan lagi, lebih pelan. Rumah tidak jauh, sore masih lama, dan tidak ada yang mengharuskannya menghabiskan setengah hari ini dengan cemas. Itu pilihan, ia sadar. Cemas boleh ikut, tetapi tidak harus menyetir."},
{choice:{prompt:"Setengah hari menunggu terbentang di depan Mikayla. Bagaimana ia mengisinya?",options:[
{text:"Pulang, istirahat, makan siang bersama teman, lalu kembali sore",arah:"sehat",effects:{mental:3,mood:3,stamina:3,stres:-3},flag:"y18_rencana_menunggu",response:[{who:"narasi",text:"Rencana sederhana itu membuat bahunya turun. Menunggu yang punya jadwal ternyata jauh lebih ringan daripada menunggu yang hanya berisi pertanyaan."},{who:"Mikayla",text:"Pulang dulu. Teh dulu. Jawaban belakangan."}]},
{text:"Menunggu di dekat sanggar sampai sore supaya tidak terlambat",arah:"paksa",effects:{stamina:-5,stres:5,kenyang:-4,mental:-2},response:[{who:"narasi",text:"Bahkan membayangkannya saja sudah melelahkan: berjam-jam menatap pintu yang sama. Kakinya menolak lebih dulu daripada kepalanya."},{who:"Mikayla",text:"Nggak. Itu bukan siap, itu menyiksa diri pakai jadwal."}]},
{text:"Mengalihkan diri dengan mengarang kemungkinan terburuk",arah:"abaikan",effects:{mental:-4,stres:5,mood:-3},response:[{who:"narasi",text:"Daftar kemungkinan terburuk itu tumbuh cepat, seperti selalu. Di ujung jalan ia sudah lelah oleh hal-hal yang belum tentu terjadi satu pun."},{who:"Mikayla",text:"Berhenti. Kepalaku bukan panggung buat cerita seram."}]}]}}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Chevyta tidak terkejut melihat anaknya pulang lagi sebelum siang. Ibu-ibu yang anaknya menari bertahun-tahun sudah hafal bahwa jadwal sanggar bisa berubah karena kipas, hujan, atau hal-hal yang tidak masuk koreografi mana pun."},
{who:"Chevyta",text:"Kipasnya diperbaiki, latihannya sore, dan kamu tetap disuruh datang lebih awal. Ibu rangkum dengan benar?" },
{who:"Mikayla",text:"Benar. Terus Kak Lia bilang bicaranya penting. Penting, Bu. Aku harus nunggu setengah hari dengan kata itu."},
{who:"Chevyta",text:"Kata penting tidak seberat itu kalau ditemani teh dan buah. Duduk. Kamu sudah sarapan, tapi menunggu juga butuh bekal."},
{who:"narasi",text:"Teh hangat dan buah potong muncul di meja dengan kecepatan yang hanya bisa dilakukan dapur Ibu. Mikayla duduk, dan untuk pertama kalinya pagi ini tangannya tidak memegang tali tas."},
{who:"Mikayla",text:"Bu, kalau sore nanti aku diminta sesuatu yang besar, aku jawab apa?" },
{who:"Chevyta",text:"Kamu dengarkan dulu. Itu janji kita dari semalam, ingat? Dengarkan, napas, baru jawab. Bukan jawab dulu baru napas."},
{who:"narasi",text:"Mikayla mengangguk. Janji kecil itu terasa lebih bisa dipegang daripada janji besar apa pun. Ia tidak harus tahu jawabannya sekarang. Ia hanya harus datang sore nanti dengan telinga yang terbuka."},
{who:"Chevyta",text:"Dan satu lagi. Apa pun hasilnya, pulang makan. Ibu masak yang kamu suka. Hari penting juga harus ditutup dengan makan malam."},
{choice:{prompt:"Ibu meminta dua janji kecil: dengarkan dulu, lalu pulang makan. Apa kata Mikayla?",options:[
{text:"Berjanji sungguhan, dan mengulanginya supaya kepalanya dengar",arah:"sehat",effects:{ibu:4,mental:3,fokus:2,stres:-3},flag:"y18_janji_ibu",response:[{who:"Mikayla",text:"Dengarkan dulu. Napas. Jawab. Terus pulang makan. Aku janji, Bu."},{who:"Chevyta",text:"Bagus. Janji yang kecil dan jelas itu yang biasanya ditepati orang."}]},
{text:"Berjanji akan menjawab sempurna apa pun yang ditanyakan",arah:"paksa",effects:{stres:5,mental:-3,ibu:-1},response:[{who:"narasi",text:"Kata sempurna membuat Ibu meletakkan cangkirnya. Mereka berdua tahu kata itu pernah membawa Mikayla ke mana di kelas lima."},{who:"Chevyta",text:"Ibu tidak minta sempurna. Ibu minta kamu dengarkan. Beda jauh."}]},
{text:"Mengangguk sambil lalu tanpa benar-benar mendengar",arah:"abaikan",effects:{ibu:-3,fokus:-3,mental:-2},response:[{who:"narasi",text:"Anggukannya terlalu cepat dan Ibu melihatnya. Tehnya tetap hangat, tetapi percakapan itu menggantung setengah jalan."},{who:"Chevyta",text:"Mikayla. Ibu di sini, bukan di sanggar sore nanti."}]}]}}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Di kamar, dua tas itu masih berdiri seperti semalam. Tas sekolah baru di dekat meja, tas sanggar di dekat pintu. Mikayla duduk di lantai di antara keduanya, posisi yang terasa sangat tepat untuk hidupnya minggu ini."},
{who:"narasi",text:"Ia membuka buku catatannya, buku yang sama sejak masa cedera. Ada kalimat-kalimat lama yang digarisbawahi dengan tangan yang lebih kecil: pelan juga maju, istirahat itu bagian dari latihan, dan beberapa kalimat marah yang sekarang membuatnya tersenyum malu."},
{who:"Mikayla",text:"Halo, aku yang dulu. Hari ini aku disuruh datang lebih awal dan aku nggak tahu kenapa. Kamu pasti sudah cemas tiga hari."},
{who:"narasi",text:"Ia membalik halaman kosong dan menulis tanggalnya. Belum ada kalimat untuk hari ini, karena hari ini belum selesai. Tetapi ia menulis tiga janji kecil di pojok: dengarkan dulu, jangan janji sempurna, pulang makan."},
{who:"narasi",text:"Tadi pagi di sanggar ia menjawab Kak Lia dengan jujur soal jadwal SMP. Ia menambahkan janji keempat dengan huruf yang lebih kecil: jujur juga sore nanti, walau deg-degan.",jika:"y18_jujur_jadwal"},
{who:"narasi",text:"Tas sekolahnya ia buka sebentar. Buku-buku bernama rapi, tempat pensil penuh, map tersusun. SMP-nya di Jakarta masih berupa bayangan dan rute yang pernah ia gambar. Sebentar lagi tempat itu akan punya wajah, guru, dan kantin."},
{who:"Mikayla",text:"Kamu tunggu giliran, ya. Hari ini giliran tas yang satu lagi."},
{who:"narasi",text:"Ia menutup kedua tas itu dan berbaring sebentar menatap langit-langit. Bukan tidur, hanya diam yang disengaja. Di luar, suara rumah berjalan seperti biasa, dan biasa ternyata bunyi yang menenangkan."},
{choice:{prompt:"Halaman buku itu masih kebanyakan kosong. Apa yang Mikayla lakukan dengan sisa paginya?",options:[
{text:"Membiarkan halaman itu menunggu dan beristirahat sungguhan",arah:"sehat",effects:{stamina:4,mental:3,stres:-3,tidur:2},flag:"y18_halaman_menunggu",response:[{who:"narasi",text:"Kosong bukan berarti gagal. Kadang kosong hanya berarti ceritanya belum sampai. Mikayla memejamkan mata sebentar dan membiarkan pagi berjalan tanpa diawasi."},{who:"Mikayla",text:"Nanti malam aku tulis. Kalau sudah tahu."}]},
{text:"Mengisi halaman itu dengan semua tebakan sampai penuh",arah:"paksa",effects:{stres:5,fokus:-3,mental:-3},response:[{who:"narasi",text:"Tebakan-tebakan itu berdesakan dan tidak satu pun menenangkannya. Ia menutup buku itu dengan perasaan baru saja berlatih tanpa musik dan tanpa guru."},{who:"Mikayla",text:"Oke, itu nggak membantu. Sama sekali."}]},
{text:"Menyembunyikan buku itu supaya tidak usah memikirkan apa-apa",arah:"abaikan",effects:{mental:-3,motivasi:-2,mood:-2},response:[{who:"narasi",text:"Bukunya masuk laci, tetapi pertanyaannya tidak ikut masuk. Pertanyaan memang tidak pernah muat di laci mana pun."},{who:"Mikayla",text:"Kamu tetap di sini, ya. Ya sudah."}]}]}}
]},
{bg:"ruang-keluarga",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Menjelang siang, Mikayla membantu Ibu melipat pakaian di ruang keluarga. Pekerjaan yang tidak butuh hitungan itu ternyata obat yang baik untuk kepala yang kebanyakan hitungan. Kaos, handuk, seragam baru yang masih kaku, dan pakaian latihan yang sudah hafal bentuk badannya."},
{who:"Chevyta",text:"Seragam barumu Ibu lipat paling atas. Biar dia tahu sebentar lagi gilirannya."},
{who:"Mikayla",text:"Bu, dulu waktu aku cuma mau lihat sanggar, Ibu kira bakal jadi selama ini nggak?" },
{who:"Chevyta",text:"Ibu kira kamu lihat-lihat, lalu pulang, lalu lupa. Ternyata kamu dites hari itu juga. Ibu yang kaget, kamu yang hafal Sirih Kuning."},
{who:"narasi",text:"Mereka tertawa pelan. Cerita awal itu sudah diceritakan berkali-kali di rumah ini, tetapi tidak pernah basi, karena setiap kali diceritakan, anak yang mendengarkannya sudah sedikit berbeda."},
{who:"Mikayla",text:"Kalau sore ini ternyata aku diminta berhenti dulu atau apa, Ibu bagaimana?" },
{who:"Chevyta",text:"Ibu dengarkan kamu cerita, lalu kita pikirkan bareng. Tapi Mikayla, orang yang menyuruh datang lebih awal untuk bicara penting biasanya tidak sedang membuang orang."},
{who:"narasi",text:"Kalimat Ibu itu tidak menjanjikan apa-apa, dan justru karena itu Mikayla percaya. Ibu tidak pernah mengarang masa depan untuk menenangkannya. Ibu hanya menunjuk hal-hal yang sudah kelihatan."},
{who:"narasi",text:"Lipatan terakhir adalah selendang latihannya yang sudah kering. Mikayla melipatnya pelan-pelan, tidak terlalu rapi, tidak asal. Kain itu sudah menemaninya dari Kelompok 1 sampai Ancol. Sore ini kain itu akan menemaninya lagi, apa pun yang dikatakan Kak Lia."},
{choice:{prompt:"Pakaian selesai dilipat dan siang mulai terasa panjang. Apa yang Mikayla katakan kepada Ibu?",options:[
{text:"Berterima kasih karena Ibu tidak ikut panik bersamanya",arah:"sehat",effects:{ibu:4,mental:3,mood:3},flag:"y18_makasih_tenang",response:[{who:"Mikayla",text:"Makasih ya, Bu. Kalau Ibu ikut deg-degan, aku deg-degannya dua kali."},{who:"Chevyta",text:"Ibu deg-degan juga, sedikit. Ibu saja yang sudah latihan lebih lama menyembunyikannya di lipatan pakaian."}]},
{text:"Meminta Ibu menebak-nebak bersamanya sampai sore",arah:"paksa",effects:{stres:4,ibu:-1,mental:-2},response:[{who:"narasi",text:"Ibu menolak dengan lembut dan menawarkan makan siang sebagai gantinya. Tebak-tebakan memang tidak pernah kenyang, seberapa pun lama dimainkan."},{who:"Chevyta",text:"Kita tidak akan menang melawan jam dengan tebakan, Mikayla."}]},
{text:"Diam saja dan menyimpan takutnya sendiri",arah:"abaikan",effects:{ibu:-3,mental:-3,mood:-3},response:[{who:"narasi",text:"Ruang keluarga itu tetap hangat, tetapi Mikayla duduk di dalamnya seperti tamu. Takut yang disimpan sendiri selalu terasa lebih besar daripada takut yang diceritakan."},{who:"Chevyta",text:"Kamu diamnya beda. Ibu di sini kalau mau cerita."}]}]}}
]},
{bg:"warung",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Makan siang bersama Rani dan Salsa terjadi di warung kecil yang kipasnya berputar rajin dan es tehnya datang cepat. Salsa menepati janjinya setengah: tebak-tebakannya sopan, tetapi tetap tebak-tebakan."},
{who:"Salsa",text:"Kemungkinan satu: jadwal baru. Kemungkinan dua: kamu disuruh pegang sesuatu. Kemungkinan tiga: Kak Lia mau tanya resep jagung bakar Ancol. Yang ketiga paling masuk akal menurutku."},
{who:"Rani",text:"Aku sudah siapkan halaman kosong di buku catatan. Kalau hari ini besar, hurufnya besar. Kalau biasa, kita tetap makan siang enak. Menang dua-duanya."},
{who:"Mikayla",text:"Kalian ini tim pendukung yang aneh. Tapi aku suka."},
{minigame:"jajan",title:"Makan Siang Sambil Menunggu Sore",difficulty:1},
{who:"narasi",text:"Makanan datang dan percakapan bergeser ke hal-hal lain: SMP yang sebentar lagi mulai, tas baru Rani, Salsa yang belum memutuskan tempat pensilnya, dan latihan sore yang kipasnya semoga sudah sembuh. Hidup ternyata tetap berjalan di sekitar pertanyaan besar."},
{who:"Rani",text:"Janji, ya. Sore nanti sesudah bicara sama Kak Lia, kamu cerita ke kita. Jangan pulang diam-diam kayak tokoh utama yang misterius."},
{who:"Mikayla",text:"Janji. Tapi kalau aku masih kaget, ceritanya mungkin berantakan."},
{who:"Salsa",text:"Cerita berantakan itu cerita favorit aku. Yang rapi itu buat buku Rani."},
{choice:{prompt:"Teman-temannya meminta janji untuk bercerita sore nanti. Bagaimana Mikayla menjawab?",options:[
{text:"Berjanji bercerita apa adanya, kaget atau tidak",arah:"sehat",effects:{kelompok:4,mental:2,mood:3},flag:"y18_janji_cerita",response:[{who:"narasi",text:"Janji itu terasa ringan karena orang-orangnya tepat. Apa pun yang dikatakan Kak Lia sore nanti, Mikayla tidak akan membawanya sendirian."},{who:"Rani",text:"Bagus. Kita tunggu di sanggar. Aku bawa pensil, Salsa bawa perut."}]},
{text:"Berjanji sambil berlagak sangat tenang dan dewasa",arah:"paksa",effects:{stres:4,mental:-2,kelompok:1},response:[{who:"narasi",text:"Lagak tenangnya bertahan sekitar sepuluh detik, sampai Salsa menunjuk tangannya yang terus memutar sedotan. Mereka tertawa, dan pura-pura itu bubar dengan baik."},{who:"Salsa",text:"Dewasa banget. Sedotannya sampai pusing."}]},
{text:"Menolak berjanji karena takut hasilnya memalukan",arah:"abaikan",effects:{kelompok:-3,mental:-3,mood:-2},response:[{who:"narasi",text:"Rani dan Salsa bertukar pandang, tidak tersinggung, hanya tahu temannya sedang bersembunyi sedikit. Es tehnya tetap diminum, tetapi janji itu menggantung."},{who:"Rani",text:"Ya sudah. Kita tetap di sana sore nanti. Itu janji kita."}]}]}}
]},
{bg:"teras",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sore datang pelan-pelan, seperti semua sore yang ditunggu. Mikayla mandi, berganti pakaian latihan, dan duduk di teras sementara Ibu membantunya mengikat rambut panjangnya yang masih sedikit basah. Ritual kecil itu sudah berjalan bertahun-tahun tanpa pernah diumumkan."},
{who:"Chevyta",text:"Rambutmu makin panjang. Dulu Ibu ikat, kamu lari. Sekarang kamu duduk sampai selesai."},
{who:"Mikayla",text:"Sekarang aku tahu rambut yang lepas di tengah latihan itu menyebalkan, Bu."},
{who:"narasi",text:"Jepit terakhir terpasang. Mikayla memeriksa tas sanggarnya sekali, bukan lima kali: selendang, botol minum penuh, handuk kecil, ikat rambut cadangan. Semua ada. Yang belum ada hanya jawabannya, dan itu memang tidak muat di tas."},
{who:"narasi",text:"Janji-janji kecilnya ia ulang dalam hati seperti hitungan pembuka: dengarkan dulu, napas, jangan janji sempurna, pulang makan, cerita ke teman. Lima hal yang bisa ia pegang, apa pun yang menunggu di sanggar.",jika:"y18_janji_ibu"},
{who:"Chevyta",text:"Berangkat sekarang, sampai setengah jam lebih awal. Tidak usah lari. Kak Lia bilang tidak usah lebih pagi dari itu, kan?" },
{who:"Mikayla",text:"Ibu dengar dari mana? Aku belum cerita bagian itu."},
{who:"Chevyta",text:"Ibu kenal pelatihmu. Dan Ibu kenal anak Ibu. Dua-duanya bisa Ibu tebak sedikit-sedikit."},
{who:"narasi",text:"Mikayla tertawa dan menyandang tasnya. Deg-degannya masih ada, duduk rapi di dada seperti penumpang yang tahu diri. Ia tidak mengusirnya. Deg-degan hari ini bukan musuh. Deg-degan hanya tanda bahwa sore ini penting."},
{choice:{prompt:"Di teras, sebelum berangkat, apa yang Mikayla lakukan terakhir kali?",options:[
{text:"Memeluk Ibu sebentar dan berangkat dengan langkah biasa",arah:"sehat",effects:{ibu:3,mental:3,stres:-3,mood:2},flag:"y18_berangkat_biasa",response:[{who:"narasi",text:"Pelukan itu tidak lama dan tidak dramatis. Justru karena itu ia kuat, seperti semua hal di rumah ini yang benar-benar menopangnya."},{who:"Chevyta",text:"Pulang makan, ya. Ibu tunggu ceritanya."}]},
{text:"Berlatih satu gerakan di teras untuk berjaga-jaga",arah:"paksa",effects:{stamina:-3,stres:4,fisik:-2},response:[{who:"narasi",text:"Gerakan itu tidak salah dan tidak menolong. Ibu menonton dari pintu dengan wajah yang sudah sangat ia kenal."},{who:"Chevyta",text:"Sudah. Kak Lia memanggilmu untuk bicara, bukan ujian mendadak di teras."}]},
{text:"Berangkat tanpa pamit karena takut keberaniannya hilang",arah:"abaikan",effects:{ibu:-3,mental:-2,stres:3},response:[{who:"narasi",text:"Ia baru sampai pagar ketika sadar belum pamit. Ia berbalik juga akhirnya, karena keberanian yang hilang gara-gara pamit bukanlah keberanian yang bagus."},{who:"Mikayla",text:"Bu, aku berangkat. Tadi hampir lupa."}]}]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"tengah",expr:"tekad"}],lines:[
{who:"narasi",text:"Jalan ke sanggar sore itu adalah jalan yang sama dengan pagi tadi, tetapi cahayanya berbeda. Warung di tikungan sudah ramai, bayangan pohon memanjang, dan anak-anak liburan pulang dengan sepeda dan cerita mereka sendiri."},
{who:"narasi",text:"Mikayla berjalan tanpa terburu-buru. Pagi ini ia belajar bahwa lebih awal bukan berarti berlari, dan sore ini ia memakai pelajaran itu sungguhan. Setengah jam lebih awal adalah janji, bukan lomba."},
{who:"Mikayla",text:"Dengarkan dulu. Napas. Jawab yang jujur. Itu saja tugasmu, Kayla."},
{who:"narasi",text:"Ia melewati tempat yang sama seperti ketika kembali sesudah vakum, dan tempat yang sama seperti ketika dulu, kelas empat, ia datang hanya untuk melihat-lihat. Jalan ini menyimpan semua versinya, dan sore ini semua versi itu berjalan bersamanya tanpa berisik."},
{who:"narasi",text:"Ponselnya bergetar sekali. Rani mengirim foto halaman kosong buku catatannya. Salsa mengirim gambar kerupuk yang lain, tetap tanpa penjelasan. Mikayla tersenyum dan memasukkan ponselnya lagi. Teman-temannya akan datang nanti. Percakapan ini miliknya dulu."},
{who:"narasi",text:"Halaman bukunya sendiri masih kosong di rumah, menunggu dengan sabar. Ia senang tidak mengisinya dengan tebakan pagi tadi. Apa pun kalimat hari ini, kalimat itu akan ditulis sesudah ia tahu.",jika:"y18_halaman_menunggu"},
{who:"narasi",text:"Pintu sanggar mulai terlihat. Kipasnya semoga sudah sembuh. Di balik pintu itu Kak Lia menunggu dengan percakapan penting yang sudah ditunda setengah hari, dan anehnya penundaan itu membuat Mikayla lebih siap, bukan lebih takut."},
{who:"Mikayla",text:"Oke. Aku sudah menunggu dengan benar. Sekarang dengarkan dengan benar."},
{choice:{prompt:"Pintu sanggar ada di depan untuk kedua kalinya hari ini. Bagaimana Mikayla melangkah?",options:[
{text:"Masuk tepat waktu, dengan napas pelan dan kepala jernih",arah:"sehat",effects:{mental:4,fokus:3,stres:-3,pelatih:2},flag:"y18_masuk_sore",response:[{who:"narasi",text:"Langkahnya biasa saja, dan itu kemenangan kecil hari ini. Ia tidak berlari ke jawaban dan tidak lari darinya."},{who:"Mikayla",text:"Permisi, Kak. Aku datang."}]},
{text:"Berdiri lama di luar menyusun jawaban untuk semua kemungkinan",arah:"paksa",effects:{stres:5,mental:-3,fokus:-2},response:[{who:"narasi",text:"Jawaban-jawaban itu berdesakan dan tidak satu pun yang akan ia pakai. Ia masuk juga akhirnya, sedikit lebih lelah daripada yang perlu."},{who:"Mikayla",text:"Berhenti menyusun. Dengarkan saja."}]},
{text:"Masuk sambil menyiapkan pembelaan untuk kesalahan yang belum tentu ada",arah:"konflik",effects:{mental:-3,stres:4,pelatih:-2},response:[{who:"narasi",text:"Pembelaan itu rapi dan tidak dibutuhkan. Sebagian dirinya tahu itu, tetapi kebiasaan lama memang suka datang lebih awal daripada keberanian."},{who:"Mikayla",text:"Kalau soal Ancol, aku bisa jelaskan. Kalau soal jadwal..."}]}]}}
]},
{bg:"sanggar-sepi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sanggar sore itu bersih dari debu pagi. Kursi-kursi sudah kembali ke tempatnya, selendang-selendang tergantung lagi, dan kipas yang baru diperbaiki belum dinyalakan. Cahaya masuk miring dari jendela, membuat lantai yang dingin terlihat hangat."},
{who:"narasi",text:"Mikayla meletakkan tasnya di tempat biasa dan berdiri sebentar di tengah ruangan. Ruangan ini pernah melihatnya dites mendadak, naik kelompok tanpa ujian, cedera, vakum, dan kembali. Sore ini ruangan itu sepi, seperti sedang memberi tempat untuk sesuatu."},
{who:"Mikayla",text:"Kipasnya sudah sembuh, ya. Tinggal akunya yang deg-degan."},
{who:"narasi",text:"Dari ruang kecil di belakang terdengar bunyi Kak Lia membereskan sesuatu. Mikayla tidak memanggil. Ia duduk di bangku dekat cermin, meluruskan punggungnya, dan membiarkan tangannya diam di pangkuan. Menunggu yang terakhir ini hanya beberapa menit."},
{who:"narasi",text:"Ia teringat pagi tadi, ketika ia dan Kak Lia mengamankan selendang dari debu. Kak Lia bertanya apakah sanggar masih muat di hidup SMP-nya. Sore ini pertanyaan itu terasa seperti pintu yang dibuka pelan-pelan."},
{who:"narasi",text:"Dan ia teringat jawabannya sendiri yang jujur: mau tetap menari, tetapi harus belajar mengatur waktu. Apa pun yang akan diminta Kak Lia, ia akan menjawab dari tempat yang sama.",jika:"y18_jujur_jadwal"},
{who:"Kak Lia",text:"Sudah datang. Bagus. Kipasnya jangan dinyalakan dulu, biar debunya turun semua. Kita bicara di sini saja."},
{who:"narasi",text:"Kak Lia keluar dengan wajah tenang yang tidak memberi petunjuk apa-apa. Mikayla berdiri, lalu sadar ia tidak tahu harus berdiri atau duduk. Deg-degannya naik satu tingkat, sopan tetapi jelas."},
{who:"Mikayla",text:"Iya, Kak. Aku siap dengar."},
{choice:{prompt:"Percakapan penting itu akhirnya mulai. Apa yang Mikayla pegang di dalam kepalanya?",options:[
{text:"Janji kecilnya: dengarkan dulu, napas, jawab jujur",arah:"sehat",effects:{mental:4,fokus:3,stres:-3,pelatih:2},flag:"y18_siap_dengar_sore",response:[{who:"narasi",text:"Tiga hal sederhana itu berdiri di belakangnya seperti Ibu di pinggir ruangan. Ia tidak tahu apa yang akan datang, tetapi ia tahu cara menerimanya."},{who:"Mikayla",text:"Dengarkan dulu. Itu saja dulu."}]},
{text:"Semua tebakan yang ia kumpulkan sejak semalam",arah:"paksa",effects:{stres:5,fokus:-3,mental:-2},response:[{who:"narasi",text:"Tebakan-tebakan itu berisik di saat yang paling tidak tepat. Ia menarik napas dan mendorongnya ke belakang, satu-satu, seperti kursi yang ditumpuk pagi tadi."},{who:"Mikayla",text:"Diam dulu, semuanya. Kak Lia mau bicara."}]},
{text:"Rasa takut bahwa ia tidak akan cukup baik",arah:"abaikan",effects:{mental:-4,motivasi:-2,stres:3},response:[{who:"narasi",text:"Takut lama itu datang juga, seperti biasa. Tetapi sore ini Mikayla tidak memberinya bangku paling depan. Ia membiarkannya berdiri di dekat pintu."},{who:"Mikayla",text:"Kamu boleh ikut. Tapi jangan kamu yang jawab."}]}]}}
]}
]},
{id:"y19",insertAfterKey:"10",fase:"Awal SMP",title:"Nama-Nama di Daftar Kelompok 3",subtitle:"Sebuah map lama, tiga nama, dan pelajaran bahwa daftar itu isinya orang",scenes:[
{bg:"sanggar",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di minggu-minggu awal Mikayla menjadi Ketua Kelompok 3, ada satu sore yang tidak masuk cerita besar mana pun. Tidak ada panggung, tidak ada musik yang menggetarkan dada. Hanya Kak Lia, sebuah map plastik yang sudah lecek, dan kalimat yang terdengar sepele."},
{who:"Kak Lia",text:"Ini daftar Kelompok 3. Mulai sekarang kamu yang pegang. Kehadiran, jadwal latihan, catatan kecil. Kontak orang tua tetap Kakak yang simpan, itu bukan tugasmu."},
{who:"Mikayla",text:"Mapnya... sudah berjuang banyak ya, Kak."},
{who:"Kak Lia",text:"Map itu lebih senior dari kamu. Hormati dia, lalu perbaiki isinya. Coretan di dalam itu sebagian tulisan Kakak waktu buru-buru."},
{who:"narasi",text:"Mikayla membuka map itu hati-hati. Di dalamnya ada lembar kehadiran dengan tanda centang berbagai ukuran, jadwal yang ditimpa jadwal lain, dan tiga nama yang ditulis dengan tinta yang berbeda-beda: Bila, Tia, Sekar."},
{who:"narasi",text:"Tiga nama saja. Tetapi Mikayla sudah tahu dari latihan-latihan pertama bahwa tiga orang bisa membuat ruangan seramai pasar atau sesepi perpustakaan, tergantung hari dan cuaca hati masing-masing."},
{who:"Kak Lia",text:"Daftar yang baik itu bukan yang paling rapi, Mikayla. Daftar yang baik itu yang menolongmu menjaga orang. Kamu akan mengerti maksud Kakak."},
{who:"narasi",text:"Ia mengangguk, padahal belum sepenuhnya mengerti. Baginya daftar selama ini adalah daftar tugas sekolah dan daftar barang di tas kostum. Barang tidak pernah berubah pikiran. Orang, ia mulai curiga, berubah setiap minggu."},
{choice:{prompt:"Map lecek itu resmi berpindah tangan. Apa yang Mikayla lakukan pertama kali?",options:[
{text:"Membacanya pelan-pelan dan menandai yang belum ia mengerti",arah:"sehat",effects:{fokus:4,pelatih:3,mental:2},flag:"y19_baca_map",response:[{who:"narasi",text:"Ia menemukan jadwal lama yang belum dicoret, satu nama yang ejaannya beda di dua lembar, dan catatan kecil Kak Lia di pojok: tanya badan dulu. Catatan terakhir itu ia lingkari."},{who:"Mikayla",text:"Oke. Map senior, kita kerja sama, ya."}]},
{text:"Berjanji membuat daftar paling rapi se-sanggar malam ini juga",arah:"paksa",effects:{stres:5,mental:-2,fokus:-2,motivasi:2},response:[{who:"narasi",text:"Kak Lia menatapnya dengan wajah yang sudah ia kenal. Wajah untuk janji yang terlalu besar bagi pekerjaan yang sebenarnya sederhana."},{who:"Kak Lia",text:"Rapi boleh. Paling rapi se-sanggar itu beban yang kamu karang sendiri."}]},
{text:"Memasukkannya ke tas dan berharap isinya mengurus diri sendiri",arah:"abaikan",effects:{pelatih:-3,fokus:-3,kelompok:-2},response:[{who:"narasi",text:"Map itu masuk tas di antara buku pelajaran dan selendang. Ia tidak berbunyi, tetapi Mikayla tahu map yang diabaikan biasanya menagih di saat paling ramai."},{who:"Mikayla",text:"Nanti saja. Latihan dulu yang penting."}]}]}}
]},
{bg:"sanggar-sepi",chars:[{id:"mikayla-smp",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Sesudah latihan, selagi ruangan mulai sepi, Mikayla duduk di bangku dekat cermin dan membuka map itu lagi. Kali ini ia membacanya seperti membaca koreografi: bagian per bagian, tanpa melompat ke akhir."},
{who:"narasi",text:"Bila: selalu hadir, centangnya rapi seperti pagar. Tia: hadir, tetapi jam datangnya ditulis Kak Lia dengan tanda tanya dua kali. Sekar: hadir terus, dan tidak ada catatan apa pun di sebelah namanya, seolah ia pandai tidak merepotkan kertas."},
{who:"Mikayla",text:"Bila rapi, Tia tanda tanya, Sekar kosong. Ini daftar atau teka-teki?"},
{who:"narasi",text:"Di lembar paling belakang ada jadwal latihan bulan lalu yang sudah tidak berlaku, dengan jam yang dicoret dan ditulis ulang dua kali. Mikayla membayangkan Kak Lia mengurus semua ini sendirian bertahun-tahun, di sela mengajar, menenangkan anak yang gugup, dan memastikan tidak ada yang pulang tanpa selendang. Map lecek itu tiba-tiba terasa seperti pekerjaan yang selama ini tidak kelihatan karena selalu beres."},
{who:"Mikayla",text:"Pantas Kak Lia bilang mapnya senior. Dia sudah kerja lama, cuma nggak pernah tepuk tangan."},
{who:"narasi",text:"Ia teringat latihan pertama sebagai ketua, ketika seorang anggota bertanya bagaimana kalau lupa gerakan di tengah. Waktu itu ia menjawab dengan kalimat Kak Lia. Sekarang map ini bertanya hal yang berbeda: apakah ia mengenal orang-orang yang ia pimpin, atau hanya mengenal gerakan mereka?"},
{who:"narasi",text:"Di Ancol dulu ia diminta melihat barisan belakang, dan tidak ada kejadian besar yang jadi terjadi. Map ini terasa seperti barisan belakang versi kertas: dijaga sebelum ada yang hilang.",jika:"y17_jaga_barisan"},
{who:"Mikayla",text:"Kalau aku cuma salin ulang, aku tetap nggak tahu apa-apa. Aku harus tanya orangnya."},
{who:"narasi",text:"Ia menulis tiga pertanyaan di kertas kosong. Bukan pertanyaan ujian, hanya hal-hal yang perlu ia tahu: hari apa yang paling susah, apa yang membuat latihan terasa enak, dan bagaimana cara mereka mau diingatkan kalau salah."},
{who:"narasi",text:"Pertanyaan terakhir itu ia tulis paling pelan. Ia tahu rasanya diingatkan dengan cara yang salah, dan ia tahu rasanya diingatkan Kak Lia dengan cara yang benar. Bedanya bisa bertahun-tahun."},
{choice:{prompt:"Tiga nama, tiga teka-teki kecil. Dari mana Mikayla mulai?",options:[
{text:"Bertanya langsung ke masing-masing, satu-satu, tanpa di depan semua orang",arah:"sehat",effects:{kelompok:4,fokus:3,mental:2},flag:"y19_tanya_orangnya",response:[{who:"narasi",text:"Rencana itu tidak cepat, tetapi benar. Daftar yang isinya orang memang harus ditanyakan kepada orangnya."},{who:"Mikayla",text:"Satu-satu. Kayak menghafal tarian. Nggak ada yang diborong."}]},
{text:"Mengisi sendiri semua kolom dari tebakannya selama latihan",arah:"paksa",effects:{kelompok:-3,stres:4,fokus:-2},response:[{who:"narasi",text:"Tebakannya terasa yakin di kertas dan goyah di kepala. Ia sadar ia sedang menulis orang lain seperti menulis jadwal: rapi, tetapi belum tentu benar."},{who:"Mikayla",text:"Ini aku yang ngarang, ya. Bukan mereka yang bilang."}]},
{text:"Menyalin map lama apa adanya, coretan dan tanda tanyanya sekalian",arah:"abaikan",effects:{kelompok:-2,fokus:-3,motivasi:-2},response:[{who:"narasi",text:"Salinannya bersih dan tidak menolong siapa-siapa. Tanda tanya di sebelah nama Tia ikut pindah, seperti tamu yang tidak diundang tetapi selalu datang."},{who:"Mikayla",text:"Rapi sih. Tapi aku tetap nggak tahu apa-apa."}]}]}}
]},
{bg:"sanggar",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"bila",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Latihan berikutnya, Bila datang paling awal seperti biasa, rambutnya sudah rapi dan buku catatannya sudah terbuka sebelum kipas dinyalakan. Mikayla menghampirinya dengan map di tangan, merasa sedikit seperti guru dan sedikit seperti murid."},
{who:"Mikayla",text:"Bila, aku lagi merapikan daftar Kelompok 3. Boleh tanya sedikit? Hari apa yang paling susah buat kamu latihan?"},
{who:"Bila",text:"Susah itu kalau jadwalnya berubah mendadak, Kak. Aku sudah tulis semua di buku. Kalau berubah, kepalaku ikut berantakan."},
{who:"narasi",text:"Bila memperlihatkan bukunya sebentar: hitungan, gambar posisi, tanggal latihan, semua dengan tulisan kecil yang rapi. Mikayla mengenal kerapian itu. Ia pernah mengira rapi adalah cara supaya tidak ada yang salah."},
{who:"Mikayla",text:"Kalau jadwal berubah, aku kabari paling awal yang aku bisa. Janji. Terus, kalau kamu salah gerakan, kamu maunya diingatkan bagaimana?"},
{who:"Bila",text:"Dikasih tahu hitungannya, Kak. Jangan cuma bilang salah. Kalau aku tahu di hitungan berapa, aku bisa perbaiki."},
{who:"narasi",text:"Mikayla menuliskannya di map dengan kata-kata Bila sendiri: kabari perubahan lebih awal, ingatkan pakai hitungan. Dua baris kecil, tetapi daftar itu langsung terasa lebih hidup daripada seluruh lembar centang."},
{who:"Bila",text:"Kak Mikayla nulisnya di daftar resmi? Catatanku masuk daftar resmi?"},
{who:"Mikayla",text:"Masuk. Daftar resmi kita memang isinya hal-hal kayak gini sekarang."},
{choice:{prompt:"Bila menatap map itu seperti melihat namanya dihormati. Apa yang Mikayla lakukan?",options:[
{text:"Menunjukkan barisnya dan memastikan tulisannya benar",arah:"sehat",effects:{kelompok:4,mental:2,mood:3},flag:"y19_baris_bila",response:[{who:"narasi",text:"Bila membaca dua baris itu dua kali, lalu mengangguk puas. Tidak ada yang berubah di ruangan itu, kecuali satu anak yang merasa didengar."},{who:"Bila",text:"Benar, Kak. Persis kayak yang aku bilang."}]},
{text:"Menambah banyak catatan lain tentang Bila dari pengamatannya sendiri",arah:"paksa",effects:{kelompok:-2,stres:3,fokus:-2},response:[{who:"narasi",text:"Kolom Bila jadi penuh dan Bila mulai gelisah melihat dirinya ditulis orang lain. Mikayla berhenti sebelum daftar itu berubah menjadi laporan."},{who:"Bila",text:"Kak, itu semua soal aku? Aku nggak bilang sebanyak itu."}]},
{text:"Menutup map cepat-cepat karena merasa sudah cukup",arah:"abaikan",effects:{kelompok:-2,mood:-2,fokus:-2},response:[{who:"narasi",text:"Bila kembali ke bukunya, dan momen kecil itu lewat begitu saja. Daftarnya bertambah dua baris, tetapi jembatannya tidak jadi dibangun."},{who:"Mikayla",text:"Oke, makasih ya. Kita latihan."}]}]}}
]},
{bg:"sanggar",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"tia",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Tia datang beberapa menit sesudahnya, tepat waktu menurut jam, terlambat menurut Bila, dan membawa cerita tentang kucing di depan sanggar yang membuat semua orang berhenti pemanasan sebentar."},
{who:"Tia",text:"Kucingnya duduk kayak pelatih, Kak. Aku nggak bisa lewat begitu saja. Nanti dia tersinggung."},
{who:"Mikayla",text:"Oke, kucing pelatih dimaafkan. Tia, aku lagi merapikan daftar. Hari apa yang paling susah buat kamu?"},
{who:"Tia",text:"Hari yang sekolahku pulangnya sore banget. Aku tetap datang, tapi kadang badanku sampai duluan, kepalaku nyusul belakangan."},
{who:"narasi",text:"Mikayla tertawa, lalu menuliskannya dengan bahasa yang lebih resmi sedikit: kadang datang lelah dari sekolah. Ia tahu persis rasanya. Tas SMP-nya sendiri sering terasa lebih berat daripada selendangnya."},
{who:"Mikayla",text:"Kalau kamu salah gerakan, maunya diingatkan bagaimana?"},
{who:"Tia",text:"Langsung saja, Kak, tapi jangan panjang-panjang. Kalau kepanjangan, aku lupa awalnya. Terus aku bosan kalau ngulang yang sama terus tanpa tahu kenapa."},
{who:"narasi",text:"Itu jawaban yang jujur dan sedikit menampar. Mikayla teringat dirinya yang dulu mengulang gerakan sampai cedera, mengira pengulangan tanpa alasan adalah disiplin. Tia, dengan caranya yang berisik, baru saja mengucapkan pelajaran yang mahal itu dengan murah."},
{who:"Mikayla",text:"Dicatat. Ingatkan singkat, dan kalau ngulang, aku jelaskan kenapanya."},
{choice:{prompt:"Tia sudah jujur soal lelah dan bosannya. Bagaimana Mikayla menanggapinya?",options:[
{text:"Berterima kasih dan berjanji pengulangan selalu punya alasan",arah:"sehat",effects:{kelompok:4,mental:3,motivasi:2},flag:"y19_baris_tia",response:[{who:"Tia",text:"Serius, Kak? Biasanya pelatih bilang ulang saja, jangan banyak tanya."},{who:"Mikayla",text:"Aku asisten pelatih yang pernah cedera gara-gara ngulang tanpa mikir. Kita ngulang pakai alasan."}]},
{text:"Mengingatkan bahwa penari harus tahan bosan, titik",arah:"konflik",effects:{kelompok:-4,mental:-2,stres:3},response:[{who:"narasi",text:"Wajah Tia meredup sedikit, dan ceritanya tentang kucing tidak dilanjutkan. Mikayla merasa baru saja memakai suara yang bukan suaranya."},{who:"Tia",text:"Iya, Kak. Maaf."}]},
{text:"Menulisnya tanpa benar-benar mendengarkan",arah:"abaikan",effects:{kelompok:-3,fokus:-3},response:[{who:"narasi",text:"Tulisannya ada, pemahamannya tidak. Tia melihat bedanya, anak-anak selalu melihat bedanya."},{who:"Tia",text:"Kak Mikayla dengar nggak sih tadi?"}]}]}}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"sekar",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sekar adalah yang terakhir, dan Mikayla sengaja menunggunya sesudah latihan selesai, ketika ruangan mulai sepi dan tidak ada penonton. Sekar duduk dekat dinding, mengikat ulang selendangnya dengan pelan, seperti orang yang tidak buru-buru pulang tetapi juga tidak mau ditanya di depan orang."},
{who:"Mikayla",text:"Sekar, boleh tanya sedikit soal daftar? Nggak lama. Kalau nggak mau jawab sekarang juga nggak apa-apa."},
{who:"Sekar",text:"Boleh, Kak. Sedikit saja."},
{who:"narasi",text:"Mikayla duduk di lantai, tidak berdiri di depannya. Ia belajar dari Ibu bahwa percakapan kadang lebih mudah kalau tingginya sama. Mapnya ia letakkan terbuka, supaya Sekar bisa melihat bahwa kolomnya masih kosong dan tidak ada yang disembunyikan."},
{who:"Mikayla",text:"Kalau kamu salah gerakan, kamu maunya diingatkan bagaimana?"},
{who:"Sekar",text:"Jangan di depan semua orang, Kak. Sesudahnya saja. Atau... Kak Mikayla berdiri di sebelahku, nanti aku lihat."},
{who:"narasi",text:"Jawaban itu kecil suaranya dan besar isinya. Mikayla menuliskannya persis seperti itu, lalu berhenti. Kolom Sekar tidak perlu penuh. Kolom itu hanya perlu benar."},
{who:"Sekar",text:"Kak, aku suka latihan di sini. Cuma aku memang nggak banyak ngomong. Nggak apa-apa, kan?"},
{who:"Mikayla",text:"Nggak apa-apa. Daftar kita nggak ada kolom jumlah ngomong."},
{choice:{prompt:"Sekar tersenyum kecil, yang pertama sore itu. Apa yang Mikayla lakukan?",options:[
{text:"Menutup map dan membiarkan percakapan selesai di tempat yang baik",arah:"sehat",effects:{kelompok:4,mental:3,mood:3},flag:"y19_baris_sekar",response:[{who:"narasi",text:"Ia tidak menambah pertanyaan. Kepercayaan anak pendiam dibangun dari tahu kapan berhenti, dan sore itu Mikayla berhenti tepat waktu."},{who:"Sekar",text:"Makasih, Kak. Sampai latihan berikutnya."}]},
{text:"Memanfaatkan momen itu untuk bertanya banyak hal sekaligus",arah:"paksa",effects:{kelompok:-3,stres:3,mental:-2},response:[{who:"narasi",text:"Sekar menjawab makin pendek setiap pertanyaan, seperti pintu yang ditutup pelan-pelan. Mikayla sadar terlambat bahwa ia baru saja mengulang kesalahan yang ingin ia hindari."},{who:"Sekar",text:"Aku pulang dulu ya, Kak."}]},
{text:"Berjanji akan membuat Sekar jadi berani bicara di depan semua orang",arah:"konflik",effects:{kelompok:-3,mental:-2,stres:2},response:[{who:"narasi",text:"Janji itu terdengar baik di kepalanya dan menakutkan di telinga Sekar. Mikayla melihat bahu anak itu naik sedikit."},{who:"Sekar",text:"Nggak usah, Kak. Aku begini saja."}]}]}}
]},
{bg:"kamar",chars:[{id:"mikayla-smp",pos:"tengah",expr:"tekad"}],lines:[
{who:"narasi",text:"Malam itu meja Mikayla punya pemandangan baru: buku pelajaran SMP di kiri, map Kelompok 3 di kanan, dan gelas air di tengah seperti wasit. Ia mengeluarkan kertas bersih dan mulai membuat daftar yang sesungguhnya."},
{who:"narasi",text:"Bukan daftar paling rapi se-sanggar. Daftar yang menolong menjaga orang, seperti kata Kak Lia. Nama, kehadiran, hari yang susah, cara diingatkan, dan satu kolom kosong berjudul hal baru, karena orang berubah dan daftar harus punya tempat untuk itu."},
{who:"Mikayla",text:"Bila pakai hitungan. Tia singkat dan pakai alasan. Sekar sesudahnya, jangan di depan orang. Oke. Ini baru daftar."},
{minigame:"jadwal",title:"Menyusun Daftar dan Jadwal Kelompok 3",difficulty:2},
{who:"narasi",text:"Jadwal latihannya ia tulis ulang dengan jam yang jelas, termasuk waktu pemanasan dan waktu minum yang tidak boleh dicuri. Ia teringat jadwalnya sendiri di dinding, dengan kotak istirahat yang digambar lebih dulu. Kelompok 3 berhak atas kotak yang sama."},
{who:"narasi",text:"Di pojok halaman, ia menyalin catatan kecil Kak Lia dari map lama: tanya badan dulu. Tulisan tangannya sendiri, sekarang. Pelajaran yang berpindah tangan memang harus ditulis ulang oleh tangan yang baru.",jika:"y19_baca_map"},
{who:"Mikayla",text:"Tanya badan dulu. Baru gerakan. Itu urutannya, jangan dibalik lagi."},
{who:"narasi",text:"Tugas sekolahnya masih menunggu di sebelah kiri meja, dan jam sudah berjalan lebih jauh daripada yang ia kira. Daftar itu belum sempurna. Ada garis yang miring dan satu kata yang dicoret. Ia menatapnya dan memutuskan miring sedikit tidak apa-apa."},
{choice:{prompt:"Daftar itu hampir selesai dan tugas sekolah menunggu. Apa yang Mikayla pilih malam ini?",options:[
{text:"Menyelesaikan daftar secukupnya, lalu mengerjakan tugas dan tidur tepat waktu",arah:"sehat",effects:{fokus:4,stamina:3,mental:3,stres:-2},flag:"y19_daftar_secukupnya",response:[{who:"narasi",text:"Garis yang miring dibiarkan miring. Ketua yang baik ternyata juga murid yang tidur, dan malam itu Mikayla menjadi dua-duanya."},{who:"Mikayla",text:"Cukup. Besok daftarnya dipakai, bukan dipamerkan."}]},
{text:"Mengulang daftar itu dari awal sampai tidak ada coretan",arah:"paksa",effects:{stamina:-5,tidur:-4,stres:5,fokus:-2},response:[{who:"narasi",text:"Versi ketiga memang bersih, tetapi matanya perih dan tugas sekolahnya belum disentuh. Daftar yang sempurna, ketuanya yang berantakan."},{who:"Mikayla",text:"Kenapa aku selalu begini sama kertas, ya."}]},
{text:"Meninggalkan daftar dan tugas dua-duanya",arah:"abaikan",effects:{fokus:-4,stres:3,motivasi:-2},response:[{who:"narasi",text:"Ia berbaring dengan dua pekerjaan yang menggantung di meja. Tidurnya tidak nyenyak, seperti semua tidur yang ditemani pekerjaan belum selesai."},{who:"Mikayla",text:"Besok. Semuanya besok. Besok itu sibuk banget."}]}]}}
]},
{bg:"dapur",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Pagi berikutnya, map itu ikut sarapan. Chevyta melihatnya di meja di antara piring dan botol minum, lalu mengangkat alis dengan cara Ibu yang sudah hafal anaknya."},
{who:"Chevyta",text:"Mapnya sarapan juga? Dia makan apa, centang?" },
{who:"Mikayla",text:"Ini daftar Kelompok 3, Bu. Aku yang pegang sekarang. Isinya bukan cuma hadir nggak hadir. Ada cara mereka mau diingatkan juga."},
{who:"Chevyta",text:"Coba Ibu dengar. Tanpa membuka rahasia orang, ya. Yang umum saja."},
{who:"narasi",text:"Mikayla bercerita seperlunya: ada yang butuh hitungan, ada yang butuh singkat, ada yang butuh tidak di depan orang. Ibu mendengarkan sambil menambahkan sayur ke piringnya, gerakan lama yang tidak pernah berubah."},
{who:"Chevyta",text:"Kamu sadar tidak, itu persis cara Ibu mengingatkan kamu? Kamu juga tidak bisa diingatkan panjang-panjang kalau lagi lelah."},
{who:"Mikayla",text:"...Iya juga. Aku Tia versi ketua, ya, Bu."},
{who:"Chevyta",text:"Kamu campuran semuanya. Makanya kamu bisa menjaga mereka. Makan yang benar, Ketua. Daftar tidak bisa memimpin latihan kalau ketuanya lapar."},
{who:"narasi",text:"Mikayla makan sungguhan, dan map itu ia geser dari meja makan ke tasnya. Ada urutan yang benar untuk pagi hari, dan sarapan selalu lebih dulu daripada tanggung jawab."},
{choice:{prompt:"Ibu baru saja menunjukkan cermin kecil kepada Mikayla. Apa yang ia lakukan dengan cermin itu?",options:[
{text:"Tertawa dan mengakui bahwa ia juga perlu diingatkan dengan cara yang benar",arah:"sehat",effects:{ibu:4,mental:3,mood:3},flag:"y19_cermin_ibu",response:[{who:"Mikayla",text:"Bu, tulis aku juga di daftar? Mikayla: ingatkan singkat, kasih makan dulu."},{who:"Chevyta",text:"Ibu sudah hafal di luar kepala. Tidak perlu map."}]},
{text:"Membela diri bahwa ketua berbeda dari anggota",arah:"konflik",effects:{ibu:-2,mental:-3,stres:3},response:[{who:"narasi",text:"Pembelaannya terdengar lemah bahkan di telinganya sendiri. Ibu hanya tersenyum dan menuang teh, cara paling lembut untuk memenangkan percakapan."},{who:"Chevyta",text:"Ketua juga manusia, Mikayla. Itu justru kabar baiknya."}]},
{text:"Mengalihkan pembicaraan ke jadwal sekolah",arah:"abaikan",effects:{ibu:-2,mental:-2,mood:-2},response:[{who:"narasi",text:"Cermin itu diletakkan lagi tanpa dipakai. Tetapi kalimat Ibu tetap ikut di tasnya, di sebelah map, menunggu diingat di saat yang tepat."},{who:"Mikayla",text:"Pokoknya daftarnya sudah jadi, Bu."}]}]}}
]},
{bg:"kelas-smp",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"guru",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di sekolah hari itu, Mikayla memperhatikan hal yang belum pernah ia perhatikan: guru juga memegang daftar. Daftar hadir, daftar tugas, daftar nama yang dibaca setiap pagi. Sebagian guru membaca nama seperti membaca barang. Sebagian lagi menatap anaknya dulu, baru memberi centang."},
{who:"narasi",text:"Guru pelajaran pertama termasuk yang kedua. Ia menyebut nama, menunggu jawaban, dan sesekali bertanya kabar dengan singkat. Kelas yang tadinya ribut pelan-pelan menjadi ruangan yang isinya orang, bukan nomor absen."},
{who:"Mikayla",text:"Ternyata daftar hadir juga bisa hangat, ya."},
{who:"narasi",text:"Ia menulis pengamatan itu di pojok buku tulisnya, kecil saja, supaya tidak mengganggu pelajaran. Di sanggar ia ketua yang memegang map. Di sini ia murid baru yang namanya dipanggil orang lain. Dua peran itu saling mengajari, kalau ia mau mendengarkan."},
{who:"narasi",text:"Tugas baru diumumkan sebelum pelajaran selesai, dengan tanggal yang jelas. Mikayla langsung menuliskannya di halaman tugasnya, bukan di ingatan. Ia sudah belajar dari map lecek Kak Lia bahwa ingatan yang buru-buru menghasilkan coretan."},
{who:"narasi",text:"Kolom hal baru di daftar Kelompok 3 teringat olehnya. Di sekolah pun ia hal baru: anak yang belum hafal semua koridor, yang masih belajar nama guru. Ia berharap guru-gurunya punya kolom itu juga untuknya.",jika:"y19_daftar_secukupnya"},
{who:"Mikayla",text:"Satu-satu. Sekolah satu-satu, sanggar satu-satu. Nggak ada yang diborong."},
{who:"narasi",text:"Bel berbunyi dan kelas bubar dengan keriuhan yang biasa. Mikayla membereskan bukunya, memeriksa map di tasnya masih ada, dan berjalan keluar dengan kepala yang penuh tetapi tersusun. Penuh yang tersusun ternyata rasanya beda."},
{choice:{prompt:"Tugas sekolah dan latihan sore sama-sama menunggu. Bagaimana Mikayla mengatur harinya?",options:[
{text:"Mencicil tugas di waktu kosong dan berangkat latihan tanpa berlari",arah:"sehat",effects:{fokus:4,stamina:2,stres:-3,mental:2},flag:"y19_cicil_tugas",response:[{who:"narasi",text:"Setengah tugas selesai sebelum sore, dan setengahnya lagi punya tempat yang jelas malam nanti. Tidak ada yang dicuri dari tidur."},{who:"Mikayla",text:"Daftar memang menolong. Kak Lia benar lagi."}]},
{text:"Mengisi semua waktu kosong dengan menghafal daftar Kelompok 3",arah:"paksa",effects:{stres:5,fokus:-3,stamina:-3},response:[{who:"narasi",text:"Ia hafal mapnya di luar kepala dan lupa tugasnya sama sekali. Ketua yang hebat, murid yang keteteran, dalam satu badan yang sama."},{who:"Mikayla",text:"Tugasnya... oh. Tugasnya belum."}]},
{text:"Membiarkan tugas itu menunggu sampai menumpuk",arah:"abaikan",effects:{fokus:-4,stres:4,mental:-2},response:[{who:"narasi",text:"Tugas itu masuk ke daftar yang tidak ia tulis: daftar hal yang akan menagih nanti. Ia tahu daftar itu yang paling berisik."},{who:"Mikayla",text:"Nanti malam. Mungkin. Semoga."}]}]}}
]},
{bg:"sanggar",chars:[{id:"mikayla-smp",pos:"kiri",expr:"tekad"},{id:"bila",pos:"tengah",expr:"netral"},{id:"tia",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sore itu daftar baru Kelompok 3 dipakai sungguhan untuk pertama kalinya. Mikayla tidak membacakannya seperti upacara. Ia hanya menatap ruangan, menyebut nama satu-satu, dan menatap anaknya dulu sebelum memberi centang, seperti guru pagi tadi."},
{who:"Mikayla",text:"Bila. Tia. Sekar. Lengkap. Sekarang pertanyaan resmi kita: badan bagaimana hari ini?"},
{who:"Tia",text:"Badanku sampai, kepalaku masih di jalan, Kak. Kayak yang aku bilang kemarin."},
{who:"Mikayla",text:"Dicatat di kepala, bukan cuma di map. Kita pemanasan pelan dulu. Yang kepalanya belum sampai, ditunggu."},
{minigame:"pemanasan",title:"Pemanasan Kelompok 3 dengan Daftar Baru",difficulty:1},
{who:"narasi",text:"Pemanasan berjalan tanpa ada yang dipaksa mengejar. Bila menghitung dalam hati, Tia mulai tertawa di tengah, dan Sekar di ujung barisan bergerak lebih lepas daripada biasanya. Mikayla melihat semuanya dan tidak mengomentari semuanya."},
{who:"narasi",text:"Ketika Bila ragu di satu peralihan, Mikayla menyebut hitungannya. Ketika Tia mulai bosan, ia menjelaskan kenapa bagian itu diulang sekali lagi. Daftar itu bekerja tanpa dibuka, karena isinya sudah pindah ke kepalanya.",jika:"y19_baris_bila"},
{who:"Bila",text:"Kak Mikayla ingat caraku. Aku nggak panik tadi."},
{who:"Mikayla",text:"Itu gunanya daftar, Bila. Bukan buat aku terlihat rapi. Buat kamu nggak panik."},
{choice:{prompt:"Latihan berjalan lebih tenang dari biasanya. Apa yang Mikayla lakukan di tengahnya?",options:[
{text:"Memberi waktu minum tepat seperti yang tertulis, tanpa dicuri",arah:"sehat",effects:{kelompok:4,stamina:3,hidrasi:4,mental:2},flag:"y19_minum_tepat",response:[{who:"narasi",text:"Tidak ada yang protes soal istirahat. Tia bahkan bilang ketua yang memberi minum tepat waktu adalah ketua yang bisa dipercaya soal hal lain juga."},{who:"Tia",text:"Ini baru daftar yang berguna, Kak."}]},
{text:"Menambah satu pengulangan lagi karena semuanya sedang bagus",arah:"paksa",effects:{fisik:-3,kelompok:-2,stamina:-4,stres:3},response:[{who:"narasi",text:"Pengulangan tambahan itu membuat yang bagus jadi lelah. Mikayla melihatnya terjadi dan mencatatnya di kepala sebagai pelajaran, bukan di map sebagai keberhasilan."},{who:"Mikayla",text:"Oke, itu tadi kebanyakan. Minum sekarang."}]},
{text:"Membiarkan latihan berjalan sendiri selagi ia mengurus map",arah:"abaikan",effects:{kelompok:-3,fokus:-3},response:[{who:"narasi",text:"Mapnya rapi, ruangannya kehilangan pemimpinnya sebentar. Ia menutup map itu dan kembali ke orang-orangnya."},{who:"Mikayla",text:"Daftarnya belakangan. Orangnya di sini."}]}]}}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"pelatih",pos:"tengah",expr:"senang"},{id:"sekar",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di akhir latihan, Kak Lia datang melihat sebentar dari pintu, seperti kebiasaannya. Ia tidak menyela. Ia hanya menunggu sampai anak-anak pamit satu-satu, lalu menunjuk map di tangan Mikayla dengan dagunya."},
{who:"Kak Lia",text:"Bagaimana map senior itu? Masih berjuang?"},
{who:"Mikayla",text:"Isinya sudah aku perbaiki, Kak. Ada kolom hal baru juga. Karena orang berubah, jadi daftarnya harus bisa berubah."},
{who:"Kak Lia",text:"Kakak tidak mengajarimu kolom itu."},
{who:"Mikayla",text:"Bila, Tia, sama Sekar yang ngajari. Tanpa sengaja."},
{who:"narasi",text:"Kak Lia tersenyum kecil, senyum yang jarang dan karena itu mahal. Sekar yang belum pulang berdiri tidak jauh, mendengar namanya disebut tanpa dijadikan contoh di depan orang, persis seperti yang ia minta."},
{who:"narasi",text:"Mikayla melihat Sekar mengangguk kecil kepadanya sebelum keluar. Anggukan itu tidak masuk kolom mana pun. Tidak semua hal penting harus ditulis. Sebagian cukup diingat oleh orang yang tepat.",jika:"y19_baris_sekar"},
{who:"Kak Lia",text:"Jaga daftar itu, Mikayla. Dan ingat, kamu juga orang di kelompok ini. Badanmu juga ditanya dulu."},
{who:"narasi",text:"Sore itu Mikayla pulang dengan map lecek yang isinya baru. Tiga nama, tiga cara diingatkan, satu kolom kosong untuk masa depan. Ia belum menjadi pelatih. Tetapi ia sudah menjadi ketua yang tahu bahwa memimpin dimulai dari mengenal, bukan dari menghitung."},
{choice:{prompt:"Map itu masuk tas di antara buku pelajaran dan selendang. Janji apa yang Mikayla bawa pulang?",options:[
{text:"Daftarnya akan terus diperbarui, karena orang-orangnya terus tumbuh",arah:"sehat",effects:{kelompok:4,pelatih:3,mental:3,motivasi:2},flag:"y19_daftar_hidup",response:[{who:"narasi",text:"Janji itu tidak besar dan tidak gagah. Janji itu hanya pekerjaan kecil yang diulang dengan benar, seperti pemanasan, seperti sarapan, seperti semua hal yang sungguhan menopang tarian."},{who:"Mikayla",text:"Sampai latihan berikutnya, Map Senior."}]},
{text:"Daftarnya tidak boleh ada coretan lagi selamanya",arah:"paksa",effects:{stres:5,mental:-3,fokus:-2},response:[{who:"narasi",text:"Bahkan mengucapkannya saja sudah melelahkan. Orang yang tumbuh pasti membuat coretan, dan coretan itu tanda daftarnya hidup."},{who:"Mikayla",text:"Oke, coretan boleh. Asal jujur."}]},
{text:"Daftarnya selesai dan tidak perlu dibuka lagi",arah:"abaikan",effects:{kelompok:-3,motivasi:-3,fokus:-2},response:[{who:"narasi",text:"Ia tahu itu tidak benar sejak kalimatnya selesai. Map senior di tasnya seperti tertawa pelan, dengan cara map lecek tertawa."},{who:"Mikayla",text:"Iya, iya. Minggu depan kita lihat lagi."}]}]}}
]}
]},
{id:"y20",insertAfterKey:"x13",fase:"Awal SMP",title:"Rak Ketiga dari Jendela",subtitle:"Perpustakaan sekolah, satu buku yang dicari dua orang, dan teman baru",scenes:[
{bg:"kelas-smp",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"guru",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Minggu kedua di SMP di Jakarta, seragam Mikayla sudah tidak sekaku hari pertama dan koridor-koridornya mulai punya nama di kepalanya. Yang belum ia hafal hanya satu ruangan yang sejak awal ia lewati dengan penasaran: perpustakaan."},
{who:"narasi",text:"Kesempatan itu datang dari tugas kelas. Setiap anak diminta memilih satu buku dari perpustakaan sekolah, membacanya sungguhan, dan menulis apa yang mereka temukan di dalamnya. Bukan ringkasan dari sampul belakang, kata guru mereka, dengan wajah yang tahu persis trik anak sekolah."},
{who:"Guru",text:"Pilih buku yang benar-benar membuat kalian penasaran. Perpustakaan itu bukan gudang tugas. Dia ruangan yang menunggu dikenal."},
{who:"Mikayla",text:"Ruangan yang menunggu dikenal. Kayak sanggar dulu."},
{who:"narasi",text:"Ia menuliskannya di halaman tugasnya, lengkap dengan tenggatnya, kebiasaan baru yang sudah menyelamatkannya beberapa kali minggu ini. Di sebelahnya, Dita menatap papan tulis seperti menatap menu yang terlalu panjang."},
{who:"narasi",text:"Halaman tugas itu kini punya warna dan urutan. Mikayla yang dulu mengandalkan ingatan sudah belajar bahwa kertas yang jujur lebih bisa dipercaya daripada kepala yang lelah.",jika:"buku_tugas"},
{who:"Dita",text:"Aku belum pernah masuk perpustakaan sini. Aku takut salah rak, terus bukunya jatuh semua kayak di film."},
{who:"Mikayla",text:"Kita masuk bareng. Kalau bukunya jatuh, kita jatuh bareng. Lebih adil."},
{who:"narasi",text:"Bel istirahat berbunyi dan kelas bubar ke segala arah: kantin, lapangan, koridor. Mikayla dan Dita berjalan ke arah yang paling sepi, membawa rasa penasaran yang tidak berisik tetapi jelas."},
{choice:{prompt:"Tugas membaca itu bisa dikerjakan banyak cara. Cara apa yang Mikayla pilih sejak awal?",options:[
{text:"Mencari buku yang sungguhan membuatnya penasaran",arah:"sehat",effects:{fokus:4,motivasi:3,mental:2},flag:"y20_buku_penasaran",response:[{who:"narasi",text:"Ia belum tahu bukunya apa, tetapi ia tahu rasanya: seperti mendengar musik dari ruangan sebelah dan ingin membuka pintunya."},{who:"Mikayla",text:"Yang tipis belum tentu gampang. Yang aku suka pasti selesai."}]},
{text:"Mencari buku paling tipis supaya tugasnya cepat beres",arah:"abaikan",effects:{fokus:-3,motivasi:-3,mood:-2},response:[{who:"narasi",text:"Rencana itu terdengar pintar dan terasa hambar. Dita menatapnya seperti tahu persis temannya sedang menawar dengan dirinya sendiri."},{who:"Dita",text:"Tipis tapi membosankan itu lebih lama dari tebal tapi seru, Kay."}]},
{text:"Berencana membaca tiga buku sekaligus supaya tulisannya paling hebat",arah:"paksa",effects:{stres:5,fokus:-2,stamina:-2,motivasi:1},response:[{who:"narasi",text:"Tiga buku, satu tugas, dan jadwal sanggar yang sudah penuh. Bahkan Dita yang baru mengenalnya seminggu sudah bisa melihat pola itu."},{who:"Dita",text:"Satu buku, Ketua. Satu. Aku dengar dari wajahmu sendiri."}]}]}}
]},
{bg:"sekolah-smp",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"anggota1",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Koridor menuju perpustakaan lebih sepi daripada koridor kantin. Suara langkah mereka terdengar jelas, dan papan-papan di dinding berganti dari pengumuman menjadi kutipan dan gambar karya kakak kelas."},
{who:"Dita",text:"Rasanya kayak jalan ke tempat rahasia. Padahal pintunya ada tulisannya besar-besar."},
{who:"Mikayla",text:"Tempat rahasia yang bagus memang begitu. Kelihatan, tapi nggak semua orang masuk."},
{who:"narasi",text:"Mikayla teringat hari pertama, ketika ia dan Dita pura-pura membaca papan pengumuman yang isinya jadwal piket bulan lalu. Baru seminggu lebih sedikit, tetapi mereka sudah berjalan seperti orang yang tahu sebagian jalan."},
{who:"narasi",text:"Dita adalah teman pertama yang ia dapat dengan bertanya berdua kepada kakak kelas. Keberanian yang dibagi dua ternyata memang lebih ringan, dan sejak itu mereka membagi banyak hal: antrean kantin, catatan tugas, dan sekarang perpustakaan.",jika:"teman_baru_dita"},
{who:"Dita",text:"Kay, kalau di dalam nanti aku nggak nemu buku apa-apa bagaimana?"},
{who:"Mikayla",text:"Kita tanya pustakawannya. Itu gunanya orang yang jaga ruangan. Di sanggar juga begitu, yang baru boleh tanya."},
{who:"Dita",text:"Kamu ngomong kayak ketua lagi."},
{who:"Mikayla",text:"Maaf. Itu kebiasaan baru. Kadang keluar sendiri."},
{who:"narasi",text:"Dita tertawa dan mendorong pintu perpustakaan pelan-pelan. Bau kertas, kayu, dan ruangan yang teduh menyambut mereka, berbeda dari bau kapur kelas dan bau gorengan kantin. Mikayla langsung menurunkan suaranya tanpa disuruh."},
{choice:{prompt:"Pintu perpustakaan terbuka dan ruangan itu sunyi dengan cara yang baru. Apa yang Mikayla lakukan?",options:[
{text:"Masuk pelan-pelan dan menyapa pustakawan lebih dulu",arah:"sehat",effects:{fokus:3,mental:2,mood:3},flag:"y20_sapa_pustakawan",response:[{who:"narasi",text:"Salam kecil itu membuat ruangan asing itu punya wajah. Pustakawan di meja depan mengangkat kepala dan tersenyum seperti orang yang memang menunggu anak baru."},{who:"Mikayla",text:"Permisi, Bu. Kami kelas tujuh. Baru pertama kali ke sini."}]},
{text:"Langsung masuk ke rak-rak tanpa bertanya apa-apa",arah:"abaikan",effects:{fokus:-3,stres:3,mood:-1},response:[{who:"narasi",text:"Rak-rak itu lebih banyak daripada dugaannya, dan tanpa petunjuk semuanya terlihat sama. Ia berputar dua kali sebelum mengaku butuh bantuan."},{who:"Dita",text:"Kita nyasar di ruangan yang isinya buku, Kay. Itu prestasi."}]},
{text:"Berbisik terlalu hati-hati sampai tidak ada yang mendengar",arah:"paksa",effects:{stres:3,mental:-2,fokus:-2},response:[{who:"narasi",text:"Ia takut melanggar aturan yang belum ia tahu, sampai suaranya hilang sama sekali. Dita menyenggol lengannya pelan."},{who:"Dita",text:"Perpustakaan itu pelan, bukan bisu. Ayo, tanya."}]}]}}
]},
{bg:"perpustakaan",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"pustakawan",pos:"tengah",expr:"senang"},{id:"anggota1",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pustakawan itu perempuan dengan kacamata yang talinya berwarna cerah dan cara bicara yang pelan tetapi jelas. Ia tidak menanyakan kenapa mereka baru datang sekarang. Ia hanya menggeser buku tamu dan menunjuk rak-rak di belakangnya."},
{who:"Pustakawan",text:"Selamat datang. Aturannya sederhana: suara pelan, buku dikembalikan ke tempatnya atau ke meja Ibu, dan tidak ada yang dimarahi karena bertanya."},
{who:"Dita",text:"Aturan terakhir itu favorit aku, Bu."},
{who:"Pustakawan",text:"Itu aturan yang paling sering dilupakan anak baru. Kalian cari buku apa?"},
{who:"narasi",text:"Mikayla membuka mulut, lalu sadar ia belum punya jawaban yang rapi. Ia tahu ia penari, ia tahu ia ketua, ia tahu ia murid baru. Buku seperti apa yang memuat semua itu, ia belum tahu."},
{who:"Mikayla",text:"Saya suka tari Betawi, Bu. Tapi saya juga lagi belajar jadi anak SMP. Ada buku yang... di tengah-tengah?"},
{who:"Pustakawan",text:"Ada rak budaya dan kesenian di dekat jendela. Rak ketiga. Mulai dari sana, lalu biarkan matamu jalan sendiri. Buku yang tepat biasanya tidak berteriak."},
{who:"narasi",text:"Dita diarahkan ke rak cerita, dengan pesan bahwa buku yang seru tidak harus yang paling tebal. Mereka berpisah di antara rak-rak seperti penjelajah yang janjian bertemu lagi di meja baca."},
{who:"Mikayla",text:"Rak ketiga dari jendela. Oke. Jangan berteriak, buku. Aku dengar yang pelan-pelan saja."},
{choice:{prompt:"Pustakawan sudah memberi arah, bukan jawaban jadi. Bagaimana Mikayla memakainya?",options:[
{text:"Berjalan ke rak ketiga dan membiarkan matanya memilih pelan-pelan",arah:"sehat",effects:{fokus:4,mental:2,mood:3},flag:"y20_rak_ketiga",response:[{who:"narasi",text:"Judul-judul itu lewat seperti wajah di koridor: sebagian asing, sebagian membuat langkahnya melambat. Ia tidak memaksa dirinya cepat menemukan."},{who:"Mikayla",text:"Pelan juga sampai. Di perpustakaan juga berlaku ternyata."}]},
{text:"Meminta pustakawan memilihkan buku yang paling bagus sekalian",arah:"abaikan",effects:{fokus:-2,motivasi:-3,mental:-1},response:[{who:"narasi",text:"Pustakawan itu tersenyum dan menggeleng dengan lembut. Ada pilihan yang tidak boleh diwakilkan, dan buku pertama di sekolah baru termasuk di antaranya."},{who:"Pustakawan",text:"Ibu bisa menunjukkan raknya. Bukunya kamu yang kenal sendiri."}]},
{text:"Mengambil buku pertama yang terlihat supaya tidak buang waktu",arah:"paksa",effects:{stres:3,fokus:-3,mood:-2},response:[{who:"narasi",text:"Buku itu berat, asing, dan tidak membuat dadanya bergerak sedikit pun. Ia mengembalikannya ke rak dengan perasaan baru saja hampir mengkhianati tugas yang sebenarnya ia sukai."},{who:"Mikayla",text:"Bukan kamu. Maaf ya, buku."}]}]}}
]},
{bg:"perpustakaan",chars:[{id:"mikayla-smp",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Rak ketiga dari jendela berbau kertas lama dan cahaya siang. Ada buku tentang musik daerah, pakaian tradisional, permainan anak, dan kota-kota yang belum pernah Mikayla datangi. Setiap punggung buku seperti pintu kecil yang sopan."},
{who:"narasi",text:"Ia membaca judul-judul itu dengan jari yang melayang, tidak menarik apa pun dulu. Di sanggar ia belajar menghafal per bagian. Di sini ia belajar bahwa memilih juga punya hitungannya sendiri."},
{minigame:"hafalan",title:"Mengenal Rak Ketiga dari Jendela",difficulty:1},
{who:"narasi",text:"Lalu matanya berhenti. Sebuah buku tentang kesenian Jakarta, sampulnya tidak berteriak, hanya gambar penari dengan selendang yang melengkung di udara. Jantung Mikayla mengenal lengkungan itu sebelum kepalanya selesai membaca judulnya."},
{who:"Mikayla",text:"Nah. Kamu yang pelan-pelan itu, ya."},
{who:"narasi",text:"Ia menarik buku itu hati-hati. Di dalamnya ada foto-foto panggung, alat musik, dan penari dari masa yang berbeda-beda. Tidak ada wajah yang ia kenal, tetapi semua selendang di buku itu melengkung dengan cara yang ia kenal."},
{who:"narasi",text:"Ia teringat Ancol, ketika angin masuk ke selendangnya dan ia merasa membawa rumah ke tempat asing. Buku ini ternyata menyimpan rumah yang sama, hanya dalam bentuk kertas dan tinta.",jika:"y17_kalimat_ancol"},
{who:"Mikayla",text:"Aku nari ini. Aku beneran nari yang di buku ini."},
{who:"narasi",text:"Kalimat itu ia ucapkan pelan sekali, untuk dirinya sendiri dan rak ketiga. Di kelas ia anak baru yang masih belajar nama guru. Di buku ini, dunianya sudah lama ada sebelum dia, dan ia adalah bagian kecil yang sah dari dunia itu."},
{choice:{prompt:"Buku itu ada di tangannya dan waktu istirahat berjalan. Apa yang Mikayla lakukan?",options:[
{text:"Membawanya ke meja baca dan membukanya dari awal, tanpa buru-buru",arah:"sehat",effects:{fokus:4,mental:3,mood:3,motivasi:2},flag:"y20_buku_selendang",response:[{who:"narasi",text:"Halaman pertamanya tidak langsung hebat, dan itu bagus. Buku yang baik, seperti tarian yang baik, punya pembuka yang harus dihormati."},{who:"Mikayla",text:"Dari awal. Kayak pemanasan."}]},
{text:"Melompat ke halaman foto yang paling seru dan melewatkan sisanya",arah:"abaikan",effects:{fokus:-3,motivasi:-2},response:[{who:"narasi",text:"Foto-fotonya memang seru, tetapi tanpa ceritanya foto itu hanya gambar. Ia kembali ke halaman awal juga akhirnya, sedikit malu pada dirinya sendiri."},{who:"Mikayla",text:"Oke, dari awal. Guru tadi sudah wanti-wanti."}]},
{text:"Berencana menyalin sebanyak mungkin untuk tugasnya malam ini",arah:"paksa",effects:{stres:5,fokus:-2,mental:-2},response:[{who:"narasi",text:"Buku yang tadinya hangat mendadak terasa seperti pekerjaan. Ia menutup buku catatannya sebentar dan membiarkan buku itu jadi buku dulu, bukan tugas."},{who:"Mikayla",text:"Baca dulu. Tugasnya belakangan."}]}]}}
]},
{bg:"perpustakaan",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"teman-smp",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Mikayla baru duduk di meja baca ketika seorang anak perempuan berhenti di dekat rak ketiga, menatap celah kosong tempat buku itu tadi berada. Rambutnya diikat rapi, dan wajahnya wajah orang yang baru saja kehilangan sesuatu yang sudah ia incar."},
{who:"Sinta",text:"Permisi. Buku kesenian Jakarta yang sampulnya penari itu... kamu yang ambil, ya?"},
{who:"Mikayla",text:"Iya. Baru saja. Kamu juga cari buku itu?"},
{who:"Sinta",text:"Dari kemarin aku lihat-lihat. Aku Sinta, kelas sebelah. Aku suka baca soal budaya, tapi aku nggak bisa nari sama sekali. Kakiku nggak kerja sama."},
{who:"narasi",text:"Mikayla menatap buku di tangannya, lalu menatap Sinta. Satu buku, dua orang yang penasaran. Di sanggar, selendang cadangan selalu bisa dipinjamkan. Di perpustakaan, ia belum tahu aturannya, tetapi ia tahu rasanya menginginkan sesuatu yang baru saja diambil orang."},
{who:"Mikayla",text:"Aku Mikayla. Aku nari tari Betawi, makanya aku ambil buku ini. Tapi kita bisa baca bareng di sini. Meja ini cukup buat dua orang dan satu buku."},
{who:"Sinta",text:"Serius? Kamu nggak keberatan? Biasanya orang pelit sama buku tugas."},
{who:"Mikayla",text:"Di sanggar aku diajarin selendang cadangan itu buat dipinjamkan. Buku mungkin sama."},
{who:"narasi",text:"Sinta duduk dengan hati-hati, seperti orang yang tidak mau mengganggu, lalu pelan-pelan ikut condong ke halaman yang sama. Dua anak baru, satu buku, dan perpustakaan yang sunyi dengan cara yang ramah."},
{choice:{prompt:"Satu buku dicari dua orang. Bagaimana Mikayla membaginya?",options:[
{text:"Membaca bergantian dan saling menunjukkan halaman yang menarik",arah:"sehat",effects:{kelompok:3,mental:3,mood:4,fokus:2},flag:"y20_baca_bareng_sinta",response:[{who:"narasi",text:"Sinta tahu hal-hal yang tidak Mikayla tahu dari membaca, dan Mikayla tahu hal-hal yang tidak ada di buku dari menari. Halaman yang sama jadi dua kali lebih kaya."},{who:"Sinta",text:"Jadi selendangnya beneran bisa kayak kena angin begitu? Kamu pernah?"}]},
{text:"Memegang buku itu sendiri dan membiarkan Sinta melihat dari jauh",arah:"konflik",effects:{kelompok:-3,mental:-2,mood:-2},response:[{who:"narasi",text:"Meja itu mendadak terasa sempit. Mikayla melihat dirinya dari luar dan tidak suka pemandangannya: ketua yang menjaga orang, pelit soal buku."},{who:"Mikayla",text:"Maaf. Sini, geser dekat. Bukunya di tengah."}]},
{text:"Menyerahkan buku itu seluruhnya dan pergi mencari yang lain",arah:"abaikan",effects:{motivasi:-3,mood:-3,mental:-2},response:[{who:"narasi",text:"Sinta menahan buku itu dengan bingung. Menyerah seluruhnya ternyata juga bukan berbagi, hanya pergi dengan sopan."},{who:"Sinta",text:"Eh, jangan. Kita baca bareng saja. Itu maksudku tadi."}]}]}}
]},
{bg:"perpustakaan",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"teman-smp",pos:"tengah",expr:"senang"},{id:"anggota1",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Dita datang tidak lama kemudian membawa buku cerita yang sampulnya ramai, lalu berhenti melihat meja baca yang sekarang berisi dua orang."},
{who:"Dita",text:"Aku tinggal sebentar, kamu sudah dapat teman baru. Perpustakaan ini cepat juga kerjanya."},
{who:"Mikayla",text:"Dita, ini Sinta dari kelas sebelah. Sinta, ini Dita. Dia yang ngajarin aku bahwa salah masuk dua ruangan itu namanya kemajuan."},
{who:"Sinta",text:"Aku pernah salah masuk ruang guru. Berarti aku juga maju."},
{who:"narasi",text:"Mereka tertawa dengan suara perpustakaan, tawa yang ditahan tetapi utuh. Pustakawan di meja depan melirik sekali, tidak menegur, hanya memastikan tawa itu tahu tempatnya."},
{minigame:"belajar",title:"Membaca dan Mencatat di Meja Perpustakaan",difficulty:1},
{who:"narasi",text:"Mereka membaca dengan cara masing-masing. Dita cepat dan sesekali menahan tawa, Sinta pelan dan mencatat kata-kata baru, Mikayla berhenti lama di foto-foto penari dan membayangkan hitungan di baliknya. Tiga cara membaca, satu meja."},
{who:"Sinta",text:"Kamu kalau nari deg-degan nggak, Kay? Di buku ini semua penarinya kelihatan tenang."},
{who:"Mikayla",text:"Deg-degan. Foto itu cuma satu detik. Sebelumnya ada ruang ganti, peniti hilang, dan napas panjang. Yang tenang itu hasil, bukan awal."},
{who:"narasi",text:"Sinta menuliskannya di buku catatannya, lalu berhenti dan menatap Mikayla, seperti baru sadar ia sedang mencatat temannya sendiri. Mikayla tertawa pelan dan membiarkannya. Di daftar Kelompok 3 pun orang ditulis supaya dijaga, bukan supaya dihakimi."},
{choice:{prompt:"Waktu istirahat hampir habis dan buku itu belum selesai dibaca. Apa rencana Mikayla?",options:[
{text:"Meminjamnya resmi dan janjian membaca lagi bersama Sinta",arah:"sehat",effects:{fokus:3,kelompok:3,mood:3,motivasi:2},flag:"y20_janji_rak_ketiga",response:[{who:"Sinta",text:"Besok istirahat di sini lagi? Aku bawa catatan yang kemarin."},{who:"Mikayla",text:"Besok di sini. Rak ketiga, meja yang sama."}]},
{text:"Membaca secepat mungkin sampai bel berbunyi",arah:"paksa",effects:{stres:4,fokus:-3,stamina:-2},response:[{who:"narasi",text:"Halaman-halaman itu lewat tanpa sempat tinggal. Ia menutup buku itu dengan kepala penuh dan hati kosong, lalu sadar ia baru saja memperlakukan buku seperti latihan yang dipaksa."},{who:"Dita",text:"Kay. Bukunya nggak akan kabur. Dia tinggal di sini."}]},
{text:"Mengembalikan buku itu dan berharap besok masih ada",arah:"abaikan",effects:{motivasi:-2,mood:-2,fokus:-2},response:[{who:"narasi",text:"Celah di rak ketiga itu menatapnya kembali. Sinta menunjuk meja pustakawan dengan dagunya, isyarat teman baru yang sudah berani mengingatkan."},{who:"Sinta",text:"Pinjam resmi saja. Itu gunanya kartu."}]}]}}
]},
{bg:"kantin",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"anggota1",pos:"tengah",expr:"senang"},{id:"teman-smp",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Istirahat berikutnya, kantin tetap panggung tanpa koreografi, tetapi Mikayla dan Dita sudah punya strategi. Kali ini strategi itu diperluas untuk tiga orang, karena Sinta ikut dan ternyata pandai menjaga meja."},
{who:"Dita",text:"Sinta jaga meja, aku antre gorengan, Kayla beli minum. Ini formasi paling rapi yang pernah aku buat."},
{who:"Sinta",text:"Aku yang nggak bisa nari akhirnya dapat posisi di formasi."},
{who:"Mikayla",text:"Semua orang punya posisi, Sin. Di sanggar juga begitu. Yang penting tahu giliran dan nggak tabrakan."},
{who:"narasi",text:"Mereka makan dengan bekal dan jajan secukupnya, bercerita soal kelas masing-masing. Sinta ternyata takut pelajaran olahraga, Dita takut matematika, dan Mikayla mengaku masih kadang takut koridor yang belum ia hafal. Ketakutan yang diceritakan di meja kantin selalu mengecil."},
{who:"Sinta",text:"Kamu ketua kelompok tari, tapi takut koridor? Itu lucu."},
{who:"Mikayla",text:"Ketua juga anak baru di tempat lain. Ibuku yang bilang. Orang bisa jadi beberapa hal sekaligus."},
{who:"narasi",text:"Kalimat Ibu itu keluar dari mulutnya dengan mudah sekarang. Dulu kalimat itu nasihat. Sekarang kalimat itu sudah jadi cara ia menjelaskan dirinya kepada teman baru, tanpa malu dan tanpa pamer."},
{who:"Dita",text:"Oke, formasi kantin kita resmi. Besok perpustakaan, lusa kantin. Jadwal yang seimbang."},
{choice:{prompt:"Meja kantin itu kini berisi tiga orang. Apa yang Mikayla rasakan tentang sekolah barunya?",options:[
{text:"Sekolah ini mulai punya tempat-tempat yang terasa miliknya",arah:"sehat",effects:{mental:4,mood:4,kelompok:2},flag:"y20_tempat_sendiri",response:[{who:"narasi",text:"Rak ketiga, meja kantin ini, bangku kelasnya yang tidak terlalu depan. Sekolah yang besar itu pelan-pelan dibagi menjadi tempat-tempat kecil yang ia kenal."},{who:"Mikayla",text:"Aku nggak hilang lagi di sini. Kemajuan besar."}]},
{text:"Ia harus jadi teman yang sempurna supaya tidak ditinggal",arah:"paksa",effects:{stres:5,mental:-3,mood:-2},response:[{who:"narasi",text:"Pikiran lama itu datang dengan baju baru. Ia melihat Dita dan Sinta tertawa soal gorengan dan sadar tidak ada yang sedang menilainya."},{who:"Mikayla",text:"Nggak ada ujian teman, Kayla. Makan saja."}]},
{text:"Teman sekolah dan teman sanggar harus dipisah rapat-rapat",arah:"abaikan",effects:{mental:-3,kelompok:-2,mood:-2},response:[{who:"narasi",text:"Padahal baru saja ia bercerita soal sanggar di meja ini dan tidak ada yang runtuh. Dua dunianya ternyata boleh saling kenal sedikit-sedikit."},{who:"Sinta",text:"Nanti ceritain lagi soal sanggarmu, ya. Aku penasaran."}]}]}}
]},
{bg:"perpustakaan",chars:[{id:"mikayla-smp",pos:"kiri",expr:"netral"},{id:"pustakawan",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sebelum pulang, Mikayla kembali ke perpustakaan untuk meminjam buku itu dengan resmi. Ruangan itu lebih sepi sore hari, cahaya jendelanya miring, dan pustakawan sedang merapikan buku-buku yang dikembalikan anak-anak ke mejanya."},
{who:"Pustakawan",text:"Jadi buku itu yang memilih kamu, atau kamu yang memilih dia?"},
{who:"Mikayla",text:"Kayaknya kami ketemu di tengah, Bu. Terus ada teman baru juga di tengah-tengah itu."},
{who:"Pustakawan",text:"Itu sering terjadi di rak ketiga. Jaga bukunya, kembalikan tepat waktu, dan kalau belum selesai, datang dan bilang. Buku juga suka dikabari."},
{who:"narasi",text:"Mikayla tersenyum mendengar kalimat terakhir itu. Mengabari lebih awal adalah pelajaran yang sama di mana-mana: ke Kak Lia soal jadwal, ke Ibu soal lelah, ke pustakawan soal buku. Hidup ternyata kurikulum yang berulang dengan guru yang berbeda."},
{who:"narasi",text:"Ia menulis tanggal kembali di halaman tugasnya, di sebelah tenggat tulisan membacanya. Buku itu masuk tas dengan hati-hati, tidak ditindih botol minum, seperti selendang yang dilipat benar.",jika:"y20_buku_selendang"},
{who:"Mikayla",text:"Bu, besok saya ke sini lagi sama teman. Boleh, kan, baca di meja yang sama?"},
{who:"Pustakawan",text:"Boleh. Meja itu tidak punya nama, tetapi anak-anak selalu memberi nama sendiri. Kalian sudah mulai."},
{who:"narasi",text:"Mikayla keluar dengan tas yang sedikit lebih berat dan kepala yang sedikit lebih ringan. Perpustakaan sekolahnya bukan lagi ruangan yang ia lewati dengan penasaran. Ruangan itu sudah punya rak, meja, dan janji."},
{choice:{prompt:"Buku pinjaman pertama ada di tasnya. Bagaimana Mikayla menjaganya?",options:[
{text:"Mencatat tanggal kembali dan menaruhnya di tempat yang aman",arah:"sehat",effects:{fokus:4,mental:2,stres:-2},flag:"y20_pinjam_resmi",response:[{who:"narasi",text:"Tanggal itu tertulis jelas, dan buku itu aman dari botol minum. Tanggung jawab kecil yang dipegang dengan benar terasa seperti latihan untuk tanggung jawab yang lebih besar."},{who:"Mikayla",text:"Tepat waktu. Kayak latihan, kayak tugas."}]},
{text:"Berjanji menyelesaikannya malam ini juga, apa pun yang terjadi",arah:"paksa",effects:{stres:5,tidur:-3,fokus:-2},response:[{who:"narasi",text:"Buku itu mendadak terasa seperti tenggat, bukan teman. Ia mengingatkan dirinya bahwa ia punya beberapa hari dan janji membaca bersama besok."},{who:"Mikayla",text:"Pelan. Bukunya juga nggak suka dipaksa."}]},
{text:"Tidak mencatat apa-apa dan mengandalkan ingatan",arah:"abaikan",effects:{fokus:-4,stres:3},response:[{who:"narasi",text:"Ingatannya yang lelah langsung protes. Ia membuka halaman tugasnya juga akhirnya, karena kertas yang jujur memang lebih bisa dipercaya."},{who:"Mikayla",text:"Tulis. Jangan sok hafal, Kayla."}]}]}}
]},
{bg:"dapur",chars:[{id:"mikayla-smp",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Malam itu di dapur, buku kesenian Jakarta itu ikut duduk di meja, jauh dari piring supaya aman. Chevyta membolak-balik halamannya dengan tangan yang bersih dan mata yang penasaran."},
{who:"Chevyta",text:"Selendang di foto ini melengkungnya kayak punyamu waktu di Ancol. Ibu ingat."},
{who:"Mikayla",text:"Bu, aku dapat teman baru gara-gara buku ini. Namanya Sinta, kelas sebelah. Dia suka baca budaya tapi nggak bisa nari. Kami baca bareng."},
{who:"Chevyta",text:"Teman dari perpustakaan. Itu teman yang biasanya awet. Dita bagaimana, tidak cemburu?"},
{who:"Mikayla",text:"Dita yang bikin formasi kantin buat bertiga. Dia ketua bagian gorengan."},
{who:"narasi",text:"Ibu tertawa dan mengembalikan buku itu ke tempatnya yang aman. Makan malam berjalan pelan, dengan cerita rak ketiga, pustakawan yang bilang buku juga suka dikabari, dan Sinta yang mencatat kalimat Mikayla soal foto penari."},
{who:"Chevyta",text:"Kamu sadar tidak, minggu lalu kamu masih takut tersesat di sekolah itu. Sekarang kamu punya rak, meja, dan dua teman."},
{who:"Mikayla",text:"Pelan juga sampai, Bu. Ternyata berlaku di sekolah juga."},
{who:"narasi",text:"Kalimat lama dari masa cedera itu kini terdengar ringan di dapur yang hangat. Dulu kalimat itu pegangan anak yang kesakitan. Sekarang kalimat itu cara anak SMP menjelaskan minggu keduanya."},
{choice:{prompt:"Ibu menunjuk seberapa jauh Mikayla sudah berjalan dalam seminggu. Apa jawabnya?",options:[
{text:"Mengakuinya dengan senang, tanpa mengecilkan dirinya",arah:"sehat",effects:{ibu:4,mental:4,mood:3},flag:"y20_pelan_sampai_sekolah",response:[{who:"Mikayla",text:"Iya, Bu. Aku memang sudah sampai sejauh ini. Kecil-kecil, tapi sampai."},{who:"Chevyta",text:"Itu kalimat yang Ibu tunggu dari dulu. Bukan sombong, bukan mengecil. Pas."}]},
{text:"Bilang itu belum apa-apa dibanding anak lain",arah:"abaikan",effects:{mental:-4,ibu:-2,mood:-3},response:[{who:"narasi",text:"Perbandingan lama itu mencoba duduk di meja makan. Ibu menggesernya pergi dengan menuang teh."},{who:"Chevyta",text:"Anak lain tidak ikut makan malam di sini. Yang Ibu lihat kamu."}]},
{text:"Berjanji minggu depan harus jauh lebih hebat lagi",arah:"paksa",effects:{stres:4,mental:-2,motivasi:1},response:[{who:"narasi",text:"Minggu depan yang belum datang sudah ditagih malam ini. Mikayla melihat wajah Ibu dan menurunkan tagihannya sendiri."},{who:"Mikayla",text:"Minggu depan ya minggu depan. Malam ini makan dulu."}]}]}}
]},
{bg:"kamar",chars:[{id:"mikayla-smp",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Di kamar, jadwal warna-warni di dinding menatap Mikayla seperti biasa: biru sekolah, merah sanggar, hijau istirahat yang digambar paling besar. Malam ini ia menambahkan satu kotak kecil baru dengan pensil, belum diwarnai: perpustakaan."},
{who:"Mikayla",text:"Kamu warna apa, ya. Perpustakaan itu sekolah, tapi rasanya kayak istirahat juga."},
{who:"narasi",text:"Ia membiarkannya belum diwarnai dulu. Ada hal-hal yang boleh belum punya kategori. Buku pinjaman itu ia baca beberapa halaman lagi sebelum tidur, tidak banyak, cukup untuk menepati janji kepada dirinya tanpa mencuri malam."},
{who:"narasi",text:"Besok ia akan bertemu Sinta lagi di meja yang sama, dan Dita akan datang dengan buku ceritanya. Janji kecil di rak ketiga itu terasa seperti janji-janji kecil lain yang menopang hidupnya: dengarkan dulu, pulang makan, kabari lebih awal.",jika:"y20_janji_rak_ketiga"},
{who:"narasi",text:"Tasnya sudah disiapkan untuk besok. Buku pelajaran, buku perpustakaan yang aman, botol minum yang akan diisi pagi nanti. Selendangnya tinggal di tas sanggar, menunggu gilirannya sendiri. Dua dunia, dua tas, satu anak yang mulai tahu letak semuanya."},
{who:"Mikayla",text:"Rak ketiga dari jendela. Meja yang sama. Aku ingat."},
{who:"narasi",text:"Ia mematikan lampu dan berbaring. Sekolah barunya masih besar, tugasnya masih banyak, dan Kelompok 3 masih menunggu dipimpin dengan benar. Tetapi malam ini dunia itu punya satu ruangan teduh lagi, dan di ruangan itu ada teman yang menunggunya besok."},
{who:"narasi",text:"Di balik lengkungan selendangnya, Mikayla mulai mengumpulkan tempat-tempat kecil yang membuatnya utuh: dapur Ibu, cermin sanggar, dan sekarang rak ketiga dari jendela. Tidak ada yang besar sendiri-sendiri. Bersama-sama, mereka cukup."},
{choice:{prompt:"Sebelum tidur, apa yang Mikayla tulis di pojok halaman tugasnya?",options:[
{text:"Perpustakaan: rak ketiga, Sinta, Dita, buku yang pelan-pelan",arah:"sehat",effects:{mental:3,fokus:3,mood:3,tidur:2},flag:"y20_catatan_rak",response:[{who:"narasi",text:"Catatan kecil itu bukan tugas dan bukan jadwal. Catatan itu bukti bahwa sekolah baru bisa dikenal satu ruangan pada satu waktu."},{who:"Mikayla",text:"Satu ruangan lagi kenal. Besok lanjut."}]},
{text:"Daftar semua hal yang belum ia hafal di sekolah",arah:"paksa",effects:{stres:5,tidur:-3,mental:-2},response:[{who:"narasi",text:"Daftar itu panjang dan tidak menolong tidurnya. Ia menutup buku itu dan memilih mengingat rak ketiga saja malam ini."},{who:"Mikayla",text:"Yang belum, besok. Yang sudah, malam ini."}]},
{text:"Tidak menulis apa-apa, hari ini biasa saja",arah:"abaikan",effects:{mental:-2,mood:-2,motivasi:-2},response:[{who:"narasi",text:"Ia tahu hari ini tidak biasa. Teman baru dan buku pertama tidak pernah biasa, seberapa pun pelan mereka datang."},{who:"Mikayla",text:"Oke, nggak biasa. Sedikit istimewa."}]}]}}
]}
]}
];
