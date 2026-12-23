/* Labor: Luxemburgisch, Latein, Spanisch, Italienisch, Kunst, Musik und mehr Informatik. Formen werden aus Regeln gebildet. */
const SPX=(id,sy,de,fr,y,s,o)=>topic({id,sy,de,fr,f:"sp",y,s,...o});
/* ---------- Luxemburgisch ---------- */
const LBM="Bam Dësch Apel Hond Stull Zuch Fësch Vugel Noper Reen Schnéi Toun Kaffi Wäin Owend Iesel Kéis Téi Läffel Gaart Bus Auto Fiels Keller Haff Hutt Numm Frënd Papp Brudder Monni Teller Zockerbäcker Ueleg Insekt Alldag Zuel".split(" ").filter(x=>x!=="Zuel"&&x!=="Insekt");
const nr=w=>/^[aeiouäëéèöüy]/i.test(w)||/^[dhntz]/i.test(w);
SPX("lbn","Nr","Luxemburgisch: n-Regel","Règle du n (luxembourgeois)",[7,10],"lb",{
 th:()=>"Das n am Wortende bleibt nur vor Vokalen und vor d, h, n, t, z. Vor allen anderen Buchstaben fällt es weg: den Hond, aber de Bus.",
 gen(R,c){ const w=R.pick(LBM), k=nr(w), t=R.int(0,2), ex=[`${w} beginnt mit ${w[0]}: Das n ${k?"bleibt":"fällt weg"}.`];
  const [mit,ohne,satz]=[["den","de",x=>`Ech gesinn … ${x}.`],["mäin","mäi",x=>`Dat ass … ${x}.`],["een","ee",x=>`Dat ass … ${x}.`]][t]; return mc(R,`${satz(w)} Was passt?`,k?mit:ohne,t===0?[k?"de":"den","dem","dat"]:t===1?[k?"mäi":"mäin","meng","mengem"]:[k?"ee":"een","eng","engem"],{ex}); }});
const LBW="Kartoffel|Gromper;Schmetterling|Päiperlek;Frosch|Fräsch;Großmutter|Boma;Großvater|Bopa;Fahrrad|Vëlo;Gabel|Forschett;Regenschirm|Prabbeli;Erdbeere|Äerdbier;Kirsche|Kiischt;Igel|Kéiseker;Eichhörnchen|Kaweechelchen;Schule|Schoul;Weihnachten|Chrëschtdag;Ostern|Ouschteren;Geburtstag|Gebuertsdag;Frühling|Fréijoer;Herbst|Hierscht;Winter|Wanter;Donnerstag|Donneschdeg;Samstag|Samschdeg;gestern|gëschter;heute|haut;immer|ëmmer;vielleicht|vläicht;Tür|Dier;Küche|Kichen;Hose|Box;Kleid|Kleed;Mädchen|Meedchen;Junge|Jong;Arbeit|Aarbecht;Zwiebel|Ënn;Möhre|Muert;Taschentuch|Nuesschnappech;Feuerwehr|Pompjeeën;Brot|Brout;Milch|Mëllech;Schwester|Schwëster;Freund|Frënd".split(";").map(x=>x.split("|"));
SPX("lbw","Wi","Luxemburgisch: Wörter und Schreibung","Vocabulaire luxembourgeois",[7,10],"lb",{
 th:()=>"Das ë klingt wie das kurze e in „Dësch“, das é in „Schnéi“ ist hell. Nomen schreibt man groß, wie im Deutschen.",
 gen(R,c){ const p=R.pick(LBW), O=R.sample(LBW.filter(x=>x!==p),3), t=R.int(0,2); if(t===0) return mc(R,`Was heißt „${p[0]}“ auf Luxemburgisch?`,p[1],O.map(x=>x[1]),{ex:[`${p[0]}: ${p[1]}`]}); if(t===1) return mc(R,`Was bedeutet „${p[1]}“?`,p[0],O.map(x=>x[0]),{ex:[`${p[1]}: ${p[0]}`]}); return txt(`Schreibe auf Luxemburgisch: <b>${p[0]}</b>`,p[1],{lng:"lb",ex:[`${p[0]}: ${p[1]}`]}); }});
