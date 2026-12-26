/* Labor: Geografie mit echten Landkarten (karten/), Geschichte Luxemburgs und Europas, Gesellschaft, Philosophie, Wirtschaft */
const kbox=(typ,id,b,h)=>{ const m=KARTEN[typ],[x,y]=m.c[id]; return [Math.max(0,Math.min(m.w-b,x-b/2)),Math.max(0,Math.min(m.h-h,y-h/2)),b,h].map(v=>Math.round(v)); };
const lsteps=L=>[`${flagge(L.id)} ${L.n}${L.k?`, ${L.k}`:""}${L.cap?`. Hauptstadt: ${L.cap}`:""}`];
/* falsche Antworten bevorzugt vom selben Kontinent */
const nachbar=(R,L,P,n=3)=>{ const a=R.shuf(P.filter(x=>x!==L&&x.k===L.k)), b=R.shuf(P.filter(x=>x!==L&&x.k!==L.k)); return [...a,...b].slice(0,n); };
WE("wel","Wk","Weltkarte","Carte du monde",[7,13],{s:"ge",
 th:()=>"Suche zuerst den Kontinent, dann die Lage: Küste oder Binnenland, nördlich oder südlich vom Äquator. So findest du auch Länder, die du noch nicht kennst.",
 gen(R,c){ const st=c.y>=10?3:c.y>=8?2:1, P0=Object.values(LAENDER).filter(l=>l.k!=="Europa"&&l.s<=st), t=R.int(0,9);
  if(t===0){ const ks=Object.keys(KONTINENT), k=R.pick(ks); return mc(R,"Welcher Kontinent ist gelb?",k,R.sample(ks.filter(x=>x!==k),3),{svg:karteSvg("welt",{fl:Object.fromEntries(KONTINENT[k].map(i=>[i,"kh"])),alt:"Weltkarte mit einem hervorgehobenen Kontinent"}),ex:[k==="Europa"?"Russland und die Türkei liegen auf zwei Kontinenten.":`Das ist ${k}.`]}); }
  const L=R.pick(P0), svg=karteSvg("welt",{hl:L.id,box:KARTEN.welt.c[L.id][2]<30?kbox("welt",L.id,440,250):null,alt:"Weltkarte mit einem hervorgehobenen Land"});
  if(t<3&&L.cap) return mc(R,"Wie heißt die Hauptstadt des gelben Landes?",L.cap,nachbar(R,L,P0.filter(x=>x.cap)).map(x=>x.cap),{svg,ex:lsteps(L)});
  return mc(R,"Welches Land ist gelb?",L.n,nachbar(R,L,P0).map(x=>x.n),{svg,ex:lsteps(L)}); }});

WE("eur","Eu","Europakarte","Carte de l'Europe",[7,10],{s:"ge",
 th:()=>"Merke dir Ankerländer: Italien ist der Stiefel, Spanien und Portugal bilden die Iberische Halbinsel, Norwegen und Schweden liegen in Skandinavien. Der Rest ergibt sich aus den Nachbarn.",
 gen(R,c){ const P0=Object.values(LAENDER).filter(l=>l.k==="Europa"&&KARTEN.europa.l[l.id]&&l.s<=(c.y>=8?3:2)), L=R.pick(P0), svg=karteSvg("europa",{hl:L.id,box:[10,60,510,470],alt:"Europakarte mit einem hervorgehobenen Land"}); if(R.chance(.35)) return mc(R,"Wie heißt die Hauptstadt des gelben Landes?",L.cap,nachbar(R,L,P0).map(x=>x.cap),{svg,ex:lsteps(L)}); return mc(R,"Welches Land ist gelb?",L.n,nachbar(R,L,P0).map(x=>x.n),{svg,ex:lsteps(L)}); }});

WE("cap","Ha","Hauptstädte","Capitales",[7,10],{s:"ge",
 th:()=>"Die größte Stadt ist nicht immer die Hauptstadt: In den USA ist es Washington, in Australien Canberra, in Kanada Ottawa, in der Schweiz Bern.",
 gen(R,c){ const P0=Object.values(LAENDER).filter(l=>l.cap&&l.s<=(c.y>=9?3:c.y>=8?2:1)&&l.id!=="442"), L=R.pick(P0), W=nachbar(R,L,P0); return R.chance(.5)?mc(R,`Wie heißt die Hauptstadt von ${L.von}?`,L.cap,W.map(x=>x.cap),{ex:lsteps(L)}):mc(R,`${L.cap} ist die Hauptstadt von welchem Land?`,L.n,W.map(x=>x.n),{ex:lsteps(L)}); }});

