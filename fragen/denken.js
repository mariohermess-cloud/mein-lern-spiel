/* Lern-Zoo, Fragen-Paket Denken & Alltag: neue Rätselformen und mehr Stoff (alles selbst geschrieben). */
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
const mid=x=>`<div class="midtxt">${x}</div>`;
const KIDS=["Mia","Tom","Lena","Ben","Emma","Noah","Lara","Luca","Sofia","Max","Ella","Leo","Nora","Finn"];
const WT=["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"];
const MONAT=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];

/* ---------- Was passt zusammen? (Wort-Paare und Zahlenmaschine) ---------- */
const ANA={
 "Tier und sein Zuhause":[2,"Vogel|Nest;Biene|Bienenstock;Hund|Hundehütte;Pferd|Stall;Fuchs|Bau;Bär|Höhle;Spinne|Netz;Ameise|Ameisenhaufen;Schnecke|Schneckenhaus;Biber|Biberburg;Goldfisch|Aquarium"],
 "Tier und Tierkind":[2,"Hund|Welpe;Katze|Kätzchen;Pferd|Fohlen;Kuh|Kalb;Schaf|Lamm;Huhn|Küken;Schwein|Ferkel;Reh|Kitz;Frosch|Kaulquappe;Schmetterling|Raupe"],
 "Gegenteile":[2,"heiß|kalt;groß|klein;hell|dunkel;laut|leise;schnell|langsam;voll|leer;nass|trocken;hart|weich;hoch|tief;alt|jung;dick|dünn;früh|spät;offen|geschlossen;süß|sauer"],
 "Beruf und Werkzeug":[2,"Maler|Pinsel;Friseur|Schere;Gärtner|Gießkanne;Koch|Kochlöffel;Schreiner|Säge;Ärztin|Stethoskop;Fotograf|Kamera;Angler|Angel;Schneiderin|Nähnadel;Lehrer|Kreide;Maurer|Kelle"],
 "Teil und Ganzes":[2,"Finger|Hand;Zeh|Fuß;Blatt|Baum;Seite|Buch;Lenkrad|Auto;Taste|Klavier;Zeiger|Uhr;Sprosse|Leiter;Kern|Apfel;Feder|Vogel;Schuppe|Fisch;Pedal|Fahrrad"],
 "Ding und Ort":[2,"Buch|Bibliothek;Brot|Bäckerei;Gemälde|Museum;Zug|Bahnhof;Flugzeug|Flughafen;Schiff|Hafen;Auto|Garage;Medizin|Apotheke;Film|Kino;Brief|Briefkasten;Geld|Bank"],
 "Körperteil und was es tut":[3,"Auge|sehen;Ohr|hören;Nase|riechen;Zunge|schmecken;Bein|laufen;Hand|greifen;Zahn|kauen;Lunge|atmen;Herz|pumpen"],
 "Ding und was man damit tut":[2,"Messer|schneiden;Stift|schreiben;Besen|kehren;Schaufel|graben;Nadel|nähen;Schlüssel|aufschließen;Säge|sägen;Pinsel|malen;Seife|waschen;Kamm|kämmen;Waage|wiegen"],
 "Was misst man womit?":[4,"Zeit|Uhr;Temperatur|Thermometer;Gewicht|Waage;Länge|Maßband;Himmelsrichtung|Kompass;Geschwindigkeit|Tacho"]
};
Object.keys(ANA).forEach(k=>ANA[k][1]=ANA[k][1].split(";").map(p=>p.split("|")));
function machine(R,c){ const g=c.g; let f, txt; const k=R.int(2,g<=3?5:9), b=R.int(1,g<=2?10:9);
  const t=R.pick(g<=2?[0,0,1,2]:g===3?[0,1,2,3]:g===4?[2,3,4]:[3,4,5,6]);
  if(t===0){ f=x=>x+b; txt="immer + "+b; } else if(t===1){ f=x=>x-b; txt="immer − "+b; } else if(t===2){ f=x=>x*2; txt="immer das Doppelte"; } else if(t===3){ f=x=>x*k; txt="immer · "+k; } else if(t===4){ f=x=>x*k+b; txt="immer · "+k+" und dann + "+b; } else if(t===5){ f=x=>x*k-b; txt="immer · "+k+" und dann − "+b; } else { f=x=>x*x; txt="immer die Zahl mal sich selbst"; }
  const lo=t===1?b+1:1, xs=R.sample(Array.from({length:g<=2?10:12},(_,i)=>i+lo),4); if(xs.some(x=>f(x)<0)) return null; const q=xs[3];
  return {kind:"num", q:"Die Zahlenmaschine macht aus jeder Zahl eine neue Zahl, immer nach derselben Regel. Welche Zahl kommt heraus?", show:loTable(["hinein","heraus"], xs.map((x,i)=>[x, i<3?f(x):"<b>?</b>"])), ans:f(q), unit:"", say:"Die Zahlenmaschine macht aus jeder Zahl eine neue Zahl, immer nach derselben Regel. Welche Zahl kommt heraus?", steps:["Vergleiche bei jedem Beispiel die Zahl links mit der Zahl rechts.", "Die Regel heißt: "+txt+".", `Aus ${q} wird <b>${f(q)}</b>.`], key:"masch|"+t+"|"+k+"|"+b+"|"+q}; }
skill({id:"x_analogie", sub:"lo", grp:"log", name:"Was passt zusammen?", g:[2,6], gen(R,c){
  if(R.chance(c.g<=2?.3:.45)) return machine(R,c);
  const k=R.pick(Object.keys(ANA).filter(x=>c.g>=ANA[x][0])), P=ANA[k][1]; const [p1,p2]=R.sample(P,2); const wr=lzOthers(R,P.filter(p=>p!==p1&&p!==p2),p2[1],3,p=>p[1]);
  return {kind:"choice", q:"Welches Wort passt? Überlege zuerst, wie die beiden ersten Wörter zusammengehören.", show:mid(`${p1[0]} : ${p1[1]} &nbsp;=&nbsp; ${p2[0]} : <b>?</b>`), opts:R.shuf([p2[1],...wr]), ans:p2[1], cols:2, say:`${p1[0]} gehört zu ${p1[1]}, so wie ${p2[0]} zu welchem Wort?`, steps:[`Wie gehören „${p1[0]}“ und „${p1[1]}“ zusammen? ${k}.`, `Genauso bei „${p2[0]}“: <b>${p2[1]}</b>`], key:"ana|"+p2[0]+"|"+k}; }});
TIPS_MORE.x_analogie="Finde zuerst heraus, wie das erste Paar zusammengehört. Dieselbe Regel gilt dann für das zweite Paar.";

