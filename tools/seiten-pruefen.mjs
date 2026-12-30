// Öffnet alle Hauptseiten in vier Größen (iPad und iPhone, hoch und quer) für Klasse 1, Klasse 4 und Erwachsene, dazu alle Mini-Spiele, den Elternbereich, Lesen, Klavier, Klavier stimmen und Labor.
// Meldet: Fehler in der App, fehlende Dateien, leere Seiten, Seiten breiter als der Bildschirm und Knöpfe, die seitlich herausragen.
// Aufruf (Playwright muss gefunden werden): python3 -m http.server 8123 &  dann  node tools/seiten-pruefen.mjs [http://localhost:8123/index.html]      Safari-Motor: MOTOR=webkit davor
// Echtes Safari auf iPad und iPhone im Simulator, nur auf einem Mac: node tools/alles-pruefen.mjs simulator
import { createRequire } from 'module';
const URL_APP = process.argv[2] || 'http://localhost:8123/index.html', WURZEL = new URL('.', URL_APP).href, SIM = process.env.MOTOR === 'simulator', fehler = new Set(); let n = 0;
const melde = (wo, was) => { const t = wo + ': ' + was; if (!fehler.has(t)) { fehler.add(t); console.log('FEHLER  ' + t); } };
const KLICKBAR = 'button,a[href],input,select';
/* Was ist auf dem Bildschirm? Seitlich wischbare Bereiche dürfen breiter sein. */
const blick = p => p.evaluate(q => {
  const wischbar = e => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(x).overflowX) && x.scrollWidth > x.clientWidth) return true; return false; };
  const sichtbar = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.opacity !== '0' && s.position !== 'fixed'; };
  return { breit: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - innerWidth, knoepfe: [...document.querySelectorAll(q)].filter(sichtbar).length, text: document.body.innerText.trim().length,
    raus: [...document.querySelectorAll(q)].filter(e => { const r = e.getBoundingClientRect(); return sichtbar(e) && (r.right > innerWidth + 2 || r.left < -2) && !wischbar(e); }).slice(0, 3).map(e => (e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 40)) };
}, KLICKBAR);
const LEUTE = [['Klasse 1', 1, false], ['Klasse 4', 4, false], ['Erwachsene', 6, true]];

