# Mein Lern-Spiel

Offline-Lernspiel (eine einzige HTML-Datei) für die CFL-PPAA-Kinder — abgeleitet aus dem PPAA-Bericht
(Dez 2026 – Mär 27), anonymisiert. Gedacht für **1., 2. und 3. Klasse** plus Vorbereitungsklasse 4 („Klasse 3+").

## Live (GitHub Pages)

**https://mariohermess-cloud.github.io/mein-lern-spiel/**

## Spielen

- `index.html` herunterladen und lokal öffnen (funktioniert komplett **offline**, kein Build, kein CDN).
- Auf dem Handy: in den Einstellungen «Sichern»/«Wiederherstellen», damit der Fortschritt beim Öffnungswechsel bleibt.
  - Android: Chrome → Datei antippen; oder hosten + Chrome → «Zum Startbildschirm hinzufügen».
  - iPhone: über die Dateien-App (oder **Documents by Readdle**) öffnen, oder hosten + Safari → «Teilen → Zum Home-Bildschirm».

## Inhalte

12 Monate × 3 Fächer = **36 Level** (Deutsch, Französisch, Mathe), Sterne-Fortschritt, Vorlesen per Sprachausgabe
(sofern die Landestimme installiert ist). Im Spiel lassen sich Schulstufe wählen:

| Stufe | Inhalt |
|---|---|
| 1. Klasse | Anfangsbuchstaben, kurze Wörter, Silben zu 2–3 Teilen, Hör-Spiel Französisch, Zahlen bis ±5/±20, Verdoppeln als Plusaufgaben |
| 2. Klasse | Volle Silben, Diener mit Verwechslern, Zehnerübergang-Trainer, kleines Einmaleins |
| 3. Klasse | Volles Programm wie im PPAA (Cycle 3.1) |
| Klasse 3+ | Vorbereitung auf Klasse 4: frischere Wörter, grössere Zahlen, Einmaleins früher |

## Technik

Eine `index.html`, ~60 KB, ohne Abhängigkeiten — Quellencode liegt in dieser Repo; wer die Datei ändert,
commitet sie hier und die Seite aktualisiert sich beim nächsten Push automatisch.

## Fortschritt & Speicherort

Der Spielstand liegt im Browser-Speicher (`localStorage`) **pro Öffnungsweg**: lokale Datei und
Website haben getrennte Stände. «Sichern»/«Wiederherstellen» in den Einstellungen holt sie zusammen —
so wechselt das Kind gefahrlos zwischen Download und dieser Seite.

## Quelle & Mitmachen

Diese Repo ist die **einzige Quelle** (`index.html`). Eine lokale Kopie heißt `Mein-Lern-Spiel.html`
und wird bei Änderungen hierher gespiegelt. Lizenz: MIT — Lehrkräfte dürfen sie weitergeben
und anpassen (Namensnennung reicht).