const LBV={"sinn (sein)":["sinn","bass","ass","sinn","sidd","sinn"],"hunn (haben)":["hunn","hues","huet","hunn","hutt","hunn"],"goen (gehen)":["ginn","gees","geet","ginn","gitt","ginn"],"kommen":["kommen","kënns","kënnt","kommen","kommt","kommen"],"gesinn (sehen)":["gesinn","gesäis","gesäit","gesinn","gesitt","gesinn"],"wëssen":["weess","weess","weess","wëssen","wësst","wëssen"],"kënnen":["kann","kanns","kann","kënnen","kënnt","kënnen"],"maachen":["maachen","méchs","mécht","maachen","maacht","maachen"],"schwätzen (sprechen)":["schwätzen","schwätz","schwätzt","schwätzen","schwätzt","schwätzen"]}, LBP=["ech","du","hien","mir","dir","si (Mehrzahl)"];
SPX("lbv","Vl","Luxemburgisch: Verben","Verbes luxembourgeois",[7,10],"lb",{
 th:()=>"Personen: ech, du, hien/si/hatt, mir, dir, si. Viele häufige Verben ändern ihren Vokal: ech kommen, du kënns, hien kënnt.",
 gen(R,c){ const v=R.pick(Object.keys(LBV)), F=LBV[v], i=R.int(0,5), W=uniq([...F,...LBV[R.pick(Object.keys(LBV).filter(x=>x!==v))]]).filter(x=>x!==F[i]); const ex=[LBP.map((p,k)=>`${p.replace(" (Mehrzahl)","")} ${F[k]}`).join(", ")]; return R.chance(.6)?mc(R,`<b>${v}</b>: ${LBP[i]} …`,F[i],R.shuf(W).slice(0,3),{ex}):txt(`<b>${v}</b>: Ergänze: ${LBP[i]} …`,F[i],{lng:"lb",ex}); }});

/* ---------- Latein ---------- */
const DEKL={a:["a","ae","ae","am","a (lang)","ae","arum","is","as","is"],us:["us","i","o","um","o","i","orum","is","os","is"],um:["um","i","o","um","o","a","orum","is","a","is"]}, KAS=["Nominativ","Genitiv","Dativ","Akkusativ","Ablativ"];
const LNOM=[["amic","a","Freundin"],["puell","a","Mädchen"],["silv","a","Wald"],["terr","a","Erde"],["vi","a","Weg"],["domin","us","Herr"],["serv","us","Sklave"],["amic","us","Freund"],["hort","us","Garten"],["equ","us","Pferd"],["templ","um","Tempel"],["don","um","Geschenk"],["verb","um","Wort"],["bell","um","Krieg"]];
SPX("lde","La","Latein: Fälle","Déclinaisons latines",[8,11],"la",{
 th:()=>"Der Fall steckt in der Endung. a-Deklination: amica, amicae, amicae, amicam, amica. o-Deklination: servus, servi, servo, servum, servo. Der Akkusativ ist oft das Objekt.",
 gen(R,c){ const n=R.pick(LNOM), D=DEKL[n[1]], i=R.pick([1,2,3,4,5,6,7,8]), pl=i>4, e=D[i].replace(" (lang)",""), f=n[0]+e; const nom=n[0]+n[1]; const alle=uniq(D.map(x=>n[0]+x.replace(" (lang)",""))); const ex=[`Singular: ${D.slice(0,5).map(x=>n[0]+x.replace(" (lang)","")).join(", ")}`,`Plural: ${D.slice(5).map(x=>n[0]+x).join(", ")}`];
  if(R.chance(.65)) return mc(R,`<b>${nom}</b> (${n[2]}): Wie lautet der ${KAS[i%5]} ${pl?"Plural":"Singular"}?`,f,R.shuf(alle.filter(x=>x!==f)).slice(0,3),{ex}); return txt(`Bilde den ${KAS[i%5]} ${pl?"Plural":"Singular"} von <b>${nom}</b> (${n[2]}).`,f,{lng:"la",ex}); }});
const LVER=[["laud","lob"],["am","lieb"],["narr","erzähl"],["monstr","zeig"],["salut","grüß"]], LPER=["ich","du","er/sie/es","wir","ihr","sie (Mehrzahl)"], LEND={praes:["o","as","at","amus","atis","ant"],impf:["abam","abas","abat","abamus","abatis","abant"],perf:["avi","avisti","avit","avimus","avistis","averunt"],fut:["abo","abis","abit","abimus","abitis","abunt"]};
const LDEU=(s,t,i)=>{ const p=["ich","du","er/sie/es","wir","ihr","sie"][i]; const pr=["e",s.endsWith("ß")?"t":"st","t","en","t","en"][i], im=["te","test","te","ten","tet","ten"][i], ha=["habe","hast","hat","haben","habt","haben"][i], we=["werde","wirst","wird","werden","werdet","werden"][i]; const part=/^erz/.test(s)?s+"t":"ge"+s+"t"; return t==="praes"?`${p} ${s}${pr}`:t==="impf"?`${p} ${s}${im}`:t==="perf"?`${p} ${ha} ${part}`:`${p} ${we} ${s}en`; };
SPX("lve","Vr","Latein: Verben","Conjugaison latine",[8,12],"la",{
 th:()=>"Die Person steckt in der Endung: -o/-m, -s, -t, -mus, -tis, -nt. Imperfekt erkennst du an -ba-, das Futur der a-Verben an -bi-, das Perfekt oft an -v-.",
 gen(R,c){ const v=R.pick(LVER), T0=c.y>=9?["praes","impf","perf","fut"]:["praes","impf"], t=R.pick(T0), i=R.int(0,5), f=v[0]+LEND[t][i], NM={praes:"Präsens",impf:"Imperfekt",perf:"Perfekt",fut:"Futur"}; const ex=[`${v[0]}are, ${NM[t]}: ${LEND[t].map(e=>v[0]+e).join(", ")}`,`${f}: ${LDEU(v[1],t,i)}`];
  if(R.chance(.55)){ const W=[]; [[t,(i+1)%6],[t,(i+3)%6],[T0.find(x=>x!==t),i],[R.pick(T0),R.int(0,5)]].forEach(([a,b])=>W.push(LDEU(v[1],a,b))); return mc(R,`Übersetze: <b>${f}</b> (${v[0]}are: ${v[1]}en)`,LDEU(v[1],t,i),uniq(W),{ex}); }
  return mc(R,`${v[0]}are (${v[1]}en): Welche Form ist ${LPER[i]}, ${NM[t]}?`,f,uniq([v[0]+LEND[t][(i+2)%6],v[0]+LEND[T0.find(x=>x!==t)][i],v[0]+LEND[t][(i+4)%6]]),{ex}); }});
