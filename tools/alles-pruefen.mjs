// Startet alle Prüfungen (tools/**/*pruefen.mjs) und fasst das Ergebnis zusammen. Neue Prüfskripte laufen von selbst mit. Den Server bringt es selbst mit.
// Aufruf: node tools/alles-pruefen.mjs [chromium|webkit|simulator]   (Simulator nur auf einem der beiden Geräte: GERAET=iPad oder GERAET=iPhone davor)
//   chromium   alles, Voreinstellung
//   webkit     alles, was einen Browser braucht, im Safari-Motor von Playwright
//   simulator  nur seiten-pruefen.mjs in Apples Safari auf iPad und iPhone, geht nur auf einem Mac mit Xcode (siehe simulator.mjs)
// Einmalig vorher: npm install --no-save playwright@1.66.1 && npx playwright install --with-deps chromium webkit
import fs from 'fs'; import http from 'http'; import os from 'os'; import path from 'path'; import { spawn } from 'child_process'; import { fileURLToPath } from 'url';
const W = fileURLToPath(new URL('..', import.meta.url)), motor = process.argv[2] || 'chromium'; if (!['chromium', 'webkit', 'simulator'].includes(motor)) { console.log('Unbekannter Browser: ' + motor); process.exit(2); }

const ART = { html: 'text/html; charset=utf-8', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', woff2: 'font/woff2', wasm: 'application/wasm', mp3: 'audio/mpeg' };
/* Safari im Simulator lässt sich nicht von außen steuern. Deshalb holt sich dort jede Seite ihre Aufträge selbst beim Server ab (/__auftrag), führt sie aus und schickt das Ergebnis zurück (/__antwort).
   Aufträge gibt simulator.mjs über /__ruf: {c: Programmtext} ausführen, {geh: Adresse} öffnen, {da: 1} auf die erste Seite warten. Fehler der Seite sammelt window.__fehler. */
const STUECK = `<script>(()=>{ const F=window.__fehler=[], id=Math.random().toString(36).slice(2);
addEventListener("error",e=>{ if(e.message) F.push(e.message); else if(e.target&&(e.target.src||e.target.href)) F.push("Datei fehlt: "+(e.target.src||e.target.href)); },true); addEventListener("unhandledrejection",e=>F.push(String(e.reason&&e.reason.message||e.reason)));
const G=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(...a){ if(!this.__horcht){ this.__horcht=1; this.addEventListener("webglcontextlost",()=>{ window.__grafikWeg=(window.__grafikWeg||0)+1; }); } return G.apply(this,a); };
/* POST, sonst antwortet der Offline-Speicher (sw.js) mit einem alten Auftrag */
addEventListener("load",async()=>{ for(;;) try{ const a=await (await fetch("/__auftrag?id="+id,{method:"POST"})).json(); if(a.geh){ location.href=a.geh; return; } if(!a.c) continue; let r; try{ const w=await (0,eval)(a.c); r={w:w===undefined?null:w}; }catch(e){ r={f:String(e&&e.message||e)}; } await fetch("/__antwort",{method:"POST",body:JSON.stringify(r)}); }catch(e){ await new Promise(r=>setTimeout(r,300)); } }); })();</script>`;
let RUF = null, SEITE = null, alteSeite = '';   // offener Auftrag; Seite, die gerade auf einen wartet
const json = (a, o) => { a.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); a.end(JSON.stringify(o)); }, verteile = () => { if (!RUF || !SEITE) return; const { b, a } = RUF, S = SEITE;
  if (b.da || (b.geh && RUF.los)) { if (S.id === alteSeite) return; RUF = null; return json(a, { w: null }); } if (RUF.los) return; RUF.los = true; alteSeite = S.id; SEITE = null; json(S.a, b); };
const funk = (q, a, u) => { if (u.pathname === '/__auftrag') { const S = SEITE = { id: u.searchParams.get('id'), a }; a.on('close', () => { if (SEITE === S) SEITE = null; }); setTimeout(() => { if (SEITE === S) { SEITE = null; json(a, {}); } }, 20000); return verteile(); }
  let s = ''; q.on('data', d => { s += d; }); q.on('end', () => { const b = JSON.parse(s); if (u.pathname === '/__ruf') { RUF = { b, a }; return verteile(); } json(a, {}); if (RUF && RUF.b.c) { const R = RUF; RUF = null; json(R.a, b); } }); };
