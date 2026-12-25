/* Klavier: Noten vom Foto, Teil 1. Findet die Notenlinien in einem schiefen, gewölbten, ungleich hellen Foto und zieht jedes Liniensystem gerade.
   Rechnet nur mit Zahlen, läuft im Hintergrund-Arbeiter und ohne Browser (tools/klavier/noten-pruefen.mjs). Selbst geschrieben. */
const lin = (a, w, h, x, y) => { if (x < 0 || y < 0 || x >= w - 1 || y >= h - 1) return 0; const i = x | 0, j = y | 0, u = x - i, v = y - j, p = j * w + i; return (a[p] * (1 - u) + a[p + 1] * u) * (1 - v) + (a[p + w] * (1 - u) + a[p + w + 1] * u) * v; };

/* Bild verkleinern (Flächenmittel), f <= 1 */
function kleiner(a, w, h, f) { const W = Math.max(1, Math.round(w * f)), H = Math.max(1, Math.round(h * f)), o = new Float32Array(W * H), sx = w / W, sy = h / H; if (f > .999) { o.set(a); return { a: o, w: W, h: H }; }
  const zw = new Float32Array(W * h); for (let x = 0; x < W; x++) { const a0 = x * sx, a1 = Math.min(w, a0 + sx); for (let y = 0; y < h; y++) { let s = 0; for (let i = a0 | 0; i < a1; i++) s += a[y * w + i] * (Math.min(i + 1, a1) - Math.max(i, a0)); zw[y * W + x] = s / (a1 - a0); } }
  for (let y = 0; y < H; y++) { const a0 = y * sy, a1 = Math.min(h, a0 + sy); for (let j = a0 | 0; j < a1; j++) { const g = (Math.min(j + 1, a1) - Math.max(j, a0)) / (a1 - a0); for (let x = 0; x < W; x++) o[y * W + x] += zw[j * W + x] * g; } } return { a: o, w: W, h: H }; }

/* Papier wird 0, Druck wird 1, auch bei Schatten: Helligkeit des Papiers je Kachel schätzen und abziehen */
export function tinte(g, w, h, kachel) { const k = kachel || Math.max(16, Math.round(Math.max(w, h) / 60)), W = Math.ceil(w / k), H = Math.ceil(h / k), P = new Float32Array(W * H), hist = new Int32Array(256);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { hist.fill(0); let n = 0; for (let y = j * k; y < Math.min(h, (j + 1) * k); y += 2) for (let x = i * k; x < Math.min(w, (i + 1) * k); x += 2) { hist[g[y * w + x] | 0]++; n++; } let s = 0, v = 255; for (; v > 0; v--) { s += hist[v]; if (s > n * .22) break; } P[j * W + i] = v; }
  /* Kacheln mitten in dicken Zeichen sind zu dunkel: größter Nachbar, dann glätten */
  const M = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let m = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < W && y < H) m = Math.max(m, P[y * W + x]); } M[j * W + i] = m; }
  const B = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < W && y < H) { s += M[y * W + x]; n++; } } B[j * W + i] = s / n; }
  /* dunkler Tisch neben dem Blatt: Rauschen dort nicht aufblasen */
  const hell = [...B].sort((a, b) => a - b)[Math.floor(B.length * .85)] * .42;
  const o = new Float32Array(w * h); for (let y = 0; y < h; y++) { const v = Math.max(0, Math.min(H - 1.001, y / k - .5)), j = v | 0, q = H > 1 ? v - j : 0, j2 = Math.min(H - 1, j + 1); for (let x = 0; x < w; x++) { const u = Math.max(0, Math.min(W - 1.001, x / k - .5)), i = u | 0, p = W > 1 ? u - i : 0, i2 = Math.min(W - 1, i + 1); const b = (B[j * W + i] * (1 - p) + B[j * W + i2] * p) * (1 - q) + (B[j2 * W + i] * (1 - p) + B[j2 * W + i2] * p) * q; o[y * w + x] = Math.max(0, Math.min(1.2, (b - g[y * w + x]) / (Math.max(b, hell) * .72 + 8))); } }
  return o; }

