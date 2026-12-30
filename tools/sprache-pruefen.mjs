// Prüft die Übersetzungen des Elternbereichs (app/sprache.js, sprache/*.js).
// 1. Gleiche Sätze in allen Sprachen, gleich viele Platzhalter (# @ ¤ ~ und Tags).
// 2. Öffnet alle Seiten des Elternbereichs und nennt deutsche Sätze ohne Übersetzung. Aufgabentexte und Eigennamen dürfen übrig bleiben.
// Aufruf (Playwright muss gefunden werden): python3 -m http.server 8123 &  dann  node tools/sprache-pruefen.mjs [http://localhost:8123/index.html]
import fs from 'fs';
import { createRequire } from 'module';
const URL_APP = process.argv[2] || 'http://localhost:8123/index.html', L = ['fr', 'pt', 'en'], D = {};
for (const l of L) { const UEW = {}; new Function('UEW', fs.readFileSync(new URL(`../sprache/${l}.js`, import.meta.url), 'utf8'))(UEW); D[l] = UEW[l]; }
let fehler = 0; const n = (s, r) => (s.match(r) || []).length;
for (const l of L) for (const [k, v] of Object.entries(D[l])) {
  if (L.some(m => D[m][k] == null)) { console.log('fehlt in einer Sprache:', k); fehler++; }
  if (!v.includes('$')) for (const r of [/#/g, /@/g, /¤/g, /~/g, /<\w+>/g]) if (n(k, r) !== n(v, r)) { console.log(l, 'Platzhalter:', k, '=>', v); fehler++; }
}
const motor = createRequire(import.meta.url)('playwright')[process.env.MOTOR || 'chromium'], b = await motor.launch(), p = await b.newPage({ viewport: { width: 390, height: 664 } });
p.on('pageerror', e => { console.log('Fehler in der App:', e.message); fehler++; });
await p.goto(URL_APP); await p.waitForTimeout(600);
const rest = await p.evaluate(async () => {
  const warte = ms => new Promise(r => setTimeout(r, ms)); window.UEFEHLT = new Set(); ST.settings.elspr = 'fr'; ST.settings.sound = 'aus';
  for (const [id, name, g] of [['p2', 'Quirinus', 0], ['p1', 'Xaverina', 3]]) {
    const P = newProfile(name, g, '🦊'); P.id = id; P.pet = { e: '🐱', name: 'Mimi', feeds: 0, born: todayStr() }; P.en = g > 2; P.lvl0 = { ma: 1, de: 0 }; P.lvl0d = todayStr(); ST.profiles[id] = P; ST.active = id; ensureRewards(P);
    SK.filter(s => g >= s.g[0] && g <= s.g[1]).forEach((s, i) => { const q = [.2, .6, .9, 1][i % 4]; P.skill[s.id] = { n: 12, ok: Math.round(12 * q), h: [q, q, q, q, q] }; }); P.days[todayStr()] = { n: 15, ok: 11, stars: 2, plays: 1, ms: 6e5 };
    PARENT_OK = true; showScreen('parents');
    for (const k of [null, ...Object.keys(EL_SEITEN)]) { ELP = k; renderParents(); await warte(40); document.querySelectorAll('#scr-parents details').forEach(d => { d.open = true; }); await warte(20); }
  }
  Object.values(HILFE).forEach(([t, z]) => { ue(t); z.forEach(x => ue(x[1])); }); return [...UEFEHLT];
});
await b.close(); console.log(`${Object.keys(D.fr).length} Sätze je Sprache, ${fehler} Fehler. Ohne Übersetzung: ${rest.length}`); rest.forEach(x => console.log('  ' + x)); process.exit(fehler ? 1 : 0);
