/* Prüft die Tonmessung der Stimmhilfe mit künstlichen Klaviertönen. Aufruf: node tools/stimmen/pruefen.mjs */
import {createRequire} from "module"; import {ton} from "./synth.mjs";
const K=createRequire(import.meta.url)("../../stimmen/klang.js"), sr=48000; let fehler=0, zahl=0;
const ok=(b,t)=>{ zahl++; if(!b){ fehler++; console.log("FEHLER",t); } };
const p=[.25,-.078,-5.6], um=k=>[...Array(88)].map((_,i)=>i+21).filter(m=>k(m)), W=[]; let bmax=0;
/* eine Saite: Tonhöhe und Inharmonizität, auch 1,5 Halbtöne daneben */
um(m=>m%6===3).forEach(m=>[-145,-38,0,22].forEach((c,j)=>{ const x=ton(K,m,[c],{p,seed:j+1}), r=K.messen(x,Math.floor(.36*sr),Math.floor(2.5*sr),sr,m,{}); const e=r.c-c; W.push(Math.abs(e)); ok(r.ok&&Math.abs(e)<(m>99?3:m<30?2:1),`Messen Taste ${m} ${c} Cent: ${r.ok} ${r.grund} ${e?.toFixed(2)}`);
  if(r.B&&m<84){ const q=Math.abs(Math.log(r.B/K.steif(m,p))); bmax=Math.max(bmax,q); ok(q<.3,`B Taste ${m}: ${r.B} statt ${K.steif(m,p)}`); } ok(!r.schweb||!r.schweb.hz,`Schwebung ohne Grund, Taste ${m}: ${JSON.stringify(r.schweb)}`); }));
console.log("Tonhöhe, mittlerer Fehler",(W.reduce((a,b)=>a+b)/W.length).toFixed(2),"Cent, größter",Math.max(...W).toFixed(2));
/* laufende Messung */
const V=[]; um(()=>true).forEach(m=>{ const c=-17.3, x=ton(K,m,[c],{p,seed:5}), pf=K.steifAnpassen(um(q=>q%12===9&&q<85).map(q=>[q,K.steif(q,p)])), n=K.hoerteil(m), L=Math.floor(K.fenster(m)*sr), f=K.gleich(m)*K.teilton(n,K.steif(m,p)); const r=K.live(x,Math.floor(.45*sr),L,sr,f); const e=r?K.cent(r.f,f)-c:99; V.push(Math.abs(e)); ok(Math.abs(e)<(m<30?1.5:.8),`Live Taste ${m}: ${e.toFixed(2)}`); });
console.log("Laufend, mittlerer Fehler",(V.reduce((a,b)=>a+b)/V.length).toFixed(2),"größter",Math.max(...V).toFixed(2));
/* Schwebung bei zwei und drei Saiten */
um(m=>m>=33&&m%8===1&&m<100).forEach(m=>[[0,6],[0,14],[0,0,8],[-3,0,9]].forEach((s,j)=>{ const f=K.gleich(m), r=K.messen(ton(K,m,s,{p,seed:j+2,sek:3.8}),Math.floor(.36*sr),Math.floor(2.8*sr),sr,m,{}); const w=r.schweb, P=s.flatMap(a=>s.map(b=>a-b)).filter(d=>d>0); if(f*8*(2**(6/1200)-1)<.6) return;
  ok(w&&w.hz>0&&P.some(d=>w.cent>d*.7&&w.cent<d*1.35),`Schwebung Taste ${m} [${s}]: ${w&&w.hz.toFixed(2)} Hz, ${w&&w.cent.toFixed(1)} Cent ${w&&JSON.stringify(w.E.map(e=>[e.n,+e.hz.toFixed(1),+e.tiefe.toFixed(2),+e.cent.toFixed(1)]))}`); }));
