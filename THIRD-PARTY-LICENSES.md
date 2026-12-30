# Fremde Bestandteile im Lern-Zoo und ihre Lizenzen

Stand der Prüfung: 25.12.2026. Diese Datei gehört zu jeder Kopie der App. In der App steht dasselbe im Elternbereich
unter „Quellen und Lizenzen“.
Sie gilt nur für fremde Bestandteile. Für alles andere gilt [LICENSE](LICENSE): alle Rechte vorbehalten. Wo unten „gehört zur App“ steht, ist das ebenfalls gemeint.

| Bestandteil | Wo | Urheber | Lizenz | Pflicht |
|---|---|---|---|---|
| three.js r187 | in `index.html` eingebettet | three.js authors | MIT | Urheber- und Lizenzhinweis mitgeben |
| meshoptimizer (Entpacker, Teil des three.js-Pakets) | in `index.html` eingebettet | Arseny Kapoulkine | MIT | Urheber- und Lizenzhinweis mitgeben |
| PolyWorld (PolyAnimal, PolyAqua), 27 Modelle, dazu 14 nur noch als Bild | `models/`, `karten/tiere/` | Henry Luo | MIT, vier Teile CC BY 4.0 | Hinweis mitgeben, Namen nennen |
| vinish.dev, 7 Modelle, nur noch als Bild | `karten/tiere/` | vinish.dev | CC BY 4.0 | Namen nennen, Änderungen angeben |
| Mint, 78 Modelle | `models/`, feine Fassung in `models/hd/` | Mint (mint.gg) | CC0 1.0 | keine |
| Mint, 64 niedliche Tiere (Gestaltung „Tierwelt“) | `models/suess/` | Mint (mint.gg) | CC0 1.0 | keine |
| 170 Tierbilder | `tiere/echt/`, `tiere/suess/` | aus den Modellen in `models/` berechnet | wie das jeweilige Modell | Namen wie beim Modell nennen |
| 83 Zeichen aus Phosphor Icons 2.1.1 | `symbole/symbole.js`, erzeugt mit `tools/symbole.mjs` | Phosphor Icons | MIT | Urheber- und Lizenzhinweis mitgeben |
| 70 Bilder aus Fluent Emoji 3D (Paket @lobehub/fluent-emoji-3d 1.1.0) | `symbole/3d/` | Microsoft Corporation, Paket von LobeHub | MIT | Urheber- und Lizenzhinweis mitgeben |
| Gemalte Wiese | `symbole/wiese.svg` | eigene Zeichnung des Lern-Zoo | gehört zur App | keine |
| Mint, 42 Dinge fürs Gehege | `umwelt/dinge/` | Mint (mint.gg), einige ursprünglich von Poly Haven | CC0 1.0 | keine |
| 10 Rundum-Landschaften und 15 Bodenfotos | `umwelt/himmel/`, `umwelt/boden/` | Poly Haven | CC0 1.0 | keine |
| 11 Hintergründe der Startseite | `umwelt/buehne/` | aus der 3D-Ansicht des Lern-Zoo berechnet | wie die Teile, alle CC0 oder eigene | keine |
| Clownfisch, 1 Modell | `models/`, erzeugt mit `tools/make-clownfish.mjs` | eigenes Modell des Lern-Zoo | gehört zur App | keine |
| Schrift Fredoka (lateinische Zeichen) | in `index.html` eingebettet | The Fredoka Project Authors | SIL Open Font License 1.1 | Urheber- und Lizenzhinweis mitgeben, Schrift nicht einzeln verkaufen |
| Schrift Nunito (lateinische Zeichen) | in `index.html` eingebettet | The Nunito Project Authors | SIL Open Font License 1.1 | Urheber- und Lizenzhinweis mitgeben, Schrift nicht einzeln verkaufen |
| Ländergrenzen und Umrisse (Natural Earth, über das Paket world-atlas 2.0.2) | `karten/daten.js`, `karten/globus-daten.js`, erzeugt mit `tools/karten.mjs` | Natural Earth, Paket von Mike Bostock | Daten gemeinfrei, Paket ISC | keine, Nennung freiwillig |
| 82 Tierbilder für Globus und Begleiter | `karten/tiere/` | aus den Modellen in `models/` berechnet | wie das jeweilige Modell | Namen wie beim Modell nennen |
| 80 Tierfotos | `photos/` | siehe `photos/CREDITS.md` | CC BY 2.0 | Titel, Namen, Fundstelle und Lizenz nennen, Änderungen angeben |
| Sprachmodell Pocket TTS, Deutsch und Französisch | `tts/de/`, `tts/fr/` | Kyutai, umgewandelt von sunpebble | CC BY 4.0 | Namen, Fundstelle und Lizenz nennen, Änderungen angeben |
| Stimmen Fabien, Estelle | `tts/fr/voice-*.f16` | Kyutai | CC0 1.0 | keine |
| Stimmen Jonas, Kim | `tts/de/voice-*.f16` | Datensatz CML-TTS (Oliveira u. a., 2023), Freiwillige von LibriVox | CC BY 4.0 | Namen, Fundstelle und Lizenz nennen, Änderungen angeben |
| sherpa-onnx (Vorlage für den Rechenweg der Stimme, Audio-Decoder aus seinem Export) | `tts/pocket-worker.js`, `tts/de/`, `tts/fr/` | k2-fsa und Mitwirkende | Apache License 2.0 | Lizenztext beilegen (liegt in `schule/ocr/`) |
| ONNX Runtime Web 1.31.1 | `tts/ort/` | Microsoft Corporation | MIT | Copyright und Lizenztext beilegen |
| Tesseract.js 7.0.0 und tesseract.js-core 7.0.0 (Texterkennung) | `schule/ocr/` | naptha und Mitwirkende, Kern von Google und Mitwirkenden | Apache License 2.0 | Lizenztext beilegen (liegt in `schule/ocr/`) |
| Sprachmodelle Deutsch und Französisch für Tesseract | `schule/ocr/*.traineddata.gz` | Tesseract-Projekt, Pakete `@tesseract.js-data` | Pakete laut npm MIT, Modelle des Tesseract-Projekts Apache License 2.0 | Lizenztext beilegen |
| PP-OCRv5: PP-OCRv5_mobile_det und latin_PP-OCRv5_mobile_rec (Lesen von Vokabelblättern) | `schule/leser/finden.onnx`, `lesen.onnx`, `zeichen.txt` | PaddlePaddle Authors | Apache License 2.0 | Lizenztext beilegen (liegt in `schule/leser/`) |
| KaTeX 0.16 (Formeln) | `labor/katex/` | Khan Academy und Mitwirkende | MIT, Schriften OFL 1.1 | Lizenztext beilegen (liegt in `labor/katex/`) |
| Schriften Bricolage Grotesque, Atkinson Hyperlegible, Hanken Grotesk, Schibsted Grotesk (lateinische Zeichen) | `schriften/` | siehe Lizenztexte in `schriften/` | SIL Open Font License 1.1 | Lizenztext beilegen (liegt in `schriften/`) |
| Schrift Lernzoo Fibel (geänderte Fassung von Andika, nur lateinische Zeichen, umbenannt) | `schriften/` | SIL International | SIL Open Font License 1.1, „Andika“ und „SIL“ sind geschützte Namen | Lizenztext beilegen, geänderte Fassung nicht „Andika“ nennen |
| Salamander Grand Piano V3, 22 Klaviertöne | `klavier/klang/` | Alexander Holm | CC BY 3.0 | Namen und Lizenz nennen, Änderungen angeben (ausgewählt, gekürzt, einkanalig, MP3) |
| Schrift Noto Music (wenige Notenzeichen) | `klavier/fonts/noten.woff2` | The Noto Project Authors | SIL Open Font License 1.1 | Lizenztext beilegen (liegt in `klavier/fonts/`) |
| Schriften Fredoka und Nunito (lateinische Zeichen) | `klavier/fonts/` | wie oben | SIL Open Font License 1.1 | Lizenztext beilegen (liegt in `klavier/fonts/`) |

