/* Lern-Zoo: 1×1 und verliebte Zahlen als eigene Bereiche. Ziel ist, dass jede einzelne Aufgabe sofort da ist.
   Stand: P.zs={m:{"6x7":{Tag:Wert}},v:{"3+7":{…}},b:{Reihe:Rekord},r:{Reihe:1}}. Je Aufgabe zählt am Tag nur der erste Versuch:
     2 = schnell und richtig, 1 = richtig, aber langsam, mit Hilfe oder im zweiten Anlauf, 0 = mehrmals falsch.
   Daraus rechnet zsStand() die Stufe 0 bis 3: 2 bringt eine Stufe, 1 ändert nichts, 0 kostet eine. Stufe 3 heißt „sitzt“, also schnell an drei Tagen.
   6×7 und 7×6 sind eine Aufgabe. Weil nur Tage gemerkt werden, lassen sich zwei Geräte einfach vereinigen (zsMerge).
   Reihenfolge: erst leichte Kernaufgaben (mal 1, 10, 2, 5), die anderen werden daraus abgeleitet (zsHilfe). Eine Uhr gibt es nur in der freiwilligen Blitzrunde.
   Prüfen: node tools/einmaleins-pruefen.mjs. Lädt vor dem Hauptskript: oben nur Funktionen und einfache Werte. */
const ZS_MERK=16, ZS_FRISCH=[0,1,2,7], ZS_RANG={1:0,10:1,2:2,5:3,9:4,3:5,4:6,6:7,8:8,7:9}, ZS_STUFEN=["10","20","100"];
const zsTag=s=>{ const [y,m,d]=(s||todayStr()).split("-").map(Number); return Date.UTC(y,m-1,d)/864e5; };
const zsMal=(a,b)=>Math.min(a,b)+"x"+Math.max(a,b), zsVon=P=>P.zs||(P.zs={m:{},v:{},b:{},r:{}});
/* Paare einer Stufe: zu 10 alle, zu 20 ab der 10, zu 100 die Zehner */
const ZS_PAARE={10:[[0,10],[1,9],[2,8],[3,7],[4,6],[5,5]],20:[[1,19],[2,18],[3,17],[4,16],[5,15],[6,14],[7,13],[8,12],[9,11],[10,10]],100:[[10,90],[20,80],[30,70],[40,60],[50,50]]};
/* Aufgaben einer Gruppe: "m" = ganzes 1×1, "m3" = 3er-Reihe, "v10" = verliebt bis 10 */
function zsGruppe(id){ if(id[0]==="v") return ZS_PAARE[id.slice(1)].map(([a,b])=>a+"+"+b); const n=+id.slice(1), L=[]; for(let a=1;a<=10;a++) for(let b=a;b<=10;b++) if(!n||a===n||b===n) L.push(a+"x"+b); return L; }
const zsRang=k=>{ const [a,b]=k.split(/[x+]/).map(Number); return k.includes("+")?0:Math.min(ZS_RANG[a],ZS_RANG[b])*20+ZS_RANG[a]+ZS_RANG[b]; };
function zsStand(D){ const T=Object.keys(D||{}).map(Number).sort((a,b)=>a-b); let f=0; T.forEach(t=>{ const w=D[t]; f=w===2?Math.min(3,f+1):w===0?Math.max(0,f-1):f; }); return {f,n:T.length,l:T.length?T[T.length-1]:0}; }
const zsVonAufg=(P,k)=>zsStand((P.zs&&P.zs[k.includes("+")?"v":"m"]||{})[k]), zsSitzt=(P,k)=>zsVonAufg(P,k).f===3;
const zsAlle=(P,id)=>zsGruppe(id).every(k=>zsSitzt(P,k)), zsOffen=(P,id)=>!!(P.zs&&P.zs.r&&P.zs.r[id])||zsAlle(P,id);   // einmal geschafft bleibt offen
const zsFelder=P=>zsGruppe("m").reduce((s,k)=>{ const [a,b]=k.split("x"); return s+(zsSitzt(P,k)?a===b?1:2:0); },0);
/* Höchstens ZS_MERK Tage je Aufgabe. Zuerst fallen alte Tage weg, die nichts ändern, dann die ältesten. */
function zsKurz(D){ let T=Object.keys(D).map(Number).sort((a,b)=>a-b); while(T.length>ZS_MERK){ const i=T.findIndex((t,j)=>D[t]===1&&j<T.length-1); T.splice(i<0?0:i,1); } return Object.fromEntries(T.map(t=>[t,D[t]])); }
function zsEintragen(P,k,w){ const Z=zsVon(P), g=k.includes("+")?"v":"m", D=Z[g][k]||(Z[g][k]={}), t=zsTag(); if(t in D) return false; D[t]=w; Z[g][k]=zsKurz(D); return true; }
/* Zwei Geräte: alle Tage vereinigen. Am selben Tag zählt der bessere Versuch, beim Rekord der höhere. */
function zsMerge(A,B){ const o={}, max=(a,b)=>Math.max(a||0,b||0); A=A||{}; B=B||{}; ["m","v"].forEach(g=>{ o[g]=jeFeld(A[g],B[g],(a,b)=>zsKurz(jeFeld(a,b,max))); }); ["b","r"].forEach(g=>{ o[g]=jeFeld(A[g],B[g],max); }); return o; }

