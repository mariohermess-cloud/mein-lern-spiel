// Steuert Apples Safari im iPad- und iPhone-Simulator. Kann nur, was seiten-pruefen.mjs braucht, und heißt dort wie bei Playwright. Braucht macOS mit Xcode.
// Safari wird nur geöffnet; danach holt sich die Seite ihre Aufträge selbst beim Server in alles-pruefen.mjs ab. safaridriver stürzte auf den Macs von GitHub ab.
import { execFileSync } from 'child_process';
const T0 = Date.now(), sag = t => console.log(`[${Math.round((Date.now() - T0) / 1000)} s] ${t}`), warte = ms => new Promise(r => setTimeout(r, ms)), simctl = (...a) => execFileSync('xcrun', ['simctl', ...a], { encoding: 'utf8', timeout: 6e5, stdio: ['ignore', 'pipe', 'pipe'] });
/* neuestes iOS, das ein iPad und ein iPhone hat; möglichst schlichte Geräte */
export function geraete() { const L = Object.entries(JSON.parse(simctl('list', 'devices', 'available', '-j')).devices).filter(([k]) => k.includes('.iOS-')).map(([k, d]) => ({ v: k.split('.iOS-')[1].split('-').map(Number), d })).sort((a, b) => b.v[0] - a.v[0] || b.v[1] - a.v[1]);
  for (const { v, d } of L) { const pad = d.find(x => /^iPad \(/.test(x.name)) || d.find(x => /^iPad/.test(x.name)), tel = d.find(x => /^iPhone \d+e?$/.test(x.name)) || d.find(x => /^iPhone/.test(x.name)); if (pad && tel) return [pad, tel].filter(x => x.name.startsWith(process.env.GERAET || '')).map(x => ({ id: x.udid, name: `${x.name}, iOS ${v.join('.')}` })); } throw new Error('Kein iPad- und iPhone-Simulator gefunden'); }
export async function starte(geraet, url) {
  const ruf = async (b, zeit = 12e4) => { const r = await (await fetch(new URL('/__ruf', url), { method: 'POST', body: JSON.stringify(b), signal: AbortSignal.timeout(zeit) }).catch(e => { throw new Error(e.name === 'TimeoutError' ? `Seite antwortet nach ${zeit / 1000} s nicht` : e.message); })).json(); if (r.f) throw new Error(r.f); return r.w; };
  sag(`${geraet.name} startet`); simctl('bootstatus', geraet.id, '-b'); sag('gestartet, Safari öffnet den Lern-Zoo'); 
  /* gleich nach dem Start ist der Simulator noch so beschäftigt, dass Safari oft erst beim zweiten oder dritten Mal aufgeht */
  for (let i = 1; ; i++) try { try { simctl('openurl', geraet.id, url); } catch (e) { sag('Safari noch nicht bereit'); } await ruf({ da: 1 }, 6e4); break; } catch (e) { if (i === 8) throw e; sag(`Versuch ${i}: ${e.message}`); }
  sag('Lern-Zoo ist offen');
  const hoerer = [], evaluate = (fn, arg) => ruf({ c: `(${fn})(${JSON.stringify(arg ?? null)})` }), holen = async () => { for (const f of await evaluate(() => (window.__fehler || []).splice(0))) hoerer.forEach(h => h({ message: f })); };
  return { version: await evaluate(() => (/Version\/([\d.]+)/.exec(navigator.userAgent) || [])[1] + ', ' + innerWidth + '×' + innerHeight), seite: { evaluate, on: (was, h) => { if (was === 'pageerror') hoerer.push(h); }, waitForTimeout: async ms => { await warte(ms); await holen(); }, goto: u => ruf({ geh: u }),
    waitForFunction: async (fn, arg, { timeout }) => { const ende = Date.now() + timeout; while (Date.now() < ende) { if (await evaluate(fn, arg)) return; await warte(500); } throw new Error('Zeit abgelaufen'); }, screenshot: async ({ path }) => { simctl('io', geraet.id, 'screenshot', path); } },
    ende: async () => { simctl('shutdown', geraet.id); } };
}