WE("lxk","Lu","Luxemburg: Karte und Landschaft","Géographie du Luxembourg",[7,11],{s:"ge",
 th:()=>"Im Norden liegt das Ösling (Schiefer, Wälder, tiefe Täler), in der Mitte das Gutland, im Süden der Minett mit rotem Eisenerz, im Osten die Mosel mit Weinbergen.",
 gen:mix([[5,(R,c)=>{ const O=Object.keys(KARTEN.lux.o), z=R.pick(O), p=KARTEN.lux.o, near=O.filter(x=>x!==z).sort((a,b)=>Math.hypot(p[a][0]-p[z][0],p[a][1]-p[z][1])-Math.hypot(p[b][0]-p[z][0],p[b][1]-p[z][1])); return mc(R,"Welcher Ort liegt beim Stern?",z,[R.pick(near.slice(0,3)),R.pick(near.slice(3,8)),R.pick(near.slice(8))],{svg:karteSvg("lux",{dots:[...R.sample(near,4).map(o=>({o})),{o:z,star:true}],alt:"Karte von Luxemburg mit einem Stern"}),ex:[`Das ist ${z}.`]}); }],
  [2,(R,c)=>{ const F={mosel:"Mosel",sauer:"Sauer",alzette:"Alzette",our:"Our"}, k=R.pick(Object.keys(F)); return mc(R,"Welcher Fluss ist hervorgehoben?",F[k],Object.values(F).filter(x=>x!==F[k]),{svg:karteSvg("lux",{fluss:[k],dots:[{o:R.pick(["Luxemburg","Wiltz","Mersch"])}],alt:"Karte von Luxemburg mit einem hervorgehobenen Fluss"}),ex:["Our, Sauer und Mosel bilden die Grenze zu Deutschland. Die Alzette fließt durch die Hauptstadt."]}); }],
  [5,fromBank(bank(`7|11|Wie heißt der höchste Punkt Luxemburgs?|Kneiff|Napoleonsgaard|Buurgplaz|Titelberg|Der Kneiff liegt im Norden bei Wilwerdingen, 560 m hoch.
7|11|Wo liegt der tiefste Punkt Luxemburgs?|bei Wasserbillig|bei Esch-sur-Alzette|bei Clerf|bei Mersch|Dort mündet die Sauer in die Mosel.
7|11|Wie groß ist Luxemburg ungefähr?|2 586 km²|25 860 km²|586 km²|12 000 km²|
7|11|Wozu dient der Stausee der Obersauer vor allem?|Er liefert Trinkwasser.|Er dient der Schifffahrt.|Er kühlt ein Atomkraftwerk.|Er speichert Salz.|
7|11|Was macht das Pumpspeicherwerk bei Vianden?|Es pumpt Wasser hoch und erzeugt bei Bedarf Strom.|Es reinigt Abwasser.|Es verkauft Trinkwasser.|Es mahlt Getreide.|
7|11|Warum gibt es Weinbau an der Mosel?|Die Südhänge sind mild und sonnig.|Dort ist es am kältesten.|Der Boden ist aus Sand.|Es regnet dort nie.|
8|11|Woher kommen die meisten Grenzgänger in Luxemburg?|aus Frankreich|aus Belgien|aus Deutschland|aus den Niederlanden|
8|11|Welche Branche trägt heute am meisten zur Luxemburger Wirtschaft bei?|Finanzdienste|Stahl|Weinbau|Bergbau|
8|11|Auf welchem Plateau in der Hauptstadt sitzen viele EU-Institutionen?|Kirchberg|Bourscheid|Belval|Bock|`))]])});

WE("mst","Mb","Maßstab, Koordinaten, Zeitzonen","Échelle et coordonnées",[7,10],{s:"ge",
 th:()=>"Maßstab 1 : 25 000 heißt: 1 cm auf der Karte sind 25 000 cm, also 250 m. Die Erde dreht sich in 24 Stunden um 360°, das sind 15° pro Stunde. Im Osten ist es später.",
 gen:mix([[4,(R,c)=>{ const m=R.pick([10000,20000,25000,50000,100000,200000]), x=R.pick([2,3,4,5,6,8,10,12]), k=m/100000; const ms=m.toLocaleString("de-DE").replace(/\./g," "); return R.chance(.6)?num(`Auf einer Karte im Maßstab 1 : ${ms} sind es ${x} cm. Wie viele Kilometer sind das in Wirklichkeit?`,rnd(x*k,3),{unit:"km",ex:[`1 cm auf der Karte sind ${K(k)} km.`,`$${x}\\cdot${N(k)}=${N(x*k)}\\,km$`]}):num(`Zwei Orte sind ${K(rnd(x*k,3))} km entfernt. Wie viele Zentimeter sind das auf einer Karte 1 : ${ms}?`,x,{unit:"cm",ex:[`1 cm auf der Karte sind ${K(k)} km.`,`$${N(x*k)}:${N(k)}=${x}$`]}); }],
  [3,(R,c)=>{ const d=R.int(2,9), h=R.int(1,12); return R.chance(.5)?num(`Zwei Orte liegen ${d*15} Längengrade auseinander. Wie viele Stunden Unterschied hat ihre Sonnenzeit?`,d,{unit:"h",ex:[`$${d*15}:15=${d}$`]}):num(`In Ort A ist es ${h} Uhr. Ort B liegt ${d*15}° weiter östlich. Wie viel Uhr ist es dort nach der Sonnenzeit?`,h+d,{unit:"Uhr",ex:[`$${d*15}:15=${d}$ Stunden später, denn im Osten geht die Sonne früher auf.`]}); }],
  [2,(R,c)=>{ const l=R.pick([2,4,5,10]), s=R.int(2,15); return num(`Eine Straße steigt auf ${l*100} m um ${l*s} m an. Wie viel Prozent Steigung sind das?`,s,{unit:"%",ex:[`$\\frac{${l*s}}{${l*100}}\\cdot100=${s}$`]}); }],
  [4,fromBank(bank(`7|10|Was geben die Breitengrade an?|wie weit nördlich oder südlich vom Äquator ein Ort liegt|wie weit östlich ein Ort liegt|wie hoch ein Ort liegt|wie groß ein Ort ist|
7|10|Durch welchen Ort verläuft der Nullmeridian?|Greenwich bei London|Paris|Rom|New York|
7|10|Welche Karte zeigt am meisten Einzelheiten?|1 : 10 000|1 : 50 000|1 : 200 000|1 : 1 000 000|Je kleiner die Zahl hinter dem Doppelpunkt, desto größer ist alles abgebildet.
7|10|Was bedeuten eng liegende Höhenlinien?|steiles Gelände|flaches Gelände|ein See|ein Wald|
7|10|Bei welchen Koordinaten liegt Luxemburg ungefähr?|50° Nord, 6° Ost|50° Süd, 6° Ost|6° Nord, 50° Ost|60° Nord, 50° West|`))]])});

