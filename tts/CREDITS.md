# Vorlesestimme auf dem Gerät: Quellen und Lizenzen

Die Stimme ist vom Computer erzeugt. Sie rechnet im Browser, ohne Server.

## Sprachmodell

- **Pocket TTS** by Kyutai, https://huggingface.co/kyutai/pocket-tts, Lizenz CC BY 4.0
  (https://creativecommons.org/licenses/by/4.0/legalcode).
- Benutzt in der Fassung **"Pocket TTS voices for Greek, Spanish, French, German and Italian (ONNX, int8)"**
  von sunpebble, https://huggingface.co/sunpebble/voices, Ordner `de/` und `fr/`, Lizenz CC BY 4.0,
  geladen am 22.12.2026. Dort steht, woher jede Datei stammt (Sprachmodell und Tokenizer aus
  kyutai/pocket-tts-without-voice-cloning, Audio-Decoder aus dem Export von sherpa-onnx).
- Unverändert übernommen: `lm_main.int8.onnx`, `lm_flow.int8.onnx`, `decoder.int8.onnx`,
  `text_conditioner.onnx`, `vocab.json`, `token_scores.json`.
- Geändert für den Lern-Zoo: `states.json` beschreibt die Zwischenspeicher der Modelle. Die Stimmen wurden mit dem
  Stimm-Encoder derselben Fassung (`encoder.onnx`, hier nicht enthalten) aus den ersten 10 Sekunden der
  Sprecher-Aufnahmen vorab berechnet und als `voice-*.f16` gespeichert.

## Stimmen

| Datei | Quelle | Lizenz |
|---|---|---|
| `fr/voice-fabien.f16`, `fr/voice-estelle.f16` | Aufnahmen von Kyutai (kyutai/tts-voices, `unmute-prod-website/`) | CC0 1.0 |
| `de/voice-jonas.f16`, `de/voice-kim.f16` | Ausschnitte aus dem Datensatz CML-TTS (Oliveira u. a., 2023, arXiv:2306.10097), gelesen von Freiwilligen von LibriVox. Die Namen sind frei gewählt. | CC BY 4.0 |

Der Datensatz bittet darum, dass niemand versucht, die Sprecherinnen und Sprecher zu erkennen.

## Bitte von Kyutai zur Nutzung

Die Stimmen nicht benutzen, um Menschen ohne ihre Zustimmung nachzuahmen, und erzeugte Aufnahmen nicht als
echte Aufnahmen von Menschen oder Ereignissen ausgeben.

## Nicht geprüft

Kyutai nennt für die deutschen und französischen Modelle nicht, mit welchen Aufnahmen sie trainiert wurden.

## Programm

- `ort/`: ONNX Runtime Web 1.31.1 (npm `onnxruntime-web`), Copyright (c) Microsoft Corporation, MIT-Lizenz.
- `pocket-worker.js`: für den Lern-Zoo geschrieben. Der Rechenweg folgt der Pocket-TTS-Umsetzung in sherpa-onnx.
