/* Labor: Geschichte, Geografie, Politik, Wirtschaft und Informatik */
const WE=(id,sy,de,fr,y,o)=>topic({id,sy,de,fr,f:"we",y,...o}), IT=(id,sy,de,fr,y,o)=>topic({id,sy,de,fr,f:"it",y,...o});
/* Zeitfragen: Ereignis|Jahr|Klassen */
const JAHR=`Erste Olympische Spiele der Antike (überliefert)|-776|7|9
Ermordung Caesars|-44|7|9
Hinrichtung Ludwigs XVI.|1793|8|11
Beginn des Ersten Kreuzzugs|1096|7|9
Die Pest erreicht Europa|1347|7|10
Fall des Weströmischen Reichs|476|7|9
Kaiserkrönung Karls des Großen|800|7|9
Graf Siegfried erwirbt die Burg Lucilinburhuc|963|7|13
Kolumbus erreicht Amerika|1492|8|11
Luthers 95 Thesen|1517|8|11
Beginn des Dreißigjährigen Kriegs|1618|8|11
Beginn der Französischen Revolution|1789|8|13
Ende des Wiener Kongresses, Luxemburg wird Großherzogtum|1815|8|13
Londoner Vertrag, Luxemburg verliert den Westteil und wird eigenständig|1839|8|13
Zweiter Londoner Vertrag, die Festung wird geschleift|1867|8|13
Beginn des Ersten Weltkriegs|1914|9|13
Frauenwahlrecht in Luxemburg|1919|9|13
Börsenkrach in New York|1929|9|13
Deutscher Überfall auf Luxemburg|1940|9|13
Ende des Zweiten Weltkriegs in Europa|1945|8|13
Gründung der EGKS (Montanunion) durch den Vertrag von Paris|1951|10|13
Römische Verträge|1957|10|13
Bau der Berliner Mauer|1961|10|13
Erster Mensch auf dem Mond|1969|8|13
Schengener Abkommen|1985|9|13
Fall der Berliner Mauer|1989|8|13
Vertrag von Maastricht|1992|10|13
Einführung des Euro-Bargelds|2002|8|13`.split("\n").map(l=>{ const p=l.split("|"); return {e:p[0],j:+p[1],a:+p[2],b:+p[3]}; });
WE("zei","Hi","Zeitleiste","Chronologie",[7,13],{
 th:()=>"Wer Ereignisse ordnen kann, versteht Ursachen und Folgen. Merke dir wenige Ankerjahre: 476, 963, 1492, 1789, 1815, 1839, 1914, 1945, 1989.",
 gen(R,c){ const L=JAHR.filter(x=>c.y>=x.a&&c.y<=x.b), x=R.pick(L), t=R.int(0,2);
  if(t===0){ const w=uniq([x.j+R.pick([-50,-20,-12,30]),x.j+R.pick([11,25,-7,40]),x.j+R.pick([100,-100,60])].filter(v=>v!==x.j&&v<2020)); const Y=v=>v<0?`${-v} v. Chr.`:String(v); return mc(R,`${x.e}: In welchem Jahr?`,Y(x.j),w.map(Y),{ex:[`${x.e}: ${Y(x.j)}`]}); }
  const S4=R.sample(L,4).sort((a,b)=>a.j-b.j); if(S4.length<4||new Set(S4.map(q=>q.j)).size<4) return null; if(t===1) return mc(R,"Was geschah zuerst?",S4[0].e,S4.slice(1).map(q=>q.e),{ex:S4.map(q=>`${q.j<0?-q.j+" v. Chr.":q.j}: ${q.e}`),wide:true}); return mc(R,"Was geschah zuletzt?",S4[3].e,S4.slice(0,3).map(q=>q.e),{ex:S4.map(q=>`${q.j<0?-q.j+" v. Chr.":q.j}: ${q.e}`),wide:true}); }});