WE("kli","Km","Klima und Vegetation","Climat et végétation",[8,12],{s:"ge",
 th:()=>"Wetter ist der Zustand heute, Klima der Durchschnitt über rund 30 Jahre. Je näher am Äquator, desto steiler scheint die Sonne. Meere mildern, Gebirge halten Regen ab.",
 gen:mix([[3,(R,c)=>{ const a=R.int(-15,5), b=R.int(14,30); return num(`Der kälteste Monat hat im Mittel ${K(a)} °C, der wärmste ${b} °C. Wie groß ist die Jahresschwankung (Amplitude)?`,b-a,{unit:"K",kelvin:1,ex:[`$${b}-${P(a)}=${b-a}$`]}); }],
  [2,(R,c)=>{ const h=R.int(2,8)*500, t=R.int(16,30); return num(`Am Fuß eines Bergs sind es ${t} °C. Pro 100 m wird es 0,6 K kälter. Wie warm ist es ${h} m höher?`,rnd(t-h*.006,2),{unit:"°C",kelvin:1,ex:[`$${t}-\\frac{${h}}{100}\\cdot0{,}6=${N(t-h*.006)}$`]}); }],
  [7,fromBank(bank(`8|12|Was unterscheidet Wetter und Klima?|Klima ist der Durchschnitt über viele Jahre.|Es ist dasselbe.|Wetter gilt nur im Sommer.|Klima gibt es nur in den Tropen.|
8|12|Warum ist es am Äquator so warm?|Die Sonnenstrahlen treffen steil auf.|Er liegt viel näher an der Sonne.|Dort weht kein Wind.|Dort gibt es viele Vulkane.|
8|12|Welche Vegetation wächst in den immerfeuchten Tropen?|Regenwald|Tundra|Steppe|Nadelwald|
8|12|Wie heißt der Nadelwald der kalten Zone in Nordeuropa und Sibirien?|Taiga|Savanne|Tundra|Pampa|
8|12|Warum hat Westeuropa so milde Winter?|Der Nordatlantikstrom bringt warmes Wasser.|Die Alpen heizen die Luft.|Es liegt am Äquator.|Die Städte geben Wärme ab.|
8|12|Was passiert auf der windabgewandten Seite eines Gebirges?|Es regnet wenig.|Es regnet am meisten.|Es schneit immer.|Es gibt Ebbe und Flut.|Die Luft hat ihren Regen schon auf der anderen Seite verloren.
9|12|Was bewirken Treibhausgase?|Sie halten Wärmestrahlung der Erde zurück.|Sie zerstören die Ozonschicht.|Sie kühlen die Erde.|Sie machen den Himmel blau.|
9|12|Welches Gas trägt durch den Menschen am meisten zur Erderwärmung bei?|Kohlenstoffdioxid|Sauerstoff|Stickstoff|Helium|
9|12|Was ist ein Monsun?|ein Wind, der halbjährlich die Richtung wechselt|ein Wirbelsturm|ein Meeresstrom|ein trockener Bergwind|
10|12|Was macht die Passatwinde aus?|Sie wehen beständig in Richtung Äquator.|Sie wehen nur im Winter.|Sie drehen sich um die Pole.|Sie entstehen über Städten.|`))]])});

WE("pla","Vu","Plattentektonik und Vulkane","Tectonique des plaques",[7,12],{s:"ge",
 th:()=>"Die Erdkruste besteht aus Platten, die auf zähem Gestein wandern, wenige Zentimeter pro Jahr. Sie driften auseinander, stoßen zusammen oder gleiten aneinander vorbei.",
 gen:mix([[3,(R,c)=>{ const v=R.int(2,9), j=R.pick([10,50,100,1000]); return num(`Zwei Platten entfernen sich um ${v} cm pro Jahr. Um wie viele Meter in ${j} Jahren?`,v*j/100,{unit:"m",ex:[`$${v}\\cdot${j}=${v*j}\\,cm=${N(v*j/100)}\\,m$`]}); }],
  [6,fromBank(bank(`7|12|Wie ist die Erde von außen nach innen aufgebaut?|Kruste, Mantel, äußerer Kern, innerer Kern|Mantel, Kruste, Kern|Kern, Mantel, Kruste|Kruste, Kern, Mantel|
7|12|Wie heißt geschmolzenes Gestein unter der Erde?|Magma|Lava|Asche|Basalt|An der Oberfläche heißt es Lava.
7|12|Wo liegen die meisten Vulkane?|an den Rändern der Erdplatten|in der Mitte der Kontinente|an den Polen|in Wüsten|
7|12|Wie entstand der Himalaya?|Zwei Kontinentalplatten stießen zusammen.|durch einen Vulkan|durch Flüsse|durch einen Meteoriten|
7|12|Was kann ein starkes Seebeben auslösen?|einen Tsunami|Ebbe und Flut|einen Hurrikan|eine Dürre|
7|12|Womit misst man Erdbeben?|mit einem Seismografen|mit einem Barometer|mit einem Teleskop|mit einem Kompass|
8|12|Wie nennt man den Ort an der Oberfläche genau über dem Erdbebenherd?|Epizentrum|Hypozentrum|Krater|Magmakammer|
8|12|Wie nennt man den Vulkangürtel rund um den Pazifik?|Pazifischer Feuerring|Atlantischer Rücken|Alpenbogen|Rotes Band|
9|12|Was geschieht am Mittelatlantischen Rücken?|Platten driften auseinander, neue Kruste entsteht.|Platten stoßen zusammen.|Kruste wird aufgelöst.|Nichts, er ist erloschen.|
9|12|Wer stellte 1912 die Theorie der Kontinentalverschiebung vor?|Alfred Wegener|Charles Darwin|Isaac Newton|Marie Curie|`))]])});

