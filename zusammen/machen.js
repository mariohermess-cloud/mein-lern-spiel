/* Lern-Zoo, „Zusammen“: Selber machen und draußen. Versuche, Kochen, Basteln, Zaubern, Messen und Bauen, Schattentheater, Küchen-Orchester. Alle selbst geschrieben.
   Aufbau wie in spiele.js, der Kopf hat zwei Felder mehr:  … | Satz zum Anlocken | Art | Wetter
   Art: v Versuch, k Kochen, b Basteln, z Zaubern, m Messen und Bauen, t Schattentheater, o Orchester.  Wetter: r Regen, s Schnee, h Hitze, leer = egal.
   ! = was der Erwachsene macht oder worauf er achtet (Herd, Messer, Allergene).  + = Tipp; beginnt er mit „Warum …?“, kommt er erst beim letzten Schritt.
   % = was danach noch dauert, steht hinter der Zeit.   = Zutaten für zwei, mit ; getrennt, Menge zuerst: gerade Zahlen, damit es auch für drei und fünf aufgeht.  ~ Rhythmus zum Schritt darüber: x laut, o leise, . Pause, je eine Achtel.
   Im Wochenweg kommen diese Ideen nur, wenn ihr sie selbst aussucht.  Ids nie ändern, sie stehen im Album.  Prüfen: node tools/zusammen-pruefen.mjs */