WE("ges1","Ho","Geschichte: Ursachen und Folgen","Histoire",[7,13],{
 th:()=>"Frage bei jedem Ereignis: Was war die Ursache, was der Anlass, was die Folge? Und wer berichtet darüber, mit welcher Absicht?",
 gen:fromBank(bank(`7|9|Womit begann die Jungsteinzeit?|Menschen wurden sesshaft und bauten Getreide an.|Das Eisen wurde entdeckt.|Die ersten Städte wurden zerstört.|Das Rad wurde verboten.|
7|9|Wo entstand die Demokratie der Antike?|in Athen|in Sparta|in Karthago|in Persien|Mitbestimmen durften nur freie Männer.
7|9|Wie hieß die Zeit des Friedens unter Kaiser Augustus?|Pax Romana|Renaissance|Interregnum|Reconquista|
7|9|Woran erinnern die Mosaike und Villen in Echternach und Vichten?|an die Römerzeit|an die Wikinger|an die Kreuzzüge|an Napoleon|
7|9|Wie hieß im Mittelalter die Ordnung aus Herren und Vasallen?|Lehnswesen|Demokratie|Zunftwesen|Kolonialismus|
8|10|Was veränderte Gutenbergs Buchdruck?|Wissen verbreitete sich viel schneller.|Bücher wurden seltener.|Latein wurde Pflicht.|Klöster druckten Geld.|
8|10|Was war ein Auslöser der Reformation?|der Ablasshandel|die Pest von 1348|der Bau des Petersdoms ohne Geld|die Entdeckung Amerikas|
8|10|Wer regierte nach dem Grundsatz „L'État, c'est moi“?|Ludwig XIV.|Napoleon|Karl V.|Friedrich II.|Der Satz wird ihm zugeschrieben. Er steht für den Absolutismus.
8|11|Welche Losung prägte die Französische Revolution?|Freiheit, Gleichheit, Brüderlichkeit|Brot und Spiele|Blut und Eisen|Teile und herrsche|
9|11|Was war das Département des Forêts?|der Name für Luxemburg unter französischer Herrschaft|ein Naturpark|eine Forstschule|ein Teil Belgiens bis 1950|Ab 1795.
9|11|Was brachte die Industrialisierung in den Süden Luxemburgs?|Eisenerzabbau und Stahlwerke|Baumwollfelder|Werften|Kohlebergwerke|
9|12|Welche Ereignisse lösten den Ersten Weltkrieg aus?|das Attentat von Sarajevo und die Bündnisse|der Börsenkrach|der Bau der Mauer|die Russische Revolution|
9|13|Was wollte der Gauleiter Gustav Simon 1941 mit der Personenstandsaufnahme in Luxemburg zeigen?|dass sich die Menschen als Deutsche bekennen|wie viele Häuser es gibt|wer Steuern zahlt|wer Französisch spricht|Die meisten antworteten dreimal „Lëtzebuergesch“, die Zählung wurde abgebrochen.
9|13|Wogegen richtete sich der Streik vom August und September 1942 in Luxemburg?|gegen die Zwangsrekrutierung in die Wehrmacht|gegen hohe Mieten|gegen den Großherzog|gegen die Eisenbahn|21 Menschen wurden hingerichtet.
9|13|Was war die Schoah?|die Ermordung von rund sechs Millionen Juden|eine Schlacht in Russland|ein Friedensvertrag|eine Partei|
10|13|Was bezeichnet der Kalte Krieg?|den Machtkampf zwischen USA und Sowjetunion ohne direkten Krieg|den Winterkrieg 1939|einen Krieg in Grönland|die Ardennenoffensive|
10|13|Welcher in Luxemburg geborene Politiker gilt als einer der Väter Europas?|Robert Schuman|Konrad Adenauer|Jean Monnet|Alcide De Gasperi|Er wurde 1886 in Clausen (Luxemburg-Stadt) geboren.
10|13|Warum legte man 1951 Kohle und Stahl zusammen?|damit kein Land allein aufrüsten kann|weil es zu viel gab|um Autos zu bauen|wegen des Klimas|
11|13|Was bedeutet Entkolonialisierung?|Kolonien werden unabhängig.|Neue Kolonien entstehen.|Länder werden verkauft.|Grenzen werden geschlossen.|
11|13|Was stand hinter Glasnost und Perestroika?|Offenheit und Umbau in der Sowjetunion|Aufrüstung der NATO|der Bau der Mauer|der Vietnamkrieg|
11|13|Was macht eine Quelle zur Primärquelle?|Sie stammt aus der Zeit selbst.|Sie ist die wichtigste.|Sie ist gedruckt.|Sie stammt von einem Historiker.|`))});

