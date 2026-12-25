/* Klavier: Das Ohr. Erkennt über das Mikrofon, welche Tasten auf einem echten Klavier gespielt wurden.
   Idee: Beim Anschlag wird der Klang kurz danach mit dem Klang kurz davor verglichen. Übrig bleibt nur das Neue. So stören
   nachklingende Saiten nicht, auch nicht bei abgenutzten Dämpfern. Für jede Taste ist gespeichert, wie hoch sie auf diesem Klavier
   wirklich klingt (Einmessen). Deshalb darf das Klavier verstimmt sein.
   Der Teil bis „Mikrofon“ rechnet nur mit Zahlen und läuft auch ohne Browser (tools/klavier/pruefen.mjs). */
(function(W){
"use strict";
const TIEF=28, HOCH=96;                       // Tasten E1 bis C7 (MIDI-Nummern)
const steif=k=>0.00035*Math.pow(2,Math.abs(k-54)/13);   // Saiten sind steif: Obertöne liegen etwas zu hoch
const gleich=k=>440*Math.pow(2,(k-69)/12);

/* ---- schnelle Fourier-Zerlegung ---- */
const FTS={};
function ft(n){ if(FTS[n]) return FTS[n]; const cos=new Float64Array(n/2), sin=new Float64Array(n/2), rev=new Uint32Array(n), lg=Math.log2(n);
  for(let i=0;i<n/2;i++){ cos[i]=Math.cos(2*Math.PI*i/n); sin[i]=Math.sin(2*Math.PI*i/n); } for(let i=0;i<n;i++){ let r=0; for(let b=0;b<lg;b++) if(i>>b&1) r|=1<<(lg-1-b); rev[i]=r; }
  return FTS[n]={n,cos,sin,rev,re:new Float64Array(n),im:new Float64Array(n)}; }
const FENSTER={}; function fenster(n){ if(!FENSTER[n]){ const w=new Float64Array(n); for(let i=0;i<n;i++) w[i]=.5-.5*Math.cos(2*Math.PI*i/n); FENSTER[n]=w; } return FENSTER[n]; }
/* Betrag des Spektrums von len Werten ab Stelle von, mit Nullen auf n aufgefüllt. Ein Sinus mit Stärke 1 ergibt 1. */
function spektrum(buf,von,len,n){ const T=ft(n), {re,im,rev,cos,sin}=T, w=fenster(len); re.fill(0); im.fill(0);
  for(let i=0;i<len;i++){ const j=von+i; re[rev[i]]=(j>=0?buf[j]:0)*w[i]; }
  for(let s=2;s<=n;s*=2){ const h=s/2, st=n/s; for(let i=0;i<n;i+=s) for(let j=0,k=0;j<h;j++,k+=st){ const a=i+j, b=a+h, x=re[b]*cos[k]+im[b]*sin[k], y=im[b]*cos[k]-re[b]*sin[k]; re[b]=re[a]-x; im[b]=im[a]-y; re[a]+=x; im[a]+=y; } }
  const out=new Float32Array(n/2), c=4/len; for(let i=0;i<n/2;i++) out[i]=Math.hypot(re[i],im[i])*c; return out; }

/* größter Wert rund um eine Frequenz */
function spitze(S,f,binHz,cent){ const br=Math.max(1,f*(Math.pow(2,cent/1200)-1)/binHz), m=f/binHz, a=Math.max(1,Math.round(m-br)), b=Math.min(S.length-2,Math.round(m+br)); let v=0; for(let i=a;i<=b;i++) if(S[i]>v) v=S[i]; return v; }
const AB=70;   // tiefste beachtete Frequenz

/* ---- Die eigene Band heraushören ----
   Was die App selbst spielt, kennt sie genau. Daraus schätzt dieser Teil laufend, wie spät (dt) und wie laut (g, je Oktave) der eigene
   Lautsprecher im Mikrofon ankommt, und zieht ihn vom Gehörten ab. So darf die Begleitung laut mitspielen. */
function komplex(re,im){ const n=re.length, T=ft(n), {rev,cos,sin}=T; for(let i=0;i<n;i++){ const j=rev[i]; if(j>i){ let x=re[i]; re[i]=re[j]; re[j]=x; x=im[i]; im[i]=im[j]; im[j]=x; } }
  for(let s=2;s<=n;s*=2){ const h=s/2, st=n/s; for(let i=0;i<n;i+=s) for(let j=0,k=0;j<h;j++,k+=st){ const a=i+j, b=a+h, x=re[b]*cos[k]+im[b]*sin[k], y=im[b]*cos[k]-re[b]*sin[k]; re[b]=re[a]-x; im[b]=im[a]-y; re[a]+=x; im[a]+=y; } } }
class Echo{
  constructor(sr){ this.sr=sr; this.n=16384; this.dt=null; this.sicher=0; this.g=new Float64Array(9).fill(1); this.wahl=null; this.oft=0; this.q=Array.from({length:9},()=>[]); this.X=new Float64Array(this.n); this.Y=new Float64Array(this.n); this.zuletzt=0; }
  band(f){ return Math.max(0,Math.min(8,Math.round(Math.log2(f/70)))); }
  lerne(buf,ref,t){ if(t-this.zuletzt<.2) return; this.zuletzt=t; const n=this.n, L=buf.length, m=n/2, st=4, w=m*st/2; let e=0, fr=0; const gr=L-Math.round(.3*this.sr); for(let i=L-w*2;i<L;i+=5){ const q=ref[i]*ref[i]; e+=q; if(i<gr) fr+=q; } if(e/(w*2/5)<1e-7||fr<e*.5) return;   // erst, wenn der Klang auch im Mikrofon angekommen sein muss
   
    /* Zeitversatz: beide Signale viermal so grob abgetastet miteinander vergleichen (mic + i*ref in einer Umformung) */
    const re=new Float64Array(n), im=new Float64Array(n), a=L-m*st; for(let i=0;i<m;i++){ const h=.5-.5*Math.cos(2*Math.PI*i/m), j=a+i*st; re[i]=(buf[j]+buf[j+1]+buf[j+2]+buf[j+3])*h; im[i]=(ref[j]+ref[j+1]+ref[j+2]+ref[j+3])*h; } komplex(re,im);
    const X=this.X, Y=this.Y; for(let k=0;k<n;k++){ const q=(n-k)%n, mr=(re[k]+re[q])/2, mi=(im[k]-im[q])/2, rr=(im[k]+im[q])/2, ri=(re[q]-re[k])/2; const N=Math.hypot(rr,ri)*Math.hypot(mr,mi)+1e-9; X[k]=X[k]*.8+(mr*rr+mi*ri)/N*Math.min(1,Math.hypot(rr,ri)*4); Y[k]=Y[k]*.8+(mi*rr-mr*ri)/N*Math.min(1,Math.hypot(rr,ri)*4); }
    const A=new Float64Array(n), B=new Float64Array(n); for(let k=0;k<n;k++){ A[k]=X[k]; B[k]=-Y[k]; } komplex(A,B); let best=0, bi=0, s2=0; const mx=Math.round(.45*this.sr/st); for(let i=0;i<mx;i++){ const v=Math.abs(A[i]); s2+=A[i]*A[i]; if(v>best){ best=v; bi=i; } } const klar=best/Math.sqrt(s2/mx+1e-12), neu=bi*st/this.sr;
    if(klar>7){ if(this.dt!=null&&Math.abs(neu-this.dt)<.004){ this.dt=this.dt*.7+neu*.3; this.sicher=Math.min(6,this.sicher+1); } else { this.wahl=this.wahl!=null&&Math.abs(neu-this.wahl)<.004?this.wahl:(this.oft=0,neu); if(++this.oft>=(this.dt==null?2:3+this.sicher)){ this.dt=neu; this.wahl=null; this.q.forEach(q=>q.length=0); } } }
    if(this.dt==null) return; /* Lautstärke: an den kräftigen Stellen der Band vergleichen, der untere Mittelwert zählt, weil das Klavier nur dazukommen kann */
    const len=8192, M=spektrum(buf,L-len,len,len), R=spektrum(ref,L-len-Math.round(this.dt*this.sr),len,len), bin=this.sr/len; let top=0; for(let i=8;i<900;i++) if(R[i]>top) top=R[i]; if(top<4e-4) return;
    for(let i=8;i<1400;i++) if(R[i]>top*.12&&R[i]>=R[i-1]&&R[i]>=R[i+1]){ const q=this.q[this.band(i*bin)]; q.push(Math.max(M[i-1],M[i],M[i+1])/R[i]); if(q.length>60) q.shift(); }
    this.q.forEach((q,b)=>{ if(q.length>=6){ const o=[...q].sort((x,y)=>x-y); this.g[b]=o[Math.floor(o.length*.45)]; } else { const v=this.q.findIndex(z=>z.length>=6); if(v>=0) this.g[b]=this.g[v]; } }); }
  /* Anteil der eigenen Band im Spektrum S (Fenster endet an Stelle ende) wegnehmen. Gibt zurück, welcher Teil übrig bleibt. */
  ab(S,ref,ende,len,n){ if(this.dt==null||!ref) return 1; const v=Math.round(this.dt*this.sr), R=spektrum(ref,ende-len-v,len,n), R2=spektrum(ref,ende-len-v-Math.round(.03*this.sr),len,n), bin=this.sr/n; let vor=0, nach=0; const br=len<=4096?3:2;
    let b=0, g=this.g[0]; for(let i=1;i<S.length-3;i++){ const f=i*bin; if(f>5200) break; if((i&15)===0){ b=this.band(f); g=this.g[b]; } let x=0; for(let j=-br;j<=br;j++){ const y=i+j<0?0:Math.max(R[i+j],R2[i+j]); if(y>x) x=y; } vor+=S[i]; S[i]=Math.max(0,S[i]-1.7*g*x); nach+=S[i]; } return nach/(vor||1); }
}
function kraft(S,f0,k,binHz,cent,nur){ const B=steif(k); let s=0; for(let h=1;h<=10;h++){ if(nur&&h%nur===0) continue; const f=h*f0*Math.sqrt(1+B*h*h); if(f>4300) break; if(f<AB) continue; s+=Math.pow(spitze(S,f,binHz,cent),.7)/Math.sqrt(h); } return s; }

class Gehoer{
  constructor(sr){ this.sr=sr; this.hz=new Float64Array(128); for(let k=0;k<128;k++) this.hz[k]=gleich(k); this.gemessen={}; this.mitte=0; this.reset(); this.schwelle=1; }
  mitBand(an){ this.ref=null; if(!an){ this.echo=null; return; } if(!this.echo_) this.echo_=new Echo(this.sr); this.echo=this.echo_; this.echo.sicher=Math.min(this.echo.sicher,1); }
  reset(){ this.alt=[]; this.flussAlt=[]; this.offen=[]; this.letzter=-9; this.ruhe=1e-4; }
  /* gemessene Tonhöhen einsetzen: {Taste: Abweichung in Cent}. Lücken bekommen den Wert dazwischen. */
  stimmung(m){ this.gemessen=m||{}; const ks=Object.keys(this.gemessen).map(Number).sort((a,b)=>a-b); const off=k=>{ if(!ks.length) return 0; if(this.gemessen[k]!=null) return this.gemessen[k]; const med=this.mitte; const lo=ks.filter(x=>x<k).pop(), hi=ks.find(x=>x>k); return lo!=null&&hi!=null?this.gemessen[lo]+(this.gemessen[hi]-this.gemessen[lo])*(k-lo)/(hi-lo):med; };
    const v=ks.map(k=>this.gemessen[k]).sort((a,b)=>a-b); this.mitte=v.length?v[v.length>>1]:0; for(let k=0;k<128;k++) this.hz[k]=gleich(k)*Math.pow(2,off(k)/1200); }
  /* Tasten, die auf diesem Klavier fast gleich klingen, lassen sich nicht unterscheiden */
  zwilling(a,b){ return a!==b&&Math.abs(a-b)<=4&&Math.abs(1200*Math.log2(this.hz[a]/this.hz[b]))<45; }
  /* neue Töne zwischen zwei Zeitpunkten. buf endet zur Zeit t, Anschlag war bei t0. */
  neueToene(buf,t,t0,len,max){ const sr=this.sr, n=len<=4096?8192:16384, bin=sr/n, ende=buf.length, vor=Math.round((t-t0+.012)*sr), A=spektrum(buf,ende-len,len,n), B=spektrum(buf,ende-vor-len,len,n), D=new Float32Array(A.length); const rest=this.echo?this.echo.ab(A,this.ref,ende,len,n):1; 
    for(let i=0;i<A.length;i++){ const b=Math.max(B[i],i?B[i-1]:0,B[i+1]||0); D[i]=Math.max(0,A[i]-1.1*b); }
    const cent=len<=4096?32:26, L=[]; let erst=0; const top=()=>{ let bk=0,bs=0; for(let k=TIEF;k<=HOCH;k++){ const s=kraft(D,this.hz[k],k,bin,cent); if(s>bs){ bs=s; bk=k; } }
      /* tiefe Töne haben oft kaum Grundton: klingt eine Oktave tiefer samt ungeraden Obertönen mit, ist es die tiefere Taste */
      const u=bk-12; if(u>=TIEF&&bk<72){ const g=kraft(D,this.hz[u],u,bin,cent); if(g>bs*.72&&kraft(D,this.hz[u],u,bin,cent,2)>g*.42) return [u,g]; } return [bk,bs]; };
    const roh=new Float32Array(128); for(let k=TIEF;k<=HOCH;k++) roh[k]=kraft(D,this.hz[k],k,bin,cent);
    for(let z=0;z<max;z++){ const [k,s]=top(); if(!s||(erst&&s<erst*.36)) break; if(!erst) erst=s; L.push({k,s:s/erst});
      const Bk=steif(k), br=Math.ceil(2.2*n/len)+1; for(let h=1;h<=14;h++){ const f=h*this.hz[k]*Math.sqrt(1+Bk*h*h); if(f>5000) break; const m=Math.round(f/bin), w=br+Math.round(f*.012/bin); for(let i=Math.max(0,m-w);i<=m+w&&i<D.length;i++) D[i]*=.12; } }
    return {toene:L,roh,laut:erst,rest}; }
  /* Einmal je Bild aufrufen. Gibt Ereignisse zurück: {art:"schnell"|"sicher", t0, toene, roh, laut} */
  hoere(buf,t,eigen){ this.ref=eigen||null; if(this.echo&&eigen) this.echo.lerne(buf,eigen,t); const sr=this.sr, ev=[], N=2048, S=spektrum(buf,buf.length-N,N,N), lg=new Float32Array(N/2); let e=0; const a=Math.max(2,Math.round(Math.max(120,AB)/(sr/N))), b=Math.round(5200/(sr/N)); for(let i=a;i<b;i++){ lg[i]=Math.log1p(S[i]*2500); e+=S[i]*S[i]; } e=Math.sqrt(e);
    this.pegel=e; const ref=this.alt.find(x=>t-x.t<=.045&&t-x.t>=.018)||this.alt[this.alt.length-1]; let fl=0; if(ref) for(let i=a;i<b;i++){ const d=lg[i]-Math.max(ref.lg[i-1],ref.lg[i],ref.lg[i+1]); if(d>0) fl+=d; } fl/=(b-a);
    this.alt.push({t,lg,e}); while(this.alt.length&&t-this.alt[0].t>.045) this.alt.shift();
    this.ruhe=e<this.ruhe?e*.3+this.ruhe*.7:Math.min(this.ruhe*1.004,e); this.flussAlt.push(fl); if(this.flussAlt.length>40) this.flussAlt.shift(); const so=[...this.flussAlt].sort((x,y)=>x-y), med=so[so.length>>1]||0;
    if(fl>Math.max(.045,med*2.2+.02)*this.schwelle&&e>Math.max(3e-4,this.ruhe*2.2)&&t-this.letzter>.085){ this.letzter=t; this.offen.push({t0:t-.016,s:0,e}); }
    for(const o of this.offen){ const d=t-o.t0; if(o.s===0&&d>=.105){ o.s=1; const r=this.neueToene(buf,t,o.t0,4096,6); ev.push(Object.assign({art:"schnell",t0:o.t0},r)); } else if(o.s===1&&d>=.205){ o.s=2; const r=this.neueToene(buf,t,o.t0,8192,6); ev.push(Object.assign({art:"sicher",t0:o.t0},r)); } }
    this.offen=this.offen.filter(o=>o.s<2); return ev; }
  /* Zählt dieses Ereignis, oder war es nur Nachklang, Nebengeräusch oder ein Rest der Band? Merkt sich, wie laut hier gespielt wird.
     Bei laufender Band kommen schwächere Ereignisse als „leise“ durch: Sie zählen nur, wenn genau der erwartete Ton oben liegt. */
  zaehlt(e){ const l=this.laut||0; if(e.laut<=Math.max(.03,l*(this.echo?.32:.13))){ if(l) this.laut=l*.99; return !!(this.echo&&e.laut>Math.max(.03,l*.09)&&e.rest>.2&&(e.leise=true)); } this.laut=e.laut>l?e.laut:l+(e.laut-l)*.1; return true; }
  /* Welche der erwarteten Tasten stecken in diesem Ereignis? */
  passt(ev,k,akkord){ if(ev.laut<.02) return false; let max=0; for(let i=TIEF;i<=HOCH;i++) if(ev.roh[i]>max) max=ev.roh[i]; const r=ev.roh[k]; if(ev.toene.some(x=>(x.k===k||this.zwilling(x.k,k)))) return true;
    if(akkord&&r>max*.4&&r>=ev.roh[k-1]*1.04&&r>=ev.roh[k+1]*1.04) return true;
    return r>max*.62&&r>=ev.roh[k-1]*1.1&&r>=ev.roh[k+1]*1.1&&!ev.toene.slice(0,1).some(x=>Math.abs(x.k-k)<=2||x.k===k+12||x.k===k-12); }
  /* Nachsehen ohne erkannten Anschlag: Leise Töne gehen im Nachklang manchmal unter */
  nachsehen(buf,t){ const t0=t-.12, r=this.neueToene(buf,t,t0,4096,6); return Object.assign({art:"nach",t0},r); }
  /* Einmessen: Wie hoch klingt Taste k wirklich? Sucht 3,5 Halbtöne nach oben und unten. */
  messe(buf,t,t0,k){ const sr=this.sr, len=16384, n=32768, bin=sr/n, S=spektrum(buf,buf.length-len,len,n), vor=Math.round((t-t0+.015)*sr), B0=spektrum(buf,buf.length-vor-8192,8192,n); for(let i=1;i<S.length-1;i++) S[i]=Math.max(0,S[i]-1.05*B0[i]);   // Nachklang der Taste davor abziehen
    const sum=c=>{ const f=gleich(k)*Math.pow(2,c/1200), B=steif(k); let s=0; for(let h=1;h<=8;h++){ const x=h*f*Math.sqrt(1+B*h*h); if(x>4300) break; if(x<60) continue; const m=x/bin, i=Math.floor(m), q=m-i; s+=Math.pow(S[i]*(1-q)+S[i+1]*q,.6)/Math.sqrt(h); } return s; };
    let bc=0,bs=0,ges=0,z=0; for(let c=-350;c<=350;c+=5){ const s=sum(c); ges+=s; z++; if(s>bs){ bs=s; bc=c; } } let fc=bc; for(let c=bc-5;c<=bc+5;c++){ const s=sum(c); if(s>bs){ bs=s; fc=c; } } return {cent:fc,klar:bs/(ges/z||1),laut:bs}; }
}
W.KLOHR={Gehoer,Echo,spektrum,gleich,TIEF,HOCH};
})(typeof window!=="undefined"?window:globalThis);
