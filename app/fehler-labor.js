/* Lern-Zoo: Fehlerbericht für 7e bis 1re. Zeigt Eltern, was im Labor falsch war (p.fehler, geschrieben von fehlerMerken in labor/labor.js).
   Nur im Elternbereich. Die Jugendlichen sehen im Labor keine Liste (Wahl des Besitzers, 30.12.2026). */
let ELL=null;   // welcher Jugendliche, null = der erste
const FL_TAGE=30, flFehler=p=>(Array.isArray(p.fehler)?p.fehler:[]).filter(f=>f&&f.n&&f.f&&f.d>=addDays(todayStr(),-FL_TAGE));
function flAuf(id){ ELL=id; elGeh("labor"); }
/* Eine Zeile je Jugendlichem auf der Übersicht */
function flListe(scr){ const L=laborLeute(); if(!L.length) return; const c=el("div","card elliste"); c.appendChild(el("h2","","7e bis 1re"));
  L.forEach(p=>{ const n=flFehler(p).length, b=el("button","elzeile"+(ELP==="labor"&&flWer(L)===p?" an":""),`<i>${sym("chart-line-up")}</i><span><b data-deutsch="1">${esc(p.name||"Ohne Namen")}</b><small>${n?`${n>1?n:"Ein"} Fehler in ${FL_TAGE} Tagen`:flWeg(p)?"Speicher war voll":"Noch keine Fehler gemerkt"}</small></span>`); b.onclick=()=>flAuf(p.id); c.appendChild(b); }); scr.appendChild(c); }
const flWeg=p=>p.fehlerWeg>=addDays(todayStr(),-FL_TAGE);   // Bericht ging wegen vollem Speicher verloren
const flWer=L=>L.find(p=>p.id===ELL)||L[0];
/* Formelsatz erst laden, wenn eine Formel vorkommt */
let FLK=null;
function flKatex(){ return FLK||(FLK=new Promise((ok,nein)=>{ const c=el("link"), s=el("script"); c.rel="stylesheet"; c.href="labor/katex/katex.min.css"; s.src="labor/katex/katex.min.js"; s.onload=ok; s.onerror=()=>{ FLK=null; c.remove(); s.remove(); nein(); }; document.head.append(c,s); })); }
const flTex=(s,gross)=>String(s==null?"":s).split("$").map((x,i)=>i%2?(window.katex?katex.renderToString(x,{throwOnError:false,displayMode:!!gross,strict:false}):esc(x)):x).join("");
/* Kennungen im Bild eindeutig machen, sonst holt ein Bild die Farben des anderen */
let FLB=0;
const flBild=b=>{ const v="fl"+(++FLB)+"-"; return b.replace(/\bid="/g,'id="'+v).replace(/url\(#/g,"url(#"+v).replace(/href="#/g,'href="#'+v); };
function flZeile(f){ const r=el("div","fbz flz"), D=(c,x)=>{ const e=el("div",c,x); e.dataset.deutsch=1; r.appendChild(e); }; D("fbq",flTex(f.q)); if(f.s) D("show",flTex("$"+f.s+"$",true)); if(f.c){ const e=el("pre"); e.textContent=f.c; e.dataset.deutsch=1; r.appendChild(e); }
  if(f.b===1) r.appendChild(el("p","hint","Mit Bild, zum Speichern zu groß.")); else if(f.b) D("flb",flBild(f.b));
  r.appendChild(el("p","fla",`Antwort: <s data-deutsch="1">${flTex(f.g)}</s>`)); r.appendChild(el("p","fla",`Richtig: <b data-deutsch="1">${flTex(f.r)}</b>`)); r.appendChild(el("small","",`<span>${niceDate(f.d)}</span>${f.h?" · <span>mit Hilfe</span>":""}`));
  if((f.ex||[]).length){ const b=el("button","softbtn",f.k?"Kurz erklärt":"So geht es"); b.onclick=()=>{ const w=el("div","flw",f.ex.map(x=>`<p>${flTex(x)}</p>`).join("")); w.dataset.deutsch=1; b.replaceWith(w); }; r.appendChild(b); } return r; }
function flKarte(p){ const c=karteMit("🔎 Was war falsch?"), L=flFehler(p); if(flWeg(p)) c.appendChild(el("p","","Der Speicher dieses Geräts war voll. Darum sind gemerkte Fehler verloren gegangen.")); if(!L.length){ c.appendChild(el("p","hint",`Hier steht nach der nächsten Runde im Labor, welche Aufgaben ${esc(p.name||"dein Kind")} falsch hatte, mit der richtigen Antwort.`)); return c; }
  c.appendChild(el("p","hint",`Die letzten ${FL_TAGE} Tage, das Häufigste zuerst. Der Sprint und Zwischenschritte zählen nicht mit. Zu sehen sind nur Aufgaben von diesem Gerät.`)); const box=el("div"); c.appendChild(box);
  /* Ein Thema sitzt, wenn die letzten 8 Aufgaben fast alle richtig waren, wie im Labor (fill) */
  const sitzt=id=>((p.t&&p.t[id]||{}).h||[]).reduce((a,b)=>a+b,0)/8>=.85, G=new Map(); L.slice().reverse().forEach(f=>{ if(!G.has(f.id)) G.set(f.id,[]); G.get(f.id).push(f); }); const R=[...G].sort((a,b)=>sitzt(a[0])-sitzt(b[0])||b[1].length-a[1].length);
  const gruppe=([id,A])=>{ const b=el("div"); A.slice(0,5).forEach(f=>b.appendChild(flZeile(f))); if(A.length>5){ const m=el("button","softbtn breit",`Noch ${A.length-5} zeigen`); m.onclick=()=>m.replaceWith(...A.slice(5).map(flZeile)); b.appendChild(m); }
    return akk(`<span>${A[0].n.startsWith(A[0].f+":")?"":`<span>${esc(A[0].f)}</span>: `}<span>${esc(A[0].n)}</span></span> <small class="fln">${sitzt(id)?"sitzt inzwischen ✓":`${A.length>1?A.length:"Ein"} Fehler`}</small>`,b,"fl-"+id); };
  const zeig=()=>{ box.innerHTML=""; R.slice(0,5).forEach(g=>box.appendChild(gruppe(g))); if(R.length>5){ const m=el("button","softbtn breit",`Alle ${R.length} Themen zeigen`); m.onclick=()=>m.replaceWith(...R.slice(5).map(gruppe)); box.appendChild(m); } };
  if(window.katex||!L.some(f=>f.s||[f.q,f.g,f.r,...(f.ex||[])].some(x=>String(x).includes("$")))) zeig(); else flKatex().then(zeig,()=>{ zeig(); box.prepend(el("p","hint","Formeln konnten nicht geladen werden. Bitte Internet prüfen.")); }); return c; }
function elLabor(P,scr){ const L=laborLeute(), p=flWer(L); if(!p){ scr.appendChild(el("p","hint","Im Labor lernt noch niemand.")); return; }
  if(L.length>1){ const g=el("div","segbtns kwahl"); g.dataset.deutsch=1; L.forEach(q=>{ const b=el("button",q===p?"on":"",esc(q.name||"Ohne Namen")); b.setAttribute("aria-pressed",q===p); b.onclick=()=>flAuf(q.id); g.appendChild(b); }); scr.appendChild(g); }
  const t=el("p","",`<b>${esc(p.name||"Ohne Namen")}</b>, ${esc(lycName(p))}`); t.dataset.deutsch=1; scr.append(t,flKarte(p)); }