/* ---------- Was passt nicht dazu? Aussage (alle drei …)|Name der Gruppe|Dinge|Aussage der anderen Gruppe oder -|Name|Dinge|ab Klasse ---------- */
const ODD=rows(`können fliegen|Tiere, die fliegen|Adler;Biene;Schmetterling;Fledermaus;Mücke;Storch;Libelle;Eule|-|-|Pinguin;Strauß;Hund;Igel;Schnecke;Maus|1
leben im Wasser|Wassertiere|Hai;Delfin;Qualle;Tintenfisch;Wal;Forelle;Seestern;Krabbe|-|-|Katze;Pferd;Adler;Igel;Giraffe;Kaninchen|1
haben vier Beine|Vierbeiner|Hund;Pferd;Kuh;Löwe;Igel;Maus;Elefant;Schaf|-|-|Huhn;Spinne;Fisch;Schlange;Ameise;Ente|1
legen Eier|Tiere, die Eier legen|Huhn;Ente;Schildkröte;Krokodil;Frosch;Pinguin;Schlange;Strauß|-|-|Hund;Katze;Kuh;Pferd;Maus;Wal|2
brauchen Strom|Geräte mit Strom|Fernseher;Kühlschrank;Staubsauger;Föhn;Toaster;Waschmaschine;Computer;Mixer|-|-|Kerze;Besen;Buch;Schere;Hammer;Leiter|1
sind aus Metall|Dinge aus Metall|Nagel;Münze;Schlüssel;Schraube;Kochtopf;Büroklammer;Gabel;Hufeisen|-|-|Bleistift;Buch;Wollmütze;Glasflasche;Lederball;Holzbrett|2
haben einen Motor|Fahrzeuge mit Motor|Auto;Bus;Motorrad;Traktor;Lastwagen;Hubschrauber;Motorboot|haben keinen Motor|Fahrzeuge ohne Motor|Fahrrad;Tretroller;Schlitten;Kutsche;Ruderboot;Skateboard;Segelboot|1
sind Obst|Obst|Apfel;Birne;Kirsche;Banane;Pflaume;Erdbeere;Traube|sind Gemüse|Gemüse|Möhre;Gurke;Zwiebel;Kartoffel;Brokkoli;Erbse;Lauch|1
wachsen unter der Erde|Gemüse aus der Erde|Kartoffel;Möhre;Radieschen;Zwiebel;Rote Bete;Erdnuss|-|-|Apfel;Tomate;Gurke;Kürbis;Erbse;Kirsche|3
haben Saiten|Saiteninstrumente|Geige;Gitarre;Harfe;Cello;Kontrabass;Ukulele|haben keine Saiten|Instrumente ohne Saiten|Flöte;Trommel;Trompete;Triangel;Saxofon;Klarinette|3
sind Wochentage|Wochentage|Montag;Mittwoch;Freitag;Sonntag;Dienstag;Donnerstag|sind Monate|Monate|März;Mai;Juli;Oktober;Januar;August|1
sind Sportarten mit Ball|Ballsport|Fußball;Handball;Tennis;Basketball;Volleyball;Golf|sind Sportarten ohne Ball|Sport ohne Ball|Schwimmen;Reiten;Turnen;Judo;Rudern;Skifahren|2
trägt man im Winter|Wintersachen|Mütze;Schal;Handschuhe;Winterstiefel;Daunenjacke;Skihose|trägt man im Sommer|Sommersachen|Badehose;Sandalen;Sonnenhut;kurze Hose;Badeanzug;Flipflops|1
sind sehr kalt|Kaltes|Eis;Schnee;Eiszapfen;Gletscher;Hagel;Raureif|-|-|Feuer;Lava;Dampf;Glut;Kerzenflamme|1
sind flüssig|Flüssiges|Wasser;Milch;Saft;Öl;Essig;Tinte;Sirup|sind fest|Festes|Stein;Holz;Eisen;Glas;Würfelzucker;Brot|2
fressen andere Tiere|Fleischfresser|Löwe;Wolf;Hai;Adler;Krokodil;Tiger;Eisbär|fressen nur Pflanzen|Pflanzenfresser|Kuh;Pferd;Kaninchen;Giraffe;Schaf;Elefant;Reh|2
sind Körper, die man anfassen kann|Körper|Würfel;Kugel;Kegel;Zylinder;Pyramide;Quader|sind flache Formen|Flächen|Kreis;Dreieck;Quadrat;Rechteck;Sechseck|3
liegen in Europa|Länder in Europa|Luxemburg;Frankreich;Belgien;Deutschland;Italien;Spanien;Portugal;Österreich|liegen nicht in Europa|Länder außerhalb Europas|Japan;Brasilien;Kanada;Ägypten;Australien;Indien;Mexiko|4
sind Planeten|Planeten|Mars;Venus;Jupiter;Saturn;Merkur;Neptun|-|-|Mond;Sonne;Polarstern|4
leben im Wald|Waldtiere|Reh;Fuchs;Wildschwein;Eichhörnchen;Dachs;Specht;Uhu|leben auf dem Bauernhof|Bauernhoftiere|Kuh;Schwein;Huhn;Schaf;Ziege;Gans|1
sind Laubbäume|Laubbäume|Eiche;Buche;Birke;Ahorn;Linde;Kastanie|sind Nadelbäume|Nadelbäume|Tanne;Fichte;Kiefer;Lärche|3
sind Säugetiere|Säugetiere|Hund;Wal;Fledermaus;Delfin;Maus;Elefant;Igel|-|-|Hai;Frosch;Adler;Krokodil;Pinguin;Biene|4
sind Längenmaße|Längenmaße|Meter;Kilometer;Zentimeter;Millimeter|-|-|Liter;Gramm;Stunde;Kilogramm;Minute|3
kann man essen|Essbares|Brot;Käse;Nudeln;Reis;Suppe;Joghurt;Kuchen|-|-|Stein;Schuh;Löffel;Teller;Serviette;Kerze|1
machen Musik|Instrumente|Flöte;Geige;Trommel;Klavier;Gitarre;Trompete|-|-|Hammer;Pinsel;Schere;Besen;Lineal;Löffel|1
sind Insekten|Insekten|Biene;Ameise;Fliege;Käfer;Wespe;Mücke;Libelle|-|-|Spinne;Schnecke;Regenwurm;Maus;Frosch|3`).map(r=>({py:r[0], ny:r[1], Y:r[2].split(";"), pn:r[3], nn:r[4], N:r[5].split(";"), g:+r[6]}));
function oddNum(R,c){ const g=c.g; const t=R.pick(g<=2?[0,1]:g===3?[0,1,2,3]:g===4?[1,2,3,4]:[2,3,4,5]); let three, odd, why;
  if(t===0){ three=R.sample([2,4,6,8,10,12,14,16,18,20,22,24,26,28,30],3); odd=R.int(1,14)*2+1; why="sind gerade Zahlen"; }
  else if(t===1){ three=R.sample([10,20,30,40,50,60,70,80,90],3); odd=R.int(1,9)*10+R.pick([2,4,6,8]); why="sind Zehnerzahlen"; }
  else if(t===2){ const k=R.pick([3,5,7,9]); const od=R.sample([1,3,5,7,9],2).map(x=>x*k), ev=R.pick([2,4,6,8])*k; three=[...od,ev]; odd=R.pick([2,4,6,8,10,12].map(x=>x*k+R.pick([2,-2])).filter(x=>x>0&&x%k!==0)); if(!odd) return null; why="stehen in der "+k+"er-Reihe"; }
  else if(t===3){ three=R.sample([111,222,333,444,555,666,777,888,999],3); odd=R.pick([112,221,343,455,565,677,787,898,909]); why="haben drei gleiche Ziffern"; }
  else if(t===4){ const ev=R.sample([4,16,36,64,100],2), od=R.sample([9,25,49,81],1); three=[...ev.slice(0,1),...od,R.pick([9,25,49,81].filter(x=>x!==od[0]))]; odd=R.pick([12,20,30,42,50,60,72,90]); why="sind Quadratzahlen (eine Zahl mal sich selbst)"; }
  else { three=R.sample([3,5,7,11,13,17,19,23,29,31,37,41,43,47],3); odd=R.pick([9,15,21,25,27,33,35,39,45,49]); why="sind Primzahlen (nur durch 1 und sich selbst teilbar)"; }
  if(three.includes(odd)||new Set(three).size<3) return null;
  return {kind:"choice", q:"Drei Zahlen haben etwas gemeinsam. Welche Zahl passt nicht dazu?", opts:R.shuf([odd,...three]).map(String), ans:String(odd), cols:2, steps:["Suche, was drei der Zahlen gemeinsam haben.", `${three.slice().sort((a,b)=>a-b).join(", ")} ${why}.`, `<b>${odd}</b> passt nicht dazu.`], key:"oddn|"+t+"|"+odd+"|"+three.slice().sort().join(",")}; }
skill({id:"x_passtnicht", sub:"lo", grp:"log", name:"Was passt nicht dazu?", g:[1,6], gen(R,c){ if(c.g>=2 && R.chance(c.g<=3?.25:.4)) return oddNum(R,c);
  const r=R.pick(ODD.filter(o=>c.g>=o.g)); const rev=r.pn!=="-" && R.chance(.45); const A=rev?r.N:r.Y, B=rev?r.Y:r.N; const three=R.sample(A,3), odd=R.pick(B);
  return {kind:"choice", q:"Drei Dinge haben etwas gemeinsam. Was passt nicht dazu?", opts:R.shuf([odd,...three]), ans:odd, cols:2, steps:["Suche, was drei der Wörter gemeinsam haben.", `${three[0]}, ${three[1]} und ${three[2]} ${rev?r.pn:r.py}.`, r.pn!=="-"?`<b>${odd}</b> gehört zu einer anderen Gruppe: ${rev?r.ny:r.nn}.`:`<b>${odd}</b> nicht.`], key:"odd|"+r.py+"|"+odd}; }});
TIPS_MORE.x_passtnicht="Frage dich bei jedem Wort: Was ist das? Was kann es? Woraus ist es? Drei haben dieselbe Antwort, eines nicht.";

