/* Lern-Zoo: „Zusammen“, Geschichten von einer KI (Familien-Extra, von Haus aus aus).
   Sichtbar nur, wenn Home Assistant verbunden und im Elternbereich unter „Home Assistant“ ein Claude-Dienst gewählt ist (ST.settings.zuKi, nur auf diesem Gerät). Der Aufruf läuft über ai_task.generate_data im eigenen Home Assistant der Familie.
   Schutz: Start nur hinter der Rechenaufgabe für Erwachsene, und zwar bei jedem Betreten neu. Auswahl statt freiem Text. Gesendet werden nur Tier, Ort, Thema, Länge und Lesestufe (zuKiAuftrag), nie Name, Klasse oder Alter. Erwachsene lesen zuerst und geben frei. Höchstens ZU_KI_TAG Geschichten am Tag, gezählt über alle Kinder und Geräte.
   Stand: P.zus.g[Id]={r:[],k:[Titel,[Absätze],Frage,Tier,Ort],d,z} neben den Geschichten aus dem Baukasten; das leere r hält ältere Fassungen der App vom Absturz ab. P.zus.n={Tag:{Gerät:Versuche,"Gerät-":davon erstattet}}, beide Zahlen wachsen nur.
   Ungelesene Geschichten liegen nur im Arbeitsspeicher (ZUKI.e), je Kind eine. Nach dem Warten geht die Schranke wieder zu, denn dann kann ein Kind davor sitzen. Prüfen: node tools/zusammen-ki-pruefen.mjs (mit nachgestelltem Home Assistant). */
"use strict";
const ZU_KI_TAG=3, ZU_KI_MAX=30, ZU_KI_FRIST=150000;
/* Id, Name für die Auswahl, was in der Geschichte passieren soll */
const ZU_KI_THEMA=[
["mut","Mutig sein","Die Hauptfigur traut sich etwas Neues, obwohl ihr Herz klopft, zum Beispiel vor anderen singen, etwas Unbekanntes kosten oder bei einem neuen Spiel mitmachen. Es ist nichts Gefährliches. Jemand macht ihr Mut."],
["freund","Freundschaft","Zwei, die sich noch nicht kennen und sehr verschieden sind, werden Freunde."],
["streit","Sich vertragen","Zwei Freunde streiten sich um eine Kleinigkeit und finden selbst wieder zusammen."],
["teilen","Teilen","Es gibt etwas Schönes, aber nicht genug für alle. Am Ende klappt es doch."],
["fehler","Fehler machen","Der Hauptfigur misslingt etwas. Gerade daraus entsteht eine gute Idee."],
["warten","Warten können","Die Hauptfigur muss auf etwas warten und entdeckt dabei etwas, das sie sonst übersehen hätte."],
["ehrlich","Ehrlich sein","Der Hauptfigur ist ein Missgeschick passiert. Sie erzählt die Wahrheit und ist danach erleichtert."],
["helfen","Helfen","Jemand kommt allein nicht weiter. Mit vielen kleinen Hilfen geht es."],
["raetsel","Ein Rätsel lösen","Etwas Merkwürdiges ist passiert. Mit genauem Hinschauen und Nachdenken wird es aufgeklärt, ganz ohne Grusel."],
["lustig","Zum Lachen","Ein lustiges Durcheinander wird immer größer und löst sich am Ende überraschend auf. Niemand wird ausgelacht."],
["natur","Natur","Die Hauptfigur beobachtet etwas, das es dort in der Natur wirklich gibt. Alles über Tiere und Pflanzen stimmt."],
["schlaf","Zum Einschlafen","Der Tag geht zu Ende. Es passiert wenig, alles wird ruhiger und langsamer, am Schluss schlafen alle."]];
const ZU_KI_LANG=[["kurz","Kurz",150,5],["mittel","Mittel",300,8],["lang","Lang",550,12]];
const ZU_KI_STUFE=["ganz einfach, zum Vorlesen. Nur Wörter aus dem Alltag, Sätze mit höchstens 8 Wörtern, alles in der richtigen Reihenfolge","einfach, zum ersten Selberlesen. Kurze Wörter, Sätze mit höchstens 10 Wörtern","mittel. Klare Sätze mit höchstens 14 Wörtern, seltene Wörter werden in der Geschichte erklärt","etwas anspruchsvoller. Abwechslungsreiche Sätze mit höchstens 20 Wörtern, auch bildhafte Sprache"];
let ZUKI={w:null,l:null,e:{},f:""};   // Auswahl, läuft gerade {pid}, fertig und ungelesen {Kind:k}, letzter Fehler

