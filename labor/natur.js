/* Labor: Physik, Chemie, Biologie. Rechenaufgaben werden berechnet, Wissensfragen sind selbst geschrieben. */
const NA=(id,sy,de,fr,y,o)=>topic({id,sy,de,fr,f:"na",y,...o});
const K=x=>String(rnd(x,6)).replace(".",",").replace("-","−");

NA("dic","Rh","Dichte und Auftrieb","Masse volumique",[7,10],{
 th:()=>"$\\rho=\\frac{m}{V}$. Wasser hat $1\\,\\frac{g}{cm^3}$. Was eine kleinere Dichte als die Flüssigkeit hat, schwimmt.",
 gen(R,c){ const [n,r]=R.pick([["Eisen",7.9],["Aluminium",2.7],["Kupfer",8.9],["Gold",19.3],["Blei",11.3],["Eis",.9],["Glas",2.5]]), V=R.int(2,40), t=R.int(0,3);
  if(t===0) return num(`Ein Körper aus ${n} hat das Volumen ${V} cm³ und die Dichte ${K(r)} g/cm³. Wie groß ist seine Masse?`,rnd(r*V,2),{unit:"g",ex:[`$m=\\rho\\cdot V=${N(r)}\\cdot${V}=${N(r*V)}\\,g$`]});
  if(t===1) return num(`${K(rnd(r*V,2))} g eines Stoffs füllen ${V} cm³. Wie groß ist die Dichte?`,r,{unit:"g/cm³",tol:.011,ex:[`$\\rho=\\frac{${N(r*V)}}{${V}}=${N(r)}\\,\\frac{g}{cm^3}$`]});
  if(t===2) return mc(R,`Schwimmt ${n} (Dichte ${K(r)} g/cm³) in Quecksilber (13,5 g/cm³)?`,r<13.5?"Ja, die Dichte ist kleiner.":"Nein, es geht unter.",["Ja, die Dichte ist kleiner.","Nein, es geht unter.","Das hängt nur von der Größe ab."],{ex:[`$${N(r)} ${r<13.5?"<":">"} 13{,}5$`]});
  const l=R.int(1,9)*100; return num(`Ein Körper verdrängt ${l} cm³ Wasser. Wie groß ist die Auftriebskraft? Rechne mit $g=10\\,\\frac{N}{kg}$.`,l/100,{unit:"N",ex:[`Verdrängtes Wasser: ${l} g = ${K(l/1000)} kg`,`$F=m\\cdot g=${N(l/1000)}\\cdot10=${N(l/100)}\\,N$`]}); }});

NA("ges","Vs","Bewegung","Mouvement",[8,11],{
 th:()=>"$v=\\frac{s}{t}$ und $1\\,\\frac{m}{s}=3{,}6\\,\\frac{km}{h}$. Gleichmäßig beschleunigt: $v=a\\cdot t$ und $s=\\frac12at^2$.",
 gen(R,c){ const t=R.int(0,c.y>=10?4:2);
  if(t===0){ const v=R.int(4,30)*5, h=R.pick([.5,1.5,2,2.5,3]); return num(`Ein Zug fährt ${K(h)} h lang mit ${v} km/h. Wie weit kommt er?`,v*h,{unit:"km",ex:[`$s=v\\cdot t=${v}\\cdot${N(h)}=${N(v*h)}\\,km$`]}); }
  if(t===1){ const v=R.int(2,25); return R.chance(.5)?num(`Rechne ${v} m/s in km/h um.`,rnd(v*3.6,2),{unit:"km/h",ex:[`$${v}\\cdot3{,}6=${N(v*3.6)}$`]}):num(`Rechne ${K(v*3.6)} km/h in m/s um.`,v,{unit:"m/s",ex:[`$${N(v*3.6)}:3{,}6=${v}$`]}); }
  if(t===2){ const s=R.int(2,12)*100, v=R.int(2,8), T0=s/v; if(!Number.isInteger(T0)) return null; return num(`Eine Läuferin braucht für ${s} m genau ${T0} s. Wie schnell läuft sie?`,v,{unit:"m/s",ex:[`$v=\\frac{${s}}{${T0}}=${v}\\,\\frac{m}{s}$`]}); }
  if(t===3){ const a=R.pick([1,2,3,4,5]), z=R.int(2,9); return num(`Ein Auto beschleunigt aus dem Stand mit $${a}\\,\\frac{m}{s^2}$. Welchen Weg legt es in ${z} s zurück?`,a*z*z/2,{unit:"m",ex:[`$s=\\frac12\\cdot${a}\\cdot${z}^2=${N(a*z*z/2)}\\,m$`]}); }
  const z=R.int(1,6); return num(`Ein Stein fällt ${z} s lang frei. Wie tief ist er gefallen? Rechne mit $g=10\\,\\frac{m}{s^2}$.`,5*z*z,{unit:"m",ex:[`$s=\\frac12\\cdot10\\cdot${z}^2=${5*z*z}\\,m$`]}); }});

