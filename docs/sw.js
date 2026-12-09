/* Service worker del minicurso (borra sólo sus cachés: el dominio lo comparte con otros sitios).
   La red primero para el portal (siempre la versión nueva si hay internet)
   y caché como respaldo para estudiar sin conexión; KaTeX desde caché.
   Los videos no pasan por aquí: Safari los pide por rangos (respuestas 206 que la caché
   no acepta) y guardarlos llenaría el iPad, así que los maneja el navegador directo. */
const CACHE = 'minicurso-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('minicurso-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/\.(mp4|m4v|webm)$/i.test(url.pathname) || req.headers.has('range')) return;
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: false }).then(r => r || caches.match(req, { ignoreSearch: true }))));
  } else if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return res;
    })));
  }
});
