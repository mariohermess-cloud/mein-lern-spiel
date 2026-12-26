/* Lern-Zoo: Schreiben mit dem Finger (oder Stift). Vorlagen stehen in schule/schrift.js.
   Ablauf je Zeichen: zusehen, nachspuren, dann allein schreiben. Stand in P.schr["d:a"]=[Stufe,Tag]:
   1 nachgespurt, 2 allein geschafft, 3 sitzt (an einem anderen Tag noch einmal fehlerfrei allein).
   schBrett() ist das Schreibfeld. Es steht auch in der Tagesrunde (Aufgabenart "schreib"). */
/* Schreibschrift: it.f==="s", Stand unter "s:a". Zahlen und Muster gibt es nur einmal. */
const SCH_NS="http://www.w3.org/2000/svg", SCH_STEP=3;
const schSvg=(n,a)=>{ const e=document.createElementNS(SCH_NS,n); for(const k in a) e.setAttribute(k,a[k]); return e; };
const schNeu=P=>P.schr||(P.schr={});
const schFach=it=>(it.f==="s"?"s:":"d:")+schKey(it);   // Schlüssel in P.schr
const schStufe=(P,it)=>(P.schr&&P.schr[schFach(it)]||[0])[0];
/* Ergebnis eintragen, gibt [alte, neue] Stufe zurück. Eine Stufe geht nie verloren. */
function schStand(P,it,patzer,nachspur){ const M=schNeu(P), k=schFach(it), [l,d]=M[k]||[0,""], t=todayStr(); let n; if(it.wort||it.s!=null) n=Math.min(3,l+(d<t?1:0)); else if(nachspur||patzer>=2) n=1; else n=l>=2&&!patzer&&d<t?3:2; n=Math.max(l,n); M[k]=[n,t]; return [l,n]; }

/* ---------- Vorlage in Punkte zerlegen, damit man Abstände messen kann ---------- */
function schPunkte(d,dx){ if(!/[LC]/.test(d)){ const [x,y]=d.slice(1).split(",").map(Number); return [[x+dx,y]]; } const p=schSvg("path",{d}), L=p.getTotalLength(), n=Math.max(2,Math.round(L/SCH_STEP)), o=[]; for(let i=0;i<=n;i++){ const q=p.getPointAtLength(L*i/n); o.push([q.x+dx,q.y]); } return o; }
/* item: {k:"a"} ein Zeichen, {wort:"Lina"} ein Wort, {s:0} ein Schwung */
function schVorlage(it){ if(it.f==="s") return schSchreib(it.wort||it.k); const S=[]; let x=0, U=0, O=0; const add=(w,L,dx)=>L.forEach(d=>{ const p=schPunkte(d,dx); p.forEach(q=>{ U=Math.max(U,q[1]); O=Math.min(O,q[1]); }); S.push({d,dx,p,punkt:p.length===1}); });
  if(it.s!=null){ const [,w,...L]=SCHWUNG[it.s]; add(w,L,0); x=w; } else [...(it.wort||it.k)].forEach((z,i)=>{ if(z===" "){ x+=34; return; } const G=SCHRIFT.druck[z]; if(!G) return; if(i) x+=12; add(G[0],G.slice(1),x); x+=G[0]; });
  return {S,w:x,oben:Math.min(-14,O-14),unten:Math.max(116,U+14)}; }
