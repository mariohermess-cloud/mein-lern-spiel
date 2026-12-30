// Steuert Apples Safari im iPad- und iPhone-Simulator über safaridriver. Kann nur, was seiten-pruefen.mjs braucht, und heißt dort wie bei Playwright.
// Braucht macOS mit Xcode und einmal „sudo safaridriver --enable“. Fehler der Seite kommen aus window.__fehler (Sammler in alles-pruefen.mjs).
import { spawn, execFileSync } from 'child_process';
const T0 = Date.now(), sag = t => console.log(`[${Math.round((Date.now() - T0) / 1000)} s] ${t}`), PORT = 4723, warte = ms => new Promise(r => setTimeout(r, ms)), simctl = (...a) => execFileSync('xcrun', ['simctl', ...a], { encoding: 'utf8', timeout: 6e5 });
const ruf = async (m, weg, body, zeit = 12e4) => { const r = await fetch(`http://localhost:${PORT}${weg}`, { method: m, body: body ? JSON.stringify(body) : undefined, headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(zeit) }), j = await r.json(); if (!r.ok) throw new Error(`${j.value.error}: ${j.value.message}`); return j.value; };
/* neuestes iOS, das ein iPad und ein iPhone hat; möglichst schlichte Geräte */
export function geraete() { const L = Object.entries(JSON.parse(simctl('list', 'devices', 'available', '-j')).devices).filter(([k]) => k.includes('.iOS-')).map(([k, d]) => ({ v: k.split('.iOS-')[1].split('-').map(Number), d })).sort((a, b) => b.v[0] - a.v[0] || b.v[1] - a.v[1]);
  for (const { v, d } of L) { const pad = d.find(x => /^iPad \(/.test(x.name)) || d.find(x => /^iPad/.test(x.name)), tel = d.find(x => /^iPhone \d+e?$/.test(x.name)) || d.find(x => /^iPhone/.test(x.name)); if (pad && tel) return [pad, tel].map(x => ({ id: x.udid, name: `${x.name}, iOS ${v.join('.')}` })); } throw new Error('Kein iPad- und iPhone-Simulator gefunden'); }
export async function starte(geraet) {
  sag(`${geraet.name} startet`); simctl('bootstatus', geraet.id, '-b'); sag('gestartet');
  /* Safari einmal vorher öffnen: der allererste Start dauert auf den GitHub-Macs lange und lässt sonst die Verbindung scheitern */
  try { simctl('openurl', geraet.id, 'http://localhost/'); } catch (e) { sag('Safari öffnen: ' + e.message.split('\n')[0]); } await warte(20000);
  const treiber = spawn('safaridriver', ['--port', String(PORT)], { stdio: 'inherit' }); await warte(2000); let s;
  for (let i = 1; !s; i++) try { sag(`Safari wird verbunden, Versuch ${i}`); s = await ruf('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'Safari', platformName: 'iOS', 'safari:useSimulator': true, 'safari:deviceUDID': geraet.id } } }, 18e4); } catch (e) { sag('nicht verbunden: ' + e.message); if (i === 2) { treiber.kill(); throw e; } await warte(5000); }
  const S = '/session/' + s.sessionId; sag('Safari verbunden'); await ruf('POST', S + '/timeouts', { script: 6e4, pageLoad: 12e4 });
  const hoerer = [], evaluate = async (fn, arg) => { const r = await ruf('POST', S + '/execute/async', { script: `const fertig=arguments[arguments.length-1],arg=arguments[0]; Promise.resolve().then(()=>(${fn})(arg)).then(w=>fertig({w:w===undefined?null:w}),e=>fertig({f:String(e&&e.message||e)}));`, args: [arg ?? null] }); if (r.f) throw new Error(r.f); return r.w; };
  const holen = async () => { for (const f of await evaluate(() => (window.__fehler || []).splice(0))) hoerer.forEach(h => h({ message: f })); };
  return { version: s.capabilities.browserVersion, seite: { evaluate, on: (was, h) => { if (was === 'pageerror') hoerer.push(h); }, waitForTimeout: async ms => { await warte(ms); await holen(); },
    goto: async u => { await ruf('POST', S + '/url', { url: u }); if (!await evaluate(() => Array.isArray(window.__fehler))) throw new Error('Fehler-Sammler fehlt, bitte über alles-pruefen.mjs starten'); },
    waitForFunction: async (fn, arg, { timeout }) => { const ende = Date.now() + timeout; while (Date.now() < ende) { if (await evaluate(new Function('a', `return !!(${fn})(a)`), arg)) return; await warte(500); } throw new Error('Zeit abgelaufen'); },
    screenshot: async ({ path }) => { simctl('io', geraet.id, 'screenshot', path); } },
    ende: async () => { await ruf('DELETE', S).catch(() => {}); treiber.kill(); simctl('shutdown', geraet.id); } };
}
