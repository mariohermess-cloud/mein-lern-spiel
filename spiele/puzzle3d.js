/* 3D-Tierpuzzle: Ein echtes 3D-Tier wird in Teile geschnitten. Das Kind zieht die Teile an das weiße Gipsmodell und dreht das Tier dabei von allen Seiten.
   Stufe 1: 5 Teile, die richtige Stelle leuchtet. Stufe 2: 9 Teile. Stufe 3: 14 Teile, die auch noch gedreht werden müssen.
   Offen sind immer die 6 Start-Tiere und dazu jedes Tier, das schon im Album ist. */
(function(){
const START=["cat","horse","elephant","penguin","lion","trex"];
const MEHR=["dog","rabbit","cow","pig","sheep","goat","duck","fox","hedgehog","owl","deer","bear","turtle","crocodile","panda","monkey","tiger","zebra","giraffe","rhino","hippo","camel","kangaroo","koala","gorilla","polarbear","wolf","flamingo","parrot","crab","sauropod","dragon"];
const TEILE=[5,9,14], COINS=[5,8,11], NAH=[62,48,38], FARB=["#ff8a5c","#ffc93c","#6fcf6a","#4fb3f6","#b48bf2","#ff86b8"];
const css=document.createElement("style"); css.textContent=`
.pz3g{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;margin-top:14px;} .pz3g button{position:relative;border:none;border-radius:18px;background:#fff;padding:6px 4px 8px;box-shadow:0 0 0 2.5px var(--edge),0 4px 0 2px #d5ddef;font-weight:600;font-size:.95rem;color:var(--ink);font-family:var(--disp);} .pz3g .bi{height:78px;display:grid;place-items:center;font-size:3.2rem;} .pz3g img{width:78px;height:78px;object-fit:contain;} .pz3g .zu .bi{filter:brightness(0) opacity(.28);} .pz3g em{position:absolute;top:6px;right:8px;font-style:normal;}
.pz3f{height:calc(100vh - 330px);height:calc(100dvh - 330px);min-height:230px;} .pz3t{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px;min-height:92px;}
.pz3t button{border:none;border-radius:16px;background:#fff;box-shadow:0 0 0 2.5px var(--edge),0 4px 0 2px #d5ddef;height:88px;padding:6px;display:grid;place-items:center;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;min-width:0;} .pz3t canvas{max-width:100%;max-height:76px;pointer-events:none;} .pz3t button.on{box-shadow:0 0 0 4px var(--ink);} .pz3t button.weg{opacity:.25;}
.pz3h{position:fixed;left:0;top:0;pointer-events:none;z-index:60;filter:drop-shadow(0 10px 8px rgba(27,36,64,.35));}
@media(min-width:640px) and (orientation:landscape){ .pz3w{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:14px;} .pz3f{height:calc(100vh - 150px);height:calc(100dvh - 150px);} .pz3t{grid-template-columns:1fr 1fr;align-content:start;align-self:start;grid-column:2;grid-row:1;margin-top:0;} .pz3t button{height:104px;} .pz3t canvas{max-height:92px;} .pz3w .sptools{grid-column:2;grid-row:1;align-self:end;} }
@media(min-width:640px) and (max-height:500px){ .pz3t button{height:78px;} }`;
document.head.appendChild(css);
/* Name, Emoji, Wissen zum Modell */
const info=id=>{ const e=ZOOKEY[id]||(Object.keys(M3).find(k=>M3[k][0]===id)), a=ANIMALS.find(x=>x.e===e); return {id,e:e||"🐾",n:a?a.n:id==="trex"?"T-Rex":id,f:id==="trex"?"Der T-Rex hatte Zähne, die so lang waren wie eine Banane.":a&&a.f||"",frei:a}; };
const offen=(P,t)=>START.includes(t.id)||!lockOn()||!!(t.frei&&P.album&&P.album[t.e]);
const bild=id=>typeof TIERNAME!=="undefined"&&TIERNAME[id]?`karten/tiere/${id}.webp`:`spiele/bilder/${id}.webp`;
function wahl(c){ const P=prof(), g=el("div","pz3g"), S=SPIELE.stand(P,"puzzle3d"), fertig=S.t||{}; const L=START.concat(MEHR).map(info); L.sort((a,b)=>offen(P,b)-offen(P,a));
  c.appendChild(el("p","hint","Such dir ein Tier aus. Ein Puzzle kostet ein 🎟️.")).style.marginTop="12px";
  L.forEach(t=>{ const o=offen(P,t), b=el("button",o?"":"zu",`<span class="bi"><img src="${bild(t.id)}" alt="" loading="lazy"></span>${o?esc(t.n):"???"}${!o?"<em>🔒</em>":fertig[t.id]?`<em>✅</em>`:""}`); b.dataset.t=t.id; b.setAttribute("aria-label",o?t.n:"Noch geheim"); b.onclick=()=>{ if(!o){ SFX.bad(); toast("Dieses Tier kommt dazu, sobald du es in deinem Album hast.",2600); return; } SPIELE.los("puzzle3d",t.id); }; g.appendChild(b); }); c.appendChild(g); }

/* ---------- Zerschneiden: immer das größte Stück quer zur längsten Seite in zwei gleich große Hälften teilen ---------- */
const flaeche=p=>{ const [a,b,c]=p, x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2]; return Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)/2; };
const zwischen=(a,b,t)=>{ const o=new Float32Array(a.length); for(let i=0;i<o.length;i++) o[i]=a[i]+(b[i]-a[i])*t; return o; };
function schneide(tris,ax,d){ const A=[],B=[]; tris.forEach(t=>{ const s=t.p.map(p=>p[ax]-d); if(s.every(x=>x<=0)){ A.push(t); return; } if(s.every(x=>x>=0)){ B.push(t); return; }
    const P=[],Q=[]; for(let i=0;i<3;i++){ const j=(i+1)%3,a=t.p[i],b=t.p[j]; (s[i]<=0?P:Q).push(a); if(s[i]*s[j]<0||(s[i]===0&&s[j]>0)){ const m=s[i]===0?a:zwischen(a,b,s[i]/(s[i]-s[j])); s[i]===0?Q.push(m):(P.push(m),Q.push(m)); } else if(s[j]===0&&s[i]>0){ Q.push(b); } }
    [[P,A],[Q,B]].forEach(([V,Z])=>{ for(let i=1;i+1<V.length;i++) Z.push({m:t.m,p:[V[0],V[i],V[i+1]]}); }); }); return [A,B]; }