/* Schreibschrift: Buchstaben neigen und zu einem Zug verbinden. Punkte und Querstriche kommen wie beim Schreiben erst nach dem Wort. */
function schSchreib(w){ const Z=[], X=[], {K,G}=SCHRIFT.schreib, L=[...w]; let x=0, zug="", ende=""; const nr=v=>Math.round(v*10)/10, neig=(d,dx)=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(m,a,b)=>nr(+a+dx+(100-b)*.28)+","+b), zu=()=>{ if(zug) Z.push(zug); zug=""; ende=""; };
  L.forEach((z,i)=>{ if(z===" "||z==="-"){ zu(); if(z==="-") Z.push(neig(SCHRIFT.druck["-"][1],x+8)); x+=z==="-"?46:40; return; } const n=L[i+1], mehr=n&&K[n]; let b;
    if(K[z]){ const [bw,solo,tief,hoch,rest,verb,e,...ex]=K[z]; b=bw; if(!ende&&i&&L[i-1]!==" ") x+=8; zug+=neig((ende==="u"?tief:ende==="o"?hoch:solo)+rest+(mehr?verb:""),x); ex.forEach(d=>X.push(neig(d,x))); ende=e; if(!mehr) zu(); }
    else if(G[z]){ zu(); const [bw,e,...st]=G[z], fest=st.filter(d=>d[0]!=="+"); b=bw; fest.slice(0,-1).forEach(d=>Z.push(neig(d,x))); zug=neig(fest[fest.length-1],x); st.filter(d=>d[0]==="+").forEach(d=>X.push(neig(d.slice(1),x))); ende=e; if(!e||!mehr) zu(); if(!e&&mehr) x+=2; }
    else return; x+=b; }); zu();
  const S=Z.concat(X).map(d=>{ const p=schPunkte(d,0); return {d,dx:0,p,punkt:p.length===1,weit:p.length>30?1.5:0}; }), alle=S.flatMap(s=>s.p), mi=Math.min(...alle.map(q=>q[0])), ma=Math.max(...alle.map(q=>q[0])), y=alle.map(q=>q[1]); S.forEach(s=>{ s.dx=-mi; s.p.forEach(q=>{ q[0]-=mi; }); }); return {S,w:ma-mi,schr:1,oben:Math.min(-14,Math.min(...y)-14),unten:Math.max(116,Math.max(...y)+14)}; }
const schKann=w=>[...w].every(z=>z===" "||SCHRIFT.druck[z]);
const schAb=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const schMinAb=(q,L)=>{ let m=1e9; for(const p of L){ const d=schAb(p,q); if(d<m) m=d; } return m; };
function schGleich(L,n){ let g=0; for(let i=1;i<L.length;i++) g+=schAb(L[i],L[i-1]); if(!g) return Array(n).fill(L[0]); const o=[L[0]], t=g/(n-1); let r=0; for(let i=1;i<L.length;i++){ let a=L[i-1]; const b=L[i]; let d=schAb(a,b); while(r+d>=t&&o.length<n){ const f=(t-r)/d; a=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]; o.push(a); d=schAb(a,b); r=0; } r+=d; } while(o.length<n) o.push(L[L.length-1]); return o; }
/* Passt ein frei geschriebener Strich zur Vorlage? 0 nein, 1 ja, -1 richtig, aber verkehrt herum. Ein Stück daneben ist erlaubt. */
function schPasst(Z,V){ if(V.punkt){ let l=0; for(let i=1;i<Z.length;i++) l+=schAb(Z[i],Z[i-1]); return l<26&&schAb(Z[0],V.p[0])<24?1:0; } if(Z.length<2) return 0; const mm=L=>{ let a=1e9,b=-1e9,c=1e9,d=-1e9; L.forEach(([x,y])=>{ a=Math.min(a,x); b=Math.max(b,x); c=Math.min(c,y); d=Math.max(d,y); }); return [(a+b)/2,(c+d)/2]; };
  const A=schGleich(Z,36), B=schGleich(V.p,36), ma=mm(Z), mb=mm(V.p), k=(v,g)=>Math.max(-g,Math.min(g,v)), dx=k(mb[0]-ma[0],24), dy=k(mb[1]-ma[1],12); const g=Math.min(7.4,2.6+V.p.length*SCH_STEP*.12)+(V.weit||0), pr=C=>{ let s=0,m=0; for(let i=0;i<36;i++){ const d=Math.hypot(A[i][0]+dx-C[i][0],A[i][1]+dy-C[i][1]); s+=d; m=Math.max(m,d); } return s/36<g&&m<g*2.7; };
  return pr(B)?1:pr(B.slice().reverse())?-1:0; }