WE("bev","Bv","Bevölkerung und Städte","Population et villes",[9,13],{s:"ge",
 th:()=>"Bevölkerungsdichte = Einwohner durch Fläche. Der demografische Übergang beschreibt, wie erst die Sterberate und später die Geburtenrate sinkt.",
 gen:mix([[3,(R,c)=>{ const f=R.pick([20,25,40,50,80,100,200,500]), d=R.int(3,60)*10; return num(`Ein Gebiet hat ${(f*d).toLocaleString("de-DE").replace(/\./g," ")} Einwohner auf ${f} km². Wie groß ist die Bevölkerungsdichte?`,d,{unit:"Einw./km²",ex:[`$\\frac{${N(f*d)}}{${f}}=${d}$`]}); }],
  [2,(R,c)=>{ const g=R.int(9,40), s=R.int(6,14); return num(`Geburtenrate ${g} ‰, Sterberate ${s} ‰. Wie groß ist das natürliche Wachstum in Promille?`,g-s,{unit:"‰",ex:[`$${g}-${s}=${g-s}$`]}); }],
  [6,fromBank(bank(`9|13|Was sinkt beim demografischen Übergang zuerst?|die Sterberate|die Geburtenrate|die Lebenserwartung|die Fläche|Bessere Ernährung und Medizin wirken zuerst.
9|13|Was zeigt eine Bevölkerungspyramide mit breiter Basis?|viele Kinder und Jugendliche|viele alte Menschen|wenige Geburten|viele Auswanderer|
9|13|Was nennt man eine Megacity?|eine Stadt mit mehr als 10 Millionen Einwohnern|jede Hauptstadt|eine Stadt mit Hochhäusern|eine Stadt mit 100 000 Einwohnern|
9|13|Was ist Suburbanisierung?|Menschen ziehen aus der Stadt ins Umland.|Menschen ziehen vom Land in die Stadt.|Dörfer werden aufgegeben.|Die U-Bahn wird ausgebaut.|
9|13|Was sind Pull-Faktoren der Migration?|Gründe, die ein Zielland anziehend machen|Gründe zur Flucht|Verkehrsmittel|Grenzkontrollen|
10|13|Was bedeutet Gentrifizierung?|Ein Viertel wird aufgewertet und für frühere Bewohner zu teuer.|Ein Viertel verfällt.|Eine Stadt baut eine Mauer.|Ein Dorf wird zur Stadt.|
10|13|Welche Folge hat eine alternde Gesellschaft?|Weniger Erwerbstätige finanzieren mehr Renten.|Es gibt mehr Schulkinder.|Die Städte wachsen schneller.|Es gibt mehr Geburten.|`))]])});

WE("glo","Gb","Globalisierung und Entwicklung","Mondialisation et développement",[10,13],{s:"ge",
 th:()=>"Waren, Geld, Menschen und Informationen sind weltweit vernetzt. Entwicklung misst man nicht nur am Einkommen: Der HDI verbindet Einkommen, Bildung und Lebenserwartung.",
 gen:fromBank(bank(`10|13|Was fasst der Human Development Index (HDI) zusammen?|Lebenserwartung, Bildung und Einkommen|Temperatur und Regen|Fläche und Einwohner|Schulden und Steuern|
10|13|Was hat den Welthandel mit Waren besonders verbilligt?|der Container|das Segelschiff|der Zeppelin|die Postkutsche|
10|13|Was ist ein transnationaler Konzern?|ein Unternehmen mit Standorten in vielen Ländern|eine Behörde der UNO|ein Verein|ein Laden an der Grenze|
10|13|Was ist fairer Handel?|Produzenten erhalten Mindestpreise und bessere Arbeitsbedingungen.|Alle Waren kosten gleich viel.|Der Handel ist steuerfrei.|Man tauscht ohne Geld.|
10|13|Was ist eine nachhaltige Entwicklung?|Sie erfüllt heutige Bedürfnisse, ohne künftigen Generationen zu schaden.|Sie wächst so schnell wie möglich.|Sie verbietet jede Industrie.|Sie gilt nur für arme Länder.|
10|13|Was bedeutet virtuelles Wasser?|das Wasser, das für die Herstellung einer Ware nötig war|Wasser in Computerspielen|Regenwasser|Meerwasser|
10|13|Welcher Kanal verkürzt den Seeweg von Europa nach Asien?|der Suezkanal|der Panamakanal|der Ärmelkanal|der Mittellandkanal|
11|13|Was besagt der komparative Kostenvorteil?|Handel lohnt sich, wenn jeder das relativ Günstigste herstellt.|Nur das reichste Land gewinnt.|Zölle machen alle reicher.|Export ist besser als Import.|
11|13|Was ist ein Schwellenland?|ein Land im Übergang zum Industrieland|ein Land ohne Küste|ein Land mit Grenzstreit|ein Land am Polarkreis|`))});