NA("ohm","Om","Stromkreis","Circuit électrique",[8,12],{
 th:()=>"Ohmsches Gesetz: $U=R\\cdot I$. Leistung: $P=U\\cdot I$. In Reihe: $R=R_1+R_2$. Parallel: $\\frac1R=\\frac1{R_1}+\\frac1{R_2}$.",
 gen(R,c){ const I=R.pick([.1,.2,.5,1,1.5,2,3]), W=R.pick([4,6,10,12,20,24,50,100]), t=R.int(0,c.y>=9?5:2);
  if(t===0) return num(`Durch einen Widerstand von ${W} Ω fließen ${K(I)} A. Welche Spannung liegt an?`,W*I,{unit:"V",ex:[`$U=R\\cdot I=${W}\\cdot${N(I)}=${N(W*I)}\\,V$`]});
  if(t===1) return num(`An einem Widerstand liegen ${K(W*I)} V, es fließen ${K(I)} A. Wie groß ist der Widerstand?`,W,{unit:"Ω",tol:.01,ex:[`$R=\\frac UI=\\frac{${N(W*I)}}{${N(I)}}=${W}\\,\\Omega$`]});
  if(t===2) return mc(R,...R.pick([["In einer Reihenschaltung brennt eine von zwei Lampen durch. Was passiert mit der anderen?","Sie geht auch aus.",["Sie leuchtet weiter.","Sie leuchtet heller.","Sie blinkt."]],["In einer Parallelschaltung brennt eine von zwei Lampen durch. Was passiert mit der anderen?","Sie leuchtet weiter.",["Sie geht auch aus.","Sie brennt ebenfalls durch.","Sie leuchtet halb so hell."]],["Wie schließt man ein Amperemeter an?","in Reihe",["parallel","zwischen Plus und Erde","gar nicht, es misst berührungslos"]],["Wie schließt man ein Voltmeter an?","parallel",["in Reihe","nur an den Minuspol","vor die Sicherung"]],["Welcher Stoff leitet Strom gut?","Kupfer",["Glas","Gummi","Porzellan"]]]),{ex:["In der Reihenschaltung gibt es nur einen Weg für den Strom, in der Parallelschaltung mehrere."]});
  if(t===3){ const a=R.int(2,30)*10, b=R.int(2,30)*10; return num(`Zwei Widerstände mit ${a} Ω und ${b} Ω liegen in Reihe. Wie groß ist der Gesamtwiderstand?`,a+b,{unit:"Ω",ex:[`$${a}+${b}=${a+b}\\,\\Omega$`]}); }
  if(t===4){ const [a,b]=R.pick([[10,10],[20,20],[3,6],[6,12],[20,30],[60,30],[12,4],[40,60],[100,100],[15,10]]); return num(`Zwei Widerstände mit ${a} Ω und ${b} Ω liegen parallel. Wie groß ist der Gesamtwiderstand?`,a*b/(a+b),{unit:"Ω",ex:[`$\\frac{${a}\\cdot${b}}{${a}+${b}}=${N(a*b/(a+b))}\\,\\Omega$`]}); }
  const Pw=R.pick([60,100,500,1000,2000]), h=R.pick([.5,2,3,5,10]); return num(`Ein Gerät mit ${Pw} W läuft ${K(h)} h. Wie viel Energie verbraucht es in kWh?`,Pw*h/1000,{unit:"kWh",ex:[`$E=P\\cdot t=${N(Pw/1000)}\\,kW\\cdot${N(h)}\\,h=${N(Pw*h/1000)}\\,kWh$`]}); }});

NA("kra","Fn","Kraft, Arbeit, Energie","Force et énergie",[9,13],{
 th:()=>"$F=m\\cdot a$, $W=F\\cdot s$, $P=\\frac Wt$, $E_{pot}=mgh$, $E_{kin}=\\frac12mv^2$. Hier gilt $g=10\\,\\frac{N}{kg}$.",
 gen(R,c){ const m=R.int(1,20), h=R.int(1,15), v=R.int(1,12), t=R.int(0,c.y>=10?5:2);
  if(t===0) return num(`Welche Gewichtskraft wirkt auf ${m} kg? ($g=10\\,\\frac{N}{kg}$)`,10*m,{unit:"N",ex:[`$F=m\\cdot g=${10*m}\\,N$`]});
  if(t===1){ const F0=R.int(2,30)*10; return num(`Du ziehst einen Schlitten mit ${F0} N über ${h} m. Welche Arbeit verrichtest du?`,F0*h,{unit:"J",ex:[`$W=F\\cdot s=${F0}\\cdot${h}=${F0*h}\\,J$`]}); }
  if(t===2) return mc(R,...R.pick([["Welche Energieform hat ein gespannter Bogen?","Spannenergie",["Bewegungsenergie","chemische Energie","Lichtenergie"]],["Was sagt der Energieerhaltungssatz?","Energie wird umgewandelt, geht aber nie verloren.",["Energie entsteht aus nichts.","Energie verschwindet beim Bremsen.","Nur Maschinen haben Energie."]],["Zu jeder Kraft gibt es eine gleich große Gegenkraft. Welches Gesetz ist das?","3. Newtonsches Gesetz",["1. Newtonsches Gesetz","2. Newtonsches Gesetz","Ohmsches Gesetz"]],["In welcher Einheit misst man Kraft?","Newton",["Joule","Watt","Pascal"]],["Wohin geht beim Bremsen eines Fahrrads die Bewegungsenergie?","Sie wird zu Wärme.",["Sie verschwindet.","Sie wird zu Masse.","Sie bleibt im Reifen gespeichert."]]]),{});
  if(t===3) return num(`Ein Körper mit ${m} kg wird mit $${v}\\,\\frac{m}{s^2}$ beschleunigt. Wie groß ist die Kraft?`,m*v,{unit:"N",ex:[`$F=m\\cdot a=${m*v}\\,N$`]});
  if(t===4) return num(`Wie groß ist die Bewegungsenergie von ${m} kg bei ${v} m/s?`,m*v*v/2,{unit:"J",ex:[`$\\frac12\\cdot${m}\\cdot${v}^2=${N(m*v*v/2)}\\,J$`]});
  const H=R.pick([5,20,45,80]); return num(`Eine Kugel fällt ohne Reibung aus ${H} m Höhe. Wie schnell ist sie unten? ($g=10\\,\\frac{m}{s^2}$)`,Math.sqrt(20*H),{unit:"m/s",ex:["$mgh=\\frac12mv^2\\Rightarrow v=\\sqrt{2gh}$",`$\\sqrt{2\\cdot10\\cdot${H}}=${Math.sqrt(20*H)}\\,\\frac ms$`]}); }});

NA("wel","Lw","Wellen und Licht","Ondes et lumière",[11,13],{
 th:()=>"$c=\\lambda\\cdot f$. Licht: $c=3\\cdot10^8\\,\\frac ms$, Schall in Luft etwa $340\\,\\frac ms$. Brechung: $n_1\\sin\\alpha=n_2\\sin\\beta$.",
 gen(R,c){ const t=R.int(0,4);
  if(t===0){ const f=R.pick([85,170,340,680,1700]); return num(`Ein Ton hat ${f} Hz. Wie lang ist die Schallwelle in Luft? ($c=340\\,\\frac ms$)`,340/f,{unit:"m",ex:[`$\\lambda=\\frac cf=\\frac{340}{${f}}=${N(340/f)}\\,m$`]}); }
  if(t===1){ const l=R.pick([2,3,4,5,6]), f=R.int(2,20); return num(`Eine Wasserwelle ist ${l} m lang und schwingt ${f}-mal in 10 Sekunden. Wie schnell läuft sie?`,l*f/10,{unit:"m/s",ex:[`$f=${N(f/10)}\\,Hz,\\quad c=${l}\\cdot${N(f/10)}=${N(l*f/10)}\\,\\frac ms$`]}); }
  if(t===2){ const s=R.int(2,9); return num(`Zwischen Blitz und Donner vergehen ${s} s. Wie weit ist das Gewitter entfernt? ($c=340\\,\\frac ms$)`,340*s,{unit:"m",ex:[`$340\\cdot${s}=${340*s}\\,m$`]}); }
  return mc(R,...R.pick([["Welches Licht hat die kürzeste Wellenlänge?","violett",["rot","gelb","grün"]],["Was passiert, wenn Wellenberg auf Wellental gleicher Größe trifft?","Sie löschen sich aus.",["Sie verdoppeln sich.","Sie werden zu Teilchen.","Nichts, sie prallen ab."]],["Wie heißt die Ablenkung von Wellen an einem Spalt?","Beugung",["Brechung","Reflexion","Polarisation"]],["Warum hört man eine vorbeifahrende Sirene erst höher, dann tiefer?","Dopplereffekt",["Echo","Resonanz","Interferenz"]],["Welche Strahlung hat mehr Energie pro Photon als sichtbares Licht?","Röntgenstrahlung",["Infrarot","Mikrowellen","Radiowellen"]],["Licht geht von Luft in Glas. Wie wird es gebrochen?","zum Lot hin",["vom Lot weg","gar nicht","immer um 90°"]]]),{}); }});

