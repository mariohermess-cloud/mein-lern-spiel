/* Stimmhilfe: Oberfläche. Seiten: start, sicht, pruefen, plan, anleitung, stimmen, durch; Tasten einstellen steht in mechanik.js. Rechnung in klang.js und plan.js, Mikrofon in mikro.js.
   Auf dem Handy steht nur, was man mit dem Hammer in der Hand braucht. Ab 700 px kommen Seitenspalte und Verlauf dazu (stimmen.css, .nurbreit). */
const $=q=>document.querySelector(q), app=$("#app"), KEY="stimmen_v1";
const leer=()=>({mess:{},sicht:{},gesehen:false,ziel:null,durch:null,fertig:{},pos:0,s2:32,s3:49,verlauf:[]});
let S=leer(); try{ S=Object.assign(leer(),JSON.parse(localStorage.getItem(KEY)||"{}")); }catch(e){}
const merk=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} };
const el=(t,c,h)=>{ const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e; };
const knopf=(txt,f,c="b")=>{ const b=el("button",c,txt); b.type="button"; b.onclick=f; return b; };
const zahl=(x,n=0)=>(Math.abs(x)<.5*10**-n?0:x).toFixed(n).replace(".",",").replace("-","−"), cents=x=>zahl(x,Math.abs(x)<10?1:0);
/* Saiten je Ton: die meisten Klaviere haben tief unten eine, dann zwei, ab der Mitte drei */
const saitenZahl=m=>m>=S.s3?3:m>=S.s2?2:1;
function saitenSetzen(m,n){ if(n===1){ S.s2=Math.max(S.s2,m+1); S.s3=Math.max(S.s3,S.s2); } else if(n===2){ S.s2=Math.min(S.s2,m); S.s3=Math.max(S.s3,m+1); } else { S.s3=Math.min(S.s3,m); S.s2=Math.min(S.s2,S.s3); } merk(); }
const NAMEN=["c","cis","d","dis","e","f","fis","g","gis","a","b","h"], schwarz=m=>[1,3,6,8,10].includes(m%12);
function name(m){ const o=Math.floor(m/12)-1, n=NAMEN[m%12], G=n[0].toUpperCase()+n.slice(1); return o<=0?G+"<sub>2</sub>":o===1?G+"<sub>1</sub>":o===2?G:o===3?n:`${n}<sup>${o-3}</sup>`; }
const klar=m=>name(m).replace(/<.*?>/g,"");

/* ---- Klaviatur: alle 88 Tasten, darüber je Taste ein Strich für die Abweichung ---- */
const WEISS=[]; for(let m=21;m<=108;m++) if(!schwarz(m)) WEISS.push(m);
function tastatur(o={}){ const B=10, H=52, oben=o.werte?46:0, W=WEISS.length*B, x=m=>schwarz(m)?WEISS.indexOf(m-1)*B+B-3:WEISS.indexOf(m)*B, F=m=>o.farbe?o.farbe(m):"", R=[];
  const taste=m=>`<rect data-m="${m}" x="${x(m)+(schwarz(m)?0:.4)}" y="${oben}" width="${schwarz(m)?6:B-.8}" height="${schwarz(m)?H*.62:H}" rx="1" class="${schwarz(m)?"ts":"tw"} ${F(m)} ${m===o.jetzt?"jetzt":""}"/>`;
  if(o.werte){ R.push(`<path d="M0 ${oben/2}H${W}" stroke="var(--linie)"/>`); for(let m=21;m<=108;m++){ const v=o.werte(m); if(v==null) continue; const h=Math.sign(v)*Math.max(1.5,Math.min(oben/2-2,Math.sqrt(Math.abs(v))*2.6)), c=x(m)+(schwarz(m)?3:B/2)-1.8; R.push(`<rect x="${c}" y="${h>0?oben/2-h:oben/2}" width="3.6" height="${Math.abs(h)}" rx="1" class="w ${F(m)}"/>`); } }
  WEISS.forEach(m=>R.push(taste(m))); for(let m=21;m<=108;m++) if(schwarz(m)) R.push(taste(m));
  if(o.jetzt) R.push(`<path d="M${x(o.jetzt)+(schwarz(o.jetzt)?3:B/2)} ${oben+H+3}l5 8h-10z" fill="var(--messing)"/>`);
  const d=el("div","tastatur"+(o.tipp?" tippbar":""),`<svg viewBox="0 0 ${W} ${oben+H+12}" role="img" aria-label="${o.jetzt?"Klaviatur, markiert ist "+klar(o.jetzt)+", Taste "+(o.jetzt-20)+" von links":"Klaviatur mit allen 88 Tasten"}">${R.join("")}</svg>`);
  if(o.tipp) d.onclick=e=>{ const m=e.target.dataset&&e.target.dataset.m; if(m) o.tipp(+m); }; return d; }