WE("geo","Go","Geografie","Géographie",[7,11],{
 th:()=>"Klima, Boden, Wasser und Menschen prägen einen Raum. Karten zeigen immer nur einen Ausschnitt: Achte auf Maßstab, Legende und Farben.",
 gen:mix([[6,fromBank(bank(`7|11|Welche Linie teilt die Erde in Nord- und Südhalbkugel?|Äquator|Nullmeridian|Wendekreis|Polarkreis|
7|11|Warum gibt es Jahreszeiten?|Die Erdachse ist geneigt.|Die Erde ist im Winter weiter von der Sonne weg.|Die Sonne wird schwächer.|Der Mond verdeckt die Sonne.|
7|11|Welches ist der längste Fluss Europas?|Wolga|Donau|Rhein|Mosel|
7|11|In welches Meer mündet der Rhein?|in die Nordsee|in die Ostsee|ins Mittelmeer|ins Schwarze Meer|
7|11|Welches Gestein machte den Minett rot und reich?|Minette (Eisenerz)|Schiefer|Kalk|Granit|
7|11|Welches Gestein prägt das Müllerthal?|Luxemburger Sandstein|Basalt|Kreide|Marmor|
7|11|Welcher Teil Luxemburgs gehört zu den Ardennen?|das Ösling|das Gutland|der Minett|das Moseltal|
8|11|Wodurch entstehen die meisten starken Erdbeben?|durch Bewegung der Erdplatten|durch Vulkanasche|durch Ebbe und Flut|durch Stürme|
8|11|Was passiert, wenn eine ozeanische unter eine kontinentale Platte taucht?|Subduktion, oft mit Vulkanen|Es entsteht eine Wüste.|Nichts.|Das Meer verdunstet.|
8|11|Welche Klimazone liegt um den Äquator?|Tropen|Subtropen|gemäßigte Zone|Polarzone|
8|11|Was zeigt ein Klimadiagramm?|Temperatur und Niederschlag übers Jahr|Höhe und Breite|Einwohner und Fläche|Wind und Wellen|
9|11|Was bedeutet Urbanisierung?|Immer mehr Menschen leben in Städten.|Städte werden kleiner.|Dörfer werden Wälder.|Straßen werden gesperrt.|
9|11|Was ist ein Grenzgänger?|Er wohnt in einem Land und arbeitet im Nachbarland.|Er zieht jedes Jahr um.|Er bewacht die Grenze.|Er hat keinen Pass.|Luxemburg hat besonders viele davon.
9|11|Was zeigt eine Bevölkerungspyramide?|Alter und Geschlecht der Bevölkerung|Einkommen|Religionen|Berufe|
9|11|Was sind Push-Faktoren der Migration?|Gründe, die eigene Heimat zu verlassen|Gründe für ein bestimmtes Zielland|Verkehrsmittel|Einreiseregeln|`))],[2,(R,c)=>{ const m=R.pick([10000,20000,25000,50000,100000,250000]), cm=R.int(2,12); return num(`Karte im Maßstab 1 : ${m.toLocaleString("de-DE").replace(/\./g," ")}. Zwei Orte liegen ${cm} cm auseinander. Wie viele Kilometer sind das?`,m*cm/100000,{unit:"km",ex:[`$${cm}\\,cm\\cdot${N(m)}=${N(m*cm)}\\,cm=${N(m*cm/100000)}\\,km$`]}); }]])});

