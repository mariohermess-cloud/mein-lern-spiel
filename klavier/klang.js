/* Klavier: Der Klang. Klaviertöne aus Aufnahmen (klang/, Salamander Grand Piano, CC BY 3.0), die Begleitband ist komplett im Programm erzeugt.
   Alles wird um KL.verst Cent verschoben, damit die App zum gemessenen Klavier passt. */
(function(){
"use strict";
let ctx=null, haupt, busP, busB, busK, tiefB, hall, proben={}, laden=null, ref, lebende=new Set();
const DA=[33,36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81,84,87,90,93,96], hz=m=>440*Math.pow(2,(m-69)/12+KL.verst/1200);
const KL=window.KL={verst:0, band:.8, get ctx(){ return ctx; }, jetzt(){ return ctx?ctx.currentTime:0; }};

/* Muss aus einem Fingertipp heraus aufgerufen werden, sonst bleibt iOS stumm */
KL.an=function(){ if(!ctx){ ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}); bau(); try{ if(navigator.audioSession&&navigator.audioSession.type==="auto") navigator.audioSession.type="playback"; }catch(e){} } if(ctx.state!=="running") ctx.resume().catch(()=>{}); return laden||(laden=ladeProben()); };
function bau(){ const c=ctx.createDynamicsCompressor(); c.threshold.value=-14; c.ratio.value=3; c.attack.value=.004; c.release.value=.2; haupt=ctx.createGain(); haupt.gain.value=.8; haupt.connect(c); c.connect(ctx.destination); ref=ctx.createAnalyser(); ref.fftSize=32768; c.connect(ref);
  busP=ctx.createGain(); busP.gain.value=2.6; busP.connect(haupt); busB=ctx.createGain(); busB.gain.value=KL.band*regler; tiefB=ctx.createBiquadFilter(); tiefB.type="lowpass"; tiefB.frequency.value=16000; const t2=ctx.createBiquadFilter(); t2.type="lowpass"; t2.frequency.value=16000; KL._t2=t2; busB.connect(tiefB); tiefB.connect(t2); t2.connect(haupt); busK=ctx.createGain(); busK.gain.value=.7; busK.connect(haupt);
  hall=ctx.createConvolver(); hall.buffer=raum(1.9); const hg=ctx.createGain(); hg.gain.value=.32; hall.connect(hg); hg.connect(t2); const hp=ctx.createGain(); hp.gain.value=.10; busP.connect(hp); const h2=ctx.createConvolver(); h2.buffer=raum(1.3); hp.connect(h2); h2.connect(haupt); }
function raum(s){ const n=Math.floor(ctx.sampleRate*s), b=ctx.createBuffer(2,n,ctx.sampleRate); for(let c=0;c<2;c++){ const d=b.getChannelData(c); let l=0; for(let i=0;i<n;i++){ const x=(Math.random()*2-1)*Math.pow(1-i/n,2.6); l+=(x-l)*(.75-.55*i/n); d[i]=l; } } return b; }
function ladeProben(){ const mal=k=>fetch("klang/"+k+".mp3").then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); }).then(b=>new Promise((ja,nein)=>ctx.decodeAudioData(b,ja,nein))).then(b=>{ proben[k]=b; }).catch(()=>{});
  const erst=[48,54,60,66,72]; const da=Promise.all(erst.map(mal)).then(()=>{ KL.bereit=true; DA.filter(k=>!erst.includes(k)).forEach(mal); }); /* bei schlechtem Netz nach 5 s ohne Aufnahmen loslegen */ return Promise.race([da,new Promise(r=>setTimeout(r,5000))]); }
/* Was die App gerade selbst spielt, damit das Ohr es abziehen kann */
KL.selbst=buf=>{ if(ref) ref.getFloatTimeDomainData(buf); };
KL.bandLaut=v=>{ KL.band=v; if(busB) busB.gain.setTargetAtTime(v*regler,ctx.currentTime,.05); };
/* Übertönt die Band das echte Klavier, wird sie von selbst leiser */
let regler=1; /* 1 = volle Lautstärke */ KL.bandRegler=f=>{ regler=Math.max(.25,Math.min(1,regler*f)); if(busB) busB.gain.setTargetAtTime(KL.band*regler,ctx.currentTime,.6); return regler; };
/* Hört das Mikrofon mit und spielt die Band aus dem Lautsprecher, wird sie dunkel gefiltert: Die Erkennung achtet dann nur auf die hellen Obertöne des Klaviers. */
KL.dunkel=an=>{ if(!ctx) return; KL.bandRegler(an?(regler===1?.6:1):1/regler); const f=an?430:16000; tiefB.frequency.setTargetAtTime(f,ctx.currentTime,.03); KL._t2.frequency.setTargetAtTime(f,ctx.currentTime,.03); };
const merk=(q,ende)=>{ lebende.add(q); q.onended=()=>lebende.delete(q); if(ende!=null) q.stop(ende); };
KL.still=function(){ if(!ctx) return; const t=ctx.currentTime; lebende.forEach(q=>{ try{ if(q._g){ q._g.gain.cancelScheduledValues(t); q._g.gain.setTargetAtTime(0,t,.05); } q.stop(t+.3); }catch(e){} }); lebende.clear(); };

