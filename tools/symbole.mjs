// Baut symbole/symbole.js aus den Phosphor-Zeichen (MIT, https://phosphoricons.com). Neues Zeichen: Namen in NAMEN ergänzen und neu bauen.
// Aufruf: npm pack @phosphor-icons/core und entpacken, dann: node tools/symbole.mjs pfad/zu/package/assets
import fs from 'fs';
const NAMEN = 'play x dice-five speaker-high speaker-slash users-three flame coins sun-horizon books paw-print game-controller caret-right caret-left caret-down magnifying-glass cards piano-keys math-operations globe-hemisphere-west map-trifold calendar-dots leaf brain book-open translate chats-circle first-aid-kit barbell gift medal t-shirt trophy house-line user-circle gear-six check lightbulb arrows-left-right question lock-simple tree hand-heart backpack timer lightning squares-four flask chart-line-up note-pencil binoculars bell ticket seal-check users pencil-simple arrow-counter-clockwise shield-check phone heartbeat crown-simple plus star music-notes target guitar camera microphone ear metronome eye wrench dots-three trash repeat device-mobile rocket-launch arrow-right hourglass-medium plugs headphones printer pause minus desktop crane gear robot pipe-wrench car hammer briefcase storefront bread mountains fish lighthouse radio bone key feather boat elevator tent heart bookmark-simple text-aa certificate download-simple upload-simple chat-teardrop-text'.split(' ');
const D = process.argv[2], teil = (n, w) => { const s = fs.readFileSync(`${D}/${w}/${n}${w === 'regular' ? '' : '-' + w}.svg`, 'utf8'), p = [...s.matchAll(/<path d="([^"]+)"/g)].map(m => m[1]).join(''); if (!p || /<(?!svg|path|\/svg)/.test(s)) throw new Error('unerwartet: ' + n); return p; };
const o = {}; for (const n of NAMEN) o[n] = [teil(n, 'bold'), teil(n, 'fill')];
fs.writeFileSync(new URL('../symbole/symbole.js', import.meta.url), `/* Zeichen: Phosphor Icons 2.1.1, MIT, Copyright (c) 2023 Phosphor Icons, siehe THIRD-PARTY-LICENSES.md. Erzeugt mit tools/symbole.mjs: [Umriss, gefüllt] */
const SYM=${JSON.stringify(o)};
/* sym("play") = Umriss, sym("play",1) = gefüllt. Farbe und Größe kommen aus dem CSS. */
function sym(n,voll,cls){ const p=SYM[n]; return p?\`<svg class="sym\${cls?" "+cls:""}" viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="\${p[voll?1:0]}"/></svg>\`:""; }
`);
console.log(Object.keys(o).length, 'Zeichen');