/* ---------- Schreibfeld ---------- */
/* opt: {it, stufe:"zeig"|"spur"|"allein", farbe, fertig(fehler), hinweis(text)} */
function schBrett(host,opt){ const V=schVorlage(opt.it), wort=!!(opt.it.wort&&opt.it.wort.length>1), rand=16; let mode=opt.stufe, i=0, pos=0, off=0, fehler=0, akt=null, ink=null, Z=[], teile=[], offen=new Set(V.S.keys()), zu=false, raf=0, stift=false;
  const svg=schSvg("svg",{viewBox:`${-rand} ${V.oben} ${V.w+rand*2} ${V.unten-V.oben}`,class:"schfeld"+(V.schr&&V.w>150?" fein":""),role:"img","aria-label":"Schreibfeld"}), g=k=>{ const x=schSvg("g",{class:k}); svg.appendChild(x); return x; };
  const lin=g("schlin"), weg=g("schweg"), fest=g("schfest"), tinte=g("schtinte"), zei=g("schzei"); svg.style.setProperty("--tc",opt.farbe||"#2a73e0"); host.appendChild(svg);
  if(opt.it.s==null){ lin.appendChild(schSvg("rect",{x:-400,y:50,width:V.w+800,height:50,class:"band"})); [0,50,100,150].forEach(y=>{ if(y<V.unten) lin.appendChild(schSvg("path",{d:`M-400,${y}H${V.w+400}`,class:y===100?"grund":""})); }); }
  const strich=(s,cl,zi)=>{ const p=schSvg("path",{d:s.punkt?s.d+"h.01":s.d,transform:`translate(${s.dx} 0)`,class:cl+(s.punkt?" pkt":"")}); zi.appendChild(p); return p; };
  const mass=()=>{ const m=svg.getScreenCTM(); return m?m.a:1; }, tol=()=>Math.max(13,Math.min(24,17/mass()));   // auf kleinen Bildschirmen großzügiger
  const ort=e=>{ const m=svg.getScreenCTM().inverse(); return [e.clientX*m.a+m.e,e.clientY*m.d+m.f]; };
  const marke=()=>{ zei.innerHTML=""; if(zu||mode==="allein"&&!zeigAnfang) return; const k=mode==="allein"?[...offen][0]:i, s=V.S[k]; if(!s) return; const a=s.p[mode==="allein"?0:Math.min(pos,s.p.length-1)], b=s.p[Math.min((mode==="allein"?0:pos)+7,s.p.length-1)];
    if(!s.punkt&&schAb(a,b)>4){ const w=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI; zei.appendChild(schSvg("path",{d:"M15,-7L25,0L15,7",transform:`translate(${a[0]} ${a[1]}) rotate(${w})`,class:"pfeil"})); }
    zei.appendChild(schSvg("circle",{cx:a[0],cy:a[1],r:9,class:"start"})); if(V.S.length>1&&!wort){ const t=schSvg("text",{x:a[0],y:a[1]+4.6}); t.textContent=k+1; zei.appendChild(t); } };
  let zeigAnfang=false; const sagt=t=>opt.hinweis&&opt.hinweis(t);
  function aufbau(){ weg.innerHTML=""; fest.innerHTML=""; tinte.innerHTML=""; if(mode!=="allein") V.S.forEach(s=>{ strich(s,"strasse",weg); }); if(mode!=="allein") V.S.forEach(s=>{ if(!s.punkt) strich(s,"mitte",weg); }); i=0; pos=0; off=0; Z=[]; teile=[]; akt=null; offen=new Set(V.S.keys()); marke(); }
  const ende=()=>{ zu=true; zei.innerHTML=""; svg.classList.add("gut"); setTimeout(()=>opt.fertig&&opt.fertig(fehler),420); };
  /* --- nachspuren --- */
  function spurWeiter(q){ const s=V.S[i]; if(!s) return; const t=tol(), P=s.p, win=Math.ceil(t*2/SCH_STEP); let bj=-1,bd=1e9; const D=[]; for(let j=Math.max(0,pos-win);j<=Math.min(P.length-1,pos+win);j++){ const d=schAb(P[j],q); D.push([j,d]); if(d<bd) bd=d; } D.forEach(([j,d])=>{ if(d<=bd+1.2) bj=j; });   // läuft der Weg hier doppelt (hin und zurück), zählt der spätere Teil
    if(bd<=t){ off=0; if(bj>pos) pos=bj; } else if(bd>t*1.7){ off+=SCH_STEP; if(off>30){ fehler++; abbruch(); sagt("Bleib auf dem Weg. Weiter geht es beim Punkt."); return; } }
    if(pos>=P.length-1-Math.floor(t*.45/SCH_STEP)) strichFertig(); else markeZiehen(); }
  let mz2=0; const markeZiehen=()=>{ if(mz2) return; mz2=requestAnimationFrame(()=>{ mz2=0; if(!zu) marke(); }); };
  function strichFertig(){ strich(V.S[i],"tint",fest); loesch(); i++; pos=0; off=0; akt=null; SFX.pop(); if(i>=V.S.length) return ende(); marke(); }
  const loesch=()=>{ if(ink){ ink.remove(); ink=null; } }, abbruch=()=>{ loesch(); akt=null; off=0; svg.classList.remove("nein"); void svg.getBoundingClientRect(); svg.classList.add("nein"); marke(); };
  /* --- allein schreiben --- */
  function alleinPruef(){ const Zs=Z; Z=[]; let k=-1, r=0; for(const j of offen){ const v=schPasst(Zs,V.S[j]); if(v===1){ k=j; r=1; break; } if(v===-1&&r===0){ k=j; r=-1; } }
    if(r===1){ loesch(); strich(V.S[k],"tint",fest); offen.delete(k); SFX.pop(); if(!offen.size) return ende(); marke(); return; }
    if(r===-1) return daneben("Fast! Fang beim Punkt an, dann wird es die richtige Richtung.");
    /* in mehreren Teilen oder in einem Zug geschrieben: am Ende zählt, ob das ganze Zeichen dasteht */
    teile.push(Zs); ink=null; const all=teile.flat(), soll=[...offen].flatMap(j=>V.S[j].p), da=soll.filter(p=>schMinAb(p,all)<13).length/soll.length, rein=all.filter(p=>schMinAb(p,soll)<14).length/all.length;
    if(da>.93&&rein>.88){ tinte.innerHTML=""; offen.forEach(j=>strich(V.S[j],"tint",fest)); offen.clear(); return ende(); }
    if(rein>.85&&da>.12&&teile.length<6) return;   // ein Stück davon, es geht noch weiter
    daneben(fehler?"Schau, hier geht es lang.":"Das sieht noch anders aus. Fang beim Punkt an."); }
  function daneben(t){ fehler++; teile=[]; tinte.innerHTML=""; ink=null; zeigAnfang=true; SFX.bad(); svg.classList.remove("nein"); void svg.getBoundingClientRect(); svg.classList.add("nein"); if(fehler>=2){ weg.innerHTML=""; offen.forEach(j=>{ strich(V.S[j],"strasse leicht",weg); }); } marke(); sagt(t); }
  /* --- Eingabe: wer mit Stift schreibt, dessen Hand darf aufliegen --- */
  svg.addEventListener("pointerdown",e=>{ if(zu||mode==="zeig"||akt!==null) return; if(e.pointerType==="pen") stift=true; else if(stift&&e.pointerType==="touch") return; e.preventDefault(); const q=ort(e);
    if(mode==="spur"){ const s=V.S[i], z=s.p[Math.min(pos,s.p.length-1)]; if(schAb(q,z)>tol()*1.8){ sagt("Fang beim Punkt an."); zei.classList.remove("ruf"); void svg.getBoundingClientRect(); zei.classList.add("ruf"); return; } if(s.punkt) return strichFertig(); }
    akt=e.pointerId; try{ svg.setPointerCapture(akt); }catch(x){} Z=[q]; ink=schSvg("polyline",{points:q.join(","),class:"roh"}); tinte.appendChild(ink); });
  svg.addEventListener("pointermove",e=>{ if(e.pointerId!==akt||akt===null) return; const E=e.getCoalescedEvents?e.getCoalescedEvents():[]; for(const x of E.length?E:[e]){ const q=ort(x), a=Z[Z.length-1], d=schAb(a,q); if(d<1.2) continue; const n=Math.max(1,Math.ceil(d/SCH_STEP)); for(let j=1;j<=n;j++){ const z=[a[0]+(q[0]-a[0])*j/n,a[1]+(q[1]-a[1])*j/n]; Z.push(z); if(mode==="spur"){ spurWeiter(z); if(akt===null) return; } } } if(ink) ink.setAttribute("points",Z.map(z=>z[0].toFixed(1)+","+z[1].toFixed(1)).join(" ")); });
  const hoch=e=>{ if(e.pointerId!==akt||akt===null) return; akt=null; if(mode==="spur"){ loesch(); marke(); return; } if(e.type==="pointercancel"){ loesch(); Z=[]; return; } if(Z.length<2&&!V.S.some((s,j)=>s.punkt&&offen.has(j))){ loesch(); return; } alleinPruef(); };
  svg.addEventListener("pointerup",hoch); svg.addEventListener("pointercancel",hoch); svg.addEventListener("touchstart",e=>e.preventDefault(),{passive:false});
  /* --- vormachen --- */
  function vormachen(dann){ cancelAnimationFrame(raf); const vor=mode, z0=zeigAnfang; mode="zeig"; akt=null; aufbau(); zei.innerHTML=""; if(vor==="allein"){ weg.innerHTML=""; V.S.forEach(s=>strich(s,"strasse leicht",weg)); } const kopf=schSvg("circle",{r:8,class:"start"}), T=V.S.map(s=>s.punkt?180:Math.max(350,s.p.length*SCH_STEP*(V.S.length>8?3.4:5.2))); zei.appendChild(kopf); let k=0, t0=performance.now()+250, p=null;
    const lauf=t=>{ if(!document.body.contains(svg)) return; const s=V.S[k], f=Math.max(0,Math.min(1,(t-t0)/T[k])); if(!p&&t>=t0){ p=strich(s,"tint",fest); if(!s.punkt){ p.setAttribute("pathLength",1); p.style.strokeDasharray="1 1"; } } if(p&&!s.punkt) p.style.strokeDashoffset=1-f; const q=s.p[Math.round(f*(s.p.length-1))]; kopf.setAttribute("cx",q[0]); kopf.setAttribute("cy",q[1]); if(f>=1){ k++; p=null; t0=t+240; if(k>=V.S.length){ setTimeout(()=>{ if(!document.body.contains(svg)) return; mode=vor; zeigAnfang=z0; aufbau(); dann&&dann(); },650); return; } } raf=requestAnimationFrame(lauf); }; raf=requestAnimationFrame(lauf); }
  aufbau(); return {svg,vormachen,stufe:m=>{ mode=m; zu=false; fehler=0; zeigAnfang=false; svg.classList.remove("gut","nein"); aufbau(); },neu:()=>{ if(!zu&&mode!=="zeig") aufbau(); }}; }

