/* Leser für Vokabelblätter: findet Textzeilen auf einem Foto und liest sie. Läuft ganz auf dem Gerät (Web Worker, WebAssembly).
   Modelle: PP-OCRv5 von PaddlePaddle (Apache 2.0), finden.onnx = Textzeilen finden, lesen.onnx = lateinische Schrift lesen.
   Rechenprogramm: ONNX Runtime Web, dieselben Dateien wie für die Vorlesestimme (tts/ort/). Programm hier ist selbst geschrieben.
   Nachricht hinein: {id, w, h, rgba}  heraus: {id, p} Fortschritt 0..1, dann {id, ok, quer, lines:[{t, c, x, y, w, h, a, bad, alt}]} oder {id, ok:false, error}
   Zeile: Mitte x/y, Länge w, Höhe h, Winkel a (Bogenmaß), Sicherheit c, bad = unsichere Buchstaben,
   alt = andere, fast ebenso sichere Lesart (sonst leer). */
import * as ort from "../../tts/ort/ort.wasm.min.mjs";
const HERE = new URL("./", import.meta.url).href;
ort.env.wasm.wasmPaths = new URL("../../tts/ort/", import.meta.url).href;
ort.env.wasm.numThreads = 1;
ort.env.logLevel = "error";
const LONG = 1280;          // lange Seite beim Suchen der Zeilen
/* nur Zeichen, die in deutschen, französischen und luxemburgischen Texten vorkommen; das verhindert exotische Verwechslungen */
const ERLAUBT = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÀÂÄÆÇÈÉÊËÎÏÔÖÙÛÜßàâäæçèéêëîïôöùûüÿŒœ!'(),-./:;=?\"+&%");
let M = null;
async function modelle(sag) {
  if (M) return M;
  let got = 0; const all = 12.87e6;
  const get = async f => { let r, k; try { k = await caches.open("lz-leser-v1"); r = await k.match(HERE + f); } catch (e) {}      // eigener Speicher: nur einmal laden, danach geht es ohne Internet
    if (!r) { r = await fetch(HERE + f); if (!r.ok) throw new Error("Datei fehlt: " + f); if (k) try { await k.put(HERE + f, r.clone()); } catch (e) {} }
    const b = new Uint8Array(await r.arrayBuffer()); got += b.length; sag(Math.min(1, got / all)); return b; };
  const o = { executionProviders: ["wasm"], graphOptimizationLevel: "all", logSeverityLevel: 3 };
  const [fi, le, z] = await Promise.all([get("finden.onnx"), get("lesen.onnx"), get("zeichen.txt").then(b => new TextDecoder().decode(b))]);
  const finden = await ort.InferenceSession.create(fi, o), lesen = await ort.InferenceSession.create(le, o);
  const chars = ["", ...z.split("\n"), " "];
  return M = { finden, lesen, chars, ok: chars.map((c, i) => i === 0 || c === " " || ERLAUBT.has(c)) };
}

