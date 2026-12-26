/* Labor: weitere Themen in Physik, Chemie und Biologie. Rechenaufgaben werden berechnet, Wissensfragen sind selbst geschrieben. */
NA("tem","Kt","Temperatur und Wärme","Température et chaleur",[7,11],{s:"ph",
 th:c=>c.y>=9?"Kelvin und Grad Celsius: $T=\\vartheta+273$. Temperaturunterschiede stehen in Kelvin, 1 K Unterschied ist so groß wie 1 °C Unterschied. Wärme zum Erwärmen: $Q=c\\cdot m\\cdot\\Delta T$. Für Wasser ist $c=4{,}2\\,\\frac{kJ}{kg\\cdot K}$.":"Wärme fließt immer vom warmen zum kalten Körper. Sie wandert durch Leitung, Strömung oder Strahlung. $T=\\vartheta+273$ rechnet Grad Celsius in Kelvin um. Temperaturunterschiede stehen in Kelvin.",
 gen:mix([[3,(R,c)=>{ const t=R.int(-20,120); return R.chance(.5)?num(`Rechne ${K(t)} °C in Kelvin um. Nimm 273 als Umrechnungszahl.`,t+273,{unit:"K",ex:[`$${P(t)}+273=${t+273}$`]}):num(`Rechne ${t+273} K in Grad Celsius um. Nimm 273 als Umrechnungszahl.`,t,{unit:"°C",ex:[`$${t+273}-273=${t}$`]}); }],
  [3,(R,c)=>{ const m=R.pick([.5,1,2,3,5,10]), d=R.pick([10,20,30,50,80]); return num(`${K(m)} kg Wasser werden um ${d} K erwärmt. Wie viel Wärme ist nötig?`,rnd(4.2*m*d,2),{kelvin:1,unit:"kJ",ex:[`$Q=c\\cdot m\\cdot\\Delta T=4{,}2\\cdot${N(m)}\\cdot${d}=${N(4.2*m*d)}\\,kJ$`]}); },9],
  [2,(R,c)=>{ const m=R.int(1,5), a=R.int(1,4)*10, b=R.int(6,9)*10; return num(`${m} kg Wasser mit ${a} °C werden mit ${m} kg Wasser mit ${b} °C gemischt. Welche Temperatur hat die Mischung?`,(a+b)/2,{unit:"°C",ex:["Bei gleichen Massen liegt die Temperatur genau in der Mitte.",`$\\frac{${a}+${b}}{2}=${N((a+b)/2)}$`]}); },8],
  [5,fromBank(bank(`7|11|Wie gelangt Wärme von der Sonne zur Erde?|durch Strahlung|durch Leitung|durch Strömung|durch Schall|Im Weltall gibt es keine Luft, die Wärme leiten könnte.
7|11|Warum fühlt sich Metall kälter an als Holz mit gleicher Temperatur?|Metall leitet die Wärme der Hand schneller weg.|Metall ist immer kälter.|Holz erzeugt Wärme.|Metall enthält Eis.|
7|11|Was passiert mit den meisten Stoffen beim Erwärmen?|Sie dehnen sich aus.|Sie schrumpfen.|Sie werden schwerer.|Sie werden magnetisch.|
7|11|Warum schwimmt Eis auf Wasser?|Eis hat eine kleinere Dichte als flüssiges Wasser.|Eis ist wärmer.|Eis enthält Salz.|Eis ist schwerer.|
7|11|Warum haben Brücken Dehnungsfugen?|Der Stahl dehnt sich im Sommer aus.|Damit Regen abläuft.|Damit es leiser wird.|Zur Verzierung.|
7|11|Wie heißt der Übergang von flüssig zu gasförmig am Siedepunkt?|Verdampfen|Schmelzen|Erstarren|Kondensieren|
7|11|Wie heißt der direkte Übergang von fest zu gasförmig?|Sublimieren|Kondensieren|Schmelzen|Erstarren|
9|11|Was ist der absolute Nullpunkt?|−273 °C, tiefer geht es nicht|0 °C|−100 °C|−373 °C|Dort haben die Teilchen die kleinstmögliche Energie.
9|11|Was geschieht mit der Temperatur, während Eis schmilzt?|Sie bleibt gleich.|Sie steigt schnell.|Sie sinkt.|Sie schwankt stark.|Die zugeführte Energie löst die Bindungen zwischen den Teilchen.`))]])});