/* ---------- Kalender- und Altersrätsel ---------- */
skill({id:"x_kalender", sub:"lo", grp:"log", name:"Kalender- und Altersrätsel", g:[2,6], gen(R,c){ const g=c.g; const t=R.pick(g===2?[0,1,2]:g<=4?[0,1,2,3,5]:[0,3,4,5,5]);
  const wopts=(R,right)=>R.shuf([right,...R.sample(WT.filter(x=>x!==right),3)]);
  if(t===0){ const d=R.int(0,6), n=g===2?R.int(2,6):g===3?R.int(7,15):R.int(16,70), back=g>=3&&R.chance(.35); const r=WT[(((d+(back?-n:n))%7)+7)%7]; return {kind:"choice", q:`Heute ist <b>${WT[d]}</b>. Welcher Wochentag ${back?"war vor":"ist in"} <b>${n} Tagen</b>?`, opts:wopts(R,r), ans:r, cols:2, steps:n>=7?["Nach 7 Tagen ist wieder derselbe Wochentag.", `${n} = ${Math.floor(n/7)} · 7 + ${n%7}. Du musst also nur ${n%7} Tage ${back?"zurück":"weiter"}zählen.`, `<b>${r}</b>`]:[`Zähle von ${WT[d]} ${n} Tage weiter.`, `<b>${r}</b>`], key:"kal|"+d+"|"+n+back}; }
  if(t===1){ const d=R.int(0,6); const A=R.pick([["Gestern war",-1],["Vorgestern war",-2],["Morgen ist",1],["Übermorgen ist",2]]), B=R.pick([["heute","ist",0],["morgen","ist",1],["übermorgen","ist",2],["gestern","war",-1]].filter(x=>x[2]!==A[1])); const today=(d-A[1]+14)%7, r=WT[(today+B[2]+7)%7]; return {kind:"choice", q:`${A[0]} <b>${WT[d]}</b>. Welcher Wochentag ${B[1]} ${B[0]}?`, opts:wopts(R,r), ans:r, cols:2, steps:[`Finde zuerst heraus, welcher Tag heute ist: <b>${WT[today]}</b>.`, B[2]===0?`Das ist schon die Antwort.`:`Von heute aus ${B[0]}: <b>${r}</b>`], key:"kal1|"+d+"|"+A[1]+"|"+B[2]}; }
  if(t===2){ const [k,k2]=R.sample(KIDS,2), a=R.int(5,11), d=R.int(2,6), old=R.chance(.5), n=R.int(2,9); if(!old && a-d<1) return null; const b=old?a+d:a-d; return {kind:"num", q:`${k} ist <b>${a}</b> Jahre alt. ${k2} ist <b>${d} Jahre ${old?"älter":"jünger"}</b>. Wie alt ist ${k2} in <b>${n} Jahren</b>?`, ans:b+n, unit:"Jahre", steps:[`${k2} ist jetzt ${a} ${old?"+":"−"} ${d} = ${b} Jahre alt.`, `In ${n} Jahren: ${b} + ${n} = <b>${b+n}</b>`], key:"kal2|"+a+"|"+d+old+"|"+n}; }
  if(t===3){ const k=R.pick(KIDS), E=R.pick([["Mama","sie",R.int(24,38)],["Papa","er",R.int(25,40)],["Oma","sie",R.int(50,62)],["Opa","er",R.int(52,66)],["Die große Schwester","sie",R.int(3,9)]]), a=R.int(6,12), b=a+E[2]; const v=R.chance(.5), a2=a+R.int(4,12); return {kind:"num", q:v?`${k} ist <b>${a}</b> Jahre alt, ${E[0].replace(/^Die/,"die")} ist <b>${b}</b>. Wie alt war ${E[0].replace(/^Die/,"die")}, als ${k} geboren wurde?`:`${k} ist <b>${a}</b> Jahre alt, ${E[0].replace(/^Die/,"die")} ist <b>${b}</b>. Wie alt ist ${E[0].replace(/^Die/,"die")}, wenn ${k} <b>${a2}</b> wird?`, ans:v?E[2]:a2+E[2], unit:"Jahre", steps:v?[`Der Unterschied bleibt immer gleich: ${b} − ${a} = <b>${E[2]}</b> Jahre.`]:[`Der Unterschied bleibt immer gleich: ${b} − ${a} = ${E[2]} Jahre.`, `${a2} + ${E[2]} = <b>${a2+E[2]}</b>`], key:"kal3|"+E[0]+a+"|"+b+"|"+(v?0:a2)}; }
  if(t===4){ const k=R.pick(KIDS), a=R.int(6,13), m=R.int(3,7), E=R.pick(["Oma","Opa","Tante Eva","Onkel Paul"]); if(a*m>95) return null; return {kind:"num", q:`${E} ist <b>${m}-mal so alt</b> wie ${k}. Zusammen sind sie <b>${a*(m+1)}</b> Jahre alt. Wie alt ist ${k}?`, ans:a, unit:"Jahre", steps:[`Stell dir ${k}s Alter als 1 Teil vor. ${E} hat dann ${m} Teile.`, `Zusammen sind es ${m+1} Teile: ${a*(m+1)} : ${m+1} = <b>${a}</b>`, `Probe: ${E} ist ${a*m}, und ${a} + ${a*m} = ${a*(m+1)}.`], key:"kal4|"+a+"|"+m}; }
  const mi=R.int(0,11), len=[31,28,31,30,31,30,31,31,30,31,30,31][mi], d1=R.int(1,len-8), d2=R.int(d1+3,Math.min(len,d1+(g<=3?9:24))), w=R.int(0,6), r=WT[(w+d2-d1)%7]; return {kind:"choice", q:`Der <b>${d1}. ${MONAT[mi]}</b> ist ein <b>${WT[w]}</b>. Welcher Wochentag ist der <b>${d2}. ${MONAT[mi]}</b>?`, opts:wopts(R,r), ans:r, cols:2, steps:[`Vom ${d1}. bis zum ${d2}. sind es ${d2-d1} Tage.`, d2-d1>=7?`${d2-d1} = ${Math.floor((d2-d1)/7)} · 7 + ${(d2-d1)%7}. Nach vollen Wochen bleibt der Wochentag gleich, zähle also nur ${(d2-d1)%7} Tage weiter.`:`Zähle ${d2-d1} Tage weiter.`, `<b>${r}</b>`], key:"kal5|"+w+"|"+(d2-d1)+"|"+mi}; }});
TIPS_MORE.x_kalender="Nach 7 Tagen ist wieder derselbe Wochentag. Beim Alter bleibt der Unterschied zwischen zwei Menschen immer gleich.";

/* ---------- Wort-Reihen fortsetzen: Name|rund (1 = geht im Kreis weiter)|ab Klasse|Wörter ---------- */
const REIHEN=rows(`Wochentage|1|1|Montag;Dienstag;Mittwoch;Donnerstag;Freitag;Samstag;Sonntag
Monate|1|2|Januar;Februar;März;April;Mai;Juni;Juli;August;September;Oktober;November;Dezember
Jahreszeiten|1|1|Frühling;Sommer;Herbst;Winter
Tageszeiten|1|1|Morgen;Mittag;Abend;Nacht
Buchstaben|0|1|A;B;C;D;E;F;G;H;I;J;K;L;M;N;O;P;Q;R;S;T;U;V;W;X;Y;Z
Zahlwörter|0|1|eins;zwei;drei;vier;fünf;sechs;sieben;acht;neun;zehn;elf;zwölf
Plätze|0|2|Erster;Zweiter;Dritter;Vierter;Fünfter;Sechster;Siebter;Achter
Zeiten|0|3|Sekunde;Minute;Stunde;Tag;Woche;Monat;Jahr;Jahrzehnt;Jahrhundert
Stellenwerte|0|3|Einer;Zehner;Hunderter;Tausender;Zehntausender;Hunderttausender;Million
Vielecke|0|3|Dreieck;Viereck;Fünfeck;Sechseck;Siebeneck;Achteck
Leben|0|2|Baby;Kleinkind;Schulkind;Jugendlicher;Erwachsener
Schmetterling|0|2|Ei;Raupe;Puppe;Schmetterling
Pflanze|0|2|Samen;Keim;Pflanze;Blüte;Frucht
Wasser|0|3|Tropfen;Pfütze;Teich;See;Meer
Fluss|0|3|Quelle;Bach;Fluss;Meer
Wohnort|0|3|Haus;Straße;Dorf;Land;Kontinent;Welt
Längen|0|4|Millimeter;Zentimeter;Dezimeter;Meter;Kilometer`).map(r=>({n:r[0], cyc:r[1]==="1", g:+r[2], L:r[3].split(";")}));
skill({id:"x_wortreihe", sub:"lo", grp:"log", name:"Wie geht die Reihe weiter?", g:[1,6], gen(R,c){ const g=c.g; const r=R.pick(REIHEN.filter(x=>g>=x.g)); const n=r.L.length; const step=(g>=2 && n>=7 && R.chance(.5))?(g>=4&&n>=12&&R.chance(.4)?3:2):1; const back=g>=3 && R.chance(.35); const show=n<=4?3:R.pick([3,4]);
  const need=step*show; let idx=[]; if(r.cyc){ if(n<=4 && step>1) return null; const s=R.int(0,n-1); for(let i=0;i<=show;i++) idx.push((((s+(back?-1:1)*i*step)%n)+n)%n); } else { if(need>n-1) return null; const s=R.int(0,n-1-need); for(let i=0;i<=show;i++) idx.push(back?s+need-i*step:s+i*step); }
  const items=idx.map(i=>r.L[i]); const right=items[show]; const wr=[...R.shuf(r.L.filter(x=>!items.includes(x))), ...R.shuf(items.slice(0,show).filter(x=>x!==right))].slice(0,3);
  return {kind:"choice", q:"Wie geht die Reihe weiter?", show:mid(items.slice(0,show).join(" → ")+" → <b>?</b>"), opts:R.shuf(uniq([right,...wr]).slice(0,4)), ans:right, cols:2, say:"Wie geht die Reihe weiter? "+items.slice(0,show).join(", "), steps:[step===1?(back?"Die Reihe läuft rückwärts.":"Die Reihe läuft der Reihe nach."):`Die Reihe ${back?"läuft rückwärts und ":""}überspringt immer ${step-1===1?"ein Wort":"zwei Wörter"}.`, `Ganze Reihe: ${r.L.join(", ")}`, `Es folgt: <b>${right}</b>`], key:"wr|"+r.n+"|"+idx[0]+"|"+step+back}; }});
