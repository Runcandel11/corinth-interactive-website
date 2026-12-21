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
    id: "benteng-rempah",
    nama: "Benteng Rempah",
    genre: "Tower Defense",
    status: "live",
    halaman: "benteng-rempah.html",
    gambar: "assets/keyart-benteng-rempah.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Benteng Rempah — menara pertahanan menjaga gudang rempah Nusantara dari perompak",
    ringkas: "Tower defense di pesisir Nusantara: bangun menara meriam, panah api, es, dan petir, tahan 20 gelombang perompak, dan selamatkan gudang rempah.",
    fitur: ["20 gelombang + mode tanpa akhir", "4 jenis menara · upgrade & jual", "3 tingkat kesulitan", "Autosave — lanjut kapan saja"],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/benteng-rempah/",
    linkKedua: null
  },
  {
    id: "gema-gamelan",
    nama: "GEMA GAMELAN: Ritme Nusantara",
    genre: "Game Ritme Musik",
    status: "live",
    halaman: "gema-gamelan.html",
    gambar: "assets/keyart-gema-gamelan.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art GEMA GAMELAN: Ritme Nusantara — gamelan dan candi Nusantara",
    ringkas: "Game ritme musik gamelan: ketuk nada yang jatuh tepat pada garis gong di 9 level dari Prambanan sampai Borobudur, kejar bintang, combo, dan skor tertinggi.",
    fitur: ["9 level Nusantara", "Bintang, combo & skor tertinggi", "Suara gamelan prosedural", "HP & desktop"],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/gema-gamelan/",
    linkKedua: null
  },
  {
    id: "lentera-arus",
    nama: "Lentera Arus: Pulang Sebelum Fajar",
    genre: "Arcade Refleks",
    status: "live",
    halaman: "lentera-arus.html",
    gambar: "assets/keyart-lentera-arus.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Lentera Arus: Pulang Sebelum Fajar",
    ringkas: "Pandu lentera menyusuri sungai sebelum fajar. Kumpulkan kunang-kunang, hindari batu dan kayu, dan bertahanlah saat arus makin deras. Game web gratis Corinth Interactive oleh Khalid Talal Muhammad Zain Al-Ghunaim.",
    fitur: ['3 nyawa, level & kecepatan naik', 'Kunang-kunang +25', 'Skor terbaik tersimpan', 'Keyboard + sentuh, ID/EN'],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/games/lentera-arus/",
    linkKedua: null
  },
  {
    id: "orbit-sampah",
    nama: "Orbit Sampah",
    genre: "Arcade Refleks",
    status: "live",
    halaman: "orbit-sampah.html",
    gambar: "assets/keyart-orbit-sampah.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Orbit Sampah",
    ringkas: "Arcade 60 detik — pilot drone, pungut puing orbit, hindari satelit aktif. Keyboard & sentuh. Game web gratis Corinth Interactive oleh Khalid Talal Muhammad Zain Al-Ghunaim.",
    fitur: ['Arcade 60 detik', 'Pungut puing orbit', 'Hindari satelit aktif', 'Keyboard + sentuh, ID/EN'],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/orbit-sampah/",
    linkKedua: null
  },
  {
    id: "batik-warna",
    nama: "Batik Warna: Motif Nusantara",
    genre: "Puzzle Match-3",
    status: "live",
    halaman: "batik-warna.html",
    gambar: "assets/keyart-batik-warna.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Batik Warna: Motif Nusantara — papan motif batik warna-warni",
    ringkas: "Puzzle match-3 batik: susun motif Mega Mendung, Kawung, Parang, dan Truntum dalam 12 level kota batik Nusantara, ciptakan Canting peledak dan Mega Mendung. Game web gratis Corinth Interactive oleh Khalid Talal Muhammad Zain Al-Ghunaim.",
    fitur: ["12 level motif Nusantara", "Canting peledak & Mega Mendung", "Tantangan Harian + 36 bintang", "HP & desktop, ID/EN, offline"],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/batik-warna/",
    linkKedua: null
  }  ,{
    id: "warung-kilat",
    nama: "Warung Kilat: Dapur Nusantara",
    genre: "Masak Time-Management",
    status: "live",
    halaman: "warung-kilat.html",
    gambar: "assets/keyart-warung-kilat.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Warung Kilat: Dapur Nusantara — piring hidangan Nusantara di warung",
    ringkas: "Game masak time-management: layani pelanggan, masak rendang, sate, dan nasi goreng sesuai resep dalam 12 level kota kuliner Nusantara. Game web gratis Corinth Interactive oleh Khalid Talal Muhammad Zain Al-Ghunaim.",
    fitur: ["12 level kota kuliner", "10 hidangan + galeri resep", "Tantangan Harian + 36 bintang", "HP & desktop, ID/EN, offline"],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/warung-kilat/",
    linkKedua: null
  }  ,{
    id: "aliran-sawah",
    nama: "Aliran Sawah: Irigasi Nusantara",
    genre: "Puzzle Irigasi",
    status: "live",
    halaman: "aliran-sawah.html",
    gambar: "assets/keyart-aliran-sawah.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Aliran Sawah: Irigasi Nusantara — saluran bambu mengalirkan air ke sawah terasering",
    ringkas: "Game puzzle rotasi saluran air: putar pipa bambu, alirkan air mata air ke petak sawah terasering dalam 18 level Nusantara. Game web gratis Corinth Interactive oleh Khalid Talal Muhammad Zain Al-Ghunaim.",
    fitur: ["18 level terasering", "Rotasi pipa + petunjuk", "Tantangan Harian + 54 bintang", "HP & desktop, ID/EN, offline"],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/aliran-sawah/",
    linkKedua: null
  }  ,{
    id: "permata-rempah",
    nama: "Permata Rempah: Tukar Tiga",
    genre: "Match-3 Rempah",
    status: "live",
    halaman: "permata-rempah.html",
    gambar: "assets/keyart-permata-rempah.jpg", lebar: 1200, tinggi: 630,
    alt: "Key art Permata Rempah: Tukar Tiga — papan match-3 rempah Nusantara",
    ringkas: "Game match-3 rempah Nusantara: tukar tiga pala, cengkih, lada, dan kopi dalam 18 level dari Banda sampai Gayo. Game web gratis Corinth Interactive oleh Khalid Talal Muhammad Zain Al-Ghunaim.",
    fitur: ["18 level rempah", "Match-3 + ledakan sebaris", "Tantangan Harian + 54 bintang", "HP & desktop, ID/EN, offline"],
    platform: "Browser · HP & PC · Gratis",
    link: "https://corinthinteractive.my.id/permata-rempah/",
    linkKedua: null
  }
];
