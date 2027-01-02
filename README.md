# Mein Lern-Spiel · Lern-Zoo

Offline-Lernspiel (eine einzige HTML-Datei) für Kinder der **1. bis 6. Klasse** im Luxemburger Schulrahmen, dazu das **Labor** für die 7e bis 1re:
Mathe, Deutsch, Französisch, Sachkunde, Luxemburgisch, **Fürs Leben** und **Denken & Alltag**.

## Live (GitHub Pages)

**https://mariohermess-cloud.github.io/mein-lern-spiel/**

## So funktioniert es

- **Jeden Tag eine Tagesrunde** (Standard 15 Aufgaben, ca. 10–15 Minuten) aus allen sieben Fächern.
  Im Kalender kann man vorarbeiten und verpasste Tage nachholen; jede Wiederholung bringt neue Aufgaben.
- **Aufgaben werden erzeugt**: rund 115 Fertigkeiten (z. B. Uhrzeit, Geld, Zahlenstrahl, Waage, Diagramme,
  Brüche, Hör-Diktat, Wortarten sortieren, Lesetexte, Vokabeln, Tierklassen, Planeten …) in 13 Darstellungen
  (Auswählen, Zahlen tippen, Richtig/Falsch, Buchstaben bauen, Reihenfolge, Sortieren mit Ziehen,
  Verbinden, Lesetext mit Fragen, Blitzrunde).
- **Denken & Alltag** 🧠: Logik (Muster-Tafeln, Tier-Sudoku, Wege programmieren, Schließen …), Alltag (Fahrplan, Angebote
  vergleichen, Rezepte, Zeitplan, Karte, Sparen …), Forschen und Lesen (fairer Versuch, Daten, Quellen, Texte). Alle Aufgaben
  sind eigene; sie üben verstehen, planen, lösen und prüfen. Eine 15er-Tagesrunde enthält aus jeder der drei Gruppen eine Aufgabe.
- **Schwierigkeit passt sich an**: Klasse + Zeitpunkt im Schuljahr + wie gut die Fertigkeit zuletzt klappte.
  Falsch gelöste Aufgaben kommen als Wiederholung zurück.
- **Motivation**: Serie (🔥), Münzen, Tier-Album (85 Tiere mit Fakten), Verkleiden, 24 Mini-Spiele
  (je Tagesrunde drei Tickets, je Übungsrunde eins), Freitags-Boss.
- **Mini-Spiele freischalten**: Neue Kinder starten mit 5 Spielen, die anderen schalten sie einmalig mit Münzen frei (40 bis 80 🪙,
  ein Ticket gibt es dazu). Ältere Spielstände behalten alle Spiele, die sie schon hatten. Eltern können alles öffnen.
- **Malspiele** (Ordner `malen/`): „Malen nach Zahlen“ (14 Tiere; ab Klasse 2 steht am Farbtopf eine Rechenaufgabe, das Ergebnis
  steht im Bild) und „Tiere ausmalen“ (12 Tiere). Drei Stufen, voreingestellt nach Klasse. Die Bilder erzeugen die Skripte in `tools/malen/`.
- **3D-Puzzle und Trendspiele** (Ordner `spiele/`): „3D-Tierpuzzle“ (38 Tiere, werden im Gerät in Kopf, Beine, Rücken und so weiter zerschnitten; die Teile auf den Kacheln drehen sich genau mit dem Tier mit, nach Fehlern kommen Hinweise in Stufen; offen sind 6 Start-Tiere und alles,
  was im Album ist), „Kisten-Rettung“ (3D, Kisten in Pfeilrichtung), „Tiere sortieren“, „Blumenwiese“ (Blöcke legen) und „Tier-Kullern“
  (Gleiches verschmilzt). Drei Stufen, voreingestellt nach Klasse. `spiele.js` ist das gemeinsame Gerüst; ein weiteres Spiel meldet sich dort mit
  `SPIELE.neu({...})` an und bekommt seinen Preis in `GAME_P` (`index.html`).
- **Elternbereich** (mit kleiner Rechenaufgabe geschützt): mehrere Kinder-Profile, Auswertung pro Fach
  und Fertigkeit, Einstellungen, Sicherung.

## Begleittier, Förderung und Alltag

- **Begleittier:** Jedes Kind sucht sich ein Tier aus und gibt ihm einen Namen. Es steht auf der Startseite (als 3D-Figur), hat vier Bedürfnisse (satt, froh, fit, gepflegt) und schläft nachts. Die Werte sinken langsam, aber dem Tier passiert nie etwas und es wird nie etwas abgezogen.
- **Das Kind bringt es dem Tier bei:** Jede richtige Antwort lässt das passende Talent des Tieres wachsen (ein Blütenblatt je Fach). Die Stufe in der Mitte der Blüte ist die des schwächsten Blattes, darum lohnt sich gerade das schwächste Fach.
- **Kleine Intelligenz (Regeln im Gerät, kein Internet, kein Sprachmodell):** Das Tier merkt sich, was zuletzt schwer war, wünscht sich jeden Tag eine Fertigkeit, die noch nicht sitzt (zwei Aufgaben dazu kommen in die Tagesrunde), fragt nach dem Lieblingsfach, hilft in Aufgaben (streicht eine falsche Antwort oder gibt den Merksatz, kostet Kraft und zählt als halbe Antwort) und führt ein Tagebuch. Sein Charakter entsteht aus dem Verhalten des Kindes.
- **Förderung:** Jede Fertigkeit hat einen Stand (neu, braucht Hilfe, übt noch, sitzt sicher ab 80 % der letzten Aufgaben). Schwache Fertigkeiten kommen zuerst, sichere nur noch zum Auffrischen, das schwächste Fach bekommt bis zu zwei Aufgaben mehr. Eltern sehen das in der Lernkarte. Abschaltbar im Elternbereich.
- **Alltag:** Eltern legen kleine Aufgaben zu Hause fest. Das Kind tippt sie an, die Eltern bestätigen mit einer kleinen Rechnung, dafür gibt es ein Leckerli für das Tier. Das geht ohne Home Assistant; mit Home Assistant bringen getauschte Sterne zusätzlich Leckerli.
- **Einstellbar im Elternbereich:** Stärke der Förderung (aus, sanft, normal, stark), Schlafenszeit des Tieres, Tierstimme und Töne.
- **Kennenlern-Runde:** 12 Aufgaben beim ersten Start, zwei je Fach. Das Ergebnis ist der Startwert für Schwierigkeit und Förderung, bis genug Runden gespielt sind.
- **Mehrere Tiere:** Ab der Stufe „Jugendlich“ darf ein zweites Tier dazukommen, ab „Erwachsen“ ein drittes. Das Tier, das gerade nicht dran ist, ruht im Zoo.
- **Zoo:** Das Begleittier kommt mit in den 3D-Zoo. Steht das Gehege seiner Art im Zoo, bleibt es länger froh.
- **Echte Umgebung im 3D-Zoo** (`umwelt/umwelt.js`, Ordner `umwelt/`): Jedes Gehege hat eine Rundum-Landschaft, einen fotografierten Boden, wehendes Gras, eigene Bäume und Dinge; das Meer ist eine Unterwasserwelt. Die Tabelle `LAND` legt je Gehege Sonne, Boden, Gras und Bewuchs fest. Fehlt die Datei, zeichnet der Zoo die frühere einfache Landschaft. Antippen eines Tieres holt es mit `camFocus` nah heran.
- **Feine Tiere:** 78 Mint-Tiere gibt es zusätzlich fein in `models/hd/` (`HD3`). Fell (`FUR3`) zeigen nur Tiere nah an der Kamera. Laufende Tiere heben die Beine mit Hüfte und Knie (`LEG3`), der Takt passt zur Geschwindigkeit. Welche Fassung lädt, entscheidet `zooLow()`; stürzt die schöne Ansicht ab, merkt sich das Gerät die sparsame (`lz3d-spar`).
- **Lebendige Tiere:** Die Tiere im 3D-Zoo laufen nicht nur herum. Sie fressen, schauen sich um, setzen oder legen sich hin, schlafen, spielen und gehen in ihre Behausung. Figuren ohne Skelett werden dafür beim Zeichnen gebeugt (`POSE3`, Abschnitt 13c). Insekten, Reptilien, Fische, Adler, Fledermaus, Drache und Faultier können das nur eingeschränkt.
- **Stall ausmisten:** Jedes Gehege hat eine Behausung, die man von innen sieht (Abschnitt 13d): Mist zur Schubkarre ziehen, fegen, frisch einstreuen. Danach legen sich die Tiere hinein. Einmal am Tag gibt es je Gehege 5 Münzen, einen Abzug gibt es nie.
- **Wochenbrief:** Im Elternbereich stehen vier Sätze zur Woche (Fleiß, Stärke, wo Übung hilft, Alltag), zum Teilen oder Kopieren.
- **Üben (Lernweg):** Eigene Seite für das Kind. Je Fach ein Weg aus Kreisen, einer je Fertigkeit: golden heißt sitzt sicher, farbig heißt in Arbeit, orange umrandet heißt hier hilft Üben. Ein Tipp auf einen Kreis startet fünf Aufgaben genau dazu. Das zählt nicht als Tagesrunde, bringt aber Münzen und lässt das Tier mitlernen.
- **Aussehen:** eigene runde Schrift (Fredoka und Nunito, in der Datei eingebettet), Himmel und Hügel als Hintergrund, dicke Knöpfe, Bedürfnisse als Ringe, Wochenweg, neue Sieger-Seite. Der Elternbereich liegt jetzt oben rechts hinter 👪.
- **Datenschutz:** Kurzfassung im Elternbereich, Entwurf in `DATENSCHUTZ.md`, Vorlage für das Impressum in `IMPRESSUM-VORLAGE.md`.