NA("kern","Ra","Atomkern und Strahlung","Physique nucléaire",[12,13],{
 th:()=>"Nach jeder Halbwertszeit ist noch die Hälfte da: $N(t)=N_0\\cdot\\left(\\frac12\\right)^{t/T}$. α-Zerfall: Massenzahl −4, Kernladung −2. β⁻-Zerfall: Kernladung +1.",
 gen(R,c){ const t=R.int(0,3), T0=R.pick([3,5,8,12,30]), n=R.int(2,5), N0=R.pick([800,1600,320,640,3200]);
  if(t===0) return num(`Ein Stoff hat die Halbwertszeit ${T0} Jahre. Von ${N0} mg: Wie viel ist nach ${T0*n} Jahren noch da?`,N0/2**n,{unit:"mg",ex:[`${n} Halbwertszeiten`,`$${N0}\\cdot\\left(\\frac12\\right)^{${n}}=${N(N0/2**n)}$`]});
  if(t===1){ const [z,a,s,z2,s2]=R.pick([[92,238,"U",90,"Th"],[88,226,"Ra",86,"Rn"],[84,210,"Po",82,"Pb"],[86,222,"Rn",84,"Po"]]); return mc(R,`Was entsteht beim α-Zerfall von $^{${a}}_{${z}}\\text{${s}}$?`,`$^{${a-4}}_{${z2}}\\text{${s2}}$`,[`$^{${a}}_{${z+1}}\\text{X}$`,`$^{${a-2}}_{${z-4}}\\text{X}$`,`$^{${a-4}}_{${z}}\\text{${s}}$`],{ex:[`Massenzahl $${a}-4$, Kernladung $${z}-2$`]}); }
  if(t===2){ const [z,a,s,s2]=R.pick([[6,14,"C","N"],[55,137,"Cs","Ba"],[53,131,"I","Xe"],[27,60,"Co","Ni"],[38,90,"Sr","Y"]]); return mc(R,`Was entsteht beim β⁻-Zerfall von $^{${a}}_{${z}}\\text{${s}}$?`,`$^{${a}}_{${z+1}}\\text{${s2}}$`,[`$^{${a-4}}_{${z-2}}\\text{X}$`,`$^{${a}}_{${z-1}}\\text{X}$`,`$^{${a+1}}_{${z}}\\text{${s}}$`],{ex:["Ein Neutron wird zum Proton: Kernladung +1, Massenzahl gleich."]}); }
  return mc(R,...R.pick([["Welche Strahlung wird schon von einem Blatt Papier gestoppt?","Alphastrahlung",["Betastrahlung","Gammastrahlung","Röntgenstrahlung"]],["Woraus besteht Alphastrahlung?","aus Heliumkernen",["aus Elektronen","aus Licht","aus Neutronen"]],["Wie bestimmt man das Alter alter Knochen?","mit Kohlenstoff-14",["mit Uran-238 aus dem Boden","mit Sauerstoff-16","mit Röntgenbildern"]],["Was passiert bei der Kernfusion in der Sonne?","Wasserstoff wird zu Helium.",["Helium wird zu Uran.","Uran wird gespalten.","Kohlenstoff verbrennt."]]]),{}); }});

NA("sto","Ge","Stoffe und Trennverfahren","Mélanges et séparation",[7,9],{
 th:()=>"Reinstoffe haben feste Eigenschaften, Gemische bestehen aus mehreren Stoffen. Getrennt wird über Unterschiede: Größe, Dichte, Siedetemperatur, Löslichkeit.",
 gen:fromBank(bank(`7|9|Wie trennt man Sand und Wasser am einfachsten?|Filtrieren|Destillieren|Verdampfen|Magnet|Die Sandkörner passen nicht durch die Poren des Filters.
7|9|Wie gewinnt man Salz aus Salzwasser?|Wasser verdampfen lassen|Filtrieren|Absetzen lassen|Mit dem Magneten|Gelöstes Salz geht durch jeden Filter.
7|9|Welches Verfahren nutzt verschiedene Siedetemperaturen?|Destillation|Filtration|Chromatografie|Sieben|
7|9|Welches Verfahren trennt Farbstoffe in einem Filzstift?|Chromatografie|Destillation|Sieben|Filtration|Die Farbstoffe wandern verschieden weit mit dem Wasser.
7|9|Was ist ein Reinstoff?|destilliertes Wasser|Luft|Milch|Granit|
7|9|Was ist ein homogenes Gemisch?|Zuckerwasser|Müsli|Öl und Wasser|Granit|Man erkennt die Bestandteile auch mit dem Mikroskop nicht.
7|9|Wie heißt der direkte Übergang von fest zu gasförmig?|Sublimieren|Kondensieren|Schmelzen|Erstarren|Zum Beispiel bei Trockeneis.
7|9|Wie heißt der Übergang von gasförmig zu flüssig?|Kondensieren|Verdampfen|Schmelzen|Sublimieren|
7|9|Bei welcher Temperatur siedet Wasser auf Meereshöhe?|100 °C|0 °C|50 °C|200 °C|
7|9|Warum siedet Wasser auf hohen Bergen schon unter 100 °C?|Der Luftdruck ist kleiner.|Die Luft ist kälter.|Das Wasser ist reiner.|Die Sonne ist näher.|
7|9|Welches Gas ist in der Luft am häufigsten?|Stickstoff|Sauerstoff|Kohlenstoffdioxid|Argon|Etwa 78 % Stickstoff, 21 % Sauerstoff.
7|9|Womit weist man Sauerstoff nach?|Ein glimmender Span flammt auf.|Kalkwasser wird trüb.|Es knallt.|Es riecht nach Zitrone.|Die Glimmspanprobe.
7|9|Womit weist man Kohlenstoffdioxid nach?|Kalkwasser wird trüb.|Ein Span flammt auf.|Es knallt.|Eisen rostet sofort.|
8|9|Eis schmilzt. Was passiert mit den Teilchen?|Sie werden beweglicher.|Sie werden größer.|Sie verschwinden.|Sie werden zu anderen Teilchen.|Beim Schmelzen bleibt der Stoff derselbe.
8|9|Was ist eine chemische Reaktion?|Papier verbrennt.|Zucker löst sich auf.|Wasser gefriert.|Glas zerbricht.|Es entstehen neue Stoffe.`))});

