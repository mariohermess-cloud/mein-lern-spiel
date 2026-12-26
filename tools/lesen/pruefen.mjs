// Prüft die Geschichten in lesen/texte: Aufbau, Fragen, Bilder, Länge. Aufruf: node tools/lesen/pruefen.mjs
import fs from 'fs';
import vm from 'vm';
const W = new URL('../../', import.meta.url), lies = p => fs.readFileSync(new URL(p, W), 'utf8'), da = p => fs.existsSync(new URL(p, W));
const dateien = [...lies('lesen/index.html').matchAll(/src="(texte\/[^"]+)"/g)].map(m => m[1]), ordner = fs.readdirSync(new URL('lesen/texte', W)).map(f => 'texte/' + f);
const c = vm.createContext({}); let fehler = 0; const F = (id, t) => { fehler++; console.log('FEHLER', id, t); };
ordner.filter(f => !dateien.includes(f)).forEach(f => F(f, 'fehlt in lesen/index.html'));
vm.runInContext(lies('symbole/symbole.js') + lies('lesen/bibliothek.js') + dateien.map(f => lies('lesen/' + f)).join('\n') + '\nthis.G=GESCHICHTEN;this.A=ARTEN;this.S=SYM;this.w=woerter;', c);
const sw = lies('sw.js'), ids = new Set(), stufen = {}; let fragen = 0, laengste = 0, mc = 0;
for (const f of ['bibliothek.js', ...dateien]) if (!sw.includes(`"./lesen/${f}"`)) F(f, 'fehlt in sw.js');
for (const g of c.G) {
  if (ids.has(g.id)) F(g.id, 'id doppelt'); ids.add(g.id);
  if (!c.A[g.art]) F(g.id, 'unbekannte Art ' + g.art);
  const b = g.bild, emoji = /\p{Extended_Pictographic}/u.test(b) && `symbole/3d/${[...b].filter(x => x !== '\ufe0f').map(x => x.codePointAt(0).toString(16)).join('-')}.webp`;
  if (!(emoji ? da(emoji) : c.S[b] || da(`tiere/echt/${b}.webp`))) F(g.id, 'Bild fehlt: ' + b);
  if (g.f.length < 5) F(g.id, 'zu wenige Fragen');
  [1, 2, 3, 4].forEach(k => { if (!g.f.some(f => f.k === k)) F(g.id, 'keine Frage der Art ' + k); });
  g.f.forEach(f => { fragen++; mc++; if (!(f.p >= 0 && f.p < g.x.length)) F(g.id, 'Absatz falsch: ' + f.q); if (f.x.length < 2 || !f.a) F(g.id, 'Antworten fehlen: ' + f.q); if (new Set([f.a, ...f.x]).size !== f.x.length + 1) F(g.id, 'Antwort doppelt: ' + f.q); if (f.x.every(x => f.a.length > x.length + 3)) laengste++; if (f.x.every(x => f.a.length > x.length * 1.5 + 4)) console.log('Hinweis: richtige Antwort viel länger', g.id, '|', f.q, '|', f.a, '|', f.x.join(' / ')); });
  if (g.r) { fragen++; if (g.r.length !== 4) F(g.id, 'Reihenfolge braucht vier Teile'); }
  if (/["']/.test(g.x.join(' '))) F(g.id, 'gerade Anführungszeichen');
  const k = g.l + g.st; (stufen[k] = stufen[k] || []).push(c.w(g));
}
for (const [k, L] of Object.entries(stufen)) console.log(k.padEnd(4), String(L.length).padStart(2), 'Texte, Wörter', Math.min(...L), 'bis', Math.max(...L));
console.log(c.G.length, 'Geschichten,', fragen, 'Fragen, richtige Antwort deutlich am längsten:', Math.round(laengste / mc * 100) + ' %');
process.exit(fehler ? 1 : 0);