Einzelheiten zu jedem Modell stehen in [models/CREDITS.md](models/CREDITS.md), zu jedem Foto in
[photos/CREDITS.md](photos/CREDITS.md), zur Umgebung in [umwelt/CREDITS.md](umwelt/CREDITS.md), zur Vorlesestimme in [tts/CREDITS.md](tts/CREDITS.md).

Lizenztexte der Creative-Commons-Lizenzen:
CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/legalcode ·
CC BY 4.0 https://creativecommons.org/licenses/by/4.0/legalcode ·
CC BY 2.0 https://creativecommons.org/licenses/by/2.0/legalcode

Schriften, Töne und Emojis: Die App bringt freie Schriften mit (siehe Tabelle) und für die Gestaltung der 1. und 2. Klasse 70 Emoji-Bilder aus Fluent Emoji 3D.
Alle anderen Emojis zeichnet das Gerät, die Töne erzeugt die App selbst, vorgelesen wird mit
den Stimmen des Geräts oder, wenn im Elternbereich geladen, mit der computererzeugten Stimme aus `tts/`. Die Schriften stammen von Google Fonts (fonts.google.com), jeweils der Teil mit den lateinischen
Zeichen, unverändert.

## 3D-Puzzle und Trendspiele (`spiele/`)

Programm, Regeln, Kisten und Blumenbeete sind für den Lern-Zoo selbst gemacht; aufgegriffen sind nur allgemeine Spielideen. Die Tiere sind
dieselben wie im Zoo (Quellen und Lizenzen in `models/CREDITS.md`), für das 3D-Tierpuzzle beim Spielen in Teile zerschnitten. Die Bilder in
`spiele/bilder/` sind aus diesen Modellen berechnet: Krebs, Hund, Drache, Papagei, Diplodocus und T-Rex von Mint (CC0 1.0), Schildkröte von
PolyWorld (MIT, Copyright (c) 2026 Henry Luo).

