// Prüft Lizenz, Impressum und Datenschutz:
// 1. LICENSE, README und DATENSCHUTZ.md enthalten die nötigen Stichwörter. Ob der Inhalt stimmt, prüft das nicht.
// 2. Impressum: leer unsichtbar, ausgefüllt vor und hinter der Rechenaufgabe zu sehen, in allen Sprachen, Werte unverändert.
// 3. Weg eines neuen Besuchers ohne Person: Startseite, Impressum. Der Datenschutztext der App nennt in jeder Sprache alle Punkte.
// 4. Löschen lässt genau das stehen, was der Datenschutztext sagt, auch mit GitHub-Abgleich (nachgestellt).
// 5. Ein vorhandener Spielstand bleibt gleich. Startseite, Elternbereich, Lesen, Klavier, Labor und Stimmhilfe fragen keinen fremden Server.
// Mit --tabelle kommt die gemessene Lösch-Tabelle für DATENSCHUTZ.md heraus.
// Am Ende steht, welche Angaben im Impressum noch fehlen. Das ist kein Fehler.
// Aufruf (Playwright muss gefunden werden): python3 -m http.server 8123 &  dann  node tools/recht-pruefen.mjs [http://localhost:8123/index.html]
import fs from 'fs';
import { createRequire } from 'module';
const URL_APP = process.argv.slice(2).find(x => /^http/.test(x)) || 'http://localhost:8123/index.html', lies = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
let fehler = 0; const pruef = (w, ok, mehr = '') => { console.log((ok ? 'ok      ' : 'FEHLER  ') + w + (ok ? '' : ' ' + mehr)); if (!ok) fehler++; };

/* 1. Texte */
const L = lies('LICENSE'), R = lies('README.md'), D = lies('DATENSCHUTZ.md');
pruef('LICENSE behält alle Rechte vor und erteilt keine MIT-Erlaubnis', /Alle Rechte vorbehalten/.test(L) && !/Permission is hereby granted/.test(L));
pruef('LICENSE nimmt fremde Bestandteile und alte Fassungen aus', /THIRD-PARTY-LICENSES\.md/.test(L) && /Frühere Fassungen, deren Datei LICENSE den Text der MIT-Lizenz enthält/.test(L));
pruef('README nennt dieselbe Lizenz', /^Lizenz: Alle Rechte vorbehalten/m.test(R) && !/^Lizenz: MIT/m.test(R));
{ const W = new URL('../', import.meta.url), rest = fs.readdirSync(W, { recursive: true }).filter(f => /\.(md|js|mjs|json|html|css|webmanifest)$/.test(f) && !/(^|\/)(node_modules|\.git|\.autoharness|katex|ocr|ort)\//.test(f) && !/CREDITS\.md$/.test(f) && /^\s*(Lizenz|License): ?MIT\b|"license"\s*:\s*"MIT"/m.test(fs.readFileSync(new URL(f, W), 'utf8'))); pruef('keine eigene Datei nennt noch MIT als Lizenz der App', !rest.length, rest.join(', ')); }
const art13 = ['verantwortlich', 'Rechtsgrundlage', 'Wie lange', 'USA', 'Auskunft', 'Berichtigung', 'Löschung', 'Einschränkung', 'Übertragung', 'Widerspruch', 'widerrufen', 'CNPD', 'Niemand muss etwas angeben', 'automatische Entscheidung', '30 Tage'].filter(x => !D.includes(x));
pruef('DATENSCHUTZ.md: Stichwort zu jedem Punkt aus Art. 13 DSGVO vorhanden', !art13.length, art13.join(', '));

/* 2. Impressum */
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 664 }, serviceWorkers: 'block', reducedMotion: 'reduce' }), p = await c.newPage(), fremd = new Set(), eigen = new URL(URL_APP).origin;
c.on('request', r => { const u = new URL(r.url()); if (/^http/.test(u.protocol) && u.origin !== eigen) fremd.add(u.origin); }); p.on('pageerror', e => pruef('App läuft ohne Fehler', false, e.message));
await p.goto(URL_APP); await p.waitForTimeout(600);
const stand = await p.evaluate(() => { ST.settings.sound = 'aus'; const P = newProfile('Test', 3, '🦊'); P.coins = 77; P.pet = { e: '🐱', name: 'Mimi', feeds: 0, born: todayStr() }; ST.profiles = { [P.id]: P }; ST.active = P.id; ensureRewards(P); save(); return JSON.stringify({ ...prof(), updated: 0 }); });
const ECHT = await p.evaluate(() => ({ ...IMPRINT })), PROBE = { marke: 'Probe-Name', name: 'Test <Muster> & Söhne', anschrift: 'Teststraße 1\nL-0000 Testort', telefon: '+352 00 00 00', mail: 'test@example.org', genehmigung: '0000000/0', rcs: 'A000000', ust: 'LU00000000' };
const zeig = (sprache, offen, werte) => p.evaluate(async ([s, o, w]) => { Object.assign(IMPRINT, w); ST.settings.elspr = s; PARENT_OK = o; ELP = o ? 'recht' : null; showScreen('parents'); renderParents(); await new Promise(r => setTimeout(r, 400)); const S = document.getElementById('scr-parents'); S.querySelectorAll('details').forEach(d => { d.open = true; });
  return { werte: Object.fromEntries([...S.querySelectorAll('[data-feld]')].map(e => [e.dataset.feld, e.innerText])), titel: [...S.querySelectorAll('[data-feld]')].map(e => e.parentElement.querySelector('b').textContent), sichtbar: [...S.querySelectorAll('[data-feld]')].every(e => e.getClientRects().length > 0), text: S.innerText, breit: document.documentElement.scrollWidth > innerWidth }; }, [sprache, offen, werte]);
