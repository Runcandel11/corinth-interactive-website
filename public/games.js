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
    ringkas: "Visual novel sekolah 24 chapter dan 360 adegan, dengan pilihan-pilihan yang nyaris semuanya terasa benar.",
    fitur: ["24 chapter", "360 adegan", "Mode Normal & Hard", "PWA offline"],
    platform: "Browser · PWA offline · Bahasa Indonesia",
    link: "https://kode-cinta.my.id/",
    linkKedua: null
  }
];
