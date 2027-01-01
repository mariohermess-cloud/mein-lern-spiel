/* Lern-Zoo, „Zusammen“: Texte für unterwegs. Warte-Spiele, Spiele fürs Auto, Ausflugsziele, Feste im Jahr. Alle selbst geschrieben, Seiten dazu: unterwegs.js.
   Fakten zu Orten und Bräuchen sind am 01.01.2027 nachgelesen: visitluxembourg.com und luxembourg.public.lu, für Daten auch justarrived.lu. Preise und Uhrzeiten stehen absichtlich nicht hier, sie ändern sich.
   Warte-Spiele: Aufbau wie in spiele.js, Art w, immer drei Minuten, leise, ohne Material. Ids nie ändern, sie stehen im Album.  Prüfen: node tools/zusammen-pruefen.mjs */
"use strict";
zuLies(`
# wsehen | wald | owl | Ich sehe etwas | 3 | ud | r | 0-6 | | genau hinschauen | | Mein Ding ist rot. Findest du es? | w
- Einer sucht sich heimlich etwas aus, das beide sehen können.
- Er verrät nur die Farbe. Der andere rät.
- Nach drei falschen Tipps gibt es einen neuen Hinweis: groß oder klein, oben oder unten.
- Erraten? Dann tauscht ihr.
+ Für Große: Verratet statt der Farbe den ersten Buchstaben.
# wfinger | teich | frog | Finger-Summe | 3 | ud | l | 1-5 | | schnell zusammenzählen | | Eins, zwei, drei, Finger her! | w
- Macht beide eine Faust und zählt leise bis drei.
- Bei drei zeigt jeder so viele Finger, wie er will.
- Wer sagt zuerst, wie viele es zusammen sind?
- Spielt, bis einer fünfmal schneller war.
+ Für Große: Nehmt die Finger mal statt plus.
# wruecken | savanne | elephant | Malen auf dem Rücken | 3 | ud | r | 0-6 | | genau fühlen | | Der Finger ist der Stift, der Rücken ist das Papier. | w
- Einer dreht dem anderen den Rücken zu.
- Der andere malt mit dem Finger langsam ein einfaches Bild darauf, zum Beispiel eine Sonne.
- Was war es? Wer es nicht spürt, darf es noch einmal malen lassen.
- Tauscht und malt etwas Neues.
+ Im Sitzen geht es auch in der Handfläche. Schulkinder malen Buchstaben oder Zahlen.
# wkette | wald | caterpillar | Wörter-Raupe | 3 | ud | r | 2-6 | | Wörter bauen | | Aus Haustür wird Türschloss. Und dann? | w
- Sagt ein Wort aus zwei Teilen, zum Beispiel Haustür.
- Der andere beginnt mit dem letzten Teil ein neues Wort: Türschloss.
- Macht abwechselnd weiter und zählt die Glieder eurer Raupe.
- Kommt ihr nicht weiter, fangt ihr mit einem neuen Wort an. Wie lang wird die längste Raupe?
+ Gute Anfänge: Hausboot, Schneeball, Gartenzaun, Apfelbaum.
# wfragen | dschungel | parrot | Zehn Fragen | 3 | ud | r | 1-6 | | klug fragen | | Ich bin ein Tier. Frag mich aus! | w
- Einer denkt sich ein Tier aus und verrät es nicht.
- Der andere stellt Fragen, auf die man nur Ja oder Nein sagen kann.
- Zählt mit den Fingern mit. Nach zehn Fragen muss geraten werden.
- Danach tauscht ihr.
+ Gut ist eine Frage, die viele Tiere auf einmal ausschließt: Hat es Federn?
# wohren | wald | rabbit | Hasenohren | 3 | uda | r | 0-6 | | still sein und hinhören | | Überall ist etwas zu hören, man merkt es nur nicht. | w
- Macht beide die Augen zu und seid ganz still.
- Zählt eine Minute lang leise mit den Fingern, was ihr hört.
- Augen auf! Erzählt euch, was ihr gehört habt.
- Welches Geräusch hat nur einer bemerkt?
# wminute | polar | tortoise | Die geheime Minute | 3 | ud | r | 1-6 | | Zeit spüren | | Wie lang ist eine Minute, wenn niemand auf die Uhr schaut? | w
- Der Erwachsene schaut auf eine Uhr und sagt: Los!
- Das Kind macht die Augen zu und sagt Stopp, wenn eine Minute um ist.
- Wie viele Sekunden waren es wirklich?
- Jetzt ist der Erwachsene dran. Wer ist näher an der Minute?
+ Langsam zählen hilft: einundzwanzig, zweiundzwanzig, dreiundzwanzig.
# wgegen | hof | goat | Verkehrt herum | 3 | ud | l | 0-3 | | Gegenteile finden | | Ich sage groß. Und du? | w
- Einer sagt ein Wort wie groß, heiß oder langsam.
- Der andere sagt das Gegenteil.
- Nach fünf Wörtern tauscht ihr.
- Zum Schluss einen ganzen Satz umdrehen: Der große Hund läuft schnell nach oben.
# wding | hof | mouse | Das Ding erzählt | 3 | ud | l | 0-6 | | erfinden und zuhören | | Was würde der Stuhl sagen, wenn er reden könnte? | w
- Sucht euch ein Ding aus, das ihr gerade seht.
- Einer ist jetzt dieses Ding und erzählt, wie sein Tag war.
- Der andere fragt nach: Was magst du? Was nervt dich?
- Nehmt ein anderes Ding und tauscht.
# wzahl | savanne | giraffe | Höher oder tiefer | 3 | ud | r | 1-6 | | Zahlen vergleichen | | Meine Zahl versteckt sich. Findest du sie? | w
- Einer denkt sich eine Zahl bis zwanzig aus, Große bis hundert.
- Der andere rät.
- Die Antwort heißt nur: höher, tiefer oder getroffen.
- Zählt die Versuche und tauscht. Wer braucht weniger?
+ Ratet immer die Mitte von dem, was übrig ist. Dann reichen bei hundert sieben Versuche.
# wabc | insekt | ant | Tiere von A bis Z | 3 | ud | r | 2-6 | | Wörter nach dem Alphabet finden | | Affe, Biene, und dann? | w
- Fangt bei A an und nennt abwechselnd ein Tier.
- Das nächste beginnt mit B, dann C und so weiter.
- Wem nichts einfällt, der darf den anderen fragen.
- Schwere Buchstaben dürft ihr überspringen. Wie weit kommt ihr, bis ihr dran seid?
+ Auch gut: Essen, Namen oder Dinge im Zimmer von A bis Z.
# wfaul | dschungel | sloth | Faultier-Wette | 3 | ud | r | 0-5 | | still halten | | Wer bewegt sich zuerst? | w
- Setzt euch gegenüber und werdet zwei Faultiere.
- Keiner bewegt sich. Nur atmen und blinzeln ist erlaubt.
- Wer sich zuerst bewegt, darf in der nächsten Runde Grimassen schneiden.
- Der andere bleibt Faultier und versucht, nicht zu lachen.
`);
const zuTeile=(T,n)=>T.trim().split("\n").map(z=>{ const a=z.split("|").map(s=>s.trim()); return n?n(a):a; });
/* Spiele fürs Auto: id, Name, Tier, Landschaft, Klassen, Sekunden zum Überlegen, Ansage, Aufgaben [Sätze nacheinander, Auflösung oder ""] */
const ZU_AUTO=[
{id:"raetsel",n:"Welches Tier bin ich?",u:"Drei Hinweise, dann raten",tier:"fox",land:"wald",von:0,bis:6,s:6,an:"Ich gebe euch drei Hinweise. Ruft laut, wenn ihr es wisst.",L:zuTeile(`
Ich schlafe am Tag und bin nachts wach. | Ich drehe meinen Kopf sehr weit herum. | Ich rufe: Huhu! | Die Eule.
Ich bin das größte Tier an Land. | Ich habe große Ohren. | Ich dusche mit meiner Nase. | Der Elefant.
Ich trage mein Haus immer bei mir. | Ich habe keine Beine. | Ich krieche langsam und mag Regen. | Die Schnecke.
Ich lebe dort, wo es sehr kalt ist. | Ich bin ein Vogel, aber ich kann nicht fliegen. | Ich rutsche gern auf dem Bauch. | Der Pinguin.
Ich bin klein und habe sechs Beine. | Ich summe von Blüte zu Blüte. | Ich mache Honig. | Die Biene.
Ich habe ganz viele Stacheln. | Wenn ich Angst habe, rolle ich mich zusammen. | Im Winter schlafe ich unter Laub. | Der Igel.
Ich wohne in Australien. | Ich hüpfe mit großen Sprüngen. | Mein Kind sitzt in einer Tasche an meinem Bauch. | Das Känguru.
Ich habe ein Fell mit Streifen. | Ich sehe aus wie ein Pferd. | Meine Streifen sind schwarz und weiß. | Das Zebra.
Ich baue Burgen im Wasser. | Ich habe einen flachen Schwanz. | Ich nage mit meinen Zähnen ganze Bäume um. | Der Biber.
Ich war einmal eine Raupe. | Jetzt habe ich bunte Flügel. | Ich trinke aus Blüten. | Der Schmetterling.
Ich lebe auf dem Bauernhof. | Ich fresse Gras und kaue es zweimal. | Ich gebe Milch und rufe: Muh! | Die Kuh.
Ich habe acht Beine. | Ich spanne Fäden. | In meinem Netz fange ich Fliegen. | Die Spinne.`,a=>[a.slice(0,3),a[3]])},
{id:"wahr",n:"Wahr oder falsch?",u:"Ruft laut, was ihr glaubt",tier:"owl",land:"voliere",von:1,bis:6,s:6,an:"Ich sage einen Satz. Ruft: wahr! Oder: falsch!",L:zuTeile(`
Ein Oktopus hat drei Herzen. | Wahr. Zwei davon pumpen das Blut zu den Kiemen.
Die Sonne ist ein Planet. | Falsch. Die Sonne ist ein Stern.
Schlangen riechen mit ihrer Zunge. | Wahr. Die Zunge holt den Geruch aus der Luft.
Ein Jahr hat zehn Monate. | Falsch. Es sind zwölf.
Der Strauß ist der größte Vogel der Welt. | Wahr. Er wird größer als ein Mensch, aber fliegen kann er nicht.
Spinnen haben sechs Beine. | Falsch. Spinnen haben acht, Insekten haben sechs.
Eis schwimmt auf dem Wasser. | Wahr. Eis ist leichter als gleich viel Wasser.
Fledermäuse sind Vögel. | Falsch. Sie sind Säugetiere und trinken als Baby Milch.
Luxemburg hat drei Amtssprachen. | Wahr. Luxemburgisch, Französisch und Deutsch.
Tomaten wachsen unter der Erde. | Falsch. Sie hängen an der Pflanze. Kartoffeln wachsen unter der Erde.
Pferde können im Stehen schlafen. | Wahr. Zum ganz tiefen Schlafen legen sie sich hin.
Der Mond leuchtet von selbst. | Falsch. Er wird von der Sonne angestrahlt.`,a=>[[a[0]],a[1]])},
{id:"reim",n:"Wer findet einen Reim?",u:"Je mehr, desto besser",tier:"parrot",land:"dschungel",von:0,bis:4,s:10,an:"Ich sage ein Wort. Sucht Wörter, die sich darauf reimen.",L:zuTeile(`
Haus | Zum Beispiel: Maus, Laus und raus.
Hose | Zum Beispiel: Dose, Rose und lose.
Katze | Zum Beispiel: Tatze, Matratze und Glatze.
Tisch | Zum Beispiel: Fisch und frisch.
Hand | Zum Beispiel: Sand, Wand und Land.
Nase | Zum Beispiel: Hase, Vase und Blase.
Bett | Zum Beispiel: nett, fett und Brett.
Baum | Zum Beispiel: Schaum, Raum und Traum.
Hund | Zum Beispiel: Mund, rund und gesund.
Kuchen | Zum Beispiel: suchen, buchen und besuchen.
Tasche | Zum Beispiel: Flasche und Asche.
Schnee | Zum Beispiel: See, Tee und Klee.`,a=>[["Was reimt sich auf "+a[0]+"?"],a[1]])},
{id:"fremd",n:"Was passt nicht dazu?",u:"Ein Wort tanzt aus der Reihe",tier:"monkey",land:"dschungel",von:0,bis:5,s:7,an:"Ich sage vier Wörter. Eines gehört nicht dazu. Welches, und warum?",L:zuTeile(`
Apfel, Banane, Hammer, Birne. | Der Hammer. Alles andere ist Obst.
Hund, Katze, Hamster, Tisch. | Der Tisch. Alles andere sind Tiere.
Rot, blau, laut, grün. | Laut. Alles andere sind Farben.
Bus, Zug, Tram, Löffel. | Der Löffel. Mit allem anderen kann man fahren.
Montag, Freitag, Sommer, Sonntag. | Der Sommer. Alles andere sind Wochentage.
Geige, Trommel, Flöte, Gabel. | Die Gabel. Mit allem anderen macht man Musik.
Adler, Amsel, Taube, Frosch. | Der Frosch. Alles andere sind Vögel.
Mütze, Schal, Handschuhe, Badehose. | Die Badehose. Alles andere hält im Winter warm.
Stuhl, Tisch, Schrank, Banane. | Die Banane. Alles andere sind Möbel.
Hai, Delfin, Forelle, Lachs. | Der Delfin. Er ist ein Säugetier, die anderen sind Fische.
Auge, Nase, Schuh, Ohr. | Der Schuh. Alles andere gehört zum Kopf.
Gold, Holz, Silber, Eisen. | Das Holz. Alles andere ist Metall.`,a=>[[a[0]],a[1]])},
{id:"wenn",n:"Was wäre, wenn …?",u:"Erzählen, jeder kommt dran",tier:"llama",land:"savanne",von:0,bis:6,s:40,an:"Ich stelle eine Frage. Jeder erzählt, was er denkt.",L:zuTeile(`
Was wäre, wenn Tiere sprechen könnten? Welches würdest du zuerst fragen?
Was wäre, wenn es Spaghetti regnen würde?
Was wäre, wenn du einen Tag lang unsichtbar wärst?
Was wäre, wenn unser Auto fliegen könnte? Wohin geht es?
Was wäre, wenn die Kinder einen Tag lang die Schule leiten?
Was wäre, wenn du so klein wärst wie eine Maus?
Was wäre, wenn niemand mehr lügen könnte?
Was wäre, wenn es keine Uhren gäbe?
Was wäre, wenn du ein neues Tier erfinden dürftest? Wie heißt es, und was kann es?
Was wäre, wenn wir ein ganzes Jahr auf einer Insel wohnen? Was nimmst du mit?
Was wäre, wenn du mit jemandem einen Tag tauschen könntest?
Was wäre, wenn das Meer aus Limonade wäre?`,a=>[[a[0]],""])},
{id:"suchen",n:"Wer sieht es zuerst?",u:"Aus dem Fenster schauen, nicht auf das Gerät",tier:"eagle",land:"voliere",von:0,bis:6,s:35,an:"Schaut aus dem Fenster. Wer etwas findet, ruft laut. Wer fährt, schaut nur auf die Straße.",L:zuTeile(`
Wer sieht zuerst etwas Rotes?
Wer sieht zuerst ein Tier?
Wer sieht zuerst eine Brücke?
Wer sieht zuerst einen Kirchturm?
Wer sieht zuerst ein Fahrrad?
Wer sieht zuerst etwas Rundes?
Wer sieht zuerst einen Traktor oder einen Lastwagen?
Wer sieht zuerst einen Menschen, der lacht?
Wer sieht zuerst eine Zahl, die größer ist als hundert?
Wer sieht zuerst Wasser?
Wer sieht zuerst ein gelbes Auto?
Wer sieht zuerst etwas, das höher ist als ein Haus?`,a=>[[a[0]],""])}];
/* Ausflugsziele: id | Name | Wo | Gegend | Tier | Landschaft | gratis? | Was ist das? | Aufgabe vor Ort | Hinweis für Erwachsene */
const ZU_ORTE=zuTeile(`
vianden | Burg Vianden | Vianden | Éislek | eagle | wald | | Eine große Burg hoch über dem Fluss Our. Gebaut wurde sie vom 11. bis zum 14. Jahrhundert. | Zählt von unten die Türme und Spitzen. Oben zählt ihr noch einmal. Stimmt die Zahl? | Innen gibt es viele Treppen.
bourscheid | Burg Bourscheid | Bourscheid | Éislek | dragon | wald | | Die größte Burg im Land. Sie steht auf einem Felsen, rund 150 Meter über der Sauer. | Ihr seid die Wächter. Sucht die Stelle, an der man am weitesten sieht. Was entdeckt ihr im Tal? | Kleine Kinder auf den Mauern an die Hand nehmen.
stausee | Obersauer-Stausee | Insenborn und Umgebung | Éislek | otter | teich | 1 | Ein großer See zwischen Hügeln. Aus ihm kommt Trinkwasser, und an manchen Stellen darf man baden. | Legt am Ufer ein Bild aus Steinen und Stöcken. Die anderen raten, was es ist. | Nur baden, wo es erlaubt ist, und immer in Griffnähe bleiben.
pferde | Robbesscheier | Munshausen | Éislek | horse | hof | | Hier leben Ardenner, das sind große, starke Zugpferde. Es gibt auch Kutschen und einen Spielplatz. | Schätzt: Wie viele Kinderhände hoch ist so ein Pferd? Fragt dann jemanden, der es weiß. | Fragt vor dem Streicheln oder Füttern.
plomm | Kannermusée Plomm | Wiltz | Éislek | monkey | dschungel | | Ein Museum zum Anfassen und Ausprobieren, für Kinder von 1 bis 12 Jahren. | Heute führt das Kind. Der Erwachsene probiert alles aus, was das Kind ihm zeigt. | Vorher nachsehen, wann geöffnet ist.
dampf | Fond-de-Gras | bei Petingen und Niederkorn | Minett | mouse | hof | | Hier fahren ein alter Dampfzug und eine Grubenbahn. Früher wurde in der Gegend Eisenerz geholt. | Hört gut auf die Lokomotive und macht sie nach. Wer klingt am echtesten? | Die Züge fahren von Mai bis September und nur an manchen Tagen.
maerchen | Parc Merveilleux | Bettemburg | Minett | flamingo | voliere | | Ein Tierpark mit Tieren aus fünf Kontinenten, einem Märchenwald und Spielplätzen. | Jeder sucht sich ein Tier aus und macht nach, wie es läuft. Die anderen raten. | Der Park hat eine Saison. Vorher nachsehen, ob er offen ist.
naturmusee | Naturmusée | Luxemburg-Stadt, im Grund | Stadt | bear | wald | | Ein Museum über Tiere, Pflanzen und das Weltall. | Sucht das größte und das kleinste Tier. Wie oft passt das kleine ungefähr in das große? | Für Kinder ist der Eintritt frei.
kasematten | Bock-Kasematten | Luxemburg-Stadt | Stadt | bat | dino | | Gänge tief im Felsen. Soldaten haben sie ab dem 17. Jahrhundert gegraben. | Schaut durch eine der großen Öffnungen hinaus. Was konnte man von hier aus bewachen? | Es gibt enge Gänge und viele Stufen.
aufzug | Glasaufzug und Seilbahn | Luxemburg-Stadt, Pfaffenthal | Stadt | giraffe | savanne | 1 | Ein Aufzug aus Glas fährt 71 Meter hoch. Auf der anderen Seite fährt eine Seilbahn zum Kirchberg. | Fahrt mit beiden und zählt langsam mit. Welche Fahrt dauert länger? |
fels | Wollefsschlucht | Echternach | Müllerthal | wolf | wald | 1 | Ein Weg zwischen Felsen, die bis zu 50 Meter hoch sind. | Legt beide Hände an den Felsen. Wo ist er kalt, wo nass, wo weich vom Moos? | Feste Schuhe anziehen, die Stufen können rutschig sein.
wasserfall | Schéissendëmpel | Müllerthal | Müllerthal | frog | teich | 1 | Unter einer alten Steinbrücke fällt das Wasser in drei Strömen herunter. Die Brücke ist von 1879. | Macht eine Minute lang die Augen zu. Wie viele Geräusche hört ihr außer dem Wasser? | Nasse Steine sind glatt. Kleine Kinder an die Hand nehmen.
beaufort | Burg Beaufort | Beaufort | Müllerthal | bat | wald | | Hier stehen zwei Schlösser nebeneinander: eine alte Burgruine und ein Wohnschloss aus dem 17. Jahrhundert. | Sucht in der Ruine einen Raum aus. War das die Küche, der Stall oder der Festsaal? Woran seht ihr das? | Von Mitte November bis Mitte März ist für Familien meist geschlossen.
falter | Schmetterlingsgarten | Grevenmacher | Mosel | butterfly | insekt | | In einem warmen Glashaus fliegen Hunderte Schmetterlinge frei herum. | Bleibt ganz still stehen. Setzt sich einer zu euch? Merkt euch seine Farben und malt ihn zu Hause. | Flügel sind sehr empfindlich, bitte nicht anfassen. Vorher nachsehen, wann geöffnet ist.
vogel | Biodiversum | Remerschen | Mosel | duck | teich | 1 | Ein Naturhaus auf einer künstlichen Insel. Rundherum sind Teiche mit vielen Vögeln. | Setzt euch draußen still hin und zählt fünf Minuten lang alle Vögel, die ihr seht. | Montags ist das Haus geschlossen.
schengen | Schengen | Schengen | Mosel | dove | teich | 1 | Hier treffen sich drei Länder. 1985 wurde auf einem Schiff ein Vertrag unterschrieben, damit man ohne Grenzkontrolle reisen kann. | Findet heraus, wo Deutschland und wo Frankreich liegt. Zeigt gleichzeitig mit beiden Armen hin. | An der Mosel nah bei den Kindern bleiben.
reise | Mit Bus und Zug ins Blaue | im ganzen Land | Überall | tortoise | wald | 1 | Bus, Tram und Zug kosten in Luxemburg in der zweiten Klasse nichts. | Das Kind ist Reiseleiter: Es sucht ein Ziel aus, findet die Linie und sagt, wann ihr aussteigt. | Vorher zusammen nachsehen, wann der letzte Bus zurückfährt.`,a=>({id:a[0],n:a[1],wo:a[2],reg:a[3],tier:a[4],land:a[5],frei:!!a[6],was:a[7],tun:a[8],acht:a[9]||""}));
/* Ostersonntag nach dem gregorianischen Kalender (Rechenweg von Meeus, Jones und Butcher) */
function zuOstern(y){ const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114; return `${y}-${String(Math.floor(n/31)).padStart(2,"0")}-${String(n%31+1).padStart(2,"0")}`; }
/* Feste: id | Name | Tag (MM-TT, mit +Tage für die Dauer, oder Abstand zu Ostern in Tagen) | Wann in Worten, leer = Datum | Tier | Landschaft | Was ist das? | Idee, drei Schritte | Hinweis für Erwachsene */
const ZU_FESTE=zuTeile(`
kinneksdag | Dräikinneksdag | 01-06 | | camel | savanne | Am Dreikönigstag essen viele Familien einen Kuchen, in dem etwas versteckt ist. Wer es findet, ist für einen Tag König oder Königin. | Stellt für jeden einen Becher verkehrt herum auf den Tisch. ; Unter einen Becher kommt heimlich eine Bohne. Jeder sucht sich einen aus. ; Wer die Bohne hat, bekommt eine Krone aus Papier und bestimmt das nächste Spiel. |
liicht | Liichtmëssdag | 02-02 | | fox | wald | Kinder gehen mit Laternen von Tür zu Tür. Sie singen „Léiwer Härgottsblieschen“ und bekommen Süßes oder ein paar Münzen. | Beklebt ein leeres Glas mit buntem Seidenpapier. ; Stellt ein kleines elektrisches Licht hinein und macht das Zimmer dunkel. ; Zieht mit der Laterne durch die Wohnung und singt ein Lied, das ihr alle kennt. | Nehmt ein Licht mit Batterie statt einer Kerze.
fuesend | Fuesend | -49 | um den | parrot | dschungel | Zu Fastnacht verkleiden sich Groß und Klein. In vielen Orten gibt es bunte Umzüge. | Jeder sucht für einen anderen drei Dinge aus dem Kleiderschrank aus. ; Zieht alles an, auch wenn es überhaupt nicht passt. ; Macht eine Modenschau. Wer oder was seid ihr? |
buerg | Buergbrennen | -42 | | wolf | polar | Am Sonntag nach Fastnacht brennen im ganzen Land große Feuer. So jagt man den Winter fort. | Macht es dunkel und zündet zusammen eine Kerze an. ; Jeder sagt etwas, das er am Winter nicht vermissen wird. ; Pustet die Kerze zusammen aus. Jetzt darf der Frühling kommen. | Die Kerze zündet der Erwachsene an und bleibt dabei.
bretzel | Bretzelsonndeg | -21 | | dove | hof | Wer jemanden sehr gern hat, schenkt ihm eine Brezel. In den meisten Jahren schenken die Männer, in Schaltjahren die Frauen. | Formt eine Brezel aus Knete, Papier oder Teig. ; Schreibt auf einen Zettel: Ech hunn dech gär. Das heißt: Ich habe dich lieb. ; Legt beides heimlich jemandem hin, den ihr mögt. |
klibber | Klibberen | -2 | | cricket | insekt | Vor Ostern läuten die Kirchenglocken nicht. Man erzählt, sie seien nach Rom geflogen. Kinder ziehen dann mit Holzrasseln durch das Dorf. | Baut eine Rassel: eine Dose mit Deckel und ein paar Löffel Reis. ; Denkt euch zusammen einen Spruch aus, der sich reimt. ; Zieht rasselnd durch die Wohnung und ruft alle zum Essen. |
ouschteren | Ouschteren | 0 | | rabbit | hof | An Ostern spielen viele das Eier-Spiel: Man klopft zwei gefärbte Eier aneinander. Wessen Ei heil bleibt, der gewinnt. | Kocht Eier hart und malt sie an. ; Klopft immer zwei Eier Spitze an Spitze. Das heile Ei spielt weiter. ; Der Sieger darf bestimmen, wer das erste Ei bekommt. | Das Kochen macht der Erwachsene. Nicht bei Ei-Allergie.
eemaischen | Éimaischen | 1 | | blackbird | voliere | Am Ostermontag ist Markt in Luxemburg-Stadt und in Nospelt. Dort gibt es kleine Vögel aus Ton, die Péckvillercher. Pustet man hinein, rufen sie wie ein Kuckuck. | Füllt eine Flasche halb mit Wasser und pustet über den Rand, bis sie tönt. ; Gießt etwas Wasser dazu. Wird der Ton höher oder tiefer? ; Mehr Wasser macht ihn höher. Nehmt zwei Flaschen und spielt zusammen einen Kuckuck. |
mee | Meekranz | 05-01 | | bee | insekt | Am 1. Mai wird in manchen Dörfern ein Kranz aus frischem Grün gebunden und aufgehängt. | Sammelt draußen biegsame Zweige, Gras und ein paar Blumen. ; Biegt einen Zweig zum Ring und steckt alles andere hinein. ; Hängt euren Kranz an die Zimmertür. | Maiglöckchen sind giftig, die bleiben draußen. Danach Hände waschen.
sprang | Sprangprëssessioun | 51 | | rabbit | wald | Am Dienstag nach Pfingsten hüpfen Tausende Menschen durch Echternach, immer im Takt derselben Melodie. Die UNESCO zählt das zu den Bräuchen, die besonders wertvoll sind. | Stellt euch nebeneinander und haltet zusammen ein Tuch fest. ; Singt ein Lied und hüpft dazu: einmal nach links, einmal nach rechts. ; Kommt ihr so durch den Flur, ohne dass jemand loslässt? |
national | Nationalfeierdag | 06-23 | | lion | hof | Luxemburg feiert Geburtstag. Am Abend davor gibt es in der Hauptstadt einen Fackelzug und ein Feuerwerk. | Malt die Fahne: oben Rot, in der Mitte Weiß, unten Hellblau. ; Malt ein Feuerwerk mit bunten Fingertupfen auf dunkles Papier. ; Jeder sagt, was er an Luxemburg am liebsten mag. |
leiff | Léiffrawëschdag | 08-15 | | bee | insekt | In Greiweldingen bindet man im August einen großen Strauß aus Kräutern, Blumen und Gemüse und feiert damit die Ernte. | Sammelt Kräuter und Blumen aus Küche, Garten oder Wiese. ; Einer macht die Augen zu und rät am Geruch, was es ist. ; Bindet einen Strauß und hängt ihn mit dem Kopf nach unten zum Trocknen auf. | Nur pflücken und riechen, was ihr sicher kennt.
fouer | Schueberfouer | 08-20+19 | Ende August bis Anfang September | sheep | hof | Die größte Kirmes im Land gibt es seit 1340. Zur Eröffnung spielt Musik, und geschmückte Schafe laufen mit. | Baut eine Kirmes zu Hause: Becher zum Umwerfen und eine Schüssel als Ziel. ; Werft mit Socken. Jeder hat drei Würfe. ; Der Sieger sucht ein Lied aus, und ihr zieht alle im Kreis wie die Schafe. |
trauliicht | Trauliicht | 10-31 | Ende Oktober | bat | wald | Früher haben Kinder Rüben ausgehöhlt, ein Gesicht hineingeschnitten und ein Licht hineingestellt. Heute nimmt man oft einen Kürbis. | Malt ein Gesicht auf eine Rübe, einen Kürbis oder eine Orange. ; Der Erwachsene schneidet, das Kind löffelt alles heraus. ; Stellt ein Licht hinein und erzählt euch im Dunkeln eine Geschichte. | Schneiden ist Sache des Erwachsenen. Ein Licht mit Batterie ist sicherer.
kleeschen | Kleeschen | 12-06 | | horse | polar | Ende November stellen Kinder abends ihre Hausschuhe vor die Tür. In der Nacht zum 6. Dezember kommt der Kleeschen mit Geschenken. | Malt dem Kleeschen ein Bild und legt es zu den Hausschuhen. ; Denkt euch aus, was sein Esel heute Nacht erlebt. ; Steckt heimlich auch jemandem in der Familie etwas Kleines in den Schuh. |
chrescht | Chrëschtdag | 12-25 | | deer | polar | An Heiligabend und am Chrëschtdag feiern die Familien zusammen. In Luxemburg bringt das Chrëschtkëndchen die Geschenke. | Schneidet für jeden einen Stern aus Papier aus. ; Schreibt oder malt darauf einen schönen Moment aus diesem Jahr. ; Lest euch die Sterne vor und hängt sie auf. |`,a=>({id:a[0],n:a[1],tag:a[2].replace(/^(\d\d-\d\d)\+\d+$/,"$1"),dauer:+(a[2].match(/^\d\d-\d\d\+(\d+)$/)||[0,0])[1],wann:a[3],tier:a[4],land:a[5],was:a[6],s:a[7].split(";").map(x=>x.trim()),acht:a[8]||""}));
/* Tiere, die man hier draußen oder auf dem Bauernhof wirklich sehen kann. Alle anderen stehen unter „Im Tierpark oder auf Reisen“. */
const ZU_HIER=["🐕","🐈","🐇","🐄","🐖","🐑","🐐","🐎","🐔","🐓","🦃","🐹","🦆","🦢","🕊️","🐦‍⬛","🦉","🦊","🦔","🐿️","🦌","🐗","🦫","🦡","🦝","🦇","🐁","🐸","🦎","🐍","🐌","🐛","🦋","🐝","🐞","🐜","🦗","🕷️"];
