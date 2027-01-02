const CACHE = 'appia-mama-v14';
const ARCHIVOS = ['tarjeta-2027-appia.png',
  '.',
  'index.html',
  'manifest.json',
  'logo-appia.png',
  'icono-64.png',
  'icono-180.png',
  'icono-192.png',
  'icono-512.png',
  'og-appia.jpg',
  'logos/grimoria.png',
  'logos/ahorria.png',
  'logos/brokia.png',
  'logos/cumplia.png',
  'logos/huellia.png',
  'logos/seguria.png',
  'logos/literia.png',
  'logos/equia.png',
  'logos/playia.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const copia = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia)).catch(() => {});
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