const ELEM="H Wasserstoff 1 1,He Helium 2 4,Li Lithium 3 7,Be Beryllium 4 9,B Bor 5 11,C Kohlenstoff 6 12,N Stickstoff 7 14,O Sauerstoff 8 16,F Fluor 9 19,Ne Neon 10 20,Na Natrium 11 23,Mg Magnesium 12 24,Al Aluminium 13 27,Si Silicium 14 28,P Phosphor 15 31,S Schwefel 16 32,Cl Chlor 17 35.5,Ar Argon 18 40,K Kalium 19 39,Ca Calcium 20 40,Fe Eisen 26 56,Cu Kupfer 29 63.5,Zn Zink 30 65,Br Brom 35 80,Ag Silber 47 108,Sn Zinn 50 119,I Iod 53 127,Au Gold 79 197,Hg Quecksilber 80 201,Pb Blei 82 207".split(",").map(x=>{ const p=x.split(" "); return {s:p[0],n:p[1],z:+p[2],m:+p[3]}; });
const EL=Object.fromEntries(ELEM.map(e=>[e.s,e]));
NA("ato","At","Atombau und Periodensystem","Atome et tableau périodique",[8,11],{
 th:()=>"Ordnungszahl = Protonen = Elektronen im neutralen Atom. Neutronen = Massenzahl − Ordnungszahl. Die Hauptgruppe zeigt die Außenelektronen, die Periode die Schalen.",
 gen(R,c){ const L=ELEM.filter(e=>e.z<=20&&e.z>2), e=R.pick(L), t=R.int(0,5), sh=z=>{ const o=[]; for(const k of [2,8,8,2]){ if(z<=0) break; o.push(Math.min(k,z)); z-=k; } return o; };
  if(t===0){ const x=R.pick(ELEM), k=R.chance(.5); return mc(R,k?`Welches Element hat das Symbol ${x.s}?`:`Welches Symbol hat ${x.n}?`,k?x.n:x.s,R.sample(ELEM.filter(y=>y!==x),3).map(y=>k?y.n:y.s),{ex:[`${x.s} steht für ${x.n}, Ordnungszahl ${x.z}.`]}); }
  if(t===1){ if(!Number.isInteger(e.m)) return null; return num(`Wie viele Neutronen hat $^{${e.m}}_{${e.z}}\\text{${e.s}}$?`,e.m-e.z,{ex:[`$${e.m}-${e.z}=${e.m-e.z}$`]}); }
  if(t===2) return num(`Wie viele Außenelektronen hat ${e.n} (Ordnungszahl ${e.z})?`,sh(e.z).at(-1),{ex:[`Schalen: ${sh(e.z).join(" / ")}`]});
  if(t===3) return num(`In welcher Periode steht ${e.n} (Ordnungszahl ${e.z})?`,sh(e.z).length,{ex:[`Schalen: ${sh(e.z).join(" / ")}, also ${sh(e.z).length} Schalen.`]});
  if(t===4){ const x=R.pick([["Na","Na⁺"],["Mg","Mg²⁺"],["Al","Al³⁺"],["Cl","Cl⁻"],["O","O²⁻"],["K","K⁺"],["Ca","Ca²⁺"],["F","F⁻"],["S","S²⁻"],["Li","Li⁺"]]); const s=x[0]; return mc(R,`Welches Ion bildet ${EL[s].n}?`,x[1],[s+"⁺",s+"²⁺",s+"⁻",s+"²⁻",s+"³⁺"].filter(y=>y!==x[1]),{ex:[`${EL[s].n} hat ${sh(EL[s].z).at(-1)} Außenelektronen und erreicht so die Edelgasschale.`]}); }
  return mc(R,...R.pick([["Wo sitzt fast die ganze Masse eines Atoms?","im Kern",["in der Hülle","in den Elektronen","gleichmäßig verteilt"]],["Welche Ladung hat ein Proton?","positiv",["negativ","keine","mal so, mal so"]],["Was ist bei Isotopen eines Elements verschieden?","die Zahl der Neutronen",["die Zahl der Protonen","die Zahl der Elektronen","das Symbol"]],["Wie heißt die 8. Hauptgruppe?","Edelgase",["Halogene","Alkalimetalle","Erdalkalimetalle"]],["Wie heißt die 1. Hauptgruppe (ohne Wasserstoff)?","Alkalimetalle",["Edelgase","Halogene","Erdalkalimetalle"]],["Wie heißt die 7. Hauptgruppe?","Halogene",["Edelgase","Alkalimetalle","Erdalkalimetalle"]],["Welche Bindung liegt in Kochsalz (NaCl) vor?","Ionenbindung",["Elektronenpaarbindung","Metallbindung","keine"]],["Welche Bindung hält ein Wassermolekül zusammen?","Elektronenpaarbindung",["Ionenbindung","Metallbindung","Schwerkraft"]]]),{}); }});