WE("pol","Po","Politik und Gesellschaft","Éducation à la citoyenneté",[7,13],{
 th:()=>"Gewaltenteilung: Das Parlament macht Gesetze, die Regierung führt sie aus, Gerichte prüfen. So kontrollieren sie sich gegenseitig.",
 gen:fromBank(bank(`7|11|Wer macht in Luxemburg die Gesetze?|die Abgeordnetenkammer|die Regierung allein|der Großherzog allein|die Gemeinden|
7|11|Wie viele Abgeordnete hat die Chamber?|60|27|100|120|
7|11|Ab welchem Alter darf man in Luxemburg an der Kammerwahl teilnehmen?|18|16|21|14|
7|11|Welche Gewalt haben die Gerichte?|die Judikative|die Legislative|die Exekutive|die Presse|
8|13|Welche drei Gewalten werden getrennt?|Legislative, Exekutive, Judikative|Polizei, Heer, Zoll|Gemeinde, Kanton, Land|Presse, Kirche, Staat|
8|13|Wozu gibt es den Conseil d'État (Staatsrat) in Luxemburg?|Er begutachtet Gesetzentwürfe.|Er wählt den Großherzog.|Er leitet die Polizei.|Er druckt Geld.|
8|13|Was ist eine Koalition?|ein Bündnis von Parteien zum Regieren|eine Oppositionspartei|ein Gericht|eine Volksabstimmung|
9|13|Welche EU-Institution wird direkt vom Volk gewählt?|das Europäische Parlament|die Kommission|der Rat der EU|der Europäische Gerichtshof|
9|13|Welche EU-Institution schlägt neue EU-Gesetze vor?|die Europäische Kommission|das Parlament|der Gerichtshof|die Zentralbank|
9|13|Welche dieser Einrichtungen hat ihren Sitz in Luxemburg?|der Gerichtshof der EU|die Europäische Zentralbank|die NATO|die UNESCO|
9|13|Was garantiert die Pressefreiheit?|Medien dürfen ohne Zensur berichten.|Zeitungen sind gratis.|Alle Nachrichten stimmen.|Journalisten zahlen keine Steuern.|
9|13|Was ist Propaganda?|gezielte Beeinflussung der Meinung|neutrale Berichterstattung|eine Umfrage|ein Gerichtsurteil|
10|13|Was ist ein Rechtsstaat?|Auch der Staat muss sich an Gesetze halten.|Die Polizei macht die Gesetze.|Rechte Parteien regieren.|Es gibt keine Strafen.|
10|13|Was unterscheidet einen Deepfake von einem normalen Bild?|Eine KI hat ihn täuschend echt erzeugt oder verändert.|Er ist besonders scharf.|Er ist immer lustig.|Er ist mehr als 10 Jahre alt.|
10|13|Was regelt die Datenschutz-Grundverordnung (DSGVO)?|wie persönliche Daten genutzt werden dürfen|wie schnell das Internet ist|was Software kostet|wer Webseiten bauen darf|
11|13|Was besagt Kants kategorischer Imperativ sinngemäß?|Handle so, dass deine Regel für alle gelten könnte.|Der Zweck heiligt die Mittel.|Tu, was dir nützt.|Gehorche immer.|
11|13|Was zählt im Utilitarismus?|das größte Glück der größten Zahl|die Tradition|der Wille des Herrschers|die gute Absicht allein|`))});