const LVOK="aqua|Wasser|das Aquarium;terra|Erde|das Terrarium;liber|Buch|frz. livre;schola|Schule|die Schule;pater|Vater|frz. père;mater|Mutter|frz. mère;frater|Bruder|frz. frère;amicus|Freund|frz. ami;magnus|groß|das Magnum;bonus|gut|der Bonus;multi|viele|der Multivitaminsaft;novus|neu|die Innovation;videre|sehen|das Video;audire|hören|das Audio;scribere|schreiben|frz. écrire;venire|kommen|frz. venir;tempus|Zeit|das Tempo;manus|Hand|manuell;urbs|Stadt|urban;corpus|Körper|korpulent;lux|Licht|frz. lumière;nox|Nacht|frz. nuit;dies|Tag|engl. diary;homo|Mensch|frz. homme;vita|Leben|das Vitamin;mors|Tod|frz. mort;pax|Frieden|frz. paix;rex|König|frz. roi;miles|Soldat|das Militär;portare|tragen|der Transport".split(";").map(x=>x.split("|"));
SPX("lvo","Vo","Latein: Wörter und Kultur","Vocabulaire et civilisation latine",[8,13],"la",{
 th:()=>"Viele lateinische Wörter leben weiter, im Französischen besonders. Wer Latein kann, erschließt sich fremde Wörter: videre steckt in Video, portare in Transport.",
 gen:mix([[6,(R,c)=>{ const p=R.pick(LVOK), O=R.sample(LVOK.filter(x=>x!==p),3), ex=[`${p[0]}: ${p[1]}. Verwandt: ${p[2]}`]; return R.chance(.6)?mc(R,`Was bedeutet <b>${p[0]}</b>?`,p[1],O.map(x=>x[1]),{ex}):mc(R,`Wie heißt „${p[1]}“ auf Latein?`,p[0],O.map(x=>x[0]),{ex}); }],
  [4,fromBank(bank(`8|13|Was bedeutet „Veni, vidi, vici“?|Ich kam, ich sah, ich siegte.|Ich kam, ich blieb, ich ging.|Wer sucht, der findet.|Leben und leben lassen.|Der Satz wird Caesar zugeschrieben.
8|13|Was bedeutet „Carpe diem“?|Nutze den Tag.|Hüte dich vor dem Hund.|Guten Tag.|Der Würfel ist gefallen.|
8|13|Was bedeutet „Cave canem“?|Vorsicht vor dem Hund!|Nutze den Tag!|Sing ein Lied!|Tritt ein!|
8|13|Was war das Forum Romanum?|der Marktplatz und Mittelpunkt des öffentlichen Lebens|ein Badehaus|ein Schiff|eine Festung am Rhein|
8|13|Was waren die Thermen?|öffentliche Bäder|Tempel|Getreidespeicher|Schulen|
8|13|Wer erzog nach der Sage Romulus und Remus zuerst?|eine Wölfin|ein Adler|eine Königin|ein Soldat|
8|13|Wie hieß das Gewand freier römischer Bürger?|Toga|Kimono|Kilt|Chiton|
8|13|Wie heißt der römische Göttervater?|Jupiter|Mars|Neptun|Merkur|Bei den Griechen heißt er Zeus.`))]])});

/* ---------- Spanisch und Italienisch ---------- */
const rom=(id,sy,de,fr,s,P0,E0,IRR,VB,VOK,th,akz)=>{
 SPX(id+"v",sy[0],de+": Verben",fr+": verbes",[10,13],s,{th:()=>th[0],gen(R,c){ let F,inf,bed; if(R.chance(.4)){ inf=R.pick(Object.keys(IRR)); [bed,...F]=IRR[inf]; } else { const v=R.pick(VB); inf=v[0]; bed=v[1]; const k=inf.slice(-(3-(s==="es"))); F=E0[k].map(e=>v[2]+e); } const i=R.int(0,5), ex=[P0.map((p,k)=>`${p} ${F[k]}`).join(", ")]; const W=R.shuf(uniq(F).filter(x=>x!==F[i])).slice(0,3); return R.chance(.6)?mc(R,`<b>${inf}</b> (${bed}): ${P0[i]} …`,F[i],W,{ex}):txt(`<b>${inf}</b> (${bed}): Ergänze: ${P0[i]} …`,F[i],{lng:s,ex}); }});
 SPX(id+"w",sy[1],de+": Wörter",fr+": vocabulaire",[10,13],s,{th:()=>th[1],gen(R,c){ const p=R.pick(VOK), O=R.sample(VOK.filter(x=>x!==p),3), t=R.int(0,2), ex=[`${p[0]}: ${p[1]}`]; return t===0?mc(R,`Was bedeutet „${p[0]}“?`,p[1],O.map(x=>x[1]),{ex}):t===1?mc(R,`Wie sagt man „${p[1]}“ auf ${de}?`,p[0],O.map(x=>x[0]),{ex}):txt(`Schreibe auf ${de}: <b>${p[1]}</b>`,p[0],{lng:s,ex}); }}); };
