/* Offline-Modul für den Lern-Zoo.
   Seite: erst aus dem Netz (damit Updates sofort ankommen), ohne Netz aus dem Speicher.
   Symbole und Manifest: aus dem Speicher. */
const CACHE = "lernzoo-v23";   // "lz-tts-…" = gespeicherte Vorlese-Sätze, bleiben erhalten
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/icon.svg",
  "./fragen/sachkunde.js", "./fragen/deutsch.js", "./fragen/franzoesisch.js", "./fragen/luxemburgisch.js", "./fragen/mathe.js", "./fragen/denken.js", "./karten/daten.js", "./karten/karten.js", "./karten/staedte.js", "./karten/szenen.js", "./karten/globus-daten.js", "./karten/landtiere.js", "./karten/globus.js", "./karten/zootiere.js", "./fragen/karten.js", "./karten/tiere/atlasmoth.webp", "./karten/tiere/badger.webp", "./karten/tiere/bat.webp", "./karten/tiere/bear.webp", "./karten/tiere/beaver.webp", "./karten/tiere/bee.webp", "./karten/tiere/blackbird.webp", "./karten/tiere/boar.webp", "./karten/tiere/buffalo.webp", "./karten/tiere/butterfly.webp", "./karten/tiere/camel.webp", "./karten/tiere/cat.webp", "./karten/tiere/chameleon.webp", "./karten/tiere/chipmunk.webp", "./karten/tiere/cow.webp", "./karten/tiere/crocodile.webp", "./karten/tiere/deer.webp", "./karten/tiere/dolphin.webp", "./karten/tiere/dove.webp", "./karten/tiere/duck.webp", "./karten/tiere/eagle.webp", "./karten/tiere/elephant.webp", "./karten/tiere/flamingo.webp", "./karten/tiere/fox.webp", "./karten/tiere/frilled.webp", "./karten/tiere/frog.webp", "./karten/tiere/gecko.webp", "./karten/tiere/giraffe.webp", "./karten/tiere/goat.webp", "./karten/tiere/goliath.webp", "./karten/tiere/gorilla.webp", "./karten/tiere/hamster.webp", "./karten/tiere/hedgehog.webp", "./karten/tiere/hippo.webp", "./karten/tiere/horse.webp", "./karten/tiere/iguana.webp", "./karten/tiere/kangaroo.webp", "./karten/tiere/koala.webp", "./karten/tiere/komodo.webp", "./karten/tiere/ladybug.webp", "./karten/tiere/leopard.webp", "./karten/tiere/lion.webp", "./karten/tiere/lizard.webp", "./karten/tiere/llama.webp", "./karten/tiere/manatee.webp", "./karten/tiere/monarch.webp", "./karten/tiere/monkey.webp", "./karten/tiere/narwhal.webp", "./karten/tiere/octopus.webp", "./karten/tiere/orangutan.webp", "./karten/tiere/orca.webp", "./karten/tiere/owl.webp", "./karten/tiere/panda.webp", "./karten/tiere/peacock.webp", "./karten/tiere/penguin.webp", "./karten/tiere/pig.webp", "./karten/tiere/poisonfrog.webp", "./karten/tiere/polarbear.webp", "./karten/tiere/rabbit.webp", "./karten/tiere/rhino.webp", "./karten/tiere/rhinobeetle.webp", "./karten/tiere/rooster.webp", "./karten/tiere/scarab.webp", "./karten/tiere/scorpion.webp", "./karten/tiere/seahorse.webp", "./karten/tiere/seal.webp", "./karten/tiere/sealion.webp", "./karten/tiere/seaturtle.webp", "./karten/tiere/sheep.webp", "./karten/tiere/sloth.webp", "./karten/tiere/snail.webp", "./karten/tiere/snake.webp", "./karten/tiere/spermwhale.webp", "./karten/tiere/swan.webp", "./karten/tiere/tiger.webp", "./karten/tiere/tortoise.webp", "./karten/tiere/treefrog.webp", "./karten/tiere/turkey.webp", "./karten/tiere/whale.webp", "./karten/tiere/whaleshark.webp", "./karten/tiere/wolf.webp", "./karten/tiere/zebra.webp", "./fragen/praxis.js", "./schule/etappen.js", "./schule/rechner.js", "./schule/leben.js", "./schule/pause.js", "./fragen/alltag.js", "./fragen/schulplan.js", "./fragen/lesewerkstatt.js", "./schule/silben.js", "./schule/schule.js", "./schule/leser/blatt.js", "./schule/karten.js",
  "./app/app.css", "./app/ansicht.css", "./app/ansicht.js", "./app/hilfe.js", "./app/seiten.js", "./app/zuhause.js", "./app/eltern.js",
  "./umwelt/umwelt.js",
  "./spiele/spiele.js", "./spiele/puzzle3d.js", "./spiele/kisten.js", "./spiele/sortieren.js", "./spiele/wiese.js", "./spiele/kullern.js", "./spiele/bilder/crab.webp", "./spiele/bilder/dog.webp", "./spiele/bilder/dragon.webp", "./spiele/bilder/parrot.webp", "./spiele/bilder/sauropod.webp", "./spiele/bilder/trex.webp", "./spiele/bilder/turtle.webp",
  "./stimmen/index.html", "./stimmen/stimmen.css", "./stimmen/klang.js", "./stimmen/plan.js", "./stimmen/mikro.js", "./stimmen/mikro-takt.js", "./stimmen/anleitung.js", "./stimmen/stimmen.js", "./stimmen/mechanik.js",
  "./klavier/bilder.js", "./klavier/eigene.js", "./klavier/scan.js", "./klavier/blatt/arbeiter.js", "./klavier/blatt/erkennen.js", "./klavier/blatt/linien.js", "./klavier/blatt/lesen.js", "./klavier/blatt/zeichen.js", "./klavier/fonts/fredoka-latin-600-normal.woff2", "./klavier/fonts/noten.woff2", "./klavier/fonts/nunito-latin-600-normal.woff2", "./klavier/fonts/nunito-latin-800-normal.woff2", "./klavier/icon-180.png", "./klavier/icon-192.png", "./klavier/icon-512.png", "./klavier/icon.svg", "./klavier/index.html", "./klavier/klang.js", "./klavier/klang/33.mp3", "./klavier/klang/36.mp3", "./klavier/klang/39.mp3", "./klavier/klang/42.mp3", "./klavier/klang/45.mp3", "./klavier/klang/48.mp3", "./klavier/klang/51.mp3", "./klavier/klang/54.mp3", "./klavier/klang/57.mp3", "./klavier/klang/60.mp3", "./klavier/klang/63.mp3", "./klavier/klang/66.mp3", "./klavier/klang/69.mp3", "./klavier/klang/72.mp3", "./klavier/klang/75.mp3", "./klavier/klang/78.mp3", "./klavier/klang/81.mp3", "./klavier/klang/84.mp3", "./klavier/klang/87.mp3", "./klavier/klang/90.mp3", "./klavier/klang/93.mp3", "./klavier/klang/96.mp3", "./klavier/klavier.css", "./klavier/klavier.js", "./klavier/klavier.webmanifest", "./klavier/lehrplan.js", "./klavier/noten.js", "./klavier/ohr.js", "./klavier/spiel.js", "./klavier/stuecke.js",
  "./malen/malen.js", "./malen/zahlen.js", "./malen/ausmalen.js",
  "./labor/fonts/chakra-petch-latin-500-normal.woff2", "./labor/fonts/chakra-petch-latin-600-normal.woff2", "./labor/fonts/chakra-petch-latin-700-normal.woff2", "./labor/fonts/ibm-plex-sans-latin-400-normal.woff2", "./labor/fonts/ibm-plex-sans-latin-500-normal.woff2", "./labor/fonts/ibm-plex-sans-latin-600-normal.woff2", "./labor/index.html", "./labor/katex/fonts/KaTeX_AMS-Regular.woff2", "./labor/katex/fonts/KaTeX_Caligraphic-Bold.woff2", "./labor/katex/fonts/KaTeX_Caligraphic-Regular.woff2", "./labor/katex/fonts/KaTeX_Fraktur-Bold.woff2", "./labor/katex/fonts/KaTeX_Fraktur-Regular.woff2", "./labor/katex/fonts/KaTeX_Main-Bold.woff2", "./labor/katex/fonts/KaTeX_Main-BoldItalic.woff2", "./labor/katex/fonts/KaTeX_Main-Italic.woff2", "./labor/katex/fonts/KaTeX_Main-Regular.woff2", "./labor/katex/fonts/KaTeX_Math-BoldItalic.woff2", "./labor/katex/fonts/KaTeX_Math-Italic.woff2", "./labor/katex/fonts/KaTeX_SansSerif-Bold.woff2", "./labor/katex/fonts/KaTeX_SansSerif-Italic.woff2", "./labor/katex/fonts/KaTeX_SansSerif-Regular.woff2", "./labor/katex/fonts/KaTeX_Script-Regular.woff2", "./labor/katex/fonts/KaTeX_Size1-Regular.woff2", "./labor/katex/fonts/KaTeX_Size2-Regular.woff2", "./labor/katex/fonts/KaTeX_Size3-Regular.woff2", "./labor/katex/fonts/KaTeX_Size4-Regular.woff2", "./labor/katex/fonts/KaTeX_Typewriter-Regular.woff2", "./labor/katex/katex.min.css", "./labor/katex/katex.min.js", "./labor/kern.js", "./labor/labor.css", "./labor/labor.js", "./labor/etappen.js", "./labor/natur2.js", "./labor/geo.js", "./labor/mehr.js", "./labor/praxis.js", "./labor/leben.js", "./labor/begleiter.js", "./labor/mathe.js", "./labor/natur.js", "./labor/sprachen.js", "./labor/versuche.js", "./labor/welt.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && !k.startsWith("lz-tts") && !k.startsWith("lz-leser")).map(k => caches.delete(k))))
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
  if (/\/schule\/leser\/[^/]+\.(onnx|txt)$/.test(url.pathname)) return;   // Modelle zum Lesen der Vokabelblätter: legt leser.js in "lz-leser-v1" ab
  if (req.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/")) {
    const page = /\/labor\/(index\.html)?$/.test(url.pathname) ? "./labor/index.html" : /\/stimmen\/(index\.html)?$/.test(url.pathname) ? "./stimmen/index.html" : /\/klavier\/(index\.html)?$/.test(url.pathname) ? "./klavier/index.html" : "./index.html";   // vier Seiten: Lern-Zoo, Labor, Stimmhilfe und Klavierunterricht
    e.respondWith(fromNet(req, page));
    return;
  }
  if (/\/(app|fragen|schule|leser|labor|karten|spiele|umwelt|stimmen|klavier|klavier\/blatt)\/[^/]+\.(js|css)$/.test(url.pathname)) {               // Aufgaben-Pakete: wie die Seite erst aus dem Netz, damit neue Fragen ankommen
    e.respondWith(fromNet(req, req.url));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(m => m || fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