/* ---------- Geschichte ---------- */
WE("lxg","Lz","Geschichte Luxemburgs","Histoire du Luxembourg",[7,13],{s:"hi",
 th:()=>"963 erwirbt Graf Siegfried die Burg Lucilinburhuc. Später ist Luxemburg eine der stärksten Festungen Europas. 1839 entsteht der heutige Staat, 1867 wird er neutral, die Festung wird geschleift.",
 gen:fromBank(bank(`7|13|Wer erwarb 963 die Burg Lucilinburhuc?|Graf Siegfried|Johann der Blinde|Kaiser Karl IV.|Willibrord|
7|13|Wer gründete 698 die Abtei Echternach?|Willibrord|Siegfried|Ermesinde|Bonifatius|
7|13|Wofür ist die Gräfin Ermesinde bekannt?|Sie gab der Stadt Luxemburg 1244 einen Freiheitsbrief.|Sie baute die Bahn.|Sie eroberte Paris.|Sie gründete Schengen.|
7|13|Wo fiel Johann der Blinde 1346?|in der Schlacht bei Crécy|in Waterloo|in Verdun|in Vianden|
7|13|Was sind die Kasematten?|unterirdische Gänge der alten Festung|alte Weinkeller an der Mosel|römische Bäder|Bergwerke im Minett|
8|13|Warum nannte man Luxemburg das Gibraltar des Nordens?|wegen seiner starken Festung|wegen des Wetters|wegen der Affen|wegen des Hafens|
8|13|Was bestimmte der Londoner Vertrag von 1867?|Luxemburg wird neutral, die Festung wird geschleift.|Luxemburg kommt zu Belgien.|Luxemburg erhält Kolonien.|Luxemburg führt den Euro ein.|
8|13|Wer wurde 1890 Großherzog, als die Personalunion mit den Niederlanden endete?|Adolph von Nassau-Weilburg|Wilhelm I.|Jean|Napoleon III.|
9|13|Wie antworteten viele Luxemburger 1941 bei der Personenstandsaufnahme?|dreimal „Lëtzebuergesch“|„Deutsch“|gar nicht|auf Französisch|Die Besatzer brachen die Befragung ab.
9|13|Wogegen richtete sich der Streik von 1942?|gegen die Zwangsrekrutierung in die Wehrmacht|gegen höhere Brotpreise|gegen die Eisenbahn|gegen den Achtstundentag|
9|13|Welche Großherzogin führte Luxemburg aus dem Exil und kehrte 1945 zurück?|Charlotte|Marie-Adelheid|Maria Teresa|Ermesinde|
9|13|Welche Stadt wurde 1952 Sitz der Hohen Behörde der Montanunion?|Luxemburg|Rom|Berlin|Genf|
10|13|Was regelte das Referendum von 1919 in Luxemburg?|Staatsform und wirtschaftliche Bindung|den Beitritt zur NATO|die Einführung der Schulpflicht|den Bau der Festung|Die Mehrheit stimmte für die Monarchie unter Charlotte.
10|13|Welche Sprache wurde 1984 per Gesetz zur Nationalsprache?|Luxemburgisch|Deutsch|Französisch|Englisch|`))});

WE("wkr","Ww","Weltkriege und Kalter Krieg","Guerres mondiales et guerre froide",[10,13],{s:"hi",
 th:()=>"1914 bis 1918 und 1939 bis 1945 zerstören zwei Weltkriege Europa. Danach stehen sich bis 1991 die USA und die Sowjetunion gegenüber, ohne direkt gegeneinander zu kämpfen.",
 gen:fromBank(bank(`10|13|Was war der Auslöser der Julikrise 1914?|das Attentat von Sarajevo|der Überfall auf Polen|der Börsenkrach|die Oktoberrevolution|
10|13|Welcher Vertrag beendete 1919 den Krieg mit Deutschland?|der Vertrag von Versailles|der Westfälische Frieden|der Vertrag von Rom|der Vertrag von Maastricht|
10|13|Womit begann 1939 der Zweite Weltkrieg in Europa?|mit dem deutschen Überfall auf Polen|mit dem Angriff auf Pearl Harbor|mit der Landung in der Normandie|mit dem Anschluss Österreichs|
10|13|Was bezeichnet der Begriff Shoah?|den Völkermord an den europäischen Juden|den Rückzug aus Russland|den Wiederaufbau|die Teilung Berlins|Etwa sechs Millionen Menschen wurden ermordet.
10|13|Was geschah am 6. Juni 1944?|Die Alliierten landeten in der Normandie.|Deutschland kapitulierte.|Hiroshima wurde zerstört.|Die UNO wurde gegründet.|
10|13|Was war die Ardennenoffensive im Winter 1944/45?|der letzte große deutsche Angriff im Westen, auch in Luxemburg|der Beginn des Kriegs|ein Angriff der Sowjetunion|eine Schlacht in Italien|
10|13|Was war der Marshallplan?|Wirtschaftshilfe der USA für Europa|ein Plan zur Teilung Berlins|ein Angriffsplan|ein Abrüstungsvertrag|
10|13|Worum ging es in der Kubakrise 1962?|um sowjetische Atomraketen auf Kuba|um Zuckerpreise|um die Unabhängigkeit Kubas von Spanien|um einen Kanal|
10|13|Welche Politik Gorbatschows bedeutet Offenheit?|Glasnost|Perestroika|Prawda|Sputnik|Perestroika bedeutet Umbau.
11|13|Was war die Truman-Doktrin?|Die USA unterstützen Staaten gegen den Kommunismus.|Die USA ziehen sich aus Europa zurück.|Japan wird neutral.|Deutschland zahlt keine Reparationen.|
11|13|Wann löste sich die Sowjetunion auf?|1991|1989|1968|2001|`))});