const REAK=[["H₂ + O₂ → H₂O",[2,1,2]],["N₂ + H₂ → NH₃",[1,3,2]],["CH₄ + O₂ → CO₂ + H₂O",[1,2,1,2]],["Mg + O₂ → MgO",[2,1,2]],["Fe + O₂ → Fe₂O₃",[4,3,2]],["Al + O₂ → Al₂O₃",[4,3,2]],["Na + Cl₂ → NaCl",[2,1,2]],["Al + Cl₂ → AlCl₃",[2,3,2]],["C₃H₈ + O₂ → CO₂ + H₂O",[1,5,3,4]],["C₂H₆ + O₂ → CO₂ + H₂O",[2,7,4,6]],["Zn + HCl → ZnCl₂ + H₂",[1,2,1,1]],["Na + H₂O → NaOH + H₂",[2,2,2,1]],["CaCO₃ + HCl → CaCl₂ + H₂O + CO₂",[1,2,1,1,1]],["Fe₂O₃ + CO → Fe + CO₂",[1,3,2,3]],["C₆H₁₂O₆ + O₂ → CO₂ + H₂O",[1,6,6,6]],["KClO₃ → KCl + O₂",[2,2,3]],["H₂O₂ → H₂O + O₂",[2,2,1]],["P₄ + O₂ → P₄O₁₀",[1,5,1]],["NH₃ + O₂ → NO + H₂O",[4,5,4,6]],["S + O₂ → SO₂",[1,1,1]]];
NA("rea","Rx","Reaktionsgleichungen","Équations chimiques",[9,12],{
 th:()=>"Links und rechts müssen gleich viele Atome jeder Sorte stehen. Verändert werden nur die Zahlen vor den Formeln, nie die kleinen Zahlen darin.",
 gen(R,c){ const [e,k]=R.pick(REAK), parts=e.split(/ (?:\+|→) /), sh=(ks)=>{ let i=0; return e.split(" ").map(x=>x==="+"||x==="→"?x:(ks[i++]===1?"":ks[i-1]+" ")+x).join(" "); }, i=R.int(0,parts.length-1);
  if(R.chance(.55)) return num(`Gleiche aus: ${e}. Welche Zahl steht vor ${parts[i]}? (kleinste ganze Zahlen)`,k[i],{ex:[sh(k)]});
  const w=[]; for(let j=0;j<12&&w.length<3;j++){ const x=k.slice(), q=R.int(0,x.length-1); x[q]=Math.max(1,x[q]+R.pick([-1,1,2])); const s=sh(x); if(s!==sh(k)&&!w.includes(s)&&!x.every((v,a)=>v/k[a]===x[0]/k[0])) w.push(s); } return mc(R,"Welche Gleichung ist richtig ausgeglichen?",sh(k),w,{ex:["Zähle die Atome jeder Sorte auf beiden Seiten."],wide:true}); }});

const MOLE=[["H₂O","Wasser",18],["CO₂","Kohlenstoffdioxid",44],["NaCl","Kochsalz",58.5],["O₂","Sauerstoff",32],["CH₄","Methan",16],["NH₃","Ammoniak",17],["CaCO₃","Kalk",100],["C₆H₁₂O₆","Traubenzucker",180],["H₂SO₄","Schwefelsäure",98],["HCl","Chlorwasserstoff",36.5],["NaOH","Natriumhydroxid",40],["C₂H₅OH","Ethanol",46],["Fe₂O₃","Eisenoxid",160],["MgO","Magnesiumoxid",40],["CuO","Kupferoxid",79.5]];
NA("mol","Mo","Stoffmenge und Konzentration","Quantité de matière",[10,13],{
 th:()=>"$n=\\frac mM$ (in mol), $c=\\frac nV$ (in mol/l). Die molare Masse $M$ ist die Summe der Atommassen in g/mol: H 1, C 12, N 14, O 16, Na 23, Mg 24, S 32, Cl 35,5, Ca 40, Fe 56, Cu 63,5.",
 gen(R,c){ const [f,n,Mm]=R.pick(MOLE), k=R.pick([.5,.25,2,3,1.5,.1,4]), t=R.int(0,3);
  if(t===0) return num(`Wie groß ist die molare Masse von ${f} (${n})?`,Mm,{unit:"g/mol",tol:.06,ex:[`Atommassen addieren: ${K(Mm)} g/mol`]});
  if(t===1) return num(`Wie viel wiegen ${K(k)} mol ${n} (${f}, M = ${K(Mm)} g/mol)?`,Mm*k,{unit:"g",tol:.02,ex:[`$m=n\\cdot M=${N(k)}\\cdot${N(Mm)}=${N(Mm*k)}\\,g$`]});
  if(t===2) return num(`Wie viel mol sind ${K(Mm*k)} g ${n} (${f}, M = ${K(Mm)} g/mol)?`,k,{unit:"mol",tol:.006,ex:[`$n=\\frac{${N(Mm*k)}}{${N(Mm)}}=${N(k)}$`]});
  const V=R.pick([.25,.5,2,4]); return num(`${K(k)} mol Kochsalz werden zu ${K(V)} l Lösung aufgefüllt. Wie groß ist die Konzentration?`,k/V,{unit:"mol/l",tol:.006,ex:[`$c=\\frac nV=\\frac{${N(k)}}{${N(V)}}=${N(k/V)}$`]}); }});

NA("sae","Ph","Säuren und Basen","Acides et bases",[9,13],{
 th:()=>"$pH<7$ sauer, $pH=7$ neutral, $pH>7$ basisch. $pH=-\\log c(H_3O^+)$: Eine Stufe bedeutet zehnmal so viele Ionen. Säure + Base ergibt Salz + Wasser.",
 gen(R,c){ const t=R.int(0,c.y>=11?4:2);
  if(t===3){ const n=R.int(1,6); return num(`Eine starke Säure hat $c(H_3O^+)=10^{-${n}}$ mol/l. Welchen pH-Wert hat sie?`,n,{ex:[`$pH=-\\log10^{-${n}}=${n}$`]}); }
  if(t===4){ const a=R.int(1,4), b=a+R.int(1,3); return num(`Lösung A hat pH ${a}, Lösung B hat pH ${b}. Wievielmal so viele $H_3O^+$-Ionen enthält A pro Liter?`,10**(b-a),{ex:[`$10^{${b}-${a}}=${N(10**(b-a))}$`]}); }
  if(t===0){ const [s,p]=R.pick([["Zitronensaft",2],["Essig",3],["Kaffee",5],["reines Wasser",7],["Seifenlauge",10],["Magensäure",1],["Abflussreiniger",14],["Meerwasser",8]]); const r=p<7?"sauer":p===7?"neutral":"basisch"; return mc(R,`${s[0].toUpperCase()+s.slice(1)} hat etwa pH ${p}. Wie ist das?`,r,["sauer","neutral","basisch"],{ex:["Unter 7 sauer, bei 7 neutral, darüber basisch."]}); }
  return mc(R,...R.pick([["Was entsteht, wenn Salzsäure mit Natronlauge reagiert?","Kochsalz und Wasser",["Chlorgas","Zucker und Wasser","Natrium und Säure"]],["Welche Farbe hat Universalindikator in starker Säure?","rot",["blau","grün","violett"]],["Welches Teilchen macht eine Lösung sauer?","H₃O⁺",["OH⁻","Na⁺","Cl⁻"]],["Welches Teilchen macht eine Lösung basisch?","OH⁻",["H₃O⁺","Cl⁻","SO₄²⁻"]],["Wie verdünnt man konzentrierte Säure sicher?","Säure langsam ins Wasser geben",["Wasser schnell in die Säure geben","beides gleichzeitig erhitzen","die Säure einfrieren"]],["Wie heißt HCl in Wasser?","Salzsäure",["Schwefelsäure","Kohlensäure","Salpetersäure"]],["Wie heißt H₂SO₄?","Schwefelsäure",["Salzsäure","Salpetersäure","Phosphorsäure"]],["Was ist ein Protonendonator?","eine Säure",["eine Base","ein Salz","ein Indikator"]]]),{}); }});

