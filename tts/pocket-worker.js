/* Lern-Zoo: Vorlesestimme auf dem Gerät.
   Rechnet Pocket TTS (Kyutai, CC BY 4.0) mit ONNX Runtime Web (MIT) direkt im Browser, ohne Server.
   Ablauf wie in der Referenz: Text -> Tokens -> Sprachmodell (Bild für Bild, je 80 ms) -> Audio-Decoder, 24 kHz. */
import * as ort from "./ort/ort.wasm.min.mjs";

const BASE = new URL("./", import.meta.url).href;
const MODEL_CACHE = "lz-tts-model-v1";
const FILES = ["states.json", "vocab.json", "token_scores.json", "text_conditioner.onnx", "lm_main.int8.onnx", "lm_flow.int8.onnx", "decoder.int8.onnx"];
const VOICES = { de: ["jonas", "kim"], fr: ["fabien", "estelle"] };
const STEPS = 5, MAX_FRAMES = 500, FRAMES_AFTER_EOS = 3, TEMPERATURE = 0.7, CHUNK = 15, RATE = 24000;

ort.env.wasm.wasmPaths = BASE + "ort/";
ort.env.wasm.numThreads = 1;          // mehr geht nur mit besonderen Server-Einstellungen, die GitHub Pages nicht hat
ort.env.logLevel = "error";

const LANGS = {};                      // lang -> geladenes Modell
const filesOf = lang => FILES.concat(VOICES[lang].map(v => "voice-" + v + ".f16"));

async function cacheOpen() { return caches.open(MODEL_CACHE); }
async function isStored(lang) { const c = await cacheOpen(); for (const f of filesOf(lang)) { if (!(await c.match(BASE + lang + "/" + f))) return false; } return true; }

/* Dateien einmal laden und im Gerätespeicher ablegen, mit Fortschritt */
async function download(lang, onProgress) {
  const c = await cacheOpen(); const todo = [];
  for (const f of filesOf(lang)) { const u = BASE + lang + "/" + f; if (!(await c.match(u))) todo.push(u); }
  let done = 0, total = 0;
  await Promise.all(todo.map(async u => { try { const h = await fetch(u, { method: "HEAD", cache: "no-store" }); total += +h.headers.get("content-length") || 0; } catch (e) {} }));
  for (const u of todo) {
    const r = await fetch(u, { cache: "no-store" }); if (!r.ok) throw new Error("Download " + r.status);
    const parts = []; const rd = r.body.getReader();
    for (;;) { const { done: end, value } = await rd.read(); if (end) break; parts.push(value); done += value.length; onProgress && onProgress(done, Math.max(total, done), todo.length); }
    await c.put(u, new Response(new Blob(parts), { headers: { "Content-Type": "application/octet-stream" } }));
  }
  return true;
}
async function remove(lang) { const c = await cacheOpen(); for (const f of filesOf(lang)) await c.delete(BASE + lang + "/" + f); if (LANGS[lang]) { const L = LANGS[lang]; delete LANGS[lang]; for (const s of [L.cond, L.main, L.flow, L.dec]) { try { await s.release(); } catch (e) {} } } }
async function stored(lang, f) { const c = await cacheOpen(); const r = await c.match(BASE + lang + "/" + f); if (!r) throw new Error("Stimme nicht geladen"); return r; }

function f16to32(u16) { const out = new Float32Array(u16.length);
  for (let i = 0; i < u16.length; i++) { const h = u16[i], s = (h & 0x8000) ? -1 : 1, e = (h >> 10) & 31, m = h & 1023;
    out[i] = e === 0 ? s * m * 5.960464477539063e-8 : e === 31 ? (m ? NaN : s * Infinity) : s * (1 + m / 1024) * Math.pow(2, e - 15); }
  return out; }

async function load(lang) {
  if (LANGS[lang]) return LANGS[lang];
  const p = (async () => {
    const js = async f => (await stored(lang, f)).json();
    const sess = async f => ort.InferenceSession.create(new Uint8Array(await (await stored(lang, f)).arrayBuffer()), { executionProviders: ["wasm"], graphOptimizationLevel: "all" });
    const L = { states: await js("states.json"), voices: {}, voiceState: {} };
    const vocab = await js("vocab.json"), scores = await js("token_scores.json");
    L.tok = makeTokenizer(vocab, scores);
    L.cond = await sess("text_conditioner.onnx");
    L.main = await sess("lm_main.int8.onnx");
    L.flow = await sess("lm_flow.int8.onnx");
    L.dec = await sess("decoder.int8.onnx");
    for (const v of VOICES[lang]) { const a = f16to32(new Uint16Array(await (await stored(lang, "voice-" + v + ".f16")).arrayBuffer())); L.voices[v] = new ort.Tensor("float32", a, [1, a.length / 1024, 1024]); }
    return L; })();
  LANGS[lang] = p; p.catch(() => { if (LANGS[lang] === p) delete LANGS[lang]; });
  return p;
}

