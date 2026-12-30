# Impressum: Anleitung zum Ausfüllen

Noch nicht ausgefüllt. Das Impressum ist in der App fertig vorbereitet, aber unsichtbar. Es erscheint, sobald `name` ausgefüllt ist.
Diese Anleitung ist keine Rechtsberatung.

## Welche Angaben Luxemburg verlangt

Nach der [Liste des Verbraucherschutz-Ministeriums](https://mpc.gouvernement.lu/dam-assets/le-minist%C3%A8re/enforcement/1-e-com-mentions-legales-en.pdf) (abgerufen am 30.12.2026)
muss eine Webseite, die etwas verkauft, diese Angaben leicht auffindbar zeigen:

| Feld in `IMPRINT` | Angabe | Woher |
|---|---|---|
| `marke` | Handelsname | steht schon auf „Lern-Zoo“, bei einem neuen Namen ändern |
| `name` | Vor- und Nachname oder Firma | |
| `anschrift` | Anschrift des Geschäftssitzes, neue Zeile mit `\n` | |
| `telefon` | Telefonnummer | |
| `mail` | E-Mail-Adresse | |
| `genehmigung` | Nummer der Niederlassungsgenehmigung | Wirtschaftsministerium |
| `rcs` | Nummer im Handels- und Firmenregister (RCS) | Luxembourg Business Registers |
| `ust` | Umsatzsteuer-Nummer | Einregistrierungsverwaltung (AED) |

Welche Nummern für dich gelten, hängt von der Rechtsform ab. Leere Felder zeigt die App nicht an.

## Ausfüllen

1. In `index.html` nach `const IMPRINT` suchen und die Angaben zwischen die Anführungszeichen schreiben.
2. Prüfen: im Ordner der App erst `python3 -m http.server 8123` starten, dann in einem zweiten Fenster `node tools/recht-pruefen.mjs` (braucht Playwright). Das Skript sagt, welche Felder noch leer sind. Oder Claude darum bitten.
3. In `DATENSCHUTZ.md` oben den Verantwortlichen eintragen.

Danach steht auf der Startseite „Impressum und Datenschutz“, auch bevor jemand angelegt ist. Im Elternbereich steht beides schon vor der Rechenaufgabe.

Ein Anführungszeichen `"` in einer Angabe als `\"` schreiben, sonst startet die App nicht. Das Skript aus Schritt 2 merkt das.

Beim Wechsel weg von GitHub Pages: in `index.html` den Satz „Wo die App liegt“ ändern, auch in `sprache/`, und dasselbe in `DATENSCHUTZ.md`.

Achtung: Das Repository und die Webseite sind öffentlich. Was hier eingetragen wird, sehen alle. Wer die Privatadresse nicht zeigen will,
braucht vorher eine Geschäftsadresse.