NA("org","Ch","Organische Chemie","Chimie organique",[11,13],{
 th:()=>"Alkane: $C_nH_{2n+2}$, Alkene: $C_nH_{2n}$, Alkine: $C_nH_{2n-2}$. Endungen: -an, -en, -in, Alkohol -ol, Aldehyd -al, Keton -on, Säure -säure.",
 gen(R,c){ const S1=["Meth","Eth","Prop","But","Pent","Hex","Hept","Oct","Non","Dec"], n=R.int(1,10), sub=x=>String(x).split("").map(d=>"₀₁₂₃₄₅₆₇₈₉"[d]).join(""), f=(a,b)=>`C${a>1?sub(a):""}H${sub(b)}`, t=R.int(0,3);
  if(t===0) return mc(R,`Welche Summenformel hat ${S1[n-1]}an?`,f(n,2*n+2),[f(n,2*n),f(n+1,2*n+4),f(n,2*n+1),f(n,2*n+3)],{ex:[`$C_nH_{2n+2}$ mit $n=${n}$`]});
  if(t===1){ const m=R.int(2,8); return mc(R,`Welche Summenformel hat ${S1[m-1]}en (eine Doppelbindung)?`,f(m,2*m),[f(m,2*m+2),f(m,2*m-2),f(m+1,2*m+2)],{ex:[`$C_nH_{2n}$ mit $n=${m}$`]}); }
  if(t===2) return mc(R,`Wie heißt das unverzweigte Alkan mit ${n} C-Atom${n>1?"en":""}?`,S1[n-1]+"an",R.sample(S1.filter((_,i)=>i!==n-1),3).map(x=>x+"an"),{});
  return mc(R,...R.pick([["Zu welcher Stoffklasse gehört Ethanol?","Alkohole",["Alkane","Carbonsäuren","Ester"]],["Welche funktionelle Gruppe haben Carbonsäuren?","–COOH",["–OH","–CHO","–NH₂"]],["Welche funktionelle Gruppe haben Alkohole?","–OH",["–COOH","–CHO","–NH₂"]],["Was entsteht aus Alkohol und Carbonsäure?","Ester und Wasser",["Salz und Wasser","Alkan und Sauerstoff","nur Wasser"]],["Welcher Stoff steckt in Essig?","Ethansäure",["Methanal","Propanol","Benzol"]],["Wie weist man eine Doppelbindung nach?","Bromwasser entfärbt sich.",["Kalkwasser wird trüb.","Ein Span glimmt auf.","Universalindikator wird blau."]],["Was sind Isomere?","gleiche Summenformel, andere Struktur",["gleiche Struktur, andere Masse","verschiedene Elemente","Ionen mit gleicher Ladung"]]]),{}); }});

NA("zel","Ce","Zelle","Cellule",[7,11],{
 th:()=>"Alle Lebewesen bestehen aus Zellen. Pflanzenzellen haben zusätzlich Zellwand, Vakuole und Chloroplasten.",
 gen:fromBank(bank(`7|11|Welcher Zellteil enthält das Erbgut?|Zellkern|Vakuole|Zellwand|Zellmembran|
7|11|Was hat nur die Pflanzenzelle?|Chloroplasten|Zellkern|Zellmembran|Mitochondrien|In ihnen läuft die Fotosynthese ab.
7|11|Wo wird in der Zelle Energie bereitgestellt?|in den Mitochondrien|im Zellkern|in der Zellwand|in der Vakuole|Dort läuft die Zellatmung ab.
7|11|Was regelt, was in die Zelle hinein- und hinausgeht?|die Zellmembran|der Zellkern|das Chlorophyll|die Vakuole|
7|11|Welches Lebewesen besteht aus nur einer Zelle?|Pantoffeltierchen|Regenwurm|Moos|Ameise|
7|11|Womit macht man Zellen sichtbar?|Mikroskop|Lupe mit 2-facher Vergrößerung|Fernrohr|Prisma|
7|11|Was brauchen Pflanzen für die Fotosynthese?|Licht, Wasser und Kohlenstoffdioxid|Sauerstoff und Zucker|nur Erde|Wärme und Salz|
7|11|Was entsteht bei der Fotosynthese?|Traubenzucker und Sauerstoff|Kohlenstoffdioxid und Wasser|Eiweiß|Stickstoff|
8|11|Okular 10-fach, Objektiv 40-fach: Wie stark vergrößert das Mikroskop?|400-fach|50-fach|30-fach|4000-fach|Die Vergrößerungen werden malgenommen.
9|11|Welche Zellen haben keinen Zellkern?|Bakterien|Pflanzenzellen|Pilzzellen|Muskelzellen|Sie heißen Prokaryoten.
9|11|Wie heißt die Diffusion von Wasser durch eine Membran?|Osmose|Fotosynthese|Mitose|Gärung|
9|11|Eine rote Blutzelle liegt in reinem Wasser. Was passiert?|Sie nimmt Wasser auf und platzt.|Sie schrumpft.|Nichts.|Sie teilt sich.|Das Wasser strömt dorthin, wo mehr gelöst ist.
9|11|Wie heißt die normale Zellteilung mit gleichem Erbgut?|Mitose|Meiose|Osmose|Mutation|
9|11|Bei welcher Teilung entstehen Ei- und Samenzellen?|Meiose|Mitose|Knospung|Osmose|Der Chromosomensatz wird halbiert.
9|11|Wie viele Chromosomen hat eine menschliche Körperzelle?|46|23|92|44|23 Paare.`))});

