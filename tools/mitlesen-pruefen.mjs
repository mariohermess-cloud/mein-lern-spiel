// Prüft das Mitlesen (app/mitlesen.js): Zuordnung von Gesprochenem zu Geschriebenem und Wortzeiten aus Sprechpausen. Aufruf: node tools/mitlesen-pruefen.mjs
import { createRequire } from 'module';
const ML = createRequire(import.meta.url)('../app/mitlesen.js');
let fehler = 0; const gleich = (name, ist, soll) => { const a = JSON.stringify(ist), b = JSON.stringify(soll); if (a !== b) { fehler++; console.log('FEHLER', name, '\n  ist ', a, '\n  soll', b); } };
/* gesprochen, sichtbar, erwartet: Wort zu Wort, null = keine Marke */
const zu = (g, s) => { const W = ML.woerter(g), D = ML.woerter(s), Z = ML.zuordnen(W, D); return Z && W.map((w, i) => Z[i] ? D.slice(Z[i][0], Z[i][1] + 1).map(d => d.t).join(' ') : null); };
gleich('gleicher Text', zu('Der Fuchs schläft.', 'Tipp. Der Fuchs schläft. Und dann?'), ['Der', 'Fuchs', 'schläft']);
gleich('Rechnung', zu('Rechne 12 geteilt durch 3 gleich', 'Rechne 12 : 3 ='), ['Rechne', '12', ':', ':', '3', '=']);
gleich('Lücke', zu('Der Hund Lücke im Garten.', 'Der Hund ___ im Garten.'), ['Der', 'Hund', '___', 'im', 'Garten']);
gleich('anderer Text', zu('Verbinde die Paare.', 'Welches Tier legt Eier?'), null);
gleich('nicht zu sehen', zu('Ziege', 'Hör gut zu und schreibe das Wort.'), null);
gleich('andere Zahl', zu('Das Rezept braucht 200 Gramm Mehl', 'Das Rezept braucht 4 Stück Mehl'), ['Das', 'Rezept', 'braucht', null, null, 'Mehl']);
/* künstlicher Ton: 1 s Sprache, 0,5 s Pause, 1 s Sprache */
const rate = 8000, ton = new Float32Array(rate * 2.7); for (let i = 0; i < ton.length; i++) { const t = i / rate; if ((t > .1 && t < 1.1) || (t > 1.6 && t < 2.6)) ton[i] = .3 * Math.sin(t * 1400); }
const W = ML.woerter('Anna spielt gern. Hugo kocht viel.').map(w => ({ ...w, g: ML.gewicht(w.t) })), T = ML.zeiten(W, ML.pausen(ML.huelle(ton, rate)));
if (!T || Math.abs(T[0] - .1) > .03 || Math.abs(T[3] - 1.6) > .03 || T.some((t, i) => i && t <= T[i - 1])) { fehler++; console.log('FEHLER Wortzeiten', T); }
console.log(fehler ? fehler + ' Fehler' : 'Mitlesen: alles richtig'); process.exit(fehler ? 1 : 0);
