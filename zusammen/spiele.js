/* Lern-Zoo, „Zusammen“: Spiele für ein Kind und einen Erwachsenen. Alle selbst geschrieben, keine Übernahme aus anderen Apps.
   Kopf:    # id | Landschaft | Tier | Name | Minuten | Ort | Stimmung | Klassen | braucht | übt | Fertigkeiten | Satz zum Anlocken
   Landschaft: Datei in umwelt/buehne/.  Tier: Datei in tiere/echt/.  Ort: d drinnen, a draußen, u unterwegs.  Stimmung: r ruhig, l lustig, w wild.
   Klassen: von-bis, 0 = Vorschule.  braucht: leer = nichts.  Fertigkeiten: zu welchen Übungen der App das Spiel passt (SKI), leer = zu keiner.
   Schritte: je eine Zeile mit -, ein Tipp mit +.  Ein Schritt ist so kurz, dass man ihn einmal hört und dann das Gerät weglegt.
   Ids nie ändern oder neu vergeben: Sie stehen im Familien-Album der Kinder.  Prüfen: node tools/zusammen-pruefen.mjs */
"use strict";
const ZU_SPIELE=[], ZU_SPIEL={};
/* Liest Spiele aus einem Textblock. Auch machen.js nutzt das, die Zeichen ! = ~ und die Felder Art und Wetter sind dort erklärt. */
function zuLies(T){ T.trim().split("\n").forEach(z=>{ const a=z[0], t=z.slice(1).trim(), G=ZU_SPIELE[ZU_SPIELE.length-1];
  if(a==="#"){ const [id,land,tier,n,min,ort,st,kl,br,ueb,sk,lock,art,wet]=t.split("|").map(s=>s.trim()), [von,bis]=kl.split("-").map(Number), N={id,land,tier,n,min:+min,ort,st,von,bis,br,ueb,sk:sk?sk.split(","):[],lock,art:art||"s",wet:wet||"",s:[],tipp:"",acht:"",wart:"",takt:[],zut:null}; ZU_SPIELE.push(N); ZU_SPIEL[id]=N; }
  else if(a==="-") G.s.push(t); else if(a==="+") G.tipp=t; else if(a==="!") G.acht=t; else if(a==="%") G.wart=t; else if(a==="~") G.takt[G.s.length-1]=t; else if(a==="=") G.zut=t.split(";").map(x=>{ const m=x.trim().match(/^(\d+) (.+)$/); return [+m[1],m[2]]; }); }); }
