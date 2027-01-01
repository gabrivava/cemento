// Tiene l'app disponibile anche senza rete. Cambia il numero a ogni aggiornamento.
const V = 'cemento-89';
const FILE = ['./', 'app.css', 'dati.js', 'app.js', 'supabase.js', 'manifest.webmanifest', 'font/archivo.woff2', 'font/grenze-gotisch.woff2', 'font/permanent-marker.woff2', 'font/rubik-wet-paint.woff2', 'img/m-muro.webp', 'img/m-rilievo.webp', 'img/m-strada.webp', 'img/m-schizzo.webp', 'img/m-home.webp', 'img/m-trick.webp', 'img/m-combo.webp', 'img/m-sfide.webp', 'img/m-spot.webp', 'img/m-crew.webp', 'img/m-tavola.webp', 'img/park-tutto.webp', 'img/park-V.webp', 'img/park-R.webp', 'img/park-B.webp', 'img/park-M.webp', 'img/park-F.webp', 'img/conc.jpg', 'img/ferro.webp', 'img/g-colata.webp', 'img/g-fiamme.webp', 'img/g-filo.webp', 'img/g-fulmine.webp', 'img/g-leopardo.webp', 'img/g-onde.webp', 'img/g-raggi.webp', 'img/g-ragnatela.webp', 'img/g-scacchi.webp', 'img/g-spruzzi.webp', 'img/g-strisce.webp', 'img/grind-1.webp', 'img/grind-2.webp', 'img/grind-3.webp', 'img/grind-4.webp', 'img/grip.webp', 'img/logo-180.png', 'img/logo-192.png', 'img/primo.webp', 'img/logo-512.png', 'img/ombra.webp', 'img/polvere.webp', 'img/ruota-0.webp', 'img/ruota-1.webp', 'img/ruota-2.webp', 'img/ruota-3.webp', 'img/scort-1.webp', 'img/scort-2.webp', 'img/scort-3.webp', 'img/scort-4.webp', 'img/segni-1.webp', 'img/segni-2.webp', 'img/segni-3.webp', 'img/segni-4.webp', 'img/sheet.webp', 'img/sporco-1.webp', 'img/sporco-2.webp', 'img/sporco-3.webp', 'img/spray.webp', 'img/tavola.webp', 'img/th.webp', 'img/vern-b.webp', 'img/vern-c.webp'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('cemento-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const h = new URL(e.request.url).host; if (e.request.method !== 'GET' || /\.mp4$/.test(new URL(e.request.url).pathname) || h !== location.host) return; // mai i dati degli account
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((n) => {
    if (n.ok) { const c = n.clone(); caches.open(V).then((k) => k.put(e.request, c)); }
    return n;
  })));
});
