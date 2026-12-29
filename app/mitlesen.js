/* Mitlesen: zeigt beim Vorlesen, was gerade gesprochen wird. Läuft im Lern-Zoo, in „Lesen“ und im Klavierunterricht.
   Woher die App weiß, welches Wort dran ist:
     Gerätestimme  Das Gerät meldet jedes Wort (Ereignis „boundary“). Meldet es nichts, wird nur der Satz markiert.
     Tondatei      (Home Assistant, Stimme auf dem Gerät) Dort gibt es keine Wortzeiten. Die App sucht die Sprechpausen im Ton, legt sie auf
                   die Satzzeichen und verteilt die Wörter dazwischen nach ihrer Länge (zeiten). Passt das nicht zusammen, wird nur der Satz markiert.
   Gemalt wird mit der CSS Custom Highlight API: der Text selbst wird nicht verändert. Ohne sie (iPad vor iOS 17.2) wird das ganze Feld markiert.
   Wörter, die gesprochen, aber nicht zu sehen sind (Hör-Aufgaben), bleiben ohne Marke, damit sie die Lösung nicht verraten. */
"use strict";
const ML=(()=>{
  /* ---------- Rechnen, ohne Seite (tools/mitlesen-pruefen.mjs) ---------- */
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u00ad]/g,"").replace(/ß/g,"ss").replace(/œ/g,"oe").replace(/[’‘]/g,"'");
  /* Wörter, Zahlen und Rechenzeichen mit Stelle im Text; p: Satzzeichen danach (0 keins, 1 Komma, 2 Satzende) */
  const WORT=/\d+(?:[.,]\d+)*|\p{L}[\p{L}\p{M}\u00ad]*(?:['’‘\-][\p{L}\p{M}\u00ad]+)*['’‘]?|_+|[+=<>×÷·:%€°□…−]/gu;
  function woerter(t){ t=String(t); const L=[...t.matchAll(WORT)].map(m=>({a:m.index,b:m.index+m[0].length,t:m[0],n:norm(m[0]),p:0})).filter(w=>w.t!==":"&&w.t!=="…"||/\d\s*$/.test(t.slice(0,w.a))&&/^\s*\d/.test(t.slice(w.b))); L.forEach((w,i)=>{ const z=t.slice(w.b,i+1<L.length?L[i+1].a:t.length); w.p=/[.!?…:]/.test(z)?2:/[,;–()]/.test(z)?1:0; }); return L; }
  /* Lautstärke in Schritten von 10 ms */
  function huelle(x,rate){ const h=Math.round(rate/100), n=Math.floor(x.length/h), e=new Float32Array(n); for(let i=0;i<n;i++){ let s=0; for(let k=i*h;k<(i+1)*h;k++) s+=x[k]*x[k]; e[i]=Math.sqrt(s/h); } return e; }
  function pausen(e){ const s=[...e].sort((a,b)=>a-b), laut=s[Math.floor(s.length*.95)]||0, g=Math.max(laut*.045,(s[Math.floor(s.length*.03)]||0)*2.2); let a=0,b=e.length-1; while(a<b&&e[a]<g) a++; while(b>a&&e[b]<g) b--; const P=[]; for(let i=a;i<=b;i++) if(e[i]<g){ let j=i; while(j<=b&&e[j]<g) j++; if(j-i>=9) P.push([i/100,j/100]); i=j; } return {von:a/100,bis:(b+1)/100,P}; }
  /* Beginn jedes Wortes in Sekunden. W: Wörter mit g (Gewicht) und p (Satzzeichen danach: 0, 1 Komma, 2 Satzende). null, wenn es nicht passt. */
  function zeiten(W,{von,bis,P}){ const n=W.length; if(!n||bis-von<.08) return null; const S=[0]; W.forEach(w=>S.push(S[S.length-1]+w.g)); const still=P.reduce((a,p)=>a+p[1]-p[0],0), r=(bis-von-still)/S[n]; if(!(r>0)) return null;
    /* best[j][i]: Pause j liegt vor Wort i. Kosten: falsche Länge der Strecke, Pause ohne Satzzeichen, übergangene lange Pause */
    const Q=[[von,von],...P,[bis,bis]], m=Q.length, K=Q.map(()=>new Float64Array(n+1).fill(1e9)), Z=Q.map(()=>[]); K[0][0]=0;
    for(let j=1;j<m;j++) for(let i=j===m-1?n:1;i<=(j===m-1?n:n-1);i++) for(let v=0,weg=0;v<j;v++){ weg=0; let pz=0; for(let k=v+1;k<j;k++){ const d=Q[k][1]-Q[k][0]; weg+=Math.max(0,d-.07)*6; pz+=d; }
      for(let h=0;h<i;h++){ if(K[v][h]>=1e9) continue; const soll=(S[i]-S[h])*r, ist=Q[j][0]-Q[v][1]-pz, d=Q[j][1]-Q[j][0], p=W[i-1].p; let ohne=0; for(let k=h;k<i-1;k++) if(W[k].p===2) ohne+=.9; else if(W[k].p) ohne+=.12;
        const c=K[v][h]+Math.pow(ist-soll,2)/(.02+soll*.05)+weg+ohne+(j===m-1?0:p===2?0:p===1?.05:.35+d*1.5); if(c<K[j][i]){ K[j][i]=c; Z[j][i]=[v,h]; } } }
    const T=new Array(n); let j=m-1,i=n; if(K[j][i]>=1e9) return null; while(j>0){ const [v,h]=Z[j][i], a=Q[v][1], b=Q[j][0], q=(b-a)/(S[i]-S[h]); for(let k=h;k<i;k++) T[k]=a+(S[k]-S[h])*q; j=v; i=h; }
    return T; }
  const gewicht=t=>{ const s=t.replace(/[^\p{L}\p{N}]/gu,""); return s.length?1.6+s.length:/[+=<>×÷·:%€°−]/.test(t)?6:.4; };
  /* Anders gesprochen als geschrieben? Nur Zahlen, Zeichen, Einheiten und Lücken, sonst lieber keine Marke als eine falsche */
  const passt=(W,D)=>D.length<=4&&W.length<=8&&D.every(d=>/^(\d.*|[^\p{L}\d]+|k|min|h|s|t|k?g|m?l|[cmk]?m|ct)$/u.test(d.n))&&D.some(d=>/_|□|…/.test(d.n))===W.some(w=>/^(lucke|und)$/.test(w.n))&&!(W.some(w=>/^\d/.test(w.n))&&D.some(d=>/^\d/.test(d.n))&&!W.some(w=>/^(vor|nach|halb|viertel|uhr)$/.test(w.n)));
  const ZEICHENWORT=/^(geteilt|durch|mal|plus|minus|gleich|lucke|kelvin|euro|cent|prozent|grad)$/;   // stehen meist als Zeichen da, zählen beim Suchen nicht als fehlend
  /* Gesprochene Wörter W den sichtbaren D zuordnen: die Stelle auf der Seite, an der die meisten Wörter in derselben Reihenfolge stehen.
     Ergebnis je Wort [von,bis] in D oder null. „geteilt durch“ gehört zum Zeichen „:“, „fünf vor zwei“ zur Uhrzeit „1:55“. */
  function zuordnen(W,D){ const n=W.length,m=D.length, wert=(a,b)=>a.n===b.n?1+Math.min(5,a.n.length)*.4:a.n.length>4&&b.n.length>4&&(a.n.startsWith(b.n)||b.n.startsWith(a.n))?1:-1.2; if(!n||!m) return null;
    const B=m+1, K=new Float32Array((n+1)*B), R=new Uint8Array((n+1)*B); let top=0, ti=0, tj=0; for(let i=1;i<=n;i++) for(let j=1;j<=m;j++){ const d=K[(i-1)*B+j-1]+wert(W[i-1],D[j-1]), o=K[(i-1)*B+j]-.4, l=K[i*B+j-1]-.4-(D[j-1].br?.5:0); let v=0,r=0; if(d>v){ v=d; r=1; } if(o>v){ v=o; r=2; } if(l>v){ v=l; r=3; } K[i*B+j]=v; R[i*B+j]=r; if(v>top+1e-4){ top=v; ti=i; tj=j; } }
    const paar=new Array(n).fill(-1); let i=ti,j=tj,da=0; while(i>0&&j>0&&R[i*B+j]){ const r=R[i*B+j]; if(r===1){ i--; j--; if(wert(W[i],D[j])>0){ paar[i]=j; da+=gewicht(W[i].t); } } else if(r===2) i--; else j--; }
    const alle=W.reduce((a,w,k)=>a+(paar[k]<0&&ZEICHENWORT.test(w.n)?0:gewicht(w.t)),0); if(da<alle*(n<3?.8:.5)) return null;
    const Z=new Array(n).fill(null); for(let a=0;a<n;a++) if(paar[a]>=0) Z[a]=[paar[a],paar[a]];
    /* Lücken zwischen zwei sicheren Wörtern, dazu Anfang und Ende in derselben Zeile */
    for(let a=0;a<n;a++) if(!Z[a]){ let b=a; while(b<n&&!Z[b]) b++; const vor=a?Z[a-1][1]:-1, nach=b<n?Z[b][0]:-1; let v=vor+1, h=nach-1; if(a&&b===n){ h=vor; while(h+1<m&&!D[h+1].br&&h-vor<b-a) h++; } else if(!a){ v=nach; while(v>0&&!D[v].br&&nach-v<b) v--; } if(v<=h&&passt(W.slice(a,b),D.slice(v,h+1))) for(let k=a;k<b;k++) Z[k]=b-a===h-v+1?[v+k-a,v+k-a]:[v,h]; for(let k=a;k<b;k++) if(!Z[k]) Z[k]=0; a=b-1; }
    return Z.map(x=>x||null); }

  /* ---------- Auf der Seite ---------- */
  const OK=typeof CSS!=="undefined"&&!!CSS.highlights&&typeof Highlight!=="undefined";
  let AKT=null, FELD=null;
  const NIE="svg,script,style,button,[role=button],.opt,.tile,.dchip,.mitem,.ospk,.softbtn,.subtag,.taskhead,.katex,.navbar,[aria-hidden=true]";
  const sichtbar=e=>e.checkVisibility?e.checkVisibility({visibilityProperty:true,checkVisibilityCSS:true}):e.getClientRects().length>0&&getComputedStyle(e).visibility!=="hidden";
  /* Sichtbarer Text unter einem Element als Wörter, auch wenn ein Wort aus mehreren Teilen besteht (gefärbte Silben) */
  function text(wurzel,ziel){ const L=[]; let t="",N=[],vor=null; const art=new Map(), block=e=>{ while(e&&e!==wurzel){ let a=art.get(e); if(a===undefined){ a=/^(inline|contents|ruby)/.test(getComputedStyle(e).display)&&getComputedStyle(e).display!=="inline-flex"; art.set(e,a); } if(!a) return e; e=e.parentElement; } return wurzel; };
    const los=()=>{ if(t.trim()) woerter(t).forEach((w,k)=>{ const ort=(p,ende)=>{ for(const [n,a] of N) if(ende?p<=a+n.length&&p>a:p<a+n.length&&p>=a) return [n,p-a]; }; const a=ort(w.a),b=ort(w.b,1); if(a&&b){ w.o=[a,b]; w.br=!k; L.push(w); } }); t=""; N=[]; };
    const g=document.createTreeWalker(wurzel,5,{acceptNode:n=>{ if(n.nodeType===3) return 1; if(n.nodeName==="BR") return 1; if(n.matches(ziel?".ospk,svg,script,style":NIE)) return 2; return sichtbar(n)?3:2; }});
    while(g.nextNode()){ const n=g.currentNode; if(n.nodeType!==3){ los(); continue; } if(!n.length) continue; const b=block(n.parentElement); if(b!==vor){ los(); vor=b; } N.push([n,t.length]); t+=n.data; } los(); return L; }
  function orte(){ const d=document, L=[], zu=e=>{ if(e&&!L.includes(e)) L.push(e); }; zu(d.querySelector("#toast.show,#toast.da")); [...d.querySelectorAll(".overlay,.unten")].reverse().forEach(zu); zu(d.querySelector(".z3")); zu(d.querySelector(".screen.active")); zu(d.body); return L; }
  const bereich=(D,v,h)=>{ const r=document.createRange(); r.setStart(...D[v].o[0]); r.setEnd(...D[h].o[1]); return r; };
  function feld(e){ if(FELD===e) return; if(FELD) FELD.classList.remove("ml-feld"); FELD=e||null; if(e) e.classList.add("ml-feld"); }
  function weg(){ AKT=null; feld(null); if(OK){ CSS.highlights.delete("ml-wort"); CSS.highlights.delete("ml-satz"); } }
  /* Text T suchen. T: {tx,ziel,grob} grob = Funktion: Feld, das gilt, wenn anders gesprochen wird, als es dasteht. ziel = Element oder Funktion, die es liefert (Antwortfeld); ohne ziel wird auf der Seite gesucht, nie in Antworten */
  function suche(T){ T.mal=(T.mal||0)+1; T.D=T.Z=null; T.W=T.W||woerter(T.tx); const z=typeof T.ziel==="function"?T.ziel():T.ziel; T.e=z&&z.isConnected?z:null; if(T.ziel&&!T.e) return; for(const o of T.e?[T.e]:orte()){ const D=text(o,!!T.e), Z=zuordnen(T.W,D); if(Z){ T.D=D; T.Z=Z; return; } } }
  const noch=T=>T.Z?T.D[0].o[0][0].isConnected&&T.D[T.D.length-1].o[0][0].isConnected:T.e?T.e.isConnected:false;
  /* Wort k von T zeigen, k<0: nur den Teil von a bis b (Satz ohne Wortzeiten) */
  function zeig(T,k,a,b){ if(AKT===T&&T.k===k&&T.ab===a&&noch(T)) return; if(!noch(T)&&(T.mal||0)<6) suche(T); AKT=T; T.k=k; T.ab=a;
    const knopf=T.e&&T.e.matches("button,.opt,.tile,.dchip,.mitem,.wahl,[role=button]")?T.e:null; if(!T.Z){ const g=!knopf&&T.grob&&T.grob(); if(OK){ CSS.highlights.delete("ml-wort"); CSS.highlights.delete("ml-satz"); if(g&&!g.matches(".readbox")){ const x=document.createRange(); x.selectNodeContents(g); CSS.highlights.set("ml-satz",new Highlight(x)); return feld(null); } } return feld(knopf||g||null); }
    let v=k,h=k; if(k>=0){ while(v>0&&T.W[v-1].p!==2) v--; while(h<T.W.length-1&&T.W[h].p!==2) h++; } else { v=T.W.findIndex(w=>w.b>a); h=T.W.length-1; while(h>v&&T.W[h].a>=b) h--; if(v<0) return; }
    let x=1e9,y=-1; for(let i=v;i<=h;i++) if(T.Z[i]){ x=Math.min(x,T.Z[i][0]); y=Math.max(y,T.Z[i][1]); }
    if(!OK){ const n=y>=0&&T.D[x].o[0][0].parentElement; return feld(knopf||(n&&n.closest("p,li,h1,h2,h3,.bubble,.show,.midtxt,.soltip,.solexpl,.readbox,div"))||null); }
    feld(knopf); if(y>=0) CSS.highlights.set("ml-satz",new Highlight(bereich(T.D,x,y))); else CSS.highlights.delete("ml-satz");
    const w=k>=0&&T.Z[k]; if(w){ const H=new Highlight(bereich(T.D,...w)); H.priority=1; CSS.highlights.set("ml-wort",H); } else CSS.highlights.delete("ml-wort"); }

  /* ---------- Gerätestimme ---------- */
  const STUMM=new Set(), REDET=new Set(); let HALT=[];
  /* Meldet die Stimme keine Wörter, lange Texte satzweise sprechen lassen, damit wenigstens der Satz stimmt */
  function teile(L,key){ if(!(STUMM.has(key)||/Android/.test(navigator.userAgent)&&!REDET.has(key))) return L; const O=[]; L.forEach(([tx,l,T,o])=>{ const W=woerter(tx); let a=0; W.forEach((w,i)=>{ if(w.p===2&&i<W.length-1&&W[i+1].a-a>14){ const e=W[i+1].a; O.push([tx.slice(a,e).trim(),l,T,(o||0)+a+(tx.slice(a).length-tx.slice(a).trimStart().length)]); a=e; } }); O.push([tx.slice(a).trim(),l,T,(o||0)+a]); }); return O; }
  function geraet(u,T,o,gilt,key){ o=o||0; const n=u.text.length; let k=0; HALT.push(u); if(HALT.length>80) HALT=HALT.slice(-60); const an=()=>{ if(gilt()&&!k) zeig(T,-1,o,o+n); };
    u.addEventListener("start",an); u.addEventListener("boundary",e=>{ if(!gilt()||e.name==="sentence") return; T.W=T.W||woerter(T.tx); const c=o+(e.charIndex||0); let i=-1; T.W.forEach((w,j)=>{ if(w.a<=c&&w.a>=o) i=j; }); if(!k++) REDET.add(key); if(i>=0) zeig(T,i); });
    u.addEventListener("end",()=>{ if(!k&&woerter(u.text).length>3) STUMM.add(key); if(gilt()&&AKT===T) weg(); }); }

  /* ---------- Tondatei ---------- */
  const VORAUS=.05, MESS=new Map();   // die Marke darf dem Ohr ein wenig voraus sein
  /* Wortzeiten für ein Stück Text ab Stelle o; wort(t) schreibt Zahlen aus, damit „1998“ so viel Zeit bekommt, wie es braucht */
  function messen(url,T,o,n,wort){ const id=url+"|"+o; if(MESS.has(id)) return MESS.get(id); const p=(async()=>{ const C=window.OfflineAudioContext||window.webkitOfflineAudioContext; if(!C) return null; const b=await (await fetch(url)).arrayBuffer(), A=await new C(1,1,22050).decodeAudioData(b); T.W=T.W||woerter(T.tx); const I=[]; T.W.forEach((w,i)=>{ if(w.a>=o&&w.a<o+n) I.push(i); }); if(!I.length||I.length>140) return null; const Z=zeiten(I.map(i=>({g:gewicht(wort?wort(T.W[i].t):T.W[i].t),p:T.W[i].p})),pausen(huelle(A.getChannelData(0),A.sampleRate))); return Z&&{I,Z}; })().catch(()=>null); MESS.set(id,p); if(MESS.size>60) MESS.delete(MESS.keys().next().value); return p; }
  function ton(audio,url,T,o,n,gilt,wort){ let M=null; messen(url,T,o,n,wort).then(m=>{ M=m; }); zeig(T,-1,o,o+n); const lauf=()=>{ if(!gilt()||audio.src!==url) return; if(M&&!audio.paused){ const t=audio.currentTime+VORAUS; let i=0; while(i+1<M.Z.length&&M.Z[i+1]<=t) i++; zeig(T,M.I[i]); } if(!audio.ended) requestAnimationFrame(lauf); }; requestAnimationFrame(lauf); }
  return {norm,woerter,huelle,pausen,zeiten,gewicht,zuordnen,zeig,weg,teile,geraet,messen,ton,suche,OK};
})();
if(typeof module!=="undefined") module.exports=ML;