/* ---------- Seite ---------- */
let SCHG=null, SCH=null;   // gewählte Gruppe, laufende Übung
const SCH_GR=[["klein","Kleine"],["gross","Große"],["zahl","Zahlen"],["schwung","Muster"],["wort","Wörter"]];
const SCH_ZW=["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun"];
const SCH_W=["Mama","Papa","Oma","Opa","Tier","Hund","Katze","Hase","Maus","Zoo","Ball","Haus","Baum","Auto","Schule","Freund","Le chat","Moien"];
const schArt=P=>P.schart==="s"&&P.grade!==0?"s":"";   // gewählte Schrift
function schListe(P,gr){ const f=gr==="zahl"?"":schArt(P); if(gr==="schwung") return SCHWUNG.map((_,s)=>({s})); if(gr==="wort"){ const n=String(P.name||"").trim(), L=SCH_W.map(w=>f?{wort:w,f}:{wort:w}); if(n&&schKann(n)&&n.length<13) L.unshift(f?{wort:n,ich:1,f}:{wort:n,ich:1}); return L; } const L=[...SCHREIBWEG[gr]].map(k=>({k})); if(f) L.forEach(x=>{ x.f=f; }); return gr==="klein"&&P.grade>=2?L.concat([...SCHREIBWEG.franz].map(k=>f?{k,f}:{k})):L; }
const schKey=it=>it.s!=null?"~"+it.s:it.wort?"w "+it.wort:it.k;
/* Was jetzt dran ist: Angefangenes vom Vortag zuerst, dann neue Zeichen in der Reihenfolge des Schreibwegs */
function schNaechste(P,gr,n){ const L=schListe(P,gr), t=todayStr(), x=it=>P.schr&&P.schr[schFach(it)]||[0,""], alt=L.filter(it=>x(it)[0]>0&&x(it)[0]<3&&x(it)[1]<t), neu=L.filter(it=>!x(it)[0]), rest=L.filter(it=>x(it)[0]>0&&!alt.includes(it)).sort((a,b)=>x(a)[1]<x(b)[1]?-1:1); return alt.slice(0,2).concat(neu,alt.slice(2),rest).slice(0,n||4); }
function schText(P){ const n=Object.entries(P.schr||{}).filter(([k,v])=>v[0]>=2&&k.length===3).length; return n?`${mz(n,"Zeichen","Zeichen")} kannst du schon`:"Mit dem Finger oder Stift"; }
/* kleine Vorschau eines Zeichens */
function schMini(it){ const V=schVorlage(it), d=V.S.map(s=>`<path d="${s.punkt?s.d+"h.01":s.d}" transform="translate(${s.dx} 0)"${s.punkt?' class="pkt"':""}/>`).join(""); return `<svg class="schmini" viewBox="-10 -30 ${V.w+20} 190" aria-hidden="true">${d}</svg>`; }
function renderSchreiben(){ const P=ensureRewards(prof()); if(!P) return; SCH=null; stopSpeech(); document.body.classList.remove("ingame"); const scr=$("scr-schreiben"); scr.innerHTML=""; scr.append(topBar(P),pageHead("✏️ Schreiben","schreiben",zuLernen)); if(!SCHG) SCHG="klein"; const N=schNaechste(P,SCHG,SCHG==="wort"?2:SCHG==="schwung"?3:4);
  const h=el("div","card schkopf"); if(P.grade!==0){ const a=el("div","segbtns schart"); a.setAttribute("role","group"); a.setAttribute("aria-label","Schrift"); [["","Druckschrift"],["s","Schreibschrift"]].forEach(([k,n])=>{ const x=el("button",schArt(P)===k?"on":"",n); x.setAttribute("aria-pressed",schArt(P)===k); x.onclick=()=>{ if(k) P.schart=k; else delete P.schart; save(); renderSchreiben(); }; a.appendChild(x); }); h.appendChild(a); }
  const b=el("button","bigbtn go",`${sym("play",1)}<b>Schreiben üben</b>`); b.insertAdjacentHTML("beforeend",`<span class="schvor">${N.map(schMini).join("")}</span>`); b.setAttribute("aria-label","Schreiben üben: "+N.map(schName).join(", ")); b.onclick=()=>schStart(P,N); h.appendChild(b);
  const s=el("div","segbtns schseg"); SCH_GR.forEach(([k,n])=>{ const x=el("button",SCHG===k?"on":"",n); x.setAttribute("aria-pressed",SCHG===k); x.onclick=()=>{ SCHG=k; renderSchreiben(); }; s.appendChild(x); }); h.appendChild(s);
  const g=el("div","schgrid"+(SCHG==="wort"||SCHG==="schwung"?" breit":"")); schListe(P,SCHG).forEach(it=>{ const l=schStufe(P,it), x=el("button","schk s"+l,`${schMini(it)}<span class="schst" aria-hidden="true">${[1,2,3].map(i=>`<i class="${l>=i?"on":""}"></i>`).join("")}</span>`); x.setAttribute("aria-label",schName(it)+", "+["noch neu","nachgespurt","allein geschafft","sitzt"][l]); x.onclick=()=>schStart(P,[it]); g.appendChild(x); }); h.appendChild(g); scr.appendChild(h); showScreen("schreiben"); }
