# Datenschutz im Lern-Zoo (Entwurf)

Stand: 01.01.2027. Dieser Text beschreibt, was die App technisch tut. Er ist keine geprüfte Datenschutzerklärung und keine Rechtsberatung. Vor dem Verkauf sollte ihn eine fachkundige Person prüfen und um die Angaben des Anbieters ergänzen.

## Was die App speichert

- Namen der Kinder (frei wählbar, darf leer bleiben), Klasse, Lernstand, Münzen, Begleittier, Alltags-Aufgaben und Einstellungen.
- Im Labor (7e bis 1re): Name (darf leer bleiben), Klasse, Zweig, Einstellungen, Lernstand und falsche Antworten der letzten 30 Tage (für den Elternbereich), getrennt vom Lern-Zoo.
- Welche Länder und Tiere ein Kind auf dem Globus kennt, sein Vorsatz, die Fokuszeiten und die Nutzungsdauer des Tages (für den Feierabend).
- Notfall-Karte (freiwillig): Adresse und Telefonnummer der Eltern. Sie liegen in einem eigenen Speicher (`lernspiel_notfall`), gehören nicht zum Spielstand und werden weder gesichert noch an Home Assistant oder GitHub geschickt.
- Alles liegt nur im Speicher des Browsers auf dem Gerät (`localStorage`). Es gibt kein Konto und keine Anmeldung.

## Was die App nicht tut

- Keine Werbung, keine Auswertung durch Dritte, keine Cookies von Dritten.
- Die App ruft von sich aus keine fremden Server auf. Geprüft am 22.12.2026 im Browser: null Anfragen an fremde Adressen in der Verkaufsfassung.

## Was beim Aufrufen der Webseite passiert

- Der Anbieter der Webseite, auf der die App liegt (zurzeit GitHub Pages), verarbeitet wie bei jeder Webseite die IP-Adresse des Geräts.

## Lesen

- Gelesene Geschichten, Quiz-Ergebnisse, Lesezeit, eingetragene Bücher und das Lesetagebuch liegen nur auf diesem Gerät (`lesen_v1`). Sie stehen in der Sicherungsdatei und werden mit dem Profil gelöscht.
- Ein eigenes Quiz verlässt das Gerät nur, wenn jemand auf „Weitergeben“ tippt. Die Datei enthält Titel und Fragen, keinen Namen.

## Zusammen (Familien-Album)

- Karten, freiwillige Sätze („Was war das Schönste?“) und selbst zusammengestellte Geschichten gehören zum Spielstand, ebenso Danke-Zettel, Antworten von Oma und Opa, der Inhalt des Wut-Koffers, geschaffte Stufen der Mut-Leiter, die Wahl bei „Heute bestimme ich“, die eingezogenen Tiere, in echt gesehene Tiere, besuchte Ausflugsziele, die Zeiten im Wochenplan und eigene Ideen. Sie stehen also auch in der Sicherungsdatei und im eigenen GitHub-Abgleich. Den Standort fragt die App nicht ab.
- Welches Gefühl ein Kind unter „Wie geht es dir?“ antippt, wird nirgends gespeichert.
- Fotos sind freiwillig und liegen nur auf diesem Gerät (IndexedDB `lernzoo_fotos`), verkleinert und ohne Ort und Aufnahmezeit. Sie werden nicht verschickt und stehen weder in der Sicherungsdatei noch im Abgleich. Gelöscht werden sie mit der Karte oder dem Profil.
- Wer außer den Kindern mitspielt (zum Beispiel „Mama“ oder „Gast“) und wer bei Quiz und Olympiade gewinnt, wird nicht gespeichert.

## Seiten aus der Schule (Foto-Scan)