## Spielstand & Geräte (iPad, Android)

Der Spielstand liegt im Browser (`localStorage`). Damit er auf mehreren Geräten gleich ist:

- **GitHub-Sicherung**: Im Elternbereich einen GitHub-Token mit Berechtigung *Gists: Read and write*
  (klassischer Token: Scope `gist`) eintragen. Das Spiel speichert alle Profile automatisch in einem
  **geheimen Gist** und führt die Stände der Geräte zusammen. Der Token bleibt nur auf dem Gerät.
- Alternativ: «Datei sichern» / «Datei laden».

Hinweis: Diese Repo ist öffentlich, darum wird der Spielstand bewusst nicht hier, sondern im privaten Gist gespeichert.

### Home Assistant (freiwillig)

Jede Familie mit Home Assistant kann es im Elternbereich unter „Home Assistant“ verbinden: Adresse eintragen, auf der Seite von
Home Assistant anmelden, fertig. Es braucht **keinen CORS-Eintrag, keinen Neustart und keinen langlebigen Token**. Technisch ist das die
normale OAuth-Anmeldung von Home Assistant (`client_id` ist die Adresse der App) und danach die WebSocket-Schnittstelle. Alles steht in `app/zuhause.js`.

- **Sterne:** Zähler `counter.sterne_<kind>` (zu Hause vergeben) und `counter.lern_zoo_tausch_<kind>` (schon getauscht). Ein Administrator lässt
  sie von der App anlegen. Der Tausch läuft über `script.lernspiel_sterne_tauschen`, wenn es das gibt, sonst direkt über die Zähler.
- **Lernstand:** `input_number.lernspiel_munzen_<kind>` und `input_text.lernspiel_info_<kind>`. Ist eine Webhook-Adresse eingetragen, geht die
  Meldung stattdessen an diese Automation.
- **Aufgaben:** Je Kind wählbare To-do-Liste, ohne Auswahl gilt `todo.aufgaben_<kind>`. Abhaken zählt in beide Richtungen.
- **Nachricht:** Eingelöste Gutscheine gehen auf Wunsch an ein Handy mit der Home-Assistant-App.
- Ältere Einrichtungen mit Token und Webhook laufen weiter (unter „Für Fortgeschrittene“).

### Familien-Extras

GitHub-Sicherung und die Stimme über Home Assistant sind in einer frischen Installation unsichtbar. Sie erscheinen im Elternbereich, sobald
auf dem Gerät schon etwas davon eingerichtet ist, oder einmalig mit `?familie=1` hinter der Adresse (`?familie=0` blendet sie wieder aus).
Nur die Stimme braucht in Home Assistant noch den CORS-Eintrag. Zugangsdaten stehen nur auf dem Gerät, nicht im Programm und nicht in der Sicherungsdatei.

## Aufbau der Oberfläche

Regel für jede Seite: Das Wichtigste steht oben und ist auf einem iPhone (390 × 664) ohne Scrollen zu sehen, es gibt je Seite einen farbigen
Hauptknopf, alles Weitere liegt einen Tipp tiefer. Der Ordner `app/` enthält die Seiten:

**Vier Gestaltungen nach Alter.** `app/stil.js` setzt `data-stil` am `<html>`, `app/stile.css` gestaltet danach:

| Stil | Für wen | Aussehen |
|---|---|---|
| `a` Tierwelt | 1. und 2. Klasse | gemalte Wiese, niedliche Tiere (`tiere/suess`, `models/suess`), große Bilder, Bewegung und Klang |
| `b` Expedition | 3. bis 6. Klasse | die Tagesrunde als Weg zu einem versteckten Tier, naturgetreue Tiere, schlichte Zeichen, wenig Bewegung |
| `c` Element | 7e bis 1re | dunkel, jedes Thema ein Element, keine Tiere (Ordner `labor/`) |
| `d` Hell | Erwachsene, Elternbereich, „Wer lernt?“ | ruhig, fast ohne Bewegung, Ton zuerst aus |

Im Elternbereich lässt sich je Kind zwischen Tierwelt und Expedition wechseln (`P.stil`). Erwachsene sind Profile mit `P.erw`.
**„Wer lernt?“** (`app/personen.js`, auch über `index.html?wer=1`) ist die einzige Auswahl für alle, auch für Labor und Klavier. `?wer=<id>` öffnet eine Person,
`?eltern=<Seite>` den Elternbereich, `labor/?p=<id>` `klavier/?kind=<id>` und `lesen/?kind=<id>` (bzw. `?labor=<id>`) den passenden Stand.

- `schule/lycee.js` enthält Klassen (7e bis 1re), Zweige und Fachrichtungen des Lycée als eine Liste für alle Seiten. Ein neuer Eintrag in `LYCEE.zweige` oder `LYCEE.richtungen`
  genügt, dann fragen „Person hinzufügen“, Elternbereich und Labor danach. Gespeichert wird am Labor-Profil: `p.y` Klasse, `p.st` Zweig, `p.r` Fachrichtung (freiwillig).
  Wechselt ein Kind ins Lycée, bleibt sein Zoo-Profil mit Münzen und Tier erhalten (`P.lyc`, `P.lab` zeigt auf das Labor-Profil). Zurück in der Grundschule ruht das Labor-Profil (`p.weg`).
- `heute.js`: Startseite je Gestaltung, „Ich“, Familie. In der Expedition ist die Tagesrunde ein Weg mit einem Stein je Aufgabe (`WEG`, `wegSteine`). Darunter steht nur der Hauptknopf und höchstens ein Hinweis (`wartet`: Auftrag, Schulblatt, Fokuszeit). Neue Angebote gehören nicht auf diese Seite, sondern nach `lernMehr()`. Belohnungen zählt die rote Zahl am eigenen Bild (`lohnZahl`).
  `lernen.js`: alles Lernen auf einer Seite mit Suche. In der Expedition stehen drei Hauptfächer groß, die übrigen klein, der Rest von `lernMehr()` unter „Mehr zum Lernen“ (`lernTeile`). `personen.js`: „Wer lernt?“ und neue Person.
- Zeichen: `sym("name")` aus `symbole/symbole.js` (neu bauen mit `tools/symbole.mjs`), Bilder der Tierwelt in `symbole/3d/`, Schriften in `schriften/`.
- `hilfe.js`: Erklärtexte zum Vorlesen (Fragezeichen und Hinweis beim ersten Besuch), Seitenkopf, aufklappbare Bereiche, Zurück-Taste.
- `seiten.js`: Üben, Zoo, Sammlung, Spiele. `eltern.js`: Elternbereich als Übersicht mit Unterseiten.
- `zuhause.js`: Home Assistant. `app.css`: Aufbau und Größen.
- `ansicht.js`, `ansicht.css`: Handy und Tablet, siehe unten.
- `mitlesen.js`, `mitlesen.css`: Marke beim Vorlesen (auch in `lesen/` und `klavier/`), siehe unten.

**Mitlesen.** Beim Vorlesen ist der Satz hellgelb, das gesprochene Wort kräftig gelb, und die Antwort, die dran ist, hat einen Rahmen.
Wer vorliest, muss dafür nichts tun: `speak(text)` sucht den Text selbst auf der Seite. Antworten werden dabei nie von allein markiert, sonst verriete eine Hör-Aufgabe
die Lösung. Soll ein Antwortfeld markiert werden, wird es genannt: `speak(text,sprache,force,element)` oder `speakSeq([[text,sprache,element]])`, Element oder Funktion.

| Stimme | Woher die Zeit kommt | Marke |
|---|---|---|
| Gerätestimme, die Wörter meldet (`boundary`) | vom Gerät | Wort |
| Gerätestimme ohne Meldung, oft auf Android | nur Anfang und Ende | Satz, dafür wird satzweise gesprochen |
| Home Assistant und Stimme auf dem Gerät | Sprechpausen im Ton und Wortlänge, gemessen mit 14 Sätzen der Gerätestimme: im Mittel unter 0,1 s daneben | Wort |
| Browser ohne CSS Custom Highlight API (iPad vor 17.2) | wie oben | ganzes Textfeld |

