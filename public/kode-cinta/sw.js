/* Kode Cinta — service worker, dibuat docs/build/build_web_package.py.
   Versi cache = hash index.html final, jadi build baru = cache baru dan
   cache lama dihapus saat activate (gambar bernama sama pun diambil ulang).
   Navigasi NETWORK-FIRST: pemain online selalu dapat versi terbaru, cache
   hanya cadangan offline -- versi lama tidak bisa terjebak. Aset gambar
   cache-first runtime (tidak di-precache semua: puluhan MB di HP).
   Semua URL relatif ke scope, jadi jalan di subfolder maupun domain sendiri.
   Server sebaiknya menyajikan sw.js dengan Cache-Control: no-cache. */
const VERSION = "adc44041df98";
const CACHE = "kode-cinta-" + VERSION;
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./favicon.ico", "./icon-192.png", "./apple-touch-icon.png", "./assets/cover.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(SHELL.map((p) => new Request(p, { cache: "reload" }))))
    .catch(() => {})           // shell gagal sebagian != game gagal
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys
      .filter((k) => k.startsWith("kode-cinta-") && k !== CACHE)
      .map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL("./", self.location.href).pathname)) return;

  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("./index.html", copy));
      }
      return res;
    }).catch(() => caches.match("./index.html")
      .then((hit) => hit || caches.match("./"))));
    return;
  }

  if (/\.(?:jpg|jpeg|png|webp|gif|svg|ico|webmanifest)$/i.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    })));
  }
  // sisanya (termasuk sw.js sendiri): jaringan apa adanya
});
