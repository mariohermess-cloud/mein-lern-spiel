# Offene Punkte – Lern-Zoo

Nur Offenes. Zu Beginn jeder Sitzung lesen, am Ende nachführen: Neues eintragen, Erledigtes **löschen** (der Nachweis steht im Commit oder PR).
Gilt für Claude und Hermes. Erster Stand 30.12.2026, zusammengestellt aus PR 64; nicht einzeln nachgeprüft.

Dieses Repo ist öffentlich: keine Namen, Adressen oder Schulinhalte eintragen.

## Besitzer

- **Entscheiden:** PR 64 (eigene Lizenz, Impressum, Datenschutz). Der Merge geht sofort live.
- **Ausfüllen:** Angaben für das Impressum und die Platzhalter in `DATENSCHUTZ.md`; Rechtstexte anwaltlich prüfen lassen.
- **Ausprobieren:** auf einem echten iPad und einem Android-Gerät.
- **1×1 und verliebte Zahlen:** mit einem Kind ausprobieren. Passt die Zeit, bis die Hilfe von selbst kommt (`zsDenk` in `schule/einmaleins.js`: 9, 8 oder 7 Sekunden, verliebte Zahlen mit einer Ziffer: 7 oder 6)? Seit dem 31.12.2026 sitzt eine Aufgabe schon, wenn sie zweimal ohne Hilfe gewusst wurde. Ist das zu leicht?
- **„Zusammen“:** mit einem Kind ausprobieren. Stimmen Dauer, Schwierigkeit und Ton der Spiele? Kamera, Foto und das Drucken der Figuren auf einem echten iPad testen. Rezepte und Versuche einmal nachmachen, bisher sind sie nur nachgelesen und nachgerechnet. Abends im Dunkeln ausprobieren: Liest die Stimme auf dem iPad weiter, und bleibt der Bildschirm an? Mit Geschwistern reihum spielen: Passen die Aufgaben zum Alter? Läuft das Familien-Gehege auf dem iPad flüssig? Im Auto und mit der Uhr testen: Liest die Stimme weiter, bleibt der Bildschirm an, ist der Ton am Ende laut genug?
- **Brüche eintragen:** mit einem Kind ausprobieren. Ist ab Klasse 4 jede zweite Bruch-Aufgabe zum Eintragen zu viel (`bruchQ` in `index.html`)?

## Claude

- **Wochenplan in „Zusammen“:** „Nichts für uns“ ändert bei etwa 7 von 100 Kindern auch einen zweiten Tag der Woche (`zuPlan` in `zusammen/unterwegs.js`: Der Ersatz nimmt einem späteren Tag sein Spiel weg). Deshalb schlägt `tools/zusammen-pruefen.mjs` manchmal zufällig fehl. Gemessen am 1.1.2027 mit 1000 zufälligen Kindern.
- „Zusammen“: Geschichten mit KI fehlen noch, nur als abschaltbares Extra; vorher wählt der Besitzer Anbieter und Kosten.
- „Zusammen“, Ausflugsziele: einmal im Jahr nachsehen, ob Orte, freier Eintritt und Ruhezeiten in `zusammen/raus.js` noch stimmen (zuletzt 01.01.2027).
- „Profil löschen“ und „Alles löschen“ lassen einige Daten stehen; mit GitHub-Abgleich kommen gelöschte Profile zurück (in PR 64 beschrieben, nicht behoben).
- Noten vom Foto: zweizeilige Klaviernoten an echten Fotos messen (README).