/* ---- Klavierton ---- */
KL.ton=function(m,t,dauer,vel){ if(!ctx) return null; t=Math.max(t||0,ctx.currentTime); vel=vel==null?.7:vel; let k=null; Object.keys(proben).forEach(x=>{ if(k==null||Math.abs(x-m)<Math.abs(k-m)) k=+x; }); const g=ctx.createGain(); g.connect(busP); let q;
  if(k==null||Math.abs(k-m)>9){ q=ctx.createOscillator(); q.type="triangle"; q.frequency.value=hz(m); g.gain.setValueAtTime(vel*.16,t); g.gain.setTargetAtTime(0,t+.01,.7); q.connect(g); }
  else { q=ctx.createBufferSource(); q.buffer=proben[k]; q.playbackRate.value=Math.pow(2,(m-k)/12+KL.verst/1200); const f=ctx.createBiquadFilter(); f.type="lowpass"; f.frequency.value=900+vel*vel*13000; q.connect(f); f.connect(g); g.gain.setValueAtTime(vel,t); }
  q._g=g; q.start(t); const ende=dauer==null?null:t+Math.max(.08,dauer); if(ende!=null){ g.gain.setValueAtTime(vel,ende); g.gain.setTargetAtTime(0,ende,m<55?.13:.09); merk(q,ende+.8); } else merk(q);
  return {los(){ const j=ctx.currentTime; g.gain.cancelScheduledValues(j); g.gain.setValueAtTime(vel,j); g.gain.setTargetAtTime(0,j,.09); try{ q.stop(j+.7); }catch(e){} }}; };

/* ---- Instrumente der Band ---- */
let rausch=null; const noise=()=>{ if(!rausch){ rausch=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate); const d=rausch.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; } const s=ctx.createBufferSource(); s.buffer=rausch; s.loop=true; return s; };
const SAITE={}; function saite(m){ if(SAITE[m]) return SAITE[m]; const sr=ctx.sampleRate, f=440*Math.pow(2,(m-69)/12), n=Math.floor(sr*2.2), P=sr/f, L=Math.floor(P-.5), fr=P-.5-L, b=ctx.createBuffer(1,n,sr), d=b.getChannelData(0), z=new Float32Array(L+2); let v=0; for(let i=0;i<=L+1;i++){ const x=Math.random()*2-1; v+=(x-v)*.45; z[i]=v; }   // gezupfte Saite (Karplus-Strong)
  let p=0, last=0; const N=L+1; for(let i=0;i<n;i++){ const a=z[p], c=z[(p+1)%N], y=a+(c-a)*fr; d[i]=y; z[p]=(y*.5+last*.5)*.9965; last=y; p=(p+1)%N; } let mx=0; for(let i=0;i<n;i++) mx=Math.max(mx,Math.abs(d[i])); for(let i=0;i<n;i++) d[i]*=.8/mx*Math.min(1,(n-i)/4000); return SAITE[m]=b; }
