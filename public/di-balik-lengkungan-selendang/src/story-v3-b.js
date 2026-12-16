// V3 B — y05 sampai y08. Chevyta adalah ibu Mikayla; pelatih fiktif Kak Lia.
window.STORY_V3_B = [
{id:"y05",insertAfterKey:"3",fase:"Kelas 4 SD",title:"Jam-Jam di Balik Tirai",subtitle:"Kelas 4 SD — belakang panggung lomba pertama di Wali Kota Jakarta Timur",scenes:[
{bg:"walkot",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Tepuk tangan lomba pertama hanya berlangsung beberapa detik. Yang jauh lebih panjang adalah jam-jam sebelum tirai dibuka: koridor yang ramai, tas yang berpindah tangan, dan menunggu tanpa tahu harus menaruh gugup di mana. Di sinilah cerita hari itu sebenarnya dimulai."},
{who:"narasi",text:"Gedung Wali Kota Jakarta Timur terasa dingin di dalam, padahal di luar matahari sedang tidak mau bernegosiasi. Mikayla berjalan di samping Ibunya sambil memeluk tas kostum. Setiap pintu yang mereka lewati membuka suara yang berbeda: hitungan pelatih, bunyi alat musik, anak yang tertawa terlalu keras karena gugup."},
{who:"Mikayla",text:"Bu, gedungnya kok punya banyak suara? Kayak semua orang latihan di dalam lemari yang berbeda-beda."},
{who:"Chevyta",text:"Karena semua rombongan sedang siap-siap. Kamu ikut rombonganmu saja, jangan ikut suara yang lain."},
{who:"narasi",text:"Kak Lia berjalan di depan dengan daftar nama di tangan. Ia tidak berlari dan tidak berteriak. Sesekali ia menoleh menghitung anak-anaknya, dan setiap kali jumlahnya pas, bahunya turun sedikit."},
{who:"Kak Lia",text:"Ruang tunggu kita di ujung. Tas jangan ditaruh di jalan orang, botol minum jangan ditinggal, dan kalau mau ke toilet bilang dulu. Hilang di gedung besar itu bukan bagian dari koreografi."},
{who:"Rani",text:"Kak, kalau aku hilang tapi ketemu lagi sebelum tampil, itu dihitung gerakan tambahan tidak?"},
{who:"Kak Lia",text:"Dihitung bikin Kakak pusing. Jangan dicoba."},
{who:"narasi",text:"Mikayla tertawa, lalu sadar tawanya membuat perutnya sedikit lebih longgar. Ia melihat pantulan dirinya di kaca pintu: rambut panjangnya masih diikat sederhana, wajahnya mirip Ibu yang berdiri di belakangnya, hanya versi yang jauh lebih deg-degan."},
{who:"narasi",text:"Catatan persiapan yang dulu ia minta dari Kak Lia ada di saku tas. Ia sudah membacanya berkali-kali, tetapi mengetahui kertas itu ada saja sudah menenangkan, seperti membawa peta ke tempat yang baru.",jika:"siap_lomba"},
{who:"narasi",text:"Janji lamanya untuk berlatih paling keras terasa jauh sekarang. Di koridor ini tidak ada lagi waktu menambah latihan; yang tersisa hanya menjaga tenaga yang sudah ada.",jika:"janji_terlalu_keras"},
{choice:{prompt:"Koridor penuh rombongan lain yang juga sedang bersiap. Mikayla...",options:[
{text:"Tetap dekat rombongan dan memperhatikan jalan ke ruang tunggu",arah:"sehat",effects:{mental:4,fokus:5,kelompok:3,stres:-3},flag:"y05_tahu_jalan",response:[{who:"narasi",text:"Mikayla mengingat belokan, pintu kaca, dan letak toilet. Gedung besar itu pelan-pelan berubah menjadi tempat yang bisa ia baca, bukan labirin."},{who:"Chevyta",text:"Bagus. Kalau nanti Ibu menunggu di luar, kamu tidak bingung sendiri."}]},
{text:"Membandingkan kostum semua rombongan dan makin minder",arah:"abaikan",effects:{mental:-5,stres:5,motivasi:-3},flag:"y05_banding_kostum",response:[{who:"narasi",text:"Setiap rombongan yang lewat terlihat lebih siap di mata Mikayla, padahal mereka juga membawa tas, jepit cadangan, dan wajah gugup yang sama."},{who:"Salsa",text:"Kayla, berhenti menonton orang. Kostum mereka tidak menari untuk kita."}]},
{text:"Berjalan terlalu cepat mendahului semua orang agar terlihat berani",arah:"paksa",effects:{fisik:-4,stres:4,kelompok:-3},response:[{who:"narasi",text:"Mikayla sampai di ujung koridor duluan, lalu harus menunggu sambil mengatur napas. Ternyata berani dan buru-buru memang dua hal yang berbeda."},{who:"Kak Lia",text:"Tenagamu untuk panggung, Kayla. Bukan untuk lomba jalan cepat di koridor."}]}
]}},
{who:"narasi",text:"Pintu ruang tunggu terbuka. Di dalamnya ada kursi berderet, cermin yang tidak sebesar cermin sanggar, dan bau bedak dari rombongan yang memakai ruangan itu sebelum mereka. Untuk beberapa jam ke depan, ruangan kecil inilah dunia Mikayla."}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kak Lia membagi tempat duduk seperti membagi formasi: tas di bawah kursi, kostum digantung, makanan di satu meja supaya tidak ada yang duduk di atas selendang orang lain. Aturan-aturan kecil itu terdengar membosankan sampai seseorang hampir menaruh botol minum di atas kain."},
{who:"Salsa",text:"Botol jauh dari kostum. Air itu baik, tapi tidak perlu ikut tampil."},
{who:"Rani",text:"Salsa kalau besar jadi penjaga museum saja. Semua benda ada tempatnya, semua orang takut menyentuh apa-apa."},
{who:"Salsa",text:"Museumku nanti rapi. Pengunjung pertamanya kamu, tapi jepitmu dititip di pintu."},
{who:"narasi",text:"Mikayla membuka tasnya dan mengeluarkan barang satu per satu. Kostum, selendang, handuk kecil, botol minum, bekal dari Ibu. Melihat semuanya ada membuat kepalanya berhenti mengarang bencana."},
{who:"narasi",text:"Handuknya kali ini ada di tas, bukan tertinggal di kursi seperti saat pengepasan kostum. Mikayla menepuknya sekali, seperti menyapa teman yang akhirnya datang tepat waktu.",jika:"lupa_periksa"},
{who:"Mikayla",text:"Aneh ya. Di sanggar aku hafal semua. Di sini, buka tas saja rasanya kayak ujian."},
{who:"Rani",text:"Aku malah lupa tadi kita masuk lewat pintu yang mana. Kalau ditanya, aku jawab lewat pintu yang terbuka."},
{who:"narasi",text:"Dari ruangan sebelah terdengar hitungan yang sangat keras, lalu tawa. Mikayla membayangkan anak-anak di sana juga sedang mencari jepit dan bertanya jam berapa giliran mereka. Gugup ternyata punya banyak alamat hari itu."},
{who:"Kak Lia",text:"Giliran kita masih lama. Jangan pakai kostum sekarang. Makan sedikit, minum, duduk. Yang mau mengulang gerakan, cukup di kepala atau gerakan tangan kecil."},
{choice:{prompt:"Menunggu giliran masih lama. Apa yang Mikayla lakukan dengan waktunya?",options:[
{text:"Duduk, minum, dan mengulang urutan tarian dalam hati",arah:"sehat",effects:{mental:4,hidrasi:5,fokus:4,stres:-3},flag:"y05_tunggu_tenang",response:[{who:"narasi",text:"Di dalam kepalanya, musik berjalan pelan dan formasi berpindah tanpa tabrakan. Badannya tetap duduk, tetapi ingatannya bekerja."},{who:"Mikayla",text:"Ternyata latihan di kepala juga capek, tapi kakiku tidak ikut protes."}]},
{text:"Mengulang tarian penuh di sela kursi sampai berkeringat",arah:"paksa",effects:{fisik:-6,stamina:-6,stres:4},flag:"y05_tampil_duluan",response:[{who:"narasi",text:"Baru separuh tarian, Mikayla hampir menyenggol gantungan kostum. Ruangan itu jelas tidak dirancang untuk penampilan rahasia."},{who:"Kak Lia",text:"Duduk, Kayla. Panggungmu belum mulai, jangan dihabiskan di ruang tunggu."}]},
{text:"Mengganggu Rani terus supaya tidak sempat merasa gugup",arah:"konflik",effects:{kelompok:-4,mental:-3,stres:3},response:[{who:"narasi",text:"Candaan pertama lucu, yang kelima mulai melelahkan. Rani memindahkan tasnya menjauh dan Mikayla sadar ia baru saja meminjam ketenangan temannya."},{who:"Rani",text:"Aku juga gugup, Kayla. Jangan dijadikan obat gugup terus ya."}]}
]}},
{who:"narasi",text:"Jarum jam di dinding bergerak dengan kecepatan yang terasa tidak sopan. Mikayla belajar pelajaran pertama dari belakang panggung: tampil itu sebentar, menunggu itu pekerjaan tersendiri, dan pekerjaan itu juga harus dilakukan dengan benar."}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Menjelang siang, giliran bersiap dimulai. Chevyta membantu merapikan rambut Mikayla, menyisirnya pelan-pelan supaya tidak ada yang tertarik. Tangan Ibu yang sama yang setiap pagi mengikat rambut untuk sekolah, hari ini bekerja lebih hati-hati."},
{who:"Mikayla",text:"Bu, sanggulnya jangan kencang-kencang ya. Nanti kepalaku mikirnya ke sanggul, bukan ke hitungan."},
{who:"Chevyta",text:"Rapi itu tidak harus menyiksa. Kalau ada yang sakit atau menarik, bilang. Ibu bukan tukang sulap, Ibu perlu dikasih tahu."},
{who:"narasi",text:"Di kursi sebelah, Salsa sedang menghitung jepitnya seperti menghitung uang. Rani menatap cermin dan berlatih tersenyum, lalu tersenyum sungguhan karena senyum latihannya terlihat aneh."},
{who:"Salsa",text:"Jepit hitam enam, cadangan dua. Kalau ada yang hilang hari ini, dia hilang dengan sengaja."},
{who:"Chevyta",text:"Kayla, lihat cermin. Rambutmu sudah rapi. Kamu mirip Ibu waktu muda, tapi matanya mata anak yang sedang menunggu giliran."},
{who:"Mikayla",text:"Ibu waktu muda pernah gugup juga tidak? Atau Ibu dari dulu sudah tenang begini?"},
{who:"Chevyta",text:"Ibu juga pernah gugup. Tenang itu bukan bawaan lahir, Kayla. Itu kebiasaan bernapas sebelum panik mengambil alih."},
{who:"narasi",text:"Mikayla memandang bayangan mereka berdua di cermin. Ibu dan anak, rambut sama-sama rapi, wajah yang jelas satu keluarga. Untuk sesaat, gedung besar itu terasa lebih kecil karena ada orang rumah di dalamnya."},
{minigame:"sanggul",title:"Merapikan Sanggul Tanpa Terburu-buru",difficulty:1},
{choice:{prompt:"Satu jepit terasa menarik rambut Mikayla.",options:[
{text:"Meminta Ibu membetulkannya sekarang juga",arah:"sehat",effects:{ibu:4,mental:3,fokus:3},flag:"y05_jepit_dibetulkan",response:[{who:"narasi",text:"Chevyta melepas jepit itu dan memasangnya ulang dalam beberapa detik. Masalah yang tadi terasa besar ternyata selesai karena diucapkan."},{who:"Chevyta",text:"Nah. Mulut itu juga perlengkapan tari, buat bilang kalau ada yang tidak enak."}]},
{text:"Menahannya diam-diam agar tidak merepotkan siapa pun",arah:"paksa",effects:{fisik:-4,fokus:-5,stres:4},flag:"y05_tahan_jepit",response:[{who:"narasi",text:"Jepit kecil itu berhasil mengambil tempat yang besar di kepala Mikayla. Setiap kali ia menoleh, ada tarikan kecil yang mengingatkannya."},{who:"Mikayla",text:"Cuma jepit. Masa kalah sama jepit? ...Ternyata bisa."}]},
{text:"Mencabutnya sendiri sampai rambutnya ikut berantakan",arah:"abaikan",effects:{stres:5,ibu:-3,fokus:-3},response:[{who:"narasi",text:"Satu jepit lepas, tiga helai rambut ikut kabur. Salsa menghela napas panjang seperti guru yang melihat PR dikerjakan dengan krayon."},{who:"Salsa",text:"Duduk. Jangan bergerak. Kita selamatkan rambutmu dulu, baru panggungnya."}]}
]}},
{who:"narasi",text:"Ketika rambut semua anak selesai, ruangan berubah pelan-pelan. Anak-anak yang tadi datang dengan baju biasa mulai terlihat seperti penari, walau yang satu masih mencari kaus kaki dan yang lain masih mengunyah roti."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kostum dipakai bergantian di balik sekat, dengan bantuan Ibu dan Kak Lia memastikan semuanya sopan, rapi, dan bisa dipakai bergerak. Mikayla mengangkat kedua tangannya, berputar kecil, lalu duduk dan berdiri lagi seperti yang diajarkan saat pengepasan."},
{who:"narasi",text:"Ikatan yang dulu dibetulkan Ibu terasa pas hari ini. Mikayla bisa bernapas penuh, dan ia baru mengerti bahwa persiapan yang baik memang terasa seperti tidak ada apa-apa.",jika:"kostum_nyaman"},
{who:"Rani",text:"Aku sudah jadi penari. Perutku belum. Perutku masih anak kelas empat yang belum makan siang."},
{who:"Kak Lia",text:"Makan bekalnya sekarang, jangan menunggu lapar berubah jadi pusing. Yang ringan saja, dan jauhkan dari kostum."},
{who:"narasi",text:"Bekal dari Ibu dibuka di meja: nasi dan lauk yang sudah dikenal Mikayla, bukan makanan baru yang mengejutkan. Chevyta memang sengaja memasak yang biasa. Hari yang tidak biasa, kata Ibu, tidak perlu ditambah kejutan dari piring."},
{who:"Mikayla",text:"Bu, kalau aku makan, nanti ngantuk tidak? Kalau tidak makan, aku takut lemas. Perutku banyak maunya."},
{who:"Chevyta",text:"Makan secukupnya, pelan-pelan. Badanmu itu yang akan menari, Kayla. Dia perlu bahan bakar, bukan ceramah."},
{who:"narasi",text:"Di sekeliling meja, anak-anak makan dengan serbet di pangkuan seperti tamu undangan yang sangat berhati-hati. Salsa mengawasi selendang semua orang dari jauh, siap menegur saus yang berani mendekat."},
{who:"Salsa",text:"Makan boleh, noda jangan. Selendang kita warnanya sudah ditentukan, tidak perlu tambahan sambal."},
{choice:{prompt:"Bekal makan siang ada di depan Mikayla, giliran tampil masih belum dekat.",options:[
{text:"Makan secukupnya dan minum, lalu duduk beristirahat",arah:"sehat",effects:{kenyang:7,hidrasi:5,stamina:5,ibu:3},flag:"y05_makan_cukup",response:[{who:"narasi",text:"Perutnya tenang, kepalanya ikut lebih jernih. Mikayla baru sadar sebagian gugupnya tadi ternyata lapar yang menyamar."},{who:"Mikayla",text:"Oh. Ternyata aku tidak setakut itu. Aku cuma belum makan."}]},
{text:"Hanya mengunyah sedikit karena takut tidak bisa bergerak",arah:"paksa",effects:{kenyang:-5,stamina:-5,mental:-3},flag:"y05_makan_separuh",response:[{who:"narasi",text:"Mikayla menutup bekalnya terlalu cepat. Setengah jam kemudian, bau makanan rombongan lain terasa seperti pengumuman yang ditujukan khusus kepadanya."},{who:"Chevyta",text:"Kayla, menari itu pakai tenaga. Jangan pelit sama badan sendiri."}]},
{text:"Makan sambil berdiri dan mengulang gerakan tangan",arah:"abaikan",effects:{fokus:-4,stres:3,kelompok:-3},response:[{who:"narasi",text:"Satu tangan memegang sendok, tangan lain menghafal gerakan. Hasilnya dua-duanya setengah, dan Salsa hampir berteriak melihat selendang yang terlalu dekat dengan piring."},{who:"Salsa",text:"Duduk. Makan itu juga koreografi, gerakannya cuma satu: duduk."}]}
]}},
{who:"narasi",text:"Sesudah makan, ruangan menjadi lebih pelan. Ada yang bersandar memejamkan mata, ada yang membaca ulang daftar giliran. Mikayla mendengar musik samar dari panggung yang jauh, seperti hujan di atap rumah orang lain."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Pengumuman dari pengeras suara menyebut nomor-nomor giliran yang bukan nomor mereka. Setiap kali suara itu datang, semua kepala terangkat. Setiap kali bukan mereka, semua kepala turun lagi, seperti tarian yang tidak pernah dilatih."},
{who:"Rani",text:"Aku sudah deg-degan enam kali. Kalau giliran kita datang, deg-deganku mungkin sudah habis."},
{who:"Kak Lia",text:"Bagus kalau begitu. Yang penting kakimu tidak ikut habis. Duduk yang benar, Rani, jangan melipat kaki terlalu lama."},
{who:"narasi",text:"Mikayla memperhatikan Kak Lia. Pelatihnya juga menunggu, juga mendengar pengumuman yang sama, tetapi ia memakai waktu itu untuk memeriksa daftar, menuangkan air, dan memastikan tidak ada anak yang diam terlalu lama di sudut."},
{who:"Mikayla",text:"Kak Lia tidak gugup? Kakak yang ngajarin, kalau kami salah, Kakak ikut dilihat orang."},
{who:"Kak Lia",text:"Kakak gugup juga. Bedanya, Kakak sudah tahu gugup itu tidak selesai dengan mondar-mandir. Tugas Kakak sekarang menjaga kalian tetap siap, bukan menambah panik."},
{who:"narasi",text:"Jawaban itu tinggal di kepala Mikayla lebih lama dari yang ia kira. Ternyata orang dewasa pun tidak kebal gugup; mereka hanya punya pekerjaan untuk dilakukan sambil gugup."},
{who:"Mikayla",text:"Kalau begitu tugasku sekarang apa, Kak? Biar gugupku ada temannya."},
{who:"Kak Lia",text:"Jaga botol minummu, ingat tempat tasmu, dan temani Rani supaya dia tidak menghitung deg-degannya sendiri."},
{choice:{prompt:"Pengumuman giliran lain terdengar lagi dari pengeras suara.",options:[
{text:"Menemani Rani dan mengobrol pelan tentang hal biasa",arah:"sehat",effects:{kelompok:5,mental:4,stres:-4},flag:"y05_temani_rani",response:[{who:"narasi",text:"Mereka membicarakan bekal, kucing di dekat sanggar, dan PR yang menunggu di rumah. Hal-hal biasa itu ternyata tali yang kuat untuk memegang hari yang tidak biasa."},{who:"Rani",text:"Aneh. Ngomongin PR bikin aku lebih tenang. Jangan bilang guru ya."}]},
{text:"Berdiri di dekat pintu mendengarkan setiap pengumuman",arah:"paksa",effects:{stres:6,fisik:-4,fokus:-3},flag:"y05_jaga_pintu",response:[{who:"narasi",text:"Setiap bunyi pengeras suara membuat bahunya naik. Mikayla menjadi penjaga pintu yang tidak ditugaskan siapa pun, dan tugas itu melelahkan."},{who:"Kak Lia",text:"Pintunya tidak akan kabur, Kayla. Duduklah."}]},
{text:"Pura-pura tidak peduli dan menolak diajak bicara",arah:"konflik",effects:{kelompok:-5,mental:-4},response:[{who:"narasi",text:"Mikayla memalingkan wajah setiap kali Rani bicara. Ia ingin terlihat kuat, tetapi yang terasa justru sendirian di ruangan yang penuh teman."},{who:"Rani",text:"Ya sudah. Kalau butuh teman gugup, aku di sini."}]}
]}},
{who:"narasi",text:"Musik dari panggung berhenti, tepuk tangan terdengar jauh, lalu musik lain mulai. Mikayla menghitung dalam hati bukan untuk menari, melainkan untuk mengingatkan diri bahwa waktu memang bergerak, walau pelan."}
]},
{bg:"walkot",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"netral"},{id:"salsa",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di tengah menunggu, Kak Lia mengizinkan mereka berjalan sebentar ke koridor untuk meluruskan kaki, asal berdua-dua dan tidak jauh. Mikayla dan Salsa berjalan pelan melewati jendela besar yang memperlihatkan halaman gedung dan jalanan Jakarta Timur di luar."},
{who:"Salsa",text:"Lihat, di luar orang-orang jalan biasa saja. Ada yang beli es, ada yang nunggu angkutan. Mereka tidak tahu di dalam sini ada anak yang deg-degan."},
{who:"Mikayla",text:"Enak ya jadi mereka. Tugasnya cuma beli es."},
{who:"Salsa",text:"Kamu juga nanti beli es. Bedanya kamu nari dulu. Urutannya saja yang dibalik."},
{who:"narasi",text:"Seorang anak dari rombongan lain lewat sambil menangis pelan, ditemani ibunya. Tidak ada yang menertawakan. Di belakang panggung, semua orang tahu rasanya, bahkan yang pura-pura tidak tahu."},
{who:"Mikayla",text:"Kalau aku nangis nanti gimana, Sal? Bukan sekarang. Nanti, kalau sudah dekat giliran."},
{who:"Salsa",text:"Ya nangis sebentar, lap, lalu nari. Air mata tidak membatalkan latihan berbulan-bulan, Kayla."},
{who:"narasi",text:"Chevyta menyusul dengan botol minum Mikayla yang tertinggal di kursi. Ibu tidak mengomel; hari itu sudah cukup penuh tanpa omelan tambahan."},
{who:"Chevyta",text:"Minum dulu. Koridor ini dingin, tapi badanmu tetap bekerja. Ibu lihat dari tadi kamu cuma memegang botolnya."},
{choice:{prompt:"Di koridor yang dingin, dengan giliran yang belum juga datang.",options:[
{text:"Minum, berjalan pelan, lalu kembali sebelum dipanggil",arah:"sehat",effects:{hidrasi:6,stamina:3,mental:3,ibu:3},flag:"y05_jalan_sebentar",response:[{who:"narasi",text:"Kakinya terasa hidup lagi dan kepalanya lebih ringan. Kembali ke ruang tunggu, Mikayla tidak lagi merasa dikurung oleh jam dinding."},{who:"Chevyta",text:"Nah, wajahmu sudah wajah orang lagi, bukan wajah jam dinding."}]},
{text:"Mengintip panggung dari pintu samping untuk melihat saingan",arah:"abaikan",effects:{stres:6,mental:-4,fokus:-4},flag:"y05_intip_panggung",response:[{who:"narasi",text:"Dari celah pintu, rombongan yang sedang tampil terlihat sangat rapi dan sangat jauh. Mikayla lupa bahwa dari jauh, semua orang terlihat tidak pernah gugup."},{who:"Salsa",text:"Sudah. Menonton orang tidak menambah hafalan kita."}]},
{text:"Menolak minum karena takut harus ke toilet saat dipanggil",arah:"paksa",effects:{hidrasi:-6,fisik:-4,stres:3},response:[{who:"narasi",text:"Tenggorokannya kering dan kepalanya mulai berat. Chevyta tetap menyodorkan botol itu dengan sabar yang tidak bisa ditawar."},{who:"Chevyta",text:"Toilet ada, waktunya ada. Yang tidak ada itu penari yang bisa menari tanpa minum."}]}
]}},
{who:"narasi",text:"Mereka kembali tepat ketika pengumuman berikutnya terdengar. Masih bukan giliran mereka, tetapi nomornya makin dekat. Ruangan yang tadi mengantuk mulai duduk lebih tegak."}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kak Lia mengumpulkan mereka untuk pemanasan. Bukan latihan, katanya, hanya mengingatkan badan bahwa ia akan dipakai. Leher, bahu, pergelangan, pinggang, kaki; semuanya dibangunkan pelan-pelan seperti mengetuk pintu kamar satu per satu."},
{who:"Kak Lia",text:"Pemanasan itu bukan pamer lentur. Dengarkan badan masing-masing. Yang kaku dilonggarkan, yang sudah siap jangan dipaksa lebih jauh."},
{who:"Rani",text:"Badanku bilang dia kaget. Tadi disuruh duduk lama, sekarang disuruh bangun."},
{who:"Kak Lia",text:"Makanya dibangunkan pelan-pelan, bukan diteriaki."},
{who:"narasi",text:"Mikayla mengikuti hitungan dengan sungguh-sungguh. Anehnya, bergerak membuat gugupnya mengecil. Badannya yang dari tadi hanya disuruh menunggu akhirnya diberi pekerjaan yang ia kenal."},
{who:"narasi",text:"Karena tadi ia makan secukupnya, pemanasan terasa ringan. Mikayla diam-diam berterima kasih pada bekal Ibu, yang ternyata ikut menjadi bagian dari persiapan panggung.",jika:"y05_makan_cukup"},
{who:"narasi",text:"Perutnya yang hanya diisi sedikit mulai berbunyi di tengah pemanasan. Kak Lia mendengarnya dan tanpa banyak kata menyuruh Mikayla minum dan makan roti kecil dari meja.",jika:"y05_makan_separuh"},
{minigame:"pemanasan",title:"Membangunkan Badan Pelan-Pelan",difficulty:1},
{who:"Mikayla",text:"Kak, kalau sudah pemanasan begini, aku rasanya mau langsung tampil. Menunggu lagi nanti badanku tidur lagi tidak?"},
{who:"Kak Lia",text:"Nanti kita bangunkan lagi sebentar sebelum naik. Badan itu bukan lampu yang cuma bisa nyala sekali, Kayla."},
{choice:{prompt:"Pemanasan selesai, tetapi giliran mereka belum dipanggil.",options:[
{text:"Duduk lagi dengan tenang dan menjaga badan tetap hangat",arah:"sehat",effects:{fisik:4,mental:3,stamina:3},flag:"y05_jaga_hangat",response:[{who:"narasi",text:"Mikayla menyampirkan kain tipis di bahu dan duduk tanpa melipat kaki. Ia siap, tetapi tidak menghabiskan kesiapannya."},{who:"Kak Lia",text:"Itu namanya siap. Bukan gelisah, bukan tidur."}]},
{text:"Mengulang gerakan tersulit berkali-kali di sudut ruangan",arah:"paksa",effects:{fisik:-6,stamina:-6,stres:4},flag:"y05_ulang_sudut",response:[{who:"narasi",text:"Gerakan yang di sanggar selalu berhasil mulai terasa asing karena diulang tanpa musik dan tanpa teman. Mikayla berhenti dengan napas cepat dan ragu yang baru."},{who:"Salsa",text:"Kayla, gerakan itu sudah hafal sama kamu. Jangan dibuat bosan."}]},
{text:"Rebahan dan memejamkan mata sampai hampir tertidur",arah:"abaikan",effects:{fokus:-5,stamina:2,mental:-3},response:[{who:"narasi",text:"Rani menggoyang bahunya pelan ketika pengumuman terdengar. Mikayla bangun dengan kaget yang tidak enak, seperti dipanggil guru saat melamun."},{who:"Rani",text:"Bangun, penari. Mimpinya dilanjutkan di rumah saja."}]}
]}},
{who:"narasi",text:"Di luar, suara tepuk tangan datang dan pergi. Mikayla mulai bisa membedakan tepuk tangan pembuka dan tepuk tangan penutup, dan ia merasa sedikit bangga pada ilmu barunya yang tidak diajarkan di sekolah."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"netral"},{id:"salsa",pos:"tengah",expr:"tekad"},{id:"rani",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Kepanikan kecil datang dalam bentuk yang sangat biasa: satu jepit Rani hilang. Bukan jepit cadangan, bukan jepit orang lain, melainkan jepit yang menurut Rani tadi jelas-jelas ada di tangannya."},
{who:"Rani",text:"Tadi ada. Aku pegang. Terus aku dengar pengumuman, terus... jepitnya memutuskan pensiun."},
{who:"Salsa",text:"Tidak ada jepit pensiun hari ini. Semua cari di tempat masing-masing dulu, jangan bongkar tas orang."},
{who:"narasi",text:"Ruangan yang mengantuk tiba-tiba punya misi. Anak-anak memeriksa bawah kursi, saku tas, dan lipatan kain. Mikayla berlutut hati-hati supaya kostumnya tidak kotor, mengintip ke bawah meja bekal."},
{who:"Mikayla",text:"Ran, kamu tadi duduk di mana waktu makan? Jepit itu mungkin ikut makan siang."},
{who:"Rani",text:"Di dekat meja. Tapi aku tidak menaruh jepit di piring, Kayla. Aku masih waras."},
{who:"narasi",text:"Kak Lia tidak ikut panik. Ia mengeluarkan kantong cadangan sanggar dan meletakkannya di meja, supaya semua orang tahu: kalaupun jepit itu tidak ketemu, panggung tidak akan batal gara-gara sepotong logam kecil."},
{who:"Kak Lia",text:"Cadangan ada. Cari boleh, panik jangan. Yang kita jaga hari ini bukan jepit, tapi kepala kalian."},
{choice:{prompt:"Jepit Rani belum ketemu dan wajah Rani mulai memerah.",options:[
{text:"Membantu mencari dengan tenang, lalu menawarkan jepit cadangan",arah:"sehat",effects:{kelompok:5,mental:3,fokus:3},flag:"y05_cari_jepit",response:[{who:"narasi",text:"Jepit itu akhirnya ketemu di lipatan handuk Rani sendiri. Ruangan bersorak kecil, jauh lebih meriah daripada yang pantas diterima sebuah jepit."},{who:"Rani",text:"Dia sembunyi di handukku. Pengkhianat. Makasih ya, Kayla."}]},
{text:"Menyalahkan Rani karena selalu menghilangkan barang",arah:"konflik",effects:{kelompok:-6,mental:-3,stres:4},response:[{who:"narasi",text:"Kata-kata itu keluar lebih tajam dari maksud Mikayla. Rani diam, dan ruangan yang tadi kompak terasa retak sedikit."},{who:"Kak Lia",text:"Kayla. Teman yang panik tidak butuh ditambah malu. Bantu atau diam."}]},
{text:"Tidak ikut mencari karena takut kostum sendiri berantakan",arah:"abaikan",effects:{kelompok:-4,mental:-3},response:[{who:"narasi",text:"Mikayla berdiri di pinggir sambil menjaga selendangnya. Kostumnya aman, tetapi ia tidak suka rasa melihat teman panik sendirian."},{who:"Salsa",text:"Kostummu tidak akan rusak karena menolong orang, Kayla."}]}
]}},
{who:"narasi",text:"Sesudah jepit ketemu, ruangan tertawa lebih mudah. Mikayla menyadari sesuatu: kepanikan kecil yang selesai bersama-sama ternyata membuat mereka lebih dekat daripada ceramah semangat mana pun."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"senang"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Nomor sebelum mereka dipanggil. Ruangan berubah bunyinya: ritsleting ditutup, botol minum dikumpulkan, selendang diperiksa satu per satu. Ibu-ibu dan pendamping diminta bersiap menuju tempat penonton, dan perpisahan kecil terjadi di pintu."},
{who:"Chevyta",text:"Ibu nonton dari depan ya. Kamu tidak usah mencari Ibu di antara penonton. Lihat temanmu, dengar musiknya. Ibu tetap ada, tidak perlu dibuktikan."},
{who:"Mikayla",text:"Kalau aku lupa gerakan di tengah, Bu? Di depan banyak orang?"},
{who:"Chevyta",text:"Kamu kembali ke musik, seperti latihan. Dan kalau hari ini tidak sempurna, kamu tetap anak Ibu yang berani datang dan mencoba. Itu tidak berubah gara-gara satu hitungan."},
{who:"narasi",text:"Mikayla mengangguk. Ia ingin memeluk Ibu, tetapi kostumnya sudah rapi dan Salsa mengawasi dari jauh seperti penjaga gerbang. Chevyta mengerti dan hanya menggenggam kedua tangan anaknya sebentar."},
{who:"Chevyta",text:"Tanganmu dingin. Tidak apa-apa. Tangan dingin juga bisa menari."},
{who:"Mikayla",text:"Ibu jangan nangis di depan ya. Nanti aku ikut nangis, terus Salsa marah karena bedaknya."},
{who:"Chevyta",text:"Ibu usaha. Kamu juga usaha. Kita sama-sama punya tugas hari ini."},
{who:"narasi",text:"Kak Lia memberi waktu sebentar lagi, lalu mengangkat tangan. Pendamping keluar satu per satu. Pintu tertutup, dan yang tersisa hanya pelatih dan anak-anaknya, seperti di sanggar, hanya lantainya berbeda."},
{choice:{prompt:"Ibu sudah menuju tempat penonton. Mikayla berdiri bersama rombongannya.",options:[
{text:"Menarik napas dan mengingat kata-kata Ibu",arah:"sehat",effects:{ibu:5,mental:5,stres:-4},flag:"y05_ingat_ibu",response:[{who:"narasi",text:"Kembali ke musik. Tiga kata itu lebih mudah dipegang daripada seratus larangan jangan salah. Bahu Mikayla turun."},{who:"Mikayla",text:"Oke. Kalau hilang, kembali ke musik. Musiknya tidak ke mana-mana."}]},
{text:"Berjanji dalam hati harus membuat Ibu bangga apa pun caranya",arah:"paksa",effects:{mental:-5,stres:6,motivasi:3},flag:"y05_janji_berat",response:[{who:"narasi",text:"Janji itu terasa seperti tas tambahan yang ia pikul sendiri. Padahal Ibu tidak pernah memintanya; Mikayla yang mengarang bebannya."},{who:"Kak Lia",text:"Kayla, wajahmu seperti membawa koper. Taruh dulu kopernya."}]},
{text:"Menatap pintu terus berharap Ibu kembali",arah:"abaikan",effects:{fokus:-5,mental:-4},response:[{who:"narasi",text:"Pintu itu tidak terbuka lagi, dan Mikayla kehilangan beberapa hitungan penjelasan Kak Lia. Salsa menyenggol lengannya pelan."},{who:"Salsa",text:"Ibumu di depan, Kayla. Kita yang di sini. Dengarkan Kak Lia."}]}
]}},
{who:"narasi",text:"Dari panggung terdengar musik rombongan sebelum mereka. Kak Lia meminta semua berdiri sesuai urutan masuk. Untuk pertama kalinya hari itu, menunggu punya ujung yang terlihat."}
]},
{bg:"belakang-panggung",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Mereka berjalan ke sisi panggung dalam barisan yang jauh lebih rapi daripada perasaan masing-masing. Di sini cahayanya berbeda: gelap di tempat mereka berdiri, terang sekali beberapa langkah di depan. Lantai kayu berderit pelan di bawah kaki."},
{who:"Kak Lia",text:"Dengar Kakak sebentar. Kalian sudah latihan. Kalian saling kenal. Kalau ada yang ragu, lihat temannya, dengar ketukannya. Tidak ada yang menari sendirian hari ini."},
{who:"Rani",text:"Kak, jepitku aman. Aku sudah periksa tiga kali. Yang keempat ini untuk keberuntungan."},
{who:"Salsa",text:"Selendang semua aman. Botol minum di ruangan. Kepala semua dibawa?"},
{who:"Mikayla",text:"Kepalaku dibawa. Gugupnya juga ikut, tapi dia duduk di belakang saja."},
{who:"narasi",text:"Kak Lia tersenyum kecil. Di panggung, rombongan sebelum mereka menyelesaikan gerakan terakhir dan tepuk tangan pecah. Suaranya dari dekat jauh lebih besar daripada dari ruang tunggu, dan Mikayla merasakan bunyi itu di dadanya."},
{who:"narasi",text:"Ia teringat jam-jam yang baru lewat: koridor, bekal, jepit yang hilang, tangan Ibu yang hangat. Ternyata semua itu bukan waktu kosong sebelum cerita dimulai. Semua itu ceritanya juga."},
{who:"narasi",text:"Karena ia menemani Rani tadi, sekarang Rani berdiri di sampingnya tanpa gemetar berlebihan. Ketenangan, rupanya, bisa dititipkan dari satu anak ke anak lain.",jika:"y05_temani_rani"},
{who:"Petugas",text:"Rombongan berikutnya, siap di sisi panggung ya. Sebentar lagi dipanggil."},
{choice:{prompt:"Beberapa langkah lagi menuju cahaya panggung pertama.",options:[
{text:"Bernapas bersama teman dan melangkah saat dipanggil",arah:"sehat",effects:{mental:5,kelompok:4,motivasi:4},flag:"y05_langkah_pertama",response:[{who:"narasi",text:"Hitungan napas mereka sama, seperti di sanggar. Ketika nama rombongan mereka disebut, kaki Mikayla bergerak sebelum takutnya selesai berdebat."},{who:"Mikayla",text:"Ayo. Kita sudah menunggu lama. Sekarang giliran musiknya."}]},
{text:"Mengulang seluruh tarian dalam kepala dengan panik",arah:"paksa",effects:{mental:-5,stres:6,fokus:-3},response:[{who:"narasi",text:"Urutan gerakan bertabrakan di kepalanya karena dipaksa berlari. Kak Lia menyentuh bahunya dan menyuruhnya mendengar, bukan menghafal ulang."},{who:"Kak Lia",text:"Sudah ada di badanmu, Kayla. Jangan dikeluarkan lagi untuk diperiksa."}]},
{text:"Menunduk terus agar tidak melihat cahaya dan penonton",arah:"abaikan",effects:{mental:-4,motivasi:-3},response:[{who:"narasi",text:"Lantai kayu memang aman dilihat, tetapi tarian mereka dibuat untuk dibagikan. Rani berbisik bahwa penontonnya tidak menggigit."},{who:"Rani",text:"Angkat kepalamu, Kayla. Kita latihan berbulan-bulan bukan buat lantai."}]}
]}},
{who:"narasi",text:"Lalu tirai itu bukan lagi batas antara menunggu dan tampil. Mikayla melangkah melewatinya bersama teman-temannya, membawa seluruh jam di belakang panggung bersamanya: bekal Ibu, jepit Rani, napas yang diatur, dan keberanian yang ternyata dibangun dari hal-hal kecil."},
{who:"narasi",text:"Bertahun-tahun kemudian ia mungkin lupa urutan pengumuman hari itu. Tetapi ia tidak akan lupa bahwa panggung pertama tidak dimulai saat musik berbunyi. Ia dimulai di koridor, ketika seorang anak kelas empat belajar menunggu tanpa kehilangan dirinya."}
]}
]},
{id:"y06",insertAfterKey:"x04",fase:"Kelas 4 SD",title:"Buku yang Tidak Dinilai",subtitle:"Kelas 4 SD — jurnal, surat, dan kata-kata yang disimpan pelan-pelan",scenes:[
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Buku koreksi Mikayla mulai penuh oleh hal-hal yang bukan koreksi. Di sela catatan hitungan ada gambar selendang, daftar bekal favorit, dan kalimat Ibu yang ia tulis dengan huruf kecil. Suatu malam ia menatap halaman itu dan merasa buku itu sedang menjadi dua buku sekaligus."},
{who:"Mikayla",text:"Bu, buku koreksiku campur aduk. Ada gerakan, ada gambar, ada cerita. Nanti Kak Lia bingung, aku juga bingung."},
{who:"Chevyta",text:"Berarti kamu butuh buku lain. Bukan buku pelajaran, bukan buku koreksi. Buku yang isinya boleh campur aduk karena memang punyamu."},
{who:"narasi",text:"Chevyta mengambil buku tulis kosong dari laci, yang sampulnya polos dan belum punya nama. Ia meletakkannya di meja tanpa menyuruh apa-apa. Buku kosong, di tangan anak kelas empat, bisa terasa seperti hadiah atau seperti tugas yang menyamar."},
{who:"Mikayla",text:"Harus ditulis tiap hari? Kalau lupa satu hari, bukunya marah tidak?"},
{who:"Chevyta",text:"Buku tidak bisa marah, Kayla. Tulis kalau ada yang mau ditulis. Tidak ada nilai, tidak ada tanda tangan orang tua, tidak ada yang memeriksa ejaannya."},
{who:"narasi",text:"Tiga baris yang pernah ia tulis sesudah lomba terasa seperti benih. Waktu itu ia menulis supaya tidak lupa; sekarang ia mulai mengerti bahwa menulis juga cara memahami apa yang sudah terjadi.",jika:"x04_tiga_baris"},
{who:"Mikayla",text:"Kalau tulisanku jelek gimana? Di sekolah karanganku selalu ada coretan merahnya."},
{who:"Chevyta",text:"Di buku ini coretan merahnya tidak diundang. Yang penting kamu jujur, bukan rapi. Rapi itu urusan buku sekolah."},
{choice:{prompt:"Buku kosong itu menunggu di meja Mikayla.",options:[
{text:"Menulis nama dan tanggal di halaman pertama, tanpa janji muluk",arah:"sehat",effects:{mental:4,fokus:4,ibu:3,mood:4},flag:"y06_jurnal_dimulai",response:[{who:"narasi",text:"Ia menulis namanya, lalu di bawahnya: buku ini tidak dinilai. Kalimat itu membuat halaman berikutnya terasa jauh lebih ramah."},{who:"Mikayla",text:"Nah. Kalau bukunya sendiri sudah bilang begitu, aku tidak perlu takut."}]},
{text:"Berjanji menulis sepuluh halaman setiap hari tanpa kecuali",arah:"paksa",effects:{stres:5,mental:-3,tidur:-3},flag:"y06_janji_sepuluh_halaman",response:[{who:"narasi",text:"Janji itu terdengar hebat selama kira-kira satu menit. Sesudah itu buku kosong itu berubah menjadi utang yang menunggu di meja."},{who:"Chevyta",text:"Kayla, hobi yang dijadikan hukuman biasanya cepat ditinggalkan."}]},
{text:"Memasukkan buku itu ke laci supaya tidak usah memikirkannya",arah:"abaikan",effects:{mental:-3,mood:-3,ibu:-3},response:[{who:"narasi",text:"Laci ditutup, tetapi buku itu tetap ada di kepala Mikayla. Hal yang disembunyikan memang sering lebih berisik daripada hal yang dihadapi."},{who:"Chevyta",text:"Tidak apa-apa kalau belum mau. Bukunya tidak ke mana-mana."}]}
]}},
{who:"narasi",text:"Malam itu Mikayla hanya menulis sedikit. Bukan cerita besar, hanya tentang sup jagung, betis yang masih pegal, dan cermin sanggar yang ternyata tidak berubah sesudah lomba. Anehnya, sedikit itu terasa cukup."}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Beberapa hari kemudian, Mikayla mencoba menuliskan lomba pertamanya dengan sungguh-sungguh. Ia duduk di meja dapur sementara Ibu menyiapkan makan malam, dan masalahnya langsung muncul: hari itu terlalu besar untuk satu halaman."},
{who:"Mikayla",text:"Bu, aku mulai dari mana? Dari bangun pagi, dari koridor, atau dari musiknya? Semua rasanya penting."},
{who:"Chevyta",text:"Mulai dari yang paling kamu ingat. Cerita tidak selalu mulai dari pagi. Kadang mulai dari jepit yang hilang."},
{who:"Mikayla",text:"Jepit Rani! Itu aku ingat sekali. Terus bekal Ibu. Terus tangan Kak Lia waktu bilang tidak ada yang nari sendirian."},
{who:"narasi",text:"Pensilnya mulai bergerak. Ia tidak menulis gelar apa pun, karena memang bukan itu yang tinggal di kepalanya. Yang tinggal adalah bau bedak, dinginnya koridor, dan rasa lega ketika musik akhirnya mulai."},
{who:"Chevyta",text:"Tulis juga yang tidak enak. Kalau cuma yang bagus, nanti kamu sendiri tidak percaya sama bukumu."},
{who:"Mikayla",text:"Yang tidak enak itu menunggu. Dan takut lupa. Dan jepit yang narik rambut. Boleh ditulis semua?"},
{who:"Chevyta",text:"Justru itu yang membuat ceritanya punyamu. Panggung orang lain juga terang, Kayla. Menunggumu yang berbeda."},
{choice:{prompt:"Halaman tentang lomba pertama mulai terisi.",options:[
{text:"Menulis jujur, termasuk gugup dan hal-hal kecilnya",arah:"sehat",effects:{mental:5,fokus:4,mood:4},flag:"y06_tulis_jujur",response:[{who:"narasi",text:"Tulisannya tidak rapi dan ada kata yang dicoret, tetapi ketika dibaca ulang, hari itu kembali dengan utuh. Mikayla tersenyum pada jepit Rani yang kini abadi di kertas."},{who:"Mikayla",text:"Ternyata ceritaku bagus juga, padahal tidak ada yang meledak atau terbang."}]},
{text:"Menghias cerita supaya terdengar jauh lebih hebat",arah:"abaikan",effects:{mental:-4,fokus:-3,stres:3},flag:"y06_cerita_dihias",response:[{who:"narasi",text:"Setiap kalimat dibuat lebih besar dari kejadian aslinya, sampai Mikayla sendiri tidak mengenali hari itu. Buku yang tidak dinilai pun bisa dibohongi, ternyata."},{who:"Chevyta",text:"Kayla, kamu menulis untuk siapa? Kalau untuk dirimu, dirimu tahu yang sebenarnya."}]},
{text:"Menghapus terus karena tidak ada kalimat yang terasa sempurna",arah:"paksa",effects:{stres:6,mental:-5,fokus:-3},response:[{who:"narasi",text:"Penghapusnya bekerja lebih keras daripada pensilnya. Halaman itu menipis, dan cerita yang tadi dekat mulai menjauh lagi."},{who:"Chevyta",text:"Sempurna itu musuh selesai. Tulis dulu, betulkan belakangan kalau mau."}]}
]}},
{who:"narasi",text:"Makan malam datang dan buku itu ditutup tanpa penyesalan. Mikayla belajar hal baru: cerita yang belum selesai tidak akan kabur, asal ia tahu di halaman mana ia berhenti."}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"guru",pos:"tengah",expr:"netral"},{id:"teman-sd",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di sekolah, guru memberi tugas yang terdengar sederhana: menulis surat untuk seseorang yang pernah menolongmu. Kelas langsung ramai. Ada yang mau menulis untuk ibu, ada yang untuk penjaga sekolah, ada yang bertanya apakah kucing termasuk seseorang."},
{who:"Guru",text:"Suratnya tidak harus panjang. Yang penting jelas: siapa yang menolong, apa yang ia lakukan, dan apa yang kalian rasakan. Terima kasih yang spesifik itu lebih terasa daripada terima kasih yang besar."},
{who:"narasi",text:"Mikayla memutar pensilnya. Daftar orang yang menolongnya panjang sekali: Ibu, Kak Lia, Rani, Salsa, bahkan teman sekelas yang pernah meminjamkan penghapus. Memilih satu terasa seperti mengkhianati yang lain."},
{who:"Mikayla",text:"Bu Guru, kalau yang menolong banyak, suratnya boleh untuk semua tidak?"},
{who:"Guru",text:"Untuk tugas ini, pilih satu dulu. Yang lain tidak hilang, Mikayla. Mereka hanya menunggu giliran, seperti penari."},
{who:"narasi",text:"Teman sebangkunya sudah menulis setengah halaman tentang kakaknya. Mikayla menatap kertasnya yang masih berisi tanggal. Aneh, di jurnal ia bisa menulis apa saja; di kertas tugas, setiap kata terasa ditonton."},
{who:"Mikayla",text:"Kenapa ya, kalau dinilai, kepalaku jadi kosong? Padahal kemarin aku nulis banyak di rumah."},
{who:"Guru",text:"Karena kamu menulis sambil membayangkan coretannya. Coba tulis dulu seperti bercerita, nanti kita rapikan sama-sama."},
{choice:{prompt:"Tugas surat itu harus memilih satu orang.",options:[
{text:"Memilih Ibu dan menulis hal-hal spesifik yang Ibu lakukan",arah:"sehat",effects:{ibu:5,fokus:4,mental:4},flag:"y06_surat_untuk_ibu",response:[{who:"narasi",text:"Ia menulis tentang bekal, rambut yang disisir pelan, dan kalimat kembali ke musik. Surat itu pendek, tetapi setiap barisnya benar."},{who:"Mikayla",text:"Ternyata terima kasih itu gampang kalau ingat kejadiannya, bukan kata besarnya."}]},
{text:"Menyalin pola surat teman sebangku dan mengganti namanya",arah:"abaikan",effects:{fokus:-5,mental:-4},flag:"y06_surat_salin",response:[{who:"narasi",text:"Suratnya selesai cepat dan terasa kosong. Mikayla membacanya dan tidak menemukan Ibunya di mana pun di halaman itu."},{who:"Guru",text:"Ini rapi, Mikayla, tapi Ibu yang mana yang kamu ceritakan? Coba lagi dengan ceritamu sendiri."}]},
{text:"Menulis untuk semua orang sekaligus sampai kertasnya penuh sesak",arah:"paksa",effects:{stres:5,fokus:-4,mental:-3},response:[{who:"narasi",text:"Nama-nama berdesakan dan tidak ada satu pun yang benar-benar diceritakan. Mikayla kehabisan kertas sebelum kehabisan rasa terima kasih."},{who:"Guru",text:"Niatmu baik. Sekarang beri satu orang tempat yang cukup."}]}
]}},
{who:"narasi",text:"Bel istirahat berbunyi dan surat-surat dikumpulkan setengah jadi untuk dilanjutkan besok. Mikayla pulang dengan pikiran baru: ternyata orang-orang dalam hidupnya pantas mendapat surat masing-masing, dan ia punya buku yang tidak dinilai untuk memulainya."}
]},
{bg:"perpustakaan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pustakawan",pos:"tengah",expr:"senang"},{id:"teman-sd",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Perpustakaan sekolah berbau kertas dan kipas angin. Mikayla datang mencari buku tentang surat, tetapi yang ia temukan pertama justru rak cerita anak yang sampulnya warna-warni. Tangannya hampir berkhianat dari tugasnya."},
{who:"Pustakawan",text:"Cari apa, Nak? Wajahmu wajah orang yang tugasnya satu, keinginannya banyak."},
{who:"Mikayla",text:"Buku tentang surat, Bu. Tapi yang itu gambarnya bagus. Boleh lihat sebentar tidak?"},
{who:"Pustakawan",text:"Boleh. Perpustakaan memang tempatnya belok sebentar. Asal ingat jalan pulang ke tugasmu."},
{who:"narasi",text:"Ia membaca beberapa halaman cerita, lalu menemukan buku tipis berisi contoh surat anak-anak dari berbagai kota. Surat-surat itu tidak sempurna. Ada yang lucu, ada yang canggung, ada yang hanya lima baris tetapi membuat Mikayla diam sebentar."},
{who:"Mikayla",text:"Bu, surat yang ini pendek sekali, tapi aku bisa bayangin orangnya. Kok bisa?"},
{who:"Pustakawan",text:"Karena penulisnya menyebut hal kecil yang nyata. Pembaca percaya pada hal kecil, Nak. Kata besar sering cuma lewat."},
{minigame:"belajar",title:"Mencari Kata yang Tepat di Perpustakaan",difficulty:1},
{who:"narasi",text:"Mikayla mencatat bukan kalimatnya, melainkan caranya: sebut kejadiannya, sebut rasanya, tutup dengan terima kasih. Rasanya seperti koreografi, pikirnya. Ada urutan, tetapi yang menari tetap dirinya."},
{choice:{prompt:"Waktu perpustakaan hampir habis dan rak cerita masih memanggil.",options:[
{text:"Meminjam satu buku cerita dan menyelesaikan catatan tugas",arah:"sehat",effects:{fokus:5,mood:5,mental:3},flag:"y06_pinjam_buku",response:[{who:"narasi",text:"Satu buku untuk senang-senang, satu catatan untuk tugas. Mikayla keluar dari perpustakaan merasa seperti orang yang bisa mengatur dua keinginan sekaligus."},{who:"Pustakawan",text:"Kembalikan tepat waktu ya. Buku juga punya jadwal, seperti penari."}]},
{text:"Membaca terus sampai lupa tugas suratnya",arah:"abaikan",effects:{fokus:-5,stres:4,mood:3},response:[{who:"narasi",text:"Ceritanya seru dan tugasnya menunggu dengan sabar yang mengancam. Mikayla baru ingat ketika bel berbunyi."},{who:"Mikayla",text:"Aduh. Bukunya bagus, tapi suratku belum jadi orang."}]},
{text:"Menyalin contoh surat terbaik kata demi kata",arah:"paksa",effects:{mental:-4,fokus:-3},response:[{who:"narasi",text:"Salinannya rapi dan asing. Pustakawan yang lewat hanya berkata bahwa surat pinjaman biasanya tidak sampai ke hati siapa pun."},{who:"Pustakawan",text:"Tiru caranya boleh, Nak. Isinya biar punyamu."}]}
]}},
{who:"narasi",text:"Di tasnya sekarang ada buku pinjaman, buku koreksi, dan buku yang tidak dinilai. Tiga buku, tiga tugas yang berbeda, dan Mikayla mulai suka membedakan ketiganya."}
]},
{bg:"ruang-keluarga",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Surat tugas untuk Ibu selesai di sekolah, tetapi Mikayla merasa ada versi lain yang tidak cocok untuk dinilai. Malam itu, di ruang keluarga, ia menulis surat kedua di jurnalnya: yang lebih jujur, lebih berantakan, dan tidak perlu rapi."},
{who:"narasi",text:"Ia menulis tentang pagi-pagi ketika Ibu bangun lebih dulu, tentang tas yang selalu diperiksa, tentang khawatir Ibu yang kadang terdengar seperti omelan padahal sebenarnya sayang yang sedang capek."},
{who:"Mikayla",text:"Bu, Ibu lagi apa? Aku cuma nanya. Bukan karena aku lagi nulis sesuatu tentang Ibu."},
{who:"Chevyta",text:"Ibu lagi melipat baju. Dan kalimatmu barusan sangat mencurigakan, tapi Ibu pura-pura tidak dengar."},
{who:"narasi",text:"Mikayla tersenyum dan menunduk lagi. Ada hal yang lebih mudah ditulis daripada diucapkan, terutama untuk anak kelas empat yang kalau bicara serius suka berakhir tertawa sendiri."},
{who:"Mikayla",text:"Bu, kalau orang nulis surat tapi tidak dikasih ke orangnya, suratnya tetap surat tidak?"},
{who:"Chevyta",text:"Tetap. Kadang surat itu untuk yang menulis dulu. Dikasih atau tidak, itu keputusan berikutnya."},
{who:"narasi",text:"Ia menutup surat itu tanpa tanda tangan besar. Hanya namanya dan gambar selendang kecil di pojok. Lalu ia duduk menatap halaman itu, menimbang keberaniannya seperti menimbang tas sebelum berangkat."},
{choice:{prompt:"Surat untuk Ibu selesai, Ibu ada di ruangan yang sama.",options:[
{text:"Membacakan sebagian untuk Ibu dengan suara pelan",arah:"sehat",effects:{ibu:5,mental:5,mood:5},flag:"y06_bacakan_surat",response:[{who:"narasi",text:"Suaranya kecil di awal, lalu lebih mantap. Chevyta berhenti melipat baju dan mendengarkan sampai selesai, seperti mendengarkan musik yang tidak boleh disela."},{who:"Chevyta",text:"Terima kasih, Kayla. Ibu simpan kata-katamu baik-baik, walau bukunya tetap punyamu."}]},
{text:"Menyimpan surat itu dulu sampai merasa siap",arah:"sehat",effects:{mental:3,fokus:3,ibu:2},flag:"y06_surat_disimpan",response:[{who:"narasi",text:"Buku itu ditutup dengan hati-hati. Belum diberikan bukan berarti tidak berarti; Mikayla tahu surat itu ada, dan itu mengubah caranya menatap Ibu malam itu."},{who:"Mikayla",text:"Nanti ya, Bu. Maksudku, tidak apa-apa. Aku cuma lagi mikir."}]},
{text:"Merobek halaman itu karena malu sendiri membacanya",arah:"konflik",effects:{mental:-5,ibu:-3,mood:-4},response:[{who:"narasi",text:"Kertas itu robek lebih mudah daripada yang ia kira, dan penyesalannya datang secepat itu juga. Kata-kata jujur ternyata tidak bisa dipanggil kembali dengan mudah."},{who:"Chevyta",text:"Kayla? Tidak apa-apa kalau belum siap. Tapi jangan musuhi tulisanmu sendiri."}]}
]}},
{who:"narasi",text:"Malam berjalan seperti biasa: baju dilipat, tas sekolah disiapkan, lampu dapur dimatikan. Hanya saja sekarang ada buku kecil yang tahu lebih banyak tentang keluarga itu daripada kalender di dinding."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Surat berikutnya lebih sulit: untuk Kak Lia. Mikayla menulis drafnya di jurnal sebelum latihan, duduk di pinggir sanggar sementara anak-anak lain berdatangan. Setiap kalimat terasa terlalu resmi atau terlalu kekanak-kanakan, dan ia memang masih anak-anak."},
{who:"Mikayla",text:"Kepada Kak Lia yang terhormat... tidak, itu kayak surat izin. Halo Kak Lia... itu kayak mau pinjam jepit."},
{who:"Salsa",text:"Kamu nulis apa sih, dari tadi coret-coret? Wajahmu kayak lagi ulangan matematika."},
{who:"Mikayla",text:"Surat terima kasih. Buat Kak Lia. Tapi jangan bilang-bilang, belum jadi. Mungkin tidak jadi selamanya."},
{who:"Salsa",text:"Kak Lia itu ngajarin kita nari, bukan menilai surat. Tulis saja kayak kamu ngomong, tapi yang sopan."},
{who:"narasi",text:"Mikayla mencoba lagi. Ia menulis tentang pintu sanggar yang dulu hanya ia intip, tentang tes Sirih Kuning yang mendadak, tentang pelatih yang tidak pernah menyuruhnya menjadi orang lain supaya bisa menari."},
{who:"narasi",text:"Evaluasi jujur sesudah lomba masih ia ingat: Kak Lia menyebut yang baik dan yang perlu diperbaiki tanpa membuat siapa pun merasa kecil. Itu pun masuk ke suratnya, karena terima kasih yang spesifik memang lebih terasa.",jika:"x04_evaluasi_jujur"},
{who:"Kak Lia",text:"Kayla, lima menit lagi kita mulai. Bukunya ditutup dulu ya, badannya yang dibuka."},
{who:"Mikayla",text:"Siap, Kak. Bukunya istirahat, akunya kerja."},
{choice:{prompt:"Draf surat untuk Kak Lia belum selesai dan latihan akan mulai.",options:[
{text:"Menutup jurnal dan latihan dengan kepala penuh",arah:"sehat",effects:{fokus:5,pelatih:3,mental:3},flag:"y06_draf_ditunda",response:[{who:"narasi",text:"Surat itu menunggu dengan sabar di tas. Di lantai sanggar, Mikayla menemukan kalimat-kalimat baru justru dari gerakan yang sedang ia lakukan."},{who:"Mikayla",text:"Ternyata surat juga bisa dilatih seperti tarian. Sedikit-sedikit."}]},
{text:"Terus menulis di pinggir sampai ketinggalan pemanasan",arah:"abaikan",effects:{fisik:-4,pelatih:-4,fokus:-4},response:[{who:"narasi",text:"Ketika ia akhirnya berdiri, teman-temannya sudah hangat dan badannya masih dingin. Kak Lia menyuruhnya pemanasan sendiri di sudut, dan itu tidak menyenangkan."},{who:"Kak Lia",text:"Menulis itu bagus, Kayla. Tapi badan yang tidak dibangunkan tidak bisa diajak menari."}]},
{text:"Memberikan draf berantakan itu sekarang juga karena tidak sabar",arah:"paksa",effects:{stres:5,mental:-3,pelatih:2},response:[{who:"narasi",text:"Kak Lia menerimanya dengan bingung, lalu membaca coretan-coretan itu sambil tersenyum. Mikayla ingin menghilang ke balik cermin."},{who:"Kak Lia",text:"Kakak terima niatnya. Versi jadinya Kakak tunggu, tidak usah buru-buru."}]}
]}},
{who:"narasi",text:"Latihan sore itu berjalan biasa dan baik. Di perjalanan pulang, Mikayla tahu surat untuk pelatihnya akan selesai, hanya saja tidak malam ini, dan untuk sekali ini ia tidak menganggap belum selesai sebagai gagal."}
]},
{bg:"taman",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Hari Minggu, Rani dan Salsa datang membawa foto-foto lomba yang dicetak kecil-kecil. Mereka duduk di taman dekat rumah dengan bekal dan gunting tumpul, berencana membuat halaman kenangan masing-masing sebelum foto-foto itu hilang ke dasar laci."},
{who:"Rani",text:"Lihat wajahku di foto ini. Aku tersenyum kayak orang yang jepitnya tidak pernah hilang. Penipuan besar."},
{who:"Salsa",text:"Foto memang cuma mengambil satu detik. Makanya jurnal Kayla penting, dia mengambil jam-jam yang lain."},
{who:"Mikayla",text:"Aku mau tempel foto yang ini. Bukan yang di panggung, yang di ruang tunggu. Kita lagi makan bekal, kostumnya sudah rapi."},
{who:"Rani",text:"Itu foto paling jujur. Penari hebat dan kotak bekalnya."},
{who:"narasi",text:"Mereka membagi foto seperti membagi kue: adil, tetapi tetap ada perdebatan kecil tentang foto yang paling lucu. Mikayla menulis keterangan di bawah setiap foto dengan huruf yang ia usahakan terbaca oleh dirinya di masa depan."},
{minigame:"foto",title:"Menyusun Foto Kenangan Lomba Pertama",difficulty:1},
{who:"Salsa",text:"Tulis tanggalnya, Kayla. Nanti kalau kita sudah besar, kita akan lupa ini lomba yang mana."},
{who:"Mikayla",text:"Lomba pertama tidak akan lupa. Tapi iya, aku tulis. Biar aku yang besar tidak usah menebak-nebak."},
{choice:{prompt:"Halaman kenangan itu hampir penuh, tersisa satu tempat kosong.",options:[
{text:"Membiarkan satu tempat kosong untuk panggung berikutnya",arah:"sehat",effects:{motivasi:5,mental:4,kelompok:3},flag:"y06_tempat_kosong",response:[{who:"narasi",text:"Kotak kosong itu ia beri garis putus-putus dan tanda tanya kecil. Bukan janji yang menekan, hanya pintu yang dibiarkan terbuka."},{who:"Rani",text:"Bagus. Nanti foto berikutnya kita yang pilih, jangan sampai jepitku yang menentukan."}]},
{text:"Memenuhi semuanya dengan stiker sampai fotonya tertutup",arah:"abaikan",effects:{fokus:-3,mood:3,mental:-2},response:[{who:"narasi",text:"Halamannya meriah sekali dan kenangannya bersembunyi di balik bintang-bintang kertas. Salsa melepas dua stiker dengan izin yang setengah hati."},{who:"Salsa",text:"Kenangan itu tokoh utamanya, Kayla. Stiker cuma penonton."}]},
{text:"Bertengkar soal foto lucu yang cuma ada satu lembar",arah:"konflik",effects:{kelompok:-5,mood:-4},response:[{who:"narasi",text:"Foto itu hampir robek di antara dua tangan. Mereka berhenti, malu sendiri, dan akhirnya sepakat mencetak ulang minggu depan."},{who:"Rani",text:"Kita ini penari kelompok. Masa kalah sama satu foto."}]}
]}},
{who:"narasi",text:"Sore itu jurnal Mikayla bertambah tebal oleh foto dan keterangan. Ia mulai mengerti bahwa kenangan juga perlu diurus, sama seperti kostum: dilipat rapi supaya bisa dipakai lagi nanti."}
]},
{bg:"hujan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Hujan sore membatalkan rencana keluar dan membuat rumah terdengar seperti drum yang dipukul pelan. Mikayla duduk dekat jendela dengan jurnalnya dan mendapat ide yang menurutnya sangat dewasa: menulis surat untuk dirinya sendiri di masa depan."},
{who:"Mikayla",text:"Bu, kalau aku nulis buat aku yang sudah besar, aku yang besar bakal ingat tidak ya rasanya jadi aku yang sekarang?"},
{who:"Chevyta",text:"Mungkin tidak semua. Makanya suratmu berguna. Orang dewasa sering lupa bahwa dulu mereka juga takut pada hal kecil."},
{who:"narasi",text:"Ia menulis dengan serius. Tentang selendang pertamanya, tentang teman-temannya, tentang takut lupa gerakan dan ternyata tetap bisa kembali ke musik. Ia juga menulis hal yang sedang ia sukai dan hal yang sedang membuatnya kesal, supaya surat itu tidak berbohong."},
{who:"Mikayla",text:"Aku tulis juga: kalau kamu baca ini dan kamu lagi capek, istirahat dulu. Aku yang kecil saja tahu itu."},
{who:"Chevyta",text:"Itu nasihat yang bagus. Semoga kamu yang besar mau mendengarkan kamu yang kecil."},
{who:"narasi",text:"Hujan menebal, lalu menipis. Mikayla melipat surat itu dan menyelipkannya di halaman belakang jurnal, dengan tulisan di luarnya: buka kalau sudah lebih besar, atau kalau sedang butuh."},
{who:"Mikayla",text:"Bu, Ibu jangan baca ya. Ini surat rahasia antara aku dan aku."},
{who:"Chevyta",text:"Ibu tidak akan baca. Rahasia yang aman itu juga bagian dari tumbuh, Kayla."},
{choice:{prompt:"Surat untuk masa depan sudah terlipat rapi.",options:[
{text:"Menyimpannya dan percaya pada diri sendiri nanti",arah:"sehat",effects:{mental:5,motivasi:4,ibu:4},flag:"y06_surat_masa_depan",response:[{who:"narasi",text:"Jurnal itu ditutup dengan rasa seperti menanam sesuatu. Mikayla tidak tahu kapan surat itu akan dibuka, dan ketidaktahuan itu justru menyenangkan."},{who:"Mikayla",text:"Semoga aku yang besar masih nari. Kalau tidak, semoga dia tetap ingat rasanya."}]},
{text:"Membukanya lagi lima menit kemudian karena penasaran",arah:"abaikan",effects:{fokus:-3,mood:2,mental:-2},response:[{who:"narasi",text:"Surat masa depan itu ternyata berumur lima menit. Mikayla tertawa sendiri, melipatnya lagi, dan berjanji kali ini sungguhan."},{who:"Chevyta",text:"Masa depanmu datang cepat sekali hari ini."}]},
{text:"Menulis janji-janji besar yang harus ditepati diri masa depan",arah:"paksa",effects:{stres:5,mental:-4,motivasi:2},response:[{who:"narasi",text:"Surat itu berubah menjadi daftar tuntutan. Mikayla membacanya dan merasa kasihan pada dirinya yang besar, yang belum apa-apa sudah diberi utang."},{who:"Mikayla",text:"Kasihan juga aku nanti. Aku coret separuh ah."}]}
]}},
{who:"narasi",text:"Hujan berhenti sebelum makan malam. Di luar, jalanan mengkilap dan bau tanah naik. Mikayla membantu Ibu menata piring, masih memikirkan anak perempuan yang lebih besar yang suatu hari akan membaca tulisannya."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Suatu malam Mikayla menemukan jurnalnya berpindah tempat, dari meja ke atas bantal. Jantungnya berdegup tidak enak. Ia langsung membayangkan semua halaman dibaca, semua rahasia kecilnya diketahui."},
{who:"Mikayla",text:"Bu! Bukuku pindah. Ibu baca ya? Ibu janji tidak baca!"},
{who:"Chevyta",text:"Ibu bersihkan mejamu karena ada tumpahan air, Kayla. Bukunya Ibu pindahkan supaya tidak basah. Ibu tidak membukanya."},
{who:"narasi",text:"Mikayla memeriksa bukunya: kering, lipatan suratnya masih sama, foto-fotonya aman. Marahnya mengempis dan digantikan malu yang lebih pelan datangnya."},
{who:"Mikayla",text:"Maaf, Bu. Aku langsung nuduh. Aku panik soalnya di dalam ada... banyak aku."},
{who:"Chevyta",text:"Ibu tahu. Makanya Ibu tidak buka. Tapi lain kali tanya dulu sebelum meledak ya. Meledak itu capek untuk dua-duanya."},
{who:"narasi",text:"Mereka duduk sebentar di tepi tempat tidur. Chevyta tidak meminta dibacakan apa pun. Kepercayaan, Mikayla pelajari malam itu, kadang bentuknya adalah pintu yang tidak dibuka padahal bisa."},
{who:"Chevyta",text:"Kalau ada halaman yang mau kamu ceritakan, Ibu dengarkan. Kalau tidak, buku itu tetap punyamu. Ibu tidak perlu tahu semuanya untuk sayang sama kamu."},
{choice:{prompt:"Jurnal itu aman, dan Ibu menepati janjinya.",options:[
{text:"Menceritakan satu halaman pilihan sendiri kepada Ibu",arah:"sehat",effects:{ibu:5,mental:5,mood:4},flag:"y06_satu_halaman",response:[{who:"narasi",text:"Ia memilih halaman jepit Rani, dan mereka tertawa sampai perut Mikayla sakit. Berbagi karena mau ternyata jauh lebih enak daripada ketahuan."},{who:"Chevyta",text:"Jepit itu memang pantas masuk buku. Dia bekerja keras hari itu."}]},
{text:"Menyembunyikan jurnal di tempat yang sangat rahasia",arah:"abaikan",effects:{stres:3,mental:-3,ibu:-2},response:[{who:"narasi",text:"Tempat rahasianya begitu bagus sampai dua hari kemudian ia sendiri lupa. Jurnal yang aman dari semua orang termasuk pemiliknya ternyata tidak berguna."},{who:"Mikayla",text:"Bu, Ibu lihat bukuku tidak? Yang rahasia itu. Aku lupa rahasianya di mana."}]},
{text:"Tetap cemberut semalaman walau sudah dijelaskan",arah:"konflik",effects:{ibu:-5,mood:-5,mental:-3},response:[{who:"narasi",text:"Cemberut itu dipertahankan seperti tugas, padahal alasannya sudah hilang. Mikayla tidur dengan perasaan tidak enak yang ia buat sendiri."},{who:"Chevyta",text:"Besok kita bicara lagi ya, Kayla. Malam ini istirahat dulu."}]}
]}},
{who:"narasi",text:"Sebelum tidur, Mikayla menulis satu baris baru: Ibu tidak membuka bukuku. Ia menatap baris itu lama. Di antara semua cerita panggung, baris sederhana itu mungkin yang paling ingin ia ingat."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"pelatih",pos:"tengah",expr:"senang"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Surat untuk Kak Lia akhirnya selesai pada sore yang biasa. Tidak ada upacara. Mikayla hanya menunggu latihan bubar, lalu berjalan ke pelatihnya dengan amplop yang ia buat sendiri dari kertas lipat."},
{who:"Mikayla",text:"Kak Lia, ini buat Kakak. Bukan surat izin. Aku tidak izin apa-apa. Ini cuma... ya, dibaca nanti saja kalau Kakak tidak sibuk."},
{who:"Kak Lia",text:"Terima kasih, Kayla. Kakak baca di rumah dengan tenang. Surat yang ditulis pelan-pelan pantas dibaca pelan-pelan juga."},
{who:"narasi",text:"Rani yang melihat dari jauh mengacungkan dua jempol seperti penonton yang sangat mendukung. Salsa pura-pura sibuk dengan tasnya, tetapi tersenyum juga."},
{who:"Rani",text:"Berhasil! Suratnya sampai. Sekarang jurnalmu resmi punya kantor pos."},
{who:"Mikayla",text:"Tanganku masih dingin. Ternyata ngasih surat itu mirip naik panggung. Bedanya penontonnya satu."},
{who:"narasi",text:"Di perjalanan pulang, Mikayla membuka jurnalnya di halaman baru. Ia menulis tentang amplop kertas lipat, tentang tangan yang dingin, dan tentang pelatih yang berjanji membaca dengan tenang."},
{who:"narasi",text:"Tempat kosong bergaris putus-putus di halaman foto masih menunggu. Mikayla tidak tahu panggung apa yang akan mengisinya, tetapi sekarang ia punya cara untuk menyimpan apa pun yang datang.",jika:"y06_tempat_kosong"},
{who:"Chevyta",text:"Bukumu makin tebal saja, Kayla. Nanti kalau penuh, Ibu carikan lagi yang polos."},
{choice:{prompt:"Jurnal itu sudah menjadi bagian dari hidup Mikayla.",options:[
{text:"Terus menulis seperlunya, tanpa menjadikannya kewajiban",arah:"sehat",effects:{mental:5,fokus:4,motivasi:4},flag:"y06_jurnal_hidup",response:[{who:"narasi",text:"Ada minggu yang penuh halaman, ada minggu yang kosong. Buku itu tidak pernah menagih, dan justru karena itu Mikayla selalu kembali kepadanya."},{who:"Mikayla",text:"Buku yang tidak dinilai itu ternyata yang paling sering aku buka."}]},
{text:"Menjadikan jurnal daftar kesalahan yang harus dibaca tiap malam",arah:"paksa",effects:{stres:6,mental:-5,tidur:-3},response:[{who:"narasi",text:"Halaman-halaman baik tertutup oleh daftar kurang ini dan kurang itu. Buku yang tadinya teman mulai terasa seperti guru yang tidak pernah pulang."},{who:"Chevyta",text:"Kayla, koreksi ada bukunya sendiri. Jangan usir ceritamu dari rumahnya."}]},
{text:"Berhenti menulis karena merasa sudah tidak sempat",arah:"abaikan",effects:{mental:-4,mood:-3},response:[{who:"narasi",text:"Hari-hari berjalan tanpa dicatat dan mulai tercampur satu sama lain. Mikayla merindukan bukunya justru ketika ia paling sibuk."},{who:"Mikayla",text:"Ternyata yang sibuk itu yang paling butuh berhenti sebentar."}]}
]}},
{who:"narasi",text:"Musim tampil yang panjang sudah menunggu di kalender, walau Mikayla belum tahu seberapa panjang. Yang ia tahu: sekarang ia punya buku untuk menaruh hari-harinya, surat yang sudah sampai, dan surat yang menunggu dirinya yang lebih besar."},
{who:"narasi",text:"Di halaman terakhir malam itu ia menulis pendek saja. Hari ini biasa. Aku senang. Lalu ia menutup buku itu dan tidur, tanpa tahu bahwa hari biasa yang dicatat dengan jujur akan menjadi harta ketika hari-hari berikutnya tidak lagi biasa."}
]}
]},
{id:"y07",insertAfterKey:"x05",fase:"Kelas 4 SD",title:"Panggung Kecil di Ujung Perjalanan",subtitle:"Liburan kenaikan kelas — tampil sederhana, jalan yang panjang, dan hujan pulang",scenes:[
{bg:"teras",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Liburan kenaikan kelas terasa seperti napas panjang sesudah tahun yang penuh stiker. Tidak ada seragam, tidak ada bel sekolah. Tetapi sanggar tetap punya satu undangan kecil: tampil di acara warga, di balai yang jaraknya lumayan dari rumah."},
{who:"Mikayla",text:"Bu, acaranya kecil katanya. Panggungnya kecil, penontonnya tetangga-tetangga. Berarti gugupnya juga kecil dong?"},
{who:"Chevyta",text:"Gugup tidak selalu ikut ukuran panggung, Kayla. Tapi iya, hari ini kita berangkat santai. Yang panjang perjalanannya, bukan tariannya."},
{who:"narasi",text:"Pagi di teras masih sejuk. Mikayla duduk memakai sandal sambil memakan pisang, menatap jalanan yang belum ramai. Kelas lima menunggu beberapa minggu lagi, dan untuk sekali ini ia tidak perlu memikirkannya hari ini."},
{who:"Mikayla",text:"Aku suka liburan. Bangun pagi karena mau nari, bukan karena ulangan. Rasanya beda."},
{who:"Chevyta",text:"Nikmati. Tapi tas tetap diperiksa, botol tetap dibawa. Liburan bukan alasan berangkat asal-asalan."},
{who:"narasi",text:"Kalender di dinding yang dulu ia tulis dengan jelas menunjukkan hari ini satu-satunya lingkaran di minggu yang kosong. Melihat ruang kosong di sekelilingnya membuat Mikayla berangkat dengan kepala ringan.",jika:"x05_kalender_jelas"},
{who:"narasi",text:"Ia sudah belajar berkata capek pada musim tampil kemarin, dan pelajaran itu ikut berangkat hari ini seperti perlengkapan tambahan yang tidak memakan tempat di tas.",jika:"x05_bilang_capek"},
{choice:{prompt:"Pagi liburan, undangan tampil kecil menunggu di ujung perjalanan.",options:[
{text:"Sarapan dengan tenang dan berangkat tanpa terburu-buru",arah:"sehat",effects:{kenyang:6,stamina:5,mood:5,ibu:3},flag:"y07_pagi_santai",response:[{who:"narasi",text:"Tidak ada yang berlari pagi itu. Mikayla baru sadar betapa jarangnya ia berangkat tampil tanpa dikejar jam, dan betapa enaknya."},{who:"Chevyta",text:"Nah, begini rasanya persiapan yang benar. Tenang itu bisa direncanakan."}]},
{text:"Tidur lagi sampai Ibu harus membangunkan berkali-kali",arah:"abaikan",effects:{stres:5,fokus:-4,ibu:-3},response:[{who:"narasi",text:"Liburan memang enak, tetapi jam kumpul tidak ikut liburan. Mikayla bersiap dengan rambut setengah rapi dan hati yang kesal pada alarm."},{who:"Chevyta",text:"Kayla, santai itu beda dengan terlambat. Ayo, tasnya."}]},
{text:"Latihan penuh di teras sejak subuh supaya tampil sempurna",arah:"paksa",effects:{fisik:-6,stamina:-6,stres:4},flag:"y07_latihan_subuh",response:[{who:"narasi",text:"Tetangga belum bangun, tetapi Mikayla sudah berkeringat. Chevyta menghentikannya dengan segelas air dan tatapan yang sudah sangat ia kenal."},{who:"Chevyta",text:"Tariannya lima menit, Kayla. Jangan dihabiskan sebelum berangkat."}]}
]}},
{who:"narasi",text:"Tas kostum diangkat, pintu dikunci, dan perjalanan dimulai. Mikayla melambaikan tangan pada rumahnya sendiri seperti orang yang akan pergi jauh, padahal sore nanti ia sudah pulang lagi."}
]},
{bg:"ruang-keluarga",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sebenarnya sebelum berangkat ada upacara kecil yang tidak pernah dilewatkan: memeriksa tas tampil. Kostum, selendang, jepit cadangan, handuk, botol minum, bekal, dan kantong plastik untuk baju kotor. Mikayla menyebutnya satu per satu seperti membacakan daftar penumpang."},
{who:"Mikayla",text:"Kostum ada. Selendang ada. Jepit ada, termasuk cadangan buat Rani. Ibu, aku sudah seperti Salsa belum?"},
{who:"Chevyta",text:"Hampir. Salsa pasti juga membawa tisu dan peniti. Kamu?"},
{who:"Mikayla",text:"...Tisu ada. Peniti di kantong kecil. Nah, sekarang aku Salsa versi rumah ini."},
{who:"narasi",text:"Kantong perlengkapan dari pasar dulu masih ia pakai, label spidolnya sudah agak pudar. Benda-benda kecil yang diurus dengan benar memang berumur panjang.",jika:"x05_perlengkapan_rapi"},
{who:"Chevyta",text:"Payung lipat masukkan juga. Langitnya cerah sekarang, tapi Jakarta sore suka punya rencana sendiri."},
{who:"Mikayla",text:"Payung itu berat, Bu. Masa penari bawa payung di hari cerah?"},
{who:"Chevyta",text:"Penari yang pernah kehujanan bawa payung. Kamu sudah pernah, jadi kamu termasuk."},
{minigame:"tas-tampil",title:"Memeriksa Tas Tampil Satu per Satu",difficulty:1},
{choice:{prompt:"Tas tampil hampir ditutup, payung lipat masih di meja.",options:[
{text:"Memasukkan payung dan menutup tas dengan rapi",arah:"sehat",effects:{fokus:5,ibu:4,mental:3},flag:"y07_bawa_payung",response:[{who:"narasi",text:"Payung itu masuk di sisi tas seperti penumpang terakhir. Mikayla tidak tahu sore nanti ia akan berterima kasih pada keputusan kecil ini."},{who:"Chevyta",text:"Bagus. Siap itu bukan takut, Kayla. Siap itu tenang."}]},
{text:"Meninggalkan payung karena langit terlihat cerah",arah:"abaikan",effects:{fokus:-3,ibu:-3},flag:"y07_tanpa_payung",response:[{who:"narasi",text:"Tasnya lebih ringan dan Mikayla merasa menang. Langit pagi memang pandai berjanji hal yang tidak ia tepati sore hari."},{who:"Chevyta",text:"Ya sudah, keputusanmu. Ibu sudah mengingatkan."}]},
{text:"Memasukkan semua barang cadangan sampai tasnya sangat berat",arah:"paksa",effects:{fisik:-5,stamina:-4,stres:3},response:[{who:"narasi",text:"Dua handuk, tiga kantong jepit, baju ganti berlebihan. Tas itu siap untuk seminggu, padahal acaranya setengah hari."},{who:"Chevyta",text:"Kayla, kamu mau nari atau pindah rumah? Keluarkan separuh."}]}
]}},
{who:"narasi",text:"Tas ditutup dengan bunyi ritsleting yang memuaskan. Mikayla menggendongnya dan merasa seperti penari sungguhan: bukan karena kostumnya, melainkan karena ia tahu persis apa isi tasnya."}
]},
{bg:"halte",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Rombongan berkumpul di halte dekat sanggar. Anak-anak datang satu per satu dengan tas besar dan wajah liburan, sementara Kak Lia menghitung kepala seperti biasa. Jalanan mulai ramai oleh orang-orang yang liburannya tidak sama dengan mereka."},
{who:"Rani",text:"Kayla! Aku bawa permen buat perjalanan. Salsa bawa apa? Pasti daftar periksa."},
{who:"Salsa",text:"Aku bawa air cadangan dan tisu. Permenmu boleh, tapi sesudah makan. Gigimu juga ikut tampil hari ini."},
{who:"Mikayla",text:"Kita ini rombongan tari atau rombongan piknik sih? Tasnya besar-besar, bekalnya banyak."},
{who:"Kak Lia",text:"Dua-duanya. Penari yang perjalanannya jauh harus pintar jadi rombongan piknik juga. Ayo, jangan ada yang tertinggal di halte."},
{who:"narasi",text:"Mikayla memperhatikan halte itu: bangku yang catnya mengelupas, penjual air di ujung, orang-orang yang menatap jalan dengan sabar yang berbeda-beda. Menunggu kendaraan ternyata mirip menunggu giliran tampil, hanya kostumnya biasa."},
{who:"Chevyta",text:"Duduk dulu, Kayla. Berdiri terus di halte itu menghabiskan kaki yang nanti kamu pakai menari."},
{who:"Mikayla",text:"Ibu selalu mikirin kakiku. Kakiku sendiri saja tidak semikirin itu."},
{choice:{prompt:"Kendaraan rombongan belum datang dan matahari mulai naik.",options:[
{text:"Duduk di tempat teduh dan minum sedikit-sedikit",arah:"sehat",effects:{hidrasi:5,stamina:4,mental:3},flag:"y07_teduh_halte",response:[{who:"narasi",text:"Bangku halte yang teduh terasa seperti hadiah. Mikayla menonton jalanan tanpa harus ikut panas-panasan."},{who:"Rani",text:"Pintar. Aku ikut duduk. Penari juga manusia, katanya."}]},
{text:"Berdiri di pinggir jalan menatap setiap kendaraan yang lewat",arah:"paksa",effects:{fisik:-4,stres:4,hidrasi:-3},response:[{who:"narasi",text:"Setiap kendaraan yang bukan punya mereka terasa seperti penolakan kecil. Matahari ikut bekerja, dan Mikayla mulai lelah sebelum perjalanan dimulai."},{who:"Kak Lia",text:"Kendaraannya tidak datang lebih cepat karena ditatap, Kayla."}]},
{text:"Jajan terus di penjual dekat halte sampai kekenyangan",arah:"abaikan",effects:{kenyang:4,stamina:-3,fokus:-3,ibu:-3},response:[{who:"narasi",text:"Gorengan pertama enak, yang ketiga mulai terasa seperti beban. Mikayla mengusap perutnya dan berjanji pada dirinya untuk berhenti jadi pelanggan terbaik halte."},{who:"Chevyta",text:"Makan itu perlu, Kayla. Berhenti juga perlu."}]}
]}},
{who:"narasi",text:"Akhirnya kendaraan mereka datang dan rombongan naik dengan keributan yang terlatih: tas di bawah, anak di kursi, Kak Lia terakhir sesudah menghitung sekali lagi. Halte itu ditinggalkan untuk orang-orang yang menunggu berikutnya."}
]},
{bg:"transportasi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Perjalanan menuju balai warga melewati jalanan yang berubah-ubah: pasar yang ramai, jembatan, deretan warung, lalu lingkungan yang lebih sepi dengan pohon-pohon besar. Mikayla menempelkan kening ke kaca dan menghitung hal-hal yang ia lihat."},
{who:"Rani",text:"Aku hitung kucing. Sudah tujuh. Jakarta ini isinya kucing yang menyamar jadi kota."},
{who:"Salsa",text:"Aku hitung anak yang botol minumnya belum dibuka. Sudah tiga, termasuk kamu, Ran."},
{who:"Mikayla",text:"Aku hitung panggung yang pernah kita datangi. Ternyata sudah banyak ya. Dulu satu saja rasanya besar sekali."},
{who:"narasi",text:"Kendaraan melambat di kemacetan kecil. Dulu Mikayla akan gelisah; sekarang ia tahu perjalanan memang bagian dari tampil, dan gelisah tidak membuat jalanan bergerak. Ia membuka jurnalnya dan menulis dua baris tentang kucing Rani."},
{who:"Kak Lia",text:"Yang mau tidur silakan, yang mau ngobrol pelan saja. Nanti sampai sana kita langsung lihat tempatnya, jadi simpan tenaga."},
{who:"Rani",text:"Kak, kalau aku tidur, bangunkan sebelum sampai ya. Aku tidak mau tampil dengan wajah bantal."},
{who:"narasi",text:"Mikayla menyandarkan kepala dan memejamkan mata sebentar. Bunyi jalanan, obrolan pelan teman-temannya, dan tas kostum di kakinya membuat perjalanan itu terasa seperti ruangan berjalan yang aman."},
{choice:{prompt:"Perjalanan masih setengah jalan dan jalanan padat.",options:[
{text:"Beristirahat di kursi dan menikmati perjalanan",arah:"sehat",effects:{stamina:5,mental:4,stres:-4},flag:"y07_istirahat_jalan",response:[{who:"narasi",text:"Ia tidak benar-benar tidur, hanya beristirahat dengan sungguh-sungguh. Ketika kendaraan bergerak lagi, kepalanya jernih."},{who:"Chevyta",text:"Nah, itu gunanya berangkat tidak terburu-buru. Macet pun tidak jadi musuh."}]},
{text:"Menghafal gerakan dengan tangan besar-besar di kursi sempit",arah:"paksa",effects:{fisik:-4,kelompok:-3,stres:4},response:[{who:"narasi",text:"Tangannya hampir mengenai kepala Rani dua kali. Koreografi memang tidak dirancang untuk kursi kendaraan."},{who:"Rani",text:"Kayla, aku penonton, bukan bagian dari formasi kursimu."}]},
{text:"Mengeluh terus soal macet sampai semua ikut kesal",arah:"konflik",effects:{kelompok:-5,mood:-5,stres:4},response:[{who:"narasi",text:"Keluhannya menular lebih cepat daripada semangat. Kak Lia akhirnya meminta semua diam sebentar dan minum."},{who:"Kak Lia",text:"Macetnya di luar, Kayla. Jangan dibawa masuk ke dalam kendaraan."}]}
]}},
{who:"narasi",text:"Kak Lia membagikan air dan mengingatkan urutan hari itu sekali lagi, bukan dengan suara pelatih yang menegur, melainkan suara orang dewasa yang tahu anak-anak lebih tenang kalau tahu apa yang akan terjadi. Lihat tempat, bersiap, tampil, makan, pulang. Lima hal, dan tidak ada yang perlu ditebak."},
{who:"Mikayla",text:"Aku suka kalau urutannya jelas. Gugupku jadi tahu dia harus duduk di bagian mana."},
{who:"Salsa",text:"Gugupmu duduk di bagian bersiap saja. Di bagian tampil dia tidak usah ikut."},
{who:"Rani",text:"Kalau gugupku bandel dan ikut tampil, dia harus pemanasan dulu. Aturan Kak Lia."},
{who:"narasi",text:"Lingkungan tujuan mereka akhirnya terlihat: balai warga dengan halaman, spanduk acara yang sederhana, dan kursi-kursi plastik yang sedang disusun. Bukan gedung besar, dan justru karena itu Mikayla tersenyum."}
]},
{bg:"panggung-kecil",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Panggungnya memang kecil: lantai yang ditinggikan sedikit, latar kain, dan pengeras suara di dua sisi. Jarak ke penonton dekat sekali. Mikayla bisa melihat wajah orang-orang yang nanti akan menonton, dan itu rasanya berbeda dari gedung besar."},
{who:"Mikayla",text:"Kak, panggungnya kecil. Formasi kita muat tidak? Nanti Rani muter, aku jatuh ke kursi penonton."},
{who:"Kak Lia",text:"Makanya kita lihat tempatnya dulu. Formasi disesuaikan, langkah diperkecil sedikit. Penari yang baik itu membaca lantai, bukan memaksa lantai membaca dia."},
{who:"narasi",text:"Mereka berjalan di atas panggung dengan baju biasa, menandai batas dengan selotip kecil. Mikayla mencoba putaran pelan dan merasakan lantainya: tidak selicin sanggar, tetapi jujur."},
{who:"Rani",text:"Lantainya bunyi kalau diinjak. Kayak panggungnya ikut main musik."},
{who:"Salsa",text:"Berarti langkah kita harus rapi. Salah langkah kedengaran sampai ke warung sebelah."},
{who:"narasi",text:"Seorang bapak panitia menyapa mereka dengan ramah dan menunjukkan ruangan kecil untuk bersiap, serta air minum untuk rombongan. Tidak ada kemewahan, tetapi semuanya dipikirkan, dan Mikayla merasa dihargai dengan cara yang sederhana."},
{who:"Kak Lia",text:"Ingat ya, kecil bukan berarti asal. Orang-orang ini mengundang kita ke acara mereka. Kita tampil sungguh-sungguh, sama seperti di gedung besar."},
{choice:{prompt:"Panggung kecil itu menuntut formasi yang disesuaikan.",options:[
{text:"Mencoba lantai dan mengingat batas-batas barunya",arah:"sehat",effects:{fokus:5,kelompok:4,mental:3},flag:"y07_baca_lantai",response:[{who:"narasi",text:"Selotip kecil di lantai menjadi peta di kepalanya. Panggung kecil itu berhenti terasa sempit dan mulai terasa akrab."},{who:"Kak Lia",text:"Bagus. Kamu sudah kenalan sama lantainya."}]},
{text:"Meremehkan acara kecil dan tidak ikut mencoba tempat",arah:"abaikan",effects:{kelompok:-5,pelatih:-4,fokus:-4},response:[{who:"narasi",text:"Mikayla duduk di kursi penonton sambil mengayunkan kaki. Kak Lia memanggilnya dengan suara yang tidak keras tetapi sangat jelas."},{who:"Kak Lia",text:"Kayla. Penonton kecil juga penonton. Naik, coba lantainya."}]},
{text:"Memaksa langkah besar seperti di panggung gedung",arah:"paksa",effects:{fisik:-4,kelompok:-4,stres:3},response:[{who:"narasi",text:"Satu putaran besar membuatnya hampir melewati batas selotip. Rani menangkap lengannya sambil tertawa gugup."},{who:"Rani",text:"Pelan, Kayla. Panggungnya tidak bisa digeser."}]}
]}},
{who:"narasi",text:"Sesudah kenalan dengan lantai, mereka menuju ruangan bersiap. Dari halaman terdengar anak-anak lingkungan yang sudah datang lebih dulu, penasaran pada tas-tas besar dan selendang yang mengintip dari ritsleting."}
]},
{bg:"ruang-ganti",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Ruangan bersiapnya adalah ruang pertemuan yang disulap seadanya: meja digeser ke dinding, cermin kecil disandarkan, dan kipas angin bekerja keras untuk semua orang. Ibu-ibu membantu bergantian, dan tidak ada yang mengeluh karena semua tahu ini acara warga."},
{who:"Chevyta",text:"Rambutmu Ibu rapikan seperti biasa. Kostumnya yang sederhana hari ini, jadi geraknya lebih bebas."},
{who:"Mikayla",text:"Aku suka yang ini, Bu. Ringan. Kayak nari buat tetangga sendiri."},
{who:"Salsa",text:"Jepit semua aman? Rani, periksa sekarang, jangan nanti di panggung kamu baru sadar."},
{who:"Rani",text:"Aman. Aku sudah belajar dari jepit pengkhianat itu. Sekarang jepitku diawasi ketat."},
{who:"narasi",text:"Dari luar jendela, beberapa anak kecil mengintip lalu kabur sambil tertawa ketika ketahuan. Mikayla teringat dirinya yang dulu mengintip pintu sanggar, dan ia melambaikan tangan bukannya mengusir."},
{who:"Mikayla",text:"Bu, dulu aku yang di luar jendela itu. Sekarang aku yang di dalam, pakai kostum."},
{who:"Chevyta",text:"Makanya jangan galak sama anak yang penasaran. Penasaran itu pintu masukmu dulu."},
{choice:{prompt:"Anak-anak lingkungan mengintip dari jendela ruang bersiap.",options:[
{text:"Melambai dan tersenyum, lalu kembali bersiap",arah:"sehat",effects:{mood:5,mental:4,kelompok:3},flag:"y07_lambai_anak",response:[{who:"narasi",text:"Anak-anak itu melambai balik dengan heboh, lalu berlari mengambil tempat duduk paling depan. Mikayla merasa sudah punya penonton sebelum musik mulai."},{who:"Mikayla",text:"Mereka duduk paling depan tuh. Aku harus nari yang benar sekarang."}]},
{text:"Menutup tirai dengan kesal karena merasa ditonton",arah:"konflik",effects:{mood:-4,mental:-3,kelompok:-3},response:[{who:"narasi",text:"Tirai tertutup dan ruangan jadi lebih gelap. Mikayla langsung merasa tidak enak; ia tahu persis rasanya berada di sisi jendela yang lain."},{who:"Chevyta",text:"Kayla, kamu dulu juga mengintip. Ingat?" } ]},
{text:"Berpose terus untuk anak-anak itu sampai lupa bersiap",arah:"abaikan",effects:{fokus:-5,stres:3,mood:3},response:[{who:"narasi",text:"Penonton jendela sangat terhibur, tetapi selendang Mikayla belum terpasang ketika Kak Lia memanggil untuk pemeriksaan terakhir."},{who:"Kak Lia",text:"Pertunjukannya di panggung, Kayla. Jendelanya pemanasan saja."}]}
]}},
{who:"narasi",text:"Pemeriksaan terakhir selesai: kostum rapi, selendang aman, botol minum ditinggal di ruangan. Dari halaman, pembawa acara mulai menyapa warga dan kursi-kursi plastik berderit diisi orang."}
]},
{bg:"panggung-kecil",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Menari di panggung kecil ternyata seperti bercerita dari dekat. Mikayla bisa melihat seorang nenek yang mengangguk mengikuti musik, anak kecil yang meniru gerakan tangannya, dan Ibu yang duduk tidak jauh dengan tas di pangkuan."},
{who:"narasi",text:"Lantai yang tadi ia kenali tidak memberi kejutan. Langkahnya lebih kecil dari biasanya, tetapi tariannya tidak terasa lebih kecil. Justru setiap gerakan sampai ke penonton tanpa harus diteriakkan."},
{who:"narasi",text:"Karena batas selotip itu sudah ia hafal, Mikayla bisa menari tanpa menatap lantai. Matanya bebas untuk penonton, dan penonton membalasnya dengan senyum.",jika:"y07_baca_lantai"},
{who:"narasi",text:"Di dalam hati Mikayla berkata: oh, begini rasanya. Mereka dekat sekali. Aku tidak bisa pura-pura, jadi aku nari sungguhan saja."},
{who:"narasi",text:"Di tengah tarian, anak kecil di baris depan berdiri dan berputar meniru mereka, lalu didudukkan lagi oleh ibunya sambil tertawa. Rani hampir ikut tertawa, tetapi hitungannya tetap aman."},
{who:"narasi",text:"Musik selesai dan tepuk tangannya tidak sebesar gedung, tetapi hangatnya berbeda. Orang-orang bertepuk seperti berterima kasih, bukan seperti menilai. Mikayla membungkuk bersama teman-temannya dengan senyum yang tidak perlu dilatih."},
{who:"Rani",text:"Kamu lihat anak kecil itu? Dia muter kayak kita. Kita punya murid pertama!"},
{who:"Salsa",text:"Murid yang belum pemanasan. Tapi iya, lucu juga."},
{choice:{prompt:"Tarian selesai dan warga bertepuk tangan dari jarak dekat.",options:[
{text:"Berterima kasih dengan sopan dan menikmati hangatnya",arah:"sehat",effects:{mental:5,mood:6,motivasi:5,kelompok:3},flag:"y07_hangat_warga",response:[{who:"narasi",text:"Seorang ibu warga menyalami mereka satu per satu dan berkata acara mereka jadi meriah. Mikayla menyimpan kalimat itu untuk jurnalnya."},{who:"Mikayla",text:"Panggung kecil, terima kasihnya besar. Aku suka."}]},
{text:"Langsung memikirkan kesalahan kecil yang mungkin terjadi",arah:"paksa",effects:{mental:-5,stres:5,mood:-3},response:[{who:"narasi",text:"Tepuk tangan masih berbunyi, tetapi Mikayla sudah sibuk mengadili dirinya. Kak Lia menyentuh bahunya dan menyuruhnya mendengar dulu."},{who:"Kak Lia",text:"Evaluasi nanti, Kayla. Sekarang terima dulu terima kasih orang."}]},
{text:"Buru-buru turun karena malu dilihat dari dekat",arah:"abaikan",effects:{mental:-3,kelompok:-3,mood:-2},response:[{who:"narasi",text:"Ia hampir meninggalkan formasi bubar mereka. Salsa menahan selendangnya pelan sampai mereka turun bersama dengan rapi."},{who:"Salsa",text:"Naik bareng, turun bareng. Itu aturannya di panggung mana pun."}]}
]}},
{who:"narasi",text:"Di ruangan bersiap, kostum dilipat dan baju biasa dipakai lagi. Anak-anak yang tadi penari kembali menjadi anak liburan yang lapar, dan panitia sudah menyiapkan makanan sederhana untuk rombongan."}
]},
{bg:"warung",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Makan siang mereka sederhana dan enak: nasi, ayam, sayur, dan es teh dari warung dekat balai. Duduk di bangku panjang dengan teman-teman sesudah tampil terasa seperti bagian tarian yang tidak dilihat penonton, padahal sama pentingnya."},
{who:"Rani",text:"Aku selalu paling lapar sesudah nari. Badanku kayak baru ingat dia punya perut."},
{who:"Chevyta",text:"Makan pelan-pelan. Tidak ada yang mengejar. Kendaraan pulang juga menunggu kalian selesai."},
{who:"Mikayla",text:"Bu, tadi Ibu lihat anak kecil yang muter itu? Dia di depan sekali."},
{who:"Chevyta",text:"Lihat. Ibunya sampai tertawa. Kamu dulu juga begitu, Kayla. Bedanya kamu mengintip dari pintu, dia langsung berdiri."},
{who:"narasi",text:"Mikayla makan sambil mendengarkan cerita teman-temannya tentang penonton yang mereka lihat. Setiap anak ternyata menonton acara yang sedikit berbeda dari panggung yang sama."},
{who:"Salsa",text:"Nenek di sebelah kiri hafal musiknya. Dia mengangguk tepat di ketukannya. Aku jadi semangat."},
{who:"Kak Lia",text:"Itu gunanya tampil di lingkungan. Tari ini memang punya orang-orang seperti mereka, bukan cuma punya panggung besar."},
{choice:{prompt:"Makan siang sesudah tampil, perjalanan pulang masih menunggu.",options:[
{text:"Makan sampai cukup dan minum sebelum berangkat",arah:"sehat",effects:{kenyang:7,hidrasi:5,stamina:5,mood:4},flag:"y07_makan_pulang",response:[{who:"narasi",text:"Perut kenyang membuat perjalanan pulang terdengar tidak menakutkan. Mikayla membantu mengumpulkan gelas sebelum rombongan berdiri."},{who:"Chevyta",text:"Nah, penari yang kenyang itu penari yang tidak rewel di jalan."}]},
{text:"Hanya minum es karena ingin cepat pulang",arah:"paksa",effects:{kenyang:-6,stamina:-5,mental:-3},response:[{who:"narasi",text:"Es teh memang segar, tetapi bukan makan siang. Setengah jam kemudian perut Mikayla mulai mengajukan protes resmi."},{who:"Rani",text:"Tuh kan. Perutmu bunyi kayak pengeras suara balai."}]},
{text:"Jajan semua yang ada di warung sampai tidak nyaman",arah:"abaikan",effects:{kenyang:5,stamina:-3,ibu:-3,mood:2},response:[{who:"narasi",text:"Kue, gorengan, dan es kedua membuat perutnya penuh sesak. Perjalanan pulang yang panjang tiba-tiba terdengar seperti ujian."},{who:"Chevyta",text:"Secukupnya itu kata yang bagus, Kayla. Lain kali dipakai."}]}
]}},
{who:"narasi",text:"Sebelum berdiri, Mikayla memperhatikan warung itu sekali lagi: toples kerupuk, kalender yang sudah lewat bulannya, dan ibu penjual yang hafal pesanan warga tanpa mencatat. Tempat-tempat kecil seperti ini tidak pernah masuk pengumuman acara, padahal di sinilah penari kembali menjadi anak biasa."},
{who:"Mikayla",text:"Bu, nanti kalau aku sudah besar dan nari di tempat jauh, aku mau tetap makan di warung dekat tempat tampil. Biar tahu rasanya daerah orang."},
{who:"Chevyta",text:"Boleh. Penari yang cuma kenal panggung akan rugi, Kayla. Jalan, warung, dan orang-orangnya itu juga bagian dari perjalanan."},
{who:"Rani",text:"Catat di jurnalmu: warung dekat balai, es tehnya enak, kucingnya dua. Kucing perjalanan kita sekarang sembilan."},
{who:"narasi",text:"Panitia berterima kasih sekali lagi di halaman balai. Langit yang pagi tadi cerah mulai berubah warna di satu sisi, dan angin membawa bau hujan yang belum sampai."}
]},
{bg:"hujan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Hujan datang tepat ketika rombongan berjalan menuju kendaraan, seperti sudah janjian. Bukan hujan besar, tetapi cukup untuk membuat semua orang berlari kecil sambil memeluk tas kostum seperti melindungi bayi."},
{who:"narasi",text:"Payung lipat dari tas Mikayla terbuka dengan bunyi yang sangat memuaskan. Ia menarik Rani masuk ke bawahnya dan merasa seperti orang paling siap di halaman balai itu.",jika:"y07_bawa_payung"},
{who:"narasi",text:"Tas Mikayla ringan, dan sekarang ia tahu persis apa yang membuatnya ringan. Chevyta membuka payungnya sendiri dan menarik anaknya masuk tanpa berkata sudah Ibu bilang, walau wajahnya mengatakannya dengan jelas.",jika:"y07_tanpa_payung"},
{who:"Rani",text:"Kostumku jangan basah, kostumku jangan basah. Aku boleh basah sedikit, kostumku jangan."},
{who:"Kak Lia",text:"Pelan, jangan lari di lantai basah. Kostum bisa dikeringkan, kaki yang terkilir lebih lama urusannya."},
{who:"narasi",text:"Mereka berjalan cepat tetapi hati-hati, melompati genangan kecil seperti formasi baru yang tidak dilatih. Anak-anak lingkungan melambai dari teras balai, termasuk penari kecil baris depan tadi."},
{minigame:"payung",title:"Menjaga Tas Kostum dari Hujan Sore",difficulty:1},
{who:"Mikayla",text:"Bu, Jakarta sore memang punya rencana sendiri ya. Ibu benar lagi."},
{who:"Chevyta",text:"Ibu tidak selalu benar, Kayla. Ibu cuma lebih lama tinggal di kota ini."},
{choice:{prompt:"Hujan sore, tas kostum, dan kendaraan yang menunggu.",options:[
{text:"Berjalan hati-hati dan menjaga tas tetap kering",arah:"sehat",effects:{fokus:5,fisik:3,ibu:3,mental:3},flag:"y07_tas_kering",response:[{who:"narasi",text:"Sampai di kendaraan, kostumnya kering dan sepatunya hanya basah sedikit. Mikayla duduk dengan rasa menang yang sederhana."},{who:"Salsa",text:"Rapi sampai akhir. Aku bangga, Kayla."}]},
{text:"Berlari sekencang-kencangnya di halaman yang licin",arah:"paksa",effects:{fisik:-5,stres:4,kelompok:-3},response:[{who:"narasi",text:"Kakinya hampir tergelincir di dekat genangan. Kak Lia menangkap tasnya dan perjalanan pulang dimulai dengan teguran yang pantas."},{who:"Kak Lia",text:"Kayla, kita baru selesai menari dengan selamat. Jangan cedera di halaman parkir."}]},
{text:"Mengeluh soal hujan sampai lupa menjaga tas",arah:"abaikan",effects:{mood:-4,fokus:-4,ibu:-3},response:[{who:"narasi",text:"Keluhannya panjang dan tasnya kebasahan di satu sisi. Di rumah nanti kostum itu harus diangin-anginkan, pekerjaan tambahan yang sebenarnya bisa dihindari."},{who:"Chevyta",text:"Hujannya tidak dengar keluhanmu, Kayla. Tasmu yang dengar."}]}
]}},
{who:"narasi",text:"Di dalam kendaraan, jendela berembun dan anak-anak menggambar dengan jari. Hujan di luar membuat perjalanan pulang terasa seperti di dalam akuarium yang berjalan pelan."}
]},
{bg:"teras",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sampai di rumah, hujan sudah tinggal gerimis. Mikayla duduk di teras melepas sepatu yang basah, sementara Ibu menggantung payung dan membuka tas kostum untuk diangin-anginkan. Hari yang panjang itu selesai dengan bunyi air menetes dari atap."},
{who:"Mikayla",text:"Bu, hari ini panggungnya paling kecil, tapi ceritanya banyak. Ada halte, kucing Rani, anak kecil yang muter, hujan."},
{who:"Chevyta",text:"Makanya jangan ukur hari dari besar panggungnya. Ukur dari apa yang kamu bawa pulang."},
{who:"narasi",text:"Ia membawa pulang perut kenyang, kostum yang selamat, dan gambar anak kecil baris depan di kepalanya. Di jurnalnya malam itu, halaman panggung kecil mendapat tempat yang sama besar dengan gedung."},
{who:"Mikayla",text:"Kelas lima nanti pasti lebih sibuk ya, Bu? Buku lebih banyak, tari juga jalan terus."},
{who:"Chevyta",text:"Mungkin. Tapi kamu sudah tahu caranya: tas diperiksa, makan yang benar, bilang kalau capek. Kelas lima tidak mengubah aturan itu."},
{who:"narasi",text:"Mikayla mengangguk, walau sebagian dirinya tahu aturan yang mudah diucapkan di teras bisa jadi sulit ketika jadwal benar-benar penuh. Malam itu ia belum perlu membuktikannya."},
{who:"narasi",text:"Janji pada teman-temannya di akhir musim tampil masih ia pegang: tahun depan dimulai dengan pengingat bahwa tubuhnya juga punya jadwal. Stiker kecil itu masih ada di saku depan tasnya.",jika:"x05_janji_teman"},
{choice:{prompt:"Liburan masih berjalan dan kelas lima menunggu di depan.",options:[
{text:"Menikmati sisa liburan dan menulis hari ini di jurnal",arah:"sehat",effects:{mental:5,mood:5,motivasi:4,tidur:3},flag:"y07_liburan_dijaga",response:[{who:"narasi",text:"Ia menulis tentang panggung kecil dengan huruf yang santai. Tidak ada target, tidak ada janji besar. Hanya hari baik yang disimpan dengan benar."},{who:"Mikayla",text:"Liburan itu ternyata juga latihan. Latihan istirahat."}]},
{text:"Mengisi liburan dengan latihan tambahan setiap hari",arah:"paksa",effects:{fisik:-6,stamina:-5,mental:-4},flag:"y07_liburan_latihan",response:[{who:"narasi",text:"Hari-hari kosong itu mulai terisi lagi oleh keinginannya sendiri. Ibu mengingatkan bahwa badan yang tidak pernah libur akan mengambil liburnya sendiri nanti."},{who:"Chevyta",text:"Kayla, sanggar saja memberi libur. Masa kamu tidak."}]},
{text:"Tidak memikirkan apa-apa sampai hari pertama sekolah datang mendadak",arah:"abaikan",effects:{fokus:-4,stres:3},response:[{who:"narasi",text:"Liburan yang tidak dijaga memang enak, sampai tas sekolah harus disiapkan dalam satu malam panik. Mikayla berjanji pada dirinya untuk tidak mengulanginya."},{who:"Chevyta",text:"Santai boleh, siap juga boleh. Dua-duanya bisa bareng."}]}
]}},
{who:"narasi",text:"Gerimis berhenti dan jalanan di depan rumah mengkilap kena lampu. Mikayla masuk, mandi, dan tidur lebih awal tanpa disuruh. Panggung kecil di ujung perjalanan itu sudah selesai, tetapi hangatnya tinggal lebih lama daripada tepuk tangannya."},
{who:"narasi",text:"Beberapa minggu lagi seragam kelas lima akan dipakai dan buku-buku baru akan berbaris di tasnya. Malam itu, anak perempuan yang baru pulang dari balai warga belum tahu apa-apa tentang tahun yang menunggu. Ia hanya tahu ia bisa berangkat jauh, menari dari dekat, dan pulang dengan selamat."}
]}
]},
{id:"y08",insertAfterKey:"x06",fase:"Kelas 5 SD",title:"Tanda-Tanda Kecil di Hari Sekolah",subtitle:"Kelas 5 SD — pegal yang tinggal, tugas yang menumpuk, dan keberanian yang diuji",scenes:[
{bg:"sekolah-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"teman-sd",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pagi itu pegal di betis Mikayla masih ada, seperti tamu yang belum pulang. Ia berjalan masuk halaman sekolah lebih pelan dari biasanya, dan tangga menuju kelas lima terasa lebih panjang daripada kemarin."},
{who:"narasi",text:"Pagi tadi ia sudah jujur pada Ibu, dan kejujuran itu membuat langkahnya pelan tetapi tidak sendirian. Sore nanti ada janji yang harus ia tepati: bicara pada Kak Lia.",jika:"x06_pagi_jujur"},
{who:"narasi",text:"Pagi tadi ia berangkat terburu-buru dan kata-kata yang seharusnya diucapkan tertinggal di dapur. Pegal itu ikut berangkat sekolah tanpa ada yang tahu selain dirinya.",jika:"x06_pagi_terburu"},
{who:"Mikayla",text:"Tangga ini kemarin tidak setinggi ini. Sekolahnya yang nambah anak tangga diam-diam, pasti."},
{who:"narasi",text:"Teman sekelasnya menyusul sambil bercerita tentang tugas kelompok dan ulangan minggu depan. Mikayla mendengarkan dengan separuh kepala; separuh lainnya sibuk menghitung anak tangga yang tersisa."},
{who:"Mikayla",text:"Pelan-pelan ya jalannya. Kakiku lagi tidak mau diajak lomba hari ini."},
{who:"narasi",text:"Mengucapkan itu ternyata tidak membuat dunia runtuh. Temannya hanya mengangguk dan memperlambat langkah, lalu melanjutkan cerita tentang tugas kelompok seolah tidak ada yang aneh."},
{who:"narasi",text:"Di kelas lima, semua orang punya capeknya sendiri: ada yang les, ada yang menjaga adik, ada yang berangkat paling pagi. Mikayla mulai melihat bahwa lelah bukan aib yang harus disembunyikan sendirian."},
{choice:{prompt:"Tangga kelas lima dan betis yang masih pegal.",options:[
{text:"Naik pelan-pelan dan membiarkan teman menemani",arah:"sehat",effects:{fisik:3,mental:4,kelompok:3},flag:"y08_pelan_di_tangga",response:[{who:"narasi",text:"Mereka sampai di atas tanpa drama. Mikayla duduk di kursinya dan menyadari pelan ternyata juga sampai, hanya tanpa pamer."},{who:"Mikayla",text:"Ternyata tangga tidak marah kalau dinaiki pelan. Bagus."}]},
{text:"Berlari naik supaya tidak terlihat berbeda",arah:"paksa",effects:{fisik:-6,stamina:-5,mental:-3},flag:"y08_lari_tangga",response:[{who:"narasi",text:"Ia sampai di atas dengan napas cepat dan betis yang protes lebih keras. Tidak ada yang memperhatikan keberaniannya; yang memperhatikan hanya badannya sendiri."},{who:"Mikayla",text:"Oke. Itu keputusan yang bodoh. Dicatat."}]},
{text:"Menitipkan tas pada teman tanpa menjelaskan apa-apa",arah:"abaikan",effects:{kelompok:-3,mental:-3,fokus:-2},response:[{who:"narasi",text:"Temannya membawa dua tas dengan bingung. Mikayla merasa terbantu sekaligus tidak enak, karena ia tidak memberi alasan yang jujur."},{who:"Mikayla",text:"Makasih ya. Nanti aku ceritakan. Mungkin."}]}
]}},
{who:"narasi",text:"Bel masuk berbunyi. Mikayla membuka buku dan berusaha menjadi anak kelas lima biasa, walau betisnya masih mengingatkan bahwa sore nanti ada percakapan yang tidak bisa ditunda terus."}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"guru",pos:"tengah",expr:"netral"},{id:"teman-sd",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pelajaran pagi itu tentang pecahan, dan pecahan tidak peduli pada betis siapa pun. Mikayla menatap papan tulis, menulis, lalu sadar ia sudah menulis soal yang sama dua kali."},
{who:"Guru",text:"Mikayla, kamu mengikuti? Wajahmu seperti sedang berada di tempat lain."},
{who:"Mikayla",text:"Ikut, Bu. Maksud saya, separuh. Yang separuh lagi ketinggalan di tangga."},
{who:"narasi",text:"Kelas tertawa kecil dan guru tidak marah. Ia mengulang penjelasan sekali lagi dengan pelan, dan Mikayla berterima kasih dalam hati pada guru yang tahu bedanya anak malas dan anak lelah."},
{who:"Guru",text:"Kelas lima memang lebih padat. Kalau ada yang kegiatan di luar sekolahnya banyak, atur tidurnya. Otak yang capek itu seperti pensil tumpul, bisa dipakai tapi hasilnya tidak jelas."},
{who:"narasi",text:"Kalimat itu menempel di kepala Mikayla. Pensil tumpul. Ia memikirkan malam-malam ketika ia belajar sambil mengantuk dan latihan sambil menahan pegal, dan merasa kalimat guru itu ditujukan ke banyak orang termasuk dirinya."},
{who:"Mikayla",text:"Bu, kalau pensilnya sudah tumpul, dirautnya bagaimana?"},
{who:"Guru",text:"Istirahat, makan, tidur yang cukup. Bukan ditekan lebih keras ke kertas."},
{choice:{prompt:"Konsentrasi Mikayla pecah di tengah pelajaran.",options:[
{text:"Meminta izin minum dan mencatat yang tertinggal",arah:"sehat",effects:{fokus:5,hidrasi:4,mental:3},flag:"y08_minta_minum",response:[{who:"narasi",text:"Air dingin dan napas sebentar membuat papan tulis terbaca lagi. Mikayla mengejar catatan tanpa panik."},{who:"Guru",text:"Nah, begitu. Minta yang kamu butuhkan itu bukan kelemahan."}]},
{text:"Menekan diri menatap papan sampai mata perih",arah:"paksa",effects:{fokus:-5,stres:5,mental:-4},response:[{who:"narasi",text:"Angka-angka itu makin kabur justru karena dipelototi. Mikayla pulang dengan catatan yang rapi dan pemahaman yang bolong-bolong."},{who:"Mikayla",text:"Pensil tumpul ditekan keras. Bu Guru sudah bilang, aku saja yang bandel."}]},
{text:"Menggambar selendang di pinggir buku sampai bel berbunyi",arah:"abaikan",effects:{fokus:-6,mood:2,mental:-3},response:[{who:"narasi",text:"Gambarnya bagus dan pecahannya tertinggal. PR malam ini akan lebih lama, dan Mikayla tahu persis siapa yang membuatnya begitu."},{who:"Guru",text:"Mikayla, selendangnya cantik. Pecahannya mana?"}]}
]}},
{who:"narasi",text:"Istirahat datang seperti pertolongan. Mikayla membawa bekalnya ke kantin dengan langkah pelan, berjanji pada dirinya untuk makan sungguhan, bukan makan sambil berlari di kepala."}
]},
{bg:"kantin",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"teman-sd",pos:"tengah",expr:"senang"},{id:"penjual",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kantin kelas lima selalu ramai dan istirahat selalu terasa pendek. Bekal dari Ibu dibuka di meja panjang: nasi, lauk, sayur, dan buah kecil yang sudah dikupas. Chevyta tidak pernah lupa bagian itu, walau Mikayla kadang lupa berterima kasih."},
{who:"Mikayla",text:"Hari ini aku makan yang benar. Tidak sambil baca, tidak sambil mikirin formasi. Makan saja."},
{who:"narasi",text:"Teman-temannya membicarakan tugas kelompok: siapa membawa karton, siapa menulis, siapa yang rumahnya bisa dipakai. Mikayla mendengarkan sambil mengunyah, dan untuk sekali ini ia tidak langsung menawarkan diri mengerjakan semuanya."},
{who:"Mikayla",text:"Aku bisa bagian menulis, tapi jangan semua ya. Soreku ada sanggar, malamku ada PR. Aku kerjakan bagianku yang benar saja."},
{who:"narasi",text:"Mengatakan batas dengan jelas ternyata lebih mudah daripada yang ia bayangkan. Teman-temannya membagi tugas ulang tanpa ada yang tersinggung, karena semua orang memang punya sorenya masing-masing."},
{who:"narasi",text:"Di kelas empat ia mungkin akan mengambil semua tugas supaya terlihat bisa. Kelas lima mengajarinya bahwa bisa dan harus itu dua kata yang berbeda."},
{who:"Mikayla",text:"Ternyata bilang tidak sanggup semua itu tidak bikin aku dikeluarkan dari kelompok. Aneh, dulu aku takut sekali."},
{choice:{prompt:"Tugas kelompok dan bekal makan siang di meja kantin.",options:[
{text:"Mengambil bagian yang sanggup dan makan dengan tenang",arah:"sehat",effects:{kenyang:6,fokus:4,mental:4,kelompok:3},flag:"y08_batas_kelompok",response:[{who:"narasi",text:"Tugas terbagi adil dan bekalnya habis dengan damai. Mikayla kembali ke kelas dengan perut dan kepala yang sama-sama lebih ringan."},{who:"Mikayla",text:"Bagianku jelas, makanku jelas. Hari ini aku rapi juga."}]},
{text:"Mengambil semua tugas supaya teman-teman senang",arah:"paksa",effects:{stres:6,fokus:-4,tidur:-4,mental:-3},flag:"y08_ambil_semua_tugas",response:[{who:"narasi",text:"Teman-temannya senang selama satu menit. Mikayla menatap daftar tugas itu dan melihat malamnya menghilang."},{who:"Mikayla",text:"Kenapa mulutku lebih cepat dari jadwalku ya?" } ]},
{text:"Tidak ikut membahas dan membiarkan teman mengatur",arah:"abaikan",effects:{kelompok:-4,fokus:-3},response:[{who:"narasi",text:"Ia mendapat bagian yang paling tidak ia mengerti, karena ia diam saja. Diam ternyata juga sebuah keputusan, hanya saja bukan keputusannya."},{who:"Mikayla",text:"Lain kali aku bicara. Diam itu mahal."}]}
]}},
{who:"narasi",text:"Bel masuk lagi berbunyi. Mikayla berjalan ke kelas sambil memikirkan sore nanti. Bicara pada teman ternyata bisa; bicara pada pelatih tentang badan sendiri masih terasa seperti ujian yang berbeda."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sore di sanggar, Mikayla datang lebih awal dari biasanya. Ibu menemaninya sampai pintu seperti perjanjian pagi tadi: yang bicara Mikayla, Ibu hanya ada. Kak Lia sedang merapikan pengeras suara ketika Mikayla berdiri di dekatnya dengan tas masih di bahu."},
{who:"Kak Lia",text:"Kayla, kamu berdiri seperti mau minta izin pulang. Ada apa? Duduk dulu, tasnya taruh."},
{who:"Mikayla",text:"Kak, aku mau bilang sesuatu. Betis aku pegal dari kemarin, belum hilang. Di sekolah juga aku ngantuk terus. Aku takut bilang, takut dianggap tidak sanggup."},
{who:"narasi",text:"Kalimat itu keluar lebih cepat dari rencananya, seperti air yang akhirnya menemukan celah. Kak Lia tidak memotong. Ia mendengarkan sampai selesai, lalu mengangguk pelan."},
{who:"Kak Lia",text:"Terima kasih sudah bilang sebelum latihan, bukan sesudah jatuh. Dengarkan Kakak: penari mahir itu bukan yang tidak pernah lelah. Yang mahir itu yang tahu kapan badannya minta diatur."},
{who:"Mikayla",text:"Jadi aku tidak dikeluarkan dari Kelompok 2?"},
{who:"Kak Lia",text:"Kamu di Kelompok 2 karena kemampuanmu, bukan karena keras kepalamu. Hari ini porsimu dikurangi, kamu ikut pemanasan dan bagian yang ringan. Minggu ini kita lihat lagi."},
{who:"narasi",text:"Chevyta di pintu tidak berkata apa-apa, hanya tersenyum kecil. Mikayla merasa seperti baru menurunkan tas yang jauh lebih berat dari tas sanggarnya."},
{choice:{prompt:"Kak Lia mengurangi porsi latihan Mikayla hari ini.",options:[
{text:"Menerima porsi ringan dan memperhatikan teman dari pinggir",arah:"sehat",effects:{fisik:4,pelatih:5,mental:4},flag:"y08_porsi_ringan",response:[{who:"narasi",text:"Dari pinggir, Mikayla melihat formasi dengan cara baru. Ternyata menonton dengan sungguh-sungguh juga belajar, hanya kakinya yang libur."},{who:"Kak Lia",text:"Nah, mata penari itu juga dilatih. Hari ini giliran matamu yang kerja."}]},
{text:"Diam-diam ikut gerakan penuh ketika Kak Lia menoleh",arah:"paksa",effects:{fisik:-7,pelatih:-5,mental:-4},flag:"y08_curi_gerakan",response:[{who:"narasi",text:"Kak Lia melihatnya dari cermin, karena pelatih memang punya mata di cermin. Musik dihentikan dan Mikayla dipanggil duduk."},{who:"Kak Lia",text:"Kayla, jujur di awal lalu curi-curi di tengah itu bukan jujur. Duduk."}]},
{text:"Cemberut di pinggir dan menolak memperhatikan",arah:"konflik",effects:{kelompok:-4,mental:-5,pelatih:-3},response:[{who:"narasi",text:"Ia menatap lantai sepanjang latihan, menghukum dirinya sendiri dengan bosan. Rani melambai dua kali dan tidak dibalas."},{who:"Rani",text:"Kayla, kamu istirahat, bukan dibuang. Jangan galak sama kami."}]}
]}},
{who:"narasi",text:"Pulang sore itu betisnya masih pegal, tetapi kepalanya lebih ringan. Mikayla belum tahu bahwa tanda kecil kadang butuh lebih dari satu sore ringan, dan jadwal yang sudah diatur bisa merayap penuh lagi kalau tidak dijaga."}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di rumah, Chevyta mengajak Mikayla membantu menyiapkan makan malam. Tugasnya ringan: mencuci sayur, menata piring, mengaduk sup pelan-pelan. Dapur yang hangat terasa jauh dari cermin sanggar dan papan tulis sekolah."},
{who:"Chevyta",text:"Hari ini kamu berani, Kayla. Ibu bangga bukan karena kamu nari, tapi karena kamu bicara."},
{who:"Mikayla",text:"Rasanya aneh, Bu. Aku kira Kak Lia akan kecewa. Ternyata dia malah bilang terima kasih."},
{who:"Chevyta",text:"Pelatih yang baik memang begitu. Yang dia jaga itu penarinya, bukan cuma tariannya."},
{who:"narasi",text:"Sup mendidih pelan dan Mikayla mengaduknya seperti mengaduk pikirannya sendiri. Ia bercerita tentang pensil tumpul dari guru, dan Ibu tertawa karena kalimat itu persis yang sering ia katakan dengan bahasa lain."},
{minigame:"masak",title:"Membantu Ibu Menyiapkan Makan Malam",difficulty:1},
{who:"Mikayla",text:"Bu, kalau aku capek lagi minggu depan, aku harus bilang lagi? Sekali bilang tidak cukup untuk selamanya?"},
{who:"Chevyta",text:"Tidak cukup. Badan itu bukan pengumuman sekali, Kayla. Dia bicara tiap hari, kita yang harus rajin dengar."},
{choice:{prompt:"Makan malam hampir siap dan hari yang berat sudah lewat.",options:[
{text:"Makan bersama dan tidur lebih awal malam ini",arah:"sehat",effects:{kenyang:6,tidur:6,ibu:4,fisik:3},flag:"y08_tidur_awal",response:[{who:"narasi",text:"PR yang bisa dicicil dicicil, sisanya menunggu pagi. Mikayla tidur dengan perut kenyang dan betis yang akhirnya tidak diajak berdebat."},{who:"Chevyta",text:"Selamat tidur, pensil yang sedang diraut."}]},
{text:"Begadang mengerjakan semua PR sampai tuntas",arah:"paksa",effects:{tidur:-7,fokus:-4,mental:-4,fisik:-3},flag:"y08_begadang_pr",response:[{who:"narasi",text:"PR selesai dan badannya yang membayar. Pagi nanti tangga sekolah akan terasa lebih tinggi lagi."},{who:"Chevyta",text:"Kayla, selesai malam ini tapi rusak besok itu bukan selesai."}]},
{text:"Tidak mengerjakan apa-apa dan berharap besok beres sendiri",arah:"abaikan",effects:{stres:5,fokus:-5},response:[{who:"narasi",text:"Besok tidak membereskan apa-apa, seperti biasa. PR dan pegal menunggu bersama di pagi hari."},{who:"Mikayla",text:"Ternyata besok itu aku juga. Kasihan aku yang besok."}]}
]}},
{who:"narasi",text:"Minggu itu berjalan lebih baik. Pegalnya menipis, tidurnya lebih rapi, dan Mikayla mulai percaya masalahnya sudah selesai. Di situlah jadwal biasanya mulai merayap lagi, pelan dan sopan."}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"guru",pos:"tengah",expr:"netral"},{id:"teman-sd",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Beberapa minggu kemudian, kelas lima menunjukkan wajah aslinya: ulangan yang berderet, tugas kelompok yang belum selesai, dan piket yang datang di hari yang paling padat. Tidak ada satu pun yang berat sendirian; yang berat adalah jumlahnya."},
{who:"Guru",text:"Minggu depan penilaian, anak-anak. Cicil belajarnya dari sekarang, jangan ditumpuk di satu malam seperti cucian."},
{who:"narasi",text:"Di dalam hati Mikayla berkata: cucianku sudah banyak, Bu. Ada sanggar, ada tugas kelompok, ada ulangan. Mesin cucinya cuma aku."},
{who:"narasi",text:"Ia menulis semuanya di buku tugas dengan rapi, seperti yang diajarkan kalender di rumah. Menulis membuat tumpukan itu terlihat, tetapi terlihat dan ringan ternyata dua hal yang berbeda."},
{who:"narasi",text:"Bagian tugas kelompok yang dulu ia batasi dengan jelas selesai tepat waktu. Itu satu hal yang tidak ikut menumpuk, dan Mikayla bersyukur pada dirinya yang berani bicara di kantin.",jika:"y08_batas_kelompok"},
{who:"narasi",text:"Tugas kelompok yang dulu ia ambil semuanya masih menyisakan bagian yang belum beres. Setiap melihat karton itu, Mikayla teringat mulutnya yang lebih cepat dari jadwalnya.",jika:"y08_ambil_semua_tugas"},
{who:"Mikayla",text:"Bu Guru, kalau kegiatan di luar sekolah lagi padat, boleh minta waktu tambahan tidak?"},
{who:"Guru",text:"Boleh dibicarakan, Mikayla, asal sebelum terlambat, bukan sesudahnya. Guru juga manusia, kami bisa mengatur kalau tahu."},
{choice:{prompt:"Penilaian, tugas, dan sanggar datang di minggu yang sama.",options:[
{text:"Bicara pada guru dan menyicil belajar sedikit-sedikit",arah:"sehat",effects:{fokus:5,mental:4,stres:-4},flag:"y08_bicara_guru",response:[{who:"narasi",text:"Guru memberi urutan yang masuk akal dan Mikayla pulang dengan daftar yang bisa dikerjakan manusia, bukan daftar untuk robot."},{who:"Mikayla",text:"Ternyata minta diatur itu bukan minta dimanjakan. Beda."}]},
{text:"Diam saja dan menumpuk semuanya di akhir minggu",arah:"paksa",effects:{stres:7,tidur:-5,mental:-4},flag:"y08_tumpuk_semua",response:[{who:"narasi",text:"Akhir minggu itu datang seperti tembok. Mikayla menatap buku-bukunya dan merasa temboknya ia bangun sendiri, bata demi bata."},{who:"Chevyta",text:"Kayla, ini yang Ibu maksud dengan dicicil. Sekarang kita bereskan pelan-pelan."}]},
{text:"Mengabaikan ulangan karena sanggar terasa lebih penting",arah:"abaikan",effects:{fokus:-6,mental:-4,ibu:-3},response:[{who:"narasi",text:"Tari memang ia sayangi, tetapi nilai yang turun tidak bisa ditambal selendang. Mikayla tahu itu, hanya sedang capek mengakuinya."},{who:"Chevyta",text:"Sekolah dan tari itu dua-duanya hidupmu, Kayla. Jangan dipertengkarkan."}]}
]}},
{who:"narasi",text:"Di sanggar, undangan tampil berikutnya mulai dibicarakan. Belum dekat, kata Kak Lia, tetapi latihan akan ditambah sedikit. Sedikit, di jadwal yang sudah penuh, adalah kata yang besar."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-tari-sd",pos:"kiri",expr:"lelah"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Latihan tambahan itu datang dengan sopan: satu sore lebih lama, satu pengulangan lagi, satu formasi yang harus dirapikan. Mikayla yang cepat menangkap gerakan kembali sering dijadikan penanda, dan kebanggaan lama itu bangun lagi."},
{who:"Kak Lia",text:"Kayla, kamu di tengah dulu ya, biar yang lain bisa lihat. Kalau capek bilang, kita ganti."},
{who:"Mikayla",text:"Siap, Kak. Aku bisa kok. Minggu kemarin aku sudah istirahat."},
{who:"Salsa",text:"Istirahat minggu kemarin itu bukan tabungan buat capek minggu ini, Kayla."},
{who:"narasi",text:"Mikayla tertawa, tetapi kalimat Salsa tinggal. Badannya memang terasa lebih baik dari minggu pegal itu, hanya saja tidur yang kurang dan ulangan yang dekat membuat baik itu tipis."},
{who:"narasi",text:"Di cermin ia melihat dirinya menari dengan rapi. Yang tidak terlihat di cermin adalah PR di tas, ulangan besok, dan mata yang berat sejak pagi. Cermin sanggar memang hanya menunjukkan separuh hidupnya."},
{who:"Rani",text:"Kayla, kamu tadi muter bagus sekali. Ajari aku yang bagian itu dong, sesudah latihan."},
{who:"Mikayla",text:"Boleh. Sebentar saja ya, aku harus pulang belajar."},
{choice:{prompt:"Latihan selesai, tetapi teman-teman masih butuh bantuan Mikayla.",options:[
{text:"Membantu sebentar lalu pulang sesuai rencana",arah:"sehat",effects:{kelompok:4,fokus:3,mental:3,tidur:2},flag:"y08_bantu_sebentar",response:[{who:"narasi",text:"Lima belas menit, lalu tas diangkat. Rani mengerti, dan Mikayla pulang tanpa merasa jadi teman yang buruk."},{who:"Rani",text:"Makasih, Kayla. Besok aku yang bantu kamu, entah bantu apa."}]},
{text:"Tinggal paling lama dan mengulang untuk semua orang",arah:"paksa",effects:{fisik:-7,stamina:-6,tidur:-4},flag:"y08_tinggal_terakhir",response:[{who:"narasi",text:"Sanggar hampir kosong ketika ia selesai. Ia membantu semua orang kecuali dirinya yang harus belajar dan tidur."},{who:"Kak Lia",text:"Kayla, kamu penanda, bukan lampu sanggar. Pulang."}]},
{text:"Menolak dengan ketus karena sudah terlalu lelah",arah:"konflik",effects:{kelompok:-5,mental:-4,mood:-3},response:[{who:"narasi",text:"Kata-katanya keluar lebih tajam dari maksudnya. Rani mundur, dan Mikayla tahu lelahnya baru saja bicara atas namanya."},{who:"Mikayla",text:"Maaf, Ran. Aku capek, tapi ngomongnya tidak harus begitu."}]}
]}},
{who:"narasi",text:"Di perjalanan pulang, Mikayla bersandar dan memejamkan mata. Ia tidak sakit, pikirnya. Ia hanya capek. Kata hanya itu mulai sering ia pakai, dan kata itu pandai mengecilkan hal yang sebenarnya perlu didengar."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Malam sebelum penilaian, kamar Mikayla penuh tanda kelas lima yang sesungguhnya: buku terbuka, karton tugas, tas sanggar di dekat pintu, dan jurnal yang sudah beberapa hari tidak disentuh. Ia membaca halaman yang sama tiga kali."},
{who:"Mikayla",text:"Bu, aku baca tapi tidak masuk. Kayak menuang air ke gelas yang sudah penuh."},
{who:"Chevyta",text:"Karena gelasnya memang penuh, Kayla. Istirahat sebentar, minum, lalu lihat lagi. Memaksa orang capek belajar itu cuma memindahkan capeknya."},
{who:"narasi",text:"Chevyta duduk sebentar dan membantu menyusun ulang malam itu: yang paling penting dulu, yang bisa besok pagi ditandai, yang tidak perlu dilepaskan. Jadwal yang diatur ulang terasa seperti ruangan yang dibereskan."},
{minigame:"jadwal",title:"Mengatur Ulang Malam yang Terlalu Penuh",difficulty:2},
{who:"Mikayla",text:"Bu, dulu di kelas empat aku kira capek itu cuma soal kaki. Ternyata kepala juga bisa pegal."},
{who:"Chevyta",text:"Kepala, kaki, hati, semua bisa capek. Dan semuanya boleh istirahat tanpa harus izin ke siapa-siapa dulu."},
{who:"narasi",text:"Jurnalnya tergeletak di meja. Mikayla membukanya sebentar dan membaca surat untuk masa depan yang terlipat di belakang, tanpa membukanya. Ia ingat nasihatnya sendiri: kalau capek, istirahat dulu."},
{choice:{prompt:"Malam penilaian dan gelas yang sudah penuh.",options:[
{text:"Belajar yang penting lalu tidur pada waktunya",arah:"sehat",effects:{tidur:6,fokus:4,mental:4,ibu:3},flag:"y08_tidur_penilaian",response:[{who:"narasi",text:"Ia tidur dengan beberapa halaman belum dibaca dan kepala yang tidak berisik. Pagi nanti otaknya bekerja lebih baik daripada malam yang dipaksa."},{who:"Mikayla",text:"Pensil diraut dulu. Besok baru menulis."}]},
{text:"Memaksa belajar sampai mata tidak bisa dibuka",arah:"paksa",effects:{tidur:-8,fokus:-5,fisik:-4,mental:-4},flag:"y08_paksa_belajar",response:[{who:"narasi",text:"Ia tertidur di atas buku dan bangun dengan leher kaku. Halaman terakhir yang ia baca tidak ia ingat sama sekali."},{who:"Chevyta",text:"Kayla, buku itu bantal yang buruk dan guru yang buruk kalau kamu sudah tumbang."}]},
{text:"Menyerah dan tidak belajar sama sekali",arah:"abaikan",effects:{fokus:-6,stres:5,mental:-3},response:[{who:"narasi",text:"Ia rebahan dengan gelisah, tidak belajar dan tidak benar-benar istirahat. Dua-duanya hilang dalam satu malam."},{who:"Mikayla",text:"Ternyata menyerah juga capek. Mending diatur dari tadi."}]}
]}},
{who:"narasi",text:"Pagi harinya, Mikayla berangkat dengan tas yang tidak diisi semua buku sekaligus. Ibu sudah lama mengingatkan soal itu, dan kelas lima akhirnya membuat nasihat sederhana terdengar seperti ilmu penting: bawa yang perlu hari ini, tinggalkan yang tidak."},
{who:"Mikayla",text:"Bu, tasku lebih ringan. Ternyata aku selama ini bawa perpustakaan kecil ke mana-mana."},
{who:"Chevyta",text:"Nah. Jadwalmu juga begitu, Kayla. Tidak semua harus dibawa di hari yang sama."},
{who:"narasi",text:"Kalimat itu ia bawa ke sekolah seperti bekal tambahan. Ia belum pandai menerapkannya, tetapi ia mulai bisa membedakan mana beban hari ini dan mana beban yang ia pikul hanya karena takut meninggalkannya."},
{who:"narasi",text:"Penilaian itu lewat seperti penilaian lain: tidak sempurna, tidak bencana. Mikayla mulai mengerti bahwa hidupnya tidak runtuh karena satu nilai, sama seperti tariannya tidak runtuh karena satu hitungan."}
]},
{bg:"taman",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"rani",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Hari kosong berikutnya, Rani dan Salsa mengajak Mikayla ke taman. Tidak ada latihan, kata Rani dengan tegas. Hanya jajan, duduk, dan melihat orang lain berolahraga supaya mereka tidak perlu."},
{who:"Rani",text:"Kayla, kamu akhir-akhir ini gampang lupa. Kemarin kamu cari botol minummu, padahal lagi kamu pegang."},
{who:"Mikayla",text:"Itu botolnya yang sembunyi di tangan yang salah."},
{who:"Salsa",text:"Dan kamu gampang kesal. Kemarin jepit jatuh saja kamu mau nangis. Itu bukan Kayla yang biasa."},
{who:"narasi",text:"Mikayla ingin membantah, tetapi teman-temannya tidak sedang menyerang. Mereka sedang menunjukkan cermin yang lain, yang tidak ada di sanggar: cermin dari orang yang setiap hari melihatnya."},
{who:"Mikayla",text:"Aku capek terus, tapi aku juga takut berhenti. Kalau aku pelan, nanti aku ketinggalan. Kalau aku cepat, badanku protes. Aku bingung jadi yang mana."},
{who:"Salsa",text:"Jadi yang jujur saja. Ketinggalan sedikit itu bisa dikejar, Kayla. Badan yang rusak lebih lama urusannya."},
{who:"Rani",text:"Kami tidak akan lari ninggalin kamu. Formasi kita kan kelompok, ingat?"},
{choice:{prompt:"Teman-temannya melihat tanda lelah yang Mikayla sembunyikan.",options:[
{text:"Mendengarkan mereka dan mengaku sedang kewalahan",arah:"sehat",effects:{kelompok:5,mental:5,stres:-4},flag:"y08_dengar_teman",response:[{who:"narasi",text:"Pengakuan itu tidak menyelesaikan jadwalnya, tetapi ia tidak lagi memikulnya sendirian. Rani membagi jajannya, Salsa membagi ketenangannya."},{who:"Mikayla",text:"Makasih ya. Ternyata dilihat teman itu tidak menakutkan."}]},
{text:"Bercanda terus supaya pembicaraan itu berhenti",arah:"abaikan",effects:{mental:-4,kelompok:-3,stres:3},response:[{who:"narasi",text:"Candaan-candaannya berhasil mengganti topik dan gagal mengganti capeknya. Salsa menatapnya lama, lalu membiarkannya untuk hari itu."},{who:"Salsa",text:"Oke, hari ini bercanda. Tapi kami tetap lihat, Kayla."}]},
{text:"Marah karena merasa diatur-atur teman",arah:"konflik",effects:{kelompok:-6,mental:-5,mood:-4},response:[{who:"narasi",text:"Taman yang teduh terasa panas. Mikayla pulang lebih dulu dengan dada sesak, tahu ia baru saja mengusir orang yang peduli."},{who:"Rani",text:"Kami cuma khawatir, Kayla. Bukan mau ngatur."}]}
]}},
{who:"narasi",text:"Di taman itu ada anak-anak yang bermain tanpa jadwal, berlari karena ingin, berhenti karena bosan. Mikayla menonton mereka dengan rasa iri yang kecil dan jujur. Ia sayang pada tarinya, tetapi sore itu ia juga rindu menjadi anak yang berhenti tanpa perlu alasan."},
{who:"Mikayla",text:"Aku tidak mau berhenti nari. Aku cuma mau ada hari yang tidak diatur siapa-siapa, termasuk aku sendiri."},
{who:"Salsa",text:"Itu namanya libur, Kayla. Dan libur itu bukan hadiah karena sudah tumbang. Libur itu memang bagian dari jadwal."},
{who:"narasi",text:"Sore itu Mikayla pulang dengan pikiran yang tidak selesai. Ia tahu teman-temannya benar, ia tahu Ibu benar, ia tahu Kak Lia benar. Yang belum ia tahu adalah bagaimana caranya pelan ketika semua jadwal menyuruhnya cepat."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Minggu-minggu berjalan dengan pola yang sama: sekolah yang padat, latihan yang ditambah sedikit, tidur yang kadang rapi kadang tidak. Pegal lama itu datang dan pergi, dan setiap kali pergi Mikayla mengira urusannya selesai."},
{who:"Chevyta",text:"Kayla, Ibu lihat kamu jalan. Kakimu bagaimana hari ini? Jawab yang benar, bukan yang cepat."},
{who:"Mikayla",text:"Capek, Bu. Tapi semua juga capek. Rani capek, Salsa capek. Aku tidak mau jadi yang paling rewel."},
{who:"Chevyta",text:"Bilang capek itu bukan rewel. Dan badanmu bukan badan Rani. Yang Ibu tanya badanmu."},
{who:"narasi",text:"Di sanggar sore itu, Kak Lia mengingatkan aturan yang sama untuk semua orang: nyeri bukan medali, berhenti dan bilang kalau ada yang tidak beres. Mikayla mendengarkan sambil mengikat selendangnya, dan aturan itu terasa dekat sekali."},
{who:"Kak Lia",text:"Minggu ini kita atur porsinya. Sekolah kalian sedang padat, jadi latihan harus berkualitas, bukan sekadar lama. Yang badannya tidak enak, bilang sebelum musik mulai."},
{who:"narasi",text:"Mikayla menatap lantai sanggar. Ia teringat tangga sekolah, pensil tumpul, surat untuk masa depan, dan wajah teman-temannya di taman. Tanda-tanda kecil itu sudah bicara berminggu-minggu, dengan suara yang sopan."},
{who:"narasi",text:"Karena ia pernah berani bicara dan disambut dengan baik, ia tahu pintu itu ada. Yang sulit adalah melewatinya lagi ketika ia sedang ingin membuktikan diri.",jika:"y08_porsi_ringan"},
{choice:{prompt:"Musik belum mulai dan Kak Lia menunggu siapa yang mau bicara.",options:[
{text:"Mengakui badannya belum beres dan meminta porsi diatur",arah:"sehat",effects:{fisik:4,pelatih:5,mental:4,ibu:3},flag:"y08_bicara_lagi",response:[{who:"narasi",text:"Kak Lia mengangguk dan mengatur ulang sore itu tanpa membuat Mikayla merasa kecil. Tanda itu tetap harus ditanggapi serius, tetapi ia tidak lagi sendirian menghadapinya."},{who:"Kak Lia",text:"Bagus. Kita pantau sama-sama. Badanmu bukan musuh yang harus dikalahkan."}]},
{text:"Diam saja dan berharap pegalnya hilang sendiri",arah:"paksa",effects:{fisik:-7,mental:-5,stres:5},flag:"y08_diam_lagi",response:[{who:"narasi",text:"Musik mulai dan Mikayla ikut seperti biasa. Di luar ia penari yang rapi; di dalam ia anak yang sedang bernegosiasi dengan badannya sendiri."},{who:"Mikayla",text:"Sebentar lagi selesai. Aku bisa. Aku selalu bisa."}]},
{text:"Bercanda bahwa ia kuat-kuat saja supaya tidak ditanya lagi",arah:"abaikan",effects:{fisik:-5,mental:-4,pelatih:-3},response:[{who:"narasi",text:"Candaan itu berhasil membuat orang tertawa dan gagal membuat badannya lebih baik. Salsa tidak ikut tertawa."},{who:"Salsa",text:"Kayla, aku kenal wajahmu yang itu. Itu wajah pura-pura."}]}
]}},
{who:"narasi",text:"Latihan sore itu selesai tanpa kejadian besar. Mikayla duduk lebih lama dari biasanya sebelum melepas selendang, menatap cermin yang hanya menunjukkan separuh hidupnya."},
{who:"narasi",text:"Ia belum tahu bahwa tanda-tanda kecil, kalau terus ditumpuk jadwal dan keras kepala, suatu hari akan bicara dengan suara yang tidak bisa diabaikan. Malam itu ia hanya anak kelas lima yang lelah, disayangi banyak orang, dan masih belajar bahwa berhenti sebentar bukan berarti kalah."}
]}
]}
];
