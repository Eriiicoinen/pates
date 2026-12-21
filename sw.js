/* Service worker : tout fonctionne hors ligne (cuisine sans réseau). */
/* Préfixe "pates-" : le domaine github.io est partagé avec d'autres apps, on ne touche qu'à nos caches. */
const VERSION = 'pates-v4';
const FICHIERS = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'data/base.js', 'data/recettes-classiques.js', 'data/recettes-oeufs.js', 'data/recettes-famille.js',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pates-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Réseau d'abord (pour recevoir les nouvelles recettes), cache si hors ligne. */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((rep) => {
        const copie = rep.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copie));
        return rep;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
  );
});