/* Ausschnitt: gut eine Oktave rund um die gesuchte Taste, groß genug zum Finden */
function ausschnitt(j){ let a=j-j%12; if(j%12>7) a+=5; else if(a+16<=108&&a>=21) a+=0; a=Math.max(21,Math.min(a,96)); while(schwarz(a)) a--; const L=[]; for(let m=a;L.filter(q=>!schwarz(q)).length<8&&m<=108;m++) L.push(m); if(schwarz(L[L.length-1])) L.pop();
  const w=L.filter(m=>!schwarz(m)), B=40, x=m=>schwarz(m)?w.indexOf(m-1)*B+B-12:w.indexOf(m)*B, r=m=>`<rect x="${x(m)+(schwarz(m)?0:1)}" y="0" width="${schwarz(m)?24:B-2}" height="${schwarz(m)?62:100}" rx="4" class="${schwarz(m)?"ts":"tw"} ${m===j?"ziel":""}"/>`;
  return el("div","ausschnitt",`<svg viewBox="0 0 ${w.length*B} 100" aria-hidden="true">${w.map(r).join("")}${L.filter(schwarz).map(r).join("")}${schwarz(j)?"":`<text x="${x(j)+B/2}" y="88" text-anchor="middle">${NAMEN[j%12]}</text>`}</svg>`); }

/* ---- Seitenwechsel über die Adresse, damit die Zurück-Taste funktioniert ---- */
let STOPP=null; const SEITEN={}; const geh=s=>{ if(location.hash.slice(1)===s) zeig(); else location.hash=s; };
function zeig(){ if(STOPP){ STOPP(); STOPP=null; } const s=location.hash.slice(1)||"start", f=SEITEN[s]||SEITEN.start; app.innerHTML=""; app.className="s-"+(SEITEN[s]?s:"start"); f(); window.scrollTo(0,0); }
window.addEventListener("hashchange",zeig);
function kopf(t,zur="start"){ const h=el("header","kopf"); const z=el("a","zur","<span aria-hidden='true'>‹</span>"); z.setAttribute("aria-label","Zurück"); z.href=zur==="aus"?"../index.html":"#"+zur; h.append(z,el("h1","",t)); app.appendChild(h); return h; }

/* ---- Start ---- */
SEITEN.start=()=>{ kopf("Klavier stimmen","aus"); const n=Object.keys(S.mess).length, l=n>=6?PLAN.lage(S.mess):null;
  const schritt=!Object.keys(S.sicht).length?0:!l||l.n<PLAN.KURZ.length-3?1:S.ziel==null?2:!S.gesehen?3:4;
  const L=[["sicht","Ansehen","Zustand von Saiten und Wirbeln"],["pruefen","Messen","Die App hört zu, wie weit es verstimmt ist"],["plan","Weg wählen","Schonend, auf 440 Hz oder nur einzelne Töne"],["anleitung","Werkzeug und Griff","So geht es, ohne etwas kaputt zu machen"],["stimmen","Stimmen","Taste für Taste, mit Anzeige"]];
  const b=el("section","held"); b.append(el("p","gross",n?l?`Dein Klavier steht ${lageText(l)}.`:"Die Messung ist angefangen.":"Die App hört dein Klavier ab und führt dich Saite für Saite durch das Stimmen."));
  if(l) b.append(tastatur({werte:m=>l.ab[m]==null?null:l.ab[m],farbe:farbeVon(l)}));
  b.append(knopf(["Los geht’s","Klavier messen","Weg wählen","Anleitung lesen",S.durch?"Weiter stimmen":"Stimmen"][schritt],()=>geh(L[schritt][0]),"b haupt")); app.appendChild(b);
  const o=el("ol","schritte"); L.forEach(([k,t,u],i)=>{ const li=el("li",i<schritt?"fertig":i===schritt?"dran":""), a=el("a","",`<i>${i<schritt?"✓":i+1}</i><span><b>${t}</b><small>${u}</small></span>`); a.href="#"+k; if(i>schritt&&(i===2||i===4)){ a.removeAttribute("href"); a.setAttribute("aria-disabled","true"); } li.appendChild(a); o.appendChild(li); }); app.appendChild(o);
  const me=el("a","extra","<b>Hammer reagiert zu spät?</b><small>Tasten einstellen: prüfen, woran es liegt, und Schritt für Schritt nachstellen. Am besten vor dem Stimmen.</small>"); me.href="#mechanik"; app.appendChild(me);
  app.appendChild(el("p","klein","Für Erwachsene. Saiten stehen unter hoher Spannung und können reißen. Der Ton bleibt auf dem Gerät und wird nicht gespeichert."));
  if(n) app.appendChild(knopf("Neues Klavier, von vorn anfangen",()=>{ if(confirm("Messung und Fortschritt für dieses Klavier löschen?")){ S=leer(); merk(); zeig(); } },"link")); };
const lageText=l=>Math.abs(l.mitte)<=5?"auf der richtigen Höhe (440 Hz)":`im Schnitt ${zahl(Math.abs(l.mitte))} Cent zu ${l.mitte<0?"tief":"hoch"}, das ist ${Math.abs(l.mitte)<30?"weniger als ein Drittel eines Halbtons":Math.abs(l.mitte)<70?"etwa ein halber Halbton":Math.abs(l.mitte)<92?"fast ein Halbton":Math.abs(l.mitte)<130?"etwa ein Halbton":"mehr als ein Halbton"}`;
const farbeVon=l=>m=>{ if(l.ab[m]==null) return ""; const a=Math.abs(l.ab[m]), r=S.mess[m]; return a>PLAN.toleranz(m)*6||a>25?"weit":a>Math.max(4,PLAN.toleranz(m)*2)||PLAN.unrein(m,r)?"etwas":"gut"; };

