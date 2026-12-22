/* Lern-Zoo, Fragen-Paket Lesewerkstatt: genaues, flüssiges Lesen üben.
   Ideen und Wortlisten kommen aus der eigenen App Kidzootopia (Lesespiele). Kein Zeitdruck, kein Punktabzug.
   Bei diesen Aufgaben liest die App die Antworten nicht vor (noRead), sonst wäre nichts mehr zu lesen. */
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
const SIL=window.LZSilben.silben;
const DET=rows(`🏠|Haus|Maus;Laus;Hose
🐭|Maus|Haus;Laus;Moos
🐱|Katze|Tasse;Kasse;Ratte
☕|Tasse|Tasche;Kasse;Nase
🌹|Rose|Hose;Dose;Nase
👖|Hose|Rose;Dose;Nase
🥫|Dose|Rose;Hose;Nase
🐻|Bär|Beere;Meer;Ohr
🫐|Beere|Bär;Meer;Beet
☀️|Sonne|Wonne;Tonne;Bohne
🗑️|Tonne|Sonne;Wonne;Bohne
🫘|Bohne|Sonne;Tonne;Wonne
🦆|Ente|Tante;Wende;Ende
🦷|Zahn|Bahn;Hahn;Kahn
🚋|Bahn|Zahn;Hahn;Kahn
🐓|Hahn|Bahn;Zahn;Kahn
👃|Nase|Vase;Hase;Tasse
🐰|Hase|Nase;Vase;Tasse
🏺|Vase|Nase;Hase;Tasse
🍎|Apfel|Ampel;Angel;Onkel
🚦|Ampel|Apfel;Angel;Onkel
🎣|Angel|Apfel;Ampel;Engel
👼|Engel|Angel;Enkel;Onkel
⛵|Segel|Nagel;Kegel;Regen
🎳|Kegel|Segel;Nagel;Regen
🦔|Igel|Segel;Kegel;Nagel
⚽|Ball|Wald;Fall;Halle
🐟|Fisch|Tisch;Busch;Fuchs
🦊|Fuchs|Fisch;Luchs;Strauch
🌳|Baum|Zaun;Raum;Traum
🍞|Brot|Boot;Not;Draht
🚤|Boot|Brot;Not;Draht
📖|Buch|Tuch;Strauch;Bach
☁️|Wolke|Wolle;Woge;Locke
🧶|Wolle|Wolke;Woge;Locke
🌙|Mond|Mund;Hund;Rand
👑|Krone|Bohne;Tonne;Wonne
🐝|Biene|Wiese;Bühne;Kiste
🧀|Käse|Hase;Nase;Vase
🦁|Löwe|Möwe;Höhle;Löffel
🐸|Frosch|Busch;Tisch;Fisch
🍐|Birne|Birke;Kirsche;Kiste
🧤|Handschuh|Handtuch;Rucksack;Schuh
🐷|Schwein|Bein;Wein;Stein`).map(r=>({e:r[0],w:r[1],x:r[2].split(";")}));
const SPW="Dach Ball Bett Baum Buch Brot Boot Bild Puppe Papa Papier Pilz Post Pony Dose Dorf Decke Dame Bad Brief Bruder Blume Birne Banane Drache Delfin Lampe Suppe Treppe Apfel Adler Kinder Hund Wald Feld Kleid Pferd Qualle Quark".split(" ");
const SAT=rows(`Der Hund läuft schnell über die Wiese|1|Hand
Die Katze schläft auf dem weichen Kissen|1|Kasse
Mama kauft frisches Brot beim Bäcker|3|Boot
Wir spielen heute Nachmittag im Garten|5|Karten
Der Vogel baut sein Nest in dem Baum|7|Raum
Papa liest mir jeden Abend eine Geschichte vor|4|Abends
Die Sonne scheint warm am blauen Himmel|1|Tonne
Ein Fisch schwimmt still im klaren Wasser|1|Tisch
Das Kind malt ein buntes Bild für Oma|5|Bad
Die Kinder bauen im Sand eine hohe Burg|7|Berg
Der Bäcker backt jeden Morgen frische Brötchen||
Meine Schwester übt jeden Tag Klavier||
Am Wochenende fahren wir zu den Großeltern||
Der Bus hält genau vor unserer Schule||
Im Winter bauen wir gerne einen Schneemann||
Der Lehrer erklärt die neue Rechenaufgabe||
Am Strand sammeln wir bunte Muscheln||
Der Regen trommelt laut gegen das Fenster||
Die Blumen blühen bunt im ganzen Garten||
Opa erzählt gerne Geschichten von früher||
Wir füttern jeden Morgen die kleinen Hühner||
Das Baby schläft ruhig in seinem Bett||
Die Feuerwehr kommt mit lautem Martinshorn||
Nach der Schule treffen wir uns zum Spielen||
Der Gärtner gießt jeden Abend die Tomaten||
Im Zoo sehen wir einen schlafenden Löwen||
Die Ente schwimmt ruhig über den Teich||
Am Abend putzen wir uns die Zähne||
Der Zug fährt pünktlich in den Bahnhof ein||
Meine Freundin wohnt gleich neben der Turnhalle||`).map(r=>({w:r[0].split(" "),i:r[1]===""?-1:+r[1],x:r[2]}));
const UEB={1:"Nase Blume Hase Vogel Sonne Katze Baum Haus Hund Ball Kinder Wolke Garten Regen Wagen Fenster Mutter Bruder Apfel Banane Tomate Melone Schule Tafel Stuhl Tisch Kater Ofen Besen Wiese Winter Butter Wasser Zimmer Hammer Karte Ampel Finger Onkel Mantel Nadel Meister Muster Bücher Kuchen Sachen Zucker Decke Brücke Jacke Tasche Flasche Auge Eule Eimer Mauer Feuer Biene Ziege Kamera Telefon Papier Musik Kühe Städte Wörter Vögel Mäuse Bäume Häuser".split(" "),2:"Schmetterling Sonnenblume Regenbogen Taschenlampe Kinderzimmer Marienkäfer Erdbeere Kartoffel Schokolade Krokodil Elefant Giraffe Feuerwehr Bilderbuch Apfelbaum Klassenzimmer Frühling Schwester Geschichte Fahrrad Turnhalle Winterjacke Haustür Schulhaus Sommerferien Zitrone Computer Kalender Familie Ferien schreiben laufen springen schwimmen klettern zeichnen rechnen denken fragen antworten arbeiten warten verstehen bekommen gelesen erzählen besuchen gefunden vergessen entdecken zerbrechen ankommen aufstehen ausgehen mitnehmen nachdenken unterwegs zusammen Mädchen Häuschen Bächlein freundlich glücklich Zeugnis langsam essbar".split(" "),3:"Verabredung Überraschung Freundschaft Zusammenhang Aufmerksamkeit Beobachtung Entscheidung Werkzeugkasten Naturkatastrophe Jahreszeiten Mannschaftssport Gerechtigkeit Verantwortung".split(" "),4:"Wahrscheinlichkeit Voraussetzung Beobachtungsgabe Widerspruch Gegenargument Schlussfolgerung Zusammenfassung Selbstverständlich Wissenschaftler Untersuchung Behauptung Begründung".split(" "),5:"Unmündigkeit Selbstverschuldet Entschlossenheit Gelassenheit Widerstandsfähigkeit Verhältnismäßigkeit Nachvollziehbarkeit Voraussetzungslos Erkenntnistheorie Wahrnehmungstäuschung".split(" ")};
const SHORT="ist und der die das ein war hat wir ihr man wie was nur auch noch schon dann doch sehr mit von für aus bei nach über unter wenn weil aber oder nicht kein mein dein sein".split(" ");
const FUELL="auch sehr dann noch schon einfach gerade wieder ganz immer".split(" "), NEUTR="Blume Wolke Kissen Fenster Lampe Insel Truhe Regal Kerze Feder Zettel Krone".split(" ");
const low=s=>s.toLowerCase(), cap=s=>s[0].toUpperCase()+s.slice(1);
/* alles, was als echtes Wort gilt: ein Quatschwort darf keinem davon zu ähnlich sein */
const REAL=new Set([].concat(DET.flatMap(d=>[d.w,...d.x]),SPW,SAT.flatMap(s=>s.w),...Object.values(UEB),SHORT,FUELL,NEUTR,NOUNS.flatMap(n=>[n.w,n.pl]),WORDS_G1,WORDS_G2,WORDS_G3,WORDS_G4,WORDS_G5,WORDS_G6).filter(Boolean).map(low));
window.LZ_REAL=REAL;
function near(a,b){ if(Math.abs(a.length-b.length)>1) return false; let i=0; while(i<a.length&&i<b.length&&a[i]===b[i]) i++; let j=0; while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j]) j++; return Math.max(a.length,b.length)-i-j<=1; }
const REALA=[...REAL];
function clash(w){ return REAL.has(w)||REALA.some(r=>near(w,r)||(r.length>=5&&w.length>=3&&w.length<r.length&&(r.startsWith(w)||r.endsWith(w)))); }
const QB=uniq([...DET.map(d=>d.w),...SPW,...UEB[1],...UEB[2]]).filter(w=>/^[A-ZÄÖÜ]/.test(w)&&SIL(w).length>=2&&SIL(w).length<=3);
const POT=uniq(QB.flatMap(w=>SIL(w).map(low))).filter(s=>!/^(ck|tt|ss|ff|ll|mm|nn|pp|tz)/.test(s)&&/[aeiouäöü]/.test(s));
function nonsense(R,n){ for(let i=0;i<60;i++){ const w=Array.from({length:n},()=>R.pick(POT)).join(""); if(/[^aeiouäöü]{4,}/.test(w)||/(.)\1\1/.test(w)||w.length>11||clash(w)) continue; return cap(w); } return null; }
const byLen=(L,c)=>{ const s=L.slice().sort((a,b)=>a.length-b.length), k=clamp(Math.ceil(s.length*(.35+.2*c.lv+.12*(c.g-1))),6,s.length); return s.slice(0,k); };
/* Spiegelbuchstaben: b, d, p, q */
const FLIP={b:"dp",d:"bq",p:"qb",q:"pd"};
function flips(w){ const k=low(w), o=[]; for(let i=0;i<k.length;i++) for(const z of FLIP[k[i]]||"") o.push(k.slice(0,i)+z+k.slice(i+1)); return uniq(o).filter(x=>!REAL.has(x)).map(cap); }
function swaps(w){ const k=low(w), o=[]; for(let i=1;i<k.length-1;i++) if(k[i]!==k[i+1]) o.push(k.slice(0,i)+k[i+1]+k[i]+k.slice(i+2)); return uniq(o).filter(x=>!REAL.has(x)).map(cap); }
const alike=(a,b)=>{ const v=s=>s.replace(/[^aeiouäöü]/g,""); a=low(a); b=low(b); return (a.length===b.length?2:0)+(a[0]===b[0]?1:0)+(a.slice(-1)===b.slice(-1)?1:0)+(v(a)===v(b)?2:0); };
window.LZ_ALIKE=function(R,pool,w,n){ return uniq(pool.filter(x=>low(x)!==low(w))).map(x=>[alike(x,w)+R()*.5,x]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]); };
const LES={noRead:true, cols:2};

