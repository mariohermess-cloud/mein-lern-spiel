/* Klavier: Noten vom Foto, Hintergrund-Arbeiter. Rechnet auf dem Gerät, das Foto verlässt es nie.
   Rechenprogramm: ONNX Runtime Web (MIT), dieselben Dateien wie für die Vorlesestimme (tts/ort/). Netz noten.onnx: selbst trainiert mit selbst erzeugten Notenblättern (tools/klavier/netz/).
   Hinein: {id, w, h, g} Graubild oder {id, nr, wunsch} neu auswerten. Heraus: {id, p} Fortschritt, dann {id, ok, nr, e, bilder, sp: kleinster Linienabstand im Foto} oder {id, ok:false, fehler} */
import * as ort from "../../tts/ort/ort.wasm.min.mjs";
import { erkennen, auswerten, systembild } from "./erkennen.js";
ort.env.wasm.wasmPaths = new URL("../../tts/ort/", import.meta.url).href; ort.env.wasm.numThreads = 1; ort.env.logLevel = "error";
let S = null; const MERK = []; const laden = () => S || (S = (async () => { const r = await fetch(new URL("noten.onnx", import.meta.url)); if (!r.ok) throw new Error("netz"); return ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()), { executionProviders: ["wasm"] }); })().catch(e => { S = null; throw e; }));
const netz = async q => { const s = await laden(), o = await s.run({ bild: new ort.Tensor("float32", q.a, [1, 1, q.h, q.w]) }); return { K: o.zeichen.data, A: o.art.data, w: q.w / 2, h: q.h / 2 }; };
let KETTE = Promise.resolve(); onmessage = ev => { KETTE = KETTE.then(() => tu(ev.data)); };
async function tu(m) { try { if (m.nr != null) { postMessage({ id: m.id, ok: true, nr: m.nr, e: auswerten(MERK[m.nr], m.wunsch) }); return; } if (m.leer) { MERK.length = 0; return; }
  await laden(); postMessage({ id: m.id, p: .04 }); const e = await erkennen(m.g, m.w, m.h, netz, p => postMessage({ id: m.id, p })); if (e.fehler) { postMessage({ id: m.id, ok: false, fehler: e.fehler }); return; } const a = auswerten(e), sp = Math.min(...e.Z.map(z => z.sp)), bilder = (a.sys || []).map(s => systembild(e, s)); e.t = null; e.Z.forEach(z => { z.s = null; z.l = null; }); const nr = MERK.push(e) - 1; postMessage({ id: m.id, ok: true, nr, e: a, bilder, dreh: e.dreh, sp }, bilder.map(b => b.a.buffer)); }
  catch (e) { postMessage({ id: m.id, ok: false, fehler: e && e.message === "netz" ? "netz" : "technik", text: String(e && e.message || e) }); } }
