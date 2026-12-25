/* Klavier: Noten vom Foto, Teil 2. Aus den Karten des Erkennungsnetzes (Wahrscheinlichkeit je Bildpunkt) einzelne Zeichen mit Ort machen. Selbst geschrieben. */
import { S, HOCH } from "./linien.js";
export const KL = ["nb", "nh", "nw", "grace", "rw", "rh", "r4", "r8", "r16", "sh", "fl", "na", "cG", "cF", "cC", "bar", "dbl", "end", "repL", "repR", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "dC", "dCut", "trip", "ott"];
export const AT = ["fl1", "fl2", "fl3", "dot", "dot2", "up", "down", "tie"];
const MIN = { nb: .3, nh: .3, nw: .3, bar: .15 }, NAH = k => k < 4 ? [1, 1] : k < 15 ? [2, 2] : k < 20 ? [3, 40] : [2, 2];
/* K: Float32Array [34, h, w], A: [8, h, w], halbe Größe des Streifens. Orte in Linienabständen: x ab Streifenanfang, y ab Mittellinie nach unten */
export function zeichen(K, A, w, h) { const n = w * h, Z = [];
  for (let k = 0; k < KL.length; k++) { const o = k * n, mi = MIN[KL[k]] || .32, [rx, ry] = NAH(k);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const p = K[o + y * w + x]; if (p < mi) continue; let max = true; for (let b = -ry; b <= ry && max; b++) for (let a = -rx; a <= rx; a++) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h || (!a && !b)) continue; const q = K[o + Y * w + X]; if (q > p || (q === p && (b < 0 || (!b && a < 0)))) { max = false; break; } } if (!max) continue;
      let sx = 0, sy = 0, s = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = K[o + (y + b) * w + x + a]; s += q; sx += q * a; sy += q * b; }
      const z = { k: KL[k], p, x: ((x + sx / s) * 2 + 1) / S, y: ((y + sy / s) * 2 + 1 - HOCH / 2) / S }; if (k < 3 || (k > 3 && k < 9)) { z.a = {}; AT.forEach((t, i) => { let m = 0; for (let b = 0; b <= 0; b++) m = A[i * n + y * w + x]; z.a[t] = m; }); }
      if (k < 3) z.kopf = [0, 1, 2].map(i => { let m = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) m = Math.max(m, K[i * n + (y + b) * w + x + a]); return m; }); Z.push(z); } }
  /* derselbe Notenkopf in zwei Klassen: stärkeren behalten; ebenso Pausen, Ziffern, Vorzeichen, Striche */
  const gr = k => k === "nb" || k === "nh" || k === "nw" || k === "grace" ? 1 : k[0] === "r" && k !== "repL" && k !== "repR" ? 2 : k === "sh" || k === "fl" || k === "na" ? 3 : k === "cG" || k === "cF" || k === "cC" ? 4 : ["bar", "dbl", "end", "repL", "repR"].includes(k) ? 5 : 6, D = [[], [.62, .42], [.9, 1.2], [.6, .6], [1.6, 9], [1.1, 99], [.7, .7]];
  Z.sort((a, b) => b.p - a.p); const aus = []; for (const z of Z) { const g = gr(z.k), [dx, dy] = D[g]; if (!aus.some(q => gr(q.k) === g && Math.abs(q.x - z.x) < dx && Math.abs(q.y - z.y) < dy)) aus.push(z); } return aus.sort((a, b) => a.x - b.x); }
