window.STORY_PART1 = [
{id:1,title:"Awal yang Tidak Disengaja",subtitle:"Kelas 4 SD — datang hanya untuk melihat",scenes:[
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sore itu Jakarta masih panas ketika Mikayla berjalan pulang sambil menendang kerikil kecil. Tas sekolahnya terasa berat, tetapi langkahnya melambat begitu mendengar bunyi gamelan dari sebuah bangunan di pinggir jalan."},
{who:"narasi",text:"Pintunya terbuka sedikit. Dari celah itu terlihat lantai kayu, cermin besar, dan anak-anak yang bergerak mengikuti irama. Selendang berwarna cerah melengkung di udara, lalu jatuh lembut mengikuti tangan mereka."},
{who:"Mikayla",text:"Bu, sebentar. Itu mereka lagi ngapain? Kok tangannya bisa barengan begitu?"},
{who:"Chevyta",text:"Latihan tari. Kamu mau lihat? Sebentar saja ya, di rumah masih ada tugas sekolah."},
{who:"Mikayla",text:"Lihat doang kok. Aku nggak mau masuk, apalagi disuruh nari di depan orang."},
{who:"narasi",text:"Ia mengatakannya dengan sangat yakin, seperti anak kelas empat yang merasa rencananya tidak mungkin berubah. Namun matanya tidak lepas dari gerakan di dalam. Setiap hentakan kaki terdengar rapi dan menyenangkan."},
{who:"Chevyta",text:"Kalau cuma berdiri di pintu, nanti kamu menghalangi orang. Kita tanya dulu boleh menonton atau tidak."},
{who:"Mikayla",text:"Ibu saja yang tanya. Aku di belakang Ibu. Kalau ditanya namaku, bilang saja aku lagi lewat."},
{who:"Chevyta",text:"Lagi lewat tapi lehernya sampai miring begitu? Ya sudah, Ibu yang tanya. Tapi jangan kabur tiba-tiba."},
{who:"narasi",text:"Mikayla menggenggam tali tasnya. Ia penasaran, tetapi juga takut menjadi pusat perhatian. Di kepalanya, menonton dan tampil adalah dua hal yang seharusnya dipisahkan oleh jarak yang sangat jauh."},
{choice:{prompt:"Mikayla hanya ingin melihat sanggar. Apa yang ia lakukan?",options:[
{text:"Masuk bersama Ibu dan duduk rapi di pinggir",arah:"sehat",effects:{ibu:3,mental:3,motivasi:3},flag:"berani_menonton",response:[{who:"narasi",text:"Mikayla duduk bersila di dekat dinding dan meletakkan tasnya dengan rapi. Dari tempat itu ia bisa melihat cermin tanpa mengganggu siapa pun."},{who:"Chevyta",text:"Nah, begini kan enak. Kamu bisa lihat jelas, tidak perlu mengintip seperti detektif."},{who:"Mikayla",text:"Aku bukan detektif. Aku cuma... pengamat resmi. Tapi iya, dari sini lebih jelas."}]},
{text:"Berdiri terus meski kaki pegal agar terlihat paling semangat",arah:"paksa",effects:{fisik:-6,motivasi:3,mental:-2},flag:"paksa_sejak_awal",response:[{who:"narasi",text:"Mikayla menolak duduk dan berdiri tegak selama latihan berlangsung. Betisnya mulai pegal, tetapi ia pura-pura tidak merasakan apa-apa."},{who:"Chevyta",text:"Kayla, duduk saja. Menonton tidak ada lombanya, tidak perlu kuat-kuatan berdiri."},{who:"Mikayla",text:"Aku nggak capek kok. Sedikit saja. Maksudku, kakiku cuma lagi protes kecil."}]},
{text:"Menolak masuk dan menyalahkan Ibu karena terlalu lama berhenti",arah:"konflik",effects:{ibu:-6,mental:-4},response:[{who:"Mikayla",text:"Sudah ah, Bu. Nanti aku disuruh ikut. Ibu sih pakai berhenti segala."},{who:"Chevyta",text:"Yang berhenti duluan tadi siapa? Ibu tidak memaksa, tapi jangan bicara seperti itu."},{who:"narasi",text:"Mikayla menunduk. Ia tahu ucapannya tidak adil, tetapi rasa malunya lebih cepat keluar daripada kata maaf. Akhirnya ia tetap masuk sambil cemberut."}]}
]}},
{who:"narasi",text:"Di dalam sanggar, udara berbau kayu dan keringat anak-anak yang sudah berlatih. Tidak ada panggung megah, hanya cermin, kipas angin, dan musik yang membuat ruangan sederhana itu terasa hidup."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"senang"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Seorang pelatih muda menghentikan musik dengan tepukan tangan. Anak-anak langsung mengatur napas, sebagian tertawa karena ada yang salah berputar dan hampir menabrak temannya sendiri."},
{who:"Kak Lia",text:"Istirahat lima menit. Minum dulu, jangan langsung duduk di depan kipas sambil berebut tempat."},
{who:"Rani",text:"Kak, tadi aku nggak salah. Lantainya saja yang mendadak pindah."},
{who:"Kak Lia",text:"Iya, Rani. Lantai sanggar memang suka jalan-jalan kalau kamu tidak melihat tanda posisi."},
{who:"narasi",text:"Mikayla menahan tawa. Ia mengira latihan tari akan selalu serius dan menegangkan. Ternyata ada candaan, ada yang mengeluh haus, dan ada yang sibuk membetulkan ikat rambutnya."},
{who:"Kak Lia",text:"Halo, yang baru datang. Namanya siapa? Mau menonton saja atau mau kenalan dulu dengan sanggar?"},
{who:"Mikayla",text:"Mikayla. Aku kelas empat. Aku cuma melihat, Kak. Betulan cuma melihat."},
{who:"Kak Lia",text:"Boleh. Banyak yang awalnya cuma melihat. Tapi tadi Kakak perhatikan, tanganmu ikut bergerak kecil waktu musiknya jalan."},
{who:"narasi",text:"Mikayla langsung menyembunyikan tangan di belakang punggung. Ia bahkan tidak sadar jari-jarinya mengikuti lengkungan selendang. Rani tersenyum lebar, seperti menemukan teman baru yang sedang berusaha keras terlihat biasa saja."},
{who:"Rani",text:"Nggak apa-apa, aku dulu juga begitu. Bedanya aku ketahuan karena ikut menghentakkan kaki sampai sandal copot."},
{choice:{prompt:"Kak Lia menyadari Mikayla mengikuti gerakan. Bagaimana Mikayla menjawab?",options:[
{text:"Jujur bahwa gerakannya menarik, meski ia malu",arah:"sehat",effects:{mental:3,pelatih:3,motivasi:3},flag:"jujur_penasaran",response:[{who:"Mikayla",text:"Gerakannya bagus, Kak. Aku penasaran, tapi aku belum pernah belajar tari. Jadi aku agak malu."},{who:"Kak Lia",text:"Terima kasih sudah jujur. Belum pernah belajar itu bukan masalah, namanya juga mulai."},{who:"narasi",text:"Jawaban sederhana itu membuat bahu Mikayla sedikit turun. Ternyata mengaku malu tidak membuat ruangan menertawakannya."}]},
{text:"Pura-pura tidak tertarik dan mengalihkan pandangan",arah:"abaikan",effects:{pelatih:-5,kelompok:-4,motivasi:-2},response:[{who:"Mikayla",text:"Nggak kok. Tanganku memang suka bergerak sendiri. Mungkin karena capek menulis di sekolah."},{who:"Rani",text:"Tangan capek tapi gerakannya pas banget sama musik. Hebat juga tanganmu."},{who:"narasi",text:"Kak Lia tidak memaksa, tetapi Mikayla merasa kesempatan untuk bertanya lewat begitu saja. Ia tetap mencuri pandang ke cermin."}]},
{text:"Menantang diri mengikuti seluruh gerakan tanpa pemanasan",arah:"paksa",effects:{fisik:-7,mental:-3,motivasi:3},flag:"tanpa_pemanasan",response:[{who:"Mikayla",text:"Kalau cuma gerakan tadi, mungkin aku bisa. Aku lihat sekali lagi saja, terus aku coba semua."},{who:"Kak Lia",text:"Pelan-pelan. Badan bukan mesin fotokopi, apalagi tanpa pemanasan. Kita mulai dari yang aman."},{who:"narasi",text:"Mikayla mengangguk, walau dalam hati ia masih ingin membuktikan diri secepat mungkin. Keinginan itu kelak akan sering muncul lagi."}]}
]}},
{who:"narasi",text:"Musik diputar lagi untuk kelompok yang sedang berlatih. Kali ini Mikayla memperhatikan urutannya: langkah, putaran, tangan membuka, lalu selendang ditarik lembut. Ia mengulang urutan itu diam-diam di dalam kepala."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Ketika latihan hampir selesai, Kak Lia memanggil Mikayla mendekat. Chevyta ikut berdiri, tidak mendorong dan tidak menahan. Ia hanya menunggu, meski wajahnya jelas menyimpan rasa penasaran yang sama."},
{who:"Kak Lia",text:"Mikayla, Kakak mau kasih tantangan kecil. Bukan kewajiban. Kamu tadi memperhatikan Tari Sirih Kuning, kan?"},
{who:"Mikayla",text:"Iya. Yang selendangnya melengkung itu. Tapi aku cuma lihat, Kak. Aku nggak hafal semuanya."},
{who:"Kak Lia",text:"Justru itu tesnya. Kakak tunjukkan urutan gerakannya, lalu kamu coba mengingat. Kalau salah, tidak apa-apa. Ini bukan ujian sekolah."},
{who:"narasi",text:"Kata tes membuat perut Mikayla seperti diisi kupu-kupu yang sedang rapat. Ia datang hanya untuk melihat, tetapi sekarang semua cermin seolah ikut menunggu jawabannya."},
{who:"Chevyta",text:"Kalau kamu tidak mau, kita pulang. Kalau mau coba, Ibu tunggu di sini. Kamu yang pilih."},
{who:"Mikayla",text:"Kalau aku salah di depan semua orang bagaimana? Nanti mereka ingat terus."},
{who:"Kak Lia",text:"Di sanggar, orang lebih ingat siapa yang berani mencoba daripada siapa yang salah satu gerakan. Lagi pula Rani tadi menyalahkan lantai."},
{who:"Rani",text:"Betul. Reputasi lantainya sudah rusak, kamu aman."},
{who:"narasi",text:"Tawa kecil memecah tegang. Mikayla melepas tas, mengikat rambut lebih rapi, dan berdiri di tempat yang ditunjuk. Tangannya dingin, tetapi kakinya tidak lagi ingin lari."},
{choice:{prompt:"Tes hafalan Sirih Kuning datang mendadak. Mikayla bersiap dengan cara...",options:[
{text:"Minta urutan ditunjukkan pelan dan bernapas dulu",arah:"sehat",effects:{mental:4,pelatih:3,fisik:2},flag:"minta_pelan",response:[{who:"Mikayla",text:"Kak, boleh ditunjukkan pelan-pelan dulu? Aku mau ingat urutannya, bukan cuma menebak."},{who:"Kak Lia",text:"Boleh sekali. Perhatikan tangan dan kakinya. Kita hitung sama-sama, tidak usah buru-buru."},{who:"narasi",text:"Mikayla menarik napas dan mengangguk pada setiap hitungan. Gugupnya tidak hilang, tetapi sekarang ia punya pegangan."}]},
{text:"Marah karena merasa dijebak untuk ikut tes",arah:"konflik",effects:{ibu:-5,mental:-5,pelatih:-2},response:[{who:"Mikayla",text:"Katanya cuma melihat. Kenapa tiba-tiba ada tes? Ibu sudah janji sebentar saja."},{who:"Chevyta",text:"Ibu tidak menjebak kamu, Kayla. Kalau tidak mau, bilang baik-baik. Jangan menuduh."},{who:"narasi",text:"Mikayla terdiam. Ia sebenarnya ingin mencoba, hanya takut gagal. Mengakuinya terasa lebih sulit daripada marah."}]},
{text:"Mengangguk tanpa benar-benar memperhatikan contoh",arah:"abaikan",effects:{pelatih:-6,kelompok:-4,mental:-3},response:[{who:"narasi",text:"Mikayla terlalu sibuk memikirkan tatapan orang sampai melewatkan dua gerakan tengah. Ia mengangguk seolah sudah paham semuanya."},{who:"Kak Lia",text:"Sudah siap? Kalau ada bagian yang belum jelas, tanya sekarang juga boleh."},{who:"Mikayla",text:"Siap, Kak. Mungkin. Maksudku, siap."}]}
]}},
{minigame:"hafalan",title:"Hafalan Sirih Kuning",difficulty:1},
{who:"narasi",text:"Urutan gerakan muncul satu per satu. Mikayla menyebutnya dalam hati seperti mantra kecil: buka, langkah, putar, selendang, tahan. Ia tidak tahu bahwa sore biasa itu akan ia ingat bertahun-tahun."}
]},
{bg:"sanggar",chars:[{id:"mikayla-tari-sd",pos:"tengah",expr:"tekad"},{id:"pelatih",pos:"kiri",expr:"netral"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Musik dimulai. Pada hitungan pertama Mikayla terlambat setengah ketukan. Jantungnya berdegup keras, tetapi ia tidak berhenti. Ia mencari gerakan berikutnya dan masuk kembali ke dalam irama."},
{who:"narasi",text:"Tangannya belum selembut anak-anak yang sudah berlatih lama. Langkahnya kadang terlalu kecil. Namun urutan Sirih Kuning yang baru ia lihat tersimpan cukup jelas, dan ia menyelesaikannya sampai akhir."},
{who:"Kak Lia",text:"Tahan posisi terakhir. Bagus. Sekarang turunkan tangan pelan-pelan, jangan langsung kabur."},
{who:"Mikayla",text:"Aku salah di awal ya, Kak? Aku tahu aku telat. Terus putarannya juga agak miring."},
{who:"Kak Lia",text:"Kamu telat sedikit, lalu kamu memperbaikinya sendiri. Itu penting. Kamu juga ingat urutannya padahal baru pertama melihat dari dekat."},
{who:"Rani",text:"Aku dulu butuh beberapa kali cuma buat ingat bagian tengah. Kamu jangan bilang-bilang Kak Lia, tapi itu keren."},
{who:"Kak Lia",text:"Kakak dengar, Rani."},
{who:"Rani",text:"Maksudku, lantainya yang keren, Kak."},
{who:"narasi",text:"Mikayla tertawa, lalu cepat-cepat menutup mulut karena merasa harus serius. Kak Lia mencatat sesuatu di buku kecil. Setiap goresan pena membuat Mikayla menebak-nebak: lolos, tidak, atau disuruh pulang saja."},
{who:"narasi",text:"Ia melirik Ibu di pinggir ruangan. Chevyta mengangkat ibu jari kecil-kecilan, berusaha tidak membuat anaknya malu. Usaha itu gagal, tetapi Mikayla tetap senang melihatnya.",jika:"berani_menonton"},
{choice:{prompt:"Selesai tes, Mikayla menunggu penilaian Kak Lia.",options:[
{text:"Bertanya bagian mana yang perlu diperbaiki",arah:"sehat",effects:{pelatih:4,mental:3,motivasi:3},flag:"mau_koreksi",response:[{who:"Mikayla",text:"Bagian mana yang paling harus aku perbaiki, Kak? Aku mau tahu, bukan cuma dibilang bagus."},{who:"Kak Lia",text:"Tumpuan kakimu dan keberanian masuk di hitungan pertama. Hafalanmu sudah jadi modal yang baik."},{who:"narasi",text:"Mikayla mengulang dua hal itu dalam hati. Koreksi ternyata tidak semenakutkan bayangannya."}]},
{text:"Meminta tes diulang berkali-kali sampai sempurna",arah:"paksa",effects:{fisik:-8,mental:-4,motivasi:3},flag:"ingin_sempurna",response:[{who:"Mikayla",text:"Boleh ulang lagi, Kak? Sekali lagi saja. Kalau masih salah, ulang sampai benar semua."},{who:"Kak Lia",text:"Tidak hari ini. Tes bukan hukuman. Badanmu juga perlu berhenti sebelum capek jadi sakit."},{who:"narasi",text:"Mikayla kecewa, meski lututnya sebenarnya mulai gemetar. Ia belum belajar bahwa berhenti juga bagian dari latihan."}]},
{text:"Langsung mengambil tas sebelum mendengar hasil",arah:"abaikan",effects:{pelatih:-6,kelompok:-5,mental:-2},response:[{who:"narasi",text:"Mikayla berjalan ke tasnya seolah tes tadi tidak penting. Padahal telinganya menunggu namanya dipanggil."},{who:"Kak Lia",text:"Mikayla, hasilnya belum Kakak sampaikan. Kamu mau dengar atau tasmu yang mau daftar?"},{who:"Mikayla",text:"Aku dengar, Kak. Tasku nggak bisa nari, isinya buku semua."}]}
]}},
{who:"narasi",text:"Kak Lia menutup bukunya. Ruangan yang tadi ramai mendadak terasa sunyi, padahal kipas angin masih berbunyi dan seseorang di belakang sedang membuka botol minum dengan sangat berisik."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"pelatih",pos:"tengah",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"Kak Lia",text:"Mikayla, kamu lolos masuk Kelompok 1. Itu kelompok pemula. Kita mulai dari dasar, pelan-pelan dan teratur."},
{who:"narasi",text:"Mikayla berkedip. Ia menunggu kalimat tambahan seperti tapi atau kecuali. Tidak ada. Ia yang datang hanya untuk melihat kini benar-benar diterima di sanggar."},
{who:"Mikayla",text:"Betulan, Kak? Aku kan cuma lewat. Terus cuma lihat. Terus tiba-tiba tes."},
{who:"Kak Lia",text:"Betulan. Kadang awal memang tidak pakai pengumuman besar. Yang penting sesudah ini kamu datang latihan dan mau belajar."},
{who:"Chevyta",text:"Jadwalnya bagaimana, Kak? Saya perlu atur sekolah, istirahat, dan antar-jemputnya. Jangan sampai semangat di awal lalu keteteran."},
{who:"narasi",text:"Chevyta bertanya banyak hal: hari latihan, pakaian yang sopan dan nyaman, apa yang harus dibawa, dan bagaimana bila Mikayla sakit. Mikayla sempat merasa Ibunya terlalu detail, tetapi diam-diam ia lega."},
{who:"Rani",text:"Selamat! Nanti kamu akan kenal Salsa. Dia selalu bawa jepit rambut cadangan, soalnya jepitku suka hilang secara misterius."},
{who:"Mikayla",text:"Misterius atau kamu taruh sembarangan?"},
{who:"Rani",text:"Itu pertanyaan yang belum siap kujawab."},
{who:"narasi",text:"Cahaya sore masuk dari jendela dan membuat debu kecil terlihat menari juga. Mikayla memegang jadwal latihan dengan dua tangan, seolah kertas tipis itu bisa terbang kalau ia lengah."},
{choice:{prompt:"Mikayla lolos Kelompok 1. Apa yang ia sampaikan pada Ibu?",options:[
{text:"Berterima kasih dan berjanji mengatur jadwal sekolah",arah:"sehat",effects:{ibu:5,mental:3,motivasi:4},flag:"janji_jadwal",response:[{who:"Mikayla",text:"Makasih ya, Bu, sudah bolehin aku lihat. Aku akan tetap kerjakan tugas. Kalau capek, aku bilang."},{who:"Chevyta",text:"Ibu pegang janjimu. Semangat itu bagus, tapi badan dan sekolah tetap harus dijaga."},{who:"narasi",text:"Janji itu terdengar mudah di sore pertama. Mikayla belum tahu berapa kali janji sederhana bisa diuji oleh jadwal yang padat."}]},
{text:"Bersikeras latihan setiap hari mulai besok",arah:"paksa",effects:{fisik:-6,mental:-3,motivasi:4},flag:"mau_setiap_hari",response:[{who:"Mikayla",text:"Kalau bisa, aku mau latihan tiap hari. Biar cepat bisa seperti yang lain."},{who:"Chevyta",text:"Tidak. Kamu baru mulai. Cepat bisa bukan berarti memaksa badan setiap hari."},{who:"narasi",text:"Mikayla mengerucutkan bibir. Ia belum membedakan tekad dengan terburu-buru."}]},
{text:"Menyebut Ibu terlalu banyak aturan di depan pelatih",arah:"konflik",effects:{ibu:-7,mental:-4},response:[{who:"Mikayla",text:"Ibu nanyanya banyak banget. Aku kan sudah lolos, tinggal datang saja."},{who:"Chevyta",text:"Justru karena kamu lolos, Ibu perlu tahu aturannya. Jangan anggap perhatian sebagai gangguan."},{who:"narasi",text:"Kak Lia pura-pura sibuk dengan bukunya. Mikayla merasa malu, tetapi gengsinya menahan kata maaf sampai mereka keluar."}]}
]}},
{who:"narasi",text:"Di pintu sanggar, Mikayla menoleh sekali lagi. Cermin besar memantulkan anak kelas empat dengan tas sekolah dan jadwal latihan. Tidak ada yang berubah dari luar, tetapi rasanya hari itu membelok ke arah baru."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Malamnya, jadwal latihan ditempel di dekat meja belajar. Mikayla sudah mengerjakan tugas, mandi, dan makan, tetapi pikirannya terus kembali ke lengkungan selendang dan hitungan musik."},
{who:"Mikayla",text:"Bu, menurut Ibu aku beneran bisa? Tadi aku hafal, tapi mungkin itu cuma kebetulan."},
{who:"Chevyta",text:"Kebetulan tidak membuat orang menyelesaikan tarian sampai akhir. Kamu memperhatikan, berani coba, lalu memperbaiki kesalahan. Itu usaha."},
{who:"Mikayla",text:"Kalau nanti yang lain lebih cepat bisa? Aku nggak mau jadi yang paling ketinggalan."},
{who:"Chevyta",text:"Akan selalu ada yang lebih cepat di satu hal dan lebih lambat di hal lain. Kamu belajar untuk dirimu, bukan untuk mengalahkan cermin."},
{who:"narasi",text:"Mikayla mengangguk, walau ia belum sepenuhnya percaya. Di sekolah, nilai dan urutan sering terasa penting. Di sanggar, ia ingin terlihat mampu, apalagi setelah tes mendadak itu."},
{who:"narasi",text:"Ia teringat betisnya yang pegal karena berdiri terlalu lama. Ibu benar soal duduk, tetapi mengakuinya sekarang terasa seperti kalah debat kecil.",jika:"paksa_sejak_awal"},
{who:"narasi",text:"Chevyta merapikan selimut dan mematikan lampu meja. Sebelum keluar, ia mengingatkan Mikayla untuk tidur cukup karena besok tetap hari sekolah, bukan hari libur penari baru."},
{who:"Mikayla",text:"Penari baru. Kedengarannya bagus juga."},
{who:"Chevyta",text:"Penari baru juga butuh tidur. Selamat malam, Kayla."},
{choice:{prompt:"Sebelum tidur, Mikayla memilih...",options:[
{text:"Mengulang urutan di kepala sebentar lalu tidur",arah:"sehat",effects:{mental:4,fisik:3,motivasi:3},flag:"tidur_cukup_awal",response:[{who:"narasi",text:"Mikayla membayangkan urutannya sekali, tersenyum pada bagian yang tadi terlambat, lalu memejamkan mata."},{who:"narasi",text:"Dalam mimpinya, selendang melengkung pelan dan tidak ada yang menuntutnya sempurna. Ia tidur nyenyak."},{who:"Mikayla",text:"Besok belajar lagi. Pelan-pelan juga sampai."}]},
{text:"Mengabaikan jadwal dan berharap besok masih ingat",arah:"abaikan",effects:{kelompok:-4,pelatih:-4,motivasi:-3},response:[{who:"narasi",text:"Mikayla membiarkan jadwal miring di dinding dan tidak menyiapkan apa pun. Ia merasa semangat hari ini akan mengurus semuanya besok."},{who:"Chevyta",text:"Besok pagi jangan panik mencari barang ya. Ibu sudah ingatkan."},{who:"Mikayla",text:"Iya, Bu. Pasti ingat. Mungkin."}]},
{text:"Berdebat karena ingin latihan lagi malam itu juga",arah:"konflik",effects:{ibu:-6,mental:-5,fisik:-2},response:[{who:"Mikayla",text:"Sebentar saja, Bu. Aku cuma mau coba putarannya di kamar. Kenapa semua dilarang? "},{who:"Chevyta",text:"Karena kamar sempit, kamu capek, dan besok sekolah. Tidak semua keinginan harus dituruti malam ini."},{who:"narasi",text:"Mikayla berbalik menghadap dinding. Ia kesal, tetapi beberapa menit kemudian kantuk membuktikan Ibu tidak sepenuhnya salah."}]}
]}},
{who:"narasi",text:"Di luar jendela, suara kendaraan masih lewat sesekali. Di dalam kamar yang gelap, Mikayla membayangkan cermin sanggar, tepukan Kak Lia, tawa Rani, dan wajah Ibu yang berusaha terlihat tenang padahal ikut tegang. Semua gambar itu terasa dekat, seperti halaman pertama buku yang belum ia ketahui tebalnya."},
{who:"narasi",text:"Ia belum tahu tentang latihan yang melelahkan, panggung pertama, rasa jenuh, atau keputusan-keputusan sulit yang menunggu. Malam itu yang ia tahu hanya satu hal sederhana: ia ingin kembali, berdiri di barisan pemula, dan membuktikan bahwa tes mendadak tadi bukan sekadar keberuntungan."},
{who:"narasi",text:"Awalnya ia hanya melihat. Kini nama Mikayla tercatat di Kelompok 1, dan sebuah perjalanan panjang dimulai dari tes hafalan yang tidak pernah ia rencanakan."}
]}
]},
{id:2,title:"Tiga Bulan yang Mengubah Segalanya",subtitle:"Dari Kelompok 1 menuju Kelompok 2 Mahir",scenes:[
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Latihan resmi pertama ternyata tidak dimulai dengan tarian penuh. Kak Lia meminta Kelompok 1 berdiri tegak, mengatur bahu, dan merasakan tumpuan kaki. Mikayla menatap cermin dengan bingung, karena berdiri saja ternyata bisa salah."},
{who:"Kak Lia",text:"Tari tradisional bukan cuma hafal urutan. Ada sikap badan, arah pandangan, tenaga tangan, dan rasa. Kita bangun dasarnya dulu."},
{who:"Mikayla",text:"Kalau aku sudah hafal Sirih Kuning, kenapa mulai dari berdiri lagi, Kak?"},
{who:"Kak Lia",text:"Karena rumah yang atapnya bagus tetap butuh fondasi. Kamu mau menari kuat atau cuma terlihat cepat di awal?"},
{who:"narasi",text:"Di sebelah Mikayla, Salsa membetulkan jepit rambutnya dengan gerakan sangat rapi. Ia membawa botol minum, handuk kecil, dan jepit cadangan dalam kantong bening, seperti petugas logistik sanggar."},
{who:"Salsa",text:"Aku Salsa. Rani bilang kamu lolos karena hafalan. Dia juga bilang lantainya keren, tapi itu jangan dipercaya."},
{who:"Mikayla",text:"Aku Mikayla. Kamu selalu bawa jepit sebanyak itu?"},
{who:"Salsa",text:"Rani menghilangkan tiga dalam seminggu. Ini bukan hobi, ini tindakan darurat."},
{who:"narasi",text:"Pemanasan dimulai dari leher, bahu, pinggang, sampai pergelangan kaki. Beberapa anak mengeluh bosan. Mikayla ingin segera musik diputar, tetapi ia melihat anak yang lebih mahir pun melakukan pemanasan tanpa bercanda berlebihan."},
{who:"narasi",text:"Kak Lia berjalan di antara barisan, membetulkan dagu yang terlalu turun dan bahu yang tegang. Sentuhannya ringan, instruksinya jelas. Mikayla mulai paham bahwa detail kecil bisa mengubah seluruh gerakan."},
{who:"narasi",text:"Ia teringat keinginannya mengulang tes sampai sempurna. Di sini, kesempurnaan ternyata dimulai dari hal yang jauh lebih membosankan: berdiri dengan benar.",jika:"ingin_sempurna"},
{choice:{prompt:"Dasar latihan terasa lambat. Mikayla memilih...",options:[
{text:"Mengikuti pemanasan dan koreksi dengan sabar",arah:"sehat",effects:{fisik:4,pelatih:3,mental:3},flag:"dasar_kuat",response:[{who:"narasi",text:"Mikayla menahan keinginan terburu-buru dan mengikuti setiap hitungan. Badannya terasa lebih siap ketika musik akhirnya dimulai."},{who:"Kak Lia",text:"Bagus. Kamu mendengarkan badanmu, bukan cuma mengejar gerakan."},{who:"Mikayla",text:"Ternyata berdiri benar itu capek juga ya, Kak. Tapi aku ngerti maksudnya."}]},
{text:"Melompat ke gerakan sulit saat pelatih tidak melihat",arah:"paksa",effects:{fisik:-7,mental:-3,motivasi:2},flag:"lompat_dasar",response:[{who:"narasi",text:"Mikayla mencoba putaran cepat sebelum tumpuannya siap. Ia tidak jatuh, tetapi pergelangan kakinya terasa tidak nyaman."},{who:"Salsa",text:"Kamu itu baru hari pertama, bukan sedang dikejar waktu. Pelan-pelan dong."},{who:"Mikayla",text:"Aku cuma coba. Nggak sakit kok. Sedikit aneh saja."}]},
{text:"Mengeluh keras bahwa latihan dasar membuang waktu",arah:"konflik",effects:{mental:-5,pelatih:-3},response:[{who:"Mikayla",text:"Kalau cuma berdiri, di rumah juga bisa. Kapan narinya?"},
{who:"Kak Lia",text:"Kalau dasarnya kamu remehkan, gerakan besar nanti yang menagih. Kamu boleh bosan, tapi tetap hormati proses."},{who:"narasi",text:"Wajah Mikayla memanas. Ia tidak suka ditegur di depan teman baru, walau sebenarnya ia tahu Kak Lia tidak berteriak atau mempermalukannya."}]}
]}},
{who:"narasi",text:"Ketika musik akhirnya berbunyi, gerakan sederhana terasa berbeda. Tangan yang tadinya kaku mulai mengikuti napas. Mikayla tersenyum kecil, bukan karena sudah hebat, melainkan karena tubuhnya mulai mengerti bahasa baru."}
]},
{bg:"sanggar",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"lelah"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Minggu-minggu berikutnya tidak selalu menyenangkan. Ada gerakan tangan yang terlihat mudah di cermin, tetapi terasa seperti mengikat tali sepatu dengan mata tertutup ketika dilakukan bersama langkah kaki."},
{who:"Mikayla",text:"Kenapa kalau tanganku benar, kakiku salah? Kalau kakiku benar, tanganku kayak lupa tugas?"},
{who:"Rani",text:"Itu namanya kerja sama tubuh yang belum rapat. Nanti juga mereka baikan."},
{who:"Salsa",text:"Coba pisahkan dulu. Kaki saja empat hitungan, tangan saja empat hitungan, baru gabung."},
{who:"narasi",text:"Mikayla memperhatikan anak lain yang tampak lancar. Ia lupa bahwa mereka mulai lebih dulu. Perbandingan itu membuat latihan terasa lebih berat daripada gerakan apa pun."},
{who:"Kak Lia",text:"Jangan lihat cermin untuk menghakimi diri. Lihat untuk mendapat informasi. Bahu turun, pandangan ke depan, napas jangan ditahan."},
{who:"Mikayla",text:"Kakak tahu dari mana aku menahan napas?"},
{who:"Kak Lia",text:"Wajahmu seperti sedang menyelam tanpa kolam."},
{who:"narasi",text:"Rani tertawa sampai harus duduk. Salsa menyodorkan air minum Mikayla tanpa banyak bicara. Persahabatan di sanggar sering berbentuk hal kecil: mengingatkan hitungan, meminjamkan jepit, atau tidak menertawakan kesalahan yang sedang terasa besar."},
{who:"narasi",text:"Namun Mikayla tetap gemas. Hafalannya cepat, tetapi kelembutan gerakan membutuhkan pengulangan. Ia ingin hasil hari ini juga, padahal tubuh belajar dengan jadwalnya sendiri."},
{choice:{prompt:"Gerakan tangan dan kaki belum menyatu. Apa yang Mikayla lakukan?",options:[
{text:"Memecah gerakan dan berlatih bertahap bersama Salsa",arah:"sehat",effects:{kelompok:4,mental:3,motivasi:3},flag:"belajar_bertahap",response:[{who:"narasi",text:"Mereka menghitung pelan-pelan di sudut ruangan. Setelah beberapa kali, tangan dan kaki Mikayla akhirnya bertemu pada ketukan yang sama."},{who:"Salsa",text:"Nah! Jangan langsung senang berlebihan, nanti kakimu kaget lagi."},{who:"Mikayla",text:"Aku senang dengan tenang. Sangat tenang. Yeay kecil saja."}]},
{text:"Melewatkan bagian sulit dan hanya mengulang yang mudah",arah:"abaikan",effects:{pelatih:-5,kelompok:-5,motivasi:-2},flag:"hindari_sulit",response:[{who:"narasi",text:"Mikayla terlihat lancar karena selalu melompati transisi yang belum ia kuasai. Kak Lia menyadarinya dari cermin."},{who:"Kak Lia",text:"Bagian yang dihindari tidak hilang, Mikayla. Ia menunggu di tengah tarian."},{who:"Mikayla",text:"Iya, Kak. Dia memang nunggu sambil melotot."}]},
{text:"Mengulang tanpa istirahat sampai tangan gemetar",arah:"paksa",effects:{fisik:-8,mental:-4,motivasi:3},flag:"ulang_tanpa_jeda",response:[{who:"narasi",text:"Pengulangan kesepuluh justru lebih buruk dari yang kelima. Bahu Mikayla naik, napasnya pendek, dan kesalahannya bertambah."},{who:"Rani",text:"Berhenti dulu. Kamu bukan kipas angin, tidak harus muter terus."},{who:"Mikayla",text:"Kalau berhenti, nanti aku makin ketinggalan."}]}
]}},
{who:"narasi",text:"Di akhir latihan, Kak Lia mengingatkan semua anak untuk pendinginan. Mikayla mulai mencatat koreksi di buku kecil: napas, tumpuan, pandangan. Tiga kata sederhana yang ternyata harus diingat setiap hari."}
]},
{bg:"sekolah-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sekolah tidak ikut melambat hanya karena Mikayla punya sanggar. Ada pekerjaan rumah, ulangan, dan pagi-pagi ketika ia ingin tidur lima menit lagi yang selalu berubah menjadi lima belas menit."},
{who:"Chevyta",text:"Kayla, tas sanggar disiapkan malam ini. Besok jangan cari-cari kaus kaki sambil Ibu sudah pegang kunci."},
{who:"Mikayla",text:"Iya, Bu. Tapi tugas matematikanya banyak. Kalau aku latihan, nanti ngerjainnya malam."},
{who:"Chevyta",text:"Makanya kita atur. Pulang sekolah makan dan istirahat, tugas yang paling penting dulu, baru sanggar. Televisi bisa menunggu."},
{who:"Mikayla",text:"Televisi selalu yang dikorbankan. Dia tidak salah apa-apa."},
{who:"Chevyta",text:"Kamu juga tidak salah. Ini namanya memilih. Semua orang yang punya kegiatan harus memilih."},
{who:"narasi",text:"Chevyta tidak selalu lembut. Kadang ia terdengar seperti manajer jadwal yang sangat tegas. Tetapi ia juga yang menyiapkan bekal, menjemput saat hujan, dan mendengarkan cerita tentang jepit rambut Rani yang hilang lagi."},
{who:"narasi",text:"Janji Mikayla pada hari pertama kembali terasa nyata. Mengatur jadwal bukan kalimat manis di depan pelatih, melainkan pekerjaan kecil yang harus diulang setiap minggu.",jika:"janji_jadwal"},
{who:"narasi",text:"Suatu sore Mikayla lupa membawa handuk dan datang dengan rambut belum rapi. Ia menyalahkan pagi yang buru-buru, padahal malam sebelumnya ia memilih bermain lebih lama."},
{who:"Chevyta",text:"Ibu bisa bantu ingatkan, tapi ini kegiatanmu. Tanggung jawabnya juga pelan-pelan harus jadi milikmu."},
{choice:{prompt:"Jadwal sekolah dan sanggar mulai padat.",options:[
{text:"Membuat daftar perlengkapan dan jadwal bersama Ibu",arah:"sehat",effects:{ibu:5,mental:4,motivasi:3},flag:"daftar_perlengkapan",response:[{who:"narasi",text:"Mereka menempel daftar di lemari: pakaian latihan, air, handuk, jepit, buku koreksi. Mikayla menambahkan gambar selendang kecil di sudutnya."},{who:"Chevyta",text:"Nah, kalau lupa, daftarnya yang menegur. Ibu bisa hemat suara."},{who:"Mikayla",text:"Daftarnya galak juga ya, Bu. Hurufnya besar semua."}]},
{text:"Menyalahkan Ibu setiap ada barang tertinggal",arah:"konflik",effects:{ibu:-7,mental:-4},response:[{who:"Mikayla",text:"Ibu kan bisa ingatkan lebih keras. Kenapa aku yang dimarahi?"},
{who:"Chevyta",text:"Ibu tidak marah, Ibu mengingatkan. Tapi kalau semua salah Ibu, kamu belajar apa?"},
{who:"narasi",text:"Mikayla diam sepanjang jalan. Ia tahu Ibu ada benarnya, dan justru itu yang membuat kesalnya bertahan lebih lama."}]},
{text:"Membiarkan tugas menumpuk demi memikirkan tari",arah:"abaikan",effects:{kelompok:-4,pelatih:-4,mental:-5},response:[{who:"narasi",text:"Di sanggar pikiran Mikayla melayang ke tugas yang belum selesai. Ia melewatkan hitungan dan menabrak barisan di sebelahnya."},{who:"Kak Lia",text:"Badan di sini, pikiran di mana? Selesaikan urusan lain supaya latihanmu utuh."},{who:"Mikayla",text:"Pikiranku lagi di matematika, Kak. Dia nggak mau pulang."}]}
]}},
{who:"narasi",text:"Perlahan ritme hidupnya berubah. Hari latihan menjadi penanda minggu, seperti ketukan yang membuat hari-hari lain terasa tersusun. Mikayla belum mahir, tetapi ia tidak lagi merasa sebagai tamu di sanggar."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Memasuki bulan kedua, Kak Lia mulai memberi koreksi lebih rinci. Bukan hanya urutan, tetapi bagaimana selendang ditarik, kapan pandangan berubah, dan bagaimana senyum tidak boleh terlihat dipaksakan."},
{who:"Kak Lia",text:"Tari Betawi punya keceriaan dan keluwesan. Wajahmu jangan seperti sedang mengerjakan soal cerita."},
{who:"Mikayla",text:"Aku konsentrasi, Kak. Kalau senyum, nanti hitungannya hilang."},
{who:"Rani",text:"Hitunganmu pemalu ya, dilihat senyum langsung kabur."},
{who:"Kak Lia",text:"Awalnya memang begitu. Lama-lama tubuh ingat, jadi wajah bisa bercerita. Itu sebabnya latihan dasar penting."},
{who:"narasi",text:"Mikayla mencoba lagi. Pada putaran pertama ia masih kaku. Pada putaran berikutnya bahunya lebih rileks. Ia bahkan sempat tersenyum sungguhan ketika Rani salah arah lalu berpura-pura itu variasi baru."},
{who:"narasi",text:"Kak Lia tidak memuji berlebihan. Ia hanya mengangguk dan menulis sesuatu. Bagi Mikayla, anggukan kecil itu terasa seperti medali yang tidak boleh ia pamerkan."},
{who:"Mikayla",text:"Kak, kalau aku sudah bisa bagian ini, boleh belajar yang lebih sulit?"},
{who:"Kak Lia",text:"Boleh, kalau yang ini stabil, bukan cuma berhasil sekali. Penari dinilai dari konsistensi, bukan keberuntungan."},
{who:"narasi",text:"Kata konsistensi menempel di kepala Mikayla. Ia mulai datang lebih siap, memperhatikan koreksi teman, dan mengulang di rumah secukupnya. Kadang ia tetap bosan, tetapi bosan tidak lagi otomatis berarti berhenti."},
{choice:{prompt:"Kak Lia menuntut konsistensi, bukan sekadar cepat bisa.",options:[
{text:"Berlatih teratur dan mencatat koreksi tiap pertemuan",arah:"sehat",effects:{pelatih:5,motivasi:4,mental:3},flag:"konsisten",response:[{who:"narasi",text:"Buku kecil Mikayla penuh catatan singkat dan coretan. Ia bisa melihat kesalahan yang dulu sering muncul kini mulai jarang."},{who:"Kak Lia",text:"Ini yang Kakak maksud. Kamu tidak menunggu mood bagus untuk belajar."},{who:"Mikayla",text:"Moodku kadang masih tidur, Kak, tapi kakiku datang."}]},
{text:"Menambah latihan sendiri jauh melebihi porsi",arah:"paksa",effects:{fisik:-8,mental:-3,motivasi:4},flag:"porsi_berlebih",response:[{who:"narasi",text:"Di rumah Mikayla mengulang sampai keringat membasahi kaus. Keesokan harinya betisnya kaku dan gerakannya malah tidak luwes."},{who:"Chevyta",text:"Kamu kira badan bisa disuruh lembur tanpa protes? Istirahat juga latihan."},{who:"Mikayla",text:"Aku cuma mau cepat stabil, Bu."}]},
{text:"Berhenti memperhatikan saat koreksi diberikan ke teman",arah:"abaikan",effects:{pelatih:-6,kelompok:-5},response:[{who:"narasi",text:"Mikayla mengobrol ketika Kak Lia menjelaskan arah pandangan. Beberapa menit kemudian ia melakukan kesalahan yang persis sama."},{who:"Kak Lia",text:"Koreksi untuk temanmu juga ilmu untuk kamu. Sanggar bukan ruang tunggu giliran."},{who:"Mikayla",text:"Maaf, Kak. Aku dengarkan sekarang."}]}
]}},
{who:"narasi",text:"Sore itu hujan turun setelah latihan. Anak-anak menunggu jemputan sambil berbagi cerita sekolah. Mikayla merasa sanggar bukan hanya tempat belajar gerak, tetapi tempat ia belajar menjadi bagian dari kelompok."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Tidak semua hari berjalan mulus. Suatu malam Mikayla pulang dengan wajah kusut karena koreksinya terasa banyak. Ia meletakkan tas terlalu keras, lalu duduk tanpa menyentuh makan malam."},
{who:"Chevyta",text:"Tasnya tidak salah. Cerita dulu, baru makan. Ada apa di sanggar?"},
{who:"Mikayla",text:"Aku ditegur terus. Bahu, kaki, senyum. Kayaknya semua bagianku salah."},
{who:"Chevyta",text:"Atau pelatihmu melihat kamu bisa lebih baik, jadi dia tidak membiarkanmu asal bisa."},
{who:"Mikayla",text:"Ibu selalu membela Kak Lia."},
{who:"Chevyta",text:"Tidak selalu. Tapi Ibu juga tidak akan membela kamu kalau kamu sedang tidak adil menilai diri sendiri."},
{who:"narasi",text:"Kalimat itu membuat Mikayla terdiam. Chevyta bukan ibu yang selalu berkata semua akan mudah. Kadang ia terlalu cepat memberi nasihat ketika Mikayla hanya ingin didengar. Tetapi malam itu ia akhirnya duduk dan menunggu."},
{who:"Mikayla",text:"Aku capek, Bu. Bukan mau berhenti. Cuma capek dan kesal karena belum bisa seperti yang kubayangkan."},
{who:"Chevyta",text:"Itu boleh. Capek tidak harus langsung jadi keputusan besar. Makan, mandi, tidur. Besok kita lihat lagi."},
{who:"narasi",text:"Mikayla mengangguk. Ia teringat bagian sulit yang pernah ia hindari dan bagaimana bagian itu tetap menunggunya. Menghadapi rasa capek ternyata mirip: tidak bisa dilompati begitu saja.",jika:"hindari_sulit"},
{who:"narasi",text:"Di dapur, bau makanan hangat membuat perutnya berbunyi. Rani pasti akan menyebut itu musik pengiring baru. Mikayla tersenyum tipis meski matanya masih berat."},
{choice:{prompt:"Mikayla lelah dan merasa semua koreksi menumpuk.",options:[
{text:"Mengakui lelah, makan, dan tidur cukup",arah:"sehat",effects:{fisik:5,mental:4,ibu:4},flag:"mengakui_lelah",response:[{who:"narasi",text:"Setelah makan dan mandi, masalahnya tidak hilang, tetapi ukurannya mengecil. Mikayla tidur tanpa membawa sanggar ke dalam mimpi yang tegang."},{who:"Chevyta",text:"Besok kalau masih berat, cerita lagi. Jangan tunggu meledak."},{who:"Mikayla",text:"Iya, Bu. Makasih sudah dengarkan, bukan cuma ceramah."}]},
{text:"Memaksa latihan lagi setelah makan malam",arah:"paksa",effects:{fisik:-8,mental:-5,motivasi:2},flag:"latihan_saat_lelah",response:[{who:"narasi",text:"Gerakannya kacau karena tubuhnya sudah minta berhenti. Setiap kesalahan terasa seperti bukti bahwa ia tidak berbakat."},{who:"Chevyta",text:"Sudah. Ini bukan disiplin lagi, ini menyiksa diri karena kesal."},{who:"Mikayla",text:"Aku cuma mau membuktikan aku bisa."}]},
{text:"Membentak Ibu dan mengunci diri di kamar",arah:"konflik",effects:{ibu:-7,mental:-6},response:[{who:"Mikayla",text:"Ibu nggak ngerti! Ibu kan nggak pernah ditegur di depan semua orang!"},
{who:"Chevyta",text:"Mungkin Ibu tidak tahu rasanya persis. Tapi membentak tidak membuat Ibu lebih mengerti."},{who:"narasi",text:"Pintu kamar tertutup. Di baliknya Mikayla menangis sebentar, lalu merasa bersalah karena makanan di meja mulai dingin."}]}
]}},
{who:"narasi",text:"Keesokan harinya dunia tidak berubah total. Koreksi masih ada, sekolah masih pagi, dan latihan tetap menuntut tenaga. Tetapi Mikayla kembali datang, dan itu adalah bentuk keberanian yang sunyi."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"pelatih",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sekitar tiga bulan sejak sore ia hanya ingin melihat, Kak Lia meminta Mikayla tinggal sebentar setelah latihan. Jantung Mikayla langsung berlari lebih cepat daripada musik apa pun."},
{who:"Mikayla",text:"Aku salah apa, Kak? Tadi putaranku sudah lebih rapi. Bahuku juga tidak naik terlalu banyak."},
{who:"Kak Lia",text:"Kamu tidak dipanggil karena salah. Kakak sudah memperhatikan perkembanganmu dari minggu ke minggu."},
{who:"narasi",text:"Salsa dan Rani berpura-pura merapikan tas sangat lambat di dekat pintu. Penyamaran mereka buruk sekali, tetapi Kak Lia membiarkannya."},
{who:"Kak Lia",text:"Hafalanmu cepat, dasarmu membaik, dan kamu mau menerima koreksi. Mulai latihan berikutnya, kamu naik ke Kelompok 2 Mahir."},
{who:"Mikayla",text:"Tanpa ujian kenaikan, Kak? Aku belum tes lagi. Aku kira harus tampil sendiri dulu."},
{who:"Kak Lia",text:"Tidak ada ujian kenaikan untuk ini. Penilaiannya dari prosesmu selama kurang lebih tiga bulan. Kamu siap belajar bersama kelompok mahir."},
{who:"narasi",text:"Mikayla menatap cermin. Anak yang sama berdiri di sana, tetapi sikapnya lebih tegak. Ia ingin berteriak senang, lalu teringat harus terlihat seperti penari mahir yang tenang. Usaha itu hanya bertahan dua detik."},
{who:"Rani",text:"Aku tahu! Maksudku, aku tidak menguping. Aku cuma kebetulan mendengar dengan sangat jelas."},
{who:"Salsa",text:"Selamat, Kayla. Jangan lupakan kami kalau sudah mahir. Dan jangan hilangkan jepit."},
{who:"narasi",text:"Chevyta yang baru tiba mendengar kabar itu dari pintu. Wajahnya berubah dari lelah menjadi bangga, lalu cepat-cepat kembali praktis karena hujan mulai turun dan mereka harus pulang."},
{choice:{prompt:"Mikayla naik Kelompok 2 Mahir tanpa ujian. Ia menyikapinya...",options:[
{text:"Bersyukur dan bertanya tanggung jawab barunya",arah:"sehat",effects:{pelatih:4,kelompok:4,motivasi:5,mental:3},flag:"naik_dengan_rendah_hati",response:[{who:"Mikayla",text:"Terima kasih, Kak. Di Kelompok 2 aku harus lebih siap apa saja? Aku nggak mau cuma senang lalu kaget."},{who:"Kak Lia",text:"Tempo lebih cepat, detail lebih banyak, dan kamu harus menjaga badan. Kita jalani satu-satu."},{who:"Chevyta",text:"Ibu bangga. Bukan cuma karena naik, tapi karena kamu bertanya begitu."}]},
{text:"Mengabaikan teman lama karena merasa sudah di atas mereka",arah:"abaikan",effects:{kelompok:-7,pelatih:-4,mental:-2},flag:"sombong_naik",response:[{who:"Mikayla",text:"Nanti aku latihannya beda, jadi mungkin nggak bisa sering bareng kalian."},{who:"Salsa",text:"Oh. Ya sudah. Semoga kelompok mahir punya jepit cadangan sendiri."},{who:"narasi",text:"Kata-kata itu keluar lebih dingin dari maksud Mikayla. Senyum Rani mengecil, dan kemenangan sore itu mendadak terasa kurang lengkap."}]},
{text:"Menuntut Ibu membelikan banyak hal sebagai hadiah",arah:"konflik",effects:{ibu:-6,mental:-4},response:[{who:"Mikayla",text:"Aku sudah mahir, Bu. Masa nggak ada hadiah besar? Teman-teman pasti dapat."},{who:"Chevyta",text:"Ibu bangga, tapi kenaikan bukan alat untuk menagih belanja. Kita rayakan secukupnya."},{who:"narasi",text:"Mikayla cemberut. Ia sebenarnya hanya ingin kabar itu terasa istimewa, tetapi caranya membuat Ibu kecewa."}]}
]}},
{who:"narasi",text:"Dalam perjalanan pulang, Mikayla mengulang kabar itu berkali-kali sampai Chevyta tertawa. Ia menceritakan koreksi pertama, gerakan yang dulu terasa mustahil, dan bagaimana Kak Lia menilai proses, bukan hanya satu hari ujian. Untuk pertama kalinya, usaha yang tidak terlihat oleh penonton terasa sama pentingnya dengan gerakan di depan cermin."},
{who:"narasi",text:"Malam itu buku koreksinya mendapat halaman baru. Di bagian atas ia menulis Kelompok 2 Mahir dengan huruf besar, lalu di bawahnya ia menambahkan pengingat yang lebih kecil: pemanasan, napas, dengarkan koreksi, jangan sombong. Ia menatap tulisan itu lama sebelum mematikan lampu."},
{who:"narasi",text:"Tiga bulan mengubah banyak hal: cara Mikayla berdiri, mendengar musik, mengatur waktu, dan memandang dirinya. Namun Kelompok 2 Mahir bukan garis akhir. Itu pintu menuju panggung yang sesungguhnya."}
]}
]},
{id:3,title:"Panggung Pertama",subtitle:"Lomba di Wali Kota Jakarta Timur",scenes:[
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Kabar lomba disampaikan setelah latihan, ketika semua anak masih berkeringat dan berebut duduk dekat kipas. Kak Lia menunggu ruangan tenang, lalu menyebut nama-nama yang akan dipersiapkan untuk tampil."},
{who:"Kak Lia",text:"Kita akan ikut lomba tari di Wali Kota Jakarta Timur. Ini pengalaman panggung pertama untuk beberapa dari kalian, termasuk Mikayla."},
{who:"narasi",text:"Mikayla menunjuk dirinya sendiri, seolah mungkin ada Mikayla lain yang bersembunyi di balik cermin. Rani mengangguk cepat, Salsa langsung membuka catatan perlengkapan seperti bendahara ekspedisi."},
{who:"Mikayla",text:"Aku, Kak? Di depan juri? Di gedung besar? Kalau aku lupa gerakan bagaimana?"},
{who:"Kak Lia",text:"Kita latihan supaya tubuhmu ingat. Gugup boleh, panik kita kelola. Lomba pertama bukan untuk membuktikan kamu sempurna."},
{who:"Rani",text:"Aku akan bawa permen. Bukan buat juri, buat kita sesudah tampil. Jangan salah paham."},
{who:"Salsa",text:"Dan aku bawa jepit, peniti, tisu, air. Rani, permenmu jangan ditaruh dekat kostum."},
{who:"narasi",text:"Tawa teman-temannya membantu, tetapi kata lomba tetap berputar di kepala Mikayla. Selama ini cermin adalah penonton paling galak. Sekarang akan ada orang sungguhan, lampu, pengeras suara, dan urutan tampil."},
{who:"narasi",text:"Kak Lia menjelaskan jadwal persiapan dengan tenang. Tidak ada janji hasil, tidak ada ancaman. Yang ditekankan adalah kekompakan, ketepatan, kesopanan kostum sesuai umur, dan keberanian menyelesaikan tarian."},
{who:"narasi",text:"Mikayla teringat halaman buku koreksinya: pemanasan, napas, dengarkan koreksi, jangan sombong. Ia menambahkan satu kata baru dalam hati, yaitu berani.",jika:"naik_dengan_rendah_hati"},
{who:"narasi",text:"Salsa masih sedikit menjaga jarak sejak Mikayla naik kelompok. Kabar lomba membuat mereka harus bekerja sama lagi, dan Mikayla sadar kata-kata dingin tidak hilang hanya karena waktu lewat.",jika:"sombong_naik"},
{choice:{prompt:"Mikayla dipilih untuk lomba pertama. Reaksinya...",options:[
{text:"Bertanya jadwal dan apa yang harus dipersiapkan",arah:"sehat",effects:{pelatih:4,mental:3,motivasi:4},flag:"siap_lomba",response:[{who:"Mikayla",text:"Latihannya hari apa saja, Kak? Aku mau bilang Ibu dari sekarang supaya jadwal sekolah bisa diatur."},{who:"Kak Lia",text:"Bagus. Persiapan yang jelas membuat gugup lebih kecil. Nanti Kakak beri catatannya."},{who:"narasi",text:"Mikayla masih deg-degan, tetapi deg-degan yang punya jadwal terasa lebih bisa dihadapi."}]},
{text:"Berjanji akan latihan dua kali lebih keras dari semua orang",arah:"paksa",effects:{fisik:-6,mental:-4,motivasi:4},flag:"janji_terlalu_keras",response:[{who:"Mikayla",text:"Aku akan latihan paling keras. Kalau perlu, aku ulang sampai tidak ada salah sedikit pun."},{who:"Kak Lia",text:"Yang Kakak butuhkan penari yang siap, bukan penari yang kehabisan tenaga sebelum tampil."},{who:"narasi",text:"Mikayla mengangguk, tetapi ambisinya sudah menyalakan mesin yang sulit dimatikan."}]},
{text:"Menolak karena takut, lalu menyalahkan pelatih memilihnya",arah:"konflik",effects:{mental:-6,pelatih:-3},response:[{who:"Mikayla",text:"Kenapa harus aku? Kakak tahu aku baru naik kelompok. Nanti kalau salah, aku yang malu."},{who:"Kak Lia",text:"Kamu boleh takut, tapi jangan anggap kepercayaan sebagai hukuman. Kita bicara setelah kamu tenang."},{who:"narasi",text:"Mikayla menunduk. Ia sebenarnya ingin tampil, hanya ingin jaminan bahwa tidak akan gagal."}]}
]}},
{who:"narasi",text:"Di perjalanan pulang, kabar itu ia simpan sampai pintu rumah, lalu meledak menjadi cerita panjang. Chevyta mendengarkan sambil melepas tasnya, antara bangga dan langsung memikirkan izin, transportasi, serta makan pagi."}
]},
{bg:"sanggar",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"tekad"},{id:"salsa",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Persiapan lomba membuat latihan terasa berbeda. Formasi harus rapi, jarak antarpenari diukur, dan gerakan yang biasanya cukup baik kini diulang agar benar-benar serempak. Satu tangan terlambat terlihat jelas."},
{who:"Kak Lia",text:"Lihat teman di sampingmu tanpa menoleh penuh. Kalian satu gambar, bukan tiga orang yang kebetulan menari di ruangan sama."},
{who:"Rani",text:"Aku gambar yang paling berkeringat, Kak."},
{who:"Salsa",text:"Kamu juga gambar yang jepitnya hampir jatuh. Sini, kubetulkan."},
{who:"narasi",text:"Mikayla menghafal posisi dengan cepat, tetapi ekspresinya kembali kaku setiap kali memikirkan juri. Ia menari seperti sedang menjaga gelas penuh di atas kepala."},
{who:"Kak Lia",text:"Mikayla, senyumnya mana? Tari ini ceria. Kamu terlihat seperti sedang menagih utang pada musik."},
{who:"Mikayla",text:"Aku takut salah, Kak. Kalau senyum, konsentrasiku pecah."},
{who:"Kak Lia",text:"Kita latih sampai senyum bukan tugas tambahan. Napas dulu. Ingat rasa senang waktu pertama bisa gerakan ini."},
{who:"narasi",text:"Mereka mengulang bagian tengah berkali-kali. Kadang Rani terlalu cepat, kadang Mikayla terlalu hati-hati. Salsa yang paling stabil menjadi penanda tempo, meski ia juga lelah dan mulai cerewet soal air minum."},
{who:"narasi",text:"Di sela istirahat, anak-anak membayangkan gedung Wali Kota Jakarta Timur. Ada yang mengira panggungnya sebesar lapangan, ada yang takut mikrofonnya berbunyi nyaring. Ketakutan bersama ternyata lebih ringan daripada ketakutan sendirian."},
{choice:{prompt:"Latihan formasi berulang-ulang. Mikayla memilih...",options:[
{text:"Fokus pada kekompakan dan membantu menghitung tempo",arah:"sehat",effects:{kelompok:5,pelatih:3,mental:3},flag:"kompak_lomba",response:[{who:"narasi",text:"Mikayla mulai merasakan gerakan teman-temannya tanpa harus menoleh. Formasi mereka terasa seperti satu napas panjang."},{who:"Salsa",text:"Nah, tadi enak. Jangan diubah lagi ya, kecuali Rani menemukan jepitnya."},{who:"Rani",text:"Jepitku aman. Untuk sementara."}]},
{text:"Mengabaikan formasi demi terlihat paling menonjol",arah:"abaikan",effects:{kelompok:-7,pelatih:-5},flag:"ingin_menonjol",response:[{who:"narasi",text:"Mikayla memperbesar gerakannya sendiri sampai jaraknya rusak. Di cermin ia memang terlihat, tetapi gambar kelompoknya berantakan."},{who:"Kak Lia",text:"Panggung kelompok bukan tempat mencuri perhatian dari teman. Rapi dulu."},{who:"Mikayla",text:"Maaf, Kak. Aku kebawa semangat."}]},
{text:"Meminta pengulangan terus meski semua sudah lelah",arah:"paksa",effects:{fisik:-8,mental:-4,kelompok:-2},response:[{who:"Mikayla",text:"Sekali lagi. Terus sekali lagi. Kalau kita berhenti sekarang, nanti di panggung bisa lupa."},{who:"Rani",text:"Kalau kita tidak berhenti, di panggung kita tampil sambil tidur berdiri."},{who:"narasi",text:"Kak Lia menghentikan latihan. Mikayla kecewa, walau kakinya sendiri sudah berat."}]}
]}},
{who:"narasi",text:"Latihan ditutup dengan pendinginan dan pengingat tidur cukup. Mikayla pulang membawa lelah yang berbeda: bukan lelah menyerah, melainkan lelah orang yang sedang menuju sesuatu yang penting."}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Hari pengepasan kostum terasa seperti festival kecil. Warna-warna cerah tergantung rapi, selendang dilipat hati-hati, dan setiap anak memastikan kostumnya sopan, nyaman, serta sesuai umur untuk bergerak."},
{who:"Chevyta",text:"Coba jalan, duduk, angkat tangan. Jangan cuma bilang bagus kalau ternyata sempit atau mengganggu."},
{who:"Mikayla",text:"Bu, aku penari, bukan sedang tes baju olahraga."},
{who:"Chevyta",text:"Penari justru bergerak lebih banyak. Kalau kostum tidak nyaman, kamu yang repot di panggung."},
{who:"Salsa",text:"Ibumu benar. Aku pernah jepitnya menusuk sedikit, senyumku langsung berubah jadi senyum menahan rahasia."},
{who:"narasi",text:"Mikayla mencoba beberapa gerakan pelan. Selendangnya melengkung indah, tetapi ikatannya perlu dibetulkan. Chevyta membantu dengan sabar, lalu mundur untuk melihat anaknya dari jauh."},
{who:"Chevyta",text:"Kamu terlihat... besar. Padahal kemarin rasanya masih minta ditemani ke mana-mana."},
{who:"Mikayla",text:"Aku masih mau ditemani kok, Bu. Apalagi nanti di gedung besar. Jangan hilang ya."},
{who:"Chevyta",text:"Ibu tidak hilang. Ibu mungkin sibuk mencari tempat duduk, tapi tidak hilang."},
{who:"narasi",text:"Di cermin ruang ganti, Mikayla melihat dirinya dalam kostum tari Betawi untuk lomba pertama. Ia bukan lagi anak yang mengintip dari pintu sanggar. Namun tangan yang memegang selendang tetap tangan anak kelas empat yang gugup."},
{who:"narasi",text:"Rani masuk sambil mengumumkan jepitnya hilang lagi. Salsa membuka kantong cadangan tanpa menoleh, seperti sulap yang sudah terlalu sering dilakukan sampai tidak perlu musik dramatis."},
{choice:{prompt:"Kostum pertama membuat Mikayla terharu dan gugup.",options:[
{text:"Memastikan kostum nyaman dan berterima kasih pada Ibu",arah:"sehat",effects:{ibu:5,fisik:3,mental:3},flag:"kostum_nyaman",response:[{who:"Mikayla",text:"Bagian ini agak kencang, Bu. Tolong betulkan ya. Makasih sudah bantu dari awal."},{who:"Chevyta",text:"Nah, bilang dari sekarang itu pintar. Di panggung kamu tinggal fokus menari."},{who:"narasi",text:"Setelah dibetulkan, napas Mikayla terasa lega. Hal praktis kadang adalah bentuk kasih sayang paling jelas."}]},
{text:"Marah karena Ibu terus mengatur penampilannya",arah:"konflik",effects:{ibu:-7,mental:-4},response:[{who:"Mikayla",text:"Sudah, Bu. Jangan dibetulkan terus. Aku bisa sendiri, aku bukan anak kecil."},{who:"Chevyta",text:"Kamu memang bisa banyak hal, tapi bantuan bukan berarti Ibu meremehkanmu."},{who:"narasi",text:"Mikayla diam. Ikatannya sebenarnya masih miring, dan gengsi membuat cermin terasa menyebalkan."}]},
{text:"Tidak memeriksa perlengkapan karena sibuk berpose",arah:"abaikan",effects:{kelompok:-5,pelatih:-4,mental:-3},flag:"lupa_periksa",response:[{who:"narasi",text:"Mikayla terlalu senang melihat selendangnya sampai lupa memeriksa tas. Salsa yang menemukan handuknya tertinggal di kursi."},{who:"Salsa",text:"Penari mahir, handukmu hampir ikut lomba sendirian."},{who:"Mikayla",text:"Makasih. Jangan bilang Kak Lia ya."}]}
]}},
{who:"narasi",text:"Kostum dilipat kembali dengan hati-hati. Malam sebelum lomba, rumah terasa lebih sunyi dari biasanya, seolah semua orang menjaga tenaga untuk esok pagi."}
]},
{bg:"walkot",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Gedung Wali Kota Jakarta Timur terlihat besar di mata Mikayla. Orang-orang datang membawa kostum, alat musik, dan kotak rias. Suara pengumuman bercampur dengan langkah anak-anak yang mencari kelompoknya."},
{who:"Mikayla",text:"Bu, gedungnya besar banget. Kalau aku nyasar ke ruangan lain bagaimana?"},
{who:"Chevyta",text:"Makanya jangan lepas dari rombongan. Tasmu pegang, dengarkan Kak Lia, dan kalau bingung tanya petugas."},
{who:"Petugas",text:"Peserta tari silakan registrasi di meja sebelah kanan. Pendamping menunggu di area yang sudah ditentukan ya."},
{who:"narasi",text:"Kak Lia mengurus daftar hadir dengan tenang. Mikayla memperhatikan kelompok lain yang tampak lebih besar dan berpengalaman. Perbandingan lama itu datang lagi, mengenakan kostum yang lebih mengkilap."},
{who:"Rani",text:"Jangan lihat mereka terus. Mereka juga pasti gugup, cuma gugupnya sudah dilatih senyum."},
{who:"Salsa",text:"Kita fokus urutan kita. Minum sedikit, jangan kebanyakan. Dan Rani, jangan hilang."},
{who:"Rani",text:"Aku tidak hilang. Jepitku saja yang suka petualangan."},
{who:"narasi",text:"Chevyta harus menunggu di area pendamping. Perpisahan singkat itu terasa besar bagi Mikayla. Ibu merapikan kerah bajunya sekali lagi, kebiasaan yang tadi ia protes tetapi sekarang ia butuhkan."},
{who:"Chevyta",text:"Ibu di sini. Kamu selesaikan tarianmu, apa pun yang terjadi di tengah. Itu saja tugasmu."},
{who:"narasi",text:"Mikayla mengangguk. Ia ingin bertanya bagaimana jika hasilnya tidak bagus, tetapi Ibu sudah memberi ukuran yang lebih masuk akal: selesaikan, hadir sepenuhnya, dan jaga teman-temanmu."},
{choice:{prompt:"Di gedung lomba, Mikayla mulai membandingkan diri dengan kelompok lain.",options:[
{text:"Kembali ke rombongan dan mengulang urutan dalam hati",arah:"sehat",effects:{mental:4,kelompok:3,motivasi:3},flag:"fokus_rombongan",response:[{who:"narasi",text:"Mikayla menutup mata sebentar dan membayangkan formasi mereka. Suara gedung tidak hilang, tetapi tidak lagi menguasai kepalanya."},{who:"Kak Lia",text:"Bagus. Kamu tahu cara kembali ke dirimu."},{who:"Mikayla",text:"Diriku masih gugup, Kak, tapi sudah ketemu."}]},
{text:"Berlatih penuh di koridor sampai berkeringat",arah:"paksa",effects:{fisik:-8,mental:-4},flag:"habis_sebelum_tampil",response:[{who:"narasi",text:"Mikayla mengulang gerakan besar di tempat sempit sampai napasnya cepat. Kak Lia menghentikannya sebelum tenaganya habis."},{who:"Kak Lia",text:"Pemanasan boleh, tampil sebelum tampil jangan. Simpan badanmu untuk panggung."},{who:"Mikayla",text:"Aku takut lupa kalau diam saja."}]},
{text:"Menghilang dari rombongan untuk melihat peserta lain",arah:"abaikan",effects:{kelompok:-6,pelatih:-6,mental:-3},response:[{who:"narasi",text:"Mikayla berjalan terlalu jauh mengikuti suara musik. Ketika kembali, Salsa sudah panik dan Kak Lia menatapnya tegas."},{who:"Salsa",text:"Kami kira kamu nyasar! Jangan buat lomba pertama jadi misi pencarian."},{who:"Mikayla",text:"Maaf. Aku cuma mau lihat sebentar, ternyata sebentarnya panjang."}]}
]}},
{who:"narasi",text:"Nomor urutan mereka dipanggil untuk bersiap. Mikayla menggenggam selendangnya, merasakan kain itu seperti jangkar kecil di tengah gedung yang ramai."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"tekad"},{id:"rani",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Belakang panggung berbau kayu, bedak, dan ketegangan. Dari celah tirai terlihat cahaya terang dan bayangan penonton. Musik kelompok sebelumnya terdengar jauh, seperti dari dunia lain."},
{who:"Rani",text:"Tanganku dingin. Kalau aku pegang selendang, selendangnya ikut dingin nggak ya?"},
{who:"Salsa",text:"Napas. Empat hitungan masuk, empat keluar. Kayla, kamu juga. Jangan cuma menatap tirai seperti tirai berutang."},
{who:"Mikayla",text:"Aku ingat urutannya. Aku cuma takut kakiku mendadak pura-pura tidak kenal."},
{who:"Kak Lia",text:"Dengarkan Kakak. Kalian sudah latihan. Kalau ada yang meleset, jangan berhenti, jangan saling menyalahkan. Masuk lagi ke musik."},
{who:"narasi",text:"Kata-kata itu mengingatkan Mikayla pada tes Sirih Kuning. Ia pernah terlambat setengah ketukan lalu memperbaikinya sendiri. Pengalaman kecil itu kini menjadi pegangan yang nyata."},
{who:"narasi",text:"Ia teringat tenaganya yang terkuras di koridor. Napasnya harus diatur lebih hati-hati, dan ia menyesal tidak menyimpan tenaga sejak awal.",jika:"habis_sebelum_tampil"},
{who:"narasi",text:"Petugas memberi tanda dua menit lagi. Rani memeriksa jepitnya untuk kesepuluh kali. Salsa mengangguk pada Mikayla, bukan senyum besar, hanya tanda bahwa mereka masuk bersama."},
{who:"Mikayla",text:"Kalau aku salah, jangan tinggalkan aku ya."},
{who:"Salsa",text:"Formasi kita tidak punya tombol tinggalkan teman. Kita selesai sama-sama."},
{choice:{prompt:"Dua menit sebelum tampil, gugup Mikayla memuncak.",options:[
{text:"Bernapas bersama kelompok dan mengingat latihan",arah:"sehat",effects:{mental:5,kelompok:4,fisik:2},flag:"napas_panggung",response:[{who:"narasi",text:"Mereka bernapas dalam hitungan yang sama. Gugup berubah menjadi energi yang lebih terarah, seperti musik sebelum ketukan pertama."},{who:"Rani",text:"Oke. Aku masih takut, tapi takut yang rapi."},{who:"Mikayla",text:"Sama. Takut rapi boleh naik panggung."}]},
{text:"Menekan diri harus sempurna tanpa satu kesalahan",arah:"paksa",effects:{fisik:-6,mental:-7,motivasi:2},flag:"tekanan_sempurna",response:[{who:"narasi",text:"Mikayla mengulang kata jangan salah sampai kata itu justru memenuhi kepalanya. Bahunya menegang sebelum musik dimulai."},{who:"Kak Lia",text:"Lepaskan bahumu. Sempurna bukan syarat untuk berani."},{who:"Mikayla",text:"Aku coba, Kak. Bahuku bandel."}]},
{text:"Menyalahkan Rani karena membuat suasana tegang",arah:"konflik",effects:{kelompok:-5,mental:-6},response:[{who:"Mikayla",text:"Rani, jangan ngomong terus. Kamu bikin aku makin gugup."},{who:"Rani",text:"Maaf. Aku ngomong karena aku juga gugup."},{who:"narasi",text:"Suasana menjadi canggung sesaat. Mikayla menyesal, tetapi petugas sudah memberi tanda masuk."}]}
]}},
{minigame:"ritme",title:"Ritme Panggung Pertama",difficulty:1},
{who:"narasi",text:"Nama kelompok mereka diumumkan. Cahaya panggung menyambut seperti siang yang terlalu terang. Mikayla melangkah masuk, mencari titik posisinya, dan menunggu ketukan pertama."}
]},
{bg:"panggung",chars:[{id:"mikayla-tari-sd",pos:"tengah",expr:"senang"},{id:"rani",pos:"kiri",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Musik dimulai dan tubuh Mikayla bergerak sebelum pikirannya selesai takut. Langkah pertama tepat. Tangan membuka. Selendang melengkung, menangkap cahaya, lalu mengikuti putaran yang sudah dilatih berkali-kali."},
{who:"narasi",text:"Di bagian tengah, ia sempat merasa tempo berlari lebih cepat daripada di sanggar. Ia melirik Salsa sekilas, menemukan ketukan bersama, dan kembali rapi tanpa menghentikan senyum."},
{who:"narasi",text:"Penonton hanya terlihat sebagai bayangan dan wajah-wajah jauh. Ia tidak tahu di mana Ibu duduk, tetapi ia percaya Chevyta ada di sana. Kepercayaan itu cukup untuk membuat dadanya hangat."},
{who:"narasi",text:"Ketika gerakan terakhir selesai, tepuk tangan terdengar seperti hujan di atap seng. Mikayla menahan posisi, lalu keluar panggung dengan kaki gemetar dan senyum yang tidak bisa ia matikan."},
{who:"Rani",text:"Kita selesai! Jepitku juga selesai, masih di kepala! Ini kemenangan pribadi."},
{who:"Salsa",text:"Jangan teriak di belakang panggung. Tapi iya, kita selesai dengan rapi."},
{who:"Kak Lia",text:"Kalian menjaga formasi dan tidak panik. Itu pengalaman pertama yang baik. Hasil lomba urusan juri, proses kalian urusan kita."},
{who:"narasi",text:"Mikayla mencari Ibu di area pendamping. Chevyta berdiri paling depan, memegang botol minum seperti trofi yang sangat praktis. Pelukan mereka singkat karena kostum harus dijaga, tetapi cukup."},
{who:"Chevyta",text:"Ibu lihat kamu sempat tegang di tengah, lalu kamu kembali. Ibu bangga pada bagian itu."},
{who:"Mikayla",text:"Aku kira semua orang lihat aku hampir telat. Ternyata yang penting aku nggak berhenti ya, Bu?"},
{who:"narasi",text:"Hari itu tidak diceritakan sebagai soal gelar atau urutan. Bagi Mikayla, lomba pertama di Wali Kota Jakarta Timur adalah bukti bahwa ia bisa masuk ke cahaya terang dan menyelesaikan tarian bersama teman-temannya."},
{choice:{prompt:"Sesudah panggung pertama, Mikayla memilih mengingat hari itu sebagai...",options:[
{text:"Pengalaman berani yang ingin ia pelajari lagi",arah:"sehat",effects:{mental:5,motivasi:5,ibu:3},flag:"pengalaman_pertama",response:[{who:"Mikayla",text:"Aku mau tahu koreksinya, Kak, tapi hari ini aku senang dulu. Aku beneran tampil."},{who:"Kak Lia",text:"Itu sikap yang sehat. Rayakan, istirahat, baru evaluasi."},{who:"narasi",text:"Mikayla minum air dari Ibu dan tertawa mendengar Rani menceritakan jepitnya seolah anggota tim keempat."}]},
{text:"Mengabaikan evaluasi karena merasa sudah cukup hebat",arah:"abaikan",effects:{pelatih:-6,kelompok:-5,motivasi:-2},response:[{who:"Mikayla",text:"Sudah tampil, berarti aku sudah bisa. Evaluasi nanti saja, mungkin nggak perlu."},{who:"Kak Lia",text:"Panggung pertama itu awal belajar panggung, bukan akhir."},{who:"narasi",text:"Mikayla mengangkat bahu. Rasa bangga yang tidak dijaga bisa berubah menjadi pintu yang tertutup."}]},
{text:"Kesal karena Ibu tidak merekam dari dekat",arah:"konflik",effects:{ibu:-6,mental:-5},response:[{who:"Mikayla",text:"Kenapa Ibu jauh banget? Aku nggak kelihatan jelas dong di foto."},{who:"Chevyta",text:"Ibu duduk di tempat pendamping. Ibu melihatmu, itu yang penting. Jangan rusak hari baikmu sendiri."},{who:"narasi",text:"Mikayla terdiam. Ia tahu Ibu benar, tetapi lelah membuat hal kecil terasa besar."}]}
]}},
{who:"narasi",text:"Sebelum pulang, Kak Lia mengumpulkan mereka sebentar di dekat pintu. Ia tidak membicarakan siapa yang paling bagus atau siapa yang harus malu. Ia hanya mengingatkan bahwa panggung pertama adalah guru yang jujur: ia menunjukkan bagian yang sudah kuat, bagian yang masih goyah, dan betapa pentingnya saling menjaga ketika cahaya terasa terlalu terang."},
{who:"Kak Lia",text:"Besok istirahat dulu. Setelah itu kita evaluasi dengan kepala dingin. Hari ini, bawa pulang rasa berani kalian. Itu tidak bisa diberikan orang lain."},
{who:"narasi",text:"Mikayla menatap teman-temannya yang sudah kembali menjadi anak-anak biasa dengan tas besar dan wajah lelah. Rani mencari camilan, Salsa memeriksa kantong jepitnya, dan Chevyta menunggu sambil memegang air. Keajaiban panggung ternyata berdampingan dengan hal-hal sederhana seperti lapar dan ingin cepat mandi."},
{who:"narasi",text:"Dalam perjalanan pulang, kostum sudah dilipat dan selendang beristirahat di tas. Mikayla tertidur sebentar, masih mendengar tepuk tangan dalam kepalanya. Panggung pertama telah lewat, dan ia ingin kembali lagi."}
]}
]},
{id:4,title:"Panggung yang Tak Terhitung",subtitle:"Tampil lagi, lagi, dan lagi",scenes:[
{bg:"panggung",chars:[{id:"mikayla-tari-sd",pos:"tengah",expr:"senang"},{id:"rani",pos:"kiri",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Setelah panggung pertama, undangan tampil datang seperti musim yang tidak mau berhenti. Ada acara pagi, sore, di dalam gedung, di halaman, dengan panggung besar atau lantai sederhana yang ditandai lakban."},
{who:"narasi",text:"Mikayla awalnya mencoba menghitung. Satu, dua, beberapa, lalu catatannya kacau karena latihan dan sekolah lebih mendesak. Akhirnya ia berhenti menghitung; perform mereka memang sangat banyak, tak terhitung."},
{who:"Rani",text:"Ini tampil yang keberapa ya? Aku merasa jepitku sudah punya pengalaman lebih banyak daripada aku."},
{who:"Salsa",text:"Jepitmu yang sekarang baru. Yang lama hilang, ingat? Jangan buat dia merasa senior."},
{who:"Mikayla",text:"Aku sudah nggak hitung. Yang kuingat cuma tas kostum harus selalu siap dan Ibu selalu tanya sudah makan atau belum."},
{who:"narasi",text:"Pengalaman membuat mereka lebih cepat bersiap. Mereka tahu cara memeriksa selendang, mencari posisi, dan tersenyum meski pengeras suara berdengung. Namun pengalaman juga membawa rasa lelah yang dulu tidak mereka kenal."},
{who:"Kak Lia",text:"Banyak tampil bukan berarti boleh asal. Setiap penonton berhak melihat kalian hadir sepenuhnya, dan setiap badan berhak dirawat."},
{who:"narasi",text:"Mikayla mengangguk bersama yang lain. Di dalam hati, ia bangga dipercaya terus. Ia belum sadar bahwa kata terus bisa menjadi beban bila tidak pernah ditanya batasnya."},
{who:"narasi",text:"Chevyta mulai hafal isi tas sanggar lebih baik daripada Mikayla. Air, handuk, pakaian ganti, camilan. Kasih sayang Ibu sering berbentuk daftar periksa dan pertanyaan yang diulang."},
{who:"narasi",text:"Pengalaman pertama yang ia rayakan dengan sehat menjadi pengingat: panggung seharusnya terasa hidup, bukan sekadar kewajiban yang lewat.",jika:"pengalaman_pertama"},
{choice:{prompt:"Undangan tampil terus berdatangan.",options:[
{text:"Menjaga jadwal, makan, dan tidur di antara tampil",arah:"sehat",effects:{fisik:4,mental:4,ibu:3},flag:"jaga_ritme_tampil",response:[{who:"narasi",text:"Mikayla belajar menolak begadang sebelum tampil dan menyiapkan tas lebih awal. Ia masih lelah, tetapi tidak tumbang oleh hal yang bisa dicegah."},{who:"Chevyta",text:"Nah, penari yang baik juga tahu jam tidur."},{who:"Mikayla",text:"Jam tidurku galak, Bu, tapi dia menyelamatkan aku."}]},
{text:"Mengiyakan semua tambahan latihan tanpa melihat kondisi",arah:"paksa",effects:{fisik:-8,mental:-4,motivasi:3},flag:"selalu_iya",response:[{who:"Mikayla",text:"Aku bisa, Kak. Tambah latihan juga bisa. Pulang malam sedikit nggak apa-apa."},{who:"Kak Lia",text:"Jangan jawab bisa sebelum melihat jadwal dan badanmu."},{who:"narasi",text:"Mikayla tersenyum, padahal matanya sudah berat. Ia takut kesempatan hilang bila sekali saja berkata tidak."}]},
{text:"Mengeluh pada Ibu bahwa semua orang mengatur hidupnya",arah:"konflik",effects:{ibu:-6,mental:-5},response:[{who:"Mikayla",text:"Sekolah ngatur, sanggar ngatur, Ibu ngatur. Aku kapan boleh santai?"},
{who:"Chevyta",text:"Kalau kamu lelah, bilang lelah. Jangan jadikan Ibu musuh padahal Ibu yang mengantar dan menyiapkan makanmu."},{who:"narasi",text:"Mikayla diam. Keluhannya nyata, tetapi sasarannya tidak sepenuhnya adil."}]}
]}},
{who:"narasi",text:"Tepuk tangan berikutnya terdengar akrab. Mikayla tersenyum di panggung, lalu menguap besar begitu sampai belakang tirai. Dua hal itu bisa benar pada hari yang sama."}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Ruang ganti menjadi tempat cerita paling jujur. Di sana anak-anak melepas senyum panggung, mencari sandal, dan mengaku lapar. Salsa duduk bersandar sambil memeluk botol minum seperti bantal."},
{who:"Rani",text:"Aku tadi senyum sampai pipiku capek. Ada latihan pendinginan pipi nggak sih?"},
{who:"Salsa",text:"Ada. Diam lima menit dan jangan bercanda dulu."},
{who:"Rani",text:"Itu latihan paling berat untukku."},
{who:"Mikayla",text:"Aku kadang lupa ini acara apa. Tadi aku hampir bilang terima kasih ke tempat yang salah."},
{who:"narasi",text:"Mereka tertawa, tetapi tawa itu mengandung jenuh. Tarian yang dulu membuat jantung berdegup kini kadang terasa seperti tugas berulang: datang, ganti, tunggu, tampil, pulang, kerjakan PR."},
{who:"Salsa",text:"Aku masih suka nari. Cuma kadang aku ingin hari Minggu yang benar-benar Minggu."},
{who:"Mikayla",text:"Iya. Aku ingin bangun tanpa mikir tas kostum. Tapi kalau nggak diajak tampil, aku juga kesal."},
{who:"Rani",text:"Kita ini rumit ya. Diajak capek, nggak diajak baper."},
{who:"narasi",text:"Kak Lia masuk membawa jadwal berikutnya. Anak-anak langsung duduk lebih tegak, seolah lelah bisa disembunyikan dengan postur. Pelatih mereka melihat lebih banyak daripada yang mereka kira."},
{who:"Kak Lia",text:"Kalian boleh cerita kalau jenuh. Yang berbahaya itu pura-pura baik-baik saja sampai akhirnya benci pada hal yang kalian cintai."},
{choice:{prompt:"Kejenuhan mulai muncul di antara banyak tampil.",options:[
{text:"Mengaku jenuh dan bertanya cara menjaga semangat",arah:"sehat",effects:{mental:5,pelatih:4,kelompok:3},flag:"jujur_jenuh",response:[{who:"Mikayla",text:"Kak, aku masih suka, tapi kadang jenuh. Itu normal nggak? Aku takut dibilang nggak bersyukur."},{who:"Kak Lia",text:"Normal. Kita bisa variasikan latihan dan atur istirahat. Terima kasih sudah jujur."},{who:"narasi",text:"Rani dan Salsa ikut mengangguk. Ternyata Mikayla tidak sendirian."}]},
{text:"Pura-pura tidak peduli dan datang latihan tanpa fokus",arah:"abaikan",effects:{kelompok:-6,pelatih:-6,motivasi:-3},flag:"latihan_asal",response:[{who:"narasi",text:"Mikayla bergerak setengah tenaga dan melewatkan koreksi. Teman-temannya harus menyesuaikan formasi karena ia tidak hadir sepenuhnya."},{who:"Salsa",text:"Kalau kamu capek, bilang. Jangan buat kami menebak."},{who:"Mikayla",text:"Aku nggak apa-apa. Cuma bosan."}]},
{text:"Menambah latihan sendiri agar jenuh berubah jadi ambisi",arah:"paksa",effects:{fisik:-7,mental:-5,motivasi:2},response:[{who:"narasi",text:"Mikayla mengira lelah bisa dikalahkan dengan lelah yang lebih besar. Gerakannya cepat, tetapi rasanya kosong."},{who:"Rani",text:"Kamu nari kayak dikejar jadwal, bukan mengikuti musik."},{who:"Mikayla",text:"Jadwalnya memang ngejar aku."}]}
]}},
{who:"narasi",text:"Malam itu Mikayla menatap selendang yang digantung untuk diangin-anginkan. Kain itu tidak bersalah. Yang perlu ia pelajari adalah bagaimana mencintai tari tanpa membiarkan jadwal menelan seluruh dirinya."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"sedih"},{id:"rani",pos:"tengah",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kesalahan besar pertama terjadi pada hari yang tampak biasa. Musik berjalan, formasi rapi, lalu Mikayla berputar ke arah yang salah selama dua hitungan. Ia kembali, tetapi rasa malunya tertinggal lebih lama."},
{who:"Mikayla",text:"Semua orang pasti lihat. Aku merusak tarian kita. Kenapa aku bisa salah di bagian yang sudah sering banget?"},
{who:"Rani",text:"Karena kamu manusia, bukan video yang diputar ulang. Aku juga pernah salah, ingat?"},
{who:"Mikayla",text:"Kamu salahnya lucu. Aku salahnya kelihatan banget."},
{who:"Kak Lia",text:"Kamu kembali ke musik tanpa berhenti. Itu keterampilan panggung. Kita perbaiki penyebabnya, bukan menghukum dirimu semalaman."},
{who:"narasi",text:"Penyebabnya sederhana dan menyebalkan: Mikayla kurang tidur dan pikirannya melayang ke ulangan besok. Tubuh yang lelah tidak bisa selalu menyelamatkan pikiran yang penuh."},
{who:"narasi",text:"Ia teringat kebiasaannya mengiyakan semua tambahan. Kesalahan hari itu bukan bukti ia tidak berbakat, melainkan tagihan dari jadwal yang tidak diberi jeda.",jika:"selalu_iya"},
{who:"Salsa",text:"Penonton mungkin cuma ingat kita selesai dengan senyum. Kamu saja yang memutar kesalahan itu seratus kali."},
{who:"Mikayla",text:"Di kepalaku ada tombol ulang yang bandel."},
{who:"Kak Lia",text:"Kita buat tombol baru: evaluasi, latihan bagian itu, lalu tidur. Jangan tinggal di kesalahan lebih lama dari yang perlu."},
{who:"narasi",text:"Chevyta menunggu dengan air minum. Ia tidak langsung berkata tidak apa-apa, karena bagi Mikayla itu terasa apa-apa. Ibu hanya duduk di sebelahnya sampai napas anaknya melambat."},
{choice:{prompt:"Mikayla salah arah di panggung dan sangat malu.",options:[
{text:"Evaluasi secukupnya lalu beristirahat",arah:"sehat",effects:{mental:5,pelatih:3,fisik:3},flag:"belajar_dari_salah",response:[{who:"narasi",text:"Mikayla mencatat penyebabnya: kurang tidur, pikiran pecah. Ia tidak menulis aku gagal, melainkan apa yang bisa diubah."},{who:"Chevyta",text:"Itu catatan yang berguna. Sekarang makan dan pulang."},{who:"Mikayla",text:"Iya, Bu. Malunya masih ada, tapi nggak sebesar tadi."}]},
{text:"Menyalahkan Rani karena posisinya terasa terlalu dekat",arah:"konflik",effects:{kelompok:-6,mental:-6},response:[{who:"Mikayla",text:"Kalau Rani nggak terlalu dekat, aku nggak akan bingung arah."},{who:"Rani",text:"Aku di posisiku, Kayla. Jangan lempar malumu ke aku."},{who:"narasi",text:"Rani pergi mengambil tasnya. Mikayla tahu ia salah lagi, kali ini bukan soal gerakan."}]},
{text:"Menolak membicarakan kesalahan sama sekali",arah:"abaikan",effects:{pelatih:-6,kelompok:-5,mental:-4},response:[{who:"Mikayla",text:"Sudah, jangan dibahas. Aku nggak mau dengar evaluasi apa pun."},{who:"Kak Lia",text:"Hari ini boleh berhenti. Tapi besok kita tetap perlu belajar darinya."},{who:"narasi",text:"Mikayla mengangkat bahu. Diam tidak menghapus kesalahan, hanya membuatnya menunggu."}]}
]}},
{who:"narasi",text:"Di tampil berikutnya, bagian itu datang lagi. Jantung Mikayla berdegup, tetapi kakinya memilih arah yang benar. Ia belajar bahwa keberanian sering berarti kembali ke tempat kita pernah malu."}
]},
{bg:"sekolah-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kelas lima mendekat dengan tugas yang lebih banyak dan tubuh yang mulai berubah karena bertumbuh. Mikayla kadang merasa gerakannya tidak seakrab dulu; kaki lebih panjang, tenaga naik turun, dan cermin terasa lebih cerewet."},
{who:"Mikayla",text:"Bu, kenapa sekarang aku cepat capek? Dulu tampil berkali-kali juga bisa."},
{who:"Chevyta",text:"Kamu bertumbuh, sekolah bertambah, jadwalmu juga tidak ringan. Badan bukan mesin yang sama setiap tahun."},
{who:"Mikayla",text:"Tapi yang lain kelihatan biasa saja."},
{who:"Chevyta",text:"Kelihatan biasa belum tentu tidak capek. Kamu sendiri juga pandai kelihatan biasa di panggung."},
{who:"narasi",text:"Kalimat Ibu menempel. Mikayla teringat senyum Rani yang tetap lebar meski menguap di ruang ganti, dan Salsa yang cerewet karena sebenarnya khawatir. Semua orang menyimpan lelahnya masing-masing."},
{who:"narasi",text:"Di sekolah, teman-teman bertanya tentang tampil dan kostum. Mikayla senang bercerita, tetapi kadang ingin menjadi anak biasa yang pulang lalu bermain tanpa jadwal latihan."},
{who:"Chevyta",text:"Kalau ada jadwal yang terlalu berat, kita bisa bicara dengan Kak Lia. Bukan menyerah, tapi mengatur."},
{who:"Mikayla",text:"Nanti aku dianggap nggak kuat. Aku sudah Kelompok 2, masa minta dikurangi?"},
{who:"Chevyta",text:"Mahir itu soal kemampuan, bukan lomba siapa paling menderita."},
{who:"narasi",text:"Mikayla menunduk. Ia ingin percaya, tetapi di sanggar ia melihat anak-anak yang tetap datang meski lelah. Ia belum tahu perbedaan antara disiplin dan memaksa diri sampai batasnya kabur."},
{choice:{prompt:"Tubuh dan jadwal Mikayla berubah. Ia memilih...",options:[
{text:"Membicarakan beban jadwal dengan Ibu dan pelatih",arah:"sehat",effects:{ibu:4,pelatih:4,fisik:4,mental:3},flag:"atur_beban",response:[{who:"narasi",text:"Percakapan itu tidak membuat Mikayla dikeluarkan dari kelompok. Kak Lia justru mengingatkan pentingnya pemulihan."},{who:"Kak Lia",text:"Kita jaga kualitas latihanmu. Banyak belum tentu baik."},{who:"Mikayla",text:"Aku kira Kakak akan kecewa. Ternyata aku yang terlalu takut."}]},
{text:"Menyembunyikan capek dan menambah latihan diam-diam",arah:"paksa",effects:{fisik:-8,mental:-5,motivasi:3},flag:"sembunyi_capek",response:[{who:"narasi",text:"Mikayla berlatih di kamar setelah pintu ditutup. Setiap gerakan terasa seperti rahasia yang harus ia bayar dengan pegal keesokan pagi."},{who:"Chevyta",text:"Kamu jalan agak kaku. Ada yang sakit?"},
{who:"Mikayla",text:"Nggak, Bu. Cuma ngantuk."}]},
{text:"Melewatkan pemanasan agar latihan cepat selesai",arah:"abaikan",effects:{pelatih:-6,kelompok:-4,fisik:-4},flag:"skip_pemanasan",response:[{who:"narasi",text:"Mikayla datang terlambat dan langsung masuk gerakan. Badannya protes dengan kaku yang tidak bisa ia tutupi senyum."},{who:"Kak Lia",text:"Pemanasan bukan hiasan jadwal. Ulangi dari awal, pelan-pelan."},{who:"Mikayla",text:"Iya, Kak. Maaf."}]}
]}},
{who:"narasi",text:"Musim tampil terus berjalan. Ada hari ketika Mikayla merasa terbang, ada hari ketika selendang terasa berat. Ia mulai memahami bahwa cinta pada sesuatu tidak selalu berbunyi seperti tepuk tangan."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Suatu sore setelah latihan, hujan menahan mereka di sanggar. Tidak ada yang bisa pulang cepat, jadi Rani mengadakan lomba tidak resmi: siapa bisa meniru ekspresi Kak Lia saat menghitung tanpa tertawa."},
{who:"Rani",text:"Satu, dua, bahu turun. Rani, lantainya tidak pindah. Salsa, jepit bukan alat musik."},
{who:"Salsa",text:"Mirip, tapi Kak Lia tidak sejahat itu. Dan jepitku memang bukan alat musik."},
{who:"Mikayla",text:"Coba tiru aku waktu gugup. Pasti gampang, mukaku seperti soal cerita."},
{who:"narasi",text:"Rani membuat wajah sangat serius sambil memegang selendang. Mikayla tertawa sampai perutnya sakit, jenis sakit yang menyenangkan dan sudah lama tidak ia rasakan di sanggar."},
{who:"Kak Lia",text:"Saya dengar ada pertunjukan tambahan di sini. Tiketnya mana?"},
{who:"Rani",text:"Ini latihan ekspresi, Kak. Sangat profesional."},
{who:"Kak Lia",text:"Bagus. Ekspresi bahagia kalian hari ini paling jujur minggu ini."},
{who:"narasi",text:"Kalimat itu lembut, tetapi mengena. Mereka terlalu sering mengejar rapi sampai lupa bahwa tari Betawi juga tentang keceriaan yang hidup, bukan hanya posisi yang benar."},
{who:"narasi",text:"Mikayla melihat teman-temannya dan merasa bersyukur. Panggung yang tak terhitung itu tidak ia jalani sendirian. Ada jepit cadangan, candaan buruk, dan tangan yang mengingatkan hitungan."},
{who:"narasi",text:"Namun di balik tawa, betisnya masih pegal dari latihan tambahan yang ia sembunyikan. Ia menggeser kaki pelan-pelan agar tidak ada yang bertanya.",jika:"sembunyi_capek"},
{choice:{prompt:"Sore hujan mengingatkan Mikayla pada kegembiraan sanggar.",options:[
{text:"Menikmati kebersamaan dan pulang untuk istirahat",arah:"sehat",effects:{kelompok:5,mental:5,fisik:3},flag:"ingat_gembira",response:[{who:"narasi",text:"Mikayla tidak mengubah sore itu menjadi latihan tambahan. Ia membiarkan tawa menjadi tawa, lalu pulang saat hujan reda."},{who:"Salsa",text:"Besok jangan lupa bawa handuk. Dan jangan lupa kamu punya teman."},{who:"Mikayla",text:"Yang kedua lebih penting ya."}]},
{text:"Mengajak semua latihan lagi meski sudah selesai",arah:"paksa",effects:{fisik:-7,mental:-4,kelompok:-2},response:[{who:"Mikayla",text:"Mumpung hujan, kita ulang tarian penuh tiga kali lagi yuk."},{who:"Rani",text:"Hujan itu tanda istirahat, bukan undangan lembur."},{who:"narasi",text:"Mikayla kecewa, padahal tubuhnya sendiri berterima kasih pada penolakan Rani."}]},
{text:"Tersinggung oleh candaan dan memisahkan diri",arah:"konflik",effects:{kelompok:-5,mental:-6},response:[{who:"Mikayla",text:"Sudah ah, jangan tiru-tiru aku. Nggak lucu."},{who:"Rani",text:"Maaf, Kayla. Aku kira kamu yang minta tadi."},{who:"narasi",text:"Mikayla duduk menjauh. Lelah membuatnya sulit membedakan candaan sayang dan ejekan."}]}
]}},
{who:"narasi",text:"Hujan berhenti, jalanan mengkilap. Mikayla pulang dengan tas kostum di bahu dan perasaan campur aduk yang kini akrab: bangga, jenuh, sayang, dan lelah dalam satu tubuh kecil."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Malam sebelum rangkaian tampil berikutnya, Mikayla menatap jadwal di dinding. Kotak-kotak kecil berisi sekolah, latihan, dan panggung. Hampir tidak ada kotak kosong yang benar-benar kosong."},
{who:"Chevyta",text:"Kamu menatap jadwal seperti jadwalnya mau minta maaf."},
{who:"Mikayla",text:"Kalau dia bisa, harusnya dia minta maaf, Bu. Dia padat banget."},
{who:"Chevyta",text:"Kita bisa kurangi yang tidak wajib. Kamu tidak harus membuktikan apa-apa dengan kelelahan."},
{who:"Mikayla",text:"Aku takut kalau aku istirahat, yang lain jadi lebih bagus. Terus aku nggak dipilih lagi."},
{who:"narasi",text:"Itulah kecemasan yang selama ini bersembunyi di balik semangat. Bukan hanya takut salah, tetapi takut digantikan. Takut bahwa nilai dirinya hanya sebesar jadwal tampilnya."},
{who:"Chevyta",text:"Kamu dipilih karena kemampuan dan sikapmu. Istirahat yang benar menjaga keduanya. Kalau kamu rusak karena memaksa, itu yang berbahaya."},
{who:"Mikayla",text:"Ibu ngomong rusak seperti aku kipas angin."},
{who:"Chevyta",text:"Kipas angin saja dimatikan kalau panas. Kamu lebih penting dari kipas."},
{who:"narasi",text:"Mikayla tertawa kecil. Chevyta kadang terlalu tegas, kadang nasihatnya datang sebelum pelukan, tetapi malam itu ia melihat ketakutan anaknya dengan jelas."},
{who:"narasi",text:"Di luar, kota masih berbunyi. Di dalam kamar, pilihan kecil menunggu: mendengarkan tubuh, atau terus berlari karena takut tertinggal. Pilihan seperti ini akan segera menjadi jauh lebih serius."},
{choice:{prompt:"Kecemasan digantikan membuat Mikayla sulit istirahat.",options:[
{text:"Percaya istirahat menjaga kemampuan",arah:"sehat",effects:{fisik:5,mental:5,ibu:4},flag:"percaya_istirahat",response:[{who:"narasi",text:"Mikayla mematikan lampu lebih awal. Takutnya tidak hilang, tetapi ia tidak membiarkannya mengatur malam itu."},{who:"Chevyta",text:"Selamat tidur, penari. Besok kita hadapi satu-satu."},{who:"Mikayla",text:"Satu-satu ya, Bu. Jangan semua panggung masuk mimpi."}]},
{text:"Mengabaikan jadwal tidur dan bermain gawai diam-diam",arah:"abaikan",effects:{kelompok:-4,pelatih:-4,fisik:-4,mental:-3},response:[{who:"narasi",text:"Mikayla begadang untuk merasa punya waktu sendiri. Keesokan paginya waktu itu ditagih dalam bentuk mata berat dan fokus yang pecah."},{who:"Chevyta",text:"Kamu tidur jam berapa? Wajahmu menjawab sebelum kamu."},{who:"Mikayla",text:"Sedikit malam, Bu. Sedikit yang panjang."}]},
{text:"Berdebat bahwa Ibu tidak mengerti dunia sanggar",arah:"konflik",effects:{ibu:-7,mental:-6},response:[{who:"Mikayla",text:"Ibu nggak tahu rasanya takut nggak dipilih. Ibu cuma bisa bilang istirahat."},{who:"Chevyta",text:"Ibu mungkin tidak tahu persis, tapi Ibu tahu anak Ibu sedang kelelahan."},{who:"narasi",text:"Pintu tertutup lebih keras dari yang Mikayla maksud. Ia menyesal, tetapi kecemasannya masih berisik."}]}
]}},
{who:"narasi",text:"Ia membuka buku koreksi yang dulu hanya berisi tiga kata: napas, tumpuan, pandangan. Sekarang halamannya penuh catatan formasi, pengingat kostum, dan coretan kecil tentang hari-hari tampil yang bahkan tidak lagi ia beri nomor. Di antara catatan itu hampir tidak ada tulisan tentang istirahat, seolah istirahat bukan bagian resmi dari perjalanan seorang penari."},
{who:"Mikayla",text:"Bu, kalau aku tulis istirahat di buku koreksi, itu aneh nggak?"},
{who:"Chevyta",text:"Tidak. Itu mungkin koreksi paling penting yang belum kamu tulis."},
{who:"narasi",text:"Mikayla memegang pensil lama. Ia ingin menulisnya, tetapi juga takut tulisan itu menjadi janji baru yang harus ia tepati ketika jadwal kembali padat dan teman-temannya tetap berlatih. Akhirnya ia menulis kata istirahat dengan huruf kecil di sudut halaman, belum berani memberinya tempat yang besar."},
{who:"narasi",text:"Di luar kamar, Chevyta mematikan lampu dapur dan mengingatkan jam tidur sekali lagi. Suaranya tidak galak malam itu, hanya lelah dan sayang. Mikayla menyadari Ibunya juga menjalani panggung yang tak terhitung itu dari sisi lain: mengantar, menunggu, menyiapkan, dan khawatir dalam diam."},
{who:"narasi",text:"Panggung yang tak terhitung telah memberi Mikayla pengalaman, teman, dan keberanian. Ia juga mulai menagih harga yang tidak terlihat dari kursi penonton."}
]}
]},
{id:5,title:"Harga Sebuah Kemampuan",subtitle:"Kelas 5 SD — ketika tubuh meminta berhenti",scenes:[
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di kelas lima, Mikayla bukan lagi anak baru yang mengintip dari pintu. Ia tahu urutan banyak tarian, cepat menangkap formasi, dan sering dijadikan penanda bagi teman yang kebingungan. Kemampuan itu membanggakan, sekaligus membuat jadwalnya semakin penuh."},
{who:"Kak Lia",text:"Kita atur porsi minggu ini. Sekolahmu juga sedang padat, jadi latihan harus berkualitas, bukan sekadar lama."},
{who:"Mikayla",text:"Aku masih kuat kok, Kak. Kemarin cuma pegal sedikit, sekarang sudah biasa."},
{who:"Salsa",text:"Biasa menurutmu itu jalan sambil meringis waktu naik tangga?"},
{who:"Mikayla",text:"Itu meringis konsentrasi."},
{who:"narasi",text:"Candaan itu tidak sepenuhnya lucu. Beberapa minggu terakhir tubuh Mikayla memberi tanda kecil: pegal yang tidak cepat hilang, gerakan yang terasa kaku, dan lelah yang tetap ada setelah tidur."},
{who:"narasi",text:"Ia teringat latihan diam-diam di kamar dan capek yang ia sembunyikan. Tanda-tanda itu mungkin sudah berbicara sejak lama, hanya ia memilih mengecilkan volumenya.",jika:"sembunyi_capek"},
{who:"narasi",text:"Chevyta beberapa kali bertanya, tetapi Mikayla selalu punya jawaban cepat. Ia takut bila mengaku sakit, orang akan menganggapnya tidak sanggup berada di Kelompok 2 Mahir."},
{who:"Kak Lia",text:"Dengarkan baik-baik. Nyeri bukan medali. Kalau ada yang tidak beres, berhenti dan bilang. Itu aturan untuk semua, termasuk yang paling mahir."},
{who:"narasi",text:"Mikayla mengangguk seperti yang lain. Namun aturan untuk semua orang kadang terasa seperti aturan untuk orang lain, terutama ketika kita sedang ingin membuktikan diri."},
{who:"narasi",text:"Musik dimulai. Gerakan pertama baik, gerakan kedua terasa berat. Mikayla mengatur senyum agar tidak ada yang melihat keraguan di wajahnya."},
{choice:{prompt:"Tubuh Mikayla memberi tanda lelah yang tidak biasa.",options:[
{text:"Melapor pada Kak Lia dan mengurangi porsi",arah:"sehat",effects:{fisik:4,pelatih:5,mental:3},flag:"lapor_nyeri",response:[{who:"Mikayla",text:"Kak, badanku nggak enak dari kemarin. Aku takut bilang, tapi kayaknya aku perlu pelan-pelan."},{who:"Kak Lia",text:"Terima kasih sudah bilang. Kita kurangi dan pantau. Berani jujur itu bagian dari mahir."},{who:"narasi",text:"Mikayla lega sekaligus kecewa. Ia belum tahu tanda itu tetap harus ditanggapi serius."}]},
{text:"Menyembunyikan nyeri dan menari penuh",arah:"paksa",effects:{fisik:-8,mental:-5,motivasi:2},flag:"sembunyi_nyeri",response:[{who:"narasi",text:"Mikayla menahan ringisan dan memaksa tempo. Setiap hentakan terasa seperti pertanyaan yang ia jawab dengan keras kepala."},{who:"Salsa",text:"Kayla, kamu pucat. Serius, berhenti dulu."},{who:"Mikayla",text:"Sebentar lagi selesai. Aku bisa."}]},
{text:"Marah saat Salsa mengingatkan untuk berhenti",arah:"konflik",effects:{kelompok:-5,mental:-6,fisik:-3},response:[{who:"Mikayla",text:"Jangan atur-atur aku. Aku tahu badanku sendiri."},{who:"Salsa",text:"Kalau tahu, kenapa kamu abaikan? Aku cuma khawatir."},{who:"narasi",text:"Salsa mundur. Mikayla merasa menang debat, padahal ia baru saja kehilangan bantuan yang ia butuhkan."}]}
]}},
{who:"narasi",text:"Latihan selesai tanpa tepuk tangan. Mikayla duduk lebih lama dari biasanya sebelum melepas selendang, menatap lantai seolah lantai bisa memberi tahu kapan lelah berubah menjadi peringatan."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di rumah, Chevyta melihat cara Mikayla berjalan ke dapur. Ibu yang setiap hari mengantar, menjemput, dan menyiapkan makan tahu perbedaan antara capek biasa dan capek yang disembunyikan."},
{who:"Chevyta",text:"Duduk. Cerita yang benar. Apa yang sakit, sejak kapan, dan jangan jawab nggak apa-apa."},
{who:"Mikayla",text:"Ibu kayak penyidik."},
{who:"Chevyta",text:"Ibu memang sedang menyidik anak yang pandai menghindar."},
{who:"narasi",text:"Mikayla memainkan ujung bajunya. Ia ingin bercerita, tetapi takut cerita itu berakhir dengan larangan latihan. Di kepalanya, istirahat terdengar seperti pintu sanggar yang ditutup."},
{who:"Mikayla",text:"Cuma pegal, Bu. Semua penari juga pegal. Kalau aku berhenti tiap pegal, aku nggak akan maju."},
{who:"Chevyta",text:"Pegal latihan dan nyeri yang menetap itu beda. Ibu sudah bilang berkali-kali, badanmu bukan alat bukti."},
{who:"narasi",text:"Nada Chevyta naik karena khawatir, bukan karena tidak sayang. Namun Mikayla hanya mendengar tegurannya. Ia merasa Ibu tidak melihat betapa keras ia berusaha menjaga tempatnya."},
{who:"narasi",text:"Ia teringat janji hari pertama: kalau capek, aku bilang. Janji itu ternyata jauh lebih sulit ketika capek benar-benar datang dan punya akibat.",jika:"janji_jadwal"},
{who:"Chevyta",text:"Besok kita lihat lagi. Malam ini tidak ada latihan tambahan. Makan, mandi air hangat, tidur."},
{who:"narasi",text:"Mikayla mengangguk di permukaan. Di dalam, kecemasan dan keras kepala masih berdebat seperti dua pelatih yang tidak mau mengalah."},
{choice:{prompt:"Ibu menyadari kondisi Mikayla.",options:[
{text:"Jujur tentang nyeri dan menerima istirahat malam ini",arah:"sehat",effects:{ibu:5,fisik:4,mental:3},flag:"jujur_pada_ibu",response:[{who:"Mikayla",text:"Sebenarnya sudah beberapa hari nggak enak, Bu. Aku takut disuruh berhenti lama."},{who:"Chevyta",text:"Terima kasih sudah jujur. Kita hadapi sama-sama, bukan dengan sembunyi-sembunyi."},{who:"narasi",text:"Air mata Mikayla jatuh sedikit. Bukan karena dimarahi, melainkan karena akhirnya tidak memikul rahasia itu sendiri."}]},
{text:"Mengabaikan larangan dan berlatih pelan di kamar",arah:"abaikan",effects:{ibu:-4,pelatih:-4,fisik:-6},flag:"langgar_istirahat",response:[{who:"narasi",text:"Mikayla menunggu rumah sunyi lalu mencoba gerakan yang menurutnya ringan. Tubuhnya tidak setuju dengan definisi ringan itu."},{who:"Chevyta",text:"Kayla? Itu suara apa di kamar?"},
{who:"Mikayla",text:"Nggak apa-apa, Bu. Buku jatuh."}]},
{text:"Memaksa mengulang tarian penuh untuk membuktikan diri",arah:"paksa",effects:{fisik:-8,mental:-6,motivasi:2},flag:"buktikan_saat_nyeri",response:[{who:"narasi",text:"Ia mengulang tanpa musik, menahan napas pada bagian yang nyeri. Selesai bukan berarti aman, tetapi Mikayla memperlakukan selesai sebagai kemenangan."},{who:"Mikayla",text:"Tuh, aku masih bisa. Berarti nggak parah."},{who:"narasi",text:"Tubuhnya tidak menjawab dengan kata-kata. Ia menjawab keesokan pagi dengan kaku yang lebih jelas."}]}
]}},
{who:"narasi",text:"Malam itu selendang tergantung diam. Mikayla menatapnya dari tempat tidur, antara sayang dan kesal, seperti menatap teman yang tidak sengaja membuatnya harus memilih hal sulit."}
]},
{bg:"sanggar",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"sedih"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"sedih"}],lines:[
{who:"narasi",text:"Cedera itu tidak datang dengan musik dramatis. Pada latihan berikutnya, di tengah gerakan yang sudah ratusan kali ia lakukan, nyeri Mikayla menjadi terlalu jelas untuk ditutupi senyum. Ia berhenti, dan ruangan ikut berhenti."},
{who:"Kak Lia",text:"Musik mati. Mikayla duduk pelan-pelan. Jangan coba gerakan itu lagi. Rani, ambilkan air. Salsa, hubungi ibunya."},
{who:"Mikayla",text:"Aku bisa lanjut sebentar, Kak. Mungkin cuma kaget."},
{who:"Kak Lia",text:"Tidak. Ini bukan saatnya negosiasi dengan nyeri. Kamu berhenti sekarang."},
{who:"narasi",text:"Mikayla merasa malu, takut, dan marah sekaligus. Ia benci menjadi pusat perhatian karena alasan seperti ini. Di cermin, ia melihat teman-temannya cemas, bukan kecewa seperti yang ia bayangkan."},
{who:"Rani",text:"Jangan mikir yang aneh-aneh. Kami nggak marah. Kami takut kamu kenapa-kenapa."},
{who:"Salsa",text:"Ibumu sudah dikabari. Kamu duduk saja, biar aku yang rapikan tasmu."},
{who:"narasi",text:"Tidak ada yang menyebut cedera sebagai bukti dedikasi. Kak Lia justru tegas bahwa over-latihan dan mengabaikan tanda tubuh adalah masalah yang harus diperbaiki, bukan kisah heroik."},
{who:"Kak Lia",text:"Kemampuanmu nyata, Mikayla. Tapi kemampuan tanpa perawatan bisa melukai pemiliknya. Kita belajar dari ini dengan benar."},
{who:"narasi",text:"Mikayla menunduk. Ia teringat semua kali ia berkata aku bisa padahal tubuhnya berkata cukup. Kata bisa ternyata tidak selalu berarti boleh."},
{who:"narasi",text:"Karena ia sempat melapor sebelumnya, Kak Lia bisa segera menghubungkan tanda-tanda itu. Kejujuran kecilnya membantu orang dewasa bertindak lebih cepat.",jika:"lapor_nyeri"},
{choice:{prompt:"Cedera memaksa Mikayla berhenti di tengah latihan.",options:[
{text:"Menuruti pelatih dan membiarkan diri diperiksa",arah:"sehat",effects:{fisik:4,pelatih:5,mental:3},flag:"terima_berhenti",response:[{who:"Mikayla",text:"Iya, Kak. Aku berhenti. Aku takut, tapi aku nggak mau makin parah."},{who:"Kak Lia",text:"Bagus. Takut boleh, kita urus satu-satu dengan Ibu."},{who:"narasi",text:"Mikayla membiarkan teman-temannya membantu. Menerima bantuan terasa asing, tetapi juga melegakan."}]},
{text:"Membentak semua orang karena merasa dipermalukan",arah:"konflik",effects:{kelompok:-5,mental:-7,pelatih:-2},response:[{who:"Mikayla",text:"Jangan lihat aku terus! Aku cuma butuh sebentar, bukan ditonton!"},
{who:"Rani",text:"Oke, kami mundur. Tapi kami tetap di sini kalau kamu butuh."},{who:"narasi",text:"Mikayla menangis setelah mereka menjauh. Ia sebenarnya tidak ingin sendirian, ia hanya tidak tahu cara meminta ditemani."}]},
{text:"Pura-pura cedera tidak serius dan menolak cerita",arah:"abaikan",effects:{pelatih:-6,kelompok:-5,fisik:-4},response:[{who:"Mikayla",text:"Nggak usah heboh. Besok juga hilang. Aku nggak mau dibahas."},{who:"Kak Lia",text:"Kita tidak heboh, kita bertanggung jawab. Kamu tetap harus diperiksa dan istirahat."},{who:"narasi",text:"Mikayla memalingkan wajah. Menyebutnya kecil tidak membuat nyerinya mengecil."}]}
]}},
{who:"narasi",text:"Chevyta tiba dengan wajah tegang dan tas yang bahkan belum sempat ia letakkan benar. Ia langsung berlutut di dekat Mikayla, memeriksa anaknya dengan mata seorang ibu sebelum berkata apa pun."}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"sedih"},{id:"chevyta",pos:"kanan",expr:"sedih"}],lines:[
{who:"narasi",text:"Setelah diperiksa, kesimpulannya jelas tanpa perlu dibesar-besarkan: Mikayla cedera karena over-latihan dan harus beristirahat serta memulihkan diri sesuai arahan. Tidak ada jalan pintas yang aman."},
{who:"Chevyta",text:"Ibu sudah duga. Ibu kesal, Kayla. Bukan karena kamu cedera, tapi karena kamu sembunyikan tanda-tandanya."},
{who:"Mikayla",text:"Aku takut Ibu larang aku nari selamanya."},
{who:"Chevyta",text:"Ibu tidak mau melarang selamanya. Ibu mau kamu bisa nari lama, bukan habis di kelas lima karena keras kepala."},
{who:"narasi",text:"Chevyta mengaduk minuman hangat terlalu lama. Tangannya sibuk agar suaranya tidak gemetar. Ia juga menyalahkan diri sendiri: apakah ia kurang tegas, terlalu membiarkan, atau terlalu sibuk mengatur jadwal sampai lupa bertanya perasaan?"},
{who:"Chevyta",text:"Ibu juga minta maaf. Kadang Ibu cuma tanya jadwal dan makan, tidak benar-benar dengar takutmu."},
{who:"Mikayla",text:"Ibu nggak salah semua. Aku yang bilang nggak apa-apa terus."},
{who:"narasi",text:"Itu percakapan paling jujur mereka sejak lama. Tidak ada yang sepenuhnya benar atau sepenuhnya salah. Ada anak yang takut kehilangan tempat, dan ibu yang takut kehilangan kesehatan anaknya."},
{who:"Mikayla",text:"Kalau aku istirahat, teman-teman latihan tanpa aku. Nanti aku ketinggalan jauh."},
{who:"Chevyta",text:"Ketinggalan sementara bisa dikejar. Cedera yang dipaksa bisa mengambil jauh lebih banyak. Kita pilih yang bisa diperbaiki."},
{who:"narasi",text:"Di meja dapur, jadwal latihan dilipat untuk sementara. Kertas itu tampak kecil, tetapi bagi Mikayla rasanya seperti seluruh hidupnya disuruh menunggu di luar ruangan."},
{choice:{prompt:"Ibu dan Mikayla menghadapi kabar cedera.",options:[
{text:"Saling jujur dan menyusun rencana istirahat",arah:"sehat",effects:{ibu:5,mental:4,fisik:4},flag:"rencana_pulih",response:[{who:"narasi",text:"Mereka menulis hal yang boleh dan tidak boleh dilakukan, jadwal kontrol, dan cara Mikayla tetap terhubung dengan sanggar tanpa memaksa tubuh."},{who:"Chevyta",text:"Kita jalani sama-sama. Kamu boleh sedih, tapi jangan diam-diam melanggar."},{who:"Mikayla",text:"Iya, Bu. Aku sedihnya terang-terangan saja."}]},
{text:"Bersikeras tetap latihan ringan versi sendiri",arah:"paksa",effects:{fisik:-8,mental:-5,ibu:-3},flag:"latihan_versi_sendiri",response:[{who:"Mikayla",text:"Kalau cuma tangan saja kan boleh? Atau berdiri sebentar? Aku nggak bisa diam total."},{who:"Chevyta",text:"Yang menentukan bukan rasa bosanmu. Ikuti arahan pemulihan."},{who:"narasi",text:"Mikayla cemberut. Diam terasa seperti hukuman, padahal itu perawatan."}]},
{text:"Mengabaikan arahan dan tidak mau membaca jadwal pulih",arah:"abaikan",effects:{kelompok:-4,pelatih:-5,fisik:-4,mental:-3},response:[{who:"narasi",text:"Mikayla membiarkan kertas arahan di meja dan masuk kamar. Ia berharap bila tidak dilihat, cedera itu menjadi kurang nyata."},{who:"Chevyta",text:"Kertasnya Ibu simpan di kulkas. Besok tetap kita baca."},{who:"Mikayla",text:"Ibu selalu punya tempat tempel."}]}
]}},
{who:"narasi",text:"Malam pertama istirahat terasa panjang. Mikayla mendengar suara kota dan membayangkan musik sanggar tanpa dirinya. Ia menangis sebentar, lalu tidur karena tubuhnya akhirnya tidak disuruh bernegosiasi."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"sedih"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Hari-hari berikutnya penuh frustrasi kecil. Mikayla melihat foto latihan teman, mendengar cerita formasi baru, dan merasa dunia sanggar berjalan tanpa menunggu. Sekolah tetap ada, tetapi pikirannya sering pulang ke cermin besar."},
{who:"Rani",text:"Kami datang membawa camilan dan gosip sanggar. Gosipnya: jepitku hilang lagi, Salsa menyelamatkan peradaban."},
{who:"Salsa",text:"Dan Kak Lia tanya kabarmu. Dia bilang jangan datang latihan cuma buat menonton kalau itu bikin kamu ingin ikut memaksa."},
{who:"Mikayla",text:"Aku kangen. Tapi aku juga kesal lihat kalian bisa latihan. Jahat nggak sih aku?"},
{who:"Salsa",text:"Nggak. Kamu lagi sedih. Jahat itu kalau kamu sembunyikan jepit Rani biar dia panik."},
{who:"Rani",text:"Tolong jangan beri ide."},
{who:"narasi",text:"Mikayla tertawa, lalu wajahnya murung lagi. Persahabatan tidak menghapus cedera, tetapi membuat ruang tunggu pemulihan tidak sesepi yang ia takutkan."},
{who:"narasi",text:"Chevyta kadang terlalu protektif, melarang hal yang sebenarnya boleh. Mikayla kadang memanfaatkan rasa bersalah Ibu untuk meminta camilan tambahan. Mereka berdua sedang belajar batas baru, tidak selalu dengan elegan."},
{who:"Mikayla",text:"Kalau aku kembali nanti, aku masih dianggap mahir nggak?"},
{who:"Rani",text:"Kamu masih Mikayla. Itu lebih penting. Mahir bisa dilatih lagi."},
{who:"narasi",text:"Kalimat Rani yang biasanya bercanda itu tinggal lama di kepala Mikayla. Mungkin nilainya memang bukan hanya jadwal tampil atau nama kelompok."},
{choice:{prompt:"Frustrasi istirahat membuat Mikayla iri dan sedih.",options:[
{text:"Mengakui perasaan dan tetap terhubung dengan teman",arah:"sehat",effects:{kelompok:5,mental:5,ibu:2},flag:"tetap_terhubung",response:[{who:"Mikayla",text:"Ceritakan latihannya, tapi pelan-pelan ya. Aku mau dengar, cuma kadang dadaku sesak."},{who:"Salsa",text:"Bisa. Kami juga mau dengar kabar pulihmu, bukan cuma cerita kami."},{who:"narasi",text:"Sore itu terasa seimbang: ada sedih, ada tawa, dan tidak ada yang pura-pura semuanya mudah."}]},
{text:"Diam-diam mencoba gerakan setelah teman pulang",arah:"paksa",effects:{fisik:-8,mental:-6},flag:"coba_saat_cedera",response:[{who:"narasi",text:"Baru satu gerakan, tubuh Mikayla mengingatkan batasnya dengan jelas. Ia duduk lagi, marah pada diri sendiri."},{who:"Chevyta",text:"Kayla, Ibu dengar. Jangan ulangi. Pulih itu tidak bisa dicuri start."},{who:"Mikayla",text:"Aku cuma mau tahu masih bisa atau nggak."}]},
{text:"Mengusir teman karena cerita sanggar menyakitkan",arah:"konflik",effects:{kelompok:-6,mental:-7},response:[{who:"Mikayla",text:"Sudah, pulang saja. Kalian nggak ngerti rasanya ditinggal."},{who:"Rani",text:"Kami datang karena kamu teman kami. Tapi oke, kami pulang dulu."},{who:"narasi",text:"Kamar menjadi sunyi dengan cara yang tidak Mikayla inginkan. Ia menyesal sebelum pintu benar-benar tertutup."}]}
]}},
{who:"narasi",text:"Pemulihan mengajarkan tempo yang berbeda. Bukan tempo musik, melainkan tempo tubuh: pelan, berulang, kadang membosankan, dan tidak bisa dipercepat dengan air mata."}
]},
{bg:"sanggar-sepi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Ketika akhirnya diizinkan melakukan gerakan pemulihan ringan sesuai arahan, Mikayla kembali ke sanggar pada jam sepi. Tidak ada kostum, tidak ada penonton, tidak ada tarian penuh. Hanya lantai, napas, dan kesabaran."},
{who:"Kak Lia",text:"Hari ini kita tidak mengejar bentuk lama. Kita kenalan lagi dengan keseimbangan dan batas amanmu. Kalau nyeri muncul, berhenti."},
{who:"Mikayla",text:"Rasanya aneh, Kak. Dulu aku ingin cepat. Sekarang aku takut bergerak."},
{who:"Kak Lia",text:"Dua-duanya wajar setelah cedera. Kita bangun percaya pelan-pelan, bukan dengan memaksa berani."},
{who:"Chevyta",text:"Ibu di sini, tapi Ibu tidak akan mengatur setiap napas. Janji. Mungkin satu dua napas saja."},
{who:"Mikayla",text:"Bu."},
{who:"Chevyta",text:"Bercanda. Sedikit."},
{who:"narasi",text:"Mikayla tersenyum. Ia berdiri dengan tumpuan yang diajarkan, merasakan lantai, dan membiarkan tangan bergerak kecil. Selendang belum dipakai; hari itu keseimbangan adalah tarian yang cukup."},
{who:"narasi",text:"Ia teringat rencana pulih di dapur dan bagaimana Ibu menemaninya tanpa membuat cedera menjadi drama. Dukungan itu kini terasa di setiap langkah kecil.",jika:"rencana_pulih"},
{who:"narasi",text:"Kak Lia menghitung pelan. Tidak ada pujian berlebihan, hanya koreksi aman. Mikayla belajar bahwa kembali bukan berarti mengulang kesalahan dengan tenaga lebih besar."},
{choice:{prompt:"Gerakan pemulihan pertama dimulai.",options:[
{text:"Mengikuti batas aman dan berhenti saat diminta",arah:"sehat",effects:{fisik:5,mental:5,pelatih:4,ibu:3},flag:"pulih_dengan_aman",response:[{who:"narasi",text:"Mikayla menyelesaikan porsi kecil itu dan berhenti meski ingin menambah. Kali ini berhenti terasa seperti keberhasilan, bukan kekalahan."},{who:"Kak Lia",text:"Itu disiplin yang sebenarnya."},{who:"Mikayla",text:"Ternyata disiplin bisa berarti pulang tepat waktu ya, Kak."}]},
{text:"Mengabaikan hitungan karena merasa sudah membaik",arah:"abaikan",effects:{pelatih:-6,kelompok:-4,fisik:-5},response:[{who:"narasi",text:"Mikayla menambah gerakan sendiri sampai Kak Lia menghentikan musik yang bahkan belum diputar."},{who:"Kak Lia",text:"Merasa membaik bukan izin mengubah program. Kita hormati prosesnya."},{who:"Mikayla",text:"Maaf, Kak. Aku kebawa senang."}]},
{text:"Berdebat karena ingin segera kembali tampil",arah:"konflik",effects:{ibu:-5,mental:-6,pelatih:-2},response:[{who:"Mikayla",text:"Kalau aku sudah bisa begini, kenapa belum boleh tampil? Aku sudah istirahat lama."},{who:"Chevyta",text:"Karena bisa sedikit bukan berarti siap penuh. Jangan ulangi pelajaran yang sama."},{who:"narasi",text:"Mikayla menunduk. Ia tahu Ibu benar, tetapi kerinduan pada panggung membuat kebenaran terasa lambat."}]}
]}},
{minigame:"seimbang",title:"Keseimbangan yang Sabar",difficulty:1},
{who:"narasi",text:"Harga sebuah kemampuan ternyata bukan hanya latihan keras. Harganya juga kejujuran, istirahat, dan keberanian berkata cukup sebelum tubuh dipaksa berteriak. Mikayla belum selesai belajar, tetapi ia mulai mendengarkan."},
{who:"narasi",text:"Sebelum pulang, Mikayla membuka buku koreksinya. Kata istirahat yang dulu ia tulis kecil di sudut halaman kini ia lingkari, lalu ia tulis ulang dengan huruf yang lebih besar di halaman baru. Di bawahnya ia menambahkan: bilang kalau nyeri, pemanasan jangan dilewatkan, berhenti bukan berarti menyerah."},
{who:"Kak Lia",text:"Itu catatan yang bagus. Nanti kalau kamu sudah kuat lagi, jangan hapus halaman ini. Penari yang baik ingat pelajarannya, bukan cuma tepuk tangannya."},
{who:"Mikayla",text:"Aku masih kangen tampil, Kak. Tapi aku nggak mau kembali dengan cara yang membuat aku cedera lagi."},
{who:"Chevyta",text:"Itu kalimat yang Ibu tunggu. Bukan karena Ibu mau kamu takut, tapi karena kamu mulai menjaga dirimu sendiri."},
{who:"narasi",text:"Mikayla menutup buku itu pelan-pelan. Pemulihannya belum selesai, rasa irinya kadang masih datang, dan kesabarannya pasti akan diuji lagi. Namun untuk pertama kalinya sejak cedera, masa depan tidak terasa seperti pintu yang tertutup, melainkan jalan yang harus dilalui dengan tempo yang benar."},
{who:"narasi",text:"Di cermin sanggar yang sepi, ia tidak melihat penari yang kalah oleh cedera. Ia melihat anak kelas lima yang sedang pulih, ditemani ibu dan pelatihnya, dengan jalan panjang yang masih mungkin dijaga baik-baik."}
]}
]}
];