/* ---------- Zeilen finden ---------- */
function klein(px, W, H, w, h) {       // Flächenmittel beim Verkleinern, sonst bilinear; Kanäle B,G,R normiert
  const out = new Float32Array(3 * w * h), mean = [.406, .456, .485], sd = [.225, .224, .229], n = w * h;
  const fx = W / w, fy = H / h, s = Math.max(1, Math.round(Math.min(fx, fy)));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let r = 0, g = 0, b = 0, k = 0;
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const q = (Math.min(H - 1, ((y + (j + .5) / s) * fy) | 0) * W + Math.min(W - 1, ((x + (i + .5) / s) * fx) | 0)) * 4; r += px[q]; g += px[q + 1]; b += px[q + 2]; k++; }
    const o = y * w + x; out[o] = (b / k / 255 - mean[0]) / sd[0]; out[o + n] = (g / k / 255 - mean[1]) / sd[1]; out[o + 2 * n] = (r / k / 255 - mean[2]) / sd[2];
  }
  return out;
}
function flecken(p, w, h) {            // zusammenhängende Flächen mit Wahrscheinlichkeit über 0,3
  const seen = new Uint8Array(w * h), st = new Int32Array(w * h), out = [];
  for (let i = 0; i < w * h; i++) {
    if (seen[i] || p[i] <= .3) continue;
    let n = 0, sum = 0; const xs = [], ys = []; st[n++] = i; seen[i] = 1;
    while (n) { const q = st[--n], x = q % w, y = (q / w) | 0; xs.push(x); ys.push(y); sum += p[q];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= w || b >= h) continue; const k = b * w + a; if (!seen[k] && p[k] > .3) { seen[k] = 1; st[n++] = k; } } }
    if (xs.length >= 24 && sum / xs.length > .55) out.push({ xs, ys });
  }
  return out;
}
/* kleinstes gedrehtes Rechteck um eine Fläche, nahezu waagerecht gesucht (±45°), dazu eine leichte Biegung der Mittellinie */
function kasten(f) {
  let best = null; const { xs, ys } = f, n = xs.length;
  const probe = a => { const c = Math.cos(a), s = Math.sin(a); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (let i = 0; i < n; i++) { const u = xs[i] * c + ys[i] * s, v = -xs[i] * s + ys[i] * c; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; } return { a, u0, u1, v0, v1, F: (u1 - u0 + 1) * (v1 - v0 + 1) }; };
  for (let d = -45; d <= 45; d += 3) { const r = probe(d * Math.PI / 180); if (!best || r.F < best.F) best = r; }
  for (let d = -3; d <= 3; d += .5) { const r = probe(best.a + d * Math.PI / 180); if (r.F < best.F) best = r; }
  if (best.u1 - best.u0 < (best.v1 - best.v0) * .45 && best.v1 - best.v0 > 12) return null;    // stehende Striche sind kein Text
  const L = best.u1 - best.u0 + 1, H = best.v1 - best.v0 + 1; let bend = 0;
  if (L > 5 * H) {                      // Parabel durch die Mitten der Spalten
    const c = Math.cos(best.a), s = Math.sin(best.a), K = 24, lo = new Float64Array(K).fill(1e9), hi = new Float64Array(K).fill(-1e9);
    for (let i = 0; i < n; i++) { const u = xs[i] * c + ys[i] * s, v = -xs[i] * s + ys[i] * c, k = Math.min(K - 1, ((u - best.u0) / L * K) | 0); if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
    let S = [0, 0, 0, 0, 0], T = [0, 0, 0], th = []; for (let k = 1; k < K - 1; k++) { if (hi[k] < lo[k]) continue; const t = (k + .5) / K * 2 - 1, v = (lo[k] + hi[k]) / 2; th.push(hi[k] - lo[k] + 1); let q = 1; for (let j = 0; j < 5; j++) { S[j] += q; if (j < 3) T[j] += q * v; q *= t; } }
    const D = (a, b, c, d, e, f, g, h, i) => a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g), det = D(S[0], S[1], S[2], S[1], S[2], S[3], S[2], S[3], S[4]);
    if (Math.abs(det) > 1e-6 && th.length > 12) { const q = D(S[0], S[1], T[0], S[1], S[2], T[1], S[2], S[3], T[2]) / det, l = D(S[0], T[0], S[2], S[1], T[1], S[3], S[2], T[2], S[4]) / det, m = D(T[0], S[1], S[2], T[1], S[2], S[3], T[2], S[3], S[4]) / det; th.sort((a, b) => a - b); const hh = th[th.length >> 1];
      if (hh < H * .97) { bend = { m, l, q, h: hh }; } } }
  return { ...best, L, H, bend };
}