- Die Texterkennung läuft vollständig auf dem Gerät. Programm und Sprachmodelle kommen aus der App selbst (`schule/ocr/`), es wird kein fremder Server gefragt.
- Foto und erkannter Text werden nicht gespeichert und nicht verschickt. Gespeichert werden nur die Lernwörter, Themen und der Zahlenraum, die ein Erwachsener bestätigt.
- Karteikarten aus Fotos: Auch hier liest das Gerät selbst (`schule/leser/`). Die Fotos werden nicht gespeichert und nicht verschickt. Gespeichert werden Wörter, Übersetzungen und Beispielsätze, die ein Erwachsener bestätigt.
- Wer den Spielstand selbst mit dem eigenen GitHub-Gist abgleicht, gleicht auch diese Lernwörter, Themen und Karteikarten mit ab.

## Mikrofon (nur Klavierunterricht und Stimmhilfe)

- Der Klavierunterricht hört über das Mikrofon zu, wenn „Echtes Klavier“ gewählt ist und der Browser die Erlaubnis hat, und nur während einer Übung. Der Ton wird auf dem Gerät ausgewertet, nicht aufgenommen, nicht gespeichert und nicht verschickt. Gespeichert werden Fortschritt, Einstellungen und die gemessene Tonhöhe je Taste (`klavier_v1`), nur auf diesem Gerät.
- Noten vom Foto: Das Gerät liest die Noten selbst (`klavier/blatt/`). Das Foto wird nicht gespeichert und nicht verschickt. Gespeichert werden nur Töne, Name und Tempo des Stücks (`klavier_noten_v1`), nur auf diesem Gerät. Eine Datei entsteht nur, wenn man ein Stück ausdrücklich auf ein anderes Gerät bringt.
- Die Stimmhilfe benutzt das Mikrofon erst, wenn ein Erwachsener es dort einschaltet, und nur solange die Seite offen ist. Der Ton wird auf dem Gerät ausgewertet, nicht gespeichert und nicht verschickt. Gespeichert werden nur die Messwerte je Taste (`stimmen_v1`).

## Vorlesen

- Die App nutzt die Sprachausgabe des Geräts. Manche Browser verwenden dafür Online-Stimmen ihres Herstellers. Dann wird der vorgelesene Text an diesen Hersteller übertragen. Eine auf dem Gerät installierte Stimme vermeidet das.

## Verbindungen (nur wenn selbst eingerichtet)

- Home Assistant: Die App tauscht nur mit dem eigenen Home Assistant der Familie Daten aus. Sie sendet Kennung oder Name des Kindes, Münzen, Level, Serie, eingelöste Gutscheine sowie Name und Laune des Begleittiers und liest dort Sterne und, falls ausgewählt, eine To-do-Liste. Angemeldet wird auf der Seite von Home Assistant, die App erfährt das Passwort nicht. Sie speichert einen Erneuerungsschlüssel auf dem Gerät, den „Verbindung trennen“ ungültig macht.
- Geschichten mit KI (Familien-Extra, von Haus aus aus): Erst wenn ein Erwachsener sie einschaltet und hinter der Elternschranke eine Geschichte bestellt, schickt das eigene Home Assistant der Familie Tier, Ort, Thema, Länge und Lesestufe an den dort eingerichteten Dienst Claude von Anthropic. Name, Alter, Klasse und Lernstand werden nicht verschickt. Erwachsene lesen jede Geschichte zuerst. Freigegebene Geschichten gehören zum Spielstand, verworfene werden nicht gespeichert.
- GitHub-Gist: Die App legt den Spielstand in einem geheimen Gist des eigenen GitHub-Kontos ab.
- Zugangsdaten (Adresse, Schlüssel) liegen nur auf dem Gerät. Sie stehen weder im öffentlichen Programmcode noch in der Sicherungsdatei.

## Löschen

- Ein Profil lässt sich im Elternbereich löschen. Die Notfall-Karte hat einen eigenen Löschknopf und gilt für alle Profile des Geräts. Wer die Webseiten-Daten im Browser löscht, löscht alles.

## Noch zu ergänzen (Anbieter)

- Name und Anschrift des Verantwortlichen, Kontakt.
- Rechtsgrundlagen, Rechte der Betroffenen, zuständige Aufsichtsbehörde (in Luxemburg die CNPD).
- Bei einem Vertrieb über App-Stores: deren eigene Angaben zum Datenschutz.
