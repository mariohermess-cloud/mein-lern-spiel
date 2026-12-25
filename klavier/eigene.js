/* Klavier: Eigene Stücke (vom Foto oder aus einer Datei). Reine Rechnung: Takte <-> Kurzschrift (noten.js), Akkorde für die Band, Speicher.
   Bearbeitungsform: {t,k,m,auf,bpm,stil,lv,rb,takte:[{r:[{d,p:[{d,v}],halt}],l:[…],q,grund,ok}]}. Liegt nur im Speicher dieses Geräts. */
(function(W){
"use strict";
const KEY="klavier_noten_v1", ST="CDEFGAB", KF=[3,0,4,1,5,2,6], BF=[6,2,5,1,4,0,3], KREUZ={C:0,G:1,D:2,A:3,E:4,H:5,F:-1,Bb:-2,Eb:-3,Ab:-4,Am:0,Em:1,Hm:2,"F#m":3,"C#m":4,Dm:-1,Gm:-2,Cm:-3,Fm:-4};
const mal=m=>{ const [a,b]=m.split("/").map(Number); return a*4/b; }, r4=x=>Math.round(x*1e4)/1e4;
/* Länge in schreibbare Werte zerlegen, Rest über Haltebogen */
const WERT=[[4,"w"],[3,"h."],[2,"h"],[1.5,"q."],[1,"q"],[.75,"e."],[.5,"e"],[.375,"s."],[.25,"s"],[.125,"t"]];
function zerlege(d){ const o=[]; d=r4(d); if(Math.abs(d*8-Math.round(d*8))>.02){ const g=Math.floor(d+.001), z=Math.max(1,Math.round((d-g)*3)); if(g) o.push(...zerlege(g)); for(let i=0;i<z;i++) o.push([1/3,"x"]); return o; } while(d>.06){ const w=WERT.find(x=>x[0]<=d+.001); if(!w) break; o.push(w); d-=w[0]; } return o; }
const tonT=p=>ST[((p.d%7)+7)%7]+(p.v>0?"#":p.v<0?"b":"")+Math.floor(p.d/7);
const summe=E=>r4(E.reduce((s,e)=>s+e.d,0));
/* genau L Schläge: auffüllen oder kürzen */
function passend(E,L){ const o=[]; let b=0; for(const e of E){ if(b>=L-.02) break; const d=Math.min(e.d,L-b); if(d<.06) continue; o.push(Object.assign({},e,{d:r4(d)})); b+=d; } if(b<L-.02) o.push({d:r4(L-b),p:[],fuell:1}); return o; }
/* karte: je Token der Platz im Ereignisfeld, für das Antippen */
function takt(E,karte){ if(!E.length||E.every(e=>!e.p.length)){ const z=zerlege(summe(E)); return z.map(w=>{ karte&&karte.push(0); return "-"+w[1]; }).join(" "); } return E.map((e,i)=>zerlege(e.d).map((w,j,A)=>{ karte&&karte.push(i); return (e.p.length?e.p.map(tonT).join("+"):"-")+w[1]+(e.p.length&&(j<A.length-1||e.halt)?"~":""); }).join(" ")).join(" "); }
const laenge=(X,i)=>i===0&&X.auf?X.auf:mal(X.m);
function kurz(X){ const h=x=>X.takte.map((t,i)=>takt(passend(t[x],laenge(X,i)))).join(" | "), hat=x=>X.takte.some(t=>t[x].some(e=>e.p.length)), S={}; if(hat("r")) S.r=h("r"); if(hat("l")) S.l=h("l"); return S; }

/* Begleitakkorde: je Takt der Dreiklang der Tonart, der am besten zu den Tönen passt */
const HT=[0,2,4,5,7,9,11], pc=p=>(HT[((p.d%7)+7)%7]+p.v+12)%12, NK=["C","C#","D","D#","E","F","F#","G","G#","A","A#","H"], NB=["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","H"];
function akkorde(X){ const vz=KREUZ[X.k]||0, moll=/m$/.test(X.k), dur=(vz*7+1200)%12, N=vz<0||X.k==="C"||X.k==="Am"?NB:NK, A=[[0,"",.5],[2,"m",.1],[4,"m",-.2],[5,"",.35],[7,"",.4],[9,"m",.25],[7,"7",.2]].map(([s,t,g])=>({r:(dur+s)%12,t,g})); if(moll){ A.push({r:(dur+4)%12,t:"",g:.35},{r:(dur+4)%12,t:"7",g:.3}); A[0].g=.2; A[5].g=.5; } const grund=moll?(dur+9)%12:dur, ART={"":[0,4,7],m:[0,3,7],"7":[0,4,7,10]}; let vor=null;
  const wert=(a,E,schluss)=>{ let s=a.g; const T=ART[a.t].map(x=>(a.r+x)%12); E.forEach(e=>{ const w=e.w*(T.includes(e.c)?1:-.75); s+=w; if(e.bass&&e.c===a.r) s+=e.w*.9; }); if(vor===a) s+=.15; if(schluss&&a.r===grund&&a.t!=="7") s+=1.2; return s; }, best=(E,sl)=>{ let b=null,m=-1e9; A.forEach(a=>{ const s=wert(a,E,sl); if(s>m){ m=s; b=a; } }); return [b,m]; }, name=a=>N[a.r]+a.t;
  return X.takte.map((t,i)=>{ const L=laenge(X,i), E=[]; ["l","r"].forEach(h=>{ let b=0; t[h].forEach(e=>{ if(b<L-.01) e.p.forEach((p,j)=>E.push({b,c:pc(p),w:Math.min(2,e.d)*(b<.01?1.5:b%1<.01?1.1:.6),bass:h==="l"&&j===0&&(b<.01||Math.abs(b-L/2)<.01)})); b+=e.d; }); }); const sl=i===X.takte.length-1; if(!E.length) return vor?name(vor):"-"; const [g,s]=best(E,sl||i===0&&!X.auf); if(L===4){ const [a,x]=best(E.filter(e=>e.b<2)), [c,y]=best(E.filter(e=>e.b>=2),sl); if(E.some(e=>e.b>=2)&&a!==c&&x+y>s+2.2){ vor=c; return name(a)+" "+name(c); } } vor=g; return name(g); }).join(" | "); }

const stilFuer=m=>({"3/4":"walzer","6/8":"schaukel","3/8":"walzer","12/8":"schaukel","9/8":"schaukel","2/4":"marsch","2/2":"marsch"})[m]||"ballade";
/* fertiges Stück für den Trainer */
function stueck(X){ const S=Object.assign({id:X.id,t:X.t||"Meine Noten",von:"Meine Noten",k:X.k,m:X.m,bpm:X.bpm||80,stil:X.stil&&X.stil!=="ohne"?X.stil:stilFuer(X.m),eigen:1},kurz(X)); if(X.auf) S.auf=X.auf; if(X.lv) S.lv=1; if(X.rb) S.rb=1; if(X.stil==="ohne") S.ohneBand=1; S.c=akkorde(X); return S; }
/* gespeichertes Stück wieder in die Bearbeitungsform */
function takte(S){ const F=W.NT.stueck(Object.assign({},S,{_f:null})), T=Array.from({length:F.takte},()=>({r:[],l:[]})); ["r","l"].forEach(h=>{ if(!F[h].length) T.forEach((t,i)=>t[h].push({d:i===0&&S.auf?S.auf:F.n,p:[]})); else F[h].forEach(e=>T[e.t][h].push({d:e.d,p:e.p.map(p=>({d:p.d,v:p.v})),halt:e.halt||undefined})); }); return T; }

/* Speicher */
let L=null; const alle=()=>{ if(!L){ try{ L=JSON.parse(localStorage.getItem(KEY))||[]; }catch(e){ L=[]; } } return L; }, schreibe=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(L.map(S=>{ const o=Object.assign({},S); delete o._f; return o; }))); return true; }catch(e){ return false; } };
function sichern(S){ alle(); const i=L.findIndex(x=>x.id===S.id); if(i>=0) L[i]=S; else L.unshift(S); return schreibe(); }
function weg(id){ alle(); L=L.filter(x=>x.id!==id); schreibe(); }
/* Datei: nur Stücke, die der Trainer wirklich lesen kann */
function ausDatei(txt){ const j=JSON.parse(txt), Q=(j.stuecke||[]).slice(0,60), o=[]; Q.forEach(s=>{ const S={}; ["t","k","m","r","l","c","stil"].forEach(k=>{ if(typeof s[k]==="string") S[k]=s[k].slice(0,40000); }); ["bpm","auf"].forEach(k=>{ if(typeof s[k]==="number") S[k]=s[k]; }); ["lv","rb","ohneBand"].forEach(k=>{ if(s[k]) S[k]=1; }); if(!(S.k in KREUZ)||!/^\d+\/\d+$/.test(S.m||"")||!S.r&&!S.l) return; S.bpm=Math.max(30,Math.min(240,S.bpm||80)); S.id="n"+Date.now().toString(36)+o.length; S.von="Meine Noten"; S.eigen=1; try{ W.NT.stueck(S); if(S.c) W.KL&&S.c.split(/[|\s]+/).forEach(x=>x&&x!=="-"&&W.KL.akkord(x)); delete S._f; o.push(S); }catch(e){} }); return o; }
const inDatei=Q=>JSON.stringify({art:"lern-zoo-noten",v:1,stuecke:Q.map(S=>{ const o=Object.assign({},S); delete o._f; delete o.id; return o; })});
W.EIGEN={alle,sichern,weg,ausDatei,inDatei,kurz,takt,akkorde,stueck,takte,zerlege,summe,passend,laenge,mal,stilFuer,KREUZ,KF,BF,TON:["Ab","Eb","Bb","F","C","G","D","A","E","H"],MOLL:["Fm","Cm","Gm","Dm","Am","Em","Hm","F#m","C#m"]};
})(typeof window!=="undefined"?window:globalThis);