/* ---- Sichtprüfung ---- */
SEITEN.sicht=()=>{ kopf("Erst ansehen"); app.appendChild(el("p","","Öffne den Deckel und leuchte hinein. Tipp an, was zutrifft. Trifft nichts zu, geht es gleich weiter.")); const g=el("div","wahl");
  TEXT.sicht.forEach(([k,t,u])=>{ const b=el("button",S.sicht[k]?"an":"",`<i></i><span><b>${t}</b>${u?`<small>${u}</small>`:""}</span>`); b.type="button"; b.setAttribute("aria-pressed",!!S.sicht[k]); b.onclick=()=>{ S.sicht[k]=!S.sicht[k]; b.className=S.sicht[k]?"an":""; b.setAttribute("aria-pressed",S.sicht[k]); hin(); }; g.appendChild(b); }); const h=el("div","hinweis"); app.append(g,h);
  const hin=()=>{ const z=S.sicht, T=[]; if(z.riss) T.push("<b>Bitte nicht selbst stimmen.</b> Ein Riss kann unter der Spannung weiterreißen. Lass zuerst eine Fachperson schauen. Messen kannst du trotzdem."); if(z.locker) T.push("<b>Lockere Wirbel halten die Stimmung nicht.</b> Eine Fachperson kann dickere Wirbel einsetzen. Vorher lohnt sich das Stimmen kaum."); if(z.rost||z.fehlt||z.alt) T.push("<b>Hier können Saiten reißen.</b> Die App empfiehlt dir dann, das Klavier auf seiner jetzigen Höhe sauber zu stimmen."); if(z.daempfer) T.push("<b>Dämpfer:</b> Stimmen geht trotzdem. Warte zwischen zwei Tasten, bis es still ist. Willst du die Filze bald erneuern, mach das zuerst und stimme danach."); h.innerHTML=T.map(t=>`<p>${t}</p>`).join(""); h.hidden=!T.length; }; hin();
  app.appendChild(knopf("Weiter zum Messen",()=>{ S.sicht.ok=true; merk(); geh("pruefen"); },"b haupt")); };

/* ---- Mikrofon an ---- */
async function mikroAn(){ try{ await MIK.start(); return true; }catch(e){ const T={NotAllowedError:"Das Mikrofon ist gesperrt. Erlaube es in den Einstellungen des Browsers für diese Seite und tipp dann noch einmal.",NotFoundError:"An diesem Gerät wurde kein Mikrofon gefunden.",NotSupportedError:"Dieser Browser gibt das Mikrofon nicht frei. Öffne die Seite auf iPhone und iPad in Safari, auf Android in Chrome."}; meldung(T[e.name]||"Das Mikrofon ließ sich nicht starten. Schließ andere Apps, die es benutzen, und versuch es noch einmal."); return false; } }
function meldung(t){ const a=$(".meldung"); if(a) a.remove(); const m=el("div","meldung",`<p>${t}</p>`); m.setAttribute("role","alert"); m.appendChild(knopf("Verstanden",()=>m.remove())); document.body.appendChild(m); }
document.addEventListener("visibilitychange",()=>{ if(document.hidden&&MIK.an){ MIK.stop(); MIK.weg&&MIK.weg(); } });
const warte=ms=>new Promise(r=>setTimeout(r,ms));

/* ---- Messen: eine Taste nach der anderen, einmal anschlagen ---- */
let PRUEF=null;   // Tastenliste, null = Auswahl zeigen
SEITEN.pruefen=()=>{ kopf("Messen"); const wieder=S.durch&&S.durch.fertig;
  const c=el("section","held"); c.append(el("p","gross","Schlag jede Taste an, die die App zeigt, und lass sie liegen, bis der Haken kommt."),el("ul","punkte","<li>iPad oder Handy oben auf das Klavier legen</li><li>Fernseher und Musik aus, keine Kopfhörer verbunden</li><li>Noch kein Werkzeug, nur spielen</li>"));
  const g=el("div","zweier"); const alle=S.sicht.gedreht&&!wieder; const A=knopf("Überblick<small>11 Tasten, etwa eine Minute</small>",()=>los(PLAN.KURZ),"b"+(alle?"":" haupt")), B=knopf("Alle 88 Tasten<small>Etwa sieben Minuten, findet jeden schiefen Ton</small>",()=>los(PLAN.reihe(21,108)),"b"+(alle?" haupt":"")); g.append(...(alle?[B,A]:[A,B])); c.appendChild(g);
  if(alle) c.appendChild(el("p","klein","Weil schon gedreht wurde, ist die lange Messung hier die bessere Wahl.")); app.appendChild(c);
  const offen=PLAN.reihe(21,108).filter(m=>!S.mess[m]); if(offen.length&&offen.length<70) app.appendChild(knopf(`Lange Messung fortsetzen, noch ${offen.length} Tasten`,()=>los(offen),"b"));
  async function los(L){ if(await mikroAn()) messLauf(L); } };
