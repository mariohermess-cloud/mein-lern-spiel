# Datenschutz im Lern-Zoo (Entwurf)

Stand: 30.12.2026. Dieser Text beschreibt, was die App technisch tut. Er ist keine geprüfte Datenschutzerklärung und keine Rechtsberatung. Vor dem Verkauf muss ihn eine fachkundige Person prüfen. Stellen in [eckigen Klammern] füllt der Anbieter aus.

## Wer verantwortlich ist

- [Name oder Firma], [Anschrift], [E-Mail], [Telefon]. Dieselben Angaben wie im Impressum (`IMPRESSUM-VORLAGE.md`).
- Eine Datenschutzbeauftragte oder ein Datenschutzbeauftragter ist nicht benannt. [Prüfen, ob das nötig ist.]

## Kurz gesagt

| Welche Daten | Wofür | Wo sie liegen | Wie lange | Rechtsgrundlage (Vorschlag, zu prüfen) |
|---|---|---|---|---|
| Alles, was in der App eingegeben oder gelernt wird | damit die App funktioniert | nur auf dem Gerät | bis es gelöscht wird. Falsche Antworten: 30 Tage, entfernt wird beim ersten Lernen danach | Speichern auf dem Gerät ist für die gewünschte Funktion nötig. Der Anbieter bekommt diese Daten nicht. |
| IP-Adresse beim Laden der Webseite | Seite ausliefern, Schutz vor Angriffen | beim Anbieter der Webseite, zurzeit GitHub (USA) | legt GitHub fest | berechtigtes Interesse, Art. 6 Abs. 1 Buchstabe f DSGVO |
| Spielstand im eigenen GitHub-Konto (freiwillig) | mehrere Geräte abgleichen | im GitHub-Konto der Familie (USA) | bis die Familie ihn löscht | private Nutzung durch die Familie (Art. 2 Abs. 2 Buchstabe c DSGVO), der Anbieter ist nicht beteiligt |
| Daten für Home Assistant (freiwillig) | Belohnungen und Aufgaben zu Hause | im Home Assistant der Familie, bei der Stimme von Home Assistant auch bei Nabu Casa | bestimmt die Familie, bei Nabu Casa der Anbieter | private Nutzung durch die Familie (Art. 2 Abs. 2 Buchstabe c DSGVO), der Anbieter der App ist nicht beteiligt |

## Was die App speichert

- Namen der Kinder (frei wählbar, darf leer bleiben), Klasse, Lernstand, Münzen, Begleittier, Alltags-Aufgaben und Einstellungen.
- Falsche Antworten der letzten 30 Tage je Kind: Aufgabe, Antwort des Kindes, richtige Antwort und Tag, höchstens 60 Einträge. Eltern sehen sie unter „Was war falsch?“. Ältere Einträge entfernt die App, wenn das Kind das nächste Mal im Lern-Zoo lernt.
- Im Labor (7e bis 1re): Name (darf leer bleiben), Klasse, Zweig, Einstellungen und Lernstand, getrennt vom Lern-Zoo.
- Welche Länder und Tiere ein Kind auf dem Globus kennt, sein Vorsatz, die Fokuszeiten und die Nutzungsdauer des Tages (für den Feierabend).
- Notfall-Karte (freiwillig): Adresse und Telefonnummer der Eltern. Sie liegen in einem eigenen Speicher (`lernspiel_notfall`), gehören nicht zum Spielstand und werden weder gesichert noch an Home Assistant oder GitHub geschickt.
- Alles liegt nur im Speicher des Browsers auf dem Gerät. Es gibt kein Konto und keine Anmeldung.
- Bereits gesprochene Sätze, wenn die schöne Stimme auf dem Gerät oder die Stimme von Home Assistant (Familien-Extra) benutzt wird. In Sätzen kann der Name des Kindes vorkommen. Bei der schönen Stimme liegt auch das Sprachmodell auf dem Gerät.
- Niemand muss etwas angeben. Ohne Namen funktioniert die App genauso.
- Die App passt die Aufgaben an das Können an. Das rechnet sie auf dem Gerät. Es gibt keine automatische Entscheidung mit rechtlichen Folgen.

## Was die App nicht tut

- Keine Werbung, keine Auswertung durch Dritte, keine Cookies von Dritten.
- Die App ruft von sich aus keine fremden Server auf. Geprüft am 30.12.2026 im Browser (Startseite, Elternbereich, Lesen, Klavier, Labor und Stimmhilfe geöffnet): null Anfragen an fremde Adressen in der Verkaufsfassung.

## Was beim Aufrufen der Webseite passiert

- Der Anbieter der Webseite, auf der die App liegt (zurzeit GitHub Pages), verarbeitet wie bei jeder Webseite die IP-Adresse des Geräts. GitHub schreibt dazu, dass es die IP-Adresse aus Sicherheitsgründen speichert ([Quelle](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)).
- GitHub sitzt in den USA. GitHub gibt an, nach dem EU-U.S. Data Privacy Framework zertifiziert zu sein und sonst Standardvertragsklauseln zu nutzen ([Quelle](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), abgerufen am 30.12.2026). [Vor dem Verkauf prüfen lassen. Beim Wechsel zu einem anderen Anbieter hier ersetzen.]