const zuKiAn=()=>!!(extrasOn()&&haApiOk()&&ST.settings.zuKi);
/* Baukasten oder KI: immer dieselbe Form. Tier und Ort kommen in Bildadressen vor, darum gilt nur Bekanntes. */
function zuGeschVon(G){ if(!G) return null; const k=G.k; if(!k) return Array.isArray(G.r)?zuGeschichte(G.r):null; if(!Array.isArray(k)||typeof k[0]!=="string"||!Array.isArray(k[1])||!k[1].length||k[1].some(x=>typeof x!=="string")) return null;
  const o=zuKiOrt(k[4])||ZG_ORTE[0]; return {t:k[0],x:k[1],f:typeof k[2]==="string"&&k[2]?k[2]:ZU_KI_FRAGE,tier:ZG_TIERE.some(t=>t[0]===k[3])?k[3]:"owl",ort:zuKiBild(o),wo:o[1],ki:1}; }
const ZU_KI_FRAGE="Was hat euch an der Geschichte am besten gefallen?", zuKiOrt=id=>ZG_ORTE.find(o=>o[0]===id), zuKiBild=o=>o[0]==="meer"?"strand":o[0];

/* ---------- Tagesgrenze ---------- */
/* Nur Tage rund um heute: Ging eine Uhr einmal vor, verdrängt das den heutigen Zähler nicht. */
const zuKiTage=n=>Object.fromEntries(Object.keys(n).filter(t=>t>=addDays(todayStr(),-2)&&t<=addDays(todayStr(),1)).sort().map(t=>[t,n[t]]));
const zuKiHeute=()=>Object.values(ST.profiles).reduce((s,P)=>s+Object.entries(((P.zus||{}).n||{})[todayStr()]||{}).reduce((a,[g,z])=>a+(+z||0)*(g.endsWith("-")?-1:1),0),0), zuKiRest=()=>Math.max(0,ZU_KI_TAG-zuKiHeute());
function zuKiZaehl(P,tag,zurueck){ const Z=zuVon(P), N=Z.n=zuKiTage(Object.assign({[tag]:{}},Z.n)), T=N[tag]||(N[tag]={}), g=geraet()+(zurueck?"-":""); T[g]=(+T[g]||0)+1; save(); }

/* ---------- Anfrage und Antwort ---------- */
function zuKiAuftrag(w,klasse){ const T=ZG_TIERE.find(t=>t[0]===w.t), O=zuKiOrt(w.o), H=ZU_KI_THEMA.find(t=>t[0]===w.h), L=ZU_KI_LANG.find(l=>l[0]===w.l), st=ZU_KI_STUFE[klasse<1?0:klasse<3?1:klasse<5?2:3];
  return {task_name:"Lern-Zoo Geschichte",instructions:`Schreibe auf Deutsch eine Geschichte, die Eltern und Kind zusammen lesen.

Hauptfigur: ${T[2]}, ${T[4]} (Fürwort: ${T[3]==="f"?"sie":"er"})
Ort: ${O[2]}
Darum geht es: ${H[2]}
Länge: ungefähr ${L[2]} Wörter in ${L[3]} Absätzen
Sprache: ${st}

So soll die Geschichte sein:
- Ein klarer Anfang, eine kleine Aufgabe oder Überraschung in der Mitte, ein gutes Ende. Warmherzig und mit Witz.
- Die Figuren haben Eigenheiten und reden miteinander. Man hört, riecht und sieht etwas vom Ort. Die Sätze fangen verschieden an.
- Die Hauptfigur löst die Aufgabe selbst oder zusammen mit anderen. Was man daraus lernt, zeigt nur die Handlung. Niemand spricht es aus, auch der Erzähler nicht. Der letzte Satz ist ein schönes Bild oder ein kleiner Scherz, keine Lehre.
- Wörtliche Rede steht in spitzen Anführungszeichen: »so«. Andere Anführungszeichen kommen nicht vor. Keine Gedankenstriche, keine Emojis, keine Überschriften im Text.
- Alle Figuren sind selbst erfunden. Keine Figuren aus Büchern, Filmen oder Spielen, keine Marken, keine echten Menschen.
- Nichts Gruseliges, keine Gewalt, keine Waffen, kein Tod, keine Krankheit, keine Liebesgeschichte, nichts über Religion oder Politik.
- Niemand tut etwas, das für Kinder zum Nachmachen gefährlich wäre: nicht mit Feuer, Medikamenten oder unbekannten Pflanzen spielen, nicht hoch hinaufklettern, nicht allein ins Wasser oder aufs Eis gehen, nicht mit Fremden mitgehen.`,
    entity_id:ST.settings.zuKi,
    structure:{titel:{description:"Titel der Geschichte, höchstens 6 Wörter",required:true,selector:{text:{}}},
      geschichte:{description:"Nur der Text der Geschichte, ohne Titel. Zwischen zwei Absätzen steht eine Leerzeile.",required:true,selector:{text:{multiline:true}}},
      frage:{description:"Eine offene Frage zur Geschichte, über die Eltern und Kind danach reden können",required:true,selector:{text:{}}}}}; }