/* ---------- Auswahl der nächsten Aufgabe ---------- */
/* Bei verliebten Zahlen reicht oft eine Taste, da wäre sonst Zeit zum Abzählen mit den Fingern */
const zsSchnell=(P,A)=>(A&&A.v&&A.e<10?P.grade<=2?5:4:P.grade<=2?7:P.grade===3?6:5)*1000;
/* S={P,id,L (Aufgaben),n,i,neu (heute zum ersten Mal in der Runde),offen,spaeter,zuletzt}. Reihenfolge: Wackliches von eben, Fälliges, Neues (nur wenn wenig wackelt), dann der Rest.
   offen: Wackliges mit Gewicht, 2 mehrmals falsch, 1 richtig, aber langsam. Ab 6 kommt nichts Neues, also höchstens drei falsche oder sechs langsame. Das gilt auch über mehrere Runden am Tag. */
const zsWackelt=(P,L)=>{ const t=zsTag(), Z=zsVon0(P), M=new Map(); L.forEach(k=>{ const s=zsVonAufg(P,k); if(!s.n||s.f) return; const w=Z(k)[s.l]; if(!w) M.set(k,2); else if(s.l===t) M.set(k,1); }); return M; };
const zsVon0=P=>k=>P.zs&&P.zs[k.includes("+")?"v":"m"]&&P.zs[k.includes("+")?"v":"m"][k]||{};
/* Worauf die Hilfe aufbaut: 7 × 9 auf 7 × 10. Das kommt immer zuerst dran. */
const zsBasis=k=>{ if(k.includes("+")) return null; const [a,b]=k.split("x").map(Number).sort((x,y)=>ZS_RANG[x]-ZS_RANG[y]), g={3:2,4:2,5:10,6:5,7:5,8:4,9:10}[a]; return g?zsMal(g,b):null; };
const zsPlatz=S=>[...S.offen.values()].reduce((s,x)=>s+x,0)<6;
const zsMerkt=(S,k,w)=>{ if(w===2) return S.offen.delete(k); S.offen.set(k,w?1:2); S.mal[k]=(S.mal[k]||0)+1; if(S.mal[k]<=2) S.spaeter.push({k,ab:S.i+3}); };
function zsWahl(S){ const {P,L}=S, R=RNDG, t=zsTag(), nah=new Set(S.zuletzt.slice(-Math.min(2,L.length-1))), frei=L.filter(k=>!nah.has(k)), st=new Map(L.map(k=>[k,zsVonAufg(P,k)]));
  const w=S.spaeter.findIndex(x=>x.ab<=S.i&&!nah.has(x.k)); if(w>=0) return S.spaeter.splice(w,1)[0].k;
  const heute=k=>st.get(k).l===t, F=frei.filter(k=>st.get(k).n&&!heute(k)), faellig=F.filter(k=>t-st.get(k).l>=ZS_FRISCH[st.get(k).f]), neu=frei.filter(k=>!st.get(k).n).sort((a,b)=>zsRang(a)-zsRang(b));
  const leicht=Q=>{ const f=Math.min(...Q.map(k=>st.get(k).f)); return R.pick(Q.filter(k=>st.get(k).f===f)); };
  /* Nach einem Fehler kommt etwas, das schon klappt */
  if(S.patzer){ S.patzer=false; const g=frei.filter(k=>st.get(k).f>=1); if(g.length) return R.pick(g); }
  /* jede dritte Aufgabe darf neu sein, auch wenn noch viel fällig ist, sonst käme nie etwas dazu */
  if(neu.length&&zsPlatz(S)&&(!faellig.length||S.i%3===2)) return R.pick(neu.slice(0,L.length>20?8:3).filter(k=>{ const g=zsBasis(k); return !g||!st.has(g)||st.get(g).n; })); if(faellig.length) return leicht(faellig); if(F.length) return leicht(F);
  const heutige=frei.filter(k=>st.get(k).n); return R.pick(heutige.length?heutige:neu.length?neu.slice(0,3):L); }