## Lesen

- Gelesene Geschichten, Quiz-Ergebnisse, Lesezeit, eingetragene Bücher und das Lesetagebuch liegen nur auf diesem Gerät (`lesen_v1`). Sie stehen in der Sicherungsdatei. Beim Löschen eines Profils im Elternbereich werden sie mitgelöscht, Ausnahmen stehen unter „Löschen“.
- Ein eigenes Quiz verlässt das Gerät nur, wenn jemand auf „Weitergeben“ tippt. Die Datei enthält Titel und Fragen, keinen Namen.

## Seiten aus der Schule (Foto-Scan)

- Die Texterkennung läuft vollständig auf dem Gerät. Programm und Sprachmodelle kommen aus der App selbst (`schule/ocr/`), es wird kein fremder Server gefragt.
- Foto und erkannter Text werden nicht gespeichert und nicht verschickt. Gespeichert werden nur die Lernwörter, Themen und der Zahlenraum, die ein Erwachsener bestätigt.
- Karteikarten aus Fotos: Auch hier liest das Gerät selbst (`schule/leser/`). Die Fotos werden nicht gespeichert und nicht verschickt. Gespeichert werden Wörter, Übersetzungen und Beispielsätze, die ein Erwachsener bestätigt.
- Wer den Spielstand selbst mit dem eigenen GitHub-Gist abgleicht, gleicht auch diese Lernwörter, Themen und Karteikarten mit ab.

## Mikrofon (nur Klavierunterricht und Stimmhilfe)

- Der Klavierunterricht hört über das Mikrofon zu, wenn „Echtes Klavier“ gewählt ist und der Browser die Erlaubnis hat, und nur während einer Übung. Der Ton wird auf dem Gerät ausgewertet, nicht aufgenommen, nicht gespeichert und nicht verschickt. Gespeichert werden Name, Altersgruppe, Fortschritt, Einstellungen und die gemessene Tonhöhe je Taste (`klavier_v1`), nur auf diesem Gerät.
- Noten vom Foto: Das Gerät liest die Noten selbst (`klavier/blatt/`). Das Foto wird nicht gespeichert und nicht verschickt. Gespeichert werden nur Töne, Name und Tempo des Stücks (`klavier_noten_v1`), nur auf diesem Gerät. Eine Datei entsteht nur, wenn man ein Stück ausdrücklich auf ein anderes Gerät bringt.
- Die Stimmhilfe benutzt das Mikrofon erst, wenn ein Erwachsener es dort einschaltet, und nur solange die Seite offen ist. Der Ton wird auf dem Gerät ausgewertet, nicht gespeichert und nicht verschickt. Gespeichert werden nur die Messwerte je Taste (`stimmen_v1`).

## Vorlesen

- Die App nutzt die Sprachausgabe des Geräts. Manche Browser verwenden dafür Online-Stimmen ihres Herstellers. Dann wird der vorgelesene Text an diesen Hersteller übertragen. Eine auf dem Gerät installierte Stimme vermeidet das.
- Stimme von Home Assistant: Sie gehört zu den Familien-Extras, die in der Verkaufsfassung ausgeblendet und aus sind. Sind die Extras eingeschaltet, liest sie nach dem Verbinden vor, bis sie unter „Ton und Stimmen“ ausgeschaltet wird. Die vorgelesenen Texte, auch mit dem Namen des Kindes, gehen dann an den eigenen Home Assistant und von dort an die Home Assistant Cloud (Anbieter Nabu Casa).

## Verbindungen (nur wenn selbst eingerichtet)

- Home Assistant: Die App tauscht nur mit dem eigenen Home Assistant der Familie Daten aus. Sie sendet Kennung oder Name des Kindes, Münzen, Level, Serie, eingelöste Gutscheine sowie Name und Laune des Begleittiers und liest dort Sterne und, falls ausgewählt, eine To-do-Liste. Angemeldet wird auf der Seite von Home Assistant, die App erfährt das Passwort nicht. Sie speichert einen Erneuerungsschlüssel auf dem Gerät, den „Verbindung trennen“ ungültig macht.
- GitHub-Gist: Die App legt den Spielstand in einem geheimen Gist des eigenen GitHub-Kontos ab. Dazu gehören Namen, Lernstand und die falschen Antworten der letzten 30 Tage. Ein geheimer Gist ist nicht auffindbar, aber für jeden lesbar, der die Adresse kennt.
- Zugangsdaten (Adresse, Schlüssel) liegen nur auf dem Gerät. Sie stehen weder im öffentlichen Programmcode noch in der Sicherungsdatei.

## Löschen

Was beim Löschen auf dem Gerät weg ist und was bleibt. „–“ heißt: Diese Person hatte dort keine Daten. Die Tabelle ist im Browser gemessen, `tools/recht-pruefen.mjs` vergleicht sie mit der App.