/* Antwort prüfen: gibt [Titel,[Absätze],Frage] zurück oder wirft einen Fehler. Die Inhalte prüfen die Eltern. soll = bestellte Wörter.
   Der Auftrag verlangt »so«, weil schwächere Modelle „so" mit einem geraden Zeichen schließen. Das beendet im JSON den Text, und die Geschichte bricht mitten im Satz ab (am 01.01.2027 so gesehen). Gezeigt wird „so“. */
function zuKiPruef(a,soll){ let d=a&&a.data; if(typeof d==="string") try{ d=JSON.parse(d.replace(/^\s*```(json)?|```\s*$/g,"")); }catch(e){ d=null; }
  const nein=()=>{ throw haFehler("form","Die Geschichte kam nicht richtig an. Bitte noch einmal versuchen."); }, rein=s=>s.replace(/[*_#`]+/g,"").replace(/\s+/g," ").replace(/[»„]([^»«„“”"]*)[«“”"]|«([^»«]*)»|"([^"]*)"|“([^“”„]*)”/g,(m,...g)=>`„${g.slice(0,4).find(x=>x!=null)}“`).trim(); if(!d||typeof d!=="object"||typeof d.titel!=="string"||typeof d.geschichte!=="string") nein();
  const t=rein(d.titel).replace(/^„([^„“]*)“$/,"$1"), roh=d.geschichte.replace(/\\n/g,"\n"), x=[]; if(/<\/?[a-z!]|https?:|www\./i.test(d.titel+roh)) nein();
  roh.split(/\n+/).map(rein).filter(Boolean).forEach(p=>{ if(p.length<=700) return x.push(p); let z=""; (p.match(/.+?[.!?]+[“"]?(?=\s|$)|.+$/g)||[p]).map(s=>s.trim()).forEach(s=>{ if(z&&(z+s).length>400){ x.push(z.trim()); z=""; } z+=s+" "; }); if(z.trim()) x.push(z.trim()); });
  if(x.length>1&&x[0].replace(/[.!]$/,"")===t) x.shift(); const n=x.join(" ").length; if(t.length<2||t.length>90||n<250||n>8000||x.length>60) nein();
  const ende=x[x.length-1], auf=Math.max(ende.lastIndexOf("„"),ende.lastIndexOf("»")); if(!/[.!?…“)]$/.test(ende)||auf>ende.lastIndexOf("“")||x.join(" ").split(" ").length<(soll||0)*.5) throw haFehler("form","Die Geschichte kam nicht vollständig an. Bitte noch einmal versuchen.");
  const f=typeof d.frage==="string"?rein(d.frage):""; return [t,x,f.length>7&&f.length<260&&f.includes("?")&&!/<|https?:/i.test(f)?f:ZU_KI_FRAGE]; }
/* Holen. Gezählt wird, sobald die Anfrage hinausgeht, auch wenn es danach misslingt: Oft hat das Modell dann schon geschrieben, und das kostet. Erstattet wird nur, was Home Assistant sicher vorher ablehnt (ZU_KI_VORHER). */
const ZU_KI_VORHER=["auth","recht","fehlt","service_validation_error","invalid_format"];
async function zuKiHol(P,w){ if(ZUKI.l||!zuKiAn()||zuKiRest()<1) return; const pid=P.id, tag=todayStr(), da=()=>ST.profiles[pid]; let weg=false; ZUKI.l={pid}; ZUKI.f=""; zuGeh("ki",{auf:1});
  try{ await haWs(); if(da()) zuKiZaehl(da(),tag); weg=true; const k=zuKiPruef(await haDienst("ai_task","generate_data",zuKiAuftrag(w,P.grade),true,ZU_KI_FRIST),ZU_KI_LANG.find(l=>l[0]===w.l)[2]); ZUKI.e[pid]=[...k,w.t,w.o]; }
  catch(e){ const eigen=["netz","auth","recht","fehlt","form"].includes(e.code), frei=!weg||ZU_KI_VORHER.includes(e.code); if(weg&&frei&&da()) zuKiZaehl(da(),tag,true); ZUKI.f=e.code==="netz"&&weg?"Es kam keine Geschichte zurück. Vielleicht war die Verbindung kurz weg.":eigen?e.message:"Claude konnte die Geschichte nicht schreiben. Home Assistant meldet: "+String(e.message||"").slice(0,160); if(!frei) ZUKI.f=ZUKI.f.replace(/([^.!?…])$/,"$1.")+" Der Versuch zählt mit."; }
  ZUKI.l=null; if(ZU.v==="ki"&&ZU.auf&&$("scr-zusammen").classList.contains("active")) zuGeh("ki"); }

/* ---------- Seiten ---------- */
ZU_HOCH.ki="gesch"; ZU_VOLL.push("ki");
/* Der Knopf auf der Seite „Geschichten“ */
function zuKiKnopf(P){ if(!zuKiAn()) return null; const b=zuKnopf(ZUKI.e[P.id]?"Neue Geschichte: Eltern lesen zuerst":"Mit KI, für Eltern",()=>zuGeh("ki"),"pencil-simple","softbtn zukik"); return b; }
Object.assign(ZU_SEITE,{
  ki(P,M){ if(!zuKiAn()) return zuGeh("gesch"); const E=ZUKI.e[P.id], kopf=t=>M.append(pageHead(t,null,zuHoch)), zeig=s=>{ M.classList.add("ki-"+s); };
    if(!ZU.auf){ zeig("tor"); kopf("Geschichte mit KI"); const a=RNDG.int(12,49), b=RNDG.int(12,49), c=el("div","zublatt",`<p>${E?"<b>Die Geschichte ist fertig.</b> Ein Erwachsener liest sie zuerst.":ZUKI.f?"<b>Das hat leider nicht geklappt.</b> Nach der Rechnung steht hier, warum.":"Diese Seite ist für Erwachsene."} Bitte kurz rechnen:</p><p class="zukir">${a} + ${b} = ?</p>`), i=el("input","txtin"), go=zuKnopf("Weiter",()=>{ if(+i.value===a+b) zuGeh("ki",{auf:1}); else toast("Das stimmt noch nicht."); }); i.type="number"; i.inputMode="numeric"; i.setAttribute("aria-label",`${a} plus ${b}`); i.onkeydown=e=>{ if(e.key==="Enter") go.click(); }; c.append(i,go); return void M.append(c); }
    if(ZUKI.l){ zeig("warte"); kopf("Claude schreibt"); zuWach(true,3); const w=ZUKI.w; return void M.append(zuBuehneEl(w),el("div","zublatt",`<p class="zulock" role="status">Eure Geschichte entsteht gerade …</p><p>Das kann bis zu zwei Minuten dauern. Lasst die App so lange offen.</p>`)); }
    if(E){ zeig("vorab"); kopf("Bitte zuerst lesen"); const g=zuGeschVon({k:E}), c=el("div","zutext",`<p class="zukih">Diese Geschichte hat eine KI geschrieben. Passt sie für euer Kind? Erst nach „Freigeben“ ist sie zu sehen.</p><h1>${esc(g.t)}</h1>`+g.x.map(x=>`<p>${esc(x)}</p>`).join("")+`<div class="zured"><small>Zum Reden</small><p>${esc(g.f)}</p></div>`), f=el("div","zufuss zwei zuunt");
      f.append(zuKnopf("Verwerfen",()=>{ if(!confirm("Diese Geschichte verwerfen? Sie ist dann weg.")) return; delete ZUKI.e[P.id]; zuGeh("ki",{auf:1}); },"trash","softbtn"),zuKnopf("Freigeben",()=>{ const id=zuKennung(); zuVon(P).g[id]={r:[],k:E,d:todayStr(),z:Date.now()}; save(); delete ZUKI.e[P.id]; zuGeh("lies",{id}); },"check")); return void M.append(c,f); }
    zeig("wahl"); kopf("Geschichte mit KI"); const R=L=>L[Math.floor(Math.random()*L.length)][0], w=ZUKI.w||(ZUKI.w={t:R(ZG_TIERE),o:R(ZG_ORTE),h:R(ZU_KI_THEMA),l:"mittel"}), rest=zuKiRest(), voll=Object.values(zuVon(P).g).filter(G=>G.k).length>=ZU_KI_MAX; let bild=zuBuehneEl(w); const c=el("div","zublatt zuform"), g=el("div","zuform2");
    [["t","Wer?",ZG_TIERE.map(t=>[t[0],`${t[2]}, ${t[1]}`])],["o","Wo?",ZG_ORTE.map(o=>[o[0],o[1]])],["h","Worum geht es?",ZU_KI_THEMA],["l","Wie lang?",ZU_KI_LANG]].forEach(([k,n,L])=>{ const l=el("label","",`<span>${n}</span>`), s=el("select","txtin"); s.dataset.k=k; L.forEach(x=>{ const o=el("option","",esc(x[1])); o.value=x[0]; s.append(o); }); s.value=w[k]; s.onchange=()=>{ w[k]=s.value; const neu=zuBuehneEl(w); bild.replaceWith(neu); bild=neu; }; l.append(s); g.append(l); });
    c.append(g); if(ZUKI.f){ const e=el("p","zukif",esc(ZUKI.f)); ZUKI.f=""; e.setAttribute("role","alert"); c.append(e); } c.append(el("p","zukih","Verschickt werden nur diese Auswahl und die Lesestufe, kein Name und kein Alter."));
    const go=zuKnopf("Schreiben lassen",()=>zuKiHol(P,Object.assign({},w)),"pencil-simple"); go.disabled=rest<1||voll; c.append(go,el("p","zukih mitte",voll?`Es sind schon ${ZU_KI_MAX} Geschichten von der KI gespeichert. Löscht zuerst eine.`:rest?`Heute noch ${rest} von ${ZU_KI_TAG}`:`Für heute sind alle ${ZU_KI_TAG} Versuche verbraucht. Morgen geht es weiter.`)); M.append(bild,c); }
});
const zuBuehneEl=w=>{ const d=el("div","",zuBuehne(zuKiBild(zuKiOrt(w.o)),w.t,"zukib")); return d.firstChild; };

/* ---------- Elternbereich, Seite „Home Assistant“ ---------- */
function zuKiKarte(I){ if(!extrasOn()) return null; const s=ST.settings, L=(I.ki||[]).filter(([id,n])=>/claude|anthropic/i.test(id+" "+n)), c=el("div","card zukie","<h2>📖 Geschichten mit KI</h2><p>Claude schreibt auf Wunsch eine neue Geschichte für „Zusammen“. Nur ihr könnt das starten, und ihr lest sie, bevor euer Kind sie sieht.</p>");
  if(!L.length){ c.append(el("p","","Dafür braucht Home Assistant die Integration „Anthropic“ mit einem Eintrag für KI-Aufgaben. Gefunden wurde keiner.")); if(s.zuKi){ const b=el("button","softbtn","Ausschalten"); b.onclick=()=>{ delete s.zuKi; save(); renderParents(); }; c.append(b); } return c; }
  const r=el("div","setrow","<span>Wer schreibt?</span>"), x=el("select","txtin"); x.setAttribute("aria-label","Dienst für Geschichten"); x.append(Object.assign(el("option","","Niemand, aus"),{value:""})); L.forEach(([v,t])=>x.append(Object.assign(el("option","",esc(t)),{value:v}))); if(s.zuKi&&!L.some(l=>l[0]===s.zuKi)) x.append(Object.assign(el("option","","Nicht mehr gefunden"),{value:s.zuKi})); x.value=s.zuKi||""; x.onchange=()=>{ if(x.value) s.zuKi=x.value; else delete s.zuKi; save(); toast(x.value?"✓ Zu finden unter Zusammen, Geschichten":"Ausgeschaltet"); }; r.append(x); c.append(r);
  c.append(el("p","hint",`Jede Geschichte kostet etwas, meist wenige Cent. Die Rechnung kommt von eurem eigenen Zugang bei Anthropic. Mehr als ${ZU_KI_TAG} am Tag gehen nicht, auch misslungene zählen mit.`),el("p","hint","Stehen mehrere zur Wahl, nehmt den stärksten. Er schreibt deutlich schönere Geschichten."),el("p","hint","Verschickt werden Tier, Ort, Thema, Länge und Lesestufe. Name, Alter und Lernstand bleiben hier.")); return c; }