TIPS_MORE.x_wortreihe="Sage die ganze Reihe leise auf (zum Beispiel alle Wochentage). Dann siehst du, ob ein Wort übersprungen wird oder ob es rückwärts geht.";

/* ---------- Beobachten, zählen, ordnen (für die Kleinen) ---------- */
const BEO_T=[["🐦","Vögel"],["🐿️","Eichhörnchen"],["🦔","Igel"],["🐞","Käfer"],["🦋","Schmetterlinge"],["🐌","Schnecken"],["🐝","Bienen"],["🐸","Frösche"],["🦆","Enten"],["🐟","Fische"],["🐇","Hasen"],["🕷️","Spinnen"]];
const BEO_ORT=["im Garten","am Teich","im Park","auf der Wiese","am Waldrand","auf dem Schulhof"];
const BEO_SORT=[["Lebt es oder lebt es nicht?",{"lebt":["Hund","Baum","Blume","Pilz","Fisch","Käfer","Gras","Vogel","Schnecke","Kind","Moos","Wurm"],"lebt nicht":["Stein","Auto","Ball","Wolke","Tisch","Puppe","Sand","Roboter","Löffel","Schuh","Münze","Lampe"]},"Lebewesen wachsen, brauchen Nahrung und bekommen Junge oder Samen."],
 ["Schwimmt es oder geht es unter?",{"schwimmt":["Korken","Holzstück","Apfel","Tischtennisball","Blatt vom Baum","leere Plastikflasche","Feder","Styropor"],"geht unter":["Stein","Münze","Schlüssel","Nagel","Glasmurmel","Löffel aus Metall","Schraube","Hufeisen"]},"Was leichter ist als gleich viel Wasser, schwimmt."],
 ["Zieht ein Magnet es an?",{"wird angezogen":["Nagel aus Eisen","Büroklammer","Schraube","Nähnadel","Stahlschere","Hufeisen","Reißzwecke"],"wird nicht angezogen":["Holzlöffel","Radiergummi","Trinkglas","Blatt Papier","Plastikbecher","Wollfaden","Korken","Stein"]},"Magnete ziehen Dinge aus Eisen und Stahl an."],
 ["Kann man hindurchsehen?",{"durchsichtig":["Fensterscheibe","Trinkglas","klare Folie","Brillenglas","Wasser im Glas","Lupe","Aquarium-Scheibe"],"nicht durchsichtig":["Holzbrett","Mauer","Buch","Kochtopf","Stein","Wolldecke","Pappkarton","Schultasche"]},"Durch durchsichtige Dinge kommt Licht fast ungehindert hindurch."],
 ["Braucht man dafür Strom?",{"mit Strom":["Lampe","Kühlschrank","Fernseher","Föhn","Staubsauger","Toaster","Waschmaschine","Mixer"],"ohne Strom":["Kerze","Besen","Buch","Fahrrad","Schere","Sanduhr","Gießkanne","Springseil"]},"Elektrische Geräte haben ein Kabel oder eine Batterie."]];
skill({id:"p_beobachten", sub:"lo", grp:"for", name:"Beobachten, zählen, ordnen", g:[1,3], gen(R,c){ const g=c.g;
  if(R.chance(.3)){ const S=R.pick(BEO_SORT); const t=sortTask(S[0]+" Sortiere.", S[1], R, g===1?3:4, ["#2F6DB3","#C25B1E"]); t.steps=[S[2]]; return t; }
  const k=R.pick(KIDS), ort=R.pick(BEO_ORT), n=g===1?3:4; const T=R.sample(BEO_T.filter(t=>ort==="am Teich"||t[0]!=="🐟"),n), cs=R.sample(g===1?[1,2,3,4,5,6,7]:[1,2,3,4,5,6,7,8,9,10],n); const rowsH=T.map((t,i)=>`<div style="font-size:23px;line-height:1.4;text-align:left;white-space:nowrap"><span style="display:inline-block;width:128px;font-size:16px;font-weight:700">${t[1]}</span>${t[0].repeat(cs[i])}</div>`).join("");
  const show=`<div style="display:inline-block;background:#FFFFFF;color:#222;border-radius:12px;padding:8px 12px;max-width:100%;overflow:hidden">${rowsH}</div>`; const intro=`${k} beobachtet ${ort} und malt für jedes Tier ein Bild.`;
  const mx=cs.indexOf(Math.max(...cs)), mn=cs.indexOf(Math.min(...cs)); const form=R.pick(g===1?[0,1,2,3]:[0,1,3,4,5]); const id="beo|"+form+"|"+T.map(t=>t[1]).join(",")+"|"+cs.join(",");
  const names=T.map(t=>t[1]);
  if(form===0) return {kind:"choice", q:intro+" Welche Tiere hat "+k+" am häufigsten gesehen?", show, opts:R.shuf(names), ans:names[mx], cols:2, steps:["Zähle die Bilder in jeder Reihe.", names.map((x,i)=>x+": "+cs[i]).join(", "), `Am meisten: <b>${names[mx]}</b>`], key:id};
  if(form===1) return {kind:"choice", q:intro+" Welche Tiere hat "+k+" am seltensten gesehen?", show, opts:R.shuf(names), ans:names[mn], cols:2, steps:["Zähle die Bilder in jeder Reihe.", names.map((x,i)=>x+": "+cs[i]).join(", "), `Am wenigsten: <b>${names[mn]}</b>`], key:id};
  const i=R.int(0,n-1); let j=R.int(0,n-1); if(j===i) j=(i+1)%n;
  if(form===2) return {kind:"num", q:intro+` Wie viele ${names[i]} hat ${k} gesehen?`, show, ans:cs[i], unit:"", steps:[`Zähle die Bilder in der Reihe „${names[i]}“: <b>${cs[i]}</b>`], key:id+"|"+i};
  if(form===3) return {kind:"num", q:intro+` Wie viele ${names[i]} und ${names[j]} sind es zusammen?`, show, ans:cs[i]+cs[j], unit:"", steps:[`${names[i]}: ${cs[i]}, ${names[j]}: ${cs[j]}`, `${cs[i]} + ${cs[j]} = <b>${cs[i]+cs[j]}</b>`], key:id+"|"+i+j};
  if(form===4){ const a=cs[i]>cs[j]?i:j, b=a===i?j:i; return {kind:"num", q:intro+` Wie viele ${names[a]} hat ${k} mehr gesehen als ${names[b]}?`, show, ans:cs[a]-cs[b], unit:"", steps:[`${names[a]}: ${cs[a]}, ${names[b]}: ${cs[b]}`, `${cs[a]} − ${cs[b]} = <b>${cs[a]-cs[b]}</b>`], key:id+"|"+a+b}; }
  const tot=cs.reduce((x,y)=>x+y,0); return {kind:"num", q:intro+" Wie viele Tiere hat "+k+" insgesamt gesehen?", show, ans:tot, unit:"", steps:[cs.join(" + ")+` = <b>${tot}</b>`], key:id}; }});
TIPS_MORE.p_beobachten="Forscher schauen genau hin, zählen und schreiben auf. Zähle jede Reihe einzeln, bevor du antwortest.";