WE("wir","Ec","Wirtschaft und Geld","Économie",[9,13],{
 th:()=>"Angebot und Nachfrage bestimmen den Preis. Zinsen: $Z=\\frac{K\\cdot p\\cdot t}{100}$. Inflation heißt: Geld verliert an Kaufkraft. Bruttoinlandsprodukt: Wert aller Waren und Dienste eines Landes in einem Jahr.",
 gen:mix([[5,fromBank(bank(`9|13|Die Nachfrage steigt, das Angebot bleibt gleich. Was passiert mit dem Preis?|Er steigt.|Er sinkt.|Er bleibt gleich.|Er wird null.|
9|13|Was bedeutet Inflation?|Die Preise steigen allgemein.|Die Löhne sinken.|Die Banken schließen.|Geld wird knapper gedruckt.|
9|13|Was ist ein Budget?|ein Plan für Einnahmen und Ausgaben|ein Kredit|eine Steuer|ein Sparbuch|
9|13|Was sind Fixkosten?|Kosten, die immer gleich anfallen, zum Beispiel Miete|Kosten nur bei Produktion|einmalige Geschenke|Steuern auf Gewinn|
9|13|Was ist eine Aktie?|ein Anteil an einem Unternehmen|ein Kredit an den Staat|ein Bankkonto|eine Versicherung|
10|13|Was macht die Europäische Zentralbank vor allem?|Sie sorgt für stabile Preise im Euroraum.|Sie vergibt Kredite an Familien.|Sie erhebt Steuern.|Sie baut Straßen.|
10|13|Was misst das Bruttoinlandsprodukt?|den Wert aller Waren und Dienste eines Landes pro Jahr|das Glück der Menschen|die Staatsschulden|den Goldvorrat|
10|13|Was ist ein Monopol?|Es gibt nur einen Anbieter.|Es gibt viele Anbieter.|Es gibt keine Käufer.|Der Staat ist pleite.|
10|13|Wie heißt die Steuer auf fast jeden Einkauf?|Mehrwertsteuer (TVA)|Grundsteuer|Erbschaftssteuer|Zoll|
11|13|Die Zentralbank erhöht den Leitzins. Was wird meist teurer?|Kredite|Brot|Aktiengewinne|Spareinlagen|
11|13|Was beschreibt die Preiselastizität?|wie stark die Nachfrage auf Preise reagiert|wie dehnbar ein Produkt ist|wie lange ein Preis gilt|wie teuer Werbung ist|
11|13|Was sind Opportunitätskosten?|der Wert der besten nicht gewählten Möglichkeit|versteckte Gebühren|Steuern|Kosten für Werbung|`))],[3,(R,c)=>{ const Kp=R.int(2,30)*500, p=R.pick([1,1.5,2,2.5,3,4,5]), t=R.int(1,4), m=R.chance(.4)?R.pick([3,6,9]):0; return num(`${String(Kp).replace(/\B(?=(\d{3})+$)/g," ")} € werden ${m?`${m} Monate`:`${t} ${t>1?"Jahre":"Jahr"}`} lang zu ${String(p).replace(".",",")} % pro Jahr verzinst, ohne Zinseszins. Wie viel Zinsen gibt es?`,rnd(Kp*p/100*(m?m/12:t),2),{unit:"€",tol:.011,ex:[`$\\frac{${N(Kp)}\\cdot${N(p)}}{100}${m?`\\cdot\\frac{${m}}{12}`:`\\cdot${t}`}=${N(Kp*p/100*(m?m/12:t),2)}$`]}); }],[2,(R,c)=>{ const n=R.int(4,40)*5, f=.17; return num(`Ein Kopfhörer kostet ohne Steuer ${n} €. Dazu kommen 17 % TVA. Wie viel bezahlst du?`,rnd(n*1.17,2),{unit:"€",tol:.011,ex:[`$${n}\\cdot1{,}17=${N(n*1.17,2)}$`]}); }]])});

IT("bin2","01","Binär und Hexadezimal","Binaire et hexadécimal",[7,12],{
 th:()=>"Binär hat jede Stelle den Wert einer Zweierpotenz: 1, 2, 4, 8, 16, 32, 64, 128. Hexadezimal zählt 0–9, dann A–F (10–15). Vier Bits sind eine Hex-Ziffer.",
 gen(R,c){ const m=[15,31,127,255][c.lv], n=R.int(3,m), b=n.toString(2), t=R.int(0,c.y>=9?4:2), pl=[...b].map((x,i)=>x==="1"?2**(b.length-1-i):0).filter(Boolean).join(" + ");
  if(t===0) return num(`Wie heißt die Binärzahl ${b} im Zehnersystem?`,n,{ex:[`${pl} = ${n}`]});
  if(t===1) return txt(`Schreibe ${n} als Binärzahl.`,[b],{ex:[`${n} = ${pl}, also ${b}`]});
  if(t===2){ const k=R.int(3,10); return num(`Wie viele verschiedene Werte kann man mit ${k} Bit darstellen?`,2**k,{ex:[`$2^{${k}}=${2**k}$`]}); }
  if(t===3){ const h=n.toString(16).toUpperCase(); return num(`Wie heißt die Hexadezimalzahl ${h} im Zehnersystem?`,n,{ex:[h.length>1?`${parseInt(h[0],16)} · 16 + ${parseInt(h[1],16)} = ${n}`:`${h} = ${n}`]}); }
  const h=n.toString(16).toUpperCase(); return txt(`Schreibe die Binärzahl ${b.padStart(Math.ceil(b.length/4)*4,"0")} hexadezimal.`,[h],{ex:["Immer vier Bits zu einer Ziffer zusammenfassen.",h]}); }});