NA("mens","Hu","Körper des Menschen","Corps humain",[7,13],{
 th:()=>"Organe arbeiten in Systemen zusammen: Atmung bringt Sauerstoff, der Kreislauf verteilt ihn, die Verdauung liefert Nährstoffe, Nerven und Hormone steuern.",
 gen:fromBank(bank(`7|10|Wo gelangt der Sauerstoff ins Blut?|in den Lungenbläschen|im Herzen|im Magen|in der Luftröhre|
7|10|Welche Blutgefäße führen vom Herzen weg?|Arterien|Venen|Kapillaren|Lymphbahnen|
7|10|Wie viele Kammern und Vorhöfe hat das menschliche Herz zusammen?|4|2|3|6|
7|10|Welche Blutzellen transportieren Sauerstoff?|rote Blutzellen|weiße Blutzellen|Blutplättchen|Nervenzellen|
7|10|Welche Blutbestandteile schließen Wunden?|Blutplättchen|rote Blutzellen|weiße Blutzellen|Blutplasma allein|
7|10|Wo werden die meisten Nährstoffe aufgenommen?|im Dünndarm|im Magen|im Dickdarm|in der Speiseröhre|
7|10|Welches Organ bildet die Galle?|die Leber|die Niere|die Milz|der Magen|Sie hilft beim Verdauen von Fett.
7|10|Welche Organe filtern das Blut und bilden Urin?|die Nieren|die Lungen|die Leber|die Milz|
7|10|Womit beginnt die Verdauung von Stärke?|mit Speichel im Mund|mit Magensäure|mit Galle|mit Bakterien im Dickdarm|
8|10|Welcher Nährstoff liefert pro Gramm am meisten Energie?|Fett|Eiweiß|Zucker|Ballaststoffe|
8|10|Wie heißt der Gegenspieler des Bizeps?|Trizeps|Wadenmuskel|Zwerchfell|Brustmuskel|Muskeln können nur ziehen, darum arbeiten sie paarweise.
9|13|Welches Hormon senkt den Blutzucker?|Insulin|Glukagon|Adrenalin|Thyroxin|
9|13|Welches Hormon macht den Körper bei Gefahr schnell bereit?|Adrenalin|Insulin|Melatonin|Östrogen|
9|13|Welche Zellen bilden Antikörper?|B-Zellen (Plasmazellen)|rote Blutzellen|Blutplättchen|Nervenzellen|
9|13|Was macht eine Schutzimpfung?|Sie trainiert das Immunsystem.|Sie tötet Viren sofort.|Sie ersetzt das Blut.|Sie wirkt wie ein Antibiotikum.|Es bilden sich Gedächtniszellen.
9|13|Wogegen helfen Antibiotika?|gegen Bakterien|gegen Viren|gegen Pollen|gegen alle Erreger|
10|13|Wie wird ein Signal von einer Nervenzelle zur nächsten übertragen?|mit Botenstoffen an der Synapse|durch Licht|durch Blut|durch Knochen|
10|13|Welcher Teil des Gehirns steuert vor allem das Gleichgewicht und feine Bewegungen?|Kleinhirn|Großhirnrinde|Hirnstamm|Hypophyse|
11|13|Welche Ionen strömen beim Aktionspotenzial zuerst in die Nervenzelle?|Natrium-Ionen|Kalium-Ionen|Chlorid-Ionen|Calcium-Ionen|Danach strömen Kalium-Ionen hinaus.
11|13|Was zeigt das Ruhepotenzial einer Nervenzelle ungefähr?|−70 mV|0 mV|+30 mV|−7 V|
11|13|Wie heißt die Hülle, die Nervenfasern schnell macht?|Myelinscheide|Zellwand|Synapse|Dendrit|Die Erregung springt von Schnürring zu Schnürring.`))});

NA("oek","Ek","Ökologie","Écologie",[7,13],{
 th:()=>"Produzenten (Pflanzen) → Konsumenten (Tiere) → Destruenten (Pilze, Bakterien). Von Stufe zu Stufe bleiben nur etwa 10 % der Energie.",
 gen:mix([[7,fromBank(bank(`7|10|Wer steht am Anfang jeder Nahrungskette?|Pflanzen|Pflanzenfresser|Raubtiere|Pilze|
7|10|Welche Lebewesen zersetzen tote Stoffe?|Pilze und Bakterien|Rehe|Greifvögel|Blattläuse|
7|10|Wie heißt eine Partnerschaft, die beiden nützt?|Symbiose|Parasitismus|Konkurrenz|Räuber-Beute-Beziehung|Zum Beispiel Biene und Blüte.
7|10|Eine Zecke saugt Blut. Welche Beziehung ist das?|Parasitismus|Symbiose|Konkurrenz|Mimikry|
7|10|Was ist ein abiotischer Faktor?|Temperatur|Fressfeinde|Krankheitserreger|Konkurrenten|Abiotisch heißt: nicht belebt.
8|11|Welches Gas verstärkt den Treibhauseffekt?|Kohlenstoffdioxid|Stickstoff|Sauerstoff|Argon|
8|11|Welches Gas aus Kuhmägen und Reisfeldern wirkt als Treibhausgas?|Methan|Helium|Ozon|Wasserstoff|
8|13|Was passiert, wenn zu viel Dünger in einen See gelangt?|Algen vermehren sich stark, später fehlt Sauerstoff.|Der See wird klarer.|Fische werden größer.|Der See friert zu.|Das heißt Eutrophierung.
9|13|Was bedeutet Biodiversität?|die Vielfalt des Lebens|die Zahl der Bäume|Bio-Landwirtschaft|die Größe eines Waldes|
9|13|Wie nennt man eine eingeschleppte Art, die heimische verdrängt?|invasive Art|Schlüsselart|Pionierart|Zeigerart|
10|13|In einer Räuber-Beute-Beziehung wächst die Zahl der Beutetiere. Was folgt meist?|Danach nimmt die Zahl der Räuber zu.|Die Räuber sterben sofort aus.|Nichts.|Die Räuber werden Pflanzenfresser.|Die Kurven schwanken zeitlich versetzt.
10|13|Was beschreibt die ökologische Nische?|alle Ansprüche einer Art an ihre Umwelt|den Wohnort eines Tieres|ein Loch im Baum|die Größe der Population|
10|13|Welche Bakterien machen Luftstickstoff für Pflanzen nutzbar?|Knöllchenbakterien|Milchsäurebakterien|Darmbakterien|Salmonellen|`))],[2,(R,c)=>{ const e=R.pick([10000,20000,50000,100000]), n=R.int(1,3); return num(`Pflanzen speichern ${K(e)} kJ. Pro Stufe bleiben etwa 10 %. Wie viel kommt nach ${n} ${n>1?"Stufen":"Stufe"} an?`,e/10**n,{unit:"kJ",ex:[`$${N(e)}\\cdot0{,}1^{${n}}=${N(e/10**n)}$`]}); }]])});

