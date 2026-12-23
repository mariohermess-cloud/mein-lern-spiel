# Lesen von Vokabelblättern

- `finden.onnx`: PP-OCRv5_mobile_det, `lesen.onnx`: latin_PP-OCRv5_mobile_rec, `zeichen.txt`: Zeichenliste aus der `inference.yml` des Lesemodells.
  Quelle: https://huggingface.co/PaddlePaddle/PP-OCRv5_mobile_det_onnx und https://huggingface.co/PaddlePaddle/latin_PP-OCRv5_mobile_rec_onnx (geladen am 23.12.2026).
  Copyright (c) PaddlePaddle Authors, Apache License 2.0 (Text in `LICENSE-PP-OCRv5.txt`). Modelle unverändert, nur umbenannt.
- `leser.js` und `blatt.js` sind für den Lern-Zoo selbst geschrieben.
- Gerechnet wird mit ONNX Runtime Web aus `tts/ort/` (MIT, Microsoft Corporation).
