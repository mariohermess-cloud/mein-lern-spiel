# Lern-Zoo: Regeln für die Arbeit am Projekt

Offline-Lernspiel für Kinder (Vorschule bis 1re) und Erwachsene in Luxemburg, live auf GitHub Pages: Was auf `main` liegt, ist kurz danach bei den Kindern.
Technik und Aufbau stehen im `README.md`; den Abschnitt zum betroffenen Bereich vor der Änderung lesen. Hier steht, was für jede Arbeit gilt.

Alles auf Deutsch: Antworten, App-Texte, Kommentare, Commits, PRs. Antworten kurz und ohne Fachsprache.

**Offene Punkte:** `OFFENE-PUNKTE.md` im Hauptordner zu Beginn jeder Sitzung lesen und am Ende nachführen: Neues eintragen, Erledigtes löschen. Gilt für Claude und Hermes.

## Ablauf

1. Mit AutoHarness (github.com/D-Shey/autoharness) arbeiten: `autoharness --version` prüfen, dann den Skill `autoharness` aufrufen und die Aufgabe mit dem Wortlaut des Besitzers starten, dabei Namen und andere private Angaben weglassen: Wörter daraus gehen als Suche an fremde Verzeichnisse.
   Fehlt es in einer Cloud-Sitzung, diese Fassung einrichten (vom Besitzer am 30.12.2026 freigegeben, andere Fassungen und `autoharness update` nur mit seinem Ja); auf einem eigenen Rechner stattdessen anhalten und Bescheid geben:
   `uv tool install "git+https://github.com/D-Shey/autoharness@ebb341bfd609131e6e7699366f0813fb28954626" && autoharness --agent claude install-skill --user`
   `light` für Texte und Tippfehler, `full` für Funktionen, Fehler und Umbauten, `reviewed` für Kundendaten, Rechnungen, Zahlungen, Anmeldung und die Live-Seite.
   Weil `main` immer live geht, heißt das hier: `reviewed`, sobald Spielstände, Abgleich, Anmeldung, Bezahlen oder die Veröffentlichung selbst betroffen sind.
2. Bei `full` und `reviewed` den Plan in höchstens 10 Zeilen zeigen (Ziel, Dateien, was unverändert bleibt, Prüfung) und auf das OK des Besitzers warten.
3. Bei Aussehen und größeren Umbauten vorher nach dem Geschmack fragen, am besten mit zwei oder drei Entwürfen als Bild.
4. Das Ja des Besitzers einholen vor: Push, Merge, Änderung an Live-Daten, neuem Skill, MCP-Server oder Paket (ausgenommen die oben genannte Fassung von AutoHarness).
5. Bei `reviewed` prüft jemand, der nicht mitgebaut hat. Zum Schluss `autoharness teardown` und ein kurzer Bericht: geändert, geprüft mit Ergebnis, offen.

`autoharness yolo` und `autoharness permissions enable` bleiben unbenutzt. Der Ordner `.autoharness/` wird nicht eingecheckt.

## Privates

Das Repo ist öffentlich. Vornamen, Adressen, Tokens, Webhook-Adressen, Schulfotos und Inhalte aus Schulheften gehören nicht hinein, auch nicht in Tests, Bilder oder PR-Texte. Testkinder heißen „Test“.

## Seiten und Bedienung

- Das Wichtigste ist auf 390 × 664 (iPhone mit Browserleiste) ohne Scrollen zu sehen. Ein farbiger Hauptknopf je Seite, alles Weitere einen Tipp tiefer.
- Jede geänderte Seite in 390 × 664, 834 × 1120, 1194 × 750 und 750 × 342 ansehen, dazu alle betroffenen Gestaltungen (`data-stil` a, b, d; die vierte, c, ist das Labor mit eigenem CSS).
- Umordnen statt löschen: Jede vorhandene Funktion bleibt erreichbar. Alle Klassen bleiben in der Auswahl direkt sichtbar.
- Neues Lernangebot: `lernMehr()` in `app/lernen.js`. Neue Einstellung: Unterseite in `EL_SEITEN` (`app/eltern.js`). Neuer Hilfetext: `HILFE` (`app/hilfe.js`). Die Startseite der Klassen 3 bis 6 bekommt nichts dazu.
- Deutsche Sätze im Elternbereich auch in `sprache/fr.js`, `sprache/pt.js` und `sprache/en.js` ändern.
- Für Kinder lieber zu leicht als zu schwer. Hilfe kommt in Stufen von selbst, Fehler kosten nie Münzen.

## Spielstand

Kinder spielen auf mehreren Geräten. `mergeProfile` nimmt ohne eigene Regel den zuletzt gespeicherten Stand; so gingen Tickets verloren und eingelöste Gutscheine kamen zurück. Doppelte Tiere hatten eine andere Ursache: Mehrere Stellen vergaben sie.

- Jedes neue Feld im Profil braucht eine Regel in `mergeProfile` (`index.html`): Was gilt, wenn zwei Geräte verschieden weit sind? Gesammeltes vereinigen, Zähler je Gerät führen (Vorbild `P.tk`). Mit zwei Ständen in beide Richtungen prüfen.
- Münzen, Zähler und Lernstand laufen über Konten je Gerät (`app/abgleich.js`, Regeln im README). Belohnung oder Kauf, den es nur einmal gibt, über `einmal` oder `einmalTag`, sonst zählt er auf zwei Geräten doppelt.
- Tickets nur über `ticketPlus` und `ticketMinus`, Tiere nur über `tierGeben`, eingelöste Gutscheine über `gutscheinMerge`.
- Alte Spielstände ohne das neue Feld müssen weiter laufen.