const schName=it=>it.s!=null?SCHWUNG[it.s][0]:it.wort||(/\d/.test(it.k)?SCH_ZW[it.k]:(it.f?"Schreibschrift, ":"")+(it.k===it.k.toLowerCase()?"kleines "+it.k:"großes "+it.k));
/* [Bild, Satz zum Vorlesen, Satz zum Zeigen, Sprache] */
function schWort(it){ if(it.s!=null) return ["",SCHWUNG[it.s][0],SCHWUNG[it.s][0]]; if(it.wort) return ["",it.wort,it.ich?"Dein Name":it.wort,it.wort==="Le chat"?"fr-FR":"de-DE"]; if(/\d/.test(it.k)) return ["",SCH_ZW[it.k],SCH_ZW[it.k]];
  const A=ANLAUT[it.k.toUpperCase()]; if(it.k==="ß") return ["🦶","Eszett, wie in Fuß","ß wie in Fuß"]; if("éèêëàç".includes(it.k)) return ["🇫🇷","",{"é":"é wie in l'école","è":"è wie in la mère","ê":"ê wie in la fête","ë":"ë wie in Noël","à":"à wie in à la maison","ç":"ç wie in le garçon"}[it.k],"fr-FR",{"é":"école","è":"mère","ê":"fête","ë":"Noël","à":"à la maison","ç":"garçon"}[it.k]];
  return A?[A[1],/^[QX]$/.test(it.k.toUpperCase())?A[0]:`${it.k.toUpperCase()} wie ${A[0]}`,`${it.k} wie ${A[0]}`]:["",it.k,it.k]; }
