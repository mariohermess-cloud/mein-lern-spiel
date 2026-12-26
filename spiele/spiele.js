/* ================================================================
   TRENDSPIELE: gemeinsames Gerüst für 3D-Tierpuzzle, Kisten-Rettung, Tiere sortieren, Blumenwiese und Tier-Kullern
   Wird nach dem Hauptprogramm in index.html geladen. Jedes Spiel steht in einer eigenen Datei und meldet sich mit SPIELE.neu({...}) an.
   Aufgegriffen sind nur allgemeine Spielideen (sortieren, Blöcke legen, verschmelzen, Pfeile, 3D-Puzzle).
   Namen, Figuren, Bilder und Regeln im Einzelnen sind für den Lern-Zoo gemacht.
   Spielstand: P.sp[id]={n:Runden, b:Bestwert, l:[Klasse, Stufe]}
   ================================================================ */
const SPIELE=(function(){
const LEVELS=[["🌱","leicht"],["🌿","mittel"],["🌳","knifflig"]];
const css=document.createElement("style"); css.textContent=`
#scr-mini .card.spcard{padding:12px;} body.ingame:has(.spcard) .toast{bottom:auto;top:calc(76px + env(safe-area-inset-top));}
.spstart{text-align:center;} .spstart .big{font-size:4.2rem;line-height:1.1;} .spstart p{margin:6px 0 12px;} .splv{display:flex;gap:8px;}
.splv button{flex:1;min-width:0;border:none;border-radius:16px;background:#eef3fc;padding:10px 4px;font-weight:600;font-size:1rem;color:var(--ink);min-height:46px;font-family:var(--disp);} .splv button.on{background:var(--grass2);color:#fff;}
.sptools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px;} .sptools button{border:none;border-radius:14px;background:#eef3fc;min-width:46px;min-height:46px;padding:0 14px;font-size:1.05rem;font-weight:600;color:var(--ink);box-shadow:0 3px 0 #d5ddef;font-family:var(--disp);} .sptools button:disabled{opacity:.4;}
.spbox{position:relative;border-radius:20px;overflow:hidden;background:linear-gradient(#cfe9ff,#eef8ff 62%,#d9efc6);box-shadow:0 0 0 3px var(--edge);touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;}
.spbox canvas{display:block;width:100%;height:100%;touch-action:none;background:none;} .spbox .lade{position:absolute;inset:0;display:grid;place-items:center;font-weight:600;color:var(--ink);}
.spsterne{font-size:2.2rem;letter-spacing:4px;} .spsterne i{font-style:normal;opacity:.22;filter:grayscale(1);} .spbild{display:block;margin:0 auto;max-width:min(100%,340px);max-height:38vh;object-fit:contain;}
@media(min-width:640px) and (orientation:landscape){ body.ingame:has(.spcard) #app{max-width:1040px;} }`;
document.head.appendChild(css);
const DEF={};
const stand=(P,id)=>{ P.sp=P.sp||{}; return P.sp[id]||(P.sp[id]={n:0,b:0}); };
const autoLv=P=>Math.min(3,Math.max(1,Math.ceil((P.grade==null?3:P.grade)/2)));
const lv=(P,id)=>{ const l=P.sp&&P.sp[id]&&P.sp[id].l; return l&&l[0]===P.grade?l[1]:autoLv(P); };   // richtet sich nach der Klasse, das Kind darf umstellen
const ruhig=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function rahmen(id,zurueck){ const D=DEF[id], F=miniFrame(`${D.e} ${D.n}`); F.c.classList.add("spcard"); if(zurueck){ const q=$("scr-mini").querySelector(".quit"); q.onclick=()=>{ stopSpeech(); zurueck(); }; } return F; }
/* Startseite: Erklärung zum Anhören, Stufe wählen, los */
function start(id){ const D=DEF[id], P=prof(), F=rahmen(id), {c,info}=F, L=lv(P,id); info.textContent="🎟️ "+(P.tickets||0);
  const h=el("div","spstart",`<div class="big">${D.e}</div><p class="midtxt">${D.regel}</p>`), v=el("button","softbtn","🔊 Vorlesen"); v.onclick=()=>speak(D.regel,"de-DE",true); h.appendChild(v); c.appendChild(h);
  const r=el("div","splv"); r.style.marginTop="14px"; LEVELS.forEach(([e,n],i)=>{ const b=el("button",i+1===L?"on":"",`${e} ${n}`); b.setAttribute("aria-pressed",i+1===L); b.onclick=()=>{ const Q=prof(); stand(Q,id).l=[Q.grade,i+1]; save(); SFX.pop(); start.still=1; start(id); }; r.appendChild(b); }); c.appendChild(r);
  if(D.wahl) D.wahl(c,L); else { const b=el("button","bigbtn go","▶ Spielen<small>kostet 1 🎟️</small>"); b.onclick=()=>los(id); c.appendChild(b); }
  if(!start.still&&ST.settings.autoread==="an") speak(D.regel); start.still=0; }
/* Runde beginnen: Tageszeit prüfen, Ticket nehmen, Spiel starten */
function los(id,was){ const P=prof(), D=DEF[id]; if(typeof zeitUm==="function"&&zeitUm(P)) return feierabend(P);
  if(!(P.tickets>0)){ toast("Dafür brauchst du ein 🎟️. Schaffe zuerst eine Tagesrunde!",2600); return; }
  if(D.dreiD&&!(webglOk()&&load3D())){ toast("Dieses Gerät kann das 3D-Spiel leider nicht zeigen.",3000); return; }
  P.tickets--; save(); refreshBadge(); stopSpeech(); const F=rahmen(id,()=>start(id)); D.spiel(F,lv(P,id),was); }
function zurueckgeben(id){ const P=prof(); P.tickets=(P.tickets||0)+1; save(); refreshBadge(); toast("Das Tier konnte nicht geholt werden. Du bekommst dein 🎟️ zurück.",3200); start.still=1; start(id); }
/* Ende einer Runde. o={titel, text, bild, sterne 1–3, wert, coins, sag, was} */
function ende(id,o){ const P=prof(), S=stand(P,id); S.n++; const neu=o.wert!=null&&o.wert>(S.b||0); if(neu) S.b=o.wert; earn(P,o.coins); ensureRewards(P).st.mini++; petNote(P,"spiel",1,10); save(); setTimeout(()=>checkBadges(prof()),900); SFX.win(); confetti(20);
  const {c,info}=rahmen(id); info.textContent="🪙 "+P.coins; c.classList.add("summary"); c.innerHTML=`<h2>${neu&&S.n>1?"Neuer Rekord! 🏆":o.titel}</h2>${o.bild?`<img class="spbild" src="${o.bild}" alt="">`:""}${o.sterne?`<div class="spsterne" role="img" aria-label="${o.sterne} von 3 Sternen">${[1,2,3].map(i=>i<=o.sterne?"⭐":"<i>⭐</i>").join("")}</div>`:""}<p class="midtxt">${o.text}</p><p>🪙 +${o.coins} Münzen</p>`;
  if(o.sag) speak(o.sag);
  const a=el("button","bigbtn green",DEF[id].wahl?"▶ Nächstes aussuchen":`▶ Nochmal spielen<small>kostet 1 🎟️, du hast ${P.tickets||0}</small>`); a.onclick=()=>{ if(DEF[id].wahl){ start.still=1; start(id); } else los(id,o.was); }; if(!DEF[id].wahl&&!(P.tickets>0)) a.disabled=true; c.appendChild(a);
  const b=el("button","bigbtn ghost","Zurück zu den Spielen"); b.style.color="var(--muted)"; b.onclick=()=>{ stopSpeech(); document.body.classList.remove("ingame"); renderGames(); showScreen("games"); }; c.appendChild(b); }
function neu(D){ DEF[D.id]=D; GAMES.push({id:D.id,n:D.n,e:D.e,c:D.c,own:true,rec:P=>{ const s=P.sp&&P.sp[D.id]; return s&&s.n?D.rekord(s):""; }}); MINI[D.id]=()=>start(D.id); }
function knopf(host,t,name,fn){ const b=el("button","",t); b.type="button"; b.setAttribute("aria-label",name); b.onclick=fn; host.appendChild(b); return b; }

/* ---------- 3D-Bühne: zeichnet nur, wenn sich etwas ändert (schont den Akku) ---------- */
function buehne(host,o){ const T=window.THREE, low=zooLow(), cv=el("canvas"); host.appendChild(cv); cv.setAttribute("role","img"); cv.setAttribute("aria-label",o.name||"3D-Bild");
  const ren=new T.WebGLRenderer({canvas:cv,antialias:!low,alpha:true,powerPreference:low?"low-power":"default"}); ren.setPixelRatio(Math.min(devicePixelRatio||1,low?1.25:2)); ren.outputColorSpace=T.SRGBColorSpace;
  const sc=new T.Scene(), cam=new T.PerspectiveCamera(32,1,.1,100), li=new T.DirectionalLight("#fff6e6",2.4); sc.add(new T.HemisphereLight("#ffffff","#b9c4a8",2.3)); li.position.set(-1.5,2.5,2); cam.add(li); sc.add(cam); sc.traverse(q=>q.layers.enableAll()); cam.layers.set(0);
  const B={T,ren,sc,cam,cv,yaw:.65,pitch:.32,R:1,mitte:new T.Vector3(),W:1,H:1,alive:true}; let raf=0, tw=[], last=0;
  const lage=()=>{ const h=cam.fov*Math.PI/360, w=Math.atan(Math.tan(h)*cam.aspect), d=B.R/Math.sin(Math.min(h,w))*1.02, c=Math.cos(B.pitch); cam.position.set(B.mitte.x+Math.sin(B.yaw)*c*d,B.mitte.y+Math.sin(B.pitch)*d,B.mitte.z+Math.cos(B.yaw)*c*d); cam.lookAt(B.mitte); cam.updateMatrixWorld(); };
  B.malen=()=>{ lage(); o.vor&&o.vor(B); ren.render(sc,cam); };   // o.vor: zeichnet vorher Nebenbilder aus derselben Blickrichtung
  const takt=t=>{ raf=0; if(!B.alive) return; if(!cv.isConnected) return B.ende(); const dt=Math.min(.05,(t-last)/1000||.016); last=t; const jetzt=tw; tw=[]; const rest=jetzt.filter(a=>{ a.t+=dt; const k=Math.min(1,a.t/a.d); a.fn(k); if(k>=1){ a.ok&&a.ok(); return false; } return true; }); tw=rest.concat(tw); if(!B.alive) return; B.malen(); if(tw.length) B.neu(); };
  B.neu=()=>{ if(!raf&&B.alive){ raf=requestAnimationFrame(takt); } };
  B.lauf=(d,fn,ok)=>{ if(!tw.length) last=performance.now(); tw.push({t:0,d:ruhig()?Math.min(d,.12):d,fn,ok}); B.neu(); };
  B.dreheZu=(yaw,pitch,ok)=>{ const a=B.yaw,b=B.pitch, d=((yaw-a)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI; B.lauf(.45,k=>{ const e=1-(1-k)**3; B.yaw=a+d*e; B.pitch=b+(pitch-b)*e; },ok); };
  B.auf=v=>{ lage(); const p=v.clone().project(cam); return [(p.x+1)/2*B.W,(1-p.y)/2*B.H]; };   // Punkt im Raum → Stelle im Bild
  /* Ausschnitt des Bildes (Mitte mx,my, Breite w, Höhe h in Punkten) nur mit einer Ebene zeichnen, vergrößert auf bw × bh, abgelegt an der Stelle x,y (von unten links) */
  B.ausschnitt=(ebene,mx,my,w,h,x,y,bw,bh)=>{ cam.layers.set(ebene); cam.setViewOffset(B.W,B.H,mx-w/2,my-h/2,w,h); ren.setViewport(x,y,bw,bh); ren.setScissor(x,y,bw,bh); ren.setScissorTest(true); ren.render(sc,cam); };
  B.ganzesBild=()=>{ cam.layers.set(0); cam.clearViewOffset(); ren.setScissorTest(false); ren.setViewport(0,0,B.W,B.H); };
  const ray=new T.Raycaster(); B.treffer=(x,y,L)=>{ lage(); ray.setFromCamera(new T.Vector2(x/B.W*2-1,1-y/B.H*2),cam); return ray.intersectObjects(L,false)[0]||null; };
  const mass=()=>{ const w=host.clientWidth, h=host.clientHeight; if(!w||!h||!B.alive) return; B.W=w; B.H=h; ren.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); B.malen(); o.mass&&o.mass(); }; const ro=new ResizeObserver(mass); ro.observe(host);
  /* ein Finger: ziehen dreht, antippen wählt */
  let g=null; cv.addEventListener("pointerdown",e=>{ if(g) return; e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){} g={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,z:false}; });
  cv.addEventListener("pointermove",e=>{ if(!g||e.pointerId!==g.id) return; if(!g.z&&Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<9) return; g.z=true; B.yaw-=(e.clientX-g.x)*.011; B.pitch=clamp(B.pitch+(e.clientY-g.y)*.009,o.unten==null?-.15:o.unten,1.35); g.x=e.clientX; g.y=e.clientY; B.neu(); });
  const los2=e=>{ if(!g||e.pointerId!==g.id) return; const q=g; g=null; if(q.z){ o.gedreht&&o.gedreht(); return; } if(e.type==="pointerup"&&o.tippen){ const r=cv.getBoundingClientRect(); o.tippen(e.clientX-r.left,e.clientY-r.top); } }; cv.addEventListener("pointerup",los2); cv.addEventListener("pointercancel",los2);
  const wache=setInterval(()=>{ if(!cv.isConnected) B.ende(); },1500);
  B.ende=()=>{ if(!B.alive) return; B.alive=false; clearInterval(wache); ro.disconnect(); cancelAnimationFrame(raf); sc.traverse(m=>{ if(m.geometry) m.geometry.dispose(); }); try{ ren.dispose(); ren.forceContextLoss&&ren.forceContextLoss(); }catch(e){} };
  mass(); return B; }

/* ---------- Tier als lose Dreiecke holen: für das Zerschneiden und zum Anzeigen ohne Skelett ---------- */
const STR=11;   // je Ecke: Ort 3, Normale 3, Textur 2, Farbe 3
function dreiecke(datei){ return modelLoad(datei).then(g=>{ const T=window.THREE, v=new T.Vector3(), mats=[], tris=[]; let farbig=false; g.scene.updateMatrixWorld(true);
  g.scene.traverse(m=>{ if(!m.isMesh) return; const G=m.geometry, A=G.attributes, n=A.position.count, ix=G.index, V=new Array(n), N=new Map(), ks=new Array(n);
    for(let i=0;i<n;i++){ m.getVertexPosition(i,v); v.applyMatrix4(m.matrixWorld); const a=new Float32Array(STR); a[0]=v.x; a[1]=v.y; a[2]=v.z; if(A.uv){ a[6]=A.uv.getX(i); a[7]=A.uv.getY(i); } if(A.color){ farbig=true; a[8]=A.color.getX(i); a[9]=A.color.getY(i); a[10]=A.color.getZ(i); } else a[8]=a[9]=a[10]=1; V[i]=a; ks[i]=Math.round(v.x*2e3)+"_"+Math.round(v.y*2e3)+"_"+Math.round(v.z*2e3); }
    const cnt=ix?ix.count:n, at=i=>ix?ix.getX(i):i, list=[].concat(m.material), gr=G.groups.length&&list.length>1?G.groups:[{start:0,count:cnt,materialIndex:0}];
    gr.forEach(q=>{ const o=list[q.materialIndex||0]; let mi=mats.indexOf(o); if(mi<0){ mi=mats.length; mats.push(o); }
      for(let i=q.start;i<Math.min(cnt,q.start+q.count);i+=3){ const I=[at(i),at(i+1),at(i+2)], [a,b,c]=I.map(k=>V[k]); const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2], nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx; if(!(nx||ny||nz)) continue;
        I.forEach(k=>{ const s=N.get(ks[k])||[0,0,0]; s[0]+=nx; s[1]+=ny; s[2]+=nz; N.set(ks[k],s); }); tris.push({m:mi,p:[a,b,c]}); } });
    for(let i=0;i<n;i++){ const s=N.get(ks[i]); if(!s) continue; const l=Math.hypot(...s)||1; V[i][3]=s[0]/l; V[i][4]=s[1]/l; V[i][5]=s[2]/l; } });
  if(!tris.length) throw new Error("leer");
  /* in eine Kugel mit Radius 1 um den Ursprung bringen */
  const lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9], alle=new Set(); tris.forEach(t=>t.p.forEach(p=>{ alle.add(p); for(let k=0;k<3;k++){ if(p[k]<lo[k]) lo[k]=p[k]; if(p[k]>hi[k]) hi[k]=p[k]; } })); const mi=lo.map((a,k)=>(a+hi[k])/2); let r=0; alle.forEach(p=>{ r=Math.max(r,Math.hypot(p[0]-mi[0],p[1]-mi[1],p[2]-mi[2])); }); alle.forEach(p=>{ for(let k=0;k<3;k++) p[k]=(p[k]-mi[k])/r; });
  return {tris,mats,farbig,unten:(lo[1]-mi[1])/r}; }); }