IT("log2","Lg","Logik","Logique",[8,13],{
 th:()=>"UND ist nur wahr, wenn beides wahr ist. ODER ist wahr, wenn mindestens eines wahr ist. XOR ist wahr, wenn genau eines wahr ist. NICHT dreht um.",
 gen(R,c){ const A=R.int(0,1),B=R.int(0,1),C=R.int(0,1), f={"UND":(a,b)=>a&b,"ODER":(a,b)=>a|b,"XOR":(a,b)=>a^b}, ks=Object.keys(f), t=R.int(0,2);
  if(t===0){ const g=R.pick(ks), h=R.pick(ks), na=R.chance(.4), v=f[h](f[g](na?1-A:A,B),C); return num(`A = ${A}, B = ${B}, C = ${C}. Was ergibt (${na?"NICHT ":""}A ${g} B) ${h} C?`,v,{ex:[`${na?`NICHT ${A} = ${1-A}, `:""}${na?1-A:A} ${g} ${B} = ${f[g](na?1-A:A,B)}`,`${f[g](na?1-A:A,B)} ${h} ${C} = ${v}`]}); }
  if(t===1){ const g=R.pick(ks), T4=[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>f[g](a,b)).join(" "); return mc(R,`Welche Verknüpfung hat für A B = 00, 01, 10, 11 die Ausgaben ${T4}?`,g,[...ks.filter(x=>x!==g),"NAND"],{ex:[`${g}: ${T4}`]}); }
  return mc(R,...R.pick([["Wie lautet das Gegenteil von „Alle Schüler sind da“?","Mindestens einer fehlt.",["Keiner ist da.","Alle fehlen.","Genau einer ist da."]],["„Wenn es regnet, ist die Straße nass.“ Die Straße ist trocken. Was folgt?","Es regnet nicht.",["Es regnet.","Man weiß nichts.","Es hat gestern geregnet."]],["„Wenn es regnet, ist die Straße nass.“ Die Straße ist nass. Was folgt sicher?","Gar nichts über den Regen.",["Es regnet.","Es regnet nicht.","Es hat geschneit."]],["NICHT (A UND B) ist dasselbe wie …","(NICHT A) ODER (NICHT B)",["(NICHT A) UND (NICHT B)","A ODER B","A XOR B"]]]),{ex:["Suche ein Gegenbeispiel, wenn du unsicher bist."]}); }});