"use strict";
zuLies(`
# pfeffer | insekt | ant | Der Pfeffer flieht | 5 | d | l | 0-6 | ein Teller Wasser, Pfeffer, Spülmittel | vermuten und prüfen | p_versuch,p_erklaer,s_stoffe | Ein Tropfen, und alle Krümel rennen weg. | v |
- Füllt einen Teller mit Wasser. Streut Pfeffer darauf, bis er überall schwimmt.
- Tippt mit dem Finger hinein. Passiert etwas?
- Ratet: Was macht der Pfeffer, wenn Spülmittel am Finger ist?
- Gebt einen Tropfen Spülmittel auf den Finger und tippt in die Mitte.
+ Warum flieht der Pfeffer? Wasser hat oben eine gespannte Haut. Spülmittel macht sie in der Mitte schwach. Der Rest zieht sich zum Rand zurück und nimmt den Pfeffer mit.
! Pfeffer nicht einatmen und nicht in die Augen reiben. Danach Hände waschen.
# schwebeei | meer | seahorse | Das schwebende Ei | 10 | d | r | 1-6 | zwei Gläser Wasser, ein rohes Ei, Salz, ein Löffel | vermuten und prüfen | p_versuch,p_erklaer,m_compare,s_stoffe | Dasselbe Ei, einmal unten und einmal oben. | v |
- Füllt beide Gläser halb voll mit Wasser. Rührt in eines sechs Teelöffel Salz, bis man es kaum noch sieht.
- Ratet: In welchem Glas geht das Ei unter?
- Legt das Ei mit dem Löffel erst in das eine Glas, dann in das andere.
- Gießt langsam Leitungswasser auf das Salzwasser. Schafft ihr es, dass das Ei in der Mitte schwebt?
+ Warum schwimmt es im Salzwasser? Ein Glas Salzwasser ist schwerer als ein Glas Leitungswasser. Schweres Wasser trägt besser. Darum schwimmst du auch im Meer leichter.
! Das rohe Ei nach dem Versuch nicht mehr essen. Danach Hände waschen.
# rotkohl | dschungel | poisonfrog | Zaubersaft aus Rotkohl | 30 | d | r | 2-6 | Rotkohl, heißes Wasser, drei Gläser, ein Löffel, Essig, Backnatron | vermuten und beobachten | p_versuch,s_stoffe,p_beobachten | Ein Saft, drei Farben. | v |
% mit Abkühlen
- Der Erwachsene gießt heißes Wasser auf klein geschnittenen Rotkohl. Wartet, bis es lila und abgekühlt ist.
- Verteilt den Saft auf drei Gläser. Das erste bleibt, wie es ist.
- Ratet die Farbe, dann gebt Essig in das zweite Glas.
- Ratet wieder, dann rührt einen halben Löffel Backnatron in das dritte.
- Stellt die drei Gläser nebeneinander. Welche Farben habt ihr gemacht?
+ Warum ändert sich die Farbe? Der Farbstoff im Rotkohl zeigt an, ob etwas sauer ist. Saures macht ihn rot, Natron macht ihn blau bis grün.
! Messer und heißes Wasser übernimmst du. Den Saft nicht trinken, er macht Flecken.
# vulkan | dino | trex | Der Vulkan bricht aus | 15 | da | w | 0-6 | ein kleines Glas, ein Backblech, Alufolie oder Sand, ein Löffel, Backnatron, Essig, Spülmittel | vermuten und prüfen | p_versuch,s_stoffe,p_erklaer | Alle Dinos in Deckung! | v |
- Stellt das Glas auf das Backblech. Baut aus Alufolie oder Sand einen Berg darum.
- Gebt zwei Löffel Backnatron und einen Spritzer Spülmittel in das Glas.
- Ratet: Was passiert, wenn Essig dazukommt?
- Gießt einen Schluck Essig hinein und geht einen Schritt zurück.
- Ändert nur eine Sache und probiert es noch einmal.
+ Warum schäumt es? Essig und Natron bilden zusammen ein Gas. Das sind viele kleine Blasen. Das Spülmittel hält sie fest, und der Schaum quillt heraus.
! Essig brennt in den Augen. Das Glas nie verschließen.
# wanderwasser | voliere | peacock | Wasser auf Wanderschaft | 15 | d | r | 0-6 | drei Gläser, Küchenpapier, Wasserfarbe | Geduld und beobachten | p_beobachten,p_versuch,s_pflanze,d_geschichte | Kann Wasser bergauf laufen? | v |
% dann etwa eine Stunde warten
- Stellt drei Gläser in eine Reihe. Füllt das linke mit gelbem und das rechte mit blauem Wasser. Das mittlere bleibt leer.
- Faltet zwei Blätter Küchenpapier zu Streifen. Jeder Streifen führt von einem vollen Glas in das leere.
- Ratet: Was ist in einer Stunde im mittleren Glas?
- Schaut alle zehn Minuten kurz vorbei und erzählt, wie weit das Wasser ist.
- Welche Farbe ist in der Mitte entstanden?
+ Warum läuft das Wasser hoch? Im Papier sind winzige Lücken. Darin klettert das Wasser von allein. Das hilft auch den Pflanzen, Wasser nach oben zu bringen.
# eisangeln | polar | narwhal | Eis angeln | 10 | d | r | 0-6 | Eiswürfel, ein Glas Wasser, ein Faden, Salz | vermuten und prüfen | p_versuch,s_stoffe,m_thermo | Ein Eiswürfel an der Angel, ganz ohne Knoten. | v | s
- Legt einen Eiswürfel in das Glas Wasser.
- Versucht, ihn nur mit dem Faden herauszuholen. Knoten sind verboten.
- Legt den Faden auf das Eis und streut etwas Salz darüber.
- Zählt langsam bis sechzig. Zieht dann vorsichtig.
+ Warum klebt der Faden? Salz lässt das Eis außen schmelzen. Dabei wird es noch kälter, und das dünne Wasser friert um den Faden wieder fest.
# trockenpapier | teich | otter | Trocken unter Wasser | 5 | d | l | 0-6 | eine Schüssel Wasser, ein Glas, ein Papiertaschentuch | vermuten und prüfen | p_versuch,p_erklaer,s_stoffe | Ein Taschentuch taucht und wird nicht nass. | v |
- Knüllt das Taschentuch zusammen und drückt es fest unten in das Glas.
- Ratet: Wird es nass, wenn das Glas taucht?
- Dreht das Glas um und drückt es gerade nach unten ins Wasser.
- Zieht es gerade wieder heraus und fühlt das Taschentuch.
- Taucht es noch einmal und kippt es unter Wasser ein wenig. Was steigt auf?
+ Warum bleibt es trocken? Das Glas ist nicht leer, es ist voll Luft. Die Luft lässt das Wasser nicht hinein, bis ihr sie beim Kippen hinauslasst.
# rosinentanz | meer | jellyfish | Der Tanz der Rosinen | 5 | d | l | 0-4 | ein Glas Sprudelwasser, fünf Rosinen | genau beobachten | p_beobachten,p_erklaer,s_stoffe | Hinauf, hinunter und wieder hinauf. | v |
- Gießt Sprudel in ein durchsichtiges Glas.
- Ratet: Was machen die Rosinen darin?
- Werft fünf Rosinen hinein und schaut ganz genau hin.
- Zählt, wie oft eine Rosine in einer Minute nach oben kommt.
+ Warum tanzen sie? An den Falten der Rosine sammeln sich Blasen und ziehen sie hoch. Oben platzen die Blasen, und sie sinkt wieder.
! An Rosinen können sich kleine Kinder verschlucken.
# milchfarben | hof | cow | Die bunte Milch | 10 | d | r | 0-6 | ein Teller Milch, Lebensmittelfarbe, Spülmittel, ein Wattestäbchen | vermuten und beobachten | p_versuch,p_beobachten,v_farbe | Farben, die von allein loslaufen. | v |
- Gießt so viel Milch auf einen Teller, dass der Boden bedeckt ist.
- Tropft drei oder vier Farben in die Mitte. Nicht umrühren!
- Taucht das Wattestäbchen in Spülmittel. Ratet, was gleich passiert.
- Tippt damit mitten in die Farben und haltet still.
+ Warum laufen die Farben? In der Milch ist Fett. Das Spülmittel stürzt sich auf das Fett, und dabei kommt die ganze Milch in Bewegung.
! Die Milch danach wegschütten. Lebensmittelfarbe macht Flecken.
# salzstern | polar | penguin | Kristalle wachsen lassen | 15 | d | r | 1-6 | Salz, warmes Wasser, ein Glas, ein Löffel, ein flacher dunkler Teller, Papier und Stift | Geduld und beobachten | p_beobachten,s_stoffe,d_geschichte | Heute säen, übermorgen glitzern sie. | v |
% dann ein paar Tage warten
- Rührt Salz in ein halbes Glas warmes Wasser, bis sich nichts mehr auflöst.
- Gießt nur das klare Wasser dünn auf den dunklen Teller.
- Stellt ihn auf die Fensterbank. Malt auf, wie er morgen aussehen könnte.
- Schaut ein paar Tage lang jeden Tag nach. Welche Form haben die Kristalle?
+ Warum bleibt das Salz da? Das Wasser geht als Dampf in die Luft, das Salz kann das nicht. Es setzt sich ordentlich aneinander, darum sind die Kristalle eckig.
# trinkblume | insekt | bee | Die Blume trinkt Farbe | 10 | d | r | 0-6 | eine weiße Blume oder ein Stück Sellerie mit Blättern, ein Glas Wasser, Lebensmittelfarbe, ein Messer | Geduld und beobachten | s_pflanze,p_beobachten,s_entwicklung | Morgen früh ist sie bunt. | v |
% dann bis morgen warten
- Färbt das Wasser im Glas ganz kräftig.
- Der Erwachsene schneidet den Stiel unten frisch an. Stellt die Blume hinein.
- Ratet: Wo kommt die Farbe zuerst an?
- Schaut heute Abend und morgen früh nach.
+ Warum wird sie bunt? Im Stiel sind feine Röhren. Durch sie zieht die Pflanze Wasser bis in die Blüte, und die Farbe fährt mit.
! Den Stiel schneidest du. Lebensmittelfarbe macht Flecken.
# luftballon | voliere | swan | Der Ballon zieht an | 5 | d | l | 1-6 | ein Luftballon, Papier, ein Wollpullover | vermuten und prüfen | p_versuch,s_material,p_erklaer | Ein Ballon, der Haare zu Berge stehen lässt. | v |
- Reißt Papier in ganz kleine Schnipsel. Pustet den Ballon auf und knotet ihn zu.
- Haltet ihn über die Schnipsel. Passiert etwas?
- Reibt ihn zwanzigmal am Pullover und probiert es wieder.
- Haltet ihn über die Haare des anderen und neben einen dünnen Wasserstrahl.
+ Warum zieht er an? Beim Reiben lädt sich der Ballon elektrisch auf. Dann zieht er leichte Dinge an. Ein Gewitter entsteht so ähnlich, nur viel größer.
! Ballonreste gleich wegräumen, kleine Kinder können daran ersticken.
# pfuetze | teich | frog | Die Pfütze verschwindet | 10 | a | r | 0-5 | Straßenkreide | messen und beobachten | p_beobachten,s_stoffe,m_compare | Wohin geht die Pfütze, wenn die Sonne kommt? | v | r
% dann immer wieder nachsehen
- Sucht nach dem Regen eine Pfütze auf dem Pflaster, weg von der Straße.
- Malt mit Kreide genau um ihren Rand.
- Ratet: Wo ist der Rand in einer Stunde?
- Kommt wieder und malt einen neuen Rand. Macht das, bis sie weg ist.
- Springt zum Schluss in eine andere Pfütze. Das gehört dazu.
+ Warum verschwindet sie? Ein Teil versickert, der Rest geht als unsichtbarer Dampf in die Luft. Daraus werden irgendwann wieder Wolken.
# eisrennen | savanne | camel | Das Eiswürfel-Rennen | 15 | da | l | 0-6 | zwei gleiche Eiswürfel je Person, kleine Teller | vermuten und prüfen | p_versuch,s_stoffe,m_zeitspanne | Wer hat zuerst nur noch Wasser? | v | h
- Jeder bekommt zwei Eiswürfel. Der erste soll schnell schmelzen, der zweite lange halten.
- Überlegt euch gute Plätze: Sonne, Schatten, eine Socke, die Hand.
- Ratet, welcher Würfel gewinnt.
- Schaut alle fünf Minuten nach.
- Wer hatte den besten Platz zum Kühlhalten?
+ Warum hilft die Socke? Sie hält die warme Luft draußen. Ein Pullover macht nicht warm, er lässt Wärme nur schlecht durch, in beide Richtungen.
# pfannkuchen | hof | chicken | Pfannkuchen für alle | 30 | d | l | 1-6 | die Zutaten, etwas Öl, Küchenwaage, Messbecher, eine Schüssel, eine Pfanne | Mengen umrechnen | a_rezept,m_ratio,m_tables,m_double,m_units,al_essen | Wie viele Eier braucht ihr für die ganze Familie? | k |
= 120 g Mehl; 240 ml Milch; 2 Eier; 2 Prisen Salz
- Rechnet die Mengen für alle aus, die mitessen. Dann schaut nach, ob es stimmt.
- Wiegt das Mehl ab. Verrührt es mit Milch, Eiern und Salz, bis nichts mehr klumpt.
- Lasst den Teig zehn Minuten stehen. Deckt inzwischen den Tisch.
- Der Erwachsene backt die Pfannkuchen in etwas Öl. Das Kind sagt, wann sie goldbraun sind.
- Teilt gerecht. Bleibt einer übrig, wird er geteilt.
! Am Herd bleibst du dabei. Enthält Weizen, Milch und Ei.
# obstsalat | dschungel | monkey | Obstsalat nach Affenart | 20 | d | r | 0-6 | das Obst, ein Brett, ein Messer, eine Schüssel | zählen und schneiden | m_count,m_double,a_rezept,al_essen,m_fracvis | Jedes Stück so groß wie ein Affenbissen. | k |
= 2 Äpfel; 2 Bananen; 2 Mandarinen; 2 Löffel Zitronensaft
- Rechnet aus, wie viel Obst ihr für alle braucht.
- Wascht die Äpfel. Schält Bananen und Mandarinen. Wie viele Stücke hat eine Mandarine?
- Schneidet das Obst klein. Bananen schafft ein Kind mit einem Buttermesser.
- Mischt alles mit dem Zitronensaft.
- Zählt beim Essen, wie viele Farben auf dem Löffel sind.
+ Warum Zitronensaft? Apfel und Banane werden an der Luft braun. Die Säure bremst das.
! Den Apfel schneidest du. Prüft vorher, ob alle das Obst vertragen.
# pizzagesicht | savanne | lion | Brot mit Gesicht | 20 | d | l | 0-6 | die Zutaten, Küchenwaage, ein Backblech | planen und gestalten | a_rezept,m_double,m_tables,al_essen,m_symmetrie | Heute wird ein Löwe gegessen. | k |
= 4 Scheiben Brot; 4 Löffel Tomatensoße; 80 g geriebener Käse; 2 Handvoll Gemüse
- Rechnet aus, wie viele Brote ihr für alle braucht.
- Der Erwachsene stellt den Ofen auf 200 Grad. Streicht Tomatensoße auf die Brote.
- Legt Gesichter: Käse als Mähne, Gemüse als Augen, Nase und Mund.
- Der Erwachsene schiebt sie für etwa zehn Minuten in den Ofen.
- Erratet, welches Gesicht von wem ist, bevor es gegessen wird.
! Ofen und heißes Blech übernimmst du. Enthält Weizen und Milch.
# stampf | hof | pig | Gestampfte Gromperen | 45 | d | r | 0-6 | die Zutaten, Küchenwaage, Messbecher, ein Messer, ein Topf, ein Stampfer | abwiegen und umrechnen | a_rezept,m_units,m_ratio,m_double,al_essen,l_vokabel | So heißen Kartoffeln auf Luxemburgisch. | k |
= 600 g Kartoffeln; 120 ml Milch; 20 g Butter; 2 Prisen Salz
- Rechnet die Mengen für alle aus. Schätzt erst, wie viele Kartoffeln das sind, und wiegt dann nach.
- Wascht und schält die Kartoffeln. Der Erwachsene schneidet sie in gleich große Stücke.
- Der Erwachsene kocht sie etwa zwanzig Minuten und gießt das Wasser ab.
- Gebt Milch, Butter und Salz dazu. Stampft abwechselnd, jeder zehnmal.
- Baut auf dem Teller einen Berg mit einem See. Ein Löffel Butter oder Soße reicht dafür.
+ Warum gleich große Stücke? Große Stücke brauchen länger. Sind alle gleich groß, werden alle zusammen weich.
! Kochen und Abgießen machst du. Enthält Milch.
# haferkugeln | wald | chipmunk | Haferkugeln rollen | 20 | d | r | 0-6 | die Zutaten, eine Küchenwaage, eine Schüssel | abmessen und teilen | a_rezept,m_division,m_units,m_double,al_essen | Ein Vorrat wie beim Eichhörnchen, nur leckerer. | k |
% dann eine halbe Stunde kühlen
= 80 g zarte Haferflocken; 40 g weiche Butter; 2 Löffel Honig; 2 Löffel Kakao
- Rechnet die Mengen für alle aus.
- Wiegt ab und knetet alles mit den Händen zu einem Teig.
- Rollt Kugeln, so groß wie eine Walnuss. Wie viele werden es?
- Teilt sie gerecht auf. Was macht ihr mit dem Rest?
- Stellt sie eine halbe Stunde kalt, dann halten sie besser zusammen.
! Honig ist nichts für Babys unter einem Jahr. Enthält Hafer und Milch.
# gemuesesuppe | wald | rabbit | Die Hasensuppe | 45 | d | r | 1-6 | die Zutaten, ein Messbecher, ein Brett, ein Messer, ein Topf | planen und umrechnen | a_rezept,a_zeit,m_tables,m_units,s_ablauf,al_essen | Was ein Hase kochen würde, wenn er könnte. | k |
= 4 Möhren; 2 Kartoffeln; 2 Stangen Lauch; 600 ml Gemüsebrühe
- Rechnet die Mengen für alle aus. Überlegt, wann ihr anfangen müsst, damit ihr pünktlich esst.
- Wascht und schält das Gemüse. Der Erwachsene schneidet die harten Stücke.
- Gebt alles in den Topf mit der Brühe. Der Erwachsene kocht es etwa zwanzig Minuten.
- Probiert ein Stück Möhre. Ist es weich, ist die Suppe fertig.
- Gebt ihr einen Namen, der auf einer Speisekarte stehen könnte.
! Messer und Herd übernimmst du. In Gemüsebrühe ist oft Sellerie.
# joghurteis | polar | seal | Eis wie am Südpol | 10 | d | l | 0-6 | die Zutaten, Küchenwaage, kleine Becher, Löffel, eine Gabel, ein Gefrierfach | abmessen und Geduld | a_rezept,m_double,m_zeitspanne,s_stoffe,al_essen | Heute rühren, später schlecken. | k | h
% dann vier Stunden im Gefrierfach
= 200 g Joghurt; 100 g Beeren; 2 Löffel Honig
- Rechnet die Mengen für alle aus.
- Zerdrückt die Beeren mit einer Gabel. Rührt Joghurt und Honig dazu.
- Füllt alles in kleine Becher und steckt in jeden einen Löffel.
- Stellt sie ins Gefrierfach. Rechnet aus, wie spät es in vier Stunden ist.
- Haltet den Becher kurz unter warmes Wasser, dann löst sich das Eis.
! Honig ist nichts für Babys unter einem Jahr. Enthält Milch.
# wraps | australien | kangaroo | Der gefüllte Beutel | 15 | d | l | 0-6 | die Zutaten, ein Brett, eine Reibe | Reihenfolge und Mengen | a_rezept,s_ablauf,m_double,m_combi,al_essen | Was steckt im Känguru-Beutel? | k |
= 2 weiche Fladen; 4 Löffel Frischkäse; 2 Möhren; 2 Handvoll Salat
- Rechnet die Mengen für alle aus.
- Streicht Frischkäse auf die Fladen. Lasst am Rand zwei Finger breit frei.
- Raspelt die Möhren. Verteilt sie mit dem Salat.
- Klappt unten ein Stück hoch und rollt alles fest ein. Fertig ist der Beutel.
- Jeder erfindet noch eine eigene Füllung. Wie viele verschiedene Beutel gibt es?
! Beim Raspeln auf die Finger achten. Enthält Weizen und Milch.
# rolleule | voliere | owl | Die Eule aus der Papprolle | 15 | d | r | 0-4 | eine leere Papprolle, Papier, Stifte, Schere, Kleber | basteln nach Plan | al_werken,s_ablauf,m_shapes,m_symmetrie | Aus Abfall wird ein Nachtvogel. | b |
- Drückt die Rolle oben von zwei Seiten nach innen. Schon hat die Eule zwei Ohren.
- Malt die Rolle braun an oder beklebt sie mit Papier.
- Schneidet zwei große Kreise und zwei kleine für die Augen aus. Ein Dreieck wird der Schnabel.
- Schneidet zwei gleiche Flügel und klebt alles an.
- Gebt ihr einen Namen und einen Platz, von dem sie alles sieht.
! Bei kleinen Kindern schneidest du.
# eierkroete | teich | turtle | Die Schildkröte aus dem Eierkarton | 20 | d | r | 0-4 | ein Eierkarton, grüne Farbe, Papier, Schere, Kleber | basteln nach Plan | al_werken,m_symmetrie,s_muell,s_ablauf | Im Eierkarton wohnen lauter kleine Panzer. | b |
- Schneidet eine Mulde aus dem Eierkarton. Umgedreht ist sie ein Panzer.
- Malt den Panzer grün an und lasst ihn trocknen.
- Schneidet aus Papier einen Kopf, vier Beine und einen kleinen Schwanz.
- Klebt alles unter den Panzer. Malt ein Muster darauf, das links und rechts gleich ist.
! Bei kleinen Kindern schneidest du.
# kartonraupe | insekt | caterpillar | Die lange Raupe | 20 | d | r | 0-3 | ein Eierkarton, Farbe, Wolle oder Papierstreifen, Schere, Kleber | Muster und Reihen | al_werken,v_muster,m_pattern,v_farbe | Sechs Buckel, zwei Fühler und ganz viel Hunger. | b |
- Schneidet eine lange Reihe aus dem Eierkarton. Jeder Buckel ist ein Stück Raupe.
- Denkt euch ein Muster aus, zum Beispiel rot, gelb, rot, gelb.
- Malt die Buckel in diesem Muster an.
- Klebt vorn zwei Fühler an und malt ein Gesicht.
- Erzählt, was die Raupe heute schon alles gefressen hat.
! Bei kleinen Kindern schneidest du.
# klammerkroko | savanne | crocodile | Das Klammer-Krokodil | 15 | d | l | 0-5 | eine Wäscheklammer aus Holz, grünes Papier, Stift, Schere, Kleber | genau arbeiten | al_werken,m_shapes,s_technik,s_ablauf | Es beißt, aber nur in Zettel. | b |
- Malt ein Krokodil auf grünes Papier, ungefähr so lang wie zwei Wäscheklammern.
- Schneidet es aus. Trennt dann das Maul: obere Hälfte und untere Hälfte.
- Klebt die obere Hälfte auf die obere Seite der Klammer, die untere darunter.
- Lasst es trocknen. Drückt hinten, dann geht das Maul auf.
- Lasst es eine nette Nachricht für jemanden festhalten.
! Bei kleinen Kindern schneidest du.
# steinkaefer | insekt | ladybug | Die Steinkäfer | 20 | da | r | 0-6 | glatte Steine, Farbe, ein Pinsel | gestalten und verdoppeln | al_werken,m_double,m_evenodd,m_symmetrie | Jeder Stein hat schon die richtige Form. | b |
- Sucht glatte, runde Steine. Wascht sie und lasst sie trocknen.
- Malt sie rot an, vorn einen schwarzen Kopf.
- Malt in der Mitte einen Strich. Auf beide Seiten kommen gleich viele Punkte.
- Einer nennt die Punkte auf einer Seite, der andere sagt, wie viele es zusammen sind.
- Setzt einen Käfer dorthin, wo ihn jemand findet und sich freut.
# handpfau | voliere | peacock | Der Hände-Pfau | 20 | d | r | 0-3 | buntes Papier, Stift, Schere, Kleber | gestalten und vergleichen | al_werken,v_gross,m_compare,v_koerper | Sein Rad besteht aus euren Händen. | b |
- Umfahrt eure Hände mit dem Stift, große und kleine, jede auf einer anderen Farbe.
- Schneidet die Hände aus. Legt sie der Größe nach hin.
- Klebt sie wie einen Fächer auf ein Blatt, die größten nach hinten.
- Schneidet aus blauem Papier einen Körper und klebt ihn in die Mitte.
- Schreibt das Datum darauf. Nächstes Jahr vergleicht ihr, wie viel eure Hände gewachsen sind.
! Bei kleinen Kindern schneidest du.
# zeitungsdino | dino | sauropod | Der Zeitungs-Dino | 45 | d | w | 2-6 | viele alte Zeitungen, Klebeband, ein Maßband | bauen und ausprobieren | al_werken,s_technik,m_koerper,p_versuch | Je länger der Hals, desto wackliger der Dino. | b |
- Rollt Zeitungen zu festen Stangen und klebt sie zu. Vier dicke Stangen werden die Beine.
- Knüllt Zeitungen zu einem Bauch und umwickelt ihn mit Klebeband.
- Klebt die Beine an. Steht er? Wenn nicht: Was hilft ihm?
- Jetzt kommen Hals und Schwanz dran. Haltet sie im Gleichgewicht.
- Messt ihn. Wie oft passt er in einen echten Langhals von 20 Metern?
+ Warum braucht er einen langen Schwanz? Der Hals zieht ihn nach vorn. Der Schwanz zieht nach hinten und hält dagegen, wie bei einer Wippe.
# futterglocke | wald | blackbird | Futter für die Vögel | 30 | d | r | 1-6 | Kokosfett, Vogelfutter oder Sonnenblumenkerne, eine Küchenwaage, ein Topf, ein Becher, eine Schnur | abwiegen und helfen | s_nahrung,m_units,s_stoffe,pet_wissen | Im Winter freut sich jeder Schnabel. | b | s
% dann hart werden lassen
- Wiegt gleich viel Fett und Körner ab.
- Der Erwachsene lässt das Fett bei kleiner Hitze schmelzen und rührt die Körner hinein. Wartet, bis es nur noch lauwarm ist.
- Hängt ein Ende der Schnur bis auf den Boden des Bechers, das andere schaut oben lang heraus. Füllt die Masse ein.
- Lasst alles kalt und hart werden. Zieht den Becher ab.
- Hängt es an einen Ast, den Katzen nicht erreichen. Wer kommt zuerst?
! Mit dem heißen Fett arbeitest nur du. Bitte kein Salz und kein Speck, das vertragen Vögel nicht.
# wassermaler | savanne | elephant | Malen mit Wasser | 10 | a | r | 0-3 | ein Eimer Wasser, dicke Pinsel | schreiben und malen | d_schreib,v_schwung,v_buchst,s_stoffe | Ein Bild, das die Sonne wieder wegwischt. | b | h
- Malt mit Wasser auf warme Steine oder eine Mauer. Der Pinsel ist der Rüssel.
- Schreibt euren Namen ganz groß.
- Einer malt ein Tier. Der andere errät es, bevor es trocken ist.
- Was verschwindet zuerst, dünne oder dicke Striche?
# schneetier | polar | polarbear | Ein Tier aus Schnee | 30 | a | w | 0-6 | Handschuhe | bauen und planen | al_werken,m_koerper,s_lebensraum,al_fit | Einen Schneemann kann jeder. | b | s
- Überlegt euch ein Tier, das liegen oder sitzen kann. Das hält besser.
- Rollt große Kugeln für den Körper und schiebt sie zusammen.
- Formt Kopf, Ohren und Pfoten. Klopft den Schnee fest.
- Sucht Steine, Zweige und Blätter für Augen und Fell.
- Ratet: Wie viele Tage steht es noch?
# dreizauber | wald | fox | Immer kommt drei heraus | 5 | dau | l | 2-6 | | Rechnen in Schritten | m_kette,m_orderops,m_division,m_addsub,x_zahl | Ich weiß, welche Zahl du hast! | z |
- Übt den Trick erst zu zweit. Dann verblüfft das Kind jemanden damit.
- Sag: Denk dir eine Zahl bis zehn. Zähle fünf dazu und verdopple das Ergebnis.
- Sag: Zieh vier ab und teile durch zwei.
- Sag: Zieh deine Zahl vom Anfang wieder ab. Mach eine Pause und rufe: „Drei!“
+ Warum klappt es immer? Die gedachte Zahl kommt hinein und geht am Ende wieder hinaus. Übrig bleibt nur, was ihr dazugetan habt: fünf weniger zwei ist drei.
# wuerfelblick | australien | iguana | Der Blick durch die Würfel | 5 | du | l | 1-6 | drei Würfel | plus und minus | m_wuerfel,m_addsub,m_decompose,x_dreh | Ich sehe Zahlen, die keiner sehen kann. | z |
- Zählt bei einem Würfel oben und unten zusammen. Dreht ihn. Was fällt euch auf?
- Stellt drei Würfel übereinander, während der Zauberer wegschaut.
- Der Zauberer schaut nur auf die oberste Zahl und zieht sie von 21 ab.
- Zählt alle versteckten Seiten zusammen: die unterste und die, die aufeinanderliegen. Stimmt es?
+ Warum 21? Oben und unten ergeben bei jedem Würfel 7. Drei Würfel sind dreimal 7, also 21. Nur die oberste Zahl ist nicht versteckt.
# neunfinger | dschungel | gorilla | Die Neuner-Finger | 5 | dau | r | 2-6 | | Neunerreihe | m_tables,m_rechenweg,m_sequence | Die Neunerreihe steckt in deinen Händen. | z |
- Halte beide Hände vor dich, alle zehn Finger gestreckt. Zähle sie von links von eins bis zehn.
- Für drei mal neun klappst du den dritten Finger ein.
- Links davon stehen die Zehner, rechts davon die Einer: zwei und sieben, also 27.
- Probiert jede Aufgabe von eins bis zehn. Wer ist schneller, Finger oder Kopf?
+ Warum klappt das? Mal neun ist mal zehn und dann einmal weniger. Aus 30 wird 27: ein Zehner weniger, und die Einer füllen auf.
# tausendneunundachtzig | dino | dragon | Die Zahl im Umschlag | 10 | du | r | 4-6 | Papier, Stift, ein Umschlag | große Zahlen minus und plus | m_written,m_place,x_zahl,m_rechenweg | Die Antwort steht fest, bevor jemand rechnet. | z |
- Schreibt heimlich 1089 auf einen Zettel und steckt ihn in den Umschlag.
- Jemand denkt sich eine Zahl mit drei Ziffern. Die erste muss um mindestens zwei größer sein als die letzte.
- Dreht die Zahl um und zieht die kleinere von der größeren ab.
- Dreht auch dieses Ergebnis um und zählt beide zusammen. Dann öffnet den Umschlag.
+ Warum kommt immer 1089 heraus? Nach dem Abziehen steht in der Mitte immer eine 9, und die äußeren Ziffern ergeben zusammen auch 9. Probiert es mit drei Zahlen.
# kartentrick | insekt | monarch | Die elfte Karte | 15 | du | l | 2-6 | einundzwanzig Spielkarten | der Reihe nach arbeiten | x_merk,s_ablauf,m_division,x_schluss | Keiner sagt, welche Karte es ist. Du findest sie trotzdem. | z |
- Lege die Karten offen in drei Reihen zu je sieben, immer eine links, eine Mitte, eine rechts. Der andere merkt sich eine Karte und sagt nur, in welcher Reihe sie liegt.
- Schiebe jede Reihe zu einem Stapel. Der Stapel mit der Karte kommt zwischen die beiden anderen.
- Lege wieder genauso aus und frage noch einmal. Mach das zusammen dreimal.
- Zähle nun vom Stapel zehn Karten ab. Die elfte ist die gesuchte.
+ Warum immer die elfte? Jedes Mal rutscht die Karte näher an die Mitte. Nach dem dritten Mal liegt sie genau dort, und die Mitte von 21 ist 11.
# alterszauber | savanne | rhino | Ich errate dein Alter | 10 | du | l | 4-6 | Papier und Stift | große Zahlen und Stellenwerte | m_orderops,m_place,m_written,x_kalender,m_kette | Geburtsmonat und Alter, in einer einzigen Zahl. | z |
- Der andere schreibt verdeckt die Nummer seines Geburtsmonats auf, zum Beispiel 6 für Juni. Er verdoppelt sie und zählt 5 dazu.
- Er nimmt das Ergebnis mal 50 und zählt sein Alter dazu.
- Jetzt nennt er dir die Zahl. Du ziehst im Kopf 250 ab.
- Die letzten zwei Ziffern sind das Alter, davor steht der Monat. Aus 638 wird: Juni und 38 Jahre.
+ Warum klappt das? Verdoppeln und mal 50 ist zusammen mal 100. So rutscht der Monat nach vorn, und hinten ist Platz für das Alter.
# flurschritte | savanne | giraffe | Wie lang ist der Flur? | 10 | d | r | 0-4 | ein Maßband | schätzen und messen | m_units,m_einheit,s_messen,a_schaetzen,m_compare | Eine Giraffe bräuchte nur zwei Schritte. | m |
- Schätzt beide: Wie viele Schritte hat der Flur?
- Geht ihn ab und zählt laut. Warum kommt jeder auf eine andere Zahl?
- Messt jetzt mit Füßen, Ferse an Zehen.
- Messt mit dem Maßband nach. Wer hat am besten geschätzt?
+ Warum gibt es den Meter? Jeder Fuß ist anders lang. Mit dem Meter messen alle gleich, überall auf der Welt.
# ranzenwaage | hof | horse | Was wiegt die Schultasche? | 10 | d | r | 1-6 | eine Personenwaage, die Schultasche | schätzen und abziehen | m_units,m_addsub,m_written,a_schaetzen,m_einheit | Auch Pferde tragen nicht jede Last. | m |
- Hebt die Schultasche hoch. Jeder schätzt, wie viel Kilo sie hat.
- Der Erwachsene stellt sich auf die Waage, erst mit Tasche, dann ohne.
- Zieht ab: Mit Tasche weniger ohne Tasche ist das Gewicht der Tasche.
- Packt sie aus. Was muss morgen wirklich mit?
- Wiegt sie noch einmal. Wie viel leichter ist sie?
# minutengefuehl | teich | goliath | Wie lang ist eine Minute? | 5 | dau | r | 1-6 | eine Uhr mit Sekunden | Zeit schätzen | m_zeitspanne,m_clock,a_schaetzen,s_kalender | Ein Frosch wartet, bis der richtige Moment da ist. | m |
- Einer schaut auf die Uhr und sagt „Los!“. Der andere macht die Augen zu.
- Wer glaubt, dass eine Minute um ist, hebt die Hand.
- Wie viele Sekunden waren es wirklich? Tauscht.
- Versucht es noch einmal und zählt dabei „einundzwanzig, zweiundzwanzig“.
- Probiert aus, was ihr in einer Minute schafft: hüpfen, Socken falten, das ABC.
# papierbruecke | dschungel | orangutan | Die Papierbrücke | 15 | d | l | 1-6 | Papier, zwei Stapel Bücher, Münzen, ein Plastikbecher | bauen und verbessern | s_technik,p_versuch,al_werken,p_daten,m_netze | Trägt ein Blatt Papier eine Tasse? | m |
- Stellt zwei gleich hohe Bücherstapel auf, eine Handbreit auseinander. Legt ein Blatt Papier darüber.
- Legt Münzen in die Mitte. Bei wie vielen stürzt die Brücke ein?
- Faltet ein neues Blatt wie eine Ziehharmonika und legt es wieder darüber.
- Zählt noch einmal. Traut ihr euch an einen leeren Plastikbecher?
- Erfindet eine dritte Brücke, die noch mehr trägt.
+ Warum hält das gefaltete Blatt mehr? Jede Falte steht hoch wie eine kleine Wand. Eine Wand biegt sich viel schwerer als ein flaches Blatt. Darum ist auch Wellpappe so stark.
# murmelbahn | wald | badger | Die Murmelbahn an der Wand | 30 | d | l | 0-6 | leere Papprollen, Schere, Klebeband, eine Murmel | planen und verbessern | s_technik,al_werken,p_versuch,m_angle | Vom Dachsbau geht es nur bergab. | m |
- Schneidet die Papprollen der Länge nach auf. So entstehen Rinnen.
- Klebt die erste Rinne schräg an eine Tür oder an einen Schrank.
- Lasst die Murmel rollen. Dort, wo sie herausfällt, beginnt die nächste Rinne.
- Ändert die Neigung: Wann rollt sie schnell, wann bleibt sie liegen?
- Stoppt die Zeit. Schafft ihr eine Bahn, die länger als fünf Sekunden dauert?
! Die Rollen schneidest bei kleinen Kindern du. Nehmt ein Klebeband, das sich gut ablösen lässt. Murmeln nicht bei Kindern unter drei Jahren.
# schattenmesser | savanne | zebra | Der wandernde Schatten | 10 | a | r | 1-6 | Straßenkreide, ein Maßband | messen und beobachten | s_planeten,m_clock,p_beobachten,m_units,s_kompass | Dein Schatten ist morgens ein Riese. | m | h
% nach zwei Stunden noch einmal
- Stell dich in die Sonne. Der andere zeichnet mit Kreide deine Füße und deinen Schatten nach.
- Schreibt die Uhrzeit daneben. Ratet: Wo ist der Schatten in zwei Stunden?
- Stell dich später genau in deine Fußabdrücke und zeichnet neu.
- Messt beide Schatten. Welcher ist länger?
+ Warum wandert er? Die Erde dreht sich, darum steht die Sonne immer woanders. Steht sie hoch, ist der Schatten kurz.
! Nie direkt in die Sonne schauen. An Creme und Mütze denken.
# regenmesser | teich | duck | Der Regenmesser | 15 | a | r | 1-6 | ein Glas mit geraden Wänden, ein wasserfester Stift, ein Lineal | messen und aufschreiben | m_units,m_data,p_daten,s_messen | Enten würden das jeden Tag wissen wollen. | m | r
% dann jeden Tag ablesen
- Malt mit dem wasserfesten Stift Striche auf das Glas, jeden Zentimeter einen. Der erste Zentimeter beginnt innen am Boden.
- Stellt es ins Freie, nicht unter Bäume oder Dächer. Klemmt es zwischen Steine, damit es nicht umkippt.
- Schätzt: Wie viele Millimeter sind es morgen früh?
- Lest ab und schreibt es auf. Macht das eine Woche lang.
- Malt ein Diagramm mit einem Balken für jeden Tag.
# schneespuren | wald | wolf | Spuren lesen im Schnee | 20 | a | r | 0-6 | | genau beobachten | p_beobachten,s_tierleben,x_merk,m_compare | Der Schnee verrät, wer heute schon da war. | m | s
- Geht hinaus und sucht Spuren: Menschen, Hunde, Katzen, Vögel.
- Welche ist die größte, welche die kleinste? Messt mit der Hand.
- Folgt einer Spur ein Stück. Ist das Tier gegangen oder gerannt?
- Macht selbst Spuren: rückwärts, hüpfend, auf einem Bein. Der andere errät, wie.
- Was war hier los? Erzählt die Geschichte, die im Schnee steht.
+ Liegt kein Schnee? Im Matsch gibt es auch Spuren.
# schattenfuchs | wald | hedgehog | Schattentheater: Die laute Nacht | 30 | d | r | 0-6 | eine Lampe, eine helle Wand, Papier, Stift, Schere, Kleber, Stäbchen | erzählen und spielen | d_geschichte,d_lesen,v_schatten,s_tierleben | Alle im Wald wollen schlafen, aber einer schnarcht. | t |
- Macht aus den Figuren Schattenpuppen: abpausen, ausschneiden, an ein Stäbchen kleben.
- Macht das Zimmer dunkel. Haltet eine Figur vor die Lampe. Wann wird der Schatten groß, wann klein?
- Spielt: Es ist Nacht. Jemand schnarcht so laut, dass der Fuchs nicht schlafen kann. Er weckt die Eule.
- Die beiden suchen: War es der Hase? War es der Bär? Jeder sagt: „Ich doch nicht!“
- Zum Schluss finden sie den kleinen Igel. Wer so klein ist, kann so laut schnarchen! Wie geht es aus?
! Die Lampe wird heiß. Nichts aus Papier direkt daranhalten. Bei kleinen Kindern schneidest du.
# schattenloewe | savanne | leopard | Schattentheater: Der Löwe hat Schluckauf | 30 | d | l | 0-6 | eine Lampe, eine helle Wand, Papier, Stift, Schere, Kleber, Stäbchen | erzählen und spielen | d_geschichte,d_lesen,v_schatten,v_laut | Wie brüllt man, wenn man hicksen muss? | t |
- Macht aus den Figuren Schattenpuppen: abpausen, ausschneiden, an ein Stäbchen kleben.
- Macht das Zimmer dunkel und übt: Die Figur geht, sie springt, sie dreht sich um.
- Spielt: Der Löwe will brüllen, aber es kommt nur „Hicks!“. Alle Tiere lachen.
- Jeder hat einen Rat. Der Elefant sagt: „Trink Wasser!“ Die Giraffe sagt: „Halt die Luft an!“ Der Affe macht „Buh!“.
- Was hilft wirklich? Denkt euch das Ende selbst aus und verbeugt euch.
! Die Lampe wird heiß. Nichts aus Papier direkt daranhalten. Bei kleinen Kindern schneidest du.
# topfband | hof | rooster | Die Topf-Kapelle | 10 | d | w | 0-4 | ein Topf und ein Kochlöffel für jeden | Rhythmus nachspielen | mu_rhythmus,mu_zaehl,mu_instr,v_muster | Guten Morgen, hier spielt die Küche! | o |
- Stellt einen Topf umgedreht hin. Hört zu und klopft dann mit: immer gleichmäßig.
~ x.x.x.x.
- Jetzt mit einer Pause. Hört genau, wo nichts kommt.
~ x.x.x...
- Das klingt schon wie ein Lied. Erst langsam, dann zusammen.
~ x.xxx...
- Teilt euch auf: Einer spielt den ersten Rhythmus, der andere den letzten. Gleichzeitig!
- Jeder erfindet einen Rhythmus, den die anderen nachspielen.
# bechertakt | dschungel | treefrog | Der Becher-Takt | 15 | du | l | 2-6 | ein fester Plastikbecher für jeden | Rhythmus und Merken | mu_rhythmus,mu_takt,x_merk,mu_zaehl | Klopf, klatsch, und der Becher fliegt. | o |
- Stellt den Becher vor euch hin. Klatscht zweimal und klopft dreimal auf den Becherboden.
~ x.x.xxx.
- Klatscht einmal, hebt den Becher und stellt ihn ein Stück weiter.
~ x.x.x...
- Macht beides hintereinander, erst ganz langsam.
~ x.x.xxx.x.x.x...
- Schiebt den Becher beim letzten Schlag zum Nachbarn. Wie lange haltet ihr durch?
# loeffelregen | meer | octopus | Das Löffel-Gewitter | 10 | d | l | 0-6 | Löffel, Töpfe, Schüsseln, eine Tüte Reis | laut und leise | mu_laut,mu_rhythmus,mu_instr,s_stoffe | Ein Gewitter, bei dem niemand nass wird. | o | r
- Beginnt ganz leise: Tippt mit den Fingern auf den Tisch. Das sind die ersten Tropfen.
~ o...o...o.o.o.o.
- Der Regen wird stärker. Nehmt Löffel dazu und bewegt die Reistüte.
~ xoxoxoxoxoxoxoxo
- Jetzt kommt der Donner: ein tiefer Schlag auf den größten Topf, dann Stille.
~ x.......x.......
- Spielt das ganze Gewitter: heranziehen, toben und wieder leiser werden, bis der letzte Tropfen fällt.
+ Regnet es draußen? Dann macht kurz das Fenster auf und hört, wie es wirklich klingt.
# dinostampf | dino | sauropod | Der Dino-Stampf | 10 | d | w | 0-6 | Töpfe und Löffel | Rhythmus im Körper | mu_rhythmus,mu_takt,mu_zaehl,al_fit | Der Boden darf beben. | o |
- Stampft wie ein Langhals: schwer und langsam.
~ x...x...
- Dazu kommt ein kleiner Dino mit schnellen Füßen. Klopft mit dem Löffel.
~ oooooooo
- Jetzt beide zusammen: einer schwer, einer schnell.
~ xoooxooo
- Tauscht die Rollen, ohne anzuhalten.
- Bei „Stopp!“ sind alle versteinert. Wer wackelt, gibt den nächsten Takt vor.
`);
/* Figuren für das Schattentheater: Tiere aus tiere/echt/, gezeigt als Umriss zum Abpausen oder Ausdrucken */
const ZU_FIGUR={schattenfuchs:["fox","owl","rabbit","bear","hedgehog"],schattenloewe:["lion","elephant","giraffe","monkey","zebra"]};
/* Natur-Bingo: je Jahreszeit sechzehn Dinge, neun davon kommen auf ein Blatt. Reihenfolge nie ändern, gespeichert werden die Nummern. */
const ZU_BINGO={
w:["Etwas Gefrorenes","Ein Baum ohne Blätter","Ein Baum, der grün ist","Eine Tierspur","Ein brauner Zapfen","Etwas Rotes","Ein Vogel","Dein Atem als Wolke","Etwas, das glitzert","Moos","Ein leeres Nest","Etwas Rundes","Eine Knospe","Rauch aus einem Schornstein","Ein Licht im Fenster","Etwas ganz Stilles"],
f:["Eine gelbe Blume","Eine Biene oder Hummel","Etwas, das gut riecht","Ein hellgrünes Blatt","Ein Vogel, der singt","Ein Regenwurm","Eine offene Knospe","Etwas Weiches","Ein Schmetterling","Ein Käfer","Eine weiße Blüte","Etwas, das wächst","Eine Pfütze","Ein Nest oder ein Nistkasten","Etwas Rosafarbenes","Eine Ameise"],
s:["Eine Schnecke","Ein Spinnennetz","Etwas Blaues","Ein kühler Schatten","Ein Grashalm, länger als deine Hand","Eine Libelle oder Fliege","Eine Beere","Ein Loch im Blatt","Etwas, das summt","Ein glatter Stein","Eine Wolke, die aussieht wie ein Tier","Ein Marienkäfer","Etwas Warmes","Eine Feder","Ein Blatt mit Zacken","Etwas, das klebt"],
h:["Ein rotes Blatt","Ein gelbes Blatt","Eine Kastanie","Eine Eichel","Ein Pilz","Ein Blatt, größer als deine Hand","Etwas, das raschelt","Ein Spinnennetz","Eine Hagebutte","Etwas Stacheliges","Ein Vogelschwarm","Matsch","Ein Blatt, das gerade fällt","Etwas Glattes","Ein Samen mit Flügeln","Etwas, das nach Wald riecht"]};
const ZU_ZEIT={w:["Winter","polar","fox"],f:["Frühling","insekt","bee"],s:["Sommer","teich","frog"],h:["Herbst","wald","hedgehog"]};