WE("eui","Eg","Europäische Union","Union européenne",[9,13],{s:"po",
 th:()=>"Sechs Staaten gründen 1951 die Montanunion: Belgien, Deutschland, Frankreich, Italien, Luxemburg und die Niederlande. Daraus wird Schritt für Schritt die Europäische Union.",
 gen:fromBank(bank(`9|13|Welcher Staat gehörte zu den sechs Gründern der Montanunion?|Luxemburg|Spanien|Großbritannien|Dänemark|
9|13|Wie viele Mitgliedstaaten hat die EU seit dem Austritt Großbritanniens 2020?|27|28|12|50|
9|13|Was bringt der Binnenmarkt?|Waren, Dienste, Kapital und Personen bewegen sich frei.|Alle Länder haben dieselbe Sprache.|Es gibt keine Steuern.|Es gibt nur eine Regierung.|
9|13|Was hat Schengen bewirkt?|Meist gibt es keine Passkontrollen an den Binnengrenzen.|Alle zahlen mit dem Euro.|Alle Länder haben ein Heer.|Alle Züge sind kostenlos.|
9|13|In welcher Stadt tagt das Europäische Parlament im Plenum meistens?|Straßburg|Luxemburg|Wien|Den Haag|
9|13|Wo hat die Europäische Zentralbank ihren Sitz?|Frankfurt am Main|Brüssel|Luxemburg|Paris|
9|13|Welches Land gehört nicht zur EU?|Norwegen|Schweden|Finnland|Irland|
10|13|Was ist der Unterschied zwischen EU-Verordnung und EU-Richtlinie?|Die Verordnung gilt direkt, die Richtlinie muss erst in nationales Recht umgesetzt werden.|Beides ist dasselbe.|Die Richtlinie gilt nur für Firmen.|Die Verordnung ist freiwillig.|
10|13|Was bedeutet Subsidiarität?|Entschieden wird auf der möglichst unteren Ebene.|Brüssel entscheidet alles.|Jeder Staat hat ein Veto.|Reiche Länder zahlen nichts.|
10|13|Wer sitzt im Europäischen Rat?|die Staats- und Regierungschefs|gewählte Abgeordnete|die Richter|die Bürgermeister|`))});

/* ---------- Leben und Gesellschaft (Vie et société), Philosophie ---------- */
WE("vie","Vs","Leben und Gesellschaft","Vie et société",[7,13],{s:"vs",
 th:()=>"Vie et société fragt: Wie wollen wir zusammenleben? Es geht um Rechte, Religionen und Weltanschauungen, um Vorurteile, Konflikte und eigene Entscheidungen.",
 gen:fromBank(bank(`7|13|Was ist ein Vorurteil?|ein Urteil über andere, ohne sie zu kennen|ein Urteil vor Gericht|eine Erfahrung|eine wissenschaftliche Aussage|
7|13|Was hilft in einem Streit am ehesten?|Ich-Botschaften statt Vorwürfe|lauter werden|die Schuld suchen|andere aufhetzen|
7|13|Welches heilige Buch gehört zum Judentum?|die Tora|der Koran|die Veden|das Neue Testament|
7|13|Welches Gebäude gehört zum Islam?|die Moschee|die Synagoge|die Pagode|der Dom|
7|13|Welche Religion geht auf Siddhartha Gautama zurück?|der Buddhismus|das Judentum|der Islam|das Christentum|
7|13|Was bedeutet Religionsfreiheit?|Jeder darf glauben oder nicht glauben, was er möchte.|Alle müssen dieselbe Religion haben.|Religion ist verboten.|Der Staat wählt die Religion.|
7|13|Was ist Zivilcourage?|für andere eintreten, auch wenn es Mut kostet|bei einem Unfall filmen|sich prügeln|alles der Polizei überlassen|
8|13|Wann wurde die Allgemeine Erklärung der Menschenrechte verkündet?|1948|1789|1914|2000|
8|13|Was bedeutet Diskriminierung?|jemanden wegen eines Merkmals benachteiligen|jemanden kritisieren|jemandem helfen|jemanden wählen|
8|13|Was ist ein ethisches Dilemma?|Jede Möglichkeit verletzt einen wichtigen Wert.|eine leichte Entscheidung|ein Rechenfehler|ein Gesetz|
9|13|Was meint die goldene Regel?|Behandle andere so, wie du behandelt werden willst.|Reden ist Silber, Schweigen ist Gold.|Der Stärkere hat recht.|Eigentum verpflichtet.|
9|13|Was ist eine Filterblase?|Man sieht vor allem, was zur eigenen Meinung passt.|ein Schutz vor Viren|ein Spamfilter|ein Bildeffekt|`))});

WE("phi","Ph","Philosophie","Philosophie",[11,13],{s:"pi",
 th:()=>"Erkenntnis: Was kann ich wissen? Ethik: Was soll ich tun? Politik: Wie soll der Staat sein? Rationalisten setzen auf die Vernunft, Empiristen auf die Erfahrung.",
 gen:fromBank(bank(`11|13|Von wem stammt „Ich denke, also bin ich“ (Cogito, ergo sum)?|René Descartes|Immanuel Kant|Platon|John Locke|
11|13|Was zeigt Platons Höhlengleichnis?|Wir halten Schatten leicht für die Wirklichkeit.|Menschen lebten in Höhlen.|Feuer ist gefährlich.|Lernen ist unmöglich.|
11|13|Wie arbeitete Sokrates im Gespräch?|Er stellte Fragen, bis Widersprüche sichtbar wurden.|Er hielt lange Reden.|Er schrieb Lehrbücher.|Er schwieg.|
11|13|Was sagen Empiristen wie John Locke?|Erkenntnis stammt aus der Erfahrung.|Alles Wissen ist angeboren.|Es gibt keine Erkenntnis.|Nur Gott hat Wissen.|
11|13|Was verlangt Kant von einer moralischen Handlung?|Sie geschieht aus Pflicht nach einer verallgemeinerbaren Regel.|Sie bringt Vorteile.|Sie macht beliebt.|Sie folgt dem Gefühl.|
11|13|Was meint Aristoteles mit der Tugend als Mitte?|Sie liegt zwischen zwei Extremen, etwa Mut zwischen Feigheit und Tollkühnheit.|Sie liegt im Mittelstand.|Sie ist der Durchschnitt aller Meinungen.|Sie ist angeboren.|
11|13|Was beschreibt Hobbes als Naturzustand?|einen Krieg aller gegen alle|ein friedliches Paradies|eine Demokratie|das Leben auf dem Land|
11|13|Was meint Rousseau mit dem Gesellschaftsvertrag?|Freie Menschen geben sich gemeinsam Gesetze.|Der König besitzt alle.|Jeder tut, was er will.|Firmen schließen Verträge.|
11|13|Was bedeutet Sartres Satz „Die Existenz geht der Essenz voraus“?|Der Mensch macht sich durch sein Handeln erst zu dem, was er ist.|Der Mensch hat ein festes Wesen.|Dinge sind wichtiger als Menschen.|Leben hat ein festes Ziel.|
11|13|Was ist Poppers Kennzeichen einer wissenschaftlichen Aussage?|Sie lässt sich grundsätzlich widerlegen.|Alle glauben sie.|Sie ist kompliziert.|Sie steht in einem Buch.|`))});