NA("dru","Pa","Druck","Pression",[8,11],{s:"ph",
 th:()=>"$p=\\frac{F}{A}$ mit der Einheit Pascal, $1\\,Pa=1\\,\\frac{N}{m^2}$. Unter Wasser steigt der Druck alle 10 m um etwa 1 bar.",
 gen:mix([[3,(R,c)=>{ const A=R.pick([2,4,5,10,20,25,50]), p=R.int(2,40); return num(`Eine Kraft von ${A*p} N wirkt auf eine Fläche von ${A} cm². Wie groß ist der Druck?`,p,{unit:"N/cm²",ex:[`$p=\\frac FA=\\frac{${A*p}}{${A}}=${p}\\,\\frac{N}{cm^2}$`]}); }],
  [2,(R,c)=>{ const F=R.int(2,20)*100, A=R.pick([2,4,5]); return num(`Ein Körper drückt mit ${F} N auf ${A} m² Boden. Wie groß ist der Druck in Pascal?`,F/A,{unit:"Pa",ex:[`$p=\\frac{${F}\\,N}{${A}\\,m^2}=${N(F/A)}\\,Pa$`]}); }],
  [2,(R,c)=>{ const h=R.int(1,12)*5; return num(`Ein Taucher ist in ${h} m Tiefe. Um wie viel bar ist der Druck dort höher als an der Oberfläche? (10 m Wasser entsprechen 1 bar)`,h/10,{unit:"bar",ex:[`$${h}:10=${N(h/10)}$`]}); }],
  [3,(R,c)=>{ const a=R.pick([2,4,5,10]), k=R.pick([5,10,20,25]), F=R.int(2,9)*10; return num(`Hydraulik: Auf den kleinen Kolben mit ${a} cm² drücken ${F} N. Welche Kraft hebt der große Kolben mit ${a*k} cm²?`,F*k,{unit:"N",ex:["Der Druck ist überall gleich, die Kraft wächst mit der Fläche.",`$${F}\\cdot\\frac{${a*k}}{${a}}=${F*k}\\,N$`]}); }],
  [3,fromBank(bank(`8|11|Warum sinkt man mit Skiern weniger im Schnee ein?|Das Gewicht verteilt sich auf eine größere Fläche.|Skier machen leichter.|Skier wärmen den Schnee.|Der Luftdruck steigt.|
8|11|Warum schneidet ein scharfes Messer besser?|Die kleine Fläche erzeugt einen großen Druck.|Es ist schwerer.|Es ist wärmer.|Es ist magnetisch.|
8|11|Wie ändert sich der Luftdruck, wenn man auf einen Berg steigt?|Er nimmt ab.|Er nimmt zu.|Er bleibt gleich.|Er wird null.|Über dir liegt weniger Luft.
8|11|Womit misst man den Luftdruck?|mit dem Barometer|mit dem Thermometer|mit dem Hygrometer|mit dem Voltmeter|`))]])});

NA("opt","Sn","Licht, Spiegel und Linsen","Optique",[7,10],{s:"ph",
 th:c=>"Licht breitet sich geradlinig aus. Am Spiegel gilt: Einfallswinkel gleich Ausfallswinkel."+(c.y>=9?" Linsengleichung: $\\frac1f=\\frac1g+\\frac1b$.":" Beim Übergang in Wasser oder Glas knickt der Strahl zum Lot hin."),
 gen:mix([[2,(R,c)=>{ const a=R.int(2,17)*5; return R.chance(.5)?num(`Ein Lichtstrahl trifft mit einem Einfallswinkel von ${a}° auf einen Spiegel. Wie groß ist der Ausfallswinkel?`,a,{unit:"°",ex:["Einfallswinkel = Ausfallswinkel, beide zum Lot gemessen."]}):num(`Ein Lichtstrahl trifft einen Spiegel. Zwischen Strahl und Spiegelfläche liegen ${a}°. Wie groß ist der Einfallswinkel?`,90-a,{unit:"°",ex:["Der Einfallswinkel wird zum Lot gemessen, nicht zur Fläche.",`$90-${a}=${90-a}$`]}); }],
  [3,(R,c)=>{ const [f,g,b]=R.pick([[10,15,30],[10,20,20],[10,30,15],[20,30,60],[20,60,30],[5,10,10],[12,36,18],[6,9,18],[15,60,20],[8,24,12],[4,12,6],[30,60,60]]); return num(`Eine Sammellinse hat die Brennweite ${f} cm. Der Gegenstand steht ${g} cm davor. In welcher Entfernung entsteht das scharfe Bild?`,b,{unit:"cm",ex:[`$\\frac1b=\\frac1f-\\frac1g=\\frac1{${f}}-\\frac1{${g}}=\\frac1{${b}}$`]}); },9],
  [6,fromBank(bank(`7|10|Was entsteht, wenn der Mond zwischen Sonne und Erde steht?|eine Sonnenfinsternis|eine Mondfinsternis|Vollmond|Ebbe ohne Flut|
7|10|Was entsteht, wenn der Mond durch den Erdschatten läuft?|eine Mondfinsternis|eine Sonnenfinsternis|Neumond|ein Polarlicht|
7|10|Warum sehen wir einen roten Apfel rot?|Er wirft vor allem rotes Licht zurück.|Er leuchtet selbst.|Er schluckt nur rotes Licht.|Er ist warm.|
7|10|Was macht ein Prisma mit weißem Licht?|Es zerlegt es in Farben.|Es löscht es.|Es macht es heller.|Es macht es rot.|
7|10|Was macht eine Sammellinse mit parallelen Strahlen?|Sie bündelt sie im Brennpunkt.|Sie zerstreut sie.|Sie wirft sie zurück.|Sie färbt sie.|
7|10|Welcher Körper ist eine Lichtquelle?|die Sonne|der Mond|ein Spiegel|ein Reflektor am Fahrrad|Der Mond wirft nur Sonnenlicht zurück.
7|10|Warum sieht ein Strohhalm im Wasserglas geknickt aus?|Das Licht wird an der Wasseroberfläche gebrochen.|Der Halm ist nass.|Wasser biegt Plastik.|Das Glas ist schief.|
9|10|Mit welcher Linse gleicht man Kurzsichtigkeit aus?|mit einer Zerstreuungslinse|mit einer Sammellinse|mit einem Hohlspiegel|mit einem Prisma|`))]])});