Prüfen: `node tools/mitlesen-pruefen.mjs`.

**Handy und Tablet.** `app/ansicht.js` setzt am `<html>` die Klasse `handy`, `handy hquer`, `tablet` oder `tablet quer`
und ordnet die Aufgaben (Frage links, Antwort rechts, wenn Platz ist). Tablet heißt: Fenster ab 700 px breit und kürzere Bildschirmseite
ab 600 px. Beim Drehen werden nur Übersichtsseiten neu gezeichnet, nie eine laufende Aufgabe. Das Tablet zeigt mehr nebeneinander,
das Handy nur das Wichtigste; was dort eingeklappt ist, bleibt einen Tipp entfernt. Für Neues: `TABLET()`, `QUER()`, `spalten()`.
Das Labor regelt dasselbe mit Media-Queries am Ende von `labor/labor.css`.

Neue Einstellungen gehören auf eine Unterseite in `EL_SEITEN`, neue Kinder-Funktionen möglichst auf eine bestehende Seite.

## Technik & Erweitern

Eine `index.html` ohne Abhängigkeiten. Wortlisten stehen im Abschnitt **DATEN**, neue Aufgabentypen im
Abschnitt **FERTIGKEITEN** (`skill({...})`). Version 1 (Monats-Level) wird beim ersten Start übernommen:
Name und Klasse bleiben, gesammelte Sterne werden zu Münzen.

Lizenz: MIT.

### Schule: Lehrplan, Foto-Scan, Aufträge (`schule/`)

- **Schulstoff in Luxemburg** (Elternbereich): die Lernziele der Klassen 1 bis 6 nach dem Plan d'études 2026, in eigenen
  Worten zusammengefasst und mit den Fertigkeiten der App verbunden (`LUPLAN` in `schule/schule.js`). Die Zuordnung ist
  eine Auslegung und von keiner Lehrkraft geprüft.
- **Seite hinzufügen**: Foto aus Heft oder Buch (oder abgetippter Text), Texterkennung auf dem Gerät mit Tesseract.js,
  danach erkennt die App Sprache, Thema, Zahlenraum, Lernwörter und Vokabelpaare. Ein Erwachsener bestätigt, dann
  entsteht ein Schulpaket mit eigenen Übungen. Foto und Text werden nicht gespeichert. Handschrift erkennt sie kaum.
- **Aufträge** (Runden bis zu einem Datum), **Prüfung** mit Medaille, **So geht es** (Beispiel Schritt für Schritt) und
  **Kopfrechen-Runde**.
- **Lesehilfe** je Kind (Silbenfarben, große Schrift), **Schmierblatt** in Mathe und Denken, **Lesewerkstatt**
  (`fragen/lesewerkstatt.js`) aus der eigenen App Kidzootopia.
- `fragen/schulplan.js` ergänzt Themen aus dem Lehrplan, die gefehlt haben: Symmetrie, Netze, Einheiten, Technik,
  früher und heute, Feste, Zusammenleben, Medien.

### Karteikarten (`schule/karten.js`, `schule/leser/`)

- Übung mit Karten: umdrehen, auswählen oder schreiben, in beide Richtungen, mit französischer Stimme. Wiederholt wird mit der Lernkartei
  (`P.lw`): Gewusstes kommt nach 1, 3, 7 und 14 Tagen wieder, nach drei Fächern sitzt ein Wort.
- 96 Wörter Grundwortschatz gehören zur App (`KK_APP`), Sätze und Zeichnungen sind selbst gemacht. **Inhalte aus Schulheften gehören nicht ins
  Repository.** Sie kommen als Foto oder als Karten-Datei nur auf das Gerät der Familie (`P.kk`).
- **Karten aus Fotos**: `leser.js` findet die Textzeilen und liest sie mit PP-OCRv5 auf dem Gerät (ohne Server, ohne Schlüssel, ohne Kosten),
  `blatt.js` ordnet Wort, Übersetzung und Beispielsatz einander zu. Unsicheres ist orange und steht neben dem Ausschnitt aus dem Foto.
  Gespeichert wird erst, wenn ein Erwachsener bestätigt. Die Modelle (rund 13 MB, dazu das Rechenprogramm aus `tts/ort/`) lädt das Gerät beim ersten Foto.
- Karten-Datei: `{"lernzoo":"karten","d":[{"t":"Titel","l":"fr","c":[["le chat","die Katze","Le chat dort."]]}]}`

### Temperaturen: °C und Kelvin

- Eine Temperatur steht in °C („Es sind 12 °C“), eine Änderung oder ein Unterschied in K („wird 3 K wärmer“, Antwort `unit:"K"`), auch in Lösungswegen, Formeln und auf Französisch.
- Jede solche Aufgabe (oder Teilfrage) bekommt `kelvin:1`. Dann erscheint beim ersten Mal die Erklärung (`kelvinText`, `SZ.kelvin` in `karten/szenen.js`), danach nie wieder (`P.kelvin`, im Labor `p.kelvin`).
- „3 K“ wird als „3 Kelvin“ vorgelesen (`speechText`).

### Vorschule (`fragen/vorschule.js`)

- Klasse 0 (`P.grade===0`), Anzeige über `klasseT()`. Nie `P.grade||3` schreiben, das macht aus der Vorschule Klasse 3.
- 32 eigene Fertigkeiten (`v_…`, `g:[0,0]`), alles vorgelesen, Antworten als Bilder, Formen oder Ziffern. `sagt:{Antwort:Wort}` liest Bild-Antworten vor.
- Runde: 8 Aufgaben (`rundenLen(P)`), Kennenlern-Runde 6. Kein Französisch. `faecher(P)` nennt die Fächer einer Klasse, das gilt auch für die Talente des Tieres.

### Englisch und Musik (`fragen/englisch.js`, `fragen/musik.js`)

- Schalter je Kind im Elternbereich unter „Fächer“: `P.en` (Englisch, ab Klasse 3, zuerst aus), `P.mu` (Musik, zuerst an, nur `false` schaltet aus). Überall `fachAn(P,fach)`, `faecher(P)` oder `pathSkills(P,fach)` benutzen, nicht `Object.keys(SUBJ)`.
- Tagesrunde (`quotaFor(P,len)`): Musik 1 Aufgabe statt „Fürs Leben“, in der Vorschule im Wechsel mit „Denken & Alltag“; Englisch 2 Aufgaben statt je einer aus Mathe und „Denken & Alltag“.
- Englisch: rund 150 eigene Wörter mit Stufe 1 bis 3. Welche Stufe kommt, hängt vom Können ab, nicht nur von der Klasse. Stimme `en-GB` vom Gerät; ohne Stimme erscheint das Wort kurz zum Merken.
- Musik: `t.klang=[{n:MIDI-Zahl oder "t" für Trommel,t:Beginn,d:Dauer,v:Lautstärke}]` zeigt den Knopf „Anhören“. Er spielt auch bei ausgeschaltetem Vorlesen, aber nie von selbst. Hör-Aufgaben brauchen `t.key`, sonst hält das Fragen-Gedächtnis sie für gleich. Notenbilder: `muLinien`, `muRhythmus`; eigene Zeichnungen der Instrumente ohne Emoji in `MUBILD`.

### Andere Sprachen für Eltern (`app/sprache.js`, `sprache/fr.js`, `pt.js`, `en.js`)

- Übersetzt sind der Elternbereich und die Hilfetexte hinter dem Fragezeichen. Aufgaben und Kinderseiten bleiben in der Schulsprache, Lizenzangaben im Wortlaut (`data-deutsch` am Element schaltet das Übersetzen ab).
- Der Code bleibt deutsch. Ein Beobachter ersetzt nach dem Zeichnen jeden Satz durch den Eintrag aus `sprache/<kürzel>.js`. Schlüssel: Zahlen als `#`, Namen der Kinder als `@`, Datum als `¤`, beliebiger Text als `~`, ohne Zeichen am Anfang. Mehrere Sätze werden einzeln gesucht. Fehlt ein Satz, bleibt er deutsch.
- `ST.settings.elspr` ist die gewählte Sprache. Ohne Wahl gilt im Elternbereich die Sprache des Geräts, die Hilfetexte der Kinder wechseln erst nach einer Wahl.
- Wer einen deutschen Satz im Elternbereich ändert oder ergänzt, ändert auch den Schlüssel in den drei Dateien. `node tools/sprache-pruefen.mjs` nennt fehlende Sätze.

### Fehlerbericht (`app/fehler.js`)