/* ---------- Hilfe in Stufen: 1 = Bild und Trick, 2 = der Trick als kleine Rechnung, 3 = Lösung zum Abtippen ---------- */
/* a Reihen mit je b Punkten. Abgeleitet wird immer aus einer leichteren Aufgabe. */
function zsHilfe(A){ if(A.v) return zsHilfeV(A); let {a,b}=A, vor=""; if(ZS_RANG[b]<ZS_RANG[a]){ [a,b]=[b,a]; vor=`${A.a} × ${A.b} ist dasselbe wie ${a} × ${b}. `; } const m=(x,y)=>`<b>${x} × ${y} = ${x*y}</b>`, r=a*b;
  const H={1:[1,`Einmal die ${b}.`,`Es bleibt bei der ${b}.`],10:[5,`Zehnmal die ${b}: aus Einern werden Zehner.`,`Häng an die ${b} eine 0 an.`],2:[1,`Das Doppelte von ${b}.`,`<b>${b} + ${b}</b>`],5:[5,`5 ist die Hälfte von 10. ${m(10,b)}, davon die Hälfte.`,`Die Hälfte von <b>${10*b}</b>`],
    9:[9,`${m(10,b)}, und eine ${b} weniger.`,`<b>${10*b} − ${b}</b>`],3:[2,`${m(2,b)}, und noch eine ${b} dazu.`,`<b>${2*b} + ${b}</b>`],4:[2,`${m(2,b)}, und das Ganze noch einmal.`,`<b>${2*b} + ${2*b}</b>`],6:[5,`${m(5,b)}, und noch eine ${b} dazu.`,`<b>${5*b} + ${b}</b>`],
    8:[4,`${m(4,b)}, und das Ganze noch einmal.`,`<b>${4*b} + ${4*b}</b>`],7:[5,`${m(5,b)} und ${m(2,b)}.`,`<b>${5*b} + ${2*b}</b>`]}[a];
  /* Bei der 9 steht die zehnte Reihe blass da: Sie wird weggenommen */
  const g=Math.max(5,Math.min(13,Math.floor(112/a)-4)), zeile=i=>`<div class="${i>=a?"z0":i>=H[0]?"z2":""}">${"<i></i>".repeat(b)}</div>`;
  return {bild:`<div class="zspkt" style="--g:${g}px" aria-hidden="true">${Array.from({length:a===9?10:a},(_,i)=>zeile(i)).join("")}</div>`, t:[vor+H[1],vor+H[2],`${A.a} × ${A.b} = <b>${r}</b>. Tippe ${r} ein.`]}; }
function zsHilfeV({a,z}){ const r=z-a, e=z===100?a/10:a%10, p=10-e, voll=z===100?a/10:a, felder=z===100?10:z, feld=n=>`<div class="zsfeld">${Array.from({length:10},(_,i)=>`<i class="${n+i<voll?"an":""}"></i>`).join("")}</div>`;
  const zehn=a%10===0&&z===20, paar=`<b>${e} und ${p}</b> sind verliebt.`, klein=z===20&&!zehn?(a<10?`${paar} Bis 10 fehlen ${p}, dann noch 10.`:`${paar} Also ${a} und …?`):zehn?"10 und 10 sind Zwillinge.":z===100?`${paar} Also ${e} Zehner und ${p} Zehner.`:"";
  return {bild:`<div class="zsfelder" aria-hidden="true">${feld(0)}${felder===20?feld(10):""}</div>`, t:[z===100?"Jedes Feld ist ein Zehner. Wie viele sind noch leer?":"Wie viele Felder sind noch leer?",klein||(r?`Zähle weiter: von ${a} bis 10.`:"Es ist schon voll. Es fehlt nichts."),`${a} + ${r} = <b>${z}</b>. Tippe ${r} ein.`]}; }