NA("heb","Le","Hebel und Maschinen","Leviers et machines simples",[7,10],{s:"ph",
 th:()=>"Hebelgesetz: $F_1\\cdot l_1=F_2\\cdot l_2$. Goldene Regel der Mechanik: Was du an Kraft sparst, musst du an Weg zugeben.",
 gen:mix([[4,(R,c)=>{ const l1=R.pick([10,20,25,40,50]), k=R.pick([2,3,4,5]), F=R.int(2,12)*10; return num(`An einem Hebel hängen ${F*k} N im Abstand ${l1} cm vom Drehpunkt. Welche Kraft brauchst du auf der anderen Seite in ${l1*k} cm Abstand?`,F,{unit:"N",ex:[`$F_2=\\frac{F_1\\cdot l_1}{l_2}=\\frac{${F*k}\\cdot${l1}}{${l1*k}}=${F}\\,N$`]}); }],
  [2,(R,c)=>{ const a=R.int(20,40), d=R.pick([1,1.5,2]), k=R.pick([1.5,2]); return num(`Wippe: Ein Kind mit ${K(a*k)} kg sitzt ${K(d)} m vom Drehpunkt. In welchem Abstand muss ein Kind mit ${a} kg sitzen, damit die Wippe waagerecht steht?`,rnd(d*k,3),{unit:"m",ex:[`$${N(a*k)}\\cdot${N(d)}=${a}\\cdot x\\Rightarrow x=${N(d*k)}\\,m$`]}); }],
  [2,(R,c)=>{ const n=R.pick([2,4,6]), F=R.int(3,20)*20*n/2; return num(`Ein Flaschenzug hat ${n} tragende Seile und hebt eine Last von ${F} N. Mit welcher Kraft musst du mindestens ziehen (ohne Reibung)?`,F/n,{unit:"N",ex:[`Jedes Seil trägt gleich viel: $\\frac{${F}}{${n}}=${N(F/n)}\\,N$`]}); }],
  [3,fromBank(bank(`7|10|Welches Werkzeug ist ein zweiseitiger Hebel?|die Zange|der Hammerstiel beim Schlagen|der Schraubendreher|die Feile|
7|10|Was bringt eine schiefe Ebene, zum Beispiel eine Rampe?|weniger Kraft, dafür mehr Weg|weniger Kraft und weniger Weg|mehr Kraft, weniger Weg|gar nichts|
7|10|Wo greift man eine Tür am besten an, um sie leicht zu öffnen?|weit weg vom Scharnier|nah am Scharnier|genau in der Mitte|ganz unten|
7|10|Ein großes Zahnrad treibt ein kleines an. Wie dreht sich das kleine?|schneller und in die andere Richtung|langsamer|gleich schnell|in dieselbe Richtung|`))]])});

NA("mag","Ma","Magnete und Induktion","Magnétisme et induction",[8,13],{s:"ph",
 th:c=>"Gleiche Pole stoßen sich ab, verschiedene ziehen sich an. Strom erzeugt ein Magnetfeld."+(c.y>=10?" Umgekehrt erzeugt ein sich änderndes Magnetfeld Spannung. Transformator: $\\frac{U_1}{U_2}=\\frac{N_1}{N_2}$.":""),
 gen:mix([[4,(R,c)=>{ const k=R.pick([2,4,5,10,20]), n=R.int(2,12)*50, u=R.pick([6,12,24,230]); return R.chance(.5)?num(`Transformator: ${n*k} Windungen primär, ${n} sekundär. Es liegen ${u*k} V an. Welche Spannung kommt heraus?`,u,{unit:"V",ex:[`$U_2=U_1\\cdot\\frac{N_2}{N_1}=${u*k}\\cdot\\frac{${n}}{${n*k}}=${u}\\,V$`]}):num(`Ein Transformator macht aus ${u*k} V genau ${u} V. Primär hat er ${n*k} Windungen. Wie viele sekundär?`,n,{ex:[`$N_2=N_1\\cdot\\frac{U_2}{U_1}=${n*k}\\cdot\\frac{${u}}{${u*k}}=${n}$`]}); },10],
  [5,fromBank(bank(`8|13|Was passiert, wenn man einen Stabmagneten durchsägt?|Es entstehen zwei neue Magnete mit je zwei Polen.|Ein Teil ist nur Nordpol, einer nur Südpol.|Beide sind nicht mehr magnetisch.|Er wird doppelt so stark.|
8|13|Welcher Stoff wird von einem Magneten angezogen?|Nickel|Kupfer|Aluminium|Silber|Eisen, Nickel und Kobalt werden stark angezogen.
8|13|Wodurch wird ein Elektromagnet stärker?|mehr Strom oder mehr Windungen|weniger Windungen|ein Kern aus Holz|dünnere Isolierung|
8|13|Warum zeigt eine Kompassnadel nach Norden?|Die Erde hat selbst ein Magnetfeld.|Im Norden ist es kälter.|Der Nordstern zieht sie an.|Der Wind dreht sie.|
8|13|Was macht ein Elektromotor?|Er wandelt elektrische Energie in Bewegung um.|Er speichert Strom.|Er erzeugt Magnete.|Er misst Spannung.|
10|13|Wie erzeugt ein Fahrraddynamo Spannung?|Ein Magnet dreht sich an einer Spule vorbei.|Eine Batterie lädt sich auf.|Reibung erzeugt Funken.|Licht trifft auf Silizium.|
10|13|Warum überträgt man Strom mit Hochspannung?|Der Strom ist kleiner, also geht weniger Wärme verloren.|Er fließt schneller.|Das ist ungefährlicher.|Die Leitungen werden leichter.|Verlust in der Leitung: P = R · I².
10|13|Warum funktioniert ein Transformator nicht mit Gleichstrom?|Das Magnetfeld ändert sich nicht.|Der Strom ist zu stark.|Gleichstrom fließt rückwärts.|Eisen leitet keinen Gleichstrom.|
11|13|Was besagt die Lenzsche Regel?|Der induzierte Strom wirkt seiner Ursache entgegen.|Strom fließt immer nach Norden.|Spannung ist gleich Strom.|Magnete verlieren Kraft.|`))]])});