/* ---------- Mehr Stoff für vorhandene Aufgaben ---------- */
[[1,2,"Was ist länger?","ein Bus","ein Fahrrad","ein Tretroller","Ein Bus ist etwa 12 Meter lang, ein Fahrrad nicht einmal 2 Meter."],
 [1,2,"Was ist leichter?","eine Feder","ein Apfel","ein Schuh","Eine Feder wiegt fast nichts."],
 [1,2,"Was passt in deine Hosentasche?","ein Radiergummi","ein Fußball","ein Schulranzen","Ein Radiergummi ist nur ein paar Zentimeter groß."],
 [1,2,"Was dauert nur einen Augenblick?","einmal niesen","ein Fußballspiel","eine Nacht","Ein Nieser ist nach einer Sekunde vorbei."],
 [1,3,"Wie groß ist ein Kind in der ersten Klasse ungefähr?","etwas mehr als 1 Meter","etwa 3 Meter","etwa 10 Zentimeter","Die meisten Erstklässler sind ungefähr 1,20 Meter groß."],
 [1,2,"Wie viele Eier sind in einer Eierschachtel?","6 oder 10","100","1","Eierschachteln gibt es meistens für 6 oder 10 Eier."],
 [1,2,"Was ist am heißesten?","frisch gekochter Tee","Wasser aus dem Hahn","ein Eis am Stiel","Tee wird mit kochendem Wasser gemacht."],
 [1,2,"Was ist am schnellsten?","ein Auto auf der Autobahn","ein Kind auf dem Fahrrad","eine Schnecke","Ein Auto fährt dort über 100 Kilometer in einer Stunde."],
 [1,3,"Wie lange dauert ein Schultag ungefähr?","ein paar Stunden","ein paar Minuten","ein paar Wochen","Die Schule dauert vom Morgen bis zum Mittag oder Nachmittag."],
 [1,3,"Wie viele Seiten hat ein dickes Buch?","etwa 300","etwa 3","etwa 30.000","Ein Heft hat etwa 30 Seiten, ein dickes Buch etwa zehnmal so viele."],
 [2,4,"Wie schwer ist ein Apfel ungefähr?","150 Gramm","150 Kilogramm","2 Gramm","Eine Tafel Schokolade wiegt 100 Gramm, ein Apfel etwas mehr."],
 [2,4,"Wie lang ist ein Auto ungefähr?","4 Meter","40 Meter","40 Zentimeter","Ein Auto ist etwa so lang wie zwei große Betten hintereinander."],
 [2,4,"Wie viel wiegt ein voller Schulranzen ungefähr?","4 Kilogramm","40 Kilogramm","40 Gramm","40 Kilogramm wiegt ein ganzes Kind."],
 [2,4,"Wie hoch ist ein Zimmer ungefähr?","2,50 Meter","25 Meter","25 Zentimeter","Ein Erwachsener kann die Decke mit dem ausgestreckten Arm fast erreichen."],
 [2,5,"Wie lange dauert ein Fußballspiel ohne Pause?","90 Minuten","9 Minuten","9 Stunden","Zwei Halbzeiten zu je 45 Minuten."],
 [2,5,"Wie viel Wasser passt in eine Badewanne?","etwa 150 Liter","etwa 1 Liter","etwa 15.000 Liter","Das sind ungefähr 15 volle Eimer."],
 [3,5,"Wie dick ist ein Buch mit 200 Seiten ungefähr?","1 bis 2 Zentimeter","20 Zentimeter","dünner als 1 Millimeter","200 Seiten sind 100 Blätter. 10 Blätter sind etwa 1 Millimeter dick."],
 [2,4,"Wie schwer ist ein Brot ungefähr?","zwischen 500 Gramm und 1 Kilogramm","10 Kilogramm","10 Gramm","Ein Brot kann man leicht mit einer Hand tragen."],
 [2,4,"Wie lang ist ein Schritt von dir ungefähr?","einen halben Meter","3 Meter","2 Zentimeter","Mit zwei Schritten kommst du etwa 1 Meter weit."],
 [4,6,"Wie viele Minuten hat ein ganzer Tag ungefähr?","etwa 1.400","etwa 140","etwa 14.000","24 · 60 = 1.440"],
 [3,5,"Wie schnell fährt man gemütlich mit dem Fahrrad?","etwa 15 km in der Stunde","etwa 150 km in der Stunde","etwa 1 km in der Stunde","Zu Fuß schafft man etwa 5 km in der Stunde, mit dem Rad dreimal so viel."],
 [2,4,"Wie warm ist es in einem Wohnzimmer?","etwa 20 Grad","etwa 60 Grad","etwa 2 Grad","Bei 2 Grad würdest du frieren, 60 Grad wären heißer als in der Wüste."],
 [3,5,"Wie heiß ist kochendes Wasser?","100 Grad","30 Grad","1.000 Grad","Wasser kocht bei 100 Grad. 30 Grad hat ein warmer Sommertag."],
 [3,6,"Wie warm ist dein Körper innen?","etwa 37 Grad","etwa 20 Grad","etwa 60 Grad","Ab etwa 38 Grad spricht man von Fieber."],
 [2,4,"Wie schwer ist ein neugeborenes Baby ungefähr?","3 bis 4 Kilogramm","300 Gramm","30 Kilogramm","Das ist ungefähr so schwer wie drei bis vier Packungen Milch."],
 [2,4,"Wie viele Kinder passen in einen Reisebus?","etwa 50","etwa 5","etwa 500","Zwei Schulklassen haben in einem Reisebus Platz."],
 [3,5,"Wie lang ist ein Fußballfeld ungefähr?","100 Meter","10 Meter","1 Kilometer","Ein Fußballfeld ist ungefähr so lang wie eine 100-Meter-Laufbahn."],
 [2,4,"Wie schwer ist ein Elefant ungefähr?","so schwer wie 4 Autos","so schwer wie 4 Fahrräder","so schwer wie 4 Katzen","Ein Elefant wiegt etwa 5.000 Kilogramm, ein Auto gut 1.000 Kilogramm."],
 [4,6,"Wie viele Stunden hat eine Woche?","168","70","1.000","7 · 24 = 168"],
 [4,6,"Ein Schritt ist etwa 60 cm lang. Wie viele Schritte brauchst du für 1 Kilometer?","etwa 1.700","etwa 170","etwa 17.000","1 km = 100.000 cm. 100.000 : 60 ist ungefähr 1.700."],
 [4,6,"Wie viele Tage bist du an deinem 10. Geburtstag ungefähr alt?","etwa 3.650","etwa 365","etwa 36.500","10 · 365 = 3.650, dazu kommen noch zwei oder drei Schalttage."],
 [4,6,"Ein Blatt Papier ist etwa 0,1 mm dick. Wie hoch ist ein Stapel mit 500 Blatt?","etwa 5 cm","etwa 5 mm","etwa 50 cm","500 · 0,1 mm = 50 mm = 5 cm"],
 [3,6,"Lea sagt: „Ich bin heute 40 km zu Fuß zur Schule gegangen.“ Was denkst du?","Das kann kaum stimmen: Dafür braucht man etwa 8 Stunden.","Das ist ein ganz normaler Schulweg.","Dafür braucht man etwa 20 Minuten.","Zu Fuß schafft man etwa 5 km in der Stunde."],
 [3,6,"In einer Anzeige steht: „Trinkflasche, Inhalt 50 Liter, passt in jede Tasche.“ Was stimmt hier nicht?","50 Liter wiegen 50 kg und passen in keine Tasche.","Flaschen haben nie mehr als 1 Liter.","50 Liter sind zu wenig zum Trinken.","Wahrscheinlich sind 0,5 Liter gemeint. Prüfe Zahlen immer mit deinem Gefühl für Größen."],
 [3,5,"Wie viel trinkt ein Mensch am Tag ungefähr?","1 bis 2 Liter","10 bis 20 Liter","einen Fingerhut voll","Das sind etwa sechs bis acht Gläser."],
 [4,6,"Wie weit ist der Mond von der Erde entfernt?","fast 400.000 km","etwa 4.000 km","etwa 40 km","Es sind im Durchschnitt rund 384.000 km. 40 km schafft man mit dem Fahrrad."],
 [4,6,"Wie viele Menschen leben in Luxemburg ungefähr?","knapp 700.000","rund 7.000","rund 70 Millionen","7.000 Menschen leben in einer Kleinstadt, 70 Millionen in einem großen Land wie Frankreich."],
 [4,6,"Wie viele Menschen leben auf der Erde ungefähr?","etwa 8 Milliarden","etwa 8 Millionen","etwa 800.000","8 Millionen Menschen leben schon in einer einzigen sehr großen Stadt."],
 [4,6,"Wie schnell fliegt ein Passagierflugzeug ungefähr?","etwa 900 km in der Stunde","etwa 90 km in der Stunde","etwa 90.000 km in der Stunde","90 km in der Stunde fährt ein Auto auf der Landstraße."],
 [2,5,"Tim sagt: „Mein großer Bruder ist 3 Meter groß.“ Was denkst du?","Das kann nicht stimmen: Menschen werden selten größer als 2 Meter.","Das ist normal für große Brüder.","Dann ist er eher klein.","Eine Zimmerdecke ist etwa 2,50 Meter hoch."],
 [2,5,"Auf einem Schild steht: „1 Brötchen 45 €“. Was ist wohl passiert?","Jemand hat Cent und Euro verwechselt.","Brötchen kosten immer so viel.","Das Brötchen ist aus Gold.","45 Cent sind ein üblicher Preis für ein Brötchen."],
 [2,4,"Wie schwer ist eine Tafel Schokolade meistens?","100 Gramm","1 Kilogramm","1 Gramm","1 Kilogramm wiegt eine Packung Mehl."],
 [5,6,"Wie lange braucht das Licht von der Sonne bis zur Erde?","etwa 8 Minuten","etwa 8 Tage","etwa 8 Jahre","Licht ist unglaublich schnell: rund 300.000 km in einer Sekunde."],
 [4,6,"Wie viele Haare hat ein Mensch ungefähr auf dem Kopf?","etwa 100.000","etwa 1.000","etwa 100 Millionen","1.000 Haare wären nur ein kleines Büschel."],
 [3,5,"Wie schwer ist ein Auto ungefähr?","etwas mehr als 1.000 Kilogramm","etwa 100 Kilogramm","etwa 100.000 Kilogramm","100 Kilogramm wiegt ein sehr schwerer Mensch."]
].forEach(e=>{ if(!ESTIM.some(x=>x[2]===e[2])) ESTIM.push(e); });

