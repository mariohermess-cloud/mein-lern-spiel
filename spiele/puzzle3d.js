/* 3D-Tierpuzzle: Ein echtes 3D-Tier wird in Teile geschnitten. Das Kind zieht die Teile an das weiße Gipsmodell und dreht das Tier dabei von allen Seiten.
   Die Teile auf den Kacheln drehen sich immer genau mit dem großen Tier mit.
   Stufe 1: 4 Teile, Kachel und Stelle haben dieselbe Farbe, die Stelle leuchtet. Stufe 2: 7 Teile, die Stellen sind farbig abgesetzt. Stufe 3: 10 Teile auf grauem Gips.
   Nach zwei Fehlern leuchtet die Gegend, nach vier die genaue Stelle, ab sechs bleibt sie hell (Stufe 1: nach zwei gleich die genaue Stelle).
   Offen sind immer die 6 Start-Tiere und dazu jedes Tier, das schon im Album ist. */
(function(){
const START=["cat","horse","elephant","penguin","lion","trex"];
const MEHR=["dog","rabbit","cow","pig","sheep","goat","duck","fox","hedgehog","owl","deer","bear","turtle","crocodile","panda","monkey","tiger","zebra","giraffe","rhino","hippo","camel","kangaroo","koala","gorilla","polarbear","wolf","flamingo","parrot","crab","sauropod","dragon"];
const TEILE=[4,7,10], COINS=[5,8,11], NAH=[80,66,52], TON=["#f7c1a8","#bfe0f7","#c9e8b4","#f6e19c","#dccbf5","#f7c6da"], GRAU=["#dedbd4","#b9b6b0","#cdc8b8","#a9a8a8"], INNEN="#f1dfc2", HELL="#ffb000", GEGEND="#ffcf57";
const css=document.createElement("style"); css.textContent=`
.pz3g{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;margin-top:14px;} .pz3g button{position:relative;border:none;border-radius:18px;background:#fff;padding:6px 4px 8px;box-shadow:0 0 0 2.5px var(--edge),0 4px 0 2px #d5ddef;font-weight:600;font-size:.95rem;color:var(--ink);font-family:var(--disp);} .pz3g .bi{height:78px;display:grid;place-items:center;font-size:3.2rem;} .pz3g img{width:78px;height:78px;object-fit:contain;} .pz3g .zu .bi{filter:brightness(0) opacity(.28);} .pz3g em{position:absolute;top:6px;right:8px;font-style:normal;}
.pz3f{height:calc(100vh - 350px);height:calc(100dvh - 350px);min-height:230px;} .pz3t{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;min-height:112px;}
.pz3t button{position:relative;border:none;border-radius:16px;background:linear-gradient(#dcefff,#f4fbff);box-shadow:0 0 0 2.5px var(--edge),0 4px 0 2px #d5ddef;height:108px;padding:4px;display:block;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;min-width:0;} .pz3t canvas{display:block;width:100%;height:100%;pointer-events:none;background:none;} .pz3t button.on{box-shadow:0 0 0 4px var(--ink);} .pz3t button.weg canvas{opacity:.2;}
.pz3t button.hinten::after{content:"🔄";position:absolute;right:5px;top:4px;font-size:1.05rem;line-height:1;}
.pz3h{position:fixed;left:0;top:0;pointer-events:none;z-index:60;filter:drop-shadow(0 10px 8px rgba(27,36,64,.35));}
@media(min-width:640px){ .pz3f{height:calc(100vh - 390px);height:calc(100dvh - 390px);} .pz3t{grid-template-columns:repeat(4,1fr);} .pz3t button{height:150px;} }
@media(min-width:640px) and (orientation:landscape){ .pz3w{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px;} .pz3f{height:calc(100vh - 150px);height:calc(100dvh - 150px);} .pz3t{grid-template-columns:1fr 1fr;align-content:start;align-self:start;grid-column:2;grid-row:1;margin-top:0;} .pz3w .sptools{grid-column:2;grid-row:1;align-self:end;} }
@media(min-width:640px) and (max-height:500px){ .pz3w{grid-template-columns:minmax(0,1fr) 230px;} .pz3f{min-height:200px;} .pz3t button{height:70px;} }`;
document.head.appendChild(css);
/* Name, Emoji, Wissen zum Modell */
const info=id=>{ const e=ZOOKEY[id]||(Object.keys(M3).find(k=>M3[k][0]===id)), a=ANIMALS.find(x=>x.e===e); return {id,e:e||"🐾",n:a?a.n:id==="trex"?"T-Rex":id,f:id==="trex"?"Der T-Rex hatte Zähne, die so lang waren wie eine Banane.":a&&a.f||"",frei:a}; };
const offen=(P,t)=>START.includes(t.id)||!lockOn()||!!(t.frei&&P.album&&P.album[t.e]);
const bild=id=>typeof TIERNAME!=="undefined"&&TIERNAME[id]?`karten/tiere/${id}.webp`:`spiele/bilder/${id}.webp`;
function wahl(c){ const P=prof(), g=el("div","pz3g"), S=SPIELE.stand(P,"puzzle3d"), fertig=S.t||{}; const L=START.concat(MEHR).map(info); L.sort((a,b)=>offen(P,b)-offen(P,a));
  c.appendChild(el("p","hint","Such dir ein Tier aus. Ein Puzzle kostet ein 🎟️.")).style.marginTop="12px";
  L.forEach(t=>{ const o=offen(P,t), b=el("button",o?"":"zu",`<span class="bi"><img src="${bild(t.id)}" alt="" loading="lazy"></span>${o?esc(t.n):"???"}${!o?"<em>🔒</em>":fertig[t.id]?`<em>✅</em>`:""}`); b.dataset.t=t.id; b.setAttribute("aria-label",o?t.n:"Noch geheim"); b.onclick=()=>{ if(!o){ SFX.bad(); toast("Dieses Tier kommt dazu, sobald du es in deinem Album hast.",2600); return; } SPIELE.los("puzzle3d",t.id); }; g.appendChild(b); }); c.appendChild(g); }

/* ---------- Zerschneiden in natürliche Teile ----------
   Entfernungen werden auf dem Tier entlang gemessen, nicht quer durch die Luft. So wird aus einem Bein, dem Kopf oder dem Schwanz je ein zusammenhängendes Teil.
   1. Tier in kleine Würfel einteilen, 2. n Mittelpunkte weit auseinander legen, 3. jede Stelle gehört zum nächsten Mittelpunkt, 4. Dreiecke genau an der Grenze durchschneiden. */
const flaeche=p=>{ const [a,b,c]=p, x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2]; return Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)/2; };
const zwischen=(a,b,t)=>{ const o=new Float32Array(a.length); for(let i=0;i<o.length;i++) o[i]=a[i]+(b[i]-a[i])*t; return o; };
/* Netz aus kleinen Würfeln. Verbunden ist nur, was auf der Haut zusammenhängt: Ein Rüssel, der ein Bein fast berührt, gehört nicht zum Bein. */
function gitter(tris,G){ const M=new Map(), K=[], paar=new Set(), zu=(x,y,z,f)=>{ const a=Math.round(x/G),b=Math.round(y/G),c=Math.round(z/G),k=(a+64)*16384+(b+64)*128+c+64; let i=M.get(k); if(i==null){ i=K.length; M.set(k,i); K.push({x:a*G,y:b*G,z:c*G,f:0,n:[]}); } K[i].f+=f; return i; };
  const bund=(i,j)=>{ if(i===j) return; const k=i<j?i*1e5+j:j*1e5+i; if(paar.has(k)) return; paar.add(k); const d=Math.hypot(K[i].x-K[j].x,K[i].y-K[j].y,K[i].z-K[j].z); K[i].n.push([j,d]); K[j].n.push([i,d]); };
  tris.forEach(t=>{ const [a,b,c]=t.p, f=flaeche(t.p), l=Math.max(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]),Math.hypot(b[0]-c[0],b[1]-c[1],b[2]-c[2])), n=Math.min(30,Math.max(1,Math.ceil(l/G*1.4))), m=(n+1)*(n+2)/2; let alt=[]; for(let i=0;i<=n;i++){ const jetzt=[]; for(let j=0;j<=n-i;j++){ const u=i/n,v=j/n,w=1-u-v, q=zu(a[0]*w+b[0]*u+c[0]*v,a[1]*w+b[1]*u+c[1]*v,a[2]*w+b[2]*u+c[2]*v,f/m); jetzt.push(q); if(j) bund(q,jetzt[j-1]); if(i){ bund(q,alt[j]); bund(q,alt[j+1]); } } alt=jetzt; } });
  /* lose Stücke (Augen, Haarbüschel) an das Nächstgelegene hängen */
  const C=new Uint8Array(K.length), L=[]; K.forEach((_,s)=>{ if(C[s]) return; const st=[s], g=[]; C[s]=1; while(st.length){ const q=st.pop(); g.push(q); K[q].n.forEach(([j])=>{ if(!C[j]){ C[j]=1; st.push(j); } }); } L.push(g); });
  L.sort((a,b)=>b.length-a.length); const haupt=L[0].slice(); L.slice(1).forEach(g=>{ let b=[1e9]; g.forEach(i=>haupt.forEach(j=>{ const d=Math.hypot(K[i].x-K[j].x,K[i].y-K[j].y,K[i].z-K[j].z); if(d<b[0]) b=[d,i,j]; })); bund(b[1],b[2]); haupt.push(...g); });
  return {K,wo:p=>M.get((Math.round(p[0]/G)+64)*16384+(Math.round(p[1]/G)+64)*128+Math.round(p[2]/G)+64)}; }