- Elternbereich, „Wie läuft es?“, Karte „Was war falsch?“: Aufgabe, Antwort des Kindes, richtige Antwort, nach Thema gruppiert, mit Lösungsweg und „Zum Üben geben“ (Auftrag).
- `P.fehler` hält höchstens 60 Einträge aus 30 Tagen, nur auf dem Gerät. Jede Darstellung in `RENDER` ruft vor `A.bad()` einmal `fbGab(aufgabe, antwort)` auf, `record()` speichert.
  Neue Darstellungen brauchen denselben Aufruf, sonst fehlt nur die gegebene Antwort.
- **7e bis 1re** (`app/fehler-labor.js`): eigene Karte mit einer Zeile je Jugendlichem auf der Übersicht des Elternbereichs und „Fehler ansehen“ auf der Familienseite. Im Labor selbst erscheint keine Liste.
  `fehlerMerken()` in `labor/labor.js` schreibt `p.fehler` (höchstens 60 Einträge aus 30 Tagen, ohne Sprint und ohne Erwachsene) mit fertigem Text statt Startzahl, weil der Elternbereich die Themen des Labors nicht lädt.
  Bilder über 4000 Zeichen (Landkarten) werden nicht gespeichert, Graphen als kleines SVG (`graphBild`). Zeichnungen mit eigener Klasse brauchen ihr CSS auch in `app/app.css` (`.flb .bz`). Neue Themen: Name auch in `sprache/*.js`. Ist der Speicher voll, fällt zuerst dieser Bericht weg (`p.fehlerWeg`), die Eltern sehen einen Hinweis. Aufgaben ohne Rechenweg bekommen die kurze Erklärung des Themas (`t.th`, Knopf „Kurz erklärt“). KaTeX lädt nur, wenn eine Formel vorkommt. Der Stand des Labors wird nicht abgeglichen, der Bericht zeigt also nur dieses Gerät.
  Prüfen: `node tools/labor-fehler-pruefen.mjs`.

### Eigene Lernlisten (`schule/listen.js`)

- Kinder ab Klasse 2, Jugendliche und Erwachsene legen auf der Seite „Karteikarten“ eigene Listen an, Eltern auch im Elternbereich. Drei Arten: Lernwörter (hören oder kurz
  sehen, dann schreiben; Groß und klein zählt), Vokabeln (Französisch, Lëtzebuergesch, Englisch, Portugiesisch, Spanisch, Italienisch) und Fragen mit Antworten.
- Aufbau in `P.kk`: Lernwörter `a:"w"`, `c:[[wort,"",satz]]`; Fragen `l:"q"`, `c:[[frage,antwort,"",[falsche]]]`; `ich:1` heißt vom Kind angelegt, das Kind darf sie ändern und löschen.
- „Viele auf einmal“ liest eingefügten Text: eine Zeile je Eintrag, `Wort = Übersetzung` oder `Frage = Antwort ; falsch ; falsch`.
- Fragen-Datei: `{"lernzoo":"quiz","d":[{"t":"Titel","l":"de","f":[{"q":"Frage","a":"richtig","x":["falsch","falsch"]}]}]}`. „Karten-Datei laden“ nimmt beide Formate.
- Andere Sprachen als Deutsch, Französisch und Lëtzebuergesch liest die Stimme des Geräts vor, nicht die mitgelieferte.

### Meine Figur (`app/figur.js`, `app/figur.css`)

- Menschliche Figur im Papierschnitt-Stil, selbst gezeichnet, in allen Klassen gleich. `figSvg(P.fig,{nah,teil,wink})` zeichnet sie als SVG, `figBaukasten()` ist der Baukasten (Gesicht, Haare, Oben, Unten, Extras). Alles ist frei, nur „Besonderes“ kostet Münzen (`P.figx`).
- Sie steht auf der Startseite neben dem Tier und ersetzt das Tierbild als Bild der Person (`avatarHtml`). `P.figaus` heißt: lieber das Tierbild. Klavier und Lesen zeigen weiter das Tier.
- Neue Personen gestalten sie als vierten Schritt, Erwachsene im Elternbereich unter „Personen und Aussehen“. Neue Formen und Farben stehen in `FIG`.

### Schreiben mit dem Finger (`schule/schreiben.js`, `schule/schrift.js`)

- Seite „Schreiben“ unter „Lernen“: kleine und große Buchstaben, Zahlen, Muster zum Lockern und Wörter (auch der eigene Name). Ablauf: zusehen, nachspuren, allein schreiben.
  Stand in `P.schr` (1 nachgespurt, 2 allein, 3 sitzt an einem zweiten Tag). In Klasse 1 und 2 kommt „Buchstaben schreiben“ auch in der Tagesrunde vor (Aufgabenart `schreib`).
- `schrift.js`: eigene Vorlagen als Mittellinien, Strich für Strich in Schreibrichtung, ohne fremde Schrift. `schBrett()` ist das Schreibfeld; mit Stift darf die Hand aufliegen.
- Schreibschrift (Lateinische Ausgangsschrift) ab Klasse 1 per Umschalter auf der Seite, Wahl in `P.schart`, Stand getrennt unter `s:`. `SCHRIFT.schreib` enthält die Buchstaben aufrecht, `schSchreib()` neigt sie und verbindet sie zu Wörtern, je nach tiefem oder hohem Bogen des Vorgängers. In der Tagesrunde gilt die Wahl ab Klasse 2.
- Prüfen: `node tools/schreiben-pruefen.mjs`. Bekannte Grenze: Formen, die sich nur in der Breite unterscheiden (0 und O, l und I), hält die Erkennung für gleich.

### 1×1 und verliebte Zahlen (`schule/einmaleins.js`, `schule/einmaleins.css`)

- Zwei eigene Bereiche auf „Lernen“, auf dem Handy direkt unter Mathe: „Einmaleins“ ab Klasse 2 (Goldtafel) und „Verliebte Zahlen“ ab Klasse 1 (Herzen, erst zu 10, danach zu 20 und 100). Vorschule und Erwachsene sehen sie nicht.
- Stand in `P.zs`: `m` 1×1 und `v` verliebte Zahlen mit einem Wert je Aufgabe und Tag (3 zweimal gewusst, 2 einmal gewusst, 1 richtig mit Hilfe oder im zweiten Anlauf, 0 mehrmals falsch), `b` Rekorde im Test, `r` geschaffte Reihen. „Gewusst“ heißt richtig, bevor die Hilfe kommt. Jede Antwort zählt; am selben Tag gilt gewusst vor vergessen und vergessen vor mit Hilfe (`zsBester()`), damit die abgetippte Lösung keinen Fehler ungeschehen macht.
  Zweimal gewusst, dann „sitzt“ die Aufgabe, auch am selben Tag: Gutes Üben soll sofort zu sehen sein. Ein späterer Tag mit 0 nimmt das wieder weg, danach reicht einmal. 6 × 7 und 7 × 6 sind eine Aufgabe, also 55 Aufgaben für 100 Felder.
- `zsWahl()` sucht die nächste Aufgabe aus: zuerst die Kernaufgaben (mal 1, 10, 2 und 5), Abgeleitetes erst nach seiner Grundlage (`zsBasis()`), höchstens vier angefangene Aufgaben zugleich. Dieselbe kommt nach drei anderen wieder, bis sie sitzt (sind keine drei anderen da, etwas früher); was sitzt, wird nach 1, 3 und dann alle 7 Tage nachgefragt. Eine Runde ohne Fehler reicht für alle Paare einer Stufe oder eine ganze Reihe und ist zu Ende, sobald alles sitzt und so viele Fragen dran waren, wie die Stufe Aufgaben hat. Hilfe kommt von selbst (`zsHilfe()`), die Lösung zum Abtippen erst nach dem dritten Fehler oder über die Glühbirne.
- Beim Üben läuft keine sichtbare Uhr. Die Hilfe kommt nach 9 Sekunden (bis Klasse 2), 8 (Klasse 3) oder 7 (ab Klasse 4), bei verliebten Zahlen mit einstelliger Antwort nach 7 oder 6 (ab Klasse 3), beim Vorlesen 2 Sekunden später (`zsDenk()`).
- Der Test (im Code: Blitz, 60 Sekunden) ist immer zu sehen und sagt, was noch fehlt. Er öffnet sich, wenn eine Reihe oder Stufe ganz sitzt, und bleibt dann offen; beim ganzen 1×1 ist er offen, solange mindestens fünf Aufgaben sitzen. Richtige Antworten zählen auch dort als gewusst, Fehler kosten nichts. Kein Ticket.
- Abgleich: `zsMerge()` vereinigt die Tage, am selben Tag gilt `zsBester()`. Je einmal am selben Tag auf zwei Geräten gewusst zählt als einmal; die nächste richtige Antwort holt es nach. Die 10 Münzen je geschaffter Reihe laufen über `einmal`.
- Prüfen: `node tools/einmaleins-pruefen.mjs`.


### Rechenkniffe (`schule/kniffe.js`, `schule/kniffe.css`)