NA("gen","Gn","Vererbung","Génétique",[10,13],{
 th:()=>"Jedes Merkmal wird von zwei Allelen bestimmt. Dominante setzen sich durch (Großbuchstabe). Kreuzung Aa × Aa: Verhältnis 1 : 2 : 1 bei den Genotypen, 3 : 1 bei den Merkmalen.",
 gen(R,c){ const t=R.int(0,4);
  if(t===0){ const G=["AA","Aa","aa"], a=R.pick(G), b=R.pick(G); let k=0; for(const x of a) for(const y of b) if(x==="a"&&y==="a") k++; return frac(`Kreuzung ${a} × ${b}, A ist dominant. Welcher Anteil der Nachkommen zeigt das rezessive Merkmal?`,k,4,{ex:[`Von 4 Kombinationen haben ${k} den Genotyp aa.`]}); }
  if(t===1){ const [a,b,r]=R.pick([["A","0","A"],["B","0","B"],["A","B","AB"],["0","0","0"],["A","A","A"]]); return mc(R,`Jemand hat die Allele ${a} und ${b}. Welche Blutgruppe ist das?`,r,["A","B","AB","0"],{ex:["A und B sind beide dominant über 0 und untereinander kodominant."]}); }
  if(t===2&&c.y>=11){ const B="ACGT", s=Array.from({length:6},()=>R.pick(B.split(""))).join(""), com=x=>x.split("").map(q=>({A:"T",T:"A",C:"G",G:"C"})[q]).join(""), rna=com(s).replace(/T/g,"U"); return mc(R,`Welche mRNA entsteht an diesem DNA-Strang? ${s}`,rna,[com(s),s.replace(/T/g,"U"),rna.split("").reverse().join("")],{ex:["A→U, T→A, C→G, G→C"]}); }
  if(t===3&&c.y>=11){ const n=R.int(40,300)*3; return num(`Ein Gen hat ${n} codierende Basen (ohne Stopp). Wie viele Aminosäuren hat das Protein?`,n/3,{ex:[`Drei Basen codieren eine Aminosäure: $${n}:3=${n/3}$`]}); }
  return mc(R,...R.pick([["Aa: Wie heißt dieser Genotyp?","heterozygot (mischerbig)",["homozygot (reinerbig)","rezessiv","diploid"]],["Welche Chromosomen hat in der Regel ein Mann?","XY",["XX","YY","X0"]],["Welche Basen paaren sich in der DNA?","A mit T, C mit G",["A mit C, T mit G","A mit G, C mit T","A mit A, C mit C"]],["Was ist eine Mutation?","eine Veränderung im Erbgut",["eine Zellteilung","eine Krankheit","eine Paarung"]],["Rot-Grün-Schwäche liegt auf dem X-Chromosom und ist rezessiv. Wer ist häufiger betroffen?","Männer",["Frauen","beide gleich","nur Kinder"]],["Wie heißt das Ablesen der DNA in mRNA?","Transkription",["Translation","Replikation","Transfusion"]],["Wo entstehen Proteine in der Zelle?","an den Ribosomen",["im Zellkern","in der Vakuole","an der Zellwand"]]]),{}); }});

NA("evo","Ev","Evolution","Évolution",[10,13],{
 th:()=>"Lebewesen einer Art unterscheiden sich (Variation). Wer besser angepasst ist, hat mehr Nachkommen (Selektion). Über viele Generationen verändern sich Arten.",
 gen:fromBank(bank(`10|13|Wer begründete mit Alfred Russel Wallace die Evolutionstheorie?|Charles Darwin|Isaac Newton|Louis Pasteur|Gregor Mendel|
10|13|Was bedeutet natürliche Selektion?|Besser Angepasste haben mehr Nachkommen.|Tiere suchen sich ihre Gene aus.|Der Stärkste gewinnt immer.|Alle Arten werden größer.|
10|13|Vogelflügel und Menschenarm haben den gleichen Grundbauplan. Wie heißt das?|Homologie|Analogie|Mimikry|Mutation|Hinweis auf gemeinsame Vorfahren.
10|13|Vogelflügel und Insektenflügel haben die gleiche Aufgabe, aber einen anderen Ursprung. Wie heißt das?|Analogie|Homologie|Isolation|Symbiose|
10|13|Was ist ein Fossil?|ein versteinerter Rest oder Abdruck|ein lebender Dinosaurier|ein alter Stein ohne Spuren|ein Vulkanrest|
10|13|Was gilt als Übergangsform zwischen Reptilien und Vögeln?|Archaeopteryx|Mammut|Quastenflosser|Trilobit|
10|13|Wie können aus einer Art zwei werden?|Gruppen werden getrennt und entwickeln sich verschieden.|Tiere entscheiden sich dafür.|Durch besseres Futter.|Durch Winterschlaf.|Das heißt geografische Isolation.
10|13|Warum gibt es immer mehr resistente Bakterien?|Zufällig resistente überleben Antibiotika und vermehren sich.|Bakterien lernen absichtlich dazu.|Antibiotika machen sie stark.|Sie verwandeln sich in Viren.|
11|13|Wie nennt man zufällige Änderungen der Genhäufigkeit in kleinen Gruppen?|Gendrift|Selektion|Translation|Symbiose|
11|13|Was erklärt Lamarcks Idee falsch?|Erworbene Eigenschaften werden vererbt.|Arten verändern sich.|Es gibt Fossilien.|Lebewesen passen in ihre Umwelt.|
11|13|Mit welchem lebenden Tier ist der Mensch am nächsten verwandt?|Schimpanse und Bonobo|Gorilla|Orang-Utan|Pavian|
11|13|Vor ungefähr wie vielen Jahren entstand Homo sapiens?|vor rund 300 000 Jahren|vor rund 3 000 Jahren|vor rund 30 Millionen Jahren|vor rund 2 000 Jahren|`))});
