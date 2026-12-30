// Prüft, dass ein eingelöster Gutschein weg ist und weg bleibt: Knopf in der App, Neustart, zwei offene Fenster, Abgleich zwischen zwei Geräten, Sicherung laden,
// Bestätigung durch die Eltern. Und dass dabei kein Kind Gutscheine oder Erfahrung verliert.
// Aufruf (Playwright muss gefunden werden): python3 -m http.server 8123 &  dann  node tools/gutscheine-pruefen.mjs [http://localhost:8123/index.html]
import { createRequire } from 'module';
const URL_APP = process.argv[2] || 'http://localhost:8123/index.html';
const motor = createRequire(import.meta.url)('playwright')[process.env.MOTOR || 'chromium'], b = await motor.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 1100 }, reducedMotion: 'reduce' }), p = await ctx.newPage(); p.setDefaultTimeout(5000); p.setDefaultNavigationTimeout(30000);
const fehler = []; p.on('pageerror', e => fehler.push('Fehler in der App: ' + e.message));
const gleich = (w, ist, soll) => { const ok = JSON.stringify(ist) === JSON.stringify(soll); console.log((ok ? 'ok      ' : 'FEHLER  ') + w + (ok ? '' : `: ${JSON.stringify(ist)} statt ${JSON.stringify(soll)}`)); if (!ok) fehler.push(w); };
await p.goto(URL_APP); await p.waitForTimeout(600);

/* 1. Von Hand in der App: Belohnungen öffnen, einlösen, Anzeige und Neustart */
await p.evaluate(() => { ST.settings.sound = 'aus'; ST.settings.autoread = 'aus'; ST.settings.m3d = 'einfach'; const P = newProfile('Test', 3, '🦊'); P.pet = { e: '🦊', name: 'Foxi', feeds: 0, born: todayStr() }; P.lvl0 = { ma: 1 }; ST.profiles = { [P.id]: P }; ST.active = P.id; ensureRewards(P); earn(P, 460); save(); renderHome(); showScreen('home'); homeSub('rew'); });
const knopf = () => p.locator('.rewbtn', { hasText: 'Gutschein' }).innerText().then(t => t.replace(/\s+/g, ' ').trim());
gleich('vorher drei frei', await knopf(), '🎫 3 Gutscheine frei!');
for (const soll of ['🎫 2 Gutscheine frei!', '🎫 1 Gutschein frei!', '🎫 Gutschein in 140 ⚡']) { await p.locator('.rewbtn', { hasText: 'Gutschein' }).click(); await p.locator('.overlay .bigbtn').first().click(); gleich('nach dem Einlösen', await knopf(), soll); }
gleich('Münzen bleiben', await p.evaluate(() => prof().coins), 460);
await p.reload(); await p.waitForTimeout(600); gleich('nach dem Neustart', await p.evaluate(() => vouchers(prof()).free), 0);

/* App zweimal offen auf demselben Gerät: Fenster 2 kennt den alten Stand und speichert nach dem Einlösen in Fenster 1 */
await p.evaluate(() => { earn(prof(), 300); save(); }); const p2 = await ctx.newPage(); await p2.goto(URL_APP); await p2.waitForTimeout(600); const vorher = await p2.evaluate(() => vouchers(prof()).free);
await p.evaluate(() => redeem(prof(), ['🍦', 'Ein Eis'])); await p2.waitForTimeout(300); await p2.evaluate(() => { earn(prof(), 1); save(); }); await p2.close(); await p.reload(); await p.waitForTimeout(600);
gleich('zweites Fenster holt den Gutschein nicht zurück', [vorher, await p.evaluate(() => vouchers(prof()).free)], [2, 1]);

/* 2. Regeln, direkt gerechnet */
const erg = await p.evaluate(() => {
  const E = [], kopie = x => JSON.parse(JSON.stringify(x)), r = ['🍦', 'Ein Eis']; window.confetti = () => {}; let uhr = Date.now(); Date.now = () => (uhr += 1000);
  const neu = xp => { const P = newProfile('Test', 3, '🦊'); P.lvl0 = { ma: 1 }; ST.profiles = { [P.id]: P }; ST.active = P.id; ensureRewards(P); earn(P, xp); save(); return P; }, auf = S => { ST.profiles = kopie(S); return prof(); };
  /* Gerät A löst ein, Gerät B hat noch den alten Stand und speichert später */
  { neu(460); const alt = kopie(ST.profiles); redeem(prof(), r); const A = kopie(ST.profiles); let P = auf(alt); earn(P, 20); save(); mergeIn(kopie(A)); E.push(['zwei Geräte: eingelöst bleibt eingelöst', vouchers(prof()).free, 2]); E.push(['zwei Geräte: Eltern sehen den Gutschein', prof().redeemed.length, 1]); mergeIn(kopie(A)); mergeIn(kopie(A)); E.push(['zwei Geräte: mehrfacher Abgleich ändert nichts', [vouchers(prof()).free, prof().redeemed.length, prof().xp], [2, 1, 480]]);
    const B = kopie(ST.profiles); auf(A); mergeIn(kopie(B)); E.push(['zwei Geräte: das andere Gerät zeigt dasselbe', [vouchers(prof()).free, prof().redeemed.length], [2, 1]]); }
  /* beide lösen ohne Verbindung einen ein */
  { neu(460); const alt = kopie(ST.profiles); redeem(prof(), r); const A = kopie(ST.profiles); auf(alt); redeem(prof(), r); mergeIn(kopie(A)); E.push(['beide lösen ein: beide zählen', [vouchers(prof()).free, prof().redeemed.length], [1, 2]]); }
  /* A verdient und löst ein, B hat weniger Erfahrung und speichert später: der nächste Gutschein darf nicht weiter weg rücken */
  { neu(140); const alt = kopie(ST.profiles); earn(prof(), 20); redeem(prof(), r); const A = kopie(ST.profiles); auf(alt); save(); mergeIn(kopie(A)); E.push(['Erfahrung wird beim Abgleich nie weniger', [prof().xp, vouchers(prof()).free, vouchers(prof()).next], [160, 0, 140]]); }
  /* Eltern bestätigen beim Kind, das gerade nicht dran ist */
  { const P = neu(160), Q = newProfile('Zweites', 2, '🐶'); ensureRewards(Q); ST.profiles[Q.id] = Q; redeem(P, r); const alt = kopie(ST.profiles); ST.active = Q.id; const box = document.createElement('div'); elWartet(box); box.querySelector('.softbtn').click(); alt[P.id].updated = Date.now(); mergeIn(kopie(alt)); E.push(['bestätigt bleibt bestätigt', ST.profiles[P.id].redeemed.map(x => x.ok), [true]]); }
  /* alte Sicherung laden */
  { neu(460); const alt = kopie(ST.profiles); redeem(prof(), r); mergeIn(alt); E.push(['alte Sicherung geladen', vouchers(prof()).free, 2]); }
  /* alter Spielstand, in dem schon ein Eintrag verloren ging: nichts wird schlechter */
  { const P = neu(460); P.vUsed = 2; P.redeemed = [{ e: '🍦', n: 'Ein Eis', at: 5, ok: true }]; const S = kopie(ST.profiles); mergeIn(S); E.push(['alter Stand bleibt', [vouchers(prof()).free, prof().redeemed.length, prof().coins], [1, 1, 460]]); }
  return E; });
erg.forEach(x => gleich(...x));
await b.close(); console.log(fehler.length ? 'Nicht bestanden' : 'Alles gut: eingelöste Gutscheine sind weg und bleiben weg'); process.exit(fehler.length ? 1 : 0);