16 schlaue Rechenwege für Klasse 1 bis 6, die in den Luxemburger Lehrplänen nicht stehen, vom Zählen mit den Fingern bis 99 bis zum Mal-Trick von Karazuba. Jeder Kniff führt in zwei bis fünf kleinen Schritten zum Ergebnis, das Kind tippt jeden Zwischenwert selbst ein.

- Neuer Kniff: `KN(id, Name, [von,bis], Beispiel, Merksatz, gen)`, Aufbau der Schritte im Kopf der Datei. Name auch in `sprache/*.js` (Ziffern als `#`).
- Kniffe sind Fertigkeiten mit `extra:1`. `skillsFor()` lässt sie aus, darum zählen sie nicht zum Mathe-Stand und kommen nicht in Lernweg, Boss oder Kennenlern-Runde. Der Lernstand liegt wie sonst in `P.skill`, neue Felder im Profil gibt es nicht.
- Seite „Rechenkniffe“ (`knSeite`) unter „Lernen“, auch über die Suche. In etwa jeder zweiten Tagesrunde ersetzt `knRunde` eine Mathe-Aufgabe durch einen Kniff, höchstens einen je Runde.
- Hilfe: nach dem 1. Fehler ein Hinweis, nach dem 2. die Zahl zum Abtippen, nach dem 3. wird sie eingesetzt und es geht weiter.
- Zum Thema gehören auch die Geschichten `k5-malnehmen` und `l8-malnehmen` und im Labor das Thema `kzt` mit dem Versuch „Schule gegen Trick“. Der KI-Rekord vom Herbst 2026 steht dort bewusst als noch nicht geprüft.
- Prüfen: `node tools/kniffe-pruefen.mjs`.
### Zusammen (`zusammen/`)

- Was Kind und Erwachsener gemeinsam machen, auf „Lernen“ und für Erwachsene über „Familie“. Jede Woche eine andere Landschaft mit fünf Stationen: Spiel, Gespräch, ein Spiel passend zu einer Übung, die gerade schwerfällt, Spiel, Geschichte. Stationen lassen sich in beliebiger Reihenfolge machen und tauschen. Offene Wochen bleiben zwölf Wochen lang erreichbar.
- Dazu unter „Ideen“ alle Spiele, Versuche, Rezepte, Basteleien, Zaubertricks, Schattentheater und Rhythmen mit Auswahl nach Art, Zeit, Ort, Wetter, Stimmung und Material, das Natur-Bingo (je Jahreszeit ein Blatt) und das Familien-Album. Unter „Reden“: Abendfrage, Gefühle, Gespräche, „Würdest du lieber …?“, Wut-Koffer, Atmen, Mut-Leiter, Danke-Glas, Frag Oma und Opa. Unter „Geschichten“: Baukasten (auch mit dem eigenen Tier), Weitererzählen, zu zweit lesen, Hören im Dunkeln, Abend-Ablauf. Unter „Familie“: Reihum (zwei bis vier Spieler, Geschwister aus der App bekommen dieselbe Karte), Groß gegen Klein, Ich bin der Lehrer, Familien-Olympiade mit Urkunden, Tiere machen es vor, Heute bestimme ich (einmal je Woche), Unser Gehege. Aus dem Album lässt sich eine Monatsseite drucken. Unter „Unterwegs“: In echt gesehen (Zeichen auch im Tier-Album), Luxemburg entdecken, Feste im Jahr, Spiele fürs Auto (nur zum Hören, dunkler Bildschirm), Warte-Spiele. Auf „Ideen“ dazu Wochenplan und eigene Ideen, in der Vorschau eines Spiels „Weglegen mit Uhr“. Elterntipps („So helfe ich gut“) stehen im Elternbereich.
- Lohn: je Erlebnis eine Albumkarte und höchstens ein Leckerli am Tag (`zuLohn`), keine Münzen. Karten aus „Familie“ (`zuTagKarte`) gibt es je Spiel und Tag einmal.
- **Gemeinsames Ziel:** Es zählen die Erlebnisse aller Kinder auf dem Gerät (`zuFamZahl`; gemeinsam Gespieltes nur einmal). Bei jedem zehnten zieht bei allen, die mitmachen, ein Tier ein (`zuZiel`, über `einmal` und `tierGeben`), sind alle da, gibt es drei Leckerli. Die Reihenfolge der Tiere ist je Kind und Ziel fest, damit zwei Geräte fast immer dasselbe holen.
- **Familien-Gehege:** der 3D-Zoo ohne Bearbeiten, zusammengestellt von `zuGehege` aus der Zahl der Erlebnisse. Nichts davon steht in `P.zoo3d`.
- **Inhalte**, alle selbst geschrieben: `spiele.js` (60 Spiele), `machen.js` (52 Ideen zum Selbermachen, Aufbau oben in der Datei; Herd, Messer und Allergene stehen im Hinweis für Erwachsene), `reden.js` (12 Themen, 60 Abendfragen), `gefuehle.js` (9 Gefühle, 32 Entscheidungen, 12 Koffer-Ideen, 10 Leitern, 10 Fragen an Großeltern), `abend.js` (12 Anfänge, 12 Lesetexte mit Rollen), `geschichten.js` (Bausteine), `familie.js` (60 Aufgaben reihum in vier Altersstufen, 42 Quizfragen für Große, 23 Wortpaare, 12 Disziplinen, 10 Bestimmer-Ideen), `raus.js` (12 Warte-Spiele, 6 mal 12 Aufgaben fürs Auto, 17 Ausflugsziele, 16 Feste mit Datum, bewegliche rechnet `zuOstern`; Preise und Uhrzeiten stehen absichtlich nicht darin). Die Seiten dazu stehen in `unterwegs.js`, die zu „Familie“ stehen in `team.js`; die Rechenaufgaben für „Ich bin der Lehrer“ erzeugt `zuArbeit`, die Bewegungen der Tiere `app/vormachen.js`. Ids nie ändern oder neu vergeben, sie stehen im Album. Bausteine der Geschichten nur hinten anfügen: Gespeichert werden nur ihre Nummern, das gilt auch für Koffer, Leiterstufen und Großeltern-Fragen.
- **Gefühle werden nirgends gespeichert** und bringen keinen Lohn, ebenso Koffer und Atmen. „Hören im Dunkeln“ liest die Texte aus `lesen/texte/`, der Bildschirm bleibt dabei höchstens 20 Minuten wach (`zuWach`).
- Neue Seite: in `ZU_SEITE` eintragen, den Rückweg in `ZU_HOCH`, Seiten ohne Leiste in `ZU_VOLL`.
- Der Wochenweg schlägt nur Spiele aus `spiele.js` vor. Mit Herz kommt etwas nach vier Wochen wieder, „Nichts für uns“ wird nicht mehr vorgeschlagen (`zuMag`). Eigene Ideen (`zuEigene` hängt sie bei jedem Öffnen an `ZU_SPIELE` an) gelten für alle Kinder auf dem Gerät und kommen alle acht Wochen an die vierte Station.
- **Stand:** `P.zus`, beschrieben oben in `zusammen.js`, vereinigt von `zuMerge` (Koffer `k`, Leitern `h`, Zettel `d`, eingezogene Tiere `t`, Bestimmer-Wahl `c`, gesehene Tiere `s`, Zeiten `p`, getauschte Vorschläge `q`, eigene Ideen `e` je Eintrag; Erledigtes gilt vor Offenem, Gelöschtes kommt nicht wieder).
- **Fotos** liegen nur auf dem Gerät (IndexedDB `lernzoo_fotos`), nie im Spielstand. `zuFotosAuf` räumt auf, wenn Karte oder Profil fehlen.
- **Geschichten mit KI** (`ki.js`, Familien-Extra, von Haus aus aus): Der Knopf erscheint nur mit verbundenem Home Assistant und gewähltem Claude-Dienst (Elternbereich, „Home Assistant“; `ST.settings.zuKi`, je Gerät). Der Auftrag (`zuKiAuftrag`) geht über `ai_task.generate_data` und enthält nur Tier, Ort, Thema, Länge und Lesestufe. `zuKiPruef` prüft Form und Vollständigkeit, den Inhalt prüfen die Eltern: Rechenaufgabe bei jedem Betreten und nach dem Warten, erst lesen, dann freigeben. Höchstens drei am Tag über alle Kinder (`P.zus.n`, Zähler je Gerät), auch misslungene zählen, weil sie meist schon Geld gekostet haben, höchstens 30 je Kind gespeichert. Google-Dienste werden nicht angeboten, deren Bedingungen schließen Apps für Kinder aus.
- Wörtliche Rede wird als »so« bestellt und als „so“ gezeigt: Schwächere Modelle schließen „so" mit einem geraden Zeichen, dann bricht die Antwort mitten im Text ab.
- Prüfen: `node tools/zusammen-pruefen.mjs` und `node tools/zusammen-ki-pruefen.mjs` (nachgestelltes Home Assistant aus `tools/ha-nachgestellt.mjs`, keine Kosten).