WE("arg","Ag","Argumente prüfen","Argumentation et logique",[10,13],{s:"pi",
 th:()=>"Ein gültiger Schluss ist einer, bei dem wahre Voraussetzungen immer zu einem wahren Ergebnis führen. Ob die Voraussetzungen stimmen, ist eine zweite Frage.",
 gen:mix([[5,(R,c)=>{ const [A,B,X]=R.pick([["Katzen","Säugetiere","Minka"],["Luxemburger","Europäer","Lea"],["Quadrate","Rechtecke","Figur F"],["Rosen","Pflanzen","dieses Ding"],["Trompeten","Blechblasinstrumente","dieses Instrument"]]), t=R.int(0,3), F=[[`${X} gehört zu: ${A}.`,`${X} gehört zu: ${B}.`,true,"Das ist ein gültiger Schluss vom Ganzen auf den Einzelfall."],[`${X} gehört nicht zu: ${B}.`,`${X} gehört nicht zu: ${A}.`,true,"Gültig: Wer nicht zur größeren Gruppe gehört, gehört auch nicht zur kleineren."],[`${X} gehört zu: ${B}.`,`${X} gehört zu: ${A}.`,false,`Ungültig: Zu ${B} gehören noch andere.`],[`${X} gehört nicht zu: ${A}.`,`${X} gehört nicht zu: ${B}.`,false,`Ungültig: ${X} kann trotzdem zu ${B} gehören.`]][t]; return mc(R,`Alle ${A} sind ${B}. ${F[0]} Also: ${F[1]} Ist dieser Schluss gültig?`,F[2]?"gültig":"ungültig",["gültig","ungültig","nur manchmal gültig"],{ex:[F[3]]}); }],
  [5,fromBank(bank(`10|13|„Hör nicht auf ihn, er hat doch selbst schlechte Noten.“ Welcher Fehler ist das?|Angriff auf die Person (ad hominem)|Zirkelschluss|falsche Alternative|Strohmann|
10|13|„Entweder bist du für uns oder gegen uns.“ Welcher Fehler ist das?|falsche Alternative|Zirkelschluss|Verallgemeinerung|Berufung auf Autorität|
10|13|„Er lügt nie, das hat er selbst gesagt.“ Welcher Fehler ist das?|Zirkelschluss|Dammbruch|ad hominem|falsche Alternative|
10|13|„Millionen Menschen glauben das, also stimmt es.“ Welcher Fehler ist das?|Berufung auf die Mehrheit|Zirkelschluss|Strohmann|Dammbruch|
10|13|„Wenn wir das erlauben, bricht bald alles zusammen.“ Welcher Fehler ist das?|Dammbruchargument|Zirkelschluss|ad hominem|Berufung auf die Mehrheit|
10|13|Man stellt die Meinung des anderen übertrieben dar und widerlegt dann die Übertreibung. Wie heißt das?|Strohmann|Dammbruch|Zirkelschluss|Induktion|
10|13|Eis und Sonnenbrand nehmen im Sommer gleichzeitig zu. Was folgt daraus?|Beide hängen vom Wetter ab, das eine ist nicht Ursache des anderen.|Eis macht Sonnenbrand.|Sonnenbrand macht Lust auf Eis.|Es ist Zufall ohne Grund.|`))]])});

/* ---------- Wirtschaft ---------- */
WE("mar","Mk","Markt und Gleichgewicht","Marché et équilibre",[10,13],{s:"wi",
 th:()=>"Im Gleichgewicht ist die angebotene Menge gleich der nachgefragten. Liegt der Preis darüber, bleibt Ware übrig. Liegt er darunter, fehlt Ware.",
 gen:mix([[5,(R,c)=>{ const p=R.int(3,15), a=R.int(1,5), b=R.int(1,5), q=R.int(3,12)*5; const A=q+a*p, B=q-b*p; const an=B>0?`$q=${B}+${b===1?"":b}p$`:B<0?`$q=${b===1?"":b}p-${-B}$`:`$q=${b===1?"":b}p$`; return R.chance(.7)?num(`Nachfrage: $q=${A}-${a===1?"":a}p$. Angebot: ${an}. Bei welchem Preis herrscht Gleichgewicht?`,p,{unit:"€",ex:["Beide Mengen gleichsetzen und nach p auflösen.",`$${a+b}p=${A-B}\\Rightarrow p=${p}$`]}):num(`Nachfrage: $q=${A}-${a===1?"":a}p$. Angebot: ${an}. Wie groß ist die Menge im Gleichgewicht?`,q,{ex:[`$${a+b}p=${A-B}\\Rightarrow p=${p}$`,`$q=${A}-${a}\\cdot${p}=${q}$`]}); }],
  [4,fromBank(bank(`10|13|Der Staat setzt einen Höchstpreis unter dem Gleichgewichtspreis. Was passiert meist?|Es wird mehr nachgefragt als angeboten.|Es bleibt Ware übrig.|Nichts ändert sich.|Der Preis steigt frei weiter.|
10|13|Ein Rohstoff wird teurer. Wie verschiebt sich das Angebot?|Es sinkt, der Preis steigt.|Es steigt, der Preis sinkt.|Es bleibt gleich.|Die Nachfrage verschwindet.|
10|13|Kaffee wird teurer. Was passiert mit der Nachfrage nach Tee?|Sie steigt, Tee ist ein Ersatzgut.|Sie sinkt.|Sie bleibt immer gleich.|Tee wird verboten.|
10|13|Was ist ein Oligopol?|ein Markt mit wenigen großen Anbietern|ein Markt mit einem Anbieter|ein Markt ohne Preise|ein Flohmarkt|
10|13|Was ist ein externer Effekt?|Unbeteiligte tragen Folgen, zum Beispiel Abgase.|ein Preisnachlass|ein Exportgeschäft|eine Steuererklärung|`))]])});