const VL=s=>s.split(";").map(x=>x.split("|"));
rom("esp",["Ev","Es"],"Spanisch","Espagnol","es",["yo","tú","él/ella","nosotros","vosotros","ellos"],{ar:["o","as","a","amos","áis","an"],er:["o","es","e","emos","éis","en"],ir:["o","es","e","imos","ís","en"]},
 {ser:["sein, Eigenschaft","soy","eres","es","somos","sois","son"],estar:["sein, Zustand oder Ort","estoy","estás","está","estamos","estáis","están"],tener:["haben","tengo","tienes","tiene","tenemos","tenéis","tienen"],ir:["gehen","voy","vas","va","vamos","vais","van"],hacer:["machen","hago","haces","hace","hacemos","hacéis","hacen"],querer:["wollen","quiero","quieres","quiere","queremos","queréis","quieren"]},
 [["hablar","sprechen","habl"],["trabajar","arbeiten","trabaj"],["comprar","kaufen","compr"],["comer","essen","com"],["beber","trinken","beb"],["vivir","leben","viv"],["escribir","schreiben","escrib"]],
 VL("la casa|das Haus;el libro|das Buch;la escuela|die Schule;el agua|das Wasser;el pan|das Brot;el perro|der Hund;el gato|die Katze;la ciudad|die Stadt;la playa|der Strand;el hermano|der Bruder;la hermana|die Schwester;el tiempo|die Zeit;hoy|heute;mañana|morgen;ayer|gestern;gracias|danke;por favor|bitte;buenos días|guten Tag;adiós|auf Wiedersehen;grande|groß;pequeño|klein;rojo|rot;azul|blau;siempre|immer;nunca|nie;lunes|Montag;viernes|Freitag;siete|sieben;quince|fünfzehn;la leche|die Milch"),
 ["Regelmäßig: hablar, hablo, hablas, habla, hablamos, habláis, hablan. Sein gibt es zweimal: ser für Eigenschaften, estar für Zustand und Ort.","Nomen auf -o sind meist männlich (el libro), auf -a meist weiblich (la casa). Ausnahmen: el día, la mano."]);
rom("ita",["Iv","It"],"Italienisch","Italien","it",["io","tu","lui/lei","noi","voi","loro"],{are:["o","i","a","iamo","ate","ano"],ere:["o","i","e","iamo","ete","ono"],ire:["o","i","e","iamo","ite","ono"]},
 {essere:["sein","sono","sei","è","siamo","siete","sono"],avere:["haben","ho","hai","ha","abbiamo","avete","hanno"],andare:["gehen","vado","vai","va","andiamo","andate","vanno"],fare:["machen","faccio","fai","fa","facciamo","fate","fanno"],volere:["wollen","voglio","vuoi","vuole","vogliamo","volete","vogliono"]},
 [["parlare","sprechen","parl"],["lavorare","arbeiten","lavor"],["comprare","kaufen","compr"],["prendere","nehmen","prend"],["vedere","sehen","ved"],["scrivere","schreiben","scriv"],["dormire","schlafen","dorm"],["aprire","öffnen","apr"]],
 VL("la casa|das Haus;il libro|das Buch;la scuola|die Schule;l'acqua|das Wasser;il pane|das Brot;il cane|der Hund;il gatto|die Katze;la città|die Stadt;la spiaggia|der Strand;il fratello|der Bruder;la sorella|die Schwester;il tempo|die Zeit;oggi|heute;domani|morgen;ieri|gestern;grazie|danke;per favore|bitte;buongiorno|guten Tag;arrivederci|auf Wiedersehen;grande|groß;piccolo|klein;rosso|rot;blu|blau;sempre|immer;mai|nie;lunedì|Montag;venerdì|Freitag;sette|sieben;quindici|fünfzehn;il latte|die Milch"),
 ["Regelmäßig: parlare, parlo, parli, parla, parliamo, parlate, parlano. Das Personalpronomen lässt man meist weg.","Nomen auf -o sind meist männlich (il libro, Plural i libri), auf -a meist weiblich (la casa, Plural le case)."]);

