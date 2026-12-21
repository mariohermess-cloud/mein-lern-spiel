// Eigener Clownfisch für den Lern-Zoo: Form und Haut werden hier vollständig per Programm erzeugt (keine fremde Vorlage).
// Aufruf: node tools/make-clownfish.mjs models/clownfish.glb   (braucht: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp)
// Der Fisch ist 1 lang (Kopf bei +z), damit die Schwimm-Biegung "fish" aus der App passt.
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { reorder, quantize, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';

/* ---------- Form ---------- */
const curve = pts => t => { // glatte Kurve durch Stützpunkte (Catmull-Rom)
  let i = 0; while (i < pts.length - 2 && t > pts[i + 1][0]) i++;
  const [t1, y1] = pts[i], [t2, y2] = pts[i + 1], [t0, y0] = pts[i - 1] || [2 * t1 - t2, 2 * y1 - y2], [t3, y3] = pts[i + 2] || [2 * t2 - t1, 2 * y2 - y1];
  const m1 = (y2 - y0) / (t2 - t0) * (t2 - t1), m2 = (y3 - y1) / (t3 - t1) * (t2 - t1), s = Math.min(1, Math.max(0, (t - t1) / (t2 - t1)));
  return (2 * s ** 3 - 3 * s ** 2 + 1) * y1 + (s ** 3 - 2 * s ** 2 + s) * m1 + (-2 * s ** 3 + 3 * s ** 2) * y2 + (s ** 3 - s ** 2) * m2; };
const BODY = 0.76;                                  // Anteil Körper an der Gesamtlänge, der Rest ist die Schwanzflosse
const zOf = t => 0.5 - t * BODY;                    // t = 0 Maul … 1 Schwanzwurzel
const hOf = curve([[0, 0], [0.025, 0.062], [0.09, 0.118], [0.24, 0.178], [0.44, 0.2], [0.64, 0.168], [0.84, 0.092], [1, 0.06]]);  // halbe Höhe
const wOf = curve([[0, 0], [0.025, 0.036], [0.09, 0.07], [0.24, 0.094], [0.44, 0.09], [0.64, 0.062], [0.84, 0.03], [1, 0.013]]);  // halbe Dicke
const cOf = curve([[0, -0.022], [0.1, -0.006], [0.3, 0.004], [1, 0.006]]);                                                       // Mittellinie
const dorsal = curve([[0.2, 0], [0.26, 0.05], [0.38, 0.078], [0.5, 0.058], [0.57, 0.046], [0.66, 0.074], [0.76, 0.088], [0.85, 0.05], [0.9, 0]]);
const anal = curve([[0.58, 0], [0.64, 0.05], [0.73, 0.074], [0.82, 0.045], [0.88, 0]]);
const TAIL = 0.24, tailTop = a => Math.sin(a * 1.35) * 0.165, tailLen = a => TAIL * (0.62 + 0.38 * Math.cos(a * 1.45) ** 0.6); // a = -1 … 1, runde Paddelform

const P = [], UV = [], IDX = [];
const vert = (p, uv) => { P.push(...p); UV.push(...uv); return P.length / 3 - 1; };
function grid(nu, nv, fn, wantNormal) { // Gitterfläche; wantNormal(p) gibt die gewünschte Außenrichtung, damit die Dreiecke richtig herum liegen
  const base = P.length / 3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const r = fn(i / nu, j / nv); vert(r.p, r.uv); }
  const at = (i, j) => base + i * (nv + 1) + j, tri = [];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) tri.push([at(i, j), at(i + 1, j), at(i + 1, j + 1)], [at(i, j), at(i + 1, j + 1), at(i, j + 1)]);
  let flip = false; if (wantNormal) { let s = 0; for (const [a, b, c] of tri) { const A = P.slice(a * 3, a * 3 + 3), B = P.slice(b * 3, b * 3 + 3), C = P.slice(c * 3, c * 3 + 3);
    const n = cross(sub(B, A), sub(C, A)), w = wantNormal([(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3, (A[2] + B[2] + C[2]) / 3]); s += n[0] * w[0] + n[1] * w[1] + n[2] * w[2]; } flip = s < 0; }
  for (const [a, b, c] of tri) IDX.push(a, flip ? c : b, flip ? b : c); }
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };

/* ---------- Haut: Seitenansicht als Bild, unten Platz für Brustflosse, Schwarz und Weiß ---------- */
const W = 1024, HT = 1024, SIDE = 768, YR = 0.34;
const X = z => (z + 0.5) * W, Y = y => (YR - y) / (2 * YR) * SIDE;
const side = (y, z) => [X(z) / W, Y(y) / HT];
const FIN = { u0: 8 / W, u1: 500 / W, v0: 780 / HT, v1: 1016 / HT }, BLACK = [640 / W, 900 / HT], WHITE = [900 / W, 900 / HT];