### Klavier stimmen (`stimmen/`)

Eigene Seite für Erwachsene, erreichbar aus dem Elternbereich oder direkt unter `stimmen/`. Ablauf: ansehen, messen, Weg wählen, Werkzeug und Griff, stimmen, nachmessen.

- `klang.js`: Messung. Klaviersaiten sind steif, ihre Teiltöne liegen höher als beim Rechenmodell der Gitarren-Stimmgeräte. Die App misst das je Klavier (B),
  berechnet daraus eine gespreizte Stimmkurve und hört im Bass auf höhere Teiltöne. `schwebung()` erkennt, ob zwei oder drei Saiten eines Tons zusammenpassen.
- `plan.js`: Aus der Messung folgt der Weg: nur schiefe Töne, ganzes Klavier fein, auf eigener Höhe sauber oder in Stufen von höchstens 45 Cent auf 440 Hz. Zu hohe Saiten
  kommen zuerst dran, nach jedem Durchgang wird neu gemessen.
- `mikro.js` (Mikrofon, alle Sprachfilter aus), `anleitung.js` (Texte, eigene Zeichnungen), `stimmen.js` (Oberfläche, Spielstand `stimmen_v1`).
- `mechanik.js`: Tasten einstellen (nur aufrechte Klaviere). Bewegliches Modell der Mechanik, sieben Fragen, Befund, dann die Piloten Schritt für Schritt nachstellen. Auslösung,
  Tastentiefgang und Achsen verweist die App an eine Fachperson.
- Prüfen: `node tools/stimmen/pruefen.mjs` rechnet mit künstlichen Klaviertönen. Bekannte Grenze: Die obersten Töne klingen sehr kurz, dort ist die Messung gröber.

### Klavierunterricht (`klavier/`)

Eigene Seite für Kinder ab Klasse 1 bis Erwachsene, erreichbar über „Heute“ und „Lernen“ oder direkt unter `klavier/`. **Kinder und Jugendliche sehen das Klavier erst, wenn ein Erwachsener es
im Elternbereich unter „Klavier“ einschaltet** (`P.klavier`, im Labor `p.klavier`); ausgeschaltet bleibt der Stand gespeichert. Erwachsene haben es immer. Eigener Spielstand `klavier_v1`.

- **Weg**: 8 Stufen mit 103 Schritten (`lehrplan.js`), 43 Stücke und 13 Technik-Übungen (`stuecke.js`). Die tägliche **Klavierstunde** mischt Neues, Wiederholung, Notenlesen, Rhythmus und Gehör.
  Alter (bis 9, 10 bis 13, 14 bis 17, erwachsen) ändert Sprache, Länge, Gestaltung und Startstücke. Ein Stück lernt man in drei Schritten: Anhören, Lernen (die App wartet auf den richtigen Ton), Mit Band im Takt.
- `ohr.js`: Tonerkennung für echte, auch verstimmte Klaviere. Verglichen wird der Klang kurz nach dem Anschlag mit dem davor, so stört Nachklang nicht. Beim **Einmessen** wird die Tonhöhe
  jeder Taste gespeichert. Die eigene Begleitband zieht die Klasse `Echo` vom Gehörten ab (sie schätzt Verzögerung und Lautstärke des Lautsprechers laufend).
- `klang.js`: Klavierton aus Aufnahmen, Begleitband in 11 Stilen aus dem Programm, gestimmt auf das eingemessene Klavier. `noten.js`: Kurzschrift und Notenbild. `spiel.js`: Eingang (Mikrofon, Bildschirm, MIDI) und Übungen.
- Münzen: Für die erste Klavierstunde am Tag legt die Seite 10 Münzen in `klavier_lohn`, die Startseite bucht sie (`klavierLohn` in `app/seiten.js`).
- Neues Stück: Eintrag in `stuecke.js`, Schritt in `lehrplan.js`, dann `node tools/klavier/pruefen.mjs` (Takte, Silben, Harmonien, Fingersätze, Lehrplan, Tonerkennung mit künstlichem Klavier).
- **Noten vom Foto** (Startseite vom Klavier und über jeder Stückliste; `scan.js`, `eigene.js`, `blatt/`): Gedruckte Noten fotografieren, prüfen, verbessern, als eigenes Stück üben (Anhören, Lernen, Mit Band, Tempo). Alles läuft auf dem Gerät.
  `blatt/linien.js` gleicht Schatten aus, findet die Notenlinien auch in gewölbten und schrägen Fotos und zieht jede Zeile gerade. `noten.onnx` (eigenes kleines Netz, 1,3 MB, ONNX Runtime Web aus `tts/ort/`)
  erkennt 34 Zeichen, `zeichen.js` macht daraus Orte, `lesen.js` Takte: Tonhöhe aus Schlüssel, Tonart und Vorzeichen; Längen so, dass jeder Takt genau aufgeht. Was nicht sicher passt, wird orange.
  `eigene.js` wandelt in die Kurzschrift um, sucht Begleitakkorde und speichert unter `klavier_noten_v1`. Weitergabe an ein anderes eigenes Gerät als Datei.
  Nicht gelesen werden Handschrift, Fingersätze, Text, Wiederholungen, Verzierungen und Taktwechsel; zwei Stimmen in einer Hand werden zusammengefasst.
  Gemessen (25.12.2026): 56 gesetzte Seiten, sauber und als nachgestelltes Foto: rund 99 % der Töne und 94 % der Takte ganz richtig. 15 echte Handyfotos einstimmiger Noten: rund 98 % der Töne auf 13 üblichen Blättern,
  deutlich weniger bei sehr schräger Aufnahme und bei Wechseln in den C-Schlüssel. Echte Fotos von Klaviernoten mit zwei Zeilen wurden noch nicht gemessen.
  Netz neu trainieren: `tools/klavier/netz/`. Prüfen: `node tools/klavier/noten-pruefen.mjs`. Bei neuem `noten.onnx` CACHE in `sw.js` hochzählen.
- Grenzen: Die App hört Töne, sie sieht keine Hände. In der tiefen Lage und bei sehr lauter Begleitung überhört das Mikrofon eher einen Ton, dann einfach noch einmal spielen oder Kopfhörer nehmen.
  MIDI geht nur in Browsern mit Web MIDI (Chrome auf Android und Computer), nicht in Safari.

### Lesen (`lesen/`)

Eigene Seite für alle ab Klasse 1, erreichbar über „Lernen“, im Labor über „Heute“ oder direkt unter `lesen/?kind=<id>` bzw. `?labor=<id>` (`&g=<Geschichte>` öffnet eine Geschichte). Eigener Spielstand `lesen_v1`, Aufbau in `stand.js`.

- `texte/*.js`: 67 selbst geschriebene Geschichten und Sachtexte (Deutsch Klasse 1 bis Erwachsene, Französisch in drei Stufen) mit gut 500 Fragen. Aufbau der Zeilen im Kopf von `bibliothek.js`. Neue Geschichte: eintragen, dann `node tools/lesen/pruefen.mjs`.
- Vorschule (`P.grade===0`): dieselben Geschichten wie in Klasse 1, Text und Fragen werden von selbst vorgelesen (`selbstVor()` in `stand.js`).
- `quiz.js`: drei Schwierigkeiten (1, 2 oder 3 Punkte je Frage), kein Punktabzug, das beste Ergebnis zählt. Das Leseprofil nach Frageart zählt nur den ersten Versuch.
- `buecher.js`: echte Bücher mit Lesezeit und Lesetagebuch. Punkte je zehn Seiten (5 bis 30), bei Kindern nach Bestätigung im Elternbereich (`app/lesen.js`, Seite „Lesen“). Fragen zu fremden Büchern liefert die App nicht mit, das ist rechtlich nicht geklärt.
- Eigene Quiz lassen sich als Datei weitergeben: `{"lernzoo":"quiz","d":[{"t":"Titel","l":"de","f":[{"q":"Frage","a":"richtig","x":["falsch"]}]}]}`.
- `urkunde.js`: Urkunde für alle Bereiche, braucht nur diese Datei: `urkunde({name, anlass, text, datum, bild, farbe, pfad})` zeigt sie an, druckt (A4 quer) und sichert sie als Bild.
- Münzen: 5 für das erste geschaffte Quiz je Geschichte, höchstens 15 am Tag, über `lesen_lohn` (`leseLohn` in `app/lesen.js`).

### Labor: 7e bis 1re (`labor/`)

Eigene Seite ohne Zoo für das Lycée, erreichbar über „Wer lernt?“ oder direkt unter `labor/`. Vier Seiten: Heute (das eine Thema, das gerade am meisten bringt), Fächer (mit Suche), Labor, Stand.
Erwachsene öffnen von ihrer Seite aus einzelne Themen (`labor/?erw=<id>&t=<Thema>`) oder die Berufe (`&beruf=1`) mit eigenem Stand.