const zsText=h=>strip(h).replace(/×/g,"mal").replace(/−/g,"minus").replace(/\+/g,"plus").replace(/=/g,"ist").replace(/…/g,"");

/* ---------- Bilder ---------- */
const ZS_HERZ="M66 95C22 66 6 48 6 29A25 25 0 0 1 66 18A25 25 0 0 1 126 29C126 48 110 66 66 95Z";
function zsHerz(a,b,art){ const f=art==="leer"?["#dbe5d6","#dbe5d6","#4b6459","#4b6459"]:art==="uebt"?["#f3b4c4","#fbdde5","#5c0f25","#5c0f25"]:["#d1335f","#f58aa6","#fff","#4a0a1c"], id="zh"+(zsHerz.n=(zsHerz.n||0)+1), frage=art==="frage", gr=x=>String(x).length>2?26:String(x).length>1?33:38;
  return `<svg class="zsherz" viewBox="-3 -12 138 112" aria-hidden="true"><defs><clipPath id="${id}l"><path d="M-3-12h67v112H-3z"/></clipPath><clipPath id="${id}r"><path d="M68-12h67v112H68z"/></clipPath></defs><path clip-path="url(#${id}l)" fill="${f[0]}" d="${ZS_HERZ}"/><path clip-path="url(#${id}r)" fill="${frage?"#fff":f[1]}"${frage?' stroke="#d1335f" stroke-width="4" stroke-dasharray="7 6"':""} d="${ZS_HERZ}"/><text x="36" y="52" font-size="${gr(a)}" fill="${f[2]}">${a}</text><text class="zsr" x="95" y="52" font-size="${gr(b)}" fill="${frage?"#b3244c":f[3]}">${b}</text></svg>`; }
const zsZeichen=k=>k==="einmaleins"?'<span class="zs11">1×1</span>':sym("heart",1);

/* ---------- Seiten ---------- */
let ZS=null, ZSV="10";   // laufende Runde, gewählte Stufe der verliebten Zahlen
const zsZu=k=>{ stopSpeech(); renderZahlen(k); window.scrollTo(0,0); };
function zsUebersicht(P){ const n=zsFelder(P); return n?`${n} von 100 sitzen`:"Jede Aufgabe sofort wissen"; }
function zsUebersichtV(P){ const n=zsGruppe("v10").filter(k=>zsSitzt(P,k)).length; return n===6?"Zusammen 20 und 100":n?`${n} von 6 Paaren sitzen`:"Zusammen immer 10"; }
/* In den Stand eines Kindes schauen, das noch nie hier war, darf nichts anlegen */
function renderZahlen(k){ const P=ensureRewards(prof()); if(!P) return; if(k) renderZahlen.k=k; k=renderZahlen.k||"einmaleins"; zsStopp(); document.body.classList.remove("ingame"); const scr=$("scr-zahlen"), S=el("div","zsseite"), malen=k==="einmaleins"; stilFuer(stilVon(P)); scr.innerHTML=""; scr.append(topBar(P),pageHead(malen?"1×1":"Verliebte Zahlen",k,zuLernen)); const tip=tippKarte(P,k); (malen?zsTafel:zsHerzen)(P,S); scr.appendChild(S); /* unter dem Knopf, damit Tafel und Knopf auch beim ersten Besuch zu sehen sind */ if(tip) scr.appendChild(tip); showScreen("zahlen"); }
const zsLos=(t,f)=>{ const b=el("button","bigbtn go zslos",`${sym("play",1)}<b>${t}</b>`); b.onclick=f; return b; };
function zsTafel(P,S){ const T=el("div","zstaf"), kopf=n=>{ const b=el("button","zsk"+(zsOffen(P,"m"+n)?" g":""),n); b.setAttribute("aria-label",`${n}er-Reihe ansehen, ${zsReihe(P,n)} von 10 sitzen`); b.onclick=()=>zsBlatt(P,n); return b; }; T.appendChild(el("span","zsx","×")); for(let b=1;b<=10;b++) T.appendChild(el("span","zsx",b));
  for(let a=1;a<=10;a++){ T.appendChild(kopf(a)); for(let b=1;b<=10;b++){ const s=zsVonAufg(P,zsMal(a,b)), c=el("span",s.f===3?"g":s.n?"u":"n",s.n?a*b:""); c.setAttribute("aria-hidden","true"); c.onclick=()=>zsBlatt(P,a); T.appendChild(c); } }
  S.append(el("p","zsstand",`<span><b>${zsFelder(P)} von 100</b> sitzen. Tippe auf eine Reihe.</span>`),T,zsLos("3 Minuten üben",()=>zsStart(P,"m"))); T.appendChild(el("div","zsleg",'<span><i class="g"></i>sitzt</span><span><i class="u"></i>übst du gerade</span><span><i class="n"></i>kommt noch</span>')); }