/* Abstand der Notenlinien: Abstände zwischen dunklen Stücken in senkrechter Richtung, die sich mindestens dreimal nacheinander gleichen */
export function linienabstand(t, w, h, f = 1) { const H = new Float64Array(200); for (let x = 2; x < w; x += 3) { let an = false, auf = 0, g1 = 0, g2 = 0, m0 = -1e9; for (let y = 0; y < h; y++) { const d = an ? t[y * w + x] > .26 * f : t[y * w + x] > .36 * f; if (d === an) continue; if (d) auf = y; else { const m = (auf + y - 1) / 2, dick = y - auf, g = m - m0; if (dick < g * .55 && g < 120 && g > 5) { const e = Math.max(1.2, g * .13); if (Math.abs(g - g1) < e && Math.abs(g - g2) < e) { const v = (g + g1 + g2) / 3; H[Math.round(v)] += 1; } } g2 = g1; g1 = g; m0 = m; } an = d; } }
  const G = H.map((_, i) => (H[i - 1] || 0) + 1.6 * H[i] + (H[i + 1] || 0)); let b = 0; for (let i = 6; i < 120; i++) if (G[i] > G[b]) b = i; let s = 0, n = 0; if (b) for (let i = b - 2; i <= b + 2; i++) { s += H[i] * i; n += H[i]; } return n > 12 ? s / n : f > .6 ? linienabstand(t, w, h, f * .62) : 0; }

