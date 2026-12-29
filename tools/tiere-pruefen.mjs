// Prüft, dass kein Kind ein Tier bekommt, das es schon hat.
// Spielt in der echten App viele Tage mit gestellter Uhr durch: Tagesrunde, Kennenlern-Runde, Vor- und Nacharbeiten, Freitags-Boss, Schatzkiste, Globus,
// Begleittier, Abgleich zwischen zwei Geräten, volle Sammlung. Vergleicht nach jedem Schritt das gezeigte Tier mit der Sammlung davor.
// Aufruf (Playwright muss gefunden werden): python3 -m http.server 8123 &  dann  node tools/tiere-pruefen.mjs [http://localhost:8123/index.html]
import { createRequire } from 'module';
const URL_APP = process.argv[2] || 'http://localhost:8123/index.html';
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 664 } });
const jsFehler = []; p.on('pageerror', e => jsFehler.push(e.message));
await p.addInitScript(() => { const E = Date; window.VOR = 0; class D extends E { constructor(...a) { a.length ? super(...a) : super(E.now() + window.VOR); } static now() { return E.now() + window.VOR; } } window.Date = D; });
await p.goto(URL_APP); await p.waitForTimeout(600);
const erg = await p.evaluate(async () => {
  ST.settings.sound = 'aus'; ST.settings.autoread = 'aus'; ST.settings.m3d = 'einfach'; window.speak = () => {}; window.confetti = () => {};
  const TAG = 864e5, F = {}, N = {}; const zaehl = (o, k) => { o[k] = (o[k] || 0) + 1; }, fehler = (w, k) => { zaehl(F, w + ': ' + k); };
  const neu = (g, o = {}) => { const P = newProfile('Test', g, '🦊'); P.pet = { e: '🦊', name: 'Foxi', feeds: 0, born: todayStr() }; if (!o.start) P.lvl0 = { ma: 1 }; ST.profiles = { [P.id]: P }; ST.active = P.id; ensureRewards(P); save(); return P; };
  const hat = P => new Set(Object.keys(P.album));
  /* eine Runde bis zum Ergebnis; liefert Name des gezeigten Tiers oder null */
  const runde = (w, mode, date, daheim = true) => { if (daheim) renderHome(); let P = prof(); const vor = hat(P), alle = !ANIMALS.some(a => !a.w && !vor.has(a.e));
    startRound(date || todayStr(), mode); const c = RUN.cur; c.plan.forEach((it, i) => { c.res[i] = { ok: true, m: 0, solved: true, sub: 'ma', s: it.s }; }); c.i = c.plan.length; finishRound(); P = prof();
    const nb = document.querySelector('#scr-done .newbox:not(.besuch) h3'); if (!nb) { zaehl(N, 'ohne Tier'); if (!alle && mode !== 'skill') fehler(w, 'kein Tier, obwohl noch welche fehlen'); return null; }
    zaehl(N, 'Tiere vergeben'); const a = ANIMALS.find(x => x.n === nb.textContent), gold = nb.parentElement.classList.contains('gold'); if (vor.has(a.e)) fehler(w, gold && alle ? 'Gold für vorhandenes Tier (volle Sammlung)' : 'Tier schon da'); if (!P.album[a.e]) fehler(w, 'Tier nicht gespeichert');
    if (!daheim) return a.n; renderHome(); const h = document.querySelector('.heute-b .expo h1'); if (h && mode === 'day' && (date || todayStr()) === todayStr() && !h.textContent.includes('ist da')) fehler(w, 'Startseite zeigt das Tier nicht: ' + h.textContent); return a.n; };
  const tag = () => { window.VOR += TAG; };
  for (const g of [0, 1, 2, 3, 6]) { const w = 'Klasse ' + (g || 'Vorschule'); neu(g); for (let i = 0; i < 100; i++) { runde(w + ', Tagesrunde', 'day'); if (i % 3 === 0) runde(w + ', noch eine Runde', 'boss'); if (i % 4 === 0) kiste(prof(), w); tag(); await 0; } }
  function kiste(P, w) { for (let i = 0; i < 6; i++) { const v = hat(P); P.chest = ''; const t = openChest(P) || ''; const m = t.match(/neues Tier: (.*)!/); if (m) { zaehl(N, 'Tiere aus der Kiste'); const a = ANIMALS.find(x => x.n === m[1]); if (v.has(a.e)) fehler(w + ', Schatzkiste', 'Tier schon da'); } } }
  /* Kennenlern-Runde und Tagesrunde am selben Tag */
  for (let i = 0; i < 40; i++) { neu(i % 2 ? 3 : 1, { start: 1 }); runde('Kennenlernen', 'start'); runde('Tagesrunde nach dem Kennenlernen', 'day'); }
  /* App über Nacht offen: Startseite ist von gestern */
  for (let i = 0; i < 30; i++) { if (!i) neu(4); runde('App über Nacht offen', 'day', null, false); tag(); }
  /* vorarbeiten, dann der Tag selbst; nachholen */
  neu(4); for (let i = 0; i < 25; i++) { runde('Tagesrunde', 'day'); runde('Vorarbeiten', 'day', addDays(todayStr(), 1)); renderHome(); runde('Nachholen', 'day', addDays(todayStr(), -40 - i)); tag(); const h = document.querySelector('.heute-b h1'); renderHome(); const P = prof(), T = tagesTier(P); if (P.days[todayStr()] && P.days[todayStr()].tier && P.days[todayStr()].tier !== T.e) fehler('Vorarbeiten', 'falsches Tier des Tages'); tag(); }
  /* Begleittier: seine Art kommt nicht noch einmal als neues Tier, und niemand bekommt zwei gleiche Begleittiere */
  neu(3); for (let i = 0; i < 90; i++) { const n = runde('Begleittier', 'day'); if (n === 'Fuchs') fehler('Begleittier', 'Fuchs als neues Tier, obwohl der Fuchs Begleittier ist'); tag(); }
  petAdoptDialog(prof()); if ([...document.querySelectorAll('.adopt .adoptopt small')].some(x => x.textContent === 'Fuchs')) fehler('Begleittier', 'gleiche Art noch einmal wählbar'); document.querySelectorAll('.overlay').forEach(x => x.remove());
  /* Abgleich während einer laufenden Runde: Tier und Ergebnis dürfen nicht verloren gehen */
  neu(3); for (let i = 0; i < 10; i++) { renderHome(); const fern = JSON.parse(JSON.stringify(ST.profiles)); const vor = hat(prof()); startRound(todayStr(), 'day'); mergeIn(fern); const c = RUN.cur; c.plan.forEach((it, k) => { c.res[k] = { ok: true, m: 0, solved: true, sub: 'ma', s: it.s }; }); c.i = c.plan.length; finishRound(); const P = prof(); if (hat(P).size !== vor.size + 1) fehler('Abgleich mitten in der Runde', 'Tier verloren'); if (!P.days[todayStr()]) fehler('Abgleich mitten in der Runde', 'Runde verloren'); tag(); }
  /* zwei Geräte, die sich vor jeder Runde abgleichen */
  { let P = neu(3); const id = P.id; let A = JSON.stringify(ST.profiles), B = A; for (let i = 0; i < 60; i++) { ST.profiles = JSON.parse(i % 2 ? A : B); mergeIn(JSON.parse(i % 2 ? B : A)); runde('Zwei Geräte', 'day', null, i % 3 > 0); if (i % 2) A = JSON.stringify(ST.profiles); else B = JSON.stringify(ST.profiles); if (i % 4 === 3) runde('Zwei Geräte, Boss', 'boss'); if (i % 2) A = JSON.stringify(ST.profiles); else B = JSON.stringify(ST.profiles); tag(); } }
  /* alter Spielstand mit mehrfach gezählten Tieren und voller Sammlung: nichts geht verloren, es gibt Münzen statt eines Tiers */
  { const P = neu(3); ANIMALS.forEach((a, i) => { if (!a.w) P.album[a.e] = 1 + i % 3; }); P.coins = 500; const alt = JSON.stringify(P.album); for (let i = 0; i < 5; i++) { const m = prof().coins; if (runde('Volle Sammlung', 'day')) fehler('Volle Sammlung', 'Tier als neu gezeigt'); if (prof().coins < m + BESUCH_COINS) fehler('Volle Sammlung', 'keine Münzen'); runde('Volle Sammlung', 'boss'); kiste(prof(), 'Volle Sammlung'); tag(); } if (JSON.stringify(prof().album) !== alt) fehler('Volle Sammlung', 'Album verändert'); if (Object.keys(prof().gold).length !== 5) fehler('Volle Sammlung', 'Boss macht kein Tier golden'); }
  /* Ersatz für früher doppelt vergebene Tiere: genau so viele, nur fehlende, nur einmal, auf zwei Geräten dieselben, Wiedersehen beim Globus zählen nicht */
  { const T = ANIMALS.filter(a => !a.w), los = (al, x) => { const P = neu(3); P.album = Object.assign({ '🦊': 1 }, al); Object.assign(P, x || {}); return P; }, pruef = (n, P, soll) => { const v = hat(P), L = tierErsatz(P); if (L.length !== soll) fehler('Ersatz', `${n}: ${L.length} statt ${soll}`); if (L.some(a => !a || v.has(a.e)) || new Set(L).size !== L.length) fehler('Ersatz', n + ': Tier schon da'); if (hat(P).size !== v.size + L.length) fehler('Ersatz', n + ': Album falsch'); if (tierErsatz(P).length) fehler('Ersatz', n + ': zweimal geschenkt'); return L; };
    pruef('nichts doppelt', los({ '🐕': 1 }), 0); pruef('vier doppelt', los({ '🐕': 1, '🐉': 5 }), 4); pruef('fast voll', los(Object.fromEntries(T.slice(0, -2).map(a => [a.e, 2]))), 2); pruef('voll', los(Object.fromEntries(T.map(a => [a.e, 2]))), 0);
    const [land, [m]] = Object.entries(LANDTIER).find(([, t]) => ZOOKEY[t[0]] && T.some(a => a.e === ZOOKEY[t[0]])), l2 = Object.keys(LANDTIER).find(k => k !== land && LANDTIER[k][0] === m), gl = { l: { [land]: { f: 2, r: 2 } }, t: {}, n: 9 }; if (l2) gl.l[l2] = { f: 2, r: 3 };
    pruef('Globus', los({ [ZOOKEY[m]]: l2 ? 2 : 1 }, { globus: gl }), 0); pruef('Globus und Runde', los({ [ZOOKEY[m]]: l2 ? 4 : 3 }, { globus: gl }), 2);
    const A = los({ '🐕': 1, '🐉': 4 }), B = JSON.parse(JSON.stringify(A)); tierErsatz(A); tierErsatz(B); if (Object.keys(A.album).sort().join() !== Object.keys(B.album).sort().join()) fehler('Ersatz', 'zwei Geräte schenken Verschiedenes'); delete B.ersatz; B.updated = Date.now() + 9e5; mergeIn({ [B.id]: B }); if (tierErsatz(prof()).length) fehler('Ersatz', 'nach Abgleich noch einmal');
    const P = los({ '🐕': 1, '🐉': 3 }); HOMESUB = null; renderHome(); showScreen('home'); await new Promise(r => setTimeout(r, 900)); if (document.querySelectorAll('.overlay .adoptopt').length !== 2) fehler('Ersatz', 'Karte fehlt'); document.querySelector('.overlay .bigbtn')?.click(); await new Promise(r => setTimeout(r, 900)); if (document.querySelector('.overlay')) fehler('Ersatz', 'Karte kommt wieder'); }
  /* Daten: jedes Tier hat eigenen Namen, eigene Figur, eigenes Zeichen */
  for (const [k, f] of [['Name', a => a.n], ['Zeichen', a => a.e.normalize().replace(/\ufe0f/g, '')], ['Figur', a => M3[a.e] && M3[a.e][0]]]) { const s = new Set(); ANIMALS.forEach(a => { const x = f(a); if (s.has(x)) fehler('Daten', k + ' doppelt: ' + x); s.add(x); }); }
  return { F, N };
});
await b.close(); console.log(erg.N); const f = Object.entries(erg.F); f.forEach(([k, n]) => console.log(`FEHLER ${n}×  ${k}`)); jsFehler.forEach(x => console.log('Fehler in der App:', x)); console.log(f.length || jsFehler.length ? 'Nicht bestanden' : 'Alles gut: kein Tier doppelt'); process.exit(f.length || jsFehler.length ? 1 : 0);