| Löschweg | Lern-Zoo | falsche Antworten | Labor | Lesen | Klavier mit Name | Noten | Stimmhilfe | Notfall-Karte | gesprochene Sätze |
|---|---|---|---|---|---|---|---|---|---|
| Kind, nur Lern-Zoo | weg | weg | – | weg | bleibt | bleibt | bleibt | bleibt | bleibt |
| Kind nach Wechsel ins Lycée, Knopf im Elternbereich | bleibt | bleibt | weg | bleibt | bleibt | bleibt | bleibt | bleibt | bleibt |
| Kind nach Wechsel ins Lycée, Knopf im Labor | bleibt | bleibt | weg | bleibt | bleibt | bleibt | bleibt | bleibt | bleibt |
| Lycée-Kind zurück in Klasse 5 | weg | weg | bleibt | bleibt | bleibt | bleibt | bleibt | bleibt | bleibt |
| Erwachsener mit Labor-Themen | weg | weg | bleibt | weg | bleibt | bleibt | bleibt | bleibt | bleibt |
| Nur im Labor, Knopf im Elternbereich | – | – | weg | weg | bleibt | bleibt | bleibt | bleibt | bleibt |
| Nur im Labor, Knopf im Labor | – | – | weg | bleibt | bleibt | bleibt | bleibt | bleibt | bleibt |
| Alles löschen | weg | weg | bleibt | weg | bleibt | bleibt | bleibt | bleibt | bleibt |

- **Wo die Knöpfe sind:** Profile im Elternbereich unter „Personen und Aussehen“, im Labor unter „Ich und Einstellungen“. „Alles löschen“ steht unter „Sichern und umziehen“.
- **Wer in beiden Bereichen gelernt hat**, hinterlässt den anderen Teil mit dem Namen. Er ist in der App nicht mehr zu sehen. Ein Rest aus dem Lern-Zoo oder dem Lesen kommt weiter in die Sicherungsdatei, der aus dem Lern-Zoo auch in den GitHub-Abgleich.
- **Eigene Löschknöpfe** haben der Stand am Klavier (im Klavier, mit Name und Altersgruppe), jedes eingelesene Notenstück und die Notfall-Karte. Die Messwerte der Stimmhilfe verschwinden mit „Neues Klavier, von vorn anfangen“. Ist das Profil schon gelöscht, erscheint der Stand am Klavier erst wieder, wenn man das Kind im Elternbereich unter „Klavier“ einschaltet. Darum besser zuerst den Klavierstand löschen.
- **Mit GitHub-Abgleich kommt Gelöschtes zurück**, weil der Abgleich den Stand aus dem Gist wieder holt. Darum zuerst auf jedem Gerät den Token entfernen („Sichern und umziehen“, Feld leeren, speichern) und das Gist auf GitHub löschen, erst danach in der App löschen. „Alles löschen“ entfernt den Token nicht.
- **Wirklich alles** löscht, wer im Browser die Daten dieser Webseite löscht. Sicherungsdateien, ein GitHub-Gist und Daten in Home Assistant muss die Familie dort selbst löschen.

## Kinder

- Die App richtet sich an Kinder. Sie verlangt keine Kontaktdaten, zeigt keine Werbung und verschickt nichts von sich aus. Adresse und Telefonnummer auf der Notfall-Karte sind freiwillig und bleiben auf dem Gerät. Einstellungen und Verbindungen liegen im Elternbereich hinter einer Rechenaufgabe.
- [Prüfen: Welche Einwilligung der Eltern nötig wird, falls später Konten, Käufe oder Statistiken dazukommen.]

## Eure Rechte

Ihr habt gegenüber dem Verantwortlichen diese Rechte aus der Datenschutz-Grundverordnung (DSGVO):

- Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Übertragung der Daten (Art. 20) und Widerspruch (Art. 21).
- Eine Einwilligung könnt ihr jederzeit für die Zukunft widerrufen. Zurzeit braucht die App keine.
- Was nur auf eurem Gerät liegt, kann der Anbieter weder sehen noch löschen. Mitnehmen geht mit „Datei sichern“, löschen wie oben beschrieben. Die Datei enthält den Lern-Zoo und das Lesen, noch nicht das Labor, das Klavier und die Stimmhilfe.
- Beschwerde bei der Datenschutz-Behörde, in Luxemburg: Commission nationale pour la protection des données (CNPD), 15, boulevard du Jazz, L-4370 Belvaux, [cnpd.public.lu](https://cnpd.public.lu).

## Vor dem Verkauf noch zu tun (Anbieter)

- Angaben in eckigen Klammern ergänzen und die Rechtsgrundlagen prüfen lassen.
- Verkauf und Zahlung kommen in diesem Text noch nicht vor. Sobald ein Shop oder App-Store dazukommt, gehören Käuferdaten, Zahlungsanbieter und Aufbewahrungsfristen hinein.
- Bei einem Vertrieb über App-Stores: deren eigene Angaben zum Datenschutz.