const zsReihe=(P,n)=>zsGruppe("m"+n).filter(k=>zsSitzt(P,k)).length;
function zsBlitzKnopf(P,id){ const r=P.zs&&P.zs.b&&P.zs.b[id], b=el("button","softbtn zsblitz",`${sym("lightning",1)}<span>Blitzrunde${r?`, Rekord ${r}`:""}</span>`); b.onclick=()=>{ document.querySelectorAll(".overlay").forEach(o=>o.remove()); zsStart(P,id,true); }; return b; }
/* Eine Reihe zum Anschauen, Üben und, wenn sie sitzt, für die Blitzrunde */
function zsBlatt(P,n){ const ov=el("div","overlay"), c=el("div","card zsblatt"), id="m"+n, zu=()=>{ stopSpeech(); ov.remove(); }; ov.setAttribute("role","dialog"); ov.setAttribute("aria-label",n+"er-Reihe"); c.appendChild(el("h2","",`${n}er-Reihe`)); const L=el("div","zsliste"); for(let i=1;i<=10;i++){ const s=zsVonAufg(P,zsMal(i,n)); L.appendChild(el("span",s.f===3?"g":s.n?"u":"n",`${i} × ${n} = <b>${i*n}</b>`)); }
  const los=el("button","bigbtn go",`${sym("play",1)}<b>Diese Reihe üben</b>`), x=el("button","softbtn","Zurück"); los.onclick=()=>{ zu(); zsStart(P,id); }; x.onclick=zu; c.append(L,los); if(zsOffen(P,id)) c.appendChild(zsBlitzKnopf(P,id)); else c.appendChild(el("p","hint",`${zsReihe(P,n)} von 10 sitzen. Sitzen alle, öffnet sich die Blitzrunde.`)); c.appendChild(x); ov.appendChild(c); ov.onclick=e=>{ if(e.target===ov) zu(); }; document.body.appendChild(ov); }
function zsHerzen(P,S){ const auf=zsOffen(P,"v10"); if(!auf) ZSV="10"; const id="v"+ZSV, L=ZS_PAARE[ZSV], n=L.filter(([a,b])=>zsSitzt(P,a+"+"+b)).length, seg=el("div","segbtns zsseg"); seg.setAttribute("role","group"); seg.setAttribute("aria-label","Zusammen");
  ZS_STUFEN.forEach(z=>{ const zu=z!=="10"&&!auf, b=el("button",ZSV===z?"on":"",(zu?sym("lock-simple",1):"")+"zu "+z); b.setAttribute("aria-pressed",ZSV===z); if(zu) b.setAttribute("aria-label",`Zusammen ${z}, noch zu`); b.onclick=()=>{ if(zu){ toast("Das öffnet sich, wenn alle Paare zu 10 sitzen."); return; } ZSV=z; renderZahlen(); }; seg.appendChild(b); });
  const st=el("p","zsstand",`<span>${n===L.length?`<b>Alle ${n}</b> sitzen.`:`Zusammen immer ${ZSV}. <b>${n} von ${L.length}</b> sitzen.`}</span>`); if(zsOffen(P,id)) st.appendChild(zsBlitzKnopf(P,id)); const G=el("div","zspaare n"+L.length); L.forEach(([a,b])=>{ const s=zsVonAufg(P,a+"+"+b), d=el("div","",zsHerz(a,b,s.f===3?"":s.n?"uebt":"leer")); d.setAttribute("role","img"); d.setAttribute("aria-label",`${a} und ${b}, ${s.f===3?"sitzt":s.n?"übst du gerade":"kommt noch"}`); G.appendChild(d); }); S.append(st,seg,G,zsLos("2 Minuten üben",()=>zsStart(P,id))); }