// Körper
grid(56, 28, (u, v) => { const t = u, th = v * 2 * Math.PI, h = hOf(t), w = wOf(t), k = 1 - 0.18 * Math.sin(th) ** 2; // oben und unten etwas schmaler
  const p = [w * Math.cos(th) * k, cOf(t) + h * Math.sin(th), zOf(t)]; return { p, uv: side(p[1], p[2]) }; }, p => [p[0], p[1] - cOf(0.5), 0]);
// Schwanzflosse
const zT = zOf(1) + 0.012;
grid(12, 18, (s, v) => { const a = v * 2 - 1, k = s ** 0.55, y = cOf(1) + (1 - k) * a * hOf(1) * 0.95 + k * tailTop(a), z = zT - s * tailLen(a); return { p: [0, y, z], uv: side(y, z) }; });
// Rücken- und Afterflosse
grid(34, 4, (u, v) => { const t = 0.2 + u * 0.7, y = cOf(t) + hOf(t) * 0.86 + v * (dorsal(t) + hOf(t) * 0.14), z = zOf(t) - v * 0.022; return { p: [0, y, z], uv: side(y, z) }; });
grid(16, 4, (u, v) => { const t = 0.58 + u * 0.3, y = cOf(t) - hOf(t) * 0.86 - v * (anal(t) + hOf(t) * 0.14), z = zOf(t) - v * 0.02; return { p: [0, y, z], uv: side(y, z) }; });
// Brust- und Bauchflossen (Fächer), Augen
function fan(hinge, dir, up, R, spread, nu = 6, nv = 8) { dir = norm(dir); up = norm(up);
  grid(nu, nv, (s, v) => { const a = v * 2 - 1, r = s * R * (1 - 0.28 * a * a), ca = Math.cos(a * spread), sa = Math.sin(a * spread);
    return { p: [0, 1, 2].map(i => hinge[i] + r * (ca * dir[i] + sa * up[i])), uv: [FIN.u0 + s * (FIN.u1 - FIN.u0), FIN.v0 + v * (FIN.v1 - FIN.v0)] }; }); }
function ball(c, r, uv, sx = 1) { grid(8, 10, (u, v) => { const ph = u * Math.PI, th = v * 2 * Math.PI; return { p: [c[0] + sx * r * Math.sin(ph) * Math.cos(th), c[1] + r * Math.cos(ph), c[2] + r * Math.sin(ph) * Math.sin(th)], uv }; }, p => sub(p, c)); }
const EYE = { t: 0.105, y: 0.03, r: 0.021 };
for (const sgn of [1, -1]) {
  fan([sgn * wOf(0.3) * 0.93, cOf(0.3) - 0.035, zOf(0.3)], [sgn * 0.62, -0.28, -0.74], [sgn * 0.12, 1, -0.1], 0.125, 0.85);
  fan([sgn * wOf(0.37) * 0.4, cOf(0.37) - hOf(0.37) * 0.9, zOf(0.37)], [sgn * 0.3, -0.72, -0.62], [0, 0.55, -1], 0.1, 0.5, 5, 6);
  const ex = sgn * wOf(EYE.t) * 0.9, ez = zOf(EYE.t);
  ball([ex, EYE.y, ez], EYE.r, BLACK, 0.55); ball([ex + sgn * 0.0105, EYE.y + 0.008, ez + 0.007], 0.0045, WHITE, 0.6); }

// Normalen aus den Dreiecken
const N = new Float32Array(P.length);
for (let i = 0; i < IDX.length; i += 3) { const [a, b, c] = [IDX[i], IDX[i + 1], IDX[i + 2]], A = P.slice(a * 3, a * 3 + 3), n = cross(sub(P.slice(b * 3, b * 3 + 3), A), sub(P.slice(c * 3, c * 3 + 3), A));
  for (const k of [a, b, c]) { N[k * 3] += n[0]; N[k * 3 + 1] += n[1]; N[k * 3 + 2] += n[2]; } }
for (let i = 0; i < N.length; i += 3) { const n = norm([N[i], N[i + 1], N[i + 2]]); N[i] = n[0]; N[i + 1] = n[1]; N[i + 2] = n[2]; }
const yMin = Math.min(...P.filter((_, i) => i % 3 === 1)); for (let i = 1; i < P.length; i += 3) P[i] -= yMin; // steht auf y = 0

