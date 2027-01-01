/* Lern-Zoo, „Zusammen“, Seite „Familie“: Texte für Reihum, Groß gegen Klein, Ich bin der Lehrer, Familien-Olympiade und „Heute bestimme ich“. Alles selbst geschrieben.
   Die Seiten dazu stehen in team.js. Nummern bei ZU_BESTIMM nie ändern, sie stehen im Spielstand; Neues nur hinten anfügen.  Prüfen: node tools/zusammen-pruefen.mjs */
"use strict";
/* Reihum: kleine Aufgaben in vier Stufen. 0 = Vorschule und 1re, 1 = Klasse 2 und 3, 2 = Klasse 4 bis 6, 3 = Große. Nach „|“ steht die Lösung. Nichts braucht Material. */
const ZU_REIHUM=[`
Zeig auf drei Dinge im Zimmer, die rot sind.
Mach ein Geräusch wie eine Kuh und dann wie eine Katze.
Zähl laut bis zehn und klatsch bei jeder Zahl.
Steh auf einem Bein, bis alle zusammen bis fünf gezählt haben.
Sag ein Wort, das sich auf Haus reimt. | Zum Beispiel Maus, Laus oder raus.
Hüpf fünfmal wie ein Frosch.
Welche Farben hast du an? Such eine davon noch einmal im Zimmer.
Zeig mit den Fingern, wie alt du bist.
Mach ein ganz trauriges Gesicht und dann ein ganz fröhliches.
Nenn drei Tiere, die im Wald leben. | Zum Beispiel Fuchs, Reh und Eule.
Krabbel einmal um den Tisch.
Gib jedem die Hand und sag: Guten Tag!
Mach die Augen zu und sei ganz leise. Was hörst du?
Mach zuerst die Maus nach und dann das Pferd. Welches Tier ist größer? | Das Pferd.
Sing den Anfang von einem Lied, das du magst.`,`
Nenn fünf Tiere mit vier Beinen.
Zähl rückwärts von 20 bis 0.
Such das längste Wort, das dir einfällt, und klatsch die Silben.
Mach zehn Hampelmänner. Die anderen zählen auf Französisch mit.
Nenn drei Wörter, die mit dem letzten Buchstaben deines Vornamens anfangen.
Beschreib ein Ding im Zimmer, ohne es zu nennen. Die anderen raten.
Wie viele Beine haben drei Hunde und zwei Hühner zusammen? | 16: Die Hunde haben 12 Beine, die Hühner 4.
Trag ein Buch auf dem Kopf einmal durch das Zimmer.
Mach ohne Ton ein Tier nach. Die anderen raten.
Sag dreimal schnell: Fischers Fritz fischt frische Fische.
Nenn die Wochentage rückwärts. Fang beim Sonntag an. | Sonntag, Samstag, Freitag, Donnerstag, Mittwoch, Dienstag, Montag.
Sag einem Mitspieler, was du an ihm magst.
Erzähl einen Witz oder stell ein Rätsel.
Schätz, wie viele Schritte es bis zur Tür sind. Dann geh und zähl.
Schreib mit dem Finger eine Zahl in die Luft. Die anderen lesen sie.`,`
Nenn sechs Länder in Europa.
Erklär in zwei Sätzen, was ein Vulkan ist.
Rechne im Kopf: 7 mal 8, dann minus 6, dann geteilt durch 5. | 10: 56, dann 50, dann 10.
Erfinde eine Geschichte in drei Sätzen. Darin kommen ein Pirat, Käse und Schnee vor.
Geh in den Liegestütz und halte ihn, bis alle bis fünfzehn gezählt haben.
Sag denselben Satz auf Deutsch, auf Französisch und auf Luxemburgisch.
Nenn fünf Berufe, die mit B anfangen. | Zum Beispiel Bäcker, Bauer, Briefträger, Busfahrer und Bibliothekarin.
Buchstabier deinen Vornamen rückwärts.
Spiel ohne Worte einen Beruf vor. Die anderen raten.
Sag das Gegenteil von mutig, leise und großzügig. | Zum Beispiel ängstlich, laut und geizig.
Wie viele Minuten hat ein halber Tag? | 720: zwölf Stunden mal 60 Minuten.
Mach ein Geräusch aus der Küche nach. Die anderen raten.
Sag jedem Mitspieler etwas, das er gut kann.
Mach die Augen zu, steh auf einem Bein und zähl bis zehn.
Nenn vier Dinge, die man nicht kaufen kann. | Zum Beispiel Freundschaft, Zeit, Mut und gute Laune.`,`
Nenn in dreißig Sekunden zehn Hauptstädte in Europa.
Sag das Alphabet rückwärts, wenigstens von Z bis P. | Z, Y, X, W, V, U, T, S, R, Q, P.
Erzähl, was du mit acht Jahren werden wolltest.
Rechne im Kopf: 17 mal 6. | 102: 10 mal 6 und 7 mal 6.
Tanz zehn Sekunden lang, ganz ohne Musik.
Mach nach, wie ein Kind morgens aus dem Bett kommt.
Zieh dir mit geschlossenen Augen eine Jacke an.
Sing den Anfang von einem Lied aus deiner Kindheit.
Mach zehn Kniebeugen und zähl dabei auf Französisch rückwärts.
Erzähl zwanzig Sekunden lang etwas über Kartoffeln, ohne „äh“ zu sagen.
Nenn alle Planeten, von der Sonne aus. | Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.
Steh mit geschlossenen Augen auf einem Bein, bis alle bis fünfzehn gezählt haben.
Erklär das Internet so, dass ein Kind von fünf Jahren es versteht.
Sag jedem Mitspieler, wofür du ihm dankbar bist.
Nenn zu jedem Buchstaben von TIGER ein Tier. | Zum Beispiel Tapir, Igel, Giraffe, Elefant und Rabe.`].map(s=>s.trim().split("\n").map(z=>{ const [t,l]=z.split("|").map(x=>x.trim()); return {t,l:l||""}; }));
/* Groß gegen Klein: Fragen für Erwachsene. Frage | richtig | falsch | falsch | falsch */
const ZU_GROSS=`
Wie viele Kantone hat Luxemburg? | 12 | 10 | 14 | 9
Wie heißt die Hauptstadt von Australien? | Canberra | Sydney | Melbourne | Perth
Welches Metall ist bei Zimmertemperatur flüssig? | Quecksilber | Blei | Zink | Zinn
Wie viele Knochen hat ein erwachsener Mensch ungefähr? | 206 | 106 | 306 | 406
In welchem Jahr fiel die Berliner Mauer? | 1989 | 1985 | 1991 | 1987
Wie viel sind 15 % von 240? | 36 | 24 | 32 | 40
Welches Zeichen hat Eisen in der Chemie? | Fe | Ei | Ir | Es
Wer malte „Die Sternennacht“? | Vincent van Gogh | Claude Monet | Pablo Picasso | Gustav Klimt
Auf welchem Planeten ist ein Tag am kürzesten? | Jupiter | Merkur | Erde | Neptun
Wie viele Herzen hat ein Krake? | Drei | Eins | Zwei | Acht
Wie hoch liegt der Kneiff, der höchste Punkt Luxemburgs? | 560 Meter | 460 Meter | 660 Meter | 760 Meter
Wie heißt der längste Fluss Europas? | Wolga | Donau | Rhein | Loire
Welche Zahl ist eine Primzahl? | 31 | 33 | 39 | 51
In welchem Land liegt Machu Picchu? | Peru | Mexiko | Chile | Kolumbien
Wie viele Tasten hat ein normales Klavier? | 88 | 76 | 92 | 64
Was misst man in Ohm? | Widerstand | Spannung | Stromstärke | Leistung
In welchem Jahr wurde das Abkommen von Schengen unterzeichnet? | 1985 | 1992 | 1979 | 1999
Wie lange braucht das Licht von der Sonne bis zur Erde ungefähr? | 8 Minuten | 1 Minute | 1 Stunde | 1 Tag
Welches Säugetier legt Eier? | Schnabeltier | Känguru | Fledermaus | Biber
Welche Zahl ergibt mit sich selbst malgenommen 169? | 13 | 12 | 14 | 17
Wie viel ist 2 hoch 10? | 1024 | 200 | 512 | 2048
Wie heißt die Hauptstadt von Kanada? | Ottawa | Toronto | Montreal | Vancouver
Wer schrieb den „Faust“ mit Gretchen und Mephisto? | Goethe | Schiller | Kafka | Heine
Welcher Knochen im Körper ist der längste? | Oberschenkelknochen | Schienbein | Oberarmknochen | Schlüsselbein
Wie viele Sterne hat die Flagge der Europäischen Union? | 12 | 15 | 27 | 28
In welchem Ozean liegt Madagaskar? | Indischer Ozean | Atlantik | Pazifik | Nordpolarmeer
Welches Gas ist am meisten in der Luft? | Stickstoff | Sauerstoff | Kohlendioxid | Helium
Wie viele Saiten hat eine Geige? | 4 | 5 | 6 | 8
Bei wie viel Grad kocht Wasser ganz oben auf dem Mount Everest ungefähr? | 70 °C | 100 °C | 120 °C | 40 °C
Wer druckte in Europa zuerst Bücher mit beweglichen Buchstaben? | Gutenberg | Luther | Leonardo da Vinci | Galilei
Wie viele Felder hat ein Schachbrett? | 64 | 100 | 81 | 49
Wie groß sind alle Winkel in einem Viereck zusammen? | 360° | 180° | 270° | 540°
In welchem Jahr standen zum ersten Mal Menschen auf dem Mond? | 1969 | 1959 | 1972 | 1965
Wie heißt die größte Insel der Welt? | Grönland | Madagaskar | Borneo | Island
Was ist ein Palindrom? | Rückwärts gleich | Ein Reim | Ein Fremdwort | Ein Doppelpunkt
Wie viele Liter passen in einen Würfel von einem Meter Länge, Breite und Höhe? | 1000 | 100 | 10 | 10 000
Welcher Vogel kann rückwärts fliegen? | Kolibri | Adler | Schwalbe | Spatz
Zu welcher Gruppe gehören Spinnen? | Spinnentiere | Insekten | Krebstiere | Käfer
Welche Farbe entsteht aus rotem und grünem Licht? | Gelb | Braun | Blau | Lila
Wie viele Nullen hat eine Milliarde? | 9 | 6 | 12 | 10
In welcher Stadt steht die Alhambra? | Granada | Sevilla | Madrid | Lissabon
Wie viele Ecken hat ein Würfel? | 8 | 6 | 12 | 10`.trim().split("\n").map(z=>{ const [f,...o]=z.split("|").map(x=>x.trim()); return {f,o}; });
/* Ich bin der Lehrer: Wörter mit einem typischen Fehler. von bis | richtig | falsch | warum */
const ZU_WORT=`
2 3 | Hund | Hunt | Mach das Wort länger: viele Hunde. Dann hörst du das d.
2 3 | Vogel | Fogel | Vogel schreibt man mit V. Das muss man sich merken.
2 3 | Spiel | Schpiel | Man spricht „schp“, schreibt aber nur Sp.
2 3 | Katze | Kaze | Nach dem kurzen a steht tz.
2 3 | Wald | Walt | Mach das Wort länger: viele Wälder. Dann hörst du das d.
2 3 | Biene | Bine | Das lange i schreibt man hier mit ie.
2 3 | Mutter | Muter | Nach dem kurzen u steht das t doppelt.
2 3 | Stein | Schtein | Man spricht „scht“, schreibt aber nur St.
3 4 | Fahrrad | Fahrad | Fahrrad kommt von fahren und Rad. Darum stehen zwei r in der Mitte.
3 4 | Berg | Berk | Mach das Wort länger: viele Berge. Dann hörst du das g.
3 4 | kommt | komt | Kommt kommt von kommen. Das doppelte m bleibt.
3 4 | Bäume | Beume | Bäume kommt von Baum. Aus au wird äu.
3 4 | Zahn | Zan | Das lange a hat hier ein stummes h.
3 4 | Straße | Strasse | Nach dem langen a steht ß.
3 4 | Schlüssel | Schlüsel | Nach dem kurzen ü steht das s doppelt.
4 6 | nämlich | nähmlich | Nämlich schreibt man ohne h. Es kommt von Name.
4 6 | Maschine | Maschiene | In Maschine steht nur ein i, obwohl es lang klingt.
4 6 | vielleicht | vieleicht | Vielleicht besteht aus viel und leicht. Darum stehen zwei l in der Mitte.
4 6 | spazieren | spatzieren | Spazieren hat nichts mit dem Spatz zu tun. Es steht nur ein z.
4 6 | Paket | Packet | Paket schreibt man nur mit k.
4 6 | Adresse | Addresse | Adresse hat nur ein d.
4 6 | ziemlich | zimlich | Das lange i schreibt man hier mit ie.
4 6 | Rhythmus | Rythmus | Rhythmus hat zwei h: eins nach dem R und eins nach dem t.`.trim().split("\n").map(z=>{ const [k,r,f,w]=z.split("|").map(x=>x.trim()), [von,bis]=k.split(" ").map(Number); return {von,bis,r,f,w}; });
/* Familien-Olympiade: Tier | Name | Wertung „Wer …?“ | ihr braucht | so geht es */
const ZU_OLYMP=`
kangaroo | Socken-Weitwurf | Wer wirft am weitesten? | zwei Socken | Rollt zwei Socken zu einem Ball. Legt eine Linie fest und werft nacheinander, jeder dreimal.
flamingo | Flamingo-Stehen | Wer steht am längsten? | nichts | Stellt euch alle gleichzeitig auf ein Bein. Wer den Fuß absetzt, ist fertig und feuert die anderen an.
camel | Kissen-Träger | Wer ist am schnellsten zurück? | ein Kissen | Legt euch das Kissen auf den Kopf und geht einmal durch das Zimmer und zurück. Fällt es herunter, legt ihr es wieder auf.
penguin | Löffel-Lauf | Wer verliert am seltensten die Kartoffel? | Löffel und Kartoffel | Tragt eine Kartoffel auf einem großen Löffel bis zur Tür und zurück.
beaver | Becher-Turm | Wer baut am höchsten? | Plastikbecher | Jeder hat eine Minute Zeit. Der Turm zählt, wenn er am Ende drei Sekunden steht.
eagle | Papierflieger | Wessen Flieger kommt am weitesten? | je ein Blatt Papier | Faltet jeder einen Flieger. Jeder darf dreimal werfen, der beste Flug zählt.
owl | Nicht lachen | Wer bleibt am längsten ernst? | nichts | Setzt euch im Kreis hin und schaut euch an. Sprechen und Grimassen sind erlaubt, lachen nicht.
hedgehog | Rollen-Kegeln | Wer wirft die meisten um? | Ball und sechs leere Rollen | Stellt sechs leere Papierrollen auf. Jeder rollt den Ball dreimal.
tortoise | Zeit fühlen | Wer ist am nächsten dran? | eine Uhr | Macht die Augen zu. Hebt die Hand, wenn ihr glaubt, dass dreißig Sekunden vorbei sind. Einer schaut auf die Uhr.
monkey | Kleider-Sprint | Wer ist am schnellsten angezogen? | viele Kleider | Legt für jeden fünf große Kleidungsstücke hin. Auf los zieht ihr alles übereinander an.
crab | Krebsgang | Wer ist am schnellsten da? | Platz | Setzt euch hin, stützt Hände und Füße auf und hebt den Po. So lauft ihr rückwärts bis zu einer Linie, weit weg von Wand und Möbeln.
snail | Deckel schubsen | Wessen Deckel liegt am nächsten an der Kante? | Flaschendeckel und Tisch | Schubst einen Deckel über den Tisch. Er soll nah an der Kante liegen bleiben, aber nicht hinunterfallen.`.trim().split("\n").map(z=>{ const [tier,n,wer,br,s]=z.split("|").map(x=>x.trim()); return {tier,n,wer,br,s}; });
/* Heute bestimme ich: Tier | was das Kind bestimmt */
const ZU_BESTIMM=`
monkey | Ich suche ein Spiel bei den Ideen aus.
bear | Ich bestimme, was wir essen.
owl | Ich suche die Geschichte für heute Abend aus.
dog | Ich bestimme, wohin wir spazieren gehen.
parrot | Ich suche die Musik aus, und alle tanzen mit.
fox | Ich verstecke etwas, und alle müssen es suchen.
elephant | Ich bestimme, was wir bauen oder malen.
penguin | Ich bestimme, wer heute neben wem sitzt.
horse | Ich bringe einem Erwachsenen etwas bei.
koala | Ich bestimme, womit wir kuscheln und wo.`.trim().split("\n").map(z=>{ const [tier,t]=z.split("|").map(x=>x.trim()); return {tier,t}; });
/* Gutscheine für gemeinsame Zeit: Vorschläge im Elternbereich (app/eltern.js) */
const ZU_ZEITGUT=[["🧱","Eine halbe Stunde zusammen bauen"],["📖","Abends extra lange vorlesen"],["🚶","Ein Spaziergang zu zweit"],["🍪","Zusammen backen"],["⚽","Draußen zusammen spielen"],["🎨","Zusammen malen"]];
