# Netz für „Noten vom Foto“ trainieren

Läuft nur beim Entwickeln, nichts davon ist Teil der App. Braucht Python mit `verovio resvg_py numpy scipy opencv-python-headless pillow tensorflow-cpu onnx onnxruntime`.

1. `python mach.py 100 240 100` erzeugt zufällige Notenblätter mit Lösung (`gen.py`, Verovio) nach `daten/`.
2. `python train.py 9000 16 m1` trainiert (`netz.py`, Verfremdung in `aug.py`), auf 4 Kernen ohne Grafikkarte ein bis zwei Stunden.
3. `python onnxraus.py m1.weights.h5 ../../../klavier/blatt/noten.onnx` speichert für den Browser und vergleicht die Ergebnisse.
4. `node tools/klavier/noten-pruefen.mjs`, danach CACHE in `sw.js` hochzählen.

`foto.py` macht aus sauberen Seiten nachgestellte Handyfotos zum Messen.
