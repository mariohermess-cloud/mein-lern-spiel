/* Lern-Zoo: Elternbereich und Hilfetexte in anderen Sprachen. Aufgaben und Kinderseiten bleiben auf Deutsch.
   Der Code bleibt deutsch. Nach dem Zeichnen ersetzt ein Beobachter die deutschen Sätze durch die Übersetzung aus sprache/<kürzel>.js.
   Schlüssel ist der deutsche Satz: Zahlen als #, Namen der Kinder als @, Tags ohne Angaben (<b>, <a>), ohne Zeichen am Anfang.
   ¤ steht für ein Datum mit Wochentag, ~ für beliebigen Text. Mehrere Sätze hintereinander werden einzeln gesucht. In der Übersetzung holt $2 die zweite Zahl oder das zweite Stück, wenn die Reihenfolge anders ist.
   Fehlt ein Satz, bleibt er deutsch. Prüfen: tools/sprache-pruefen.mjs */
const UESPR={de:"Deutsch",fr:"Français",pt:"Português",en:"English"}, UELANG={de:"de-DE",fr:"fr-FR",pt:"pt-PT",en:"en-GB"}, UEW={};
let UEM=null;   // Schlüssel mit ~, einmal je Sprache vorbereitet
const ueWahl=()=>ST&&ST.settings.elspr;
/* Sprache des Elternbereichs: gewählt, sonst die des Geräts, sonst Deutsch. Hilfetexte der Kinder wechseln nur nach ausdrücklicher Wahl. */
function ueSprache(){ const w=ueWahl(); if(UESPR[w]) return w; const g=(navigator.language||"de").slice(0,2).toLowerCase(); return UESPR[g]?g:"de"; }
const hilfeSprache=()=>UESPR[ueWahl()]?ueWahl():"de";
const ueRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function ueNamen(){ const L=[]; Object.values(ST.profiles||{}).forEach(p=>p.name&&L.push(p.name)); try{ laborLeute().forEach(p=>p.name&&L.push(p.name)); }catch(e){} return [...new Set(L)].filter(n=>n.length>1).sort((a,b)=>b.length-a.length); }
/* „Samstag, 26. Dezember“ in der gewählten Sprache */
const UETAG="Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag".split(" "), UEMON="Januar Februar März April Mai Juni Juli August September Oktober November Dezember".split(" "), UEDATUM=new RegExp(`(${UETAG.join("|")}), (\\d+)\\. (${UEMON.join("|")})`,"g");
function ueDatum(m,l){ const [,t,d,mo]=m, f=(o,x)=>new Intl.DateTimeFormat(UELANG[l],o).format(x), w=f({weekday:"long"},new Date(2024,0,1+UETAG.indexOf(t))), n=f({month:"long"},new Date(2024,UEMON.indexOf(mo),1)); return l==="pt"?`${w}, ${d} de ${n}`:`${w} ${d} ${n}`; }
/* Satz in Schlüssel und Teile zerlegen */
function ueTeile(s){ const z={tags:[],n:[],w:[],d:[]}; let t=String(s).replace(/\s+/g," ").trim();
  t=t.replace(/<(\w+)\s[^>]*>/g,(m,n)=>{ z.tags.push(m); return `<${n}>`; });
  const N=ueNamen(); if(N.length) t=t.replace(new RegExp(`(^|[^\\p{L}\\d])(${N.map(n=>ueRe(esc(n))).join("|")})(?![\\p{L}\\d])`,"gu"),(m,a,n)=>{ z.w.push(n); return a+"@"; });
  t=t.replace(UEDATUM,(...m)=>{ z.d.push(m); return "¤"; });
  t=t.replace(/\d+(?:[.,:]\d+)*/g,m=>{ z.n.push(m); return "#"; });
  z.vor=(t.match(/^[^\p{L}#@¤~<„“(+]+/u)||[""])[0]; z.k=t.slice(z.vor.length); return z; }
function ueFuell(u,z,w,spr){ let i=0,j=0,k=0,l=0; const tag=z.tags.slice(); return z.vor+u.replace(/<(\w+)>/g,(m,n)=>{ const x=tag.findIndex(t=>t.startsWith("<"+n+" ")); return x<0?m:tag.splice(x,1)[0]; }).replace(/\$(\d)|#|@|~|¤/g,(m,d)=>m==="¤"?(z.d[l]?ueDatum(z.d[l++],spr):""):d?((w&&w.length?w:z.n)[d-1]||""):m==="#"?(z.n[i++]||""):m==="@"?(z.w[j++]||""):(w&&w[k++]||"")); }
/* In Sätze teilen, Lücken und <br> bleiben als eigene Stücke. „3. Klasse“ ist kein Satzende, „2026. Klasse“ schon. Ohne Rückblick im Muster, den ältere iPads nicht kennen. */
function ueSaetze(s){ return s.replace(/([.!?…](?:<\/b>)?)\s+(?=[„(<\p{Lu}\d])/gu,(m,a,i,g)=>a[0]==="."&&/(^|\D)\d{1,3}$/.test(g.slice(0,i))?m:a+"\u0005 \u0005").replace(/<br>/g,"\u0005<br>\u0005").split("\u0005").filter(Boolean); }
/* Übersetzen; null, wenn es keine Übersetzung gibt */
function ue(s,spr){ const l=spr||ueSprache(), D=UEW[l]; if(!D) return null; const z=ueTeile(s); if(!/\p{L}|¤/u.test(z.k.replace(/<[^>]*>/g,""))) return null;
  if(D[z.k]!=null) return ueFuell(D[z.k],z,null,l);
  if(z.k==="¤") return z.vor+ueDatum(z.d[0],l);
  let m=z.k.match(/^<b>((?:(?!<\/b>).)*)<\/b>$/); if(m){ const i=ue(String(s).trim().replace(/^[^<]*<b[^>]*>|<\/b>$/g,""),l); return i==null?null:z.vor+"<b>"+i+"</b>"; }
  const T=ueSaetze(String(s));   // mehrere Sätze: jeden für sich
  if(T.length>1){ const U=T.map(x=>/^(<br>|\s*)$/.test(x)?x:ue(x,l)); if(U.every(x=>x!=null)) return U.join(""); const g=ueMuster(z,D,l); if(g!=null) return g; return U.some((x,i)=>x!=null&&/\p{L}/u.test(T[i])&&T[i]!=="<br>")?U.map((x,i)=>x==null?T[i]:x).join(""):null; }
  const g=ueMuster(z,D,l); if(g==null&&window.UEFEHLT) UEFEHLT.add(z.k); return g; }
/* Schlüssel mit ~: die Stücke werden selbst übersetzt, Aufzählungen Teil für Teil */
function ueMuster(z,D,l){ if(!UEM||UEM.D!==D) UEM={D,L:Object.keys(D).filter(k=>k.includes("~")).sort((a,b)=>b.replace(/~/g,"").length-a.replace(/~/g,"").length).map(k=>[new RegExp("^"+ueRe(k).replace(/~/g,"(.+?)")+"$","u"),D[k]])};
  const m=UEM.L.map(([re,u])=>[z.k.match(re),u,re]).find(x=>x[0]); if(!m) return null;
  /* jede Zahl, jeder Name und jedes Datum bekommt eine Nummer, damit nach dem Zerlegen klar ist, was wohin gehört */
  let n=0, w=0, d=0; const voll=z.k.replace(/[#@¤]/g,c=>c==="#"?`\u0001${n++}\u0004`:c==="@"?`\u0002${w++}\u0004`:`\u0003${d++}\u0004`), re=new RegExp(m[2].source.replace(/#/g,"\u0001\\d+\u0004").replace(/@/g,"\u0002\\d+\u0004").replace(/¤/g,"\u0003\\d+\u0004").replace(/^\^|\$$/g,"").split("(.+?)").map(x=>`(${x})`).join("(.+?)").replace(/^|$/g,(q,i)=>i?"$":"^"),"u"), v=voll.match(re); if(!v) return null;
  const echt=x=>x.replace(/([\u0001-\u0003])(\d+)\u0004/g,(q,a,i)=>a==="\u0001"?z.n[i]:a==="\u0002"?z.w[i]:z.d[i][0]), eins=x=>ue(x,l)||(x.includes(", ")?x.split(", ").map(y=>ue(y,l)||y).join(", "):x), T=v.slice(1), W=T.filter((x,i)=>i%2).map(x=>eins(echt(x))), fest=T.filter((x,i)=>!(i%2)).join(" ");
  const hol=(c,L)=>[...fest.matchAll(new RegExp(c+"(\\d+)\u0004","g"))].map(q=>L[q[1]]);
  return ueFuell(m[1],{tags:z.tags,vor:z.vor,n:hol("\u0001",z.n),w:hol("\u0002",z.w),d:hol("\u0003",z.d)},W,l); }
const ueT=s=>ue(s)||s;
const UEINNEN=new Set(["B","STRONG","EM","I","BR","A"]), UEATTR=["aria-label","placeholder","title","alt"];
function ueSatz(e){ let text=false; for(const c of e.childNodes) if(c.nodeType===3&&/\p{L}/u.test(c.nodeValue)) text=true; if(!text||!e.firstElementChild) return false; return [...e.querySelectorAll("*")].every(x=>UEINNEN.has(x.tagName)&&!x.onclick&&!x.dataset.deutsch); }
function ueBaum(w){ if(w.nodeType===3){ ueText(w); return; } if(w.nodeType!==1||w.closest("[data-deutsch],script,style,textarea,svg")) return;
  UEATTR.forEach(a=>{ const v=w.getAttribute(a); if(v&&w["__ue"+a]!==v){ const u=ue(v); if(u!=null){ w["__ue"+a]=u; w.setAttribute(a,u); } } });
  if(ueSatz(w)){ if(w.__ue===w.innerHTML) return; const u=ue(w.innerHTML); if(u!=null){ w.innerHTML=u; w.__ue=w.innerHTML; } return; }
  [...w.childNodes].forEach(ueBaum); }
function ueText(t){ const v=t.nodeValue; if(!/\p{L}/u.test(v)||t.__ue===v) return; const p=t.parentElement; if(!p||p.closest("[data-deutsch],script,style,textarea,svg")) return;
  for(let e=p,i=0;e&&i<3;e=e.parentElement,i++) if(e.__ue===e.innerHTML) return;
  const u=ue(esc(v)); if(u==null) return; const h=document.createElement("textarea"); h.innerHTML=u; const r=(v.match(/^\s*/)||[""])[0]+h.value+(v.match(/\s*$/)||[""])[0]; t.__ue=r; t.nodeValue=r; }
const ueEltern=()=>{ const s=document.getElementById("scr-parents"); return !!s&&s.classList.contains("active"); };
let UEO=null;
function ueLauf(M){ if(ueSprache()==="de"||!UEW[ueSprache()]) return; const E=document.getElementById("scr-parents"), an=ueEltern();
  M.forEach(m=>{ const z=m.target.nodeType===1?m.target:m.target.parentElement; if(!z||!z.isConnected||!(E.contains(z)||an&&z.closest("#toast,.overlay")||an&&z===document.body)) return;
    if(m.type==="childList") m.addedNodes.forEach(n=>{ if(z===document.body&&!(n.nodeType===1&&n.matches(".overlay,#toast"))) return; if(n.parentElement&&UEINNEN.has(n.parentElement.tagName)===false&&ueSatz(n.parentElement)) ueBaum(n.parentElement); else ueBaum(n); }); else if(m.type==="characterData") ueText(m.target); else ueBaum(m.target); }); UEO.takeRecords(); }
function ueLaden(l){ return l==="de"||UEW[l]?Promise.resolve():new Promise((ok,nein)=>{ const s=document.createElement("script"); s.src=`sprache/${l}.js`; s.onload=ok; s.onerror=nein; document.head.appendChild(s); }); }
function ueStart(){ const l=ueSprache(); document.getElementById("scr-parents").lang=l; ueLaden(l).then(()=>{ if(!UEO){ UEO=new MutationObserver(ueLauf); UEO.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:UEATTR}); } if(l!=="de") ueBaum(document.getElementById("scr-parents")); }).catch(()=>{ toast("Die Sprache konnte nicht geladen werden. Bitte Internet prüfen."); }); }
/* Auswahl oben im Elternbereich */
function ueWaehler(){ const g=el("div","segbtns uespr"), jetzt=ueSprache(); g.dataset.deutsch=1; Object.entries(UESPR).forEach(([k,n])=>{ const b=el("button",k===jetzt?"on":"",n); b.lang=k; b.setAttribute("aria-pressed",k===jetzt); b.onclick=()=>{ ST.settings.elspr=k; save(); ueLaden(k).then(()=>{ ueStart(); renderParents(); }).catch(()=>toast("Die Sprache konnte nicht geladen werden. Bitte Internet prüfen.")); }; g.appendChild(b); }); return g; }
{ const alt=window.confirm.bind(window); window.confirm=t=>alt(ueEltern()&&ue(String(t))||t); }