/* ---------- Üben ---------- */
function zsStopp(){ if(ZS){ clearTimeout(ZS.h); clearTimeout(ZS.w); clearInterval(ZS.uhr); } ZS=null; document.removeEventListener("keydown",zsTaste); }
const zsLaut=()=>ST.settings.sound==="an"&&ST.settings.autoread==="an", zsSag=t=>{ if(zsLaut()) speak(t,"de-DE"); };
/* Wird die Aufgabe vorgelesen, gibt es so viel mehr Zeit, wie das Vorlesen etwa dauert */
const zsZeit=S=>zsSchnell(S.P,S.A)+(zsLaut()?2000:0);
function zsStart(P,id,blitz){ zsStopp(); stopSpeech(); const L=zsGruppe(id); ZS={P,id,L,blitz:!!blitz,n:id==="m"?20:12,i:0,ok:0,offen:zsWackelt(P,L),spaeter:[],mal:{},zuletzt:[],schwer:[],f0:new Set(L.filter(k=>zsSitzt(P,k)))}; document.body.classList.add("ingame"); showScreen("zahlen"); document.addEventListener("keydown",zsTaste); window.scrollTo(0,0);
  if(blitz){ const S=ZS; S.bis=Date.now()+60000; S.uhr=setInterval(()=>{ if(ZS!==S) return clearInterval(S.uhr); const r=S.bis-Date.now(), b=document.querySelector(".zsuhr i"); if(b) b.style.width=Math.max(0,r/600)+"%"; if(r<=0) zsBlitzEnde(); },200); } zsNaechste(); }
function zsAufgabe(S,k){ const [x,y]=k.split(/[x+]/).map(Number), d=RNDG.chance(.5); if(k.includes("+")){ const z=x+y, a=d?x:y; return {k,v:1,z,a,e:z-a,f:`Wer passt zur ${a}? Zusammen ${z}.`}; }
  /* Im Blatt einer Reihe steht sie hinten: 4 × 3 gehört zur 3er-Reihe */
  const [a,b]=d?[x,y]:[y,x]; return {k,a,b,e:a*b,f:`${a} mal ${b}`}; }
function zsNaechste(){ const S=ZS; if(!S) return; clearTimeout(S.h); if(!S.blitz&&S.i>=S.n) return zsEnde(); const k=S.blitz?RNDG.pick(S.L.filter(x=>x!==S.zuletzt[S.zuletzt.length-1])):zsWahl(S); S.zuletzt.push(k); S.A=zsAufgabe(S,k); S.buf=""; S.fehl=0; S.hilf=0; S.zu=false; S.t0=Date.now(); zsZeichne(S); if(!S.blitz){ zsSag(S.A.f); zsWarte(S); } }
/* Hilfe kommt von selbst: zuerst kurz nachdem „schnell“ vorbei ist, die nächste Stufe zehn Sekunden später. Die Lösung zeigt erst der dritte Fehler oder die Glühbirne. */
function zsWarte(S){ clearTimeout(S.h); if(S.hilf<2) S.h=setTimeout(()=>{ if(ZS===S&&!S.zu) zsHilf(S); },S.hilf?10000:zsZeit(S)+2000); }
function zsZeichne(S){ const scr=$("scr-zahlen"), A=S.A, top=el("div","gametop"), x=el("button","quit","✕"), f=S.blitz?el("div","zsuhr","<i></i>"):el("div","zsfort",Array.from({length:S.n},(_,i)=>`<i class="${i<S.i?"g":i===S.i?"j":""}"></i>`).join("")); scr.innerHTML=""; x.setAttribute("aria-label","Aufhören"); x.onclick=()=>{ save(); zsZu(S.id[0]==="v"?"verliebt":"einmaleins"); };
  if(S.blitz){ f.firstChild.style.width=Math.max(0,(S.bis-Date.now())/600)+"%"; f.setAttribute("aria-label","Zeit"); } else { f.setAttribute("role","img"); f.setAttribute("aria-label",`Aufgabe ${S.i+1} von ${S.n}`); } const sp=el("button","quit zston",sym("speaker-high",1)); sp.setAttribute("aria-label","Vorlesen"); sp.onclick=()=>speak(S.hilf?zsText(zsHilfe(A).t[S.hilf-1]):A.f,"de-DE",true); top.append(x,f,S.blitz?el("b","zszahl",S.ok):sp);
  const M=el("div","zsauf"), F=el("div","zsfr"), K=el("div","zstas"); F.innerHTML=(A.v?zsHerz(A.a,"?","frage")+`<p class="zssatz"><span>Wer passt zur ${A.a}? </span>Zusammen ${A.z}</p>`:`<div class="zsz${A.a*A.b===100?" lang":""}">${A.a} × ${A.b} = <u>?</u></div>`)+'<div class="zshil" hidden></div><p class="zssr" role="status"></p>';
  [1,2,3,4,5,6,7,8,9,"?",0,"⌫"].forEach(t=>{ const b=el("button",typeof t==="number"?"":"leise",t==="?"?sym("lightbulb",1):t); if(t==="?"){ b.setAttribute("aria-label","Hilfe zeigen"); if(S.blitz) b.style.visibility="hidden"; } if(t==="⌫") b.setAttribute("aria-label","Löschen"); b.onclick=()=>zsTipp(t); K.appendChild(b); }); M.append(F,K); scr.append(top,M); }