NA("ast","As","Astronomie","Astronomie",[7,13],{s:"ph",
 th:()=>"Planeten von innen nach außen: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun. Ein Lichtjahr ist eine Strecke: So weit kommt das Licht in einem Jahr, etwa 9,5 Billionen km.",
 gen:mix([[3,(R,c)=>{ const Q=["Merkur","Venus","Erde","Mars","Jupiter","Saturn","Uranus","Neptun"], i=R.int(0,6); return R.chance(.5)?mc(R,`Welcher Planet kommt von der Sonne aus direkt nach ${Q[i]}?`,Q[i+1],R.sample(Q.filter((_,k)=>k!==i&&k!==i+1),3),{ex:[Q.join(", ")]}):num(`Der wievielte Planet von der Sonne aus ist ${Q[i]}?`,i+1,{ex:[Q.join(", ")]}); }],
  [6,fromBank(bank(`7|13|Was ist die Sonne?|ein Stern|ein Planet|ein Komet|ein Mond|
7|13|Warum hat der Mond Phasen?|Wir sehen verschieden viel von seiner beleuchteten Seite.|Die Erde wirft jeden Monat ihren Schatten auf ihn.|Er dreht sich weg.|Wolken verdecken ihn.|
7|13|Welcher Planet ist der größte im Sonnensystem?|Jupiter|Saturn|Neptun|Erde|
7|13|Was misst man in Lichtjahren?|Entfernungen|Zeit|Helligkeit|Geschwindigkeit|
7|13|Wie lange braucht die Erde für einen Umlauf um die Sonne?|etwa 365 Tage und 6 Stunden|genau 360 Tage|24 Stunden|28 Tage|Darum gibt es alle vier Jahre einen Schalttag.
7|13|Wie heißt unsere Galaxie?|Milchstraße|Andromeda|Orion|Großer Wagen|
9|13|Woher nimmt die Sonne ihre Energie?|aus der Fusion von Wasserstoff zu Helium|aus der Verbrennung von Gas|aus Uranspaltung|aus Reibung|
9|13|Was ist ein Schwarzes Loch?|ein Objekt, dem nicht einmal Licht entkommt|ein ausgebrannter Planet|ein Riss im Weltall|ein dunkler Mond|
10|13|Woran erkennt man, dass sich das Universum ausdehnt?|Das Licht ferner Galaxien ist rotverschoben.|Die Sterne werden heller.|Der Mond entfernt sich.|Die Tage werden kürzer.|
10|13|Was hinterließ der Urknall als messbares Echo?|die kosmische Hintergrundstrahlung|die Polarlichter|die Sonnenflecken|die Kometen|
10|13|Was besagt das erste Keplersche Gesetz?|Planeten laufen auf Ellipsen, die Sonne steht in einem Brennpunkt.|Planeten laufen auf Kreisen.|Alle Planeten sind gleich schnell.|Die Sonne läuft um die Erde.|`))]])});

NA("imp","Ip","Impuls und Kreisbewegung","Quantité de mouvement",[11,13],{s:"ph",
 th:()=>"Impuls: $p=m\\cdot v$. In einem abgeschlossenen System bleibt er erhalten. Zentripetalkraft: $F=\\frac{m\\cdot v^2}{r}$.",
 gen(R,c){ const t=R.int(0,3), m=R.int(2,12), v=R.int(2,15); if(t===0) return num(`Ein Körper mit ${m} kg bewegt sich mit ${v} m/s. Wie groß ist sein Impuls?`,m*v,{unit:"kg·m/s",ex:[`$p=${m}\\cdot${v}=${m*v}$`]});
  if(t===1){ const k=R.pick([1,2,3]), V=v*(1+k); return num(`Ein Wagen mit ${m} kg fährt mit ${V} m/s auf einen stehenden Wagen mit ${m*k} kg. Beide kuppeln. Wie schnell fahren sie weiter?`,v,{unit:"m/s",ex:["Der Impuls bleibt erhalten.",`$${m}\\cdot${V}=(${m}+${m*k})\\cdot v\\Rightarrow v=${v}\\,\\frac ms$`]}); }
  if(t===2){ const r=R.pick([2,4,5,10]), w=R.pick([2,4,6,10]); return num(`Ein Körper mit ${m} kg läuft mit ${w} m/s auf einem Kreis mit ${r} m Radius. Wie groß ist die Zentripetalkraft?`,m*w*w/r,{unit:"N",ex:[`$F=\\frac{${m}\\cdot${w}^2}{${r}}=${N(m*w*w/r)}\\,N$`]}); }
  const F=R.int(2,20)*10, d=R.pick([.1,.2,.5,2]); return num(`Eine Kraft von ${F} N wirkt ${K(d)} s lang. Wie groß ist die Impulsänderung?`,rnd(F*d,3),{unit:"N·s",ex:[`$\\Delta p=F\\cdot\\Delta t=${F}\\cdot${N(d)}=${N(F*d)}$`]}); }});

NA("fel","El","Elektrisches Feld und Kondensator","Champ électrique",[12,13],{s:"ph",
 th:()=>"Kraft im Feld: $F=q\\cdot E$. Plattenkondensator: $E=\\frac Ud$ und $C=\\frac QU$. Gespeicherte Energie: $W=\\frac12CU^2$.",
 gen(R,c){ const t=R.int(0,3); if(t===0){ const U=R.int(2,20)*100, d=R.pick([1,2,4,5,10]); return num(`Zwischen zwei Platten im Abstand ${d} cm liegen ${U} V. Wie groß ist die Feldstärke in V/m?`,U/d*100,{unit:"V/m",ex:[`$E=\\frac Ud=\\frac{${U}}{${N(d/100)}}=${N(U/d*100)}\\,\\frac Vm$`]}); }
  if(t===1){ const C=R.pick([2,4,5,10,20]), U=R.pick([10,20,50,100]); return num(`Ein Kondensator mit ${C} µF wird auf ${U} V geladen. Wie groß ist die Ladung in µC?`,C*U,{unit:"µC",ex:[`$Q=C\\cdot U=${C}\\cdot${U}=${C*U}\\,\\mu C$`]}); }
  if(t===2){ const q=R.int(2,9), E=R.int(2,9)*100; return num(`Eine Ladung von ${q} mC liegt in einem Feld mit ${E} N/C. Wie groß ist die Kraft?`,rnd(q*E/1000,3),{unit:"N",ex:[`$F=q\\cdot E=${q}\\cdot10^{-3}\\cdot${E}=${N(q*E/1000)}\\,N$`]}); }
  const C=R.pick([2,4,10,20]), U=R.pick([10,20,100]); return num(`Wie viel Energie speichert ein Kondensator mit ${C} µF bei ${U} V? Antwort in mJ.`,rnd(C*U*U/2000,4),{unit:"mJ",ex:[`$W=\\frac12\\cdot${C}\\cdot10^{-6}\\cdot${U}^2=${N(C*U*U/2000)}\\cdot10^{-3}\\,J$`]}); }});