/* SentencePiece-Unigram: beste Zerlegung (Viterbi) über die UTF-8-Bytes */
function makeTokenizer(vocab, scores) {
  const enc = new TextEncoder(); const map = new Map(); let maxLen = 1; const key = b => String.fromCharCode.apply(null, b);
  for (const t in vocab) { const b = enc.encode(t); map.set(key(b), [vocab[t], scores[t] || 0]); if (b.length > maxLen) maxLen = b.length; }
  const byteTok = []; for (let i = 0; i < 256; i++) { const t = "<0x" + i.toString(16).toUpperCase().padStart(2, "0") + ">"; byteTok.push(t in vocab ? [vocab[t], scores[t] || 0] : [-1, -1e30]); }
  return text => { let s = text.replace(/ /g, "\u2581"); if (!s.startsWith("\u2581")) s = "\u2581" + s;
    const b = enc.encode(s), n = b.length, dp = new Float64Array(n + 1).fill(-1e30), back = new Int32Array(n + 1).fill(-1), bid = new Int32Array(n + 1).fill(-1); dp[n] = 0;
    for (let i = n - 1; i >= 0; i--) { const lim = Math.min(n, i + maxLen);
      for (let j = i + 1; j <= lim; j++) { const hit = map.get(key(b.subarray(i, j))); if (hit) { const sc = hit[1] + dp[j]; if (sc > dp[i]) { dp[i] = sc; back[i] = j; bid[i] = hit[0]; } } }
      if (back[i] < 0) { dp[i] = byteTok[b[i]][1] + dp[i + 1]; back[i] = i + 1; bid[i] = byteTok[b[i]][0]; } }
    const ids = []; for (let i = 0; i < n;) { const j = back[i], id = bid[i]; if (j <= i || id < 0) break; ids.push(id); i = j; }
    return ids; };
}

function zeros(spec) { return spec.map(([name, type, shape]) => { const n = shape.reduce((a, b) => a * b, 1);
  return type === "bool" ? new ort.Tensor("bool", new Uint8Array(n), shape) : type === "int64" ? new ort.Tensor("int64", new BigInt64Array(n), shape) : new ort.Tensor("float32", new Float32Array(n), shape); }); }

async function runMain(L, seq, emb, state) {
  const feeds = { sequence: seq, text_embeddings: emb }; L.states.main.forEach(([name], i) => { feeds[name] = state[i]; });
  const out = await L.main.run(feeds);
  return { cond: out.conditioning, eos: out.eos_logit.data[0], state: L.states.main.map(([name]) => out["out_" + name]) };
}
function gauss() { let u = 0; while (u === 0) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); }

/* Satz vorbereiten wie die Referenz: Ränder weg, erster Buchstabe groß, Schlusspunkt */
function prepare(t) { t = t.replace(/\s+/g, " ").trim(); if (!t) return ""; if (/[\p{L}\p{N}]$/u.test(t)) t += "."; return t[0].toUpperCase() + t.slice(1); }
function sentences(text) { const raw = text.match(/[^.!?…]+[.!?…]*\s*/g) || [text]; const out = []; let cur = "";
  for (const r of raw) { cur += r; if (cur.trim().length >= 30) { out.push(cur.trim()); cur = ""; } }
  if (cur.trim()) { if (out.length && cur.trim().length < 12) out[out.length - 1] += " " + cur.trim(); else out.push(cur.trim()); }
  return out.map(prepare).filter(Boolean); }

async function voiceState(L, voice) {
  if (!L.voiceState[voice]) { const empty = new ort.Tensor("float32", new Float32Array(0), [1, 0, 32]);
    L.voiceState[voice] = (await runMain(L, empty, L.voices[voice], zeros(L.states.main))).state; }
  return L.voiceState[voice];
}

