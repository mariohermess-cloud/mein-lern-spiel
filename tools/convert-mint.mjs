// Mint-Modell (CC0, https://mint.gg/free-3d-models) für den Lern-Zoo umwandeln: auf 1 m Höhe, ~7500 Dreiecke, 512 px WebP, meshopt
// Aufruf: node tools/convert-mint.mjs quelle.glb models/name.glb mint-slug [dreiecke] [sockel]   (sockel: Anteil der Höhe, der unten wegfällt, z. B. 0.07 bei Figuren auf einer Platte; braucht: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { getBounds, weld, simplify, textureCompress, prune, dedup, meshopt, reorder, quantize } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const [src, out, slug, tris = '7500', dropBelow = ''] = process.argv.slice(2);
const doc = await io.read(src); const root = doc.getRoot();
let n0 = 0; root.listMeshes().forEach(m => m.listPrimitives().forEach(p => { n0 += p.getIndices().getCount() / 3; }));
/* Platte unter der Figur: alle Dreiecke entfernen, die ganz im untersten Streifen liegen */
if (+dropBelow) { const bb = getBounds(root.listScenes()[0]), y0 = bb.min[1] + (bb.max[1] - bb.min[1]) * +dropBelow;
  for (const n of root.listNodes()) { const me = n.getMesh(); if (!me) continue; const w = n.getWorldMatrix(); for (const p of me.listPrimitives()) { const pos = p.getAttribute('POSITION'), ix = p.getIndices(), a = ix.getArray(), v = [], tief = i => { pos.getElement(i, v); return w[1] * v[0] + w[5] * v[1] + w[9] * v[2] + w[13] < y0; }, neu = []; for (let i = 0; i < a.length; i += 3) if (!(tief(a[i]) && tief(a[i + 1]) && tief(a[i + 2]))) neu.push(a[i], a[i + 1], a[i + 2]); ix.setArray(new a.constructor(neu)); } } await doc.transform(prune()); }
for (const m of root.listMaterials()) { m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); m.setEmissiveTexture(null); m.setMetallicFactor(0); m.setRoughnessFactor(0.85); }
await doc.transform(dedup(), weld(), simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, +tris / n0), error: 0.02 }), prune(),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 80 }));
const scene = root.listScenes()[0]; const b = getBounds(scene); const hgt = b.max[1] - b.min[1]; const s = 1 / hgt;
const norm = doc.createNode('norm').setScale([s, s, s]).setTranslation([-(b.min[0] + b.max[0]) / 2 * s, -b.min[1] * s, -(b.min[2] + b.max[2]) / 2 * s]);
for (const c of scene.listChildren()) { scene.removeChild(c); norm.addChild(c); } scene.addChild(norm);
root.getAsset().copyright = `Mint (mint.gg/free-3d-models/${slug}), CC0 1.0`;
await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
await io.write(out, doc);
const b2 = getBounds(scene); let n1 = 0; root.listMeshes().forEach(m => m.listPrimitives().forEach(p => { n1 += p.getIndices().getCount() / 3; }));
console.log(out.split('/').pop(), 'tris', n0, '->', n1, 'B/H/L', (b2.max[0] - b2.min[0]).toFixed(2), (b2.max[1] - b2.min[1]).toFixed(2), (b2.max[2] - b2.min[2]).toFixed(2));