/* Dreiecke → Netze (eins je Material), Ursprung bei c */
function netze(S,tris,c,macheMat){ const T=window.THREE, Geo=Object.getPrototypeOf(T.BoxGeometry), At=new T.BoxGeometry(1,1,1).attributes.position.constructor, je={}; tris.forEach(t=>(je[t.m]=je[t.m]||[]).push(t));
  return Object.keys(je).map(m=>{ const L=je[m], n=L.length*3, P=new Float32Array(n*3), N=new Float32Array(n*3), U=new Float32Array(n*2), F=S.farbig?new Float32Array(n*3):null; let i=0; L.forEach(t=>t.p.forEach(p=>{ for(let k=0;k<3;k++){ P[i*3+k]=p[k]-c[k]; N[i*3+k]=p[3+k]; if(F) F[i*3+k]=p[8+k]; } U[i*2]=p[6]; U[i*2+1]=p[7]; i++; }));
    const g=new Geo(); g.setAttribute("position",new At(P,3)); g.setAttribute("normal",new At(N,3)); g.setAttribute("uv",new At(U,2)); if(F) g.setAttribute("color",new At(F,3)); return new T.Mesh(g,macheMat(+m)); }); }
/* Material wie am Zootier, aber ohne Bewegung im Shader */
function haut(S,m,seite){ const T=window.THREE, o=S.mats[m]; return new T.MeshLambertMaterial({color:o.color,map:o.map||null,vertexColors:S.farbig,side:seite==null?o.side:seite,alphaTest:o.alphaTest||0,transparent:!!o.transparent,opacity:o.opacity==null?1:o.opacity}); }
const mischen=L=>RNDG.shuf(L.slice());
return {neu,start,los,ende,zurueckgeben,knopf,buehne,dreiecke,netze,haut,stand,lv,ruhig,mischen,STR,DEF}; })();