function messLauf(L){ app.innerHTML=""; app.className="s-messlauf"; kopf("Messen"); const f=el("div","fort"), gr=el("div","taste"), au=el("div"), st=el("p","stand"), kl=el("div"), tu=el("div","zweier"); st.setAttribute("aria-live","polite"); app.append(f,gr,au,st,tu,kl);
  let i=0, lauf=true, breit=false, fehl=0, wartet=null; const mitte=()=>{ const A=L.slice(0,i).map(m=>S.mess[m]&&S.mess[m].c).filter(isFinite); return A.length>2?KLANG.median(A.slice(-9)):0; };
  const mal=()=>{ const m=L[i]; f.innerHTML=`<i style="width:${i/L.length*100}%"></i>`; gr.innerHTML=`<b>${name(m)}</b><span>${m-20}. Taste von links, schwarze mitgezählt</span>`; au.innerHTML=""; au.appendChild(ausschnitt(m)); kl.innerHTML=""; kl.appendChild(tastatur({jetzt:m,farbe:q=>L.indexOf(q)>=0&&L.indexOf(q)<i?"da":""})); tu.innerHTML=""; if(i) tu.appendChild(knopf("Eine zurück",()=>{ i--; neu(); })); tu.appendChild(knopf("Überspringen",()=>weiter())); };
  const neu=()=>{ breit=false; fehl=0; mal(); sag(`Jetzt anschlagen (${i+1} von ${L.length})`,""); }, sag=(t,c)=>{ st.textContent=t; st.className="stand "+c; };
  const weiter=()=>{ i++; if(i>=L.length){ fertig(); return; } neu(); };
  const fertig=()=>{ lauf=false; MIK.hoerer.delete(hoer); MIK.stop(); merk(); S.verlauf.push({t:Date.now(),c:PLAN.lage(S.mess).mitte}); merk(); location.hash="plan"; };
  async function hoer(von){ if(!lauf||wartet!=null) return; wartet=von; const m=L[i], dauer=m<76?2.7:m<92?1.8:1; sag("Höre zu …","hoert"); while(lauf&&wartet===von&&(MIK.pos-von)/MIK.sr<dauer+.08&&MIK.an) await warte(40); if(!lauf||!MIK.an) return; if(m!==L[i]){ wartet=null; return; }
    const off=Math.floor(MIK.sr*.06), n=Math.floor(MIK.sr*dauer), x=MIK.stueck(von+off,n), r=KLANG.messen(x,0,n,MIK.sr,m,{mitte:breit?0:mitte(),...(breit?{runter:700,hoch:450}:{})}); wartet=null;
    if(r.ok||(breit&&r.c!=null)){ S.mess[m]={c:+r.c.toFixed(2),B:r.ok&&r.B||null,hz:r.schweb?+r.schweb.hz.toFixed(2):0,cent:r.schweb?+r.schweb.cent.toFixed(2):0}; merk(); sag("✓","gut"); app.classList.add("blitz"); setTimeout(()=>app.classList.remove("blitz"),250); await warte(320); if(lauf&&m===L[i]) weiter(); return; }
    fehl++; if(r.grund==="leise"){ sag("Zu leise. Bitte etwas kräftiger anschlagen.","schlecht"); return; }
    sag(`Das klang nicht nach ${klar(m)}. Schau auf die markierte Taste und schlag noch einmal an.`,"schlecht"); if(!tu.querySelector(".doch")) tu.prepend(knopf("Doch, es ist diese Taste",()=>{ breit=true; sag("Gut, dann ist sie stark verstimmt. Noch einmal anschlagen.",""); },"b doch")); }
  MIK.hoerer.add(hoer); MIK.weg=()=>{ if(lauf){ lauf=false; MIK.hoerer.delete(hoer); merk(); sag("Das Mikrofon war weg.","schlecht"); tu.innerHTML=""; tu.appendChild(knopf("Weiter messen",async()=>{ if(await mikroAn()) messLauf(L.slice(i)); },"b haupt")); } };
  STOPP=()=>{ lauf=false; MIK.hoerer.delete(hoer); MIK.weg=null; MIK.stop(); merk(); }; neu(); }

/* ---- Weg wählen ---- */
const WEG={ einzeln:w=>[`Nur ${w.tasten.length} schiefe Töne richten`,"Der Rest bleibt, wie er ist. Das bringt am meisten für am wenigsten Arbeit und ist der beste Einstieg."],
  fein:()=>["Ganzes Klavier fein stimmen","Alle Töne auf 440 Hz, ein Durchgang. Beim ersten Mal dauert das 3 bis 6 Stunden, du kannst jederzeit unterbrechen."],
  eigen:(w,l)=>["Auf seiner jetzigen Höhe sauber stimmen",`Alle Töne passen danach zueinander, der Kammerton liegt aber bei ${zahl(440*2**(w.ziel/1200))} statt 440 Hz. Schont Saiten und Rahmen. Allein gespielt klingt das richtig, zusammen mit anderen Instrumenten oder Musik vom Band nicht.`],
  hoch:w=>["In Stufen auf 440 Hz bringen",`Etwa ${w.durch} Durchgänge${w.durch>2?", dazwischen einige Tage Pause, damit sich Saiten und Rahmen setzen":" hintereinander: erst grob, dann fein"}. ${w.riskant?"Bei diesem Klavier können dabei Saiten reißen.":"Jeder Durchgang dauert einige Stunden."}`] };