## Aufgaben

- Neue Fragen in `fragen/` mit `skill({...})` oder `more(...)`, selbst geschrieben, mit Lösungsweg. Unterscheidet nur ein Bild die Aufgabe, `key` mitgeben, sonst greift „nie doppelt“ falsch.
- Temperaturen in °C, Änderungen und Unterschiede in K mit `kelvin:1`.
- Rechenwege in großer Zahl erzeugen und unabhängig nachrechnen. Neue Emojis nur aus der Zeit vor 2020, ältere Tablets zeigen neuere nicht (im Bestand gibt es noch neuere, etwa die Münze 🪙).

## Inhalte und Lizenzen

Die App soll verkauft werden. Erlaubt sind eigene Inhalte, CC0, Gemeinfreies, MIT, ISC, Apache 2.0, SIL OFL und CC BY mit Namensnennung. NC, SA und unklare Herkunft scheiden aus. Andere Apps sind Vorbild für Ideen, nie für Texte, Bilder, Namen oder Gestaltung.

Fremdes eintragen in `creditsCard()` (`index.html`), `THIRD-PARTY-LICENSES.md` und der passenden Liste: `models/CREDITS.md`, `photos/CREDITS.md`, `umwelt/CREDITS.md` oder `tts/CREDITS.md`.

## Dateien und Offline

Neue Skripte, CSS und kleine Bilder in `FILES` in `sw.js` eintragen, dazu in die Seite, die sie lädt (`index.html` oder die eigene in `labor/`, `lesen/`, `klavier/`, `stimmen/`). Tiermodelle, Tierfotos und Stimmen stehen nicht in `FILES`, weil sie zu groß sind; sie werden erst bei Gebrauch gespeichert. Bei jeder Änderung an Dateien der App `CACHE` in `sw.js` um eins hochzählen: Bilder, Modelle, `sprache/` und `malen/` kommen auf den Geräten sonst weiter aus dem alten Speicher. Erzeugte Dateien wie `malen/zahlen.js` und `malen/ausmalen.js` nur über ihre Skripte in `tools/` ändern.

## Prüfen

Alles auf einmal, mit eigenem Server: `node tools/alles-pruefen.mjs` (Chrome) und `node tools/alles-pruefen.mjs webkit` (Safari-Motor, Einrichtung im README unter „Automatische Prüfungen“). GitHub startet beides bei jedem PR selbst. Neue Skripte `tools/**/*pruefen.mjs` laufen dort von allein mit. Einzeln:

Die Browser-Prüfungen brauchen Playwright mit Chromium (in der Cloud vorhanden). `export NODE_PATH=$(npm root -g)`, dann im Hauptordner `python3 -m http.server 8123` im Hintergrund starten.

| Geändert | Prüfung |
|---|---|
| Startseite oder „Lernen“ | `node tools/weg-pruefen.mjs` |
| Tickets, Spielzeit, Pausen | `node tools/tickets-pruefen.mjs` |
| Gutscheine, Abgleich | `node tools/gutscheine-pruefen.mjs`, `node tools/abgleich-pruefen.mjs` |
| Tiere, Belohnungen, Runden | `node tools/tiere-pruefen.mjs` |
| Elternbereich, Hilfetexte | `node tools/sprache-pruefen.mjs` |
| Labor, Fehlerbericht 7e bis 1re | `node tools/labor-fehler-pruefen.mjs` |
| Vorlesen | `node tools/mitlesen-pruefen.mjs` |
| Schreiben | `node tools/schreiben-pruefen.mjs` |
| 1×1, verliebte Zahlen | `node tools/einmaleins-pruefen.mjs` |
| Rechenkniffe, Labor-Thema „Schneller multiplizieren“ | `node tools/kniffe-pruefen.mjs` |
| Brüche eintragen, Rechenzeile im Labor | `node tools/brueche-pruefen.mjs` |
| „Zusammen“ | `node tools/zusammen-pruefen.mjs`, `node tools/zusammen-ki-pruefen.mjs` |
| Lesen | `node tools/lesen/pruefen.mjs` |
| Klavier, Noten vom Foto | `node tools/klavier/pruefen.mjs`, `node tools/klavier/noten-pruefen.mjs` |
| Klavier stimmen | `node tools/stimmen/pruefen.mjs` |
| Neue oder umgebaute Seiten | `node tools/seiten-pruefen.mjs` (alle Hauptseiten in vier Größen) |

- Was nicht in der Tabelle steht, hat keine eigene Prüfung, zum Beispiel neue Felder im Profil, `fragen/`, `schule/`, `labor/`, `spiele/`, Home Assistant und der 3D-Zoo. Dort selbst eine schreiben (für Felder: zwei Geräte, beide Richtungen).
- Bei `mergeProfile`, `save` oder dem Rundenablauf Tickets, Gutscheine und Tiere zusammen prüfen.
- Fehler zuerst nachstellen. Die neue Prüfung schlägt mit dem alten Stand fehl und besteht mit dem neuen; sie kommt nach `tools/`.
- In eigenen Browser-Tests `reducedMotion: 'reduce'` setzen, sonst gelten pulsierende Knöpfe als „nicht stabil“.
- Ehrlich berichten: Chromium in Gerätegröße, WebKit und Simulator sind kein echtes iPad. Was nicht geprüft wurde, steht im PR.
- Nach dem Merge die geänderten Dateien auf der Live-Seite mit `main` vergleichen.