const server = http.createServer((q, a) => { const u = new URL(q.url, 'http://x'); if (motor === 'simulator' && u.pathname.startsWith('/__')) return funk(q, a, u); let f = path.join(W, decodeURIComponent(u.pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e || !f.startsWith(W)) { a.writeHead(404); return a.end(); } const art = f.split('.').pop(); if (motor === 'simulator' && art === 'html') d = Buffer.from(String(d).replace(/<head[^>]*>/i, m => m + STUECK)); a.writeHead(200, { 'Content-Type': ART[art] || 'application/octet-stream', 'Content-Length': d.length, 'Cache-Control': 'no-store' }); a.end(d); }); });
await new Promise(r => server.listen(0, 'localhost', r)); const URL_APP = `http://localhost:${server.address().port}/index.html`;

const T = path.join(W, 'tools'), alle = fs.readdirSync(T, { recursive: true }).map(String).filter(f => /pruefen\.mjs$/.test(f) && !/alles-pruefen|node_modules/.test(f)).sort(), text = f => fs.readFileSync(path.join(T, f), 'utf8');
const dran = alle.filter(f => motor === 'chromium' || (motor === 'webkit' ? text(f).includes('process.env.MOTOR') : f === 'seiten-pruefen.mjs')), aus = [];
/* Bei Zeitüberschreitung die ganze Prozessgruppe beenden, sonst halten Browser den Lauf offen.
   URL nur an Skripte geben, die eine erwarten: klavier/pruefen.mjs versteht sein erstes Wort anders */
const lauf = f => new Promise(r => { const t0 = Date.now(), k = spawn(process.execPath, [path.join(T, f), ...(text(f).includes('localhost:8123') ? [URL_APP] : [])], { cwd: W, env: { ...process.env, MOTOR: motor }, detached: true }); let s = '', zeit = false; const uhr = setTimeout(() => { zeit = true; try { process.kill(-k.pid, 'SIGKILL'); } catch (e) { k.kill('SIGKILL'); } }, motor === 'simulator' ? 28 * 6e4 : 5 * 6e4);
  k.stdout.on('data', d => { s += d; if (motor === 'simulator') process.stdout.write(d); }); k.stderr.on('data', d => { s += d; }); k.on('close', code => { clearTimeout(uhr); const ok = code === 0; aus.push({ f, ok }); console.log(`${ok ? 'bestanden ' : 'NICHT BESTANDEN '} ${f}, ${Math.round((Date.now() - t0) / 1000)} s`); if (!ok) { const Z = s.trim().split('\n').filter(z => !/^ok /.test(z)); if (zeit) Z.push('Nach 5 Minuten (Simulator: 28) abgebrochen.'); console.log(Z.slice(0, 60).map(z => '    ' + z).join('\n')); aus.at(-1).z = Z.slice(0, 60); } r(); }); });
/* zwei gleichzeitig: schneller, aber ohne dass sich die Browser gegenseitig ausbremsen */
const reihe = [...dran]; await Promise.all(Array.from({ length: Math.min(2, os.cpus().length) }, async () => { while (reihe.length) await lauf(reihe.shift()); }));
server.close(); server.closeAllConnections(); const schlecht = aus.filter(x => !x.ok), NAME = { chromium: 'Chrome', webkit: 'Safari-Motor', simulator: `Safari auf ${process.env.GERAET || 'iPad und iPhone'} (Simulator)` }[motor], fazit = !dran.length ? 'Keine Prüfung gefunden' : schlecht.length ? `${schlecht.length} von ${dran.length} Prüfungen nicht bestanden` : `Alle ${dran.length} Prüfungen bestanden`; console.log(`\n${NAME}: ${fazit}`);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${NAME}: ${fazit}\n\n` + schlecht.map(x => `**${x.f}**\n\n\`\`\`\n${x.z.join('\n')}\n\`\`\`\n`).join('\n'));
process.exit(schlecht.length || !dran.length ? 1 : 0);
