/* JANGAN MENDAKI SETELAH SENJA — service worker offline-first.
   Corinth Interactive. Inti game (HTML/CSS/JS/cerita) di-precache satu per
   satu supaya satu berkas yang belum ada tidak menggagalkan semuanya;
   aset gambar di-cache saat pertama kali terlihat, jadi pendakian kedua
   benar-benar offline tanpa unduhan awal yang besar. */
const VERSI = 'jmss-v2';
const INTI = [
  './', 'index.html', 'manifest.webmanifest',
  'src/style.css', 'src/audio.js', 'src/app.js', 'src/voice.js', 'src/voice-map.js',
  'src/story-01-02.js', 'src/story-03-04.js', 'src/story-05-06.js', 'src/story-07-08.js',
  'src/story-09-10.js', 'src/story-11-12.js', 'src/story-13-14.js', 'src/story-15-16.js',
  'src/story-endings.js',
  'assets/ui/logo.png', 'assets/ui/favicon.png', 'assets/ui/icon-192.png',
  'assets/ui/icon-512.png', 'assets/ui/og.jpg', 'assets/ui/title.jpg', 'assets/bg/camp-senja.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSI);
    await Promise.all(INTI.map((u) => cache.add(u).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const nama = await caches.keys();
    // hanya cache game ini: Cache Storage per-origin, domain ini juga
    // menyajikan game lain yang cache offline-nya jangan dihapus
    await Promise.all(nama.filter((n) => n.startsWith('jmss-') && n !== VERSI)
      .map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigasi: jaringan dulu supaya update sampai, cache kalau offline.
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const segar = await fetch(req);
        const cache = await caches.open(VERSI);
        cache.put('index.html', segar.clone());
        return segar;
      } catch (_) {
        return (await caches.match('index.html')) || (await caches.match('./')) ||
          new Response('Offline, dan game belum sempat tersimpan di perangkat ini.',
            { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  // Dubbing: ribuan klip, puluhan MB — TIDAK di-precache. Klip di-cache
  // utuh saat pertama diputar (tanpa Range, supaya bisa disimpan cache),
  // jadi baris yang sudah pernah didengar tetap bersuara offline.
  if (/\.mp3$/i.test(url.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(VERSI);
      const tersimpan = await cache.match(url.href, { ignoreSearch: true });
      if (tersimpan) return tersimpan;
      try {
        const segar = await fetch(url.href);
        if (segar && segar.status === 200) cache.put(url.href, segar.clone());
        return segar;
      } catch (_) {
        return new Response('', { status: 504, statusText: 'Offline' });
      }
    })());
    return;
  }

  // Kode & cerita: stale-while-revalidate (cepat, tapi tetap diperbarui).
  // Gambar: cache-first (tidak berubah, dan inilah yang membuat offline utuh).
  const gambar = /\.(jpg|jpeg|png|webp|svg|ico)$/i.test(url.pathname);
  e.respondWith((async () => {
    const cache = await caches.open(VERSI);
    const tersimpan = await cache.match(req, { ignoreSearch: true });
    const jaringan = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (gambar && tersimpan) return tersimpan;
    if (tersimpan) { e.waitUntil(jaringan); return tersimpan; }
    const segar = await jaringan;
    if (segar) return segar;
    return new Response('', { status: 504, statusText: 'Offline' });
  })());
});