## Stücke im Klavierunterricht (`klavier/`)

Volkslieder und Werke von Beethoven, Petzold, Pierpont und anderen sind gemeinfrei (Urheber länger als 70 Jahre tot oder unbekannt, Angabe je Stück in
`klavier/stuecke.js`). Sätze, Vereinfachungen, Fingersätze, Begleitungen, die eigenen Stücke, Texte und Zeichnungen sind für den Lern-Zoo selbst gemacht. Es wurden
keine Notenausgaben und keine Inhalte anderer Klavier-Apps übernommen.

## Bilder der Malspiele

`malen/ausmalen.js` („Tiere ausmalen“) ist für den Lern-Zoo selbst gezeichnet (`tools/malen/ausmalen.mjs`).
`malen/zahlen.js` („Malen nach Zahlen“) ist aus 14 Mint-Figuren (CC0 1.0, siehe oben) berechnet: Papagei, Katze, Pinguin, Koala,
Panda, Hahn, Flamingo, Schwein, Pferd, Kuh, Schwan, Hund, Tiger, Eule. Hintergrund, Augen und Nasen sind selbst gezeichnet.

## MIT-Lizenz

Der folgende Text gilt für diese Bestandteile:

- three.js: Copyright © 2010-2026 three.js authors
- meshoptimizer: Copyright (c) 2016-2026 Arseny Kapoulkine
- PolyWorld (PolyAnimal, PolyAqua): Copyright (c) 2026 Henry Luo
- ONNX Runtime Web: Copyright (c) Microsoft Corporation
- Phosphor Icons: Copyright (c) 2023 Phosphor Icons
- Fluent Emoji: Copyright (c) Microsoft Corporation, Paket Copyright (c) LobeHub

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## SIL Open Font License 1.1

Der folgende Text gilt für diese Bestandteile:

- Fredoka: Copyright 2016 The Fredoka Project Authors (https://github.com/hafontia/Fredoka-One)
- Nunito: Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito)

```
-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

## Noten vom Foto (`klavier/blatt/`)

Programm und Erkennungsnetz `noten.onnx` sind für den Lern-Zoo selbst gemacht. Trainiert wurde ausschließlich mit zufällig erzeugten Notenblättern (`tools/klavier/netz/`), nicht mit fremden
Noten, Fotos oder Datensätzen. Werkzeuge beim Erzeugen, nicht Teil der App: Verovio (LGPL 3.0) mit den Notenschriften Leipzig, Bravura, Gootville, Leland und Petaluma (SIL OFL 1.1), TensorFlow (Apache 2.0), OpenCV (Apache 2.0).
Diese Lizenzen gelten für die Werkzeuge, nicht für die damit erzeugten Bilder. Zum Messen, nicht zum Trainieren und nicht in der App enthalten, dienten Seiten aus LilyPond und Fotos aus „Sheet Music Scanner test set“ von Greg Clarke
(CC BY 4.0, https://huggingface.co/datasets/gregology/sheet-music-scanner-eval). Gerechnet wird mit ONNX Runtime Web (MIT, siehe oben).