function mass(tris){ const lo=[9,9,9],hi=[-9,-9,-9]; let f=0; tris.forEach(t=>{ f+=flaeche(t.p); t.p.forEach(p=>{ for(let k=0;k<3;k++){ if(p[k]<lo[k]) lo[k]=p[k]; if(p[k]>hi[k]) hi[k]=p[k]; } }); }); return {tris,f,lo,hi}; }
function zerteile(tris,n){ const L=[mass(tris)]; for(let runde=0;L.length<n&&runde<60;runde++){ L.sort((a,b)=>b.f-a.f); const S=L.shift(), g=S.hi.map((h,k)=>h-S.lo[k]), ax=g.indexOf(Math.max(...g));
    const W=S.tris.map(t=>[(t.p[0][ax]+t.p[1][ax]+t.p[2][ax])/3,flaeche(t.p)]).sort((a,b)=>a[0]-b[0]); let s=0,d=(S.lo[ax]+S.hi[ax])/2; for(const [x,f] of W){ s+=f; if(s>=S.f/2){ d=x; break; } } d=Math.max(S.lo[ax]+g[ax]*.25,Math.min(S.hi[ax]-g[ax]*.25,d));
    const [A,B]=schneide(S.tris,ax,d); if(!A.length||!B.length){ L.push(S); break; } L.push(mass(A),mass(B)); } return L; }

