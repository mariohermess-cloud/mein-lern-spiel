// Prüft die Spiel-Tickets und die Spielzeit: wie viele Tickets eine Runde bringt, was ein Spiel kostet, dass beim Abgleich zwischen Geräten nichts verschwindet
// oder doppelt kommt, und wann Augenpause und Feierabend beginnen.
// Aufruf (Playwright muss gefunden werden): python3 -m http.server 8123 &  dann  node tools/tickets-pruefen.mjs [http://localhost:8123/index.html]
import { createRequire } from 'module';
const URL_APP = process.argv[2] || 'http://localhost:8123/index.html';
const motor = createRequire(import.meta.url)('playwright')[process.env.MOTOR || 'chromium'], b = await motor.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }); p.setDefaultTimeout(5000); p.setDefaultNavigationTimeout(30000);
const fehler = []; p.on('pageerror', e => fehler.push('Fehler in der App: ' + e.message));
const gleich = (w, ist, soll) => { const ok = JSON.stringify(ist) === JSON.stringify(soll); console.log((ok ? 'ok      ' : 'FEHLER  ') + w + (ok ? '' : `: ${JSON.stringify(ist)} statt ${JSON.stringify(soll)}`)); if (!ok) fehler.push(w); };
const kind = (extra = {}) => p.evaluate(x => { document.querySelectorAll('.overlay').forEach(o => o.remove()); Object.assign(ST.settings, { sound: 'aus', autoread: 'aus', m3d: 'einfach' }); delete ST.settings.tagLimit; const P = newProfile('Test', 4, '🦊'); P.pet = { e: '🦊', name: 'Foxi', feeds: 0, born: todayStr() }; P.lvl0 = { ma: 1 }; Object.assign(P, x); ST.profiles = { [P.id]: P }; ST.active = P.id; ensureRewards(P); save(); renderHome(); showScreen('home'); }, extra);
const runde = (mode, opt) => p.evaluate(([m, o]) => { startRound(todayStr(), m, false, o); RUN.cur.res = RUN.cur.plan.map(t => ({ ok: true, solved: true, m: 0, s: t.s, sub: SKI[t.s].sub })); finishRound(); return [prof().tickets, document.querySelector('#scr-done .rt.c3').innerText.replace(/\s+/g, ' ').trim()]; }, [mode, opt]);
await p.goto(URL_APP); await p.waitForTimeout(600);

/* 1. Verdienen und ausgeben */
await kind(); const skill = await p.evaluate(() => skillsFor('ma', 4)[0].id);
gleich('Tagesrunde bringt drei', await runde('day'), [3, '🎟️ +3 Spiel-Tickets']);
gleich('Übungsrunde bringt eins', await runde('skill', { skill }), [4, '🎟️ +1 Spiel-Ticket']);
gleich('Boss bringt drei', (await runde('boss'))[0], 7);
await p.evaluate(() => { renderGames(); showScreen('games'); }); await p.locator('.gamecard[data-g="memory"]').click(); gleich('ein Spiel kostet eins', await p.evaluate(() => prof().tickets), 6);
await p.reload(); await p.waitForTimeout(600); gleich('nach dem Neustart gleich viele', await p.evaluate(() => prof().tickets), 6);
await kind({ tickets: 4 }); gleich('alter Spielstand behält seine Tickets', (await runde('day'))[0], 7);

/* 2. Abgleich, direkt gerechnet. Jedes Gerät hat seine eigene Kennung in ST.dev */
const erg = await p.evaluate(() => {
  const E = [], kopie = x => JSON.parse(JSON.stringify(x)), T = () => prof().tickets; let uhr = Date.now(); Date.now = () => (uhr += 1000);
  const neu = n => { const P = newProfile('Test', 4, '🦊'); ST.profiles = { [P.id]: P }; ST.active = P.id; ST.dev = 'a'; ensureRewards(P); if (n) ticketPlus(P, n); save(); return kopie(ST.profiles); };
  const auf = (dev, S) => { ST.dev = dev; ST.profiles = kopie(S); }, stand = () => kopie(ST.profiles), geben = n => { ticketPlus(prof(), n); save(); }, nehmen = () => { ticketMinus(prof()); save(); };
  { const alt = neu(1); geben(3); const A = stand(); auf('b', alt); nehmen(); const B = stand(); mergeIn(A); E.push(['A verdient 3, B verspielt 1: beides zählt', T(), 3]); mergeIn(A); mergeIn(B); E.push(['mehrfacher Abgleich ändert nichts', T(), 3]); auf('a', A); mergeIn(B); E.push(['das andere Gerät zeigt dasselbe', T(), 3]); }
  { const alt = neu(3); nehmen(); nehmen(); const A = stand(); auf('b', alt); save(); mergeIn(A); E.push(['verspielte Tickets kommen nicht zurück', T(), 1]); }
  { const alt = neu(3); nehmen(); mergeIn(alt); E.push(['alte Sicherung bringt nichts zurück', T(), 2]); }
  { const alt = neu(1); nehmen(); const A = stand(); auf('b', alt); nehmen(); mergeIn(A); E.push(['dasselbe Ticket zweimal verspielt: keine Schulden', T(), 0]); geben(3); E.push(['danach zählt die nächste Runde ganz', T(), 3]); }
  { neu(0); const P = prof(); delete P.tk; P.tickets = 5; const alt = stand(); geben(3); const A = stand(); auf('b', alt); save(); mergeIn(A); E.push(['Gerät mit altem Stand ohne Konto', T(), 8]); }
  { neu(0); const P = prof(); delete P.tk; P.tickets = 5; const alt = stand(); geben(3); const A = stand(); auf('b', alt); geben(3); mergeIn(A); E.push(['beide Geräte stellen selbst um', T(), 11]); }
  return E; });
erg.forEach(x => gleich(...x));

/* 3. Spielzeit und Pausen */
const tor = (grade, min, amStueck, limit) => p.evaluate(([g, m, s, l]) => { document.querySelectorAll('.overlay').forEach(o => o.remove()); const P = prof(); P.grade = g; if (l) ST.settings.tagLimit = l; else delete ST.settings.tagLimit; Object.assign(zeitHeute(P), { s: m * 60, p: s * 60, x: 0 }); renderGames(); const o = document.querySelector('.overlay'); return o ? (o.classList.contains('feier') ? 'Feierabend' : 'Augenpause') : 'frei'; }, [grade, min, amStueck, limit]);
await kind({ tickets: 2 });
for (const [g, m, s, l, soll] of [[4, 74, 5, 0, 'frei'], [4, 75, 5, 0, 'Feierabend'], [2, 44, 5, 0, 'frei'], [2, 45, 5, 0, 'Feierabend'], [4, 29, 29, 0, 'frei'], [4, 30, 30, 0, 'Augenpause'], [4, 30, 5, 30, 'Feierabend'], [4, 200, 5, 'aus', 'frei']]) gleich(`Klasse ${g}, ${m} Min. heute, ${s} am Stück${l ? ', Eltern: ' + l : ''}`, await tor(g, m, s, l), soll);
await tor(4, 80, 5, 0); gleich('Feierabend sagt, dass die Tickets bleiben', (await p.locator('.feier p').first().innerText()).includes('Deine 2 🎟️ warten auf dich.'), true);
await b.close(); console.log(fehler.length ? 'Nicht bestanden\n' + fehler.join('\n') : 'Alles gut: Tickets und Spielzeit stimmen'); process.exit(fehler.length ? 1 : 0);