/* ---------- Haut malen (SVG) ---------- */
const pts = a => a.map(([z, y]) => X(z).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ');
const ys = Array.from({ length: 41 }, (_, i) => -YR + i * (2 * YR) / 40);
const band = (zc, hw, bulge) => { const f = y => bulge * Math.cos(Math.min(1, Math.abs(y) / 0.2) * Math.PI / 2); // Ausbuchtung zur Mitte
  return pts(ys.map(y => [zc + hw + f(y), y]).concat(ys.slice().reverse().map(y => [zc - hw + f(y) * 0.35, y]))); };
const ts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const dorsalEdge = pts(ts(0.2, 0.9).map(t => [zOf(t) - 0.022, cOf(t) + hOf(t) + dorsal(t)]));
const analEdge = pts(ts(0.58, 0.88).map(t => [zOf(t) - 0.02, cOf(t) - hOf(t) - anal(t)]));
const tailEdge = pts(ts(-1, 1).map(a => [zT - tailLen(a), cOf(1) + tailTop(a)]));
const ez = zOf(EYE.t), rays = Array.from({ length: 13 }, (_, i) => { const y = 790 + i * 18; return `<line x1="20" y1="${898 + (y - 898) * 0.25}" x2="470" y2="${y}"/>`; }).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${HT}">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9560f"/><stop offset=".3" stop-color="#ee6f14"/><stop offset=".6" stop-color="#f98a1e"/><stop offset="1" stop-color="#ffab45"/></linearGradient>
<linearGradient id="fg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f07a18"/><stop offset=".72" stop-color="#f58c22"/><stop offset=".86" stop-color="#3a2410"/><stop offset="1" stop-color="#121212"/></linearGradient>
<pattern id="s" width="22" height="20" patternUnits="userSpaceOnUse"><path d="M0 10 a11 10 0 0 0 22 0 M-11 0 a11 10 0 0 0 22 0 M11 0 a11 10 0 0 0 22 0" fill="none" stroke="#a8430a" stroke-width="1.6" opacity=".22"/></pattern>
<radialGradient id="i"><stop offset=".55" stop-color="#2a1608"/><stop offset=".8" stop-color="#c9661a"/><stop offset="1" stop-color="#7a3a0c"/></radialGradient></defs>
<rect width="${W}" height="${SIDE}" fill="url(#g)"/><rect width="${W}" height="${SIDE}" fill="url(#s)"/>
<g fill="#f7f6f1" stroke="#141414" stroke-width="13" stroke-linejoin="round">
<polygon points="${band(zOf(0.215), 0.03, 0.012)}"/><polygon points="${band(zOf(0.535), 0.04, 0.045)}"/><polygon points="${band(zOf(0.935), 0.02, 0.004)}"/></g>
<g fill="none" stroke="#141414" stroke-linecap="round" stroke-linejoin="round"><polyline points="${dorsalEdge}" stroke-width="26"/><polyline points="${analEdge}" stroke-width="26"/><polyline points="${tailEdge}" stroke-width="34"/>
<path d="M${X(0.498)} ${Y(-0.03)} Q${X(0.482)} ${Y(-0.036)} ${X(0.466)} ${Y(-0.04)}" stroke="#5a2408" stroke-width="5"/></g>
<ellipse cx="${X(ez)}" cy="${Y(EYE.y)}" rx="${0.03 * W}" ry="${0.03 * SIDE / (2 * YR)}" fill="url(#i)"/>
<rect x="0" y="${SIDE}" width="512" height="${HT - SIDE}" fill="url(#fg)"/><g stroke="#b5500e" stroke-width="2.5" opacity=".55">${rays}</g>
<rect x="512" y="${SIDE}" width="256" height="${HT - SIDE}" fill="#0c0c0c"/><rect x="768" y="${SIDE}" width="256" height="${HT - SIDE}" fill="#ffffff"/></svg>`;
const webp = await sharp(Buffer.from(svg)).resize(512, 512).webp({ quality: 88 }).toBuffer();

/* ---------- GLB schreiben ---------- */
const out = process.argv[2] || 'clownfish.glb';
const doc = new Document(); const buf = doc.createBuffer(); doc.createExtension(EXTTextureWebP).setRequired(true);
const acc = (type, arr) => doc.createAccessor().setType(type).setArray(arr).setBuffer(buf);
const mat = doc.createMaterial('clownfisch').setBaseColorTexture(doc.createTexture('haut').setImage(new Uint8Array(webp)).setMimeType('image/webp')).setDoubleSided(true).setRoughnessFactor(0.7).setMetallicFactor(0);
const prim = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', new Float32Array(P))).setAttribute('NORMAL', acc('VEC3', N)).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(UV))).setIndices(acc('SCALAR', new Uint16Array(IDX))).setMaterial(mat);
doc.createScene('clownfisch').addChild(doc.createNode('clownfisch').setMesh(doc.createMesh('clownfisch').addPrimitive(prim)));
doc.getRoot().getAsset().copyright = 'Lern-Zoo: eigenes Modell, per Programm erzeugt (tools/make-clownfish.mjs)';
await MeshoptEncoder.ready;
await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder }).write(out, doc);
console.log(out, 'Punkte', P.length / 3, 'Dreiecke', IDX.length / 3);
