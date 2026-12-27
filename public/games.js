// ============================================================
//  KATALOG GAME CORINTH INTERACTIVE — sumber tunggal katalog.
//  Dirender di beranda (index.html) dan halaman Game (game.html).
//
//  Game baru? Salin satu blok di bawah, ganti isinya, taruh
//  gambarnya di assets/ (+ varian -640.jpg, isi lebar/tinggi asli),
//  lalu buat halaman detailnya (lihat
//  build.py) dan isi field "halaman". Deploy ulang. Selesai.
//
//  status : "live"   -> lencana Live + tombol Main Sekarang
//           "segera" -> lencana Segera, TANPA tombol main palsu
//  gambar : key art 1200x630 (bukan screenshot) — lihat SURVEI.md
//           dan buat-keyart.py.
// ============================================================
window.CORINTH_GAMES = [
  {
    id: "ceo-empire",
    nama: "CEO EMPIRE: Takhta Korporat",
    genre: "Tycoon Korporat AI",
    status: "live",
    halaman: "ceo-empire/",
    gambar: "assets/keyart-ceo-empire.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art CEO EMPIRE: Takhta Korporat — gedung Jakarta dan grafik saham oleh Khalid Talal Muhammad Zain Al-Ghunaim",
    ringkas: "Jadi CEO perusahaan Indonesia dari lantai 21-23 dengan 100 karyawan: investasi, impor-ekspor pilih negara, marketplace, ojek online, saham dinamik 90% milikmu yang bisa anjlok sampai delisting, dan negosiasi AI ketik bebas dengan investor, bank, driver, sampai pesaing.",
    fitur: ["Saham 90% milikmu, bisa delisting", "Ekspor pilih 15 negara", "Resesi, inflasi & perang", "Negosiasi AI ketik bebas"],
    platform: "Browser · Android & PC · Gratis",
    link: "ceo-empire/"
  },
  {
    id: "senja-terakhir",
    nama: "SENJA TERAKHIR: Kota Mati",
    genre: "Zombie Open World AI",
    status: "live",
    halaman: "senja-terakhir/",
    gambar: "assets/keyart-senja-terakhir.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art SENJA TERAKHIR: Kota Mati — game zombie open world oleh Khalid Talal Muhammad Zain Al-Ghunaim",
    ringkas: "Game zombie open world 2D Three.js ala manhua Tiongkok: hanya kamu yang punya Sistem rahasia, zombie drop kristal inti, toko perbekalan ribuan item, ruang penyimpanan, dan NPC survivor AI yang hidup, bisa ikut, kabur, mati, dan mengkhianatimu di kota-kota nyata Indonesia.",
    fitur: ["Map luas Jakarta–Manado", "NPC AI bicara bebas & bertindak", "Drop kristal + toko sistem", "Ribuan item, semua bisa dipakai"],
    platform: "Browser · Android & PC · Gratis",
    link: "senja-terakhir/"
  },
  {
    id: "parlementer",
    nama: "Parlementer",
    genre: "Simulasi Geopolitik Online",
    status: "live",
    halaman: "parlementer.html",
    gambar: "assets/keyart-parlementer.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art resmi Parlementer — dunia yang berjalan oleh para pemain",
    ringkas: "Dunia yang berjalan oleh para pemain — partai, pemilu, perusahaan, bank, dan perang antarnegara, langsung di browser.",
    fitur: ["Partai, pemilu & parlemen", "Perusahaan, bank & pasar", "Perang antarnegara", "Update terus-menerus"],
    platform: "Browser · Android & PC · Gratis",
    link: "https://parlementer.my.id",
    linkKedua: { label: "Discord", url: "https://discord.gg/JN78FBpsGF" }
  },
  {
    id: "civitas-dynasties",
    nama: "CIVITAS: DYNASTIES",
    genre: "Grand Strategy Dinasti",
    status: "live",
    halaman: "civitas-dynasties.html",
    gambar: "assets/keyart-dynasties.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art CIVITAS: DYNASTIES",
    ringkas: "Grand strategy dinasti lintas generasi di antara kerajaan-kerajaan AI yang hidup, dalam tiga bahasa dan offline-first.",
    fitur: ["90 provinsi, AI yang hidup", "6 hukum suksesi", "Rapat singgasana terdubbing", "Indonesia · English · 中文"],
    platform: "Browser · Offline-first · Leaderboard",
    link: "https://civitasdynasties.my.id",
    linkKedua: null
  },
  {
    id: "kode-cinta",
    nama: "Kode Cinta",
    genre: "Visual Novel",
    status: "live",
    halaman: "kode-cinta.html",
    gambar: "assets/keyart-kode-cinta.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Kode Cinta Anak SMP ke Kakak SMA",
    ringkas: "Visual novel sekolah 40 chapter dan 600 adegan, dengan pilihan-pilihan yang nyaris semuanya terasa benar.",
    fitur: ["40 chapter", "600 adegan", "Mode Normal & Hard", "PWA offline"],
    platform: "Browser · PWA offline · Bahasa Indonesia",
    link: "https://kode-cinta.my.id/",
    linkKedua: null
  },
  {
    id: "the-merchants-legacy",
    nama: "THE MERCHANT'S LEGACY",
    genre: "Simulasi Bisnis & Tycoon",
    status: "live",
    halaman: "the-merchants-legacy.html",
    gambar: "assets/keyart-merchant-v2.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art THE MERCHANT'S LEGACY — kota dagang medieval fantasy",
    ringkas: "Tycoon dagang medieval fantasy: dari toko kecil menjadi penguasa ekonomi di 12 kota, melawan 8 kompetitor AI.",
    fitur: ["12 kota · 36 komoditas", "Produksi & karyawan", "8 kompetitor AI", "Offline-first"],
    platform: "Browser · Single-player · Bahasa Indonesia",
    link: "https://themerchantslegacy.my.id/",
    linkKedua: null
  },
  {
    id: "di-balik-lengkungan-selendang",
    nama: "DI BALIK LENGKUNGAN SELENDANG",
    genre: "Visual Novel Pixel Art",
    status: "live",
    halaman: "di-balik-lengkungan-selendang.html",
    gambar: "assets/keyart-selendang.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art DI BALIK LENGKUNGAN SELENDANG — penari dengan selendang kuning di atas Jakarta",
    ringkas: "Visual novel pixel art tentang tari tradisional Betawi sejak kelas 4 SD — 92 bab, dunia yang hidup, dan hari yang harus dijaga.",
    fitur: ["92 bab · 887 adegan", "35 lokasi · 24 NPC berjadwal", "38 jenis mini game", "4 ending · Offline"],
    platform: "Browser · Offline · Bahasa Indonesia",
    link: "https://corinthinteractive.my.id/di-balik-lengkungan-selendang/",
    linkKedua: { label: "Menu Privat", url: "https://corinthinteractive.my.id/di-balik-lengkungan-selendang-privat/" }
  },
  {
    id: "jangan-mendaki-setelah-senja",
    nama: "JANGAN MENDAKI SETELAH SENJA",
    genre: "Visual Novel Horror Survival",
    status: "live",
    halaman: "jangan-mendaki-setelah-senja.html",
    gambar: "assets/keyart-jangan-mendaki.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art JANGAN MENDAKI SETELAH SENJA — sosok berkerudung di hutan pinus berkabut",
    ringkas: "Visual novel horror tentang enam pendaki, foto tahun 1998, loop kabut, dan pendaki ketujuh di Gunung Wening yang fiktif.",
    fitur: ["16 chapter · 349 adegan", "293 titik pilihan · 6 puzzle", "Dubbing dialog tokoh 4,60 jam", "4 ending"],
    platform: "Browser · Bahasa Indonesia",
    link: "https://corinthinteractive.my.id/jangan-mendaki-setelah-senja/",
    linkKedua: null
  },
  {
    id: "path-of-eternity",
    nama: "PATH OF ETERNITY – JALAN MENUJU KEABADIAN",
    genre: "Cultivation Idle RPG Xianxia",
    status: "live",
    halaman: "path-of-eternity.html",
    gambar: "assets/keyart-path-of-eternity.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art PATH OF ETERNITY – JALAN MENUJU KEABADIAN — kultivator xianxia di antara pegunungan dan awan",
    ringkas: "Cultivation idle RPG xianxia: 16 realm × 10 sublevel, 200 sekte, 100 klan, 50 wilayah, 200 monster, dan 356 item menuju keabadian.",
    fitur: ["16 realm × 10 sublevel", "200 sekte · 100 klan · 50 wilayah", "Alchemy · blacksmith · tribulation", "Klan keluarga satu marga"],
    platform: "Browser · Bahasa Indonesia",
    link: "https://corinthinteractive.my.id/path-of-eternity/",
    linkKedua: null
  },
  {
    id: "leviathan-iv",
    nama: "LEVIATHAN-IV: PENGUASA PELURU",
    genre: "Industrial Survival Economy RPG",
    status: "live",
    halaman: "leviathan-iv.html",
    gambar: "assets/keyart-leviathan-iv.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art LEVIATHAN-IV: PENGUASA PELURU — kapal selam raksasa Bahtera Leviathan-IV di kedalaman laut",
    ringkas: "Industrial survival economy RPG di kapal selam raksasa: Xiao Yan pemulung Dek 5 bersaldo 6 Laouju merakit amunisi, menawar langsung lewat ketikan ke NPC yang hidup, dan merebut kekuasaan lima dek.",
    fitur: ["Negosiasi ketik bebas", "NPC hidup lahir/mati/hilang", "Bengkel 5 grade · pasar dinamis", "Survival → Sovereign"],
    platform: "Browser · Bahasa Indonesia",
    link: "https://corinthinteractive.my.id/leviathan-iv/",
    linkKedua: null
  },
  {
    id: "the-founder",
    nama: "THE FOUNDER: GAME INDUSTRY TYCOON",
    genre: "Simulasi Tycoon Industri Game",
    status: "live",
    halaman: "the-founder.html",
    gambar: "assets/keyart-the-founder.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art THE FOUNDER: GAME INDUSTRY TYCOON — studio game dan kerajaan industri game",
    ringkas: "Simulasi tycoon industri game 2D top-down: dirikan studio, rekrut karyawan, racik game, kejar rating dan Game of the Year, lalu IPO dan akuisisi.",
    fitur: ["Dirikan studio game", "Rekrut & kelola tim", "Rating & Game of the Year", "IPO & akuisisi"],
    platform: "Browser · Bahasa Indonesia",
    link: "https://corinthinteractive.my.id/the-founder/",
    linkKedua: null
    },
  {
    id: "trayek",
    nama: "TRAYEK: Juragan Angkot Nusantara",
    genre: "Simulasi Tycoon Angkot",
    status: "live",
    halaman: "trayek.html",
    gambar: "assets/keyart-trayek.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art TRAYEK: Juragan Angkot Nusantara — angkot oranye trayek 01 Terminal–Kampus di Kota Arunika",
    ringkas: "Tycoon angkot Indonesia: dari satu angkot bekas kredit menjadi Juragan Legendaris. 15 distrik, 14 trayek, sopir & kernet yang hidup beringatan, setoran vs gaji, BBM, macet, hujan, dan kompetitor.",
    fitur: ["15 distrik · 14 trayek", "Sopir beringatan & menua", "Setoran vs gaji · cicilan · BBM", "ID/EN · offline-first"],
    platform: "Browser · Android & PC · Bahasa Indonesia & English",
    link: "https://corinthinteractive.my.id/trayek/",
    linkKedua: null
  },
  {
    id: "pelabuhan",
    nama: "PELABUHAN: Syahbandar Nusantara",
    genre: "Simulasi Tycoon Pelabuhan",
    status: "live",
    halaman: "pelabuhan.html",
    gambar: "assets/keyart-pelabuhan.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art PELABUHAN: Syahbandar Nusantara — kapal pinisi berlayar antarpulau",
    ringkas: "Tycoon pelabuhan Indonesia: dari satu pinisi menjadi Syahbandar Agung. 12 pelabuhan, pasar kargo yang hidup, awak beringatan dan menua, badai, kontrak, pinjaman, dan upgrade dermaga.",
    fitur: ["12 pelabuhan · 10 komoditas", "Awak beringatan & menua", "Badai · kontrak · pinjaman", "ID/EN · offline-first"],
    platform: "Browser · Android & PC · Bahasa Indonesia & English",
    link: "https://corinthinteractive.my.id/pelabuhan/",
    linkKedua: null
  },
  {
    id: "liga-nusantara",
    nama: "LIGA NUSANTARA: Manajer Sepak Bola",
    genre: "Simulasi Manajer Sepak Bola",
    status: "live",
    halaman: "liga-nusantara.html",
    gambar: "assets/keyart-liga-nusantara.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art LIGA NUSANTARA — lapangan sepak bola dan bola di tengah",
    ringkas: "Manajer sepak bola berbobot: 16 klub fiktif Nusantara, 288 pemain yang menua, transfer dan tawaran AI, taktik, akademi, keuangan, board, dan Piala Nusantara musim demi musim.",
    fitur: ["16 klub · 30 pekan", "Transfer · akademi · cedera", "Taktik · board · keuangan", "ID/EN · offline-first"],
    platform: "Browser · Android & PC · Bahasa Indonesia & English",
    link: "https://corinthinteractive.my.id/liga-nusantara/",
    linkKedua: null
  },
  {
    id: "rumah-sakit",
    nama: "RUMAH SAKIT NUSANTARA: Direktur",
    genre: "Simulasi Manajemen Rumah Sakit",
    status: "live",
    halaman: "rumah-sakit.html",
    gambar: "assets/keyart-rumah-sakit.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art RUMAH SAKIT NUSANTARA — gedung rumah sakit dengan palang merah",
    ringkas: "Simulasi manajemen rumah sakit berbobot: 12 kota kampanye, 8 departemen dari IGD sampai ICU, dokter dan perawat yang lelah dan berkembang, antrean pasien dan triase, wabah, riset medis, tarif, dan keuangan.",
    fitur: ["12 kota · target 90 hari", "8 departemen · ICU", "Wabah · riset · triase", "ID/EN · offline-first"],
    platform: "Browser · Android & PC · Bahasa Indonesia & English",
    link: "https://corinthinteractive.my.id/rumah-sakit/",
    linkKedua: null
  },
  {
    id: "kota-nusantara",
    nama: "KOTA NUSANTARA: Wali Kota",
    genre: "Simulasi Wali Kota & Anggaran Kota",
    status: "live",
    halaman: "kota-nusantara.html",
    gambar: "assets/keyart-kota-nusantara.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art KOTA NUSANTARA — skyline kota Indonesia saat senja",
    ringkas: "Simulasi wali kota berbobot: 12 distrik, pajak dan anggaran, 5 layanan publik, 20 proyek infrastruktur, populasi dan pengangguran, utang dan peringkat kredit, peristiwa berpilihan, dan pemilu tiap 4 tahun.",
    fitur: ["12 distrik · tick bulanan", "Pajak · layanan · 20 proyek", "Utang · peristiwa · pemilu", "ID/EN · offline-first"],
    platform: "Browser · Android & PC · Bahasa Indonesia & English",
    link: "https://corinthinteractive.my.id/kota-nusantara/",
    linkKedua: null
  },
];
