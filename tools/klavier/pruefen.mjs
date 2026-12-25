/* Prüft Stücke, Lehrplan und Tonerkennung des Klavierunterrichts. Aufruf: node tools/klavier/pruefen.mjs [alles] */
import {createRequire} from "module"; import {ton} from "../stimmen/synth.mjs";
await import("../../klavier/noten.js"); await import("../../klavier/stuecke.js"); await import("../../klavier/lehrplan.js"); await import("../../klavier/ohr.js");
const {NT,KLSTUECKE,KLPLAN,KLOHR}=globalThis, alles=process.argv[2]==="alles"; let fehler=0; const nein=t=>{ fehler++; console.log("FEHLER",t); };

/* ---- Stücke: Takte gehen auf (NT.stueck wirft sonst), Silben passen, betonte Töne liegen im Akkord, Fingersatz ist spielbar ---- */
const HT={C:0,D:2,E:4,F:5,G:7,A:9,H:11,B:11}, ART={"":[0,4,7],m:[0,3,7],"7":[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6],sus4:[0,5,7]};
for(const S of KLSTUECKE){ let F; try{ F=NT.stueck(S); }catch(e){ nein(e.message); continue; } if(F.silben&&F.silben[0]!==F.silben[1]) nein(`${S.id}: ${F.silben[0]} Silben für ${F.silben[1]} Töne`);
  let gut=0, alle=0; const hin=[]; [...F.r,...F.l].forEach(e=>e.p.forEach(p=>{ const c=F.akk.find(x=>e.b>=x[0]-.001&&e.b<x[1]-.001); if(!c) return; const m=/^([A-H])([#b]?)([a-z0-9]*)/.exec(c[2]), r=HT[m[1]]+(m[2]==="#"?1:m[2]==="b"?-1:0); alle+=e.d; if(ART[m[3]].some(i=>(r+i)%12===((p.m%12)+12)%12)) gut+=e.d; }));
  if(alle&&gut/alle<.45) hin.push(`nur ${Math.round(gut/alle*100)} % der Töne im Akkord`);
  for(const h of ["r","l"]){ let v=null; F[h].forEach(e=>{ if(e.p.length===1&&e.f&&v&&v.f&&v.p.length===1){ const d=e.p[0].m-v.p[0].m, f=(e.f[0]-v.f[0])*(h==="r"?1:-1); if(f&&d&&Math.sign(d)!==Math.sign(f)&&![e.f[0],v.f[0]].includes(1)) hin.push(`Takt ${e.t+1} ${h}: Finger ${v.f[0]} auf ${e.f[0]} kreuzt`); } if(e.p.length) v=e; }); }
  if(alles) console.log(S.st,S.id,F.takte,"Takte",hin.join("; ")); }
const ids=new Set(); KLPLAN.alle.forEach(x=>{ if(ids.has(x.id)) nein("Schritt doppelt: "+x.id); ids.add(x.id); }); const drin=new Set(KLPLAN.alle.map(x=>x.s).filter(Boolean)); KLSTUECKE.forEach(s=>{ if(!drin.has(s.id)) nein("nicht im Lehrplan: "+s.id); });
KLPLAN.RH.forEach((r,i)=>r.forEach(b=>{ try{ NT.lies(b,4,0,"Rhythmus "+i); }catch(e){ nein(e.message); } })); console.log(`${KLSTUECKE.length} Stücke, ${KLPLAN.alle.length} Schritte`);

/* ---- Tonerkennung mit künstlichem, verstimmtem Klavier: jede Taste einzeln anschlagen, die vorige klingt weiter ---- */
const sr=48000, N=32768, modell={gleich:KLOHR.gleich,steif:k=>.00035*2**(Math.abs(k-54)/13),teilton:(k,B)=>k*Math.sqrt((1+B*k*k)/(1+B))}, det={}; for(let m=40;m<90;m++) det[m]=-50+((m*37)%61)-30;
const horch=(x,ref)=>{ const g=new KLOHR.Gehoer(sr); g.stimmung(det); g.laut=.3; if(ref) g.mitBand(true); const ev=[]; for(let e=N;e<x.length;e+=800) for(const y of g.hoere(x.subarray(e-N,e),e/sr,ref?ref.subarray(e-N,e):null)) if(g.zaehlt(y)) ev.push(y); return {g,ev}; };
const tasten=[60,64,62,67,65,60,69,72,71,67,64,55,57,59,60], L=Math.round((1+tasten.length*.55+1)*sr), x=new Float32Array(L), wann=[]; tasten.forEach((m,i)=>{ const t=1+i*.55, y=ton(modell,m,[det[m]-2,det[m]+3],{sr,sek:2.5,vor:.01,seed:i+1}); wann.push([t+.01,m]); const o=Math.round(t*sr); for(let k=0;k<y.length&&o+k<L;k++) x[o+k]+=y[k]*2.2; });
const zaehl=(ev,g)=>wann.filter(([t,m])=>ev.some(y=>Math.abs(y.t0-t)<.14&&g.passt(y,m,false))).length;
{ const {g,ev}=horch(x); const n=zaehl(ev,g); console.log(`Tonerkennung: ${n} von ${tasten.length} Tasten`); if(n<tasten.length-1) nein("Tonerkennung zu schwach"); }
/* dazu eine „Band“, die 90 ms später leiser im Mikrofon ankommt */
{ const ref=new Float32Array(L), b=[48,52,55,43,50,55,45,52,57]; for(let i=0;i*.41<L/sr-1;i++){ const y=ton(modell,b[i%b.length],[-45],{sr,sek:1.2,vor:.005,seed:90+i,tiefpass:900}), o=Math.round(i*.41*sr); for(let k=0;k<y.length&&o+k<L;k++) ref[o+k]+=y[k]*Math.exp(-k/sr*3); }
  const v=Math.round(.09*sr), nur=new Float32Array(L), mit=new Float32Array(L); for(let i=v;i<L;i++){ nur[i]=.8*ref[i-v]; mit[i]=x[i]+nur[i]; } const a=horch(mit,ref), n=zaehl(a.ev,a.g), s=horch(nur,ref), selbst=s.ev.filter(y=>!y.leise).length;
  console.log(`Mit Band: ${n} von ${tasten.length} Tasten, Verzögerung ${Math.round((a.g.echo.dt||0)*1000)} ms (soll 90), ${selbst} Fehlauslöser ohne Klavier`); if(n<tasten.length-3) nein("Tonerkennung mit Band zu schwach"); if(Math.abs((a.g.echo.dt||0)-.09)>.004) nein("Verzögerung falsch geschätzt"); if(selbst>2) nein("Die Band löst sich selbst aus"); }
console.log(fehler?fehler+" Fehler":"Alles in Ordnung"); process.exit(fehler?1:0);
