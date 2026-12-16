// DI BALIK LENGKUNGAN SELENDANG — V3 bagian F (y21–y24)
// Chevyta Larasati adalah ibu Mikayla; Kak Lia adalah pelatih fiktif yang berbeda.
(function(){
const N=text=>({who:"narasi",text});
const D=(who,text)=>({who,text});
const J=(who,text,jika)=>({who,text,jika});
const T=(who,text,tanpa)=>({who,text,tanpa});
const O=(text,arah,effects,flag,response)=>({text,arah,effects,flag,response});
const CH=(prompt,options)=>({choice:{prompt,options}});
const MG=(minigame,title,difficulty)=>({minigame,title,difficulty});
const S=(bg,chars,lines)=>({bg,chars:chars.map(c=>({id:c[0],pos:c[1],expr:c[2]})),lines});
window.STORY_V3_F=[

{id:"y21",insertAfterKey:"x14",fase:"SMP",title:"Tangan yang Dingin Sebelum Musik",subtitle:"Kelompok 3 belajar menghadapi gugup tanpa disuruh menghilangkannya",scenes:[
S("sanggar",[["bila","kiri","lelah"],["mikayla-smp","tengah","netral"],["sekar","kanan","sedih"]],[
N("Pengumuman latihan terbuka itu sebenarnya kecil saja. Minggu depan keluarga boleh duduk di sisi ruangan dan melihat Kelompok 3 menarikan satu rangkaian yang sudah mereka latih berkali-kali. Tidak ada nilai, tidak ada urutan pemenang, dan tidak ada panggung tinggi. Namun sejak Kak Lia mengucapkannya, ruangan terasa berubah ukuran."),
N("Bila membuka buku catatannya lalu menutupnya lagi, seolah halaman yang sama bisa memberi jawaban berbeda bila ditatap lebih cepat. Sekar berdiri dekat dinding dan melipat ujung selendangnya menjadi segitiga kecil. Tia justru tertawa paling keras, menanyakan apakah penonton boleh membawa spanduk dan terompet."),
D("Tia","Kalau ada yang teriak nama aku, aku dadah dulu ya. Biar sopan."),
D("Bila","Jangan bercanda. Kalau hitunganku hilang di tengah, bagaimana?"),
D("Sekar","Aku... mungkin berdiri di belakang saja."),
N("Mikayla mengenali tiga bentuk gugup itu. Yang satu ingin mengendalikan semuanya, yang satu ingin membuat semuanya terdengar lucu, dan yang satu berharap tidak terlihat. Ia pernah memakai ketiganya, kadang dalam satu sore. Sebagai ketua, godaan pertamanya adalah berkata jangan gugup, kalimat yang dulu tidak pernah menolongnya sedikit pun."),
N("Di cermin, wajah Mikayla tampak lebih tenang daripada isi kepalanya. Ia masih anak SMP yang baru belajar memimpin, bukan orang yang punya jawaban untuk semua rasa takut. Tetapi ia tahu satu hal dari pengalaman: gugup yang dilarang biasanya mencari jalan keluar lewat lutut, napas, atau langkah yang tiba-tiba lupa arah."),
D("Mikayla","Kita tidak mulai dari gerakan dulu. Aku mau dengar, bagian mana yang paling bikin kalian kepikiran?"),
CH("Tiga anggota gugup dengan cara berbeda. Bagaimana Mikayla membuka sore itu?",[
O("Dengarkan satu per satu dan tulis kekhawatiran yang bisa dilatih bersama","sehat",{kelompok:4,mental:3,fokus:3},"y21-gugup-didengar",[N("Bila takut kehilangan hitungan, Sekar takut semua mata berhenti padanya, dan Tia akhirnya mengaku takut mengecewakan teman bila bercandanya membuat barisan kacau. Begitu disebutkan, ketakutan itu menjadi daftar yang bisa dihadapi, bukan kabut besar tanpa bentuk."),D("Sekar","Ternyata bukan aku saja yang takut.")]),
O("Tenangkan mereka cepat-cepat lalu langsung mulai musik agar tidak sempat berpikir","abaikan",{kelompok:-2,stres:4,motivasi:2},"y21-gugup-ditutup",[N("Musik memang mengisi ruangan, tetapi kepala mereka tetap sibuk. Bila menghitung terlalu keras, Tia tertawa pada saat yang salah, dan Sekar menari setengah langkah lebih kecil dari biasanya. Latihan berjalan, namun tidak ada yang benar-benar merasa ditemani."),D("Bila","Aku tetap kepikiran, Kay.")]),
O("Tambahkan pengulangan supaya rasa takut kalah oleh hafalan","paksa",{fisik:-3,kelompok:-2,stres:5,stamina:-4},"y21-takut-dikejar",[N("Pengulangan pertama masih rapi, yang kedua mulai kaku, dan yang ketiga dipenuhi napas pendek. Mikayla melihat tubuh-tubuh lelah mencoba membuktikan keberanian dengan cara yang dulu pernah menyakitinya. Pemandangan itu membuat tangannya sendiri berhenti di atas pemutar musik."),D("Mikayla","Berhenti dulu. Ini bukan cara yang benar.")])
])]),
S("sanggar-sepi",[["pelatih","kiri","netral"],["mikayla-smp","tengah","lelah"]],[
N("Saat anggota mengambil minum, Kak Lia menghampiri Mikayla di dekat jendela. Sore masuk miring dan membuat debu halus terlihat beterbangan di atas lantai. Kak Lia tidak bertanya apakah kelompok sudah siap. Ia bertanya apa yang Mikayla lihat, pertanyaan yang akhir-akhir ini sering terasa lebih sulit daripada hitungan apa pun."),
D("Kak Lia","Menurutmu mereka belum hafal, atau belum percaya mereka hafal?"),
D("Mikayla","Yang kedua. Tapi kalau aku bilang mereka bisa, kedengarannya kayak aku tidak dengar takutnya."),
D("Kak Lia","Karena memang bisa begitu. Kepercayaan tidak selalu datang dari kalimat penyemangat."),
N("Kak Lia bercerita bahwa penari sering membutuhkan bukti kecil yang bisa dipegang: berhasil masuk kembali sesudah salah, tahu harus melihat ke mana, atau mengenal suara alat musik yang menandai perubahan. Janji bahwa semuanya akan sempurna justru membuat satu kesalahan terasa seperti kegagalan seluruh hari."),
N("Mikayla teringat dirinya pada kelas empat, ketika satu putaran yang meleset terasa cukup untuk menghapus semua gerakan benar sebelum dan sesudahnya. Ia juga teringat cedera kelas lima, bukan sebagai pelajaran indah, melainkan pengingat bahwa memaksa tubuh tidak pernah membuat pikiran lebih percaya. Lelah hanya membuat takut terdengar lebih meyakinkan."),
J("narasi","Daftar kekhawatiran yang tadi mereka buat masih ada di tangan Mikayla. Kini ia melihatnya bukan sebagai masalah yang harus dihapus, melainkan peta latihan yang lebih jujur.","y21-gugup-didengar"),
T("narasi","Mikayla belum punya daftar apa pun, hanya kesan bahwa sore itu berjalan terlalu cepat. Ia sadar langkah pertamanya mungkin harus mundur sedikit dan bertanya dengan benar.","y21-gugup-didengar"),
D("Mikayla","Jadi kita latih kalau salah, bukan cuma latih supaya tidak salah?"),
D("Kak Lia","Nah. Itu kalimat ketua."),
CH("Kak Lia memberi arah, tetapi keputusan latihan tetap di tangan Mikayla. Apa yang ia rancang?",[
O("Latihan jalan pulang: berhenti di tengah, cari tanda musik, lalu masuk lagi","sehat",{kelompok:4,mental:4,pelatih:3},"y21-jalan-pulang",[N("Mikayla menandai tiga tempat aman dalam rangkaian: bunyi awal, perubahan arah, dan gerakan sebelum penutup. Bila langsung menggambarnya, Sekar mengangguk kecil, dan Tia menamainya pos penyelamatan. Nama itu konyol, tetapi semua orang mengingatnya."),D("Tia","Kalau nyasar, jangan panik. Cari pos.")]),
O("Minta Kak Lia mengambil alih karena Mikayla takut salah menangani mereka","abaikan",{mental:-3,pelatih:-1,kelompok:-2},"y21-diserahkan-kembali",[N("Kak Lia tidak marah, tetapi juga tidak mengambil seluruh ruangan. Ia hanya menemani sepuluh menit pertama, lalu mengembalikan pemutar musik kepada Mikayla. Kepercayaan yang diserahkan kembali terasa berat, tetapi juga jelas bahwa Mikayla tidak sedang ditinggalkan."),D("Kak Lia","Saya di sini. Suaranya tetap suaramu.")]),
O("Buat simulasi penonton yang ketat agar mereka terbiasa ditekan","konflik",{stres:6,kelompok:-3,mental:-3},"y21-tekanan-dibuat",[N("Tatapan pura-pura galak itu cepat berubah tidak lucu. Sekar makin menunduk dan Bila meminta mengulang dari awal setiap ada gerakan kecil yang kurang pas. Mikayla menghentikan permainan sebelum ruangan belajar bahwa latihan adalah tempat untuk dihakimi."),D("Mikayla","Maaf. Kita ganti caranya.")])
])]),
S("sanggar",[["tia","kiri","senang"],["mikayla-smp","tengah","tekad"],["bila","kanan","netral"]],[
N("Latihan berikutnya dimulai tanpa musik. Mikayla meminta semua orang berjalan pelan mengelilingi ruangan, merasakan lantai, menggerakkan bahu, dan berhenti setiap kali ia menyebut satu tanda dalam rangkaian. Awalnya Tia menganggapnya terlalu mudah. Lalu ia sadar tubuhnya ingin berlari mendahului pikiran bahkan sebelum musik dimulai."),
D("Tia","Kok jalan saja aku sudah mau muter?"),
D("Mikayla","Karena badanmu hafal. Kita cuma ngajarin dia tidak buru-buru."),
N("Mereka memanaskan pergelangan kaki, leher, dan tangan dengan tempo yang bisa diikuti semua orang. Bila bertanya berapa hitungan untuk setiap gerakan. Mikayla menjawab delapan, lalu tersenyum karena tahu angka itu membuat Bila bernapas lebih teratur. Sekar memilih tempat yang tidak menempel dinding, perubahan kecil yang tidak diumumkan siapa pun."),
N("Pemanasan bukan upacara sebelum pekerjaan sungguhan. Sore itu pemanasan adalah pekerjaannya: memberi tubuh kabar bahwa ia tidak sedang dikejar. Mikayla memperhatikan bahu Sekar turun, rahang Bila mengendur, dan candaan Tia menjadi lebih jarang tetapi lebih tulus."),
MG("pemanasan","Napas Sebelum Hitungan",1),
N("Sesudahnya, Mikayla menaruh tiga tanda warna di lantai untuk posisi awal, tengah, dan akhir. Ia tidak ingin tanda itu menjadi tongkat yang harus selalu ada. Untuk hari ini, tanda hanya membantu mereka membedakan takut tersesat dari benar-benar tersesat. Bedanya ternyata besar."),
D("Bila","Nanti tandanya dicopot?"),
D("Mikayla","Pelan-pelan. Bukan mendadak supaya kita kaget."),
CH("Tubuh mereka mulai tenang, tetapi tanda lantai membuat Bila bergantung. Apa langkah Mikayla?",[
O("Pakai tanda dua putaran, lalu sisakan satu dan bahas rasanya bersama","sehat",{kelompok:4,fokus:3,mental:3},"y21-tanda-bertahap",[N("Ketika dua tanda diangkat, Bila sempat mencari-cari dengan mata. Namun kakinya ternyata tahu tempatnya. Ia tertawa pendek, terkejut oleh tubuhnya sendiri, dan mencatat pengalaman itu dengan huruf yang lebih besar dari biasanya."),D("Bila","Aku sampai juga.")]),
O("Biarkan semua tanda sampai hari latihan terbuka agar tidak ada risiko","abaikan",{kelompok:1,stres:3,fokus:-2},"y21-tanda-terus",[N("Barisan tampak rapi selama warna-warna itu ada di lantai. Tetapi setiap kali seseorang menutup tanda dengan kaki, kepanikan kecil muncul. Mereka belum belajar percaya pada ruang, hanya pada stiker yang bisa bergeser."),D("Sekar","Kalau nanti tidak ada bagaimana?")]),
O("Copot semuanya sekarang dan buktikan mereka tidak membutuhkannya","paksa",{stres:5,kelompok:-3,mental:-2},"y21-tanda-dicopot",[N("Keberanian yang dipaksakan berubah menjadi tebak-tebakan. Tia menertawakan kebingungannya, Bila berhenti di tengah, dan Sekar kembali ke dekat dinding. Mikayla memasang satu tanda lagi sambil mengakui bahwa bertahap bukan berarti lemah."),D("Mikayla","Kita tidak sedang ujian berani.")])
])]),
S("ruang-ganti",[["sekar","kiri","sedih"],["mikayla-smp","tengah","netral"]],[
N("Di ruang ganti, Sekar menunggu sampai suara tas dan botol minum mereda. Ia memegang selendangnya dengan dua tangan, seperti orang memegang pertanyaan yang terlalu besar untuk satu kalimat. Mikayla duduk tidak terlalu dekat dan pura-pura memeriksa ikat rambutnya, memberi Sekar waktu untuk memilih apakah ia benar-benar ingin bicara."),
D("Sekar","Kalau orang lihat aku terus, aku suka lupa muka sendiri."),
D("Mikayla","Maksudnya ekspresinya?"),
D("Sekar","Iya. Aku tahu gerakannya. Tapi mukaku kayak kosong. Nanti dikira aku tidak suka nari."),
N("Mikayla hampir menjawab bahwa Sekar harus tersenyum lebih lebar. Ia menahan kalimat itu. Senyum yang diperintah sering terasa seperti topeng yang ukurannya salah. Ia bertanya bagian tarian mana yang paling Sekar sukai. Jawabannya datang lebih cepat daripada dugaan: gerakan tangan yang membuka pelan, karena rasanya seperti menyapa seseorang dari jauh."),
N("Mereka mencobanya tanpa cermin. Sekar membayangkan menyapa ibunya di ujung ruangan, lalu teman yang baru datang, lalu dirinya sendiri pada hari pertama latihan. Wajahnya tidak berubah menjadi besar atau teatrikal. Ia hanya menjadi hadir, dan itu jauh lebih meyakinkan daripada senyum yang ditempel tergesa-gesa."),
MG("ekspresi","Wajah yang Hadir",1),
D("Sekar","Kalau gugupku kelihatan, tidak apa-apa?"),
N("Pertanyaan itu membuat Mikayla diam sebentar. Ia dulu mengira penari yang baik adalah penari yang berhasil menyembunyikan semua rasa tidak nyaman. Kini ia mulai paham bahwa penonton tidak membutuhkan manusia tanpa gugup. Mereka hanya ingin diajak masuk ke cerita yang sedang ditarikan."),
CH("Sekar takut gugupnya terlihat. Apa jawaban Mikayla?",[
O("Gugup boleh ada; pilih satu titik sapa dan kembali ke cerita gerakannya","sehat",{kelompok:4,mental:4,mood:3},"y21-sekar-hadir",[N("Sekar mengulang gerakan itu sekali lagi. Tangannya masih sedikit gemetar pada awalnya, tetapi matanya tidak lagi meminta maaf. Ia tersenyum kecil sesudahnya, bukan karena disuruh, melainkan karena berhasil tinggal di dalam gerakannya."),D("Sekar","Aku bisa coba begitu.")]),
O("Sarankan ia menatap lantai saja supaya penonton terasa tidak ada","abaikan",{kelompok:-1,mental:-2,fokus:1},"y21-sekar-menunduk",[N("Lantai memang tidak menatap balik, tetapi gerakan Sekar ikut mengecil. Ia aman dari mata orang, namun juga jauh dari tariannya sendiri. Mikayla melihat perlindungan itu punya harga yang tidak ingin ia bayarkan untuk temannya."),D("Mikayla","Kita cari cara lain ya.")]),
O("Minta ia berlatih senyum besar di depan cermin sampai terbiasa","paksa",{stres:4,kelompok:-2,mood:-3},"y21-senyum-dipaksa",[N("Di cermin, senyum Sekar tampak rapi dan asing. Ia mengangguk seperti murid yang ingin pelajaran cepat selesai. Mikayla segera menyesali perintah itu; wajah bukan formasi yang bisa diluruskan dengan penggaris."),D("Sekar","Sudah cukup besar belum?")])
])]),
S("kantin",[["rani","kiri","netral"],["mikayla-smp","tengah","lelah"],["salsa","kanan","senang"]],[
N("Keesokan harinya di kantin sekolah, Mikayla membuka bekal sambil memikirkan Sekar, Bila, dan Tia secara bergantian. Nasi dan ayam suwir di depannya masih hangat. Rani mengetuk meja dua kali, tanda bahwa Mikayla sudah menatap sendok terlalu lama untuk orang yang mengaku hanya sedang makan siang."),
D("Rani","Ketua Kelompok 3, tolong kembali ke kantin. Ayamnya tidak butuh formasi."),
D("Mikayla","Aku kepikiran latihan terbuka. Kalau mereka panik, itu salahku tidak?"),
D("Salsa","Kalau hujan, itu juga salahmu? Kamu ketua, bukan pengatur cuaca."),
N("Candaan Salsa ringan, tetapi tepat. Mikayla mulai menganggap semua perasaan anggota sebagai nilai rapor kepemimpinannya. Bila cemas berarti ia kurang jelas. Sekar diam berarti ia kurang hangat. Tia bercanda berarti ia kurang tegas. Dengan cara berpikir itu, tidak ada sore yang bisa disebut cukup baik."),
N("Rani mengingatkan bahwa teman yang baik pun tidak bisa masuk ke kepala orang lain dan membereskan isinya. Yang bisa dilakukan Mikayla adalah membuat latihan aman, memberi arahan jelas, dan tidak mempermalukan siapa pun ketika rencana berubah. Sisanya tetap milik masing-masing penari."),
N("Mikayla makan lebih pelan. Ia membagi kerupuk dengan Rani dan menerima potongan jeruk dari Salsa. Makanan tidak menyelesaikan latihan terbuka, tetapi tubuh yang kenyang membuat masalah kembali ke ukuran sebenarnya. Ia bukan sedang menyelamatkan dunia. Ia menemani tiga teman menghadapi ruangan berisi keluarga."),
D("Mikayla","Aku cuma tidak mau mereka merasa sendirian."),
D("Rani","Itu bisa. Tapi kamu juga jangan sendirian."),
CH("Mikayla memikul gugup semua orang. Apa yang ia lakukan dengan pengingat temannya?",[
O("Akui batasnya dan minta Rani serta Salsa jadi penonton latihan yang ramah","sehat",{mental:4,kelompok:3,mood:4},"y21-penonton-ramah",[N("Rani langsung berjanji duduk sopan, Salsa berjanji tidak membawa terompet. Mikayla tertawa untuk pertama kalinya siang itu. Bantuan kecil yang konkret terasa lebih menenangkan daripada tekad besar untuk menanggung semuanya sendiri."),D("Salsa","Aku penonton profesional. Tepuk tanganku terlatih.")]),
O("Tertawa, lalu tetap menyusun semua solusi sendirian di kepala","abaikan",{stres:4,mental:-2,fokus:-2},"y21-pikul-sendiri",[N("Di luar, Mikayla tampak ikut bercanda. Di dalam, daftar kekhawatiran terus bertambah sampai ia lupa menghabiskan jeruknya. Rani melihatnya, tetapi tidak memaksa. Beberapa pintu memang harus dibuka dari dalam."),D("Rani","Kay, napas.")]),
O("Bela diri bahwa ketua memang harus bertanggung jawab atas semuanya","konflik",{mental:-3,stres:5,mood:-2},"y21-ketua-segalanya",[N("Kalimat itu terdengar gagah selama tiga detik, lalu melelahkan. Salsa mengangkat alis dan Rani kembali ke makanannya. Mikayla tahu ia baru saja menolak bantuan yang sebenarnya ia butuhkan, hanya karena bantuan terasa seperti pengakuan kalah."),D("Salsa","Baik, Bu Cuaca.")])
])]),
S("sanggar-sore",[["bila","kiri","tekad"],["tia","tengah","senang"],["sekar","kanan","netral"]],[
N("Latihan kesalahan dimulai dengan aturan yang membuat Bila mengernyit: tidak boleh berhenti dan meminta musik diulang dari awal. Jika satu gerakan hilang, penari harus menjaga napas, mencari tanda berikutnya, dan masuk kembali. Mikayla akan sengaja menyebut nama seseorang untuk melewatkan satu bagian kecil."),
D("Bila","Jadi kita latihan salah dengan sengaja?"),
D("Mikayla","Kita latihan pulang. Salahnya cuma jalan masuknya."),
D("Tia","Akhirnya bakat alamiku dipakai."),
N("Putaran pertama kacau dengan cara yang menghibur. Tia melewatkan gerakan lalu masuk terlalu semangat. Bila membeku dua hitungan sebelum ingat pos penyelamatan. Sekar justru paling cepat kembali, mungkin karena ia selama ini memang sering menghilang diam-diam lalu mencari jalan sendiri."),
J("narasi","Tanda-tanda musik yang mereka namai bersama bekerja. Bukan karena tidak ada yang salah, melainkan karena kesalahan tidak lagi terasa seperti pintu yang terkunci.","y21-jalan-pulang"),
T("narasi","Tanpa tanda yang disepakati sejak awal, mereka harus menemukannya sambil bergerak. Lebih lambat, tetapi sore itu tetap memberi mereka bahasa yang sama untuk kembali.","y21-jalan-pulang"),
N("Pada putaran ketiga, sesuatu berubah. Ketika Bila terlambat memutar tangan, Tia tidak menertawakannya. Ia menjaga temponya sendiri supaya Bila punya tempat untuk kembali. Sekar melirik sekilas, bukan panik, hanya memastikan. Kelompok itu mulai terdengar seperti kelompok, bukan empat orang yang takut pada saat bersamaan."),
N("Mikayla menahan diri untuk tidak bertepuk tangan terlalu cepat. Ia membiarkan musik selesai. Di akhir, mereka saling menatap dengan terkejut yang menyenangkan, seperti orang yang baru tahu jembatan kecil ternyata kuat dilewati."),
CH("Mereka berhasil masuk kembali sesudah salah. Bagaimana Mikayla menutup latihan itu?",[
O("Minta tiap orang menyebut satu bukti kecil bahwa ia bisa kembali","sehat",{kelompok:5,mental:4,motivasi:3},"y21-bukti-kecil",[N("Bila menyebut bunyi sebelum putaran, Tia menyebut napas, dan Sekar menyebut titik sapanya. Bukti-bukti itu tidak besar, tetapi milik mereka sendiri. Mikayla menulisnya di papan kecil agar sore berikutnya tidak mulai dari nol."),D("Sekar","Aku tidak hilang lama.")]),
O("Ulangi sekali lagi selagi berhasil, supaya makin yakin","paksa",{stamina:-4,stres:3,kelompok:1},"y21-sekali-lagi",[N("Pengulangan tambahan tidak merusak apa pun, tetapi cahaya di wajah mereka meredup oleh lelah. Mikayla belajar lagi bahwa berhenti pada saat baik juga bagian dari latihan, bukan kesempatan yang terbuang."),D("Tia","Ketua, kakiku sudah pulang duluan.")]),
O("Langsung pindah ke koreksi detail agar waktu tidak terbuang","abaikan",{fokus:2,mood:-3,kelompok:-2},"y21-detail-cepat",[N("Daftar koreksi menutup rasa berhasil yang baru muncul. Bila kembali membuka buku dengan cemas, seolah bukti tadi belum cukup. Mikayla melihat betapa mudahnya ketua mencuri kemenangan kecil dengan niat baik."),D("Bila","Berarti masih banyak salahnya ya.")])
])]),
S("dapur",[["chevyta","kiri","netral"],["mikayla-smp","tengah","lelah"]],[
N("Di rumah, Chevyta sedang menghangatkan sup ketika Mikayla masuk dengan tas yang belum sempat diturunkan dari bahu. Ibu dan anak itu punya cara lelah yang mirip: sama-sama diam dulu, lalu sibuk pada hal kecil. Chevyta merapikan sendok yang sebenarnya sudah rapi. Mikayla meluruskan tali tas yang tidak kusut."),
D("Chevyta","Makan dulu atau cerita dulu?"),
D("Mikayla","Makan sambil cerita boleh?"),
D("Chevyta","Boleh. Asal ceritanya tidak bikin supnya dingin."),
N("Mikayla bercerita tentang latihan kesalahan, pos penyelamatan, dan Sekar yang tidak lagi berdiri menempel dinding. Ia juga mengaku takut latihan terbuka akan membuktikan bahwa ia belum pantas memimpin. Chevyta mendengarkan tanpa buru-buru membantah. Di rumah mereka, rasa takut tidak selalu harus kalah dalam satu kalimat."),
N("Chevyta mengingatkan hari Mikayla pertama kali tes Sirih Kuning, ketika keberanian bukan berarti tidak gemetar. Ia tidak menceritakannya sebagai dongeng hebat. Hanya anak kelas empat yang melihat sanggar, mendadak diminta menghafal, dan tetap melangkah meski tangannya dingin. Mikayla tersenyum karena detail tangan dingin itu masih sangat ia ingat."),
D("Chevyta","Dulu Ibu juga tidak bisa menghilangkan gugupmu. Ibu cuma bisa antar, tunggu, dan siapkan minum."),
D("Mikayla","Dan itu cukup."),
D("Chevyta","Kadang cukup memang tidak terlihat besar."),
N("Sup itu hangat, sayurnya lembut, dan Mikayla menambah nasi tanpa perlu menjelaskan apa-apa. Chevyta menanyakan PR, jam tidur, dan apakah botol minum sudah dicuci. Pertanyaan biasa itu mengembalikan Mikayla dari ketua yang memikul ruangan menjadi anak yang boleh diurus sebentar."),
CH("Chevyta menawarkan datang lebih awal pada latihan terbuka. Apa jawaban Mikayla?",[
O("Minta Ibu datang sebagai penonton biasa dan bawa air cadangan","sehat",{ibu:4,mental:3,hidrasi:2},"y21-ibu-menunggu",[N("Chevyta mengangguk seperti menerima tugas penting. Bukan menyelamatkan pertunjukan, hanya hadir dan memastikan tidak ada yang kehausan. Mikayla merasa dadanya longgar; dukungan yang jelas batasnya ternyata lebih mudah diterima."),D("Chevyta","Ibu bagian air. Kamu bagian musik.")]),
O("Tolak agar terlihat mandiri di depan anggota","konflik",{ibu:-3,stres:4,mental:-2},"y21-mandiri-kaku",[N("Chevyta tidak memaksa, hanya berkata ia akan datang pada jam yang diumumkan. Mikayla mengangguk terlalu cepat. Di kamar nanti, ia akan bertanya-tanya mengapa mandiri harus selalu berarti menjauh dari orang yang menyayanginya."),D("Chevyta","Baik. Ibu tetap nonton ya.")]),
O("Minta Ibu mengatur keluarga dan semua kebutuhan ruangan","abaikan",{ibu:-1,stres:2,kelompok:-1},"y21-ibu-dibebani",[N("Chevyta menatap daftar yang mulai Mikayla sebutkan, lalu mengangkat satu alis. Mereka tertawa ketika sadar kecemasan sedang menyamar sebagai pembagian tugas. Beberapa hal memang harus tetap menjadi tanggung jawab sanggar dan Mikayla."),D("Chevyta","Ibu penonton, bukan panitia satu orang.")])
])]),
S("sanggar",[["rani","kiri","senang"],["mikayla-smp","tengah","tekad"],["salsa","kanan","senang"]],[
N("Dua hari sebelum latihan terbuka, kursi-kursi plastik disusun di sisi ruangan. Jumlahnya tidak banyak, tetapi bagi Kelompok 3 kursi kosong pun bisa terasa seperti penonton yang sedang menilai. Bila menghitungnya. Tia memilih kursi yang menurutnya paling mungkin ditempati orang yang suka bertepuk tangan. Sekar menatap barisan itu lama."),
J("narasi","Rani dan Salsa datang sebagai penonton latihan yang ramah, sesuai janji di kantin. Salsa benar-benar tidak membawa terompet, walau ia mengaku sempat mempertimbangkannya demi ilmu pengetahuan.","y21-penonton-ramah"),
T("narasi","Tidak ada penonton latihan khusus sore itu. Mikayla duduk sebentar di salah satu kursi untuk menunjukkan bahwa kursi kosong tidak menggigit, walau ia tahu candaan saja tidak cukup.","y21-penonton-ramah"),
D("Mikayla","Kita tidak nari buat kursi. Kita nari bareng, kursi cuma kebetulan ada."),
D("Tia","Kursinya jangan tersinggung ya."),
N("Mereka mencoba masuk ruangan, mengambil posisi, dan menunggu musik tanpa mengobrol gugup. Bagian menunggu ternyata paling sulit. Tangan ingin membetulkan selendang, mata ingin mencari wajah yang dikenal, dan pikiran menawarkan semua kesalahan yang mungkin terjadi seperti penjual yang terlalu rajin."),
N("Mikayla memberi urutan kecil: rasakan kaki, tarik napas, lihat titik sapa, dengarkan bunyi pertama. Bila mengulanginya dalam hati. Sekar memilih jendela sebagai titik awal. Tia berjanji bercanda sesudah musik selesai, janji yang ia ucapkan dengan wajah sangat serius sampai semua orang tertawa sebelum mulai."),
N("Rangkaian itu tidak sempurna. Satu tangan terlambat, satu langkah terlalu lebar, dan Mikayla sendiri hampir memberi aba-aba yang tidak diperlukan. Tetapi tidak ada yang berhenti. Ketika musik selesai, ruangan terasa lebih besar, bukan karena kursi berkurang, melainkan karena mereka sudah pernah melewatinya bersama."),
CH("Simulasi selesai dengan kesalahan kecil. Apa yang Mikayla tekankan?",[
O("Sebut yang sudah kuat, pilih satu perbaikan saja untuk latihan terakhir","sehat",{kelompok:4,fokus:4,mental:3},"y21-satu-perbaikan",[N("Mereka memilih transisi tengah sebagai satu-satunya fokus. Bila tampak lega karena daftar tidak berkembang biak. Sekar berani mengusulkan tempo masuk yang lebih jelas, dan Tia mencatatnya dengan gaya sekretaris penting."),D("Bila","Satu saja aku bisa.")]),
O("Bahas semua kesalahan agar tidak ada yang terulang","paksa",{stres:5,kelompok:-2,fokus:-2},"y21-semua-salah",[N("Setiap koreksi sebenarnya masuk akal, tetapi bersama-sama terdengar seperti hujan batu kecil. Mikayla berhenti ketika melihat Sekar kembali melipat selendang. Informasi yang terlalu banyak bisa berubah menjadi beban."),D("Mikayla","Oke, kita pilih yang paling penting.")]),
O("Bilang semuanya sudah sempurna supaya mereka tenang","abaikan",{kelompok:-2,mental:-2,mood:1},"y21-pura-sempurna",[N("Bila langsung menunjuk transisi yang tadi goyah. Mereka tahu. Pujian yang tidak jujur membuat Mikayla terdengar jauh, dan ia harus menarik kalimatnya pelan-pelan sebelum kepercayaan ikut goyah."),D("Bila","Kay, yang tengah tadi belum.")])
])]),
S("panggung-kecil",[["bila","kiri","tekad"],["mikayla-tari-smp","tengah","tekad"],["sekar","kanan","netral"]],[
N("Hari latihan terbuka, panggung kecil itu sebenarnya hanya area lantai yang dibersihkan dan diberi lampu lebih terang. Keluarga duduk dengan tas di pangkuan, botol minum di bawah kursi, dan wajah-wajah yang jauh lebih ramah daripada bayangan Kelompok 3. Tetap saja, tangan Mikayla dingin ketika ia memeriksa pemutar musik."),
J("narasi","Chevyta duduk tidak jauh dari meja air cadangan. Ia tidak memberi isyarat besar, hanya mengangguk ketika Mikayla melihatnya. Anggukan itu cukup untuk mengingatkan bahwa pulang selalu ada sesudah musik.","y21-ibu-menunggu"),
T("narasi","Chevyta ada di antara penonton, rapi dan tenang. Mikayla mencari wajah ibunya sekali, lalu kembali ke kelompoknya. Ia tidak perlu ditolong dari ruangan itu; ia hanya senang tidak sendirian.","y21-ibu-menunggu"),
D("Bila","Kalau aku lupa?"),
D("Mikayla","Cari pos berikutnya."),
D("Tia","Kalau aku mau bercanda?"),
D("Mikayla","Simpan. Nanti aku kasih waktu khusus."),
D("Sekar","Kalau mukaku kosong?"),
D("Mikayla","Sapa jendelanya. Kami di sini."),
N("Musik mulai. Pada hitungan awal, Bila menatap terlalu fokus, Tia tersenyum terlalu lebar, dan Sekar tampak seperti menahan napas. Lalu gerakan pertama membawa mereka masuk. Tubuh yang sudah berlatih mengambil alih sebagian pekerjaan pikiran. Selendang membuka, kaki berpindah, dan ruangan yang tadi penuh mata berubah menjadi ruang yang dikenal."),
N("Di transisi tengah, Bila terlambat setengah hitungan. Mikayla melihat panik melintas, lalu melihat sesuatu yang lebih penting: Bila tidak berhenti. Ia mendengar tanda berikutnya dan masuk kembali. Tia menjaga tempo, Sekar mengangkat wajah ke titik sapanya, dan rangkaian itu lanjut seperti sungai yang menemukan belokannya."),
CH("Bila sempat goyah lalu kembali. Apa yang Mikayla lakukan saat musik masih berjalan?",[
O("Tetap menari dengan tenang dan beri ruang agar kelompok mempercayai latihannya","sehat",{kelompok:5,mental:4,motivasi:4},"y21-tetap-hadir",[N("Mikayla tidak menoleh berlebihan atau memberi aba-aba panik. Kepercayaannya menular dengan cara yang tenang. Pada penutup, empat penari itu sampai bersama, tidak identik seperti mesin, tetapi saling mendengar seperti manusia."),D("Sekar","Kita selesai.")]),
O("Beri aba-aba keras agar semua kembali rapi secepatnya","konflik",{kelompok:-3,stres:5,fokus:-2},"y21-aba-aba-panik",[N("Suara Mikayla memotong musik dan membuat semua orang sadar ada kesalahan. Mereka tetap selesai, tetapi Bila menunduk lebih lama dari perlu. Mikayla tahu ia baru saja memilih kendali cepat daripada kepercayaan yang mereka latih."),D("Bila","Maaf ya.")]),
O("Percepat gerakan sendiri untuk menutup celah barisan","paksa",{fisik:-2,kelompok:-2,stres:4},"y21-menutup-celah",[N("Barisan tampak penuh, tetapi napas Mikayla berantakan dan Tia ikut terburu-buru. Mereka sampai di akhir dengan lelah yang tidak perlu. Membantu ternyata tidak selalu berarti mengambil bagian orang lain."),D("Tia","Kok kita kayak dikejar?")])
])]),
S("teras",[["chevyta","kiri","senang"],["mikayla-smp","tengah","senang"],["sekar","kanan","senang"]],[
N("Sesudah ruangan kosong, mereka duduk sebentar di teras sanggar dengan minuman dan kue yang dibawa keluarga. Tidak ada pengumuman besar. Hanya sandal yang berjejer, selendang yang dilipat, dan cerita tentang detik-detik yang tadi terasa panjang tetapi kini sudah bisa ditertawakan."),
D("Bila","Aku salah di tengah."),
D("Tia","Terus kamu balik. Itu bagian kerennya, jangan dipotong."),
D("Sekar","Aku lihat jendela. Terus aku lihat Ibu. Ternyata tidak apa-apa."),
N("Mikayla mendengarkan mereka menceritakan ulang sore itu dan sadar ingatan mereka tidak sama dengan ketakutan sebelumnya. Bila mengingat jalan pulang. Tia mengingat berhasil menahan candaan. Sekar mengingat wajah ibunya. Tidak satu pun mengingat kursi sebagai hakim."),
J("narasi","Bukti kecil yang pernah mereka sebutkan kini punya bukti baru. Mikayla tidak perlu menuliskannya besar-besar; tubuh mereka sudah menyimpannya.","y21-bukti-kecil"),
T("narasi","Mikayla berharap tadi ia lebih sering berhenti untuk menandai kemajuan mereka. Sore ini ia berjanji pada diri sendiri untuk tidak menunggu hasil besar sebelum mengakui langkah kecil.","y21-bukti-kecil"),
N("Chevyta membagikan air dan menanyakan apakah semua sudah makan. Kak Lia lewat sambil membawa kabel pemutar musik, berhenti hanya untuk berkata bahwa kelompok itu terdengar saling mendengar. Pujian singkat itu membuat Bila duduk lebih tegak dan Tia akhirnya mengeluarkan candaan yang ia simpan."),
D("Kak Lia","Ketua, besok kita bahas jadwal. Hari ini cukup."),
N("Kata cukup kembali datang, kali ini dari pelatihnya. Mikayla memandang selendangnya yang sudah dilipat rapi. Ia masih akan gugup pada panggung berikutnya, dan anggotanya juga. Tetapi sekarang mereka punya cara untuk tidak meninggalkan satu sama lain di tengah rasa itu."),
CH("Latihan terbuka selesai. Bagaimana Mikayla menutup hari Kelompok 3?",[
O("Ucapkan terima kasih spesifik dan pulangkan semua orang untuk istirahat","sehat",{kelompok:5,mental:4,mood:4,tidur:3},"y21-cukup-hari-ini",[N("Mikayla menyebut keberanian Bila kembali, tempo Tia yang menjaga teman, dan wajah Sekar yang hadir. Tidak ada ceramah panjang. Mereka pulang dengan lelah yang bersih, bukan lelah yang dipenuhi pertanyaan apakah mereka cukup baik."),D("Mikayla","Hari ini cukup. Besok kita manusia lagi.")]),
O("Minta evaluasi lengkap selagi ingatan masih segar","paksa",{stres:4,mood:-3,kelompok:-1},"y21-evaluasi-larut",[N("Catatan mereka makin pendek seiring mata makin berat. Mikayla akhirnya menutup buku dan mengakui bahwa ingatan segar tidak berguna bila orangnya sudah kelelahan. Besok masih ada, dan itu bukan kegagalan."),D("Chevyta","Pulang dulu, Ketua.")]),
O("Pergi cepat karena takut emosinya terlihat","abaikan",{mental:-2,kelompok:-2,mood:-1},"y21-pulang-cepat",[N("Di jalan, Mikayla menyesal tidak mengatakan apa-apa. Ia mengirim pesan terima kasih sesampainya di rumah. Balasan mereka hangat, walau ia tahu beberapa kalimat memang lebih baik diucapkan sambil melihat wajah orangnya."),D("Sekar","Terima kasih juga, Kay.")])
])])
]},

{id:"y22",insertAfterKey:"11",fase:"SMP",title:"Rapat Lima Belas Menit",subtitle:"Tanggung jawab yang dibagi tidak terasa seperti tas yang dipikul sendiri",scenes:[
S("sanggar",[["bila","kiri","tekad"],["mikayla-smp","tengah","lelah"],["tia","kanan","senang"]],[
N("Rapat pertama Kelompok 3 dimulai dengan niat yang sangat rapi dan meja yang sama sekali tidak rapi. Ada buku catatan Bila, botol minum Tia, selendang Sekar yang belum dilipat, kabel pemutar musik, dan daftar Mikayla yang panjangnya seperti struk belanja. Semua orang duduk melingkar, lalu menatap Mikayla seolah rapat akan berjalan hanya karena ia memegang pulpen."),
D("Mikayla","Kita bahas jadwal, piket, musik, selendang, kehadiran, pemanasan, dan..."),
D("Tia","Dan napas. Jangan lupa napas, Ketua."),
D("Bila","Aku tulis napas sebagai agenda ketujuh?"),
N("Sekar tertawa kecil, tetapi Mikayla melihat masalahnya. Ia membawa semua hal yang pernah membuatnya cemas lalu menumpahkannya ke satu sore. Formasi baru sudah cukup menuntut. Di luar gerakan, ada ruangan yang harus ditinggalkan bersih, barang yang sering tertinggal, dan pesan jadwal yang kadang hanya dibaca separuh."),
N("Kak Lia meminta rapat singkat sebelum latihan, bukan sidang besar. Namun kata tanggung jawab di kepala Mikayla selalu membesar bila tidak diawasi. Ia ingin membuktikan kepercayaan yang diberikan kepadanya, dan pembuktian itu sering menyamar sebagai daftar yang tidak tahu kapan berhenti."),
N("Di luar, kelompok lain mulai pemanasan. Bunyi hitungan mereka masuk lewat pintu dan membuat waktu terasa berjalan lebih cepat. Bila membuka halaman baru. Tia memutar tutup botolnya. Sekar menunggu dengan sabar yang membuat Mikayla ingin memberi arahan yang lebih manusiawi daripada tujuh agenda sekaligus."),
D("Sekar","Yang paling penting hari ini apa?"),
CH("Rapat hampir tenggelam oleh daftar Mikayla sendiri. Dari mana ia mulai?",[
O("Pilih tiga hal untuk minggu ini dan parkir sisanya di catatan berikutnya","sehat",{kelompok:4,fokus:4,stres:-3},"y22-tiga-agenda",[N("Jadwal, barang, dan piket menjadi tiga agenda hari itu. Sisanya tidak hilang, hanya menunggu giliran. Bila menggambar kotak kecil di samping setiap poin, dan ruangan terasa seperti bisa bernapas lagi."),D("Bila","Tiga aku bisa catat tanpa panik.")]),
O("Bahas semuanya cepat-cepat sebelum latihan dimulai","paksa",{stres:5,fokus:-3,kelompok:-2},"y22-semua-agenda",[N("Mereka memang menyentuh semua topik, tetapi tidak menyelesaikan satu pun. Tia ingat bagian piket, Bila ingat jadwal, Sekar ingat wajah Mikayla yang makin tegang. Rapat itu penuh kata dan miskin keputusan."),D("Tia","Jadi akhirnya siapa bawa musik?")]),
O("Batalkan rapat dan langsung latihan saja","abaikan",{kelompok:-2,stres:3,motivasi:1},"y22-rapat-batal",[N("Gerakan memang lebih menyenangkan daripada daftar. Tetapi kabel yang hilang dan jadwal yang belum jelas tetap menunggu di pinggir ruangan, sabar seperti masalah kecil yang tahu ia akan dipanggil lagi."),D("Sekar","Selendang cadangannya di mana ya?")])
])]),
S("sanggar-sepi",[["pelatih","kiri","netral"],["mikayla-smp","tengah","netral"]],[
N("Sesudah latihan, Kak Lia meminta Mikayla tinggal sebentar. Ia tidak membuka daftar Mikayla. Ia menunjuk ruangan yang mulai kosong: cermin dengan bekas tangan, kursi yang belum kembali, dan satu botol minum tanpa nama di dekat pintu. Tanggung jawab, kata Kak Lia, sering berbentuk benda kecil yang semua orang kira akan diurus orang lain."),
D("Kak Lia","Kamu ketua Kelompok 3. Bukan ibu mereka, bukan petugas semua hal, bukan juga pemilik sanggar."),
D("Mikayla","Tapi kalau ada yang berantakan, yang ditanya aku."),
D("Kak Lia","Ditanya bukan berarti harus mengerjakan sendiri."),
N("Kalimat itu sederhana dan mengganggu. Mikayla terbiasa merasa aman bila semua berada di tangannya. Jika ia yang mencatat, ia tahu catatannya. Jika ia yang membawa musik, ia tahu musik ada. Membagi tugas berarti memberi ruang bagi orang lain untuk lupa, terlambat, atau melakukan sesuatu dengan cara yang tidak persis sama."),
N("Kak Lia menjelaskan beda antara memimpin dan mengendalikan. Pemimpin membuat tugas terlihat, memastikan orang tahu batasnya, lalu memeriksa tanpa mempermalukan. Pengendali diam-diam mengerjakan ulang semuanya dan kemudian marah karena tidak ada yang membantu."),
N("Mikayla teringat beberapa sore ketika ia merapikan selendang semua orang sambil merasa tidak dihargai, padahal tidak pernah meminta siapa pun melakukannya. Ingatan itu tidak nyaman, tetapi berguna. Ia tidak ingin menjadi ketua yang mengumpulkan lelah sebagai bukti cinta pada kelompok."),
D("Mikayla","Kalau mereka lupa tugasnya?"),
D("Kak Lia","Ingatkan. Lalu lihat apakah tugasnya jelas. Manusia memang begitu."),
CH("Kak Lia menantang kebiasaan Mikayla memegang semuanya. Apa yang ia akui?",[
O("Ia takut dipercaya lebih sedikit bila tidak mengerjakan semuanya","sehat",{mental:4,pelatih:4,stres:-2},"y22-takut-dibagi",[N("Kak Lia mengangguk tanpa terkejut. Kepercayaan, katanya, bukan hadiah untuk anak yang paling lelah. Mikayla menatap botol tanpa nama itu dan untuk pertama kalinya melihat tugas kecil sebagai kesempatan mengajar, bukan ujian dirinya."),D("Kak Lia","Saya percaya kamu bisa memimpin. Bukan bisa habis.")]),
O("Ia hanya ingin semuanya rapi dan tidak ada masalah lain","abaikan",{mental:-2,pelatih:-1,stres:3},"y22-rapi-saja",[N("Jawaban itu benar separuh. Kak Lia tidak memaksanya membuka separuh lainnya, hanya meminta daftar tugas dibagi sebelum latihan berikutnya. Mikayla pulang dengan kalimat yang belum selesai di kepalanya."),D("Kak Lia","Rapi juga perlu orang yang masih punya tenaga.")]),
O("Anggota lain belum tentu bisa diandalkan","konflik",{kelompok:-3,mental:-2,pelatih:-1},"y22-tidak-percaya",[N("Kak Lia bertanya kapan terakhir Mikayla memberi mereka kesempatan sungguhan. Mikayla membuka mulut, lalu menutupnya. Bila selalu siap mencatat, Sekar teliti, dan Tia lebih ingat musik daripada yang ia akui. Keraguannya ternyata belum diuji."),D("Mikayla","Mungkin aku yang belum coba.")])
])]),
S("kelas-smp",[["teman-smp","kiri","netral"],["mikayla-smp","tengah","lelah"],["rani","kanan","netral"]],[
N("Di sekolah, jadwal latihan bertemu jadwal hidup yang lain. Ada PR, piket kelas, dan tugas berpasangan yang harus dikumpulkan minggu itu. Mikayla menatap kalender kecil di buku catatannya sampai kotak-kotaknya terasa seperti jendela rumah yang semuanya menyala. Tidak ada yang jahat. Semuanya hanya ingin dikerjakan."),
D("Rani","Kamu lagi menyusun jadwal atau menantang jadwalnya berkelahi?"),
D("Mikayla","Kalau latihan digeser, Bila bisa. Kalau tidak, PR-ku mepet. Tia ada acara keluarga. Sekar belum balas."),
D("Rani","Dan kamu? Di jadwal itu kamu ada di mana?"),
N("Pertanyaan Rani membuat Mikayla mencari namanya sendiri. Ada sekolah, sanggar, tugas, perjalanan, tetapi tidak ada makan dengan tenang atau tidur cukup. Hal-hal itu dianggap akan menyelip sendiri, padahal tubuh tidak pandai menyelip bila semua kotak sudah penuh."),
N("Teman sekelasnya mengusulkan bertanya dulu sebelum menggeser apa pun. Kedengarannya biasa, tetapi Mikayla sering menyusun solusi untuk orang yang belum ditanya. Ia menebak kebutuhan Bila, menebak diam Sekar, lalu lelah oleh tebakan yang ia buat sendiri."),
N("Mikayla menulis tiga pilihan waktu dan mengirimkannya ke kelompok dengan kalimat pendek. Ia juga menandai satu malam tanpa latihan tambahan. Kotak kosong itu awalnya terasa seperti kemalasan. Setelah ditatap lebih lama, kotak itu tampak seperti tempat bernapas yang memang harus dijadwalkan."),
MG("jadwal","Kotak untuk Bernapas",2),
CH("Jadwal semua orang tidak langsung cocok. Bagaimana Mikayla memutuskannya?",[
O("Tanya kebutuhan nyata, pilih waktu yang paling adil, dan jaga malam istirahat","sehat",{kelompok:4,fokus:3,tidur:3,stres:-3},"y22-jadwal-adil",[N("Sekar ternyata hanya butuh kepastian lebih awal, Tia bisa datang bila latihan tidak dimajukan, dan Bila lega karena pilihan tertulis. Tidak semua orang mendapat waktu favorit, tetapi tidak ada yang dikorbankan diam-diam."),D("Sekar","Kalau jelas dari awal, aku bisa.")]),
O("Ambil waktu yang paling menguntungkan latihan, urusan lain menyesuaikan","paksa",{kelompok:-2,stres:5,tidur:-3},"y22-latihan-menang",[N("Jadwal tampak efisien sampai balasan-balasan pendek mulai datang. Ada yang harus buru-buru, ada yang belum makan, dan Mikayla sendiri kehilangan malam untuk PR. Efisien di kertas belum tentu baik di tubuh manusia."),D("Tia","Aku datang, tapi mungkin belum makan.")]),
O("Biarkan belum pasti agar tidak mengecewakan siapa pun","abaikan",{stres:4,fokus:-3,kelompok:-2},"y22-jadwal-menggantung",[N("Ketidakpastian ternyata mengecewakan semua orang dengan cara yang lebih lama. Bila bertanya tiga kali, Sekar tidak berani bertanya, dan Mikayla memegang keputusan seperti batu panas yang tidak juga diletakkan."),D("Bila","Jadi besok jadi tidak?")])
])]),
S("sanggar",[["bila","kiri","senang"],["tia","tengah","senang"],["sekar","kanan","netral"]],[
N("Latihan berikutnya, Mikayla membawa empat kartu kecil. Bukan kartu hukuman, katanya cepat-cepat ketika Tia mengangkat tangan. Kartu itu berisi peran bergilir: catatan, musik, barang, dan pembuka pemanasan. Setiap peran punya batas yang jelas dan hanya berlaku satu minggu."),
D("Tia","Aku musik? Akhirnya bakatku menekan tombol diakui."),
D("Bila","Catatan kehadiran saja atau semua gerakan?"),
D("Mikayla","Kehadiran dan keputusan. Buku gerakanmu tetap punyamu."),
D("Sekar","Barang itu memeriksa selendang?"),
N("Sekar bertanya pelan, lalu mengangguk ketika Mikayla menjelaskan ia tidak harus menegur orang di depan kelompok. Ia cukup menandai daftar dan memberi tahu Mikayla bila ada yang kurang. Tugas yang baik, Mikayla belajar, tidak memaksa orang pendiam menjadi pengeras suara."),
J("narasi","Karena Mikayla sudah mengakui takutnya kepada Kak Lia, tangannya tidak terlalu gemetar ketika menyerahkan kartu-kartu itu. Ia masih ingin memeriksa semuanya, tetapi keinginan tidak lagi otomatis menjadi perintah.","y22-takut-dibagi"),
T("narasi","Mikayla menyerahkan kartu-kartu itu sambil menahan keinginan mengambilnya kembali. Kepercayaan terasa seperti latihan gerakan baru: tubuh tahu arahnya, tetapi belum terbiasa.","y22-takut-dibagi"),
N("Mereka membahas apa yang terjadi bila seseorang berhalangan. Peran boleh ditukar, asal diumumkan sebelum latihan. Tidak ada yang boleh menghilang lalu berharap Mikayla menebak. Tia menyebut aturan itu jangan jadi hantu, dan Bila menuliskannya dengan wajah sangat serius sampai Sekar tertawa."),
N("Mikayla mengambil peran pembuka pemanasan minggu pertama. Bukan karena ia harus selalu di depan, melainkan karena ia ingin menunjukkan contohnya sekali. Minggu depan, kata Sekar mengejutkan semua orang, ia mungkin mau mencoba bila urutannya ditulis."),
CH("Peran bergilir mulai dibagikan. Apa yang Mikayla jaga paling kuat?",[
O("Tugas jelas, terbatas, dan boleh ditukar dengan kabar lebih awal","sehat",{kelompok:5,fokus:3,mental:3},"y22-peran-jelas",[N("Kartu-kartu itu berhenti terasa seperti beban dan mulai terasa seperti peta. Semua orang tahu bagian kecilnya, dan Mikayla tidak lagi menjadi satu-satunya tempat semua pertanyaan mendarat."),D("Tia","Kalau musik hilang, cari aku. Menakutkan, tapi jelas.")]),
O("Semua tetap melapor setiap detail kepada Mikayla","paksa",{stres:4,kelompok:-2,fokus:-2},"y22-lapor-semua",[N("Pesan-pesan kecil mulai berdatangan: kabel di mana, pulpen siapa, selendang dilipat berapa. Mikayla sadar ia membagi tugas tetapi menyimpan semua keputusan. Itu bukan berbagi, hanya memperpanjang antrean menuju dirinya."),D("Bila","Ini perlu izinmu juga?")]),
O("Tidak usah dicatat, yang penting semua niat membantu","abaikan",{kelompok:-2,stres:3,fokus:-3},"y22-niat-saja",[N("Niat baik mereka nyata, tetapi ingatan manusia berubah sesudah sekolah dan perjalanan. Dua orang membawa kabel, tidak ada yang memeriksa selendang. Mikayla belajar bahwa catatan bukan tanda tidak percaya."),D("Sekar","Aku kira Tia yang periksa.")])
])]),
S("ruang-ganti",[["sekar","kiri","tekad"],["mikayla-smp","tengah","netral"]],[
N("Ruang ganti menyimpan sejarah kecil sanggar: jepit rambut tanpa pemilik, botol minum yang tutupnya tidak cocok, dan selendang cadangan yang warnanya sudah lebih lembut karena sering dicuci. Sekar memegang daftar barang dengan dua tangan. Mikayla berdiri di sampingnya, berusaha tidak mengambil daftar itu setiap kali ada jeda."),
D("Sekar","Selendang cadangan ada tiga. Satu jahitannya longgar."),
D("Mikayla","Kita pisahkan. Jangan dipakai dulu."),
D("Sekar","Aku tulis perlu diperbaiki, bukan rusak. Biar tidak dibuang."),
N("Ketelitian Sekar muncul tanpa suara keras. Ia mengelompokkan barang berdasarkan kebutuhan, memberi label sederhana, dan menemukan kabel cadangan di tas yang selama ini dikira kosong. Mikayla merasa bangga sekaligus sedikit malu. Selama ini ia mengira cepat adalah satu-satunya bentuk mampu."),
MG("tas-tampil","Tas yang Tahu Isinya",1),
N("Mereka membuat isi tas latihan yang masuk akal: selendang cadangan, ikat rambut, tisu, plester untuk lecet kecil, dan daftar kontak pelatih. Tidak ada barang ajaib yang bisa menyelesaikan semua masalah. Hanya persiapan wajar agar masalah kecil tidak membesar karena semua orang panik."),
N("Sekar mengusulkan foto isi tas ditempel di dalam tutupnya. Dengan begitu siapa pun bisa memeriksa tanpa menghafal. Mikayla menatap usulan itu seperti melihat pintu yang selama ini ada tetapi tidak pernah ia buka. Sistem yang baik membuat orang tidak bergantung pada satu kepala."),
D("Mikayla","Kamu bagus di bagian ini."),
D("Sekar","Aku suka kalau barang punya tempat."),
CH("Sekar menemukan cara yang lebih baik. Bagaimana Mikayla menanggapinya?",[
O("Pakai usul Sekar dan sebut namanya saat menjelaskan ke kelompok","sehat",{kelompok:5,mental:3,mood:4},"y22-usul-sekar",[N("Sekar menunduk, tetapi senyumnya tidak hilang. Di depan kelompok, Mikayla tidak mengambil kredit untuk ide itu. Kepercayaan tumbuh bukan hanya ketika tugas dibagi, melainkan ketika nama orang disebut dengan adil."),D("Tia","Sekar penjaga barang. Resmi.")]),
O("Pakai idenya, tetapi jelaskan sebagai keputusan ketua","abaikan",{kelompok:-2,mental:-2,mood:-2},"y22-kredit-hilang",[N("Sistemnya bekerja, namun Sekar menjadi lebih diam. Mikayla merasakan ada yang salah meski tas terlihat rapi. Kepemimpinan yang mengambil cahaya orang lain akan membuat ruangan makin gelap."),D("Sekar","Iya, begitu juga boleh.")]),
O("Tolak karena cara lama sudah biasa","konflik",{kelompok:-3,fokus:-2,stres:3},"y22-cara-lama",[N("Sekar melipat daftarnya pelan. Mikayla segera tahu ia mempertahankan kebiasaan, bukan kualitas. Ia meminta maaf dan meminta Sekar menjelaskan idenya sekali lagi, kali ini tanpa disela."),D("Mikayla","Maaf. Aku dengar beneran sekarang.")])
])]),
S("warung",[["rani","kiri","netral"],["mikayla-smp","tengah","senang"],["salsa","kanan","senang"]],[
N("Di warung dekat sanggar, Rani dan Salsa mendengarkan cerita kartu peran sambil makan gorengan hangat. Salsa langsung menanyakan apakah ada peran komentator. Rani menanyakan hal yang lebih sulit: apakah Mikayla masih punya waktu menjadi teman, bukan hanya orang yang membawa daftar ke mana-mana."),
D("Mikayla","Aku masih di sini."),
D("Rani","Badanmu iya. Kepalamu kadang rapat sendiri."),
D("Salsa","Rapat di kepala itu tidak ada gorengannya. Rugi."),
N("Mikayla ingin membela diri, tetapi ia tahu Rani tidak sepenuhnya salah. Sejak menjadi ketua, ia sering menjawab pesan teman dengan nanti, lalu lupa karena ada jadwal yang lebih mendesak. Tidak ada niat menjauh. Hanya hidup yang bertambah, dan perhatian yang tidak otomatis ikut bertambah."),
N("Mereka membicarakan batas yang tidak dramatis. Saat makan bersama, ponsel ditaruh kecuali ada kabar penting. Bila Mikayla harus membatalkan janji, ia memberi tahu lebih awal, bukan menghilang. Rani juga berjanji tidak menganggap setiap kesibukan sebagai penolakan pribadi."),
N("Salsa mengusulkan satu sore tanpa membicarakan formasi. Mikayla hampir menanyakan tanggal dan agenda, lalu tertawa karena sadar ia sedang merapatkan waktu bebas. Beberapa hal memang perlu dijadwalkan, tetapi tidak semua kebersamaan harus punya notulen."),
D("Rani","Kita tidak minta kamu berhenti jadi ketua."),
D("Mikayla","Aku tahu. Kalian minta aku tetap jadi Mikayla."),
CH("Persahabatan meminta tempat di tengah tanggung jawab. Apa pilihan Mikayla?",[
O("Sepakati batas ponsel dan satu waktu teman yang realistis","sehat",{mental:4,mood:5,stres:-3},"y22-teman-tetap",[N("Tidak ada janji besar yang mudah patah. Hanya sore sederhana dan kebiasaan memberi kabar. Rani mengangguk, Salsa mengangkat gelas es teh seperti meresmikan perjanjian negara kecil mereka."),D("Salsa","Sah. Tanpa materai, pakai gorengan.")]),
O("Janji akan selalu ada kapan pun mereka butuh","paksa",{stres:5,mental:-3,tidur:-2},"y22-selalu-ada",[N("Janji itu terdengar sayang, tetapi semua orang tahu tidak mungkin. Rani justru tampak khawatir. Cinta dan persahabatan tidak menjadi lebih nyata hanya karena seseorang berjanji melampaui tenaganya."),D("Rani","Kay, kamu bukan layanan dua puluh empat jam.")]),
O("Bilang sanggar sedang penting dan teman harus mengerti dulu","konflik",{mood:-4,mental:-3,stres:3},"y22-teman-menunggu",[N("Meja itu menjadi sunyi sebentar. Salsa tidak bercanda, dan itu tanda yang jelas. Mikayla melihat bahwa prioritas yang diucapkan tanpa perawatan bisa terdengar seperti pintu ditutup."),D("Salsa","Oke. Kami mengerti terus ya.")])
])]),
S("sanggar-sore",[["bila","kiri","netral"],["tia","tengah","senang"],["sekar","kanan","tekad"]],[
N("Piket pertama mereka hampir berubah menjadi lomba siapa paling menderita. Tia memegang sapu seperti mikrofon, Bila membuat daftar sudut ruangan, dan Sekar sudah mengumpulkan botol kosong sebelum ada yang memberi aba-aba. Mikayla menatap jam. Latihan selesai, tetapi pulang masih membutuhkan kerja sama."),
D("Tia","Aku sapu bagian tengah. Yang pinggir punya sejarah."),
D("Bila","Justru pinggir yang banyak debunya."),
D("Sekar","Kita bagi empat. Cepat kalau tidak debat dulu."),
N("Kalimat Sekar yang praktis membuat semua orang bergerak. Mereka membuka jendela, menyapu, mengelap cermin seperlunya, dan mengembalikan kursi. Bukan pekerjaan besar, tetapi ruangan yang mereka pakai bersama memang pantas ditinggalkan dengan hormat."),
N("Di bawah bangku, Tia menemukan jepit rambut dan selembar catatan hitungan lama. Bila ingin mengarsipkannya, Tia ingin membacanya seperti penemuan purbakala, dan Sekar menaruhnya di kotak barang tertinggal. Mikayla tertawa karena sistem kecil mereka mulai bekerja bahkan untuk hal yang tidak direncanakan."),
N("Yang paling terasa bukan lantainya yang bersih. Yang terasa adalah Mikayla tidak pulang paling akhir dengan punggung lelah dan hati kesal. Mereka selesai bersama, memeriksa lampu, lalu keluar ketika langit sore masih menyisakan warna oranye di atas atap."),
J("narasi","Foto isi tas usulan Sekar membuat pemeriksaan terakhir cepat. Tidak ada yang perlu bertanya kepada Mikayla untuk setiap benda.","y22-usul-sekar"),
T("narasi","Pemeriksaan terakhir masih membutuhkan beberapa pertanyaan, tetapi setidaknya pertanyaan itu kini dibagi, bukan ditumpuk di satu kepala.","y22-usul-sekar"),
CH("Piket selesai lebih cepat dari dugaan. Apa yang Mikayla pelajari?",[
O("Tanggung jawab bersama terasa ringan bila batas dan gilirannya jelas","sehat",{kelompok:4,mental:4,stamina:2},"y22-ringan-bersama",[N("Mikayla mengucapkan terima kasih tanpa membuat upacara. Tia menyerahkan sapu seperti tongkat estafet, Bila mencentang daftar, dan Sekar mematikan lampu. Pulang bersama terasa seperti bagian dari latihan, bukan sisa yang dibebankan."),D("Mikayla","Ternyata cepat ya kalau empat orang.")]),
O("Ia tetap harus memeriksa ulang semua sudut sendirian","paksa",{stres:4,kelompok:-2,stamina:-3},"y22-periksa-ulang",[N("Anggota lain menunggu di pintu sementara Mikayla mengulang pekerjaan mereka. Tidak ada yang protes keras, tetapi kebanggaan kecil tadi meredup. Pemeriksaan tanpa kepercayaan bisa terasa seperti tuduhan."),D("Tia","Bagianku kurang bersih ya?")]),
O("Besok tidak usah piket karena hari ini sudah bersih","abaikan",{kelompok:-1,fokus:-2,stres:2},"y22-sekali-saja",[N("Bila menatap daftar giliran yang baru dibuat. Kebiasaan memang tidak tumbuh dari satu sore yang baik. Mikayla mengoreksi dirinya sebelum sistem kecil itu layu pada hari pertama."),D("Bila","Giliran tetap jalan kan?")])
])]),
S("perpustakaan",[["pustakawan","kiri","netral"],["mikayla-smp","tengah","tekad"],["teman-smp","kanan","netral"]],[
N("Di perpustakaan sekolah, Mikayla meminjam meja dekat jendela untuk merapikan catatan rapat. Pustakawan mengingatkan dengan ramah bahwa diskusi boleh, asal suaranya tidak ikut meminjam seluruh ruangan. Mikayla tersenyum dan menurunkan suara, walau ia sedang sendiri. Kebiasaan memimpin kadang membuat pikirannya terdengar ramai."),
N("Ia membuat satu halaman yang bisa dibaca orang lain: jadwal minggu ini, peran bergilir, barang yang perlu diperbaiki, dan keputusan yang belum selesai. Bukan buku besar yang menakutkan. Hanya halaman yang menjawab pertanyaan paling sering tanpa harus membangunkan Mikayla dari PR atau makan malam."),
D("Mikayla","Kalau aku sakit, mereka tetap tahu harus apa."),
N("Pikiran itu awalnya terasa aneh. Sebagian dirinya ingin dibutuhkan. Sebagian lain yang lebih sehat tahu kelompok yang baik tidak runtuh hanya karena ketuanya istirahat. Ia pernah belajar dari cedera bahwa tubuh bisa memaksa berhenti. Sistem yang manusiawi sebaiknya tidak menunggu paksaan itu."),
N("Teman sekelasnya melihat halaman itu dan bertanya apakah Mikayla sedang membuat perusahaan. Mikayla tertawa. Ia hanya membuat kelompok tari kecil tidak bergantung pada ingatan satu anak SMP. Itu sudah cukup ambisius untuk satu siang."),
N("Ia menambahkan kolom kabar lebih awal dan nomor Kak Lia untuk urusan penting. Ia juga menulis bahwa urusan yang bisa menunggu sebaiknya menunggu jam latihan. Batas itu bukan tembok. Itu pintu dengan jam buka yang jelas, supaya semua orang tahu kapan mengetuk."),
D("Pustakawan","Catatan yang baik itu yang bisa dipakai orang lain."),
D("Mikayla","Iya. Aku baru belajar."),
CH("Catatan kelompok hampir selesai. Apa yang Mikayla lakukan dengannya?",[
O("Bagikan salinannya dan minta anggota menandai yang belum jelas","sehat",{kelompok:4,fokus:4,mental:3},"y22-catatan-bersama",[N("Bila menemukan satu tanggal yang perlu dipastikan, Tia mengusulkan kata yang lebih pendek, dan Sekar menambahkan tempat kotak barang. Halaman itu menjadi milik kelompok, bukan monumen ketelitian Mikayla."),D("Sekar","Yang ini aku tambahkan ya.")]),
O("Simpan sendiri agar tidak ada versi yang membingungkan","abaikan",{stres:4,kelompok:-2,fokus:-1},"y22-catatan-sendiri",[N("Satu versi memang rapi, tetapi semua jalan tetap menuju ponsel Mikayla. Ia menatap halaman itu dan sadar kerapian yang tidak bisa diakses hanya memindahkan kekacauan ke orang yang menyimpannya."),D("Bila","Kay, jadwalnya kirim lagi dong.")]),
O("Buat aturan rinci untuk setiap kemungkinan","paksa",{stres:5,fokus:-3,mental:-2},"y22-aturan-raksasa",[N("Halaman satu berubah menjadi beberapa halaman dan mulai membahas hal yang belum pernah terjadi. Mikayla berhenti ketika aturan tentang payung tertinggal punya tiga subpoin. Persiapan yang baik tidak harus meramal seluruh hidup."),D("Mikayla","Oke, ini sudah kebanyakan.")])
])]),
S("dapur",[["chevyta","kiri","netral"],["mikayla-smp","tengah","senang"]],[
N("Di dapur, Chevyta meminta Mikayla mencuci botol minum dan menyiapkan bekal besok. Permintaan kecil itu datang tepat ketika Mikayla ingin menceritakan betapa rapi sistem kelompoknya. Ia tertawa karena hidup punya cara lucu mengingatkan bahwa ketua sanggar tetap anak yang botolnya bisa berkerak bila dibiarkan."),
D("Chevyta","Sistem kelompok sudah bagus. Sistem botol bagaimana?"),
D("Mikayla","Sedang dalam masa perbaikan, Bu."),
D("Chevyta","Ibu tunggu laporannya sambil kamu cuci."),
N("Mereka bergerak di dapur dengan irama yang sudah lama dikenal. Chevyta menghangatkan lauk, Mikayla mencuci dan mengeringkan. Rambut mereka sama-sama diikat asal tidak mengganggu, dan cara mereka mengernyit saat mencari tutup wadah membuat mereka tampak sangat ibu dan anak. Tidak ada yang perlu mengumumkannya."),
N("Chevyta bertanya apakah membagi tugas membuat Mikayla merasa kurang penting. Mikayla berpikir sambil menyusun bekal. Awalnya iya, katanya jujur. Lalu ia melihat Sekar bersinar, Bila lebih tenang, dan Tia bisa diandalkan bila tugasnya jelas. Ternyata penting tidak sama dengan sendirian."),
N("Ibu mengangguk dan menaruh buah di wadah kecil. Ia mengingatkan bahwa di rumah pun Mikayla tidak harus menunggu disuruh untuk hal yang sudah menjadi bagiannya, tetapi juga tidak perlu mengambil semua pekerjaan agar dianggap anak baik. Tanggung jawab yang sehat punya bentuk dan batas."),
D("Mikayla","Aku bagian botol dan bekal. Ibu jangan ambil."),
D("Chevyta","Siap, Ketua Dapur."),
CH("Chevyta menggoda peran baru Mikayla di rumah. Bagaimana ia menutup malam itu?",[
O("Selesaikan bagiannya, makan cukup, lalu berhenti membuka daftar sanggar","sehat",{ibu:4,tidur:4,kenyang:3,stres:-3},"y22-rumah-seimbang",[N("Ponsel Mikayla tetap di meja selama makan. Dunia sanggar tidak runtuh dalam tiga puluh menit. Ia mendengarkan cerita hari ibunya dan merasa rumah kembali menjadi rumah, bukan cabang rapat."),D("Chevyta","Nah, ini Mikayla yang Ibu kenal.")]),
O("Sambil makan tetap memeriksa semua pesan kelompok","abaikan",{ibu:-2,stres:4,fokus:-2},"y22-rapat-di-meja",[N("Supnya mendingin dan jawaban Mikayla kepada ibunya menjadi setengah-setengah. Chevyta tidak marah besar, hanya menunjuk ponsel itu. Mikayla tahu batas yang ia tulis untuk orang lain juga berlaku untuk dirinya."),D("Chevyta","Jam bukanya kapan, Ketua?")]),
O("Ambil semua pekerjaan dapur untuk membuktikan ia bisa","paksa",{stamina:-4,ibu:-1,stres:3},"y22-semua-dapur",[N("Chevyta menghentikannya sebelum ia mencuci panci yang belum selesai dipakai. Mereka tertawa, tetapi pelajarannya jelas. Kebiasaan memikul semuanya tidak hilang hanya karena satu rapat berjalan baik."),D("Chevyta","Berbagi itu juga di rumah.")])
])]),
S("sanggar-sore",[["pelatih","kiri","senang"],["mikayla-smp","tengah","senang"],["bila","kanan","senang"]],[
N("Rapat kedua hanya berlangsung lima belas menit. Bila membaca tiga agenda, Tia melaporkan musik siap, Sekar menyebut selendang yang sudah dipisahkan untuk diperbaiki, dan Mikayla memastikan jadwal tidak berubah. Tidak ada pidato. Tidak ada daftar yang berkembang menjadi monster kertas."),
D("Tia","Rapatnya selesai sebelum aku sempat bosan. Rekor."),
D("Bila","Semua kotak tercentang."),
D("Sekar","Tasnya juga sudah sesuai foto."),
N("Kak Lia yang lewat berhenti di pintu. Ia melihat kartu peran, halaman catatan, dan empat anak yang tidak tampak seperti baru keluar dari sidang. Ia bertanya siapa yang membuat sistem itu. Mikayla hampir menjawab aku, lalu tersenyum dan menunjuk kelompoknya."),
J("narasi","Karena catatan itu memang mereka perbaiki bersama, jawaban Mikayla mudah diucapkan. Setiap nama punya bagian nyata di halaman tersebut.","y22-catatan-bersama"),
T("narasi","Catatannya belum sempurna dan masih terlalu bergantung pada Mikayla, tetapi sore itu ia melihat arah yang harus diperbaiki tanpa merasa gagal.","y22-catatan-bersama"),
D("Mikayla","Kami. Aku cuma mulai daftarnya, terus mereka bikin masuk akal."),
D("Kak Lia","Itu memimpin."),
N("Latihan sesudahnya tidak mendadak sempurna. Ada langkah yang perlu diulang dan transisi yang masih dicari. Tetapi energi mereka tidak habis sebelum musik mulai. Tanggung jawab yang dibagi memberi ruang untuk pekerjaan utama: menari, belajar, dan saling mendengar."),
N("Saat pulang, Mikayla memeriksa tasnya sendiri, bukan tas semua orang. Ia mengucapkan sampai jumpa dan berjalan keluar bersama yang lain. Rasanya ringan dengan cara yang hampir mencurigakan, seperti menemukan bahwa pintu yang selama ini ia dorong ternyata bisa dibuka bersama."),
CH("Rapat lima belas menit berhasil. Apa janji Mikayla pada kelompoknya?",[
O("Ia akan memimpin dengan jelas, bukan memikul semuanya diam-diam","sehat",{kelompok:5,mental:4,pelatih:3,motivasi:3},"y22-memimpin-jelas",[N("Bila menulis janji itu di bawah agenda, Tia menambahkan gambar napas kecil, dan Sekar mengangguk. Tidak ada yang menganggapnya janji ajaib. Justru karena sederhana, janji itu bisa diingatkan ketika Mikayla mulai lupa."),D("Tia","Kalau kamu mulai jadi tas semua orang, kami tegur.")]),
O("Ia akan memastikan tidak ada masalah lagi minggu depan","paksa",{stres:4,mental:-2,kelompok:-1},"y22-tanpa-masalah",[N("Kak Lia mengangkat alis dan Tia langsung menemukan kabel yang belum digulung. Mereka tertawa. Masalah kecil akan tetap datang; yang berubah adalah cara mereka menghadapinya."),D("Kak Lia","Janji yang lebih mungkin saja.")]),
O("Ia akan mengurangi rapat sampai tidak perlu lagi","abaikan",{fokus:-2,kelompok:-2,stres:2},"y22-tanpa-rapat",[N("Bila memeluk bukunya seperti mendengar kabar buruk. Mikayla mengoreksi ucapannya: rapat singkat tetap ada, hanya tidak boleh memakan seluruh sore. Komunikasi bukan musuh latihan."),D("Bila","Lima belas menit saja aku setuju.")])
])])
]},

{id:"y23",insertAfterKey:"x15",fase:"SMP",title:"Hujan di Halaman PR",subtitle:"Sepatu basah, soal yang macet, dan belajar meminta jeda",scenes:[
S("kelas-smp",[["guru","kiri","netral"],["mikayla-smp","tengah","lelah"],["teman-smp","kanan","netral"]],[
N("Hujan mulai sebelum pelajaran terakhir selesai. Mula-mula hanya titik-titik ragu di kaca, lalu berubah menjadi garis-garis cepat yang membuat halaman sekolah tampak berkilau. Di dalam kelas, guru menulis PR di papan dengan tenang, seolah cuaca dan tugas memang sudah janjian untuk datang bersama."),
N("PR itu tidak mustahil: beberapa soal hitungan dan satu paragraf pengamatan tentang lingkungan sekitar. Namun kepala Mikayla masih menyimpan minggu presentasi, jadwal sanggar, dan daftar barang Kelompok 3. Tugas yang wajar bisa terasa besar bila mendarat di meja yang belum dibereskan."),
D("Salsa","Paragraf pengamatan. Aku amati hujan saja. Bahannya datang sendiri."),
D("Rani","Soal hitungannya tidak ikut hanyut, Sal."),
D("Mikayla","Padahal aku sudah berharap."),
N("Guru mengingatkan bahwa PR dikerjakan sendiri, tetapi bertanya bila belum paham bukan pelanggaran. Mikayla mencatat kalimat itu di pinggir buku. Ia sering memperlakukan tidak paham sebagai rahasia yang harus diselesaikan sebelum ada yang melihat, padahal di sanggar ia baru saja mengajari anggotanya untuk bicara lebih awal."),
N("Di luar, air mengalir dari tepi atap dan membuat tirai tipis di depan koridor. Beberapa teman sudah membuka payung, beberapa lagi menatap sepatu mereka seperti bernegosiasi dengan nasib. Mikayla memeriksa tas. Payungnya ada, tetapi jas hujan tipis yang biasanya ia bawa tertinggal di rumah."),
N("Ia memasukkan buku ke kantong plastik cadangan dari tas latihan. Sistem kecil Sekar ternyata berguna juga di sekolah. Selendang tidak ikut hari itu, tetapi kebiasaan menyiapkan barang sebelum panik ikut ke mana-mana."),
D("Rani","Kamu langsung sanggar?"),
D("Mikayla","Belum tahu. Kak Lia bilang lihat hujan dulu."),
CH("Hujan deras dan PR menunggu. Apa keputusan pertama Mikayla?",[
O("Amankan buku, kabari Ibu dan kelompok, lalu tunggu hujan mereda","sehat",{fokus:3,ibu:3,stres:-3,kelompok:2},"y23-kabar-dulu",[N("Pesan singkat Mikayla membuat tidak ada yang menebak-nebak. Chevyta tahu ia masih di sekolah, Kak Lia tahu beberapa anggota tertahan, dan Mikayla tidak perlu berlari hanya untuk membuktikan dirinya rajin."),D("Chevyta","Jangan terobos yang deras. Ibu tunggu kabarnya.")]),
O("Terobos hujan agar semua jadwal tetap seperti rencana","paksa",{fisik:-3,stamina:-4,stres:4},"y23-terobos",[N("Payung Mikayla melawan angin sebentar lalu menyerah di satu sisi. Buku selamat, tetapi lengan baju dan sepatunya basah. Ia sampai lebih cepat dengan tubuh menggigil dan kepala yang tidak lebih siap mengerjakan apa pun."),D("Salsa","Kamu kayak baru pulang dari lomba renang.")]),
O("Tunggu tanpa mengabari siapa pun sambil berharap hujan berhenti","abaikan",{stres:4,ibu:-2,kelompok:-2},"y23-tanpa-kabar",[N("Ponselnya bergetar beberapa kali di dalam tas. Setiap getaran membuat hujan terasa lebih lama. Menunggu sebenarnya pilihan yang aman, tetapi diam membuat orang lain ikut cemas tanpa perlu."),D("Rani","Kay, balas dulu. Ibumu bukan peramal.")])
])]),
S("kantin",[["rani","kiri","senang"],["mikayla-smp","tengah","netral"],["salsa","kanan","senang"]],[
N("Kantin yang biasanya mulai sepi justru penuh anak-anak yang tertahan hujan. Bau mi hangat, teh, dan gorengan bercampur dengan bau seragam basah. Mikayla duduk bersama Rani dan Salsa di bangku yang tidak kena tampias. Di luar, halaman berubah menjadi cermin besar yang diinjak banyak sepatu."),
D("Salsa","Kalau kita harus menunggu, minimal perut jangan ikut rapat."),
D("Mikayla","Aku masih ada roti. Tapi mi-nya wangi banget."),
D("Rani","Beli yang memang mau kamu makan. Hujan tidak perlu dibuat lebih sedih."),
N("Mikayla memilih semangkuk mi kecil dan teh hangat. Ia makan pelan sambil mendengarkan Salsa menyusun paragraf pengamatan yang terlalu dramatis tentang genangan. Rani mengoreksi setiap kalimat yang membuat kantin terdengar seperti kapal karam. Tawa mereka tidak menyelesaikan PR, tetapi mengembalikan sore itu ke ukuran anak sekolah."),
N("Di meja sebelah, seorang teman meminjamkan tisu untuk mengeringkan sampul buku. Penjual kantin menaruh ember di bawah tetesan atap dan tetap melayani dengan sabar. Mikayla memperhatikan hal-hal kecil itu. Pengamatan, ia sadar, bukan mencari kejadian besar. Pengamatan adalah benar-benar melihat yang ada."),
N("Ia menulis tiga catatan di ponsel: bunyi hujan di atap, orang berbagi payung, dan antrean yang bergerak lebih pelan. Bukan paragraf jadi, hanya bahan. Bila di sanggar akan bangga melihat daftar itu, walau mungkin ia akan meminta judul dan nomor halaman."),
D("Rani","Tuh, PR-mu sudah mulai tanpa kamu sadari."),
D("Mikayla","Yang hitungan masih menatap aku dari tas."),
CH("Waktu menunggu bisa dipakai dengan banyak cara. Apa yang Mikayla pilih?",[
O("Makan, catat pengamatan, dan simpan soal sulit untuk meja yang kering","sehat",{kenyang:4,fokus:4,mood:3},"y23-bahan-hujan",[N("Mikayla tidak memaksa otaknya bekerja di tengah kantin yang ramai. Ia mengumpulkan bahan yang memang ada di depannya dan memberi soal hitungan tempat yang lebih layak. Strategi kecil itu terasa seperti menghormati tenaga sendiri."),D("Salsa","Genangannya masuk PR. Dia pasti bangga.")]),
O("Kerjakan semua PR di kantin agar malam bebas","paksa",{stres:5,fokus:-3,kenyang:-1},"y23-pr-di-kantin",[N("Angka-angka bercampur dengan suara sendok dan pengumuman. Mi Mikayla mendingin sementara satu soal belum juga selesai. Ia menutup buku sebelum kesal pada pelajaran yang sebenarnya hanya butuh tempat tenang."),D("Rani","Makan dulu. Soalnya tidak kabur.")]),
O("Lupakan PR sampai besok pagi","abaikan",{stres:3,fokus:-3,tidur:-2},"y23-pr-ditunda",[N("Sore itu terasa bebas selama beberapa menit, lalu PR mulai mengikuti Mikayla seperti awan kecil pribadi. Menunda tanpa rencana ternyata tidak sama dengan beristirahat."),D("Mikayla","Oke, malam ini tetap dikerjakan.")])
])]),
S("halte",[["mikayla-smp","tengah","tekad"],["rani","kanan","netral"]],[
N("Ketika hujan mengecil, mereka berjalan ke halte dengan langkah hati-hati. Air masih mengalir di tepi jalan dan kendaraan lewat membuat percikan yang harus dihindari. Payung Mikayla cukup untuk satu orang bila dipakai sopan, cukup untuk dua orang bila keduanya rela bahu luar basah sedikit."),
D("Rani","Aku pegang tasmu, kamu pegang payung. Kita tim."),
D("Mikayla","Tim yang jalannya miring."),
D("Rani","Yang penting sampai."),
N("Mereka belajar membaca jalan seperti formasi: berhenti sebelum genangan, pilih bagian yang lebih tinggi, jangan buru-buru saat motor lewat. Mikayla hampir tertawa karena hidup terus memberinya latihan keseimbangan tanpa musik. Bedanya, di sini hadiahnya adalah kaus kaki yang tidak terlalu basah."),
MG("payung","Payung untuk Berdua",1),
N("Di halte, orang-orang berdiri dengan jarak yang diatur oleh tetesan atap. Seorang ibu menggeser tas belanjanya agar Mikayla dan Rani bisa masuk. Seorang anak kecil menatap genangan seperti danau pribadi. Kota yang basah membuat semua orang sedikit lebih pelan dan, sore itu, sedikit lebih saling melihat."),
N("Pesan Kak Lia masuk: latihan Kelompok 3 digeser karena beberapa anggota tertahan hujan. Tidak ada latihan tambahan sebagai hukuman. Mereka hanya diminta memastikan pulang aman dan membaca jadwal baru. Mikayla membaca pesan itu dua kali, lega sekaligus aneh karena sore yang kosong muncul tanpa ia rencanakan."),
D("Mikayla","Latihan digeser."),
D("Rani","Wajahmu kayak baru dapat libur tapi takut liburnya salah."),
CH("Latihan digeser karena hujan. Bagaimana Mikayla menerima sore yang berubah?",[
O("Terima jadwal baru, sampaikan ke kelompok, dan pulang dengan aman","sehat",{kelompok:3,mental:4,stres:-4},"y23-jadwal-berubah",[N("Mikayla meneruskan kabar dengan jelas dan tidak menambahkan tugas pengganti yang tidak diminta. Bila membalas dengan jadwal baru yang sudah dicatat, Tia mengirim gambar payung, dan Sekar berterima kasih karena tidak harus menerobos hujan."),D("Sekar","Untung digeser. Jalanku banjir kecil.")]),
O("Usulkan latihan daring atau tugas gerak di rumah agar tidak kosong","paksa",{stres:4,kelompok:-2,stamina:-2},"y23-isi-kekosongan",[N("Balasan kelompok datang pelan-pelan dan tidak bersemangat. Mikayla sadar ia sedang mengisi kecemasannya sendiri, bukan kebutuhan mereka. Sore hujan boleh menjadi sore pulang dan mengeringkan sepatu."),D("Tia","Ketua, rumahku lagi jadi kapal.")]),
O("Diam saja, biar anggota membaca pesan Kak Lia sendiri","abaikan",{kelompok:-2,fokus:-2,stres:2},"y23-kabar-setengah",[N("Sebagian membaca, sebagian bertanya lagi, dan Sekar menunggu kepastian lebih lama dari perlu. Mikayla akhirnya mengirim ringkasan. Memimpin kadang hanya memastikan kabar penting sampai dengan bahasa sederhana."),D("Bila","Jadi besok atau lusa?")])
])]),
S("jalan",[["mikayla-smp","tengah","lelah"]],[
N("Perjalanan pulang terasa lebih panjang karena setiap langkah harus dipilih. Daun basah menempel di trotoar, bau tanah naik dari pot-pot tanaman, dan langit masih abu-abu walau hujan tinggal gerimis. Mikayla memeluk tasnya agar buku tetap kering. Sepatunya mengeluarkan bunyi kecil yang tidak bermartabat."),
N("Ia melewati warung yang atapnya meneteskan air dalam irama teratur. Di dalam, orang-orang minum teh dan menunggu. Mikayla teringat sore-sore ketika ia menganggap menunggu sebagai musuh. Sekarang ia mulai melihat menunggu bisa menjadi bagian dari sampai, asal tidak diisi marah pada cuaca."),
J("narasi","Karena ia sudah mengabari Ibu, langkahnya tidak diburu rasa bersalah. Ia bisa memilih jalan yang lebih aman walau sedikit memutar.","y23-kabar-dulu"),
T("narasi","Ponselnya kembali bergetar dan Mikayla berhenti di bawah atap toko untuk membalas. Kabar yang terlambat tetap lebih baik daripada membuat Ibu menebak sampai ia tiba.","y23-kabar-dulu"),
N("Di dekat rumah, genangan menutup sebagian jalan. Mikayla melihat pantulan lampu dan bayangannya sendiri yang goyah. Ia bukan penari di panggung sore itu. Ia anak SMP dengan PR, sepatu basah, dan perut yang mulai meminta makan malam. Anehnya, kesederhanaan itu menenangkan."),
N("Ia memilih tepi yang lebih tinggi dan berjalan pelan. Satu langkah tetap membuat air masuk ke sepatu. Mikayla berhenti, menatap kakinya, lalu tertawa sendiri. Tidak semua rencana baik menghasilkan kaus kaki kering. Yang penting ia tidak berlari dan jatuh hanya demi terlihat cekatan."),
D("Mikayla","Oke, hujan. Satu poin buat kamu."),
N("Lampu rumah terlihat dari ujung jalan. Mikayla mempercepat langkah sedikit, bukan karena panik, melainkan karena ia tahu ada handuk, air hangat, dan suara ibunya di balik pintu. Pulang adalah gerakan yang paling sering ia latih tanpa pernah masuk daftar latihan."),
CH("Sepatu Mikayla basah di dekat rumah. Apa sikapnya?",[
O("Jalan pelan sampai rumah dan urus yang basah setibanya","sehat",{mental:3,fisik:2,stres:-2},"y23-pulang-pelan",[N("Ia tiba dengan kaus kaki basah tetapi tidak terpeleset. Di teras, ia melepas sepatu dan mengibaskan payung. Masalah kecil tetap kecil karena tidak dilawan dengan tergesa-gesa."),D("Chevyta","Masuk, masuk. Handuknya di kursi.")]),
O("Lari supaya tidak makin basah","paksa",{fisik:-2,stamina:-3,stres:3},"y23-lari-bosan",[N("Langkah terakhirnya hampir tergelincir di ubin teras. Mikayla berpegangan pada dinding dan jantungnya berdebar. Ia selamat, tetapi diingatkan bahwa dekat rumah bukan berarti boleh berhenti hati-hati."),D("Chevyta","Mikayla. Pelan.")]),
O("Kesal sepanjang jalan dan menyalahkan jadwal","konflik",{mood:-4,stres:4,mental:-2},"y23-marah-hujan",[N("Hujan tidak mendengar protesnya, tetapi tubuh Mikayla mendengar. Bahunya tegang dan sore itu terasa lebih buruk dari keadaan sebenarnya. Ia tiba di rumah membawa cuaca masuk ke dalam kepala."),D("Mikayla","Hari ini nyebelin banget.")])
])]),
S("ruang-keluarga",[["chevyta","kiri","netral"],["mikayla-smp","tengah","lelah"]],[
N("Chevyta sudah menyiapkan handuk dan pakaian ganti tanpa membuat penyambutan besar. Ia memeriksa tas Mikayla, lega melihat buku kering, lalu menunjuk kamar mandi dengan dagu. Urutan di rumah mereka jelas bila kehujanan: ganti dulu, hangat dulu, cerita kemudian."),
D("Chevyta","Sepatu taruh miring. Kaus kaki jangan ditinggal di tas."),
D("Mikayla","Iya, Bu. PR-nya juga basah? Enggak. Sayangnya selamat."),
D("Chevyta","PR memang pandai bertahan."),
N("Sesudah berganti pakaian, Mikayla duduk di ruang keluarga dengan semangkuk sup dan rambut yang masih lembap di ujung. Chevyta duduk di dekatnya, melipat pakaian sambil mendengarkan cerita kantin, halte, dan latihan yang digeser. Ibu dan anak itu sama-sama tidak perlu mengisi setiap diam dengan nasihat."),
N("Mikayla mengaku soal hitungan membuatnya malas membuka buku. Ia takut menemukan bahwa ia tertinggal karena terlalu sering memikirkan sanggar. Chevyta tidak langsung membela sanggar atau menyalahkan sekolah. Ia bertanya soal mana yang sudah dicoba dan bagian mana yang macet."),
D("Chevyta","Belum dibuka tapi sudah divonis?"),
D("Mikayla","Kepalaku cepat kalau soal vonis."),
D("Chevyta","Kita pelankan kepalanya. Makan dulu."),
N("Sup itu sederhana dan hangat. Mikayla menambah sayur dan meminum air. Di luar, hujan kembali terdengar di atap, tetapi kini bunyinya tidak mengejar siapa-siapa. Rumah membuat cuaca menjadi latar, bukan lawan."),
CH("Mikayla takut membuka PR. Apa yang ia minta dari ibunya?",[
O("Temani sebentar saat mulai, tanpa mengerjakan soalnya untuknya","sehat",{ibu:4,mental:3,fokus:3},"y23-ditemani-mulai",[N("Chevyta setuju duduk di ruangan yang sama sambil membaca. Kehadiran itu tidak memberi jawaban, tetapi membuat halaman pertama tidak terasa seperti ruangan kosong. Mikayla membuka buku dengan napas yang lebih teratur."),D("Chevyta","Ibu di sini. Soalnya tetap punyamu.")]),
O("Minta Ibu menunjukkan jawaban agar cepat selesai","abaikan",{ibu:-1,fokus:-3,mental:-2},"y23-minta-jawaban",[N("Chevyta menggeleng dengan lembut. Ia mau membantu memahami contoh, bukan mengambil pekerjaan Mikayla. Penolakan itu awalnya menyebalkan, lalu terasa adil ketika Mikayla ingat ia juga tidak menarikan bagian anggotanya."),D("Chevyta","Kalau Ibu yang kerjakan, besok yang bingung tetap kamu.")]),
O("Bilang tidak butuh apa-apa dan masuk kamar dengan kesal","konflik",{ibu:-3,stres:4,mood:-3},"y23-tutup-pintu",[N("Pintu kamar tidak dibanting, tetapi ditutup lebih cepat dari biasa. Di dalam, buku PR tampak lebih besar karena tidak ada suara rumah yang menemani. Mikayla tahu ia mungkin harus membuka pintu itu lagi."),D("Chevyta","Kalau butuh Ibu, panggil ya.")])
])]),
S("kamar",[["mikayla-smp","tengah","tekad"]],[
N("Meja kamar Mikayla dibersihkan dari catatan sanggar untuk satu malam. Buku pelajaran di tengah, pensil di kanan, gelas air tidak terlalu dekat dengan kertas. Ia mulai dari paragraf pengamatan karena bahannya masih segar: atap kantin, ember di bawah tetesan, orang berbagi payung, dan antrean yang melambat."),
J("narasi","Catatan kecil dari kantin membuat paragraf itu mengalir. Mikayla tidak perlu mengarang hujan yang lebih hebat; hujan yang ia lihat sudah cukup punya cerita.","y23-bahan-hujan"),
T("narasi","Ia harus mengingat ulang sore itu tanpa catatan rapi. Beberapa detail kembali pelan-pelan: bau mi, tisu untuk sampul buku, dan payung yang miring.","y23-bahan-hujan"),
N("Soal hitungan tidak sebaik itu. Dua soal pertama selesai, yang ketiga membuat pensil Mikayla berhenti. Ia membaca ulang, mengganti cara, lalu mendapat jawaban yang terasa tidak masuk akal. Godaan untuk menghapus semuanya datang bersama rasa panas di wajah, rasa yang ia kenal dari latihan ketika gerakan tidak juga jadi."),
MG("belajar","Soal Ketiga yang Macet",2),
N("Mikayla teringat aturan latihan kesalahan: jangan berhenti di tempat panik, cari tanda berikutnya. Ia menandai soal ketiga, mengerjakan soal keempat yang lebih jelas, lalu kembali dengan kepala yang tidak lagi menabrak dinding yang sama. Ternyata ia salah membaca satu angka."),
D("Mikayla","Oh. Kamu bukan mustahil. Kamu cuma kubaca buru-buru."),
N("Ia tertawa kecil sendirian. Bukan karena PR mendadak menyenangkan, melainkan karena ia melihat pola dirinya. Banyak hal terasa seperti bukti kegagalan sebelum diperiksa pelan-pelan. Angka yang salah baca, jadwal yang berubah, dan gugup anggota semuanya pernah ia vonis terlalu cepat."),
CH("Soal sulit ternyata salah baca. Bagaimana Mikayla melanjutkan belajar?",[
O("Kerjakan bertahap, periksa satu kali, lalu ambil jeda pendek","sehat",{fokus:5,mental:3,stres:-3},"y23-belajar-bertahap",[N("Jeda lima menit untuk minum dan meregangkan bahu membuat soal berikutnya lebih jernih. Mikayla tidak mengubah malam itu menjadi hukuman. Ia belajar seperti berlatih dengan benar: usaha, periksa, istirahat."),D("Mikayla","Satu soal dulu, baru napas.")]),
O("Gas semua soal tanpa jeda selagi bisa","paksa",{stamina:-4,fokus:-2,stres:4},"y23-gas-pr",[N("Kecepatan awalnya menyenangkan, lalu kesalahan kecil mulai bermunculan. Mikayla harus kembali ke beberapa soal dengan mata lelah. Selesai cepat yang harus diulang ternyata tidak cepat."),D("Mikayla","Ini tadi kenapa angkanya berubah?")]),
O("Berhenti karena satu soal sudah berhasil","abaikan",{fokus:-3,stres:3,tidur:-1},"y23-berhenti-cepat",[N("Rasa lega itu menggoda, tetapi sisa PR tetap menatap dari meja. Mikayla tahu istirahat dan menghilang adalah dua hal berbeda. Ia harus memilih jeda yang punya waktu kembali."),D("Mikayla","Lima menit. Habis itu lanjut.")])
])]),
S("ruang-keluarga",[["chevyta","kiri","senang"],["mikayla-smp","tengah","netral"]],[
N("Pada jeda berikutnya, Mikayla keluar kamar membawa gelas kosong. Chevyta sedang menonton berita dengan suara kecil dan mengupas buah. Hujan di luar sudah menjadi gerimis. Rumah terasa hangat dengan cara yang tidak bisa dibuat oleh jadwal rapi mana pun."),
D("Chevyta","Soal ketiganya hidup?"),
D("Mikayla","Hidup. Aku salah baca angka."),
D("Chevyta","Angkanya tidak dendam, kan?"),
D("Mikayla","Enggak. Aku saja yang drama."),
N("Mereka tertawa, lalu Chevyta bertanya apakah Mikayla sering merasa harus memilih antara sekolah dan tari. Pertanyaan itu tidak datang sebagai sidang. Hanya ibu yang melihat anaknya bertambah besar dan bebannya bertambah bentuk. Mikayla memikirkan jawabannya sambil makan potongan apel."),
N("Ia berkata kadang keduanya berebut sore yang sama, tetapi ia tidak ingin membenci salah satu. Sekolah membuatnya punya teman dan pengetahuan di luar cermin sanggar. Tari membuatnya tahu tubuh dan tanggung jawab. Yang ia butuhkan bukan pemenang, melainkan jadwal yang tidak menganggap tidur sebagai sisa."),
N("Chevyta mengangguk. Ia mengingatkan bahwa bila beban terasa terlalu banyak, Mikayla harus bicara sebelum tubuh atau nilainya yang berteriak. Bukan ancaman, hanya perjanjian keluarga yang sudah mereka pelajari dengan harga yang tidak murah sejak cedera kelas lima."),
D("Mikayla","Aku akan bilang. Tapi kadang aku sendiri telat sadar."),
D("Chevyta","Makanya kita cek sama-sama."),
CH("Chevyta membuka percakapan tentang beban. Apa yang Mikayla sepakati?",[
O("Cek jadwal bersama tiap minggu dan bicara lebih awal bila penuh","sehat",{ibu:5,mental:4,stres:-3},"y23-cek-jadwal-ibu",[N("Mereka tidak membuat rapat resmi. Hanya kebiasaan melihat minggu depan sambil menyiapkan bekal atau melipat pakaian. Perhatian yang rutin terasa lebih ringan daripada penyelamatan sesudah semuanya menumpuk."),D("Chevyta","Minggu malam, sambil teh.")]),
O("Bilang ia bisa mengatur semuanya sendiri","konflik",{ibu:-3,stres:4,mental:-2},"y23-atur-sendiri",[N("Chevyta tidak berdebat, tetapi wajahnya menunjukkan ia pernah mendengar kalimat itu dari Mikayla yang lebih kecil. Mikayla sendiri tidak sepenuhnya percaya. Mandiri yang menolak semua mata lain mudah melewatkan tanda lelah."),D("Chevyta","Ibu tetap akan tanya ya.")]),
O("Alihkan pembicaraan ke hujan dan buah","abaikan",{ibu:-1,mental:-2,stres:2},"y23-alihkan",[N("Malam itu tetap hangat, tetapi pertanyaan penting menggantung di antara mereka. Mikayla tahu ia tidak harus menjawab semuanya sekarang, namun juga tidak bisa berharap Ibu membaca pikirannya selamanya."),D("Chevyta","Besok kita lanjutkan.")])
])]),
S("kamar",[["mikayla-smp","tengah","netral"],["rani","kanan","senang"]],[
N("Pesan kelompok belajar masuk ketika Mikayla tinggal memeriksa paragraf. Salsa mengirim foto catatannya yang penuh coretan, Rani bertanya apakah soal terakhir memang jawabannya terasa aneh. Mereka tidak saling mengirim jawaban jadi. Guru sudah jelas, dan Rani menjaga aturan itu seperti penjaga gerbang yang ramah."),
D("Salsa","Aku cuma mau tahu aku tidak sendirian bingung."),
D("Rani","Tidak sendirian. Tapi kerjakan bagianmu."),
D("Mikayla","Aku tadi salah baca angka. Cek lagi soalnya, Sal."),
N("Beberapa menit kemudian Salsa membalas dengan huruf besar bahwa ia juga salah baca. Mikayla tertawa sampai bahunya turun. Kebingungan yang dibagikan dengan jujur berubah menjadi petunjuk, bukan aib. Ia teringat Sekar dan Bila; ternyata pelajaran sanggar dan sekolah sering saling meminjamkan alat."),
N("Rani mengusulkan mereka berhenti membahas PR pada jam tertentu agar tidak begadang. Salsa protes sebentar, lalu setuju karena matanya sudah berat. Mikayla menatap jam dan sadar ia juga harus menepati batas yang ia buat untuk kelompok tari."),
J("narasi","Jadwal latihan yang digeser dengan jelas membuat malam itu tidak dipenuhi pesan sanggar. Mikayla bisa menjadi pelajar dan teman tanpa merasa mencuri waktu dari kelompoknya.","y23-jadwal-berubah"),
T("narasi","Beberapa pesan sanggar masih masuk karena kabar sore tadi kurang ringkas. Mikayla menjawab sekali dengan jelas, lalu meletakkan ponselnya.","y23-jadwal-berubah"),
N("Ia membaca paragrafnya keras-keras dengan suara kecil. Ada kalimat yang terlalu panjang dan satu kata yang diulang. Ia memperbaikinya tanpa menghapus seluruh halaman. Cukup baik yang diperiksa terasa lebih jujur daripada sempurna yang dikejar sampai larut."),
CH("Teman-teman selesai belajar dan jam mulai larut. Apa yang Mikayla lakukan?",[
O("Periksa tas, siapkan seragam, lalu tidur pada waktunya","sehat",{tidur:5,fokus:3,mental:3},"y23-tidur-cukup",[N("Buku masuk ke tas, sepatu basah tetap di teras, dan sepatu cadangan disiapkan. Mikayla mematikan lampu dengan rasa selesai yang tenang. PR tidak sempurna, tetapi dikerjakan oleh dirinya yang masih manusia."),D("Mikayla","Besok kita lihat.")]),
O("Ulangi semua soal sekali lagi agar tidak ada celah","paksa",{tidur:-5,stres:5,fokus:-2},"y23-periksa-tanpa-akhir",[N("Pemeriksaan kedua berubah menjadi keraguan pada hal yang sudah benar. Mata Mikayla perih dan angka-angka mulai tampak sama. Ia akhirnya berhenti, tetapi malam sudah mengambil sebagian tenaga besok."),D("Chevyta","Mikayla, lampu.")]),
O("Main ponsel sampai lupa waktu karena PR selesai","abaikan",{tidur:-4,mood:1,stamina:-3},"y23-larut-ponsel",[N("Video pendek dan pesan-pesan lucu membuat jam melompat. Mikayla senang sebentar, lalu kaget melihat waktu. Istirahat yang tidak dijaga bisa mencuri tidur yang sebenarnya ia butuhkan."),D("Mikayla","Kok sudah jam segini?")])
])]),
S("teras",[["chevyta","kiri","netral"],["mikayla-smp","tengah","senang"]],[
N("Pagi berikutnya, teras masih lembap dan sepatu Mikayla belum sepenuhnya kering. Chevyta sudah menyiapkan sepatu cadangan dan bekal hangat. Langit tidak cerah sepenuhnya, tetapi ada cahaya pucat di antara awan. Kota tampak seperti baru bangun dan belum memutuskan akan hujan lagi atau tidak."),
D("Chevyta","Payung masuk tas?"),
D("Mikayla","Masuk. Buku di plastik. Botol penuh."),
D("Chevyta","Kepala?"),
D("Mikayla","Dibawa. Semoga tidak tertinggal di halte."),
N("Mereka sarapan tanpa buru-buru yang berlebihan. Mikayla menceritakan Salsa yang juga salah baca angka. Chevyta tersenyum dan berkata bahwa guru mungkin akan menemukan banyak hujan dalam paragraf kelas hari itu. Mikayla membayangkan tiga puluh genangan dengan gaya berbeda-beda dan tertawa."),
J("narasi","Tidur cukup membuat pagi itu terasa mungkin. PR di tas tidak berubah menjadi monster hanya karena hari berganti.","y23-tidur-cukup"),
T("narasi","Mata Mikayla masih berat, dan ia tahu malam sebelumnya mengambil harga. Ia tidak menghukum diri, hanya mencatat bahwa batas tidur memang perlu dijaga.","y23-tidur-cukup"),
N("Di depan rumah, genangan semalam sudah mengecil. Daun-daun basah menempel di tepi jalan dan udara berbau bersih. Mikayla melompati sisa air dengan langkah kecil yang rapi, lalu menoleh untuk melambai kepada ibunya. Gerakan itu bukan tarian, tetapi tubuhnya tetap senang bisa seimbang."),
N("Ia memikirkan latihan yang digeser. Sore nanti kelompoknya akan bertemu lagi dengan jadwal baru. Tidak ada yang hilang hanya karena hujan memaksa mereka pelan sehari. Kadang kemajuan adalah tidak memaksa hari yang basah menjadi hari yang kering."),
CH("Sebelum berangkat, Chevyta menanyakan rencana sore. Apa jawaban Mikayla?",[
O("Sekolah, makan, latihan sesuai jadwal baru, lalu pulang tidak larut","sehat",{ibu:3,fokus:3,stres:-2},"y23-rencana-wajar",[N("Rencana itu tidak terdengar hebat, tetapi bisa dijalani. Chevyta mengangguk dan menyerahkan bekal. Mikayla berangkat dengan hari yang punya bentuk, bukan tumpukan tuntutan."),D("Chevyta","Kabari kalau hujan lagi.")]),
O("Mengganti latihan yang hilang dengan sesi lebih panjang","paksa",{stamina:-4,stres:4,kelompok:-1},"y23-ganti-latihan",[N("Chevyta mengangkat alis sampai Mikayla mendengar sendiri rencananya. Hujan bukan utang yang harus dibayar tubuh. Ia mengoreksi jadwal sebelum kelompoknya ikut menanggung kecemasannya."),D("Mikayla","Oke, latihan biasa saja.")]),
O("Belum tahu, nanti lihat saja","abaikan",{fokus:-2,stres:2,ibu:-1},"y23-tanpa-rencana",[N("Jawaban itu membuat pagi sedikit kabur. Mikayla akhirnya memeriksa jadwal di ponsel dan menyebut rencana dasarnya. Fleksibel tetap butuh pegangan agar tidak berubah menjadi hanyut."),D("Chevyta","Lihat saja juga perlu kabar.")])
])]),
S("sekolah-smp",[["guru","kiri","senang"],["mikayla-smp","tengah","senang"],["salsa","kanan","senang"]],[
N("Di sekolah, PR dikumpulkan tanpa upacara besar. Guru membaca beberapa paragraf pengamatan tanpa menyebut nama. Ada genangan, atap kantin, payung yang terbalik, dan antrean yang melambat. Ketika kalimat tentang orang berbagi payung dibacakan, Salsa menyenggol lengan Mikayla pelan."),
D("Salsa","Itu kamu."),
D("Mikayla","Jangan keras-keras."),
D("Guru","Pengamatan yang baik sering datang dari hal kecil yang benar-benar dilihat."),
N("Soal hitungan Mikayla tidak semuanya benar. Satu jawaban perlu diperbaiki, dan catatan guru menunjukkan letak kekeliruannya. Dulu satu tanda merah bisa mengikuti Mikayla sepanjang hari. Hari itu ia membaca catatan itu, memahami kesalahannya, dan menutup buku tanpa merasa seluruh dirinya dinilai."),
N("Rani bertanya apakah ia kecewa. Mikayla berpikir sebentar. Sedikit, katanya. Tetapi kecewa kecil tidak harus menjadi cuaca seluruh hari. Ia sudah belajar dari hujan kemarin bahwa basah di kaus kaki tidak berarti rumah ikut banjir."),
N("Sore nanti ada latihan, dan Mikayla ingin datang dengan kepala yang tidak membawa soal ketiga ke cermin sanggar. Ia menulis perbaikan PR di catatan belajar, lalu makan bekalnya bersama teman. Sekolah selesai pada tempatnya, tari menunggu pada waktunya."),
J("narasi","Perjanjian mengecek jadwal bersama Ibu membuat minggu depan terasa tidak terlalu misterius. Mikayla belum tahu semua tugasnya, tetapi ia tahu ia tidak harus memegangnya sendirian.","y23-cek-jadwal-ibu"),
T("narasi","Mikayla masih perlu bicara lebih jelas dengan Ibu tentang beban mingguan. Hari itu ia setidaknya tahu percakapan itu tidak bisa terus ditunda.","y23-cek-jadwal-ibu"),
D("Rani","Ketua, pelajar, pengamat hujan. Banyak juga jabatanmu."),
D("Mikayla","Yang penting pulang tetap Mikayla."),
CH("PR selesai dengan satu perbaikan. Bagaimana Mikayla menutup pelajaran hari itu?",[
O("Catat kesalahannya, syukuri yang dipelajari, dan lanjut ke sore dengan tenang","sehat",{mental:5,fokus:3,mood:4},"y23-hujan-selesai",[N("Mikayla tidak membuat satu soal menjadi vonis. Ia membawa pulang pengetahuan yang lebih berguna: baca pelan, minta jeda, kabari orang, dan jangan melawan hujan dengan tubuh sendiri."),D("Salsa","Besok kalau hujan, kita sudah ahli.")]),
O("Fokus hanya pada jawaban yang salah","paksa",{stres:4,mental:-3,mood:-2},"y23-satu-merah",[N("Tanda merah itu membesar di kepala Mikayla sampai pujian paragrafnya hampir tidak terdengar. Rani mengingatkannya pelan bahwa belajar memang berisi perbaikan, bukan hanya bukti sudah bisa."),D("Rani","Kay, yang benar juga banyak.")]),
O("Anggap PR tidak penting karena tari lebih besar","abaikan",{fokus:-3,mental:-2,ibu:-1},"y23-sekolah-dikecilkan",[N("Kalimat itu tidak terasa benar bahkan saat diucapkan. Mikayla menyukai tari, tetapi ia juga ingin memahami pelajarannya. Mengecilkan satu bagian hidup tidak membuat bagian lain lebih kuat."),D("Mikayla","Enggak. Dua-duanya penting.")])
])])
]},

{id:"y24",insertAfterKey:"x16",fase:"SMP",title:"Benang Merah di Pasar Pagi",subtitle:"Hari libur lain, selendang yang diperbaiki, dan ibu yang tidak diburu waktu",scenes:[
S("teras",[["chevyta","kiri","senang"],["mikayla-smp","tengah","netral"]],[
N("Hari libur berikutnya datang tanpa rencana besar. Mikayla duduk di teras dengan rambut masih diikat asal dan segelas air hangat, menatap jalan yang belum ramai. Di pangkuannya ada selendang cadangan Kelompok 3 yang jahitannya longgar, dibungkus rapi oleh Sekar lengkap dengan catatan kecil: perlu diperbaiki, bukan dibuang."),
D("Chevyta","Itu pasien hari ini?"),
D("Mikayla","Iya. Sekar bilang jangan sampai hilang. Aku dipercaya bawa pulang."),
D("Chevyta","Berat juga kepercayaan bentuk kain."),
N("Chevyta memeriksa jahitan itu dengan hati-hati. Benang di rumah warnanya tidak sama, dan jarum yang tepat entah terselip di kotak mana. Ia mengusulkan ke pasar: beli benang, sayur, dan bahan makan siang. Bukan ekspedisi besar, hanya pagi ibu dan anak yang tidak dikejar bel sekolah atau hitungan latihan."),
N("Mikayla hampir membuka ponsel untuk melihat apakah ada pesan sanggar. Ia menahan diri. Hari libur sebelumnya mengajarkannya bahwa waktu kosong tidak selalu harus diisi agar terasa berguna. Namun kebiasaan lama masih duduk di sampingnya seperti tas yang belum diturunkan."),
N("Mereka membuat daftar pendek di kertas bekas. Benang merah, jarum, bawang, wortel, ayam, buah, dan kantong belanja. Chevyta menambahkan sarapan di luar bila mereka mau. Mikayla menambahkan pulang sebelum panas, lalu menggarisbawahinya dua kali seperti ketua yang sedang belajar merawat tenaga."),
D("Mikayla","Kita tidak usah mampir semua tempat ya, Bu."),
D("Chevyta","Ibu setuju. Pasar itu tempat belanja, bukan ujian ketahanan."),
CH("Pagi libur dan daftar pasar sudah siap. Bagaimana Mikayla memulainya?",[
O("Sarapan ringan, bawa daftar dan botol minum, lalu berangkat santai","sehat",{ibu:4,kenyang:3,hidrasi:3,stres:-2},"y24-pagi-santai",[N("Roti dan buah membuat perut Mikayla tidak ikut terburu-buru. Ia memasukkan selendang ke tas kain dan mengunci pintu bersama ibunya. Hari itu dimulai seperti langkah pertama yang tahu temponya."),D("Chevyta","Nah, begini kan enak.")]),
O("Berangkat sekarang juga agar cepat selesai dan bisa latihan sendiri","paksa",{stres:4,kenyang:-2,ibu:-1},"y24-buru-libur",[N("Mikayla sudah berdiri sebelum ibunya selesai memakai sandal. Chevyta menatapnya sampai ia sadar sedang memburu hari libur seperti jadwal yang terlambat. Mereka tetap sarapan, walau Mikayla harus belajar duduk lagi."),D("Chevyta","Pasarnya tidak pindah, Kay.")]),
O("Tunda sampai siang karena malas bergerak","abaikan",{mood:-1,stamina:-2,fokus:-2},"y24-tunda-pasar",[N("Matahari naik dan daftar belanja mulai terasa lebih berat. Mikayla tahu istirahat memang perlu, tetapi menunda tanpa keputusan hanya memindahkan panas ke perjalanan mereka."),D("Mikayla","Oke, berangkat sekarang tapi pelan.")])
])]),
S("halte",[["chevyta","kiri","netral"],["mikayla-smp","tengah","senang"]],[
N("Di halte, udara masih menyisakan sejuk pagi. Seorang penjual bunga menata dagangannya, anak-anak bersepeda pelan, dan kendaraan lewat tanpa tergesa seperti hari kerja. Mikayla berdiri di samping Chevyta dan menyadari mereka sering memilih tempat teduh yang sama tanpa perlu berunding."),
D("Mikayla","Bu, dulu waktu aku kecil kita sering ke pasar juga?"),
D("Chevyta","Sering. Kamu selalu mau pegang daftar, lalu daftarnya kamu lipat jadi kecil sekali."),
D("Mikayla","Sekarang aku ketua daftar."),
D("Chevyta","Ibu lihat. Daftarnya masih dilipat."),
N("Mikayla membuka kertas yang memang sudah terlipat empat dan tertawa. Ada hal-hal tentang dirinya yang tidak berubah hanya karena ia masuk SMP dan memimpin kelompok. Ia masih suka memegang rencana, masih perlu diingatkan makan, dan masih merasa lebih tenang bila ibunya ada di dekatnya."),
N("Chevyta tidak menjadikan kenangan itu ceramah tentang waktu yang cepat berlalu. Ia hanya bercerita seperlunya, lalu menanyakan apakah Mikayla ingin sarapan bubur atau nasi uduk nanti. Masa kecil dan masa sekarang duduk berdampingan tanpa perlu dipertandingkan."),
N("Ketika kendaraan datang, Mikayla membiarkan ibunya naik lebih dulu lalu duduk di dekat jendela. Kota bergerak pelan di luar. Ia tidak menghitung berapa menit perjalanan atau menyusun formasi di kepala. Ia melihat pohon, toko yang baru buka, dan bayangan mereka berdua di kaca."),
D("Chevyta","Kamu diam. Kepikiran sanggar?"),
D("Mikayla","Enggak. Lagi lihat jalan saja."),
CH("Mikayla menyadari ia bisa diam tanpa cemas. Apa yang ia lakukan dengan perjalanan itu?",[
O("Nikmati jalan dan obrolan ringan dengan Ibu","sehat",{ibu:4,mood:4,mental:3},"y24-jalan-berdua",[N("Mereka membicarakan bunga di halte, menu makan siang, dan jarum yang sering hilang di rumah. Tidak ada topik penting, dan justru itu yang membuat perjalanan terasa milik mereka berdua."),D("Chevyta","Jarum di rumah memang punya kehidupan sendiri.")]),
O("Buka catatan sanggar agar waktu tidak terbuang","paksa",{stres:3,ibu:-2,fokus:-1},"y24-catatan-di-jalan",[N("Daftar latihan muncul di layar dan pagi libur menyempit. Chevyta tidak melarang, hanya menatap jendela. Mikayla akhirnya menutup ponsel karena sadar waktu bersama juga bukan waktu terbuang."),D("Mikayla","Nanti saja di rumah.")]),
O("Tidur sebentar dan biarkan Ibu mengurus arah","abaikan",{stamina:2,ibu:-1,fokus:-1},"y24-tidur-jalan",[N("Kepala Mikayla bersandar dan ia terlelap beberapa menit. Chevyta menjaganya, tetapi ketika bangun Mikayla sedikit menyesal melewatkan obrolan pagi yang jarang mereka punya."),D("Chevyta","Sudah dekat, Ketua.")])
])]),
S("pasar",[["penjual-pasar","kiri","senang"],["chevyta","tengah","netral"],["mikayla-smp","kanan","tekad"]],[
N("Pasar sudah hidup ketika mereka tiba. Warna sayur bertumpuk di satu sisi, bau rempah dan gorengan datang dari sisi lain, dan suara orang menawar bercampur dengan bunyi timbangan. Mikayla memegang tas kain erat-erat. Selendang di dalamnya bukan barang mahal, tetapi kepercayaan Sekar membuatnya terasa penting."),
N("Kios jahit berada di lorong yang lebih teduh. Benang-benang tersusun seperti barisan penari kecil dalam banyak warna. Merah ternyata tidak hanya satu. Ada merah terang, merah tua, merah yang hampir oranye, dan merah yang menurut Mikayla hanya berani sedikit."),
D("Penjual Pasar","Bawa kainnya? Cocokkan di cahaya sini, jangan di bawah lampu saja."),
D("Mikayla","Ini, Bu. Jahitannya longgar di ujung."),
D("Penjual Pasar","Bisa diperbaiki. Jangan ditarik keras-keras ya."),
N("Chevyta membiarkan Mikayla menjelaskan sendiri. Ia hanya membantu membentangkan ujung selendang agar warnanya terlihat. Mikayla merasa diperlakukan seperti orang yang mampu, bukan anak yang semua kalimatnya harus diambil alih. Kepercayaan kecil di pasar itu terasa hangat."),
N("Penjual menunjukkan dua benang yang dekat warnanya dan jarum yang tidak terlalu besar. Ia juga mengingatkan agar jahitan lama yang longgar diamankan dulu, bukan langsung ditimpa. Mikayla mencatat dalam kepala: perbaiki dari tempat yang lepas, jangan pura-pura tidak ada."),
D("Chevyta","Kamu pilih yang mana?"),
D("Mikayla","Yang merah tua. Lebih dekat kalau kena cahaya."),
CH("Benang yang tepat harus dipilih dengan sabar. Apa cara Mikayla?",[
O("Cocokkan di cahaya, tanya cara aman, dan beli seperlunya","sehat",{fokus:4,ibu:3,kelompok:3},"y24-benang-tepat",[N("Penjual membungkus benang dan jarum dengan kertas kecil. Mikayla mengucapkan terima kasih dan menyimpan bungkusan itu di saku tas yang berbeda. Barang kecil yang penting pantas punya tempat yang jelas."),D("Penjual Pasar","Pelan-pelan jahitnya. Kainnya masih bagus.")]),
O("Ambil merah pertama agar cepat lanjut","abaikan",{fokus:-2,stres:2,kelompok:-1},"y24-benang-cepat",[N("Di cahaya lorong, warna itu ternyata terlalu terang. Mikayla harus kembali dan menukar dengan malu kecil. Penjualnya ramah, tetapi pelajaran tentang buru-buru kembali datang dalam bentuk benang."),D("Chevyta","Untung belum jauh.")]),
O("Beli banyak warna dan alat agar semua kemungkinan aman","paksa",{stres:3,fokus:-2,ibu:-1},"y24-semua-benang",[N("Tas Mikayla mulai penuh oleh kemungkinan yang belum tentu dipakai. Chevyta mengingatkannya pada daftar belanja. Persiapan yang baik tidak sama dengan membawa seluruh kios pulang."),D("Chevyta","Kita perbaiki satu selendang, bukan buka toko.")])
])]),
S("pasar",[["chevyta","kiri","netral"],["mikayla-smp","tengah","senang"],["penjual-pasar","kanan","senang"]],[
N("Daftar berikutnya membawa mereka ke sayur dan ayam. Chevyta memilih wortel dengan cepat, Mikayla bertugas memegang daftar dan kantong. Ia belajar bahwa belanja bersama bukan berarti satu orang tahu semuanya. Ibunya tahu bahan, Mikayla tahu apa yang sudah dicentang, dan penjual tahu mana yang baru datang pagi itu."),
D("Chevyta","Wortelnya jangan yang terlalu besar. Nanti lama empuknya."),
D("Mikayla","Yang ini?"),
D("Chevyta","Itu bagus. Kamu mulai bisa."),
N("Pujian sederhana itu membuat Mikayla berdiri lebih tegak di tengah pasar. Ia tidak sedang dinilai, hanya diajak masuk ke pengetahuan sehari-hari ibunya. Ada banyak hal yang Chevyta bisa lakukan tanpa panggung: memilih bahan, mengingat harga wajar, dan tahu kapan cukup."),
MG("pasar-belanja","Daftar di Tangan Mikayla",1),
N("Di kios buah, Mikayla tergoda membeli semua yang terlihat segar. Chevyta mengingatkan kulkas di rumah dan rencana makan mereka. Mereka memilih jeruk dan pisang secukupnya. Makanan yang baik tidak perlu menjadi tumpukan untuk membuktikan hari libur berhasil."),
N("Mikayla melihat jajanan pasar dan berhenti. Ada kue lapis, lemper, dan gorengan yang masih hangat. Ia menatap ibunya dengan wajah yang tidak perlu diterjemahkan. Chevyta tertawa dan berkata pilih untuk di rumah, bukan untuk seluruh sanggar."),
D("Mikayla","Kalau Sekar tahu aku beli kue lapis, dia pasti mau."),
D("Chevyta","Besok bisa bawa sedikit. Hari ini untuk kita dulu."),
CH("Belanja hampir selesai dan jajanan terlihat menggoda. Apa pilihan Mikayla?",[
O("Pilih secukupnya untuk rumah dan sedikit untuk dibagikan besok","sehat",{mood:4,kenyang:2,kelompok:2,ibu:3},"y24-jajan-cukup",[N("Bungkusan kue masuk ke tas dengan hati-hati agar tidak tertindih sayur. Mikayla senang membayangkan wajah Tia besok, tetapi juga senang karena hari ini tidak harus selalu tentang kelompoknya."),D("Chevyta","Yang ini jangan sampai jadi alas wortel.")]),
O("Beli banyak agar semua orang kebagian besar","paksa",{stres:3,stamina:-2,ibu:-1},"y24-jajan-banyak",[N("Tas mereka makin berat dan kue-kue itu harus dijaga seperti barang pecah belah. Niat berbagi Mikayla baik, tetapi tubuh yang membawa pulang tetap tubuh ibu dan anak itu."),D("Chevyta","Berbagi juga pakai ukuran, Kay.")]),
O("Lewati saja karena merasa harus hemat tenaga dan uang","abaikan",{mood:-2,kenyang:-1,mental:-1},"y24-tanpa-jajan",[N("Mikayla berjalan melewati kios itu dengan terlalu tegas. Chevyta berhenti dan bertanya apakah ia benar-benar tidak mau. Kadang menahan diri bukan kebijaksanaan, hanya kebiasaan menganggap senang harus ditunda."),D("Chevyta","Kalau mau, bilang mau.")])
])]),
S("warung",[["penjual","kiri","senang"],["chevyta","tengah","senang"],["mikayla-smp","kanan","senang"]],[
N("Sebelum pulang, mereka duduk di warung kecil di tepi pasar. Bangku plastiknya rendah, tehnya hangat, dan kipas di sudut bergerak pelan. Tas belanja ditaruh di antara kaki agar tidak menghalangi orang. Mikayla membuka satu kue lapis dan membaginya dengan ibunya, walau rencana awalnya untuk di rumah."),
D("Chevyta","Katanya untuk rumah."),
D("Mikayla","Ini pemeriksaan kualitas."),
D("Chevyta","Ketua memang punya alasan."),
N("Mereka makan sambil melihat pasar bergerak. Seorang anak membantu ibunya menata kantong, penjual sayur beristirahat sebentar, dan orang-orang pulang dengan bawaan masing-masing. Mikayla memikirkan betapa banyak kerja yang tidak terlihat dari panggung mana pun."),
N("Chevyta bercerita tentang hari-harinya sendiri, bukan hanya bertanya tentang sekolah dan sanggar. Mikayla mendengarkan dengan perhatian yang baru. Ibunya bukan hanya orang yang menyiapkan bekal dan menunggu latihan. Ia punya lelah, selera, dan cerita yang pantas didengar anaknya."),
D("Mikayla","Ibu kalau libur maunya apa?"),
D("Chevyta","Jalan pelan, makan enak, tidak diburu. Hari ini sudah dekat."),
N("Jawaban itu sederhana dan membuat Mikayla ingin menjaga sisa hari tetap pelan. Ia tidak perlu membuat kejutan besar untuk menyayangi ibunya. Kadang sayang adalah tidak mengubah pagi yang baik menjadi proyek baru."),
J("narasi","Benang merah tua di saku tas terasa seperti janji kecil yang bisa ditepati sore nanti, bukan beban yang harus diselesaikan detik itu juga.","y24-benang-tepat"),
T("narasi","Urusan benang tadi sedikit berputar, tetapi kini bungkusannya aman. Mikayla belajar lagi bahwa pelan di awal sering menghemat langkah.","y24-benang-tepat"),
CH("Chevyta menikmati pagi yang tidak diburu. Bagaimana Mikayla menanggapinya?",[
O("Dengarkan cerita Ibu dan biarkan warung itu jadi jeda sungguhan","sehat",{ibu:5,mood:4,mental:3},"y24-dengar-ibu",[N("Teh mereka habis pelan-pelan. Mikayla menanyakan hal-hal kecil yang selama ini tidak ia tanyakan karena selalu ada jadwal berikutnya. Ia pulang mengenal ibunya sedikit lebih utuh."),D("Chevyta","Kamu hari ini banyak tanya.")]),
O("Ceritakan semua rencana sanggar agar Ibu tahu perkembangannya","abaikan",{ibu:-1,stres:2,fokus:-1},"y24-sanggar-di-warung",[N("Chevyta mendengarkan dengan sayang, tetapi pagi mereka kembali berputar di sekitar Mikayla. Ia menyadari itu ketika teh ibunya sudah dingin dan ceritanya sendiri belum selesai."),D("Mikayla","Maaf, Bu. Tadi Ibu mau cerita apa?")]),
O("Ajak cepat pulang supaya jahitan segera beres","paksa",{ibu:-2,stres:3,mood:-2},"y24-buru-jahit",[N("Chevyta mengangguk, tetapi senyumnya mengecil. Mikayla melihatnya dan duduk lagi. Selendang itu sudah menunggu beberapa hari; ia bisa menunggu sampai teh habis."),D("Mikayla","Enggak buru-buru deh.")])
])]),
S("dapur",[["chevyta","kiri","tekad"],["mikayla-smp","tengah","senang"]],[
N("Di rumah, dapur menerima hasil pasar dengan keramaian kecil. Sayur dicuci, ayam disiapkan, buah masuk wadah, dan kue dijauhkan dari area basah. Mikayla memakai celemek yang talinya terlalu panjang lalu mengikatnya dua kali. Chevyta menatapnya dan berkata ketua dapur sudah siap."),
D("Mikayla","Aku bagian wortel dan bawang."),
D("Chevyta","Pelan. Pisau bukan selendang."),
D("Mikayla","Iya, Bu. Aku tidak akan menarikan wortelnya."),
N("Mereka memasak sup ayam dan sayur dengan pembagian tugas yang jelas. Mikayla memotong tidak secepat ibunya, tetapi potongannya makin rapi. Chevyta tidak mengambil alih setiap kali bentuk wortel tidak sama. Makanan rumah tidak harus seragam untuk menjadi enak."),
N("Bau bawang dan kaldu memenuhi dapur. Mikayla mencicipi kuah ketika diminta, lalu berpikir sebelum menjawab kurang garam sedikit. Ia senang dipercaya pada hal kecil yang nyata. Di sanggar ia belajar memimpin; di dapur ia belajar menjadi rekan."),
N("Sambil menunggu sup matang, mereka membereskan tas belanja dan mencuci botol minum. Mikayla tidak membuka ponsel. Bunyi panci, air, dan sendok cukup menjadi musik siang itu. Tubuhnya lelah sedikit dari pasar, tetapi lelah yang wajar dan akan dibayar makan hangat."),
D("Chevyta","Kalau sudah besar, kamu harus bisa masak untuk dirimu sendiri."),
D("Mikayla","Sup ini masuk daftar. Tapi versi aku wortelnya artistik."),
CH("Sup hampir matang dan Mikayla ingin membantu lebih banyak. Apa yang sehat dilakukan?",[
O("Selesaikan tugasnya, cicipi bersama, lalu duduk makan tanpa ponsel","sehat",{ibu:4,kenyang:5,mood:4},"y24-masak-berdua",[N("Mereka makan nasi dan sup hangat dengan jeruk sesudahnya. Mikayla bangga pada wortel artistiknya. Chevyta berkata rasanya tetap wortel, dan mereka tertawa seperti orang yang tidak perlu membuktikan apa-apa."),D("Chevyta","Enak. Ketua dapur lulus siang ini.")]),
O("Ambil semua pekerjaan agar Ibu beristirahat total","paksa",{stamina:-4,ibu:-1,stres:3},"y24-dapur-sendiri",[N("Chevyta menghentikannya sebelum ia memegang panci panas dan pisau sekaligus. Menyayangi ibu tidak berarti mengusirnya dari dapurnya sendiri. Mereka kembali berbagi tugas dengan lebih masuk akal."),D("Chevyta","Ibu istirahat nanti. Sekarang kita masak.")]),
O("Tinggalkan dapur karena bagian sulit sudah lewat","abaikan",{ibu:-2,mood:-1,fokus:-1},"y24-tinggal-dapur",[N("Mikayla hampir pergi ke kamar, lalu melihat ibunya mencuci sendirian. Ia kembali mengambil lap. Kebersamaan tidak hanya bagian yang menyenangkan, tetapi juga membereskan sesudahnya."),D("Mikayla","Aku keringkan piringnya.")])
])]),
S("ruang-keluarga",[["chevyta","kiri","netral"],["mikayla-smp","tengah","tekad"]],[
N("Sore hari, selendang cadangan dibentangkan di meja ruang keluarga. Cahaya dari jendela cukup terang, benang merah tua sudah dibuka, dan jarum ditaruh di bantalan kecil agar tidak menghilang. Mikayla menatap jahitan yang longgar seperti menatap gerakan baru: terlihat sederhana sampai tangan harus melakukannya."),
D("Chevyta","Masukkan benangnya pelan. Kalau gagal, jangan marah pada jarumnya."),
D("Mikayla","Jarumnya kecil banget, Bu."),
D("Chevyta","Matamu juga masih muda. Ayo."),
N("Percobaan pertama gagal, kedua hampir, ketiga berhasil dengan sorak kecil yang membuat Chevyta tertawa. Mikayla mengamankan ujung jahitan lama seperti pesan penjual pasar. Tangannya yang biasa membuka selendang di udara kini belajar gerakan yang jauh lebih kecil dan sabar."),
MG("jahit","Jahitan yang Tidak Diburu",1),
N("Jahitannya tidak sempurna. Ada bagian yang sedikit lebih rapat dan ada yang miring bila dilihat sangat dekat. Tetapi kain itu kuat lagi dan warnanya menyatu. Mikayla ingin membongkar semuanya agar rapi seperti baru. Chevyta menahan tangannya dengan lembut."),
D("Chevyta","Diperbaiki tidak harus terlihat tidak pernah rusak."),
N("Kalimat itu tinggal lebih lama daripada pekerjaan jarumnya. Mikayla memikirkan cedera, PR yang salah baca, rapat yang berantakan, dan gugup anggotanya. Hidup mereka tidak kembali menjadi kain baru. Mereka hanya belajar menjahit bagian yang lepas dengan cara yang bisa dipakai lagi."),
CH("Jahitan Mikayla kuat tetapi tidak sempurna. Apa keputusannya?",[
O("Rapikan seperlunya, uji pelan, dan terima bekas perbaikannya","sehat",{mental:5,kelompok:3,fokus:3},"y24-jahitan-cukup",[N("Selendang itu dibentangkan dan ditarik sangat pelan. Jahitannya bertahan. Mikayla melipatnya dengan bangga yang tenang, bukan bangga yang membutuhkan kesempurnaan."),D("Mikayla","Sekar pasti lihat jahitannya. Tapi kuat.")]),
O("Bongkar dan ulangi sampai tidak terlihat","paksa",{stres:5,stamina:-3,mental:-2},"y24-jahit-sempurna",[N("Kain mulai lelah oleh jarum yang keluar masuk. Chevyta menghentikan Mikayla sebelum perbaikan berubah menjadi kerusakan baru. Beberapa hal memang harus ditinggalkan cukup baik."),D("Chevyta","Kainnya juga perlu istirahat.")]),
O("Minta Ibu menyelesaikan agar hasilnya bagus","abaikan",{mental:-2,ibu:-1,fokus:-1},"y24-ibu-menjahit",[N("Chevyta hanya menunjukkan satu jahitan, lalu mengembalikan jarumnya. Ia tahu kepercayaan Sekar diberikan kepada Mikayla, dan bantuan yang baik tidak mengambil seluruh pekerjaan."),D("Chevyta","Ibu temani. Tanganmu yang belajar.")])
])]),
S("taman",[["chevyta","kiri","senang"],["mikayla-smp","tengah","senang"]],[
N("Menjelang sore, mereka berjalan ke taman kecil dekat rumah untuk menghirup udara yang tidak berbau dapur. Anak-anak bermain bola, beberapa orang duduk dengan minuman, dan pohon-pohon memberi teduh yang bergerak pelan. Mikayla membawa botol minum, Chevyta membawa buah yang belum dimakan."),
D("Mikayla","Kita kayak turis di dekat rumah."),
D("Chevyta","Turis yang tahu jalan pulang."),
N("Mereka duduk di bangku dan menonton sore tanpa agenda. Mikayla hampir menceritakan jadwal besok, lalu memilih menanyakan bunga apa yang disukai ibunya. Chevyta menunjuk bunga kecil di dekat pagar, bukan yang paling besar. Mikayla menyimpan jawaban itu seperti catatan penting yang tidak masuk buku sanggar."),
J("narasi","Karena tadi ia benar-benar mendengarkan ibunya di warung, obrolan taman itu terasa lanjutan yang alami, bukan usaha mendadak untuk menjadi dekat.","y24-dengar-ibu"),
T("narasi","Mikayla berusaha lebih banyak bertanya sore itu. Ia tahu kedekatan tidak cukup hanya dengan berada di bangku yang sama.","y24-dengar-ibu"),
N("Seorang anak kecil meniru gerakan tangan Mikayla yang tanpa sadar bergerak mengikuti musik dari kejauhan. Mikayla tersenyum dan menunjukkan gerakan menyapa yang sederhana. Tidak ada latihan, tidak ada koreksi. Hanya permainan kecil yang selesai ketika anak itu dipanggil ibunya."),
N("Chevyta menatap anaknya dengan bangga yang tidak berisik. Mikayla yang dulu malu dilihat orang kini bisa berbagi gerakan tanpa menjadikan taman panggung. Pertumbuhan kadang terlihat pada hal yang tidak diumumkan."),
D("Chevyta","Kamu sabar sama anak kecil."),
D("Mikayla","Kelompok 3 melatih aku. Tia terutama."),
CH("Sore di taman hampir selesai. Apa yang Mikayla usulkan?",[
O("Pulang pelan sebelum gelap dan siapkan besok secukupnya","sehat",{ibu:3,mood:3,tidur:2},"y24-pulang-taman",[N("Mereka berjalan pulang ketika lampu mulai menyala. Tidak ada yang merasa hari libur kurang panjang hanya karena tidak diisi sampai habis. Sore yang cukup bisa ditutup dengan tenang."),D("Chevyta","Hari ini enak ya.")]),
O("Mampir banyak tempat agar libur terasa maksimal","paksa",{stamina:-4,stres:3,ibu:-1},"y24-libur-maksimal",[N("Daftar mampir mulai tumbuh dan wajah Chevyta menunjukkan lelah. Mikayla menguranginya sendiri. Maksimal ternyata bukan kata yang ramah untuk hari istirahat."),D("Mikayla","Pulang saja. Itu juga rencana bagus.")]),
O("Duduk terus sampai lupa makan malam","abaikan",{kenyang:-2,tidur:-2,mood:1},"y24-lupa-waktu",[N("Langit menggelap dan perut mereka mengingatkan lebih dulu daripada jam. Mereka pulang sedikit terburu-buru, walau tetap tertawa. Bebas waktu pun perlu memperhatikan tubuh."),D("Chevyta","Supnya menunggu kita.")])
])]),
S("kamar",[["mikayla-smp","tengah","netral"]],[
N("Di kamar, Mikayla menaruh selendang yang sudah diperbaiki di atas tas latihan. Benang merah tuanya hampir tidak terlihat dari jauh. Ia menulis catatan balasan untuk Sekar: sudah kuat, jahitan terlihat sedikit, jangan ditarik keras. Lalu ia menghapus kata maaf yang hampir ia tambahkan. Perbaikan yang jujur tidak perlu meminta maaf karena tidak sempurna."),
N("Ia menyiapkan seragam, buku, dan botol minum untuk besok. Kue untuk dibagikan disimpan di wadah yang tidak akan tertindih. Ponselnya menunjukkan beberapa pesan kelompok, tetapi tidak ada yang darurat. Mikayla membalas yang perlu dan membiarkan sisanya menunggu jam latihan."),
D("Mikayla","Besok kita ketemu. Malam ini rumah dulu."),
N("Jurnal kecilnya terbuka. Ia menulis tentang benang merah, sup dengan wortel artistik, dan ibunya yang suka jalan pelan. Bukan target, bukan nilai, bukan daftar kesalahan. Hanya bukti bahwa hidupnya punya hari-hari yang tidak harus menghasilkan panggung agar layak diingat."),
J("narasi","Jahitan yang cukup itu menjadi kalimat terakhir jurnalnya: diperbaiki tidak harus terlihat tidak pernah rusak.","y24-jahitan-cukup"),
T("narasi","Ia masih memikirkan jahitan yang tidak rapi, tetapi menulis juga bahwa kainnya kuat. Itu kemajuan kecil dari kebiasaan hanya melihat cacat.","y24-jahitan-cukup"),
N("Dari luar kamar terdengar Chevyta membereskan dapur. Mikayla keluar sebentar untuk membantu mengeringkan gelas dan mematikan lampu yang tidak dipakai. Tanggung jawab rumah yang kecil terasa berbeda bila dilakukan tanpa merasa sedang mencuri waktu dari hal besar."),
N("Ketika kembali ke kamar, ia menatap selendang itu sekali lagi. Besok Sekar akan memeriksanya dengan teliti, Bila akan mencentang daftar, dan Tia mungkin memberi nama pada jahitannya. Mikayla tersenyum. Kelompoknya menunggu, tetapi malam ini tidak memanggilnya dengan cemas."),
CH("Sebelum tidur, apa yang Mikayla pilih untuk menutup hari libur?",[
O("Matikan ponsel, baca sebentar, lalu tidur cukup","sehat",{tidur:5,mental:3,stres:-3},"y24-tidur-libur",[N("Lampu kamar mati pada waktu yang wajar. Di luar, rumah menjadi sunyi. Mikayla tidur dengan tubuh yang sudah berjalan, makan, belajar menjahit, dan tidak dipaksa membuktikan apa-apa lagi."),D("Chevyta","Selamat tidur, Kay.")]),
O("Latihan gerakan diam-diam agar besok lebih siap","paksa",{stamina:-4,tidur:-3,stres:3},"y24-latihan-larut",[N("Ruang kamar terlalu kecil dan tubuhnya sudah lelah. Mikayla berhenti sesudah beberapa gerakan. Siap untuk besok ternyata lebih membutuhkan tidur daripada pengulangan rahasia."),D("Mikayla","Oke. Kasur menang.")]),
O("Buka semua pesan dan susun ulang minggu depan","abaikan",{tidur:-3,stres:4,fokus:-2},"y24-rapat-malam",[N("Daftar minggu depan mulai bercabang di kepala. Mikayla menutup ponsel sebelum hari libur berubah menjadi rapat tanpa orang. Besok masih punya pagi untuk berpikir."),D("Mikayla","Cukup. Besok lagi.")])
])]),
S("sanggar-sore",[["sekar","kiri","senang"],["mikayla-smp","tengah","senang"],["tia","kanan","senang"]],[
N("Besoknya di sanggar, Sekar menerima selendang cadangan itu dengan dua tangan. Ia memeriksa jahitan Mikayla sangat dekat, membentangkannya ke cahaya, lalu menariknya pelan seperti yang tertulis di catatan. Bila menunggu dengan pulpen siap. Tia menunggu dengan wajah penonton yang mengharapkan pengumuman besar."),
D("Sekar","Kuat. Warnanya cocok."),
D("Mikayla","Jahitannya kelihatan sedikit."),
D("Sekar","Tidak apa-apa. Jadi tahu pernah diperbaiki."),
N("Mikayla tertawa karena Sekar mengucapkan pelajaran ibunya dengan bahasa sendiri. Bila mencentang daftar barang dan menulis tanggal perbaikan. Tia menamai jahitan itu garis keberanian, lalu segera meminta kue yang ia dengar dari cerita pasar."),
J("narasi","Kue yang Mikayla simpan cukup untuk dibagikan tanpa membuat tasnya menjadi toko. Mereka makan sebentar sebelum latihan, dengan remah yang segera dibersihkan oleh piket hari itu.","y24-jajan-cukup"),
T("narasi","Tidak ada kue besar untuk kelompok, tetapi cerita pasar tetap membuat mereka tertawa. Mikayla berjanji lain kali berbagi dengan ukuran yang masuk akal.","y24-jajan-cukup"),
N("Kak Lia datang dan melihat selendang itu kembali ke tas cadangan. Ia tidak memberi pidato tentang tanggung jawab. Ia hanya mengangguk kepada Sekar dan Mikayla, lalu meminta kelompok mulai pemanasan. Sistem yang baik memang sering bekerja tanpa tepuk tangan."),
N("Saat musik belum mulai, Mikayla memikirkan ibunya di rumah, sup yang mungkin dihangatkan lagi, dan benang merah tua yang masih tersisa di kotak jahit. Bagian hidupnya yang tenang tidak hilang ketika ia masuk sanggar. Ia membawanya sebagai tenaga yang tidak terlihat."),
D("Bila","Ketua, pemanasan siapa hari ini?"),
D("Mikayla","Lihat kartu peran. Aku tidak hafal semuanya, dan itu memang tujuannya."),
CH("Selendang kembali dan latihan dimulai lagi. Apa yang Mikayla bawa dari hari liburnya?",[
O("Tenaga yang pulih dan keyakinan bahwa cukup bisa dipercaya","sehat",{kelompok:4,mental:5,ibu:3,motivasi:3},"y24-benang-selesai",[N("Pemanasan berjalan tanpa Mikayla harus menjadi pusat semua jawaban. Ia menari dengan tubuh yang sudah istirahat dan hati yang tidak merasa bersalah karena pernah pelan. Benang kecil di selendang cadangan menjadi pengingat yang diam."),D("Sekar","Hari ini kamu kelihatan ringan.")]),
O("Tekad untuk mengganti hari libur dengan latihan lebih keras","paksa",{stamina:-4,stres:4,kelompok:-1},"y24-bayar-libur",[N("Kak Lia menghentikan tempo yang terlalu cepat sebelum ada yang kelelahan. Mikayla menarik napas dan ingat libur bukan utang. Tubuh yang pulih tidak perlu dihukum karena pernah beristirahat."),D("Kak Lia","Tempo manusia, Ketua.")]),
O("Rasa bersalah karena sehari tidak memikirkan sanggar","abaikan",{mental:-3,mood:-2,stres:3},"y24-bersalah-libur",[N("Sekar menunjuk selendang yang sudah diperbaiki dan Bila menunjuk jadwal yang tetap jalan. Mikayla tersenyum malu. Dunia kelompoknya ternyata tidak runtuh hanya karena ia menjadi anak di pasar bersama ibunya."),D("Tia","Kami selamat, Kay. Ajaib.")])
])])
]}
];
})();