SEITEN.plan=()=>{ kopf("Dein Klavier"); if(Object.keys(S.mess).length<6){ app.append(el("p","","Dafür braucht die App zuerst eine Messung."),knopf("Klavier messen",()=>geh("pruefen"),"b haupt")); return; }
  const E=PLAN.wege(S.mess,S.sicht), l=E.l, dabei=S.weg==='hoch'&&E.wege.some(w=>w.id==='hoch'); if(dabei) E.empf='hoch'; const c=el("section","held");
  c.append(el("p","ampel "+E.stufe,{leicht:"Leicht verstimmt",mittel:"Deutlich verstimmt",stark:"Stark verstimmt"}[E.stufe]),el("p","gross",`Es steht ${lageText(l)}.`),tastatur({werte:m=>l.ab[m]==null?null:l.ab[m],farbe:farbeVon(l),tipp:m=>{ S.durch=null; frei(m); }}));
  c.append(el("p","klein",`Der Strich über jeder Taste zeigt, ob sie gegen den Rest zu hoch oder zu tief ist. ${l.zuhoch.length?`<b>${l.zuhoch.length===1?"Ein Ton liegt":l.zuhoch.length+" Töne liegen"} viel zu hoch.</b> Diese Saiten löst die App zuerst.`:""} ${l.zutief.length?`${l.zutief.length===1?"Ein Ton liegt":l.zutief.length+" Töne liegen"} viel zu tief.`:""}`)); app.appendChild(c);
  if(E.profi) app.appendChild(el("div","hinweis",`<p><b>Hier rate ich zur Fachperson.</b> ${S.sicht.riss?"Ein Riss im Klavier muss vor dem Stimmen geprüft werden.":S.sicht.locker?"Lockere Wirbel halten die Stimmung nicht.":"Es ist mehr als zwei Halbtöne abgesunken."} Eine normale Stimmung kostet oft 100 bis 150 € plus Anfahrt, eine Höherstimmung mehr.</p>`));
  if(!l.voll) app.appendChild(knopf(`Alle Tasten messen<small>Dann siehst du auch jeden einzelnen schiefen Ton</small>`,()=>geh("pruefen"),"b"));
  const g=el("div","wege"); [...E.wege].sort((a,b)=>(b.id===E.empf)-(a.id===E.empf)).forEach(w=>{ const [t,u]=WEG[w.id](w,l), k=el("section","weg"+(w.id===E.empf?" empf":"")); if(w.id===E.empf) k.appendChild(el("span","marke",dabei?"Weiter wie begonnen":"Mein Vorschlag")); k.append(el("h2","",t),el("p","",u),knopf("So machen wir es",()=>{ if((w.riskant||E.profi)&&!confirm("Bei diesem Klavier können Saiten reißen oder die Stimmung hält nicht. Trotzdem diesen Weg gehen?")) return; S.ziel=w.ziel; S.weg=w.id; S.nur=w.id==="einzeln"?w.tasten:null; durchNeu(); geh(S.gesehen?"stimmen":"anleitung"); },"b"+(w.id===E.empf?" haupt":""))); g.appendChild(k); }); app.appendChild(g); };
function durchNeu(){ const d=PLAN.naechster(S.mess,S.ziel,S.nur); S.durch={art:d.art,ziel:d.ziel,tasten:d.tasten,p:d.l.p,mitte:d.l.mitte,kurve:d.l.kurve.map(x=>+x.toFixed(2)),start:{}}; d.tasten.forEach(m=>{ if(S.mess[m]) S.durch.start[m]={c:S.mess[m].c}; }); S.fertig={}; S.pos=0; merk(); }
/* Eine Taste ohne Plan: gegen die eigene Höhe des Klaviers */
function frei(m){ const l=PLAN.lage(S.mess); S.ziel=Math.abs(l.mitte)<=12?0:Math.round(l.mitte); S.nur=[m]; S.weg="einzeln"; durchNeu(); geh("stimmen"); }

/* ---- Anleitung ---- */
SEITEN.anleitung=()=>{ kopf("Werkzeug und Griff"); const karte=(t,offen,c="")=>{ const d=el("details","karte "+c,`<summary>${t}</summary>`); d.open=offen||innerWidth>=700; return d; }, a=karte("Das brauchst du",!S.gesehen); a.append(el("dl","liste",TEXT.werkzeug.map(([t,u])=>`<dt>${t}</dt><dd>${u}</dd>`).join("")));
  const b=karte("So geht der Griff",true); b.append(el("div","mitbild",BILD.hammer()),el("ol","folge",TEXT.griff.map(([t,u])=>`<li><b>${t}</b> ${u}</li>`).join("")));
  const c=karte("Sofort aufhören, wenn",true,"warn"); c.append(el("ul","punkte","<li>du drehst und der Ton ändert sich nicht: falscher Wirbel</li><li>es knackt oder die Saite knistert: ein Stück lockern und Pause machen</li><li>sich ein Wirbel ganz leicht dreht oder zurückspringt: er hält nicht, das ist etwas für die Fachperson</li><li>eine Saite reißt: die anderen gehen weiter, die Saite kann eine Fachperson ersetzen</li>"));
  const w=el("div","spalten"); w.append(a,b,c); app.append(w,el("p","","Übe zuerst an einem einzigen Ton in der Mitte, zum Beispiel am Kammerton a<sup>1</sup>. Wenn er hält, mach weiter."),knopf(S.ziel==null?"Verstanden":"Verstanden, stimmen",()=>{ S.gesehen=true; merk(); geh(S.ziel==null?"start":"stimmen"); },"b haupt")); };