[[1,2,"🧊","Du legst einen Eiswürfel in die Sonne. Was passiert?","Er schmilzt zu Wasser.","Er wird größer.","Er wird zu Stein.","Wärme macht aus festem Eis wieder flüssiges Wasser."],
 [1,2,"🌧️","Woher kommt der Regen?","aus den Wolken","vom Mond","aus den Bäumen","Wolken bestehen aus winzigen Wassertropfen. Werden sie zu schwer, fallen sie als Regen."],
 [1,3,"🧲","Was zieht ein Magnet an?","einen Nagel aus Eisen","einen Holzlöffel","ein Blatt Papier","Magnete ziehen Eisen an, Holz und Papier nicht."],
 [1,3,"🌙","Warum ist es nachts dunkel?","Die Sonne scheint dann auf die andere Seite der Erde.","Die Sonne ist ausgeschaltet.","Die Wolken sind zu dick.","Die Erde dreht sich. Nachts schaut unsere Seite von der Sonne weg."],
 [1,3,"🐦","Warum fliegen viele Vögel im Herbst weg?","Sie finden hier im Winter zu wenig Futter.","Sie machen Ferien.","Sie haben Angst vor Schnee.","Insekten und Würmer sind im Winter kaum zu finden."],
 [1,3,"🧥","Warum hält eine Jacke dich warm?","Sie hält die Wärme deines Körpers fest.","Sie macht selbst Wärme.","Sie ist schwer.","Die Jacke heizt nicht. Sie lässt deine eigene Wärme nicht weg."],
 [1,2,"🧦","Warum rutschst du mit Socken auf glattem Boden?","Zwischen Socke und Boden ist wenig Reibung.","Socken sind zu warm.","Der Boden ist schief.","Raue Sohlen bremsen, glatte Socken kaum."],
 [2,4,"🎈","Ein Ballon mit Helium steigt nach oben. Warum?","Helium ist leichter als Luft.","Helium ist warm.","Der Ballon hat kleine Flügel.","Was leichter ist als die Luft rundherum, steigt auf."],
 [2,4,"🌲","Ein Holzstück schwimmt, ein Stein geht unter. Warum?","Holz ist leichter als gleich viel Wasser, Stein ist schwerer.","Holz hat schwimmen gelernt.","Der Stein ist nass.","Es kommt nicht auf die Größe an, sondern darauf, wie schwer etwas im Vergleich zu Wasser ist."],
 [2,4,"🌈","Wann kannst du einen Regenbogen sehen?","wenn es regnet und zugleich die Sonne scheint","nur in der Nacht","nur wenn es schneit","Regentropfen zerlegen das Sonnenlicht in seine Farben."],
 [2,4,"🍞","Brot, das lange offen liegt, wird hart. Warum?","Das Wasser im Brot verdunstet.","Das Brot friert ein.","Das Brot wächst.","Im Brot steckt Wasser. An der Luft trocknet es aus."],
 [2,4,"🕯️","Warum wird eine Kerze beim Brennen kleiner?","Das Wachs verbrennt.","Das Wachs versteckt sich im Docht.","Die Kerze schrumpft vor Schreck.","Die Flamme braucht das Wachs als Brennstoff."],
 [2,5,"🦷","Warum soll man nach Süßem die Zähne putzen?","Bakterien machen aus Zucker Säure, die den Zahn angreift.","Zucker färbt die Zähne blau.","Zähne mögen keinen Geschmack.","Die Säure löst mit der Zeit Löcher in den Zahn."],
 [2,5,"🌻","Was braucht eine Pflanze zum Wachsen?","Licht, Wasser und Luft","nur Dunkelheit","Milch und Zucker","Aus Licht, Wasser und einem Gas aus der Luft baut die Pflanze ihre Nahrung."],
 [2,5,"⛰️","Warum hörst du in den Bergen ein Echo?","Der Schall prallt von der Felswand zurück.","Jemand ruft zurück.","Der Wind spricht nach.","Schall wird von harten Flächen zurückgeworfen wie ein Ball von der Wand."],
 [3,5,"🚢","Warum schwimmt ein schweres Schiff aus Stahl?","Es ist innen hohl und verdrängt viel Wasser.","Stahl ist leichter als Wasser.","Der Motor hält es oben.","Das Schiff mit der Luft darin ist leichter als das Wasser, das es wegdrückt."],
 [3,5,"🔥","Du stülpst ein Glas über eine brennende Kerze. Was passiert?","Die Kerze geht bald aus, weil der Sauerstoff verbraucht ist.","Die Kerze brennt heller.","Das Glas schmilzt sofort.","Feuer braucht Sauerstoff aus der Luft."],
 [3,5,"🧂","Warum streut man im Winter Salz auf die Straße?","Salzwasser gefriert erst bei tieferer Temperatur.","Salz ist heiß.","Salz saugt das Eis auf.","Mit Salz bleibt Wasser auch bei einigen Grad unter null flüssig."],
 [3,6,"🌊","Warum gibt es am Meer Ebbe und Flut?","Der Mond zieht das Wasser an.","Die Fische schwimmen hin und her.","Der Wind atmet ein und aus.","Die Anziehungskraft des Mondes und der Sonne bewegt das Meerwasser."],
 [3,6,"🍃","Warum sind Blätter grün?","Sie enthalten einen grünen Farbstoff, mit dem sie Licht einfangen.","Sie werden vom Regen gefärbt.","Grün ist die Farbe von Holz.","Der Farbstoff heißt Blattgrün (Chlorophyll)."],
 [3,6,"🧭","Warum zeigt ein Kompass nach Norden?","Die Erde wirkt wie ein großer Magnet.","Im Norden ist es kälter.","Die Nadel ist auf einer Seite schwerer.","Die Kompassnadel ist selbst ein kleiner Magnet und richtet sich am Magnetfeld der Erde aus."],
 [4,6,"💦","Warum schwitzt du, wenn dir heiß ist?","Verdunstender Schweiß kühlt die Haut.","Schweiß wärmt die Haut.","Der Körper will Wasser loswerden.","Zum Verdunsten braucht Wasser Wärme. Die nimmt es von deiner Haut."],
 [4,6,"🏔️","Warum liegt auf hohen Bergen auch im Sommer Schnee?","Mit der Höhe wird die Luft kälter.","Die Berge sind näher an den Wolken.","Dort scheint nie die Sonne.","Pro 1.000 Meter Höhe wird es etwa 6 K (Kelvin) kälter. Das sind 6 Grad auf dem Thermometer."],
 [4,6,"🔦","Eine Taschenlampe leuchtet nicht mehr. Was prüfst du zuerst?","ob die Batterie leer ist","ob die Lampe die falsche Farbe hat","ob es draußen dunkel ist","Ohne Batterie fließt kein Strom durch die Lampe."],
 [4,6,"🍎","Ein angeschnittener Apfel wird braun. Warum?","Stoffe im Apfel reagieren mit dem Sauerstoff der Luft.","Der Apfel wird schmutzig.","Der Apfel friert.","Etwas Zitronensaft bremst diese Reaktion."],
 [4,6,"🧼","Warum soll man sich vor dem Essen die Hände waschen?","Seife entfernt Krankheitserreger von der Haut.","Nasse Hände greifen besser.","Wasser macht das Essen süßer.","Viele Erreger gelangen über die Hände in den Mund."],
 [5,6,"🚀","Warum schweben Astronauten in der Raumstation?","Station und Astronauten fallen gemeinsam um die Erde herum.","Im Weltall gibt es gar keine Schwerkraft.","Ihre Anzüge sind mit Helium gefüllt.","Die Schwerkraft wirkt dort noch. Weil alles gleich schnell fällt, spürt man sein Gewicht nicht."],
 [5,6,"🌩️","Warum soll man bei Gewitter nicht unter einem einzelnen Baum stehen?","Blitze schlagen oft in hohe, einzeln stehende Dinge ein.","Der Baum fällt bei Regen um.","Unter Bäumen regnet es stärker.","Der Blitz nimmt einen kurzen Weg zum Boden, oft über den höchsten Punkt."],
 [5,6,"🌍","Warum ist es am Äquator wärmer als an den Polen?","Die Sonnenstrahlen treffen dort steiler auf.","Der Äquator ist viel näher an der Sonne.","Dort gibt es mehr Vulkane.","Steile Strahlen bringen mehr Energie auf dieselbe Fläche."],
 [5,6,"🥛","Warum wird Milch im Kühlschrank nicht so schnell sauer?","Bei Kälte vermehren sich Bakterien langsamer.","Kälte tötet alle Bakterien.","Im Kühlschrank ist es dunkel.","Kälte bremst die Bakterien nur. Darum hält Milch auch dort nicht ewig."]
].forEach(e=>{ if(!EXPLAIN.some(x=>x[3]===e[3])) EXPLAIN.push(e); });

