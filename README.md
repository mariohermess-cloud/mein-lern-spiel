# Mein Lern-Spiel · Lern-Zoo

Offline-Lernspiel (eine einzige HTML-Datei) für Kinder der **1. bis 6. Klasse** im Luxemburger Schulrahmen:
Mathe, Deutsch, Französisch, Sachkunde, Luxemburgisch und **Denken & Alltag**.

## Live (GitHub Pages)

**https://mariohermess-cloud.github.io/mein-lern-spiel/**

## So funktioniert es

- **Jeden Tag eine Tagesrunde** (Standard 15 Aufgaben, ca. 10–15 Minuten) aus allen sechs Fächern.
  Im Kalender kann man vorarbeiten und verpasste Tage nachholen; jede Wiederholung bringt neue Aufgaben.
- **Aufgaben werden erzeugt**: rund 115 Fertigkeiten (z. B. Uhrzeit, Geld, Zahlenstrahl, Waage, Diagramme,
  Brüche, Hör-Diktat, Wortarten sortieren, Lesetexte, Vokabeln, Tierklassen, Planeten …) in 13 Darstellungen
  (Auswählen, Zahlen tippen, Richtig/Falsch, Buchstaben bauen, Reihenfolge, Sortieren mit Ziehen,
  Verbinden, Lesetext mit Fragen, Blitzrunde).
- **Denken & Alltag** 🧠: Logik (Muster-Tafeln, Tier-Sudoku, Wege programmieren, Schließen …), Alltag (Fahrplan, Angebote
  vergleichen, Rezepte, Zeitplan, Karte, Sparen …), Forschen und Lesen (fairer Versuch, Daten, Quellen, Texte). Eigene Aufgaben
  im Stil von PISA, TIMSS und PIRLS; eine 15er-Tagesrunde enthält aus jeder der drei Gruppen eine Aufgabe.
- **Schwierigkeit passt sich an**: Klasse + Zeitpunkt im Schuljahr + wie gut die Fertigkeit zuletzt klappte.
  Falsch gelöste Aufgaben kommen als Wiederholung zurück.
- **Motivation**: Serie (🔥), Münzen, Tier-Album (85 Tiere mit Fakten), Avatar-Shop, 4 Mini-Spiele
  (je Tagesrunde ein Ticket), Freitags-Boss.
- **Elternbereich** (mit kleiner Rechenaufgabe geschützt): mehrere Kinder-Profile, Auswertung pro Fach
  und Fertigkeit, Einstellungen, Sicherung.

## Spielstand & Geräte (iPad, Android)

Der Spielstand liegt im Browser (`localStorage`). Damit er auf mehreren Geräten gleich ist:

- **GitHub-Sicherung**: Im Elternbereich einen GitHub-Token mit Berechtigung *Gists: Read and write*
  (klassischer Token: Scope `gist`) eintragen. Das Spiel speichert alle Profile automatisch in einem
  **geheimen Gist** und führt die Stände der Geräte zusammen. Der Token bleibt nur auf dem Gerät.
- Alternativ: «Datei sichern» / «Datei laden».

Hinweis: Diese Repo ist öffentlich, darum wird der Spielstand bewusst nicht hier, sondern im privaten Gist gespeichert.

## Technik & Erweitern

Eine `index.html` ohne Abhängigkeiten. Wortlisten stehen im Abschnitt **DATEN**, neue Aufgabentypen im
Abschnitt **FERTIGKEITEN** (`skill({...})`). Version 1 (Monats-Level) wird beim ersten Start übernommen:
Name und Klasse bleiben, gesammelte Sterne werden zu Münzen.

Lizenz: MIT.

## 3D-Zoo und Danke

Die 3D-Tiere stammen von **Quaternius** (CC0), **3moji** (3moji.org, CC BY-SA 4.0) und **PolyWorld** von Henry Luo
(MIT, einzelne Teile CC BY 4.0), **Mint** (CC0) und **vinish.dev** (CC BY 4.0), einige Bauernhof-Tiere
in der CC0-Umwandlung aus *Harvest Hollow*. Einzelheiten: [models/CREDITS.md](models/CREDITS.md).
3D-Technik: [three.js](https://threejs.org) (MIT).

Die **Tierfotos** auf den Tierkarten stammen von Flickr (über Open Images V7), alle unter CC BY 2.0.
Namen und Links: [photos/CREDITS.md](photos/CREDITS.md).