/* ---------- Kunst und Musik ---------- */
const KU=(id,sy,de,fr,y,s,o)=>topic({id,sy,de,fr,f:"we",y,s,...o});
const FLECK=L=>`<svg viewBox="0 0 ${L.length*70} 60" style="width:${L.length*70}px;max-width:100%;display:block;margin:auto" role="img" aria-label="Farbflächen">${L.map((c,i)=>`<rect x="${i*70+5}" y="5" width="60" height="50" rx="8" fill="${c}" stroke="#8898c8"/>`).join("")}</svg>`;
KU("ku1","Ku","Farbe, Form, Raum","Couleur, forme, espace",[7,13],"ku",{
 th:()=>"Grundfarben beim Malen: Gelb, Rot, Blau. Komplementärfarben liegen im Farbkreis gegenüber und steigern sich: Rot und Grün, Blau und Orange, Gelb und Violett.",
 gen:mix([[4,(R,c)=>{ const M=[["Gelb","Blau","Grün","#f4d21f","#2457c5"],["Gelb","Rot","Orange","#f4d21f","#d8271c"],["Rot","Blau","Violett","#d8271c","#2457c5"]], C=[["Rot","Grün","#d8271c"],["Blau","Orange","#2457c5"],["Gelb","Violett","#f4d21f"],["Grün","Rot","#2e9b45"],["Orange","Blau","#f08a1d"],["Violett","Gelb","#7d3ca8"]]; if(R.chance(.4)){ const m=R.pick(M); return mc(R,"Was entsteht, wenn du diese beiden Farben mischst?",m[2],["Grün","Orange","Violett","Braun"].filter(x=>x!==m[2]),{svg:FLECK([m[3],m[4]]),ex:[`${m[0]} und ${m[1]} ergeben ${m[2]}.`]}); } const k=R.pick(C); return mc(R,"Wie heißt die Komplementärfarbe zu dieser Farbe?",k[1],["Rot","Grün","Blau","Orange","Gelb","Violett"].filter(x=>x!==k[1]&&x!==k[0]).slice(0,3),{svg:FLECK([k[2]]),ex:[`${k[0]} und ${k[1]} liegen im Farbkreis gegenüber.`]}); }],
  [6,fromBank(bank(`7|13|Was ist ein Fluchtpunkt?|der Punkt, auf den parallele Linien im Bild zulaufen|der Rand des Bildes|der hellste Punkt|die Unterschrift|
7|13|Wie wirken ferne Berge in der Luftperspektive?|heller und bläulicher|dunkler und röter|schärfer|größer|
7|13|Was zeigt ein Stillleben?|unbewegte Gegenstände|eine Schlacht|einen Menschen|eine Stadt|
7|13|Was sind warme Farben?|Rot, Orange, Gelb|Blau, Grün, Türkis|Schwarz und Weiß|Grau und Silber|
7|13|Was macht man bei einer Collage?|verschiedene Materialien zusammenkleben|in Stein hauen|mit Licht malen|Ton brennen|
8|13|Wie heißt ein Druck, bei dem man Linien in Linoleum schneidet?|Hochdruck (Linolschnitt)|Tiefdruck (Radierung)|Siebdruck|Offsetdruck|Gedruckt wird, was stehen bleibt.
9|13|Was beschreibt der Goldene Schnitt?|ein Teilungsverhältnis von etwa 1 zu 1,618|eine Farbe|eine Schnitttechnik|einen Bilderrahmen|
9|13|Was untersucht eine Bildanalyse zuerst?|was man sieht: Motiv, Aufbau, Farbe|den Preis|die Größe des Museums|die eigene Laune|`))]])});
KU("ku2","Kg","Kunstgeschichte","Histoire de l'art",[8,13],"ku",{
 th:()=>"Grobe Reihenfolge: Romanik, Gotik, Renaissance, Barock, Klassizismus, Romantik, Impressionismus, Expressionismus, Kubismus, Surrealismus, Pop-Art.",
 gen:mix([[3,(R,c)=>{ const E=["Romanik","Gotik","Renaissance","Barock","Impressionismus","Kubismus","Pop-Art"], S4=R.sample(E.map((e,i)=>[e,i]),4).sort((a,b)=>a[1]-b[1]), f=R.chance(.5); return mc(R,`Welche Epoche ist die ${f?"älteste":"jüngste"}?`,S4[f?0:3][0],S4.filter((_,k)=>k!==(f?0:3)).map(x=>x[0]),{ex:[`Reihenfolge: ${S4.map(x=>x[0]).join(", ")}`]}); }],
  [6,fromBank(bank(`8|13|Woran erkennt man eine gotische Kirche?|an Spitzbögen und hohen Fenstern|an Rundbögen und dicken Mauern|an Zwiebeltürmen|an Glasfassaden|
8|13|Woran erkennt man romanische Bauten?|an Rundbögen und dicken Mauern|an Spitzbögen|an Betonflächen|an Kuppeln aus Glas|
8|13|Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt|
8|13|Was wollten die Impressionisten festhalten?|den flüchtigen Eindruck von Licht und Farbe|genaue Umrisse|biblische Szenen|geometrische Formen|
8|13|Welcher Künstler gründete mit Georges Braque den Kubismus?|Pablo Picasso|Claude Monet|Salvador Dalí|Andy Warhol|
9|13|Was kennzeichnet barocke Malerei?|starke Kontraste von Licht und Schatten, viel Bewegung|flache Farbflächen|nur Linien|absichtliche Leere|
9|13|Welcher luxemburgische Fotograf stellte die Ausstellung „The Family of Man“ zusammen?|Edward Steichen|Gust Trémont|Joseph Kutter|Dominique Lang|Sie hängt im Schloss Clerf.
9|13|Welcher Luxemburger Maler steht dem Expressionismus nahe?|Joseph Kutter|Edward Steichen|Lucien Wercollier|Claus Cito|
10|13|Was zeigt der Surrealismus?|Träume und Unbewusstes|den Alltag der Bauern|exakte Technik|Werbung|
10|13|Welches Thema griff die Pop-Art auf?|Konsum und Massenmedien|Heiligenbilder|Landschaften bei Nacht|die Antike|`))]])});