/* ---------- Chemie ---------- */
NA("sil","Si","Sicherheit im Labor","Sécurité au laboratoire",[7,10],{s:"ch",
 th:()=>"Schutzbrille auf, Haare zusammen, nichts essen oder trinken. Gefahrensymbole stehen in einer roten Raute. Im Zweifel fragst du, bevor du etwas anfasst.",
 gen:fromBank(bank(`7|10|Welches Zeichen warnt vor entzündbaren Stoffen?|eine Flamme|ein Totenkopf|eine Gasflasche|ein toter Fisch und ein Baum|
7|10|Was bedeutet der Totenkopf in der roten Raute?|Akut giftig, schon kleine Mengen sind gefährlich.|Nur für alte Leute gefährlich.|Leicht entzündbar.|Der Stoff ist abgelaufen.|
7|10|Was bedeutet das Zeichen mit Baum und Fisch?|schädlich für Gewässer und Umwelt|für Tiere geeignet|biologisch abbaubar|nur draußen benutzen|
7|10|Was bedeutet das Zeichen, auf dem Tropfen eine Hand und ein Metall angreifen?|ätzend|klebrig|entzündbar|explosiv|
7|10|Wie prüft man den Geruch eines Stoffs richtig?|mit der Hand vorsichtig zufächeln|die Nase direkt an die Öffnung halten|tief einatmen|gar nicht, man probiert|
7|10|Wie verdünnt man eine Säure?|Säure langsam ins Wasser geben|Wasser schnell in die Säure geben|beides gleichzeitig|erst erhitzen|Umgekehrt kann die Mischung heftig spritzen.
7|10|Säure spritzt ins Auge. Was tust du zuerst?|sofort lange mit Wasser spülen und Hilfe rufen|reiben|das Auge verbinden|abwarten|
7|10|Wohin zeigt die Öffnung des Reagenzglases beim Erhitzen?|von allen Personen weg|zu dir, damit du alles siehst|zum Nachbarn|nach unten|
7|10|Womit löscht man brennendes Öl oder Fett?|mit einem Deckel oder einer Löschdecke|mit Wasser|mit Luft|mit Mehl|Wasser verdampft schlagartig und reißt brennendes Fett mit.`))});

NA("bnd","Bi","Chemische Bindung","Liaison chimique",[9,12],{s:"ch",
 th:()=>"Metall und Nichtmetall bilden Ionenbindungen. Nichtmetalle teilen sich Elektronenpaare, das ist die Atombindung. In Metallen bewegen sich Elektronen frei zwischen den Atomrümpfen.",
 gen:mix([[4,(R,c)=>{ const B={"Ionenbindung":["Natriumchlorid (NaCl)","Magnesiumoxid (MgO)","Calciumchlorid (CaCl₂)","Kaliumbromid (KBr)","Lithiumfluorid (LiF)"],"Atombindung":["Wasser (H₂O)","Methan (CH₄)","Chlorgas (Cl₂)","Kohlenstoffdioxid (CO₂)","Ammoniak (NH₃)","Sauerstoff (O₂)"],"Metallbindung":["Eisen","Kupfer","Aluminium","Messing","Silber"]}, k=R.pick(Object.keys(B)); return mc(R,`Welche Bindung hält ${R.pick(B[k])} zusammen?`,k,Object.keys(B).filter(x=>x!==k),{ex:[{Ionenbindung:"Metall und Nichtmetall: Elektronen gehen über, es entstehen Ionen.",Atombindung:"Nur Nichtmetalle: Sie teilen sich Elektronenpaare.",Metallbindung:"Nur Metalle: Die Außenelektronen sind frei beweglich."}[k]]}); }],
  [5,fromBank(bank(`9|12|Warum leitet geschmolzenes Kochsalz Strom, festes aber nicht?|In der Schmelze können sich die Ionen bewegen.|Festes Salz enthält keine Ionen.|In der Schmelze entstehen Metalle.|Hitze ist Strom.|
9|12|Was besagt die Oktettregel?|Atome streben acht Außenelektronen an.|Jedes Molekül hat acht Atome.|Es gibt acht Elemente.|Jedes Atom hat acht Protonen.|Wasserstoff und Helium streben zwei an.
9|12|Warum leiten Metalle Strom?|Sie haben frei bewegliche Elektronen.|Sie sind schwer.|Sie glänzen.|Sie haben keine Elektronen.|
9|12|Wie viele Elektronenpaare teilen sich die Atome im Stickstoffmolekül N₂?|drei|eins|zwei|vier|
10|12|Warum ist Wasser ein Dipol?|Sauerstoff zieht die Elektronen stärker an, und das Molekül ist gewinkelt.|Es ist flüssig.|Es besteht aus Ionen.|Wasserstoff ist schwerer.|
10|12|Was erklärt den hohen Siedepunkt von Wasser?|Wasserstoffbrücken zwischen den Molekülen|die große Masse|Ionenbindungen|freie Elektronen|
10|12|Welches Molekül ist unpolar?|CO₂|H₂O|NH₃|HCl|Die beiden polaren Bindungen heben sich im geraden Molekül auf.`))]])});