zuLies(`
# schleichen | wald | fox | Leise wie ein Fuchs | 5 | da | r | 0-6 | | genau hinhören | | Schaffst du es bis zu mir, ohne dass ich dich höre?
- Einer setzt sich hin und macht die Augen zu.
- Der andere stellt sich weit weg und schleicht los, so leise wie ein Fuchs.
- Wer sitzt, zeigt auf jedes Geräusch. Stimmt die Richtung, fängt der Fuchs noch einmal an.
- Wer ankommt, tippt dem anderen auf die Schulter. Dann tauscht ihr.
+ Zu schwer? Dann darf der Fuchs Socken tragen.
# nuesse | wald | chipmunk | Nüsse verstecken | 10 | da | l | 0-4 | fünf kleine Dinge | sich Orte merken | v_lage,x_merk | Wo hat das Eichhörnchen seine Nüsse versteckt?
- Nehmt fünf kleine Dinge. Das sind die Nüsse.
- Einer geht hinaus. Der andere versteckt alle fünf Nüsse im Zimmer.
- Beim Suchen hilft ihr mit „kalt“, „warm“ und „heiß“.
- Sagt bei jedem Fund, wo die Nuss war: unter dem Kissen, hinter der Tür, neben der Lampe.
+ Ganz Mutige verstecken zehn Nüsse und müssen sich selbst alle Verstecke merken.
# blaetter | wald | hedgehog | Der Igel sammelt ein | 15 | a | r | 1-3 | | bis 20 rechnen | m_addsub,m_decompose,m_count,m_tenframe | Draußen liegt alles, was man zum Rechnen braucht.
- Sammelt zusammen zwanzig gleiche Dinge: Blätter, Steine oder Kastanien.
- Legt zehn davon in eine Reihe.
- Einer nimmt heimlich ein paar weg. Der andere sagt, wie viele fehlen.
- Nehmt danach alle zwanzig und macht es noch einmal.
+ Zu schwer? Fangt mit fünf Dingen an.
# fuenfsinne | wald | deer | Ohren auf, Nase hoch | 15 | a | r | 0-6 | | genau beobachten | p_beobachten,v_merk,s_koerper | Ein Reh merkt alles. Ihr auch?
- Bleibt draußen stehen und seid ganz still. Zählt, was ihr hört.
- Sucht etwas, das gut riecht, und etwas, das komisch riecht.
- Fühlt etwas Raues, etwas Glattes und etwas Weiches.
- Sucht die kleinste Sache, die ihr sehen könnt.
- Sagt euch gegenseitig, was das Schönste war.
+ Nichts in den Mund stecken. Rehe kennen die Pflanzen, wir nicht.
# hoehle | wald | bear | Eine Höhle bauen | 20 | d | l | 0-4 | Decken und Kissen | planen und bauen | al_werken | Der Bär sucht ein Winterlager. Baut ihm eins.
- Sucht einen guten Platz, zum Beispiel unter dem Tisch.
- Legt Decken darüber, bis es innen dunkel ist.
- Legt Kissen hinein. Ein Bär liegt gern weich.
- Kriecht hinein und brummt euch gegenseitig Gute Nacht.
+ Die Höhle ist auch ein guter Platz für eine Geschichte.
# froschzahl | teich | frog | Froschhüpfen | 10 | da | w | 1-4 | Papier und Stift | im Kopf rechnen | m_addsub,m_tables,m_numberline,m_neighbors,m_double | Welches Seerosenblatt ist das richtige?
- Schreibt zehn Zahlen auf zehn Zettel. Das sind die Seerosenblätter.
- Verteilt sie auf dem Boden. Sie sollen nicht rutschen, klebt sie sonst fest.
- Einer stellt eine Aufgabe. Der Frosch hüpft auf das Ergebnis.
- Nach fünf Sprüngen tauscht ihr. Auch der Erwachsene muss hüpfen.
+ Kleine Frösche hüpfen einfach auf die Zahl, die sie hören.
# entenmarsch | teich | duck | Entenmarsch | 5 | dau | w | 0-2 | | nachmachen und aufpassen | | Alle Enten hinterher!
- Einer ist die Entenmama und watschelt voran.
- Die andere Ente macht alles genau nach.
- Die Entenmama wird schneller, langsamer, klein und groß.
- Ruft ihr „Quak!“, drehen sich alle um, und die hintere Ente führt an.
# turm | teich | beaver | Der höchste Turm | 10 | d | r | 0-6 | Becher, Dosen oder Bücher, ein Maßband | bauen und messen | m_units,m_einheit,s_messen,m_compare | Ein Biber baut so lange, bis es hält.
- Jeder sucht fünf Dinge, die man stapeln kann.
- Baut zusammen einen Turm, so hoch es geht.
- Schätzt, wie viele Zentimeter er hoch ist. Messt dann nach.
- Überlegt, warum er wackelt, und baut ihn noch höher.
+ Kleine Kinder messen mit der Hand: Wie viele Hände hoch ist der Turm?
# schwimmt | teich | otter | Schwimmt das? | 15 | d | l | 0-6 | eine Schüssel Wasser und acht Dinge | vermuten und prüfen | p_versuch,s_material,s_woraus,p_erklaer | Ein Apfel, ein Löffel, ein Korken: Wer geht unter?
- Sucht acht Dinge aus, die nass werden dürfen.
- Ratet bei jedem Ding zuerst: schwimmt es oder geht es unter?
- Legt es ins Wasser und schaut nach.
- Findet etwas Schweres, das schwimmt, und etwas Kleines, das untergeht.
+ Warum ist das so? Es kommt nicht nur darauf an, wie schwer etwas ist, sondern auch, wie groß es dabei ist.
# langsam | teich | turtle | Das langsamste Rennen | 5 | da | l | 0-6 | | Geduld und Gleichgewicht | al_fit | Hier gewinnt, wer zuletzt ankommt.
- Sucht eine kurze Strecke, etwa fünf große Schritte.
- Geht gleichzeitig los. Die Füße dürfen nie ganz stillstehen.
- Wer zuletzt im Ziel ist, hat gewonnen.
- Macht es noch einmal: rückwärts oder auf allen vieren.
# spiegel | teich | swan | Dein Spiegelbild | 5 | da | r | 0-6 | | genau hinschauen | m_symmetrie,x_dreh | Der Schwan sieht sich im Wasser. Ihr seht euch gegenseitig.
- Stellt euch gegenüber, ganz nah.
- Einer bewegt sich langsam. Der andere ist das Spiegelbild und macht alles mit.
- Hebt der eine die linke Hand, hebt das Spiegelbild die rechte.
- Tauscht. Am Ende versucht ihr es, ohne dass einer führt.
# kaufladen | hof | pig | Kaufladen | 15 | d | l | 1-4 | echte Münzen, fünf Sachen aus der Küche, Papier und Stift | mit Geld bezahlen | m_money,a_einkauf,al_geld,a_geld,m_praxis | Was kostet eine Banane? Das bestimmt ihr.
- Stellt fünf Sachen auf den Tisch und schreibt an jede einen Preis.
- Das Kind kauft ein und legt das Geld passend hin.
- Dann ist das Kind der Verkäufer und gibt Rückgeld.
- Der Erwachsene verrechnet sich einmal mit Absicht. Wer merkt es?
+ Für die Kleinen kostet alles nur ganze Euro.
# kartoffellauf | hof | chicken | Kartoffellauf | 10 | da | w | 0-6 | zwei Löffel und zwei Kartoffeln | Gleichgewicht | al_fit | Die Henne bringt ihr Ei sicher ins Nest. Und ihr?
- Legt einen Start und ein Ziel fest.
- Jeder trägt eine Kartoffel auf dem Löffel. Die andere Hand bleibt auf dem Rücken.
- Fällt sie herunter, hebt ihr sie auf und geht an derselben Stelle weiter.
- Beim zweiten Mal tragt ihr den Löffel mit der anderen Hand.
# hoeraufs | hof | dog | Hör aufs Wort | 5 | dau | l | 0-4 | | sich Dinge der Reihe nach merken | x_merk,s_ablauf,v_ablauf | Drei Sachen auf einmal. Schafft das ein kluger Hund?
- Einer gibt zwei Aufgaben auf einmal: „Dreh dich um und wackle mit den Ohren.“
- Der andere macht beides in der richtigen Reihenfolge.
- Klappt das, sind es drei Aufgaben, dann vier.
- Danach tauscht ihr. Das Kind darf sich Quatsch ausdenken.
# reimkette | hof | sheep | Reime auf der Weide | 5 | dau | r | 0-4 | | Reime hören | d_reim,v_reim,d_silbenzahl | Schaf, brav, Haus, Maus: Wie lang wird eure Kette?
- Einer sagt ein kurzes Wort, zum Beispiel „Haus“.
- Der andere findet einen Reim: „Maus“.
- So geht es hin und her, bis niemand mehr etwas weiß.
- Dann fängt der andere mit einem neuen Wort an.
+ Quatschwörter sind erlaubt, wenn sie sich reimen.
# parcours | hof | horse | Der Pferde-Parcours | 15 | da | w | 0-5 | Kissen, Stühle, eine Schnur | planen und sich bewegen | al_fit,v_lage | Galopp, Sprung und einmal um den Stuhl.
- Baut zusammen fünf Hindernisse auf.
- Legt fest, was man wo tut: darüber springen, darunter kriechen, außen herum.
- Das Kind läuft zuerst und wiehert im Ziel.
- Dann ist der Erwachsene das Pferd. Zählt laut die Sekunden.
# fuehlsack | hof | cat | Die Katze im Sack | 10 | d | r | 0-6 | ein Kissenbezug und fünf Dinge | gut beschreiben | d_wortart,d_steigerung,d_gegenteil,v_gegen | Was ist das? Nur fühlen, nicht gucken.
- Einer legt heimlich fünf Dinge in einen Kissenbezug. Nichts Spitzes.
- Der andere greift hinein und beschreibt, was er fühlt: weich, kalt, rund.
- Erst nach drei Eigenschaften darf er raten.
- Tauscht und sucht euch neue Dinge.
# gerecht | hof | goat | Gerecht geteilt | 10 | d | r | 2-6 | ein Apfel oder ein Brot, ein Messer für den Erwachsenen | Brüche verstehen | m_fracvis,m_fracops,m_division,m_percent | Halb, halb? Oder lieber Viertel?
- Ein Erwachsener schneidet den Apfel in zwei gleiche Teile. Wie heißt ein Teil?
- Teilt jede Hälfte noch einmal. Wie viele Viertel sind es jetzt?
- Esst ein Viertel. Wie viel ist noch übrig?
- Überlegt, wie ihr für drei Leute gerecht teilen würdet.
+ Ältere rechnen weiter: Was ist die Hälfte von einem Viertel?
# werbinich | savanne | elephant | Wer bin ich? | 10 | da | l | 0-6 | | etwas ohne Worte zeigen | s_tierleben,s_lebensraum,v_tiere,s_quiz | Einer spielt ein Tier vor. Der andere rät.
- Denk dir ein Tier aus und verrate es nicht.
- Spiel das Tier vor, ohne zu reden.
- Ist es zu schwer, kommt ein Geräusch dazu.
- Erraten? Dann tauscht ihr. Spielt jeder fünf Tiere.
# wiehoch | savanne | giraffe | Erst schätzen, dann messen | 10 | d | r | 2-6 | ein Maßband | Längen schätzen | m_units,a_schaetzen,m_einheit,s_messen,m_area | Eine Giraffe wird über fünf Meter groß. Und euer Flur?
- Sucht fünf Dinge aus: Tür, Tisch, Löffel, Flur, Schuh.
- Jeder schätzt, wie lang oder hoch das Ding ist.
- Messt nach. Wer näher dran war, bekommt einen Punkt.
- Findet etwas, das genau einen Meter lang ist.
# loeweschlaeft | savanne | lion | Der Löwe schläft | 5 | da | r | 0-4 | | sich beherrschen | al_gefuehl | Wer bleibt ernst?
- Einer ist der schlafende Löwe und liegt ganz still.
- Der andere bringt ihn zum Lachen, ohne ihn zu berühren.
- Lacht der Löwe, brüllt er laut und ihr tauscht.
- Wer bleibt am längsten ernst?
# janein | savanne | zebra | Nicht schwarz, nicht weiß | 5 | dau | l | 2-6 | | gut zuhören und antworten | d_satzbau,d_lesen,d_synonym | Vier Wörter sind verboten. Klingt leicht.
- Verboten sind: ja, nein, schwarz und weiß.
- Einer stellt schnelle Fragen: „Ist Schnee kalt? Welche Farbe hat ein Zebra?“
- Der andere antwortet in ganzen Sätzen, ohne die vier Wörter.
- Rutscht eines heraus, wird getauscht.
# affentheater | savanne | monkey | Affentheater | 5 | da | w | 0-6 | | sich eine Reihe merken | x_merk,x_reihe,x_wortreihe | Kratzen, hüpfen, klatschen. Und dann?
- Einer macht eine Bewegung vor.
- Der andere macht sie nach und hängt eine neue an.
- So wird die Reihe immer länger. Macht sie jedes Mal von vorn.
- Wer durcheinanderkommt, macht einen Affenschrei, und ihr fangt neu an.
# badetag | savanne | hippo | Wie viel passt hinein? | 15 | d | l | 1-5 | ein Becher, drei Gefäße und Wasser | Mengen vergleichen | m_units,m_fracvis,a_schaetzen,m_einheit | Das Nilpferd liebt Wasser. Wie viele Becher braucht es?
- Stellt drei Gefäße ins Waschbecken: eine Flasche, eine Schüssel, eine Dose.
- Schätzt, wie viele Becher Wasser in jedes passen.
- Füllt sie und zählt mit.
- Stellt die Gefäße in die richtige Reihenfolge, das kleinste zuerst.
+ Ältere schauen nach, wie viele Milliliter der Becher hat, und rechnen es aus.
# papagei | dschungel | parrot | Der französische Papagei | 10 | du | l | 2-6 | | französische Wörter sprechen | f_vokabel,f_artikel,f_hoer,f_themes,f_parler | Der Papagei plappert alles nach, aber nur auf Französisch.
- Einer zeigt auf ein Ding und sagt es auf Französisch.
- Der Papagei wiederholt es dreimal: leise, laut und mit Papageienstimme.
- Nach fünf Dingen zeigt der andere nur noch, und der Papagei sagt das Wort allein.
- Baut aus einem Wort einen kleinen Satz.
+ Fehlt euch ein Wort, schaut gemeinsam bei den Karteikarten nach.
# faultier | dschungel | sloth | Eine Minute Faultier | 5 | da | r | 0-6 | | zur Ruhe kommen | al_gesund | Nichts tun ist gar nicht so leicht.
- Legt euch nebeneinander auf den Boden.
- Bewegt euch eine Minute lang gar nicht. Nur atmen.
- Zählt im Kopf alle Geräusche, die ihr hört.
- Erzählt euch, was ihr gehört habt. Wer hatte mehr?
# farbenjagd | dschungel | chameleon | Farben jagen | 10 | da | w | 0-4 | | Farben in drei Sprachen | f_farben,v_farbe,v_lbfaarf,l_vokabel | Rot! Rouge! Rout! Wer ist zuerst dort?
- Einer ruft eine Farbe. Der andere berührt schnell etwas in dieser Farbe.
- Ruft die Farbe danach auf Französisch.
- Wer mag, nimmt auch Luxemburgisch dazu.
- Tauscht nach fünf Farben.
# wortschlange | dschungel | snake | Die Wörterschlange | 5 | dau | r | 2-6 | | Wörter genau hören | d_rechtschreibung,d_abc,d_lueckenbuchstabe,d_diktat | Ein Wort beißt dem nächsten in den Schwanz.
- Einer sagt ein Tier, zum Beispiel „Löwe“.
- Das nächste Wort beginnt mit dem letzten Buchstaben: „Esel“.
- So geht es immer weiter. Kein Wort darf zweimal vorkommen.
- Spielt danach mit Essen oder mit Namen.
+ Zu schwer? Dann sind alle Wörter erlaubt, nicht nur Tiere.
# gorilla | dschungel | gorilla | Stark wie ein Gorilla | 5 | da | w | 0-6 | | Kraft und Ausdauer | al_fit | Zusammen seid ihr stärker.
- Lehnt euch an die Wand, als säßet ihr auf einem Stuhl. Zählt bis zehn.
- Setzt euch Rücken an Rücken und steht zusammen auf, ohne die Hände.
- Macht fünf Gorilla-Sprünge auf allen vieren.
- Trommelt euch auf die Brust. Geschafft!
# tigerpfad | dschungel | tiger | Der Tigerpfad | 10 | d | w | 0-4 | Wolle oder Klebeband | sich geschickt bewegen | v_lage | Ein Tiger berührt keine einzige Ranke.
- Spannt Wolle kreuz und quer durch den Flur oder zwischen Stühle. Kein Faden höher als der Bauch vom Kind.
- Kriecht und steigt hindurch, ohne einen Faden zu berühren.
- Berührt ihr einen, knurrt der Tiger und ihr fangt neu an.
- Räumt die Fäden danach zusammen weg, damit niemand stolpert.
+ Tiger schleichen. Rennen ist hier verboten.
# watscheln | polar | penguin | Pinguin-Watscheln | 5 | da | w | 0-4 | zwei Paar zusammengerollte Socken | Gleichgewicht | al_fit | Das Ei darf nicht auf das Eis fallen.
- Jeder klemmt sich ein Sockenpaar zwischen die Knie. Das ist das Ei.
- Watschelt zusammen durch das Zimmer.
- Gebt das Ei weiter, ohne es mit den Händen zu berühren.
- Bringt beide Eier sicher zum Sofa.
# eisforscher | polar | polarbear | Die Eisforscher | 20 | d | r | 0-6 | vier Eiswürfel, vier Teller, Salz und ein Tuch | vermuten und prüfen | s_stoffe,p_versuch,m_thermo,p_erklaer,s_material | Welcher Eiswürfel schmilzt zuerst?
- Legt je einen Eiswürfel auf vier Teller.
- Den ersten lasst ihr liegen. Auf den zweiten streut ihr Salz. Den dritten wickelt ihr in ein Tuch. Den vierten stellt ihr in die Sonne oder ins Warme.
- Ratet, welcher zuerst geschmolzen ist.
- Schaut alle fünf Minuten nach. Was hat euch überrascht?
+ Warum? Salz lässt Eis schneller schmelzen. Das Tuch hält die warme Luft draußen, so wie eine Jacke die Wärme drinnen hält.
# sockenwurf | polar | seal | Socken-Basketball | 10 | d | w | 1-6 | drei Schüsseln und ein Sockenpaar | Punkte zusammenrechnen | m_tables,m_addsub,m_combi,m_mauer | Jede Schüssel zählt anders. Rechnest du mit?
- Stellt drei Schüsseln auf: nah, mittel und weit. Sie zählen 2, 5 und 10 Punkte.
- Jeder wirft fünfmal und merkt sich die Treffer.
- Rechnet die Punkte aus, jeder die vom anderen.
- Wie viele Würfe braucht ihr zusammen bis 50?
# schneestern | polar | owl | Schneesterne schneiden | 15 | d | r | 1-6 | Papier und Schere | Spiegelbilder verstehen | m_symmetrie,m_shapes,m_netze | Kein Schneestern gleicht dem anderen.
- Faltet ein Blatt zweimal in der Mitte.
- Schneidet an den Rändern kleine Dreiecke und Bögen aus.
- Ratet vor dem Aufklappen, wie das Muster aussehen wird.
- Klappt auf und hängt die Sterne ans Fenster.
# schatz | polar | orca | Der Schatz im Eis | 15 | da | l | 2-6 | ein kleiner Schatz, Papier und Stift | Wege beschreiben | s_kompass,x_code,a_karte,m_coord,x_dreh | Zwei Schritte vor, links herum und dann …
- Einer versteckt einen kleinen Schatz.
- Er lenkt den anderen nur mit Worten: „Drei Schritte vor, nach links drehen.“
- Nach dem Fund versteckt der andere.
- Beim dritten Mal zeichnet ihr eine Schatzkarte.
+ Ältere nehmen Himmelsrichtungen statt links und rechts.
# achtarme | meer | octopus | Acht Arme räumen auf | 5 | d | w | 0-6 | eine Uhr | mithelfen und ordnen | al_haushalt,p_beobachten | Mit acht Armen geht das ruckzuck.
- Sucht euch eine Ecke aus, die unordentlich ist.
- Ratet, wie viele Dinge nicht an ihrem Platz liegen.
- Stellt eine Uhr auf drei Minuten. Beide räumen los.
- Zählt mit und vergleicht mit eurer Zahl. Gebt euch acht Hände, so gut es geht.
# krebs | meer | crab | Das Krabbenrennen | 5 | da | w | 0-6 | etwas Kleines, das nicht kaputtgeht | Kraft und Geschick | al_fit | Krabben laufen am liebsten seitwärts.
- Geht auf Hände und Füße, der Bauch zeigt nach oben.
- Lauft seitwärts bis zum Ziel.
- Lauft zurück und balanciert dabei etwas Kleines auf dem Bauch.
- Gewonnen haben alle, die nicht umgefallen sind.
# walgesang | meer | whale | Walgesang | 5 | dau | r | 0-6 | | Melodien erkennen | mu_hoch,mu_weg,mu_wissen | Wale singen ohne Worte. Ratet das Lied.
- Einer summt ein Lied, das beide kennen. Kein Text!
- Der andere rät, welches es ist.
- Summt danach ganz tief wie ein Wal und ganz hoch wie ein Delfin.
- Singt euer Lieblingslied zum Schluss richtig laut.
# haialarm | meer | shark | Hai-Alarm | 10 | d | w | 0-4 | vier Kissen und Musik | schnell reagieren | | Solange die Musik spielt, ist das Wasser sicher.
- Legt vier Kissen auf den Boden. Das sind die Inseln.
- Macht Musik an und schwimmt um die Inseln.
- Stoppt die Musik, ruft einer „Hai-Alarm!“, und alle retten sich auf ein Kissen.
- Nehmt jedes Mal ein Kissen weg. Am Ende passt ihr zusammen auf eine Insel.
# echo | meer | dolphin | Das Delfin-Echo | 5 | dau | r | 0-6 | | Rhythmus nachklatschen | mu_rhythmus,mu_zaehl,mu_laut,mu_takt | Was ich klatsche, kommt zurück.
- Einer klatscht einen kurzen Rhythmus.
- Der andere ist das Echo und klatscht ihn genau nach.
- Macht ihn länger: klatschen, stampfen, schnipsen.
- Baut zusammen einen Rhythmus, den ihr morgen noch könnt.
# oelmeer | meer | seaturtle | Das Meer in der Flasche | 15 | d | r | 1-6 | eine durchsichtige Flasche, Wasser und Speiseöl | genau beobachten | s_stoffe,p_erklaer,s_material,p_versuch | Zwei, die sich nie mischen wollen.
- Füllt die Flasche zur Hälfte mit Wasser.
- Gießt langsam Speiseöl dazu, etwa drei Finger breit. Was ist oben?
- Schraubt sie fest zu und kippt sie hin und her wie eine Welle.
- Schüttelt kräftig und wartet. Was passiert nach einer Minute?
+ Warum? Öl und Wasser mischen sich nicht, und Öl ist leichter. Darum steigt es immer wieder nach oben.
# dinofuss | dino | sauropod | Der Riesenfuß | 15 | da | l | 2-6 | Kreide oder Wolle und ein Maßband | messen und vergleichen | m_units,m_ratio,s_messen,m_area,a_schaetzen | Passt euer Fuß in den Fuß eines Dinos?
- Fußspuren von großen Langhals-Dinos können einen Meter lang sein. Messt einen Meter ab.
- Zeichnet den Fuß mit Kreide auf den Boden oder legt ihn mit Wolle.
- Stellt eure Füße hinein. Wie viele passen nebeneinander?
- Messt eure eigenen Füße. Wie oft passt ein Fuß der Länge nach hinein?
# kurzearme | dino | trex | Kurze Arme | 10 | d | l | 0-6 | Mütze und Jacke für jeden, ein paar Bausteine | Probleme lösen | al_haushalt | Der T. rex hatte riesige Zähne und winzige Arme.
- Drückt die Ellenbogen fest an den Bauch. So bleiben sie.
- Zieht euch gegenseitig eine Mütze und eine Jacke an.
- Gebt euch die Hand, öffnet eine Tür, baut einen kleinen Turm.
- Versucht am Ende, euch zu umarmen.
# ausgrabung | dino | trex | Die Ausgrabung | 20 | da | r | 0-4 | eine große Schüssel mit Sand oder Reis, fünf kleine Dinge, Löffel und Pinsel | vorsichtig arbeiten | s_frueher,al_werken | Ganz vorsichtig, da liegt etwas!
- Einer versteckt fünf kleine Dinge tief im Sand oder Reis.
- Der Forscher gräbt mit Löffel und Pinsel, ohne etwas umzustoßen.
- Ratet bei jedem Stück, was es ist, bevor es ganz zu sehen ist.
- Legt alle Funde aus und erfindet, welches Tier das einmal war.
# frueher | dino | sauropod | Als du klein warst | 10 | du | r | 1-6 | | früher und heute vergleichen | s_frueher,s_technik,s_medien,p_fakt | Gab es damals schon Handys? Oder Dinos?
- Das Kind nennt fünf Dinge von heute.
- Es rät, welche es schon gab, als der Erwachsene klein war.
- Der Erwachsene löst auf und erzählt, was man damals gemacht hat.
- Erzählt euch etwas, das früher besser war, und etwas, das heute besser ist.
# weitsprung | australien | kangaroo | Weit, weiter, Känguru | 10 | da | w | 1-6 | ein Maßband, Papier und Stift | messen und ordnen | m_compare,m_sortnum,m_units,m_mean,m_data | Wie viele Sprünge braucht ihr für ein Känguru?
- Zieht eine Startlinie und springt aus dem Stand, so weit ihr könnt.
- Messt jeden Sprung und schreibt ihn auf. Jeder springt dreimal.
- Ordnet alle Sprünge vom kürzesten zum weitesten.
- Ein Riesenkänguru schafft über acht Meter. Wie viele eurer Sprünge sind das?
# koala | australien | koala | Der Koala lässt nicht los | 5 | d | w | 0-2 | | Kraft und Nähe | | Der Erwachsene ist der Baum.
- Das Kind setzt sich auf den Fuß des Erwachsenen und hält sich am Bein fest.
- Der Baum läuft langsam durch die Wohnung.
- Im Wind wackelt der Baum. Der Koala hält sich gut fest.
- Zum Schluss bekommt der Koala eine lange Umarmung.
# versteinert | australien | lizard | Versteinert | 10 | d | w | 0-6 | Musik | schnell reagieren | al_fit | Die Echse in der Sonne bewegt sich nicht.
- Macht Musik an und tanzt.
- Stoppt die Musik, werdet ihr sofort zu Stein.
- Wer sich bewegt, denkt sich die nächste Tanzart aus: wie ein Roboter, wie Wackelpudding.
- Beim letzten Mal tanzt ihr zusammen.
# wechsellesen | australien | koala | Satz für Satz | 10 | du | r | 1-6 | ein Buch | flüssig lesen | d_lesen,d_blitz,d_satzdetektiv,d_wortbild,f_lecture,p_lesen | Zusammen liest es sich leichter.
- Setzt euch gemütlich nebeneinander und sucht eine Seite aus.
- Der Erwachsene liest einen Satz, das Kind den nächsten.
- Liest der Erwachsene ein Wort falsch, ruft das Kind „Stopp!“. Macht das dreimal mit Absicht.
- Erzählt euch am Ende in einem Satz, was passiert ist.
+ Beim Stocken hilft der Erwachsene sofort. So bleibt es schön.
# wuerfel | australien | kangaroo | Beutelwürfeln | 10 | du | r | 1-5 | zwei Würfel | plus und mal üben | m_tables,m_addsub,m_wuerfel,a_chance,m_evenodd | Zwei Würfel, ein Ergebnis. Wer ruft es zuerst?
- Würfelt mit beiden Würfeln. Bis Klasse 2 rechnet ihr plus, danach mal.
- Wer das Ergebnis zuerst sagt, bekommt einen Punkt.
- Spielt bis zehn Punkte. Der Erwachsene zählt vorher leise bis drei.
- Überlegt: Welches Ergebnis kommt am häufigsten? Würfelt zwanzigmal und prüft es.
# wuestenuhr | australien | camel | Die Uhr aus Armen | 10 | d | l | 1-5 | | die Uhr lesen | m_clock,m_zeitspanne,f_heure,s_kalender,a_zeit | In der Wüste gibt es keine Uhr. Dann seid ihr eben eine.
- Ein Arm ist der kurze Zeiger, der andere der lange. Eine geballte Faust zeigt, welcher der kurze ist.
- Einer sagt eine Uhrzeit, zum Beispiel „drei Uhr“. Der andere stellt sie mit den Armen.
- Nehmt danach „halb vier“ und „Viertel nach fünf“.
- Zeigt euch die Uhrzeit, zu der ihr aufsteht, esst und schlafen geht.
+ Stellt euch nebeneinander, nicht gegenüber. Sonst ist die Uhr gespiegelt.
# bienentanz | insekt | bee | Der Bienentanz | 10 | da | l | 0-6 | ein kleines Ding | etwas ohne Worte zeigen | s_tierleben,x_code | Bienen sagen sich mit einem Tanz, wo die Blumen sind.
- Einer versteckt etwas und verrät nicht, wo.
- Dann tanzt er: in die richtige Richtung wackeln, schnell heißt nah, langsam heißt weit.
- Der andere sucht und darf summen.
- Erfindet zusammen ein neues Zeichen für „oben“ und „unten“.
# punkte | insekt | ladybug | Zwei gleiche Flügel | 10 | d | r | 0-3 | Papier, Stift und zwanzig Knöpfe | verdoppeln und halbieren | m_double,m_decompose,m_evenodd,m_umkehr,v_zaehl,v_dazu | Auf jeden Flügel gehören gleich viele Punkte.
- Zeichnet einen großen Marienkäfer mit zwei Flügeln.
- Einer legt Knöpfe auf den linken Flügel, der andere genauso viele auf den rechten.
- Wie viele sind es zusammen? Zählt nach.
- Jetzt andersherum: Nehmt acht Knöpfe und verteilt sie gerecht. Klappt es auch mit sieben?
# ameisen | insekt | ant | Die Ameisenstraße | 10 | da | l | 0-6 | fünf leichte Dinge | zusammenarbeiten | | Allein zu schwer, zusammen ganz leicht.
- Legt fünf leichte Dinge auf eine Seite des Zimmers.
- Tragt jedes Ding zusammen auf die andere Seite. Jeder nimmt nur einen Finger.
- Fällt es herunter, geht ihr zurück zum Anfang.
- Beim letzten Ding sagt keiner ein Wort.
# schneckenpost | insekt | snail | Schneckenpost | 5 | du | r | 0-5 | | Buchstaben spüren | d_schreib,v_buchst,v_schwung,d_spiegel,d_anlaut,d_rechtschreibung | Die langsamste Post der Welt kommt auf dem Rücken an.
- Einer setzt sich mit dem Rücken zum anderen.
- Der andere malt langsam mit dem Finger etwas darauf: eine Form, einen Buchstaben oder eine Zahl.
- Wer sitzt, rät, was es ist.
- Ältere schreiben ganze Wörter. Dann tauscht ihr.
# kleckse | insekt | butterfly | Schmetterlinge aus Klecksen | 15 | d | r | 0-5 | Papier und Wasserfarben | Spiegelbilder verstehen | m_symmetrie,m_shapes,v_form | Zusammenklappen, aufklappen, staunen.
- Faltet ein Blatt in der Mitte und klappt es wieder auf.
- Tupft auf eine Seite dicke, nasse Farbkleckse.
- Klappt das Blatt zu und streicht fest darüber.
- Klappt es auf. Was seht ihr? Malt Fühler und Augen dazu.
# flamingo | voliere | flamingo | Auf einem Bein | 5 | dau | w | 0-6 | | zählen in drei Sprachen | f_zahlen,l_zuelen,l_zuelen2,v_lbzuel,al_fit | Flamingos schlafen sogar so.
- Stellt euch auf ein Bein und zählt laut bis zehn.
- Wechselt das Bein und zählt auf Französisch.
- Wechselt wieder und zählt auf Luxemburgisch.
- Wer schafft es mit geschlossenen Augen?
# flieger | voliere | eagle | Die Flieger-Meisterschaft | 20 | da | l | 0-6 | Papier | ausprobieren und verbessern | p_versuch,m_units,s_technik,p_daten,al_werken | Wie fliegt er weiter?
- Jeder faltet einen Papierflieger.
- Werft jeden dreimal und messt den weitesten Flug in Schritten.
- Ändert nur eine Sache: Flügel schmaler, Nase schwerer oder Kanten nach oben.
- Werft noch einmal. Hat die Änderung geholfen?
+ Warum nur eine Sache? Sonst wisst ihr nicht, woran es lag.
# zwanzigfragen | voliere | owl | Zwanzig Fragen | 5 | dau | r | 1-6 | | klug fragen | s_tierklasse,s_tierfakt,x_schluss,s_nahrung,x_zahl,d_oberbegriff | Eine kluge Eule fragt zuerst das Wichtigste.
- Einer denkt sich ein Tier aus.
- Der andere stellt Fragen, auf die man mit Ja oder Nein antworten kann.
- Fragt zuerst nach großen Gruppen: „Hat es Federn?“, nicht gleich „Ist es ein Spatz?“
- Wie viele Fragen braucht ihr? Tauscht dann.
# brieftaube | voliere | dove | Die Brieftaube | 10 | d | r | 2-6 | Papier und Stift | kurze Texte schreiben | d_satzbau,d_rechtschreibung,d_satzzeichen,d_gross,d_zeitform | Eine geheime Nachricht ist unterwegs.
- Jeder schreibt dem anderen einen kurzen, netten Brief. Zwei Sätze reichen.
- Faltet ihn klein und versteckt ihn, wo der andere ihn heute noch findet.
- Gebt einen Hinweis, aber verratet nicht alles.
- Lest ihn erst, wenn ihr ihn gefunden habt.
+ Rechtschreibfehler sind hier egal. Hauptsache, es freut sich jemand.
`);
