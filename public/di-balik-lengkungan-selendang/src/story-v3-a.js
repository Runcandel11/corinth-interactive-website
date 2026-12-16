// V3 A — y01..y04 (kelas 4 SD). Chevyta adalah ibu; Kak Lia pelatih fiktif.
window.STORY_V3_A = [
{id:"y01",insertAfterKey:"1",fase:"Kelas 4 SD",title:"Jalan Pulang yang Berubah",subtitle:"Kelas 4 SD — sore sesudah tes Sirih Kuning",scenes:[
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Pintu sanggar menutup pelan di belakang mereka, tetapi bunyi gamelan masih tinggal di kepala Mikayla. Ia berdiri di teras dengan tas sekolah di punggung dan perasaan aneh bahwa kakinya baru saja dipakai oleh orang lain yang lebih berani."},
{who:"narasi",text:"Sore tadi ia datang hanya untuk melihat. Sekarang namanya tercatat di Kelompok 1, dan di tangannya ada jadwal latihan yang dilipat sangat hati-hati, seolah kertas itu bisa berubah pikiran kalau diremas."},
{who:"Chevyta",text:"Kayla, kita pulang sekarang atau kamu mau berdiri di sini sampai sanggarnya tutup?"},
{who:"Mikayla",text:"Sebentar, Bu. Kakiku masih gemetar. Tadi waktu tes kok bisa jalan, sekarang malah kayak lupa caranya."},
{who:"narasi",text:"Chevyta tidak tertawa. Ia menggeser tasnya ke bahu lain, lalu menunggu di samping Mikayla sambil melihat anak-anak lain keluar berdua-dua, sebagian masih mengulang hitungan dengan jari."},
{who:"Chevyta",text:"Itu biasanya baru terasa sesudah tegangnya selesai. Tarik napas dulu. Tidak ada yang mengejar kita."},
{who:"Mikayla",text:"Ibu tadi lihat tidak? Waktu aku telat setengah ketukan di awal? Aku kira Kak Lia bakal bilang sudah, pulang saja."},
{who:"Chevyta",text:"Ibu lihat kamu tetap lanjut. Itu yang Ibu ingat, bukan telatnya."},
{who:"narasi",text:"Di dalam, latihan kelompok berikutnya sudah dimulai. Bunyi hitungan Kak Lia terdengar samar lewat pintu, dan Mikayla sadar dunia sanggar terus berjalan bahkan sesudah hari terbesar dalam hidupnya selesai."},
{who:"Mikayla",text:"Bu, besok sanggarnya tetap ada kan? Tidak hilang karena aku sudah tes?"},
{who:"Chevyta",text:"Tetap ada. Dan namamu tetap di daftarnya. Itu bukan mimpi yang selesai waktu kamu bangun."},
{choice:{prompt:"Kaki Mikayla masih gemetar di teras sanggar. Ia memilih...",options:[
{text:"Duduk sebentar, minum, dan mengaku masih tegang",arah:"sehat",effects:{mental:3,ibu:3,hidrasi:4,stres:-4},flag:"y01_jujur_tegang",response:[{who:"narasi",text:"Mikayla duduk di undakan teras dan membuka botol minumnya. Airnya tinggal separuh dan sudah tidak dingin, tetapi tegukan pertama terasa seperti hadiah."},{who:"Mikayla",text:"Aku senang, Bu. Tapi aku juga takut. Dua-duanya boleh barengan, kan?"},{who:"Chevyta",text:"Boleh. Senang tidak harus mengusir takut dulu supaya dianggap sah."}]},
{text:"Langsung jalan cepat supaya terlihat seperti penari sungguhan",arah:"paksa",effects:{fisik:-3,stamina:-5,motivasi:3},flag:"y01_jalan_cepat",response:[{who:"narasi",text:"Mikayla melangkah lebar-lebar menuruni teras, lalu hampir tersandung tali sepatunya sendiri di anak tangga terakhir."},{who:"Chevyta",text:"Penari sungguhan juga mengikat sepatu, Kayla. Pelan-pelan saja, jalannya tidak akan kabur."},{who:"Mikayla",text:"Iya, iya. Tadi itu gerakan tambahan. Tidak usah dicatat."}]},
{text:"Menyembunyikan jadwal ke tas dan bilang semua ini biasa saja",arah:"abaikan",effects:{mental:-3,mood:-3,motivasi:2},response:[{who:"narasi",text:"Mikayla menyelipkan jadwal ke kantong depan tas dan mengangkat bahu terlalu tinggi. Biasa saja, katanya, padahal jantungnya belum setuju."},{who:"Chevyta",text:"Kalau biasa saja, kenapa kertasnya dilipat pakai penggaris segala tadi?"},{who:"Mikayla",text:"Biar rapi. Orang biasa juga boleh rapi, Bu."}]}
]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Jalan pulang sore itu sama seperti kemarin: warung yang sama, pohon yang sama, tukang parkir yang peluitnya selalu terdengar lebih semangat daripada kendaraannya. Tetapi Mikayla melihat semuanya seperti baru pulang dari tempat yang jauh."},
{who:"narasi",text:"Setiap beberapa langkah, tangannya bergerak sendiri. Sedikit memutar pergelangan, sedikit membuka jari, lalu cepat-cepat berhenti ketika ada orang lewat."},
{who:"Chevyta",text:"Itu tanganmu lagi latihan atau lagi mengusir nyamuk?"},
{who:"Mikayla",text:"Latihan diam-diam. Kalau aku berhenti total, nanti gerakannya hilang. Tadi aku hafal karena lihat terus, Bu. Besok kalau lupa bagaimana?"},
{who:"Chevyta",text:"Besok memang belum tentu ingat semua. Makanya ada latihan, bukan ada tes setiap hari."},
{who:"narasi",text:"Mikayla memikirkan itu sambil menghindari genangan kecil di trotoar. Selama ini ia mengira orang yang bisa menari memang sudah bisa sejak lahir, seperti orang yang suaranya bagus atau larinya cepat."},
{who:"Mikayla",text:"Jadi anak-anak tadi juga pernah lupa? Yang gerakannya rapi banget itu?"},
{who:"Chevyta",text:"Pasti pernah. Bedanya, mereka sudah lebih sering mengulang. Kamu baru mulai sore ini."},
{who:"narasi",text:"Seorang penjual balon lewat dengan dagangan warna-warni di atas kepala. Dulu Mikayla akan berhenti dan merajuk. Sore ini ia hanya melihat balon-balon itu bergoyang mengikuti angin, seperti selendang yang tidak punya penari."},
{who:"Chevyta",text:"Tidak minta balon? Biasanya kamu berhenti di sini."},
{who:"Mikayla",text:"Hari ini aku sudah dapat yang lebih besar, Bu. Balonnya kalah."},
{choice:{prompt:"Gerakan Sirih Kuning terus berputar di kepala Mikayla. Ia...",options:[
{text:"Mengulang hitungannya pelan sambil berjalan, tanpa memaksa badan",arah:"sehat",effects:{mental:3,motivasi:4,fokus:4},flag:"y01_hitung_pelan",response:[{who:"narasi",text:"Satu, dua, tiga, empat. Mikayla menyebut hitungan itu di dalam hati dan membayangkan cermin sanggar, bukan memaksa kakinya menari di trotoar."},{who:"Mikayla",text:"Bagian tengahnya aku masih ragu. Tapi awal sama akhirnya ingat."},{who:"Chevyta",text:"Bagus. Yang ragu nanti ditanyakan, bukan ditebak sampai pusing."}]},
{text:"Menari penuh di trotoar sampai hampir menabrak gerobak",arah:"paksa",effects:{fisik:-4,stamina:-4,mood:2},response:[{who:"narasi",text:"Mikayla membuka tangan lebar-lebar tepat ketika gerobak gorengan lewat. Chevyta menarik tali tasnya dengan cepat, dan abang gerobak hanya menggeleng sambil tersenyum."},{who:"Chevyta",text:"Trotoar bukan panggung, Kayla. Penontonnya gerobak, dan gerobak tidak bisa minggir secepat itu."},{who:"Mikayla",text:"Maaf. Gerakannya tadi minta keluar sendiri."}]},
{text:"Melarang dirinya mengingat apa pun supaya tidak kecewa",arah:"abaikan",effects:{mental:-4,motivasi:-2,stres:3},response:[{who:"narasi",text:"Mikayla menatap ujung sepatunya dan berusaha memikirkan PR saja. Usaha itu gagal sebelum sampai perempatan, karena bunyi kendang kembali lagi setiap ada motor lewat."},{who:"Mikayla",text:"Susah juga ya, Bu, pura-pura tidak ingat."},{who:"Chevyta",text:"Karena memang kamu peduli. Itu bukan masalah."}]}
]}}
]},
{bg:"halte",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di halte, bangku besi masih menyimpan panas siang. Seorang ibu mengipasi anak kecil dengan buku tulis, dua anak SMP membagi satu kantong kerupuk, dan papan rute berdiri miring seperti sudah lelah memberi petunjuk."},
{who:"narasi",text:"Mikayla duduk, lalu berdiri lagi. Duduk lagi. Jadwal latihan di tasnya terasa seperti benda penting yang harus sering diperiksa keberadaannya."},
{who:"Chevyta",text:"Kertasnya tidak akan jalan sendiri, Kayla."},
{who:"Mikayla",text:"Aku tahu. Aku cuma mau pastikan harinya tidak berubah. Tadi Kak Lia bilang Kelompok 1, kan? Bukan kelompok penonton?"},
{who:"Chevyta",text:"Kelompok 1. Pemula. Ibu dengar jelas, dan Ibu tidak sedang mengarang supaya kamu senang."},
{who:"narasi",text:"Anak kecil di sebelah mereka menatap Mikayla, lalu meniru gerakan tangannya yang tidak sengaja terangkat. Mikayla cepat-cepat menurunkan tangan, tetapi anak itu justru tertawa dan mengangkat kedua tangannya lebih tinggi."},
{who:"Mikayla",text:"Bu, dia niru aku. Padahal aku belum bisa apa-apa."},
{who:"Chevyta",text:"Kamu bisa satu hal sore ini: berani mencoba waktu diminta. Itu cukup untuk hari pertama."},
{who:"narasi",text:"Karena tadi Mikayla berani mengaku tegang, kata-kata Ibu tidak terasa seperti ceramah. Rasanya seperti lanjutan obrolan yang memang sedang mereka bangun berdua.",jika:"y01_jujur_tegang"},
{minigame:"perjalanan",title:"Menunggu Angkutan di Halte",difficulty:1},
{choice:{prompt:"Angkutan belum datang dan perut Mikayla mulai berbunyi. Ia...",options:[
{text:"Bilang jujur ia lapar dan bertanya rencana makan malam",arah:"sehat",effects:{ibu:3,mood:3,stres:-3},flag:"y01_bilang_lapar",response:[{who:"Mikayla",text:"Bu, aku lapar. Tadi tegang jadi tidak terasa, sekarang perutku yang protes."},{who:"Chevyta",text:"Di rumah ada nasi dan lauk. Kalau angkutannya lama, kita mampir beli minum dan camilan dulu."},{who:"narasi",text:"Rencana sederhana itu membuat menunggu terasa lebih ringan. Lapar yang diakui ternyata lebih mudah dihadapi daripada lapar yang disembunyikan."}]},
{text:"Menahan lapar karena merasa penari harus kuat",arah:"paksa",effects:{fisik:-4,kenyang:-5,mood:-3},response:[{who:"narasi",text:"Mikayla memeluk tasnya dan berusaha mengabaikan perutnya. Bunyi kedua lebih keras, sampai anak kecil di sebelah menoleh."},{who:"Chevyta",text:"Itu perutmu, kan? Kuat itu bukan berarti tidak makan, Kayla."},{who:"Mikayla",text:"Iya. Perutku tidak bisa diajak pura-pura."}]},
{text:"Mengeluh angkutannya lama dan menyalahkan semua orang",arah:"konflik",effects:{ibu:-4,mental:-3,stres:4},response:[{who:"Mikayla",text:"Lama banget sih. Coba tadi kita tidak usah berhenti di sanggar, pasti sudah sampai rumah."},{who:"Chevyta",text:"Tadi kamu yang tidak mau pulang cepat-cepat. Lapar boleh, menyalahkan orang lain jangan."},{who:"narasi",text:"Mikayla menunduk. Ia tahu Ibu benar, tetapi perut kosong membuat kata maaf terasa lebih berat dari tasnya."}]}
]}}
]},
{bg:"transportasi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Angkutan datang dengan rem yang berdecit dan pintu yang dibuka sopir sambil menyebut tujuan seperti mantra. Mikayla naik lebih dulu, memilih kursi dekat jendela, lalu menggeser tasnya supaya Ibu bisa duduk."},
{who:"narasi",text:"Di luar jendela, Jakarta sore bergerak patah-patah: lampu merah, penjual tisu, gedung yang kacanya memantulkan matahari terakhir, lalu deretan ruko yang mulai menyalakan lampu."},
{who:"Mikayla",text:"Bu, kalau nanti aku latihan terus, pulangnya selalu begini? Macet, lapar, kaki pegal?"},
{who:"Chevyta",text:"Kadang. Kadang lancar, kadang hujan, kadang kamu tertidur sebelum sampai. Yang penting kita atur makan dan istirahatnya."},
{who:"Mikayla",text:"Kedengarannya tidak seperti di bayanganku. Di bayanganku penari itu langsung cantik di panggung, tidak pakai macet."},
{who:"Chevyta",text:"Panggung itu sebentar. Latihan, perjalanan, dan PR-nya yang panjang. Kamu masih mau?"},
{who:"narasi",text:"Mikayla menatap bayangannya di kaca. Rambutnya lepas sedikit dari ikatan, wajahnya capek, dan tidak ada selendang di bahunya. Anehnya, bayangan itu tetap membuat ia tersenyum."},
{who:"Mikayla",text:"Mau. Tapi aku mau tahu dulu macetnya berapa lama, biar bisa bawa camilan."},
{who:"narasi",text:"Penumpang di sebelah mereka, seorang bapak dengan tas kerja, tertidur dengan kepala miring. Mikayla memperhatikan semua orang di angkutan itu punya capeknya masing-masing, dan capeknya sendiri terasa seperti capek yang paling membanggakan."},
{who:"Mikayla",text:"Bu, orang-orang ini tahu tidak ya, aku baru lolos tes tari?"},
{who:"Chevyta",text:"Tidak. Dan itu tidak mengurangi apa-apa. Yang tahu cukup kamu dan Ibu dulu."},
{choice:{prompt:"Di tengah macet, mata Mikayla mulai berat. Ia...",options:[
{text:"Bersandar dan beristirahat sebentar dengan aman di samping Ibu",arah:"sehat",effects:{fisik:3,stamina:5,stres:-4,ibu:2},flag:"y01_istirahat_jalan",response:[{who:"narasi",text:"Mikayla menyandarkan kepala ke bahu Ibu. Guncangan kendaraan berubah jadi ayunan pelan, dan hitungan tari di kepalanya berhenti menuntut diingat."},{who:"Chevyta",text:"Tidur sebentar saja. Nanti Ibu bangunkan sebelum turun."},{who:"narasi",text:"Ia tidak benar-benar tidur, hanya memejamkan mata. Itu pun cukup membuat bahunya turun dari dekat telinga."}]},
{text:"Memaksa menghafal semua gerakan dari ingatan sepanjang jalan",arah:"paksa",effects:{mental:-3,stres:5,fokus:-3,motivasi:3},response:[{who:"narasi",text:"Mikayla mengulang urutan gerakan berkali-kali sampai bagian tengahnya bercampur dengan bagian akhir. Semakin dipaksa, semakin kabur."},{who:"Chevyta",text:"Otak juga butuh istirahat, Kayla. Menghafal sambil pusing tidak membuat hafalannya lebih setia."},{who:"Mikayla",text:"Iya. Sekarang gerakannya malah muter-muter sendiri."}]},
{text:"Menatap jalan terus dan membayangkan semua yang bisa salah",arah:"abaikan",effects:{mental:-4,stres:4,mood:-3},response:[{who:"narasi",text:"Di kepala Mikayla, latihan pertama berubah jadi daftar bencana: salah barisan, lupa gerakan, ditertawakan, sepatu lepas. Tidak satu pun belum terjadi."},{who:"Chevyta",text:"Wajahmu seperti sedang menonton film seram. Padahal di luar cuma macet."},{who:"Mikayla",text:"Filmnya di kepalaku, Bu. Judulnya Anak Baru yang Lupa Semua."}]}
]}}
]},
{bg:"warung",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"penjual",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Mereka turun satu gang sebelum rumah dan mampir ke warung kecil yang lampunya paling terang di deretan itu. Rak kaca berisi roti, biskuit, dan susu kotak; di dekat kasir ada pisang yang kulitnya mulai berbintik manis."},
{who:"Penjual",text:"Sore, Bu. Kayla kok wajahnya seperti habis ikut lomba lari?"},
{who:"Mikayla",text:"Bukan lari. Aku tes tari. Mendadak. Terus lolos Kelompok 1."},
{who:"narasi",text:"Ia mengucapkannya lebih cepat daripada yang direncanakan, lalu langsung malu sendiri. Tetapi penjual warung hanya mengangguk bangga, seolah kabar anak tetangga memang layak diumumkan di antara rak mi instan."},
{who:"Penjual",text:"Wah, pantas lapar. Penari baru harus makan yang benar. Mau roti atau pisang?"},
{who:"Chevyta",text:"Pilih yang kamu mau, Kayla. Di rumah tetap makan malam, ini hanya pengganjal."},
{who:"narasi",text:"Mikayla menatap pilihan di rak. Sore itu bahkan memilih camilan terasa seperti keputusan orang yang punya jadwal latihan sungguhan."},
{choice:{prompt:"Di warung, Mikayla memilih pengganjal perut...",options:[
{text:"Pisang dan susu kotak, lalu makan pelan sambil duduk",arah:"sehat",effects:{kenyang:6,hidrasi:4,mood:4,fisik:2},flag:"y01_camilan_baik",response:[{who:"narasi",text:"Pisangnya manis dan lembut. Mikayla memakannya di bangku depan warung sambil mengayunkan kaki yang tadi gemetar, sekarang hanya pegal biasa."},{who:"Mikayla",text:"Enak. Perutku sudah tidak bunyi lagi. Dia mungkin lagi tepuk tangan."},{who:"Chevyta",text:"Bagus. Besok-besok kita bawa camilan dari rumah supaya tidak menunggu perut protes dulu."}]},
{text:"Permen banyak-banyak karena merasa pantas merayakan",arah:"abaikan",effects:{mood:3,kenyang:1,stamina:-2},response:[{who:"narasi",text:"Permen pertama menyenangkan, yang kedua biasa, yang ketiga membuat Mikayla sadar perutnya masih kosong dan mulutnya hanya manis."},{who:"Mikayla",text:"Bu, ternyata permen bukan makanan. Dia cuma... hiasan."},{who:"Chevyta",text:"Nah, itu pelajaran hari ini yang kedua. Ambil pisang satu, kita pulang."}]},
{text:"Menolak semua karena takut merepotkan Ibu",arah:"konflik",effects:{ibu:-2,mental:-3,kenyang:-4},response:[{who:"Mikayla",text:"Tidak usah, Bu. Aku bisa tahan. Ibu sudah capek nemenin aku."},{who:"Chevyta",text:"Menemani kamu bukan beban yang harus kamu bayar dengan lapar, Kayla. Pilih satu."},{who:"narasi",text:"Mikayla akhirnya mengambil roti kecil. Ia belum sepenuhnya percaya, tetapi kata-kata Ibu tinggal di kepalanya lebih lama daripada rasa sungkannya."}]}
]}}
]},
{bg:"kota-malam",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Gang menuju rumah sudah gelap di beberapa bagian, diterangi lampu teras dan cahaya televisi dari jendela tetangga. Bau bawang goreng melayang dari dapur seseorang, bercampur bau tanah yang baru disiram."},
{who:"Mikayla",text:"Bu, aku mau tanya yang jujur. Ibu senang tidak aku masuk sanggar? Atau Ibu cuma bilang senang karena aku senang?"},
{who:"narasi",text:"Chevyta tidak langsung menjawab. Ia memindahkan kantong belanja ke tangan lain, dan Mikayla menghargai jeda itu, karena jawaban yang dipikir dulu biasanya lebih bisa dipercaya."},
{who:"Chevyta",text:"Ibu senang lihat kamu berani. Ibu juga mikir jadwal, ongkos, capeknya, dan PR-mu. Dua-duanya ada. Orang tua memang begitu."},
{who:"Mikayla",text:"Kalau nanti ternyata aku tidak bisa? Kalau aku paling lambat di Kelompok 1?"},
{who:"Chevyta",text:"Kita lihat sama-sama. Lambat di awal bukan vonis. Yang Ibu minta cuma satu: kalau ada apa-apa, cerita. Jangan dipendam sampai meledak."},
{who:"narasi",text:"Mikayla mengangguk dalam gelap. Janji itu terdengar mudah sore ini, ketika semua masih baru dan Ibu berjalan tepat di sampingnya."},
{choice:{prompt:"Ibu meminta Mikayla selalu bercerita. Mikayla menjawab...",options:[
{text:"Berjanji akan cerita, termasuk kalau capek atau malu",arah:"sehat",effects:{ibu:5,mental:4},flag:"y01_janji_cerita",response:[{who:"Mikayla",text:"Iya, Bu. Kalau aku capek, aku bilang. Kalau malu juga. Tapi Ibu jangan langsung panik, ya."},{who:"Chevyta",text:"Sepakat. Ibu dengarkan dulu, baru kita pikirkan."},{who:"narasi",text:"Mereka tidak bersalaman seperti di film. Mikayla hanya berjalan sedikit lebih dekat, dan itu terasa seperti tanda tangan yang cukup."}]},
{text:"Berjanji akan selalu kuat supaya Ibu tidak khawatir",arah:"paksa",effects:{motivasi:4,mental:-3,stres:3},flag:"y01_janji_kuat",response:[{who:"Mikayla",text:"Aku akan kuat kok, Bu. Ibu tidak usah khawatir sama sekali."},{who:"Chevyta",text:"Ibu tidak minta kamu selalu kuat, Kayla. Ibu minta kamu jujur. Beda itu."},{who:"narasi",text:"Mikayla mengangguk, tetapi di dalam hati ia masih menyimpan janji versinya sendiri. Ia belum tahu janji seperti itu bisa jadi berat."}]},
{text:"Mengalihkan obrolan ke kucing di pagar",arah:"abaikan",effects:{mental:-2,mood:2},response:[{who:"Mikayla",text:"Bu, lihat, kucingnya duduk seperti satpam. Dia pasti hafal semua yang lewat."},{who:"Chevyta",text:"Ibu tahu kamu sedang mengalihkan. Tidak apa-apa malam ini, tapi obrolannya belum selesai."},{who:"narasi",text:"Kucing itu menatap mereka dengan tenang, seolah ikut menyimpan pertanyaan yang belum dijawab Mikayla."}]}
]}}
]},
{bg:"teras",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Teras rumah menyambut mereka dengan lampu kuning dan keset yang miring. Mikayla melepas sepatu, lalu menatap kakinya sendiri dengan rasa hormat baru. Kaki yang sama, pikirnya, tetapi sore ini kaki itu sudah pernah menari di depan pelatih."},
{who:"Chevyta",text:"Sepatunya dirapikan, bukan ditatap saja. Tas taruh di dalam, cuci tangan, ganti baju."},
{who:"Mikayla",text:"Iya, Bu. Tapi sebentar, aku mau ingat-ingat dulu rasanya. Kalau langsung mandi, nanti sore ini hilang tidak?"},
{who:"Chevyta",text:"Tidak hilang. Yang hilang cuma keringatnya, dan itu memang harus."},
{who:"narasi",text:"Mikayla tertawa kecil. Di dalam rumah, bau nasi dari penanak listrik membuat perutnya kembali sadar, dan suara kipas angin terdengar seperti tepuk tangan yang sangat pelan."},
{who:"narasi",text:"Ia meletakkan jadwal latihan di meja, bukan di tas. Kertas itu kini bagian dari rumah, sama seperti jadwal pelajaran dan daftar belanja Ibu."},
{choice:{prompt:"Sampai di rumah, Mikayla...",options:[
{text:"Mandi, ganti baju, lalu membantu menyiapkan meja makan",arah:"sehat",effects:{fisik:3,ibu:4,mood:4},flag:"y01_pulang_rapi",response:[{who:"narasi",text:"Air mandi membuat pegal di betisnya lebih jelas, tetapi juga lebih ringan. Sesudahnya Mikayla menyusun piring dengan hati-hati, dua piring, dua sendok, gelas air untuk mereka berdua."},{who:"Chevyta",text:"Terima kasih. Penari baru yang bisa menyiapkan meja, ini paket lengkap."},{who:"Mikayla",text:"Aku memang multitalenta, Bu. Baru ketahuan sore ini."}]},
{text:"Langsung berlatih lagi di teras sebelum mandi",arah:"paksa",effects:{fisik:-5,stamina:-6,motivasi:3},response:[{who:"narasi",text:"Mikayla mencoba mengulang gerakan di teras yang sempit. Tangannya hampir menyenggol pot tanaman, dan kakinya yang pegal menolak diajak kompromi."},{who:"Chevyta",text:"Sudah. Badanmu sudah bekerja hari ini. Mandi, makan, istirahat. Latihan ada harinya sendiri."},{who:"Mikayla",text:"Iya... potnya juga kelihatan takut."}]},
{text:"Rebahan di lantai dan menolak bergerak",arah:"abaikan",effects:{stamina:3,ibu:-3,mood:-2},response:[{who:"narasi",text:"Lantai yang dingin memang menggoda. Mikayla berbaring seperti bintang laut sampai Ibu berdiri di dekatnya dengan tangan di pinggang."},{who:"Chevyta",text:"Lima menit boleh. Sesudah itu mandi. Lantai bukan tempat tidur resmi."},{who:"Mikayla",text:"Lima menit yang lama ya, Bu."}]}
]}}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Makan malam itu sederhana dan hangat: nasi, ayam kecap, tumis kacang panjang, dan kerupuk yang bunyinya selalu menang dari obrolan. Mikayla makan dengan lahap yang membuat Chevyta menambah sayur ke piringnya tanpa bertanya."},
{who:"Mikayla",text:"Terus Kak Lia tepuk tangan, Bu. Bukan tepuk tangan meriah sih, cuma untuk menghentikan musik. Tapi tetap saja."},
{who:"Chevyta",text:"Ibu ada di sana, Kayla. Ibu lihat."},
{who:"Mikayla",text:"Iya, tapi kalau aku ceritakan lagi, rasanya lebih nyata. Tadi anak yang di sebelahku, Rani, dia senyum waktu aku selesai. Kayak bilang, tuh kan bisa."},
{who:"narasi",text:"Chevyta mendengarkan cerita yang sama untuk ketiga kalinya tanpa memotong. Ada cerita yang memang perlu diulang sampai pemiliknya percaya itu benar-benar terjadi."},
{who:"Chevyta",text:"Bagian mana yang paling kamu suka? Bukan yang paling bagus, yang paling kamu suka."},
{who:"narasi",text:"Mikayla berhenti mengunyah. Pertanyaan itu berbeda dari yang ia siapkan jawabannya sejak di halte."},
{choice:{prompt:"Bagian tes yang paling Mikayla sukai adalah...",options:[
{text:"Saat musik dan tangannya akhirnya bergerak bersamaan",arah:"sehat",effects:{motivasi:5,mental:4,mood:4},flag:"y01_suka_musik",response:[{who:"Mikayla",text:"Di tengah, Bu. Tiba-tiba tanganku tidak mikir lagi. Musiknya jalan, aku ikut. Rasanya kayak... diterima sama lagunya."},{who:"Chevyta",text:"Itu jawaban yang bagus. Ingat rasa itu kalau nanti latihannya terasa berat."},{who:"narasi",text:"Mikayla mengangguk sambil mengambil kerupuk lagi. Rasa itu ia simpan baik-baik, seperti jadwal di meja."}]},
{text:"Saat dinyatakan lolos, karena itu yang paling penting",arah:"paksa",effects:{motivasi:4,stres:3,mental:-2},response:[{who:"Mikayla",text:"Waktu dibilang lolos. Soalnya kalau tidak lolos, semua yang tadi percuma, kan?"},{who:"Chevyta",text:"Tidak percuma. Kamu tetap sudah berani mencoba. Tapi Ibu mengerti, lolos itu menyenangkan."},{who:"narasi",text:"Mikayla memikirkan itu sambil mengaduk nasi. Ia belum sepenuhnya setuju, tetapi kalimat Ibu tidak ia buang."}]},
{text:"Ia bilang tidak tahu dan buru-buru menghabiskan makan",arah:"abaikan",effects:{mental:-2,ibu:-2},response:[{who:"Mikayla",text:"Tidak tahu, Bu. Semua cepat banget. Aku cuma ingat jantungku bunyi."},{who:"Chevyta",text:"Tidak apa-apa. Nanti juga ingat sendiri. Makan yang tenang, tidak ada yang mengejar."},{who:"narasi",text:"Mikayla melambatkan kunyahannya. Di kepalanya, sebenarnya ia tahu jawabannya, hanya belum berani mengucapkannya."}]}
]}}
]},
{bg:"ruang-keluarga",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sesudah makan, jadwal latihan dibuka di meja ruang keluarga, berdampingan dengan jadwal pelajaran dan kalender dinding yang gambarnya sudah pudar. Tiga kertas itu tiba-tiba harus belajar hidup bersama."},
{who:"Chevyta",text:"Latihan sepulang sekolah, dua kali seminggu dulu. Artinya PR tidak bisa ditunda sampai malam terakhir. Dan tidur tetap jam seperti biasa."},
{who:"Mikayla",text:"Kalau ada ulangan? Kalau aku sakit? Kalau hujan deras banget?"},
{who:"Chevyta",text:"Kita atur satu-satu. Sanggar itu kegiatan, bukan raja yang tidak boleh dibantah. Sekolah dan kesehatan tetap jalan."},
{who:"narasi",text:"Mikayla menatap kotak-kotak hari di kalender. Selama ini minggunya hanya berisi sekolah, PR, dan akhir pekan. Sekarang ada warna baru di dua sore, dan warna itu membuat hari-hari lain ikut terasa berbeda."},
{who:"Mikayla",text:"Bu, aku boleh lingkari hari latihannya pakai spidol merah?"},
{who:"Chevyta",text:"Boleh. Tapi lingkari juga hari istirahatnya, biar kamu ingat itu juga penting."},
{minigame:"jadwal",title:"Menyusun Jadwal Baru di Kalender",difficulty:1},
{choice:{prompt:"Menyusun jadwal baru, Mikayla...",options:[
{text:"Menandai latihan, PR, dan waktu istirahat sama jelasnya",arah:"sehat",effects:{mental:4,fokus:5,ibu:3},flag:"y01_jadwal_seimbang",response:[{who:"narasi",text:"Spidol merah untuk latihan, biru untuk PR besar, hijau untuk sore bebas. Kalender itu berubah jadi peta kecil yang bisa dibaca siapa pun di rumah."},{who:"Mikayla",text:"Ternyata istirahat juga punya warna. Keren juga."},{who:"Chevyta",text:"Memang. Yang tidak dijadwalkan biasanya kalah duluan."}]},
{text:"Melingkari latihan besar-besar dan mengabaikan yang lain",arah:"paksa",effects:{motivasi:4,fokus:-3,stres:3},response:[{who:"narasi",text:"Lingkaran merah Mikayla begitu besar sampai menelan hari sebelahnya. Chevyta menahan spidol itu dengan lembut."},{who:"Chevyta",text:"Latihannya penting, tapi hari Selasa tidak perlu ditelan hari Senin, Kayla."},{who:"Mikayla",text:"Iya juga. Nanti PR-ku hilang dimakan lingkaran."}]},
{text:"Membiarkan Ibu menyusun semuanya sendiri",arah:"abaikan",effects:{mental:-3,fokus:-3},response:[{who:"narasi",text:"Mikayla menyandarkan dagu ke meja dan membiarkan Ibu menulis. Jadwal itu rapi, tetapi terasa seperti jadwal orang lain."},{who:"Chevyta",text:"Ini jadwalmu. Ibu bantu, tapi tanganmu juga harus ikut menulis."},{who:"narasi",text:"Dengan malas Mikayla mengambil spidol. Anehnya, sesudah menulis sendiri, jadwal itu terasa lebih miliknya."}]}
]}}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"senang"}],lines:[
{who:"narasi",text:"Di kamar, Mikayla membuka buku tulis cadangan yang sampulnya masih bersih. Ia belum punya buku koreksi, belum tahu istilah tumpuan atau arah pandangan, tetapi ia merasa sore ini perlu tempat tinggal selain ingatannya."},
{who:"narasi",text:"Di halaman pertama ia menulis tanggal, lalu kalimat yang hurufnya makin besar di tengah: HARI INI AKU TES TARI DAN LOLOS KELOMPOK 1."},
{who:"Mikayla",text:"Terus apa lagi ya. Kakiku gemetar. Ibu menunggu. Pisangnya enak. Itu penting semua tidak sih?"},
{who:"narasi",text:"Ia menulis semuanya, termasuk anak kecil di halte yang meniru tangannya dan kucing satpam di pagar. Suatu hari nanti, pikirnya, ia mungkin ingin ingat bahwa awalnya tidak megah, hanya sore biasa yang berubah arah."},
{who:"narasi",text:"Karena jadwalnya disusun seimbang, besok tidak terasa seperti jurang. Besok hanya sekolah, dan latihan pertama masih punya hari sendiri untuk ditunggu.",jika:"y01_jadwal_seimbang"},
{who:"narasi",text:"Janji untuk selalu bercerita ia tulis di pojok halaman dengan huruf kecil. Bukan karena ia yakin akan selalu bisa, tetapi karena ia ingin mencobanya.",jika:"y01_janji_cerita"},
{who:"narasi",text:"Dari luar kamar terdengar suara Ibu mematikan lampu dapur dan memeriksa pintu. Bunyi-bunyi rumah yang biasa, yang malam ini terdengar seperti penutup hari yang rapi."},
{choice:{prompt:"Sebelum tidur, Mikayla menutup harinya dengan...",options:[
{text:"Menyiapkan tas sekolah dan tidur pada jam biasa",arah:"sehat",effects:{tidur:6,fisik:3,mental:4},flag:"y01_tidur_teratur",response:[{who:"narasi",text:"Buku pelajaran masuk, kotak pensil masuk, jadwal latihan tetap di meja. Mikayla mematikan lampu dengan perasaan bahwa besok sudah disambut setengah jalan."},{who:"Mikayla",text:"Selamat malam, Kelompok 1. Jangan berubah pikiran ya."},{who:"narasi",text:"Ia tertidur lebih cepat daripada yang ia kira, dengan bunyi gamelan yang makin jauh dan makin lembut."}]},
{text:"Mengulang gerakan di depan cermin kamar sampai mengantuk berat",arah:"paksa",effects:{fisik:-4,tidur:-5,motivasi:3},response:[{who:"narasi",text:"Cermin kamar yang sempit hanya memantulkan separuh badannya. Mikayla mengulang dan mengulang sampai gerakannya justru makin tidak jelas."},{who:"Chevyta",text:"Kayla, lampunya masih menyala. Badanmu sudah bilang cukup dari tadi."},{who:"Mikayla",text:"Iya, Bu. Cerminnya juga sudah mengantuk."}]},
{text:"Bersembunyi di balik selimut dan mencemaskan latihan pertama",arah:"abaikan",effects:{mental:-4,stres:5,tidur:-3},response:[{who:"narasi",text:"Di bawah selimut, latihan pertama membesar jadi panggung raksasa. Mikayla tahu itu tidak masuk akal, tetapi cemas memang jarang mau diajak masuk akal."},{who:"Mikayla",text:"Besok saja mikirnya. Besok aku kan masih anak kelas empat juga."},{who:"narasi",text:"Kalimat itu akhirnya menenangkannya, walau tidurnya datang lebih lambat."}]}
]}},
{who:"narasi",text:"Jalan pulang sore itu tidak mengubah Jakarta. Macetnya tetap macet, gangnya tetap sama, kucing di pagar tetap merasa dirinya satpam. Yang berubah hanya anak yang berjalan di dalamnya, membawa jadwal latihan dan keberanian kecil yang belum ia kenal namanya."}
]}
]},
{id:"y02",insertAfterKey:"x01",fase:"Kelas 4 SD",title:"Dua Tas di Satu Hari",subtitle:"Kelas 4 SD — sekolah di hari latihan resmi pertama",scenes:[
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"tekad"}],lines:[
{who:"narasi",text:"Pagi latihan resmi pertama, Mikayla bangun dan langsung menatap dua tas di dekat pintu kamar. Tas sekolah yang gendut oleh buku, dan tas latihan yang masih kurus dan belum punya sejarah apa-apa."},
{who:"narasi",text:"Semalam ia sudah menyiapkan keduanya dengan upacara kecil. Pagi ini ia tetap membuka tas latihan sekali lagi, seperti orang memeriksa payung padahal langit cerah."},
{who:"Mikayla",text:"Baju latihan, handuk kecil, botol minum, ikat rambut cadangan. Semua ada. Kenapa rasanya kayak ada yang kurang?"},
{who:"narasi",text:"Yang kurang sebenarnya bukan barang. Yang kurang adalah kepastian bahwa sore nanti ia tidak akan berdiri di barisan yang salah, atau lupa semua yang ia hafal waktu tes."},
{who:"Chevyta",text:"Kayla, sarapan. Tasnya tidak akan lari kalau ditinggal makan."},
{who:"Mikayla",text:"Iya, Bu. Aku cuma cek terakhir. Terakhir yang ketiga."},
{who:"narasi",text:"Ia mengikat rambutnya di depan cermin. Wajah yang menatap balik adalah wajah anak kelas empat biasa, dengan mata yang kurang tidur sedikit karena terlalu semangat. Tidak ada tanda khusus penari di sana, dan anehnya itu menenangkan."},
{who:"narasi",text:"Di dinding, jadwal latihan yang ditempel miring sejak sore tes itu masih miring. Mikayla pernah berniat meluruskannya, lalu memutuskan kemiringan itu bagian dari sejarahnya."},
{who:"Mikayla",text:"Hari ini harinya. Kamu jangan miring-miring lagi ya, jadwal."},
{who:"narasi",text:"Jadwal itu tentu tidak menjawab. Tetapi Mikayla merasa sudah menyapa hari itu dengan benar sebelum benar-benar memasukinya."},
{choice:{prompt:"Dua tas menunggu di pintu. Mikayla memulai pagi dengan...",options:[
{text:"Mengecek sekali dengan daftar, lalu menutup tas dan sarapan",arah:"sehat",effects:{mental:4,fokus:5,stres:-4},flag:"y02_daftar_tas",response:[{who:"narasi",text:"Mikayla membaca daftar kecilnya keras-keras, mencentang dengan jari, lalu menutup ritsleting dengan bunyi tegas. Selesai. Tas itu resmi tidak boleh dibuka lagi sebelum sore."},{who:"Mikayla",text:"Berisik juga ya kepala kalau tidak ditulis. Sekarang yang mikir kertasnya saja."},{who:"narasi",text:"Ia turun ke dapur dengan langkah ringan, meninggalkan dua tas itu seperti dua janji yang sudah diurus."}]},
{text:"Membongkar dan menyusun ulang tas latihan berkali-kali",arah:"paksa",effects:{stres:5,fokus:-3,mental:-3},response:[{who:"narasi",text:"Handuk pindah ke bawah, lalu ke atas, lalu digulung, lalu dilipat. Setiap susunan terasa salah dengan cara yang berbeda."},{who:"Chevyta",text:"Kayla, handuknya tidak peduli dia di atas atau di bawah. Perutmu yang peduli sarapan."},{who:"Mikayla",text:"Iya... tapi kalau nanti aku butuh cepat-cepat? Ya sudah, aku makan dulu."}]},
{text:"Menyembunyikan tas latihan di balik pintu supaya tidak gugup",arah:"abaikan",effects:{mental:-3,stres:3},response:[{who:"narasi",text:"Tas itu disembunyikan, tetapi gugupnya tidak ikut masuk ke balik pintu. Mikayla tetap tahu persis di mana tas itu berada."},{who:"Mikayla",text:"Strategi yang buruk. Aku sendiri yang menyembunyikan, jadi aku tahu."},{who:"narasi",text:"Ia mengeluarkannya lagi dengan wajah pasrah. Sore nanti tetap akan datang, dilihat atau tidak."}]}
]}}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sarapan pagi itu nasi, telur mata sapi, dan sayur bening yang masih mengepul. Chevyta menyiapkan bekal dengan gerakan cepat orang yang sudah hafal dapurnya sendiri, sementara Mikayla mengunyah sambil menatap jam dinding."},
{who:"Chevyta",text:"Jamnya tidak akan jalan lebih cepat kalau ditatap, Kayla."},
{who:"Mikayla",text:"Aku bukan mau dia cepat, Bu. Aku mau dia... jelas. Sekolah dulu, baru sanggar. Jangan sampai ketukar di kepalaku."},
{who:"narasi",text:"Chevyta memasukkan kotak bekal ke tas sekolah, lalu botol minum kedua ke tas latihan. Dua tas, dua dunia, satu anak yang harus berpindah di antaranya tanpa meninggalkan kepalanya di salah satu tempat."},
{who:"Chevyta",text:"Nanti Ibu jemput di sekolah seperti biasa, kita makan dulu, baru ke sanggar. Kamu tidak perlu memikirkan sore waktu pelajaran matematika."},
{who:"Mikayla",text:"Kalau kepalaku tetap mikir sendiri bagaimana?"},
{who:"Chevyta",text:"Ya sudah, biar dia mikir sebentar, lalu kembali. Kepala memang begitu. Yang penting kamu tahu jalan pulangnya."},
{who:"narasi",text:"Mikayla menghabiskan sayur beningnya. Hangatnya turun pelan ke perut, dan gugup yang sejak bangun duduk di dadanya bergeser sedikit memberi ruang."},
{who:"narasi",text:"Chevyta mengikatkan rambut Mikayla sekali lagi karena ikatan pertamanya terlalu longgar. Tangan Ibu cepat dan hafal, dan Mikayla berpikir mungkin semua ibu punya latihan bertahun-tahun yang tidak pernah ditonton siapa pun."},
{who:"Mikayla",text:"Bu, Ibu dulu pernah gugup kayak aku tidak? Waktu kecil?"},
{who:"Chevyta",text:"Sering. Bedanya dulu Ibu tidak selalu berani bilang. Kamu lebih pintar dari Ibu soal itu."},
{choice:{prompt:"Sebelum berangkat, Ibu bertanya Mikayla butuh apa hari ini. Ia...",options:[
{text:"Meminta dijemput tepat waktu dan tidak ditanya-tanya dulu di jalan",arah:"sehat",effects:{ibu:4,mental:4,stres:-3},flag:"y02_minta_tenang",response:[{who:"Mikayla",text:"Jemput tepat waktu ya, Bu. Terus di jalan jangan tanya aku gugup atau tidak. Nanti aku malah ingat kalau gugup."},{who:"Chevyta",text:"Bisa. Kita ngobrol soal bekal saja. Atau soal kucing satpam."},{who:"narasi",text:"Permintaan kecil yang jelas ternyata lebih menenangkan daripada berharap Ibu bisa membaca pikiran."}]},
{text:"Bilang tidak butuh apa-apa, ia sudah besar",arah:"paksa",effects:{motivasi:3,mental:-3,ibu:-2},response:[{who:"Mikayla",text:"Tidak butuh apa-apa. Aku kan sudah kelas empat, sudah bisa sendiri."},{who:"Chevyta",text:"Kelas empat yang tetap Ibu jemput, ya. Besar itu bukan berarti sendirian."},{who:"narasi",text:"Mikayla mengangkat bahu, tetapi diam-diam lega Ibu tidak menuruti kata-katanya mentah-mentah."}]},
{text:"Menjawab tidak tahu sambil mengaduk nasi",arah:"abaikan",effects:{mental:-2,stres:2},response:[{who:"Mikayla",text:"Tidak tahu, Bu. Pokoknya hari ini panjang."},{who:"Chevyta",text:"Ya sudah. Kalau nanti tahu, bilang. Ibu di sini seharian, tidak pindah kota."},{who:"narasi",text:"Mikayla tersenyum kecil. Tidak tahu pun ternyata jawaban yang boleh diberikan di rumah ini."}]}
]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"teman-sd",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Jalan ke sekolah ramai seperti biasa: anak-anak berseragam, ibu-ibu mengantar, penjual bubur yang antreannya selalu lebih rapi daripada antrean di kantin. Mikayla berjalan dengan tas sekolah di punggung dan tas latihan dititipkan Ibu untuk sore nanti."},
{who:"narasi",text:"Di perempatan, teman sebangkunya muncul dari gang sebelah sambil berlari kecil, tali sepatunya lepas sebelah seperti biasa."},
{who:"Teman sebangku",text:"Kayla! Hari ini kan? Latihan pertamamu? Kamu bawa selendangnya tidak? Aku mau lihat."},
{who:"Mikayla",text:"Selendangnya di sanggar. Aku belum punya sendiri. Dan jangan teriak-teriak, nanti satu jalan tahu."},
{who:"Teman sebangku",text:"Satu jalan memang harus tahu. Temanku penari sekarang. Nanti kalau kamu tampil, aku duduk paling depan, ya."},
{who:"narasi",text:"Mikayla ingin bilang ia bahkan belum latihan sekali pun. Tetapi semangat temannya menular dengan cara yang hangat, seperti matahari pagi yang belum terlalu panas."},
{who:"Mikayla",text:"Aku baru Kelompok 1. Pemula. Mungkin sore ini aku cuma diajar berdiri."},
{who:"Teman sebangku",text:"Berdiri juga susah kalau disuruh rapi. Aku saja upacara selalu goyang."},
{choice:{prompt:"Temannya terlalu semangat soal sanggar. Mikayla...",options:[
{text:"Bercerita jujur ia gugup, bukan hanya keren",arah:"sehat",effects:{mental:4,kelompok:3,mood:4},flag:"y02_jujur_teman",response:[{who:"Mikayla",text:"Sebenarnya aku gugup banget. Takut salah barisan, takut lupa. Jangan bilang siapa-siapa ya."},{who:"Teman sebangku",text:"Rahasia aman. Lagian gugup itu biasa. Aku gugup tiap disuruh baca di depan kelas."},{who:"narasi",text:"Mereka berjalan berdampingan dengan rahasia kecil yang terasa lebih ringan karena dibagi dua."}]},
{text:"Berpura-pura sudah mahir dan membesar-besarkan cerita",arah:"paksa",effects:{motivasi:2,mental:-4,stres:4},response:[{who:"Mikayla",text:"Iya, kata Kak Lia aku cepat hafalnya. Mungkin sebentar lagi aku tampil di mana-mana."},{who:"narasi",text:"Kalimat itu terdengar hebat selama tiga detik, lalu berubah jadi beban. Sekarang ia harus membuktikan sesuatu yang belum tentu benar."},{who:"Teman sebangku",text:"Wah. Nanti ajari aku ya, yang susah sekalian."}]},
{text:"Menyuruh temannya diam dan berjalan lebih cepat",arah:"konflik",effects:{kelompok:-4,mental:-3,mood:-3},response:[{who:"Mikayla",text:"Sudah ah, jangan dibahas terus. Aku malas dengarnya."},{who:"narasi",text:"Temannya terdiam dan melambatkan langkah. Jalan ke sekolah yang biasanya ramai oleh obrolan mereka tiba-tiba terasa panjang."},{who:"Mikayla",text:"...Maaf. Aku gugup, bukan marah sama kamu."}]}
]}}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"guru",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pelajaran pertama matematika, dan papan tulis penuh angka yang tidak peduli Mikayla punya latihan sore nanti. Ia menyalin soal dengan rapi, lalu menyadari ia sudah menyalin soal yang sama dua kali."},
{who:"Guru",text:"Mikayla, kamu sudah sampai nomor berapa?"},
{who:"Mikayla",text:"Nomor tiga, Bu. Dua kali. Maksud saya, saya ulangi biar yakin."},
{who:"narasi",text:"Beberapa teman tertawa kecil, bukan jahat, hanya tawa kelas yang memang mudah menyala. Guru mereka menunggu sampai reda, lalu melanjutkan penjelasan tanpa mempermalukan siapa pun."},
{who:"narasi",text:"Mikayla menarik napas dan menatap soal itu seperti menatap cermin sanggar: satu bagian dulu, jangan semuanya sekaligus. Aneh, cara itu bekerja juga untuk pecahan."},
{who:"Guru",text:"Bagus, yang ini benar. Pelan-pelan memang lebih cepat daripada buru-buru dua kali."},
{who:"narasi",text:"Kalimat itu tinggal di kepala Mikayla lebih lama daripada rumusnya. Pelan-pelan lebih cepat. Mungkin sore nanti kalimat itu juga berguna."},
{minigame:"belajar",title:"Fokus di Pelajaran Matematika",difficulty:1},
{who:"narasi",text:"Di barisan depan, seorang teman mengangkat tangan dan menjawab dengan yakin. Mikayla memperhatikannya dan berpikir bahwa berani ternyata punya banyak bentuk: ada yang di depan kelas, ada yang di depan cermin sanggar."},
{who:"Guru",text:"Yang penting bukan siapa paling cepat angkat tangan. Yang penting siapa yang mau mencoba."},
{who:"narasi",text:"Mikayla menulis kalimat itu juga di pojok bukunya, di bawah mantra pelan-pelan. Bukunya mulai penuh bekal untuk sore."},
{choice:{prompt:"Pikirannya melayang ke sanggar di tengah pelajaran. Mikayla...",options:[
{text:"Menulis pengingat kecil di pojok buku, lalu kembali ke soal",arah:"sehat",effects:{fokus:6,mental:4},flag:"y02_pelan_lebih_cepat",response:[{who:"narasi",text:"Di pojok halaman ia menulis: sore nanti, pelan-pelan. Sesudah ditulis, pikiran itu berhenti mengetuk-ngetuk dan membiarkannya mengerjakan nomor empat."},{who:"Mikayla",text:"Ternyata kepala juga bisa dititipi catatan."},{who:"narasi",text:"Soal berikutnya selesai tanpa drama. Bukan karena ia tiba-tiba jenius, tetapi karena ia hanya mengerjakan satu hal pada satu waktu."}]},
{text:"Menggambar selendang di semua halaman dan ketinggalan penjelasan",arah:"abaikan",effects:{fokus:-5,mental:-2,mood:3},response:[{who:"narasi",text:"Selendang di bukunya makin indah, lengkap dengan lengkungan dan bintang-bintang. Penjelasan guru lewat begitu saja seperti angkutan yang tidak berhenti."},{who:"Guru",text:"Gambarnya bagus, Mikayla. Soalnya juga mau digambar jawabannya?"},{who:"Mikayla",text:"Iya, Bu. Maksud saya, saya kerjakan sekarang."}]},
{text:"Memaksa diri selesai paling cepat supaya bisa melamun bebas",arah:"paksa",effects:{stres:4,fokus:-3,motivasi:2},response:[{who:"narasi",text:"Mikayla mengerjakan soal seperti lomba lari dan salah di dua tempat yang sebenarnya ia bisa. Cepat ternyata tidak sama dengan selesai."},{who:"Mikayla",text:"Kok yang gampang malah salah sih."},{who:"narasi",text:"Ia menghapus pelan-pelan. Pelajaran pagi itu datang dari arah yang tidak ia duga."}]}
]}}
]},
{bg:"kantin",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"teman-sd",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Istirahat, kantin berbunyi seperti pasar kecil: sendok beradu, plastik es dibuka, dan semua anak merasa pesanannya paling mendesak. Mikayla membuka bekal dari Ibu di bangku dekat jendela."},
{who:"narasi",text:"Bekalnya nasi, ayam suwir, wortel, dan sepotong semangka yang dibungkus terpisah. Di tutup kotak ada catatan kecil tulisan Ibu: makan yang benar, sore masih panjang."},
{who:"Teman sebangku",text:"Ibumu nulis catatan? Ibuku cuma bilang jangan lupa kotaknya dibawa pulang."},
{who:"Mikayla",text:"Ibuku juga bilang itu. Catatannya bonus."},
{who:"narasi",text:"Mereka makan sambil bertukar lauk sepotong-sepotong, transaksi resmi anak SD yang tidak pernah dicatat di mana pun tetapi selalu adil menurut kedua pihak."},
{who:"Teman sebangku",text:"Nanti sore kamu latihan sampai jam berapa? PR bahasa Indonesia sudah kamu kerjakan?"},
{who:"Mikayla",text:"Belum. Nanti malam. Atau... sepulang sekolah sebelum berangkat? Aku belum mikir sejauh itu."},
{who:"narasi",text:"Pertanyaan sederhana itu membuka pintu kecil di kepala Mikayla. Dua tas ternyata bukan cuma soal barang, tetapi soal waktu yang harus dibagi tanpa ada yang menangis."},
{who:"narasi",text:"Anak-anak kelas lain bermain kejar-kejaran di halaman, dan suara mereka masuk lewat jendela kantin. Biasanya Mikayla sudah ikut berlari. Hari ini ia menjaga tenaganya seperti menjaga uang saku terakhir."},
{who:"Teman sebangku",text:"Kamu tidak main? Tumben. Penari harus hemat tenaga ya?"},
{who:"Mikayla",text:"Kata Ibu begitu. Soreku masih panjang, jadi istirahatnya beneran istirahat."},
{choice:{prompt:"PR belum dikerjakan dan sore ada latihan. Mikayla...",options:[
{text:"Merencanakan mengerjakan PR sepulang sekolah sebelum berangkat",arah:"sehat",effects:{fokus:5,mental:4,stres:-3},flag:"y02_rencana_pr",response:[{who:"Mikayla",text:"Sepulang sekolah aku kerjakan dulu yang bisa. Biar malamnya tinggal istirahat."},{who:"Teman sebangku",text:"Kamu kedengaran seperti orang dewasa. Menakutkan."},{who:"narasi",text:"Mikayla tertawa, tetapi rencana itu ia simpan sungguhan. Hari yang panjang terasa lebih bisa dipegang kalau dipotong kecil-kecil."}]},
{text:"Berjanji mengerjakan PR tengah malam sesudah latihan",arah:"paksa",effects:{tidur:-4,stres:4,motivasi:2},response:[{who:"Mikayla",text:"Malam juga bisa. Aku kuat begadang."},{who:"Teman sebangku",text:"Kamu jam delapan saja sudah menguap di kelas gambar."},{who:"narasi",text:"Mikayla tidak bisa membantah bukti itu. Rencananya terdengar berani, tetapi badannya jelas tidak ikut menandatangani."}]},
{text:"Berharap PR-nya lupa ditagih guru",arah:"abaikan",effects:{mental:-3,stres:3},response:[{who:"Mikayla",text:"Mungkin besok gurunya lupa. Mungkin."},{who:"Teman sebangku",text:"Guru kita tidak pernah lupa PR. Beliau cuma lupa di mana naruh spidol."},{who:"narasi",text:"Harapan itu runtuh dengan cepat dan jujur, seperti menara kerupuk di piring mereka."}]}
]}}
]},
{bg:"sekolah-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"teman-sd",pos:"tengah",expr:"netral"},{id:"guru",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sesudah istirahat ada piket kelas. Mikayla kebagian menyapu barisan belakang, pekerjaan yang selama ini ia lakukan sambil melamun. Hari ini sapu di tangannya terasa seperti properti tari yang salah alamat."},
{who:"Teman sebangku",text:"Kayla, nyapunya pakai hitungan tidak? Satu dua tiga, debu pindah."},
{who:"Mikayla",text:"Jangan diejek. Nanti debunya aku sapu ke sepatumu."},
{who:"narasi",text:"Mereka tertawa, lalu benar-benar menyelesaikan piket itu lebih cepat dari biasanya. Guru memeriksa kelas dan mengangguk, penghargaan kecil yang di dunia anak SD setara medali."},
{who:"Guru",text:"Terima kasih, piket hari ini rapi. Mikayla, Ibu dengar kamu mulai latihan tari? Bagus. Kegiatan di luar sekolah itu baik, asal sekolahnya tetap dijaga."},
{who:"Mikayla",text:"Iya, Bu. Baru mulai. Kelompok pemula."},
{who:"Guru",text:"Semua orang mulai dari pemula. Yang penting berani datang lagi sesudah hari pertama."},
{who:"narasi",text:"Datang lagi sesudah hari pertama. Mikayla belum menjalani hari pertamanya, tetapi kalimat itu ia simpan di tempat yang sama dengan pelan-pelan lebih cepat."},
{choice:{prompt:"Guru tahu soal sanggar. Mikayla menanggapi dengan...",options:[
{text:"Berterima kasih dan bertanya cara mengatur PR di hari latihan",arah:"sehat",effects:{mental:4,fokus:4,kelompok:2},flag:"y02_tanya_guru",response:[{who:"Mikayla",text:"Bu, kalau hari latihan, PR sebaiknya dikerjakan kapan? Saya takut keteteran."},{who:"Guru",text:"Sepulang sekolah, sebelum berangkat, walau tidak selesai semua. Yang penting dimulai. Dan kalau benar-benar kesulitan, bilang ke Ibu."},{who:"narasi",text:"Jawaban itu praktis dan tidak menakut-nakuti. Mikayla merasa dua dunianya mungkin memang bisa berkenalan."}]},
{text:"Berjanji nilainya akan selalu sempurna",arah:"paksa",effects:{stres:5,motivasi:3,mental:-3},response:[{who:"Mikayla",text:"Nilai saya akan tetap bagus semua, Bu. Tidak akan turun sedikit pun."},{who:"Guru",text:"Ibu tidak minta sempurna, Mikayla. Ibu minta kamu berusaha dan jujur kalau lelah."},{who:"narasi",text:"Mikayla mengangguk cepat. Janji sempurna itu sudah terlanjur keluar, dan ia merasakan beratnya sendiri."}]},
{text:"Menunduk dan berharap obrolannya cepat selesai",arah:"abaikan",effects:{mental:-2,mood:-2},response:[{who:"narasi",text:"Mikayla menatap sapu di tangannya seolah sapu itu bisa menjawab. Guru tidak memaksa, hanya tersenyum dan melanjutkan memeriksa kelas."},{who:"Teman sebangku",text:"Kamu kenapa? Ditanya guru saja seperti ditanya polisi."},{who:"Mikayla",text:"Aku tidak biasa jadi berita."}]}
]}}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"teman-sd",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pelajaran terakhir berjalan paling lambat, seperti semua pelajaran terakhir di dunia. Kipas kelas berputar, jam dinding bergerak dengan enggan, dan Mikayla sudah mengemas tasnya dalam hati tiga kali."},
{who:"Teman sebangku",text:"Kamu lihat jam terus. Nanti jamnya malu."},
{who:"Mikayla",text:"Aku cuma memastikan dia masih jalan. Dari tadi rasanya jam dua terus."},
{who:"narasi",text:"Di papan, guru menulis PR untuk besok. Mikayla menyalinnya dengan huruf paling rapi yang ia punya, karena ia tahu malam ini kepalanya mungkin terlalu penuh untuk mengingat."},
{who:"narasi",text:"Karena tadi ia sudah merencanakan PR sepulang sekolah, tulisan di papan itu tidak terasa seperti ancaman. Hanya daftar yang punya waktu sendiri.",jika:"y02_rencana_pr"},
{who:"Teman sebangku",text:"Besok cerita ya. Latihan pertamanya bagaimana. Yang jujur, jangan yang keren saja."},
{who:"Mikayla",text:"Iya. Kalau aku jatuh, aku cerita jatuhnya juga."},
{who:"narasi",text:"Bel pulang akhirnya berbunyi, dan kelas meledak jadi suara kursi, ritsleting, dan janji-janji kecil untuk besok. Mikayla berdiri dengan jantung yang kembali berdegup lebih cepat."},
{who:"narasi",text:"Guru menutup pelajaran dengan doa dan pengingat piket besok. Mikayla mendengarkan dengan badan yang sudah setengah berdiri, seperti pelari yang menunggu aba-aba tetapi berusaha sopan."},
{who:"Teman sebangku",text:"Sukses ya, Kayla. Jangan lupa, besok cerita yang jujur."},
{who:"Mikayla",text:"Iya. Kalau aku cuma diajar berdiri, aku cerita berdirinya sedetail-detailnya."},
{choice:{prompt:"Bel pulang berbunyi. Mikayla...",options:[
{text:"Mengecek meja dan tas sekali, lalu keluar dengan tenang",arah:"sehat",effects:{fokus:4,mental:3,stres:-3},flag:"y02_pulang_rapi",response:[{who:"narasi",text:"Kotak bekal ada, botol minum ada, buku PR ada. Mikayla mendorong kursinya masuk dan berjalan keluar tanpa berlari, walau kakinya ingin."},{who:"Mikayla",text:"Pelan-pelan lebih cepat. Pelan-pelan lebih cepat."},{who:"narasi",text:"Mantra itu bekerja sampai gerbang sekolah, tempat Ibu sudah menunggu dengan tas latihan di tangan."}]},
{text:"Berlari keluar paling dulu dan meninggalkan kotak bekal",arah:"paksa",effects:{stamina:-4,stres:4},response:[{who:"narasi",text:"Mikayla sampai di gerbang paling cepat, lalu sadar kotak bekalnya masih di laci. Ia harus kembali melawan arus anak-anak yang pulang."},{who:"Chevyta",text:"Cepat dua kali, ya? Tadi pagi ada yang bilang pelan-pelan lebih cepat."},{who:"Mikayla",text:"Itu kata guruku. Aku belum lulus pelajarannya."}]},
{text:"Berlama-lama di kelas karena takut sore benar-benar datang",arah:"abaikan",effects:{mental:-3,stres:3},response:[{who:"narasi",text:"Mikayla menyusun bukunya sangat pelan, seolah waktu bisa ditahan dengan kerapian. Temannya menunggu di pintu dengan sabar yang tidak biasa."},{who:"Teman sebangku",text:"Kayla, sanggarnya tidak akan hilang kalau kamu lambat. Ibumu yang menunggu."},{who:"Mikayla",text:"Iya, iya. Aku datang."}]}
]}}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di rumah, waktu antara sekolah dan sanggar ternyata sempit seperti celah pintu. Ganti baju, makan, PR, berangkat. Mikayla menatap jam dan untuk pertama kalinya mengerti kenapa orang dewasa selalu membicarakan waktu seperti benda yang bisa habis."},
{who:"Chevyta",text:"Makan dulu. PR-nya kerjakan yang paling jelas dulu, jangan yang paling susah."},
{who:"Mikayla",text:"Bu, ternyata jadi anak sanggar itu banyak hitungannya. Bukan cuma hitungan tari."},
{who:"narasi",text:"Ia makan nasi dan telur dadar sambil membuka buku PR di sebelah piring, lalu menutupnya lagi karena Ibu menatap. Makan ya makan, kata tatapan itu."},
{who:"Chevyta",text:"Kamu tidak harus menyelesaikan hidupmu sore ini, Kayla. Cukup satu-satu."},
{who:"narasi",text:"PR bahasa Indonesia ternyata hanya menulis lima kalimat tentang kegiatan favorit. Mikayla menatap halaman kosong itu dan hampir tertawa. Kegiatan favoritnya baru berumur beberapa hari dan sudah mengubah seluruh jadwalnya."},
{minigame:"jadwal",title:"Sela Waktu antara Sekolah dan Sanggar",difficulty:1},
{choice:{prompt:"Lima kalimat tentang kegiatan favorit. Mikayla menulis...",options:[
{text:"Jujur soal tes mendadak dan rasa gugupnya",arah:"sehat",effects:{mental:5,fokus:4,mood:4},flag:"y02_pr_jujur",response:[{who:"narasi",text:"Ia menulis tentang pintu sanggar, tes yang mendadak, dan kaki yang gemetar. Lima kalimat selesai sebelum ia sempat merasa itu tugas."},{who:"Mikayla",text:"Bu, PR-ku tentang sanggar. Boleh kan? Itu memang kegiatan favoritku sekarang."},{who:"Chevyta",text:"Boleh. Yang jujur biasanya paling enak dibaca."}]},
{text:"Karangan hebat tentang penari yang sudah tampil di mana-mana",arah:"paksa",effects:{mental:-4,stres:3},response:[{who:"narasi",text:"Kalimat pertamanya megah, kalimat kedua mulai berbohong, kalimat ketiga membuatnya tidak nyaman sendiri. Mikayla menghapus semuanya pelan-pelan."},{who:"Mikayla",text:"Tidak enak ya, nulis yang tidak terjadi."},{who:"narasi",text:"Ia mulai lagi dari pintu sanggar yang sebenarnya. Lebih kecil, tetapi miliknya."}]},
{text:"Tentang menonton televisi supaya aman",arah:"abaikan",effects:{mental:-2,mood:-2},response:[{who:"narasi",text:"Lima kalimat tentang televisi selesai dengan cepat dan membosankan. Mikayla menatapnya dan merasa seperti menyembunyikan sesuatu yang penting di laci."},{who:"Chevyta",text:"Sudah? Cepat sekali. Wajahmu tidak seperti orang yang selesai."},{who:"Mikayla",text:"Selesai sih. Tapi biasa banget."}]}
]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Perjalanan ke sanggar sore itu terasa berbeda dari sore tes. Kali ini Mikayla tahu tujuannya, membawa tasnya sendiri, dan tidak bisa lagi pura-pura hanya lewat."},
{who:"Mikayla",text:"Bu, kalau nanti anak-anak Kelompok 1 sudah saling kenal semua, aku yang paling baru bagaimana?"},
{who:"Chevyta",text:"Ya kamu kenalan. Semua pertemanan mulai dari ada yang paling baru."},
{who:"Mikayla",text:"Kalau aku salah gerakan terus Kak Lia marah?"},
{who:"Chevyta",text:"Kak Lia yang kamu temui waktu tes kedengarannya tegas, bukan galak. Koreksi itu bukan marah, Kayla."},
{who:"narasi",text:"Mikayla memindahkan tas latihan ke bahu lain. Tas itu ringan, tetapi isinya terasa seperti seluruh sore yang belum terjadi."},
{who:"narasi",text:"Di depan warung yang sama dengan sore tes, penjualnya melambai. Mikayla melambai balik dengan bangga kecil. Ia sekarang anak yang punya tujuan sore, dan warung itu saksinya."},
{choice:{prompt:"Sanggar sudah terlihat di ujung jalan. Mikayla...",options:[
{text:"Menarik napas, mengingat mantra pelan-pelan, dan terus jalan",arah:"sehat",effects:{mental:5,motivasi:4,stres:-4},flag:"y02_berani_datang",response:[{who:"narasi",text:"Pelan-pelan lebih cepat. Mikayla mengucapkannya sekali, bukan sebagai jampi, tetapi sebagai pengingat bahwa ia tidak harus bisa semuanya hari ini."},{who:"Mikayla",text:"Aku datang untuk belajar, Bu. Bukan untuk sudah bisa."},{who:"Chevyta",text:"Nah. Itu kalimat yang benar untuk hari pertama."}]},
{text:"Berjanji akan jadi yang paling bagus di Kelompok 1",arah:"paksa",effects:{motivasi:4,stres:5,mental:-3},response:[{who:"Mikayla",text:"Lihat saja, Bu. Aku akan paling cepat hafal di Kelompok 1."},{who:"Chevyta",text:"Ibu lebih senang kamu pulang dengan senyum daripada pulang dengan gelar paling cepat."},{who:"narasi",text:"Mikayla tetap mengangkat dagu. Tetapi di dalam hati, janji itu sudah mulai menagih."}]},
{text:"Berhenti dan minta pulang saja",arah:"konflik",effects:{mental:-4,ibu:-2,stres:4},response:[{who:"Mikayla",text:"Bu, kalau hari ini aku tidak jadi dulu bagaimana? Besok saja. Atau minggu depan."},{who:"Chevyta",text:"Gugup boleh, Kayla. Tapi kamu yang mau ini. Kita masuk, lihat dulu. Kalau memang tidak sanggup, Ibu di luar."},{who:"narasi",text:"Mikayla menatap pintu sanggar lama sekali, lalu melangkah. Kadang berani memang hanya berarti tidak berbalik."}]}
]}}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"tengah",expr:"senang"},{id:"pelatih",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di teras sanggar, anak-anak Kelompok 1 berkumpul dengan tas warna-warni dan suara yang belum teratur. Ada yang mengikat rambut, ada yang mencari botol minum, ada yang sudah tertawa seperti di rumah sendiri."},
{who:"Kak Lia",text:"Mikayla, kamu datang. Bagus. Taruh tas di rak itu, lalu kita mulai sebentar lagi."},
{who:"narasi",text:"Sesederhana itu. Tidak ada pengumuman besar, tidak ada semua orang menoleh. Mikayla merasa lega dan sedikit kecewa pada saat yang sama, lalu malu karena kecewa."},
{who:"Mikayla",text:"Iya, Kak. Saya... aku taruh di sini ya."},
{who:"Chevyta",text:"Ibu tunggu di luar seperti orang tua lain. Kamu masuk saja. Ingat, satu-satu."},
{who:"narasi",text:"Mikayla menatap Ibu sekali, lalu ke dalam ruangan bercermin itu. Pagi tadi ia anak dengan dua tas. Sekarang tas sekolahnya sudah selesai tugas hari ini, dan tas yang kurus itu akhirnya akan punya sejarah."},
{who:"narasi",text:"Karena tadi ia jujur pada temannya soal gugup, gugup itu tidak terasa seperti rahasia memalukan lagi. Hanya perasaan yang ikut masuk, lalu duduk di pinggir.",jika:"y02_jujur_teman"},
{choice:{prompt:"Latihan resmi pertama akan dimulai. Mikayla masuk dengan...",options:[
{text:"Menyapa anak di sebelahnya dan bertanya namanya",arah:"sehat",effects:{kelompok:5,mental:4,mood:4},flag:"y02_sapa_dulu",response:[{who:"Mikayla",text:"Halo, aku Mikayla. Baru hari ini. Kamu sudah lama di sini?"},{who:"narasi",text:"Anak itu tersenyum dan menggeser tasnya memberi tempat. Barisan pemula itu tiba-tiba punya satu wajah yang ramah."},{who:"narasi",text:"Ternyata menjadi yang paling baru tidak seburuk bayangannya. Semua orang di ruangan itu pernah berdiri persis di tempatnya."}]},
{text:"Berdiri paling depan supaya terlihat siap",arah:"paksa",effects:{motivasi:3,stres:4,kelompok:-2},response:[{who:"narasi",text:"Mikayla memilih tempat paling depan, lalu sadar dari sana ia tidak bisa melihat siapa pun untuk ditiru. Cermin hanya memantulkan dirinya yang tegang."},{who:"Kak Lia",text:"Yang baru di tengah dulu ya, supaya bisa melihat teman. Bukan hukuman, itu strategi."},{who:"Mikayla",text:"Oh. Iya, Kak. Strategi."}]},
{text:"Bersembunyi di barisan paling belakang dekat pintu",arah:"abaikan",effects:{mental:-3,kelompok:-2},response:[{who:"narasi",text:"Di belakang, Mikayla hanya melihat punggung dan ikat rambut orang lain. Aman, tetapi ia tidak belajar banyak dari tempat aman itu."},{who:"Kak Lia",text:"Mikayla, maju sedikit. Kamu di sini untuk terlihat juga, supaya bisa dibantu."},{who:"narasi",text:"Ia maju dua langkah kecil. Dua langkah yang terasa jauh, tetapi ia melakukannya."}]}
]}},
{who:"narasi",text:"Musik belum dimulai. Kak Lia baru meminta mereka berdiri tegak dan merasakan tumpuan kaki. Mikayla menatap cermin dan tersenyum kecil: hari yang panjang dengan dua tas itu akhirnya sampai juga ke sore yang ditunggunya."}
]}
]},
{id:"y03",insertAfterKey:"x02",fase:"Kelas 4 SD",title:"Dua Barisan, Satu Lantai",subtitle:"Kelas 4 SD — jarak antara Kelompok 1 dan Kelompok 2",scenes:[
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Mikayla datang terlalu awal sore itu, sesuatu yang dulu tidak pernah terjadi. Di dalam sanggar, Kelompok 1 masih latihan: barisan pemula dengan tempo pelan, hitungan yang diucapkan keras-keras, dan koreksi yang sama diulang tanpa bosan."},
{who:"narasi",text:"Ia duduk di pinggir ruangan dengan tas di pangkuan. Dari tempat itu, tiga bulan yang lalu terasa sangat dekat. Ia masih ingat rasanya berdiri di barisan tengah dan berharap cermin tidak terlalu jujur."},
{who:"Kak Lia",text:"Bahu turun. Napas dulu. Tangannya jangan buru-buru, musiknya tidak akan meninggalkan kalian."},
{who:"narasi",text:"Kalimat yang sama persis dengan yang dulu ia dengar. Mikayla tersenyum kecil, lalu sadar senyumnya berubah jadi rasa aneh: ia sekarang mendengar kalimat itu dari luar barisan."},
{who:"Mikayla",text:"Dulu aku yang bahunya naik terus. Sekarang aku bisa lihat dari sini siapa yang tegang."},
{who:"narasi",text:"Seorang anak baru di barisan tengah melirik ke kanan-kiri sebelum setiap gerakan, persis seperti Mikayla dulu. Anak itu terlambat setengah ketukan, lalu panik dan mempercepat semuanya."},
{who:"narasi",text:"Mikayla menahan napas tanpa sadar. Ia tahu persis rasa panik itu, dan ia juga tahu tidak ada yang bisa menyelamatkan anak itu selain hitungan berikutnya."},
{who:"narasi",text:"Kak Lia membetulkan bahu anak baru itu dengan dua jari dan kalimat yang tenang. Dari pinggir, Mikayla baru melihat betapa sabarnya pekerjaan pelatih: mengulang hal yang sama untuk anak yang berbeda, tanpa pernah terdengar bosan."},
{who:"Kak Lia",text:"Nah, begitu. Kamu bisa, hanya belum terbiasa. Beda itu."},
{who:"narasi",text:"Belum terbiasa, bukan tidak bisa. Mikayla mengulang kalimat itu dalam hati. Dulu kalimat itu untuknya, sekarang ia mendengarnya diberikan ke orang lain, dan rasanya seperti melihat payungnya dipakai orang yang juga kehujanan."},
{choice:{prompt:"Menonton Kelompok 1 dari pinggir, Mikayla merasa...",options:[
{text:"Mengakui ia rindu sekaligus bangga sudah pindah barisan",arah:"sehat",effects:{mental:5,motivasi:3,mood:3},flag:"y03_rindu_bangga",response:[{who:"narasi",text:"Dua rasa itu duduk berdampingan tanpa bertengkar. Ia rindu tempo pelan dan teman-teman pertamanya, dan ia juga bangga Kak Lia memercayainya naik tanpa ujian."},{who:"Mikayla",text:"Ternyata pindah barisan itu bukan cuma senang. Ada kangennya juga."},{who:"narasi",text:"Mengakui itu membuat dadanya lebih lapang. Perasaan yang diberi nama biasanya berhenti mendorong-dorong."}]},
{text:"Merasa jauh lebih hebat dan mulai menilai semua kesalahan mereka",arah:"paksa",effects:{kelompok:-4,mental:-3,motivasi:2},response:[{who:"narasi",text:"Di kepalanya, Mikayla mengoreksi semua orang: bahu itu, kaki itu, tangan itu. Rasanya hebat selama satu menit, lalu terasa tidak enak."},{who:"Mikayla",text:"Padahal dulu aku lebih parah dari itu."},{who:"narasi",text:"Ia menunduk menatap tasnya. Naik kelompok ternyata juga ujian, hanya ujiannya tidak diumumkan."}]},
{text:"Keluar ruangan supaya tidak perlu merasakan apa-apa",arah:"abaikan",effects:{mental:-3,mood:-3},response:[{who:"narasi",text:"Mikayla menunggu di teras dan menatap jalan. Bunyi hitungan dari dalam tetap terdengar, pelan dan teratur, seperti ketukan di pintu yang tidak ia buka."},{who:"Mikayla",text:"Aku cuma cari angin. Bukan kabur."},{who:"narasi",text:"Angin sore itu tidak membantah, tetapi Mikayla tahu bedanya."}]}
]}}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Latihan Kelompok 1 selesai dengan suara botol minum dan ritsleting. Rani keluar paling dulu, rambutnya lepas sebelah, dan langsung menemukan Mikayla seperti radar yang tidak pernah rusak."},
{who:"Rani",text:"Wah, anak Kelompok 2 menonton kami. Bagaimana, kami sudah layak ditonton belum?"},
{who:"Mikayla",text:"Aku datang kecepetan. Bukan sengaja menonton kayak juri."},
{who:"Salsa",text:"Rani tadi salah arah dua kali. Kalau kamu juri, nilainya harus jujur."},
{who:"Rani",text:"Salsa! Itu rahasia barisan. Kayla sudah bukan barisan kita, dia tidak boleh tahu."},
{who:"narasi",text:"Itu candaan, dan semua tertawa. Tetapi kata bukan barisan kita tinggal sedikit lebih lama di telinga Mikayla daripada tawanya."},
{who:"narasi",text:"Dulu rahasia barisan adalah milik mereka bertiga: siapa yang lupa gerakan, siapa yang jepitnya hilang, siapa yang pura-pura tidak capek. Sekarang ada rahasia yang terjadi waktu Mikayla tidak ada."},
{who:"narasi",text:"Salsa membuka botol minumnya dan membagi tisu seperti biasa, karena Salsa selalu membawa tisu. Hal-hal kecil itu tidak berubah, dan Mikayla bersyukur ada yang tetap sama di antara jadwal yang berbeda."},
{who:"Salsa",text:"Kamu mau tisu? Mukamu seperti habis mikir keras."},
{who:"Mikayla",text:"Aku memang habis mikir keras. Mikir itu keringatnya di dalam."},
{choice:{prompt:"Candaan soal barisan itu mengena. Mikayla...",options:[
{text:"Bilang jujur ia kangen latihan bareng mereka",arah:"sehat",effects:{kelompok:5,mental:4,mood:4},flag:"y03_bilang_kangen",response:[{who:"Mikayla",text:"Aku kangen tahu, latihan bareng kalian. Di Kelompok 2 aku yang paling kecil terus."},{who:"Rani",text:"Nah, gitu dong. Kami kira kamu sudah lupa sama rakyat jelata."},{who:"Salsa",text:"Kami juga kangen. Barisan tengah sekarang sepi, tidak ada yang bahunya naik."}]},
{text:"Tertawa paling keras supaya tidak terlihat tersentuh",arah:"abaikan",effects:{mental:-3,kelompok:-2},response:[{who:"narasi",text:"Tawa Mikayla lebih keras dari perlu, dan Salsa menatapnya sebentar dengan cara Salsa yang selalu tahu. Tetapi Salsa tidak membongkar apa-apa di depan Rani."},{who:"Salsa",text:"Kamu capek ya, Kayla?"},{who:"Mikayla",text:"Sedikit. Latihanku belum mulai malah."}]},
{text:"Membalas dengan cerita betapa susahnya Kelompok 2",arah:"konflik",effects:{kelompok:-4,mental:-2,stres:3},response:[{who:"Mikayla",text:"Di Kelompok 2 lebih susah tahu. Temponya cepat, koreksinya banyak. Kalian enak masih pelan."},{who:"Rani",text:"Oh. Jadi kami yang enak-enakan."},{who:"narasi",text:"Sore itu tiba-tiba ada jarak kecil di antara mereka, dan Mikayla yang membuatnya dengan mulutnya sendiri."}]}
]}}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"anggota1",pos:"tengah",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Latihan Kelompok 2 dimulai tanpa banyak basa-basi. Pemanasan yang sama, tetapi tempo lebih cepat dan Kak Lia tidak lagi mengucapkan semua hitungan. Badan mereka diharapkan sudah punya ingatan sendiri."},
{who:"Kak Lia",text:"Hari ini kita rapikan peralihan. Yang membuat tarian terlihat mahir bukan gerakan besarnya, tetapi cara kalian pindah dari satu gerakan ke gerakan lain."},
{who:"narasi",text:"Mikayla mencatat kalimat itu di kepala untuk buku koreksinya. Peralihan. Di Kelompok 1, yang penting adalah sampai. Di sini, yang penting adalah bagaimana sampainya."},
{who:"Kakak Kelompok 2",text:"Kayla, kalau bingung lihat kakak saja. Dulu kakak juga yang paling kecil di barisan ini."},
{who:"Mikayla",text:"Kakak pernah paling kecil? Kakak kelihatan sudah bisa dari lahir."},
{who:"Kakak Kelompok 2",text:"Semua orang kelihatan begitu dari luar. Padahal dulu kakak menangis karena lupa formasi."},
{who:"narasi",text:"Pengakuan itu membuat barisan Kelompok 2 terasa lebih manusiawi. Ternyata mahir bukan berarti tidak pernah menangis, hanya berarti sudah lebih sering kembali sesudahnya."},
{minigame:"pemanasan",title:"Pemanasan Tempo Kelompok 2",difficulty:2},
{who:"narasi",text:"Cermin sanggar memantulkan barisan mereka: kakak-kakak yang tinggi, Mikayla yang paling kecil di tengah. Dulu cermin itu menakutkan. Sekarang ia mulai bisa membacanya seperti peta, bukan seperti hakim."},
{who:"Kak Lia",text:"Lihat cermin untuk memperbaiki, bukan untuk membandingkan. Itu beda yang penting."},
{who:"narasi",text:"Mikayla mengangguk pada bayangannya sendiri. Bayangan itu mengangguk balik, dan untuk sekali ini mereka sepakat."},
{choice:{prompt:"Tempo Kelompok 2 lebih cepat. Mikayla menghadapinya dengan...",options:[
{text:"Fokus ke peralihan satu-satu, bukan seluruh tarian",arah:"sehat",effects:{fokus:6,mental:4,pelatih:3},flag:"y03_peralihan",response:[{who:"narasi",text:"Mikayla memilih satu peralihan yang paling goyah dan memperhatikannya sungguh-sungguh. Yang lain ia biarkan cukup dulu."},{who:"Kak Lia",text:"Itu dia. Kamu mulai tahu cara berlatih, bukan cuma cara menari."},{who:"narasi",text:"Pujian itu kecil dan tepat, dan Mikayla menyimpannya lebih hati-hati daripada pujian besar mana pun."}]},
{text:"Memaksa mengikuti yang paling cepat sampai napasnya kacau",arah:"paksa",effects:{fisik:-5,stamina:-6,stres:4},response:[{who:"narasi",text:"Mikayla mengejar tempo kakak-kakak itu seperti mengejar angkutan. Gerakannya sampai, tetapi napas dan ekspresinya tertinggal di belakang."},{who:"Kak Lia",text:"Mikayla, cepat tanpa napas itu bukan mahir. Itu panik yang rapi."},{who:"Mikayla",text:"Iya, Kak. Paniknya memang rapi banget tadi."}]},
{text:"Mengecilkan gerakan supaya kesalahannya tidak terlihat",arah:"abaikan",effects:{mental:-3,pelatih:-2,motivasi:-2},response:[{who:"narasi",text:"Tangannya bergerak separuh, langkahnya separuh. Dari jauh ia terlihat aman, dari dekat ia terlihat seperti orang yang minta maaf terus."},{who:"Kak Lia",text:"Jangan minta maaf pakai gerakan, Mikayla. Salah yang jelas lebih mudah diperbaiki."},{who:"narasi",text:"Mikayla membuka tangannya lebih lebar pada pengulangan berikutnya. Menakutkan, tetapi jujur."}]}
]}}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"anggota1",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Istirahat, ruang ganti penuh bau keringat, bedak, dan bekal yang dibuka bersamaan. Mikayla duduk di bangku panjang dengan botol minum, mendengarkan kakak-kakak Kelompok 2 membicarakan sekolah mereka yang sudah lebih besar."},
{who:"narasi",text:"Ada yang membicarakan ulangan, ada yang membicarakan adiknya, ada yang membagi kerupuk seperti membagi harta. Mikayla yang kelas empat merasa seperti tamu di percakapan orang yang lebih tua."},
{who:"Kakak Kelompok 2",text:"Kayla, kamu naiknya cepat ya. Tiga bulan, tanpa ujian pula. Kak Lia pasti lihat sesuatu."},
{who:"Mikayla",text:"Aku juga tidak tahu, Kak. Kadang aku takut Kak Lia salah lihat."},
{who:"Kakak Kelompok 2",text:"Kak Lia tidak pernah salah lihat soal proses. Dia lihat kamu datang terus, dengarkan koreksi, tidak drama. Itu yang dinilai."},
{who:"narasi",text:"Mikayla menatap botol minumnya. Selama ini ia mengira yang dinilai hanya gerakan. Ternyata cara ia datang, mendengar, dan kembali juga bagian dari tarian yang tidak terlihat penonton."},
{who:"narasi",text:"Seseorang membagi permen jahe, dan Mikayla menerimanya dengan dua tangan. Rasanya hangat dan sedikit pedas, seperti sore itu sendiri: tidak senyaman dulu, tetapi membuat badannya sadar ia sedang bertumbuh."},
{who:"Kakak Kelompok 2",text:"Enak kan? Dulu kakak juga dikasih waktu pertama istirahat di sini. Sekarang giliranmu."},
{who:"narasi",text:"Ternyata ada tradisi kecil yang tidak tertulis di barisan ini, dan Mikayla baru saja dimasukkan ke dalamnya tanpa upacara."},
{choice:{prompt:"Kakak Kelompok 2 mengajak Mikayla ikut ngobrol. Ia...",options:[
{text:"Ikut bercerita seadanya, tanpa pura-pura lebih besar",arah:"sehat",effects:{kelompok:5,mental:4,mood:4},flag:"y03_ikut_ngobrol",response:[{who:"Mikayla",text:"Di kelasku, temanku bilang aku penari sekarang. Padahal aku baru bisa berdiri yang benar."},{who:"narasi",text:"Kakak-kakak itu tertawa dengan cara yang hangat, bukan mengejek. Bangku panjang itu tiba-tiba punya tempat untuk Mikayla."},{who:"Kakak Kelompok 2",text:"Berdiri yang benar itu awal semuanya, Kayla. Temanmu tidak salah."}]},
{text:"Diam saja dan berharap tidak ditanya",arah:"abaikan",effects:{kelompok:-2,mental:-3},response:[{who:"narasi",text:"Mikayla menghabiskan istirahat dengan menatap tali sepatunya. Tidak ada yang jahat padanya, tetapi jarak juga bisa dibuat oleh diam."},{who:"Kakak Kelompok 2",text:"Kayla, kerupuk nih. Jangan melamun terus."},{who:"Mikayla",text:"Makasih, Kak. Aku cuma... hemat suara."}]},
{text:"Berpura-pura mengerti semua obrolan kakak-kakak itu",arah:"paksa",effects:{stres:4,mental:-3},response:[{who:"narasi",text:"Mikayla mengangguk pada semua cerita, termasuk yang tidak ia mengerti sama sekali. Lehernya capek, dan ia merasa lebih jauh daripada kalau jujur."},{who:"Kakak Kelompok 2",text:"Kamu ngerti yang tadi? Kakak saja tidak ngerti cerita sendiri."},{who:"Mikayla",text:"...Tidak, Kak. Aku cuma angguk-angguk."}]}
]}}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Bagian akhir latihan, Kak Lia meminta Kelompok 2 mengulang dasar yang sama dengan Kelompok 1 tadi: bahu, napas, tumpuan. Beberapa anak mengeluh pelan, merasa sudah lewat masa itu."},
{who:"Kak Lia",text:"Dasar itu bukan tangga yang ditinggalkan. Dasar itu lantai. Kalian menari di atasnya setiap hari, jadi lantainya harus tetap kuat."},
{who:"narasi",text:"Mikayla memikirkan anak baru di barisan tengah tadi. Mereka berdua, pikirnya, sebenarnya sedang mengerjakan hal yang sama. Bedanya hanya Mikayla sudah lebih sering mengulang."},
{who:"Mikayla",text:"Kak, jadi Kelompok 1 dan 2 itu tidak sejauh itu ya?"},
{who:"Kak Lia",text:"Jaraknya ada, tetapi bukan tembok. Itu jalan yang sama, kalian hanya di titik yang berbeda. Dan jalan bisa dilalui dua arah untuk saling menyapa."},
{who:"narasi",text:"Kalimat itu masuk ke buku koreksi Mikayla malam nanti, ia sudah memutuskan. Jalan yang sama, titik yang berbeda."},
{minigame:"formasi",title:"Formasi dan Peralihan Barisan",difficulty:2},
{choice:{prompt:"Mengulang dasar yang sudah ia bisa, Mikayla...",options:[
{text:"Mengerjakannya sungguh-sungguh dan menemukan yang masih goyah",arah:"sehat",effects:{fokus:5,pelatih:4,mental:4},flag:"y03_dasar_lantai",response:[{who:"narasi",text:"Di pengulangan ketiga, Mikayla merasakan tumpuan kirinya masih ragu. Dasar yang ia kira sudah selesai ternyata masih punya pelajaran."},{who:"Mikayla",text:"Oh. Ternyata aku belum seselesai itu."},{who:"Kak Lia",text:"Tidak ada yang selesai, Mikayla. Yang ada yang terus merapikan."}]},
{text:"Mengerjakannya asal karena merasa sudah mahir",arah:"abaikan",effects:{pelatih:-3,fokus:-4,mental:-2},response:[{who:"narasi",text:"Gerakannya longgar dan pikirannya ke mana-mana. Kak Lia berhenti tepat di depannya tanpa berkata apa-apa, dan itu lebih keras daripada teguran."},{who:"Mikayla",text:"Maaf, Kak. Aku ulangi yang benar."},{who:"narasi",text:"Pengulangan berikutnya jauh lebih jujur. Malu yang kecil kadang guru yang baik."}]},
{text:"Menambah gaya sendiri supaya terlihat lebih dari dasar",arah:"paksa",effects:{motivasi:2,pelatih:-2,stres:3},response:[{who:"narasi",text:"Mikayla menambahkan putaran tangan yang tidak diminta. Indah sedikit, tetapi merusak hitungan barisannya."},{who:"Kak Lia",text:"Kreativitas ada waktunya. Sekarang kita sedang merapikan lantai, bukan menghias atap."},{who:"Mikayla",text:"Iya, Kak. Atapnya nanti."}]}
]}}
]},
{bg:"teras",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"anggota2",pos:"kanan",expr:"sedih"}],lines:[
{who:"narasi",text:"Sesudah latihan, di teras sanggar, anak baru Kelompok 1 yang tadi panik di barisan tengah duduk sendirian menunggu dijemput. Tasnya dipeluk, dan ia menatap lantai seperti lantai itu baru saja memarahinya."},
{who:"narasi",text:"Mikayla mengenal wajah itu. Itu wajahnya sendiri tiga bulan lalu, sesudah latihan yang rasanya semua orang bisa kecuali dirinya."},
{who:"Mikayla",text:"Halo. Kamu yang baru ya? Aku Mikayla. Dulu aku di barisanmu itu."},
{who:"narasi",text:"Anak itu mengangkat kepala dengan hati-hati, seperti tidak yakin anak Kelompok 2 boleh menyapa anak Kelompok 1. Jarak yang tadi hanya terasa, sekarang terlihat bentuknya."},
{who:"Mikayla",text:"Tadi aku lihat kamu telat setengah ketukan terus panik. Aku dulu juga begitu. Sering."},
{who:"narasi",text:"Ia mengucapkannya bukan sebagai kakak yang menggurui, tetapi sebagai orang yang pernah berdiri di lantai yang sama dan masih ingat dinginnya."},
{who:"narasi",text:"Teras sanggar sore itu berbau hujan yang belum jadi turun. Anak-anak lain sudah pulang, dan hanya mereka berdua yang tinggal dengan tas masing-masing, satu yang baru mulai dan satu yang baru pindah."},
{who:"Mikayla",text:"Kamu menunggu siapa? Ibumu? Aku juga menunggu ibuku. Kita sama."},
{who:"narasi",text:"Anak itu mengangguk kecil. Sama ternyata kata yang kuat, bahkan di antara dua barisan yang berbeda."},
{choice:{prompt:"Anak baru itu masih murung. Mikayla...",options:[
{text:"Duduk sebentar dan bercerita ia dulu juga sering salah",arah:"sehat",effects:{kelompok:5,mental:5,mood:4},flag:"y03_temani_baru",response:[{who:"narasi",text:"Mikayla bercerita soal bahu yang selalu naik dan jepit yang hilang. Anak itu tertawa kecil untuk pertama kalinya sore itu."},{who:"Mikayla",text:"Yang penting datang lagi latihan berikutnya. Itu kata guruku di sekolah, dan ternyata benar."},{who:"narasi",text:"Ketika jemputan anak itu datang, ia melambai pada Mikayla. Jarak antarbarisan itu menyusut jadi sekadar jadwal yang berbeda."}]},
{text:"Memberi banyak nasihat teknis seperti pelatih kecil",arah:"paksa",effects:{kelompok:-2,stres:3,mental:-2},response:[{who:"narasi",text:"Mikayla menjelaskan tumpuan, napas, dan peralihan sekaligus. Anak itu mengangguk-angguk dengan wajah makin bingung."},{who:"Mikayla",text:"...Kebanyakan ya. Maaf. Pokoknya kamu tidak sendirian."},{who:"narasi",text:"Kalimat terakhir itu yang sebenarnya dibutuhkan, dan untungnya masih sempat ia ucapkan."}]},
{text:"Lewat saja karena itu bukan urusannya lagi",arah:"abaikan",effects:{mental:-4,kelompok:-3},response:[{who:"narasi",text:"Mikayla berjalan melewati teras dan langsung menyesal di gerbang. Wajah anak itu mengikutinya pulang seperti pertanyaan yang tidak dijawab."},{who:"Mikayla",text:"Besok kalau ketemu lagi, aku sapa. Beneran."},{who:"narasi",text:"Janji pada diri sendiri itu ia simpan. Jarak ternyata juga bisa dibuat oleh langkah yang tidak berhenti."}]}
]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Perjalanan pulang, Mikayla lebih diam dari biasanya. Chevyta tidak langsung bertanya; ia sudah belajar bahwa diam anaknya kadang hanya sedang menyusun kalimat."},
{who:"Mikayla",text:"Bu, naik kelompok itu aneh ya. Aku senang, tapi aku jadi tidak di mana-mana. Di Kelompok 1 aku sudah bukan, di Kelompok 2 aku paling kecil."},
{who:"Chevyta",text:"Itu namanya sedang pindah, Kayla. Barang-barangmu belum semua sampai. Wajar kalau rasanya tanggung."},
{who:"Mikayla",text:"Terus kapan sampainya?"},
{who:"Chevyta",text:"Pelan-pelan. Kamu akan punya candaan baru di Kelompok 2, dan Rani Salsa tetap temanmu kalau kamu jaga. Pindah barisan bukan pindah hati."},
{who:"narasi",text:"Mikayla memikirkan stiker dari Rani di buku koreksinya dan kerupuk dari kakak Kelompok 2. Dua-duanya nyata. Mungkin ia memang boleh punya dua tempat."},
{who:"narasi",text:"Karena tadi ia berani bilang kangen, kata-kata Ibu tidak terasa jauh. Rani dan Salsa sudah tahu, dan itu membuat jaraknya lebih mudah dijaga.",jika:"y03_bilang_kangen"},
{choice:{prompt:"Ibu bilang pindah barisan bukan pindah hati. Mikayla...",options:[
{text:"Merencanakan tetap menyapa dan jajan bareng teman lama",arah:"sehat",effects:{kelompok:4,ibu:4,mental:4},flag:"y03_jaga_teman",response:[{who:"Mikayla",text:"Aku mau tetap jajan bareng Rani Salsa kalau jadwalnya ketemu. Bukan cuma kalau ingat."},{who:"Chevyta",text:"Bagus. Persahabatan juga perlu dijadwalkan kadang-kadang, sama seperti latihan."},{who:"narasi",text:"Mikayla mengangguk. Kalender di rumah sepertinya akan dapat warna baru lagi."}]},
{text:"Memutuskan fokus Kelompok 2 saja supaya cepat sampai",arah:"paksa",effects:{motivasi:3,kelompok:-4,mental:-3},response:[{who:"Mikayla",text:"Mungkin aku harus fokus yang baru saja, Bu. Biar tidak tanggung."},{who:"Chevyta",text:"Fokus boleh. Meninggalkan orang yang menemanimu mulai, itu lain soal."},{who:"narasi",text:"Mikayla terdiam. Ia tahu Ibu benar, tetapi rasa tanggung itu masih mencari jalan pintas."}]},
{text:"Mengalihkan obrolan ke makanan malam",arah:"abaikan",effects:{mental:-2,mood:2},response:[{who:"Mikayla",text:"Bu, malam ini makan apa? Aku lapar banget habis mikir."},{who:"Chevyta",text:"Mikir memang bikin lapar. Kita lanjutkan obrolannya sambil makan."},{who:"narasi",text:"Ibu tidak membiarkan obrolan itu hilang, hanya memindahkannya ke meja makan. Mikayla diam-diam lega."}]}
]}}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Makan malam itu soto ayam dengan soun, telur rebus, dan kerupuk udang. Uapnya naik di antara mereka, dan Mikayla makan dengan lahap anak yang baru latihan dua barisan sekaligus di kepalanya."},
{who:"Mikayla",text:"Tadi Kak Lia bilang dasar itu lantai, Bu. Bukan tangga. Jadi Kelompok 1 sama 2 lantainya sama."},
{who:"Chevyta",text:"Kak Lia pandai membuat perumpamaan. Kamu ingat terus ya kata-katanya."},
{who:"Mikayla",text:"Yang bagus-bagus aku tulis di buku koreksi. Yang koreksi juga sih. Bukunya jadi campur aduk."},
{who:"narasi",text:"Chevyta tersenyum sambil menambah soun ke mangkuk Mikayla. Di rumah ini, buku koreksi sudah jadi anggota keluarga tidak resmi yang sering ikut makan malam."},
{who:"Chevyta",text:"Ibu bangga kamu naik, Kayla. Tapi Ibu lebih bangga kamu masih peduli sama teman-temanmu dan anak baru itu."},
{who:"narasi",text:"Mikayla menunduk ke mangkuknya supaya senyumnya tidak terlalu lebar. Pujian soal hati ternyata menghangatkan lebih lama daripada soto."},
{who:"narasi",text:"Uap soto membuat kaca jendela dapur berembun. Mikayla menggambar lengkungan kecil di embun itu dengan jari, lalu menghapusnya lagi. Beberapa gambar memang hanya untuk sebentar."},
{who:"Chevyta",text:"Kamu gambar apa?"},
{who:"Mikayla",text:"Selendang. Tapi sudah hilang. Tidak apa-apa, besok aku gambar lagi di sanggar beneran."},
{choice:{prompt:"Di meja makan, Mikayla bercerita soal anak baru itu. Ia...",options:[
{text:"Mengakui ia melihat dirinya sendiri tiga bulan lalu",arah:"sehat",effects:{mental:5,ibu:4},flag:"y03_cermin_baru",response:[{who:"Mikayla",text:"Dia kayak aku dulu, Bu. Makanya aku tidak bisa lewat saja. Rasanya kayak ninggalin aku yang dulu."},{who:"Chevyta",text:"Itu sebabnya orang yang ingat awalnya biasanya jadi teman yang baik."},{who:"narasi",text:"Mikayla menghabiskan sotonya pelan-pelan. Sore itu jarak antarbarisan berubah jadi sesuatu yang bisa ia seberangi."}]},
{text:"Bercerita seolah ia sudah jadi kakak pembimbing resmi",arah:"paksa",effects:{motivasi:2,mental:-3},response:[{who:"Mikayla",text:"Tadi aku bimbing anak baru, Bu. Kayak asisten pelatih gitu."},{who:"Chevyta",text:"Kamu menemani, Kayla. Itu sudah bagus tanpa perlu gelar."},{who:"narasi",text:"Mikayla tertawa malu. Gelar memang menggoda, tetapi menemani ternyata kata yang lebih pas."}]},
{text:"Tidak bercerita apa-apa dan makan cepat-cepat",arah:"abaikan",effects:{mental:-2,ibu:-2},response:[{who:"narasi",text:"Cerita itu tinggal di kepalanya, berputar-putar tanpa tempat. Chevyta menatapnya sebentar, lalu membiarkannya."},{who:"Chevyta",text:"Kalau nanti mau cerita, Ibu di sini."},{who:"Mikayla",text:"Iya, Bu. Nanti."}]}
]}}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Malamnya, buku koreksi terbuka di meja belajar. Halaman Kelompok 2 sudah berisi napas, tumpuan, dan peralihan. Mikayla membalik ke halaman kosong dan menulis judul kecil: soal barisan."},
{who:"narasi",text:"Ia menulis bahwa dasar adalah lantai, bahwa jalan Kelompok 1 dan 2 adalah jalan yang sama, dan bahwa pindah barisan bukan pindah hati. Tulisan tangannya tidak rapi, tetapi pikirannya jadi rapi karenanya."},
{who:"Mikayla",text:"Buku koreksi kok isinya hidup semua. Nanti Kak Lia baca, dia bingung."},
{who:"narasi",text:"Ia menempelkan pengingat kecil di pojok halaman: sapa Rani Salsa, sapa anak baru, jangan sombong, jangan mengecilkan gerakan. Daftar yang aneh untuk penari, tetapi jujur untuk Mikayla."},
{who:"narasi",text:"Karena tadi ia menemani anak baru itu, pengingat itu tidak terasa seperti aturan. Rasanya seperti janji yang sudah pernah ia tepati sekali.",jika:"y03_temani_baru"},
{who:"narasi",text:"Di luar jendela, Jakarta malam berbunyi pelan. Di dalam kamar, seorang anak kelas empat sedang belajar bahwa naik tingkat dan tetap jadi teman yang baik adalah dua latihan yang berjalan bersamaan."},
{choice:{prompt:"Menutup buku koreksinya, Mikayla memutuskan...",options:[
{text:"Menjadi anak Kelompok 2 yang tetap menyapa dua arah",arah:"sehat",effects:{kelompok:5,mental:5,motivasi:3},flag:"y03_dua_arah",response:[{who:"narasi",text:"Keputusan itu tidak megah dan tidak ada yang tepuk tangan. Tetapi Mikayla tidur dengan rasa tanggung yang jauh lebih kecil."},{who:"Mikayla",text:"Jalan yang sama. Aku cuma di titik yang beda."},{who:"narasi",text:"Ia mematikan lampu. Besok ada sekolah, dan latihan berikutnya akan menunggunya di lantai yang sama."}]},
{text:"Berjanji naik lagi secepatnya supaya tidak tanggung",arah:"paksa",effects:{motivasi:4,stres:4,mental:-3},response:[{who:"narasi",text:"Mikayla menulis target besar di buku koreksinya, lengkap dengan tanda seru tiga. Target itu menatap balik seperti penagih."},{who:"Mikayla",text:"Cepat naik, cepat bisa, cepat semuanya."},{who:"narasi",text:"Ia tidur dengan kepala penuh. Jalan pintas selalu terdengar lebih pendek daripada kenyataannya."}]},
{text:"Berharap semua rasa aneh itu hilang sendiri",arah:"abaikan",effects:{mental:-3,stres:2},response:[{who:"narasi",text:"Mikayla menutup buku tanpa menulis apa-apa lagi. Rasa aneh itu tidak hilang, hanya menunggu di halaman kosong."},{who:"Mikayla",text:"Besok saja. Besok mungkin sudah biasa."},{who:"narasi",text:"Besok memang akan datang, dan rasa itu akan ikut, sampai ia berani memberinya nama."}]}
]}}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"anggota1",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Latihan berikutnya, jadwal dua kelompok bertemu di teras seperti dua sungai kecil. Kelompok 1 baru selesai, Kelompok 2 baru datang, dan di tengahnya ada botol minum, tawa, dan jepit yang dicari pemiliknya."},
{who:"Rani",text:"Kayla! Sini dulu. Salsa bawa kerupuk, katanya untuk semua barisan."},
{who:"Kakak Kelompok 2",text:"Wah, kerupuk lintas kelompok. Kakak ikut ya."},
{who:"narasi",text:"Mikayla berdiri di tengah mereka dengan kerupuk di tangan, dan untuk pertama kalinya posisi tengah itu tidak terasa tanggung. Rasanya seperti jembatan, dan jembatan memang gunanya menghubungkan."},
{who:"narasi",text:"Anak baru Kelompok 1 lewat dan melambai kecil. Mikayla melambai balik lebih besar, sampai Rani meniru lambaian itu dengan gaya berlebihan dan semua tertawa."},
{who:"Mikayla",text:"Ternyata teras ini tempat paling penting di sanggar ya. Semua barisan ketemunya di sini."},
{who:"Salsa",text:"Dan kerupuknya. Jangan lupakan kerupuknya."},
{choice:{prompt:"Di teras di antara dua barisan, Mikayla...",options:[
{text:"Menikmati jadi jembatan kecil di antara teman-temannya",arah:"sehat",effects:{kelompok:5,mental:5,mood:5},flag:"y03_jembatan",response:[{who:"narasi",text:"Ia tidak harus memilih barisan mana yang lebih miliknya. Sore itu, dua-duanya punya tempat, dan ia punya tempat di dua-duanya."},{who:"Mikayla",text:"Aku suka teras ini. Di sini semua cuma anak sanggar."},{who:"narasi",text:"Kak Lia memanggil Kelompok 2 masuk, dan Mikayla masuk dengan langkah ringan, membawa tawa teras itu ke dalam latihan."}]},
{text:"Buru-buru masuk supaya terlihat serius di depan kakak-kakak",arah:"paksa",effects:{kelompok:-3,stres:3},response:[{who:"narasi",text:"Mikayla meninggalkan kerupuk dan tawa itu lebih cepat dari perlu. Di dalam, ruangan masih kosong dan keseriusannya tidak ada yang menonton."},{who:"Mikayla",text:"...Harusnya aku habiskan dulu kerupuknya."},{who:"narasi",text:"Pelajaran kecil lagi: serius dan hangat ternyata boleh datang bersamaan."}]},
{text:"Diam di pinggir dan membiarkan yang lain bercampur sendiri",arah:"abaikan",effects:{mental:-2,kelompok:-2},response:[{who:"narasi",text:"Dari pinggir, teras itu terlihat ramai dan hangat. Mikayla hanya belum berani mengaku ia juga bagian dari kehangatan itu."},{who:"Rani",text:"Kayla, sini! Kerupuknya keburu habis sama kakak-kakakmu."},{who:"narasi",text:"Dipanggil ternyata cukup. Mikayla melangkah masuk ke lingkaran itu."}]}
]}},
{who:"narasi",text:"Jarak antara Kelompok 1 dan Kelompok 2 ternyata bukan tembok, bukan juga jurang. Itu hanya beberapa bulan latihan, tempo yang berbeda, dan teras yang sama tempat semua orang berbagi kerupuk sebelum kembali ke lantainya masing-masing."}
]}
]},
{id:"y04",insertAfterKey:"x03",fase:"Kelas 4 SD",title:"Daftar Belanja Ibu",subtitle:"Kelas 4 SD — sore di pasar bersama Ibu",scenes:[
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Sore itu kulkas rumah mereka terdengar lebih kosong dari biasanya. Chevyta membuka pintunya, menatap sebutir telur dan seikat daun bawang yang sudah layu, lalu menutupnya lagi dengan keputusan."},
{who:"Chevyta",text:"Kita ke pasar, Kayla. Ibu butuh bantuan bawa barang, dan kamu butuh belajar belanja yang benar."},
{who:"Mikayla",text:"Belajar belanja? Belanja kan tinggal ambil, bayar, pulang."},
{who:"Chevyta",text:"Itu kata orang yang belum pernah pulang membawa cabai sekilo padahal butuhnya seons."},
{who:"narasi",text:"Chevyta menulis daftar di kertas kecil: beras sedikit, telur, ayam, sayur, buah, bumbu, dan ikat rambut hitam untuk latihan. Mikayla membaca daftar itu seperti membaca formasi baru."},
{who:"Mikayla",text:"Ikat rambut masuk daftar resmi? Keren. Latihanku sudah diakui dapur."},
{who:"Chevyta",text:"Rambutmu lepas terus di sanggar. Itu sudah urusan rumah tangga sekarang."},
{who:"narasi",text:"Mikayla memperhatikan Ibu mengikat rambut dan mengambil tas belanja kain yang sudah pudar. Wajah Ibu lelah sore itu, lelah orang dewasa yang tidak selalu diceritakan."},
{who:"narasi",text:"Mikayla mengganti sandalnya dan mengambil botol minum kecil untuk mereka berdua. Ia belajar dari sanggar bahwa berangkat tanpa minum adalah keputusan yang selalu menyesal di tengah jalan."},
{who:"Mikayla",text:"Aku bawa minum, Bu. Buat kita berdua. Asisten belanja harus siap."},
{who:"Chevyta",text:"Nah, ini baru asisten sungguhan. Ibu saja sering lupa."},
{choice:{prompt:"Ibu terlihat lelah tetapi tetap berangkat. Mikayla...",options:[
{text:"Menawarkan membawa daftar dan tas belanja yang ringan",arah:"sehat",effects:{ibu:5,mental:4},flag:"y04_bawa_daftar",response:[{who:"Mikayla",text:"Daftarnya aku yang pegang, Bu. Tas kainnya juga. Ibu yang milih-milih saja."},{who:"Chevyta",text:"Wah, asisten belanja. Baik, tapi daftarnya jangan hilang. Itu peta kita."},{who:"narasi",text:"Mikayla melipat kertas itu hati-hati dan memasukkannya ke saku. Tanggung jawab kecil terasa menyenangkan kalau jelas bentuknya."}]},
{text:"Mengeluh pasar itu panas dan ramai",arah:"konflik",effects:{ibu:-4,mood:-3},response:[{who:"Mikayla",text:"Pasar lagi? Panas, Bu. Ramai. Aku baru pulang sekolah."},{who:"Chevyta",text:"Ibu juga baru selesai banyak hal, Kayla. Makanan tidak datang sendiri ke kulkas."},{who:"narasi",text:"Mikayla terdiam. Ia tetap ikut, tetapi langkahnya berat dan ia tahu berat itu bukan karena tas."}]},
{text:"Ikut tanpa bertanya apa-apa sambil melamun",arah:"abaikan",effects:{mental:-2,fokus:-2},response:[{who:"narasi",text:"Mikayla mengikuti Ibu seperti bayangan. Daftar, tas, dan rencana semua di tangan Ibu, dan ia hanya penumpang sore itu."},{who:"Chevyta",text:"Kayla, kamu ikut belanja atau ikut jalan-jalan?"},{who:"Mikayla",text:"...Dua-duanya? Yang belanja Ibu saja."}]}
]}}
]},
{bg:"pasar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pasar sore berbunyi seperti orkestra yang tidak punya dirigen: timbangan berdenting, penjual menyebut harga, plastik kresek dibuka, dan di kejauhan ada radio yang memutar lagu lama."},
{who:"narasi",text:"Bau rempah, ikan, buah matang, dan tanah basah bercampur jadi satu. Mikayla yang dulu hanya mengikuti Ibu sekarang memegang daftar, dan pasar itu tiba-tiba terasa seperti tempat yang harus dibaca."},
{who:"Chevyta",text:"Kita mulai dari yang kering dulu, baru sayur, terakhir yang basah. Supaya tasnya tidak berantakan."},
{who:"Mikayla",text:"Kayak urutan latihan ya, Bu. Pemanasan dulu, baru yang berat."},
{who:"Chevyta",text:"Persis. Hidup itu banyak pemanasannya kalau kamu perhatikan."},
{who:"narasi",text:"Mereka melewati lapak bumbu dengan gunung kecil cabai merah dan bawang yang kulitnya berkilau. Penjualnya menyapa Ibu dengan nama, dan Mikayla sadar Ibu punya dunia sendiri di pasar ini, lengkap dengan orang-orang yang mengenalnya."},
{who:"Mikayla",text:"Ibu terkenal ya di sini? Semua menyapa."},
{who:"Chevyta",text:"Bukan terkenal. Ibu langganan yang tidak pernah utang dan selalu bilang terima kasih. Itu cukup."},
{who:"narasi",text:"Di sebelah lapak bumbu ada penjual kelapa parut yang mesinnya berbunyi seperti hujan kecil. Mikayla memperhatikan tangan-tangan di pasar itu: semua bergerak cepat, hafal, dan tidak ada yang terlihat berpikir lagi. Seperti gerakan tari yang sudah jadi badan."},
{who:"Mikayla",text:"Bu, orang pasar itu kayak penari semua ya. Tangannya hafal."},
{who:"Chevyta",text:"Karena diulang bertahun-tahun, Kayla. Hafal itu bukan bakat saja, itu kebiasaan yang dijaga."},
{choice:{prompt:"Di lapak bumbu, Ibu membiarkan Mikayla mencoba. Ia...",options:[
{text:"Menyebut kebutuhan dari daftar dengan sopan dan jelas",arah:"sehat",effects:{mental:5,ibu:3,fokus:4},flag:"y04_belanja_sendiri",response:[{who:"Mikayla",text:"Bawang merah seperempat, bawang putih dua bonggol, cabai seons saja. Yang seons beneran ya, Bu."},{who:"narasi",text:"Penjual bumbu tertawa dan menimbang dengan hati-hati. Mikayla menerima kantong itu seperti menerima medali kecil yang berbau bawang."},{who:"Chevyta",text:"Bagus. Jelas, sopan, dan tidak pulang membawa cabai sekilo."}]},
{text:"Berbisik-bisik sampai penjualnya tidak dengar",arah:"abaikan",effects:{mental:-3,stres:2},response:[{who:"narasi",text:"Suara Mikayla kalah oleh radio dan timbangan. Penjual itu mencondongkan badan dua kali sebelum Ibu akhirnya membantu."},{who:"Chevyta",text:"Di pasar, suara jelas itu bukan tidak sopan, Kayla. Itu perlu."},{who:"Mikayla",text:"Iya. Suaraku tadi masih di rumah."}]},
{text:"Menawar semua harga seperti di televisi",arah:"paksa",effects:{stres:3,ibu:-2,mood:2},response:[{who:"Mikayla",text:"Kemahalan! Separuhnya saja! ...Bu, kok penjualnya ketawa?"},{who:"Chevyta",text:"Karena ini bukan televisi. Menawar itu ada caranya, dan harganya sudah wajar."},{who:"narasi",text:"Mikayla malu, tetapi penjual itu tetap memberinya sebutir bawang tambahan sambil tersenyum."}]}
]}}
]},
{bg:"pasar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"penjual-pasar",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di lapak sayur, kangkung dan bayam disiram air supaya tetap segar, wortel berbaris oranye, dan tomat ditumpuk seperti mereka sedang ikut lomba warna. Chevyta memilih dengan tangan yang sudah hafal."},
{who:"Chevyta",text:"Sayur yang bagus itu bukan yang paling cantik, Kayla. Yang segar, yang akan kita makan, dan yang harganya masuk akal."},
{who:"Mikayla",text:"Kayak penari ya? Bukan yang paling heboh, yang gerakannya benar."},
{who:"Penjual pasar",text:"Anak Ibu ini pandai menyambungkan. Penari ya, Nak? Pantas berdirinya tegak."},
{who:"narasi",text:"Mikayla langsung menegakkan badan lebih tegak lagi, lalu malu sendiri. Ternyata latihan berbulan-bulan mulai terlihat bahkan di depan lapak kangkung."},
{who:"Chevyta",text:"Dia latihan tari Betawi. Baru kelas empat, tapi rajin."},
{who:"narasi",text:"Ibu mengucapkannya biasa saja, tanpa membesar-besarkan. Anehnya, bangga yang tenang itu terasa lebih besar daripada pengumuman."},
{minigame:"pasar-belanja",title:"Belanja Sesuai Daftar Ibu",difficulty:1},
{who:"narasi",text:"Seorang ibu lain menawar kangkung dengan gaya yang sudah seperti pertunjukan, dan penjualnya membalas dengan gaya yang sama. Mikayla menonton seperti menonton tarian berdua yang semua orang tahu akhirnya: dua-duanya akan senang."},
{who:"Mikayla",text:"Mereka berantem atau bercanda, Bu?"},
{who:"Chevyta",text:"Itu bahasa pasar. Yang penting akhirnya sama-sama bilang terima kasih."},
{choice:{prompt:"Memilih sayur untuk bekal minggu ini, Mikayla...",options:[
{text:"Bertanya sayur apa yang awet dan enak untuk bekal",arah:"sehat",effects:{fokus:5,mental:4,ibu:3},flag:"y04_tanya_sayur",response:[{who:"narasi",text:"Penjual itu menjelaskan wortel dan buncis yang tahan, kangkung yang harus cepat dimasak. Mikayla mendengarkan seperti mendengarkan koreksi Kak Lia."},{who:"Mikayla",text:"Ternyata sayur juga punya jadwal."},{who:"Chevyta",text:"Semua yang segar punya jadwal, Kayla. Termasuk penari."}]},
{text:"Memilih yang paling warna-warni tanpa pikir akan dimakan",arah:"abaikan",effects:{fokus:-3,mood:3},response:[{who:"narasi",text:"Pilihan Mikayla indah seperti lukisan dan tidak masuk akal sebagai menu. Ibu mengembalikan separuhnya dengan sabar."},{who:"Chevyta",text:"Kita belanja untuk dimakan, bukan untuk dipamerkan."},{who:"Mikayla",text:"Tapi warnanya bagus banget, Bu."}]},
{text:"Menolak sayur karena merasa cukup makan ayam",arah:"konflik",effects:{ibu:-3,mental:-2},response:[{who:"Mikayla",text:"Sayurnya sedikit saja, Bu. Aku kan butuh tenaga, ayam saja cukup."},{who:"Chevyta",text:"Tenaga itu datang dari makan yang lengkap. Sayur tetap masuk, kita pilih yang kamu suka."},{who:"narasi",text:"Mikayla akhirnya memilih buncis dan wortel. Kalah berdebat, tetapi menang di piring nanti."}]}
]}}
]},
{bg:"pasar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di gang pasar yang lebih sepi, ada lapak kain dan pakaian. Batik-batik digantung berderet, motifnya ramai dan sabar, dan Mikayla berhenti tanpa sadar di depan warna-warna yang mengingatkannya pada kostum tari."},
{who:"Mikayla",text:"Bu, lihat. Motifnya kayak yang di sanggar. Yang ini lengkung-lengkung seperti selendang."},
{who:"Chevyta",text:"Kain itu dibuat orang dengan tangan dan waktu yang panjang, Kayla. Sama seperti tarianmu, tidak ada yang jadi dalam semalam."},
{who:"narasi",text:"Mikayla menyentuh ujung kain dengan hati-hati, sesudah meminta izin dengan mata pada penjualnya. Kain itu dingin dan halus, dan ia membayangkan tangan-tangan yang mengerjakannya."},
{who:"Mikayla",text:"Nanti kalau aku tampil, kostumku juga dibuat orang ya? Bukan muncul sendiri di lemari sanggar?"},
{who:"Chevyta",text:"Dibuat, dijahit, dirawat. Makanya Kak Lia selalu bilang jaga kostum. Di belakang satu penampilan itu banyak tangan."},
{who:"narasi",text:"Kalimat itu tinggal di kepala Mikayla. Selama ini panggung di bayangannya hanya berisi penari. Sekarang ada penjahit, pelatih, ibu yang belanja ikat rambut, dan penjual sayur yang tahu jadwal kangkung."},
{who:"narasi",text:"Cahaya sore masuk dari celah atap pasar dan jatuh tepat di deretan kain itu. Warna-warnanya menyala sebentar, dan Mikayla menahan napas seperti waktu pertama melihat sanggar dari pintu."},
{who:"Mikayla",text:"Bu, pasar juga bisa cantik ya. Aku kira pasar cuma ramai."},
{who:"Chevyta",text:"Tempat yang ramai juga bisa cantik kalau kamu mau melihat pelan-pelan."},
{choice:{prompt:"Di lapak kain, Mikayla...",options:[
{text:"Bertanya soal motif dan cara merawat kain",arah:"sehat",effects:{mental:5,fokus:4,motivasi:3},flag:"y04_belajar_kain",response:[{who:"narasi",text:"Penjual kain menjelaskan dengan senang hati, dan Mikayla mendengarkan sampai Ibu harus mengingatkan daftar belanja mereka belum selesai."},{who:"Mikayla",text:"Aku baru tahu kain juga bisa capek kalau salah dicuci."},{who:"Chevyta",text:"Semua yang dirawat akan awet. Itu pelajaran pasar hari ini."}]},
{text:"Meminta dibelikan kain paling mahal untuk nanti",arah:"paksa",effects:{ibu:-3,stres:2},response:[{who:"Mikayla",text:"Bu, yang ini saja. Buat kalau aku tampil besar nanti."},{who:"Chevyta",text:"Nanti itu belum tentu butuh yang ini. Kita beli yang kita perlu hari ini."},{who:"narasi",text:"Mikayla kecewa sebentar, lalu melihat daftar di sakunya. Ikat rambut hitam. Itu kebutuhan hari ini, dan itu cukup."}]},
{text:"Lewat saja karena takut dianggap kampungan",arah:"abaikan",effects:{mental:-3},response:[{who:"narasi",text:"Mikayla memalingkan muka dari kain-kain itu, padahal matanya ingin tinggal. Ibu memperhatikannya tanpa berkomentar."},{who:"Chevyta",text:"Suka kain tradisional itu tidak kampungan, Kayla. Kamu menari tarian tradisional."},{who:"Mikayla",text:"...Iya juga ya."}]}
]}}
]},
{bg:"pasar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"penjual-pasar",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Lapak aksesoris kecil itu penuh jepit, ikat rambut, sisir, dan cermin-cermin kecil yang memantulkan pasar dari segala arah. Mikayla menemukan ikat rambut hitam yang kuat, lalu melihat jepit bintang yang berkilau."},
{who:"Mikayla",text:"Bu, yang hitam untuk latihan. Yang bintang... untuk semangat?"},
{who:"Chevyta",text:"Daftar kita bilang ikat rambut hitam. Semangatmu selama ini tidak pakai jepit bintang dan tetap jalan."},
{who:"narasi",text:"Mikayla memegang dua-duanya seperti menimbang dua masa depan. Uang sakunya sendiri ada di saku, sisa minggu ini yang ia jaga dengan susah payah."},
{who:"Chevyta",text:"Kalau kamu mau yang bintang, itu dari uangmu. Ibu bayar yang kebutuhan. Kamu yang putuskan."},
{who:"narasi",text:"Keputusan kecil itu terasa besar. Uang saku yang sama bisa jadi jepit, bisa jadi jajan besok, bisa tetap tinggal di celengan dan jadi rasa aman."},
{who:"narasi",text:"Di cermin kecil lapak itu, Mikayla melihat wajahnya sendiri di antara jepit dan sisir. Rambutnya memang mulai lepas lagi, bukti hidup bahwa ikat rambut hitam itu kebutuhan, bukan gaya."},
{who:"Chevyta",text:"Lihat kan? Rambutmu sendiri yang menulis daftar belanja itu."},
{who:"Mikayla",text:"Iya. Rambutku dramatis. Dia mau diperhatikan terus."},
{choice:{prompt:"Jepit bintang atau uang saku tetap utuh?",options:[
{text:"Membeli ikat hitam saja dan menyimpan uang sakunya",arah:"sehat",effects:{mental:5,fokus:4},flag:"y04_hemat",response:[{who:"Mikayla",text:"Yang hitam saja. Jepit bintangnya nanti kalau aku memang butuh, bukan cuma pengin."},{who:"Chevyta",text:"Itu kalimat orang yang sudah belajar bedanya butuh dan pengin."},{who:"narasi",text:"Mikayla bangga dengan cara yang tenang. Celengannya di rumah terasa ikut senang."}]},
{text:"Membeli jepit bintang dengan uang sendiri dan mengakuinya",arah:"sehat",effects:{mood:5,mental:3},flag:"y04_jepit_bintang",response:[{who:"Mikayla",text:"Aku beli pakai uangku, Bu. Besok jajanku lebih sedikit, tidak apa-apa."},{who:"Chevyta",text:"Kalau kamu sadar tukarannya, itu keputusan, bukan impuls."},{who:"narasi",text:"Jepit bintang itu masuk tas dengan upacara kecil. Mikayla tahu harganya, dan justru karena itu ia menyayanginya."}]},
{text:"Merajuk sampai Ibu yang membelikan",arah:"konflik",effects:{ibu:-5,mental:-3},response:[{who:"Mikayla",text:"Buuu, sekali ini saja. Teman-temanku jepitnya bagus-bagus."},{who:"Chevyta",text:"Merajuk tidak mengubah daftar, Kayla. Kamu punya uang sendiri kalau memang mau."},{who:"narasi",text:"Mikayla berhenti merajuk karena malu sendiri di depan cermin-cermin kecil itu. Wajah merajuknya terlihat dari segala arah."}]}
]}}
]},
{bg:"pasar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Tas belanja mereka makin berat dan pasar makin ramai. Orang-orang pulang kerja mulai berdatangan, gang-gang menyempit, dan Mikayla harus berjalan miring di beberapa tempat seperti menari di antara lapak."},
{who:"Chevyta",text:"Tinggal ayam dan buah. Kamu masih kuat, Kayla?"},
{who:"Mikayla",text:"Kuat. Tapi tas ini beratnya pindah-pindah. Tadi ringan, sekarang kayak bawa buku semua pelajaran."},
{who:"narasi",text:"Chevyta berhenti di tempat yang agak lapang dan membagi ulang beban mereka. Yang berat ke tasnya, yang ringan dan rapuh ke Mikayla. Pembagian yang adil bukan selalu yang sama rata."},
{who:"Mikayla",text:"Bu, Ibu tiap minggu begini ya? Belanja, bawa berat, terus masak?"},
{who:"Chevyta",text:"Iya. Makanya Ibu senang hari ini ada asistennya."},
{who:"narasi",text:"Mikayla menatap Ibu dengan mata baru. Selama ini makanan di meja terasa seperti memang sudah seharusnya ada. Sore ini ia melihat jalan panjangnya dari lapak sayur sampai piring."},
{who:"narasi",text:"Seorang bapak kuli panggul lewat dengan karung besar dan langkah yang tetap teratur. Mikayla minggir dan memperhatikannya dengan hormat. Di pasar ini, banyak orang membawa berat yang tidak terlihat di meja makan siapa pun."},
{who:"Mikayla",text:"Bu, bapak itu kuat banget. Latihannya apa ya?"},
{who:"Chevyta",text:"Hidupnya, Kayla. Makanya kita minggir dan bilang permisi. Itu juga cara menghargai."},
{choice:{prompt:"Beban belanja makin berat. Mikayla...",options:[
{text:"Meminta istirahat sebentar dan minum, lalu lanjut",arah:"sehat",effects:{fisik:3,hidrasi:5,ibu:3},flag:"y04_istirahat_pasar",response:[{who:"narasi",text:"Mereka duduk di bangku dekat lapak buah dan minum. Pasar tetap ramai, tetapi mereka berdua punya pulau kecil selama lima menit."},{who:"Chevyta",text:"Bagus kamu bilang. Ibu juga sebenarnya butuh duduk."},{who:"Mikayla",text:"Ternyata asisten juga gunanya mengingatkan istirahat."}]},
{text:"Memaksa membawa yang paling berat supaya terlihat kuat",arah:"paksa",effects:{fisik:-5,stamina:-6},response:[{who:"narasi",text:"Tas ayam dan beras itu menarik bahu Mikayla sampai jalannya miring. Ia bertahan dua gang sebelum menyerah dengan jujur."},{who:"Chevyta",text:"Kuat itu tahu batas, Kayla. Di sanggar juga begitu, kan?"},{who:"Mikayla",text:"Iya. Bahuku baru saja mengingatkan."}]},
{text:"Mengeluh sepanjang gang sampai Ibu diam",arah:"konflik",effects:{ibu:-4,mood:-4},response:[{who:"Mikayla",text:"Capek, panas, berat. Kapan selesainya sih, Bu?"},{who:"narasi",text:"Chevyta tidak menjawab, hanya berjalan lebih pelan. Diam Ibu lebih berat daripada tas mana pun sore itu."},{who:"Mikayla",text:"...Maaf, Bu. Aku capek, tapi Ibu juga capek."}]}
]}}
]},
{bg:"pasar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"penjual-pasar",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di lapak buah, mangga dan pisang ditumpuk seperti bukit kecil yang manis. Penjualnya membelah satu mangga untuk dicicipi, dan Mikayla menerima potongannya dengan dua tangan."},
{who:"Mikayla",text:"Manis banget. Ini mangga atau permen yang menyamar?"},
{who:"Penjual pasar",text:"Mangga beneran, Nak. Yang matang di pohon memang begitu. Buat anak tari, buah itu tenaga yang enak."},
{who:"Chevyta",text:"Kita ambil mangga dan pisang. Pisangnya untuk bekal latihanmu, ingat sore tes dulu?"},
{who:"narasi",text:"Mikayla ingat. Pisang di warung sesudah tes, perut yang berbunyi di halte, dan pelajaran bahwa penari juga harus makan. Sekarang pisang masuk daftar resmi rumah mereka."},
{who:"Mikayla",text:"Ingat. Pisang itu teman pertamaku sesudah tes."},
{who:"narasi",text:"Penjual buah tertawa dan menambahkan satu pisang kecil ke kantong mereka. Pasar, pikir Mikayla, ternyata penuh orang yang memberi sedikit lebih kalau kita sopan dan jelas."},
{who:"narasi",text:"Timbangan buah itu tua dan jarumnya bergoyang lama sebelum berhenti. Mikayla menunggu jarum itu seperti menunggu hitungan musik: tidak bisa diburu-buru, hanya bisa diikuti."},
{who:"Penjual pasar",text:"Sabar ya, Nak. Timbangan tua memang mikirnya lama, tapi jujur."},
{who:"Mikayla",text:"Tidak apa-apa, Pak. Aku juga kalau mikir lama."},
{choice:{prompt:"Memilih buah untuk minggu ini, Mikayla...",options:[
{text:"Memilih yang matang dan yang masih menunggu, supaya awet",arah:"sehat",effects:{fokus:5,mental:4},flag:"y04_buah_bijak",response:[{who:"Mikayla",text:"Yang ini untuk hari ini, yang ini untuk besok-besok. Kayak jadwal sayur tadi."},{who:"Chevyta",text:"Kamu cepat belajar kalau pelajarannya bisa dimakan."},{who:"narasi",text:"Kantong buah itu terasa seperti rencana minggu yang enak, bukan sekadar belanjaan."}]},
{text:"Meminta semua yang paling matang dan manis",arah:"abaikan",effects:{mood:3,fokus:-2},response:[{who:"narasi",text:"Semua pilihan Mikayla siap dimakan hari ini juga, yang berarti besok tidak ada apa-apa. Ibu menukar separuhnya."},{who:"Chevyta",text:"Minggu itu panjang, Kayla. Jangan dimakan semua di hari pertama."},{who:"Mikayla",text:"Iya. Mangga juga butuh formasi."}]},
{text:"Menolak buah karena ingin jajan yang lain",arah:"konflik",effects:{ibu:-2,mental:-2},response:[{who:"Mikayla",text:"Bu, ganti camilan kemasan saja ya? Lebih praktis."},{who:"Chevyta",text:"Buah tetap beli. Camilan boleh sesekali, bukan menggantikan."},{who:"narasi",text:"Mikayla mengangguk pasrah, lalu diam-diam senang waktu mangga cicipan kedua diberikan padanya."}]}
]}}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pulang dari pasar, langit sudah oranye dan tas-tas mereka berbunyi pelan setiap langkah. Mikayla mengecek daftar di sakunya untuk terakhir kali, mencentang dengan jari seperti pagi hari latihan pertama."},
{who:"Mikayla",text:"Beras ada, telur ada, ayam ada, sayur ada, buah ada, bumbu ada, ikat rambut ada. Lengkap, Bu. Petanya berhasil."},
{who:"Chevyta",text:"Asisten belanja yang bagus. Minggu depan kamu yang menulis daftarnya."},
{who:"Mikayla",text:"Beneran? Nanti aku tulis mangga dua kali."},
{who:"Chevyta",text:"Ibu periksa. Menulis daftar itu belajar mikir sebelum jalan, sama seperti latihan."},
{who:"narasi",text:"Mereka melewati warung dekat rumah dan kucing satpam di pagar yang sama. Kucing itu menatap tas belanja mereka dengan minat profesional, mungkin mencium ayam."},
{who:"narasi",text:"Karena tadi Mikayla berani belanja sendiri di lapak bumbu, daftar yang lengkap itu terasa seperti hasil kerjanya juga, bukan hanya Ibu.",jika:"y04_belanja_sendiri"},
{who:"narasi",text:"Lampu-lampu gang mulai menyala satu-satu, dan dari rumah-rumah terdengar suara piring dan televisi. Mikayla membayangkan semua dapur di gang itu memasak hasil pasar yang sama, dengan cerita yang berbeda-beda."},
{who:"Mikayla",text:"Bu, semua orang di gang ini belanja di pasar yang sama ya?"},
{who:"Chevyta",text:"Kebanyakan. Pasar itu dapur besarnya kampung ini."},
{choice:{prompt:"Di jalan pulang, Ibu bertanya pelajaran pasar hari ini. Mikayla...",options:[
{text:"Menjawab soal butuh, pengin, dan tangan-tangan di belakang makanan",arah:"sehat",effects:{mental:5,ibu:4},flag:"y04_pelajaran_pasar",response:[{who:"Mikayla",text:"Makanan itu jalan panjang, Bu. Ada yang nanam, yang jual, yang bawa, yang masak. Kayak penampilan, banyak tangannya."},{who:"Chevyta",text:"Itu pelajaran yang Ibu harap kamu ingat lebih lama dari harga cabai."},{who:"narasi",text:"Mikayla berjalan lebih tegak. Sore di pasar ternyata juga latihan, hanya lantainya berbeda."}]},
{text:"Menjawab harga-harga saja seperti laporan",arah:"abaikan",effects:{fokus:3,mental:-1},response:[{who:"Mikayla",text:"Cabai seons, bawang seperempat, mangga... aku lupa harganya."},{who:"Chevyta",text:"Harga akan berubah. Yang lain-lain tadi lebih penting."},{who:"narasi",text:"Mikayla memikirkan yang lain-lain itu sepanjang sisa jalan, dan sebenarnya ia tahu jawabannya."}]},
{text:"Bilang pasar itu capek dan selesai",arah:"konflik",effects:{ibu:-2,mood:-2},response:[{who:"Mikayla",text:"Pelajaran hari ini: pasar itu capek."},{who:"Chevyta",text:"Itu juga benar. Tapi bukan cuma itu, dan kamu tahu."},{who:"narasi",text:"Mikayla tersenyum kecil dalam gelap yang mulai turun. Ibu memang selalu tahu."}]}
]}}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di dapur, belanjaan dibongkar seperti harta karun yang harus segera dirapikan. Ayam masuk kulkas, sayur dicuci, buah di keranjang, dan ikat rambut hitam langsung pindah ke tas latihan Mikayla."},
{who:"Chevyta",text:"Malam ini kita masak yang sederhana dari yang segar. Kamu bantu cuci sayur dan kupas bawang, hati-hati."},
{who:"Mikayla",text:"Aku jadi asisten dapur juga? Hari ini aku banyak jabatannya."},
{who:"narasi",text:"Mikayla mencuci buncis satu-satu dengan kesungguhan anak yang baru belajar bahwa makanan punya jalan panjang. Airnya dingin, dan dapur berbau bawang dan nasi yang mulai matang."},
{who:"Chevyta",text:"Masak itu seperti latihan, Kayla. Urutannya penting, apinya jangan kebesaran, dan yang buru-buru biasanya gosong."},
{who:"Mikayla",text:"Pelan-pelan lebih cepat. Itu kata guruku juga. Ternyata semua orang sepakat."},
{minigame:"masak",title:"Memasak Makan Malam Bersama Ibu",difficulty:1},
{who:"narasi",text:"Nasi di penanak listrik berbunyi klik kecil tanda matang. Mikayla menyukainya: bunyi kecil yang berarti sesuatu selesai dengan benar, seperti tepukan Kak Lia di akhir latihan yang baik."},
{who:"Mikayla",text:"Bu, nasinya sudah tepuk tangan. Artinya dia selesai."},
{who:"Chevyta",text:"Bagus. Sekarang sayurnya yang belum selesai. Ayo, asisten."},
{choice:{prompt:"Membantu di dapur, Mikayla...",options:[
{text:"Mengerjakan bagiannya pelan dan bertanya kalau ragu",arah:"sehat",effects:{ibu:5,fokus:5,mental:4},flag:"y04_masak_bareng",response:[{who:"narasi",text:"Sayurnya bersih, bawangnya terkupas walau matanya berair sedikit, dan tidak ada yang gosong. Dapur itu bekerja seperti barisan yang sudah latihan."},{who:"Chevyta",text:"Terima kasih, asisten. Makan malam ini hasil kita berdua."},{who:"Mikayla",text:"Rasanya pasti lebih enak. Ada tenaga tanganku di situ."}]},
{text:"Ingin memegang wajan panas sendiri supaya terlihat bisa",arah:"paksa",effects:{stres:3,ibu:-2},response:[{who:"Mikayla",text:"Aku saja yang aduk di wajan, Bu. Aku sudah besar."},{who:"Chevyta",text:"Besar itu tahu mana yang belum waktunya. Kamu di sayur dulu, wajan nanti ada harinya."},{who:"narasi",text:"Mikayla kembali ke buncisnya. Kecewa sedikit, tetapi ia tahu Ibu menjaga, bukan meremehkan."}]},
{text:"Kabur ke kamar sesudah mencuci satu sayur",arah:"abaikan",effects:{ibu:-3,mental:-2},response:[{who:"narasi",text:"Mikayla menghilang dengan alasan PR, padahal PR-nya sudah selesai. Suara dapur tetap terdengar, dan rasa bersalah ikut duduk di meja belajarnya."},{who:"Mikayla",text:"...Aku balik saja. Dapurnya lebih ramai."},{who:"narasi",text:"Ibu tidak berkomentar waktu ia kembali. Hanya menggeser keranjang sayur ke arahnya."}]}
]}}
]},
{bg:"ruang-keluarga",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Makan malam itu nasi hangat, ayam bumbu sederhana, tumis buncis wortel, dan mangga matang untuk penutup. Semua yang di meja punya cerita sore ini, dan Mikayla mengenal mereka satu-satu."},
{who:"Mikayla",text:"Buncis ini aku yang cuci. Mangganya aku yang pilih. Ayamnya... kucing satpam yang hampir ambil."},
{who:"Chevyta",text:"Kucingnya cuma mencium, Kayla. Jangan fitnah satpam."},
{who:"narasi",text:"Mereka makan pelan, tanpa televisi, dengan obrolan yang melompat dari pasar ke sanggar ke sekolah. Mikayla sadar hidupnya sekarang punya banyak ruangan, dan Ibu ada di semua pintunya."},
{who:"Chevyta",text:"Besok latihan lagi. Ikat rambut baru, bekal pisang, PR jangan lupa. Kamu siap?"},
{who:"Mikayla",text:"Siap. Aku anak Kelompok 2 yang bisa belanja dan cuci buncis. Lengkap."},
{who:"narasi",text:"Karena tadi mereka masak bersama, makan malam itu terasa seperti penampilan kecil yang penontonnya hanya mereka berdua, dan itu sudah lebih dari cukup.",jika:"y04_masak_bareng"},
{who:"narasi",text:"Di luar, kucing satpam mungkin masih berjaga di pagar dengan perut yang tidak dapat ayam. Mikayla merasa sedikit bersalah, lalu ingat kucing itu punya banyak rumah yang menyayanginya di gang ini."},
{who:"Mikayla",text:"Besok kalau ada sisa, kucingnya boleh dikasih sedikit ya, Bu?"},
{who:"Chevyta",text:"Boleh. Satpam juga perlu bekal."},
{choice:{prompt:"Menutup sore pasar itu, Mikayla...",options:[
{text:"Membantu membereskan meja dan menulis daftar minggu depan",arah:"sehat",effects:{ibu:5,mental:5,fokus:3},flag:"y04_daftar_sendiri",response:[{who:"narasi",text:"Di kertas kecil ia menulis daftar minggu depan dengan huruf rapi, lengkap dengan pisang untuk latihan dan catatan: jangan cabai sekilo."},{who:"Chevyta",text:"Catatan yang sangat penting. Ibu setuju."},{who:"narasi",text:"Daftar itu ditempel di kulkas, di samping jadwal latihan. Dua peta kecil hidup mereka, berdampingan."}]},
{text:"Langsung rebahan dan membiarkan Ibu membereskan",arah:"abaikan",effects:{ibu:-3,stamina:3},response:[{who:"narasi",text:"Mikayla rebahan di sofa dan mendengarkan suara piring dari dapur. Sore yang hangat itu berakhir dengan sedikit rasa tidak enak."},{who:"Mikayla",text:"Besok aku yang bereskan. Beneran."},{who:"narasi",text:"Janji besok memang selalu lebih mudah daripada piring malam ini."}]},
{text:"Berlatih gerakan di ruang keluarga sampai hampir menyenggol meja",arah:"paksa",effects:{fisik:-3,motivasi:3},response:[{who:"narasi",text:"Tangannya yang baru cuci buncis itu membuka lebar dan hampir menyenggol gelas. Chevyta menangkap gelas itu dengan refleks ibu-ibu."},{who:"Chevyta",text:"Ruang keluarga bukan sanggar, Kayla. Besok ada lantainya sendiri."},{who:"Mikayla",text:"Iya, Bu. Gelasnya juga kaget."}]}
]}},
{who:"narasi",text:"Sore di pasar itu tidak ada musik, tidak ada cermin, tidak ada barisan. Tetapi Mikayla pulang dengan pelajaran yang akan ia bawa ke setiap latihan: di belakang semua yang terlihat indah, ada daftar, tangan-tangan yang bekerja, dan ibu yang memastikan pisangnya tidak lupa dibeli."}
]}
]}
];