const LEER = Object.fromEntries(Object.keys(PROBE).map(k => [k, k === 'marke' ? 'Lern-Zoo' : '']));
for (const o of [false, true]) { const z = await zeig('de', o, LEER); pruef(`leer: kein Impressum ${o ? 'hinter' : 'vor'} der Rechenaufgabe`, !Object.keys(z.werte).length && !/Impressum/.test(z.text)); }
const de = (await zeig('de', true, PROBE)).titel;
for (const s of ['de', 'fr', 'pt', 'en']) for (const o of [false, true]) { const z = await zeig(s, o, PROBE), wo = `${s}, ${o ? 'hinter' : 'vor'} der Rechenaufgabe`;
  pruef(`ausgefüllt (${wo}): alle Angaben sichtbar und unverändert`, z.sichtbar && !z.breit && JSON.stringify(z.werte) === JSON.stringify(PROBE), JSON.stringify(z.werte));
  pruef(`Beschriftung und Rechte übersetzt (${wo})`, /CNPD/.test(z.text) && (s === 'de' || (!/Eure Rechte|Warum das erlaubt ist|Löschen:/.test(z.text) && !z.titel.some(t => ['Handelsname', 'Anbieter', 'Anschrift', 'Niederlassungsgenehmigung', 'Umsatzsteuer-Nummer'].includes(t)))), z.titel.join(' | ')); }
pruef('acht Felder', de.length === 8, String(de.length));
{ const z = await zeig('de', false, { ...LEER, name: 'Nur Name' }); pruef('leere Felder fehlen', JSON.stringify(z.werte) === JSON.stringify({ marke: 'Lern-Zoo', name: 'Nur Name' })); pruef('Rechenaufgabe bleibt', /\d+ \+ \d+ = \?/.test(z.text)); }

/* 3. Neuer Besucher und Text in der App */
{ const q = await (await b.newContext({ viewport: { width: 390, height: 664 }, serviceWorkers: 'block', reducedMotion: 'reduce' })).newPage(); q.setDefaultTimeout(5000); await q.goto(URL_APP); await q.waitForTimeout(500); const knopf = q.getByRole('button', { name: /Impressum und Datenschutz|Legal notice and privacy/ });
  if (!ECHT.name.trim()) pruef('Startseite ohne Angaben: kein Knopf „Impressum“', await knopf.count() === 0);
  await q.evaluate(w => { Object.assign(IMPRINT, w); renderStart(); }, PROBE); await knopf.click(); await q.waitForTimeout(300);
  pruef('neuer Besucher ohne Person: ein Tipp von der Startseite zum offenen Impressum', await q.evaluate(() => !prof() && [...document.querySelectorAll('[data-feld]')].filter(e => e.getClientRects().length && e.checkVisibility()).length === 8));
  await q.evaluate(() => { Object.assign(IMPRINT, { name: '' }); ST.settings.elspr = 'de'; renderParents(); }); await q.getByText('Datenschutz', { exact: true }).click(); pruef('Datenschutz vor der Rechenaufgabe, auch ohne Impressum', await q.getByText('CNPD', { exact: false }).isVisible()); }