skill({id:"d_detektiv", sub:"de", name:"Wort-Detektiv", g:[1,2], gen(R,c){ const d=R.pick(DET.slice().sort((a,b)=>a.w.length-b.w.length).slice(0,c.lv<1&&c.g===1?26:DET.length));
  return choiceQ(R,"Welches Wort passt zum Bild? Lies genau.",d.w,d.x,{...LES,show:`<div class="emo">${d.e}</div>`,steps:[`Lies jedes Wort bis zum letzten Buchstaben. Hier passt: <b>${SIL(d.w).join("-")}</b>`]}); }});
TIPS_MORE.d_detektiv="Schau erst aufs Bild. Dann lies jedes Wort ganz bis zum Ende, statt nur den Anfang.";

skill({id:"d_spiegel", sub:"de", name:"b, d, p und q unterscheiden", g:[1,4], gen(R,c){ const w=R.pick(byLen(SPW,c)); const f=R.shuf(flips(w)).slice(0,3); if(f.length<3) f.push(...R.shuf(swaps(w)).slice(0,1)); if(f.length<2) return null;
  return choiceQ(R,"Hör gut zu. Wie wird das Wort richtig geschrieben?",w,f,{...LES,hear:[w,"de-DE"],flashFallback:w,key:"spiegel|"+w,steps:[`Richtig ist: <b>${w}</b>`,"Das b hat den Bauch vorne, das d hat den Bauch hinten."]}); }});