"Ein Dreieck hat drei Ecken.|Der Mond kreist um die Erde.|Eine Stunde hat 60 Minuten.|Fische atmen mit Kiemen.|Ameisen sind Insekten.|Der Mount Everest ist der höchste Berg der Erde.|Im Winter sind die Tage kürzer als im Sommer.|Eis ist gefrorenes Wasser.|Fledermäuse sind Säugetiere.|Luxemburg hat drei Amtssprachen.|Ein Schaltjahr hat 366 Tage.|Der Mensch hat zwei Lungenflügel.|Schmetterlinge schlüpfen aus einer Puppe.|Die Sonne ist ein Stern.|Kühe fressen Pflanzen.|Ein Kilometer hat 1.000 Meter.|Paris ist die Hauptstadt von Frankreich.|Honig wird von Bienen gemacht.|Der Februar ist der kürzeste Monat.|Krokodile sind Reptilien.|Das Herz pumpt Blut durch den Körper.|Ein Würfel hat sechs Flächen.|Die Mosel fließt an der Grenze von Luxemburg entlang.|Eulen jagen meistens nachts.|Regenwürmer haben keine Beine.|Zebras haben Streifen.|Eisen kann rosten.|Der Pazifik ist der größte Ozean.|Kängurus leben in Australien.|Der Gepard ist das schnellste Landtier.|Schnecken haben keine Knochen.|Ein Jahrhundert dauert 100 Jahre.|Der Äquator teilt die Erde in eine Nordhälfte und eine Südhälfte.|Ein Quadrat hat vier gleich lange Seiten.|Delfine atmen Luft.|Der Rhein fließt in die Nordsee.".split("|").forEach(x=>{ if(!FACTS.includes(x)) FACTS.push(x); });
"Hunde sind die besten Haustiere.|Lesen macht mehr Spaß als Rechnen.|Der Sommer ist die schönste Jahreszeit.|Brokkoli schmeckt scheußlich.|Fahrradfahren ist cooler als Rollerfahren.|Schlangen sind gruselig.|Französisch klingt schöner als Deutsch.|Pizza ist das leckerste Essen.|Hausaufgaben sind überflüssig.|Rot steht jedem gut.|Schwimmen ist der tollste Sport.|Montage sind schrecklich.|Affen sind lustiger als Löwen.|Man sollte jeden Tag Schokolade essen.|Märchen sind langweilig.|Das Meer ist schöner als die Berge.|Kleine Hunde sind niedlicher als große.|Bücher sind besser als Filme.|Gelbe Blumen sind am hübschesten.|Früh aufstehen ist furchtbar.|Jedes Kind sollte ein Instrument lernen.|Giraffen sehen komisch aus.|Tomatensuppe schmeckt besser als Nudelsuppe.|Luxemburg ist das schönste Land.|Schnee ist herrlich.|Der Zoo sollte länger geöffnet sein.|Kinder sollten später ins Bett dürfen.|Katzenbabys sind das Süßeste auf der Welt.|Vanilleeis ist langweilig.|Dinosaurier sind die spannendsten Tiere.|Wandern ist öde.|Der Herbst ist gemütlich.|Zeichnen ist schwerer als Singen.|30 Grad sind viel zu heiß.|Ein Buch mit 500 Seiten ist zu lang.|Unser Schulhof ist zu klein.".split("|").forEach(x=>{ if(!OPIN.includes(x)) OPIN.push(x); });

[["Du suchst für einen Vortrag, wie schwer ein Elefant ist. Welche Quelle ist am besten?","ein Tierlexikon","ein Witzbuch","ein Bild, das dein Bruder gemalt hat","Ein Lexikon wird von Fachleuten geschrieben und geprüft."],
 ["Auf einem Plakat steht: „9 von 10 Kindern lieben unseren Saft!“ Was solltest du dich fragen?","Wer hat gefragt, und wie viele Kinder waren es?","Welche Farbe hat das Plakat?","Wie heißt der Saft auf Französisch?","Solche Zahlen stammen oft vom Hersteller selbst."],
 ["Ein Freund sagt: „Morgen fällt die Schule aus, das hat mir jemand erzählt.“ Was tust du?","Ich frage die Lehrerin oder meine Eltern.","Ich bleibe auf jeden Fall zu Hause.","Ich erzähle es sofort allen weiter.","Ein Gerücht prüft man bei jemandem, der es wirklich weiß."],
 ["Zwei Internetseiten sagen etwas Verschiedenes über Wölfe. Was ist klug?","eine dritte, verlässliche Quelle suchen","der Seite mit den schöneren Bildern glauben","der Seite glauben, die du zuerst gefunden hast","Wenn mehrere verlässliche Quellen unabhängig dasselbe sagen, stimmt es eher."],
 ["Unter einem Video steht: „Dieses Spielzeug macht dich schlauer! Jetzt kaufen!“ Was ist das?","Werbung","eine Nachricht","ein Eintrag im Lexikon","Wer zum Kaufen auffordert, will etwas verkaufen."],
 ["Wer weiß am besten, wie das Wetter morgen wird?","der Wetterdienst","ein Spruch auf dem Kalender","dein Kuscheltier","Der Wetterdienst misst und berechnet das Wetter mit sehr vielen Daten."],
 ["Im Chat schreibt ein Unbekannter: „Du hast ein Handy gewonnen! Schick mir deine Adresse.“ Was tust du?","nichts schicken und es einem Erwachsenen zeigen","sofort die Adresse schicken","auch noch den Geburtstag dazuschreiben","Echte Gewinne kommen nicht von Unbekannten im Chat. Persönliche Daten gibt man nicht heraus."],
 ["Ein Foto zeigt einen Hai auf einer überfluteten Straße. Was denkst du zuerst?","Bilder können bearbeitet sein, ich prüfe, woher es kommt.","Fotos lügen nie.","Haie wohnen neuerdings in Städten.","Fotos lassen sich leicht verändern oder in einen falschen Zusammenhang stellen."]
].forEach(e=>{ if(!TRUST.some(x=>x[0]===e[0])) TRUST.push(e); });

