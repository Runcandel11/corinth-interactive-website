// JANGAN MENDAKI SETELAH SENJA — Chapter 15 (Jalan Pulang) & 16 (Puncak Terakhir)
// Corinth Interactive. Kontrak data: docs/SPEC.md
window.JMSS_STORY=(window.JMSS_STORY||[]).concat([

// ================= CHAPTER 15 — JALAN PULANG =================
{id:"c15s01",ch:15,title:"Pagi di Bivak Batu",bg:"bivak-sungai",time:"pagi",weather:"kabut",sound:"sungai",chars:[["dimas","lelah","tengah"],["kirana","lelah","kanan"],["arga","tegang","kiri"]],lines:[
["","Pagi datang tanpa warna. Di bawah ceruk batu tempat Dimas bertahan, kabut menempel pada permukaan sungai seperti kapas basah, dan tidak ada satu pun dari kami yang benar-benar tidur."],
["","Kirana membuka balutan pergelangan kaki Dimas dengan gerakan perawat yang sudah terlalu sering menahan panik. Bengkaknya tidak bertambah. Itu kabar terbaik yang kami punya, dan kami menerimanya seperti hadiah besar."],
["dimas","Secara ilmiah, kaki gue sekarang punya detak jantung sendiri. Kalau nanti dia minta KTP, tolong jangan dikasih."],
["","Tidak ada yang tertawa keras. Tapi Natasya tersenyum sambil menangis sedikit, dan itu cukup. Humor Dimas yang asli selalu datang terlambat setengah detik, setelah ia memastikan semua orang masih bisa mendengarnya."],
["arga","Inventaris. Sekarang. Semua keluarin sisa makanan, air, baterai. Nggak ada yang nyimpen buat jaga-jaga sendiri."],
["","Di atas matras yang lembap terkumpul hasilnya: dua bungkus mi instan, segenggam beras, empat keping biskuit yang sudah lunak, satu cokelat patah, dan air minum yang bila dituang jadi satu tidak sampai dua botol."],
["raka","Kita seharusnya sudah turun dua hari lalu. Logistik ini bukan untuk mendaki lagi. Ini untuk satu kali jalan pulang, kalau jalannya benar."],
["kamu","Berarti nggak ada ruang buat salah jalur lagi. Kita putuskan sekali, lalu kita jalan sampai selesai."]],
choices:[
{t:"Bagi makanan rata sekarang, sisakan sedikit untuk malam",fx:{percaya:2,makanan:-1,stamina:2},reply:[
["","Mi diremas dan dibagi enam di atas tutup panci. Tidak ada yang protes soal remah yang lebih besar, dan justru kesopanan kecil itu yang membuatku takut; kami sudah terlalu lelah untuk jadi diri sendiri."],
["kirana","Makan pelan-pelan. Yang mual bilang. Kita butuh gula di darah, bukan keberanian kosong."]]},
{t:"Berikan porsi lebih ke Dimas dan Kirana",fx:{percaya:2,rel_dimas:2,rel_kirana:2,stamina:-1},reply:[
["dimas","{nama}, gue cedera, bukan lagi ulang tahun. Tapi... makasih. Serius."],
["","Kirana menerima cokelat itu tanpa membantah, lalu diam-diam mematahkan separuhnya dan menyelipkannya ke saku jaketku saat ia pikir aku tidak melihat."]]},
{t:"Simpan hampir semuanya, jalan dulu selagi terang",fx:{stamina:-2,percaya:-1,makanan:1},reply:[
["arga","Badan kosong bikin orang salah ambil keputusan. Tapi terang ini mungkin nggak lama. Oke. Setengah biskuit tiap orang, sisanya kunci."],
["","Kami mengunyah sambil berkemas. Rasa manisnya hilang sebelum tenda darurat selesai dilipat, dan perutku tetap berbunyi seperti ada yang mengetuk dari dalam."]]}]},

{id:"c15s02",ch:15,title:"Hitungan Sebelum Bergerak",bg:"bivak-sungai",time:"pagi",weather:"kabut",sound:"sungai",chars:[["natasya","tegang","kanan"],["raka","tegang","kiri"]],lines:[
["","Sebelum berangkat, Natasya berjongkok di lumpur tepi sungai. Semalam hujan gerimis meratakan tanah di sekitar bivak, dan pagi ini jejak sepatu kami tercetak jelas seperti halaman yang baru dibuka."],
["natasya","Jangan ada yang gerak dulu. Serius. Kaki kalian diam di tempat."],
["","Ia menghitung dengan ujung ranting, tidak menyentuh lumpurnya. Jejak sepatu bot Arga. Sol lari Raka. Sepatu biru Dimas hanya sebelah, karena kaki satunya tidak menapak. Jaket kuningnya bergetar halus, bukan karena dingin."],
["natasya","Ada satu pola lagi. Mengitari bivak. Tiga kali. Berhenti di sini, persis di belakang tempat {nama} tidur."],
["raka","Sepatunya?"],
["natasya","Model lama. Solnya rata di tumit. Dan lumpurnya kering di dalam cetakan, padahal tanah di sekelilingnya basah. Kayak yang jalan semalam nggak pernah benar-benar kena hujan."],
["","Aku menatap jarak antara jejak itu dan matrasku. Kurang dari satu meter. Semalam aku terbangun sekali karena merasa ada yang bernapas terlalu dekat, lalu meyakinkan diri itu suara sungai."]],
choices:[
{t:"Sebut nama lengkap enam orang yang ada, satu per satu",fx:{percaya:2,petunjuk:1,kewarasan:1},flags:{tolak_ketujuh:1},reply:[
["kamu","Arga Pradipta. Natasya Larasati. Dimas Aditya. Raka Mahesa. Kirana Ayu. Dan aku. Enam. Yang lain nggak dihitung."],
["","Setiap nama dijawab oleh pemiliknya dengan anggukan, bukan suara. Kabut di atas sungai bergerak pelan, seperti sesuatu yang baru saja kehilangan tempat untuk berdiri."]]},
{t:"Minta Natasya memotret jejak itu dengan kamera film",fx:{petunjuk:2,baterai:0},flags:{kamera_film:1},reply:[
["","Rana kamera film berbunyi mekanis dan jujur. Natasya memotret jejak, lalu kami berenam, tanpa meminta siapa pun tersenyum."],
["natasya","Digital bisa ditipu cahaya. Film cuma nyatet apa yang kena dia. Kalau nanti hitungannya berubah, kita punya saksi yang nggak bisa diajak ngobrol."]]},
{t:"Jangan dibahas. Kita jalan sekarang",fx:{takut:2,kewarasan:-1,percaya:-1},reply:[
["arga","Setuju. Setiap menit kita ngomongin dia, dia dapat tempat di kepala kita. Ransel naik."],
["","Kami pergi tanpa menoleh. Tapi selama seratus langkah pertama, aku bisa mendengar semua orang menghitung langkahnya sendiri dalam hati, memastikan tidak ada langkah ketujuh yang ikut."]]}]},

{id:"c15s03",ch:15,title:"Dua Jalan",bg:"sungai",time:"pagi",weather:"kabut",sound:"sungai",chars:[["arga","tegang","kiri"],["raka","tegang","kanan"],["kirana","takut","tengah"]],cg:"cg-sungai",lines:[
["","Dua ratus meter dari bivak, hutan menawarkan dua jawaban sekaligus. Di kanan, pita penanda oranye yang masih baru terikat rapi di batang pinus, naik ke punggungan yang terlihat kering dan masuk akal."],
["","Di kiri, sungai turun di antara batu hitam dan akar, sempit, licin, tanpa satu pun tanda manusia. Airnya tidak menjanjikan apa-apa selain satu hukum yang tidak bisa dipalsukan: ia selalu mencari tempat yang lebih rendah."],
["arga","Penanda itu standar jalur. Warna, simpul, jaraknya benar. Kalau itu jalur resmi, kita bisa di pos dua sebelum siang."],
["raka","Kemarin penanda yang sama nganter kita ke pohon yang sama tiga kali. Arsip 1998 bilang tim Bima terus ngikutin tanda yang 'selalu terlihat baru'. Kata-kata persisnya begitu."],
["kirana","Ibu pernah bilang sekali, waktu aku kecil dan dia kira aku tidur. 'Kalau gunung ngasih jalan yang terlalu gampang, jangan diambil.' Aku kira itu cuma omongan orang tua."],
["","Semua menatapku. Bukan karena aku paling tahu, tapi karena sejak awal akulah yang melerai, dan orang yang lelah akan menyerahkan keputusan pada siapa pun yang masih sanggup mengucapkannya dengan tenang."]],
choices:[
{t:"Kita ikuti sungai. Air tidak bisa berbohong soal turun",fx:{percaya:2,petunjuk:1,stamina:-1},flags:{ikuti_sungai:1},reply:[
["kamu","Penanda bisa dipindah. Pohon bisa kelihatan sama. Tapi sungai ini turun, dan desa ada di bawah. Kita basah, kita lambat, tapi kita nggak muter."],
["","Arga menatap pita oranye itu lama sekali, seperti menatap pintu yang ia tahu tidak boleh dibuka. Lalu ia mengangguk dan turun pertama ke air, mengulurkan tangan untuk Dimas."]]},
{t:"Coba penanda itu seratus langkah, buktikan dulu",fx:{stamina:-3,takut:2,petunjuk:1},flags:{ikuti_sungai:0},reply:[
["","Seratus langkah menjadi tiga ratus karena jalurnya terasa benar. Lalu pinus dengan bekas sayatan lama muncul di depan kami, sayatan yang sudah kami lewati kemarin dan kemarinnya lagi."],
["arga","Cukup. Cukup. Balik ke sungai. Dan nggak ada yang bilang 'kan udah dibilang', termasuk gue ke diri gue sendiri."]]},
{t:"Tanya kompas dan peta lama Raka sebelum memutuskan",fx:{petunjuk:2,percaya:1},flags:{ikuti_sungai:1},reply:[
["","Jarum kompas berputar pelan lalu berhenti, menunjuk arah yang berlawanan dengan matahari yang samar. Raka membentangkan salinan peta lama di atas batu; garis sungai adalah satu-satunya garis yang tidak pernah digambar ulang."],
["raka","Jalur diganti tiap generasi. Sungai nggak. Kalau kita mau keluar dari cerita orang lain, kita ikuti yang paling tua."]]}]},

{id:"c15s04",ch:15,title:"Air yang Ingat Turun",bg:"sungai",time:"siang",weather:"berawan",sound:"sungai",chars:[["dimas","lelah","tengah"],["arga","lelah","kiri"],["natasya","lelah","kanan"]],lines:[
["","Sungai tidak memberi kami jalan, hanya arah. Kami berjalan di air setinggi mata kaki, memanjat batu yang licin oleh lumut, dan dua kali harus memutar lewat tebing kecil karena arus terlalu dalam."],
["","Dimas dipapah bergantian. Setiap kali kaki cederanya tersentuh batu, napasnya berhenti setengah detik, lalu ia mengeluarkan lelucon yang semakin pendek. Pada jam kedua, leluconnya tinggal satu kata."],
["dimas","Mantap."],
["natasya","Itu bukan lelucon, Dim."],
["dimas","Itu lelucon versi hemat baterai. Kita semua lagi hemat, kan."],
["","Arga memikul dua ransel sekaligus dan menolak diganti sampai bahunya gemetar terlihat. Raka berjalan paling belakang, sesekali berhenti untuk memastikan tidak ada yang mengikuti di tikungan yang baru kami lewati."],
["","Anehnya, untuk pertama kali dalam dua hari, hutan terasa hanya hutan. Ada kicau burung yang tidak mengulang pola yang sama. Ada capung. Ada bau tanah basah yang biasa saja, dan kebiasaan itu terasa mewah."],
["kirana","Denger nggak? Nggak ada yang manggil. Dari tadi nggak ada yang manggil."],
["","Tidak ada yang menjawab dengan lega. Kami semua sudah belajar bahwa hutan ini mendengarkan kalimat seperti itu."]]},

{id:"c15s05",ch:15,title:"Botol Terakhir",bg:"sungai",time:"siang",weather:"berawan",sound:"sungai",chars:[["kirana","tegang","tengah"],["raka","lelah","kanan"]],lines:[
["","Kami berhenti di kolam kecil tempat arus melambat. Air minum tinggal sepertiga botol, dan sungai di depan kami jernih dengan cara yang membuat orang haus lupa pada bakteri."],
["kirana","Kita bisa rebus. Kompor masih ada gas sedikit. Tapi kalau gas habis sekarang, malam ini nggak ada air panas, dan air panas itu yang bikin badan nggak drop."],
["raka","Tablet penjernih tinggal dua. Di arsip pendakian lama, sungai ini dipakai pos-pos bawah. Tapi itu 1998, dan aku nggak mau kita jadi catatan kaki berikutnya."],
["","Tangan Dimas gemetar saat memegang botol. Bukan hanya karena sakit. Dehidrasi membuat orang dewasa terlihat seperti anak yang baru bangun dari demam."],
["kamu","Kita nggak akan sampai bawah kalau kita tumbang di sini. Pilih yang paling kecil risikonya, bukan yang paling berani kedengarannya."]],
choices:[
{t:"Rebus air sungai sekarang, hemat gas sisanya",fx:{air:3,kesehatan:1,stamina:1},reply:[
["","Kami menunggu air mendidih seperti menunggu keputusan pengadilan. Uapnya naik lurus, tanpa kabut yang ikut campur, dan Kirana menghitung satu menit penuh dengan suara pelan."],
["kirana","Minum. Semua. Yang bilang nggak haus justru minum paling dulu."]]},
{t:"Pakai tablet penjernih, simpan gas untuk malam",fx:{air:2,petunjuk:0},reply:[
["","Airnya terasa seperti kolam renang yang menyesal. Tapi botol-botol terisi, dan untuk sementara kami bisa berpura-pura logistik masih berpihak pada kami."],
["dimas","Rasanya kayak kenangan buruk. Tapi kenangan buruk yang menghidrasi. Gue terima."]]},
{t:"Minum langsung dari arus yang paling deras",fx:{air:3,kesehatan:-2,takut:1},reply:[
["","Dinginnya memukul gigi dan membuat kepala jernih sesaat. Kirana tidak melarang lagi; ia hanya mencatat jamnya di buku kecil, seperti perawat yang tahu gejala bisa datang terlambat."],
["kirana","Kalau perut kalian bunyi aneh malam ini, jangan sok kuat. Bilang."]]}],
hotspots:[
{id:"batu-ukir",label:"Batu datar di tepi kolam",x:28,y:68,lines:[
["","Di batu datar itu ada goresan lama, hampir hilang oleh air: enam garis tegak, lalu satu garis ketujuh yang digores lebih dalam dan miring, seperti ditambahkan oleh tangan yang berbeda."],
["raka","Bukan tanda jalur. Ini hitungan hari. Atau hitungan orang. Aku nggak tahu mana yang lebih buruk."]],fx:{petunjuk:1}},
{id:"kaleng-lama",label:"Kaleng berkarat di sela akar",x:74,y:60,lines:[
["","Kaleng sarden dengan label yang sudah jadi bubur kertas. Di dasarnya, cetakan tahun masih terbaca: 1998. Seseorang makan di sini, di kolam yang sama, dan memutuskan untuk terus berjalan."],
["kamu","Mereka juga sampai sini. Berarti sungai memang jalan yang benar. Mereka cuma nggak menyelesaikannya."]],fx:{petunjuk:1,kewarasan:1}}]},

{id:"c15s06",ch:15,title:"Suara di Seberang",bg:"hutan-kabut",time:"siang",weather:"kabut",sound:"sungai",chars:[["kirana","takut","tengah"],["natasya","takut","kanan"]],subtitle:"[suara perempuan memanggil dari seberang sungai]",lines:[
["","Kabut turun lagi tanpa peringatan, bukan dari langit, melainkan naik dari air. Dalam lima menit seberang sungai hilang, dan dunia menyempit jadi batu tempat kami berdiri."],
["ketujuh","Kirana. Kirana, sini. Ibu di sini."],
["","Suara itu lembut dan tepat. Bukan suara monster. Suara ibu yang menemukan anaknya di keramaian pasar, lega dan sedikit marah karena cemas. Kirana membeku dengan satu kaki di air."],
["kirana","Itu... itu suara Ibu. {nama}, itu beneran suara Ibu."],
["raka","Ibumu di kota. Ibumu nggak pernah naik lagi sejak 1998. Kamu sendiri yang bilang."],
["ketujuh","Kirana Ayu. Jangan dengerin mereka. Sini, Nak. Jalannya lewat sini."],
["","Ia tahu nama lengkapnya. Tentu saja ia tahu; kami sendiri yang mengucapkannya pagi ini, keras-keras, di tepi sungai yang sama. Hutan ini tidak menciptakan apa-apa. Ia hanya mengembalikan apa yang kami berikan, dengan urutan yang salah."]],
choices:[
{t:"Pegang tangan Kirana. Jangan ada yang menjawab",fx:{percaya:3,rel_kirana:3,kewarasan:1},flags:{dengar_kirana:1},reply:[
["kamu","Lihat aku. Bukan ke sana. Ibumu pulang karena dia nggak jawab. Sekarang giliranmu buat pulang dengan cara yang sama."],
["","Kirana menggenggam tanganku sampai kukunya meninggalkan bekas. Suara itu memanggil dua kali lagi, semakin mirip, lalu pada panggilan ketiga ada yang meleset: ia menyebut nama Kirana dengan jeda di tempat yang tidak pernah ada."]]},
{t:"Tiup peluit logam Kirana, lawan suara dengan suara",fx:{petunjuk:2,percaya:1,takut:-1},flags:{peluit_sari:1},reply:[
["","Peluit itu berbunyi nyaring dan tua, nada yang tidak enak didengar manusia. Suara di seberang berhenti di tengah nama, seperti rekaman yang talinya ditarik."],
["kirana","Ibu selalu bawa peluit ini ke mana-mana. Aku kira buat keamanan di jalan. Mungkin memang buat keamanan. Cuma bukan di jalan."]]},
{t:"Jawab sekali, tanya sesuatu yang hanya ibunya tahu",fx:{takut:3,kewarasan:-2,petunjuk:1},flags:{jawab_panggilan:1},reply:[
["kamu","Kalau Ibu, sebut nama kucing Kirana waktu kecil!"],
["","Hening. Lalu suara itu tertawa kecil, persis tawa Kirana sendiri, dan berkata nama yang benar. Karena Kirana pernah menceritakannya di tenda, dua malam lalu, kepada gelap yang kami kira kosong."]]}]},

{id:"c15s07",ch:15,title:"146.520",bg:"punggungan",time:"sore",weather:"berawan",sound:"angin",chars:[["raka","tegang","kiri"],["arga","tegang","tengah"]],puzzle:"radio_frekuensi",lines:[
["","Sore hari sungai berbelok di bawah punggungan batu yang terbuka. Untuk pertama kalinya langit terlihat utuh, dan radio genggam kami yang sejak kemarin hanya berdesis tiba-tiba menangkap sesuatu yang berirama."],
["raka","Frekuensi lama pos. 146.520. Di arsip, itu frekuensi relawan SAR 1998. Jalur resmi sekarang pakai yang lain, tapi Pak Wiryawan... orang tua nggak gampang ganti kebiasaan."],
["arga","Baterai radio tinggal satu batang. Kita punya mungkin tiga kali kirim. Jadi nggak ada coba-coba. Atur yang benar, lalu ngomong pendek."],
["","Tanganku gemetar memutar kenop. Desisnya berubah-ubah seperti napas. Di antara gelombang kosong ada potongan musik, percakapan sopir truk yang jauh, lalu sunyi yang bersih."],
["natasya","{nama}. Pelan-pelan. Kayak ngedit video. Satu frame sekali jalan."],
["","Aku teringat pekerjaanku di kota, menggeser garis waktu frame demi frame mencari kedipan mata yang tepat. Hutan ini juga soal ketepatan. Satu angka meleset, dan kami hanya bicara pada kabut."]]},

{id:"c15s07b",ch:15,title:"Menunggu di Frekuensi Lama",bg:"punggungan",time:"sore",weather:"berawan",sound:"angin",chars:[["raka","tegang","kiri"],["natasya","lelah","kanan"],["dimas","lelah","tengah"]],subtitle:"[desis radio dan angin punggungan]",lines:[
["","Frekuensi itu terkunci, tapi tidak ada yang menjawab pada panggilan pertama. Kami menunggu di punggungan batu dengan radio di tengah lingkaran, seperti orang-orang yang menjaga api kecil agar tidak padam tertiup angin."],
["","Di bawah kami, sungai terlihat sebentar di sela pohon, lalu hilang lagi. Dari ketinggian ini hutan Wening terlihat biasa saja, hijau dan luas dan tidak bersalah. Itu yang paling menakutkan dari gunung ini: dari jauh, ia selalu terlihat seperti tempat yang aman untuk berfoto."],
["dimas","Kalau radio ini nyambung ke masa lalu, tolong bilang ke gue yang dulu jangan pakai sepatu biru. Bukan karena hantu. Karena talinya jelek."],
["natasya","Talimu oranye sebelah karena kamu hilangin yang satu di kos. Itu bukan takdir, Dim. Itu kamu."],
["","Kami tertawa sedikit, dan tawa itu terasa seperti barang selundupan. Raka memegang radio dengan dua tangan, menghitung detik di antara panggilan, karena baterai adalah satu-satunya hal yang masih bisa ia atur."],
["raka","Satu panggilan lagi, terus kita hemat sampai fajar. Tapi sebelum itu, kita sepakat dulu apa yang mau kita bilang. Di radio, kata yang salah bisa bikin orang nyari di tempat yang salah."],
["arga","Posisi, jumlah, kondisi. Itu prosedur. Jangan cerita soal... yang lain. Petugas nggak butuh cerita seram, mereka butuh koordinat."],
["kirana","Pak Wiryawan bukan petugas biasa. Dia yang ngasih peringatan itu di basecamp. Dia tahu. Kalau kita cuma ngomong prosedur, dia mungkin kira kita cuma tersesat biasa."]],
choices:[
{t:"Siapkan pesan jujur: jalur berubah, kami di sungai",fx:{percaya:2,petunjuk:1},reply:[
["kamu","Kalau dia tahu, dia butuh tahu kita juga tahu. Biar dia nggak nyuruh kita balik ke penanda. Satu kalimat itu bisa nyelametin kita dari instruksi yang salah."],
["","Raka mengangguk dan menuliskan pesan itu di buku kecilnya, kata demi kata. Di gunung ini kami belajar bahwa kalimat yang disiapkan lebih sulit diputarbalikkan daripada kalimat yang diteriakkan dalam panik."]]},
{t:"Siapkan pesan prosedur saja, pendek dan bersih",fx:{percaya:1,baterai:1},reply:[
["arga","Nama rombongan, posisi sungai, satu cedera, minta arahan. Udah. Sisanya urusan kita sampai kita di bawah."],
["","Tidak ada yang membantah, tapi Kirana menatap radio itu seperti menatap pintu yang hanya dibuka setengah. Kami semua tahu ada hal yang tidak muat dalam prosedur."]]},
{t:"Tanya dulu siapa yang paling tenang untuk bicara",fx:{percaya:2,kewarasan:1},reply:[
["","Semua menatapku, termasuk Arga. Ternyata menjadi penengah selama bertahun-tahun adalah latihan untuk satu sore di punggungan, memegang radio yang baterainya hampir habis."],
["natasya","Kamu ngedit suara orang tiap hari, {nama}. Kamu tahu kalimat mana yang harus dibuang. Ngomong yang penting aja."]]}]},

{id:"c15s08",ch:15,title:"Pak Wiryawan di Ujung Statik",bg:"punggungan",time:"sore",weather:"berawan",sound:"angin",chars:[["arga","tegang","tengah"],["kirana","takut","kanan"]],subtitle:"[desis radio, lalu suara laki-laki tua]",lines:[
["radio","...pos Kalireja di sini. Yang manggil di frekuensi lama, ulangi. Pelan-pelan."],
["","Arga merebut radio itu lalu berhenti, sadar tangannya gemetar terlalu keras. Ia menyerahkannya padaku. Ketua pendakian kami, instruktur outdoor yang selalu punya prosedur, akhirnya kehabisan prosedur."],
["kamu","Pak Wiryawan, ini rombongan Arga Pradipta. Enam orang. Kami di sungai bawah punggungan, satu cedera kaki. Kami nggak bisa pakai jalur. Jalurnya... berubah, Pak."],
["","Desis panjang. Aku kira baterainya mati. Lalu suara Pak Wiryawan kembali, dan tidak ada keterkejutan di dalamnya, hanya kelelahan orang yang sudah menunggu kalimat itu selama dua puluh delapan tahun."],
["radio","Dengar baik-baik. Jangan ikuti penanda. Ikuti air sampai pertemuan dua sungai, lalu naik punggungan pendek ke pelana. Di sana pos terakhir yang sebenarnya. SAR bisa lihat kalian dari pelana waktu fajar."],
["radio","Dan satu lagi. Apa pun yang manggil nama kalian, jangan dijawab. Hitung orang kalian dengan mata, bukan dengan telinga. Kalian dengar? Dengan mata."]],
choices:[
{t:"Tanya soal rombongan 1998 dan peluit Sari",fx:{petunjuk:2,baterai:-1},flags:{peluit_sari:1},reply:[
["radio","Sari pulang karena dia berhenti ngitung suara dan mulai ngitung wajah. Peluitnya tiga kali pendek. Kalau kalian dengar jawaban tiga kali juga, itu bukan kami. Kami jawab dua kali. Ingat itu."],
["","Kirana menutup mulutnya dengan tangan. Ibunya tidak pernah bercerita, tapi ibunya memberinya peluit itu sebelum berangkat, tanpa penjelasan, seperti orang yang menitipkan kunci rumah yang terbakar."]]},
{t:"Minta posisi SAR dan jam evakuasi yang pasti",fx:{percaya:1,petunjuk:1,baterai:-1},reply:[
["radio","Tim naik malam ini dari Kalireja, sampai pelana sebelum fajar kalau cuaca ngasih. Kalian jangan jalan malam. Sampai pelana, diam di sana, bikin diri kalian gampang dilihat."],
["arga","Sebelum fajar. Oke. Kita cuma harus bertahan satu malam lagi. Itu bisa dihitung. Itu masuk akal."]]},
{t:"Bilang ada orang ketujuh yang mengikuti kami",fx:{takut:2,kewarasan:-1,baterai:-1},reply:[
["","Desisnya berubah. Di sela statik ada napas yang bukan milik Pak Wiryawan, terlalu dekat dengan mikrofon yang tidak ada."],
["radio","Jangan sebut dia di radio. Jangan kasih dia... —sinyalnya putus, dan radio itu mati dengan bunyi klik kecil yang terasa seperti pintu ditutup dari luar."]]}]},

{id:"c15s09",ch:15,title:"Tiga Kali Pendek",bg:"sungai",time:"sore",weather:"kabut",sound:"sungai",chars:[["kirana","tegang","tengah"],["dimas","lelah","kiri"]],sfx:"peluit",lines:[
["","Kami turun lagi ke sungai sebelum gelap, mengikuti air seperti yang diperintahkan. Di pertemuan dua arus kecil, Kirana berhenti dan mengeluarkan peluit logam ibunya."],
["kirana","Aku mau coba. Bukan buat manggil siapa-siapa. Buat tahu hutan ini jawabnya gimana. Kalau kita tahu polanya, kita nggak ketipu malam ini."],
["","Tiga tiupan pendek. Suaranya memantul di tebing dan kembali berantakan, wajar. Lalu, setelah hening yang cukup lama untuk membuat kami lega, dari hulu sungai terdengar jawaban."],
["","Tiga kali pendek. Persis. Terlalu persis, tanpa gema, tanpa jarak. Seperti suara yang tidak perlu menempuh udara untuk sampai."],
["dimas","Oke. Secara ilmiah, itu jawaban paling nggak sopan yang pernah gue dengar."],
["raka","SAR jawab dua kali. Dia jawab tiga. Dia cuma bisa niru, dia nggak bisa ngarang. Itu kelemahannya. Semua yang dia pakai, kita yang kasih duluan."],
["kamu","Berarti mulai sekarang kita hemat. Nggak ada nama lengkap keras-keras. Nggak ada cerita baru. Kita nggak kasih dia bahan lagi."]]},

{id:"c15s10",ch:15,title:"Air Naik",bg:"hujan-hutan",time:"sore",weather:"hujan",sound:"hujan",chars:[["arga","tegang","kiri"],["dimas","takut","tengah"],["natasya","tegang","kanan"]],lines:[
["","Hujan datang dari punggungan, bukan gerimis kali ini. Dalam dua puluh menit sungai yang tadi setinggi mata kaki berubah cokelat dan berotot, mendorong ranting dan batu kecil seperti ingin membersihkan kami dari jalurnya."],
["","Pertemuan dua sungai ada di depan, tapi untuk mencapainya kami harus menyeberang arus utama di titik yang sempit. Di seberang, tanahnya lebih tinggi. Di sini, tebing dan air yang naik."],
["arga","Tali prusik. Gue seberang duluan, ikat di pohon, kalian pegangan. Dimas di tengah, jangan lepas apa pun yang terjadi."],
["natasya","Kamera film di dry bag. Foto-foto itu... kalau kita kehilangan itu, kita kehilangan bukti hitungan yang benar."],
["","Airnya dingin sampai ke tulang. Di tengah arus, sesuatu yang lunak menyentuh betisku dan lewat, dan aku memilih percaya itu ranting dengan seluruh sisa kewarasanku."]],
choices:[
{t:"Seberangi sekarang dengan tali, sebelum air lebih tinggi",fx:{stamina:-2,kesehatan:-1,percaya:2},reply:[
["","Arga menyeberang seperti orang yang marah pada sungai secara pribadi. Satu per satu kami menyusul, Dimas berteriak sekali saat kaki cederanya terayun, lalu tertawa histeris di seberang karena masih hidup."],
["dimas","Gue resmi benci air. Kopi aja nanti gue makan kering."]]},
{t:"Tunggu hujan reda di ceruk tebing",fx:{stamina:1,takut:2,kesehatan:-1},reply:[
["","Kami berdesakan di ceruk yang hanya muat lima orang dengan nyaman, jadi kami berenam tidak nyaman bersama. Air naik sampai menyentuh sepatu kami, lalu berhenti, seperti mempertimbangkan sesuatu."],
["","Saat akhirnya surut, hari sudah hampir habis. Kami menyeberang dalam cahaya terakhir, dan tidak ada yang membicarakan betapa dekatnya kami dengan bermalam di dalam sungai."]]},
{t:"Cari penyeberangan di hulu, meski harus memutar",fx:{stamina:-3,petunjuk:1},reply:[
["","Di hulu ada pohon tumbang yang membentuk jembatan alami. Di batangnya terikat sisa tali lama, lapuk, simpul yang sama dengan yang diajarkan Arga di basecamp."],
["arga","Simpul ini... kakak gue yang ngajarin gue. Dari buku catatannya. Mereka lewat sini juga. Mereka hampir sampai."]]}]},

{id:"c15s11",ch:15,title:"Pita yang Terlalu Baru",bg:"hutan-kabut",time:"sore",weather:"kabut",sound:"hujan",chars:[["natasya","tegang","kanan"],["raka","tegang","kiri"]],lines:[
["","Di seberang sungai, hutan menyambut kami dengan kesopanan yang mencurigakan. Pita penanda oranye terikat setiap dua puluh langkah, kering di tengah hujan, membentuk koridor rapi yang menjauh dari air."],
["natasya","Lihat. Hujan segini, pita ini nggak basah. Nggak ada tetesan sama sekali. Kayak baru dipasang di dalam ruangan."],
["raka","Dia belajar dari kita. Kita nolak penanda pagi ini, jadi sekarang penandanya lebih banyak, lebih rapi, lebih meyakinkan. Dia nggak paham kenapa kita nolak. Dia cuma nambah jumlahnya."],
["","Kata jumlah membuat semua orang diam. Di ujung koridor pita itu, kabut membuka sedikit dan memperlihatkan sesuatu yang mirip atap pos, hangat, dengan cahaya kuning di jendelanya."],
["kirana","Itu pos? {nama}, itu kelihatan kayak pos beneran. Ada lampu."],
["arga","Pos di jalur ini nggak ada yang pakai lampu kuning. Semua LED putih, gue yang cek daftarnya sebelum naik. Jangan lihat lama-lama."]],
choices:[
{t:"Tetap di tepi sungai. Cahaya itu bukan untuk kami",fx:{percaya:2,kewarasan:1},flags:{ikuti_sungai:1},reply:[
["kamu","Rumah yang muncul persis waktu kita kedinginan itu bukan rumah. Itu umpan yang tahu kita kedinginan."],
["","Kami berjalan membelakangi cahaya kuning itu. Di belakang kami, setelah lima puluh langkah, cahayanya padam tanpa suara, seperti mata yang akhirnya berkedip."]]},
{t:"Foto cahaya itu dengan kamera film, jangan dekati",fx:{petunjuk:2},flags:{kamera_film:1},reply:[
["","Natasya mengangkat kamera film dan menunggu. Di jendela bidik, katanya kemudian, tidak ada pos. Hanya kabut dan batang pohon yang berdiri terlalu rapat, seperti orang-orang yang berbaris menghadap kami."],
["natasya","Mata kita yang ngarang atapnya. Film nggak punya imajinasi. Itu sebabnya dia bisa dipercaya."]]},
{t:"Dekati sampai bisa memastikan, berdua saja",fx:{takut:3,kewarasan:-2,petunjuk:1},reply:[
["","Aku dan Arga maju dua puluh langkah. Cahaya itu mundur dua puluh langkah, menjaga jarak yang sama persis, dan pita-pita oranye di belakang kami tiba-tiba tidak ada lagi saat kami menoleh."],
["arga","Balik. Sekarang. Dan kalau gue ngomong kayak gini lagi, jangan tunggu gue selesai ngomong."]]}]},

{id:"c15s12",ch:15,title:"Badan yang Menagih",bg:"sungai",time:"sore",weather:"berawan",sound:"sungai",chars:[["dimas","lelah","tengah"],["kirana","tegang","kanan"],["arga","lelah","kiri"]],lines:[
["","Dimas roboh tanpa drama. Lututnya terlipat di tanah basah dan ia duduk begitu saja, menatap tangannya sendiri seperti heran kenapa tangan itu gemetar."],
["kirana","Demam. Kaki bengkak, badan kurang makan, basah seharian. Kalau kita paksa naik punggungan malam ini, dia bisa pingsan di tempat yang nggak bisa kita tandu."],
["arga","SAR di pelana sebelum fajar. Kalau kita nggak di sana, mereka nyari di jalur resmi, dan kita nggak di jalur resmi. Kita bisa kehilangan satu hari lagi. Logistik kita nggak punya satu hari lagi."],
["","Beras segenggam. Mi sebungkus. Gas yang mungkin cukup untuk sekali masak. Baterai senter yang cahayanya sudah menguning. Kami adalah daftar barang yang hampir habis, berjalan dengan enam nama."],
["dimas","Jangan jadikan gue alasan kalian mati, ya. Gue barista. Gue bahkan nggak bisa bikin latte art yang konsisten."],
["natasya","Dim, kalau kamu ngomong gitu lagi aku foto dan aku kasih caption yang jelek."]],
choices:[
{t:"Istirahat satu jam, masak beras terakhir untuk semua",fx:{stamina:2,kesehatan:1,makanan:-2,percaya:1},reply:[
["","Bubur encer dengan garam. Kami memakannya dari satu panci bergantian, dan kehangatan kecil itu mengembalikan sesuatu yang lebih penting dari tenaga: urutan. Siapa sesudah siapa. Enam sendok, enam orang."],
["kirana","Satu jam. Habis itu kita jalan pelan, tapi kita jalan sebagai satu rombongan, bukan enam orang yang kebetulan searah."]]},
{t:"Buat tandu darurat dari ransel dan jaket, terus bergerak",fx:{stamina:-3,percaya:2,rel_dimas:2},reply:[
["","Arga dan Raka mengikat dua ransel jadi dudukan. Dimas protes sampai ia duduk, lalu diam karena ternyata tidak menahan sakit itu melelahkan dengan cara yang berbeda."],
["dimas","Oke. Tapi kalau gue jatuh, jatuhnya yang estetik ya. Natasya bawa kamera."]]},
{t:"Tinggalkan beban yang tidak penting, percepat langkah",fx:{stamina:1,takut:1},reply:[
["","Baju ganti basah, buku, tripod kecil Natasya, semua ditinggal di bawah batu dengan rapi, seperti kami akan kembali mengambilnya. Tidak ada yang mengucapkan kebohongan itu keras-keras."],
["raka","Salinan peta lama tetap sama aku. Bukan karena berguna. Karena kalau kita keluar, seseorang harus bisa buktiin kita nggak ngarang."]]}]},

{id:"c15s13",ch:15,title:"Siapa yang Diikuti",bg:"hutan-kabut",time:"sore",weather:"kabut",sound:"hutan",chars:[["arga","marah","kiri"],["raka","tegang","kanan"],["kirana","takut","tengah"]],lines:[
["","Pertengkaran itu akhirnya datang juga, di tanah datar terakhir sebelum punggungan pendek. Bukan soal hantu. Soal siapa yang berhak memutuskan, yang sejak awal memang pertanyaan sebenarnya."],
["arga","Gue ketua rombongan ini. Gue yang bawa kalian naik, gue yang tanggung jawab nurunin. Kita naik ke pelana sekarang, sebelum gelap total."],
["raka","Kamu bawa kami naik sambil nyembunyiin alasanmu. Aku juga nyembunyiin arsipku, aku tahu. Tapi peta lama bilang punggungan ini yang bikin tim 1998 terpisah. Kabut di atas sana beda."],
["arga","Kakak gue mati di gunung ini dan lo ngomong kayak dia catatan kaki!"],
["raka","Kakakmu hilang. Dan kamu nggak pernah bisa bilang kata itu, makanya kamu bawa lima orang lain buat nemenin kamu nyari."],
["","Hening yang jatuh sesudahnya terlalu bersih. Di kabut, sesuatu bergeser, tertarik oleh suara keras seperti ikan oleh permukaan air yang pecah. Kirana memegang lengan jaketku."]],
choices:[
{t:"Hentikan. Hutan ini makan dari perpecahan kita",fx:{percaya:3,kewarasan:1},flags:{kelompok_pecah:0},reply:[
["kamu","Denger. Setiap kali kita pisah, dia dapat satu suara baru. Setiap kali kita berantem, ada yang jalan sendirian di belakang. Kalian boleh saling benci di kota. Di sini kita satu hitungan."],
["","Arga menurunkan bahunya lebih dulu. Raka mengangguk ke tanah. Bukan damai, tapi gencatan senjata yang jujur, dan malam ini itu cukup."]]},
{t:"Dukung Arga: naik sekarang, gelap lebih berbahaya",fx:{rel_arga:2,rel_raka:-1,stamina:-1},reply:[
["arga","Makasih. Raka, lo di belakang sama peta lo. Kalau ada yang salah, teriak. Gue dengerin kali ini. Beneran."],
["","Raka menerima posisi belakang seperti hukuman yang ia rasa pantas. Aku berjalan di tengah dan terus menoleh, memastikan hukuman itu tidak berubah jadi kehilangan."]]},
{t:"Dukung Raka: bermalam di bawah, naik saat fajar",fx:{rel_raka:2,rel_arga:-1,petunjuk:1},reply:[
["raka","Pak Wiryawan bilang jangan jalan malam. Pelana itu dekat, tapi kabut di punggungan nggak peduli soal dekat. Kita naik waktu cahaya pertama, bareng."],
["","Arga menatap punggungan yang hilang di kabut, lalu mengangguk sekali, kaku. Mengalah, untuknya, terlihat seperti menelan batu."]]}]},

{id:"c15s14",ch:15,title:"Pos yang Sudah Kami Tinggalkan",bg:"pos-terakhir",time:"malam",weather:"kabut",sound:"angin",chars:[["raka","takut","kiri"],["natasya","takut","kanan"]],lines:[
["","Kami menemukannya di tanah datar itu, di tempat yang menurut semua ingatan kami kosong satu jam lalu. Papan kayu, atap seng yang berkarat, dan tulisan yang sudah kami baca kemarin di ketinggian yang berbeda."],
["catatan","POS TERAKHIR"],
["natasya","Nggak. Nggak, ini nggak di sini tadi. Aku foto tanah datar ini waktu kita datang. Kosong."],
["raka","Atau dia selalu di sini, dan yang kemarin itu tiruannya. Atau dua-duanya tiruan. Aku berhenti bisa bedain, dan itu... itu pekerjaan aku, bedain yang asli dari salinan."],
["","Pintunya terbuka sedikit. Di dalam, gelapnya tidak bergerak, tapi ada bau kertas basah dan minyak tanah yang terlalu spesifik untuk jadi khayalan bersama."],
["arga","Nggak ada yang masuk sendirian. Nggak ada yang masuk sama sekali, kecuali kita sepakat kenapa."]],
hotspots:[
{id:"papan-pos",label:"Papan nama pos",x:50,y:30,lines:[
["","Cat hurufnya berlapis. Di bawah tulisan POS TERAKHIR yang baru, ada tulisan lebih tua yang dikerik habis, tinggal bayangan huruf: POS 5. Seseorang, atau sesuatu, mengganti nomor jadi kata."],
["raka","Pos lima itu nyata. Dihapus dari peta sesudah 1998. 'Terakhir' itu bukan nama resmi. Itu janji. Atau ancaman."]],fx:{petunjuk:1}},
{id:"buku-di-ambang",label:"Buku tamu di ambang pintu",x:42,y:72,lines:[
["","Buku tamu itu tergeletak di ambang, terbuka pada halaman terakhir. Nama kami berenam tertulis rapi, tanggal hari ini, dan di kolom keterangan, dengan tulisan tangan yang meniru tulisanku hampir sempurna: 'tiba dengan selamat.'"],
["kamu","Aku nggak nulis itu. Dan aku nggak akan nulis 'selamat' sebelum kita beneran selamat."]],fx:{petunjuk:1,takut:1},flags:{baca_buku_tamu:1}},
{id:"jejak-masuk",label:"Jejak di tanah depan pos",x:66,y:82,lines:[
["","Jejak sepatu masuk ke pintu: banyak, tumpang tindih, dari berbagai tahun bila lumpur bisa dipercaya. Jejak yang keluar hanya satu pasang, kecil, dan sudah sangat lama."],
["kirana","Ibu. Yang keluar cuma Ibu."]],fx:{petunjuk:1,kewarasan:1}}]},

{id:"c15s14b",ch:15,title:"Drum Air dan Tali Lama",bg:"pos-terakhir",time:"malam",weather:"kabut",sound:"angin",chars:[["kirana","tegang","tengah"],["arga","tegang","kiri"],["raka","tegang","kanan"]],lines:[
["","Di sisi pos ada drum penampung air hujan, tutupnya miring, dan di bawah atap seng tergantung tali-temali lama yang sudah kaku oleh cuaca. Tempat ini pernah dirawat orang. Itu terlihat dari hal-hal kecil yang tidak ditiru kabut, karena kabut tidak pernah merawat apa pun."],
["kirana","Air tampungan. Kalau direbus, bisa. Tapi gas kita... kalian tahu sendiri gas kita. Aku nggak mau kita milih antara haus dan sakit di tempat kayak gini."],
["arga","Tali ini masih kuat. Simpulnya simpul relawan lama. Kalau besok kita harus nurunin Dimas lewat tebing sungai, tali tambahan itu nyawa."],
["","Aku menatap barang-barang itu dan merasa seperti pencuri di rumah orang yang belum pulang. Di gunung ini, setiap benda yang berguna terasa seperti umpan, dan setiap umpan terasa seperti benda yang berguna. Kelelahan membuat dua hal itu sulit dibedakan."],
["raka","Di arsip, pos lima memang punya drum dan tali cadangan. Ini cocok. Yang nggak cocok cuma lokasinya di ingatan kita. Atau ingatan kita yang udah nggak bisa dipegang."],
["dimas","Gue milih percaya drum. Drum nggak pernah manggil nama gue. Itu standar gue sekarang, dan gue nggak malu."]],
choices:[
{t:"Ambil air dan tali, tinggalkan tanda terima kasih",fx:{air:2,percaya:1,stamina:1},reply:[
["","Arga mengikat tali itu di ranselnya dan meninggalkan satu carabiner barunya di paku yang sama. Tukar-menukar kecil dengan orang-orang yang merawat pos ini, siapa pun mereka, di tahun berapa pun."],
["kirana","Airnya aku saring pakai kain. Minumnya nanti, sesudah dimasak kalau bisa. Kita nggak ambil risiko yang nggak perlu cuma karena kita capek."]]},
{t:"Jangan ambil apa pun dari pos ini",fx:{kewarasan:1,takut:1,air:-1},reply:[
["kamu","Kita udah sepakat nggak bawa pulang barang dari gunung ini. Aku nggak mau tahu tali siapa itu dan kenapa masih kuat."],
["","Kami pergi dengan botol yang tetap ringan. Di belakang kami, tutup drum itu berbunyi sekali tertiup angin, seperti ada yang menutupnya kembali dengan sopan."]]},
{t:"Ambil talinya saja, air tetap dari sungai",fx:{petunjuk:1,stamina:1},reply:[
["arga","Sungai udah buktiin diri. Drum belum. Tali ini benda mati, dan gue yang pegang. Kalau ada apa-apa, itu tanggung jawab gue."],
["","Tidak ada yang menyukai kalimat terakhir itu, tapi semua mengerti. Arga selalu mengambil tanggung jawab seperti orang mengambil ransel terberat, tanpa bertanya dulu."]]}],
hotspots:[
{id:"paku-nama",label:"Paku-paku di dinding pos",x:30,y:42,lines:[
["","Enam paku berjejer di dinding, tempat ransel digantung agar tidak basah. Paku ketujuh lebih baru dari yang lain, masih mengkilap, dan tidak ada debu di sekitarnya."],
["raka","Pos ini dibangun buat enam. Yang ketujuh ditambah belakangan. Aku nggak mau tahu sama siapa."]],fx:{petunjuk:1,takut:1}},
{id:"kalender-lama",label:"Sisa kalender di bawah atap",x:72,y:35,lines:[
["","Kalender tahun 1998, halamannya berhenti di bulan yang sama dengan pendakian Bima. Tanggal-tanggalnya dicoret satu per satu sampai tanggal sembilan, lalu tidak ada coretan lagi."],
["kamu","Seseorang ngitung hari di sini. Terus berhenti. Bukan karena lupa."]],fx:{petunjuk:1}}]},

{id:"c15s15",ch:15,title:"Enam Tenda di Tikungan",bg:"tenda-1998",time:"malam",weather:"kabut",sound:"angin",chars:[["kirana","takut","tengah"],["arga","tegang","kiri"]],lines:[
["","Di belakang pos, tanah datar itu ternyata lebih luas dari yang kabut izinkan untuk dilihat sekaligus. Senter kami yang menguning menyapu pelan, dan satu per satu mereka muncul."],
["","Tenda. Model lama, warna yang sudah dimakan cuaca, pasak yang masih tertancap rapi. Satu. Dua. Tiga. Senter Arga berhenti bergerak, dan aku tahu ia sedang memaksa dirinya untuk melanjutkan."],
["arga","Empat. Lima. Enam."],
["","Enam tenda untuk enam pendaki 1998, atau enam tenda untuk kami. Di gunung ini, perbedaan itu terasa seperti soal waktu saja. Ritsletingnya semua tertutup. Tidak ada yang robek. Itu bagian terburuknya: tidak ada tanda bencana, hanya kerapian orang yang berniat bangun pagi."],
["kirana","Jangan dibuka. Tolong. Aku nggak peduli itu nggak ilmiah. Jangan ada yang buka tenda itu."],
["dimas","Secara ilmiah... gue setuju sama Kirana. Catat tanggalnya, ini pertama kalinya."]],
choices:[
{t:"Jangan sentuh apa pun. Dirikan camp kami jauh dari sini",fx:{percaya:2,kewarasan:1},reply:[
["kamu","Kita nggak tidur di cerita orang lain. Kita balik ke tepi sungai, kita dengar air semalaman. Air itu nyata."],
["","Kami mundur tanpa membelakangi tenda-tenda itu terlalu lama. Di tenda paling ujung, sesaat sebelum kabut menutupnya, kainnya bergerak sekali, seperti ada yang berganti posisi tidur."]]},
{t:"Periksa satu tenda dari luar, cari petunjuk arah turun",fx:{petunjuk:2,takut:2},reply:[
["","Di tali tenda ketiga tergantung kompas lama yang jarumnya berputar terus, dan peluit logam kedua, kembaran peluit Kirana, masih bersih seperti baru ditiup."],
["raka","Tiap anggota tim 1998 bawa peluit yang sama. Yang ini nggak pernah dipakai. Pemiliknya nggak sempat, atau nggak berani."]]},
{t:"Foto keenam tenda dengan kamera film",fx:{petunjuk:1,takut:1},flags:{kamera_film:1},reply:[
["","Kilatan lampu kamera membelah kabut sesaat. Dalam sesaat itu aku melihat, atau merasa melihat, bayangan duduk di dalam tenda kedua, tegak, menghadap ritsleting."],
["natasya","Filmnya tinggal tiga frame. Aku simpan sisanya buat fajar. Buat bukti kita keluar, bukan bukti kita di sini."]]}]},

{id:"c15s16",ch:15,title:"Camp Terakhir",bg:"camp-malam",time:"malam",weather:"kabut",sound:"sungai",chars:[["natasya","lelah","kanan"],["dimas","lelah","tengah"],["kirana","lelah","kiri"]],lines:[
["","Kami mendirikan dua tenda yang tersisa berimpit di tepi sungai, pintu menghadap pintu, supaya tidak ada yang keluar tanpa melewati yang lain. Mi terakhir dibagi jadi sup yang lebih banyak airnya daripada isinya."],
["","Gas kompor habis di tengah masakan dengan bunyi desis kecil yang menyerah. Sejak saat itu, satu-satunya kehangatan adalah badan kami sendiri, dan kami duduk lebih rapat dari yang sopan."],
["natasya","Di kota aku ngeluh kosku sempit. Sekarang aku mau kos sempit itu. Aku mau suara kulkas. Aku mau tetangga yang berisik jam dua pagi."],
["dimas","Gue mau bikin kopi buat orang yang namanya gue salah tulis di gelas. Itu puncak peradaban menurut gue. Salah nama, tapi orangnya beneran ada."],
["","Tidak ada yang bilang apa yang kami semua pikirkan: bahwa di sini namanya selalu benar, dan justru itu masalahnya. Sungai berbunyi terus di samping kami, jujur dan membosankan, dan kami berpegang pada kebosanan itu."],
["arga","Jaga malam berdua-dua. Nggak ada yang jaga sendirian, nggak ada yang ke sungai sendirian, nggak ada yang jawab apa pun. Kalau ragu, bangunin semua. Mending kita kurang tidur daripada kurang orang."]],
choices:[
{t:"Ambil jaga pertama bersama Kirana",fx:{rel_kirana:2,stamina:-1,percaya:1},reply:[
["kirana","Ibu nggak pernah cerita, tapi tiap aku demam dia duduk di pintu kamar. Nggak masuk. Duduk aja, kayak jaga. Sekarang aku ngerti dia jaga dari apa."],
["","Kami menjaga dalam diam yang tidak canggung. Sesekali Kirana menyentuh peluit di lehernya, memastikan benda itu masih logam, masih dingin, masih nyata."]]},
{t:"Ambil jaga pertama bersama Arga",fx:{rel_arga:2,stamina:-1},flags:{rahasia_arga:1},reply:[
["arga","Kalau besok gue mulai ngikutin suara kakak gue, {nama}, lo tarik gue. Jangan sopan. Gue bawa kalian ke sini buat nyari dia. Gue nggak akan bawa kalian hilang bareng dia."],
["","Itu permintaan maaf paling dekat yang bisa ia ucapkan. Aku menerimanya dengan anggukan, karena kata-kata malam ini harus dihemat seperti baterai."]]},
{t:"Tidur dulu, percaya pada giliran yang lain",fx:{stamina:2,kewarasan:1},reply:[
["","Aku tidur dengan sepatu tetap terpakai dan tangan memegang tali tenda. Dalam mimpi, aku mengedit video pendakian ini dan terus menemukan satu frame tambahan di setiap potongan, frame yang tidak pernah kuambil."],
["","Aku bangun sebelum dibangunkan, karena di luar tenda ada yang sedang menghitung dengan sangat pelan."]]}]},

{id:"c15s17",ch:15,title:"Yang Menghitung di Luar",bg:"tenda-dalam",time:"malam",weather:"kabut",sound:"malam",chars:[["kirana","takut","tengah"],["natasya","takut","kanan"]],subtitle:"[suara menghitung pelan di luar tenda]",lines:[
["ketujuh","Satu. Dua. Tiga. Empat. Lima. Enam."],
["","Suara itu mengelilingi tenda kami, berhenti di setiap orang seperti petugas yang memeriksa daftar. Kami berenam sudah bangun semua, duduk tegak dalam gelap, dan tidak ada yang berani menyalakan senter."],
["ketujuh","Satu. Dua. Tiga. Empat. Lima. Enam."],
["raka","Dia ngulang. Dia nggak bisa lanjut kalau kita nggak ngasih yang ketujuh. Jangan ada yang ngomong. Jangan ada yang gerak keluar."],
["","Hitungan ketiga dimulai lebih lambat. Pada angka enam, suara itu berhenti tepat di depan pintu tenda, dan keheningan sesudahnya punya bentuk, seperti seseorang yang menunggu gilirannya disebut."],
["dimas","{nama}. Gue takut banget, dan gue ngomong ini pelan-pelan biar dia nggak kira ini undangan."]],
choices:[
{t:"Diam total. Biarkan hitungannya gagal sendiri",fx:{kewarasan:1,percaya:2,takut:1},flags:{tolak_ketujuh:1},reply:[
["","Kami diam sampai kakiku kesemutan dan napas kami jadi satu-satunya jam. Di luar, sesuatu bergeser, mencoba lagi dari satu, lalu berhenti di empat seperti lupa."],
["","Menjelang subuh suara itu pergi, bukan karena kalah, tapi karena bosan dengan pintu yang tidak dibuka. Itu kemenangan terkecil yang pernah kurayakan dalam hati."]]},
{t:"Sebut enam nama kami, tutup hitungannya sendiri",fx:{percaya:2,petunjuk:1,takut:2},flags:{tolak_ketujuh:1},reply:[
["kamu","Arga. Natasya. Dimas. Raka. Kirana. Aku. Selesai. Nggak ada lagi."],
["","Di luar tenda ada bunyi seperti kain basah diseret menjauh. Kirana menangis tanpa suara, dan Natasya memegang tangannya, dan tidak ada angka tujuh malam itu."]]},
{t:"Buka sedikit ritsleting, lihat siapa yang menghitung",fx:{takut:4,kewarasan:-3,petunjuk:1},reply:[
["","Kabut dan sepasang sepatu lama yang kering, berdiri menghadap tenda. Di atas sepatu itu gelapnya terlalu pekat untuk jadi kaki, tapi cukup pekat untuk jadi seseorang."],
["","Aku menutup ritsleting dengan tangan yang tidak terasa seperti tanganku. Tidak ada yang bertanya apa yang kulihat. Semua sudah tahu dari caraku duduk kembali."]]}]},

{id:"c15s18",ch:15,title:"Api yang Tidak Jadi",bg:"camp-malam",time:"malam",weather:"kabut",sound:"sungai",chars:[["raka","lelah","kiri"],["arga","lelah","tengah"]],lines:[
["","Kayu di tepi sungai terlalu basah untuk api, dan korek kami tinggal beberapa batang yang dijaga seperti mata uang terakhir. Kami duduk mengelilingi kompor mati, kebiasaan manusia yang tetap butuh pusat."],
["raka","Aku mau bilang sesuatu sebelum fajar, karena fajar mungkin sibuk. Arsip 1998 yang aku bawa nggak lengkap. Halaman terakhirnya hilang sebelum aku lahir. Yang aku tahu cuma pola, bukan akhir."],
["arga","Gue juga. Gue nggak tahu kakak gue di mana. Gue cuma tahu dia nggak pulang, dan rumah gue berhenti nyebut namanya, dan itu lebih buruk daripada hilang."],
["","Natasya mengeluarkan kamera film dan menimbangnya di tangan. Tiga frame tersisa. Di dalam kamera itu ada jejak, tenda, dan kami berenam pada pagi yang terasa sudah setahun lalu."],
["natasya","Kalau kita keluar, foto-foto ini bakal jadi apa? Bukti? Atau cuma foto orang capek di hutan, dan semua orang di kota bakal bilang kita halu karena kurang makan?"],
["kamu","Biarin mereka bilang apa aja. Foto itu bukan buat mereka. Foto itu buat kita, biar kita ingat hitungan yang benar waktu ingatan kita mulai nego."],
["","Sungai terus berbunyi. Di seberangnya, kabut berdiri diam seperti penonton yang tahu pertunjukan belum selesai, hanya sedang jeda."]]},

{id:"c15s18b",ch:15,title:"Jaga Kedua",bg:"camp-malam",time:"malam",weather:"kabut",sound:"sungai",chars:[["dimas","lelah","tengah"],["kirana","lelah","kanan"],["natasya","lelah","kiri"]],lines:[
["","Tengah malam, demam Dimas naik lagi. Ia mengigau soal bivak batu, soal suara yang menemaninya dua malam dengan wajah kami, bergantian, selalu dari luar ceruk, selalu tidak pernah masuk."],
["dimas","Dia nggak bisa masuk kalau nggak diundang. Gue nggak ngundang. Gue cuma... gue hampir. Waktu dia pakai suara Natasya, gue hampir."],
["natasya","Kamu nggak jadi. Itu yang penting. Kamu di sini, kakimu bengkak, dan kamu nyebelin kayak biasanya. Itu bukti paling kuat yang kita punya."],
["","Kirana mengompres dahinya dengan kain basah dari sungai. Tangannya mantap, tapi matanya merah. Ia belum tidur benar sejak Dimas hilang, dan tidak ada yang berani menyuruh perawat kami berhenti merawat."],
["kirana","Kalau demamnya nggak turun sebelum fajar, besok dia harus ditandu penuh. Artinya kita lambat. Artinya kita harus terima lambat, bukan maksa cepat terus kehilangan orang."],
["","Di luar tenda, sungai terus berbunyi dan kabut terus berdiri. Aku memikirkan kota, tenggat editan yang sudah lewat, klien yang mungkin marah, dan betapa mewahnya masalah yang bisa diselesaikan dengan permintaan maaf lewat pesan singkat."],
["kamu","Besok kita lambat, kita rapat, kita sampai. Itu urutannya. Nggak ada yang nuker urutan itu cuma karena takut."]],
choices:[
{t:"Gantikan Kirana menjaga, paksa ia tidur satu jam",fx:{rel_kirana:3,percaya:1,stamina:-1},reply:[
["kirana","Satu jam. Kalau napasnya berubah, bangunin aku. Kalau ada suara di luar, bangunin semua. Janji ya, {nama}."],
["","Ia tertidur dalam dua menit, masih memegang peluit ibunya. Aku menjaga demam Dimas dan mendengarkan sungai, dan untuk satu jam itu, tidak ada yang menghitung kami."]]},
{t:"Bangunkan Arga, susun rencana tandu untuk fajar",fx:{percaya:2,petunjuk:1},reply:[
["arga","Dua orang tandu, satu di depan buka jalan, satu di belakang, satu pegang Dimas. Rotasi tiap dua puluh menit. Kita tulis sekarang biar besok nggak ada debat di kabut."],
["","Rencana itu ditulis di buku Raka dengan senter yang menguning. Enam nama, enam tugas, tidak ada kolom kosong untuk siapa pun lagi."]]},
{t:"Rekam suara sungai dengan ponsel yang hampir mati",fx:{kewarasan:1,baterai:-1},reply:[
["","Bodoh, mungkin. Tapi aku editor video; aku percaya pada rekaman. Suara air yang turun, napas teman-temanku, kain tenda. Kalau kami pulang, aku ingin ingat bahwa malam ini juga punya bagian yang biasa saja."],
["natasya","Simpen. Nanti di kota kita dengerin bareng, di tempat yang ada lampunya."]]}]},

{id:"c15s19",ch:15,title:"Sebelum Terang",bg:"hutan-kabut",time:"fajar",weather:"kabut",sound:"angin",chars:[["kirana","tegang","tengah"],["arga","tegang","kiri"],["dimas","lelah","kanan"]],sfx:"peluit",lines:[
["","Cahaya pertama datang sebagai perubahan warna kabut, dari hitam jadi abu-abu yang bisa dipercaya. Kami berkemas dalam sepuluh menit. Tidak ada sarapan. Sarapan adalah konsep dari kehidupan yang lain."],
["","Kirana berdiri menghadap punggungan pendek dan meniup peluit ibunya tiga kali pendek, ke arah pelana, ke arah manusia. Kami menunggu dengan seluruh badan."],
["","Dari atas, jauh dan tipis oleh kabut, datang jawaban. Dua kali."],
["kirana","Dua. {nama}, dua. Itu mereka. Itu beneran mereka."],
["","Dimas tertawa sampai batuk. Arga menunduk dan memegang lututnya seperti baru selesai lari jauh. Dua tiupan kecil itu lebih nyata daripada semua cahaya kuning dan penanda rapi yang ditawarkan hutan ini."],
["arga","Naik. Pelan, satu baris, Dimas di tengah. Apa pun yang kalian dengar di atas sana, yang kita ikuti cuma dua tiupan itu dan kaki orang di depan kalian."]],
choices:[
{t:"Ikat rombongan dengan tali, tidak ada yang terpisah di kabut",fx:{percaya:3,stamina:-1},flags:{kelompok_pecah:0},reply:[
["","Tali prusik melingkari pinggang kami satu per satu, longgar tapi nyata. Kami terlihat konyol seperti anak TK menyeberang jalan, dan tidak ada satu pun dari kami yang peduli."],
["dimas","Kalau gue jatuh, kita jatuh berjamaah. Itu baru solidaritas."]]},
{t:"Berjalan bebas tapi saling terlihat, lebih cepat",fx:{stamina:1,takut:1},reply:[
["","Kami menjaga jarak dua langkah, terus saling memanggil dengan ketukan di ransel, bukan nama. Kabut menelan orang paling belakang dua kali, dan dua kali pula ia muncul lagi dengan wajah yang benar."],
["raka","Jangan biasakan lega. Lega itu waktu dia biasanya nambah satu."]]},
{t:"Kirim Arga duluan untuk menandai jalan naik",fx:{takut:2,percaya:-1},flags:{kelompok_pecah:1},reply:[
["","Arga hilang di kabut selama empat menit yang terasa seperti hukuman. Saat ia kembali, ransel merah batanya basah dan jam analog ayahnya menunjukkan waktu yang salah."],
["arga","Jalannya ada. Tapi jangan pisah lagi. Di atas sana ada yang jalan di samping gue, dan langkahnya nggak bunyi."]]}]},

{id:"c15s20",ch:15,title:"Punggungan Terakhir",bg:"punggungan",time:"fajar",weather:"kabut",sound:"angin",chars:[["arga","tegang","kiri"],["natasya","tegang","kanan"],["kirana","takut","tengah"]],lines:[
["","Punggungan pendek itu ternyata tidak pendek untuk badan yang sudah dua hari menagih. Setiap langkah naik dibayar dengan napas yang tidak cukup, dan kabut membuat tanjakan terasa tidak punya ujung."],
["","Tapi di atas, sesekali, dua tiupan peluit terdengar lagi. Manusia yang menunggu. Manusia yang menjawab dua, bukan tiga. Kami naik ke arah suara yang tidak meniru kami."],
["","Di tengah tanjakan, pohon-pohon berhenti. Batu dan rumput basah dan langit yang mulai pucat. Untuk pertama kalinya kami bisa melihat jauh, dan yang kami lihat membuat kami berhenti berbaris."],
["","Di pelana di atas kami berdiri pos terakhir yang sebenarnya, kecil dan biasa. Dan di depannya, dalam kabut yang menipis, berdiri sosok-sosok yang jumlahnya harus kuhitung dua kali."],
["natasya","{nama}. Jangan bilang angkanya keras-keras."],
["","Aku tidak mengatakannya. Kami berenam berdiri di tanjakan dengan tali dan ransel dan kaki cedera, menatap ke atas, dan di atas sana sesuatu menatap balik dengan kesabaran dua puluh delapan tahun."],
["kamu","Kita naik. Apa pun yang nunggu, kita hadapi sebagai enam. Bukan tujuh, bukan lima. Enam."]]},

// ================= CHAPTER 16 — PUNCAK TERAKHIR =================
{id:"c16s01",ch:16,title:"Pelana",bg:"puncak-fajar",time:"fajar",weather:"kabut",sound:"angin",chars:[["arga","tegang","kiri"],["raka","tegang","kanan"]],cg:"cg-puncak",lines:[
["","Pelana itu bukan puncak Wening. Puncak sebenarnya masih jauh di belakang kabut, tidak peduli pada kami. Ini hanya tanah datar tertinggi yang bisa dicapai manusia yang ingin pulang, dan pagi ini itu terasa seperti puncak terakhir yang penting."],
["","Posnya kecil, kayu dan seng, dengan tiang bendera tanpa bendera. Tidak ada cahaya kuning. Tidak ada lampu sama sekali. Kebiasaannya menyakitkan setelah semua tiruan yang terlalu berusaha."],
["raka","Ini yang di peta lama. Pos lima, dihapus dari peta baru. Koordinatnya cocok, bentuk atapnya cocok. Ini asli, {nama}. Aku berani bilang ini asli."],
["arga","SAR harusnya di sini sebelum fajar. Peluit dua kali itu dari arah sini. Tapi nggak ada tenda, nggak ada orang."],
["","Kabut bergerak di bawah pelana seperti laut yang pelan. Di kejauhan, sesaat, terlihat atap-atap Desa Kalireja, kecil dan nyata, lalu tertutup lagi. Peradaban ternyata sedekat itu, dan sejauh itu."],
["kirana","Mereka mungkin masih di bawah, naik dari sisi lain. Peluitnya kedengaran jauh karena kabut. Kita tunggu di sini, kayak kata Pak Wiryawan. Kita bikin diri kita gampang dilihat."]]},

{id:"c16s02",ch:16,title:"Pos yang Sebenarnya",bg:"pos-terakhir",time:"fajar",weather:"kabut",sound:"angin",chars:[["natasya","tegang","kanan"],["kirana","takut","tengah"]],lines:[
["","Di dalam pos ada bangku, kotak P3K kosong, dan dinding yang penuh coretan pendaki dari tahun-tahun ketika tempat ini masih punya nomor. Nama-nama, tanggal, keluhan soal hujan. Manusia biasa yang pulang dan lupa."],
["","Di dinding belakang, di bawah lapisan coretan yang lebih baru, ada enam nama yang ditulis dengan arang oleh tangan yang gemetar. Bima. Sari. Yoga. Lintang. Fajar. Ratna."],
["arga","Itu tulisan kakak gue. B-nya... dia selalu nulis B kayak gitu. Gue lihat di buku sekolahnya."],
["","Di bawah enam nama itu ada ruang kosong yang bersih, seukuran satu nama lagi, dan arang yang masih tergeletak di lantai di bawahnya. Dua puluh delapan tahun, dan ruang itu tidak pernah berdebu."],
["kirana","Ibu nggak nulis yang ketujuh. Dia pulang karena dia nggak nulis yang ketujuh."],
["","Kami berdiri di depan dinding itu seperti di depan cermin yang terlambat. Enam nama, satu ruang kosong, dan gunung yang sabar menunggu siapa yang akan melengkapinya."]],
hotspots:[
{id:"kotak-p3k",label:"Kotak P3K tua",x:22,y:55,lines:[
["","Di dalamnya tinggal perban yang sudah menguning dan botol antiseptik kosong. Di tutupnya, seseorang menempelkan plester membentuk angka enam."],
["kirana","Mereka juga ngitung. Sampai akhir mereka ngitung."]],fx:{petunjuk:1}},
{id:"coretan-dinding",label:"Coretan pendaki lama",x:70,y:38,lines:[
["","'Turun lewat sungai, jangan lewat tanda.' Tulisan itu ditimpa coretan lain, lalu ditulis lagi oleh tangan berbeda, lalu ditimpa lagi. Peringatan yang terus berusaha bertahan."],
["raka","Bukan cuma 1998. Gunung ini sudah lama begini. Yang pulang cuma nggak pernah bisa jelasin dengan cara yang didengerin orang."]],fx:{petunjuk:1}},
{id:"arang",label:"Arang di bawah enam nama",x:50,y:80,lines:[
["","Arangnya masih hitam pekat, tidak lembap seperti semua benda lain di pos ini. Aku tidak menyentuhnya. Ada benda yang menunggu untuk dipakai, dan menunggu itu sendiri sudah seperti tangan yang terulur."]],fx:{takut:1}}]},

{id:"c16s03",ch:16,title:"Buku yang Basah",bg:"pos-terakhir",time:"fajar",weather:"kabut",sound:"angin",chars:[["raka","tegang","kiri"],["arga","tegang","tengah"]],lines:[
["","Buku tamu yang sebenarnya ada di laci bangku, bengkak oleh lembap, halamannya menempel satu sama lain seperti orang yang berpegangan. Raka membukanya dengan kesabaran arsiparis, halaman demi halaman."],
["raka","1998. Rombongan Bima, enam orang, naik tanggal sembilan. Kolom turunnya kosong. Terus halaman berikutnya... ini yang hilang dari arsip. Ini halaman terakhirnya."],
["","Tulisan di halaman itu bukan tulisan petugas. Hurufnya besar-besar dan miring, ditulis dalam gelap atau dalam takut, dan kami membacanya bergantian karena tidak ada yang sanggup membacanya sendirian sampai selesai."],
["catatan","Jangan percaya kepada orang yang jumlahnya tidak sesuai. Dia datang kalau ada yang dijawab. Dia tinggal kalau ada yang difoto. Tinggalkan fotonya di sini. Sebut yang ada. Ikuti air."],
["arga","Itu tulisan Bima juga. Dia tahu. Di akhir, dia tahu caranya. Dia cuma... dia cuma nggak sempat, atau yang lain udah keburu pisah."],
["kamu","Kita masih berenam, Ga. Kita masih bisa nyelesaiin yang dia tulis. Itu bukan hal kecil. Itu seluruh bedanya."]],
choices:[
{t:"Baca instruksi itu keras-keras, sekali, untuk semua",fx:{percaya:2,petunjuk:1},reply:[
["","Aku membacanya seperti membaca prosedur keselamatan, datar dan jelas. Tinggalkan fotonya. Sebut yang ada. Ikuti air. Di luar pos, kabut bergerak gelisah, seperti mendengar namanya disebut dengan benar."],
["natasya","Foto yang mana? Foto tujuh orang itu. Yang di kamera digitalku. Dia tinggal karena ada yang difoto... aku yang foto, {nama}. Aku yang ngasih dia wajah."]]},
{t:"Simpan halaman itu, jangan ucapkan apa pun di sini",fx:{petunjuk:1,takut:1},items:{catatan:1},reply:[
["","Raka melipat salinannya dengan hati-hati, bukan aslinya. Aslinya milik pos ini. Kami sudah belajar tidak membawa pulang barang dari gunung ini."],
["raka","Instruksinya jelas. Yang nggak jelas cuma apakah kita masih punya tenaga buat ngelakuinnya urut."]]},
{t:"Tanya Arga apa yang ia butuhkan dari tempat ini",fx:{rel_arga:3,percaya:1},reply:[
["arga","Gue kira gue butuh nemuin dia. Ternyata gue cuma butuh tahu dia nggak mati sendirian sambil bingung. Dia tahu. Dia nulis buat yang berikutnya. Itu... itu kakak gue banget."],
["","Ia menyentuh nama Bima di dinding sekali, lalu menurunkan tangannya. Bukan perpisahan yang selesai, tapi perpisahan yang dimulai."]]}]},

{id:"c16s04",ch:16,title:"Foto Tujuh Orang",bg:"pos-terakhir",time:"fajar",weather:"kabut",sound:"angin",chars:[["natasya","takut","kanan"],["dimas","lelah","tengah"]],lines:[
["","Natasya mengeluarkan kamera digitalnya dengan baterai terakhir. Foto itu muncul di layar kecil: kami berenam di jalur, lelah dan kotor, dan di belakang Dimas, setengah tertutup bahunya, sosok ketujuh yang wajahnya tidak pernah selesai digambar cahaya."],
["natasya","Metadata-nya salah dari awal. Jamnya nggak pernah cocok. Aku fotografer, aku tahu kamera bisa salah. Tapi ini bukan salah. Ini dia, belajar dari file ini. Tiap kali aku buka, dia sedikit lebih jelas."],
["dimas","Dia berdiri di belakang gue karena gue yang hilang. Dia latihan jadi gue dari foto ini. Sepatu gue, jaket gue. Cuma dia nggak tahu gue kidal."],
["","Di layar, sosok itu memang memegang tongkat pendakian dengan tangan kanan. Detail kecil yang menyelamatkan kami kemarin, dan sekarang terlihat seperti retakan di seluruh penyamarannya."],
["kirana","Tinggalkan fotonya di sini, kata Bima. Bukan dihapus. Ditinggal. Kayak ngembaliin barang pinjaman."],
["","Natasya menatap kameranya, alat kerjanya, tabungannya dua tahun. Lalu ia mengeluarkan kartu memorinya dengan gerakan yang sangat pelan, seperti mencabut gigi sendiri."]],
choices:[
{t:"Tinggalkan kartu memori itu di pos, di bawah enam nama",fx:{percaya:2,petunjuk:1,kewarasan:1},flags:{tinggalkan_foto:1},reply:[
["natasya","Dua tahun foto di kartu ini. Tapi foto yang penting ada di film, dan film nggak bohong. Ambil. Yang ini punya kamu, dan kamu tetap di sini sama dia."],
["","Kartu kecil itu diletakkan di bawah dinding arang. Di luar, angin berhenti sesaat, seperti gunung sedang memeriksa apakah kami serius."]]},
{t:"Hapus fotonya saja, simpan kartunya",fx:{takut:1,petunjuk:0},flags:{tinggalkan_foto:0},reply:[
["","File itu terhapus. Lalu, saat Natasya menggulir galeri untuk memastikan, ada satu file baru tanpa nama di urutan terakhir, hitam seluruhnya, dengan tanggal besok."],
["natasya","Dia nggak di file-nya, {nama}. Dia di kebiasaan kita nyimpen. Aku nggak yakin hapus itu cukup."]]},
{t:"Bawa pulang sebagai bukti. Dunia harus tahu",fx:{takut:2,kewarasan:-1},flags:{tinggalkan_foto:0},items:{foto:1},reply:[
["raka","Bukti buat siapa? Yang pulang dari gunung ini nggak pernah didengerin. Dan kalau dia ikut di kartu itu, kita nggak pulang. Kita cuma pindah tempat."],
["","Natasya tetap menyimpannya, tapi tangannya gemetar. Keputusan yang belum selesai selalu terasa lebih berat daripada barangnya."]]}]},

{id:"c16s05",ch:16,title:"Urutan Nama",bg:"puncak-fajar",time:"fajar",weather:"kabut",sound:"angin",chars:[["kirana","tegang","tengah"],["raka","tegang","kiri"],["arga","tegang","kanan"]],puzzle:"urutan_nama",lines:[
["","Pak Wiryawan bilang hitung dengan mata. Bima menulis sebut yang ada. Di pelana itu, dengan kabut di semua sisi dan SAR yang belum terlihat, kami melakukan satu-satunya upacara yang kami punya."],
["raka","Urutan berangkat. Kayak di buku tamu basecamp, waktu kita masih orang kota yang ngeluh soal sinyal. Ketua dulu, terus sesuai daftar. Nggak ada yang ditambah, nggak ada yang dilompat."],
["","Kami berdiri melingkar menghadap ke dalam, supaya setiap wajah terlihat oleh wajah lain. Dimas duduk di ransel di tengah lingkaran, karena kakinya, dan karena tidak ada yang mau ia di pinggir lagi."],
["kamu","Aku sebut, kalian jawab dengan mata. Anggukan aja. Suara bisa ditiru. Wajah yang capek kayak gini nggak bisa."],
["","Kabut menekan lingkaran kami dari luar, dingin di punggung. Di suatu tempat di dalam putih itu, sesuatu ikut mendengarkan urutan yang benar, mungkin untuk pertama kalinya tanpa bisa menyela."]]},

{id:"c16s05b",ch:16,title:"Sesudah Enam",bg:"puncak-fajar",time:"fajar",weather:"kabut",sound:"angin",chars:[["arga","tegang","kiri"],["natasya","tegang","kanan"],["kirana","tegang","tengah"]],lines:[
["","Hitungan itu selesai, dan untuk beberapa detik tidak ada yang berani menjadi orang pertama yang bergerak. Kami berdiri melingkar seperti orang yang baru saja mengunci pintu dan mendengarkan apakah ada yang mencoba gagangnya dari luar."],
["","Tidak ada yang mencoba. Kabut di sekitar pelana tetap kabut. Angin tetap angin. Kemenangan di gunung ini ternyata tidak berbunyi apa-apa, dan kami harus belajar mempercayai keheningan yang biasa."],
["natasya","Aku mau kita sebut satu hal yang nggak ada di foto. Satu-satu. Biar kita ingat kita ini orang, bukan daftar. Aku mulai: aku takut ketinggian sebenarnya. Makanya aku selalu di belakang kamera."],
["dimas","Gue alergi kacang dan gue tetap bawa biskuit kacang buat kalian, karena gue teman yang baik dan perencanaan yang buruk. Itu gue. Yang palsu nggak akan ngaku sebodoh itu."],
["raka","Aku hafal arsip gunung ini tapi aku nggak pernah berani naik sendirian. Aku butuh kalian buat berani. Maaf aku nggak bilang dari awal."],
["kirana","Aku takut gelap dari kecil. Ibu selalu ninggalin lampu lorong menyala. Sekarang aku tahu kenapa, dan aku nggak marah lagi sama lampu itu."],
["arga","Gue pakai jam ayah gue karena jam gue sendiri hilang, dan gue malu bilang. Ketua pendakian yang kehilangan jam. Itu gue."],
["","Semua menatapku. Di luar lingkaran, kabut menunggu dengan sabar, tapi untuk sekali ini yang kami ucapkan bukan untuknya. Ini untuk kami, dan bedanya terasa di dada."]],
choices:[
{t:"Aku yang selalu melerai, dan aku capek jadi yang tenang",fx:{percaya:3,kewarasan:2},reply:[
["kamu","Aku takut dari senja pertama. Aku cuma jago kedengaran nggak takut. Kalau kita pulang, aku mau sesekali jadi orang yang ditenangin. Itu aja permintaan aku."],
["","Natasya memegang lenganku. Kirana mengangguk seperti mencatat janji. Di pelana yang dingin itu, kejujuran kecil kami terasa lebih hangat daripada api yang tidak jadi semalam."]]},
{t:"Aku ingat semua detail kalian. Itu tugasku di sini",fx:{petunjuk:2,percaya:2},reply:[
["kamu","Kidal, alergi, jam analog, peluit, arsip, kamera film. Aku hafal semuanya. Kalau ada yang datang dengan wajah kalian tapi tanpa detail itu, aku yang pertama bilang bukan."],
["raka","Itu bukan tugas kecil, {nama}. Di gunung ini, ingatan yang bener itu alat keselamatan. Kamu bawa itu dari awal."]]},
{t:"Cukup. Jangan beri kabut bahan baru lagi",fx:{kewarasan:1,takut:1},reply:[
["","Kami berhenti, dan keheningan sesudahnya sedikit kecewa, seperti cerita yang dipotong di tengah. Tapi kami sudah belajar harga dari cerita yang diceritakan kepada gelap."],
["arga","Oke. Sisanya di kota. Di tempat yang ada lampunya dan nggak ada yang ngitung kita dari luar tenda."]]}]},

{id:"c16s06",ch:16,title:"Suara Bima",bg:"puncak-fajar",time:"fajar",weather:"kabut",sound:"angin",chars:[["arga","takut","tengah"],["pendaki","netral","jauh"]],subtitle:"[suara laki-laki muda dari arah pos]",lines:[
["","Hitungan kami selesai di enam. Lalu, dari arah pos, suara laki-laki muda yang belum pernah kudengar memanggil nama yang paling tidak boleh dipanggil di gunung ini."],
["pendaki","Arga. Ga, ini gue. Lo udah gede aja."],
["","Arga tidak bergerak. Jam analog ayahnya di pergelangan tangannya berbunyi detik yang terlalu keras. Di kabut dekat pintu pos berdiri sosok pendaki dengan ransel model lama, wajahnya seperti foto yang terlalu sering dilipat."],
["pendaki","Lo nyari gue, kan. Gue di sini dari tadi. Sini, Ga. Jalur turun yang bener lewat belakang pos. Gue tunjukin."],
["arga","Kakak gue nggak pernah manggil gue Arga. Dia manggil gue Aga, karena waktu kecil gue nggak bisa bilang R. Lo tahu semua yang ada di arsip. Lo nggak tahu rumah gue."],
["","Sosok itu diam. Lalu, dengan suara yang sama, ia mencoba lagi, dan kali ini ia menyebut Aga, karena kami baru saja memberikannya."]],
choices:[
{t:"Berdiri di samping Arga. Ia tidak menghadapi ini sendirian",fx:{percaya:3,rel_arga:3},flags:{tolak_ketujuh:1},reply:[
["kamu","Kita nggak ngikutin siapa pun yang nggak ada di lingkaran tadi. Ga, lihat aku. Kakakmu nulis caranya pulang. Itu dia. Yang ini cuma gema yang rajin."],
["","Arga bernapas seperti orang yang baru muncul dari air. Ia membelakangi pos itu, dan membelakangi dua puluh delapan tahun, dan kakinya tidak goyah."]]},
{t:"Biarkan Arga menjawab sendiri, ini urusannya",fx:{takut:2,rel_arga:1},reply:[
["arga","Kalau lo kakak gue, lo bakal nyuruh gue pulang. Jadi gue pulang. Itu cara gue dengerin lo."],
["","Suara itu memanggil sekali lagi, lebih pelan, lalu kehilangan bentuknya di tengah nama. Arga menangis sambil berjalan, tanpa berhenti, seperti orang yang tahu berhenti itu berbahaya."]]},
{t:"Tanya sosok itu di mana Bima yang sebenarnya",fx:{takut:3,kewarasan:-2,petunjuk:1},flags:{jawab_panggilan:1},reply:[
["","Sosok itu mengangkat tangan dan menunjuk ke semua arah sekaligus, gerakan yang tidak dimiliki sendi manusia. Lalu kabut menutupnya, dan pertanyaan itu tinggal di kepalaku seperti utang."],
["raka","Jangan tanya lagi. Tiap pertanyaan itu pintu, {nama}. Kita udah sepakat."]]}]},

{id:"c16s07",ch:16,title:"Peluit Sari",bg:"puncak-fajar",time:"fajar",weather:"kabut",sound:"angin",chars:[["kirana","tegang","tengah"],["natasya","tegang","kanan"]],sfx:"peluit",lines:[
["","Fajar seharusnya sudah terang, tapi kabut di pelana menahan pagi seperti menahan napas. SAR belum terlihat. Radio kami mati. Satu-satunya alat komunikasi yang tersisa tergantung di leher Kirana, berumur lebih tua dari kami semua."],
["kirana","Ibu tiup tiga kali di sini, dua puluh delapan tahun lalu. Terus dia turun sendirian karena yang lain udah nggak bisa dihitung lagi. Aku nggak mau turun sendirian. Jadi kita tiup bareng-bareng, maksudku... kalian di sini. Kalian jangan ke mana-mana."],
["","Tiga tiupan pendek membelah kabut. Kami menunggu jawaban dua kali seperti menunggu hasil ujian. Yang datang pertama justru tiga tiupan dari belakang pos, persis, terlalu dekat."],
["dimas","Itu yang palsu. Yang palsu selalu buru-buru. Kayak orang yang takut kehabisan giliran."],
["","Lalu, dari bawah pelana, dari arah jalur Kalireja yang sebenarnya, terdengar dua tiupan yang serak dan manusiawi, disusul batuk seseorang yang kedinginan."]],
choices:[
{t:"Jawab dua tiupan itu, abaikan yang tiga",fx:{percaya:2,petunjuk:1},flags:{peluit_sari:1},reply:[
["","Kirana meniup tiga kali lagi ke arah bawah, tangan mantap sekarang. Jawaban dua kali datang lebih dekat, dan ada suara orang berteriak soal tali dan tandu, suara yang membosankan dan indah."],
["kirana","Mereka naik. Mereka beneran naik. Ibu dulu nggak ditunggu siapa-siapa. Kita ditunggu."]]},
{t:"Diam, jangan beri hutan suara lagi",fx:{takut:1,kewarasan:1},reply:[
["","Kami diam dan membiarkan dua tiupan itu mencari kami sendiri. Rasanya seperti bersembunyi dari penyelamat, tapi di gunung ini diam adalah bahasa yang paling sulit dipalsukan."],
["raka","Mereka tahu posnya. Mereka bakal sampai. Yang penting waktu mereka sampai, kita masih enam."]]},
{t:"Tiup terus sampai ada yang terlihat",fx:{stamina:-1,takut:2},reply:[
["","Peluit itu berbunyi sampai pipi Kirana gemetar. Kabut menjawab dari tiga arah dengan tiga pola berbeda, dan untuk sesaat kami tidak tahu mana yang manusia."],
["arga","Cukup. Cukup, Kirana. Kita kasih dia terlalu banyak bahan. Sekarang kita pakai mata."]]}]},

{id:"c16s08",ch:16,title:"Frame Terakhir",bg:"puncak-fajar",time:"fajar",weather:"kabut",sound:"angin",chars:[["natasya","tegang","kanan"],["dimas","lelah","tengah"]],lines:[
["","Natasya memeriksa kamera filmnya. Tiga frame tersisa, dan ia memutuskan satu untuk sekarang, sebelum apa pun terjadi, sebagai catatan keadaan kami yang jujur."],
["natasya","Berdiri yang rapat. Dimas di tengah. Nggak usah senyum, senyum itu buat orang yang punya tenaga bohong. Aku pakai timer mekanis, jadi aku juga masuk. Enam orang, satu frame."],
["","Kami berdesakan di depan pos seperti keluarga yang baru selamat dari sesuatu yang belum selesai. Rana berbunyi. Bunyi mekanis kecil itu terasa seperti stempel di dokumen penting."],
["natasya","Film nggak bisa diedit di gunung. Apa pun yang ada di frame itu, itu yang beneran berdiri di sini. Nanti di kota kita lihat bareng-bareng. Atau nggak usah dilihat sama sekali."],
["dimas","Gue mau lihat. Gue mau buktiin gue cakep bahkan waktu hampir mati. Itu warisan gue."],
["","Kami tertawa, pendek dan serak, dan kabut di sekitar pelana seperti mundur selangkah. Tawa yang tidak direncanakan ternyata juga sulit ditiru."]]},

{id:"c16s08b",ch:16,title:"Tanda untuk yang Naik",bg:"puncak-fajar",time:"fajar",weather:"berawan",sound:"angin",chars:[["arga","tegang","kiri"],["raka","tegang","kanan"],["kirana","lelah","tengah"]],lines:[
["","Sambil menunggu, Arga kembali jadi instruktur outdoor, dan kali ini tidak ada yang mengejeknya. Jaket kuning mustard Natasya dibentangkan di batu tertinggi. Matras oranye ditindih batu membentuk tanda yang bisa dilihat dari bawah."],
["arga","Warna yang nggak ada di gunung. Itu aturan sinyal. Kalau SAR lihat kuning dan oranye di pelana, mereka tahu itu manusia. Kabut nggak pakai warna norak."],
["natasya","Jaketku disebut norak di saat kayak gini. Catat ya, {nama}. Kalau kita pulang, dia yang bayar makan."],
["","Kami bekerja pelan karena badan kami pelan, tapi pekerjaan itu memberi bentuk pada penantian. Raka menyusun batu jadi panah yang menunjuk pos. Kirana memeriksa kaki Dimas lagi dan mengganti balutannya dengan kain terakhir yang kering."],
["","Di bawah, kabut bergerak seperti sungai kedua yang mengalir ke arah yang salah. Sesekali terdengar peluit dua kali, jauh, lalu hilang. Setiap kali, kami berhenti bekerja dan mendengarkan dengan seluruh badan."],
["dimas","Gue mau bantu tapi gue ditugaskan jadi korban yang kooperatif. Itu peran penting. Gue mainin dengan serius."],
["kirana","Kamu korban paling banyak omong yang pernah aku rawat. Itu tanda bagus. Yang diam itu yang aku takutin."]],
choices:[
{t:"Buat tanda enam garis batu, biar SAR tahu jumlah kami",fx:{percaya:2,petunjuk:1},reply:[
["","Enam garis batu putih di tanah datar pelana, rapi dan jelas. Bukan untuk gunung. Untuk manusia yang naik dengan tandu dan perlu tahu berapa orang yang mereka cari."],
["raka","Enam. Ditulis pakai batu, bukan suara. Batu nggak bisa ditiru kabut. Aku suka cara kita belajar, meski mahal."]]},
{t:"Hemat tenaga, duduk dan jaga Dimas saja",fx:{stamina:2,kesehatan:1},reply:[
["","Kami bergantian duduk di samping Dimas, memastikan ia minum seteguk demi seteguk. Penantian yang dirawat ternyata tidak kalah penting dari sinyal yang dibentangkan."],
["dimas","Kalau gue ketiduran, jangan biarin gue mimpi yang aneh-aneh. Bangunin gue pakai cerita bosen. Kalian jago itu."]]},
{t:"Periksa turunan sungai dari tepi pelana, petakan jalannya",fx:{petunjuk:2,stamina:-1},flags:{ikuti_sungai:1},reply:[
["","Dari tepi pelana, sungai terlihat putus-putus di bawah kabut, tapi arahnya jelas: turun, belok di tebing hitam, lalu lurus ke desa. Aku menghafalnya seperti menghafal urutan potongan video."],
["kamu","Kalau kita harus turun sendiri, kita tahu jalannya. Air dulu, tebing hitam, terus jangan lepas suara airnya. Itu peta kita."]]}],
hotspots:[
{id:"tiang-bendera",label:"Tiang bendera tanpa bendera",x:55,y:25,lines:[
["","Talinya masih ada, berderit pelan tertiup angin. Di dasar tiang, seseorang mengukir tahun-tahun kedatangan relawan, berhenti lama, lalu mulai lagi dengan tangan yang lebih tua."],
["arga","Pak Wiryawan naik tiap tahun. Sendirian. Dia nggak pernah cerita di basecamp."]],fx:{petunjuk:1}},
{id:"batu-panah",label:"Panah batu buatan Raka",x:35,y:75,lines:[
["","Panahnya menunjuk pos, bukan jalur. Raka bilang orang yang mencari harus menemukan orangnya dulu, bukan jalannya. Setelah dua hari ini, tidak ada yang membantah logika itu."]],fx:{kewarasan:1}}]},

{id:"c16s09",ch:16,title:"Dimas yang Mana",bg:"hutan-kabut",time:"fajar",weather:"kabut",sound:"angin",chars:[["dimas","takut","tengah"],["ketujuh","netral","jauh"]],lines:[
["","Ia datang dari sisi sungai, berjalan tegak dengan dua kaki yang sehat. Sepatu biru, tali oranye, jaket yang sama. Wajah Dimas yang tidak demam, tidak kotor, tidak lelah."],
["ketujuh","Eh, kalian di sini. Gue nyari kalian dari tadi. Yang di tengah itu siapa? Kok mirip gue?"],
["","Dimas yang asli, duduk di ransel dengan kaki bengkak dan bibir pecah, menatap dirinya yang lebih rapi itu dengan ekspresi orang yang melihat foto profilnya dipakai orang lain."],
["dimas","Secara ilmiah, gue tersinggung. Dia bahkan nggak keringetan. Gue kerja keras buat keringet ini."],
["","Sosok itu tersenyum dengan jeda yang salah. Sepatunya kering di tanah yang basah. Napasnya tidak berembun di udara fajar yang dingin. Dan ia mengulurkan tangan kanan, selalu tangan kanan."]],
choices:[
{t:"Sebut cacatnya satu per satu, keras dan jelas",fx:{petunjuk:2,percaya:2},flags:{sadar_kidal:1,sadar_sepatu:1,tolak_ketujuh:1},reply:[
["kamu","Dimas kidal. Dimas alergi kacang. Sepatu Dimas basah dari kemarin dan talinya beda sebelah. Kamu cuma foto yang jalan. Kami nggak ngitung foto."],
["","Setiap kalimat membuat sosok itu sedikit kurang selesai, seperti gambar yang resolusinya diturunkan. Pada kalimat terakhir, wajahnya tinggal kebiasaan cahaya, dan kabut mengambilnya kembali."]]},
{t:"Lempar biskuit kacang terakhir ke arahnya",fx:{petunjuk:1,takut:1,makanan:-1},flags:{sadar_alergi:1},reply:[
["","Sosok itu menangkapnya dengan tangan kanan dan, karena ia hanya tahu manusia makan, mengangkatnya ke mulut yang tidak pernah benar-benar ada. Dimas asli bergidik di ranselnya."],
["dimas","Gue yang alergi aja nggak seberani itu. Udah, itu bukan gue. Itu bahkan bukan orang yang sayang nyawa."]]},
{t:"Jangan bicara padanya. Lihat Dimas yang asli saja",fx:{kewarasan:1,percaya:1,takut:1},flags:{tolak_ketujuh:1},reply:[
["","Kami berenam saling menatap dalam lingkaran kecil yang keras kepala. Di luar lingkaran, suara Dimas yang rapi itu mencoba tiga lelucon yang pernah diucapkan Dimas asli, urutannya salah semua."],
["","Lalu ia kehabisan bahan. Hening yang ditinggalkannya adalah hening yang bersih pertama pagi itu."]]}]},

{id:"c16s10",ch:16,title:"Tawaran untuk Berpencar",bg:"puncak-fajar",time:"fajar",weather:"kabut",sound:"angin",chars:[["arga","tegang","kiri"],["raka","tegang","kanan"],["kirana","takut","tengah"]],lines:[
["","Suara SAR terdengar lagi, tapi kabut memutar arahnya. Sekali dari bawah, sekali dari belakang pos, sekali dari tempat yang tidak mungkin. Gunung ini tidak bisa menciptakan penyelamat, tapi ia bisa mengacak petunjuknya."],
["arga","Kalau kita mencar tiga arah, salah satu pasti ketemu mereka. Itu prosedur pencarian standar. Kita yang diam di sini malah bisa kelewatan."],
["raka","Tim 1998 mencar di pelana ini. Itu kalimat terakhir di laporan relawan. 'Rombongan diduga berpencar mencari jalur.' Diduga, karena nggak ada yang bisa ditanya."],
["","Dimas tidak bisa berjalan sendiri. Kirana gemetar kedinginan. Baterai senter tinggal bayangan. Setiap pilihan yang masuk akal di kota terdengar seperti jebakan di sini, dan kami semua tahu alasannya."],
["kirana","Ibu pulang sendirian dan dia nggak pernah beneran pulang. Aku lihat itu seumur hidupku. Kita jangan kasih gunung ini enam cerita terpisah."]],
choices:[
{t:"Tetap berenam. SAR yang datang ke kami",fx:{percaya:3,kewarasan:1},flags:{kelompok_pecah:0},reply:[
["kamu","Kita titik yang diam. Manusia bisa nemuin titik yang diam. Yang hilang itu yang gerak sendirian. Kita udah belajar itu dengan cara paling mahal."],
["","Arga mengangguk dan duduk, benar-benar duduk, untuk pertama kalinya sejak fajar. Ketua kami berhenti memimpin pelarian dan mulai memimpin penantian."]]},
{t:"Berpencar berpasangan, cari suara SAR",fx:{takut:3,stamina:-2},flags:{kelompok_pecah:1},reply:[
["","Tiga pasang, tiga arah, janji kembali dalam sepuluh menit. Kabut menelan pasangan lain dalam dua puluh langkah, dan sepuluh menit di gunung ini ternyata ukuran yang bisa dinegosiasikan oleh sesuatu yang bukan kami."],
["","Saat kami berkumpul lagi, semua kembali. Tapi tidak ada yang bisa memastikan urutan kembalinya, dan keraguan kecil itu ikut duduk di antara kami."]]},
{t:"Kirim satu orang tercepat menuruni jalur",fx:{takut:2,percaya:-2},flags:{kelompok_pecah:1},reply:[
["","Raka pergi dan kembali terlalu cepat, napasnya terlalu teratur, dan ia sendiri yang pertama menyadari tatapan kami."],
["raka","Aku aku. Tanya aku apa aja. Tanya yang nggak ada di arsip. Tolong tanya, biar aku juga yakin."]]}]},

{id:"c16s11",ch:16,title:"Badan Terakhir",bg:"pos-terakhir",time:"fajar",weather:"berawan",sound:"angin",chars:[["kirana","lelah","tengah"],["dimas","lelah","kiri"],["natasya","lelah","kanan"]],lines:[
["","Menunggu ternyata pekerjaan fisik. Dingin masuk lewat sepatu basah, demam Dimas naik turun seperti sinyal, dan perut kami sudah berhenti protes, yang kata Kirana justru tanda buruk."],
["kirana","Cokelat terakhir. Bagi enam. Gula buat otak, biar otak nggak mulai ngarang orang ketujuh sendiri. Halusinasi itu nyata, dan aku nggak mau kita kalah sama biologi setelah menang lawan... apa pun itu."],
["","Kami makan cokelat seukuran kuku masing-masing dengan keseriusan upacara. Natasya menjilat bungkusnya tanpa malu. Di kota kami akan menertawakan ini. Di sini tidak ada yang tertawa."],
["dimas","Kalau kita pulang, gue traktir semua orang makan sampai kalian benci gue. Itu janji barista. Janji paling suci yang gue punya."],
["","Di bawah pelana, kabut mulai robek di beberapa tempat. Terlihat punggungan, lalu sungai seperti benang perak, lalu hilang lagi. Pagi sedang bernegosiasi dengan gunung, dan kami adalah barang yang diperebutkan."]],
choices:[
{t:"Jaga semua tetap bangun dan bicara hal biasa",fx:{kewarasan:2,percaya:1,stamina:-1},reply:[
["","Kami membicarakan kos, tenggat editan, ibu Raka yang selalu menelepon jam sembilan, kopi yang akan dibuat Dimas. Hal-hal biasa itu ternyata tali juga, mengikat kami ke kehidupan yang menunggu di bawah."],
["natasya","Terus ngomong yang bosenin. Hutan ini nggak bisa niru bosen. Dia cuma bisa niru yang penting-penting."]]},
{t:"Tidur bergantian, dijaga berdua",fx:{stamina:2,takut:1},reply:[
["","Tidur dua puluh menit di lantai pos terasa seperti mencuri. Yang menjaga duduk menghadap pintu, menghitung napas yang tidur, memastikan jumlahnya tidak bertambah dalam gelap."],
["kirana","Enam napas. Aku hitung terus. Kalau ada yang ketujuh, aku bangunin semua dan kita mulai lagi dari satu."]]},
{t:"Periksa ulang semua petunjuk, susun polanya",fx:{petunjuk:2,kewarasan:1},reply:[
["raka","Dijawab, dia datang. Difoto, dia tinggal. Terpisah, dia niru. Dilawan pakai nama yang ada dan air yang turun, dia kehabisan bahan. Ini bukan hantu, {nama}. Ini gema yang dikasih makan."],
["kamu","Berarti kita berhenti ngasih makan. Sampai SAR datang, sampai di bawah, sampai kapan pun."]]}]},

{id:"c16s12",ch:16,title:"Radio yang Bangun",bg:"puncak-fajar",time:"fajar",weather:"berawan",sound:"angin",chars:[["arga","tegang","tengah"],["raka","tegang","kiri"]],subtitle:"[desis radio yang lemah]",lines:[
["","Radio yang kami kira mati ternyata menyimpan napas terakhir, seperti banyak hal di gunung ini. Desisnya tipis, lalu suara Pak Wiryawan masuk di sela angin."],
["radio","...pelana, jawab kalau dengar. Tim SAR di bawah pos empat. Kabutnya tebal di jalur. Kalian berapa orang sekarang? Jawab angkanya saja."],
["","Semua menatap radio itu. Pertanyaan sederhana dari manusia, atau pertanyaan paling berbahaya yang bisa diajukan gunung ini dengan suara manusia."],
["raka","Pak Wiryawan bilang hitung dengan mata. Dia nggak akan nanya angka lewat radio. Dia tahu persis kenapa nggak."],
["radio","Berapa orang? Cepat. Baterai kalian mau habis, kan. Berapa?"],
["","Suara itu tahu soal baterai. Tentu saja ia tahu. Kami yang mengatakannya, kemarin, di frekuensi yang sama, kepada udara yang kami kira hanya didengar manusia."]],
choices:[
{t:"Matikan radio. Manusia yang asli akan datang dengan kaki",fx:{percaya:2,kewarasan:1,petunjuk:1},flags:{tolak_ketujuh:1},reply:[
["kamu","Pak Wiryawan nggak butuh angka dari kita. Dia yang ngajarin kita nggak ngasih angka ke suara."],
["","Klik radio yang mati terdengar final. Di kabut bawah, sesuatu yang tadi berharap akhirnya berhenti berharap dengan cara yang bisa kami rasakan di kulit."]]},
{t:"Jawab: enam. Tegas, sekali",fx:{percaya:1,takut:2},reply:[
["","Desis panjang. Lalu suara itu mengulang angka kami dengan kepuasan yang tidak dimiliki petugas mana pun, dan radio itu mati sendiri."],
["arga","Kita kasih dia angka yang benar. Semoga angka yang benar nggak bisa dia pakai. Semoga."]]},
{t:"Tanya balik: Bapak jawab peluit berapa kali?",fx:{petunjuk:2,takut:1},reply:[
["","Hening. Lalu desis, lalu suara itu mencoba tertawa seperti orang tua dan gagal di tengah. Radio mati dengan bunyi seperti napas yang ditarik kembali."],
["kirana","Dia nggak tahu. Karena dua tiupan itu bukan dari dia. Yang manusia tetap manusia, {nama}. Itu kabar baik."]]}]},

{id:"c16s12b",ch:16,title:"Megafon di Bawah",bg:"puncak-fajar",time:"pagi",weather:"berawan",sound:"angin",chars:[["arga","tegang","kiri"],["kirana","tegang","tengah"],["dimas","lelah","kanan"]],subtitle:"[megafon serak dari bawah pelana]",lines:[
["","Lalu, dari bawah pelana, datang suara yang tidak bisa ditiru kabut karena terlalu jelek: megafon yang baterainya lemah, dipegang orang yang kedinginan, mengucapkan nama rombongan kami dengan ejaan yang salah."],
["radio","Rombongan Arga! Tetap di tempat! Tim SAR naik dari pos empat! Jangan turun lewat tebing!"],
["dimas","Dia salah eja nama kita dan suaranya jelek banget. Gue cinta orang itu. Itu manusia paling manusia yang pernah gue dengar."],
["","Kami tertawa dan menangis pada saat yang sama, yang ternyata bisa dilakukan badan yang sudah tidak punya tenaga untuk memilih. Kirana mengangkat peluit ibunya, lalu berhenti, menatap kami untuk izin."],
["kirana","Tiga kali. Kayak Ibu. Biar mereka tahu persis di mana kita, dan biar gunung ini dengar kita nggak takut lagi sama suaranya sendiri."],
["","Tiga tiupan pendek turun ke lembah. Jawabannya dua, lalu megafon itu lagi, lebih dekat, menyuruh kami tetap berenam dan tetap terlihat. Tetap berenam. Petugas itu tidak tahu betapa tepatnya perintah itu, atau mungkin Pak Wiryawan yang menitipkannya."],
["arga","Denger itu? Kita ditunggu, kita dicari, dan kita disuruh tetap berenam sama orang yang bahkan nggak kenal kita. Kita nggak sendirian lagi di gunung ini."],
["","Tapi kabut di turunan terakhir belum pergi, dan kami semua tahu gunung Wening tidak pernah menyerahkan siapa pun hanya karena ada megafon. Ia menyerahkan orang yang hitungannya selesai."]],
choices:[
{t:"Jawab megafon itu bersama-sama, enam suara",fx:{percaya:2,kewarasan:1},reply:[
["","Kami berteriak bersama, serak dan tidak kompak, dan suara itu turun ke lembah seperti barang bukti. Di bawah, seseorang berteriak balik dengan lega yang tidak dibuat-buat."],
["natasya","Enam suara. Aku hitung. Nggak ada yang ketujuh ikut teriak. Itu pertama kalinya dari kemarin."]]},
{t:"Hemat suara, biarkan peluit yang bekerja",fx:{stamina:1,percaya:1},flags:{peluit_sari:1},reply:[
["","Peluit Sari berbunyi tiga kali lagi, jernih di udara pagi. Dua tiupan jawaban datang lebih cepat kali ini, seperti orang yang sudah tahu arah dan hanya butuh diyakinkan."],
["kirana","Ibu tiup ini sendirian. Aku tiup ini bareng kalian. Mungkin itu seluruh bedanya dari awal."]]},
{t:"Periksa Dimas sekali lagi sebelum turunan terakhir",fx:{kesehatan:1,rel_dimas:2},reply:[
["kirana","Demam turun, kaki stabil. Dia bisa ditandu, dia bisa protes, dua-duanya tanda bagus. Kita siap, {nama}. Badan kita siap. Tinggal gunungnya yang harus setuju."],
["dimas","Gue siap dipulangkan. Secara ilmiah, itu kalimat paling indah yang pernah gue ucapin."]]}]},

{id:"c16s13",ch:16,title:"Jalan Turun yang Ditawarkan",bg:"tebing",time:"pagi",weather:"kabut",sound:"angin",chars:[["natasya","takut","kanan"],["arga","tegang","kiri"]],lines:[
["","Kabut membuka satu koridor bersih di sisi pelana, seperti pintu yang sengaja dibukakan. Di ujungnya terlihat jalur turun yang kering, penanda rapi, dan jauh di bawah, atap basecamp dengan asap dapur yang naik lurus."],
["natasya","Itu terlalu jelas. Kabut segini, kita nggak mungkin lihat basecamp. Itu foto, {nama}. Itu ingatan kita soal basecamp, dipasang di ujung jalur."],
["","Di sisi lain pelana, sungai terdengar di bawah tebing, tidak terlihat, hanya suara air yang turun ke tempat yang lebih rendah seperti yang selalu ia lakukan. Dua tawaran terakhir: yang terlihat sempurna, dan yang hanya terdengar benar."],
["arga","SAR naik dari jalur resmi. Kalau kita turun lewat sungai, kita bisa nggak ketemu mereka. Kalau kita diam di sini, kabut bisa nutup lagi sampai malam. Gue butuh keputusan, dan gue nggak mau mutusin sendirian lagi."],
["","Semua menatapku lagi, seperti di tepi sungai kemarin. Bedanya, kali ini aku tahu harga dari setiap jawaban, dan mereka juga tahu, dan kami tetap harus memilih satu."]],
choices:[
{t:"Turun mengikuti sungai. Air yang membawa kami sejauh ini",fx:{percaya:2,petunjuk:1,stamina:-2},flags:{ikuti_sungai:1},reply:[
["kamu","Bima nulis ikuti air. Pak Wiryawan bilang ikuti air. Yang nawarin jalan kering itu cuma gunung ini. Kita dengerin manusia."],
["","Kami menuruni sisi sungai berbaris, Dimas dipapah di tengah. Di belakang kami, koridor bersih itu menutup tanpa suara, seperti toko yang kehabisan pelanggan."]]},
{t:"Ambil jalur kering yang terlihat. Kami sudah terlalu lelah",fx:{stamina:1,takut:2},flags:{ikuti_sungai:0},reply:[
["","Jalurnya memang kering. Penandanya memang rapi. Dan setelah dua puluh menit menurun, tiang bendera tanpa bendera muncul lagi di depan kami, dari arah yang seharusnya sudah kami tinggalkan."],
["raka","Loopnya lebih pendek sekarang. Dia nggak butuh kita jauh. Dia cuma butuh kita setuju."]]},
{t:"Diam di pelana, percaya SAR menemukan titik yang diam",fx:{percaya:2,kewarasan:1},reply:[
["","Kami duduk melingkar menghadap keluar seperti benteng kecil yang menyedihkan. Kabut datang dan pergi. Setiap kali ia pergi, desa di bawah sedikit lebih nyata, dan kami sedikit lebih berani berharap."],
["kirana","Ibu dulu jalan terus karena nggak ada yang nunggu. Kita diam karena ada. Itu beda. Itu harus jadi beda."]]}]},

{id:"c16s14",ch:16,title:"Enam Nama di Dinding",bg:"pos-terakhir",time:"pagi",weather:"berawan",sound:"angin",chars:[["arga","lelah","tengah"],["kirana","lelah","kanan"],["raka","lelah","kiri"]],lines:[
["","Sebelum apa pun yang akan terjadi terjadi, Arga berdiri di depan dinding arang itu sekali lagi. Enam nama lama, satu ruang kosong yang bersih."],
["arga","Gue nggak akan nulis nama gue di situ. Gue nggak akan nulis nama siapa pun. Kakak gue bukan ruang kosong yang harus gue isi. Dia orang yang nulis peringatan buat kita. Itu cukup. Harus cukup."],
["kirana","Nanti di bawah, aku mau cerita ke Ibu. Bukan semuanya. Cuma bilang peluitnya kepakai, dan aku pulang bareng teman-temanku. Biar dia tahu ceritanya bisa berakhir beda."],
["raka","Aku akan benerin arsipnya. Bukan buat sensasi. Buat petugas berikutnya, biar peringatannya nggak cuma jadi cerita seram yang diketawain pendaki kota."],
["","Natasya tidak memotret dinding itu. Untuk pertama kalinya ia membiarkan sesuatu hanya jadi ingatan, dan aku mengerti itu caranya berhenti memberi makan."],
["dimas","Gue cuma mau pulang dan ganti kaus kaki. Cita-cita gue sekarang sederhana dan gue bangga."]]},

{id:"c16s14b",ch:16,title:"Yang Akan Dikatakan di Bawah",bg:"pos-terakhir",time:"pagi",weather:"berawan",sound:"angin",chars:[["kirana","lelah","tengah"],["natasya","lelah","kanan"],["raka","lelah","kiri"]],lines:[
["","Sambil menunggu kabut memberi keputusan, kami membicarakan hal yang tidak berani kami bicarakan semalam: apa yang akan kami katakan di bawah, bila bawah itu benar-benar ada untuk kami."],
["natasya","Orang kota bakal bilang kita halu. Kurang makan, kurang tidur, sugesti. Aku fotografer, aku tahu foto film kita cuma bakal nunjukin enam orang capek. Mungkin itu memang harus cukup."],
["raka","Arsip nggak butuh orang percaya. Arsip butuh catatan yang bener. Aku akan nulis semuanya, tanggal, jam, urutan. Biar yang berikutnya punya lebih dari peringatan di dinding."],
["kirana","Aku cuma mau Ibu tahu aku ngerti sekarang. Nggak usah detail. Dia udah nanggung detailnya dua puluh delapan tahun. Giliran aku yang jagain dia dari cerita itu."],
["dimas","Gue akan bilang gue jatuh, kaki gue bengkak, teman-teman gue hebat. Itu versi yang bisa didengerin ibu gue tanpa pingsan. Sisanya buat kita berenam."],
["arga","Gue akan bilang ke ayah gue kalau Bima nulis peringatan buat orang lain. Bukan hilang tanpa guna. Dia jagain gunung ini dari dalam. Ayah gue perlu dengar itu sebelum dia terlalu tua buat dengar apa pun."],
["","Aku menatap mereka satu per satu dan menyadari kami sudah berubah dari rombongan pendakian jadi saksi. Saksi tidak harus dipercaya semua orang. Saksi hanya harus ingat dengan benar."]],
choices:[
{t:"Kita ingat dengan benar, itu janji kita berenam",fx:{percaya:3,kewarasan:1},reply:[
["kamu","Nggak ada yang nambah-nambahin, nggak ada yang ngurang-ngurangin. Enam orang, satu gunung, dan kita pulang karena kita nggak lepas satu sama lain. Itu ceritanya."],
["","Tidak ada yang mengulurkan tangan untuk tos atau janji kelingking. Kami hanya mengangguk, enam kali, dan anggukan itu terasa seperti tanda tangan."]]},
{t:"Tulis semuanya sekarang di buku Raka, sebelum ingatan nego",fx:{petunjuk:2},items:{catatan:1},reply:[
["","Raka menulis dengan huruf kecil yang rapi: sungai, peluit dua kali, foto yang ditinggal, nama yang disebut dengan mata. Prosedur pulang dari gunung yang tidak punya prosedur."],
["raka","Kalau buku ini sampai bawah, gunung ini kehilangan rahasia terbaiknya. Aku nggak sabar jadi orang yang ngebocorinnya dengan cara yang bosenin."]]},
{t:"Jangan janji apa-apa dulu. Turun dulu, baru cerita",fx:{takut:1,kewarasan:1},reply:[
["arga","Bener. Gunung ini dengerin rencana. Kita nggak kasih dia rencana lagi. Kita kasih dia punggung kita, itu aja."],
["","Kami diam dan mendengarkan angin. Di bawah pelana, samar, ada suara manusia yang naik, dan kali ini tidak ada yang berani berharap terlalu keras."]]}]},

{id:"c16s15",ch:16,title:"Hitungan Terakhir",bg:"puncak-fajar",time:"pagi",weather:"kabut",sound:"angin",chars:[["ketujuh","netral","jauh"],["kirana","takut","tengah"],["arga","tegang","kiri"]],subtitle:"[banyak suara menghitung dari kabut]",lines:[
["","Kabut terakhir datang dari semua sisi sekaligus, dan kali ini ia membawa semua suara yang pernah kami berikan. Ibu Kirana. Bima. Dimas yang rapi. Pak Wiryawan di radio. Kami sendiri, pada hari-hari ketika kami masih menjawab."],
["ketujuh","Satu. Dua. Tiga. Empat. Lima. Enam."],
["","Suara-suara itu menghitung bergantian, setiap angka dengan mulut yang berbeda, seperti paduan suara yang hanya tahu satu lagu. Di angka enam mereka berhenti, dan seluruh gunung menunggu kami melengkapinya."],
["","Dimas menggenggam lengan jaketku. Natasya menggenggam kamera filmnya seperti jimat. Kirana memegang peluit ibunya, tidak meniupnya, hanya memegangnya."],
["raka","Ini bagian terakhirnya. Dia nggak bisa maksa. Dia cuma bisa nunggu kita capek. Jadi jangan capek lima menit lagi. Tolong, lima menit lagi aja."],
["","Di bawah pelana, samar di sela hitungan yang menunggu, terdengar suara yang tidak ikut menghitung: air yang turun, dan jauh di bawahnya, manusia yang naik sambil memanggil dengan cara yang biasa saja."]],
choices:[
{t:"Pegang satu sama lain. Tidak ada yang menjawab hitungan itu",fx:{percaya:3,kewarasan:2},flags:{tolak_ketujuh:1},reply:[
["","Kami berenam berpegangan seperti anak kecil di penyeberangan. Hitungan itu mengulang, semakin pelan, semakin kehilangan suara, sampai tinggal satu suara yang tidak mirip siapa pun."],
["","Lalu suara itu pun berhenti. Bukan karena kami kuat. Karena kami selesai, dan selesai adalah kata yang tidak pernah ia pelajari."]]},
{t:"Sebut enam nama kami menimpa hitungannya",fx:{percaya:2,petunjuk:1,takut:1},flags:{tolak_ketujuh:1},reply:[
["kamu","Arga Pradipta. Natasya Larasati. Dimas Aditya. Raka Mahesa. Kirana Ayu. Dan aku, {nama}. Itu semua. Itu seluruh daftarnya."],
["","Setiap nama mendarat seperti pasak tenda. Kabut di sekitar kami menipis selapis demi selapis, dan untuk pertama kalinya pagi itu, bayangan kami jatuh ke arah yang benar."]]},
{t:"Teriak supaya berhenti, apa pun caranya",fx:{takut:3,kewarasan:-2},flags:{jawab_panggilan:1},reply:[
["","Teriakanku kembali dari kabut dengan suaraku sendiri, lebih tenang, mengucapkan angka yang tidak kuucapkan. Teman-temanku menatapku, dan aku tidak tahu lagi wajah siapa yang harus kupercaya lebih dulu."],
["kirana","{nama}. Lihat aku. Jangan dengerin yang itu. Lihat aku aja."]]}]},

{id:"c16s16",ch:16,title:"Cahaya di Bawah Kabut",bg:"puncak-fajar",time:"pagi",weather:"berawan",sound:"angin",chars:[["natasya","tegang","kanan"],["dimas","lelah","tengah"]],lines:[
["","Pagi akhirnya menang dengan cara yang membosankan: angin berubah arah. Kabut di pelana robek jadi potongan-potongan, lalu potongan itu pergi menuruni lembah seperti rombongan lain yang pulang lebih dulu."],
["","Di bawah kami terlihat sungai seluruhnya, berkelok ke Desa Kalireja. Terlihat jalur resmi, pos-pos kecil, dan di satu tikungan, titik-titik oranye yang bergerak naik berbaris. Jaket SAR. Warna yang tidak ditiru kabut karena terlalu norak untuk jadi hantu."],
["natasya","Itu mereka. {nama}, itu beneran mereka, dan mereka jalan kayak orang capek. Hantu nggak jalan kayak orang capek."],
["dimas","Gue mau nangis tapi air mata gue udah gue hemat dari kemarin. Ini dia. Ini momennya."],
["","Tapi di antara kami dan titik-titik oranye itu masih ada satu turunan kabut yang belum robek, sempit seperti pintu, dan di dalam pintu itu berdiri sosok terakhir dengan ransel model lama, tidak bergerak, tidak memanggil. Hanya menunggu keputusan kami soal siapa yang dihitung."]]},

{id:"c16s17",ch:16,title:"Pendaki di Pintu Kabut",bg:"pendaki-jauh",time:"pagi",weather:"kabut",sound:"angin",chars:[["pendaki","netral","jauh"],["arga","tegang","kiri"],["kirana","takut","kanan"]],lines:[
["","Sosok di pintu kabut itu tidak seperti tiruan-tiruan sebelumnya. Ia tidak berusaha mirip siapa pun. Ransel lama, jaket yang warnanya sudah pergi, wajah yang tidak selesai, dan kesedihan yang terasa lebih tua dari gunung ini."],
["raka","Itu bukan dia. Maksudku, bukan yang ngitung. Yang ngitung itu gema. Yang ini... yang ini yang digemakan."],
["","Pendaki 1998 itu berdiri di tempat ia berhenti dua puluh delapan tahun lalu, di antara pos dan sungai, di antara peringatan yang ia tulis dan pulang yang tidak sempat ia selesaikan. Ia tidak mengulurkan tangan. Ia tidak memanggil nama."],
["arga","Ga... maksud gue. Bang. Gue pulang ya. Gue bawa teman-teman gue pulang. Lo yang ngajarin caranya, jadi lo jangan marah kalau gue nurut."],
["","Sosok itu bergeser sedikit ke sisi jalur. Bukan menghilang. Hanya memberi jalan, seperti pendaki lain di jalur sempit yang tahu rombongan di belakangnya lebih lelah."],
["kirana","Dia nggak minta dihitung. Dari tadi yang minta dihitung bukan dia. Dia cuma mau ada yang selesai."]],
choices:[
{t:"Angguk padanya, lalu lewat tanpa berhenti",fx:{kewarasan:2,percaya:1},reply:[
["","Aku mengangguk seperti pada pendaki lain di gunung mana pun. Terima kasih, permisi, semoga sampai. Bahasa jalur yang paling tua, dan mungkin satu-satunya yang masih ia mengerti."],
["","Saat kami lewat, udara di sampingnya dingin seperti ruang yang lama ditutup. Tidak ada yang menoleh. Menoleh adalah kebiasaan yang sudah kami bayar mahal."]]},
{t:"Tinggalkan salinan peringatannya di pos, untuk yang berikutnya",fx:{petunjuk:1,percaya:2},reply:[
["","Raka menempelkan salinan halaman terakhir itu di dinding pos, di bawah enam nama, bukan di ruang kosongnya. Peringatan, bukan nama. Bedanya penting."],
["raka","Biar yang berikutnya baca sebelum kabut. Biar nggak ada lagi yang belajar dengan cara kita."]]},
{t:"Coba bicara padanya, tanya apa yang ia mau",fx:{takut:2,kewarasan:-1},reply:[
["","Ia tidak menjawab. Yang menjawab adalah kabut di belakangnya, dengan suaraku sendiri, mengulang pertanyaanku kata demi kata. Aku berhenti bertanya. Ada yang mendengarkan di gunung ini, dan bukan dia."],
["arga","Udah, {nama}. Dia udah bilang semua yang bisa dia bilang. Di dinding itu. Kita aja yang harus nurut."]]}]},

{id:"c16s18",ch:16,title:"Apa yang Dibawa Pulang",bg:"puncak-fajar",time:"pagi",weather:"berawan",sound:"angin",chars:[["natasya","tegang","kanan"],["raka","tegang","kiri"],["dimas","lelah","tengah"]],lines:[
["","Titik-titik oranye SAR semakin dekat, tapi turunan terakhir tetap harus kami jalani sendiri. Sebelum melangkah, Natasya memeriksa tasnya dengan gerakan orang yang mengaudit hidupnya."],
["natasya","Kamera film, isinya kita. Kamera digital, isinya... tergantung keputusan kita tadi. Aku mau kita yakin sekali lagi. Apa yang kita bawa pulang dari gunung ini, dan apa yang kita tinggal?"],
["raka","Bima nulis tinggalkan fotonya di sini. Bukan karena foto itu jahat. Karena dia tinggal di mana dia difoto. Kalau fotonya turun, dia turun. Itu logika gema, dan sejauh ini logika itu nggak pernah salah."],
["dimas","Gue nggak butuh bukti gue hampir digantiin foto. Gue butuh pulang dan jadi gue lagi, satu-satunya. Itu aja."],
["","Di bawah, suara manusia mulai terdengar jelas. Nama Arga dipanggil dengan megafon yang serak, cara yang tidak akan pernah dipakai kabut, karena kabut tidak pernah seserak dan secapek itu."]],
choices:[
{t:"Foto ketujuh tetap di pos. Kami pulang tanpa dia",fx:{percaya:2,petunjuk:1,kewarasan:1},flags:{tinggalkan_foto:1},reply:[
["natasya","Oke. Yang turun cuma film, dan film isinya enam orang capek. Kalau ada yang nanya, itu cerita kita. Enam orang capek yang pulang."],
["","Ia menutup tasnya dan mengembuskan napas panjang. Di pos di belakang kami, sesuatu yang kecil dan pipih tetap tergeletak di bawah enam nama, dan gunung menyimpannya seperti menyimpan semua yang ditinggalkan."]]},
{t:"Bawa fotonya. Bukti lebih penting dari takut",fx:{takut:2,percaya:-1},flags:{tinggalkan_foto:0},items:{foto:1},reply:[
["","Kartu memori itu kembali ke tas Natasya. Ringan sekali. Hampir tidak ada beratnya, seperti penumpang yang tidak membeli tiket."],
["raka","Aku nggak akan bilang apa-apa lagi. Tapi kalau di bawah hitungannya aneh, kita semua tahu mulai dari mana."]]},
{t:"Hancurkan kartunya di sini, di depan semua",fx:{percaya:1,takut:1},flags:{tinggalkan_foto:1},reply:[
["","Kartu itu patah dengan bunyi kecil yang tidak dramatis. Natasya menatap dua kepingnya, lalu meletakkannya di bawah batu pos, bukan membawanya."],
["natasya","Dua tahun foto. Tapi foto bisa diambil lagi. Orang nggak. Aku baru ngerti itu di gunung, dan aku benci banget cara belajarnya."]]}]},

{id:"c16s19",ch:16,title:"Pilihan Terakhir",bg:"puncak-fajar",time:"pagi",weather:"kabut",sound:"angin",chars:[["arga","tegang","kiri"],["kirana","takut","tengah"],["natasya","tegang","kanan"],["ketujuh","netral","jauh"]],lines:[
["","Turunan terakhir dimulai dengan kabut yang kembali menebal, seolah gunung ini menyimpan tenaga untuk satu pertanyaan lagi. Di kiri, suara sungai. Di kanan, penanda kering yang rapi. Di depan, suara SAR yang kadang dekat, kadang hilang."],
["","Dan di samping barisan kami, sejajar dengan Dimas yang dipapah, ada langkah ketujuh yang tidak berbunyi. Ia tidak lagi meniru siapa pun. Ia hanya berjalan, menunggu apakah kami akan memberinya tempat dalam barisan."],
["ketujuh","Satu. Dua. Tiga. Empat. Lima. Enam."],
["","Hitungan itu berhenti di tempat yang sama. Semua yang kami pelajari, semua yang kami bayar dengan lapar dan dingin dan takut, bermuara pada satu langkah berikutnya. Teman-temanku menatapku, dan kali ini aku tidak menatap kabut. Aku menatap mereka."],
["kamu","Dengerin aku. Apa pun yang kita pilih sekarang, kita pilih sebagai rombongan yang sama yang berangkat dari basecamp. Ingat siapa aja itu."]],
choices:[
{t:"Tolak hitungan itu. Berenam, ikuti sungai, jangan jawab",fx:{percaya:3,petunjuk:2,kewarasan:2},flags:{tolak_ketujuh:1,ikuti_sungai:1,kelompok_pecah:0,ikuti_penanda:0},reply:[
["kamu","Enam. Selesai. Kita ikuti air, kita nggak jawab siapa pun, dan kita nggak lepas satu sama lain sampai ada manusia yang megang kita. Jalan."],
["","Kami melangkah ke arah suara sungai berbaris rapat, Dimas di tengah, dan langkah ketujuh itu tertinggal di belakang seperti gema yang kehabisan dinding."]]},
{t:"Ikuti penanda kering dan sosok yang tahu jalan pintas",fx:{percaya:-2,petunjuk:-1,takut:2},flags:{tolak_ketujuh:0,ikuti_sungai:0,kelompok_pecah:0,ikuti_penanda:1},reply:[
["","Penanda itu memang kering dan jalurnya memang mudah, dan kemudahan itu terasa seperti hadiah setelah dua hari yang panjang. Sosok di samping kami berjalan sedikit lebih dekat sekarang."],
["raka","{nama}. Jalur ini nggak turun. Perhatiin napasmu. Kita nggak lagi turun."]]},
{t:"Berpencar cari SAR, siapa cepat dia yang memanggil",fx:{percaya:-3,takut:3,stamina:-2},flags:{kelompok_pecah:1,tolak_ketujuh:0},reply:[
["","Kabut menerima kami satu per satu dengan kesopanan yang mengerikan. Suara teman-temanku masih terdengar, lalu terdengar dari arah yang salah, lalu terdengar terlalu banyak."],
["","Aku berlari ke arah suara yang paling mirip Natasya, dan di tengah kabut aku sadar aku tidak lagi tahu suara siapa yang asli."]]},
{t:"Hitung dia. Tujuh lebih aman daripada enam yang lelah",fx:{percaya:-2,petunjuk:-2,kewarasan:-3,takut:2},flags:{tolak_ketujuh:0,ikuti_sungai:0,tinggalkan_foto:0,kelompok_pecah:0,ikuti_penanda:0},reply:[
["kamu","Tujuh. Udah. Tujuh. Sekarang tunjukin jalannya dan berhenti main-main sama kita."],
["","Kabut membuka jalan dengan segera, seperti pelayan yang akhirnya diberi nama. Di samping kami, langkah ketujuh itu mulai berbunyi, pelan-pelan, belajar jadi nyata."]]}]},

{id:"c16akhir",ch:16,title:"Langkah Sesudah Hitungan",bg:"hutan-kabut",time:"pagi",weather:"kabut",sound:"angin",chars:[],endingGate:true,lines:[
["","Kabut menutup turunan itu di belakang kami, atau di depan kami, atau di antara kami. Di gunung Wening, perbedaan itu ditentukan bukan oleh cuaca, melainkan oleh semua yang sudah kami jawab, kami foto, kami tinggalkan, dan kami tolak sejak senja pertama."],
["","Ada suara air yang turun. Ada suara manusia yang naik. Ada suara-suara lain yang sudah terlalu lama menunggu untuk dihitung, dan ada enam nama yang berangkat dari basecamp dengan ransel penuh dan lelucon yang masih utuh."],
["","Aku melangkah. Apa pun yang menyambut langkah itu adalah hasil hitungan kami sendiri."]]}
]);
