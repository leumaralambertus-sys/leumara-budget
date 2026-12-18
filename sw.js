/* Service worker sederhana: menyimpan kerangka halaman agar aplikasi bisa dibuka cepat dan bisa diinstal. */
var NAMA = 'leumara-budget-v8';
var BERKAS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './logo-utuh-192.png', './logo-utuh-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NAMA).then(function (c) { return c.addAll(BERKAS); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== NAMA; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; // data aplikasi (Google) tidak disimpan di sini
  e.respondWith(fetch(r).then(function (res) {
    var salin = res.clone(); caches.open(NAMA).then(function (c) { c.put(r, salin); }); return res;
  }).catch(function () { return caches.match(r).then(function (x) { return x || caches.match('./index.html'); }); }));
});
