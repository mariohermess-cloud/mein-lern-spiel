/* ================================================================
   MALSPIELE: „Malen nach Zahlen“ und „Tiere ausmalen“
   Wird nach dem Hauptprogramm in index.html geladen und meldet sich dort in GAMES und MINI an.
   Bilder: malen/zahlen.js und malen/ausmalen.js, werden erst beim Öffnen eines Spiels geholt.
   Spielstand: P.art["z:cat:1"]={f:Stand je Fläche, t:Zeit, d:fertig, n:wie oft} (z = Zahlen, a = Ausmalen, 1–3 = Stufe).
   Ein neues Bild kostet 1 Spiel-Ticket, Weitermalen und Anschauen nichts.
   ================================================================ */
(function(){
const FREE=5, PIC_P=15;                                    // so viele Bilder sind gleich offen; Preis für jedes weitere
const LEVELS=[["🌱","leicht"],["🌿","mittel"],["🌳","knifflig"]];
const COINS={z:[4,7,10], a:[3,5,7]};
const KIND={
  z:{game:"zahlen", title:"🎨 Malen nach Zahlen", file:"zahlen", data:()=>window.LZ_ZAHLEN, vb:1000},
  a:{game:"ausmalen", title:"🖍️ Tiere ausmalen", file:"ausmalen", data:()=>window.LZ_AUSMALEN, vb:400}};
/* Farben zum Ausmalen: Stufe 1 die ersten 12, Stufe 2 die ersten 18, Stufe 3 alle 24. Reihenfolge nie ändern, nur hinten ergänzen: gespeicherte Bilder merken sich die Nummer. */
const COLS=[["#ef4444","Rot"],["#fb923c","Orange"],["#ffd23f","Gelb"],["#5cc85a","Grün"],["#3b9cf6","Blau"],["#a7dcff","Hellblau"],["#9b5de5","Lila"],["#ff8fc0","Rosa"],["#96603a","Braun"],["#f3cfa4","Beige"],["#9aa5b8","Grau"],["#ffffff","Weiß"],
  ["#1e7d43","Dunkelgrün"],["#b6e35c","Hellgrün"],["#1f4fae","Dunkelblau"],["#16b8b0","Türkis"],["#e0327f","Pink"],["#3a3f4d","Schwarz"],
  ["#a11d2f","Weinrot"],["#d9a441","Gold"],["#5a3722","Dunkelbraun"],["#cdb7f6","Flieder"],["#ffb9a3","Lachs"],["#8a9a3b","Oliv"]];
const NCOL=[12,18,24];
const css=document.createElement("style"); css.textContent=`
.malgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:12px;margin-top:12px;}
.malpic{border:none;border-radius:20px;background:#fff;padding:6px 6px 8px;box-shadow:0 0 0 2.5px var(--edge),0 5px 0 2px #d5ddef;font-weight:600;font-size:1rem;color:var(--ink);position:relative;font-family:var(--disp);}
.malpic svg{display:block;width:100%;height:auto;border-radius:15px;background:#fff;} .malpic.zu svg{opacity:.35;}
.malpic span{display:block;margin-top:5px;} .malpic em{position:absolute;top:10px;right:10px;font-style:normal;background:#fff;border-radius:99px;padding:3px 9px;box-shadow:0 2px 6px rgba(27,36,64,.25);font-size:.9rem;}
.mallv{display:flex;gap:8px;flex-wrap:wrap;} .mallv button{flex:1;min-width:92px;border:none;border-radius:16px;background:#eef3fc;padding:10px 6px;font-weight:600;font-size:1rem;color:var(--ink);min-height:46px;} .mallv button.on{background:var(--grass2);color:#fff;}
.malw{display:grid;gap:10px;grid-template-columns:minmax(0,1fr);justify-items:center;}
.malb{position:relative;width:min(100%,calc(100vh - 290px));width:min(100%,calc(100dvh - 290px));min-width:240px;aspect-ratio:1/1;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 0 0 3px var(--edge),0 6px 0 3px #d5ddef;}
.malb svg{width:100%;height:100%;display:block;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;}
.malsvg path[data-r]{fill:#fff;stroke-linejoin:round;} .malsvg.z path[data-r]{stroke:#7484a6;stroke-width:2.4;} .malsvg.a path[data-r]{stroke:#26304d;stroke-width:2.6;} .malsvg .ln{fill:none;stroke:#26304d;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;}
.malsvg .fx{pointer-events:none;} .malsvg text{font-family:var(--disp);font-weight:600;fill:#3b4764;text-anchor:middle;pointer-events:none;}
.malsvg.z.fertig path[data-r]{stroke-width:.7;stroke-opacity:.5;}
.malsvg path.hier{fill:#fff1a8;} .malsvg path.blink{animation:malblink .5s 5 alternate;} @keyframes malblink{from{fill:#fff;}to{fill:#ff9f1c;}}
.maltools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;} .maltools button{border:none;border-radius:14px;background:#eef3fc;min-width:46px;height:46px;padding:0 12px;font-size:1.15rem;font-weight:600;color:var(--ink);box-shadow:0 3px 0 #d5ddef;} .maltools button:disabled{opacity:.4;} .maltools .ok{background:var(--grass2);color:#fff;box-shadow:0 3px 0 #146b30;}
.malpots{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:100%;}
.malpot{border:none;border-radius:14px;min-width:48px;height:48px;padding:0 8px;display:flex;align-items:center;justify-content:center;gap:6px;background:#fff;box-shadow:0 0 0 2px var(--edge);font-weight:600;font-size:1.05rem;color:var(--ink);white-space:nowrap;}
.malpot i{width:26px;height:26px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(27,36,64,.22);flex:none;} .malpot.on{box-shadow:0 0 0 4px var(--ink);} .malpot.ok{opacity:.45;order:1;}
.malcol{border:none;width:46px;height:46px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(27,36,64,.22);font-size:1.2rem;padding:0;} .malcol.on{box-shadow:inset 0 0 0 3px #fff,0 0 0 4px var(--ink);}
#scr-mini .card.malcard{padding:12px;}
body.malend .toast{bottom:auto;top:calc(76px + env(safe-area-inset-top));}
@media(max-width:480px){ .malpots.z{display:grid;grid-template-rows:repeat(3,auto);grid-auto-flow:column;grid-auto-columns:max-content;justify-content:safe center;overflow-x:auto;padding:4px;-webkit-overflow-scrolling:touch;} .malpot{height:42px;min-width:42px;font-size:.98rem;padding:0 6px;} .malpot i{width:22px;height:22px;} .malcol{width:40px;height:40px;} .malpots{gap:6px;} .maltools button{height:42px;min-width:42px;} }
@media(min-width:700px) and (max-height:640px),(min-width:900px) and (orientation:landscape){ body.malend #app{max-width:1180px;} .malw{grid-template-columns:auto minmax(200px,340px);justify-content:center;align-items:center;gap:18px;} .malb{width:min(58vw,calc(100vh - 120px));width:min(58vw,calc(100dvh - 120px));grid-row:1/3;} }
@media(prefers-reduced-motion:reduce){ .malsvg path.blink{animation:none;fill:#ffb84d;} }`;
document.head.appendChild(css);

/* ---------- Bilder holen und zeichnen ---------- */
const loading={};
function load(k){ const K=KIND[k]; if(K.data()) return Promise.resolve(K.data()); return loading[k]||(loading[k]=new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="malen/"+K.file+".js"; s.onload=()=>K.data()?ok(K.data()):no(new Error("leer")); s.onerror=()=>{ delete loading[k]; s.remove(); no(new Error("Netz")); }; document.head.appendChild(s); })); }
/* Flächen von „Malen nach Zahlen“ sind aus gemeinsamen Bogenstücken zusammengesetzt (negative Nummer = rückwärts) */
function zPath(d, refs){ let o=""; refs.split(";").forEach(lp=>{ let first=true; lp.split(",").forEach(r=>{ const k=+r, v=d.a[Math.abs(k)-1].split(" ").map(Number), q=[[v[0],v[1]]]; for(let i=2;i<v.length;i+=2){ const l=q[q.length-1]; q.push([l[0]+v[i],l[1]+v[i+1]]); } if(k<0) q.reverse();
    if(first){ o+="M"+q[0].join(" "); first=false; } if(q.length===2) o+="L"+q[1].join(" "); for(let i=1;i<q.length-1;i++){ const e=i===q.length-2?q[i+1]:[(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2]; o+="Q"+q[i].join(" ")+" "+e.join(" "); } }); o+="Z"; }); return o; }
let UID=0; const count=(k,L)=>k==="z"?L.r.length:L[0];
/* fill(i) liefert die Farbe einer Fläche oder "" */
function picSvg(k, L, fill, cls, labels){ const u="ml"+(++UID)+"_"; const st=i=>{ const c=fill(i); return c?` style="fill:${c}"`:""; };
  const body=k==="z" ? L.r.map((r,i)=>`<path data-r="${i}" fill-rule="evenodd" d="${r[5]||(r[5]=zPath(L,r[4]))}"${st(i)}/>`).join("")+`<g class="fx">${L.f}</g>`+(labels?labels():"")
    : L[1].replace(/data-r="(\d+)"/g,(m,i)=>m+st(+i)).replace(/@/g,u);
  return `<svg class="malsvg ${k} ${cls||""}" viewBox="0 0 ${KIND[k].vb} ${KIND[k].vb}" role="img">${body}</svg>`; }
const b36=n=>n.toString(36);
function artOf(P,k,id,lv,L){ const A=P.art&&P.art[k+":"+id+":"+lv]; return A && A.f.length===count(k,L) ? A : null; }
function fillOf(k,L,f){ return i=>{ const c=f?f[i]:"."; if(!c||c==="."||c==="0"&&k==="z") return ""; return k==="z"?L.p[L.r[i][0]]:(COLS[parseInt(c,36)]||[""])[0]; }; }
const picOpen=(P,k,id,i)=>i<FREE || !lockOn() || (P.malPics||[]).includes(k+":"+id);

/* ---------- Stufe: richtet sich nach der Klasse, das Kind darf umstellen ---------- */
const autoLv=P=>Math.min(3,Math.max(1,Math.ceil((P.grade==null?3:P.grade)/2)));
function lvOf(P,k){ const m=P.malLv&&P.malLv[k]; return m && m[0]===P.grade ? m[1] : autoLv(P); }

/* ---------- Auswahl der Bilder ---------- */
function frame(k,title,back){ document.body.classList.toggle("malend",!!back); const F=miniFrame(title); const q=$("scr-mini").querySelector(".quit"); const old=q.onclick; q.onclick=()=>{ document.body.classList.remove("malend"); (back||old)(); }; F.info.textContent="🎟️ "+(prof().tickets||0); F.c.classList.add("malcard"); return F; }
function gallery(k){ const K=KIND[k]; const {c}=frame(k,K.title); c.innerHTML='<p class="hint">Die Bilder werden geholt …</p>';
  load(k).then(D=>{ if(!document.body.contains(c)) return; const P=prof(), lv=lvOf(P,k); c.innerHTML="";
    c.appendChild(el("p","hint",k==="z"?(P.grade<=1?"Such dir ein Bild aus! Jede Zahl gehört zu einer Farbe.":"Such dir ein Bild aus! An jeder Farbe steht eine Aufgabe. Das Ergebnis findest du im Bild."):"Such dir ein Bild aus und male es an, wie es dir gefällt!"));
    const lr=el("div","mallv"); LEVELS.forEach(([e,n],i)=>{ const b=el("button",i+1===lv?"on":"",`${e} ${n}`); b.setAttribute("aria-pressed",i+1===lv); b.onclick=()=>{ const Q=prof(); Q.malLv=Q.malLv||{}; Q.malLv[k]=[Q.grade,i+1]; save(); SFX.pop(); gallery(k); }; lr.appendChild(b); }); c.appendChild(lr);
    const g=el("div","malgrid"); Object.keys(D).forEach((id,i)=>{ const o=D[id], L=o.l[lv-1], A=artOf(P,k,id,lv,L), open=picOpen(P,k,id,i);
      const b=el("button","malpic"+(open?"":" zu"), picSvg(k,L,fillOf(k,L,A&&A.f),A&&A.d?"fertig":"")+`<span>${o.e} ${esc(o.n)}</span>`+(!open?`<em>🔒 🪙 ${PIC_P}</em>`:A?`<em>${A.d?"✅":"✏️"}</em>`:"")); b.dataset.p=id;
      b.onclick=()=>{ if(!open){ unlockSheet({e:o.e,n:o.n,d:"Ein neues Bild zum Malen, in allen drei Stufen.",p:PIC_P,k:"z:"+k+":"+id,ok:Q=>{ (Q.malPics=Q.malPics||[]).push(k+":"+id); },then:()=>{ gallery(k); toast(`🔓 Neues Bild: ${o.n}!`,2400); }}); return; }
        if(A&&A.d) return look(k,id,lv); if(A) return paint(k,id,lv); fresh(k,id,lv); }; g.appendChild(b); });
    c.appendChild(g); c.appendChild(el("p","hint","Ein neues Bild kostet ein 🎟️. Weitermalen kostet nichts.")); },
  ()=>{ if(!document.body.contains(c)) return; c.innerHTML='<p>Die Bilder konnten nicht geholt werden. Bist du mit dem Internet verbunden?</p>'; const b=el("button","bigbtn blue","🔄 Nochmal versuchen"); b.onclick=()=>gallery(k); c.appendChild(b); }); }
function fresh(k,id,lv){ const P=prof(); if(!(P.tickets>0)){ toast("Dafür brauchst du ein 🎟️. Du bekommst es fürs Lernen.",2600); return; }
  const L=KIND[k].data()[id].l[lv-1], key=k+":"+id+":"+lv, old=(P.art||{})[key]; ticketMinus(P); P.art=P.art||{}; P.art[key]={f:(k==="z"?"0":".").repeat(count(k,L)), t:Date.now(), n:((old&&old.n)||0)+1}; save(); refreshBadge(); paint(k,id,lv); }
function look(k,id,lv,neu){ const D=KIND[k].data()[id], L=D.l[lv-1], P=prof(), A=artOf(P,k,id,lv,L); const {c}=frame(k,`${D.e} ${esc(D.n)}`,()=>gallery(k)); c.classList.add("summary");
  c.innerHTML=(neu?`<h2>Toll gemalt! 🎉</h2>`:"")+`<div class="malb" style="margin:0 auto">${picSvg(k,L,fillOf(k,L,A&&A.f),"fertig")}</div>`+(neu?`<p class="midtxt">🪙 +${neu} Münzen</p>`:"");
  const a=el("button","bigbtn green","🖼️ Nächstes Bild aussuchen"); a.onclick=()=>gallery(k); c.appendChild(a);
  const b=el("button","bigbtn ghost","🔁 Nochmal neu malen (1 🎟️)"); b.style.color="var(--muted)"; b.onclick=()=>fresh(k,id,lv); c.appendChild(b); }
function finish(k,id,lv){ const P=prof(), A=P.art[k+":"+id+":"+lv], n=COINS[k][lv-1]; A.d=1; A.t=Date.now(); earn(P,n); ensureRewards(P).st.mini++; petNote(P,"spiel",1,10); save(); setTimeout(()=>checkBadges(prof()),900); SFX.win(); confetti(22); look(k,id,lv,n); speak("Toll gemalt!"); }

/* ---------- Aufgaben an den Farbtöpfen, je nach Klasse ---------- */
function sums(g, n, R){ if(g<=1) return Array.from({length:n},(_,i)=>({q:"",r:i+1}));
  const out=[], used=new Set(), pickQ=()=>{ const a=R.int(2,9), b=R.int(2,9);
    if(g===2){ if(R.chance(.5)){ const x=R.int(1,12), y=R.int(1,9); return [`${x} + ${y}`,x+y]; } const x=R.int(6,20), y=R.int(1,Math.min(9,x-2)); return [`${x} − ${y}`,x-y]; }
    if(g===3) return R.chance(.8)?[`${a} · ${b}`,a*b]:(()=>{ const x=R.int(20,70), y=R.int(5,29); return [`${x} + ${y}`,x+y]; })();
    if(g===4) return R.chance(.45)?[`${a*b} : ${a}`,b]:R.chance(.6)?[`${R.int(2,9)} · ${b}`,null]:(()=>{ const x=R.int(40,99), y=R.int(11,39); return [`${x} − ${y}`,x-y]; })();
    if(g===5) return R.pick([()=>{ const z=R.int(2,19); return [`${a} · ${b} + ${z}`,a*b+z]; },()=>{ const x=R.int(8,10)*10; return [`${x} − ${a} · ${b}`,x-a*b]; },()=>[`${a*b*10} : ${a}`,b*10]])();
    return R.pick([()=>{ const p=R.pick([10,20,25,50,75]), z=R.int(1,9)*20; return [`${p} % von ${z}`,p*z/100]; },()=>{ const m=R.pick([[1,2,"½"],[1,4,"¼"],[3,4,"¾"]]), z=R.int(2,20)*4; return [`${m[2]} von ${z}`,m[0]*z/m[1]]; },()=>[`${a}²`,a*a],()=>{ const z=R.int(2,9); return [`${b} · (${a} + ${z})`,b*(a+z)]; }])(); };
  for(let t=0;out.length<n && t<4000;t++){ let [q,r]=pickQ(); if(r===null) r=q.split(" · ").reduce((x,y)=>x*y,1); if(r<1 || r>199 || r%1 || used.has(r)) continue; used.add(r); out.push({q,r}); }
  for(let r=1;out.length<n;r++) if(!used.has(r)){ used.add(r); out.push({q:`${r+3} − 3`,r}); }
  return out; }

/* ---------- Malen ---------- */
function paint(k,id,lv){ const D=KIND[k].data()[id], L=D.l[lv-1], P=prof(), key=k+":"+id+":"+lv, N=count(k,L), VB=KIND[k].vb; let f=P.art[key].f.split(""), hist=[], over=false;
  const {c,info}=frame(k,`${D.e} ${esc(D.n)}`,()=>gallery(k)); const w=el("div","malw"), bx=el("div","malb"), side=el("div",""), tools=el("div","maltools"), pots=el("div","malpots "+k); side.style.cssText="display:grid;gap:10px;min-width:0;"; side.append(tools,pots); w.append(bx,side); c.appendChild(w);
  const T=k==="z"?sums(P.grade,L.p.length,makeRng(hashStr(P.id+key+P.grade+":"+(P.art[key].n||1)))):null; const solved=new Set(P.grade<=1&&T?T.map((_,i)=>i):[]);
  if(T) L.r.forEach((r,i)=>{ if(f[i]==="1") solved.add(r[0]); });
  const labels=()=>L.r.map((r,i)=>{ if(f[i]==="1") return ""; const s=String(T[r[0]].r), z=Math.min(40,r[3]*(s.length>2?1.02:s.length>1?1.35:1.7)); return `<text data-t="${i}" x="${r[1]}" y="${(r[2]+z*.35).toFixed(1)}" font-size="${z.toFixed(1)}">${s}</text>`; }).join("");
  bx.innerHTML=picSvg(k,L,fillOf(k,L,f),"",T?labels:null); const svg=bx.firstChild, reg=[...svg.querySelectorAll("path[data-r]")], txt=i=>svg.querySelector(`[data-t="${i}"]`); svg.setAttribute("aria-label",D.n+" zum Anmalen");
  const left=n=>L.r.reduce((a,r,i)=>a+(r[0]===n&&f[i]!=="1"?1:0),0); let cur=T?Math.max(0,L.p.findIndex((_,n)=>left(n)>0)):0;
  const done=()=>f.filter(x=>x!=="."&&x!=="0").length; const show=()=>{ info.textContent=(k==="z"?"🎨 ":"🖍️ ")+Math.floor(done()/N*100)+" %"; if(ok) ok.disabled=done()<N*.6; if(undo) undo.disabled=!hist.length; };
  const store=()=>{ const A=prof().art[key]; A.f=f.join(""); A.t=Date.now(); save(); };   // Profil immer frisch holen: der Abgleich kann es austauschen
  /* Zoom über die viewBox */
  const V={x:0,y:0,s:1}; const setV=()=>{ V.s=clamp(V.s,1,6); const z=VB/V.s; V.x=clamp(V.x,0,VB-z); V.y=clamp(V.y,0,VB-z); svg.setAttribute("viewBox",`${V.x.toFixed(1)} ${V.y.toFixed(1)} ${z.toFixed(1)} ${z.toFixed(1)}`); zo.disabled=V.s<=1.01; };
  const zoomAt=(fx,fy,s)=>{ const a=VB/V.s, ux=V.x+fx*a, uy=V.y+fy*a; V.s=clamp(s,1,6); const b=VB/V.s; V.x=ux-fx*b; V.y=uy-fy*b; setV(); };
  const tb=(t,lab,fn,cls)=>{ const b=el("button",cls||"",t); b.setAttribute("aria-label",lab); b.onclick=fn; tools.appendChild(b); return b; };
  let undo=null, ok=null; tb("🔍+","Größer",()=>zoomAt(.5,.5,V.s*1.6)); const zo=tb("🔍−","Kleiner",()=>zoomAt(.5,.5,V.s/1.6));
  if(k==="a"){ undo=tb("↩️","Rückgängig",()=>{ const h=hist.pop(); if(!h) return; f[h[0]]=h[1]; reg[h[0]].style.fill=fillOf(k,L,f)(h[0]); SFX.pop(); store(); show(); }); ok=tb("✅ Fertig","Bild ist fertig",()=>{ if(over) return; over=true; finish(k,id,lv); },"ok"); }
  else tb("💡","Zeig mir ein Feld",()=>{ const m=L.r.map((r,i)=>i).filter(i=>L.r[i][0]===cur&&f[i]!=="1"); if(!m.length) return; const i=m.sort((a,b)=>L.r[b][3]-L.r[a][3])[0], r=L.r[i], px=r[3]/VB*V.s*svg.clientWidth; if(px<11){ V.s=Math.min(6,V.s*14/px); } const z=VB/V.s; if(V.s>1){ V.x=r[1]-z/2; V.y=r[2]-z/2; } setV(); reg[i].classList.remove("blink"); void svg.clientWidth; reg[i].classList.add("blink"); setTimeout(()=>reg[i].classList.remove("blink"),2600); });
  /* Farbtöpfe */
  const mark=()=>{ if(T) reg.forEach((p,i)=>p.classList.toggle("hier",L.r[i][0]===cur&&f[i]!=="1"&&solved.has(cur))); };
  const drawPots=()=>{ const sx=pots.scrollLeft; pots.innerHTML=""; if(T) L.p.forEach((h,n)=>{ const zu=left(n)===0, b=el("button","malpot"+(n===cur?" on":"")+(zu?" ok":""),`<i style="background:${h}"></i>${zu?"✓":solved.has(n)?(T[n].q&&n===cur?`${T[n].q} = ${T[n].r}`:T[n].r):T[n].q}`); b.dataset.n=n; b.disabled=zu; b.onclick=()=>{ cur=n; SFX.pop(); drawPots(); mark(); }; pots.appendChild(b); });
    else COLS.slice(0,NCOL[lv-1]).concat([["#fff","Radiergummi"]]).forEach(([h,n],i)=>{ const er=i===NCOL[lv-1], v=er?-1:i, b=el("button","malcol"+(v===cur?" on":""),er?"🧽":""); b.style.background=h; b.setAttribute("aria-label",n); b.dataset.n=v; b.onclick=()=>{ cur=v; SFX.pop(); pots.querySelectorAll(".malcol").forEach(x=>x.classList.toggle("on",x===b)); if(P.grade<=2) speak(n); }; pots.appendChild(b); });
    pots.scrollLeft=sx; const on=pots.querySelector(".on"); if(on&&pots.scrollWidth>pots.clientWidth+4){ const l=on.offsetLeft-pots.offsetLeft; if(l<pots.scrollLeft||l+on.offsetWidth>pots.scrollLeft+pots.clientWidth) pots.scrollLeft=l-40; } };
  const dot=i=>{ f[i]="1"; const t=txt(i); if(t) t.remove(); reg[i].classList.remove("hier","blink"); reg[i].style.fill=L.p[L.r[i][0]]; };
  let warn=0;
  function hit(x,y,wisch){ if(over) return; const at=(a,b)=>{ const e=document.elementFromPoint(a,b); return e&&e.dataset&&e.dataset.r!=null&&svg.contains(e)?+e.dataset.r:-1; }; let i=at(x,y); if(i<0) return;
    if(k==="a"){ const v=cur<0?".":b36(cur); if(f[i]===v) return; hist.push([i,f[i]]); if(hist.length>60) hist.shift(); f[i]=v; reg[i].style.fill=fillOf(k,L,f)(i); SFX.pop(); store(); show(); return; }
    const good=j=>j>=0&&f[j]!=="1"&&L.r[j][0]===cur;
    if(!good(i)&&!wisch){ for(const d of [7,13]) for(let a=0;a<8&&!good(i);a++){ const j=at(x+d*Math.cos(a*.785),y+d*Math.sin(a*.785)); if(good(j)&&L.r[j][3]/VB*V.s*svg.clientWidth<14) i=j; } }   // kleine Felder dürfen knapp verfehlt werden
    if(good(i)&&(!wisch||solved.has(cur))){ const neu=!solved.has(cur); solved.add(cur); dot(i); if(!wisch||neu) SFX.pop(); store(); show(); if(done()===N){ over=true; mark(); setTimeout(()=>{ if(document.body.contains(svg)) finish(k,id,lv); else { const A=prof().art[key]; if(A&&!A.d){ A.d=1; save(); } } },500); return; }
      if(left(cur)===0){ SFX.ok(); const m=L.p.length; for(let t=1;t<=m;t++){ const n=(cur+t)%m; if(left(n)>0){ cur=n; break; } } } if(neu||left(L.r[i][0])===0){ drawPots(); mark(); } return; }
    if(wisch||f[i]==="1") return; const now=Date.now(); SFX.bad(); if(now-warn>1500){ warn=now; const z=T[L.r[i][0]].r; toast(solved.has(cur)?`Hier steht die ${z}. Du malst gerade die ${T[cur].r}.`:`Hier steht die ${z}. Rechne: ${T[cur].q} = ?`,2400); } }
  /* Finger: tippen = malen, wischen = weitermalen (Zahlen) oder bei Vergrößerung verschieben, zwei Finger = Zoom */
  const F=new Map(); let start=null, moved=false, pinch=null;
  const rel=(x,y)=>{ const r=svg.getBoundingClientRect(); return [(x-r.left)/r.width,(y-r.top)/r.height]; };
  svg.addEventListener("pointerdown",e=>{ e.preventDefault(); try{ svg.setPointerCapture(e.pointerId); }catch(x){} F.set(e.pointerId,[e.clientX,e.clientY]); if(F.size===1){ start=[e.clientX,e.clientY,V.x,V.y]; moved=false; } else if(F.size===2){ const [a,b]=[...F.values()]; pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,s:V.s,m:rel((a[0]+b[0])/2,(a[1]+b[1])/2)}; pinch.u=[V.x+pinch.m[0]*VB/V.s,V.y+pinch.m[1]*VB/V.s]; moved=true; } });
  svg.addEventListener("pointermove",e=>{ if(!F.has(e.pointerId)) return; F.set(e.pointerId,[e.clientX,e.clientY]);
    if(F.size===2&&pinch){ const [a,b]=[...F.values()], d=Math.hypot(a[0]-b[0],a[1]-b[1]), m=rel((a[0]+b[0])/2,(a[1]+b[1])/2); V.s=clamp(pinch.s*d/pinch.d,1,6); V.x=pinch.u[0]-m[0]*VB/V.s; V.y=pinch.u[1]-m[1]*VB/V.s; setV(); return; }
    if(F.size!==1||!start||pinch) return; const dx=e.clientX-start[0], dy=e.clientY-start[1]; if(!moved&&Math.hypot(dx,dy)<10) return; const first=!moved; moved=true;
    if(V.s>1.01){ const z=VB/V.s/svg.clientWidth; V.x=start[2]-dx*z; V.y=start[3]-dy*z; setV(); } else if(k==="z"){ if(first) hit(start[0],start[1],true); hit(e.clientX,e.clientY,true); } });
  const up=e=>{ if(!F.has(e.pointerId)) return; F.delete(e.pointerId); if(e.type==="pointerup"&&!moved&&!pinch) hit(e.clientX,e.clientY,false); if(F.size===0){ if(moved&&k==="z") show(); start=null; pinch=null; } };
  svg.addEventListener("pointerup",up); svg.addEventListener("pointercancel",up);
  svg.addEventListener("wheel",e=>{ e.preventDefault(); const [x,y]=rel(e.clientX,e.clientY); zoomAt(x,y,V.s*(e.deltaY<0?1.2:1/1.2)); },{passive:false});
  drawPots(); mark(); setV(); show();
  if(!done()) speak(k==="a"?"Such dir eine Farbe aus und tippe auf das Bild.":P.grade<=1?"Tippe auf alle Felder mit der gleichen Zahl.":"Rechne die Aufgabe am Farbtopf aus und such das Ergebnis im Bild."); }

/* ---------- Anmeldung ---------- */
const rec=k=>P=>{ const n=Object.keys(P.art||{}).filter(x=>x.startsWith(k+":")&&P.art[x].d).length; return n?n+(n===1?" Bild fertig":" Bilder fertig"):""; };
GAMES.push({id:"ausmalen",n:"Tiere ausmalen",e:"🖍️",c:"#D9487D",own:true,rec:rec("a")},{id:"zahlen",n:"Malen nach Zahlen",e:"🎨",c:"#4D5BD1",own:true,rec:rec("z")});
Object.assign(MINI,{ zahlen(){ gallery("z"); }, ausmalen(){ gallery("a"); } });
window.LZ_MAL={sums,preis:PIC_P};   // für Tests und app/abgleich.js
})();