/* Findet die Liniensysteme. t = Tinte, Rückgabe: [{x0, x1, y(x), sp(x), guete}] in Bildpunkten des übergebenen Bildes */
export function systeme(t, w, h, trend) { const sp0 = trend ? trend.sp : linienabstand(t, w, h); if (sp0 < 5.5) return { sp: sp0, L: [] };
  const f = sp0 < 10.4 ? 1 : 10 / sp0, k = kleiner(t, w, h, f), a = k.a, W = k.w, H = k.h, s0 = sp0 * f;
  /* Dünne waagrechte Linie: dunkel hier, heller knapp darüber und darunter */
  const q = Math.max(2, Math.round(s0 * .36)), Z = new Float32Array(W * H); for (let y = q; y < H - q; y++) for (let x = 0; x < W; x++) { const p = y * W + x, m = Math.max(a[p], .5 * (a[p] + Math.max(a[p - W], a[p + W]))), v = m - Math.max(a[p - q * W], a[p + q * W]); Z[p] = v > 0 ? Math.min(v, .6) : 0; }
  /* Schräglage der ganzen Seite: Winkel mit den schärfsten Zeilen */
  let best = -1, tan = 0; const probe = tn => { const R = new Float64Array(H + 2 * W); for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 4) { const v = Z[y * W + x]; if (v > .1) R[Math.round(y - tn * x) + W] += v; } let s = 0; for (const v of R) s += v * v; return s; };
  for (let i = -24; i <= 24; i++) { const s = probe(i * .012); if (s > best) { best = s; tan = i * .012; } } for (const d of [-.006, -.003, .003, .006]) { const s = probe(tan + d); if (s > best) { best = s; tan += d; } }
  /* Senkrechte Streifen: Zeilensumme entlang der Schräge, dann Kamm aus fünf Linien */
  const bw = Math.round(s0 * 2), nb = Math.floor(W / (bw / 2)) - 1, K = [], sps = []; for (let i = -7; i <= 7; i++) sps.push(s0 * (1 + i * .022));
  for (let b = 0; b < nb; b++) { const xa = Math.round(b * bw / 2), P = new Float32Array(H); for (let y = 0; y < H; y++) { let s = 0; for (let x = xa; x < xa + bw && x < W; x++) { const yy = Math.round(y + tan * (x - xa - bw / 2)); if (yy >= 0 && yy < H) s += Z[yy * W + x]; } P[y] = s / bw; }
    const at = y => { const j = Math.floor(y), u = y - j; return j < 0 || j >= H - 1 ? 0 : P[j] * (1 - u) + P[j + 1] * u; }, C = new Float32Array(H), D = new Float32Array(H);
    for (let y = Math.ceil(2 * s0); y < H - 2 * s0; y++) { let bs = 0, bd = s0; const fy = trend ? Math.max(.5, Math.min(1.7, (trend.a + trend.b * y / f) / sp0)) : 1; for (const sq of sps) { const sp = sq * fy; const v = [at(y - 2 * sp), at(y - sp), at(y), at(y + sp), at(y + 2 * sp)]; let mi = 9, su = 0; for (const z of v) { su += z; if (z < mi) mi = z; } const zw = at(y - 1.5 * sp) + at(y - .5 * sp) + at(y + .5 * sp) + at(y + 1.5 * sp), rand = Math.max(at(y - 3 * sp), at(y + 3 * sp)); const s = su / 5 * .6 + mi * .9 - zw * .12 - rand * .3; if (s > bs) { bs = s; bd = sp; } } C[y] = bs; D[y] = bd; }
    const G = []; for (let y = 1; y < H - 1; y++) if (C[y] > .07 && C[y] >= C[y - 1] && C[y] > C[y + 1]) { const n = G[G.length - 1]; if (n && y - n.y < s0 * .7) { if (C[y] > n.c) G[G.length - 1] = { y, c: C[y], sp: D[y] }; } else G.push({ y, c: C[y], sp: D[y] }); } K.push(G); }
  /* Streifen verketten: stärkste Stelle suchen, nach beiden Seiten verfolgen */
  const alle = []; K.forEach((G, b) => G.forEach(g => alle.push(Object.assign(g, { b })))); alle.sort((x, y) => y.c - x.c); const L = [], dx = bw / 2;
  for (const s of alle) { if (s.weg || s.c < .16) continue; const kette = [s]; for (const r of [1, -1]) { let y = s.y, sp = s.sp, nei = tan, luecke = 0, c = s.c; for (let b = s.b + r; b >= 0 && b < nb; b += r) { y += r * nei * dx; let g = null; for (const x of K[b]) if (!x.weg && Math.abs(x.y - y) < s0 * .42 && Math.abs(x.sp - sp) < s0 * .14 && (!g || x.c - Math.abs(x.y - y) * .02 > g.c - Math.abs(g.y - y) * .02)) g = x; if (!g || g.c < c * .22) { if (++luecke > 7) break; continue; } luecke = 0; const n = Math.abs(g.y - y) < s0 * .3 ? (g.y - y) * r / dx : 0; nei += n * .12; nei = Math.max(tan - .16, Math.min(tan + .16, nei)); y = y * .35 + g.y * .65; sp = sp * .85 + g.sp * .15; c = c * .9 + g.c * .1; kette.push(g); } }
    kette.sort((x, y) => x.b - y.b); if (kette.length < 10 || kette.length * dx < s0 * 11) { s.weg = true; continue; }
    /* alles in der Nähe gehört dazu und wird nicht noch einmal benutzt */
    const my = b => { let v = kette[0]; for (const x of kette) if (Math.abs(x.b - b) < Math.abs(v.b - b)) v = x; return v.y; }; for (let b = kette[0].b; b <= kette[kette.length - 1].b; b++) { const y = my(b); K[b].forEach(x => { if (Math.abs(x.y - y) < s0 * 3.4) x.weg = true; }); }
    L.push(glatt(kette, dx, bw, s0, f, tan)); }
  /* Ränder genau: so weit, wie die fünf Linien wirklich reichen */
  for (const l of L) { for (const r of [-1, 1]) { let x = (r < 0 ? l.x0 : l.x1) * f, leer = 0, letzt = x; const innen = x - r * s0 * 4; for (x = innen; x > 2 && x < W - 2; x += r) { const X = x / f, y = l.y(X) * f, sp = l.sp(X) * f; let n = 0; for (let i = -2; i <= 2; i++) { let m = 0; for (let d = -1; d <= 1; d++) m = Math.max(m, lin(a, W, H, x, y + i * sp + d)); if (m > .22) n++; } if (n >= 4) { letzt = x; leer = 0; } else if (++leer > s0 * 2.2) break; } if (r < 0) l.x0 = letzt / f; else l.x1 = letzt / f; } }
  const gut = L.filter(l => l.x1 - l.x0 > sp0 * 10); gut.sort((p, q) => p.y((p.x0 + p.x1) / 2) - q.y((q.x0 + q.x1) / 2)); 
  /* Schräg von vorn fotografiert: Hinten sind die Linien enger. Verlauf aus den sicheren Zeilen schätzen und noch einmal suchen */
  if (!trend) { const mc = Math.max(0, ...gut.map(l => l.c)), G = gut.filter(l => l.c > mc * .5 && l.x1 - l.x0 > .25 * w); if (G.length > 2) { let a = 0, b = 0, c = 0, d = 0; const P = G.map(l => { const x = (l.x0 + l.x1) / 2; return [l.y(x), l.sp(x)]; }), n = P.length; P.forEach(([y, v]) => { a += y; b += v; c += y * y; d += y * v; }); const det = n * c - a * a; if (det > 0) { const m = (n * d - a * b) / det, q = (b - m * a) / n, oben = q, unten = q + m * h; if (unten > 3 && (Math.abs(oben / sp0 - 1) > .13 || Math.abs(unten / sp0 - 1) > .13)) { const r = systeme(t, w, h, { sp: sp0, a: q, b: m }); if (r.L.filter(l => l.c > mc * .3).length >= G.length) return r; } } } }
  return { sp: sp0, L: gut, tan }; }

