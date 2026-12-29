/* Corinth Interactive — navigasi mobile, render katalog & berita.
   Data: games.js (window.CORINTH_GAMES) dan news.js (window.CORINTH_NEWS).
   Semua teks data dimasukkan lewat textContent, bukan innerHTML. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var EN = document.documentElement.lang === "en";
  var DASAR = EN ? "../" : ""; /* aset bersama; halaman EN ada di /en/ */
  var T = EN ? {buka:"Open menu",tutup:"Close menu",lihat:"View the ",segera:"Coming Soon",
      main:"Play Now",selengkapnya:"Learn More",pratinjau:"View Preview",
      oleh:"By ",jabatan:", Founder & CEO of Corinth Interactive",
      kosong:"No news has been published yet."}
    : {buka:"Buka menu",tutup:"Tutup menu",lihat:"Lihat halaman ",segera:"Segera",
      main:"Main Sekarang",selengkapnya:"Selengkapnya",pratinjau:"Lihat Pratinjau",
      oleh:"Oleh ",jabatan:", Pendiri & CEO Corinth Interactive",
      kosong:"Belum ada berita yang diterbitkan."};

  /* ---- Bahasa tersimpan (ID/EN) ---- */
  try {
    var tersimpan = localStorage.getItem("corinth-lang");
    var diBeranda = /^\/(en\/)?(index\.html)?$/.test(location.pathname);
    /* URL eksplisit menang: /en/ tidak pernah dilempar ke ID oleh
       preferensi tersimpan; preferensi hanya mengarahkan beranda root
       ke /en/ bila pengunjung sebelumnya memilih English. */
    if (diBeranda && EN) {
      try { localStorage.setItem("corinth-lang", "en"); } catch (e) {}
    } else if (diBeranda && tersimpan === "en") {
      location.replace("en/");
    }
    document.querySelectorAll(".bahasa a[data-lang]").forEach(function (x) {
      x.addEventListener("click", function () {
        try { localStorage.setItem("corinth-lang", x.getAttribute("data-lang")); } catch (e) {}
      });
    });
  } catch (e) {}

  function el(tag, kelas, teks) {
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks != null) e.textContent = teks;
    return e;
  }
  function tautan(kelas, href, teks, panah) {
    var a = el("a", kelas);
    a.href = href;
    a.append(document.createTextNode(teks));
    if (panah) a.append(el("span", "panah", "→"));
    return a;
  }

  /* ---- Navigasi mobile ---- */
  var tombolNav = document.querySelector(".hamburger");
  var nav = document.getElementById("nav-utama");
  if (tombolNav && nav) {
    tombolNav.addEventListener("click", function () {
      var buka = nav.classList.toggle("buka");
      tombolNav.setAttribute("aria-expanded", String(buka));
      tombolNav.setAttribute("aria-label", buka ? T.tutup : T.buka);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("buka")) {
        nav.classList.remove("buka");
        tombolNav.setAttribute("aria-expanded", "false");
        tombolNav.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("buka");
        tombolNav.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Katalog game: kartu key art (beranda + halaman Game) ---- */
  var wadahGame = document.getElementById("daftar-game");
  if (wadahGame) {
    (window.CORINTH_GAMES || []).filter(function (g) { return !g.sembunyi; }).forEach(function (g) {
      var live = g.status === "live" && g.link;
      var artikel = el("article", "kartu-game");
      artikel.id = "game-" + g.id;

      var bungkus = el("a", "kartu-gambar");
      bungkus.href = g.halaman || "game.html";
      bungkus.setAttribute("aria-label", T.lihat + g.nama);
      var img = el("img");
      img.src = DASAR + g.gambar; img.alt = g.alt || g.nama;
      if (g.lebar > 640) {
        img.srcset = DASAR + g.gambar.replace(/\.jpg$/, "-640.jpg") + " 640w, " +
                     DASAR + g.gambar + " " + g.lebar + "w";
        img.sizes = "(max-width: 700px) 100vw, 400px";
      }
      img.loading = "lazy"; img.decoding = "async";
      img.width = g.lebar || 1200; img.height = g.tinggi || 630;
      bungkus.append(img);

      var isi = el("div", "kartu-isi");
      var meta = el("div", "meta-baris");
      meta.append(el("span", "genre", g.genre),
                  el("span", "status " + (live ? "live" : "segera"),
                     live ? "Live" : T.segera));
      var judul = el("h3");
      var judulA = el("a", "", g.nama);
      judulA.href = g.halaman || "game.html";
      judul.append(judulA);
      isi.append(meta, judul, el("p", "ringkas", g.ringkas),
                 el("p", "platform", g.platform || ""));

      var aksi = el("div", "kartu-aksi");
      if (live) {
        aksi.append(tautan("tombol kecil", g.link, T.main));
      }
      aksi.append(tautan("tautan-teks", g.halaman || "game.html",
                         live ? T.selengkapnya : T.pratinjau));
      isi.append(aksi);

      artikel.append(bungkus, isi);
      wadahGame.append(artikel);
    });
  }

  /* ---- Berita (ringkas di beranda, lengkap di berita.html) ---- */
  var BULAN = EN ? ["January","February","March","April","May","June","July",
               "August","September","October","November","December"]
    : ["Januari","Februari","Maret","April","Mei","Juni","Juli",
               "Agustus","September","Oktober","November","Desember"];
  document.querySelectorAll("[data-berita]").forEach(function (wadah) {
    var batas = parseInt(wadah.getAttribute("data-berita"), 10) || 0;
    var daftar = (window.CORINTH_NEWS || []).filter(function (b) { return !b.sembunyi; }).slice(0, batas || undefined);
    daftar.forEach(function (b) {
      var bagian = String(b.tanggal).split("-");
      var baris = el(b.tautan ? "a" : "article", "berita");
      if (b.tautan) baris.href = b.tautan;
      var waktu = el("time");
      waktu.dateTime = b.tanggal;
      waktu.append(document.createTextNode(EN
        ? (BULAN[parseInt(bagian[1], 10) - 1] || "") + " " + parseInt(bagian[2], 10)
        : parseInt(bagian[2], 10) + " " + (BULAN[parseInt(bagian[1], 10) - 1] || "")));
      waktu.append(el("small", "", bagian[0]));
      var isi = el("div", "isi");
      isi.append(el("h3", "", b.judul), el("p", "", b.ringkas),
                 el("p", "byline", T.oleh + (b.penulis ||
                    "Khalid Talal Muhammad Zain Al-Ghunaim" + T.jabatan)));
      baris.append(waktu, el("span", "kategori", b.kategori), isi);
      if (b.tautan) {
        var panah = el("span", "panah-besar", "→");
        panah.setAttribute("aria-hidden", "true");
        baris.append(panah);
      }
      wadah.append(baris);
    });
    if (!daftar.length) {
      wadah.append(el("p", "", T.kosong));
    }
  });

  /* ---- Bayangan header saat digulir ---- */
  var kepalaSitus = document.querySelector("header.utama");
  if (kepalaSitus) {
    var tandai = function () {
      kepalaSitus.classList.toggle("bergulir", window.scrollY > 8);
    };
    tandai();
    window.addEventListener("scroll", tandai, { passive: true });
  }

  /* ---- Tahun + reveal halus ---- */
  var tahun = document.getElementById("tahun");
  if (tahun) tahun.textContent = new Date().getFullYear();

})();