TIPS_MORE.d_spiegel="Sprich das Wort laut und schau dir dann b, d, p und q ganz genau an.";

skill({id:"d_silbenbau", sub:"de", name:"Silben-Baukasten", g:[2,6], gen(R,c){ const L=uniq([].concat(...(c.g<=2?[2]:c.g===3?[2,3]:c.g===4?[2,3,4]:[3,4,5]).map(k=>UEB[k]))).filter(w=>{ const s=SIL(w).map(low); return s.length>=3&&new Set(s).size===s.length; }); const w=R.pick(L), s=SIL(w);
  return {kind:"order", q:"Hör das Wort an und lege die Silben in die richtige Reihenfolge.", items:s, joiner:"-", hear:[w,"de-DE"], flashFallback:w, noRead:true, key:"sbau|"+w, steps:[`Sprich langsam mit: <b>${s.join("-")}</b>`]}; }});
TIPS_MORE.d_silbenbau="Sprich das Wort langsam und klatsche dazu. Jeder Klatscher ist eine Silbe.";

skill({id:"d_quatsch", sub:"de", name:"Quatschwörter erkennen", g:[1,5], gen(R,c){ const L=byLen(QB,c); const w=R.pick(L), n=SIL(w).length, s=new Set(); for(let i=0;i<8&&s.size<3;i++){ const x=nonsense(R,n); if(x) s.add(x); } if(s.size<3) return null;
  if(R.chance(.3)){ const L2=lzOthers(R,QB.filter(x=>SIL(x).length===n),w,2), q=[...s][0]; return choiceQ(R,"Welches Wort gibt es <b>nicht</b>?",q,[w,...L2],{...LES,key:"quatschn|"+q,steps:[`${q} ist erfunden.`]}); }
  return choiceQ(R,"Nur ein Wort gibt es wirklich. Welches?",w,[...s],{...LES,key:"quatsch|"+w,steps:[`Lies alle Wörter laut. Nur <b>${w}</b> ergibt einen Sinn.`]}); }});