function schSag(it){ const W=schWort(it); if(ST.settings.sound==="an") speak(W[4]||W[1],W[3]||"de-DE"); }
function schStart(P,L){ SCH={P,L,i:0,coins:0,fehler:0,auf:[]}; document.body.classList.add("ingame"); showScreen("schreiben"); schItem(); }
function schFarbe(it){ return /\d/.test(it.k||"")?SUBJ.ma.hex:it.wort==="Le chat"||"éèêëàç".includes(it.k||"-")?SUBJ.fr.hex:SUBJ.de.hex; }
function schItem(){ const S=SCH; if(!S) return; const {P}=S, it=S.L[S.i], scr=$("scr-schreiben"); if(!it) return schFertig(); scr.innerHTML=""; const top=el("div","gametop"), x=el("button","quit","✕"); x.setAttribute("aria-label","Aufhören"); x.onclick=()=>{ save(); renderSchreiben(); };
  const pr=el("div","progress kkprog",`<i style="width:${Math.round(S.i/S.L.length*100)}%"></i>`); pr.setAttribute("aria-label",`${S.i} von ${S.L.length} geschafft`); const co=el("span","pill coins","🪙 "+P.coins); top.append(x,pr,co); scr.appendChild(top);
  const W=schWort(it), c=el("div","card schkarte"), k=el("div","schtitel"), sp=el("button","spk","🔊"), t=el("p","schsatz"); sp.setAttribute("aria-label","Vorlesen"); sp.onclick=()=>schSag(it); k.append(sp,el("b","",esc(W[2]))); if(W[0]&&W[0]!=="🇫🇷") k.insertAdjacentHTML("beforeend",`<span class="schbild">${tierBild(W[0])}</span>`); t.setAttribute("role","status"); c.append(k,t); const box=el("div","schbox"); c.appendChild(box); scr.appendChild(c);
  const l=schStufe(P,it), wege=it.wort||it.s!=null?["spur"]:l>=2?["allein"]:["spur","allein"], TXT={spur:"Fahr die Linie nach. Fang beim Punkt an.",allein:"Jetzt allein! Schreib es ohne Hilfe."}; let w=0, patzer=0, nachspur=false;
  const zeigText=()=>{ t.textContent=TXT[wege[w]]; t.classList.remove("rot"); if(ST.settings.autoread==="an"&&ST.settings.sound==="an") speak(TXT[wege[w]]); };
  const B=schBrett(box,{it,stufe:wege[0],farbe:schFarbe(it),hinweis:x=>{ t.textContent=x; t.classList.add("rot"); if(ST.settings.autoread==="an") speak(x); },fertig:f=>{ if(SCH!==S||S.L[S.i]!==it) return; if(wege[w]==="allein") patzer+=f;
      if(wege[w]==="allein"&&f>=2&&!nachspur){ nachspur=true; wege.push("spur"); } w++; if(w<wege.length){ B.stufe(wege[w]); zeigText(); return; } gut(); }});
  const gut=()=>{ const [alt,st]=schStand(P,it,patzer,nachspur); if(st>alt){ earn(P,1); S.coins++; co.textContent="🪙 "+P.coins; } S.fehler+=patzer; S.auf.push([it,alt,st]);
    if(P.pet) petLearn(P,{sub:/\d/.test(it.k||"")?"ma":"de",skill:"u_de"},nachspur?2:0,true,{}); save(); SFX.ok(); const p=PRAISE[Math.floor(Math.random()*PRAISE.length)]; t.textContent=p; t.classList.remove("rot"); t.classList.add("gruen"); if(ST.settings.sound==="an") schSag(it); setTimeout(()=>{ if(SCH===S){ S.i++; schItem(); } },it.wort?1500:1200); };
  const u=el("div","schunten"), z=el("button","softbtn","👀 Zeig es mir"), r=el("button","softbtn","↺ Neu"); z.onclick=()=>B.vormachen(); r.onclick=()=>B.neu(); u.append(z,r); c.appendChild(u);
  if(l===0){ t.textContent="Schau erst zu."; if(ST.settings.autoread==="an") schSag(it); B.vormachen(zeigText); } else zeigText(); }
