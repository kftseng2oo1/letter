// 看得懂：離線時仍可開啟畫面。只快取 App 本身，不碰照片和 AI 請求。
// 換 icon 等靜態檔時，把版本號加 1；index.html 會先走網路，不用改。
var CACHE = 'letter-v1';
var FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'favicon-32.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  // github.io 底下的 App 共用快取空間，只清自己的（letter- 開頭）
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('letter-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    // no-cache：每次都向伺服器確認有沒有新版，不直接用瀏覽器暫存的舊檔
    e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(function (res) {
      if (res.ok) { var copy = res.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put('./', copy); })); }
      return res;
    }).catch(function () { return caches.open(CACHE).then(function (c) { return c.match('./'); }); }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(function (c) { return c.match(r); }).then(function (hit) { return hit || fetch(r); }));
});