async function geraet(g, p, d3) {
  let wo = 'Start', puffer = null; p.on('pageerror', e => { const t = 'Fehler in der App: ' + e.message; if (puffer) puffer.push(t); else melde(`${g}, ${wo}`, t); }); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(WURZEL)) melde(`${g}, ${wo}`, 'Datei fehlt: ' + r.url().slice(WURZEL.length)); });
  const pruef = async w => { n++; await p.waitForTimeout(60); const s = await blick(p); if (s.breit > 1) melde(`${g}, ${w}`, `${s.breit} Punkte zu breit`); if (!s.knoepfe || s.text < 5) melde(`${g}, ${w}`, 'Seite ist leer'); if (s.raus.length) melde(`${g}, ${w}`, 'ragt heraus: ' + s.raus.join(' | ')); };
  if (SIM) { const alt = p.goto; p.goto = async u => { const t = Date.now(); await alt(u); console.log(`  ${u.replace(WURZEL, '')} geladen, ${Math.round((Date.now() - t) / 100) / 10} s`); }; }
  const zeig = async (w, tu, arg) => { wo = w; try { await p.evaluate(() => { document.querySelectorAll('.overlay').forEach(o => o.remove()); document.body.classList.remove('ingame'); RUN = null; }); await p.evaluate(tu, arg); } catch (e) { melde(`${g}, ${w}`, e.message.split('\n')[0]); return; } await pruef(w); };
  await p.goto(URL_APP); await p.waitForTimeout(500); await pruef('Erster Start');
  for (const [name, klasse, erw] of LEUTE) {
    const angebote = await p.evaluate(([klasse, erw]) => { Object.assign(ST.settings, { sound: 'aus', autoread: 'aus', gameLock: 'aus', m3d: 'einfach' }); const P = erw ? erwNeu('Test') : newProfile('Test', klasse, '🦊'); if (!erw) { P.pet = { e: '🦊', name: 'Foxi', feeds: 0, born: todayStr() }; P.klavier = true; P.en = klasse > 2; } P.lvl0 = { ma: 1 }; P.tickets = 99; P.coins = 500; ST.profiles = { [P.id]: P }; ST.active = P.id; ensureRewards(P); ANIMALS.slice(0, 12).forEach(a => { P.album[a.e] = 1; }); save(); geheZu('home'); return lernMehr(P).map(x => x[0]).filter(k => !['lesen', 'klavier'].includes(k)); }, [klasse, erw]);
    for (const s of erw ? ['home', 'lernen', 'familie', 'ich'] : ['home', 'lernen', 'zoo', 'album', 'games']) await zeig(`${name}, Seite ${s}`, k => geheZu(k), s);
    if (!erw) { for (const s of ['ich', 'figur', 'rew', 'alltag', 'kal']) await zeig(`${name}, Unterseite ${s}`, k => { showScreen('home'); homeSub(k); }, s);
      for (const s of await p.evaluate(() => lernFaecher(prof()))) await zeig(`${name}, Fach ${s}`, k => fachAuf(k), s);
      await zeig(`${name}, Tagesrunde`, () => startRound(todayStr(), 'day')); }
    for (const s of angebote) await zeig(`${name}, Angebot ${s}`, k => { geheZu('lernen'); lernMehr(prof()).find(x => x[0] === k)[3](); }, s);
    if (klasse === 4) {
      for (const s of await p.evaluate(() => GAMES.map(G => G.id))) { await zeig(`Spiel ${s}`, k => { prof().tickets = 99; prof().klavier = true; Object.assign(zeitHeute(prof()), { s: 0, p: 0, x: 0 }); geheZu('games'); const k1 = document.querySelector(`.gamecard[data-g="${k}"]`); if (k1) k1.click(); }, s); }
      for (const s of await p.evaluate(() => { PARENT_OK = true; return Object.keys(EL_SEITEN); })) await zeig(`Elternbereich ${s}`, k => { showScreen('parents'); elGeh(k); document.querySelectorAll('#scr-parents details').forEach(d => { d.open = true; }); }, s); }
  }
  /* eigene Seiten, jede mit einer passenden Person */
  const kind = await p.evaluate(() => Object.keys(ST.profiles)[0]), klassen = await p.evaluate(() => Object.entries(LYCEE.kl).map(([y, n]) => { const z = lycZweige(+y)[0], r = lycRichtungen(+y, z.id)[0]; return [n, lycNeu('Test', +y, z.id, r && r.id)]; }));
  for (const [w, u] of [['Lesen', 'lesen/index.html?kind=' + kind], ['Klavier', 'klavier/index.html?kind=' + kind], ['Klavier stimmen', 'stimmen/index.html'], ['Labor, Erwachsene', 'labor/index.html?erw=' + kind], ...klassen.map(([n, id]) => ['Labor, ' + n, 'labor/index.html?p=' + id])]) { wo = w; await p.goto(WURZEL + u); await p.waitForTimeout(300); await pruef(w); }
  /* 3D-Zoo mit echten Tieren, einmal genügt. Die Macs von GitHub haben keine echte Grafikkarte: Bricht dort die Grafik weg (window.__grafikWeg), noch ein Versuch, danach zählt es als Fehler. */
  if (d3) for (let versuch = 1; ; versuch++) { wo = '3D-Zoo'; if (versuch === 1) n++; puffer = []; await p.goto(URL_APP); await p.waitForTimeout(500);
    const da = await p.evaluate(() => { ST.settings.m3d = 'modell'; const P = newProfile('Test', 4, '🦊'); P.pet = { e: '🦊', name: 'Foxi', feeds: 0, born: todayStr() }; P.lvl0 = { ma: 1 }; ST.profiles = { [P.id]: P }; ST.active = P.id; ensureRewards(P); ANIMALS.slice(0, 12).forEach(a => { P.album[a.e] = 1; }); P.zoo = { hof: 1 }; save(); if (!webglOk()) return false; zoo3dOpen(P, 'hof'); return true; });
    if (!da) puffer.push('3D geht in diesem Browser nicht'); else await p.waitForFunction(() => !document.querySelector('.z3load') && document.querySelector('.z3 canvas'), null, { timeout: SIM ? 120000 : 40000 }).then(() => p.waitForTimeout(3000)).catch(() => puffer.push('wird nicht fertig geladen'));
    if (process.env.BILD) await p.screenshot({ path: process.env.BILD });
    const P = puffer, weg = SIM && await p.evaluate(() => window.__grafikWeg || 0); puffer = null; if (P.length && weg && versuch === 1) { console.log(`  3D-Zoo: Grafik des Simulators ist weggebrochen (${P[0]}), zweiter Versuch`); continue; } P.forEach(t => melde(`${g}, 3D-Zoo`, t + (weg ? ' (Grafik des Simulators ist weggebrochen)' : ''))); break; }
}
if (SIM) { const { geraete, starte } = await import('./simulator.mjs'); for (const x of geraete()) { const S = await starte(x, URL_APP); console.log(`${x.name}, Safari ${S.version}`); try { await geraet(x.name, S.seite, true); } finally { await S.ende(); } } }
else { const b = await createRequire(import.meta.url)('playwright')[process.env.MOTOR || 'chromium'].launch(); await Promise.all([[390, 664], [750, 342], [834, 1120], [1194, 750]].map(async ([width, height]) => { const c = await b.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, reducedMotion: 'reduce', serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(8000); p.setDefaultNavigationTimeout(30000); await geraet(width + '×' + height, p, width === 834); await c.close(); })); await b.close(); }
console.log(`${n} Seiten geprüft, ${fehler.size} Fehler`); process.exit(fehler.size ? 1 : 0);