IT("pyt3","Pn","Programme lesen (Python)","Lire un programme",[8,13],{
 th:()=>"<code>range(5)</code> zählt 0, 1, 2, 3, 4. <code>%</code> ist der Rest beim Teilen, <code>//</code> die ganzzahlige Division. Gehe Zeile für Zeile durch und schreibe die Werte auf.",
 gen(R,c){ const n=R.int(3,6), a=R.int(1,9), b=R.int(2,5), t=R.int(0,c.y>=10?6:4); let code,v,ex;
  if(t===0){ code=`x = ${a}\nfor i in range(${n}):\n    x = x + ${b}\nprint(x)`; v=a+n*b; ex=[`${n}-mal kommt ${b} dazu: ${a} + ${n} · ${b} = ${v}`]; }
  else if(t===1){ code=`s = 0\nfor i in range(1, ${n+1}):\n    s = s + i\nprint(s)`; v=n*(n+1)/2; ex=[Array.from({length:n},(_,i)=>i+1).join(" + ")+` = ${v}`]; }
  else if(t===2){ const x=R.int(5,40); code=`x = ${x}\nif x % 2 == 0:\n    print(x // 2)\nelse:\n    print(3 * x + 1)`; v=x%2?3*x+1:x/2; ex=[x%2?`${x} ist ungerade: 3 · ${x} + 1`:`${x} ist gerade: ${x} : 2`]; }
  else if(t===3){ const L=Array.from({length:4},()=>R.int(1,20)), i=R.int(0,3); code=`werte = [${L.join(", ")}]\nprint(werte[${i}])`; v=L[i]; ex=["Die Zählung beginnt bei 0."]; }
  else if(t===4){ code=`x = ${a*10+b}\nn = 0\nwhile x > ${b}:\n    x = x - 10\n    n = n + 1\nprint(n)`; let x=a*10+b; v=0; while(x>b){ x-=10; v++; } ex=[`Nach ${v} Durchläufen ist x = ${x}.`]; }
  else if(t===5){ const L=Array.from({length:5},()=>R.int(1,20)); code=`m = 0\nfor w in [${L.join(", ")}]:\n    if w > m:\n        m = w\nprint(m)`; v=Math.max(...L); ex=["Das Programm sucht den größten Wert."]; }
  else { code=`def f(n):\n    if n == 0:\n        return 1\n    return n * f(n - 1)\n\nprint(f(${n}))`; v=[1,1,2,6,24,120,720][n]; ex=[`Die Funktion ruft sich selbst auf: ${n}! = ${v}`]; }
  return num("Was gibt das Programm aus?",v,{code,ex}); }});

IT("net","Nt","Internet und Sicherheit","Internet et sécurité",[7,13],{
 th:()=>"Daten reisen in Paketen. HTTPS verschlüsselt den Weg. Ein langes, einmaliges Passwort und ein zweiter Faktor schützen ein Konto am besten.",
 gen:fromBank(bank(`7|13|Welches Passwort ist am sichersten?|vier zufällige Wörter hintereinander|dein Name mit 123|dein Geburtsdatum|qwertz|
7|13|Was ist Phishing?|Betrüger locken dir Daten mit gefälschten Nachrichten heraus.|eine Suchmaschine|ein Computerspiel|ein Backup|
7|13|Wofür steht das Schloss-Symbol im Browser?|Die Verbindung ist verschlüsselt.|Die Seite ist ehrlich.|Die Seite ist kostenlos.|Du bist angemeldet.|Auch Betrugsseiten können verschlüsselt sein.
7|13|Was ist ein zweiter Faktor?|ein zusätzlicher Nachweis, zum Beispiel ein Code aus einer App|ein zweites Passwort im Browser|ein zweiter Bildschirm|ein Ersatz-Handy|
8|13|Was macht ein Router?|Er leitet Datenpakete weiter.|Er speichert Fotos.|Er druckt Seiten.|Er misst Strom.|
8|13|Was übersetzt ein DNS-Server?|Namen wie example.org in IP-Adressen|Deutsch in Englisch|Bilder in Text|Töne in Zahlen|
9|13|Was ist Open Source?|Der Quelltext ist öffentlich und darf nach der Lizenz genutzt werden.|Software ohne Urheber|immer gratis und ohne Regeln|Software nur für Firmen|
9|13|Wie lernt eine KI wie ein Sprachmodell?|Sie erkennt Muster in sehr vielen Beispielen.|Sie versteht alles wie ein Mensch.|Jemand tippt jede Antwort ein.|Sie fragt live andere Menschen.|
9|13|Eine KI nennt eine Quelle, die es nicht gibt. Wie heißt das?|Halluzination|Kompression|Verschlüsselung|Rekursion|
10|13|Was ist asymmetrische Verschlüsselung?|Zum Ver- und Entschlüsseln gibt es zwei verschiedene Schlüssel.|Beide nutzen denselben Schlüssel.|Es gibt keinen Schlüssel.|Der Schlüssel wechselt jede Sekunde.|
10|13|Was speichert man statt eines Klartext-Passworts?|einen Hash mit Salt|das Passwort rückwärts|ein Foto|die Länge|
10|13|Ein Algorithmus mit Laufzeit O(n²): Die Eingabe wird doppelt so groß. Die Laufzeit …|vervierfacht sich ungefähr|verdoppelt sich|bleibt gleich|halbiert sich|`))});