const G=(v,ziel,hv)=>{ const g=ctx.createGain(); g.gain.value=v; g.connect(ziel||busB); if(hv){ const h=ctx.createGain(); h.gain.value=hv; g.connect(h); h.connect(hall); } return g; };
const INS={
  flaeche(m,t,d,v){ const g=G(0,busB,.8), f=ctx.createBiquadFilter(); f.type="lowpass"; f.frequency.setValueAtTime(500,t); f.frequency.linearRampToValueAtTime(1150,t+Math.min(d,1.2)); f.connect(g); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*.05,t+.35); g.gain.setValueAtTime(v*.05,t+Math.max(.36,d-.15)); g.gain.setTargetAtTime(0,t+Math.max(.37,d-.15),.25); [-7,0,6].forEach(c=>{ const o=ctx.createOscillator(); o.type="sawtooth"; o.frequency.value=hz(m); o.detune.value=c; o.connect(f); o._g=g; o.start(t); merk(o,t+d+1.4); }); },
  streicher(m,t,d,v){ const g=G(0,busB,.9), f=ctx.createBiquadFilter(); f.type="lowpass"; f.frequency.value=1900; f.Q.value=.4; f.connect(g); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*.055,t+.18); g.gain.setValueAtTime(v*.055,t+Math.max(.2,d-.1)); g.gain.setTargetAtTime(0,t+Math.max(.21,d-.1),.16); const l=ctx.createOscillator(), lg=ctx.createGain(); l.frequency.value=5.2; lg.gain.setValueAtTime(0,t); lg.gain.linearRampToValueAtTime(7,t+.7); l.connect(lg); l.start(t); merk(l,t+d+1); [-5,4,9].forEach(c=>{ const o=ctx.createOscillator(); o.type="sawtooth"; o.frequency.value=hz(m); o.detune.value=c; lg.connect(o.detune); o.connect(f); o._g=g; o.start(t); merk(o,t+d+1); }); },
  bass(m,t,d,v){ const g=G(0); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*.42,t+.012); g.gain.setTargetAtTime(v*.2,t+.03,.25); g.gain.setTargetAtTime(0,t+d*.92,.06); [["sine",1],["triangle",.35]].forEach(([ty,a])=>{ const o=ctx.createOscillator(), x=ctx.createGain(); x.gain.value=a; o.type=ty; o.frequency.value=hz(m); o.connect(x); x.connect(g); o._g=g; o.start(t); merk(o,t+d+.5); }); },
  zupf(m,t,d,v){ const g=G(v*.3,busB,.35), s=ctx.createBufferSource(); s.buffer=saite(m); s.playbackRate.value=Math.pow(2,KL.verst/1200); s.connect(g); s._g=g; s.start(t); g.gain.setValueAtTime(v*.3,t+d); g.gain.setTargetAtTime(0,t+d,.12); merk(s,t+d+.8); },
  glocke(m,t,d,v){ const g=G(0,busB,.7), o=ctx.createOscillator(), mo=ctx.createOscillator(), mg=ctx.createGain(); o.frequency.value=hz(m); mo.frequency.value=hz(m)*3.01; mg.gain.setValueAtTime(hz(m)*1.4*v,t); mg.gain.setTargetAtTime(0,t,.18); mo.connect(mg); mg.connect(o.frequency); o.connect(g); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*.14,t+.004); g.gain.setTargetAtTime(0,t+.01,.5); o._g=g; o.start(t); mo.start(t); merk(o,t+2.4); merk(mo,t+2.4); },
  epiano(m,t,d,v){ const g=G(0,busB,.4), o=ctx.createOscillator(), mo=ctx.createOscillator(), mg=ctx.createGain(); o.frequency.value=hz(m); mo.frequency.value=hz(m); mg.gain.setValueAtTime(hz(m)*1.1*v,t); mg.gain.setTargetAtTime(hz(m)*.12,t,.25); mo.connect(mg); mg.connect(o.frequency); o.connect(g); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*.13,t+.008); g.gain.setTargetAtTime(v*.05,t+.02,.6); g.gain.setTargetAtTime(0,t+d,.1); o._g=g; o.start(t); mo.start(t); merk(o,t+d+.8); merk(mo,t+d+.8); },
  trommel(m,t,d,v){ const g=G(0), o=ctx.createOscillator(); o.frequency.setValueAtTime(125,t); o.frequency.exponentialRampToValueAtTime(46,t+.09); g.gain.setValueAtTime(v*.62,t); g.gain.exponentialRampToValueAtTime(.001,t+.24); o.connect(g); o.start(t); merk(o,t+.26); },
  besen(m,t,d,v){ const g=G(0,busB,.2), s=noise(), f=ctx.createBiquadFilter(); f.type="bandpass"; f.frequency.value=2600; f.Q.value=.6; s.connect(f); f.connect(g); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*.15,t+.008); g.gain.setTargetAtTime(0,t+.012,.055); s.start(t); merk(s,t+.4); },
  rassel(m,t,d,v){ const g=G(0), s=noise(), f=ctx.createBiquadFilter(); f.type="highpass"; f.frequency.value=6800; s.connect(f); f.connect(g); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*.055,t+.012); g.gain.setTargetAtTime(0,t+.015,.025); s.start(t); merk(s,t+.2); },
  holz(m,t,d,v){ const g=G(0,busB,.25), o=ctx.createOscillator(); o.type="triangle"; o.frequency.setValueAtTime(1900,t); o.frequency.exponentialRampToValueAtTime(1250,t+.03); g.gain.setValueAtTime(v*.2,t); g.gain.exponentialRampToValueAtTime(.001,t+.07); o.connect(g); o.start(t); merk(o,t+.09); }
};
/* Hat die Band um diese Zeit selbst diesen Ton angeschlagen (gleich in welcher Oktave)? */
const gespielt=[]; KL.bandTon=(m,t)=>gespielt.some(([z,n])=>Math.abs(z-t)<.13&&(n-m)%12===0);
KL.spiel=function(e,t,dauer){ if(!ctx) return; t=Math.max(t,ctx.currentTime+.002); if(e.m){ gespielt.push([t,e.m]); if(gespielt.length>80) gespielt.shift(); } try{ INS[e.i](e.m,t,dauer,e.v); }catch(x){} };
KL.klick=function(t,stark){ if(!ctx) return; t=Math.max(t,ctx.currentTime); const g=ctx.createGain(), o=ctx.createOscillator(); g.connect(busK); o.type="triangle"; o.frequency.value=stark?1660:1108; g.gain.setValueAtTime(stark?.4:.25,t); g.gain.exponentialRampToValueAtTime(.001,t+.06); o.connect(g); o.start(t); merk(o,t+.08); };
KL.gut=function(){ if(!ctx) return; const t=ctx.currentTime; [76,79,84].forEach((m,i)=>{ const b=KL.band; INS.glocke(m,t+i*.07,.4,.5); }); };
KL.jubel=function(){ if(!ctx) return; const t=ctx.currentTime; [60,64,67,72,76,79,84].forEach((m,i)=>INS.glocke(m,t+i*.08,.6,.7)); [48,55,64].forEach(m=>INS.streicher(m,t+.5,1.2,.9)); };