function weiten(K,s){ const D=new Float64Array(K.length).fill(1e9), H=[[0,s]]; D[s]=0;   // Dijkstra mit Halde
  while(H.length){ const [d,i]=H[0], e=H.pop(); if(H.length){ let p=0; for(;;){ let q=2*p+1; if(q>=H.length) break; if(q+1<H.length&&H[q+1][0]<H[q][0]) q++; if(H[q][0]>=e[0]) break; H[p]=H[q]; p=q; } H[p]=e; } if(d>D[i]) continue;
    K[i].n.forEach(([j,w])=>{ const x=d+w; if(x<D[j]-1e-6){ D[j]=x; let p=H.length; H.push(0); while(p&&H[(p-1)>>1][0]>x){ H[p]=H[(p-1)>>1]; p=(p-1)>>1; } H[p]=[x,j]; } }); } return D; }
/* Mehrere Aufteilungen auf einem groben Netz ausprobieren und die beste nehmen: kurze Schnitte (Hals, Beinansatz) und ähnlich große Teile */
function mitten(K,n){ const R=makeRng(7), ges=K.reduce((a,q)=>a+q.f,0)/n, zuT=F=>{ const T=new Uint8Array(K.length); for(let i=0;i<K.length;i++) for(let k=1;k<F.length;k++) if(F[k][i]<F[T[i]][i]) T[i]=k; return T; }; let best=null;
  for(let v=0;v<6;v++){ let O=[],F=[]; const start=weiten(K,R.int(0,K.length-1)); while(O.length<n){ let b=0,bd=-1; for(let i=0;i<K.length;i++){ let d=F.length?1e9:start[i]; F.forEach(f=>{ if(f[i]<d) d=f[i]; }); if(v>2) d*=.6+.4*R(); if(d>bd){ bd=d; b=i; } } O.push(b); F.push(weiten(K,b)); }
    for(let r=0;r<6;r++){ const T=zuT(F), f=Array(n).fill(0), m=f.map(()=>[0,0,0]); let schnitt=0; K.forEach((q,i)=>{ const t=T[i]; f[t]+=q.f; m[t][0]+=q.x*q.f; m[t][1]+=q.y*q.f; m[t][2]+=q.z*q.f; q.n.forEach(([j])=>{ if(T[j]!==t) schnitt++; }); });
      const w=schnitt/K.length/Math.sqrt(n)+f.reduce((a,x)=>a+(x<ges*.4?2:0)+.22*(x/ges-1)**2,0)/n*2; if(!best||w<best.w) best={w,O:O.slice()};
      if(r<5){ const nah=Array(n).fill(1e9), N=O.slice(); K.forEach((q,i)=>{ const t=T[i], d=Math.hypot(q.x-m[t][0]/f[t],q.y-m[t][1]/f[t],q.z-m[t][2]/f[t]); if(d<nah[t]){ nah[t]=d; N[t]=i; } }); O=N; F=O.map(o=>weiten(K,o)); } } }
  return best.O.map(i=>K[i]); }