async function sentence(L, voice, text, job) {
  const ids = L.tok(text); if (!ids.length) return new Float32Array(0);
  const emb = (await L.cond.run({ token_ids: new ort.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]) })).embeddings;
  const emptySeq = new ort.Tensor("float32", new Float32Array(0), [1, 0, 32]), emptyText = new ort.Tensor("float32", new Float32Array(0), [1, 0, 1024]);
  let state = (await runMain(L, emptySeq, emb, await voiceState(L, voice))).state;
  let cur = new Float32Array(32).fill(NaN); const latents = []; let eosStep = -1; const sd = Math.sqrt(TEMPERATURE), dt = 1 / STEPS;
  /* Obergrenze: sehr lange Ausgaben für kurze Texte sind immer ein Fehler */
  const maxFrames = Math.min(MAX_FRAMES, 40 + ids.length * 8);
  for (let step = 0; step < maxFrames; step++) {
    if (job.cancelled) throw new Error("abgebrochen");
    const r = await runMain(L, new ort.Tensor("float32", cur, [1, 1, 32]), emptyText, state); state = r.state;
    if (eosStep < 0 && r.eos > -4) eosStep = step;
    if (eosStep >= 0 && step >= eosStep + FRAMES_AFTER_EOS) break;
    const x = new Float32Array(32); for (let i = 0; i < 32; i++) x[i] = gauss() * sd;
    for (let i = 0; i < STEPS; i++) { const s = i / STEPS;
      const o = await L.flow.run({ c: r.cond, s: new ort.Tensor("float32", new Float32Array([s]), [1, 1]), t: new ort.Tensor("float32", new Float32Array([s + dt]), [1, 1]), x: new ort.Tensor("float32", x, [1, 32]) });
      const d = o.flow_dir.data; for (let k = 0; k < 32; k++) x[k] += d[k] * dt; }
    cur = x; latents.push(x);
  }
  let dstate = zeros(L.states.dec); const parts = []; let total = 0;
  for (let i = 0; i < latents.length; i += CHUNK) { if (job.cancelled) throw new Error("abgebrochen");
    const n = Math.min(CHUNK, latents.length - i), buf = new Float32Array(n * 32); for (let k = 0; k < n; k++) buf.set(latents[i + k], k * 32);
    const feeds = { latent: new ort.Tensor("float32", buf, [1, n, 32]) }; L.states.dec.forEach(([name], k) => { feeds[name] = dstate[k]; });
    const o = await L.dec.run(feeds); dstate = L.states.dec.map(([name]) => o["out_" + name]);
    const a = new Float32Array(o.audio_frame.data); parts.push(a); total += a.length; }
  const pcm = new Float32Array(total); let off = 0; for (const a of parts) { pcm.set(a, off); off += a.length; }
  return pcm;
}

function wav(pcm) { const n = pcm.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b); const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) { const s = Math.max(-1, Math.min(1, pcm[i])); v.setInt16(44 + i * 2, s < 0 ? s * 32768 : s * 32767, true); }
  return b; }

async function synth(job) {
  const L = await load(job.lang); const voice = L.voices[job.voice] ? job.voice : VOICES[job.lang][0];
  const t0 = performance.now(); const parts = []; let total = 0; const gap = new Float32Array(Math.round(RATE * 0.18));
  const ss = sentences(job.text);
  for (let i = 0; i < ss.length; i++) { const a = await sentence(L, voice, ss[i], job); parts.push(a); total += a.length; if (i < ss.length - 1) { parts.push(gap); total += gap.length; } }
  const pcm = new Float32Array(total); let off = 0; for (const a of parts) { pcm.set(a, off); off += a.length; }
  return { wav: wav(pcm), ms: Math.round(performance.now() - t0), audioMs: Math.round(total / RATE * 1000) };
}

/* Warteschlange: dringende Sätze (gerade gebraucht) vor vorgeladenen */
const queue = []; let busy = false; const jobs = new Map();
async function pump() { if (busy) return; busy = true;
  while (queue.length) { queue.sort((a, b) => b.prio - a.prio || a.n - b.n); const job = queue.shift();
    try { if (job.cancelled) throw new Error("abgebrochen");
      if (job.warm) { const L = await load(job.lang); await voiceState(L, L.voices[job.voice] ? job.voice : VOICES[job.lang][0]); postMessage({ id: job.id, ok: true }); jobs.delete(job.id); continue; }
      const r = await synth(job); postMessage({ id: job.id, ok: true, wav: r.wav, ms: r.ms, audioMs: r.audioMs }, [r.wav]); }
    catch (e) { postMessage({ id: job.id, ok: false, error: String(e && e.message || e) }); }
    jobs.delete(job.id); }
  busy = false; }
let seq = 0;
onmessage = async ev => { const m = ev.data;
  try {
    if (m.type === "synth") { const job = { id: m.id, lang: m.lang, voice: m.voice, text: m.text, prio: m.prio || 0, n: seq++ }; jobs.set(m.id, job); queue.push(job); pump(); return; }
    if (m.type === "prio") { const j = jobs.get(m.id); if (j) j.prio = m.prio; return; }
    if (m.type === "cancel") { const j = jobs.get(m.id); if (j) j.cancelled = true; return; }
    if (m.type === "status") { const out = {}; for (const l of Object.keys(VOICES)) out[l] = await isStored(l); postMessage({ id: m.id, ok: true, stored: out }); return; }
    if (m.type === "download") { let last = 0; await download(m.lang, (d, t) => { const now = Date.now(); if (now - last > 200) { last = now; postMessage({ id: m.id, progress: d / t, done: d, total: t }); } }); postMessage({ id: m.id, ok: true }); return; }
    if (m.type === "warm") { const job = { id: m.id, lang: m.lang, voice: m.voice, warm: true, prio: 5, n: seq++ }; jobs.set(m.id, job); queue.push(job); pump(); return; }
    if (m.type === "remove") { await remove(m.lang); postMessage({ id: m.id, ok: true }); return; }
  } catch (e) { postMessage({ id: m.id, ok: false, error: String(e && e.message || e) }); }
};