/* glatte Kurve durch die Messpunkte: örtliche Gerade mit robusten Gewichten */
function glatt(K, dx, bw, s0, f, tan) { const X = K.map(k => (k.b * dx + bw / 2) / f), Y = K.map(k => k.y / f), S = K.map(k => k.sp / f), g = K.map(k => k.c), stufen = [], r = s0 / f * 9, x0 = X[0], x1 = X[X.length - 1], n = Math.max(2, Math.ceil((x1 - x0) / (s0 / f * 2)) + 1);
  const fit = (V, x, w2) => { let a = 0, b = 0, c = 0, d = 0, e = 0; for (let i = 0; i < X.length; i++) { const u = (X[i] - x) / r; if (Math.abs(u) > 2.5) continue; const w = Math.exp(-u * u) * g[i] * w2[i], t = X[i] - x; a += w; b += w * t; c += w * t * t; d += w * V[i]; e += w * t * V[i]; } const det = a * c - b * b; return det > 1e-6 * a * a ? [(d * c - e * b) / det, (a * e - b * d) / det] : a ? [d / a, tan] : null; };
  let w2 = X.map(() => 1); for (let k = 0; k < 2; k++) { w2 = X.map((x, i) => { const q = fit(Y, x, w2), e = q ? (Y[i] - q[0]) / (s0 / f * .22) : 0; return 1 / (1 + e * e); }); }
  const st = []; for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1), q = fit(Y, x, w2) || [Y[0], tan], p = fit(S, x, w2) || [S[0], 0]; st.push([x, q[0], p[0], q[1]]); }
  const wert = (x, j) => { if (x <= st[0][0]) return j === 1 ? st[0][1] + st[0][3] * (x - st[0][0]) : st[0][j]; const e = st[n - 1]; if (x >= e[0]) return j === 1 ? e[1] + e[3] * (x - e[0]) : e[j]; const u = (x - x0) / (x1 - x0) * (n - 1), i = Math.min(n - 2, u | 0), v = u - i; return st[i][j] * (1 - v) + st[i + 1][j] * v; };
  return { x0, x1, y: x => wert(x, 1), sp: x => wert(x, 2), nei: x => wert(x, 3), c: g.reduce((p, q) => p + q, 0) / g.length }; }

/* Liniensystem gerade ziehen: Streifen mit 8 Punkten Linienabstand, 24 Abstände hoch, Mitte = dritte Linie. ort(u, v) führt zurück ins Foto. */
export const S = 8, HOCH = 192;
export function streifen(t, w, h, l) { const rand = 2.5; const xs = []; let x = l.x0 - rand * l.sp(l.x0); const ende = l.x1 + rand * l.sp(l.x1); while (x < ende) { xs.push(x); x += l.sp(x) / S / Math.sqrt(1 + l.nei(x) ** 2); } let W = Math.ceil(xs.length / 16) * 16; while (xs.length < W) xs.push(xs[xs.length - 1] + l.sp(ende) / S);
  const o = new Float32Array(W * HOCH), sp = l.sp((l.x0 + l.x1) / 2), n = Math.max(1, Math.min(4, Math.round(sp / S))), ort = (u, v) => { const X = xs[Math.max(0, Math.min(W - 1, Math.round(u)))], s = l.sp(X), k = l.nei(X), q = (v - HOCH / 2) / S * s, c = 1 / Math.sqrt(1 + k * k); return [X - q * k * c, l.y(X) + q * c]; };
  for (let u = 0; u < W; u++) { const X = xs[u], s = l.sp(X) / S, k = l.nei(X), c = 1 / Math.sqrt(1 + k * k), Y = l.y(X); for (let v = 0; v < HOCH; v++) { let z = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = (v - HOCH / 2 + (j + .5) / n - .5) * s, p = ((i + .5) / n - .5) * s; z += lin(t, w, h, X + p * c - q * k * c, Y + q * c + p * k * c); } o[v * W + u] = z / (n * n); } }
  return { a: o, w: W, h: HOCH, ort }; }
export { kleiner, lin };
