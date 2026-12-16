window.STORY_V2_C = [
{id:"x07",insertAfter:5,fase:"Kelas 5 SD",title:"Sore Ketika Musik Berhenti",subtitle:"Kelas 5 SD — pulang, diperiksa, dan belajar diam untuk satu malam",scenes:[
{bg:"sanggar-sepi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"sedih"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"sedih"}],lines:[
{who:"narasi",text:"Sore itu adalah sore yang sama ketika musik berhenti di tengah latihan. Ruangan yang biasanya penuh hitungan kini hanya menyisakan bunyi kipas, ritsleting tas, dan langkah orang-orang yang berbicara lebih pelan daripada biasanya, seolah suara keras bisa membuat keadaan Mikayla bertambah buruk."},
{who:"narasi",text:"Mikayla masih duduk di dekat cermin. Selendangnya sudah dilipat Salsa, botol minumnya diletakkan Rani dalam jangkauan tangan, tetapi ia belum menyentuh keduanya. Ia memandangi pantulannya dan merasa asing melihat dirinya diam sementara semua orang bergerak membereskan ruangan."},
{who:"Kak Lia",text:"Kayla, Ibu sudah sampai. Kita tidak buru-buru berdiri. Kalau kamu butuh pegangan, bilang. Kalau ada yang terasa tidak enak, bilang juga. Sore ini tidak ada lomba siapa paling kuat menahan."},
{who:"Chevyta",text:"Ibu di sini. Tasmu biar Ibu yang bawa. Kamu tidak usah mikirin apa pun dulu selain bilang ke Ibu apa yang kamu rasakan."},
{who:"Mikayla",text:"Aku malu, Bu. Tadi semua orang lihat aku berhenti. Musiknya sampai dimatiin gara-gara aku."},
{who:"Chevyta",text:"Musik dimatikan karena Kak Lia menjaga kamu, bukan karena kamu merusak latihan. Bedanya jauh, Kayla."},
{who:"Kak Lia",text:"Betul. Latihan bisa dilanjutkan lain hari. Kamu tidak berutang gerakan apa pun kepada ruangan ini. Yang kita urus sekarang badanmu, lalu perasaanmu. Urutannya bisa berbarengan juga."},
{who:"narasi",text:"Mikayla mengangguk, tetapi matanya tetap panas. Ia teringat betapa sering ia menjadi anak yang diminta memberi contoh peralihan, anak yang cepat hafal, anak yang bisa diandalkan. Sore ini ia hanya anak kelas lima yang ingin pulang dan sekaligus takut mendengar apa kata tenaga kesehatan."},
{who:"Mikayla",text:"Kalau nanti dibilang aku nggak boleh nari lama banget gimana? Kalau Kelompok Dua jalan terus dan aku ditinggal?"},
{who:"Kak Lia",text:"Kita belum tahu jawabannya, jadi jangan kita karang yang paling menakutkan dulu. Diperiksa, dengarkan arahannya, baru kita atur langkahnya. Tempatmu di sanggar tidak hilang hanya karena kamu perlu pulih."},
{who:"narasi",text:"Chevyta berjongkok supaya wajah mereka sejajar. Ia tidak langsung memeluk, karena ia tahu anaknya sedang menahan tangis dengan susah payah. Ia hanya mengulurkan tangan, membiarkan Mikayla yang memutuskan mau menggenggamnya atau tidak."},
{choice:{prompt:"Ibu mengulurkan tangan. Mikayla masih malu, takut, dan kesal sekaligus.",options:[
{text:"Menggenggam tangan Ibu dan mengaku takut diperiksa",arah:"sehat",effects:{ibu:4,mental:3,stres:-3},flag:"x07_jujur_takut",response:[{who:"Mikayla",text:"Aku takut, Bu. Bukan takut diperiksanya saja. Aku takut dengar aku harus berhenti lama."},{who:"Chevyta",text:"Iya, Ibu juga takut. Kita dengarkan sama-sama, ya. Kamu tidak akan dengar kabar itu sendirian."},{who:"narasi",text:"Genggaman itu tidak menghapus nyeri atau malunya. Tetapi sore yang tadinya terasa seperti ruangan penuh mata kini menyusut menjadi satu tangan hangat yang tidak menuntutnya tersenyum."}]},
{text:"Bilang tidak apa-apa dan berusaha membawa tas sendiri",arah:"paksa",effects:{fisik:-3,mental:-3,stamina:-3},flag:"x07_sok_kuat",response:[{who:"Mikayla",text:"Aku nggak apa-apa. Tasku ringan kok, aku bisa bawa sendiri."},{who:"Kak Lia",text:"Tidak. Tasnya sama Ibu. Bisa membawa bukan berarti harus membawa, apalagi sore ini."},{who:"narasi",text:"Mikayla melepaskan tali tas dengan enggan. Ia kesal karena bahkan hal sekecil tas sekolah kini ikut diatur orang lain, padahal jauh di dalam ia tahu tangannya memang sedang gemetar."}]},
{text:"Memalingkan wajah dan menyuruh semua orang berhenti melihat",arah:"konflik",effects:{mental:-4,kelompok:-2,stres:3},response:[{who:"Mikayla",text:"Jangan lihat aku terus. Aku cuma duduk, bukan pertunjukan."},{who:"Chevyta",text:"Oke, Ibu lihat tasmu saja. Tapi Ibu tetap di sebelahmu sampai kita pulang."},{who:"narasi",text:"Orang-orang berpura-pura sibuk dengan barang masing-masing. Mikayla mendapat ruang yang ia minta, lalu merasa sedikit bersalah karena ruang itu terdengar lebih sepi daripada yang ia bayangkan."}]}
]}},
{who:"narasi",text:"Rani melambai kecil dari pintu tanpa mendekat. Salsa mengangkat botol minum cadangan, lalu menunjuk tas Mikayla, memberi tahu tanpa suara bahwa semuanya sudah masuk. Tidak ada pidato perpisahan. Hanya teman-teman yang berusaha menolong dengan cara yang tidak membuat Mikayla merasa ditonton."}
]},
{bg:"transportasi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"sedih"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Perjalanan untuk memeriksakan diri terasa lebih lama daripada jaraknya. Di luar jendela, sore Jakarta berjalan seperti biasa: penjual gorengan mengangkat wajan, anak sekolah tertawa di trotoar, kendaraan berebut celah. Dunia tidak ikut berhenti hanya karena latihan Mikayla berhenti."},
{who:"narasi",text:"Itu menyebalkan sekaligus menenangkan. Menyebalkan karena semua orang tampak bisa bergerak sesuka hati. Menenangkan karena sore itu ternyata bukan akhir dunia, hanya satu sore buruk yang harus dilewati sampai malam."},
{who:"Chevyta",text:"Kamu mau minum? Dari tadi botolmu cuma kamu pegang. Ibu tidak akan tanya yang lain dulu kalau kamu belum mau jawab."},
{who:"Mikayla",text:"Ibu marah nggak? Tadi Ibu datangnya cepat banget, wajah Ibu kayak orang mau nangis tapi ditahan."},
{who:"Chevyta",text:"Ibu cemas. Marah ada sedikit, tapi bukan ke kamu saja. Ibu marah ke diri Ibu sendiri juga. Ibu yang atur jadwalmu, Ibu yang antar kamu latihan, Ibu yang sering bilang ayo siap-siap. Ibu takut Ibu kurang lihat tanda-tandanya."},
{who:"Mikayla",text:"Aku yang nggak bilang, Bu. Ibu sudah tanya berkali-kali. Aku jawabnya nggak apa-apa terus."},
{who:"Chevyta",text:"Iya, dan itu nanti kita bicarakan. Tapi orang dewasa juga punya tugas memperhatikan, bukan cuma percaya jawaban anak yang sedang takut kehilangan latihannya. Ibu tidak mau sembunyi di balik jawabanmu."},
{who:"narasi",text:"Mikayla menatap pangkuannya. Ia belum pernah mendengar Ibu menyalahkan diri sendiri sejelas itu. Biasanya Ibu adalah orang yang tahu letak peniti, jadwal ulangan, dan jalan pintas menghindari macet. Ternyata Ibu juga bisa merasa gagal."},
{who:"narasi",text:"Ia teringat tadi ia mengaku takut di sanggar. Kejujuran kecil itu membuat percakapan di perjalanan tidak harus dimulai dari pura-pura berani.",jika:"x07_jujur_takut"},
{who:"narasi",text:"Tali tas yang tadi ingin ia bawa sendiri kini ada di dekat kaki Ibu. Mikayla masih kesal, tetapi ia mulai mengerti bahwa dibantu satu sore tidak membuatnya berubah menjadi anak manja.",jika:"x07_sok_kuat"},
{who:"Mikayla",text:"Kalau aku dari kemarin bilang, mungkin hari ini nggak separah ini ya, Bu?"},
{who:"Chevyta",text:"Mungkin. Tapi kita tidak bisa latihan ulang hari kemarin. Yang bisa kita ubah cara kita dengarkan badanmu mulai hari ini. Menyesal boleh, menghukum diri terus-terusan tidak menolong."},
{choice:{prompt:"Di perjalanan, rasa bersalah Mikayla dan cemas Ibu duduk di antara mereka.",options:[
{text:"Bilang mereka berdua tidak usah saling menyalahkan malam ini",arah:"sehat",effects:{ibu:5,mental:3,mood:2},flag:"x07_tanpa_saling_salah",response:[{who:"Mikayla",text:"Bu, malam ini kita nggak usah cari siapa paling salah. Aku capek. Ibu juga capek, kan?"},{who:"Chevyta",text:"Setuju. Malam ini kita tim yang sama. Besok-besok kita perbaiki caranya, bukan saling menunjuk."},{who:"narasi",text:"Chevyta tersenyum kecil untuk pertama kalinya sejak tiba di sanggar. Senyum itu lelah, tetapi nyata, dan Mikayla membalasnya sebelum kembali melihat jalan."}]},
{text:"Diam dan menghitung berapa latihan yang mungkin terlewat",arah:"abaikan",effects:{mental:-3,stres:4,mood:-3},response:[{who:"narasi",text:"Mikayla menghitung hari latihan dalam kepala, lalu mengalikannya dengan ketakutan. Setiap angka terasa seperti teman yang melangkah lebih jauh sementara ia duduk diam."},{who:"Chevyta",text:"Kayla, kepalamu lagi ramai ya? Ibu lihat dari alismu."},{who:"Mikayla",text:"Nggak. Aku cuma lihat jalan."},{who:"narasi",text:"Ibu tidak memaksa. Tetapi hitungan di kepala Mikayla tidak berhenti hanya karena tidak diucapkan."}]},
{text:"Menyalahkan jadwal latihan yang terlalu penuh",arah:"konflik",effects:{ibu:-3,pelatih:-2,stres:3},response:[{who:"Mikayla",text:"Jadwalnya juga penuh banget. Sekolah, latihan, tampil. Aku kan cuma ikut yang sudah diatur."},{who:"Chevyta",text:"Ada benarnya, dan jadwal itu akan Ibu tinjau lagi. Tapi kamu juga menyembunyikan capekmu. Dua-duanya bisa benar sekaligus."},{who:"narasi",text:"Mikayla ingin membantah, lalu sadar Ibu tidak sedang membela jadwal itu. Ibu sedang mengajaknya melihat gambar yang lebih utuh, dan gambar utuh memang tidak selalu nyaman."}]}
]}},
{who:"narasi",text:"Ketika kendaraan melambat, Chevyta memeriksa lagi tas, dompet, dan catatan kecil dari Kak Lia tentang kapan Mikayla mulai merasa tidak enak. Tangannya sibuk seperti biasanya, tetapi kali ini Mikayla melihat kecemasan di balik kesibukan itu dan tidak mengejeknya."}
]},
{bg:"klinik",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Ruang tunggu berbau bersih dan terlalu terang. Ada anak kecil memeluk boneka, ada bapak-bapak membaca nomor antrean berulang kali, dan ada Mikayla yang duduk tegak seolah postur bagus bisa membuat hasil pemeriksaan lebih baik."},
{who:"Mikayla",text:"Bu, kalau ditanya sejak kapan nggak enaknya, aku jawab yang mana? Yang pegal biasa atau yang sudah aneh?"},
{who:"Chevyta",text:"Jawab semuanya sejujurnya. Tidak usah dipilih yang terdengar ringan. Orang yang memeriksa kamu butuh cerita lengkap, bukan versi yang sudah kamu rapikan."},
{who:"narasi",text:"Nama Mikayla dipanggil. Di dalam, tenaga kesehatan menyapanya lebih dulu sebelum berbicara kepada Ibu, dan hal kecil itu membuatnya merasa dianggap sebagai pemilik badannya sendiri, bukan sekadar anak yang dibawa orang dewasa."},
{who:"Tenaga kesehatan",text:"Halo, Mikayla. Ceritakan dengan bahasamu sendiri ya. Kapan mulai terasa tidak enak, kegiatanmu akhir-akhir ini bagaimana, dan apa yang terjadi sore ini. Tidak ada jawaban yang akan dimarahi di sini."},
{who:"narasi",text:"Mikayla bercerita pelan-pelan: latihan yang padat, pegal yang tidak cepat hilang, keberanian palsu untuk tetap ikut penuh, dan gerakan sore tadi yang membuatnya berhenti. Chevyta menambahkan jadwal sekolah dan latihan tanpa memotong cerita anaknya."},
{who:"Tenaga kesehatan",text:"Terima kasih sudah jujur. Sekarang saya periksa dengan hati-hati. Kalau ada yang tidak nyaman, kamu boleh bilang berhenti. Kita tidak sedang menguji seberapa kuat kamu menahan."},
{who:"narasi",text:"Pemeriksaan berjalan tenang dan tidak dibuat dramatis. Tidak ada kata-kata menakutkan yang dilempar tanpa penjelasan. Mikayla tetap deg-degan, tetapi ia dihargai setiap kali ia menjawab, termasuk ketika jawabannya hanya aku tidak tahu."},
{who:"Tenaga kesehatan",text:"Yang jelas, badanmu butuh istirahat dan pemulihan bertahap. Untuk sekarang jangan latihan tari dulu, ikuti arahan tertulis yang saya berikan, dan kembali kontrol sesuai jadwal. Kalau keluhannya berubah atau kamu ragu, orang tuamu menghubungi kami, bukan menebak sendiri."},
{who:"Mikayla",text:"Berarti aku benar-benar harus berhenti? Nggak boleh yang ringan-ringan saja di kamar?"},
{who:"Tenaga kesehatan",text:"Ringan menurut penari yang sedang kangen latihan sering tidak ringan menurut badan yang sedang pulih. Jadi jangan membuat program sendiri. Nanti kalau sudah waktunya bergerak lebih banyak, itu akan diarahkan dan diawasi."},
{who:"narasi",text:"Kalimat itu tegas, tetapi tidak kejam. Mikayla menunduk. Ia sudah menduga jawabannya sejak di sanggar, namun mendengarnya dari orang yang memeriksanya membuat istirahat itu menjadi nyata dan tidak bisa ditawar dengan senyum."},
{choice:{prompt:"Arahan istirahat sudah jelas. Mikayla masih punya banyak pertanyaan.",options:[
{text:"Bertanya apa yang boleh dilakukan di rumah dan sekolah",arah:"sehat",effects:{mental:4,fokus:3,stres:-2},flag:"x07_tanya_batas",response:[{who:"Mikayla",text:"Kalau sekolah bagaimana? Aku boleh masuk? Di rumah aku boleh ngapain saja biar nggak bosan banget?"},{who:"Tenaga kesehatan",text:"Pertanyaan bagus. Kita tuliskan batas kegiatanmu supaya tidak ditebak-tebak, termasuk soal sekolah dan kapan harus kontrol lagi. Bosan itu wajar, nanti kita cari kegiatan yang aman."},{who:"narasi",text:"Kertas arahan itu tiba-tiba tidak terasa seperti larangan semata. Ada hal yang belum boleh, tetapi ada juga hal yang tetap boleh, dan Mikayla berpegangan pada bagian kedua itu."}]},
{text:"Menawar supaya boleh latihan tangan saja setiap hari",arah:"paksa",effects:{mental:-2,stres:3,motivasi:1},response:[{who:"Mikayla",text:"Kalau duduk saja, tangannya doang, sebentar banget? Biar aku nggak lupa."},{who:"Tenaga kesehatan",text:"Saya mengerti kamu takut lupa, tapi jawabannya tetap ikuti arahan dulu. Ingatanmu tidak akan hilang hanya karena kamu memberi badanmu waktu pulih."},{who:"narasi",text:"Mikayla cemberut. Ia tidak suka jawaban itu, tetapi ia juga lega ada orang dewasa yang tidak bisa ia bujuk dengan wajah memelas."}]},
{text:"Diam dan membiarkan Ibu mendengarkan semuanya",arah:"abaikan",effects:{fokus:-3,mental:-2,ibu:1},response:[{who:"narasi",text:"Mikayla menatap poster di dinding sementara Ibu mencatat arahan dan jadwal kontrol. Kata-kata itu lewat seperti pengumuman di stasiun yang ia dengar setengah-setengah."},{who:"Chevyta",text:"Nanti di rumah kita baca bareng ya. Ibu tidak mau jadi satu-satunya yang tahu aturannya."},{who:"Mikayla",text:"Iya. Tapi pelan-pelan, Bu. Kepalaku sudah penuh."}]}
]}},
{who:"narasi",text:"Sebelum keluar, Chevyta memastikan kertas arahan dan jadwal kontrol masuk ke map kecil, bukan terselip di antara struk belanja. Mikayla melihat map itu dan berpikir hidupnya beberapa waktu ke depan akan banyak diatur selembar kertas. Ia belum tahu kertas itu juga akan melindunginya dari dirinya sendiri."}
]},
{bg:"jalan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"lelah"}],lines:[
{who:"narasi",text:"Langit sudah gelap ketika mereka keluar. Lampu jalan menyala, warung-warung mulai ramai, dan perut Mikayla berbunyi cukup keras sampai ia sendiri kaget. Di tengah sore yang berat, tubuhnya tetap mengingatkan hal paling sederhana: ia belum makan malam."},
{who:"Chevyta",text:"Nah, itu suara yang Ibu mengerti. Kita pulang, Ibu masak yang hangat. Atau kamu mau berhenti beli sesuatu dulu? Pilih yang membuatmu nyaman, bukan yang paling cepat."},
{who:"Mikayla",text:"Aku lapar, tapi kepalaku kayak penuh. Kalau makan banyak nanti mual nggak ya?"},
{who:"Chevyta",text:"Kita makan pelan-pelan di rumah. Ada nasi, sayur, lauk. Kalau belum mau banyak, mulai sedikit dulu. Yang penting kamu tidak tidur dengan perut kosong dan pikiran berputar."},
{who:"narasi",text:"Mereka berjalan sesuai kemampuan Mikayla sore itu, tanpa Ibu menarik tangannya agar cepat. Chevyta yang biasanya berjalan seperti mengejar kereta kini menyesuaikan langkah. Perubahan kecil itu membuat Mikayla ingin menangis lagi, kali ini bukan karena malu."},
{who:"Mikayla",text:"Bu, maaf ya. Ibu jadi repot. Harusnya malam ini Ibu bisa santai, malah antar aku periksa segala."},
{who:"Chevyta",text:"Mengantar anak yang sakit itu bukan repot yang harus kamu mintai maaf. Kalau kamu mau minta maaf karena menyembunyikan capek, Ibu dengarkan. Tapi jangan minta maaf karena kamu butuh diurus."},
{who:"narasi",text:"Mikayla diam cukup lama. Ia terbiasa meminta maaf untuk hal-hal yang sebenarnya bukan kesalahannya, terutama kalau ia merasa menjadi beban. Ibu baru saja memisahkan dua hal yang di kepalanya selalu tercampur."},
{who:"Mikayla",text:"Aku minta maaf karena nggak jujur soal badanku. Yang lain... makasih sudah ditemani."},
{who:"Chevyta",text:"Itu kalimat yang tepat. Ibu terima dua-duanya."},
{who:"narasi",text:"Di tikungan dekat rumah, bau sate dan jagung bakar bercampur dengan udara malam. Mikayla menoleh, lalu menggeleng sendiri. Ia ingin cepat sampai rumah, duduk di kursi yang ia kenal, dan berhenti menjadi pasien untuk sisa malam."},
{choice:{prompt:"Jalan pulang tinggal sedikit, tetapi Mikayla sudah sangat lelah.",options:[
{text:"Bilang butuh berhenti sebentar sebelum lanjut",arah:"sehat",effects:{fisik:3,stamina:2,ibu:3},flag:"x07_berhenti_sebentar",response:[{who:"Mikayla",text:"Bu, berhenti sebentar ya. Aku nggak mau pura-pura kuat sampai rumah."},{who:"Chevyta",text:"Boleh. Kita berdiri di sini, lihat orang lewat. Rumahnya tidak akan pindah."},{who:"narasi",text:"Mereka berhenti tanpa drama. Mikayla minum sedikit, menarik napas, dan menyadari meminta jeda ternyata jauh lebih mudah daripada menahan sampai kesal."}]},
{text:"Mempercepat langkah supaya cepat selesai",arah:"paksa",effects:{fisik:-3,stamina:-4,stres:2},response:[{who:"narasi",text:"Mikayla mencoba berjalan lebih cepat, tetapi lelahnya tidak bisa diajak berunding. Ibu segera menyentuh lengannya dan menggeleng."},{who:"Chevyta",text:"Pelan. Kita tidak sedang mengejar nilai. Sampai rumah dengan aman lebih penting daripada sampai dua menit lebih awal."},{who:"Mikayla",text:"Iya, Bu. Aku cuma pengin hari ini cepat beres."}]},
{text:"Mengeluh semua orang lain bisa jalan normal",arah:"konflik",effects:{mood:-3,mental:-2,ibu:1},response:[{who:"Mikayla",text:"Enak ya orang lain bisa jalan biasa. Aku jalan ke rumah saja diatur."},{who:"Chevyta",text:"Kamu boleh iri malam ini. Ibu tidak akan ceramah. Tapi badanmu tetap kita jaga sambil kamu kesal."},{who:"narasi",text:"Mikayla tidak mendapat pertengkaran yang mungkin ia cari. Ia hanya mendapat Ibu yang berjalan di sebelahnya, dan itu ternyata lebih menolong."}]}
]}},
{who:"narasi",text:"Lampu rumah terlihat dari ujung gang. Biasanya Mikayla pulang latihan dengan cerita tentang formasi atau candaan Rani. Malam ini ia pulang membawa map arahan, perut lapar, dan pertanyaan besar tentang siapa dirinya kalau sementara tidak menari."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pintu rumah terbuka dan bau rumah menyambut mereka: nasi yang masih hangat, sabun cuci, dan sedikit minyak kayu putih dari kamar Ibu. Mikayla melepas alas kaki pelan-pelan, lalu berdiri bingung di ruang tengah seperti tamu di rumah sendiri."},
{who:"Chevyta",text:"Duduk dulu. Ibu ambilkan air, terus kita putuskan urutannya: makan, bersih-bersih, baca arahan sebentar, lalu tidur. Tidak usah semua dipikir sekaligus."},
{who:"Mikayla",text:"Tasku taruh mana, Bu? Biasanya aku langsung keluarin selendang biar nggak kusut."},
{who:"Chevyta",text:"Malam ini Ibu yang keluarkan. Selendangmu tidak akan marah kalau diurus Ibu sekali ini."},
{who:"narasi",text:"Chevyta membuka tas dengan hati-hati. Selendang yang dilipat Salsa ternyata rapi, di bawahnya ada jepit rambut dan buku catatan Mikayla. Melihat buku itu membuat dada Mikayla sesak; halaman terakhirnya masih berisi koreksi latihan yang belum sempat ia perbaiki."},
{who:"Mikayla",text:"Bukunya jangan dibuka dulu ya, Bu. Aku belum mau lihat catatan latihan."},
{who:"Chevyta",text:"Tidak Ibu buka. Ibu taruh di meja belajarmu. Kamu yang putuskan kapan mau lihat lagi."},
{who:"narasi",text:"Hal-hal kecil mulai punya aturan baru: tas dibawakan, buku tidak dibuka, duduk sebelum disuruh dua kali. Mikayla tidak menyukai semuanya, tetapi ia menghargai Ibu yang bertanya dan tidak mengambil alih seluruh hidupnya."},
{who:"narasi",text:"Kertas batas kegiatan dari klinik diletakkan di meja. Karena Mikayla sendiri yang bertanya tadi, kertas itu terasa sedikit lebih seperti peta daripada vonis.",jika:"x07_tanya_batas"},
{who:"Chevyta",text:"Sekolah besok kita lihat keadaanmu dan ikuti arahan. Ibu juga akan kabari gurumu supaya kamu tidak perlu menjelaskan ke semua orang sendiri."},
{who:"Mikayla",text:"Jangan bilang yang heboh-heboh ya, Bu. Bilang saja aku lagi pemulihan dan ada batas kegiatan. Aku nggak mau ditanya satu kelas."},
{who:"Chevyta",text:"Ibu sampaikan seperlunya ke guru. Ceritamu tetap punyamu."},
{choice:{prompt:"Di rumah, Mikayla bingung harus melakukan apa dengan malam tanpa latihan.",options:[
{text:"Meminta Ibu membacakan urutan malam ini satu per satu",arah:"sehat",effects:{stres:-3,fokus:2,ibu:3},flag:"x07_urutan_malam",response:[{who:"Mikayla",text:"Bu, sebutin satu-satu ya. Kalau dipikir semua, kepalaku ramai."},{who:"Chevyta",text:"Satu: minum. Dua: makan. Tiga: bersih-bersih. Empat: pesan teman kalau kamu mau. Lima: tidur. Sudah, tidak ada nomor enam."},{who:"narasi",text:"Daftar pendek itu membuat malam terasa bisa dilewati. Mikayla tidak harus menyelesaikan pemulihannya malam ini; ia hanya harus melewati lima hal sederhana."}]},
{text:"Membuka buku catatan dan menandai gerakan yang tertinggal",arah:"paksa",effects:{stres:4,mental:-3,fokus:-2},response:[{who:"narasi",text:"Baru dua halaman, Mikayla sudah menghitung koreksi yang belum beres dan membayangkan teman-temannya memperbaikinya tanpa dia. Buku yang biasanya menolong kini terasa seperti daftar utang."},{who:"Chevyta",text:"Tutup dulu, Kayla. Buku itu tidak akan lari. Malam ini badanmu yang kita dengarkan."},{who:"Mikayla",text:"Iya. Ternyata lihat itu bikin aku makin capek."}]},
{text:"Menolak dibantu dan ingin membereskan semuanya sendiri",arah:"konflik",effects:{ibu:-2,stamina:-3,stres:2},response:[{who:"Mikayla",text:"Aku bisa beresin sendiri. Aku bukan bayi, Bu."},{who:"Chevyta",text:"Ibu tahu kamu bukan bayi. Ibu membantu karena kamu cedera, bukan karena Ibu lupa umurmu. Pilih satu hal yang mau kamu urus sendiri, sisanya biar Ibu."},{who:"narasi",text:"Mikayla memilih meletakkan botol minumnya sendiri. Kemenangan itu kecil dan agak lucu, tetapi Ibu menghormatinya tanpa komentar."}]}
]}},
{who:"narasi",text:"Dari dapur terdengar bunyi piring dan air yang dituang. Mikayla duduk mendengarkan rumahnya bekerja. Untuk pertama kalinya sejak musik berhenti, ia tidak harus mengambil keputusan besar. Ia hanya menunggu makan malam."}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Makan malam itu sederhana: nasi hangat, sayur bening, telur, tempe, dan sambal yang ditaruh jauh-jauh karena Ibu tahu Mikayla suka mengambil terlalu banyak lalu kepedasan sendiri. Ada juga teh hangat dan potongan pepaya di piring kecil."},
{who:"Mikayla",text:"Bu, ini makan orang sakit ya? Sayurnya bening banget, kayak lagi mikir."},
{who:"Chevyta",text:"Ini makan orang yang ibunya capek tapi tetap masak. Kalau sayurnya sedang mikir, temani. Kamu juga lagi banyak mikir."},
{who:"narasi",text:"Mikayla tersenyum kecil dan mengambil suapan pertama. Perutnya yang tadi berbunyi akhirnya tenang. Makanan hangat tidak memperbaiki cedera dalam sekejap, tetapi membuat badannya terasa diurus, bukan hanya dilarang ini-itu."},
{who:"Chevyta",text:"Makan pelan-pelan. Tidak ada yang akan mengambil tempe terakhirmu. Ibu sudah pisahkan bagian Ibu supaya kita tidak perlu diplomasi meja makan."},
{who:"Mikayla",text:"Ibu tahu saja aku lagi nggak kuat rebutan tempe."},
{who:"Chevyta",text:"Ibu tahu banyak hal. Cuma kemarin-kemarin Ibu kurang peka soal capekmu. Itu yang Ibu sesali."},
{who:"narasi",text:"Sendok Chevyta berhenti sebentar. Ia menatap jadwal lama yang masih menempel di kulkas, penuh kotak latihan, sekolah, dan tampil. Dulu jadwal itu terlihat membanggakan. Malam ini kotak-kotaknya terasa terlalu rapat, hampir tidak menyisakan ruang bernapas."},
{who:"Chevyta",text:"Lihat jadwal itu. Ibu bangga kamu mampu, lalu Ibu ikut senang setiap ada tambahan. Ibu kurang bertanya apa yang harus dikurangi kalau ada yang ditambah."},
{who:"Mikayla",text:"Aku juga senang tiap ditambah, Bu. Aku merasa dipercaya. Kalau Ibu larang, aku pasti ngambek."},
{who:"Chevyta",text:"Mungkin. Tapi tugas Ibu bukan selalu membuatmu senang malam itu juga. Nanti kalau kamu sudah pulih, jadwal kita buat ulang. Ada latihan, ada sekolah, ada main, ada diam. Diamnya ditulis juga supaya tidak dicuri."},
{who:"narasi",text:"Mikayla membayangkan kotak bertuliskan diam di antara kotak latihan. Kedengarannya lucu, tetapi juga masuk akal. Selama ini istirahat hanya sisa waktu, dan sisa selalu paling mudah diambil untuk hal lain."},
{choice:{prompt:"Makan malam membuka percakapan tentang jadwal yang terlalu rapat.",options:[
{text:"Setuju istirahat nanti ditulis sebagai jadwal sungguhan",arah:"sehat",effects:{ibu:4,mental:3,kenyang:5},flag:"x07_diam_dijadwalkan",response:[{who:"Mikayla",text:"Nanti kotaknya jangan cuma istirahat, Bu. Tulis tidur, makan, main, sama nggak ngapa-ngapain. Biar jelas."},{who:"Chevyta",text:"Siap. Kotak nggak ngapa-ngapain akan Ibu beri warna paling bagus."},{who:"narasi",text:"Mereka tertawa pelan di atas sayur bening. Masalahnya belum selesai, tetapi mereka sudah punya satu gagasan untuk masa sesudah pemulihan, dan masa depan itu terasa sedikit lebih ramah."}]},
{text:"Bilang jadwal penuh itu bukti ia penari penting",arah:"paksa",effects:{motivasi:2,mental:-2,ibu:-1},response:[{who:"Mikayla",text:"Tapi kalau jadwalku kosong, berarti aku nggak penting dong, Bu."},{who:"Chevyta",text:"Penting itu bukan diukur dari seberapa capek kamu. Kamu penting bahkan waktu sedang tidur dan tidak tampil di mana pun."},{who:"narasi",text:"Mikayla mengunyah pelan. Kalimat Ibu sederhana, tetapi bertabrakan dengan cara ia menilai dirinya selama ini."}]},
{text:"Mengalihkan pembicaraan ke pepaya dan menolak membahas jadwal",arah:"abaikan",effects:{kenyang:4,mood:1,fokus:-2},response:[{who:"Mikayla",text:"Pepayanya manis. Bahas jadwalnya besok saja ya, Bu. Kepalaku sudah mau tutup."},{who:"Chevyta",text:"Boleh. Malam ini kita makan saja. Jadwalnya tidak akan kabur dari kulkas."},{who:"narasi",text:"Ibu benar-benar berhenti membahasnya. Mikayla menghargai itu lebih daripada yang ia ucapkan."}]}
]}},
{who:"narasi",text:"Piring Mikayla akhirnya kosong, bukan karena dipaksa, melainkan karena ia memang lapar. Ia minum teh hangat sampai habis. Di dapur kecil itu, pemulihan mulai bukan dengan gerakan hebat, melainkan dengan makan malam yang selesai dan ibu yang tidak buru-buru membereskan meja."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"tengah",expr:"netral"}],lines:[
{who:"narasi",text:"Sesudah bersih-bersih dan berganti pakaian rumah, Mikayla duduk di tempat tidur dengan ponsel Ibu di pangkuan. Ada beberapa pesan dari Rani dan Salsa. Ia menatap nama mereka lama sebelum membuka, takut isinya cerita latihan yang berjalan tanpanya."},
{who:"narasi",text:"Pesan pertama dari Rani hanya bertanya apakah Mikayla sudah sampai rumah dan sudah makan. Pesan kedua dari Salsa berisi foto jepit rambut Rani yang akhirnya ketemu di bawah tas, dengan keterangan bahwa sanggar tetap kacau seperti biasa dan tidak menjadi lebih rapi hanya karena Mikayla pulang duluan."},
{who:"Mikayla",text:"Mereka nggak nanya kapan aku balik. Bagus juga. Aku sendiri belum tahu."},
{who:"narasi",text:"Ada pesan dari Kak Lia untuk Ibu yang boleh Mikayla baca: istirahat dulu, tidak usah memikirkan formasi, kabari kalau sudah kontrol. Tidak ada ancaman kehilangan tempat. Tidak ada kalimat yang membuat cedera terdengar seperti kesalahan moral."},
{who:"narasi",text:"Mikayla membaca pesan teman-temannya dua kali. Ia ingin membalas dengan candaan supaya terlihat biasa saja, tetapi tangannya berhenti di atas layar. Malam ini ia tidak merasa biasa saja, dan berpura-pura lewat pesan pun melelahkan."},
{who:"Rani",text:"Kayla, kalau belum mau balas juga nggak apa-apa. Kami cuma mau kamu tahu kami mikirin kamu. Besok aku ceritain PR kalau kamu butuh."},
{who:"Salsa",text:"Dan jangan latihan diam-diam. Aku tahu otakmu. Otakmu itu suka bilang sebentar saja padahal badannya sudah bilang jangan."},
{who:"narasi",text:"Mikayla tertawa kaget. Salsa memang mengenalnya terlalu baik. Tawa itu berubah menjadi mata berkaca-kaca, karena dikenal dan tetap disayangi ternyata rasanya lebih mengharukan daripada dipuji karena hafal gerakan."},
{who:"Mikayla",text:"Salsa sok tahu. Tapi benar sih."},
{who:"narasi",text:"Di luar kamar, Ibu melipat pakaian sambil bersenandung sangat pelan. Mikayla tahu Ibu sengaja tidak masuk, memberi ruang, tetapi tetap cukup dekat kalau dipanggil. Rumah itu sedang belajar jarak yang tepat."},
{choice:{prompt:"Pesan Rani dan Salsa menunggu balasan.",options:[
{text:"Membalas jujur bahwa ia sedih tetapi sudah makan dan akan istirahat",arah:"sehat",effects:{kelompok:5,mental:4,mood:3},flag:"x07_balas_jujur",response:[{who:"Mikayla",text:"Aku sudah di rumah, sudah makan. Aku sedih dan masih takut ketinggalan, tapi malam ini aku istirahat beneran. Makasih ya sudah nanya."},{who:"narasi",text:"Balasan Rani datang cepat: bagus, kami jaga tempatmu, kamu jaga badanmu. Salsa menambahkan gambar tempe, entah dari mana, dengan keterangan pahlawan pemulihan."},{who:"narasi",text:"Mikayla tersenyum sampai pipinya pegal. Ia meletakkan ponsel sebelum percakapan berubah menjadi begadang."}]},
{text:"Membalas dengan candaan dan menyembunyikan sedihnya",arah:"abaikan",effects:{kelompok:2,mental:-2,mood:-1},response:[{who:"Mikayla",text:"Aman, legenda cuma lagi cuti. Jangan kangen berat ya."},{who:"narasi",text:"Teman-temannya membalas dengan tawa. Mikayla ikut mengirim tanda tertawa, lalu menatap langit-langit. Candaan itu berhasil membuat semua orang nyaman, kecuali dirinya."},{who:"Mikayla",text:"Padahal aku yang kangen berat."}]},
{text:"Tidak membalas sama sekali karena kesal mereka bisa latihan",arah:"konflik",effects:{kelompok:-3,mental:-3,stres:2},response:[{who:"narasi",text:"Mikayla membalik ponsel menghadap kasur. Ia tahu teman-temannya tidak salah, tetapi iri tidak selalu menunggu alasan yang adil untuk datang."},{who:"Mikayla",text:"Besok saja. Malam ini aku lagi nggak bisa jadi teman yang baik."},{who:"narasi",text:"Keputusan menunda balasan itu setidaknya lebih jujur daripada mengirim kata-kata tajam yang besok akan ia sesali."}]}
]}},
{who:"narasi",text:"Ponsel dikembalikan kepada Ibu sebelum tidur. Itu aturan rumah yang biasanya Mikayla protes, tetapi malam ini ia lega tidak bisa menggulir foto latihan sampai matanya perih. Kadang batas yang menyebalkan memang menjaga."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sebelum tidur, mereka duduk sebentar di ruang tengah dengan kertas arahan dan kalender kecil. Bukan untuk menyusun seluruh pemulihan malam itu juga, hanya untuk memastikan besok tidak dimulai dengan kebingungan dan pertanyaan yang sama berulang-ulang."},
{who:"Chevyta",text:"Kita tulis yang dekat saja. Jadwal kontrol, kabar ke guru, barang sekolah yang perlu disiapkan, dan kegiatan tenang kalau kamu bosan. Yang jauh-jauh belum usah."},
{who:"Mikayla",text:"Kegiatan tenang itu apa? Baca buku, gambar, dengar musik tanpa ikut gerak? Yang terakhir susah, Bu."},
{who:"Chevyta",text:"Kalau musik sanggar membuatmu ingin berdiri, kita dengar musik lain dulu. Atau kamu gambar selendang saja. Selendang di kertas tidak akan menyuruhmu latihan."},
{who:"narasi",text:"Mikayla mengambil pensil dan menulis dengan huruf besar: kontrol, guru, buku, gambar, camilan. Ia menambahkan tidur siang lalu melingkari kata camilan dua kali, membuat Ibu menggeleng sambil tersenyum."},
{who:"Mikayla",text:"PR besok bagaimana? Aku belum lihat tas sekolah. Kalau aku nggak kerjakan, nanti aku kepikiran."},
{who:"Chevyta",text:"Kita cek sebentar. Kalau ada yang penting dan kamu masih sanggup duduk nyaman, kerjakan sedikit. Kalau tidak, Ibu kabari guru. Nilai satu PR tidak lebih penting dari tidurmu malam ini."},
{who:"narasi",text:"Ternyata PR-nya hanya membaca beberapa halaman dan menjawab pertanyaan pendek. Mikayla lega. Sekolah tidak ikut menjadi gunung malam itu; sekolah hanya buku yang bisa dibuka besok pagi dengan kepala lebih jernih."},
{who:"narasi",text:"Kotak diam yang mereka bicarakan di dapur kini benar-benar ditulis di kalender kecil. Mikayla menatapnya dan merasa aneh melihat istirahat mendapat tempat resmi.",jika:"x07_diam_dijadwalkan"},
{who:"Chevyta",text:"Kamu mau kertas ini ditempel di kulkas atau di kamarmu? Ibu tidak mau semua orang yang datang membaca urusanmu."},
{who:"Mikayla",text:"Di kamarku saja. Kulkas itu tempat jadwal lama. Aku belum mau lihat mereka berantem."},
{minigame:"jadwal",title:"Menyusun Malam yang Tenang",difficulty:1},
{choice:{prompt:"Kalender kecil itu masih menyisakan banyak ruang kosong yang menakutkan.",options:[
{text:"Mengisi ruang dekat saja dan membiarkan sisanya menunggu kontrol",arah:"sehat",effects:{stres:-4,fokus:3,mental:3},flag:"x07_kalender_dekat",response:[{who:"Mikayla",text:"Yang kosong biar kosong dulu ya, Bu. Kalau aku isi pakai takutku, nanti penuhnya nggak enak."},{who:"Chevyta",text:"Pintar. Kalender itu alat bantu, bukan ramalan."},{who:"narasi",text:"Mereka menutup kalender. Ruang kosong itu tetap ada, tetapi malam ini ruang kosong berarti belum tahu, bukan pasti buruk."}]},
{text:"Menghitung mundur hari sampai ia berharap bisa latihan lagi",arah:"paksa",effects:{stres:4,motivasi:1,mental:-2},response:[{who:"narasi",text:"Mikayla menandai hari-hari dengan pensil tipis, seolah pemulihan bisa dipercepat kalau tanggalnya dilingkari cukup keras."},{who:"Chevyta",text:"Jangan jadikan setiap pagi ujian lulus atau gagal, Kayla. Badanmu pulihnya bertahap."},{who:"Mikayla",text:"Aku tahu. Cuma aku butuh sesuatu buat ditunggu."}]},
{text:"Menolak melihat kalender lagi dan masuk kamar",arah:"abaikan",effects:{stres:1,mental:-1,tidur:2},response:[{who:"Mikayla",text:"Sudah, Bu. Aku nggak mau lihat tanggal lagi malam ini."},{who:"Chevyta",text:"Oke. Ibu simpan. Besok kita lihat seperlunya saja."},{who:"narasi",text:"Kadang berhenti membicarakan masalah juga bagian dari mengurusnya, asal besok tidak pura-pura masalah itu hilang."}]}
]}},
{who:"narasi",text:"Lampu ruang tengah dimatikan satu. Rumah mulai masuk ke bunyi malam: kulkas berdengung, kendaraan jauh, dan langkah Ibu yang memeriksa kunci pintu. Mikayla berjalan ke kamar dengan tempo yang ia pilih sendiri, pelan dan tanpa minta maaf karena pelan."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"sedih"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di kamar, selendang Mikayla terlipat di kursi. Biasanya benda itu seperti janji untuk latihan berikutnya. Malam ini selendang itu diam, dan Mikayla tidak tahu apakah ia ingin menyentuhnya atau menyembunyikannya di lemari supaya tidak terus diingatkan."},
{who:"Mikayla",text:"Bu, kalau aku lihat selendang, aku sedih. Tapi kalau Ibu simpan jauh-jauh, aku juga sedih. Aku ini maunya apa sih?"},
{who:"Chevyta",text:"Kamu maunya sehat dan bisa nari lagi. Karena dua-duanya belum bisa malam ini, perasaanmu jadi tarik-tarikan. Itu wajar."},
{who:"narasi",text:"Ibu duduk di tepi tempat tidur, tidak terlalu dekat sampai Mikayla merasa diawasi. Ia membetulkan bantal dan selimut dengan gerakan yang sudah ribuan kali ia lakukan sejak Mikayla kecil."},
{who:"Mikayla",text:"Aku takut bangun besok terus ingat semuanya lagi. Kayak hari ini diulang dari awal."},
{who:"Chevyta",text:"Besok mungkin memang berat. Pagi pertama tanpa latihan bisa terasa aneh. Tapi besok juga ada sarapan, ada Ibu, ada pesan temanmu. Kita lewati paginya dulu, tidak usah lewati sebulan sekaligus."},
{who:"narasi",text:"Mikayla mengangguk. Ia teringat balasan jujurnya kepada Rani dan Salsa, dan untuk sesaat ia tidak merasa sendirian menghadapi pagi itu.",jika:"x07_balas_jujur"},
{who:"narasi",text:"Ia teringat pesan teman-temannya yang belum benar-benar ia jawab dengan jujur. Besok, pikirnya, mungkin ia bisa mencoba lagi.",tanpa:"x07_balas_jujur"},
{who:"Mikayla",text:"Ibu jangan bilang ke orang-orang aku cedera karena terlalu hebat ya. Aku nggak suka kedengarannya kayak bangga."},
{who:"Chevyta",text:"Tidak. Cedera bukan piagam. Kamu anak yang latihannya kebanyakan dan sekarang sedang pulih. Itu saja, dan itu cukup untuk diurus serius."},
{who:"narasi",text:"Kalimat itu membuat Mikayla bernapas lebih panjang. Ia tidak harus menjadi kisah inspiratif malam ini. Ia boleh menjadi anak yang kecewa, lapar sudah kenyang, dan mengantuk karena hari yang panjang."},
{choice:{prompt:"Selendang di kursi masih menarik perhatian Mikayla sebelum tidur.",options:[
{text:"Membiarkannya di kursi dan mengucapkan selamat malam",arah:"sehat",effects:{mental:4,mood:2,tidur:3},flag:"x07_selendang_diam",response:[{who:"Mikayla",text:"Kamu diam dulu ya. Aku juga diam dulu. Nanti kita ketemu lagi kalau sudah boleh."},{who:"Chevyta",text:"Itu perjanjian yang bagus."},{who:"narasi",text:"Mikayla berbaring dan menarik selimut. Selendang itu tetap terlihat dalam cahaya redup, bukan sebagai tuntutan, melainkan sebagai benda kesayangan yang ikut beristirahat."}]},
{text:"Meminta Ibu menyimpannya di lemari untuk malam ini",arah:"sehat",effects:{stres:-2,tidur:2,ibu:2},response:[{who:"Mikayla",text:"Simpan dulu ya, Bu. Bukan selamanya. Malam ini aku belum kuat lihat."},{who:"Chevyta",text:"Ibu simpan rapi. Besok kalau kamu mau lihat, tinggal bilang."},{who:"narasi",text:"Lemari ditutup pelan. Kamar terasa lebih kosong, tetapi juga lebih mungkin untuk tidur."}]},
{text:"Berjanji dalam hati akan mencoba gerakan besok pagi",arah:"paksa",effects:{stres:3,mental:-2,tidur:-2},flag:"x07_niat_coba_besok",response:[{who:"narasi",text:"Mikayla menatap selendang itu dan menyusun rencana kecil yang ia tahu tidak boleh. Rencana itu membuatnya merasa berkuasa selama semenit, lalu bersalah sesudahnya."},{who:"Mikayla",text:"Cuma lihat masih bisa atau nggak. Itu saja."},{who:"narasi",text:"Ia belum tahu pagi akan menguji niat itu. Malam ini, lelah akhirnya lebih keras daripada keras kepalanya."}]}
]}},
{who:"narasi",text:"Chevyta mematikan lampu utama dan menyisakan cahaya kecil dari luar kamar. Ia tidak berkata semuanya akan baik-baik saja seolah ia tahu tanggalnya. Ia hanya berkata Ibu di kamar sebelah, panggil kalau butuh, dan janji sederhana itu lebih bisa dipercaya."}
]},
{bg:"kota-malam",chars:[{id:"mikayla-sd",pos:"tengah",expr:"lelah"}],lines:[
{who:"narasi",text:"Malam berjalan di luar jendela. Ada suara motor jauh, anjing tetangga yang menggonggong sekali lalu bosan, dan hujan sangat tipis yang hanya membasahi atap tanpa benar-benar turun. Mikayla mendengarkan semuanya dari tempat tidur."},
{who:"narasi",text:"Ia sempat terbangun sekali dan lupa, selama beberapa detik, apa yang terjadi sore tadi. Lalu ingatan itu kembali: musik berhenti, wajah cemas Ibu, ruang periksa yang terang, sayur bening, pesan Salsa. Dadanya sesak sebentar."},
{who:"Mikayla",text:"Oh iya. Aku lagi istirahat."},
{who:"narasi",text:"Ia mengucapkannya sangat pelan, seperti mencoba kalimat baru di mulut. Istirahat. Bukan berhenti jadi penari. Bukan dibuang dari kelompok. Bukan hukuman karena kurang kuat. Istirahat, kata yang selama ini ia anggap musuh, malam ini terdengar seperti pekerjaan yang juga harus dilakukan dengan benar."},
{who:"narasi",text:"Di kamar sebelah, Ibu mungkin juga belum tidur nyenyak. Mikayla membayangkan Ibu menatap jadwal lama di kulkas dan menyalahkan diri sendiri lagi. Ia ingin bangun dan bilang mereka sudah sepakat tidak saling menyalahkan, tetapi badannya terlalu lelah."},
{who:"narasi",text:"Kesepakatan di perjalanan tadi menenangkannya: malam ini mereka satu tim, bukan dua orang yang mencari siapa paling salah.",jika:"x07_tanpa_saling_salah"},
{who:"narasi",text:"Besok akan ada pagi pertama tanpa jadwal latihan, dan Mikayla belum tahu bagaimana rasanya. Ia mungkin marah, mungkin bosan, mungkin menangis sebelum sarapan. Semua kemungkinan itu menunggu di luar malam ini, tidak perlu dihadapi sekarang."},
{who:"narasi",text:"Yang ada sekarang hanya selimut, perut yang sudah diisi, kertas arahan di meja, dan tubuh yang akhirnya tidak disuruh membuktikan apa pun. Mikayla memejamkan mata. Untuk pertama kalinya sejak sore, ia membiarkan hari itu selesai tanpa mencoba memenangkannya."},
{who:"Mikayla",text:"Besok pelan-pelan saja."},
{who:"narasi",text:"Dan kota tetap bergerak di luar sana, tetapi di kamar kecil itu seorang penari kelas lima tidur. Bukan karena ia sudah ikhlas sepenuhnya, melainkan karena pulih memang dimulai sebelum hati selesai berdebat."}
]}
]},
{id:"x08",insertAfter:6,fase:"Kelas 5 SD",title:"Pelan Juga Sampai",subtitle:"Kelas 5 SD — pemulihan bertahap, sekolah, dan kembali tanpa mencuri start",scenes:[
{bg:"klinik",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Beberapa waktu sesudah Mikayla diizinkan kembali secara bertahap, kata bertahap ternyata masih harus diperjuangkan setiap hari. Di kepalanya, bertahap sering terdengar seperti lambat yang diberi nama sopan. Di ruang pemulihan, bertahap berarti ada urutan, ada pengawasan, dan ada alasan untuk setiap langkah."},
{who:"narasi",text:"Pagi itu ia datang untuk kontrol dan sesi pemulihan yang diarahkan tenaga kesehatan. Tasnya tidak berisi kostum. Isinya buku catatan, botol minum, handuk kecil, dan camilan yang Ibu masukkan tanpa ditanya, karena Ibu sudah hafal wajah anak lapar yang mengaku tidak lapar."},
{who:"Tenaga kesehatan",text:"Ceritakan minggu ini dulu ya, Mikayla. Bukan cuma yang bagus. Hari apa terasa enak, hari apa terasa tidak enak, dan apa yang kamu lakukan waktu itu."},
{who:"Mikayla",text:"Ada hari aku merasa bisa banyak. Terus aku kesal karena tetap harus berhenti sesuai porsi. Ada juga hari aku capek padahal nggak ngapa-ngapain berat."},
{who:"Tenaga kesehatan",text:"Itu informasi penting. Pulih memang tidak selalu lurus. Kita pakai catatanmu supaya keputusan hari ini tidak berdasarkan semangat sesaat."},
{who:"narasi",text:"Chevyta duduk tidak jauh, membiarkan Mikayla menjawab sendiri. Dulu Ibu mungkin akan menambahkan sepuluh detail sebelum anaknya selesai bicara. Sekarang Ibu belajar bahwa mendampingi tidak sama dengan mengambil alih mikrofon."},
{who:"Chevyta",text:"Di rumah dia sudah lebih jujur, tapi kadang masih menawar. Saya juga kadang terlalu cemas. Kami berdua masih belajar."},
{who:"Tenaga kesehatan",text:"Bagus kalau dua-duanya tahu. Hari ini kita lakukan latihan pemulihan umum sesuai kemampuanmu dan saya awasi. Kalau ada keluhan, kita berhenti dan nilai lagi. Tidak ada hadiah untuk memaksa."},
{who:"narasi",text:"Mikayla mengangguk. Ia merindukan musik sanggar, tetapi ruangan tenang ini punya iramanya sendiri: napas, instruksi jelas, jeda, lalu pengulangan seperlunya. Tidak ada cermin besar untuk menilai apakah ia terlihat seperti penari mahir."},
{who:"Mikayla",text:"Rasanya aneh latihan tanpa selendang. Kayak aku lagi jadi orang lain."},
{who:"Tenaga kesehatan",text:"Kamu tetap Mikayla. Selendang itu alat menarimu, bukan syarat supaya kamu berharga."},
{minigame:"pemulihan",title:"Ikuti Tempo Pemulihan",difficulty:1},
{choice:{prompt:"Sesi pemulihan berjalan baik dan Mikayla merasa ingin menambah sendiri.",options:[
{text:"Berhenti sesuai arahan dan mencatat rasanya",arah:"sehat",effects:{fisik:4,mental:4,fokus:3},flag:"x08_sesuai_porsi",response:[{who:"Mikayla",text:"Aku pengin nambah, tapi aku berhenti saja. Hari ini rasanya enak, aku nggak mau merusaknya."},{who:"Tenaga kesehatan",text:"Itu keputusan yang matang. Kita catat, lalu lihat perkembangannya di kontrol berikutnya."},{who:"narasi",text:"Mikayla menulis di bukunya: berhenti waktu masih enak. Kalimat itu dulu akan terdengar seperti menyerah. Sekarang ia membacanya sebagai strategi."}]},
{text:"Menawar tambahan karena merasa sudah jauh lebih baik",arah:"paksa",effects:{stres:2,mental:-1,motivasi:2},response:[{who:"Mikayla",text:"Sedikit lagi boleh? Aku beneran merasa lebih baik hari ini."},{who:"Tenaga kesehatan",text:"Merasa lebih baik itu kabar bagus, tapi programnya tidak diubah di tengah sesi karena semangat. Kita jaga supaya besok juga terasa baik."},{who:"narasi",text:"Mikayla cemberut sebentar. Ia mulai hafal pola orang dewasa di sekitarnya: mereka semua menolak dicuri start, dan mereka semua menyebalkan karena benar."}]},
{text:"Mengeluh pemulihan terlalu membosankan",arah:"konflik",effects:{mood:-2,mental:-1,ibu:1},response:[{who:"Mikayla",text:"Ini bosan banget. Nggak ada musik, nggak ada teman, geraknya gitu-gitu saja."},{who:"Chevyta",text:"Bosan boleh. Ibu juga bosan menunggu kadang-kadang. Tapi kita tetap selesaikan yang aman hari ini."},{who:"narasi",text:"Tidak ada yang memarahinya karena bosan. Anehnya, diakui bosan membuat sisa sesi lebih mudah dilewati."}]}
]}},
{who:"narasi",text:"Sebelum pulang, arahan berikutnya ditulis jelas dan jadwal kontrol dipastikan lagi. Mikayla tidak pulang membawa janji tanggal pasti untuk tampil. Ia pulang membawa sesuatu yang lebih berguna: gambaran langkah berikutnya dan batas yang tidak perlu ia tebak."}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di rumah, pemulihan punya wajah yang sangat biasa. Sarapan sebelum sekolah, botol minum yang harus diisi, tas yang tidak boleh diisi semua buku sekaligus, dan Ibu yang bertanya kabar badan Mikayla dengan cara yang kini lebih tenang."},
{who:"Chevyta",text:"Skala hari ini bagaimana? Bukan angka ujian ya. Cuma enak, biasa, atau perlu pelan."},
{who:"Mikayla",text:"Biasa cenderung enak. Tapi aku ngantuk. Semalam aku baca buku kelamaan."},
{who:"Chevyta",text:"Terima kasih sudah jujur soal ngantuknya. Berarti malam ini lampu mati lebih awal. Buku petualangannya tidak akan kabur."},
{who:"narasi",text:"Di meja ada bubur ayam, telur rebus, kerupuk, dan teh hangat. Mikayla mengatur kerupuknya seperti pagar kecil di pinggir mangkuk. Ia masih anak-anak, bahkan ketika hidupnya sedang mengajarkan pelajaran orang dewasa tentang batas."},
{who:"Mikayla",text:"Bu, dulu aku sering sarapan buru-buru banget. Kadang cuma roti sambil jalan. Ternyata duduk makan itu enak juga."},
{who:"Chevyta",text:"Ibu juga baru sadar. Dulu pagi kita seperti lomba. Sekarang kita bangun sedikit lebih awal dan tidak semua hal harus dikejar."},
{who:"narasi",text:"Jadwal baru di kulkas belum penuh. Ada sekolah, kontrol, latihan bertahap sesuai izin, waktu PR, dan kotak kosong yang sengaja dibiarkan kosong. Kotak kosong itu dulu membuat Mikayla gelisah. Kini kadang kotak itu berisi tidur siang atau menggambar tanpa target."},
{who:"narasi",text:"Kotak diam yang pertama kali mereka tulis pada malam cedera kini sudah punya warna sendiri. Mikayla kadang masih ingin mencurinya, tetapi ia tahu kotak itu bukan musuh.",jika:"x07_diam_dijadwalkan"},
{who:"Mikayla",text:"Kalau nanti aku sudah latihan penuh lagi, kotak kosongnya jangan dihapus ya, Bu. Aku takut kita lupa."},
{who:"Chevyta",text:"Tidak dihapus. Kalau ada kegiatan baru, kita tanya dulu apa yang digeser. Bukan kotak kosongnya yang selalu kalah."},
{choice:{prompt:"Sarapan hampir selesai dan tas sekolah harus disiapkan.",options:[
{text:"Memeriksa jadwal pelajaran dan membawa buku seperlunya",arah:"sehat",effects:{fisik:3,fokus:4,stamina:2},flag:"x08_tas_ringan",response:[{who:"narasi",text:"Mikayla mengeluarkan dua buku yang tidak dipakai hari itu dan meletakkannya di meja. Tasnya terasa jauh lebih masuk akal."},{who:"Mikayla",text:"Ternyata aku selama ini bawa perpustakaan keliling."},{who:"Chevyta",text:"Perpustakaannya istirahat di rumah hari ini."}]},
{text:"Membawa semua buku karena takut ada yang ketinggalan",arah:"paksa",effects:{fisik:-2,stamina:-3,stres:2},response:[{who:"Chevyta",text:"Kayla, itu tas atau koper? Kita cek jadwalnya bareng. Takut ketinggalan tidak harus dibayar dengan tas berat."},{who:"Mikayla",text:"Iya sih. Tapi kalau gurunya tiba-tiba minta buku yang lain gimana?"},{who:"narasi",text:"Mereka memeriksa jadwal sekali lagi. Buku yang tidak perlu tetap di rumah, dan kecemasan Mikayla harus belajar hidup tanpa membawa semuanya."}]},
{text:"Membiarkan Ibu menyiapkan tas sambil bermain ponsel",arah:"abaikan",effects:{ibu:-2,fokus:-3},response:[{who:"Chevyta",text:"Ibu membantu, bukan jadi asisten tetap. Kamu sebutkan pelajarannya, Ibu ambilkan yang tinggi."},{who:"Mikayla",text:"Iya, Bu. Aku tadi keasyikan."},{who:"narasi",text:"Tas itu akhirnya disiapkan berdua. Pemulihan tidak berarti Mikayla kehilangan semua tanggung jawab kecilnya."}]}
]}},
{who:"narasi",text:"Sebelum berangkat, Mikayla menghabiskan tehnya dan memeriksa botol minum. Pagi yang tidak buru-buru itu terasa seperti latihan lain yang tidak ada di sanggar: berangkat sekolah tanpa meninggalkan badan dan pikirannya di belakang."}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"guru",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di sekolah, Mikayla bukan hanya penari yang sedang pulih. Ia juga anak kelas lima yang harus menghadapi pecahan, peta, dan pertanyaan mengapa penghapus selalu hilang tepat sebelum ulangan. Anehnya, hal-hal biasa itu menolong. Dunia tidak berputar hanya di sekitar cederanya."},
{who:"Guru",text:"Mikayla, untuk kegiatan kelas hari ini kamu ikut bagian yang sesuai arahan orang tuamu ya. Kalau perlu duduk atau istirahat, bilang ke Ibu Guru. Tidak usah menunggu sampai tidak enak."},
{who:"Mikayla",text:"Iya, Bu. Terima kasih. Aku bisa ikut diskusi dan nulis. Yang gerak banyak aku lewati dulu."},
{who:"narasi",text:"Beberapa teman menoleh, tetapi tidak ada pengumuman besar. Ibu Guru menyampaikan seperlunya, persis seperti yang Mikayla harapkan. Ia bisa menjadi murid biasa yang kebetulan punya batas kegiatan, bukan bahan tontonan kelas."},
{who:"Rani",text:"Kamu jadi pencatat kelompok kami ya. Tulisanmu paling bisa dibaca. Tulisan Salsa kayak resep rahasia."},
{who:"Mikayla",text:"Salsa nggak di kelas ini, Ran. Kamu tetap saja ngomongin dia."},
{who:"Rani",text:"Persahabatan itu mengingat kekurangan teman di mana pun berada."},
{who:"narasi",text:"Kelompok mereka mengerjakan tugas tentang lingkungan sekitar sekolah. Mikayla mencatat, bertanya, dan sesekali mengingatkan teman yang mulai menggambar naga di pojok kertas bahwa naga belum termasuk makhluk hidup di halaman sekolah."},
{who:"narasi",text:"Ketika kelas menjadi ramai dan kepalanya mulai penuh, Mikayla menyadari lelah tidak selalu datang dari gerakan. Suara, tugas, dan keinginan terlihat normal juga bisa menguras tenaga."},
{who:"Guru",text:"Yang sudah selesai boleh membaca atau merapikan meja. Tidak semua harus cepat, yang penting pekerjaannya benar dan kalian paham."},
{who:"Mikayla",text:"Bu Guru kayak Kak Lia versi papan tulis."},
{choice:{prompt:"Tugas kelompok selesai, tetapi kelas masih ramai dan Mikayla mulai lelah.",options:[
{text:"Minta izin duduk tenang dan membaca sampai jam berikutnya",arah:"sehat",effects:{mental:3,stamina:3,fokus:2},flag:"x08_jeda_kelas",response:[{who:"Mikayla",text:"Bu, aku boleh baca di tempatku saja? Aku agak capek, tapi tugasku sudah selesai."},{who:"Guru",text:"Boleh. Terima kasih sudah bilang sebelum kamu memaksakan diri."},{who:"narasi",text:"Mikayla membuka buku cerita. Suara kelas tetap ada, tetapi ia tidak lagi harus ikut berlari di dalamnya."}]},
{text:"Ikut bercanda keliling kelas supaya terlihat seperti dulu",arah:"paksa",effects:{stamina:-4,stres:2,kelompok:1},response:[{who:"narasi",text:"Awalnya menyenangkan. Lalu lelah datang sekaligus, dan Mikayla kembali ke kursinya dengan kepala berdenyut oleh keramaian."},{who:"Rani",text:"Kamu nggak harus membuktikan kamu masih seru, Kayla. Kami sudah tahu."},{who:"Mikayla",text:"Iya. Aku cuma kangen jadi biasa."}]},
{text:"Kesal kepada teman yang bertanya kapan bisa menari lagi",arah:"konflik",effects:{mental:-3,kelompok:-2,stres:2},response:[{who:"Mikayla",text:"Nggak tahu. Jangan tanya terus, aku bukan kalender."},{who:"narasi",text:"Temannya mundur kaget. Mikayla langsung menyesal, tetapi pertanyaan itu memang sudah ia dengar terlalu sering dari terlalu banyak orang."},{who:"Rani",text:"Nanti minta maaf pelan-pelan saja. Kamu boleh capek ditanya, dia juga nggak tahu."}]}
]}},
{who:"narasi",text:"Bel istirahat berbunyi. Mikayla merapikan bukunya tanpa buru-buru. Ia belajar satu hal lagi hari itu: batas kegiatan bukan hanya soal latihan tari. Sekolah pun perlu dijalani dengan tenaga yang diatur."}
]},
{bg:"kantin",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"penjual",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Kantin sekolah berbau mi, gorengan, dan es teh. Antreannya bergerak seperti tarian yang tidak pernah dilatih: ada yang menyelinap, ada yang lupa uangnya di kelas, ada yang berubah pikiran tepat di depan penjual."},
{who:"Rani",text:"Kamu duduk saja, aku yang antre. Tapi jangan bilang terserah. Terserah itu bukan makanan."},
{who:"Mikayla",text:"Aku mau nasi kucing sama es teh nggak terlalu manis. Terus gorengan satu. Eh, dua kalau masih hangat."},
{who:"Rani",text:"Nah, itu baru keputusan penari mahir."},
{who:"narasi",text:"Mikayla duduk di bangku yang tidak terlalu ramai. Ia memperhatikan teman-temannya berlari, bercanda, dan menukar lauk. Ada iri kecil ketika melihat anak-anak bermain kejar-kejaran di halaman, tetapi iri itu tidak lagi mengambil seluruh siang."},
{who:"Penjual",text:"Ini ya, Nak. Duduk yang enak, makannya pelan-pelan. Ibu kantin lihat kamu akhir-akhir ini sering buru-buru."},
{who:"Mikayla",text:"Sekarang aku lagi belajar nggak buru-buru, Bu. Susah, tapi makanannya jadi lebih terasa."},
{who:"narasi",text:"Rani kembali membawa makanan dan cerita tentang penghapus yang akhirnya ketemu di dalam sepatu seseorang. Mereka makan sambil membahas PR, guru, dan apakah naga di kertas kelompok tadi sebenarnya bisa dianggap penjaga lingkungan."},
{who:"Rani",text:"Sanggar sore ini kamu datang nonton nggak? Kak Lia bilang boleh kalau kamu mau dan badanmu enak. Nggak wajib."},
{who:"Mikayla",text:"Aku pengin. Tapi kadang nonton itu bikin aku kangen sampai kesal. Aku takut pulangnya malah murung."},
{who:"Rani",text:"Kalau murung, kami temani jajan. Kalau nggak mau datang juga nggak apa-apa. Tempatmu nggak kami kasih ke naga."},
{choice:{prompt:"Undangan menonton sanggar membuat Mikayla rindu sekaligus ragu.",options:[
{text:"Datang menonton dengan batas waktu dan pulang sebelum terlalu lelah",arah:"sehat",effects:{kelompok:4,mental:3,kenyang:4},flag:"x08_nonton_berbatas",response:[{who:"Mikayla",text:"Aku datang, tapi nggak sampai selesai banget ya. Aku mau lihat kalian, terus pulang sebelum kepalaku penuh."},{who:"Rani",text:"Setuju. Kamu penonton VIP dengan jadwal pulang."},{who:"narasi",text:"Keputusan itu terasa dewasa tanpa terasa kaku. Mikayla bisa rindu dan tetap menjaga dirinya."}]},
{text:"Tidak datang dan tidak memberi kabar apa pun",arah:"abaikan",effects:{kelompok:-3,mental:-2},response:[{who:"narasi",text:"Mikayla menggeleng tanpa penjelasan. Rani mengangguk, tetapi ada kecewa kecil yang tidak ia sembunyikan dengan baik."},{who:"Mikayla",text:"Nanti saja deh."},{who:"narasi",text:"Di dalam hati Mikayla tahu nanti saja akan lebih mudah kalau ia berani bilang alasannya."}]},
{text:"Datang dan berniat ikut kalau musiknya enak",arah:"paksa",effects:{stres:3,motivasi:2,fisik:-1},flag:"x08_niat_ikut",response:[{who:"Mikayla",text:"Aku datang. Kalau badanku enak, mungkin aku ikut sedikit."},{who:"Rani",text:"Sedikit menurut siapa? Kak Lia atau otak nekatmu?"},{who:"narasi",text:"Mikayla tidak menjawab. Rani menatapnya seperti pengawas yang sudah menyiapkan peluit imajiner."}]}
]}},
{who:"narasi",text:"Es teh mereka habis bersamaan dengan bel masuk. Mikayla membuang bungkus makanannya dan berjalan kembali ke kelas tanpa berlari. Perut kenyang, hati sedikit lebih ringan, dan sore masih harus diputuskan dengan jujur."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Sore di sanggar, Mikayla duduk di pinggir dengan buku catatan dan botol minum. Musik dimulai dan tubuhnya langsung mengenali hitungan, seperti teman lama yang memanggil dari seberang jalan. Ia harus mengingatkan diri bahwa mengenali bukan berarti harus ikut penuh."},
{who:"Kak Lia",text:"Kayla, hari ini kamu pengamat dan pencatat. Kalau nanti ada bagian yang memang masuk porsi bertahapmu, Kakak yang bilang. Bukan musiknya yang memutuskan."},
{who:"Mikayla",text:"Iya, Kak. Musiknya memang suka sok ngatur."},
{who:"Salsa",text:"Akhirnya ada yang bilang. Musik itu dari dulu nyuruh kita muter-muter."},
{who:"narasi",text:"Rani dan Salsa menari di barisan yang biasanya ada Mikayla di dekatnya. Formasinya disesuaikan, dan melihat penyesuaian itu terasa perih. Dunia sanggar bisa berjalan tanpa dia. Tetapi teman-temannya tetap menoleh saat istirahat, dan itu berarti ia tidak dilupakan."},
{who:"narasi",text:"Mikayla mencatat napas, arah pandang, dan peralihan yang masih sering terlambat. Dari pinggir, ia melihat hal-hal yang tidak terlihat saat sibuk menari. Catatannya bertambah rapi, meski hatinya tidak selalu ikut rapi."},
{who:"Mikayla",text:"Aku iri lihat kalian bisa muter segitu gampangnya."},
{who:"Salsa",text:"Gampang dari pinggir. Di dalam sini aku tadi hampir lupa kiri-kanan."},
{who:"Rani",text:"Iri boleh, Kayla. Asal jangan iri terus berdiri ikut tanpa izin. Aku sudah disuruh jadi pengawas oleh diriku sendiri."},
{who:"narasi",text:"Mikayla tertawa. Ia menghargai teman-teman yang tidak buru-buru berkata jangan iri. Perasaan itu tidak hilang karena dilarang; perasaan itu mengecil karena boleh diucapkan."},
{who:"narasi",text:"Batas waktu menonton yang ia buat di kantin membantunya. Ia tahu kapan akan pulang, jadi ia tidak harus menunggu sampai rindu berubah menjadi kesal.",jika:"x08_nonton_berbatas"},
{choice:{prompt:"Bagian favorit Mikayla dimainkan dan kakinya ingin ikut menghitung.",options:[
{text:"Tetap duduk, mencatat, dan menepuk hitungan pelan di pangkuan",arah:"sehat",effects:{mental:4,pelatih:3,fokus:3},flag:"x08_pengamat",response:[{who:"narasi",text:"Mikayla mengikuti musik dengan mata dan catatan. Ia menemukan satu detail napas yang dulu selalu ia lewatkan."},{who:"Kak Lia",text:"Catatanmu bagus. Nanti waktu kamu masuk lagi, ini akan menolong."},{who:"Mikayla",text:"Ternyata pinggir ruangan nggak cuma tempat menunggu ya, Kak."}]},
{text:"Berdiri dan mencoba bagian itu sekali saja",arah:"paksa",effects:{fisik:-4,pelatih:-3,stres:3},flag:"x08_coba_sekali",response:[{who:"narasi",text:"Baru beberapa hitungan, Kak Lia menghentikan musik dengan tenang. Ruangan diam, dan Mikayla merasa wajahnya panas."},{who:"Kak Lia",text:"Duduk lagi, Kayla. Kita sudah sepakat siapa yang memutuskan porsimu."},{who:"Mikayla",text:"Maaf, Kak. Musiknya... aku yang kebawa."},{who:"narasi",text:"Ia duduk. Rasa tidak enak yang muncul tidak besar, tetapi cukup untuk mengingatkannya mengapa aturan itu ada."}]},
{text:"Keluar ruangan tanpa pamit karena tidak tahan",arah:"abaikan",effects:{kelompok:-3,mental:-3},response:[{who:"narasi",text:"Mikayla menyelinap ke teras dan menatap jalan. Musik dari dalam terdengar lebih jauh, tetapi rindunya ikut keluar bersamanya."},{who:"Salsa",text:"Kayla? Kamu di sini. Lain kali pamit ya, kami kira kamu hilang."},{who:"Mikayla",text:"Maaf. Aku cuma butuh udara."}]}
]}},
{who:"narasi",text:"Saat istirahat, Rani duduk di sebelah Mikayla dan membuka ikat rambutnya. Tidak ada yang memintanya menjadi kuat. Mereka hanya berbagi air, cerita sekolah, dan keluhan tentang jepit yang kembali hilang seperti punya kehidupan sendiri."}
]},
{bg:"sanggar-sepi",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Pada jam yang lebih sepi, Mikayla menjalani bagian latihan bertahap yang memang sudah diizinkan. Tidak ada kostum, tidak ada penonton, dan musiknya tidak selalu diputar penuh. Kak Lia mengawasi, Ibu menunggu di dekat pintu tanpa ikut menghitung keras-keras."},
{who:"Kak Lia",text:"Kita mulai dari pemanasan yang sesuai arahan, lalu bagian kecil yang sudah kita sepakati. Kalau badanmu memberi tanda, kita berhenti. Berhenti di tengah bukan drama."},
{who:"Mikayla",text:"Aku deg-degan, Kak. Bukan takut salah. Takut badanku nggak kayak dulu."},
{who:"Kak Lia",text:"Badanmu memang sedang berubah karena kamu tumbuh dan sedang pulih. Tugas kita bukan memaksanya jadi salinan kemarin. Tugas kita mengenalnya lagi."},
{who:"narasi",text:"Gerakan pertama terasa canggung. Mikayla terlalu memperhatikan setiap rasa sampai lupa bernapas dengan wajar. Kak Lia mengingatkannya pelan, dan ia mengendurkan bahu."},
{who:"Chevyta",text:"Ibu di sini, tapi Ibu tidak akan komentar setiap gerakan. Ibu sedang latihan juga. Latihan percaya."},
{who:"Mikayla",text:"Latihan Ibu lebih susah kayaknya."},
{who:"Chevyta",text:"Jangan diejek. Ibu sudah menahan tiga kalimat sejak tadi."},
{who:"narasi",text:"Tawa kecil itu melonggarkan ruangan. Mikayla mengulang bagian yang diizinkan dengan tempo yang dijaga. Ada rasa gembira yang muncul hati-hati, seperti matahari dari balik awan, dan ia tidak langsung mengejarnya dengan tambahan porsi."},
{who:"narasi",text:"Catatan pengamatnya menolong. Ia ingat kapan harus bernapas dan tidak menahan bahu, persis seperti yang ia tulis dari pinggir ruangan.",jika:"x08_pengamat"},
{who:"Kak Lia",text:"Bagus. Sekarang bagian terakhir sesuai rencana, lalu pendinginan dan selesai. Tidak ada bonus karena kamu terlihat senang."},
{choice:{prompt:"Bagian yang diizinkan terasa baik dan Mikayla ingin membuktikan lebih banyak.",options:[
{text:"Menyelesaikan sesuai rencana dan berhenti dengan bangga",arah:"sehat",effects:{fisik:5,mental:5,pelatih:4},flag:"x08_berhenti_bangga",response:[{who:"narasi",text:"Mikayla berhenti tepat waktu. Napasnya masih teratur, senyumnya tidak dipaksakan, dan ia bisa merasakan gembira tanpa dicampur cemas."},{who:"Mikayla",text:"Ternyata selesai sesuai rencana juga enak ya, Kak."},{who:"Kak Lia",text:"Itu disiplin penari yang mau menari lama."}]},
{text:"Menambah pengulangan diam-diam saat pelatih menoleh",arah:"paksa",effects:{fisik:-5,pelatih:-4,mental:-2},flag:"x08_tambah_diam",response:[{who:"narasi",text:"Pengulangan tambahan itu tidak terasa hebat. Yang datang justru rasa tidak enak dan kesadaran bahwa ia baru saja melanggar rencana yang dibuat untuk melindunginya."},{who:"Kak Lia",text:"Kayla, Kakak lihat. Kita selesai sekarang dan catat ini dengan jujur."},{who:"Mikayla",text:"Maaf, Kak. Aku kebawa senang terus jadi serakah."}]},
{text:"Menolak bagian terakhir karena takut rasa baiknya hilang",arah:"abaikan",effects:{mental:-1,motivasi:-2,fisik:1},response:[{who:"Mikayla",text:"Sampai sini saja ya, Kak? Aku takut kalau lanjut malah nggak enak."},{who:"Kak Lia",text:"Boleh berhenti. Tapi kita catat takutnya juga, supaya lain kali kita bisa bedakan tanda badan dan cemas."},{who:"narasi",text:"Mikayla mengangguk. Berani ternyata bukan selalu maju; kadang berani adalah jujur soal takut."}]}
]}},
{who:"narasi",text:"Sesudah pendinginan, Mikayla duduk dan minum. Selendangnya belum dipakai untuk tarian penuh, tetapi lantai sanggar tidak lagi terasa seperti tempat yang melarangnya masuk. Ia sedang kembali, dengan cara yang lebih lambat dan lebih jujur."}
]},
{bg:"taman",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Hari Minggu, Rani dan Salsa mengajak Mikayla ke taman dekat rumah. Bukan untuk latihan tambahan, kata Salsa dengan tegas, melainkan untuk makan rujak, melihat kucing taman, dan membuktikan bahwa persahabatan mereka bisa hidup di luar sanggar."},
{who:"Salsa",text:"Aturan piknik: tidak ada yang bahas formasi lebih dari lima menit. Kalau melanggar, dia yang buang sampah."},
{who:"Rani",text:"Aku pasti melanggar. Aku memang ditakdirkan jadi petugas sampah."},
{who:"Mikayla",text:"Aku bawa tikar kecil sama jeruk. Ibu bilang jangan pulang terlalu sore dan jangan lupa minum. Ibu sekarang kayak pengingat berjalan."},
{who:"narasi",text:"Mereka duduk di bawah pohon. Ada keluarga bermain bola, anak kecil belajar sepeda, dan penjual es yang loncengnya berbunyi setiap beberapa menit. Mikayla memperhatikan semua itu tanpa merasa harus ikut berlari supaya hari itu berharga."},
{who:"Rani",text:"Kamu tahu nggak, waktu kamu istirahat, kami juga belajar. Kak Lia jadi lebih sering tanya badan kami bagaimana."},
{who:"Salsa",text:"Aku sekarang berani bilang kalau capek. Dulu aku kira mahir itu harus diam saja."},
{who:"narasi",text:"Mikayla menatap jeruk di tangannya. Ia tidak senang pernah cedera, dan ia tidak akan menyebut cedera itu hadiah. Tetapi ia lega pelajaran pahitnya membuat sanggar sedikit lebih aman untuk teman-temannya."},
{who:"Mikayla",text:"Jangan sampai kalian cedera juga ya. Nggak enak. Bosan, sedih, ditanya orang terus."},
{who:"Rani",text:"Siap, Bu Pengawas. Sekarang makan rujaknya sebelum Salsa habiskan yang paling enak."},
{who:"narasi",text:"Rujaknya pedas-manis dan membuat mereka bergantian kepedasan. Mikayla tertawa sampai harus minum dua kali. Sore itu tidak menghasilkan kemajuan tari apa pun, dan justru karena itu sore itu penting."},
{choice:{prompt:"Anak-anak di taman mengajak bermain kejar-kejaran.",options:[
{text:"Menolak dengan jujur dan tetap jadi penjaga tikar serta juri",arah:"sehat",effects:{mental:4,kelompok:3,mood:3},flag:"x08_juri_taman",response:[{who:"Mikayla",text:"Aku belum boleh lari-larian. Aku jadi juri saja, tapi jurinya galak ya."},{who:"Salsa",text:"Nah, itu peran yang cocok. Kamu memang suka menghitung."},{who:"narasi",text:"Mikayla menghitung aba-aba dan mengumumkan pemenang dengan suara resmi. Ia tetap bagian dari permainan tanpa harus melanggar batasnya."}]},
{text:"Ikut berlari sebentar supaya tidak merasa tertinggal",arah:"paksa",effects:{fisik:-4,stamina:-4,stres:2},response:[{who:"narasi",text:"Baru sebentar, badannya mengingatkan bahwa taman bukan tempat untuk menguji pemulihan. Mikayla berhenti dan kembali ke tikar dengan kesal."},{who:"Rani",text:"Kayla, kita ke sini buat santai, bukan buat ujian diam-diam."},{who:"Mikayla",text:"Iya. Aku tahu. Aku cuma pengin normal sebentar."}]},
{text:"Pulang lebih awal tanpa menjelaskan perasaan",arah:"abaikan",effects:{kelompok:-2,mood:-2,mental:-1},response:[{who:"Mikayla",text:"Aku pulang dulu ya."},{who:"Salsa",text:"Badanmu nggak enak atau hatimu yang nggak enak?"},{who:"narasi",text:"Mikayla mengangkat bahu. Teman-temannya membiarkannya pulang, tetapi pertanyaan Salsa mengikutinya sampai gerbang taman."}]}
]}},
{who:"narasi",text:"Menjelang sore mereka membereskan tikar dan sampah. Rani benar-benar membuang sampah karena membahas formasi terlalu lama. Mikayla pulang dengan bau jeruk di tangan dan perasaan bahwa hidupnya lebih luas daripada jadwal latihan."}
]},
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Tidak semua hari pemulihan berjalan seperti cerita yang rapi. Ada malam ketika Mikayla lelah, PR belum selesai, dan video latihan lama di ponsel Ibu membuat rindunya naik seperti air pasang. Ia menatap selendang di kursi terlalu lama."},
{who:"Mikayla",text:"Aku cuma mau coba satu bagian. Yang sudah boleh juga mirip-mirip. Bedanya cuma sedikit."},
{who:"narasi",text:"Itu kalimat berbahaya yang sudah ia kenal: cuma sedikit, cuma sekali, cuma biar tahu. Kalimat-kalimat kecil itu dulu membawanya mengabaikan tanda badan. Malam ini kalimat itu datang lagi dengan suara yang sangat meyakinkan."},
{who:"Chevyta",text:"Kayla, Ibu di dapur ya. Kalau PR-nya sudah, kita minum susu hangat atau teh. Jangan begadang."},
{who:"narasi",text:"Pintu kamar tidak tertutup rapat. Mikayla bisa memilih jujur, bisa memilih diam, bisa memilih mencoba dan berharap tidak ketahuan. Pemulihan ternyata diuji bukan hanya di klinik dan sanggar, melainkan juga di kamar sendiri saat tidak ada musik."},
{who:"narasi",text:"Ia teringat sesi pemulihan ketika ia berhenti waktu masih enak. Catatan itu ada di buku di meja, menunggu dibaca lagi.",jika:"x08_sesuai_porsi"},
{who:"Mikayla",text:"Kalau aku nggak coba, aku kepikiran. Kalau aku coba, aku juga kepikiran. Nggak adil."},
{who:"narasi",text:"Di meja ada PR matematika yang tinggal dua soal, buku catatan pemulihan, dan gelas air yang belum dihabiskan. Hal-hal biasa itu tidak sekeren tarian penuh, tetapi malam ini hal-hal itulah yang menjaga masa depannya."},
{choice:{prompt:"Godaan mencoba gerakan di luar porsi datang di kamar yang sunyi.",options:[
{text:"Memanggil Ibu dan mengaku sedang ingin melanggar batas",arah:"sehat",effects:{ibu:5,mental:4,fisik:3},flag:"x08_ngaku_godaan",response:[{who:"Mikayla",text:"Bu, aku lagi pengin coba gerakan yang belum boleh. Aku belum coba, tapi aku takut kalau diam sendiri aku nekat."},{who:"Chevyta",text:"Terima kasih sudah panggil Ibu sebelum nekat. Kita selesaikan PR, minum yang hangat, lalu tidur. Rindumu kita akui, tapi tidak kita turuti malam ini."},{who:"narasi",text:"Mikayla merasa malu sebentar, lalu lega. Meminta ditemani ternyata lebih kuat daripada menahan godaan sendirian."}]},
{text:"Mencoba gerakan penuh diam-diam di kamar",arah:"paksa",effects:{fisik:-6,mental:-4,ibu:-2},flag:"x08_kambuh_ringan",response:[{who:"narasi",text:"Awalnya gerakan itu terasa seperti pulang. Lalu keluhan lama muncul lagi ringan tetapi jelas, dan Mikayla berhenti dengan jantung berdebar. Tidak ada musik dramatis, hanya kamar sunyi dan kesadaran bahwa ia baru saja memaksa."},{who:"Mikayla",text:"Bu... aku tadi coba. Sekarang nggak enak lagi. Maaf."},{who:"Chevyta",text:"Duduk. Kita ikuti arahan yang tertulis dan kabari tenaga kesehatan sesuai petunjuk. Ibu kesal, tapi Ibu lega kamu langsung bilang."},{who:"narasi",text:"Kambuh ringan itu membuat langkah berikutnya harus dinilai lagi. Mikayla belajar dengan cara yang tidak enak bahwa sekali saja tetap punya harga."}]},
{text:"Mengabaikan PR dan menonton video latihan sampai larut",arah:"abaikan",effects:{tidur:-4,stres:3,fokus:-3},response:[{who:"narasi",text:"Video demi video membuat rindunya makin besar dan matanya makin perih. PR-nya tetap dua soal, tidurnya yang berkurang."},{who:"Chevyta",text:"Kayla, sudah malam. Ponselnya Ibu simpan. Besok kita bicarakan kenapa kamu susah berhenti."},{who:"Mikayla",text:"Aku cuma kangen, Bu."},{who:"Chevyta",text:"Kangen boleh. Begadang bukan obatnya."}]}
]}},
{who:"narasi",text:"Malam itu Mikayla tidur dengan pelajaran yang tidak selalu menyenangkan. Pulih bukan garis lurus, dan jujur sesudah keliru tetap lebih baik daripada menyembunyikan keliru sampai menjadi masalah yang lebih besar."}
]},
{bg:"perpustakaan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"netral"},{id:"guru",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di perpustakaan sekolah, Mikayla menemukan buku bergambar tentang tari tradisional Indonesia. Ia membukanya pelan-pelan, setengah takut rindu lagi, setengah senang melihat pakaian dan gerakan dari banyak daerah."},
{who:"Rani",text:"Lihat, selendangnya beda-beda. Yang ini panjang banget. Kalau aku pakai, aku pasti keserimpet sejarah."},
{who:"Mikayla",text:"Kamu keserimpet jepit sendiri saja bisa, Ran."},
{who:"Guru",text:"Kalian sedang lihat buku tari ya? Untuk tugas budaya minggu depan, kalian boleh pilih satu tarian dan ceritakan maknanya. Tidak harus menari di depan kelas."},
{who:"narasi",text:"Kalimat terakhir itu membuat bahu Mikayla turun. Ia bisa berbagi pengetahuan tanpa harus membuktikan badannya sudah siap tampil. Tari ternyata juga hidup di cerita, sejarah, dan cara orang menjaga ingatan."},
{who:"Mikayla",text:"Aku mau cerita Sirih Kuning, Bu. Tapi aku harus cari yang benar, bukan cuma dari ingatanku latihan."},
{who:"Guru",text:"Bagus. Pengalamanmu berharga, buku membantumu memeriksa. Kalau ada yang tidak kamu tahu, tulis sebagai pertanyaan, jangan dikarang."},
{who:"narasi",text:"Mikayla mencatat sumber, menggambar selendang kecil di pinggir halaman, dan bertanya kepada Rani bagian mana yang menurutnya paling menarik. Untuk pertama kalinya sejak cedera, ia merasa pengetahuannya tentang tari bertambah tanpa harus menggerakkan badan melebihi batas."},
{who:"narasi",text:"Keluhan ringan sesudah ia memaksa di kamar membuat batasnya dinilai lagi. Perpustakaan menjadi tempat yang tepat hari itu: belajar tetap jalan, badan tetap dijaga.",jika:"x08_kambuh_ringan"},
{who:"Rani",text:"Kamu kalau sudah besar bisa jadi guru tari yang galak soal sumber."},
{who:"Mikayla",text:"Aku masih kelas lima, Ran. Jangan kasih aku pekerjaan dulu."},
{minigame:"belajar",title:"Membaca Tari dari Buku",difficulty:1},
{choice:{prompt:"Tugas budaya bisa dikerjakan dengan banyak cara.",options:[
{text:"Menulis dari buku dan pengalaman, tanpa mengarang hal yang tidak tahu",arah:"sehat",effects:{fokus:5,mental:3,motivasi:3},flag:"x08_tugas_budaya",response:[{who:"narasi",text:"Tulisan Mikayla tidak paling panjang, tetapi jelas dan jujur. Ia memisahkan yang ia baca, yang ia alami, dan yang masih ingin ia tanyakan kepada Kak Lia."},{who:"Guru",text:"Ini bagus, Mikayla. Kamu menghormati tariannya dan pembacamu."},{who:"Mikayla",text:"Ternyata nggak nari di depan kelas juga bisa cerita tari ya, Bu."}]},
{text:"Menyalin buku sebanyak-banyaknya supaya terlihat paling pintar",arah:"paksa",effects:{fokus:-2,stres:3,tidur:-2},response:[{who:"narasi",text:"Tangan Mikayla pegal oleh tulisan yang bahkan tidak sepenuhnya ia pahami. Rani menatap halamannya yang penuh seperti peta tanpa jalan."},{who:"Rani",text:"Ini tugas atau hukuman menyalin?"},{who:"Mikayla",text:"Iya, aku kebablasan lagi. Kebiasaan lama memang ganti baju saja."}]},
{text:"Menunda tugas karena merasa bukan penari sungguhan lagi",arah:"abaikan",effects:{mental:-3,fokus:-3},response:[{who:"Mikayla",text:"Kalau aku lagi nggak tampil, apa aku masih pantas cerita tari?"},{who:"Guru",text:"Kamu murid yang sedang belajar dan penari yang sedang pulih. Dua-duanya pantas bercerita dengan jujur."},{who:"narasi",text:"Mikayla membuka buku lagi. Kalimat Ibu Guru tidak menghapus ragunya, tetapi memberinya tempat untuk mulai."}]}
]}},
{who:"narasi",text:"Bel berbunyi dan buku itu dikembalikan ke rak. Mikayla membawa catatan kecil dan perasaan baru: identitasnya sebagai penari tidak hanya tinggal di otot dan hafalan gerakan. Ia juga tinggal di rasa hormat dan keinginan belajar."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Minggu-minggu berjalan. Kontrol, sekolah, latihan bertahap, hari bosan, hari gembira, dan hari ketika Mikayla harus mengingatkan diri bahwa pelan bukan berarti gagal. Suatu sore, Kak Lia mengizinkannya ikut bagian latihan yang lebih utuh, tetap dengan batas yang jelas."},
{who:"Kak Lia",text:"Hari ini kamu ikut sesuai rencana yang sudah kita bicarakan dengan Ibu dan arahan pemulihanmu. Kalau ada tanda, kamu keluar barisan dan bilang. Tidak ada yang akan marah."},
{who:"Mikayla",text:"Kalau aku keluar di tengah, formasinya kacau nggak, Kak?"},
{who:"Kak Lia",text:"Formasi bisa diatur. Badanmu tidak bisa diganti dengan formasi cadangan."},
{who:"Salsa",text:"Dengar itu, Kayla. Kamu bukan peniti cadangan."},
{who:"narasi",text:"Musik dimulai. Mikayla masuk dengan napas yang ia jaga. Ia tidak menari seperti anak yang ingin membalas semua hari istirahat dalam satu sore. Ia menari seperti anak yang ingin masih bisa menari minggu depan, bulan depan, dan lama sesudahnya."},
{who:"narasi",text:"Ada bagian yang terasa asing, ada bagian yang kembali begitu saja. Rani tersenyum dari barisan sebelah. Salsa mengangguk pada hitungan yang tepat. Mikayla merasa menjadi bagian kelompok lagi, bukan penonton yang kebetulan diizinkan berdiri."},
{who:"narasi",text:"Ia teringat malam ia mengaku godaan melanggar batas kepada Ibu. Kejujuran itu ikut menari bersamanya sore ini, tidak terlihat tetapi menjaga.",jika:"x08_ngaku_godaan"},
{who:"Kak Lia",text:"Bagus. Sekarang sesuai rencana, Kayla istirahat, yang lain lanjut satu bagian lagi."},
{who:"narasi",text:"Dulu kalimat itu akan terasa seperti dikeluarkan. Sore ini Mikayla berjalan ke pinggir dengan botol minum dan menonton teman-temannya tanpa merasa dibuang. Ia sudah ikut, ia sudah berhenti tepat waktu, dan dua-duanya adalah keberhasilan."},
{choice:{prompt:"Latihan sore itu selesai dan teman-temannya berkumpul.",options:[
{text:"Berterima kasih dan bilang ia senang kembali pelan-pelan",arah:"sehat",effects:{kelompok:5,mental:5,motivasi:4},flag:"x08_kembali_pelan",response:[{who:"Mikayla",text:"Makasih ya sudah nungguin dan ngawasin aku. Aku senang bisa ikut lagi, walaupun belum semua."},{who:"Salsa",text:"Belum semua itu tetap banyak, Kayla."},{who:"Kak Lia",text:"Dan caramu kembali membuat Kakak tenang. Teruskan jujurnya."}]},
{text:"Langsung bertanya kapan boleh tampil penuh lagi",arah:"paksa",effects:{stres:2,motivasi:2,mental:-1},response:[{who:"Mikayla",text:"Kak, kalau hari ini bagus, tampil penuhnya kapan?"},{who:"Kak Lia",text:"Kita nilai bertahap, bukan dari satu sore yang menyenangkan. Nikmati dulu sore ini."},{who:"narasi",text:"Mikayla mengangguk, sedikit kecewa tetapi tidak membantah. Ia mulai bisa kecewa tanpa melanggar."}]},
{text:"Diam saja karena takut kegembiraannya dianggap berlebihan",arah:"abaikan",effects:{mental:-1,mood:2},response:[{who:"narasi",text:"Mikayla menyimpan senyumnya sendiri sambil membereskan tas. Rani menyenggol lengannya pelan."},{who:"Rani",text:"Boleh senang keras-keras, tahu."},{who:"Mikayla",text:"Aku senang. Beneran. Cuma masih kaget."}]}
]}},
{who:"narasi",text:"Di perjalanan pulang, langit sore berwarna oranye dan tas Mikayla terasa ringan karena isinya memang diatur. Ia belum selesai pulih, tetapi ia tidak lagi berdiri di luar hidupnya sendiri. Ia berjalan masuk lagi, selangkah demi selangkah, dengan orang-orang yang mau menyesuaikan tempo."}
]}
]},
{id:"x09",insertAfter:6,fase:"Kelas 6 SD",title:"Kelas Enam yang Biasa Saja",subtitle:"Kelas 6 SD — rutinitas sehat, ujian yang mendekat, dan tanggung jawab kecil",scenes:[
{bg:"kamar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Hari pertama Mikayla benar-benar merasa sebagai anak kelas enam bukan saat menerima buku baru, melainkan saat ia bangun sebelum alarm kedua dan tidak langsung memikirkan latihan. Ia memikirkan sarapan, jadwal pelajaran, dan apakah kaus kakinya yang bersih masih ada."},
{who:"narasi",text:"Kamarnya berubah sedikit. Buku catatan pemulihan masih di meja, tetapi kini di sebelahnya ada jadwal pelajaran kelas enam, daftar tugas, dan celengan kecil untuk jajan akhir pekan. Selendang tergantung rapi, bukan sebagai tuntutan, melainkan sebagai bagian hidup yang punya waktunya sendiri."},
{who:"Chevyta",text:"Anak kelas enam Ibu sudah bangun. Mau sarapan apa? Ada nasi, telur, sayur sisa semalam yang masih enak, sama pisang."},
{who:"Mikayla",text:"Nasi telur sama pisang. Sayurnya sedikit saja, tapi aku makan. Jangan ceramah soal sayur pagi-pagi ya, Bu."},
{who:"Chevyta",text:"Ibu tidak ceramah. Ibu cuma akan menatap sayurnya dengan penuh harapan."},
{who:"narasi",text:"Mikayla tertawa dan merapikan tempat tidur. Rutinitas sehat yang dulu terasa seperti aturan orang sakit kini menjadi cara rumah mereka berjalan: tidur cukup, sarapan duduk, tas disiapkan malam sebelumnya, dan jadwal yang tidak diisi sampai meledak."},
{who:"Mikayla",text:"Bu, kelas enam itu kedengarannya besar. Guru-guru pasti mulai bilang ujian, kelulusan, tanggung jawab. Aku masih suka lupa penghapus."},
{who:"Chevyta",text:"Kelas enam memang tahun penting, tapi kamu tidak harus berubah jadi orang dewasa dalam semalam. Kita jalani satu minggu satu minggu."},
{who:"narasi",text:"Ia memeriksa tas: buku sesuai jadwal, botol minum, bekal kecil, dan payung lipat karena langit pagi itu ragu-ragu. Dulu ia membawa semuanya karena takut. Sekarang ia membawa yang perlu karena ia sudah memeriksa."},
{who:"narasi",text:"Tas ringan yang ia pelajari selama pemulihan kini menjadi kebiasaan. Bahunya berterima kasih setiap pagi, meski tidak pernah mengucapkannya keras-keras.",jika:"x08_tas_ringan"},
{who:"Mikayla",text:"Aku pengin tahun ini bagus, Bu. Sekolahnya bagus, narinya bagus, tapi aku nggak mau capek kayak dulu."},
{who:"Chevyta",text:"Itu tujuan yang sehat. Bagus tidak harus berarti habis-habisan setiap hari."},
{choice:{prompt:"Pagi kelas enam dimulai dengan banyak harapan di kepala Mikayla.",options:[
{text:"Menulis tiga tujuan kecil untuk minggu ini",arah:"sehat",effects:{fokus:4,mental:3,motivasi:3},flag:"x09_tujuan_kecil",response:[{who:"narasi",text:"Mikayla menulis: tidur tepat waktu, paham satu bab matematika, latihan sesuai porsi dan jujur soal badan. Tidak ada tujuan menjadi sempurna."},{who:"Chevyta",text:"Tiga itu cukup. Minggu depan kita lihat lagi."},{who:"Mikayla",text:"Ternyata tujuan kecil nggak bikin aku merasa kecil ya, Bu."}]},
{text:"Membuat daftar target besar sampai akhir tahun",arah:"paksa",effects:{stres:4,motivasi:2,fokus:-2},response:[{who:"narasi",text:"Daftarnya cepat menjadi panjang: nilai, tarian, tampil, kelulusan, dan sepuluh hal lain yang belum tentu terjadi. Mikayla lelah hanya dengan membacanya."},{who:"Chevyta",text:"Simpan daftar besarnya. Hari ini kita urus sarapan dan sekolah dulu."},{who:"Mikayla",text:"Iya. Kelas enamnya baru mulai, aku sudah mau lari ke akhir."}]},
{text:"Tidak memikirkan apa-apa dan berharap tahun berjalan sendiri",arah:"abaikan",effects:{fokus:-2,mood:1},response:[{who:"Mikayla",text:"Jalanin saja deh. Nanti juga sampai."},{who:"Chevyta",text:"Boleh santai, tapi jadwal dan PR tetap kita lihat. Santai bukan berarti tutup mata."},{who:"narasi",text:"Mikayla mengangguk sambil mengunyah pisang. Ia tahu Ibu benar, meski pagi itu ia ingin menjadi anak yang tidak punya daftar apa pun."}]}
]}},
{who:"narasi",text:"Mereka berangkat tanpa berlari. Di jalan, anak-anak yang lebih kecil terlihat sangat kecil di mata Mikayla. Ia sadar dirinya kini termasuk yang paling besar di SD, dan kesadaran itu membuatnya tegak sekaligus sedikit gugup."}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"guru",pos:"tengah",expr:"netral"},{id:"rani",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di kelas enam, papan tulis sering berisi kata-kata yang membuat perut murid-murid berputar: penilaian, latihan soal, kelulusan, dan persiapan masuk SMP. Ibu Guru mengucapkannya dengan tenang, tetapi anak-anak tetap mendengarnya seperti bunyi genderang jauh."},
{who:"Guru",text:"Ujian memang mendekat dalam arti kita harus bersiap dari sekarang, bukan panik dari sekarang. Yang penting kalian paham, bertanya kalau bingung, dan tidak menumpuk semua di malam terakhir."},
{who:"Rani",text:"Bu, kalau paniknya dicicil dari sekarang boleh nggak?"},
{who:"Guru",text:"Belajarnya yang dicicil, Rani. Paniknya tidak usah ditabung."},
{who:"narasi",text:"Kelas tertawa. Mikayla menulis kalimat itu di pinggir bukunya: belajar dicicil. Ia teringat pemulihan yang juga dicicil, latihan yang dicicil, dan betapa banyak hal besar ternyata bisa dihadapi kalau tidak ditelan sekaligus."},
{who:"Mikayla",text:"Aku takut matematika, Bu. Kalau soalnya panjang, kepalaku langsung ramai."},
{who:"Guru",text:"Kita pecah soalnya. Baca yang diketahui, cari yang ditanya, baru hitung. Kamu boleh bertanya di kelas atau sesudahnya. Tidak ada yang akan menganggapmu kurang hanya karena bertanya."},
{who:"narasi",text:"Rani menyenggol Mikayla dan menunjukkan penghapus barunya yang diberi nama dengan spidol. Persahabatan di kelas enam ternyata masih berisi hal-hal penting seperti menjaga penghapus agar tidak menghilang sebelum ujian."},
{who:"Rani",text:"Kita belajar bareng seminggu sekali yuk. Di rumahku atau rumahmu. Tapi harus ada camilan, kalau nggak otakku mogok."},
{who:"Mikayla",text:"Boleh. Tapi belajar beneran dulu, baru cerita. Kalau cerita dulu, bukunya cuma jadi alas gelas."},
{who:"narasi",text:"Ibu Guru membagikan jadwal piket dan tanggung jawab kelas. Nama Mikayla ada di bagian merapikan sudut baca. Tanggung jawab kecil itu membuatnya senang; ia suka buku yang kembali ke tempatnya."},
{choice:{prompt:"Persiapan ujian mulai dibicarakan dan Mikayla merasa tegang.",options:[
{text:"Membuat jadwal belajar cicilan bersama Rani",arah:"sehat",effects:{fokus:5,kelompok:3,stres:-2},flag:"x09_belajar_cicil",response:[{who:"narasi",text:"Mereka memilih dua sore pendek, bukan satu malam panjang. Ada waktu istirahat dan camilan yang ditulis resmi supaya Rani tidak protes."},{who:"Rani",text:"Jadwal ini manusiawi. Aku setuju."},{who:"Mikayla",text:"Kita memang manusia, Ran. Baru sadar?"}]},
{text:"Berjanji belajar semua pelajaran setiap malam",arah:"paksa",effects:{stres:5,tidur:-3,fokus:-2},response:[{who:"Mikayla",text:"Aku harus belajar semua tiap malam. Kalau nggak, nanti ketinggalan."},{who:"Guru",text:"Mikayla, otak juga butuh istirahat. Jadwal yang tidak bisa dijalani hanya akan membuatmu merasa gagal."},{who:"narasi",text:"Ia menunduk. Kebiasaan lama memang pandai berpindah dari sanggar ke meja belajar."}]},
{text:"Mengabaikan jadwal karena ujian masih terasa jauh",arah:"abaikan",effects:{fokus:-4,stres:1},response:[{who:"narasi",text:"Mikayla melipat jadwal itu dan memasukkannya ke tas tanpa dibaca lagi. Jauh terasa nyaman hari ini, tetapi jauh selalu berjalan mendekat."},{who:"Rani",text:"Nanti kalau kamu panik, aku ingatkan hari ini ya."},{who:"Mikayla",text:"Jangan kejam-kejam amat."}]}
]}},
{who:"narasi",text:"Pelajaran berlanjut dengan soal cerita tentang koperasi sekolah. Mikayla memecahnya pelan-pelan seperti kata Ibu Guru. Jawabannya belum tentu paling cepat, tetapi ia paham jalannya, dan paham terasa lebih tenang daripada cepat."}
]},
{bg:"sanggar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"tekad"},{id:"pelatih",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Di sanggar, kelas enam tidak membuat Mikayla tiba-tiba menjadi yang paling besar atau paling tahu. Ia tetap harus pemanasan, tetap bisa lupa peralihan, dan tetap diingatkan Kak Lia kalau bahunya naik. Kesamaan itu menenangkan."},
{who:"Kak Lia",text:"Tahun ini beberapa dari kalian kelas enam. Sekolah akan padat. Jadi jadwal latihan kita jaga masuk akal. Kalau ada ulangan atau tugas besar, bilang dari awal. Jangan hilang tanpa kabar, jangan juga datang sambil mengorbankan tidur."},
{who:"Salsa",text:"Kak Lia sekarang juga guru jadwal."},
{who:"Kak Lia",text:"Pelatih yang baik memang harus tahu muridnya punya hidup di luar sanggar."},
{who:"narasi",text:"Mikayla tersenyum. Dulu ia mengira penari serius harus menaruh sanggar di atas segalanya setiap saat. Sekarang ia belajar serius juga berarti mengatur sekolah, keluarga, dan badan supaya semuanya bisa berjalan."},
{who:"Mikayla",text:"Kak, kalau nanti ujian makin dekat, aku mungkin harus kurangi latihan sebentar. Aku belum tahu kapan, tapi aku mau bilang dari sekarang."},
{who:"Kak Lia",text:"Terima kasih. Nanti kita bicarakan dengan Ibu kalau waktunya tiba. Sekolahmu penting, dan sanggar tidak akan marah karena kamu belajar."},
{who:"narasi",text:"Latihan sore itu berjalan rapi. Mikayla menari dengan porsi yang sesuai, berhenti minum tanpa disuruh, dan tertawa ketika Salsa salah arah lalu berpura-pura itu variasi baru."},
{who:"Salsa",text:"Itu improvisasi. Penari besar memang begitu."},
{who:"Mikayla",text:"Improvisasimu menabrak Rani, Sal."},
{who:"Rani",text:"Aku saksi sekaligus korban seni."},
{who:"narasi",text:"Kak Lia membiarkan mereka tertawa sebentar sebelum mengulang bagian itu dengan benar. Sanggar yang sehat ternyata bukan ruangan tanpa kesalahan. Sanggar yang sehat adalah ruangan tempat kesalahan bisa diperbaiki tanpa ada yang dipermalukan."},
{choice:{prompt:"Latihan memasuki pengulangan terakhir dan Mikayla mulai lelah.",options:[
{text:"Bilang lelah dan menyelesaikan sesuai porsi yang aman",arah:"sehat",effects:{fisik:4,pelatih:4,mental:3},flag:"x09_jujur_lelah",response:[{who:"Mikayla",text:"Kak, aku mulai lelah. Aku selesaikan yang ini pelan, terus istirahat ya."},{who:"Kak Lia",text:"Bagus. Itu yang Kakak mau dengar sebelum badanmu berteriak."},{who:"narasi",text:"Mikayla duduk dan minum. Tidak ada yang menganggapnya kurang serius. Ia sendiri pun mulai percaya itu."}]},
{text:"Memaksa pengulangan tambahan supaya terlihat siap kelas enam",arah:"paksa",effects:{fisik:-4,stamina:-4,stres:2},response:[{who:"narasi",text:"Pengulangan tambahan itu justru membuat gerakannya kurang bersih. Kak Lia menghentikannya dan mengangkat alis."},{who:"Kak Lia",text:"Kelas enam bukan alasan mengulang kesalahan lama, Kayla."},{who:"Mikayla",text:"Iya, Kak. Aku dengar. Badanku juga dengar."}]},
{text:"Diam dan menghindar di barisan belakang",arah:"abaikan",effects:{pelatih:-2,mental:-2,fokus:-2},response:[{who:"narasi",text:"Mikayla bersembunyi di belakang teman yang lebih tinggi. Kak Lia tetap melihatnya, karena pelatih memang punya mata tambahan yang tidak terlihat."},{who:"Kak Lia",text:"Kalau lelah, bilang. Barisan belakang bukan tempat persembunyian."},{who:"Mikayla",text:"Iya, Kak. Aku lelah sedikit."}]}
]}},
{who:"narasi",text:"Sesudah latihan, Mikayla membantu merapikan botol minum yang tertinggal dan mengingatkan anggota yang lebih kecil untuk memeriksa jepitnya. Tanggung jawab kecil itu tidak diumumkan siapa pun. Ia hanya melakukannya karena ruangan itu juga rumah keduanya."}
]},
{bg:"pasar",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"chevyta",pos:"tengah",expr:"netral"},{id:"penjual",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sabtu pagi, Chevyta mengajak Mikayla ke pasar. Bukan pasar yang ada di buku pelajaran dengan gambar rapi, melainkan pasar sungguhan: bau daun bawang, suara timbangan, ibu-ibu menawar, dan kucing yang tidur di atas karung seolah pemilik kios."},
{who:"Chevyta",text:"Kamu pegang daftarnya ya. Ibu pegang uang dan tas belanja. Kalau ada yang tidak ada, kita pikir penggantinya. Jangan semua jajan dimasukkan ke daftar diam-diam."},
{who:"Mikayla",text:"Aku cuma tambah satu baris kok, Bu. Jajan pasar, penting."},
{who:"Chevyta",text:"Satu baris itu bisa berisi sepuluh makanan kalau kamu yang tulis."},
{who:"narasi",text:"Daftar mereka berisi beras, telur, sayur, tempe, buah, dan bumbu dapur. Mikayla mencentang satu per satu dengan pensil kecil. Ia merasa penting, seperti petugas yang menjaga rumah tidak kehabisan bawang."},
{who:"Penjual",text:"Anaknya sudah besar ya, Bu. Sudah bisa bantu belanja. Kelas berapa sekarang, Nak?"},
{who:"Mikayla",text:"Kelas enam, Bu. Lagi belajar tanggung jawab, tapi tetap boleh jajan."},
{who:"Penjual",text:"Nah itu seimbang. Tanggung jawab tanpa jajan itu kurang bumbu."},
{who:"narasi",text:"Mereka memilih sayur yang segar dan buah yang tidak terlalu matang. Ibu mengajarkan cara melihat harga dan kebutuhan, bukan hanya membeli yang paling menarik. Mikayla mendengarkan sambil sesekali melirik kios kue basah yang warnanya seperti pesta kecil."},
{who:"Mikayla",text:"Bu, kalau uangnya cukup, aku mau klepon sama onde-onde. Buat di rumah, kita bagi."},
{who:"Chevyta",text:"Kita selesaikan daftar dulu, lalu lihat sisanya. Kalau cukup, boleh. Kalau tidak, pilih satu."},
{choice:{prompt:"Kios kue basah memanggil Mikayla sebelum daftar belanja selesai.",options:[
{text:"Menyelesaikan daftar dulu lalu memilih jajan sesuai sisa uang",arah:"sehat",effects:{ibu:4,fokus:3,mood:3},flag:"x09_belanja_rapi",response:[{who:"narasi",text:"Sayur dan bumbu selesai dibeli. Sisa uangnya cukup untuk klepon dan onde-onde secukupnya, dan Mikayla merasa jajan itu lebih enak karena tidak mencuri kebutuhan rumah."},{who:"Mikayla",text:"Ternyata nunggu sebentar nggak bikin kleponnya kabur."},{who:"Chevyta",text:"Klepon memang setia kalau daftarnya beres."}]},
{text:"Merayu Ibu membeli semua kue yang terlihat enak",arah:"paksa",effects:{ibu:-1,mood:2,stres:1},response:[{who:"Mikayla",text:"Bu, yang hijau, yang cokelat, yang ada kelapanya, terus yang itu juga. Kita kan jarang ke pasar."},{who:"Chevyta",text:"Jarang bukan berarti semua harus pulang bersama kita. Pilih dua yang paling kamu mau."},{who:"narasi",text:"Mikayla memilih dengan drama kecil. Kue yang tidak terpilih tetap terlihat enak, tetapi hidup memang penuh pilihan."}]},
{text:"Lupa mencentang daftar karena sibuk melihat kucing pasar",arah:"abaikan",effects:{fokus:-3,ibu:-1,mood:2},response:[{who:"narasi",text:"Kucing di atas karung itu memang sangat meyakinkan sebagai pemilik pasar. Mikayla sampai lupa apakah tempe sudah dibeli."},{who:"Chevyta",text:"Cek tasnya, Petugas Daftar. Kucingnya tidak akan membantu kita masak."},{who:"Mikayla",text:"Tempe sudah. Kucingnya cuma mengawasi."}]}
]}},
{minigame:"jajan",title:"Jajan Pasar Secukupnya",difficulty:1},
{who:"narasi",text:"Pulang dari pasar, tas belanja dibagi sesuai kemampuan. Mikayla membawa yang ringan dan daftar yang sudah dicentang semua. Ia bangga dengan cara yang berbeda dari bangga di panggung: bangga karena dipercaya urusan rumah."}
]},
{bg:"kantin",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"sedih"},{id:"salsa",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Tidak semua hari kelas enam berjalan mulus. Suatu siang Rani datang ke kantin dengan wajah murung karena nilai latihan soalnya tidak sebagus harapan. Salsa yang kebetulan mampir sepulang sekolah langsung duduk dan membuka bekalnya."},
{who:"Rani",text:"Aku sudah belajar, tapi tetap banyak salah. Kayaknya aku memang nggak pintar."},
{who:"Mikayla",text:"Jangan bilang gitu. Kamu cuma belum paham beberapa bagian. Aku juga salah di soal cerita."},
{who:"Salsa",text:"Nilai latihan itu peta, bukan vonis. Kata guruku sih. Aku pinjam kalimatnya biar terdengar bijak."},
{who:"narasi",text:"Rani mengaduk es tehnya tanpa minum. Mikayla mengenal rasa itu: rasa ketika usaha tidak langsung dibayar hasil, lalu kepala mulai menyimpulkan yang paling kejam tentang diri sendiri."},
{who:"Mikayla",text:"Waktu aku pemulihan, aku juga sering mikir aku sudah nggak bisa nari. Ternyata aku cuma lagi di bagian yang lambat."},
{who:"Rani",text:"Bagian lambat itu nggak enak banget."},
{who:"Mikayla",text:"Iya. Tapi bagian lambat bukan akhir lagu."},
{who:"narasi",text:"Salsa membagi gorengan dan mengusulkan mereka melihat soal yang salah satu per satu besok, bukan siang itu juga saat Rani masih ingin menangis. Persahabatan mereka mulai tahu kapan menolong berarti belajar dan kapan menolong berarti makan dulu."},
{who:"Rani",text:"Kalian nggak akan ninggalin aku kalau nilaiku jelek, kan?"},
{who:"Salsa",text:"Kami ninggalin kamu kalau kamu habiskan gorengan terakhir tanpa nanya. Nilai nggak masuk syarat."},
{choice:{prompt:"Rani sedih oleh nilai latihan dan mulai meragukan dirinya.",options:[
{text:"Menemaninya makan dulu lalu menyusun belajar ulang yang ringan",arah:"sehat",effects:{kelompok:5,mental:3,mood:3},flag:"x09_temani_rani",response:[{who:"Mikayla",text:"Makan dulu. Besok kita lihat salahnya di mana, pelan-pelan. Aku temani, tapi kita juga istirahat."},{who:"Rani",text:"Makasih. Aku kira kamu bakal bilang belajar lebih keras."},{who:"Mikayla",text:"Belajar lebih jelas, bukan cuma lebih keras. Itu pelajaran mahal."}]},
{text:"Menyuruhnya belajar dua kali lipat malam ini",arah:"paksa",effects:{kelompok:-2,stres:3,mental:-1},response:[{who:"Mikayla",text:"Malam ini kamu harus ulang semua. Kalau nggak, nanti makin ketinggalan."},{who:"Rani",text:"Kayla, aku lagi sedih, bukan lagi butuh pelatih galak."},{who:"narasi",text:"Mikayla terdiam. Ia baru saja mengucapkan kalimat yang dulu paling ia benci dengar untuk dirinya sendiri."}]},
{text:"Mengalihkan pembicaraan dan pura-pura tidak melihat sedihnya",arah:"abaikan",effects:{kelompok:-3,mental:-2},response:[{who:"Mikayla",text:"Eh, kalian sudah lihat kucing kantin hari ini belum?"},{who:"narasi",text:"Rani tersenyum tipis yang tidak sampai ke mata. Salsa menatap Mikayla, dan Mikayla tahu pengalihan itu tidak menolong siapa pun."},{who:"Salsa",text:"Kucingnya nanti. Rani dulu."}]}
]}},
{who:"narasi",text:"Mereka pulang dengan perut kenyang dan rencana belajar yang masuk akal. Kelas enam ternyata bukan hanya soal ujian sendiri. Kelas enam juga soal melihat teman yang mulai tenggelam dan mengulurkan tangan sebelum ia minta tolong keras-keras."}
]},
{bg:"rumah",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"netral"},{id:"chevyta",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sore belajar bersama di rumah Mikayla dimulai dengan aturan yang ditulis Rani di kertas: belajar, istirahat, camilan, lalu belajar lagi sebentar. Chevyta menambahkan aturan keempat dari dapur: tidak ada yang menangis karena soal sebelum minum air."},
{who:"Rani",text:"Ibu kamu bijak. Aku sering lupa minum kalau lagi panik."},
{who:"Chevyta",text:"Otak juga bagian badan, Rani. Dia butuh air dan jeda, bukan cuma disuruh cepat."},
{who:"narasi",text:"Mereka mengerjakan matematika dan bahasa. Mikayla menjelaskan cara memecah soal cerita, Rani membalas dengan cara mengingat isi bacaan. Tidak ada yang menjadi guru tetap; mereka bergantian bingung dan bergantian paham."},
{who:"Mikayla",text:"Ternyata ngajarin orang bikin aku lebih paham juga. Kalau aku nggak bisa jelasin, berarti aku belum benar-benar ngerti."},
{who:"Rani",text:"Jangan jadi guru beneran dulu. PR kita masih banyak."},
{who:"narasi",text:"Di sela istirahat, Ibu membawa pisang goreng dan teh. Rani langsung duduk tegak seperti camilan itu bagian resmi kurikulum. Mikayla tertawa dan menutup buku selama jeda, sesuai aturan yang mereka buat sendiri."},
{who:"narasi",text:"Jadwal belajar cicilan yang mereka susun di kelas ternyata bisa dijalani. Sore itu tidak terasa seperti hukuman, hanya pekerjaan yang dibagi menjadi potongan kecil.",jika:"x09_belajar_cicil"},
{who:"Chevyta",text:"Sampai jam berapa belajarnya? Ibu tidak mau Rani pulang terlalu malam dan kamu tidur terlalu larut."},
{who:"Mikayla",text:"Satu bagian lagi, Bu. Habis itu beres-beres. Kami sudah tulis di aturan."},
{minigame:"belajar",title:"Belajar Dicicil Berdua",difficulty:1},
{choice:{prompt:"Satu soal terakhir masih membingungkan mereka berdua.",options:[
{text:"Menandai soal itu untuk ditanyakan ke guru besok",arah:"sehat",effects:{fokus:4,stres:-3,mental:3},flag:"x09_tanya_guru",response:[{who:"Mikayla",text:"Kita tandai saja. Besok tanya Ibu Guru. Nggak semua harus beres malam ini."},{who:"Rani",text:"Aku suka Mikayla versi ini. Yang dulu pasti begadang sampai soal itu menyerah."},{who:"Mikayla",text:"Yang dulu capek. Yang sekarang mau tidur."}]},
{text:"Memaksa sampai malam karena gengsi",arah:"paksa",effects:{tidur:-4,stres:4,fokus:-2},response:[{who:"narasi",text:"Soal itu tidak menjadi lebih jelas hanya karena ditatap lebih lama. Yang bertambah hanya mengantuk dan kesal."},{who:"Chevyta",text:"Cukup. Buku ditutup. Besok tanya guru, itu juga namanya usaha."},{who:"Rani",text:"Ibu kamu penyelamat."}]},
{text:"Menyalin jawaban tanpa paham dari catatan lama",arah:"abaikan",effects:{fokus:-4,mental:-1},response:[{who:"narasi",text:"Jawaban itu terlihat rapi di kertas, tetapi kosong di kepala. Mikayla merasa tidak enak bahkan sebelum Rani bertanya caranya."},{who:"Mikayla",text:"Nggak jadi deh. Kalau ditanya guru, aku nggak bisa jawab. Kita tandai saja."},{who:"Rani",text:"Nah, itu lebih jujur."}]}
]}},
{who:"narasi",text:"Rani pulang sebelum terlalu malam dengan tas dan sisa pisang goreng yang dibungkus Ibu. Mikayla merapikan meja belajar. Ia lelah, tetapi lelah yang wajar, bukan lelah yang membuatnya takut pada hari esok."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"anggota1",pos:"tengah",expr:"sedih"},{id:"pelatih",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Di sanggar, seorang anggota yang lebih kecil duduk di dekat tasnya sambil menahan tangis. Jepitnya hilang, ia lupa peralihan, dan menurutnya hari itu sudah rusak seluruhnya. Mikayla melihat dirinya yang lebih muda di wajah anak itu."},
{who:"Anggota",text:"Kak Mikayla, aku nggak bisa-bisa. Yang lain sudah hafal. Aku malu."},
{who:"narasi",text:"Dipanggil Kak membuat Mikayla kaget sebentar. Ia masih kelas enam, masih sering lupa penghapus, tetapi bagi anak yang lebih kecil ia adalah penari yang lebih dulu datang dan terlihat tahu segalanya."},
{who:"Mikayla",text:"Aku juga pernah bingung di bagian itu. Kita coba pelan tanpa musik ya. Jepitnya nanti kita cari bareng, jepit memang suka petak umpet."},
{who:"Kak Lia",text:"Kayla, temani sebentar ya. Ingat, kamu membantu, bukan menggantikan Kakak. Kalau capek, bilang."},
{who:"Mikayla",text:"Iya, Kak. Sebentar saja, yang ringan."},
{who:"narasi",text:"Mikayla menunjukkan hitungan dengan sabar, tidak menarik tangan anak itu, tidak tertawa saat ia salah arah. Ia teringat bagaimana Rani dan Salsa menemaninya, dan bagaimana Kak Lia tidak pernah membuat pertanyaan terasa bodoh."},
{who:"Anggota",text:"Oh, jadi napasnya di sini. Aku dari tadi nahan napas."},
{who:"Mikayla",text:"Nah itu. Aku dulu juga gitu. Bahu turun, napas, baru muter. Pelan saja."},
{who:"narasi",text:"Peralihan itu akhirnya masuk, belum bersih tetapi masuk. Wajah anak itu berubah seperti lampu kecil dinyalakan. Mikayla merasakan gembira yang berbeda dari gembira tampil: gembira melihat orang lain berani mencoba lagi."},
{choice:{prompt:"Anggota kecil itu meminta Mikayla mengajarinya semua tarian sore ini juga.",options:[
{text:"Membantu secukupnya lalu mengembalikannya ke Kak Lia",arah:"sehat",effects:{kelompok:5,pelatih:3,mental:3},flag:"x09_bantu_adik",response:[{who:"Mikayla",text:"Hari ini satu bagian dulu ya. Sisanya sama Kak Lia dan latihan berikutnya. Aku juga harus jaga tenagaku."},{who:"Anggota",text:"Oke. Makasih, Kak Mikayla."},{who:"narasi",text:"Mikayla tersenyum mendengar panggilan itu. Tanggung jawab kecil ternyata juga berarti tahu batas membantu."}]},
{text:"Mengajari terus sampai ia sendiri kelelahan",arah:"paksa",effects:{stamina:-4,fisik:-2,kelompok:2},response:[{who:"narasi",text:"Niat baik Mikayla berubah menjadi lelah yang ia sembunyikan di balik senyum. Kak Lia akhirnya menghentikan mereka berdua."},{who:"Kak Lia",text:"Membantu itu bagus, Kayla. Menghabiskan diri bukan syaratnya."},{who:"Mikayla",text:"Iya, Kak. Aku kebawa senang dipanggil Kak."}]},
{text:"Menolak karena merasa belum pantas mengajari siapa pun",arah:"abaikan",effects:{kelompok:-2,mental:-2},response:[{who:"Mikayla",text:"Aku nggak bisa ngajarin. Aku sendiri masih sering salah."},{who:"Kak Lia",text:"Kamu tidak harus sempurna untuk menemani sebentar. Tapi kalau kamu lelah, bilang lelah, bukan bilang tidak pantas."},{who:"narasi",text:"Mikayla mengangguk. Ia akhirnya duduk di dekat anak itu dan membantu mencari jepit, langkah kecil yang tetap berarti."}]}
]}},
{who:"narasi",text:"Jepit itu ketemu di dalam sepatu, seperti semua jepit sanggar punya perjanjian rahasia. Anak kecil itu tertawa. Mikayla pulang dengan perasaan bahwa kelas enam memberinya peran baru, pelan-pelan, tanpa upacara."}
]},
{bg:"hujan",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"netral"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Suatu sore hujan turun tepat saat latihan selesai. Anak-anak sanggar berkerumun di teras, menatap air yang memantul di jalan. Ada yang dijemput, ada yang menunggu reda, ada Salsa yang menganggap hujan adalah alasan resmi untuk jajan bakso."},
{who:"Salsa",text:"Hujan begini kalau nggak bakso, tubuh kita bingung. Ini ilmu pengetahuan."},
{who:"Rani",text:"Ilmu pengetahuan versi perutmu."},
{who:"Mikayla",text:"Aku bawa payung, tapi Ibu bilang kalau hujan besar tunggu saja. Kita jajan yang dekat sini, jangan jalan jauh."},
{who:"narasi",text:"Warung kecil di sebelah sanggar penuh uap bakso dan teh hangat. Mereka duduk rapat, tas dijaga agar tidak basah, selendang sudah aman di dalam. Di luar, Jakarta berbau tanah basah dan aspal."},
{who:"Rani",text:"Kelas enam capek ya. Sekolah ngomongin ujian, sanggar latihan, di rumah ditanya PR. Aku pengin jadi kucing pasar sehari."},
{who:"Mikayla",text:"Kucing pasar juga harus jaga kios. Hidup memang berat."},
{who:"Salsa",text:"Tapi kita masih bisa bakso. Berarti belum kalah."},
{who:"narasi",text:"Mereka membicarakan SMP yang belum jelas, teman yang mungkin berpisah sekolah, dan ketakutan kecil yang selama ini hanya berputar di kepala masing-masing. Hujan membuat percakapan terasa aman, seperti dunia memberi mereka jeda."},
{who:"Mikayla",text:"Kalau nanti SMP kita beda, sanggarnya tetap bareng nggak ya?"},
{who:"Rani",text:"Semoga. Kalau jadwalnya susah, kita atur. Persahabatan juga perlu jadwal, kata Mikayla kelas enam."},
{choice:{prompt:"Hujan belum reda dan bakso mereka hampir habis.",options:[
{text:"Menunggu reda sambil mengabari Ibu dan berbagi cerita",arah:"sehat",effects:{kelompok:4,ibu:3,mood:3},flag:"x09_hujan_bareng",response:[{who:"narasi",text:"Mikayla mengabari Ibu bahwa ia aman di warung sebelah sanggar. Mereka menunggu tanpa gelisah, membagi kerupuk terakhir dengan adil yang sangat diperdebatkan."},{who:"Chevyta",text:"Bagus sudah kabari. Ibu jemput kalau hujannya tidak reda juga."},{who:"Mikayla",text:"Iya, Bu. Kami nggak nekat."}]},
{text:"Menerobos hujan supaya cepat sampai rumah",arah:"paksa",effects:{fisik:-2,stamina:-2,ibu:-2},response:[{who:"Mikayla",text:"Lari saja yuk, dekat kok."},{who:"Salsa",text:"Kayla, payungmu satu, kita bertiga, tas kita banyak. Itu bukan rencana, itu adegan basah."},{who:"narasi",text:"Mikayla duduk lagi. Kadang teman adalah rem yang lebih baik daripada niat sendiri."}]},
{text:"Diam dan cemas memikirkan PR yang belum selesai",arah:"abaikan",effects:{stres:3,mood:-2},response:[{who:"narasi",text:"Bakso di depan Mikayla mendingin sementara kepalanya menghitung PR, ulangan, dan jam tidur. Rani mendorong gelas teh ke arahnya."},{who:"Rani",text:"PR-nya nggak akan selesai karena kamu menatap hujan. Makan dulu."},{who:"Mikayla",text:"Iya. Kepalaku suka mendahului badanku."}]}
]}},
{who:"narasi",text:"Hujan akhirnya mengecil menjadi gerimis. Mereka berjalan hati-hati menghindari genangan, tertawa setiap ada yang hampir salah injak. Sore biasa itu akan Mikayla ingat lebih lama daripada banyak hari yang sibuk."}
]},
{bg:"dapur",chars:[{id:"mikayla-sd",pos:"kiri",expr:"lelah"},{id:"chevyta",pos:"kanan",expr:"netral"}],lines:[
{who:"narasi",text:"Malam di rumah, Mikayla membantu Ibu menyiapkan makan malam. Tugasnya mencuci sayur, menata piring, dan memastikan nasi tidak lupa dinyalakan. Tanggung jawab kecil yang kalau dilupakan bisa membuat seluruh rumah menunggu."},
{who:"Chevyta",text:"Kamu sudah bisa diandalkan di dapur. Dulu kamu cuma datang waktu bau gorengan."},
{who:"Mikayla",text:"Sekarang aku datang sebelum gorengan, Bu. Itu namanya perkembangan karakter."},
{who:"Chevyta",text:"Perkembangan karakter yang tetap mengambil gorengan pertama."},
{who:"narasi",text:"Mereka makan sambil membicarakan minggu itu: latihan soal, sanggar, hujan dan bakso, anak kecil yang jepitnya hilang. Ibu mendengarkan tanpa mengubah setiap cerita menjadi pelajaran. Mikayla menghargai itu."},
{who:"Mikayla",text:"Bu, aku kadang takut kelas enam ini cepat banget. Tiba-tiba ujian, tiba-tiba lulus, tiba-tiba SMP. Aku belum siap jadi besar."},
{who:"Chevyta",text:"Kamu tidak harus siap untuk semuanya malam ini. Siap itu dibangun pelan-pelan, seperti kamu kembali menari dulu. Satu tanggung jawab kecil, satu bab pelajaran, satu hari."},
{who:"narasi",text:"Mikayla menatap jadwal di kulkas. Kotak-kotaknya kini punya warna untuk sekolah, sanggar, keluarga, dan kosong. Jadwal itu tidak lagi terlihat seperti lomba. Jadwal itu terlihat seperti hidup anak kelas enam yang dijaga."},
{who:"narasi",text:"Ia teringat anggota kecil di sanggar dan rasa senang saat membantunya secukupnya. Menjadi lebih besar ternyata tidak hanya berarti ujian yang lebih sulit.",jika:"x09_bantu_adik"},
{who:"Mikayla",text:"Kalau nanti aku harus fokus ujian dan kurangi sanggar, Ibu temani ngomong ke Kak Lia ya? Aku takut sedih."},
{who:"Chevyta",text:"Ibu temani. Kita belum tahu bentuknya bagaimana, jadi malam ini tidak usah kita sedihkan duluan. Yang jelas keputusan besar tidak kamu tanggung sendiri."},
{choice:{prompt:"Makan malam selesai dan besok masih hari sekolah biasa.",options:[
{text:"Membereskan piring, menyiapkan tas, dan tidur tepat waktu",arah:"sehat",effects:{ibu:4,tidur:5,fokus:3},flag:"x09_malam_rapi",response:[{who:"narasi",text:"Piring dicuci, tas dicek, seragam disiapkan. Mikayla masuk kamar dengan kepala yang tidak terlalu ramai."},{who:"Chevyta",text:"Selamat tidur, anak kelas enam."},{who:"Mikayla",text:"Selamat tidur, Bu. Besok biasa saja ya."},{who:"Chevyta",text:"Biasa yang baik."}]},
{text:"Belajar tambahan sampai larut karena takut tertinggal",arah:"paksa",effects:{tidur:-4,stres:3,fokus:-2},response:[{who:"narasi",text:"Buku yang dibuka dalam keadaan mengantuk hanya memberi Mikayla rasa bersalah baru. Ibu mengetuk pintu dan menggeleng."},{who:"Chevyta",text:"Tidur juga persiapan ujian, Kayla."},{who:"Mikayla",text:"Iya. Aku tahu, cuma kadang lupa kalau lagi takut."}]},
{text:"Membiarkan tas berantakan dan langsung bermain",arah:"abaikan",effects:{fokus:-3,ibu:-1,mood:1},response:[{who:"Chevyta",text:"Besok pagi jangan salahkan tasnya kalau ada yang ketinggalan."},{who:"Mikayla",text:"Iya, Bu, sebentar lagi aku bereskan."},{who:"narasi",text:"Sebentar lagi itu akhirnya benar-benar dilakukan, meski dengan menggerutu. Kelas enam tidak menghapus gerutuan."}]}
]}},
{who:"narasi",text:"Lampu dapur dimatikan. Rumah masuk ke bunyi malam yang akrab. Mikayla tidur tanpa tahu apa yang akan dibawa bulan-bulan berikutnya, dan ketidaktahuan itu malam ini tidak menakutkan. Ia punya rutinitas, teman, ibu, dan badan yang ia jaga lebih baik."}
]},
{bg:"kelas-sd",chars:[{id:"mikayla-sd",pos:"kiri",expr:"netral"},{id:"rani",pos:"tengah",expr:"netral"},{id:"guru",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Giliran piket sudut baca datang pada hari ketika rak kelas terlihat seperti habis dilewati angin. Buku cerita tercampur dengan kamus, majalah anak terlipat di bawah atlas, dan seseorang meninggalkan pembatas buku berupa bungkus permen yang sudah sangat rata."},
{who:"Rani",text:"Ini bukan sudut baca. Ini tempat buku-buku menyerah."},
{who:"Mikayla",text:"Kita rapikan menurut jenisnya saja. Cerita di sini, pengetahuan di sana, yang rusak kita pisahkan buat Ibu Guru. Jangan semua kamu tumpuk biar kelihatan cepat."},
{who:"Rani",text:"Kamu galak kalau soal rak."},
{who:"Mikayla",text:"Aku cuma nggak mau besok kita bereskan lagi dari awal."},
{who:"narasi",text:"Mereka bekerja sambil kelas mulai kosong. Mikayla memeriksa sampul yang lepas dan mencatat buku yang belum kembali, Rani mengurutkan majalah dan sesekali berhenti membaca judul yang menarik. Tanggung jawab kecil ternyata tetap butuh kesabaran, terutama kalau teman piketmu mudah terdistraksi oleh gambar dinosaurus."},
{who:"Guru",text:"Terima kasih ya. Sudut baca ini kelihatan sepele, tapi kalau rapi, anak-anak lebih mau mengambil buku. Kalian sedang menjaga kebiasaan kelas."},
{who:"Mikayla",text:"Bu, ada dua buku yang sampulnya rusak. Aku taruh di meja Ibu, tidak aku lem sendiri takut malah lengket semua."},
{who:"Guru",text:"Bagus. Tahu kapan harus minta bantuan juga bagian dari tanggung jawab."},
{who:"narasi",text:"Mikayla menatap rak yang akhirnya bisa dibaca judul-judulnya. Tidak ada tepuk tangan untuk piket. Hanya kelas yang lebih enak dilihat dan teman-teman yang besok bisa menemukan buku tanpa mengacak-acak semuanya."},
{who:"Rani",text:"Kita pahlawan tanpa jubah. Jubahnya mungkin tertinggal di sudut baca juga."},
{choice:{prompt:"Piket hampir selesai, tetapi satu buku belum ditemukan dari daftar.",options:[
{text:"Mencatatnya dengan jujur dan melapor kepada guru",arah:"sehat",effects:{fokus:3,mental:2,kelompok:2},flag:"x09_piket_jujur",response:[{who:"Mikayla",text:"Bu, satu buku belum ketemu. Sudah kami cari di rak dan kolong meja. Aku tulis di catatan piket ya."},{who:"Guru",text:"Iya, terima kasih. Besok kita tanya kelas sama-sama. Yang penting tidak ditutupi."},{who:"narasi",text:"Mikayla menulis judulnya dengan rapi. Masalah kecil yang dicatat terasa jauh lebih ringan daripada masalah kecil yang disembunyikan."}]},
{text:"Mencari terus sampai melewatkan waktu pulang dan makan",arah:"paksa",effects:{stamina:-3,stres:2,kenyang:-2},response:[{who:"narasi",text:"Mikayla membuka setiap tumpukan lagi sampai perutnya berbunyi. Rani akhirnya menahan tangannya."},{who:"Rani",text:"Bukunya nggak akan ketemu lebih cepat karena kamu lapar. Lapor saja."},{who:"Mikayla",text:"Iya. Aku lagi-lagi mau semua beres olehku."}]},
{text:"Pura-pura daftarnya lengkap supaya cepat pulang",arah:"abaikan",effects:{fokus:-2,mental:-2},response:[{who:"narasi",text:"Pensil Mikayla berhenti di atas kotak centang. Ia tahu buku itu belum ada, dan centang palsu hanya memindahkan masalah ke orang berikutnya."},{who:"Mikayla",text:"Nggak jadi. Kita tulis belum ketemu saja."},{who:"Rani",text:"Nah, piket jujur memang lebih lama semenit."}]}
]}},
{who:"narasi",text:"Mereka mematikan kipas kelas dan berjalan keluar bersama Ibu Guru. Mikayla membawa rasa puas yang tenang. Kelas enam mengajarinya bahwa dipercaya bukan hanya soal tampil di depan, melainkan juga soal membereskan hal kecil ketika tidak ada yang menonton."}
]},
{bg:"sanggar-sore",chars:[{id:"mikayla-sd",pos:"kiri",expr:"senang"},{id:"rani",pos:"tengah",expr:"senang"},{id:"salsa",pos:"kanan",expr:"senang"}],lines:[
{who:"narasi",text:"Sore latihan berikutnya berjalan seperti sore-sore baik lainnya. Kipas sanggar berputar, seseorang kehilangan peniti, Rani dan Salsa berdebat soal karet rambut, dan Kak Lia mengingatkan semua orang untuk minum sebelum haus sekali."},
{who:"Kak Lia",text:"Hari ini kita rapikan yang sudah kalian kenal. Tidak ada yang perlu membuktikan apa-apa. Yang rapi itu yang bernapas, mendengar musik, dan menjaga teman di sebelahnya."},
{who:"Mikayla",text:"Kak, itu kedengarannya kayak pelajaran hidup."},
{who:"Kak Lia",text:"Tari memang sering begitu. Kalian saja yang baru sadar."},
{who:"narasi",text:"Mikayla menari di antara teman-temannya. Ia kelas enam sekarang, lebih tinggi sedikit, lebih sabar sedikit, dan jauh lebih jujur soal lelah. Gerakannya tidak sempurna setiap hitungan, tetapi ia tahu cara kembali ke musik tanpa panik."},
{who:"Rani",text:"Kamu kelihatan senang hari ini."},
{who:"Mikayla",text:"Aku senang. Sekolah lagi padat, tapi di sini aku ingat aku suka nari. Bukan cuma suka dipuji, bukan cuma takut ketinggalan. Suka narinya."},
{who:"Salsa",text:"Itu penting. Kalau cuma takut, capeknya dobel."},
{who:"narasi",text:"Sesudah latihan, mereka duduk di teras membagi jeruk dan membicarakan PR besok. Tidak ada kabar besar sore itu. Tidak ada pengumuman yang mengubah hidup. Hanya anak-anak kelas enam yang lelah wajar, kenyang secukupnya, dan masih bisa tertawa."},
{who:"narasi",text:"Mikayla menatap selendangnya yang terlipat rapi di tas. Ia tidak tahu panggung apa lagi yang menunggunya, atau seberapa sunyi masa ujian nanti. Yang ia tahu, ia ingin sampai ke sana dengan badan yang sehat dan teman-teman yang tetap di sebelahnya."},
{who:"Mikayla",text:"Pulang yuk. Aku harus tidur tepat waktu. Anak kelas enam yang bertanggung jawab."},
{who:"Rani",text:"Jangan lupa penghapusmu."},
{who:"Mikayla",text:"Itu bagian tersulitnya."},
{who:"narasi",text:"Mereka berjalan pulang di bawah langit sore yang biasa saja. Dan justru karena biasa, sore itu berharga: bukti bahwa hidup Mikayla tidak hanya terdiri dari cedera, ujian, dan panggung besar, melainkan juga hari-hari baik yang dijaga pelan-pelan."}
]}
]}
];