const KAT=[["Na","Natrium",1],["K","Kalium",1],["Li","Lithium",1],["Mg","Magnesium",2],["Ca","Calcium",2],["Ba","Barium",2],["Al","Aluminium",3]], ANI=[["Cl","chlorid",1],["Br","bromid",1],["F","fluorid",1],["O","oxid",2],["S","sulfid",2]];
const TIEF=n=>n>1?`_{${n}}`:"";
NA("ion","Fo","Formeln und Namen","Formules et noms",[9,11],{s:"ch",
 th:()=>"In einem Salz gleichen sich die Ladungen aus: $Ca^{2+}$ braucht zwei $Cl^-$, also $CaCl_2$. Der Name nennt erst das Metall, dann das Nichtmetall mit der Endung -id.",
 gen(R,c){ const k=R.pick(KAT), a=R.pick(ANI), l=kgV(k[2],a[2]), x=l/k[2], y=l/a[2], f=(p,q)=>`$\\text{${k[0]}}${TIEF(p)}\\text{${a[0]}}${TIEF(q)}$`, name=k[1]+a[1], t=R.int(0,2);
  if(t===0) return mc(R,`Welche Formel hat ${name}?`,f(x,y),[[1,1],[2,1],[1,2],[2,3],[3,2],[1,3]].filter(([p,q])=>p!==x||q!==y).slice(0).sort(()=>R()-.5).slice(0,3).map(([p,q])=>f(p,q)),{ex:[`Ladungen: ${k[0]} ${k[2]}+, ${a[0]} ${a[2]}−. ${x} · ${k[2]} = ${y} · ${a[2]}`]});
  if(t===1) return mc(R,`Wie heißt ${f(x,y)}?`,name,[k[1]+R.pick(ANI.filter(z=>z!==a))[1],R.pick(KAT.filter(z=>z!==k))[1]+a[1],R.pick(KAT.filter(z=>z!==k))[1]+R.pick(ANI.filter(z=>z!==a))[1]],{ex:["Erst das Metall, dann das Nichtmetall mit der Endung -id."]});
  return num(`Welche Ladung trägt das Metall-Ion in ${name}? Gib nur die Zahl an.`,k[2],{ex:[`${k[1]} gibt ${k[2]} ${k[2]===1?"Elektron":"Elektronen"} ab und wird ${k[2]}-fach positiv.`]}); }});

const OXI=[["\\text{H}_2\\text{S}\\text{O}_4","Schwefel",6],["\\text{S}\\text{O}_2","Schwefel",4],["\\text{H}_2\\text{S}","Schwefel",-2],["\\text{KMnO}_4","Mangan",7],["\\text{MnO}_2","Mangan",4],["\\text{Fe}_2\\text{O}_3","Eisen",3],["\\text{FeO}","Eisen",2],["\\text{CO}_2","Kohlenstoff",4],["\\text{CO}","Kohlenstoff",2],["\\text{CH}_4","Kohlenstoff",-4],["\\text{NH}_3","Stickstoff",-3],["\\text{HNO}_3","Stickstoff",5],["\\text{NO}_2","Stickstoff",4],["\\text{K}_2\\text{Cr}_2\\text{O}_7","Chrom",6],["\\text{HCl}","Chlor",-1],["\\text{Cl}_2","Chlor",0],["\\text{CuO}","Kupfer",2]];
NA("oxi","Ox","Redox und Elektrochemie","Oxydoréduction",[10,13],{s:"ch",
 th:()=>"Oxidation: Elektronen abgeben. Reduktion: Elektronen aufnehmen. Sauerstoff hat meist die Oxidationszahl −2, Wasserstoff +1, Elemente 0. Die Summe ergibt die Ladung des Teilchens.",
 gen:mix([[5,(R,c)=>{ const o=R.pick(OXI); return num(`Welche Oxidationszahl hat ${o[1]} in $${o[0]}$?`,o[2],{ex:["Sauerstoff zählt −2, Wasserstoff +1, Kalium +1, Chlorid −1. Die Summe im neutralen Molekül ist 0.",`${o[1]}: ${o[2]>0?"+":""}${K(o[2])}`]}); }],
  [5,fromBank(bank(`10|13|Was passiert bei einer Oxidation?|Ein Stoff gibt Elektronen ab.|Ein Stoff nimmt Elektronen auf.|Ein Stoff nimmt Protonen auf.|Ein Stoff schmilzt.|
10|13|Ein Eisennagel liegt in Kupfersulfatlösung. Was beobachtet man?|Auf dem Nagel setzt sich Kupfer ab.|Der Nagel wird zu Gold.|Nichts.|Die Lösung kocht.|Eisen ist unedler und gibt Elektronen an die Kupfer-Ionen ab.
10|13|Welches Metall ist am edelsten?|Gold|Eisen|Zink|Magnesium|
10|13|Wie schützt Zink einen verzinkten Eisennagel?|Zink ist unedler und wird zuerst oxidiert.|Zink ist härter.|Zink leitet keinen Strom.|Zink ist edler.|
10|13|An welcher Elektrode findet immer die Oxidation statt?|an der Anode|an der Kathode|an beiden|an keiner|
10|13|Was braucht Eisen zum Rosten?|Wasser und Sauerstoff|nur Licht|nur Stickstoff|Kälte|
11|13|Was entsteht bei der Elektrolyse von Wasser?|Wasserstoff und Sauerstoff|Chlor und Natrium|Kohlenstoffdioxid|Ozon und Stickstoff|
11|13|Wie berechnet man die Spannung einer galvanischen Zelle?|Potenzial der Kathode minus Potenzial der Anode|Summe der Massen|Potenzial der Anode mal zwei|Strom durch Zeit|`))]])});

