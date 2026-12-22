/* Schritt 1 für „Malen nach Zahlen“: die freien 3D-Tiere aus models/ (Mint, CC0) als Bild mit durchsichtigem Hintergrund aufnehmen.
   Aufruf:  node tools/malen/rendern.mjs <ordner>     (braucht: npm i three@0.187 esbuild playwright)
   Danach:  python3 tools/malen/zahlen.py <ordner>    */
import http from "http"; import fs from "fs"; import path from "path"; import {fileURLToPath} from "url"; import {createRequire} from "module";
const need=createRequire(process.cwd()+"/x.js"), {chromium}=need("playwright"), esbuild=need("esbuild");
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../.."), OUT=path.resolve(process.argv[2]||"."); fs.mkdirSync(OUT,{recursive:true});
const TIERE={parrot:35,cat:35,panda:35,penguin:30,koala:25,rooster:50,tiger:20,flamingo:60,cow:40,owl:25,pig:35,horse:50,dog:30,swan:60};   // Blickwinkel in Grad
const SEITE=`
import * as THREE from "three"; import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js"; import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}); document.body.appendChild(R.domElement);
window.shot=async(f,az,S)=>{ R.setSize(S,S); const L=new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder); const g=(await L.loadAsync("/models/"+f+".glb")).scene, s=new THREE.Scene();
  s.add(g,new THREE.HemisphereLight(0xffffff,0x9a9aa8,2.1)); const d=new THREE.DirectionalLight(0xffffff,2.2);
  g.traverse(o=>{ if(o.material) [].concat(o.material).forEach(m=>{ m.metalness=0; m.roughness=1; m.metalnessMap=null; m.roughnessMap=null; }); });
  g.updateMatrixWorld(true); const b=new THREE.Box3().setFromObject(g,true), c=b.getCenter(new THREE.Vector3()), len=b.getSize(new THREE.Vector3()).length(), a=az*Math.PI/180, e=8*Math.PI/180;
  const cam=new THREE.OrthographicCamera(-1,1,1,-1,.01,1000); cam.position.copy(c).addScaledVector(new THREE.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)),10*len); cam.lookAt(c); cam.updateMatrixWorld();
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; const v=new THREE.Vector3();
  g.traverse(o=>{ if(o.isMesh) for(let i=0;i<o.geometry.attributes.position.count;i++){ o.getVertexPosition(i,v); v.applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse); x0=Math.min(x0,v.x); x1=Math.max(x1,v.x); y0=Math.min(y0,v.y); y1=Math.max(y1,v.y); } });
  const h=Math.max(x1-x0,y1-y0)/2*1.12, cx=(x0+x1)/2, cy=(y0+y1)/2; Object.assign(cam,{left:cx-h,right:cx+h,top:cy+h,bottom:cy-h}); cam.updateProjectionMatrix();
  d.position.copy(cam.position).add(new THREE.Vector3(-1,2,0).applyQuaternion(cam.quaternion).multiplyScalar(6*len)); d.target.position.copy(c); s.add(d,d.target); R.render(s,cam); return R.domElement.toDataURL("image/png"); };`;
const js=(await esbuild.build({stdin:{contents:SEITE,resolveDir:process.cwd()},bundle:true,write:false,logLevel:"error"})).outputFiles[0].text;
const srv=http.createServer((q,r)=>{ if(q.url==="/"){ r.setHeader("content-type","text/html"); return r.end("<body><script>"+js.replace(/<\/script/g,"<\\/script")+"</script>"); } try{ r.end(fs.readFileSync(path.join(ROOT,"models",path.basename(q.url)))); }catch(e){ r.statusCode=404; r.end(); } });
await new Promise(f=>srv.listen(0,f)); const br=await chromium.launch({args:["--enable-unsafe-swiftshader"]}), pg=await br.newPage(); await pg.goto("http://localhost:"+srv.address().port+"/"); await pg.waitForFunction("window.shot");
for(const [f,a] of Object.entries(TIERE)){ const u=await pg.evaluate(([f,a])=>shot(f,a,1000),[f,a]); fs.writeFileSync(path.join(OUT,f+".png"),Buffer.from(u.split(",")[1],"base64")); console.log(f); }
await br.close(); srv.close();
