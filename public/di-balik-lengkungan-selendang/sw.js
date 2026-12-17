'use strict';
/* DI BALIK LENGKUNGAN SELENDANG — service worker offline-first V4.
   Seluruh kode dan aset V2 di-precache dari daftar di bawah; aset V3+V4
   dibaca DINAMIS dari manifest lane seni (assets-v3-*.js dan assets-v4-*.js) saat instalasi, jadi daftar ini tidak perlu diubah
   tiap sprite, latar, CG, atau ikon baru — dan berkas yang tidak ada di
   manifest tidak pernah diminta. Satu aset gagal tidak menggagalkan
   precache lain. Naikkan CACHE_VERSION setiap rilis. */
const CACHE_VERSION = 'selendang-v4-publik-2';
const CORE_CACHE = CACHE_VERSION + '-core';
const RUNTIME_CACHE = CACHE_VERSION + '-runtime';
const MANIFEST = [
  { dir: './assets-v3/', berkas: ['./src/assets-v3-characters.js', './src/assets-v3-world.js'] },
  { dir: './assets-v4/', berkas: ['./src/assets-v4-characters.js', './src/assets-v4-world.js'] }
];

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./src/style-v4.css",
  "./src/minigames-v2.css",
  "./src/minigames-v3-a.css",
  "./src/minigames-v3-b.css",
  "./src/minigames-v4-a.css",
  "./src/minigames-v4-b.css",
  "./src/audio-v2.js",
  "./src/audio-v3.js",
  "./src/audio-v4.js",
  "./src/sim.js",
  "./src/minigames-v2.js",
  "./src/minigames-v3-a.js",
  "./src/minigames-v3-b.js",
  "./src/minigames-v4-a.js",
  "./src/minigames-v4-b.js",
  "./src/assets-v3-characters.js",
  "./src/assets-v3-world.js",
  "./src/assets-v4-characters.js",
  "./src/assets-v4-world.js",
  "./src/story-1.js",
  "./src/story-2.js",
  "./src/story-3.js",
  "./src/story-v2-a.js",
  "./src/story-v2-b.js",
  "./src/story-v2-c.js",
  "./src/story-v2-d.js",
  "./src/story-v2-e.js",
  "./src/story-v2-f.js",
  "./src/story-v3-a.js",
  "./src/story-v3-b.js",
  "./src/story-v3-c.js",
  "./src/story-v3-d.js",
  "./src/story-v3-e.js",
  "./src/story-v3-f.js",
  "./src/story-v3-g.js",
  "./src/story-v4-a.js",
  "./src/story-v4-b.js",
  "./src/story-v4-c.js",
  "./src/story-v4-d.js",
  "./src/story-v4-e.js",
  "./src/story-v4-f.js",
  "./src/story-v4-g.js",
  "./src/story-v4-h.js",
  "./src/interactions-v3-a.js",
  "./src/interactions-v3-b.js",
  "./src/interactions-v3-c.js",
  "./src/interactions-v4-a.js",
  "./src/interactions-v4-b.js",
  "./src/interactions-v4-c.js",
  "./src/world-v3.js",
  "./src/world-v4.js",
  "./src/engine-v4.js",
  "./assets-v2/bg-ancol.webp",
  "./assets-v2/bg-belakang-panggung.webp",
  "./assets-v2/bg-dapur.webp",
  "./assets-v2/bg-hujan.webp",
  "./assets-v2/bg-jalan.webp",
  "./assets-v2/bg-kamar.webp",
  "./assets-v2/bg-kantin.webp",
  "./assets-v2/bg-kelas-sd.webp",
  "./assets-v2/bg-kelas-smp.webp",
  "./assets-v2/bg-klinik.webp",
  "./assets-v2/bg-kota-malam.webp",
  "./assets-v2/bg-panggung-besar.webp",
  "./assets-v2/bg-panggung.webp",
  "./assets-v2/bg-pasar.webp",
  "./assets-v2/bg-perpustakaan.webp",
  "./assets-v2/bg-ruang-ganti.webp",
  "./assets-v2/bg-rumah.webp",
  "./assets-v2/bg-sanggar-sepi.webp",
  "./assets-v2/bg-sanggar-sore.webp",
  "./assets-v2/bg-sanggar.webp",
  "./assets-v2/bg-sekolah-sd.webp",
  "./assets-v2/bg-sekolah-smp.webp",
  "./assets-v2/bg-taman.webp",
  "./assets-v2/bg-transportasi.webp",
  "./assets-v2/bg-walkot.webp",
  "./assets-v2/bg-warung.webp",
  "./assets-v2/ch-anggota1-lelah.png",
  "./assets-v2/ch-anggota1-netral.png",
  "./assets-v2/ch-anggota1-sedih.png",
  "./assets-v2/ch-anggota1-senang.png",
  "./assets-v2/ch-anggota1-tekad.png",
  "./assets-v2/ch-anggota2-lelah.png",
  "./assets-v2/ch-anggota2-netral.png",
  "./assets-v2/ch-anggota2-sedih.png",
  "./assets-v2/ch-anggota2-senang.png",
  "./assets-v2/ch-anggota2-tekad.png",
  "./assets-v2/ch-chevyta-lelah.png",
  "./assets-v2/ch-chevyta-netral.png",
  "./assets-v2/ch-chevyta-sedih.png",
  "./assets-v2/ch-chevyta-senang.png",
  "./assets-v2/ch-chevyta-tekad.png",
  "./assets-v2/ch-guru-lelah.png",
  "./assets-v2/ch-guru-netral.png",
  "./assets-v2/ch-guru-sedih.png",
  "./assets-v2/ch-guru-senang.png",
  "./assets-v2/ch-guru-tekad.png",
  "./assets-v2/ch-mikayla-sd-lelah.png",
  "./assets-v2/ch-mikayla-sd-netral.png",
  "./assets-v2/ch-mikayla-sd-sedih.png",
  "./assets-v2/ch-mikayla-sd-senang.png",
  "./assets-v2/ch-mikayla-sd-tekad.png",
  "./assets-v2/ch-mikayla-smp-lelah.png",
  "./assets-v2/ch-mikayla-smp-netral.png",
  "./assets-v2/ch-mikayla-smp-sedih.png",
  "./assets-v2/ch-mikayla-smp-senang.png",
  "./assets-v2/ch-mikayla-smp-tekad.png",
  "./assets-v2/ch-mikayla-tari-sd-lelah.png",
  "./assets-v2/ch-mikayla-tari-sd-netral.png",
  "./assets-v2/ch-mikayla-tari-sd-sedih.png",
  "./assets-v2/ch-mikayla-tari-sd-senang.png",
  "./assets-v2/ch-mikayla-tari-sd-tekad.png",
  "./assets-v2/ch-mikayla-tari-smp-lelah.png",
  "./assets-v2/ch-mikayla-tari-smp-netral.png",
  "./assets-v2/ch-mikayla-tari-smp-sedih.png",
  "./assets-v2/ch-mikayla-tari-smp-senang.png",
  "./assets-v2/ch-mikayla-tari-smp-tekad.png",
  "./assets-v2/ch-pelatih-lelah.png",
  "./assets-v2/ch-pelatih-netral.png",
  "./assets-v2/ch-pelatih-sedih.png",
  "./assets-v2/ch-pelatih-senang.png",
  "./assets-v2/ch-pelatih-tekad.png",
  "./assets-v2/ch-penjual-lelah.png",
  "./assets-v2/ch-penjual-netral.png",
  "./assets-v2/ch-penjual-sedih.png",
  "./assets-v2/ch-penjual-senang.png",
  "./assets-v2/ch-penjual-tekad.png",
  "./assets-v2/ch-rani-lelah.png",
  "./assets-v2/ch-rani-netral.png",
  "./assets-v2/ch-rani-sedih.png",
  "./assets-v2/ch-rani-senang.png",
  "./assets-v2/ch-rani-tekad.png",
  "./assets-v2/ch-salsa-lelah.png",
  "./assets-v2/ch-salsa-netral.png",
  "./assets-v2/ch-salsa-sedih.png",
  "./assets-v2/ch-salsa-senang.png",
  "./assets-v2/ch-salsa-tekad.png",
  "./assets-v2/favicon.png",
  "./assets-v2/ikon-air.png",
  "./assets-v2/ikon-ayam.png",
  "./assets-v2/ikon-bakso.png",
  "./assets-v2/ikon-buah.png",
  "./assets-v2/ikon-buku.png",
  "./assets-v2/ikon-bunga.png",
  "./assets-v2/ikon-gambang.png",
  "./assets-v2/ikon-jajanan.png",
  "./assets-v2/ikon-jam.png",
  "./assets-v2/ikon-nasi.png",
  "./assets-v2/ikon-perban.png",
  "./assets-v2/ikon-roti.png",
  "./assets-v2/ikon-selendang.png",
  "./assets-v2/ikon-susu.png",
  "./assets-v2/ikon-tas.png",
  "./assets-v2/ikon-teh.png",
  "./assets-v2/ikon-telur.png",
  "./assets-v2/selendang.png",
  "./assets-v2/title-art.webp"
];

async function asetDariManifest() {
  const urls = new Set();
  for (const grup of MANIFEST) {
    for (const url of grup.berkas) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const teks = await res.text();
        for (const m of teks.matchAll(/[A-Za-z0-9._-]+\.(?:png|webp|jpe?g|svg)/gi)) {
          urls.add(grup.dir + m[0].split('/').pop());
        }
      } catch (e) { /* manifest belum ada: versi sebelumnya tetap offline */ }
    }
  }
  return [...urls];
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([caches.open(CORE_CACHE), asetDariManifest()])
      .then(([cache, seni]) =>
        Promise.allSettled(CORE_ASSETS.concat(seni).map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('selendang-') && k !== CORE_CACHE && k !== RUNTIME_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // game ini tanpa request eksternal

  // Navigasi: coba jaringan dulu (agar update cepat), jatuh ke index cache saat offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CORE_CACHE).then((c) => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // Kode dan aset: cache-first, isi runtime cache bila ada yang baru.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(RUNTIME_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