NA("kin","Kn","Reaktion: Energie, Tempo, Gleichgewicht","Cinétique et équilibre",[9,13],{s:"ch",
 th:()=>"Exotherme Reaktionen geben Energie ab, endotherme nehmen sie auf. Ein Katalysator senkt die Aktivierungsenergie und wird nicht verbraucht. Le Chatelier: Ein Gleichgewicht weicht dem Zwang aus.",
 gen:mix([[5,fromBank(bank(`9|13|Was ist eine exotherme Reaktion?|Sie gibt Energie ab.|Sie nimmt Energie auf.|Sie läuft nur im Dunkeln.|Sie braucht keinen Stoff.|
9|13|Was macht ein Katalysator?|Er beschleunigt die Reaktion und bleibt am Ende übrig.|Er macht die Reaktion heißer.|Er wird verbraucht.|Er stoppt die Reaktion.|
9|13|Warum löst sich Zuckerpulver schneller als ein Zuckerstück?|Es hat mehr Oberfläche.|Es ist süßer.|Es ist leichter.|Es enthält Wasser.|
9|13|Wie wirkt eine höhere Temperatur auf die meisten Reaktionen?|Sie laufen schneller.|Sie laufen langsamer.|Sie kehren sich um.|Sie hören auf.|
9|13|Wozu braucht man beim Streichholz die Reibung?|Sie liefert die Aktivierungsenergie.|Sie kühlt ab.|Sie erzeugt Sauerstoff.|Sie entfernt Farbe.|
11|13|Was gilt im chemischen Gleichgewicht?|Hin- und Rückreaktion laufen gleich schnell.|Alle Reaktionen stehen still.|Es gibt nur noch Produkte.|Alle Konzentrationen sind gleich.|
11|13|Eine Reaktion ist exotherm. Was passiert mit dem Gleichgewicht bei höherer Temperatur?|Es verschiebt sich zu den Ausgangsstoffen.|Es verschiebt sich zu den Produkten.|Es bleibt gleich.|Die Reaktion explodiert.|
11|13|N₂ + 3 H₂ ⇌ 2 NH₃: Was bewirkt hoher Druck?|mehr Ammoniak|weniger Ammoniak|keine Änderung|festen Stickstoff|Rechts sind weniger Gasteilchen, das Gleichgewicht weicht dorthin aus.`))],
  [2,(R,c)=>{ const v=R.pick([2,4,5]), t=R.int(2,12)*5; return num(`Bei einer Reaktion entstehen in ${t} s genau ${v*t} mL Gas. Wie groß ist die mittlere Reaktionsgeschwindigkeit?`,v,{unit:"mL/s",ex:[`$\\frac{${v*t}}{${t}}=${v}$`]}); }]])});

/* ---------- Biologie ---------- */
NA("pfl","Pf","Pflanzen und Fotosynthese","Plantes et photosynthèse",[7,10],{s:"bi",
 th:()=>"Fotosynthese: Aus Kohlenstoffdioxid und Wasser macht die Pflanze mit Licht Traubenzucker und Sauerstoff. Das geschieht in den Chloroplasten der grünen Blätter.",
 gen:fromBank(bank(`7|10|Welches Gas nimmt eine Pflanze bei der Fotosynthese auf?|Kohlenstoffdioxid|Sauerstoff|Stickstoff|Wasserstoff|
7|10|Was entsteht bei der Fotosynthese?|Traubenzucker und Sauerstoff|Kohlenstoffdioxid und Wasser|Eiweiß und Fett|Stickstoff und Salz|
7|10|Welcher Farbstoff macht Blätter grün?|Chlorophyll|Karotin|Hämoglobin|Melanin|
7|10|Welche Aufgabe haben die Wurzeln?|Wasser und Mineralstoffe aufnehmen und Halt geben|Licht einfangen|Samen bilden|Pollen verteilen|
7|10|Wie heißt die Übertragung von Pollen auf die Narbe?|Bestäubung|Befruchtung|Keimung|Verdunstung|
7|10|Was entwickelt sich nach der Befruchtung aus dem Fruchtknoten?|die Frucht|die Wurzel|das Blatt|der Stängel|
7|10|Wie werden die Samen des Löwenzahns verbreitet?|durch den Wind|durch Ameisen|durch Wasser|gar nicht|
7|10|Was braucht ein Samen zum Keimen fast immer?|Wasser, Luft und Wärme|Licht und Dünger|Salz|Dunkelheit und Frost|
8|10|Wodurch gelangt Kohlenstoffdioxid ins Blatt?|durch die Spaltöffnungen|durch die Wurzel|durch die Blüte|durch die Rinde|
8|10|Was machen Pflanzen nachts?|Sie atmen und verbrauchen Sauerstoff.|Sie machen Fotosynthese.|Sie tun gar nichts.|Sie geben Licht ab.|`))});

