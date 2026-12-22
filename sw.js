/* Offline-Modul für den Lern-Zoo.
   Seite: erst aus dem Netz (damit Updates sofort ankommen), ohne Netz aus dem Speicher.
   Symbole und Manifest: aus dem Speicher. */
const CACHE = "lernzoo-v13";   // "lz-tts-…" = gespeicherte Vorlese-Sätze, bleiben erhalten
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/icon.svg",
  "./fragen/sachkunde.js", "./fragen/deutsch.js", "./fragen/franzoesisch.js", "./fragen/luxemburgisch.js", "./fragen/mathe.js", "./fragen/denken.js", "./karten/daten.js", "./karten/karten.js", "./fragen/karten.js", "./fragen/schulplan.js", "./fragen/lesewerkstatt.js", "./schule/silben.js", "./schule/schule.js",
  "./malen/malen.js", "./malen/zahlen.js", "./malen/ausmalen.js",
  "./labor/fonts/chakra-petch-latin-500-normal.woff2", "./labor/fonts/chakra-petch-latin-600-normal.woff2", "./labor/fonts/chakra-petch-latin-700-normal.woff2", "./labor/fonts/ibm-plex-sans-latin-400-normal.woff2", "./labor/fonts/ibm-plex-sans-latin-500-normal.woff2", "./labor/fonts/ibm-plex-sans-latin-600-normal.woff2", "./labor/index.html", "./labor/katex/fonts/KaTeX_AMS-Regular.woff2", "./labor/katex/fonts/KaTeX_Caligraphic-Bold.woff2", "./labor/katex/fonts/KaTeX_Caligraphic-Regular.woff2", "./labor/katex/fonts/KaTeX_Fraktur-Bold.woff2", "./labor/katex/fonts/KaTeX_Fraktur-Regular.woff2", "./labor/katex/fonts/KaTeX_Main-Bold.woff2", "./labor/katex/fonts/KaTeX_Main-BoldItalic.woff2", "./labor/katex/fonts/KaTeX_Main-Italic.woff2", "./labor/katex/fonts/KaTeX_Main-Regular.woff2", "./labor/katex/fonts/KaTeX_Math-BoldItalic.woff2", "./labor/katex/fonts/KaTeX_Math-Italic.woff2", "./labor/katex/fonts/KaTeX_SansSerif-Bold.woff2", "./labor/katex/fonts/KaTeX_SansSerif-Italic.woff2", "./labor/katex/fonts/KaTeX_SansSerif-Regular.woff2", "./labor/katex/fonts/KaTeX_Script-Regular.woff2", "./labor/katex/fonts/KaTeX_Size1-Regular.woff2", "./labor/katex/fonts/KaTeX_Size2-Regular.woff2", "./labor/katex/fonts/KaTeX_Size3-Regular.woff2", "./labor/katex/fonts/KaTeX_Size4-Regular.woff2", "./labor/katex/fonts/KaTeX_Typewriter-Regular.woff2", "./labor/katex/katex.min.css", "./labor/katex/katex.min.js", "./labor/kern.js", "./labor/labor.css", "./labor/labor.js", "./labor/mathe.js", "./labor/natur.js", "./labor/sprachen.js", "./labor/versuche.js", "./labor/welt.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && !k.startsWith("lz-tts")).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function fromNet(req, key) {
  const net = fetch(req, { cache: "no-cache" }).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  });
  /* Bei sehr langsamem Netz nach 4 Sekunden die gespeicherte Seite zeigen */
  const slow = new Promise(r => setTimeout(r, 4000)).then(() => caches.match(key)).then(m => m || net);
  return Promise.race([net.catch(() => caches.match(key)), slow]);
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (/\/tts\/(de|fr)\//.test(url.pathname)) return;   // große Stimm-Dateien: die App legt sie selbst in "lz-tts-model-v1" ab          // Home Assistant, GitHub-Gist usw. nicht anfassen
  if (req.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/")) {
    const page = /\/labor\/(index\.html)?$/.test(url.pathname) ? "./labor/index.html" : "./index.html";   // zwei Seiten: Lern-Zoo und Labor
    e.respondWith(fromNet(req, page));
    return;
  }
  if (/\/(fragen|schule|labor|karten)\/[^/]+\.(js|css)$/.test(url.pathname)) {               // Aufgaben-Pakete: wie die Seite erst aus dem Netz, damit neue Fragen ankommen
    e.respondWith(fromNet(req, req.url));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(m => m || fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
