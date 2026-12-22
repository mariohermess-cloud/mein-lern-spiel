// PolyWorld-Modell (MIT, https://github.com/henry-luo/polyworld) für den Lern-Zoo umwandeln: Blick nach +Z, 1 m lang, auf dem Boden, nur die nötigen Bewegungen, WebP und meshopt
// Aufruf: node tools/convert-polyworld.mjs quelle.glb models/name.glb repo/art   (braucht die gleichen Pakete wie convert-mint.mjs)
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { getBounds, textureCompress, prune, dedup, meshopt, reorder, resample, simplify, weld } from '@gltf-transform/functions'; import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'; import sharp from 'sharp';
await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const [src, out, art, max = '7000'] = process.argv.slice(2); const doc = await io.read(src), root = doc.getRoot(), scene = root.listScenes()[0];
const NAME = { idle: 'idle', walk: 'walk', hop: 'walk', feed: 'eat', probe: 'eat' }; const clips = root.listAnimations(); const has = clips.map(a => a.getName());
clips.forEach(a => { const n = NAME[a.getName()]; if (!n || a.getName() === 'hop' && has.includes('walk')) { a.listChannels().forEach(c => c.dispose()); a.listSamplers().forEach(c => c.dispose()); a.dispose(); } else a.setName(n); });
for (const m of root.listMaterials()) { m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); m.setMetallicFactor(0); }
let n0 = 0; root.listMeshes().forEach(m => m.listPrimitives().forEach(p => { n0 += p.getIndices().getCount() / 3; }));
if (n0 > +max && !root.listSkins().length) await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: +max / n0, error: .01 }));
await doc.transform(dedup(), resample(), prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 80 }));
const b = getBounds(scene), s = 1 / (b.max[0] - b.min[0]), h = Math.SQRT1_2;
const norm = doc.createNode('norm').setScale([s, s, s]).setRotation([0, -h, 0, h]).setTranslation([(b.min[2] + b.max[2]) / 2 * s, -b.min[1] * s, -(b.min[0] + b.max[0]) / 2 * s]);
for (const c of scene.listChildren()) { scene.removeChild(c); norm.addChild(c); } scene.addChild(norm);
root.getAsset().copyright = `PolyWorld (github.com/henry-luo/${art}), MIT, Copyright (c) 2026 Henry Luo`;
await doc.transform(reorder({ encoder: MeshoptEncoder }), meshopt({ encoder: MeshoptEncoder, level: 'medium' })); await io.write(out, doc);