NA("tie","Zo","Tiere ordnen und verstehen","Classification des animaux",[7,9],{s:"bi",
 th:()=>"Wirbeltiere haben eine Wirbelsäule: Fische, Amphibien, Reptilien, Vögel, Säugetiere. Alle anderen Tiere sind Wirbellose, zum Beispiel Insekten mit sechs Beinen.",
 gen:mix([[4,(R,c)=>{ const B={"Säugetier":["Fledermaus","Delfin","Igel","Wal","Biber"],"Vogel":["Pinguin","Strauß","Uhu","Eisvogel"],"Reptil":["Blindschleiche","Schildkröte","Krokodil","Ringelnatter"],"Amphibie":["Feuersalamander","Erdkröte","Laubfrosch","Teichmolch"],"Fisch":["Seepferdchen","Hai","Aal","Forelle"]}, k=R.pick(Object.keys(B)); return mc(R,`Zu welcher Klasse der Wirbeltiere gehört das Tier: ${R.pick(B[k])}?`,k,R.sample(Object.keys(B).filter(x=>x!==k),3),{ex:[{Säugetier:"Säugetiere säugen ihre Jungen mit Milch.",Vogel:"Vögel haben Federn und legen Eier mit harter Schale.",Reptil:"Reptilien haben eine trockene Haut mit Hornschuppen.",Amphibie:"Amphibien leben als Larve im Wasser und haben feuchte Haut.",Fisch:"Fische atmen mit Kiemen und haben Flossen."}[k]]}); }],
  [5,fromBank(bank(`7|9|Wie viele Beine hat ein Insekt?|sechs|acht|vier|zehn|
7|9|Welches Tier ist kein Insekt?|die Spinne|die Biene|der Marienkäfer|die Ameise|Spinnen haben acht Beine.
7|9|Welche Tiere sind gleichwarm?|Vögel und Säugetiere|Fische und Amphibien|Reptilien|Insekten|
7|9|Wie atmen Fische?|mit Kiemen|mit Lungen|durch die Schuppen|gar nicht|
7|9|Wie heißt die Verwandlung von der Raupe zum Schmetterling?|Metamorphose|Mauser|Winterstarre|Paarung|
7|9|Was macht ein Igel im Winter?|Er hält Winterschlaf.|Er zieht in den Süden.|Er friert ein.|Er sammelt jeden Tag Schnecken.|
7|9|Woran erkennt man das Gebiss eines Raubtiers?|an langen Eckzähnen und scharfen Reißzähnen|an flachen Mahlzähnen|an fehlenden Zähnen|an runden Schneidezähnen|`))]])});

NA("imm","Im","Immunsystem und Krankheitserreger","Système immunitaire",[9,13],{s:"bi",
 th:()=>"Bakterien sind Lebewesen mit eigenem Stoffwechsel. Viren brauchen eine Wirtszelle. Weiße Blutzellen erkennen Eindringlinge an Antigenen und bilden passende Antikörper.",
 gen:fromBank(bank(`9|13|Was unterscheidet Viren von Bakterien?|Viren können sich nur in fremden Zellen vermehren.|Viren sind größer.|Viren haben einen Zellkern.|Bakterien sind immer schädlich.|
9|13|Wogegen wirken Antibiotika?|gegen Bakterien|gegen Viren|gegen Pollen|gegen alle Krankheiten|
9|13|Welche Zellen stellen Antikörper her?|Plasmazellen, die aus B-Zellen entstehen|rote Blutzellen|Nervenzellen|Blutplättchen|
9|13|Wie passt ein Antikörper zu seinem Antigen?|wie ein Schlüssel zum Schloss|er passt auf jedes Antigen|gar nicht|nur bei Fieber|
9|13|Was bewirken Gedächtniszellen?|Der Körper reagiert beim zweiten Kontakt schneller.|Man vergisst die Krankheit.|Sie transportieren Sauerstoff.|Sie stillen Blutungen.|
9|13|Was bildet die erste Barriere gegen Erreger?|Haut und Schleimhäute|die Leber|die Gedächtniszellen|das Knochenmark|
10|13|Was machen Fresszellen (Makrophagen)?|Sie nehmen Erreger auf und verdauen sie.|Sie bilden Hormone.|Sie leiten Reize.|Sie speichern Fett.|
10|13|Was ist eine Allergie?|eine übertriebene Abwehr gegen harmlose Stoffe|eine bakterielle Infektion|ein Vitaminmangel|eine Erbkrankheit der Knochen|
11|13|Warum entstehen resistente Bakterien?|Durch Mutation und Auslese überleben die unempfindlichen.|Sie lernen aus Erfahrung.|Antibiotika machen sie größer.|Sie trinken weniger.|`))});

NA("ner","Nv","Nerven und Hormone","Système nerveux et hormones",[10,13],{s:"bi",
 th:()=>"Nervenzellen leiten elektrische Signale. An der Synapse übertragen Botenstoffe das Signal chemisch. Hormone wandern langsamer, über das Blut.",
 gen:fromBank(bank(`10|13|Wie heißt die Verbindungsstelle zwischen zwei Nervenzellen?|Synapse|Axon|Dendrit|Zellkern|
10|13|Wie überquert das Signal den synaptischen Spalt?|durch chemische Botenstoffe (Neurotransmitter)|als elektrischer Funke|durch das Blut|durch Licht|
10|13|Welcher Teil der Nervenzelle leitet das Signal weiter?|das Axon|der Dendrit|der Zellkern|das Mitochondrium|
10|13|Was ist ein Reflex?|eine schnelle Reaktion ohne bewusste Entscheidung|eine geübte Bewegung|ein Traum|eine Hormonstörung|Die Umschaltung geschieht oft schon im Rückenmark.
10|13|Welches Hormon senkt den Blutzuckerspiegel?|Insulin|Glukagon|Adrenalin|Thyroxin|
10|13|Welches Organ stellt Insulin her?|die Bauchspeicheldrüse|die Leber|die Niere|die Schilddrüse|
10|13|Was bewirkt Adrenalin?|Der Körper wird auf Kampf oder Flucht vorbereitet.|Man schläft ein.|Die Verdauung wird schneller.|Die Haut wird dunkler.|
11|13|Was geschieht beim Aktionspotenzial zuerst?|Natrium-Ionen strömen in die Zelle.|Kalium-Ionen strömen in die Zelle.|Calcium verlässt den Zellkern.|Die Zelle teilt sich.|
11|13|Warum leiten Fasern mit Myelinscheide schneller?|Das Signal springt von Schnürring zu Schnürring.|Sie sind kürzer.|Sie enthalten Metall.|Sie sind wärmer.|
11|13|Welcher Teil des Nervensystems beruhigt den Körper?|der Parasympathikus|der Sympathikus|das Kleinhirn|der Sehnerv|`))});