- Klassen 7e, 6e, 5e, 4e, 3e, 2e, 1re, Zweig **Classique (ESC)**, **Général (ESG)** oder **Beruf (DT, DAP, CCP)** ab 4e, Mathe normal oder vertieft,
  Mathe-Aufgaben auf Deutsch oder Französisch.
- 134 Themen in 21 Fächern und 84 Themen in zwölf Fachrichtungen (Latein, Spanisch und Italienisch zuerst aus), dargestellt als Periodensystem. Ein Element füllt sich, je besser das Thema sitzt.
- Zu jedem Thema: kurze Erklärung, Beispiel mit Lösung, 8 Aufgaben. Dazu gemischte Runden mit Wiederholung, Sprint
  (90 Sekunden), sechs Versuche mit Reglern und eine Auswertung.
- **Etappen** (`etappen.js`): Der Rechenweg wird Zeile für Zeile selbst eingetippt. **Erst lernen**: Karten vor den Fragen.
- **Mathe erleben** (`praxis.js`): 69 Arten von Aufgaben mit Bild aus Weltraum und Alltag, auch zu Logarithmus, Ableitung und Integral.
- **Rechenzeile**: Im Zahlenfeld darf eine Formel stehen, zum Beispiel `(40+20)×10`. „Prüfen“ rechnet sie zuerst aus (`schule/rechner.js`, ohne `eval`).
- **Brüche eintragen** (`schule/brueche.js`, auch im Lern-Zoo): Ist die Antwort ein Bruch (`frac()` in `kern.js`, im Lern-Zoo `bruchQ()` in `index.html`), stehen Zähler und Nenner als zwei Felder bereit, dazu die Ganzen.
  Gleichwertige Brüche zählen. Steht „kürze“ in der Aufgabe (Lern-Zoo: `kuerz:1`), kommt zuerst ein Hinweis. Wer im Labor mit Brüchen rechnet, landet in der Rechenzeile, das Ergebnis kommt als Bruch zurück. `dezi:1` verlangt eine Kommazahl.
  Im Lern-Zoo wechseln sich Eintragen und Auswahl ab Klasse 4 ab. Prüfen: `node tools/brueche-pruefen.mjs`.
- **Globus**, **Begleiter** (`begleiter.js`, freiwillig, höchstens dreimal füttern am Tag) und **Fokuszeit**.
- `kern.js` (Werkzeuge, `topic({...})`), `mathe.js`, `natur.js`, `sprachen.js`, `welt.js`, `natur2.js`, `geo.js`, `mehr.js`, `leben.js` (Themen), `versuche.js`,
  `labor.js` (Oberfläche, Spielstand `labor_v1`).
- Die Mathe-Themen je Klasse folgen öffentlichen Programmen Luxemburger Lycées, die übrigen Fächer sind eine eigene
  Einschätzung. Die Zuordnung ist von keiner Lehrkraft geprüft, die Sektionen der oberen Klassen sind nicht einzeln abgebildet.

### Fachrichtungen (`labor/beruf*.js`)

- **Technik**: Elektro, Informatik, Bau, Mechanik (je 9 Themen), Mechatronik (6). **Handwerk**: Heizung und Sanitär, Auto, Holz (je 6). **Gesundheit und Soziales**: Pflege, Soziales und Erziehung (je 6). **Wirtschaft und Verwaltung**: Büro und Buchhaltung, Verkauf und Lager (je 6). Vom Einstieg bis zum Abschlussniveau, alles auf Deutsch und Französisch (Schalter DE/FR, `p.LB`), dazu 15 Simulationen:
  Stromkreis im Haus, Wechselschaltung, Netzwerk reparieren, Träger belasten, Wand dämmen, Getriebe, Förderband mit Selbsthaltung, Heizung abgleichen, Wärmepumpe, Anhalteweg, Dach planen, Herzdruck im Takt, Streit in der Bauecke, Gewinnschwelle, Lager steuern.
- Wer eine Richtung im Profil hat (`p.r`), sieht ihr Fach im Lernplan und bekommt mindestens drei Aufgaben daraus je gemischter Runde. Unter Labor, „Berufe“ kann jeder in alle Richtungen schauen.
- `beruf.js`: Liste `BERUF`, Helfer `beruf(...)` (Thema), `bank2` (Fragen, zwei Zeilen je Frage: deutsch, französisch), `gr` (Rechenaufgabe mit Rundung), `Z` (Zeile im Rechenweg), `BZ` (Zeichnungen).
  `beruf-<name>.js`: Inhalte je Richtung. `beruf-versuche.js`, `beruf-versuche2.js`, `beruf-versuche3.js`: Simulationen, gemeinsame Helfer in `VH`.
- Neue Richtung: Eintrag in `LYCEE.richtungen` (mit `fach`) und in `BERUF` (mit Gruppe `g` aus `BERUFG`), Name in `FACH` (`labor.js`), Farbe in `labor.css`, Zeichen mit `tools/symbole.mjs`, neue Datei in `labor/index.html` und `sw.js`.
- Alle Aufgaben sind selbst geschrieben, Zahlen sind Übungswerte ohne Sicherheitsbeiwerte. Namen der Abschlüsse nach der amtlichen Berufsliste (Mémorial A 355 vom 1.8.2025, Annexe A) und den Broschüren von men.public.lu.
  Sicherheitsregeln nach den Empfehlungen der Unfallversicherung AAA (Kapitel 3 Bau, Kapitel 11 Holzmaschinen, Kapitel 14 Elektrizität), Warmwasser und Legionellen nach der Direction de la santé, Reifen und Winter nach guichet.lu. Die Hochvolt-Regeln am Auto sind allgemeines Fachwissen (Thema der DGUV Information 209-093, nicht im Original geprüft).
  Pflege: Handhygiene nach WHO, Wiederbelebung nach Resuscitation Council UK 2025. Wirtschaft: Rechnung, Urlaub, Arbeitszeit, Garantie und Widerruf nach guichet.lu, Mindestlohn und Beiträge nach den Sozialparametern vom 1.6.2026 (PwC), TVA-Sätze nach europa.eu. **Beträge und Sätze veralten:** bei jeder Änderung in `beruf-buero.js` und `beruf-verkauf.js` nachziehen.
  Kanner-Jugendtelefon nach police.public.lu, Aufbewahrungsfrist nach guichet.lu, Verbot körperlicher Strafen nach endcorporalpunishment.org. Die Modulpläne der Schulen lagen nicht vor; von Fachlehrkräften ist nichts geprüft.

### Karten und Globus (`karten/`)

- Umrisse aus Natural Earth (gemeinfrei), erzeugt mit `tools/karten.mjs`; 95 Länder, 142 Städte (`tools/staedte.txt`).
- **Globus-Reise** (`globus.js`): Das Kind dreht, die App wählt das Land nach Klasse und Können (Lernkasten mit fünf Stufen). Wer ein Land
  zweimal und viermal richtig erkennt, gewinnt dessen Tiere. 21 davon gibt es nur dort (`zootiere.js`).

### Fürs Leben (`fragen/alltag.js`, `schule/leben.js`)

- 13 Themen als kurze Szenen mit Entscheidung: Sicherheit, Straße, Notruf, Essen, Fitness, Gesundheit, Geld, Internet, Benehmen, Gefühle,
  Haushalt, Werken, Dranbleiben. Nach jeder Antwort steht das Warum.
- Dazu Bewegungspause, Teller bauen, Notruf üben (ruft niemanden an) und die Notfall-Karte.
- Die Inhalte sind selbst geschrieben und nicht von Fachleuten geprüft.

### Dranbleiben ohne Handysucht (`schule/pause.js`)

- **Feierabend**: 45 Minuten am Tag bis Klasse 2, danach 75 (Lernen und Spielen zusammen), im Elternbereich änderbar. Eine angefangene Runde darf fertig werden,
  Eltern können um 15 Minuten verlängern. Nach 30 Minuten am Stück kommt eine Augenpause.
- **Fokuszeit** belohnt das Weglegen des Handys. **Mein Vorsatz** ist eine einzige kleine Gewohnheit mit festem Zeitpunkt.
- Die Serie hat Ruhetage (zwei pro Woche). Es gibt keine Benachrichtigungen.

### Spiel-Tickets (`index.html`, vor `earn`)

- Mengen stehen in `TICKETS`: Tagesrunde und Freitags-Boss 3, Übungsrunde, Schul-Paket, Prüfung und Karteikarten (ab 5) 1. Dazu Tickets aus Schatzkiste,
  Wochen-Aufgabe, Geschenk des Begleittiers und beim Freischalten eines Spiels.
- Tickets nur mit `ticketPlus(P, n)` und `ticketMinus(P)` ändern, nie `P.tickets` direkt. Jedes Gerät führt in `P.tk` sein eigenes Konto, darum geht beim
  Abgleich nichts verloren und nichts kommt doppelt. Prüfung: `tools/tickets-pruefen.mjs`.