function zsTaste(e){ if(!ZS||!$("scr-zahlen").classList.contains("active")||document.querySelector(".overlay")) return; if(/^[0-9]$/.test(e.key)) zsTipp(+e.key); else if(e.key==="Backspace"){ e.preventDefault(); zsTipp("⌫"); } }
function zsZeig(t,art){ const s=$("scr-zahlen"), u=s.querySelector(".zsz u, .zsr"); if(!u) return; u.textContent=t; const f=s.querySelector(".zsfr"); f.classList.toggle("gut",art==="gut"); f.classList.toggle("nein",art==="nein"); }
function zsHilf(S,ziel){ S.hilf=Math.min(3,Math.max(S.hilf+1,ziel||0)); const H=zsHilfe(S.A), d=$("scr-zahlen").querySelector(".zshil"), t=H.t[S.hilf-1]; d.hidden=false; d.innerHTML=H.bild+`<p>${t}</p>`; $("scr-zahlen").querySelector(".zsfr").classList.add("mithilfe"); $("scr-zahlen").querySelector(".zssr").textContent=zsText(t); zsSag(zsText(t)); zsWarte(S); }
function zsTipp(t){ const S=ZS; if(!S||S.zu) return; if(t==="?"){ if(!S.blitz) zsHilf(S); return; } if(t==="⌫"){ S.buf=S.buf.slice(0,-1); zsZeig(S.buf||"?"); return; } const soll=String(S.A.e); S.buf+=t; zsZeig(S.buf); if(S.buf.length<soll.length) return; S.zu=true; const ok=S.buf===soll; zsZeig(S.buf,ok?"gut":"nein"); ok?SFX.ok():SFX.bad();
  if(ok) zsRichtig(S); else { S.fehl++; S.w=setTimeout(()=>{ if(ZS!==S) return; S.zu=false; S.buf=""; zsZeig("?"); if(!S.blitz) zsHilf(S,S.fehl); },S.blitz?300:600); } }
function zsRichtig(S){ const P=S.P, k=S.A.k; clearTimeout(S.h); if(S.blitz){ S.ok++; $("scr-zahlen").querySelector(".zszahl").textContent=S.ok; S.w=setTimeout(()=>{ if(ZS===S) zsNaechste(); },140); return; }
  const w=S.fehl>1?0:S.fehl||S.hilf||Date.now()-S.t0>zsZeit(S)?1:2; if(zsEintragen(P,k,w)&&P.pet) petLearn(P,{sub:"ma",skill:S.A.v?"m_decompose":"m_tables"},S.fehl,true,{});
  zsMerkt(S,k,w); if(w===2) S.ok++; else { S.patzer=S.fehl>0; if(!S.schwer.includes(k)) S.schwer.push(k); } S.i++; save(); S.w=setTimeout(()=>{ if(ZS===S) zsNaechste(); },w===2?450:900); }