/* ---------- Zeile gerade ausschneiden und lesen ---------- */
function ausschnitt(px, W, H, k, f, rand) {      // rand = wie viel Platz um die Schrift bleibt
  const h = 48, c = Math.cos(k.a), s = Math.sin(k.a), hh0 = k.bend ? k.bend.h : k.H, pad = k.L * hh0 * rand / (2 * (k.L + hh0));
  const hh = hh0 + 2 * pad, L = k.L + 2 * pad, w = Math.max(48, Math.min(2400, Math.round(L / hh * h))), out = new Float32Array(3 * h * w), n = h * w;
  const ss = Math.max(1, Math.min(3, Math.round(hh * f / h)));
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < ss * ss; i++) {
      const u = k.u0 - pad + (x + (i % ss + .5) / ss) / w * L, t = (u - k.u0) / k.L * 2 - 1, mid = k.bend ? k.bend.m + k.bend.l * t + k.bend.q * t * t : (k.v0 + k.v1) / 2, v = mid + ((y + ((i / ss | 0) + .5) / ss) / h - .5) * hh;
      const X = Math.min(W - 1.001, Math.max(0, (u * c - v * s + .5) * f - .5)), Y = Math.min(H - 1.001, Math.max(0, (u * s + v * c + .5) * f - .5)), x0 = X | 0, y0 = Y | 0, a = X - x0, d = Y - y0, q = (y0 * W + x0) * 4, z = W * 4;
      const wa = (1 - a) * (1 - d), wb = a * (1 - d), wc = (1 - a) * d, wd = a * d;
      r += px[q] * wa + px[q + 4] * wb + px[q + z] * wc + px[q + z + 4] * wd; g += px[q + 1] * wa + px[q + 5] * wb + px[q + z + 1] * wc + px[q + z + 5] * wd; b += px[q + 2] * wa + px[q + 6] * wb + px[q + z + 2] * wc + px[q + z + 6] * wd;
    }
    const o = y * w + x, e = ss * ss * 127.5; out[o] = b / e - 1; out[o + n] = g / e - 1; out[o + 2 * n] = r / e - 1;
  }
  return { out, w, hh, L };
}
function entziffern(d, T, C) {
  let last = 0, t = "", sum = 0, n = 0, bad = "";
  for (let i = 0; i < T; i++) { let b = 0, v = -1; for (let j = 0; j < C; j++) if (M.ok[j] && d[i * C + j] > v) { v = d[i * C + j]; b = j; } if (b && b !== last) { t += M.chars[b]; sum += v; n++; if (v < .6 && M.chars[b] !== " ") bad += M.chars[b]; } last = b; }
  return { t: t.trim(), c: n ? sum / n : 0, bad };
}
async function lesen1(px, W, H, b, f, rand) {
  const a = ausschnitt(px, W, H, b, f, rand), e = await M.lesen.run({ x: new ort.Tensor("float32", a.out, [1, 3, 48, a.w]) }), o = e[M.lesen.outputNames[0]];
  return entziffern(o.data, o.dims[1], o.dims[2]);
}
async function lies(m, sag) {
  const { w: W, h: H } = m, px = new Uint8ClampedArray(m.rgba);
  await modelle(p => sag(p * .35));
  const k = Math.min(1, LONG / Math.max(W, H)), w = Math.max(32, Math.round(W * k / 32) * 32), h = Math.max(32, Math.round(H * k / 32) * 32);
  const r = await M.finden.run({ x: new ort.Tensor("float32", klein(px, W, H, w, h), [1, 3, h, w]) });
  sag(.5);
  /* w und h sind auf 32 gerundet; für die Geometrie reicht ein gemeinsamer Faktor, weil das Bild vorher passend zugeschnitten wird */
  const f = W / w, fl = flecken(r[M.finden.outputNames[0]].data, w, h), lines = [];
  let hoch = 0, breit = 0;              // stehen die Zeilen senkrecht, liegt das Foto auf der Seite
  fl.forEach(z => { let a = 1e9, b = -1, c = 1e9, d = -1; for (let i = 0; i < z.xs.length; i++) { a = Math.min(a, z.xs[i]); b = Math.max(b, z.xs[i]); c = Math.min(c, z.ys[i]); d = Math.max(d, z.ys[i]); } if (d - c > 2.5 * (b - a)) hoch++; else if (b - a > 2.5 * (d - c)) breit++; });
  if (hoch > breit * 1.5 && hoch > 5) return { lines, quer: true };
  const boxes = fl.map(kasten).filter(b => b && b.H >= 5 && b.L >= 6);
  for (let i = 0; i < boxes.length; i++) {
    /* zweimal lesen, einmal knapp und einmal mit mehr Rand: Weicht das Ergebnis ab, gilt die Zeile als unsicher */
    const b = boxes[i], z1 = await lesen1(px, W, H, b, f, 1.6), z2 = await lesen1(px, W, H, b, f, 2), z = z2.c > z1.c ? z2 : z1, anders = z === z1 ? z2 : z1;
    const um = (b.u0 + b.u1) / 2, vm = (b.v0 + b.v1) / 2, c = Math.cos(b.a), s = Math.sin(b.a), hh = b.bend ? b.bend.h : b.H;
    if (z.t) lines.push({ t: z.t, c: z.c, bad: z.bad, alt: anders.t !== z.t && anders.c > .9 ? anders.t : "", x: (um * c - vm * s) * f, y: (um * s + vm * c) * f, w: b.L * f, h: (hh + b.L * hh * 1.6 / (b.L + hh)) * f, a: b.a });
    if (i % 3 === 0) sag(.5 + .5 * i / boxes.length);
  }
  return { lines, quer: false };
}
let kette = Promise.resolve();
self.onmessage = e => { const m = e.data; kette = kette.then(async () => { try { const r = await lies(m, p => self.postMessage({ id: m.id, p })); self.postMessage({ id: m.id, ok: true, ...r }); } catch (x) { self.postMessage({ id: m.id, ok: false, error: String(x && x.message || x) }); } }); };