function zerteile(tris,n){ const Q=gitter(tris,.04), K=Q.K; let F=mitten(gitter(tris,.065).K,n).map(m=>{ let b=0,bd=1e9; K.forEach((q,i)=>{ const d=Math.hypot(q.x-m.x,q.y-m.y,q.z-m.z); if(d<bd){ bd=d; b=i; } }); return weiten(K,b); });
  F=F.map(f=>{ for(let r=0;r<8;r++){ const g=f.slice(); K.forEach((q,i)=>{ let s=f[i]*2,w=2; q.n.forEach(([j])=>{ s+=f[j]; w++; }); g[i]=s/w; }); f=g; } return f; });   // glätten, damit die Schnittkanten rund werden
  const N=F.length, S0=SPIELE.STR, neu=new Map(), mit=p=>{ let o=neu.get(p); if(o) return o; o=new Float32Array(S0+N); o.set(p); let sw=0; const i0=Q.wo(p), L=new Set([i0]); K[i0].n.forEach(([j])=>{ L.add(j); K[j].n.forEach(([h])=>L.add(h)); }); L.forEach(i=>{ const q=K[i], d=((q.x-p[0])**2+(q.y-p[1])**2+(q.z-p[2])**2)/.0064, w=Math.max(0,1-d)**2; if(!w) return; sw+=w; for(let k=0;k<N;k++) o[S0+k]+=F[k][i]*w; }); for(let k=0;k<N;k++) o[S0+k]/=sw||1; neu.set(p,o); return o; };
  const teile=Array.from({length:N},()=>[]), best=p=>{ let b=0; for(let k=1;k<N;k++) if(p[S0+k]<p[S0+b]) b=k; return b; };
  tris.forEach(t=>{ const P=t.p.map(mit), B=P.map(best); if(B[0]===B[1]&&B[1]===B[2]){ teile[B[0]].push({m:t.m,p:P}); return; } const gr=Math.max(...P.map((p,i)=>p[S0+B[i]])), L=[]; for(let k=0;k<N;k++) if(Math.min(P[0][S0+k],P[1][S0+k],P[2][S0+k])<=gr) L.push(k);
    L.forEach(k=>{ let V=P; for(const j of L){ if(j===k||V.length<3) continue; const W=[]; V.forEach((a,i)=>{ const b=V[(i+1)%V.length], x=a[S0+k]-a[S0+j], y=b[S0+k]-b[S0+j]; if(x<0||(x===0&&k<j)) W.push(a); if((x<0&&y>0)||(x>0&&y<0)) W.push(zwischen(a,b,x/(x-y))); }); V=W; } for(let i=1;i+1<V.length;i++) teile[k].push({m:t.m,p:[V[0],V[i],V[i+1]]}); }); });
  const T=K.map((_,i)=>{ let b=0; for(let k=1;k<N;k++) if(F[k][i]<F[b][i]) b=k; return b; }), nach=F.map(()=>new Set()); K.forEach((q,i)=>q.n.forEach(([j])=>{ if(T[i]!==T[j]) nach[T[i]].add(T[j]); }));
  return teile.map((L,i)=>{ const lo=[9,9,9],hi=[-9,-9,-9],nr=[0,0,0]; let f=0; L.forEach(t=>{ const a=flaeche(t.p); f+=a; t.p.forEach(p=>{ for(let k=0;k<3;k++){ if(p[k]<lo[k]) lo[k]=p[k]; if(p[k]>hi[k]) hi[k]=p[k]; nr[k]+=p[3+k]*a/3; } }); }); return {tris:L,f,lo,hi,nr:nr.map(x=>x/(f||1)),nach:[...nach[i]]}; }).filter(q=>q.tris.length); }