TIPS_MORE.d_quatsch="Lies jedes Wort Silbe für Silbe laut. Nur eines kennst du.";

skill({id:"d_satzdetektiv", sub:"de", name:"Satz-Detektiv", g:[2,6], gen(R,c){ const S=R.pick(SAT), w=S.w, full=w.join(" ")+"."; const arts=["fehlt","zuviel","tausch"].concat(S.i>=0?["falsch","falsch"]:[]); const a=R.pick(c.g===2?arts.filter(x=>x!=="tausch"):arts);
  const base={...LES,hear:[full,"de-DE"],steps:[`Richtig heißt der Satz: <b>${full}</b>`]}; const show=x=>`<div class="midtxt">${x.join(" ")}.</div>`;
  if(a==="fehlt"){ const i=R.int(0,w.length-1), wr=R.sample(NEUTR.filter(x=>!w.some(y=>low(y)===low(x))),3); return choiceQ(R,"Hör den Satz an. Welches Wort fehlt?",w[i],wr,{...base,show:show(w.map((x,k)=>k===i?"____":x)),key:"sdf|"+full+i,flashFallback:full}); }
  if(a==="zuviel"){ const z=R.pick(FUELL.filter(x=>!w.some(y=>low(y)===x))), p=R.int(1,w.length); const g=w.slice(); g.splice(p,0,z); const wr=R.shuf(uniq(w)).slice(0,3); return choiceQ(R,"Hör den Satz an. Welches Wort ist hier zu viel?",z,wr,{...base,show:show(g),key:"sdz|"+full+z,flashFallback:full}); }
  if(a==="tausch"){ const i=R.int(1,w.length-2), g=w.slice(); [g[i],g[i+1]]=[g[i+1],g[i]]; const right=w[i]+" "+w[i+1], wr=[]; for(let k=0;k<w.length-1;k++) if(k!==i&&k!==i-1&&k!==i+1) wr.push(w[k]+" "+w[k+1]); if(wr.length<2) return null; return choiceQ(R,"Zwei Wörter haben die Plätze getauscht. Wie muss es dort heißen?",right,R.shuf(wr).slice(0,3),{...base,cols:1,show:show(g),key:"sdt|"+full+i,flashFallback:full}); }
  const g=w.map((x,k)=>k===S.i?S.x:x); return choiceQ(R,"Hör den Satz an. Welches Wort ist falsch geschrieben oder passt nicht?",S.x,R.shuf(uniq(w.filter((x,k)=>k!==S.i))).slice(0,3),{...base,show:show(g),key:"sdx|"+full,flashFallback:full}); }});
TIPS_MORE.d_satzdetektiv="Zeige beim Hören mit dem Finger auf jedes Wort. Dort, wo es nicht passt, ist der Fehler.";

skill({id:"d_blitz", sub:"de", name:"Blitzlesen", g:[1,6], gen(R,c){ const pool=c.g===1&&c.lv<1?WORDS_G1.filter(w=>w.length<=5):c.g===1?SHORT.concat(WORDS_G1):c.g===2?UEB[1]:c.g<=4?UEB[1].concat(UEB[2]):UEB[2].concat(UEB[3],UEB[4],UEB[5]);
  const w=R.pick(pool), wr=window.LZ_ALIKE(R,pool,w,3); return {kind:"flash", q:"Schau genau hin! Das Wort verschwindet gleich wieder. Welches war es?", word:w, ms:Math.max(500,1500-c.lv*250-(c.g-1)*60+w.length*40), opts:R.shuf([w,...wr]), ans:w, cols:2, noRead:true, key:"blitz|"+w, steps:[`Es war: <b>${w}</b>`]}; }});
TIPS_MORE.d_blitz="Versuche, das Wort auf einen Blick zu sehen. „Nochmal zeigen“ kostet nichts.";
});