/* ---- Akkorde ---- */
const PC={C:0,D:2,E:4,F:5,G:7,A:9,H:11,B:11}, ART={"":[0,4,7],m:[0,3,7],"7":[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6],sus4:[0,5,7],"6":[0,4,7,9],m6:[0,3,7,9],aug:[0,4,8],"9":[0,4,10,14]};
KL.akkord=function(s){ const m=/^([A-H])([#b]?)([a-z0-9]*)(?:\/([A-H])([#b]?))?$/.exec(s); if(!m||!ART[m[3]]) throw new Error("Akkord? "+s); const w=(a,b)=>(PC[a]+(b==="#"?1:b==="b"?-1:0)+12)%12, r=w(m[1],m[2]); return {r,b:m[4]?w(m[4],m[5]):r,t:ART[m[3]]}; };
let vor=[55,60,64]; function lage(A,um){ const n=A.t.length>3?[A.t[1],A.t[2],A.t[3]]:A.t, L=n.map(x=>{ let p=(A.r+x)%12; while(p<um-6) p+=12; return p; }).sort((a,b)=>a-b); return L; }
const bassT=pc=>{ let p=pc; while(p<36) p+=12; return p; };

/* ---- Stile: ein Takt Begleitung. n = Schläge im Takt (Viertel), A = Akkord, i = Taktnummer ---- */
const STIL={
  ballade(e,n,A){ const L=lage(A,58), b=bassT(A.b); L.forEach(m=>e("flaeche",m,0,n,.8)); e("bass",b,0,n,.55); for(let k=0;k<n*2;k++) e("zupf",[b+12,...L,L[0]+12,L[2],L[1],L[2]][k%8],k/2,.9,k?.42:.55); },
  spieluhr(e,n,A,i){ const L=lage(A,64); for(let k=0;k<n;k++) e("glocke",[L[0]+12,L[2]+12,L[1]+12,L[2]+12][k%4],k,.8,.42); L.forEach(m=>e("flaeche",m-12,0,n,.7)); e("bass",bassT(A.b),0,n,.45); },
  walzer(e,n,A,i){ const L=lage(A,60), b=bassT(A.b), q=bassT((A.r+7)%12); e("bass",i%2?q:b,0,1.3,.75); for(let k=1;k<n;k++) L.forEach((m,j)=>e("zupf",m,k+j*.012,.7,.5)); L.forEach(m=>e("streicher",m,0,n,.55)); e("besen",0,1,.1,.35); if(n>2) e("besen",0,2,.1,.28); },
  marsch(e,n,A,i){ const L=lage(A,60), b=bassT(A.b), q=bassT((A.r+7)%12); for(let k=0;k<n;k++){ if(k%2===0){ e("bass",k%4?q:b,k,.8,.8); e("trommel",0,k,.2,.5); } else { L.forEach(m=>e("zupf",m,k,.5,.62)); e("besen",0,k,.1,.55); } } if(i%4===3&&n>3){ e("besen",0,n-.5,.1,.4); } },
  pop(e,n,A,i){ const L=lage(A,60), b=bassT(A.b); e("bass",b,0,1.4,.8); if(n>3){ e("bass",b,1.5,.5,.55); e("bass",b,2,1.4,.7); e("bass",bassT((A.r+7)%12),3.5,.5,.5); } for(let k=0;k<n;k++){ e(k%2?"besen":"trommel",0,k,.2,k%2?.8:.85); e("rassel",0,k,.1,.7); e("rassel",0,k+.5,.1,.95); } L.forEach((m,j)=>{ e("flaeche",m,0,n,.65); [0,1,1.5,2.5,3].filter(x=>x<n).forEach((x,z)=>e("zupf",m,x+(z%2?(2-j):j)*.014,.6,z?.38:.55)); }); },
  swing(e,n,A,i){ const L=lage(A,59), b=bassT(A.b), w=[0,A.t[1],7,9]; for(let k=0;k<n;k++){ e("bass",b+w[k%4],k,.92,.8); e("rassel",0,k,.1,1); if(k%2){ e("rassel",0,k+.667,.1,.8); e("besen",0,k,.1,.5); } } [[0,.6],[1.667,.5],[2.667,.4]].filter(x=>x[0]<n).forEach(([x,v])=>L.forEach(m=>e("epiano",m,x,.35,v))); },
  bossa(e,n,A,i){ const L=lage(A,60), b=bassT(A.b), q=bassT((A.r+7)%12); [[0,b],[1.5,q],[2,q],[3.5,b]].filter(x=>x[0]<n).forEach(([x,m])=>e("bass",m,x,x%1?.45:1.3,.65)); (i%2?[1,2.5]:[0,1.5,3]).filter(x=>x<n).forEach(x=>e("holz",0,x,.1,.6)); for(let k=0;k<n*2;k++) e("rassel",0,k/2,.1,k%2?.5:.75); (i%2?[.5,2,3]:[0,1,2.5,3.5]).filter(x=>x<n).forEach(x=>L.forEach((m,j)=>e("zupf",m,x+j*.008,.55,.5))); },
  traum(e,n,A,i){ const L=lage(A,59), b=bassT(A.b); L.forEach(m=>e("epiano",m,0,n,.55)); L.forEach(m=>e("flaeche",m,0,n,.8)); e("bass",b,0,n*.9,.6); e("trommel",0,0,.2,.5); if(n>2) e("holz",0,n>3?2:n-1,.1,.28); for(let k=0;k<n*2;k++) e("rassel",0,k/2,.1,k%2?.55:.3); if(i%2) e("glocke",L[1]+24,n-1,.8,.22); },
  klassik(e,n,A,i){ const L=lage(A,60), b=bassT(A.b); L.forEach(m=>e("streicher",m,0,n,.7)); e("streicher",b+12,0,n,.75); e("bass",b,0,n*.9,.4); for(let k=0;k<n;k++) e("zupf",[b+12,...L][k%4],k,.8,.28); },
  schaukel(e,n,A,i){ const L=lage(A,60), b=bassT(A.b); for(let g=0;g<n;g+=1.5){ e("bass",g%3?bassT((A.r+7)%12):b,g,1.2,.65); [b+12,L[1],L[2]].forEach((m,j)=>e("zupf",m,g+j*.5,.8,j?.42:.55)); } L.forEach(m=>e("flaeche",m,0,n,.65)); },
  trommeln(e,n,A,i){ for(let k=0;k<n;k++){ e(k%2?"holz":"trommel",0,k,.2,k?.6:.95); e("rassel",0,k+.5,.1,.8); } }
};
KL.STILE=Object.keys(STIL);
/* chords: [[Beginn in Schlägen, Name], …], n = Schläge je Takt. Gibt [{b,d,i,m,v}] zurück */
KL.arrangiere=function(stil,akk,n,takte,auftakt){ const out=[], S=STIL[stil]||STIL.ballade; for(let i=0;i<takte;i++){ const a=(auftakt||0)+i*n, hier=akk.filter(x=>x[0]<a+n-.01&&x[1]>a+.01); if(!hier.length) continue;
    hier.forEach(h=>{ const von=Math.max(a,h[0]), l=Math.min(a+n,h[1])-von; S((ins,m,b,d,v)=>{ if(b<l-.01) out.push({b:von+b,d:Math.min(d,l-b),i:ins,m,v}); },l,KL.akkord(h[2]),i); }); } return out.sort((x,y)=>x.b-y.b); };
})();