[[1,"🥤 Am Kiosk","Apfel: 1 Euro<br>Saft: 2 Euro<br>Eis: 3 Euro",["Was kostet am meisten?","das Eis","der Apfel","der Saft","Das Eis kostet 3 Euro, das ist die größte Zahl."],["Du hast 2 Euro. Was kannst du NICHT kaufen?","das Eis","den Apfel","den Saft","Das Eis kostet 3 Euro. Das ist mehr, als du hast."],["Was kosten ein Apfel und ein Saft zusammen?","3 Euro","2 Euro","5 Euro","1 Euro + 2 Euro = 3 Euro."]],
 [2,"🚌 Zettel für den Ausflug","Ausflug zum Bauernhof<br>Abfahrt: 8 Uhr an der Schule<br>Mitbringen: Gummistiefel, Trinkflasche, Brot<br>Rückkehr: 13 Uhr",["Was sollst du an den Füßen tragen?","Gummistiefel","Sandalen","Hausschuhe","Auf dem Zettel steht: Gummistiefel mitbringen."],["Wie lange dauert der Ausflug?","5 Stunden","8 Stunden","13 Stunden","Von 8 Uhr bis 13 Uhr sind es 5 Stunden."],["Warum wohl Gummistiefel?","Auf dem Bauernhof kann es matschig sein.","Im Bus ist es nass.","Kühe mögen Stiefel.","Das steht nicht da. Du musst selbst überlegen: Stall und Wiese sind oft nass und schmutzig."]],
 [3,"📋 Regeln im Schwimmbad","1. Vor dem Schwimmen duschen.<br>2. Nicht vom Beckenrand springen.<br>3. Kinder unter 7 Jahren nur mit einem Erwachsenen.<br>4. Das Bad schließt um 18 Uhr.",["Mila ist 6 Jahre alt. Darf sie allein ins Bad?","Nein, nur mit einem Erwachsenen.","Ja, ab 6 Jahren darf man allein.","Ja, wenn sie vorher duscht.","Regel 3: Kinder unter 7 Jahren nur mit einem Erwachsenen. 6 ist kleiner als 7."],["Es ist 17:45 Uhr. Wie lange kannst du noch schwimmen?","15 Minuten","45 Minuten","1 Stunde","Von 17:45 Uhr bis 18 Uhr sind es 15 Minuten."],["Warum soll man vor dem Schwimmen duschen?","damit das Wasser im Becken sauber bleibt","damit man schneller schwimmt","damit die Haare trocken bleiben","Das steht nicht da. Überlege: Schmutz und Creme sollen nicht ins Becken."]],
 [4,"📦 Tierfutter bestellen","Heu, 1 kg: 3 €<br>Körnerfutter, 1 kg: 4 €<br>Versand: 5 €<br>Ab 30 € Einkauf ist der Versand kostenlos.",["Du bestellst 2 kg Heu und 1 kg Körnerfutter. Was kostet die Ware ohne Versand?","10 €","7 €","15 €","2 · 3 € + 4 € = 10 €."],["Wie viel bezahlst du für diese Bestellung insgesamt?","15 €","10 €","12 €","10 € Ware + 5 € Versand, denn 10 € sind weniger als 30 €."],["Du bestellst 10 kg Heu. Was bezahlst du insgesamt?","30 €","35 €","25 €","10 · 3 € = 30 €. Ab 30 € ist der Versand kostenlos."]],
 [5,"📰 Meldung aus dem Tierpark","Im Tierpark wurden gestern drei Luchse geboren. Die Jungen wiegen je etwa 300 Gramm und sind noch blind. Erst nach etwa zwei Wochen öffnen sie die Augen. Besucher können die Tiere frühestens in zwei Monaten sehen, weil die Mutter jetzt Ruhe braucht.",["Wie viel wiegen die drei Jungen zusammen ungefähr?","900 Gramm","300 Gramm","3 Kilogramm","3 · 300 Gramm = 900 Gramm."],["Warum dürfen Besucher die Jungen noch nicht sehen?","Die Mutter braucht Ruhe.","Die Jungen sind zu schwer.","Der Tierpark ist geschlossen.","Das steht im letzten Satz."],["Was erfährst du aus der Meldung NICHT?","wie die Jungen heißen","wann sie die Augen öffnen","wie viele Junge es sind","Namen werden nirgends genannt. Genau lesen heißt auch merken, was fehlt."]],
 [6,"📊 Umfrage in der Klasse","20 Kinder einer Klasse wurden gefragt: „Soll die große Pause länger werden?“<br>12 sagten Nein, 5 sagten Ja, 3 hatten keine Meinung.<br>Die Schülerzeitung schreibt: „Fast alle Kinder der Schule sind dagegen!“",["Wie viele der befragten Kinder sagten Nein?","12 von 20","fast alle","5 von 20","Das steht in der zweiten Zeile."],["Was ist an der Überschrift der Schülerzeitung falsch?","Gefragt wurde nur eine Klasse, und 12 von 20 sind nicht „fast alle“.","Die Zahlen ergeben zusammen nicht 20.","Es wurden zu viele Kinder gefragt.","Von einer Klasse kann man nicht auf die ganze Schule schließen, und 12 von 20 sind nur etwas mehr als die Hälfte."],["Wie viel Prozent der Befragten sagten Ja?","25 %","5 %","50 %","5 von 20 ist ein Viertel, also 25 %."]]
].forEach(e=>{ if(!LOTEXT.some(x=>x[1]===e[1])) LOTEXT.push(e); });

/* ---------- Mehr Rezepte zum Umrechnen ---------- */
const REZ=[["🍽️ Waffeln","Personen",[["Mehl",240,"g"],["Milch",200,"ml"],["Eier",2,"Stück"]]],["🍝 Nudeln mit Tomatensoße","Personen",[["Nudeln",400,"g"],["Tomaten",600,"g"],["Zwiebeln",2,"Stück"]]],["🥣 Müsli-Riegel","Riegel",[["Haferflocken",160,"g"],["Honig",80,"g"],["Nüsse",60,"g"]]],["🍹 Kinder-Bowle","Gläser",[["Apfelsaft",600,"ml"],["Mineralwasser",400,"ml"],["Orangen",2,"Stück"]]],["🐹 Knabberstangen für Meerschweinchen","Stangen",[["Haferflocken",100,"g"],["Möhren",2,"Stück"],["Wasser",60,"ml"]]],["🥔 Kartoffelsuppe","Personen",[["Kartoffeln",600,"g"],["Möhren",4,"Stück"],["Wasser",800,"ml"]]],["🍓 Erdbeer-Quark","Personen",[["Quark",500,"g"],["Erdbeeren",300,"g"],["Milch",100,"ml"]]],["🥗 Nudelsalat","Personen",[["Nudeln",300,"g"],["Erbsen",120,"g"],["Tomaten",4,"Stück"]]]];
more("a_rezept", 8, function(R,c){ const [t,per,ing]=R.pick(REZ); const n=c.g<=4?R.pick([2,8,12]):R.pick([2,6,10,14]), f=n/4, [A,B]=R.sample(ing,2); const l=R.int(2,c.g<=4?3:5), haveA=A[1]*l; const tab=loTable(["Zutat","für 4 "+per],ing.map(i=>[i[0],i[1]+" "+i[2]]));
  const was=x=>x[2]==="Stück"?"Wie viele":x[2]==="g"?"Wie viel Gramm":"Wie viel Milliliter", hab=(x,m)=>m+" "+(x[2]==="Stück"?x[0]:x[2]+" "+x[0]);
  const qs=[un(`${was(A)} ${A[0]} brauchst du für <b>${n} ${per}</b>?`,A[1]*f,A[2]==="Stück"?"":A[2],n<4?[`${n} ist die Hälfte von 4, also brauchst du die halbe Menge.`,`${A[1]} : 2 = <b>${A[1]/2}</b>`]:Number.isInteger(f)?[`${n} ist ${f}-mal so viel wie 4.`,`${A[1]} · ${f} = <b>${A[1]*f}</b>`]:[`Rechne erst für 2 ${per}: ${A[1]} : 2 = ${A[1]/2}`,`${n} ist ${n/2}-mal 2: ${A[1]/2} · ${n/2} = <b>${A[1]*f}</b>`]),
   un(`Du hast ${hab(A,haveA)} und von allem anderen genug. Für wie viele ${per} reicht das höchstens?`,4*l,"",[`${hab(A,A[1])} reichen für 4 ${per}.`,`${haveA} : ${A[1]} = ${l}, also ${l}-mal das Rezept.`,`${l} · 4 = <b>${4*l}</b> ${per}`])];
  if(c.g>=4){ const lb=l+1; qs.push(un(`Jetzt hast du ${hab(A,haveA)}, aber nur ${hab(B,B[1]*lb)}. Für wie viele ${per} reicht es höchstens?`,4*l,"",[`${A[0]}: reicht für ${4*l} ${per}.`,`${B[0]}: ${B[1]*lb} : ${B[1]} = ${lb}, reicht für ${4*lb} ${per}.`,`Was zuerst ausgeht, bestimmt das Ergebnis: höchstens <b>${4*l}</b>.`])); }
  const u=unitTask(t,tab,qs,`Das Rezept ist für 4 ${per}. Du brauchst: ${ing.map(i=>i[1]+" "+(i[2]==="Stück"?"":i[2]==="g"?"Gramm ":"Milliliter ")+i[0]).join(", ")}. ${strip(qs[0].q)}`); u.key="rez|"+t+"|"+A[0]+"|"+n+"|"+l; return u; });
});