/* falsche Taste */
let erk=0, von=0; um(m=>m>=30&&m<=88&&m%8===0).forEach(m=>[-12,12,-7,7,5,-5].forEach(d=>{ const r=K.messen(ton(K,m+d,[0],{p}),Math.floor(.36*sr),Math.floor(2.5*sr),sr,m,{}); von++; if(!r.ok) erk++; }));
console.log(`Falsche Taste erkannt: ${erk} von ${von}`); ok(erk/von>.85,"falsche Taste zu oft übersehen");
/* Stimmkurve */
const k=K.kurve(); ok(Math.abs(k[48])<.01&&k[0]<-12&&k[0]>-45&&k[87]>15&&k[87]<50,"Kurve "+k[0]+" "+k[87]); console.log("Kurve A0",k[0].toFixed(1),"c⁵",k[87].toFixed(1));
/* Plan: vom leicht verstimmten neuen bis zum abgesunkenen alten Klavier */
const P=createRequire(import.meta.url)("../../stimmen/plan.js"), kl=(f,L=P.reihe(21,108))=>Object.fromEntries(L.map(m=>[m,{c:k[m-21]+f(m),B:K.steif(m),hz:0,cent:0}]));
let w=P.wege(kl(m=>m%9===0?7:-2)); ok(w.stufe==="leicht"&&w.empf==="einzeln","neues Klavier: "+w.stufe+" "+w.empf);
w=P.wege(kl(()=>-4,P.KURZ)); ok(w.stufe==="leicht"&&w.empf==="fein","neues Klavier, kurz: "+w.empf);
w=P.wege(kl(m=>-28+m%5)); ok(w.empf==="hoch"&&w.wege.find(x=>x.id==="hoch").durch===2,"etwas gesunken: "+w.empf);
w=P.wege(kl(m=>-28+m%5),{rost:true}); ok(w.empf==="eigen","Rost: "+w.empf); w=P.wege(kl(m=>-28+m%5),{locker:true}); ok(w.profi&&!w.wege.some(x=>x.id==="hoch"),"lockere Wirbel");
w=P.wege(kl(m=>-130+m%7)); ok(w.stufe==="stark"&&w.empf==="eigen"&&w.wege.find(x=>x.id==="hoch").durch===4,"stark gesunken: "+w.stufe+" "+w.wege.map(x=>x.id+x.durch)); w=P.wege(kl(()=>-260)); ok(w.profi&&!w.wege.some(x=>x.id==="hoch"),"zu weit gesunken");
{ const q=kl(m=>-130+m%7); q[60].c+=80; let d=P.naechster(q,-127); ok(d.art==="loesen"&&d.tasten.join()==="60","zu hohe Saite zuerst lösen: "+d.art); q[60].c=P.zielTaste(d,60,q); d=P.naechster(q,-127); ok(d.art==="fein"&&d.tasten.length===88&&d.tasten[0]===69,"eigene Höhe: "+d.art); }
/* schlimmster Fall durchgespielt: 130 Cent zu tief, einzelne Saiten verdreht. Jeder Durchgang gibt etwas nach. */
let ist=kl(m=>-130+m%7), folge=[]; ist[60].c+=80; ist[64].c-=170; ist[71].c+=45; for(let r=0;r<9;r++){ const d=P.naechster(ist,0); folge.push(d.art); d.tasten.forEach(m=>{ const z=P.zielTaste(d,m,ist), weg=z-ist[m].c; ok(d.art!=="grob"||z-(k[m-21]+d.l.mitte)<=P.GROB+10.1,"zu großer Schritt "+m); ist[m].c=z-(d.art==="grob"?Math.min(10,weg*.22):0); }); if(d.art==="fein") break; }
ok(folge.join()==="grob,grob,grob,fein","Folge "+folge); const rest=Math.max(...P.reihe(21,108).map(m=>Math.abs(ist[m].c-P.lage(ist).kurve[m-21]))); ok(rest<.5,"am Ende daneben: "+rest); console.log("Schlimmster Fall:",folge.join(", "));
/* Tasten einstellen: Befund */
const M=createRequire(import.meta.url)("../../stimmen/mechanik.js"), gut={bau:"klavier",pedal:"gut",luft:"sofort",zahl:"eine",zurueck:"gut",aus:"gut",tief:"gut"}, bf=x=>M.befund({...gut,...x}).join();
[[{},"gut"],[{luft:"viel"},"luft"],[{luft:"viel",aus:"nie"},"luft"],[{pedal:"vor",luft:"viel"},"pedal,luftspaeter"],[{aus:"nie"},"blockiert"],[{zurueck:"traege",luft:"wenig",tief:"tief"},"traege,luft,tiefgang"],[{bau:"fluegel",luft:"viel"},"fluegel"],[{aus:"frueh"},"ausloesung"]].forEach(([x,z])=>ok(bf(x)===z,"Befund "+JSON.stringify(x)+": "+bf(x)));
console.log(fehler?`${fehler} von ${zahl} Prüfungen fehlgeschlagen`:`Alle ${zahl} Prüfungen bestanden`); process.exit(fehler?1:0);