/* ---- Stimmen ---- */
const DURCH={loesen:"Zu hohe Saiten lösen",grob:"Grober Durchgang",fein:"Feiner Durchgang",einzeln:"Schiefe Töne"};
let SAITE=0;   // Reihenfolge der Saiten, danach "zusammen"
const folge=n=>n===3?[1,0,2]:n===2?[0,1]:[0];
SEITEN.stimmen=()=>{ if(!S.durch){ if(S.ziel!=null&&Object.keys(S.mess).length>5) durchNeu(); else return geh("plan"); } const D=S.durch, d={art:D.art,ziel:D.ziel,l:{kurve:D.kurve,mitte:D.mitte}}, T=D.tasten;
  if(S.pos>=T.length) return geh("durch"); const m=T[S.pos], grob=D.art==="grob"||D.art==="loesen", n=saitenZahl(m), F=folge(n), zusammen=n>1&&SAITE>=n, tol=PLAN.toleranz(m,grob), ziel=PLAN.zielTaste(d,m,D.start), sn=zusammen?-1:F[SAITE];
  const B=KLANG.steif(m,D.p), f1=KLANG.hz(KLANG.gleich(m),ziel), ht=KLANG.hoerteil(m), fz=f1*KLANG.teilton(ht,B);
  const h=kopf(DURCH[D.art]); h.appendChild(el("span","zaehl",`${S.pos+1} / ${T.length}`));
  const w=el("div","werk"), li=el("div","haupt1"), re=el("aside","neben"); w.append(li,re); app.appendChild(w);
  const kopfz=el("div","taste",`<b>${name(m)}</b><span>${m-20}. Taste von links</span>`); const sa=el("div","saitenwahl"); sa.append(el("span","","Saiten"),...[1,2,3].map(k=>{ const b=knopf(k,()=>{ saitenSetzen(m,k); SAITE=0; zeig(); },k===n?"an":""); b.setAttribute("aria-label",k===1?"Eine Saite":k+" Saiten"); b.setAttribute("aria-pressed",k===n); return b; })); kopfz.appendChild(sa); li.append(kopfz,ausschnitt(m));
  const job=el("div","job"), wo=["linke","mittlere","rechte"], saite=n===1?"Die Saite":`Nur die ${n===2?["linke","rechte"][sn]:wo[sn]} Saite`;
  job.append(el("div","jobbild",BILD.saiten(n,zusammen?"alle":sn)),el("div","",`<h2>${zusammen?"Alle Keile raus":saite+(n===1?"":" klingen lassen")}</h2><p>${zusammen?"Schlag einmal an und lass die Taste liegen. Die App hört, ob die Saiten zusammenpassen.":n===1?"Hier gibt es nur eine dicke Saite. Hammer auf ihren Wirbel.":n===2?"Den Keil neben die andere Saite stecken. Hammer auf den Wirbel der klingenden Saite.":sn===1?"Links und rechts einen Keil stecken. Hammer auf den Wirbel der mittleren Saite.":"Den Keil zwischen die mittlere und die andere äußere Saite stecken."}</p>`)); li.appendChild(job);
  const an=el("div","anzeige"); an.innerHTML=`<div class="strobo" aria-hidden="true"><i></i></div><div class="skala"><span class="zone"></span><i class="zeiger" hidden></i></div><div class="wert"><b>–</b><small>Cent</small></div><p class="ansage" aria-live="polite">Taste anschlagen</p><div class="halt" aria-label="Saite hält"><i></i><i></i><i></i></div>`; li.appendChild(an);
  const [strobo,streif,skala,zone,zeiger,wert,ansage,halt]=[".strobo",".strobo i",".skala",".zone",".zeiger",".wert b",".ansage",".halt"].map(q=>an.querySelector(q)); const ort=c=>50+Math.sign(c)*Math.min(48,Math.sqrt(Math.abs(c))*5.4); zone.style.left=ort(-tol)+"%"; zone.style.right=100-ort(tol)+"%"; an.classList.toggle("zus",zusammen);
  const tasten=el("div","tasten"); li.appendChild(tasten); const mw=el("div","schlechtwirbel"); mw.hidden=true; li.appendChild(mw);
  const vor=knopf("",()=>weiter(),"b haupt"), knoepfe=()=>{ tasten.innerHTML=""; if(!MIK.an){ tasten.appendChild(knopf("Mikrofon einschalten",async()=>{ if(await mikroAn()) hoerenAn(); },"b haupt")); return; } vor.innerHTML=!zusammen&&(n===1||(grob&&SAITE===n-1))||zusammen?"Nächste Taste":SAITE===n-1?"Zusammen prüfen":"Nächste Saite"; tasten.append(vor); const zw=el("div","zweier"); if(S.pos||SAITE) zw.appendChild(knopf("Zurück",()=>zurueck())); zw.appendChild(knopf("Zielton hören",()=>MIK.spiel(f1))); tasten.appendChild(zw); };
  const weiter=()=>{ if(zusammen||n===1||(grob&&SAITE===n-1)){ S.fertig[m]=1; if(letzt!=null&&!zusammen) S.mess[m]={...(S.mess[m]||{}),c:+(ziel+letzt).toFixed(2),hz:0,cent:0}; S.pos++; SAITE=0; merk(); } else SAITE++; ohneStopp(); };
  const zurueck=()=>{ if(SAITE) SAITE--; else { S.pos--; SAITE=0; } merk(); ohneStopp(); };
  const ohneStopp=()=>{ aus(); STOPP=null; zeig(); };   // Mikrofon bleibt an

  /* Seitenspalte: nur auf dem Tablet */
  re.append(el("h3","","Ganzes Klavier"),tastatur({jetzt:m,farbe:q=>S.fertig[q]?"gut":T.includes(q)?"offen":"",tipp:q=>{ const i=T.indexOf(q); if(i>=0){ S.pos=i; SAITE=0; merk(); ohneStopp(); } }}));
  const ver=el("div","verlauf"); re.append(el("h3","","Letzte Anschläge"),ver); const V=[]; const malV=()=>{ ver.innerHTML=`<svg viewBox="0 0 300 120" role="img" aria-label="Abweichung der letzten Anschläge"><rect x="0" y="${60-Math.sqrt(tol)*7}" width="300" height="${Math.sqrt(tol)*14}" fill="var(--gut)" opacity=".22"/><path d="M0 60H300" stroke="var(--linie)"/>${V.slice(-12).map((c,i,A)=>`<circle cx="${20+i*24}" cy="${60-Math.sign(c)*Math.min(54,Math.sqrt(Math.abs(c))*7)}" r="${i===A.length-1?7:5}" fill="${Math.abs(c)<=tol?"var(--gut)":"var(--messing)"}"/>`).join("")}<text x="298" y="14" text-anchor="end">zu hoch</text><text x="298" y="114" text-anchor="end">zu tief</text></svg>`; }; malV();
  re.append(el("div","merke",BILD.hammer()),el("ul","punkte klein","<li>Zuerst ein Haar nach links, dann winzig nach rechts</li><li>Ton ändert sich nicht? Falscher Wirbel, sofort aufhören</li><li>Am Ende dreimal kräftig anschlagen</li>"));

  /* Messung läuft mit, solange der Ton klingt */
  let takt=null, laut=0, vorhin=0, letzt=null, R=[], von=-1, gehalten=0, weitgesucht=-1, tempo=0, off=0, bild=0, geprueft=-1; const startC=D.start[m]&&!zusammen?Math.max(-600,Math.min(400,D.start[m].c-ziel)):0; let zentrum=Math.abs(startC)>90&&SAITE===0?startC:0;
  const Lw=()=>Math.floor(KLANG.fenster(m)*MIK.sr);
  const zeigC=c=>{ letzt=c; const gut=Math.abs(c)<=tol; an.dataset.lage=gut?"gut":c<0?"tief":"hoch"; const z=cents(c); wert.textContent=(c>0&&z!=="0,0"?"+":"")+(z==="0,0"?"0":z); zeiger.hidden=false; zeiger.style.left=ort(c)+"%"; tempo=gut&&Math.abs(c)<.4?0:Math.sign(c)*Math.min(260,18+Math.abs(c)*9);
    const wenig=Math.abs(c)<8?"Nur ein Hauch":Math.round(Math.abs(c))<=30?"Ein kleines Stück":"In mehreren kleinen Schritten"; ansage.textContent=gut?gehalten>=3?"Die Saite hält. Weiter geht es.":"Passt. Jetzt kräftig anschlagen, ob es hält.":Math.abs(c)>90?c<0?"Weit zu tief. Langsam nach rechts, in vielen kleinen Schritten, mit Pausen.":"Viel zu hoch. Sofort nach links lockern.":c<0?`Zu tief. ${wenig} nach rechts drehen.`:c>18&&!grob?"Zu hoch. Nach links lockern, nicht weiter anziehen.":`Zu hoch. ${wenig} nach links drehen.`; };
  const schritt=()=>{ if(!MIK.an) return; const L=Lw(), t=MIK.seit(), min=.05+KLANG.fenster(m); if(MIK.anschlag!==von){ werten(); von=MIK.anschlag; R=[]; }
    if(zusammen){ if(von<0||geprueft===von) return; if(t>(m<76?2.85:m<92?1.9:1.1)){ geprueft=von; pruefZus(); } else if(ansage.textContent!=="Höre zu, Taste liegen lassen …") ansage.textContent="Höre zu, Taste liegen lassen …"; return; }
    if(von<0||t<min||t>9||MIK.pegel<Math.max(.0004,MIK.still*1.6)){ tempo*=.8; if(t>min+.2) werten(); return; } if(t>1.2) werten();
    const r=KLANG.live(MIK.stueck(MIK.pos-L,L),0,L,MIK.sr,KLANG.hz(fz,zentrum),grob||Math.abs(zentrum)>90?160:130); if(!r){ if(t>(m>84?.5:1.1)&&!R.length&&weitgesucht!==von){ weitgesucht=von; suchWeit(); } return; }
    if(!R.length) laut=vorhin=0; laut=Math.max(laut,r.v); const faellt=r.v<vorhin*.75; vorhin=r.v; if(faellt||r.v<laut*.03) return;   // Taste losgelassen oder ausgeklungen: nicht mehr messen
    const c=KLANG.cent(r.f,fz); R.push(c); const g=KLANG.median(R.slice(-5)); zentrum=Math.abs(g)<70?0:g; if(R.length>1) zeigC(g); };
  /* Kein Ton in der Nähe: weit suchen, falls die Saite völlig verstimmt ist */
  const suchWeit=()=>{ const n1=Math.floor(MIK.sr*Math.min(1,MIK.seit()-.06)), r=KLANG.messen(MIK.stueck(von+Math.floor(MIK.sr*.06),n1),0,n1,MIK.sr,m,{mitte:ziel,runter:750,hoch:500,p:D.p}); if(r.c!=null&&r.anteil>.45&&Math.abs(r.c-ziel)>90){ zentrum=r.c-ziel; zeigC(zentrum); } else ansage.textContent="Ich höre diese Taste nicht klar. Stecken die Keile richtig, ist es die markierte Taste?"; };
  let gewertet=-1; const werten=()=>{ if(von<0||gewertet===von||R.length<3||zusammen) return; gewertet=von; const c=KLANG.median(R.slice(0,14)); V.push(c); malV(); if(Math.abs(c)<=tol*1.15) gehalten++; else gehalten=0; [...halt.children].forEach((e,i)=>e.classList.toggle("an",i<gehalten)); an.classList.toggle("haelt",gehalten>=3); 
    const A=V.slice(-4), fest=A.length===4&&Math.max(...A)-Math.min(...A)<1.2&&Math.abs(c)>Math.max(6,tol*2); mw.hidden=!fest; if(fest) mw.innerHTML="<b>Du drehst, aber der Ton bleibt gleich?</b> Dann steckt der Hammer auf dem falschen Wirbel. Nicht weiterdrehen. Folge der klingenden Saite mit dem Finger nach oben."; };
  const pruefZus=()=>{ const dauer=Math.min(MIK.seit()-.08,2.7), n1=Math.floor(MIK.sr*dauer), r=KLANG.messen(MIK.stueck(von+Math.floor(MIK.sr*.06),n1),0,n1,MIK.sr,m,{mitte:ziel,p:D.p}); if(!r.ok){ ansage.textContent="Das war nicht klar genug. Noch einmal anschlagen und liegen lassen."; return; }
    const q={c:+r.c.toFixed(2),B:r.B,hz:r.schweb?+r.schweb.hz.toFixed(2):0,cent:r.schweb?+r.schweb.cent.toFixed(2):0}; S.mess[m]=q; merk(); const un=PLAN.unrein(m,q); an.dataset.lage=un?"hoch":"gut"; wert.textContent=un?zahl(q.hz,1):"✓"; wert.nextElementSibling.textContent=un?"Schwebungen je Sekunde":"sauber"; an.classList.toggle("haelt",!un);
    ansage.textContent=un?`Der Ton schwebt, die Saiten liegen etwa ${cents(q.cent)} Cent auseinander. Geh zurück und stimm die Saiten noch einmal einzeln.`:"Die Saiten klingen wie eine. Weiter geht es."; };
  const roll=()=>{ off+=tempo/60; streif.style.transform=`translateX(${((off%40)+40)%40-40}px)`; bild=requestAnimationFrame(roll); };
  const ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hoerenAn=()=>{ von=MIK.anschlag; takt=setInterval(schritt,70); if(!ruhig) roll(); MIK.weg=()=>{ aus(); knoepfe(); ansage.textContent="Mikrofon aus."; }; knoepfe(); ansage.textContent="Taste anschlagen"; };
  const aus=()=>{ clearInterval(takt); cancelAnimationFrame(bild); MIK.weg=null; };
  STOPP=()=>{ aus(); MIK.stop(); merk(); }; if(MIK.an) hoerenAn(); else { knoepfe(); ansage.textContent="Erst das Mikrofon einschalten"; } };

