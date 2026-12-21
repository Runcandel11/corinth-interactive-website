'use strict';
/* PATH OF ETERNITY — service worker offline-first.
   Origin corinthinteractive.my.id dipakai bersama game Corinth lain, jadi
   SEMUA cache berprefix 'poe-' dan aktivasi HANYA menghapus cache 'poe-'
   lama. Cache game lain tidak pernah disentuh. */
var CACHE_VERSION = 'poe-v9';
var CORE_CACHE = CACHE_VERSION + '-core';
var RUNTIME_CACHE = CACHE_VERSION + '-runtime';
var CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './css/main.css',
  './css/animations.css',
  './css/living.css',
  './js/data.js',
  './js/state.js',
  './js/engine.js',
  './js/combat.js',
  './js/anim.js',
  './js/audio.js',
  './js/narrative.js',
  './js/fame.js',
  './js/npcmind.js',
  './js/genesis.js',
  './js/admin.js',
  './js/events2.js',
  './js/living.js',
  './js/social.js',
  './js/ui.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CORE_CACHE).then(function (cache) {
      return Promise.all(CORE_ASSETS.map(function (url) {
        return cache.add(url).catch(function () { /* satu aset gagal tidak menggagalkan precache lain */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys
        .filter(function (k) { return k.indexOf('poe-') === 0 && k !== CORE_CACHE && k !== RUNTIME_CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(RUNTIME_CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        if (cached) return cached;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
      /* stale-while-revalidate: tampilkan cache dulu, segarkan di belakang */
      return cached || network;
    })
  );
});