const TON=["c'","d'","e'","f'","g'","a'","h'","c''","d''","e''","f''","g''"], HT=[0,2,4,5,7,9,11,12,14,16,17,19], IV={1:"kleine Sekunde",2:"große Sekunde",3:"kleine Terz",4:"große Terz",5:"reine Quarte",7:"reine Quinte",8:"kleine Sexte",9:"große Sexte",10:"kleine Septime",11:"große Septime",12:"Oktave"};
const TONN=i=>TON[i].replace(/'/g,"").toUpperCase();
/* Notenlinien: e' liegt auf der untersten Linie */
const NOTEN=L=>{ const y=i=>70-(i-2)*6, w=70+L.length*50; return `<svg viewBox="0 0 ${w} 108" style="width:${w*1.25}px;max-width:100%;display:block;margin:auto" role="img" aria-label="Noten im Violinschlüssel">${[0,1,2,3,4].map(k=>`<line x1="6" x2="${w-6}" y1="${70-k*12}" y2="${70-k*12}" stroke="currentColor" stroke-width="1.4"/>`).join("")}<text x="8" y="74" font-size="62" fill="currentColor" font-family="'Noto Music','Bravura Text','Apple Symbols','Segoe UI Symbol',serif">𝄞</text>${L.map((n,k)=>{ const x=80+k*50, up=n<6; return `${n===0?`<line x1="${x-13}" x2="${x+13}" y1="82" y2="82" stroke="currentColor" stroke-width="1.4"/>`:""}<ellipse cx="${x}" cy="${y(n)}" rx="7.5" ry="5.6" transform="rotate(-20 ${x} ${y(n)})" fill="currentColor"/><line x1="${up?x+7:x-7}" x2="${up?x+7:x-7}" y1="${y(n)}" y2="${up?y(n)-36:y(n)+36}" stroke="currentColor" stroke-width="1.8"/>`; }).join("")}</svg>`; };
KU("mu1","No","Noten und Intervalle","Notes et intervalles",[7,13],"mu",{
 th:()=>"Im Violinschlüssel liegt G auf der zweiten Linie von unten. Zwischen den Linien stehen von unten F, A, C, E. Halbtonschritte ohne schwarze Taste: E–F und H–C.",
 gen(R,c){ const t=R.int(0,c.y>=8?4:2);
  if(t<2){ const i=R.int(0,11); return mc(R,"Wie heißt diese Note?",TONN(i),R.sample(["C","D","E","F","G","A","H"].filter(x=>x!==TONN(i)),3),{svg:NOTEN([i]),ex:[`Die Note heißt ${TONN(i)}.`,"Linien von unten: E, G, H, D, F. Zwischenräume: F, A, C, E."]}); }
  if(t===2){ const V=[["Ganze",4],["Halbe",2],["Viertel",1],["Achtel",.5]], a=R.pick(V), b=R.pick(V), n=R.int(1,3), m=R.int(1,2); const nm=(k,v)=>`${k} ${v[0]}${k>1&&/e$/.test(v[0])?"":""}`; return num(`Wie viele Schläge (Viertel) dauern zusammen: ${nm(n,a)} und ${nm(m,b)}?`,n*a[1]+m*b[1],{ex:["Ganze: 4 Schläge, Halbe: 2, Viertel: 1, Achtel: ein halber.",`$${n}\\cdot${N(a[1])}+${m}\\cdot${N(b[1])}=${N(n*a[1]+m*b[1])}$`]}); }
  const a=R.int(0,7), b=R.int(a+1,Math.min(11,a+7)), d=HT[b]-HT[a]; if(t===3) return num("Wie viele Halbtonschritte liegen zwischen diesen beiden Noten?",d,{svg:NOTEN([a,b]),ex:[`Von ${TONN(a)} nach ${TONN(b)}: ${d} Halbtonschritte.`]}); if(!IV[d]) return null; return mc(R,"Welches Intervall ist das?",IV[d],R.shuf(Object.values(IV).filter(x=>x!==IV[d])).slice(0,3),{svg:NOTEN([a,b]),ex:[`Von ${TONN(a)} nach ${TONN(b)} sind es ${d} Halbtonschritte: ${IV[d]}.`]}); }});
KU("mu2","Ms","Musik: Instrumente und Epochen","Instruments et époques",[7,13],"mu",{
 th:()=>"Barock (Bach, Händel), Klassik (Haydn, Mozart, Beethoven), Romantik (Schubert, Chopin, Wagner), dann Moderne, Jazz, Rock und Pop.",
 gen:mix([[4,(R,c)=>{ const B={Streichinstrument:["Bratsche","Cello","Kontrabass","Geige"],Holzblasinstrument:["Klarinette","Oboe","Querflöte","Saxofon","Fagott"],Blechblasinstrument:["Trompete","Posaune","Horn","Tuba"],Schlaginstrument:["Pauke","Triangel","Xylofon","Becken"]}, k=R.pick(Object.keys(B)), i=R.pick(B[k]); return mc(R,`Zu welcher Gruppe gehört das Instrument: ${i}?`,k,Object.keys(B).filter(x=>x!==k),{ex:[i==="Saxofon"||i==="Querflöte"?"Es ist aus Metall, zählt aber wegen der Tonerzeugung zu den Holzbläsern.":`${i}: ${k}`]}); }],
  [6,fromBank(bank(`7|13|Was bedeutet forte?|laut|leise|schnell|langsam|
7|13|Was bedeutet piano als Vortragszeichen?|leise|laut|langsam|gebunden|
7|13|Was bedeutet crescendo?|allmählich lauter werden|allmählich leiser werden|plötzlich aufhören|immer schneller werden|
7|13|Wie viele Schläge hat ein 3/4-Takt?|drei Viertel|vier Viertel|drei Halbe|vier Drittel|
8|13|Wer komponierte die „Kleine Nachtmusik“?|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Richard Wagner|Frédéric Chopin|
8|13|Welcher Komponist schrieb die neunte Sinfonie mit der „Ode an die Freude“?|Ludwig van Beethoven|Joseph Haydn|Antonio Vivaldi|Georg Friedrich Händel|Ihre Melodie ist die Europahymne.
8|13|Woraus entstand der Blues?|aus Liedern der Afroamerikaner im Süden der USA|aus der Wiener Klassik|aus dem Barock|aus der Oper|
9|13|Was ist eine Fuge?|Ein Thema wandert nacheinander durch mehrere Stimmen.|ein langsamer Tanz|ein Lied ohne Melodie|ein Schlagzeugsolo|
9|13|Woraus besteht ein Dur-Dreiklang?|Grundton, große Terz, reine Quinte|Grundton, kleine Terz, Quinte|drei Halbtöne|Grundton und Oktave|
9|13|Was klingt meist in der zwölftaktigen Bluesform?|drei Grundakkorde: Tonika, Subdominante, Dominante|nur ein Ton|zwölf verschiedene Akkorde|keine Harmonie|`))]])});

/* ---------- Informatik ---------- */
IT("tab","Tk","Tabellenkalkulation","Tableur",[7,11],{s:"in",
 th:()=>"Eine Formel beginnt mit =. A1 ist relativ und passt sich beim Kopieren an, $A$1 bleibt fest. SUMME(A1:A3) addiert den ganzen Bereich.".replace("$A$1","A1 mit zwei Dollarzeichen"),
 gen:mix([[6,(R,c)=>{ const a=[R.int(2,20),R.int(2,20),R.int(2,20)], t=R.int(0,4), D="&#36;"; const show=`A1: ${a[0]}, A2: ${a[1]}, A3: ${a[2]}.`; if(t===0) return num(`${show} Was ergibt =SUMME(A1:A3)?`,a[0]+a[1]+a[2],{ex:[`$${a.join("+")}=${a[0]+a[1]+a[2]}$`]}); if(t===1){ a[2]+=(3-(a[0]+a[1]+a[2])%3)%3; return num(`A1: ${a[0]}, A2: ${a[1]}, A3: ${a[2]}. Was ergibt =MITTELWERT(A1:A3)?`,(a[0]+a[1]+a[2])/3,{ex:[`$\\frac{${a.join("+")}}{3}=${(a[0]+a[1]+a[2])/3}$`]}); } if(t===2) return num(`${show} Was ergibt =A1+A2*A3?`,a[0]+a[1]*a[2],{ex:[`Punkt vor Strich: $${a[0]}+${a[1]*a[2]}=${a[0]+a[1]*a[2]}$`]}); if(t===3){ const g=R.int(5,15); return mc(R,`A1: ${a[0]}. Was zeigt =WENN(A1&gt;${g};"ja";"nein")?`,a[0]>g?"ja":"nein",["ja","nein","einen Fehler"],{ex:[`${a[0]} ist ${a[0]>g?"größer als":"nicht größer als"} ${g}.`]}); } const r=R.int(2,5); return mc(R,`In B1 steht =A1*2. Du kopierst die Zelle nach B${r}. Was steht dort?`,`=A${r}*2`,["=A1*2",`=B${r}*2`,`=A1*${r+1}`],{ex:["Relative Bezüge wandern beim Kopieren mit."]}); }],
  [3,fromBank(bank(`7|11|Womit beginnt jede Formel?|mit einem Gleichheitszeichen|mit einem Punkt|mit einem Pluszeichen|mit einer Klammer|
7|11|Welches Diagramm zeigt Anteile an einem Ganzen am besten?|Kreisdiagramm|Liniendiagramm|Punktdiagramm|Netzdiagramm|
7|11|Welches Diagramm zeigt eine Entwicklung über die Zeit am besten?|Liniendiagramm|Kreisdiagramm|Ringdiagramm|Venn-Diagramm|`))]])});
IT("alg","Al","Algorithmen","Algorithmes",[9,13],{s:"in",
 th:()=>"Ein Algorithmus ist eine eindeutige, endliche Folge von Schritten. Binäre Suche halbiert jedes Mal den Suchbereich, dafür muss die Liste sortiert sein.",
 gen:mix([[3,(R,c)=>{ const e=R.int(3,10); return num(`Eine sortierte Liste hat ${2**e-1} Einträge. Wie viele Vergleiche braucht die binäre Suche höchstens?`,e,{ex:["Nach jedem Vergleich bleibt höchstens die Hälfte übrig.",`$2^{${e}}-1=${2**e-1}$`]}); }],
  [3,(R,c)=>{ const a=R.shuf([1,2,3,4,5,6,7,8,9]).slice(0,4), b=a.slice(); for(let i=0;i<3;i++) if(b[i]>b[i+1]) [b[i],b[i+1]]=[b[i+1],b[i]]; const s=x=>x.join(" "); const so=a.slice().sort((x,y)=>x-y), W=uniq([s(a),s(so),s(so.slice().reverse()),s([b[1],b[0],b[2],b[3]])]).filter(x=>x!==s(b)); return mc(R,`Bubblesort, aufsteigend: ${s(a)}. Wie sieht die Liste nach dem ersten Durchgang aus?`,s(b),W,{ex:["Nachbarn werden der Reihe nach verglichen und wenn nötig getauscht. Danach steht die größte Zahl hinten."]}); }],
  [4,fromBank(bank(`9|13|Welche Bedingung braucht die binäre Suche?|Die Liste ist sortiert.|Die Liste ist kurz.|Alle Werte sind gerade.|Es gibt keine Bedingung.|
9|13|Was ist eine Schleife ohne Abbruchbedingung?|eine Endlosschleife|eine Rekursion|eine Verzweigung|eine Variable|
9|13|Was ist Rekursion?|Eine Funktion ruft sich selbst auf.|Zwei Programme tauschen Daten.|Ein Programm stürzt ab.|Eine Liste wird umgedreht.|
10|13|Welche Datenstruktur arbeitet nach dem Prinzip „zuletzt hinein, zuerst heraus“?|Stapel (Stack)|Warteschlange (Queue)|Baum|Tabelle|
10|13|Welche Laufzeit hat die binäre Suche?|O(log n)|O(n)|O(n²)|O(1)|`))]])});
IT("ki2","Ai","Künstliche Intelligenz","Intelligence artificielle",[7,13],{s:"in",
 th:()=>"Lernende Programme suchen Muster in Trainingsdaten. Ein Sprachmodell setzt wahrscheinliche Wörter aneinander. Es kann überzeugend klingen und trotzdem falsch liegen, darum prüfst du nach.",
 gen:fromBank(bank(`7|13|Woher lernt ein KI-Bilderkenner, was eine Katze ist?|aus vielen Beispielbildern|aus einem Wörterbuch|von Geburt an|durch Nachdenken|
7|13|Warum musst du Antworten einer KI prüfen?|Sie können überzeugend klingen und falsch sein.|Sie sind immer falsch.|Sie sind geheim.|Sie gelten nur einen Tag.|
7|13|Was solltest du nie in einen Chatbot eingeben?|Passwörter und private Daten|eine Matheaufgabe|eine Frage zu Planeten|ein Rezept|
7|13|Was ist ein Deepfake?|ein täuschend echt erzeugtes oder verändertes Bild, Video oder Tonstück|ein Computervirus|ein Filmgenre|ein Suchergebnis|
8|13|Eine KI lernte nur mit Fotos heller Haut. Was ist die Folge?|Sie erkennt andere Menschen schlechter, die Daten sind verzerrt.|Sie wird schneller.|Sie lernt von selbst dazu.|Keine.|
8|13|Was heißt Training bei einer KI?|Parameter so anpassen, dass die Fehler kleiner werden|den Computer schneller machen|Texte ausdrucken|den Akku laden|
9|13|Wozu hält man Testdaten zurück?|um zu prüfen, ob das Modell auch bei neuen Daten funktioniert|um Speicher zu sparen|um sie zu verkaufen|damit das Training länger dauert|
10|13|Was ist Überanpassung (Overfitting)?|Das Modell lernt die Trainingsdaten auswendig und versagt bei neuen.|Das Modell ist zu klein.|Der Rechner überhitzt.|Es gibt zu viele Nutzer.|`))});
