// Sürüm numarası surum_guncelle.py ile dosya içeriğinden otomatik üretilir.
const VERSION = 'ec3598c3';
const CACHE_NAME = 'kulliyat-portal-' + VERSION;
const ASSETS = [
  './',
  './index.html',
  './kelimeler.js',
  './ek_veriler.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Yeni sürüm kurulur ama kullanıcı "Güncelle" diyene kadar bekler (oyun yarıda kesilmez)
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});
self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; // Firebase vb. dışarıdan gelenler geçer
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, cp)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