WE("bch","Rw","Rechnungswesen und Betrieb","Comptabilité et gestion",[10,13],{s:"wi",
 th:()=>"Gewinn = Umsatz − Kosten. Der Break-even ist die Menge, ab der sich das Geschäft lohnt: Fixkosten geteilt durch Deckungsbeitrag pro Stück. In der Bilanz sind Aktiva und Passiva gleich groß.",
 gen:mix([[3,(R,c)=>{ const v=R.int(2,20), d=R.pick([2,4,5,8,10]), n=R.int(5,60)*10; return num(`Fixkosten ${n*d} €, variable Kosten ${v} € pro Stück, Verkaufspreis ${v+d} €. Ab welcher Stückzahl sind alle Kosten gedeckt?`,n,{unit:"Stück",ex:[`Deckungsbeitrag: $${v+d}-${v}=${d}$ € pro Stück`,`$\\frac{${n*d}}{${d}}=${n}$`]}); }],
  [2,(R,c)=>{ const n=R.int(2,40)*50, s=R.pick([3,8,17]); return num(`Ein Artikel kostet ${n} € ohne TVA. Der Steuersatz ist ${s} %. Wie hoch ist der Preis mit TVA?`,rnd(n*(1+s/100),2),{unit:"€",ex:[`$${n}\\cdot${N(1+s/100)}=${N(n*(1+s/100))}$ €`]}); }],
  [2,(R,c)=>{ const u=R.int(20,90)*1000, k=R.int(10,19)*1000; return num(`Umsatz ${u} €, Kosten ${u-k} €. Wie hoch ist der Gewinn?`,k,{unit:"€",ex:[`$${u}-${u-k}=${k}$ €`]}); }],
  [2,(R,c)=>{ const e=R.int(2,30)*1000, f=R.int(2,40)*1000; return num(`Eine Bilanz hat ${e+f} € Aktiva und ${f} € Fremdkapital. Wie hoch ist das Eigenkapital?`,e,{unit:"€",ex:["Aktiva = Eigenkapital + Fremdkapital",`$${e+f}-${f}=${e}$ €`]}); }],
  [4,fromBank(bank(`10|13|Wo steht der Warenbestand in der Bilanz?|bei den Aktiva|bei den Passiva|in der Gewinnrechnung|gar nicht|
10|13|Was zeigt die Gewinn- und Verlustrechnung?|Erträge und Aufwendungen eines Jahres|alle Schulden|nur den Kassenstand|die Mitarbeiterliste|
10|13|Was ist eine Abschreibung?|der Wertverlust einer Anlage, verteilt über die Jahre|ein Preisnachlass|eine Schuld|eine Kündigung|
10|13|Was ist Liquidität?|die Fähigkeit, Rechnungen pünktlich zu bezahlen|der Gewinn|der Aktienkurs|die Zahl der Kunden|`))]])});

/* ---------- Städte auf der Karte: erst ganz Europa, dann die Welt ---------- */
const stadtFrage=(typ,R,c,pool)=>{ const S=R.pick(pool), L=LAENDER[S.l], p=stadtP(typ,S), d=s=>{ const q=stadtP(typ,s); return Math.hypot(q[0]-p[0],q[1]-p[1]); }, near=pool.filter(s=>s!==S).sort((a,b)=>d(a)-d(b)).slice(0,9), W=R.shuf(near), ex=[`${flagge(S.l)} ${S.n} liegt in ${L.von}. ${S.x}`], t=R();
 const box=typ==="welt"?[Math.max(0,Math.min(360,p[0]-220)),Math.max(0,Math.min(122,p[1]-125)),440,250].map(Math.round):p[0]<20||p[1]<70?null:[10,60,510,470], svg=karteSvg(typ,{box,hl:t<.3?[]:S.l,dots:[{p,star:true}],alt:"Landkarte mit einem Stern"});
 if(t<.3){ const O=uniq(W.map(s=>LAENDER[s.l].n)).filter(x=>x!==L.n); return mc(R,`In welchem Land liegt ${S.n}?`,L.n,O,{svg,ex}); }
 return mc(R,"Welche Stadt ist beim Stern?",S.n,W.map(s=>s.n),{svg,ex}); };
WE("ste","Ct","Städte in Europa","Villes d'Europe",[7,13],{s:"ge",
 th:()=>"Merke dir zuerst die Hauptstädte der Nachbarn, dann die großen Städte an Küsten und Flüssen. Ein Bild hilft: Rom hat das Kolosseum, Kopenhagen die Kleine Meerjungfrau.",
 gen:(R,c)=>stadtFrage("europa",R,c,staedteAuf("europa",c.y>=9?3:c.y>=8||c.lv>1?2:1))});
WE("stw","Cw","Städte der Welt","Villes du monde",[7,13],{s:"ge",
 th:()=>"Große Städte liegen oft an Küsten, Flüssen oder Handelswegen. Achtung: Die bekannteste Stadt ist nicht immer die Hauptstadt.",
 gen:(R,c)=>stadtFrage("welt",R,c,staedteAuf("welt",c.y>=10?3:c.y>=8?2:1).filter(s=>LAENDER[s.l].k!=="Europa"))});