/* ---------- Spiel ---------- */
function spiel(F,lv,id){ const {c}=F, t=info(id), W=el("div","pz3w"), box=el("div","spbox pz3f",'<div class="lade">Das Tier kommt …</div>'), ab=el("div","pz3t"), tools=el("div","sptools"); W.append(box,ab,tools); c.appendChild(W); const k=el("p","hint"); k.style.margin="0 0 8px"; k.innerHTML="Zieh die Teile an die richtige Stelle. Wisch über das Tier, dann drehen sich alle Teile mit."; c.prepend(k);
  SPIELE.dreiecke(id).then(S=>{ if(!box.isConnected) return; box.innerHTML=""; baue(S); },e=>{ console.warn(e); if(box.isConnected) SPIELE.zurueckgeben("puzzle3d"); });
  function baue(S){ const T=window.THREE, N=TEILE[lv-1], stk=[]; let wahlT=null, fertig=0, fehler=0, reihe=0, zieh=null, aus=false, tisch=[], blink=0;
    const B=SPIELE.buehne(box,{name:t.n+" als 3D-Puzzle",vor:()=>kacheln(),mass:()=>{ if(stk.length&&!aus) nachlegen(); },tippen:(x,y)=>{ if(!wahlT||aus) return; const h=B.treffer(x,y,stk.filter(s=>!s.da).flatMap(s=>s.gips)); if(!h) return; if(h.object.userData.s===wahlT) passt(wahlT); else daneben(wahlT); }});
    const teller=new T.Mesh(new T.CylinderGeometry(.8,.86,.07,48),new T.MeshLambertMaterial({color:"#e2a868"})); teller.position.y=S.unten-.036; B.sc.add(teller); B.R=.95; B.mitte.y=-.07;
    const innen=new T.MeshLambertMaterial({color:INNEN,side:1});
    zerteile(S.tris,N).forEach((m,i)=>{ const c0=m.lo.map((a,k)=>(a+m.hi[k])/2), s={i,c:new T.Vector3(...c0),nr:new T.Vector3(...m.nr),nach:m.nach,da:false,f:0,rw:0,rh:(m.hi[1]-m.lo[1])/2}; m.tris.forEach(q=>q.p.forEach(p=>{ s.rw=Math.max(s.rw,Math.hypot(p[0]-c0[0],p[2]-c0[2])); }));
      const vor=new Set(stk.filter(q=>m.nach.includes(q.i)||q.nach.includes(i)).map(q=>q.ton)); s.ton=lv===1?i%TON.length:TON.findIndex((_,j)=>!vor.has(j)); if(s.ton<0) s.ton=i%TON.length; s.farbe=lv===3?GRAU[s.ton%GRAU.length]:TON[s.ton];
      s.gm=new T.MeshLambertMaterial({color:s.farbe,side:T.DoubleSide}); s.gips=SPIELE.netze(S,m.tris,c0,()=>s.gm); s.gips.forEach(q=>{ q.position.copy(s.c); q.userData.s=s; B.sc.add(q); });
      /* Jedes lose Teil liegt auf einer eigenen Ebene an seinem richtigen Platz. Die Kachel ist ein Ausschnitt aus genau diesem Bild. */
      s.g=new T.Group(); s.mat=[]; s.haut=SPIELE.netze(S,m.tris,c0,j=>{ s.mat.push(j); return SPIELE.haut(S,j,0); }); s.innen=s.haut.map(q=>new T.Mesh(q.geometry,innen)); s.g.add(...s.haut,...s.innen); s.g.children.forEach(q=>q.layers.set(i+1)); s.g.position.copy(s.c); B.sc.add(s.g); stk.push(s); });
    const vorrat=SPIELE.mischen(stk), PLATZ=()=>innerWidth<640?3:4;
    /* Blickrichtung: liegt die Stelle gerade auf der abgewandten Seite? */
    const seite=s=>{ const p=B.cam.position, x=p.x-s.c.x, y=p.y-s.c.y, z=p.z-s.c.z; return (s.nr.x*x+s.nr.y*y+s.nr.z*z)/(Math.hypot(x,y,z)||1); }, hinten=s=>seite(s)<-.22;
    /* halbe Breite und Höhe des Teils auf dem Bildschirm, groß genug für jede Drehung (sonst würde die Kachel beim Drehen pumpen) */
    const punkte=s=>{ const p=B.cam.position, q=1.05*B.H/2/Math.tan(B.cam.fov*Math.PI/360)/(Math.hypot(p.x-s.c.x,p.y-s.c.y,p.z-s.c.z)-s.rw*.5), a=Math.abs(Math.sin(B.pitch)); return [s.rw*q,(s.rh*Math.cos(B.pitch)+s.rw*a)*q]; };
    /* Kacheln: bei jedem Bild neu, in derselben Drehung wie das große Tier */
    function kacheln(){ if(aus||!tisch.length||!tisch[0].k) return; const M=tisch.map(s=>B.auf(s.c)); let x=0,y=0,zh=0; const ort=[], q=Math.min(1,B.W/tisch[0].k.w,B.H/tisch[0].k.h);
      tisch.forEach((s,i)=>{ const w=s.k.w*q, h=s.k.h*q; if(x+w>B.W+.5){ x=0; y+=zh; zh=0; } if(y+h>B.H+.5) return; const [rw,rh]=punkte(s), a=Math.max(rw*2/w,rh*2/h); B.ausschnitt(s.i+1,M[i][0],M[i][1],w*a,h*a,x,y,w,h); ort.push([s,x,y,w,h]); x+=w; zh=Math.max(zh,h); });
      const pr=B.cv.width/B.W; ort.forEach(([s,x,y,w,h])=>{ const g=s.k.cv.getContext("2d"); g.clearRect(0,0,s.k.cv.width,s.k.cv.height); g.drawImage(B.cv,x*pr,B.cv.height-(y+h)*pr,w*pr,h*pr,0,0,s.k.cv.width,s.k.cv.height); s.k.b.classList.toggle("hinten",hinten(s)); }); B.ganzesBild(); }
    function regal(){ ab.innerHTML=""; tisch.forEach(s=>{ const b=el("button",s===wahlT?"on":""), cv=el("canvas"); b.type="button"; b.setAttribute("aria-label","Puzzleteil "+(s.i+1)); b.dataset.s=s.i; if(lv===1) b.style.background=s===wahlT?HELL:s.farbe; b.appendChild(cv); b.onpointerdown=e=>greif(e,s,b); b.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); waehle(s); } }; ab.appendChild(b); s.k={b,cv}; });
      const d=Math.min(2,devicePixelRatio||1); tisch.forEach(s=>{ const w=s.k.b.clientWidth-8, h=s.k.b.clientHeight-8; Object.assign(s.k,{w,h}); s.k.cv.width=Math.round(w*d); s.k.cv.height=Math.round(h*d); }); F.info.textContent=`🧩 ${fertig} / ${stk.length}`; B.neu(); }
    /* Nachschub: zuerst Teile, die man von hier aus gut sieht (Stufe 3: bunt gemischt) */
    function nachlegen(){ while(tisch.length<PLATZ()&&vorrat.length){ if(lv<3) vorrat.sort((a,b)=>seite(a)-seite(b)); tisch.push(vorrat.pop()); } regal(); }
    const schein=(L,farbe)=>{ stk.forEach(q=>q.gm.color.set(L.includes(q)?farbe:q.farbe)); B.neu(); };
    const ruhe=()=>schein(wahlT&&(lv===1||wahlT.f>=6)?[wahlT]:[],HELL);   // Stufe 1 und nach vielen Fehlern leuchtet die Stelle dauernd
    function blinken(L,farbe,n){ const m=++blink; let i=0; const z=()=>{ if(m!==blink||!B.alive||aus) return; if(i>=n*2) return ruhe(); schein(i++%2?[]:L,farbe); setTimeout(z,i%2?520:240); }; z(); }
    function waehle(s){ blink++; wahlT=s; ruhe(); SFX.pop(); tisch.forEach(q=>{ q.k.b.classList.toggle("on",q===s); if(lv===1) q.k.b.style.background=q===s?HELL:q.farbe; }); }
    const zurStelle=(s,ok)=>{ const n=Math.hypot(s.nr.x,s.nr.z)>.2?s.nr:s.c, y=Math.hypot(n.x,n.z)>.08?Math.atan2(n.x,n.z):B.yaw; B.dreheZu(y,clamp(s.nr.y*.7+.25,-.1,1),ok); };
    const sag=x=>{ toast(x,2800); speak(x); };
    /* Daneben gelegt: erst nichts verraten, dann die Gegend zeigen, dann die genaue Stelle, zuletzt leuchtet sie dauernd */
    function daneben(s){ fehler++; reihe++; s.f=Math.max(s.f+1,reihe-1); SFX.bad(); if(lv>1&&(s.f===2||s.f===3)){ if(s.tipp>=1) return; s.tipp=1; if(hinten(s)){ sag("Die Stelle ist auf der anderen Seite. Ich drehe das Tier für dich."); return zurStelle(s); } sag("Kleiner Tipp: Such dort, wo es leuchtet."); return blinken([s,...stk.filter(q=>!q.da&&(s.nach.includes(q.i)||q.nach.includes(s.i))).slice(0,2)],GEGEND,3); }
      if(s.f>=(lv===1?2:4)){ sag("Schau, genau hier passt es hin."); hinten(s)?zurStelle(s,()=>blinken([s],HELL,3)):blinken([s],HELL,3); } }
    /* Ziehen mit dem Finger. Das Teil schwebt etwas über dem Finger, damit man es sieht. Ist es nah genug, leuchtet die Stelle auf. */
    function aufnahme(s){ const [mx,my]=B.auf(s.c), [rw,rh]=punkte(s), w=Math.min(B.W,2*rw), h=Math.min(B.H,2*rh), o=el("canvas"), pr=B.cv.width/B.W; B.ausschnitt(s.i+1,mx,my,w,h,0,0,w,h); o.width=Math.max(1,Math.round(w*pr)); o.height=Math.max(1,Math.round(h*pr)); o.getContext("2d").drawImage(B.cv,0,B.cv.height-h*pr,w*pr,h*pr,0,0,o.width,o.height); B.ganzesBild(); B.malen(); o.style.cssText=`width:${w}px;height:${h}px;display:block`; return {o,w,h}; }
    function greif(e,s,b){ if(aus||zieh) return; e.preventDefault(); const h=el("div","pz3h"), hoch=e.pointerType==="mouse"?0:46; let v=null; zieh={s,x0:e.clientX,y0:e.clientY,weit:false,nah:false}; waehle(s);
      const abstand=()=>{ const r=B.cv.getBoundingClientRect(), [x,y]=B.auf(s.c); return Math.hypot(zieh.x-r.left-x,zieh.y-r.top-y); }, nah=()=>Math.max(NAH[lv-1],B.H*.12);
      const mv=q=>{ if(q.pointerId!==e.pointerId) return; if(!zieh.weit){ if(Math.hypot(q.clientX-zieh.x0,q.clientY-zieh.y0)<8) return; zieh.weit=true; v=aufnahme(s); h.appendChild(v.o); document.body.appendChild(h); b.classList.add("weg"); } zieh.x=q.clientX; zieh.y=q.clientY-hoch; h.style.transform=`translate(${zieh.x-v.w/2}px,${zieh.y-v.h/2}px)`; const n=abstand()<=nah(); if(n!==zieh.nah){ zieh.nah=n; blink++; n?schein([s],HELL):ruhe(); } };
      const up=q=>{ if(q.pointerId!==e.pointerId) return; removeEventListener("pointermove",mv); removeEventListener("pointerup",up); removeEventListener("pointercancel",up); h.remove(); if(!box.isConnected){ zieh=null; return; } b.classList.remove("weg"); const r=B.cv.getBoundingClientRect(), z=zieh, gut=z.weit&&z.nah, x=z.x-r.left, y=z.y-r.top; zieh=null; if(!z.weit||q.type==="pointercancel") return ruhe(); if(gut) return passt(s); ruhe(); if(x<0||y<0||x>B.W||y>B.H) return;
        const tr=B.treffer(x,y,stk.filter(p=>!p.da).flatMap(p=>p.gips)); if(tr&&tr.object.userData.s===s) passt(s); else daneben(s); };
      addEventListener("pointermove",mv); addEventListener("pointerup",up); addEventListener("pointercancel",up); }
    function passt(s){ if(s.da||aus) return; blink++; s.da=true; fertig++; reihe=0; wahlT=null; schein([]); tisch=tisch.filter(q=>q!==s); s.gips.forEach(q=>{ q.visible=false; }); s.innen.forEach(q=>{ q.visible=false; }); s.haut.forEach((q,j)=>{ q.layers.set(0); q.material.side=S.mats[s.mat[j]].side; q.material.needsUpdate=true; }); SFX.ok(); if(fertig===stk.length){ regal(); return ganz(); } nachlegen(); B.lauf(.28,k=>s.g.scale.setScalar(1+.2*Math.sin(k*Math.PI)*(1-k*.3)),()=>{ s.g.scale.setScalar(1); B.neu(); }); }
    function ganz(){ aus=true; tools.innerHTML=""; k.innerHTML=`<b>${esc(t.n)}</b> ist fertig!`; stk.forEach(s=>s.g.scale.setScalar(1)); SFX.win(); const y=B.yaw, p=B.pitch, zu=2*Math.PI+((.65-y)%(2*Math.PI)+2*Math.PI)%(2*Math.PI), alle=stk.map(s=>[s.g,s.c.y]);
      B.lauf(2.4,q=>{ B.yaw=y+(1-(1-q)**2)*zu; B.pitch=p+(.22-p)*q; const h=Math.abs(Math.sin(q*Math.PI*3))*.1*(1-q); alle.forEach(([g,a])=>{ g.position.y=a+h; }); },()=>{ if(!box.isConnected) return; B.malen(); const bild=B.cv.toDataURL("image/png"); const P=prof(), Z=SPIELE.stand(P,"puzzle3d"); Z.t=Z.t||{}; Z.t[id]=Math.max(Z.t[id]||0,lv); const z=ZINFO[t.e], fakt=z&&RNDG.pick(z.facts)||t.f;
        SPIELE.ende("puzzle3d",{titel:"Puzzle geschafft! 🎉",bild,sterne:fehler<=2?3:fehler<=8?2:1,text:`<b>${esc(t.n)}</b><br>${esc(fakt)}`,coins:COINS[lv-1],sag:`Geschafft! ${t.n}. ${fakt}`}); }); }
    SPIELE.knopf(tools,"💡 Hilfe","Zeig mir die richtige Stelle",()=>{ if(aus) return; const s=wahlT||tisch[0]; if(!s) return; waehle(s); hinten(s)?zurStelle(s,()=>blinken([s],HELL,3)):blinken([s],HELL,3); });
    B.malen(); nachlegen(); speak("Zieh die Teile an die richtige Stelle.");
    window.PUZZLE3D={B,stk,passt,daneben,hinten,tisch:()=>tisch}; }   // für Tests
}
SPIELE.neu({id:"puzzle3d",n:"3D-Tierpuzzle",e:"🦖",c:"#2F7FC4",dreiD:true,regel:"Bau ein Tier aus 3D-Teilen zusammen! Du kannst es von allen Seiten anschauen und drehen.",wahl,spiel,rekord:s=>{ const n=Object.keys(s.t||{}).length; return n+(n===1?" Tier gepuzzelt":" Tiere gepuzzelt"); }});
})();