/* ---------- Spiel ---------- */
function spiel(F,lv,id){ const {c}=F, t=info(id), W=el("div","pz3w"), box=el("div","spbox pz3f",'<div class="lade">Das Tier kommt …</div>'), ab=el("div","pz3t"), tools=el("div","sptools"); W.append(box,ab,tools); c.appendChild(W); const k=el("p","hint"); k.style.margin="0 0 8px"; k.innerHTML="Zieh die Teile an die richtige Stelle. Wisch über das Tier, um es zu drehen."; c.prepend(k);
  SPIELE.dreiecke(id).then(S=>{ if(!box.isConnected) return; box.innerHTML=""; baue(S); },e=>{ console.warn(e); if(box.isConnected) SPIELE.zurueckgeben("puzzle3d"); });
  function baue(S){ const T=window.THREE, N=TEILE[lv-1]; let wahlT=null, fertig=0, fehler=0, zieh=null, tip=0, aus=false; const stk=[];
    const B=SPIELE.buehne(box,{name:t.n+" als 3D-Puzzle",gedreht:()=>bilder(),mass:()=>{ if(stk.length) bilder(); },tippen:(x,y)=>{ if(!wahlT||aus) return; const h=B.treffer(x,y,stk.filter(s=>!s.da).flatMap(s=>s.gips)); if(!h) return; if(h.object.userData.s===wahlT) passt(wahlT); else { fehler++; SFX.bad(); toast("Da passt das Teil nicht. Schau noch einmal genau!"); } }});
    const teller=new T.Mesh(new T.CylinderGeometry(.8,.86,.07,48),new T.MeshLambertMaterial({color:"#e2a868"})); teller.position.y=S.unten-.036; B.sc.add(teller); B.R=.95; B.mitte.y=-.07;
    zerteile(S.tris,N).forEach((m,i)=>{ const c0=m.lo.map((a,k)=>(a+m.hi[k])/2), s={i,lo:m.lo,hi:m.hi,c:new T.Vector3(...c0),da:false,k:lv===3?RNDG.int(0,3):0};
      const ton=lv===3?.76:[.82,.7,.76,.64][i%4], gm=new T.MeshLambertMaterial({color:new T.Color(ton,ton,ton*1.02),side:T.DoubleSide}); s.gm=gm; s.gips=SPIELE.netze(S,m.tris,c0,()=>gm);
      s.g=new T.Group(); s.mat=[]; s.haut=SPIELE.netze(S,m.tris,c0,j=>{ s.mat.push(j); return SPIELE.haut(S,j,0); }); const innen=new T.MeshBasicMaterial({color:FARB[i%FARB.length],side:1}); s.innen=s.haut.map(q=>new T.Mesh(q.geometry,innen)); s.g.add(...s.haut,...s.innen); s.g.position.copy(s.c); s.g.visible=false; B.sc.add(s.g);
      s.gips.forEach(q=>{ q.position.copy(s.c); q.userData.s=s; B.sc.add(q); }); stk.push(s); });
    let vorrat=SPIELE.mischen(stk), tisch=[]; const PLATZ=4;
    /* Teil allein aus der jetzigen Blickrichtung aufnehmen: So sieht es im Regal genauso aus wie später am Tier */
    function aufnahme(s){ const sicht=B.sc.children.map(o=>[o,o.visible]); B.sc.children.forEach(o=>{ if(o.isMesh||o.isGroup) o.visible=o===s.g; }); s.g.rotation.y=s.k*Math.PI/2; s.g.scale.setScalar(1); B.malen();
      let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; const v=new T.Vector3(); s.g.updateMatrixWorld(true); s.haut.forEach(q=>{ const p=q.geometry.attributes.position, st=Math.max(1,Math.floor(p.count/900)); for(let i=0;i<p.count;i+=st){ v.fromBufferAttribute(p,i).applyMatrix4(q.matrixWorld); const [x,y]=B.auf(v); if(x<x0) x0=x; if(x>x1) x1=x; if(y<y0) y0=y; if(y>y1) y1=y; } });
      x0-=5; y0-=5; x1+=5; y1+=5; const pr=B.cv.width/B.W, w=x1-x0, h=y1-y0, o=el("canvas"); o.width=Math.max(1,Math.round(w*pr)); o.height=Math.max(1,Math.round(h*pr)); o.getContext("2d").drawImage(B.cv,x0*pr,y0*pr,w*pr,h*pr,0,0,o.width,o.height); const [mx,my]=B.auf(s.c); s.bild={cv:o,w,h,mx:mx-x0,my:my-y0}; sicht.forEach(([q,a])=>{ q.visible=a; }); }
    function bilder(){ if(aus||zieh) return; tisch.forEach(aufnahme); B.malen(); regal(); }
    function regal(){ ab.innerHTML=""; tisch.forEach(s=>{ const b=el("button",s===wahlT?"on":""); b.type="button"; b.setAttribute("aria-label","Puzzleteil "+(s.i+1)); b.dataset.s=s.i; const v=s.bild, q=Math.min(1.15,(innerHeight<500?62:76)/v.h,(ab.clientWidth/(innerWidth>=640&&innerWidth>innerHeight?2:4)-22)/v.w); v.cv.style.width=v.w*q+"px"; v.cv.style.height=v.h*q+"px"; b.appendChild(v.cv); b.onpointerdown=e=>greif(e,s,b); b.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); waehle(s); } }; ab.appendChild(b); }); F.info.textContent=`🧩 ${fertig} / ${stk.length}`; if(dreh) dreh.disabled=!wahlT; }
    function nachlegen(){ while(tisch.length<PLATZ&&vorrat.length) tisch.push(vorrat.pop()); bilder(); }
    function leuchten(s){ stk.forEach(q=>q.gm.emissive.set(q===s?"#c98a00":"#000000")); B.neu(); }
    function waehle(s){ wahlT=s; if(lv===1) leuchten(s); SFX.pop(); regal(); }
    /* Ziehen mit dem Finger. Das Teil schwebt etwas über dem Finger, damit man es sieht. */
    function greif(e,s,b){ if(aus||zieh) return; e.preventDefault(); const h=el("div","pz3h"), v=s.bild, k=el("canvas"); k.width=v.cv.width; k.height=v.cv.height; k.getContext("2d").drawImage(v.cv,0,0); k.style.cssText=`width:${v.w}px;height:${v.h}px;display:block`; h.appendChild(k);
      const hoch=e.pointerType==="mouse"?0:46; zieh={s,x0:e.clientX,y0:e.clientY,weit:false}; const alt=wahlT; wahlT=s; if(lv===1) leuchten(s); [...ab.children].forEach(q=>q.classList.toggle("on",q===b)); if(dreh) dreh.disabled=false;
      const setz=q=>{ zieh.x=q.clientX; zieh.y=q.clientY-hoch; h.style.transform=`translate(${zieh.x-v.mx}px,${zieh.y-v.my}px)`; };
      const mv=q=>{ if(q.pointerId!==e.pointerId) return; if(!zieh.weit){ if(Math.hypot(q.clientX-zieh.x0,q.clientY-zieh.y0)<8) return; zieh.weit=true; document.body.appendChild(h); b.classList.add("weg"); } setz(q); };
      const up=q=>{ if(q.pointerId!==e.pointerId) return; removeEventListener("pointermove",mv); removeEventListener("pointerup",up); removeEventListener("pointercancel",up); h.remove(); const z=zieh; zieh=null; if(!box.isConnected) return; b.classList.remove("weg"); if(!z.weit){ SFX.pop(); if(lv===3&&alt===s) drehe(); return; } if(q.type==="pointercancel") return;
        const r=B.cv.getBoundingClientRect(), [x,y]=B.auf(s.c), d=Math.hypot(z.x-r.left-x,z.y-r.top-y); if(z.y>r.bottom+20) return; if(d<=Math.max(NAH[lv-1],B.H*.1)) passt(s); else { fehler++; SFX.bad(); if(++tip===3){ tip=0; toast("Tippe auf 💡, dann zeige ich dir die Stelle.",2600); } } };
      addEventListener("pointermove",mv); addEventListener("pointerup",up); addEventListener("pointercancel",up); }
    function drehe(){ if(!wahlT||wahlT.da) return; wahlT.k=(wahlT.k+1)%4; SFX.pop(); aufnahme(wahlT); B.malen(); regal(); }
    function passt(s){ if(s.k%4){ SFX.bad(); toast("Die Stelle stimmt! Dreh das Teil noch mit 🔄.",2400); speak("Die Stelle stimmt. Dreh das Teil noch."); return; }
      s.da=true; fertig++; tip=0; wahlT=null; leuchten(null); tisch=tisch.filter(q=>q!==s); s.gips.forEach(q=>{ q.visible=false; }); s.innen.forEach(q=>{ q.visible=false; }); s.haut.forEach((q,j)=>{ q.material.side=S.mats[s.mat[j]].side; q.material.needsUpdate=true; }); s.g.rotation.y=0; s.g.visible=true; SFX.ok(); if(fertig===stk.length){ regal(); return ganz(); } nachlegen(); B.lauf(.28,k=>s.g.scale.setScalar(1+.28*Math.sin(k*Math.PI)*(1-k*.3)),()=>{ s.g.scale.setScalar(1); B.neu(); }); }
    function ganz(){ aus=true; tools.innerHTML=""; k.innerHTML=`<b>${esc(t.n)}</b> ist fertig!`; stk.forEach(s=>{ s.g.scale.setScalar(1); }); SFX.win(); const y=B.yaw, p=B.pitch, zu=2*Math.PI+((.65-y)%(2*Math.PI)+2*Math.PI)%(2*Math.PI), alle=stk.map(s=>[s.g,s.c.y]);
      B.lauf(2.4,q=>{ B.yaw=y+(1-(1-q)**2)*zu; B.pitch=p+(.22-p)*q; const h=Math.abs(Math.sin(q*Math.PI*3))*.1*(1-q); alle.forEach(([g,a])=>{ g.position.y=a+h; }); },()=>{ if(!box.isConnected) return; B.malen(); const bild=B.cv.toDataURL("image/png"); const P=prof(), Z=SPIELE.stand(P,"puzzle3d"); Z.t=Z.t||{}; Z.t[id]=Math.max(Z.t[id]||0,lv); const z=ZINFO[t.e], fakt=z&&RNDG.pick(z.facts)||t.f;
        SPIELE.ende("puzzle3d",{titel:"Puzzle geschafft! 🎉",bild,sterne:fehler<=1?3:fehler<=5?2:1,text:`<b>${esc(t.n)}</b><br>${esc(fakt)}`,coins:COINS[lv-1],sag:`Geschafft! ${t.n}. ${fakt}`}); }); }
    SPIELE.knopf(tools,"💡 Hilfe","Zeig mir die richtige Stelle",()=>{ if(aus) return; const s=wahlT||tisch[0]; if(!s) return; wahlT=s; const n=Math.hypot(s.c.x,s.c.z); B.dreheZu(n>.08?Math.atan2(s.c.x,s.c.z):B.yaw,clamp(s.c.y*.8+.15,-.1,1),()=>{ bilder(); let i=0; const bl=()=>{ if(!B.alive||s.da||aus) return leuchten(null); leuchten(i%2?null:s); if(++i<6) setTimeout(bl,320); else if(lv===1&&wahlT) leuchten(wahlT); }; bl(); }); });
    const dreh=lv===3?SPIELE.knopf(tools,"🔄 Teil drehen","Das gewählte Teil drehen",drehe):null;
    nachlegen(); speak(lv===3?"Zieh die Teile an die richtige Stelle. Manche Teile musst du erst drehen.":"Zieh die Teile an die richtige Stelle.");
    window.PUZZLE3D={B,stk,passt,tisch:()=>tisch}; }   // für Tests
}
SPIELE.neu({id:"puzzle3d",n:"3D-Tierpuzzle",e:"🦖",c:"#2F7FC4",dreiD:true,regel:"Bau ein Tier aus 3D-Teilen zusammen! Du kannst es von allen Seiten anschauen und drehen.",wahl,spiel,rekord:s=>{ const n=Object.keys(s.t||{}).length; return n+(n===1?" Tier gepuzzelt":" Tiere gepuzzelt"); }});
})();
