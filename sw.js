// Once agdan al (guncellemeler hemen gorunsun), internet yoksa onbellekten
const ONBELLEK = 'madness-bass-v1';
const DOSYALAR = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR)));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(cevap => {
      if (cevap.ok) {
        const kopya = cevap.clone();
        caches.open(ONBELLEK).then(c => c.put(e.request, kopya));
      }
      return cevap;
    }).catch(() => caches.match(e.request))
  );
});
