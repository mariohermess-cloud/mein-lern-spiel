# Fremde Bestandteile im Lern-Zoo und ihre Lizenzen

Stand der Prüfung: 21.12.2026. Diese Datei gehört zu jeder Kopie der App. In der App steht dasselbe im Elternbereich
unter „Quellen und Lizenzen“.

| Bestandteil | Wo | Urheber | Lizenz | Pflicht |
|---|---|---|---|---|
| three.js r187 | in `index.html` eingebettet | three.js authors | MIT | Urheber- und Lizenzhinweis mitgeben |
| meshoptimizer (Entpacker, Teil des three.js-Pakets) | in `index.html` eingebettet | Arseny Kapoulkine | MIT | Urheber- und Lizenzhinweis mitgeben |
| PolyWorld (PolyAnimal, PolyAqua), 20 Modelle | `models/` | Henry Luo | MIT, zwei Teile CC BY 4.0 | Hinweis mitgeben, Namen nennen |
| vinish.dev, 7 Modelle | `models/` | vinish.dev | CC BY 4.0 | Namen nennen, Änderungen angeben |
| Mint, 57 Modelle | `models/` | Mint (mint.gg) | CC0 1.0 | keine |
| Clownfisch, 1 Modell | `models/`, erzeugt mit `tools/make-clownfish.mjs` | eigenes Modell des Lern-Zoo | gehört zur App | keine |
| 80 Tierfotos | `photos/` | siehe `photos/CREDITS.md` | CC BY 2.0 | Titel, Namen, Fundstelle und Lizenz nennen, Änderungen angeben |
| Sprachmodell Pocket TTS, Deutsch und Französisch | `tts/de/`, `tts/fr/` | Kyutai, umgewandelt von sunpebble | CC BY 4.0 | Namen, Fundstelle und Lizenz nennen, Änderungen angeben |
| Stimmen Fabien, Estelle | `tts/fr/voice-*.f16` | Kyutai | CC0 1.0 | keine |
| Stimmen Jonas, Kim | `tts/de/voice-*.f16` | Datensatz CML-TTS (Oliveira u. a., 2023), Freiwillige von LibriVox | CC BY 4.0 | Namen, Fundstelle und Lizenz nennen, Änderungen angeben |
| ONNX Runtime Web 1.31.1 | `tts/ort/` | Microsoft Corporation | MIT | Copyright und Lizenztext beilegen |

Einzelheiten zu jedem Modell stehen in [models/CREDITS.md](models/CREDITS.md), zu jedem Foto in
[photos/CREDITS.md](photos/CREDITS.md), zur Vorlesestimme in [tts/CREDITS.md](tts/CREDITS.md).

Lizenztexte der Creative-Commons-Lizenzen:
CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/legalcode ·
CC BY 4.0 https://creativecommons.org/licenses/by/4.0/legalcode ·
CC BY 2.0 https://creativecommons.org/licenses/by/2.0/legalcode

Schriften, Töne und Emojis: Die App bringt keine Schriftdateien, keine Tondateien und keine Emoji-Bilder mit.
Schrift und Emojis zeichnet das Gerät, die Töne erzeugt die App selbst, vorgelesen wird mit den Stimmen des Geräts oder, wenn im Elternbereich geladen, mit der computererzeugten Stimme aus `tts/`.

## MIT-Lizenz

Der folgende Text gilt für diese Bestandteile:

- three.js: Copyright © 2010-2026 three.js authors
- meshoptimizer: Copyright (c) 2016-2026 Arseny Kapoulkine
- PolyWorld (PolyAnimal, PolyAqua): Copyright (c) 2026 Henry Luo
- ONNX Runtime Web: Copyright (c) Microsoft Corporation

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