/* Reihen und Stufen, die jetzt ganz sitzen: einmalige Belohnung, auch wenn zwei Geräte sie zugleich schaffen */
function zsFertige(P){ const Z=zsVon(P), L=[]; [...Array(10)].map((_,i)=>"m"+(i+1)).concat(ZS_STUFEN.map(z=>"v"+z)).forEach(id=>{ if(!Z.r[id]&&zsAlle(P,id)){ Z.r[id]=1; einmal(P,"zr:"+id,()=>earn(P,10)); L.push(id); } }); return L; }
const zsName=id=>id[0]==="m"?`${id.slice(1)}er-Reihe`:`verliebte Zahlen zu ${id.slice(1)}`;
function zsSchluss(S,titel,html,nochmal){ const P=S.P, scr=$("scr-zahlen"), c=el("div","card zsende"), k=S.id[0]==="v"?"verliebt":"einmaleins"; stopSpeech(); zsStopp(); document.body.classList.remove("ingame"); save(); scr.innerHTML=""; c.innerHTML=`<h2>${titel}</h2>${html}`; const g=el("button","bigbtn go",`${sym("play",1)}<b>Noch einmal</b>`), z=el("button","softbtn",k==="einmaleins"?"Zur Goldtafel":"Zu den Herzen"); g.onclick=nochmal; z.onclick=()=>zsZu(k); c.append(g,z); scr.append(topBar(P),c); showScreen("zahlen"); window.scrollTo(0,0); SFX.win(); setTimeout(()=>checkBadges(P),900); }
function zsEnde(){ const S=ZS, P=S.P, neu=S.L.filter(k=>!S.f0.has(k)&&zsSitzt(P,k)).length, fertig=zsFertige(P); let m=3+10*fertig.length; earn(P,3); m+=lebLohn(P,S.id[0]==="v"?"verliebt":"einmaleins",5); ticketPlus(P,TICKETS.ueben); if(fertig.length||neu) confetti(12); const zeig=k=>{ const [a,b]=k.split(/[x+]/).map(Number); return k.includes("+")?`${a} + ${b} = <b>${a+b}</b>`:`${a} × ${b} = <b>${a*b}</b>`; };
  zsSchluss(S,fertig.length>1?`Gleich ${fertig.length} auf einmal geschafft!`:fertig.length?(fertig[0][0]==="v"?`Die verliebten Zahlen zu ${fertig[0].slice(1)} sitzen!`:`Die ${zsName(fertig[0])} sitzt!`):S.ok===S.n?"Alles sofort gewusst!":"Gut geübt!",`<p><b>${S.ok} von ${S.n}</b> sofort gewusst.${neu?` ${neu===1?"Eine Aufgabe sitzt":neu+" Aufgaben sitzen"} jetzt neu.`:""}</p>${fertig.length?`<p>${fertig.map(zsName).map((n,i)=>i?n:n[0].toUpperCase()+n.slice(1)).join(", ")}: ${fertig.length>1?"Die Blitzrunden sind":"Die Blitzrunde ist"} offen.</p>`:""}${fertig.includes("v10")?"<p>Jetzt kannst du auch bis 20 und bis 100 üben.</p>":""}${S.schwer.length?`<h3>Diese kommen bald wieder</h3><div class="zsliste">${S.schwer.slice(0,8).map(k=>`<span class="u">${zeig(k)}</span>`).join("")}</div>`:""}<p class="zslohn">+${m} 🪙 · +${TICKETS.ueben} 🎟️</p>`,()=>zsStart(P,S.id)); }
function zsBlitzEnde(){ const S=ZS, P=S.P, Z=zsVon(P), alt=Z.b[S.id]||0, rek=S.ok>alt; if(rek) Z.b[S.id]=S.ok; const m=S.ok?lebLohn(P,"blitz",3):0; if(rek&&alt) confetti(12); zsSchluss(S,rek&&alt?"Neuer Rekord!":"Zeit um!",`<p class="zsgross">${S.ok}</p><p>${S.ok===1?"Aufgabe":"Aufgaben"} in 60 Sekunden${alt?`, Rekord ${Math.max(alt,S.ok)}`:""}.</p>${m?`<p class="zslohn">+${m} 🪙</p>`:""}`,()=>zsStart(P,S.id,true)); }