/* ---- Durchgang fertig ---- */
SEITEN.durch=()=>{ MIK.stop(); kopf("Geschafft"); const D=S.durch; if(!D) return geh("start"); const c=el("section","held"), gr=D.art==="grob"||D.art==="loesen"; D.fertig=true; merk();
  c.append(el("p","gross",gr?"Dieser Durchgang ist fertig.":"Alle Töne dieses Durchgangs sind gestimmt."),el("p","",gr?D.art==="grob"?"Spiel das Klavier jetzt ein paar Tage ganz normal. Saiten und Rahmen setzen sich dabei. Danach misst du neu, und die App sagt, was als Nächstes kommt.":"Die gefährlich hohen Saiten sind gelöst. Miss kurz nach, dann geht es mit dem ganzen Klavier weiter.":"Beim Stimmen verschiebt sich die Spannung, darum haben sich die ersten Töne vielleicht leicht verändert. Miss noch einmal nach. Nach ein bis zwei Wochen lohnt sich ein weiterer Blick."));
  c.append(knopf("Nachmessen",()=>{ S.durch=null; S.ziel=null; merk(); geh("pruefen"); },"b haupt")); app.appendChild(c); };
if("serviceWorker" in navigator&&location.protocol!=="file:") navigator.serviceWorker.register("../sw.js").catch(()=>{});
document.addEventListener("DOMContentLoaded",zeig);   // erst wenn auch mechanik.js seine Seiten angemeldet hat