function schFertig(){ const S=SCH, P=S.P, scr=$("scr-schreiben"); SCH=null; document.body.classList.remove("ingame"); const b0=lebLohn(P,"schreiben",5); save(); scr.innerHTML=""; scr.appendChild(topBar(P)); const c=el("div","card schende"); c.innerHTML=`<h2>${S.fehler?"Gut geübt!":"Wunderschön geschrieben!"}</h2><div class="schgrid">${S.auf.map(([it,,n])=>`<span class="schk s${n}${it.wort||it.s!=null?" lang":""}">${schMini(it)}<span class="schst">${[1,2,3].map(i=>`<i class="${n>=i?"on":""}"></i>`).join("")}</span></span>`).join("")}</div><p>${S.coins+b0?`<b>+${S.coins+b0} Münzen.</b> `:""}${S.auf.some(a=>a[2]===2)?"Schreib dieselben Zeichen morgen noch einmal, dann sitzen sie.":""}</p>`;
  const w=el("button","bigbtn go",`${sym("play",1)}<b>Noch mehr schreiben</b>`), f=el("button","softbtn","Fertig"); w.onclick=()=>schStart(P,schNaechste(P,SCHG||"klein",SCHG==="wort"?2:4)); f.onclick=renderSchreiben; c.append(w,f); scr.appendChild(c); SFX.win(); showScreen("schreiben"); window.scrollTo(0,0); }