const PUNKTE = { de: ['Verantwortlich', 'GitHub in den USA', 'wie lange', 'freiwillig', 'jederzeit wieder trennen', 'rechtlichen Folgen', 'berechtigtes Interesse', 'Auskunft', 'Berichtigung', 'Löschung', 'Einschränkung', 'Übertragung', 'widersprechen', 'CNPD', '30 Tage', 'Stimmhilfe', 'Labor', 'gesprochene Sätze', 'Data Privacy Framework', 'widerrufen', 'dieser Person gespeichert', 'aus dem Lesen'],
  fr: ['responsable', 'États-Unis', 'durée', 'facultatif', 'tout moment', 'effets juridiques', 'intérêt légitime', 'accès', 'rectification', 'effacement', 'limitation', 'portabilité', 'opposer', 'CNPD', '30 derniers jours', 'accordage', 'Labor', 'phrases déjà lues', 'Data Privacy Framework', 'consentement', 'de cette personne'],
  pt: ['responsável', 'EUA', 'quanto tempo', 'facultativo', 'qualquer momento', 'efeitos jurídicos', 'interesse legítimo', 'acesso', 'retificação', 'apagamento', 'limitação', 'portabilidade', 'opor-se', 'CNPD', '30 dias', 'afinação', 'Labor', 'frases já lidas', 'Data Privacy Framework', 'consentimento', 'dessa pessoa'],
  en: ['controller', 'USA', 'how long', 'voluntary', 'at any time', 'legal effects', 'legitimate interest', 'access', 'correction', 'deletion', 'restriction', 'transfer', 'object', 'CNPD', '30 days', 'tuning', 'Labor', 'sentences already spoken', 'Data Privacy Framework', 'withdraw', 'about that person'] };
for (const l in PUNKTE) { const t = (await zeig(l, false, PROBE)).text, weg = PUNKTE[l].filter(x => !t.toLowerCase().includes(x.toLowerCase())); pruef(`Datenschutz in der App (${l}): alle Punkte vorhanden`, !weg.length, weg.join(', ')); pruef(`Nabu Casa steht nur bei eingeschalteten Familien-Extras im Text (${l})`, !t.includes('Nabu Casa') && await p.evaluate(() => { ST.settings.extras = 'an'; const j = privacyCard().textContent.includes('Nabu Casa'); delete ST.settings.extras; return j; })); }

