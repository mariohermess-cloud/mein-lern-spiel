/* Lern-Zoo: Ein Tier macht eine Bewegung vor. Benutzt von der Bewegungspause (schule/leben.js) und von „Zusammen“ (zusammen/team.js).
   tierVor(kasten, tier) stellt das Tier in den Kasten: zuerst das Foto, dann die 3D-Figur, sobald sie geladen ist. Ohne 3D, ohne Modell oder in der sparsamen Ansicht wippt das Foto.
   Die Figur hält von selbst an, sobald der Kasten nicht mehr auf der Seite steht. */
"use strict";
/* Bewegung je Tier. Jede bekommt Zeit t und Höhe h und gibt zurück: y Höhe, rx/ry/rz Drehung, s [breit,hoch,lang], g Tempo der Beine. */
const VM_ART={frog:"huepf",kangaroo:"huepf",rabbit:"huepf",flamingo:"steh",bear:"lauf",leopard:"renn",tiger:"schleich",cat:"streck",penguin:"watschel",monkey:"greif",snake:"heb",eagle:"flieg",horse:"galopp",elephant:"stampf"};
const VM={
  huepf:(t,h)=>{ const p=(t/1.25)%1, hoch=p>.3&&p<.8, k=hoch?Math.sin((p-.3)/.5*Math.PI):0, duck=p<=.3?Math.sin(p/.3*Math.PI):p>=.8?Math.sin((p-.8)/.2*Math.PI)*.6:0; return {y:k*h*.55,rx:hoch?(p-.55)*.5:0,s:[1+duck*.1-k*.05,1-duck*.26+k*.1,1+duck*.06]}; },
  steh:t=>({rz:Math.sin(t*1.1)*.05+Math.sin(t*2.7)*.02,rx:Math.sin(t*.8)*.03}),
  lauf:(t,h)=>({g:1,rz:Math.sin(t*3.2)*.035,y:Math.abs(Math.sin(t*3.2))*h*.02}),
  renn:(t,h)=>({g:2.4,y:Math.abs(Math.sin(t*7))*h*.08,rx:Math.sin(t*7)*.05}),
  schleich:(t,h)=>({g:.55,rz:Math.sin(t*1.6)*.03,s:[1.02,.86,1.05],y:0}),
  streck:t=>{ const k=Math.max(0,Math.sin(t*1.15)), b=Math.max(0,-Math.sin(t*1.15)); return {rx:k*.2,s:[1-k*.04,1-k*.08+b*.2,1+k*.16-b*.08]}; },
  watschel:(t,h)=>({rz:Math.sin(t*5)*.15,ry:Math.sin(t*5)*.14,y:Math.abs(Math.cos(t*5))*h*.03,g:.8}),
  greif:(t,h)=>{ const k=Math.sin(t*2.6); return {rz:k*.2,y:Math.abs(k)*h*.14,s:[1-Math.abs(k)*.05,1+Math.abs(k)*.14,1]}; },
  heb:t=>{ const k=(1-Math.cos(t*1.3))/2; return {rx:-k*.38,s:[1,1+k*.12,1-k*.06]}; },
  flieg:(t,h)=>({y:h*.35+Math.sin(t*1.8)*h*.2,rz:Math.sin(t*1.1)*.3,s:[1+Math.sin(t*6)*.1,1,1]}),
  galopp:(t,h)=>({g:2,y:Math.abs(Math.sin(t*5))*h*.14,rx:Math.sin(t*5)*.09}),
  stampf:(t,h)=>({g:.8,rz:Math.sin(t*2.8)*.05,y:Math.abs(Math.sin(t*2.8))*h*.05,s:[1,1-Math.max(0,Math.cos(t*5.6))*.03,1]}) };
const vmTier=t=>Object.keys(M3).find(e=>M3[e][0]===t);
function tierVor(host,t){ const e=vmTier(t), art=VM_ART[t]||"lauf", def=M3[e], i=el("img"); host.classList.add("vormach"); i.alt=""; i.decoding="async"; i.className="vm-"+art; i.src=tierDatei(e)||`tiere/echt/${t}.webp`; host.replaceChildren(i);
  if(!def||def[2]||ST.settings.q3d==="spar"||ST.settings.m3d!=="modell"||!webglOk()) return;
  setTimeout(()=>{ if(!host.isConnected||Z3||!load3D()) return; modelLoad(m3Datei(e)).then(g=>{ if(!host.isConnected||Z3||i.parentNode!==host) return; const T=window.THREE, low=zooLow(), w=host.clientWidth||300, h=host.clientHeight||200, cv=el("canvas"); cv.setAttribute("aria-hidden","true");
      const ren=new T.WebGLRenderer({canvas:cv,antialias:!low,alpha:true,powerPreference:"low-power"}); ren.setPixelRatio(Math.min(window.devicePixelRatio||1,low?1:2)); ren.setSize(w,h,false); ren.outputColorSpace=T.SRGBColorSpace;
      const sc=new T.Scene(), dl=new T.DirectionalLight("#fff4dc",low?1.7:2.7), A=buildModelAnimal(e,g); sc.add(new T.HemisphereLight("#ffffff","#b0a080",low?1.7:2.4)); dl.position.set(3,6,5); sc.add(dl); A.root.userData.floatY=0; sc.add(A.root); A.root.updateMatrixWorld(true);
      const bx=new T.Box3().setFromObject(A.P.body,true), sz=bx.getSize(new T.Vector3()), ce=bx.getCenter(new T.Vector3()), d=Math.max(3.5*sz.y,(.8*sz.z+sz.x)/(w/h*.45))||2, ly=bx.min.y+.17*d, cam=new T.PerspectiveCamera(30,w/h,.05,80); cam.position.set(ce.x+d*.45,ly+d*.14,ce.z+d*.88); cam.lookAt(ce.x,ly,ce.z);
      if(!low) furShow(A,true); host.append(cv); host.classList.add("da3d"); let last=performance.now(), t0=0; playAct(A,A.acts.walk&&VM[art](0,1).g?"walk":"idle");
      const ende=()=>{ try{ ren.dispose(); ren.forceContextLoss&&ren.forceContextLoss(); }catch(x){} }; cv.addEventListener("webglcontextlost",x=>{ x.preventDefault(); host.classList.remove("da3d"); cv.remove(); });
      const loop=now=>{ if(!cv.isConnected||Z3) return ende(); requestAnimationFrame(loop); if(document.hidden||!cv.offsetParent){ last=now; return; } const dt=Math.min(.05,(now-last)/1000); last=now; t0+=dt; const m=VM[art](t0,sz.y), s=m.s||[1,1,1], r=A.root, b=A.P.body;
        if(A.mixer) A.mixer.update(dt*(m.g||1)); if(A.bend){ A.bend.uT.value+=dt*(m.g?m.g*(A.gait==="walk"||A.gait==="biped"?1.1:6):2); A.bend.uA.value+=((m.g?1:.1)-A.bend.uA.value)*Math.min(1,dt*5); }
        if(A.P.legs.length) A.P.legs.forEach((l,k)=>{ l.rotation.x=m.g?Math.sin(t0*7*m.g+(k%2?Math.PI:0)+(k>1?Math.PI:0))*.5:0; });
        r.position.y=m.y||0; r.rotation.y=.5+Math.sin(t0*.4)*.3+(m.ry||0); b.rotation.set(m.rx||0,0,m.rz||0); b.scale.set(...s); if(A.P.shadow) A.P.shadow.position.y=.02-(m.y||0); ren.render(sc,cam); };
      requestAnimationFrame(loop); }).catch(()=>{}); },120); }