### Abgleich zwischen Geräten (`app/abgleich.js`)

- Münzen, Futter, Leckerli, Erfahrung, Lernstand, Talente und Statistik laufen über ein Konto je Gerät (`P.kto`). Der Abgleich zählt die Konten zusammen,
  darum geht nichts verloren und mehrfacher Abgleich ändert nichts. `P.coins`, `P.food`, `P.st` … dürfen wie gewohnt direkt geändert werden, `save()` bucht den Unterschied.
- Neuer Zähler: in `ktoWerte` eintragen. Neue Liste oder neues Feld: in `lernMerge` festlegen, wie zwei Stände zusammenkommen, sonst gilt das zuletzt gespeicherte Gerät.
- Belohnung oder Kauf, den es nur einmal gibt (Abzeichen, Gehege, Medaille, Auftrag): mit `einmal(P, name, fn)`. Was es einmal am Tag gibt (Alltags-Aufgabe, Schatzkiste,
  Zoo-Eintritt): mit `einmalTag(P, art, fn, was, tag)`. Sonst zählt es doppelt, wenn zwei Geräte es bekommen, bevor sie sich abgleichen.
- Die letzten acht Antworten je Thema (`s.h`, daraus wird „sicher“ oder „schwach“) nur mit `antwort(s, wert)` ergänzen: Es merkt die Zeit, damit beide Geräte zählen.
- Etwas aus einer Liste löschen: zusätzlich `wegMerken(P, key)` aufrufen, sonst bringt das andere Gerät es zurück.
- Geräte mit alter Fassung dürfen mitspielen: `altBuchen` erkennt, was sie geändert haben. War der Stand schon vor dem Update verschieden, gilt der höhere Wert.
- Bekannte Grenzen: Lesen, Klavier und Labor haben eigene Speicher und laufen nicht über GitHub. Wird ein Gerät aus dem Backup eines anderen eingerichtet und beide werden
  weiter benutzt, teilen sie sich ein Konto, dann zählt nur der höhere Stand. Ein Gerät mit alter Fassung, das ohne Netz spielt, übernimmt beim Abgleich den neueren Stand
  und verliert dabei sein eigenes Spiel, bis es die neue Fassung geladen hat. Bekommt es dieselbe Tages-Belohnung wie ein neues Gerät, zählt sie doppelt. Das gilt auch für
  Abzeichen und Sterne, bis das alte Gerät nach dem Update zum ersten Mal abgeglichen hat. Ein Kauf in dieser Zeit kann zurückerstattet werden. Spielen zwei alte
  Geräte zugleich, zählt zwischen den beiden der höhere Wert. Kauft ein altes Gerät Deko und entfernt sie wieder, kann ein gleich teurer Kauf eines anderen Geräts zurückerstattet werden. War ein Gerät über 30 Tage nicht im Abgleich, können Tages-Belohnungen von davor doppelt zählen. Ein gelöschtes Profil
  kommt über GitHub zurück, solange es dort noch gespeichert ist.
- Prüfen: `node tools/abgleich-pruefen.mjs`, mit zweiter Adresse auch gegen eine alte Fassung.

### Kein Tier doppelt

Tiere kommen nur über `tierGeben(P, wunsch, nur)` ins Album (`index.html`, vor `ensureRewards`). Die Funktion vergibt nie ein
Tier, das schon da ist. Jede neue Belohnung mit einem Tier muss sie benutzen, nie `P.album[...]` direkt schreiben.
Das Begleittier zählt zur Sammlung. Sind alle 85 Tiere da, kommt eins zu Besuch und bringt Münzen, der Boss macht ein Tier golden.
Für Tiere, die bis zum 29.12.2026 doppelt kamen, schenkt `ersatzZeigen` einmalig fehlende (`P.ersatz` zählt mit).
Bekannte Grenze: Spielt ein Kind auf zwei Geräten ohne Internet, wissen die Geräte nichts voneinander.
Prüfen: `node tools/tiere-pruefen.mjs`.

**Gutscheine:** Was auf einem Gerät eingelöst oder bestätigt wurde, bleibt es nach jedem Abgleich (`gutscheinMerge`). Prüfen: `node tools/gutscheine-pruefen.mjs`.

### Automatische Prüfungen (`tools/alles-pruefen.mjs`, `.github/workflows/`)

GitHub prüft den Lern-Zoo bei jedem Vorschlag (Pull Request) und nach jedem Mergen. Das Ergebnis steht unten im Pull Request und unter „Actions“.

- **Lern-Zoo prüfen** (`pruefen.yml`): alle Skripte `tools/**/*pruefen.mjs` in Chrome, die mit Browser auch im Safari-Motor (WebKit von Playwright).
- **iPad und iPhone** (`simulator.yml`): alle Hauptseiten in Apples Safari auf einem nachgebildeten iPad und iPhone, sonntags und auf Knopfdruck, etwa eine Viertelstunde. Steht dort „not acquired by Runner“, hatte GitHub keinen Mac frei: einfach später neu starten. macOS ist bei GitHub nur kostenlos, solange das Repo öffentlich ist.
- `tools/seiten-pruefen.mjs` öffnet jede Hauptseite, jedes Mini-Spiel und den Elternbereich in vier Größen und meldet Fehler, fehlende Dateien, leere und zu breite Seiten.
- Selbst starten: einmal `npm install --no-save playwright@1.66.1 && npx playwright install --with-deps chromium webkit`, dann `node tools/alles-pruefen.mjs` oder `node tools/alles-pruefen.mjs webkit`. Ein einzelnes Skript im Safari-Motor: `MOTOR=webkit` davor.
- Neues Prüfskript: Name endet auf `pruefen.mjs`, bei Fehlern `process.exit(1)`. Mit Browser: `playwright[process.env.MOTOR || 'chromium']` statt `chromium`, Adresse der App (`…/index.html`) aus `process.argv[2]`, sonst `http://localhost:8123/index.html`; an der 8123 erkennt der Starter, dass das Skript eine Adresse braucht. Es läuft dann von selbst mit.
- Grenze: Weder WebKit noch der Simulator sind ein echtes iPad. Ton, Mikrofon, Stimmen und Flüssigkeit am Gerät ausprobieren.

### Fragen-Pakete und „nie doppelt“

Die meisten Aufgaben stehen in eigenen Dateien im Ordner `fragen/` (ein Paket je Fach). Ein Paket meldet sich mit
`LZ_MORE.push(function(){ … })` an und benutzt darin `skill({...})` für ein neues Thema oder
`more(id, gewicht, fn, vonKlasse, bisKlasse)` für eine weitere Aufgabenform in einem vorhandenen Thema.
Neue Datei: in `index.html` als `<script src="fragen/…js">` und in `sw.js` (Liste `FILES`) eintragen.

Die App merkt sich je Kind jede gestellte Frage (`P.seen`, Abschnitt „8b) NIE DOPPELT“) und stellt sie nicht noch einmal.
Ist ein kleines Thema durchgespielt, kommt eine verwandte Aufgabe aus demselben Fach. Im Elternbereich lässt sich das
unter „Immer neue Fragen“ ändern. Alle Aufgaben sind selbst geschrieben, nichts stammt aus Schulbüchern oder anderen Apps.

## Quellen und Lizenzen

Aufgaben, Texte, Programm und App-Symbol sind für den Lern-Zoo selbst gemacht. Was von anderen stammt, darf auch
gewerblich benutzt werden (Stand der Prüfung: 23.12.2026):

- **3D-Tiere**: **Mint** (CC0, gemeinfrei) und **PolyWorld** von Henry Luo (MIT, vier Teile CC BY 4.0);
  in den kleinen Tierbildern vom Globus auch **vinish.dev** (CC BY 4.0). Der Clownfisch ist ein eigenes Modell (`tools/make-clownfish.mjs`).
  Einzelheiten: [models/CREDITS.md](models/CREDITS.md).
- **Landschaften im 3D-Zoo** (Ordner `umwelt/`): **Poly Haven** und **Mint** (beide CC0, gemeinfrei); Bäume, Gras, Wasser und
  Unterwasserwelt entstehen im Programm. Einzelheiten: [umwelt/CREDITS.md](umwelt/CREDITS.md).
- **Landkarten**: Natural Earth (gemeinfrei) über world-atlas (ISC).
- **Tierfotos**: 80 Fotos von Flickr (über Open Images V7), alle unter CC BY 2.0.
  Titel, Namen und Links: [photos/CREDITS.md](photos/CREDITS.md).
- **3D-Technik**: [three.js](https://threejs.org) und meshoptimizer (MIT).
- **Schriften**: Fredoka und Nunito (SIL Open Font License 1.1), eingebettet.
  Lizenztexte: [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md).

In der App steht dasselbe im Elternbereich unter „Quellen und Lizenzen“.