/* 4. Löschen: über die echten Knöpfe, mit nachgestelltem GitHub */
{ const x = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' }), q = await x.newPage(); let gist = null; q.setDefaultTimeout(5000); q.on('dialog', d => d.accept());
  await x.route('https://api.github.com/**', async a => { const m = a.request().method(), k = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }; if (m === 'OPTIONS') return a.fulfill({ status: 204, headers: k });
    if (m === 'PATCH' || m === 'POST') { gist = JSON.parse(a.request().postData()).files; for (const n in gist) gist[n].filename = n; } a.fulfill({ status: 200, headers: k, json: a.request().url().includes('/gists?') ? [] : { id: 'g1', files: gist || {} } }); });
  await q.goto(URL_APP); await q.waitForTimeout(500);
  const NEBEN = { labor_v1: { v: 1, a: null, p: { l1: { id: 'l1', name: 'Lab', t: {}, d: {}, seen: [] } } }, klavier_v1: { v: 1, a: null, p: {}, set: {} }, klavier_noten_v1: [], stimmen_v1: { v: 1 }, lernspiel_notfall: { tel: '000 000' } };
  const auf = sync => q.evaluate(async ([N, sync]) => { for (const k in N) localStorage.setItem(k, JSON.stringify(N[k])); ST = defState(); ST.settings.sound = 'aus'; ['k1', 'k2'].forEach((id, i) => { const P = newProfile('Kind' + i, 3, '🦊'); P.id = id; P.coins = 50; P.lvl0 = { ma: 1 }; P.pet = { e: '🐱', name: 'Mimi', feeds: 0, born: todayStr() }; ST.profiles[id] = P; ensureRewards(P); }); ST.active = 'k1'; localStorage.setItem('lesen_v1', JSON.stringify({ v: 1, p: { 'z:k1': { a: 1 }, 'z:k2': { a: 1 } }, quiz: [] }));
    if (sync) { ST.sync.token = 'x'; ST.sync.auto = true; ST.settings.extras = 'an'; await syncUp(false); } save(); clearTimeout(syncTimer); }, [NEBEN, sync]);
  const druecke = (seite, text) => q.evaluate(([s, t]) => { PARENT_OK = true; ELP = s; showScreen('parents'); renderParents(); [...document.querySelectorAll('#scr-parents button')].find(e => e.textContent.includes(t)).click(); }, [seite, text]);
  const rest = () => q.evaluate(N => { const L = JSON.parse(localStorage.getItem('lesen_v1') || '{"p":{}}').p; return { kinder: Object.keys(ST.profiles), lesen: Object.keys(L), neben: Object.keys(N).filter(k => localStorage.getItem(k) === JSON.stringify(N[k])).length }; }, NEBEN), gl = (a, o) => JSON.stringify(a) === JSON.stringify(o);
  let z;
  await auf(true); await druecke('kinder', 'Profil löschen'); await q.evaluate(() => syncNow(false)); z = await rest(); pruef('mit GitHub-Abgleich kommt Gelöschtes zurück, wie der Text warnt', z.kinder.length === 2, JSON.stringify(z) + ' Kommt es nicht mehr zurück, den Hinweis in index.html, sprache/ und DATENSCHUTZ.md streichen.');
  await q.evaluate(() => { PARENT_OK = true; ELP = 'daten'; renderParents(); document.getElementById('ghtoken').value = ''; document.getElementById('ghsave').click(); }); await q.waitForTimeout(200); await druecke('kinder', 'Profil löschen'); await q.evaluate(() => syncNow(false)); z = await rest(); pruef('nach dem Entfernen des Tokens bleibt es gelöscht', z.kinder.length === 1 && z.lesen.length === 0, JSON.stringify(z)); }