/* ---------- In der Tagesrunde: Klasse 1 und 2 ---------- */
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
  TIPS_MORE.d_schreib="Fang beim Punkt an und schreib langsam in einem Zug.";
  skill({id:"d_schreib",sub:"de",name:"Buchstaben schreiben",g:[1,2],gen(R,c){ const gr=R()<(c.g===1?.6:.45)?"klein":"gross", L=[...SCHREIBWEG[gr]], k=R.pick(L.slice(0,c.lv===0&&c.g===1?14:L.length)), W=schWort({k}); return {kind:"schreib",q:"Schreib den Buchstaben mit dem Finger.",say:`Schreib den Buchstaben ${W[1]}.`,it:{k},ans:k,key:"schreib "+k,satz:W[2],bild:W[0]}; }});
});
function schAufgabe(t,A,card){ const k=el("div","schtitel"); k.append(el("b","",esc(t.satz))); if(t.bild) k.insertAdjacentHTML("beforeend",`<span class="schbild">${tierBild(t.bild)}</span>`); const box=el("div","schbox"), P=RUN.P, it=P.grade>=2&&schArt(P)?{...t.it,f:"s"}:t.it, l=schStufe(P,it), W=l>=2?["allein"]:["spur","allein"]; let w=0, n=0; card.append(k,box);
    const B=schBrett(box,{it,stufe:W[0],farbe:SUBJ.de.hex,hinweis:x=>{ if(A.fb&&!A.done){ A.fb.className="feedback m1"; A.fb.textContent=x; } },fertig:f=>{ if(!RUN||RUN.task!==t||A.done) return; n+=W[w]==="allein"?f:0; w++; if(w<W.length){ B.stufe(W[w]); A.fb.className="feedback"; A.fb.textContent="Jetzt allein, ohne Hilfe."; return; } A.miss=n>=2?1:0; schStand(P,it,n,false); A.good(); }});
    const z=el("button","softbtn schzeig","👀 Zeig es mir"); z.onclick=()=>{ if(!A.done) B.vormachen(); }; card.append(z); }