/* 4b. Jeder Löschweg mal jeder Speicher, gemessen über die echten Knöpfe und mit der Tabelle in DATENSCHUTZ.md verglichen.
   Vorher bekommt die Person Daten in jedem Bereich, den sie haben kann. „–“ heißt: War vor dem Löschen gar nicht da */
{ const U = new URL('.', URL_APP).href, wege={
 'Kind, nur Lern-Zoo':[()=>{},'kinder'], 'Kind nach Wechsel ins Lycée, Knopf im Elternbereich':[()=>{insLycee(ST.profiles.k1,7,null,null); leseDB(D=>{D.p['l:'+ST.profiles.k1.lab]={a:1};});},'kinder'],
 'Kind nach Wechsel ins Lycée, Knopf im Labor':[()=>{insLycee(ST.profiles.k1,7,null,null); leseDB(D=>{D.p['l:'+ST.profiles.k1.lab]={a:1};});},'labor'],
 'Lycée-Kind zurück in Klasse 5':[()=>{insLycee(ST.profiles.k1,7,null,null); leseDB(D=>{D.p['l:'+ST.profiles.k1.lab]={a:1};}); const p=JSON.parse(localStorage.labor_v1).p[ST.profiles.k1.lab]; inGrundschule(p,5);},'kinder'],
 'Erwachsener mit Labor-Themen':[()=>{const P=ST.profiles.k1;P.erw=true; laborDB(D=>{D.p.k1={id:'k1',name:'Testkind',erw:true,t:{},d:{},seen:[]};});},'kinder'],
 'Nur im Labor, Knopf im Elternbereich':[()=>{delete ST.profiles.k1; laborDB(D=>{D.p.l1={id:'l1',name:'Testkind',t:{},d:{},seen:[],y:7};}); leseDB(D=>{D.p['l:l1']={a:1};delete D.p['z:k1'];});},'kinder'],
 'Nur im Labor, Knopf im Labor':[()=>{delete ST.profiles.k1; laborDB(D=>{D.p.l1={id:'l1',name:'Testkind',t:{},d:{},seen:[],y:7};}); leseDB(D=>{D.p['l:l1']={a:1};delete D.p['z:k1'];});},'labor'],
 'Alles löschen':[()=>{laborDB(D=>{D.p.l1={id:'l1',name:'Testkind',t:{},d:{},seen:[],y:7};}); leseDB(D=>{D.p['l:l1']={a:1};});},'alles']};
const out=[]; await Promise.all(Object.entries(wege).map(async([n,[f,w]])=>{ const p=await(await b.newContext({serviceWorkers:'block',reducedMotion:'reduce'})).newPage(); p.setDefaultTimeout(20000); p.on('dialog',d=>d.accept()); await p.goto(U+'index.html'); await p.waitForTimeout(800);
 await p.evaluate(async()=>{ ST=defState(); ST.settings.sound='aus'; ST.settings.elspr='de'; const P=newProfile('Testkind',6,'🦊'); P.id='k1'; P.pet={e:'🐱',name:'Mimi',feeds:0,born:todayStr()}; P.fehler=[{d:todayStr(),s:SK[0].id,q:'x',g:['1'],r:'2',m:1,z:[1,1,3]}]; ST.profiles={k1:P}; ST.active='k1'; localStorage.lesen_v1=JSON.stringify({v:1,a:null,p:{'z:k1':{a:1}},quiz:[]}); localStorage.klavier_v1=JSON.stringify({v:1,a:null,p:{q1:{name:'Testkind',zoo:'k1',alter:'k'}},set:{}}); localStorage.klavier_noten_v1='[1]'; localStorage.stimmen_v1='{"v":1}'; localStorage.lernspiel_notfall='{"tel":"000"}'; await (await caches.open('lz-tts-local-v1')).put('/__s',new Response('x')); });
 await p.evaluate('('+f+')()'); await p.evaluate(()=>save()); const mess=async()=>({'Lern-Zoo':/Testkind/.test(localStorage.lernspiel_v2||''),'falsche Antworten':/"fehler":\[\{/.test(localStorage.lernspiel_v2||''),'Labor':/Testkind/.test(localStorage.labor_v1||''),'Lesen':Object.keys(JSON.parse(localStorage.lesen_v1||'{"p":{}}').p).length>0,'Klavier mit Name':/Testkind/.test(localStorage.klavier_v1||''),'Noten':!!localStorage.klavier_noten_v1,'Stimmhilfe':!!localStorage.stimmen_v1,'Notfall-Karte':!!localStorage.lernspiel_notfall,'gesprochene Sätze':(await(await caches.open('lz-tts-local-v1')).keys()).length>0}), vor=await p.evaluate(mess);
 if(w==='labor'){ const id=await p.evaluate(()=>Object.keys(JSON.parse(localStorage.labor_v1).p)[0]); await p.goto(U+'labor/index.html?p='+encodeURIComponent(id)+'&profil=1'); await p.waitForTimeout(600); await p.locator('button',{hasText:'Profil löschen'}).click(); await p.locator('button',{hasText:'Wirklich löschen'}).click(); await p.waitForTimeout(500); }
 else { await p.evaluate(t=>{PARENT_OK=true;ELP=t==='alles'?'daten':'kinder';showScreen('parents');renderParents();const B=[...document.querySelectorAll('#scr-parents button')].filter(e=>e.textContent.includes(t==='alles'?'Alles löschen':'Profil löschen')); if(B.length!==1) throw new Error('Knöpfe: '+B.length); B[0].click();},w); await p.waitForTimeout(300); }
 const nach=await p.evaluate(mess), r=Object.fromEntries(Object.keys(vor).map(k=>[k,!vor[k]?'–':nach[k]?'bleibt':'weg']));
 out.push([n,r]); }));
  out.sort((x, y) => Object.keys(wege).indexOf(x[0]) - Object.keys(wege).indexOf(y[0])); const tabelle = [];
  for (const [n, r] of out) { const zeile = D.split('\n').find(x => x.startsWith(`| ${n} |`)) || '', soll = Object.values(r).join(' | '), kopf = D.includes('| Löschweg | ' + Object.keys(r).join(' | ') + ' |'); tabelle.push(`| ${n} | ${soll} |`); pruef(`Löschen, ${n}: wie in DATENSCHUTZ.md`, kopf && zeile === `| ${n} | ${soll} |`, `gemessen: ${soll}`); }
  if (process.argv.includes('--tabelle')) console.log(tabelle.join('\n')); }

/* Stimme von Home Assistant: nur mit Familien-Extras, dann nach dem Verbinden von selbst an, Text geht hinaus, Satz bleibt gespeichert */
{ const x = await b.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' }), q = await x.newPage(), raus = []; await x.route('https://ha.example/**', a => { const u = a.request().url(), k = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }; if (a.request().method() === 'OPTIONS') return a.fulfill({ status: 204, headers: k }); if (u.includes('tts_get_url')) { raus.push(a.request().postDataJSON()); return a.fulfill({ headers: k, json: { url: 'https://ha.example/t.mp3', path: '/t.mp3' } }); } a.fulfill({ headers: k, contentType: 'audio/mpeg', body: 'x' }); });
  await q.goto(URL_APP); await q.waitForTimeout(500); pruef('verbunden ohne Familien-Extras: Home-Assistant-Stimme ist aus', await q.evaluate(() => { Object.assign(ST.settings, { haAuth: { base: 'https://ha.example', refresh: 'x' } }); const a = !extrasOn() && !havOn(); delete ST.settings.haAuth; return a; }));
  await q.evaluate(async () => { Object.assign(ST.settings, { haBase: 'https://ha.example', haToken: 'x', extras: 'an' }); if (!havOn()) throw new Error('Stimme aus'); await havFetch('Super, Testkind!', 'de-DE').catch(() => {}); }).catch(e => raus.push(String(e))); await q.waitForTimeout(300);
  const satz = await q.evaluate(async () => (await (await caches.open(HAV_CACHE)).keys()).length); pruef('Home-Assistant-Stimme mit Familien-Extras: von selbst an, Text geht an die Cloud, Satz bleibt gespeichert, wie der Text sagt', raus.length === 1 && /cloud/.test(raus[0].engine_id) && raus[0].message.includes('Testkind') && satz === 1, JSON.stringify([raus, satz])); }

/* 5. Spielstand und fremde Server */
await p.evaluate(() => save()); await p.reload(); await p.waitForTimeout(600); const nach = await p.evaluate(() => JSON.stringify({ ...prof(), updated: 0 }));
/* Tagesaufgaben darf die App beim Öffnen ergänzen, vorhandene Werte nicht ändern */
{ const A = JSON.parse(stand), N = JSON.parse(nach), anders = Object.keys(A).filter(k => JSON.stringify(A[k]) !== JSON.stringify(N[k])); pruef('Spielstand unverändert', !anders.length, anders.map(k => `${k}: ${JSON.stringify(A[k])} => ${JSON.stringify(N[k])}`).join('; ')); }
for (const o of ['lesen/', 'klavier/', 'labor/', 'stimmen/']) { await p.goto(new URL(o + 'index.html', URL_APP).href); await p.waitForTimeout(700); }
pruef('keine Anfrage an fremde Server', !fremd.size, [...fremd].join(', '));
await b.close();
const offen = Object.keys(ECHT).filter(k => !ECHT[k].trim()); console.log(offen.length ? `Im Impressum fehlt noch: ${offen.join(', ')}${ECHT.name.trim() ? '' : '. Es ist darum unsichtbar.'}` : 'Das Impressum ist vollständig ausgefüllt.');
console.log(fehler ? `${fehler} Fehler` : 'Alles in Ordnung'); process.exit(fehler ? 1 : 0);
