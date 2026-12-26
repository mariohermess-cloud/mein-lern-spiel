/* Lern-Zoo: Erklärungen. Jede Seite hat einen kurzen Hilfetext mit Bildern zum Vorlesen.
   Beim ersten Besuch steht er als Hinweis oben auf der Seite, danach liegt er hinter dem Fragezeichen.
   Neue Seite: hier einen Eintrag ergänzen und pageHead(titel, schluessel) benutzen. */
const HILFE={
  home:["So geht dein Tag",[["▶️","Tippe auf den großen Knopf. Dann startet deine Tagesrunde."],["🍎","Kümmere dich um dein Tier: füttern, spielen, pflegen."],["🎁","Danach wartet eine Schatzkiste bei „Belohnungen“."]]],
  rew:["Was ist was?",[["🪙","Münzen gibt es fürs Lernen. Damit baust du Gehege und öffnest neue Spiele."],["⚡","Erfahrung zeigt, wie viel du schon geschafft hast. Sie wird nie weniger."],["🎫","Mit genug Erfahrung bekommst du einen Gutschein. Den löst du bei Mama oder Papa ein."],["🎟️","Ein Ticket ist ein Mini-Spiel. Jede Tagesrunde schenkt dir eins."],["🍎","Futter und 🦴 Leckerli sind für dein Tier."]]],
  alltag:["Zu Hause helfen",[["👆","Tippe an, was du heute zu Hause geschafft hast."],["👪","Mama oder Papa bestätigen es."],["🦴","Dann bekommt dein Tier ein Leckerli und du 3 Münzen."]]],
  kal:["Dein Kalender",[["⭐","Gelbe Tage hast du schon geschafft."],["👆","Tippe auf einen Tag, um ihn nachzuholen oder vorzuarbeiten."],["👑","Am Freitag wartet ein Boss mit Aufgaben aus der ganzen Woche."]]],
  path:["So übst du",[["📖","Unter „Lernen“ findest du alle Fächer, Karten und mehr."],["👉","Dein Tier steht bei der Übung, die jetzt gut für dich ist. Tippe darauf."],["⭐","Wird ein Kreis golden, dann kannst du das richtig gut."]]],
  schreiben:["So schreibst du",[["👀","Schau zuerst zu, wie der Buchstabe geschrieben wird."],["✏️","Fang beim grünen Punkt an und fahr die Linie nach."],["⭐","Dann schreibst du ihn allein. Klappt es an zwei Tagen, wird er golden."]]],
  zoo:["Dein Zoo",[["🏗️","Baue mit Münzen ein Gehege. Deine Tiere ziehen von allein ein."],["▶️","Tippe auf „Besuchen“. Dann kannst du deine Tiere in 3D sehen und füttern."],["🎟️","Jeden Tag bringen die Besucher dir Münzen."]]],
  pet:["Dein Tier",[["🍎","Dein Tier möchte fressen, spielen und sauber sein."],["🧠","Es lernt alles mit, was du lernst, und wird dabei groß."],["💛","Ihm passiert nie etwas, auch wenn du mal keine Zeit hast."]]],
  album:["Deine Sammlung",[["📒","Für jede neue Tagesrunde kommt ein Tier in dein Album."],["👆","Tippe ein Tier an, dann erzählt es dir etwas."],["👕","Bei „Verkleiden“ kaufst du Hüte für dein Bild."]]],
  games:["So spielst du",[["🎟️","Ein Mini-Spiel kostet ein Ticket."],["▶️","Tickets bekommst du für Tagesrunden."],["🔓","Mit Münzen öffnest du neue Spiele. Sie gehören dir dann für immer."]]]
};
function hilfeText(k){ return HILFE[k][1].map(z=>z[1]).join(" "); }
function hilfeListe(k){ return `<ul class="hzl">${HILFE[k][1].map(([e,t])=>`<li><span>${e}</span><p>${t}</p></li>`).join("")}</ul>`; }
function hilfeZeigen(k){ const ov=el("div","overlay"), c=el("div","card"); ov.setAttribute("role","dialog"); ov.setAttribute("aria-label",HILFE[k][0]); c.innerHTML=`<h2>${HILFE[k][0]}</h2>${hilfeListe(k)}`;
  const zu=()=>{ stopSpeech(); ov.remove(); }; const r=el("div","zwei"); const s=el("button","bigbtn","🔊 Vorlesen"); s.onclick=()=>speak(hilfeText(k),"de-DE",true); const x=el("button","bigbtn green","Alles klar"); x.onclick=zu; r.append(s,x); c.appendChild(r);
  ov.onclick=e=>{ if(e.target===ov) zu(); }; ov.appendChild(c); document.body.appendChild(ov); if(ST.settings.autoread==="an") speak(hilfeText(k)); }
/* Hinweis beim ersten Besuch einer Seite. P.tipp merkt sich, was das Kind schon kennt. */
function tippKarte(P,k){ if(!P||P.tipp&&P.tipp[k]) return null; const c=el("div","card tippk",`<h2>${HILFE[k][0]}</h2>${hilfeListe(k)}`);
  const r=el("div","zwei"), s=el("button","bigbtn","🔊 Vorlesen"), x=el("button","bigbtn green","Verstanden"); s.onclick=()=>speak(hilfeText(k),"de-DE",true); x.onclick=()=>{ (P.tipp=P.tipp||{})[k]=1; save(); stopSpeech(); c.remove(); }; r.append(s,x); c.appendChild(r); return c; }
/* Kopf einer Seite: Zurück (wenn es eine Seite darüber gibt), Titel, Fragezeichen */
function pageHead(titel,k,zurueck){ const h=el("div","phead"); if(zurueck){ const z=el("button","navbtn",sym("caret-left")); z.setAttribute("aria-label","Zurück"); z.onclick=zurueck; h.appendChild(z); } h.appendChild(el("h2","",titel));
  if(k){ const q=el("button","navbtn frage","?"); q.setAttribute("aria-label","Hilfe: "+HILFE[k][0]); q.onclick=()=>hilfeZeigen(k); h.appendChild(q); } return h; }
/* Aufklappbarer Bereich. Mit Schlüssel bleibt er offen, wenn die Seite neu gezeichnet wird.
   offen="tab": auf dem Tablet von Anfang an offen, auf dem Handy zu. */
const AKK=new Set();
function akk(titel,inhalt,key,offen){ const d=el("details","akk"); d.appendChild(el("summary","",titel)); const b=el("div","akkb"); if(typeof inhalt==="string") b.innerHTML=inhalt; else if(inhalt) (Array.isArray(inhalt)?inhalt:[inhalt]).forEach(x=>x&&b.appendChild(x)); d.appendChild(b); const tab=offen==="tab"&&TABLET(); if(tab?!AKK.has("-"+key):offen===true||key&&AKK.has(key)) d.open=true;
  if(key) d.addEventListener("toggle",()=>{ if(tab) d.open?AKK.delete("-"+key):AKK.add("-"+key); else d.open?AKK.add(key):AKK.delete(key); }); return d; }
/* Karte ohne eigene Überschrift, damit sie in einen aufklappbaren Bereich passt */
function ohneTitel(c){ const h=c.querySelector("h2"); if(h) h.remove(); c.classList.add("nackt"); return c; }
const mz=(n,ein,viele)=>`${n} ${n===1?ein:viele}`;

/* ---------- Zurück-Taste (Android) und Wischgeste: schließt erst das Fenster, dann die Unterseite, dann geht es zur Startseite ---------- */
function zurueckZiel(){ const O=[...document.querySelectorAll(".overlay")].pop(); if(O) return O; if(document.querySelector(".z3")) return "z3"; if(document.body.classList.contains("ingame")) return "spiel";
  const s=document.querySelector(".screen.active"), id=s?s.id.slice(4):""; if(id==="home") return HOMESUB?"home":null; if(id==="start") return personenListe().length&&prof()&&history.length>1?"home":null; if(id==="parents"&&PARENT_OK&&ELP) return "eltern"; return "home"; }
function zurueckMerken(){ if(zurueckZiel()&&!(history.state&&history.state.lz)) try{ history.pushState({lz:1},""); }catch(e){} }
function zurueckGehen(){ const z=zurueckZiel(); if(!z) return;
  if(z.nodeType){ if(!z.matches(".feier,.augen")){ const b=[...z.querySelectorAll("button")].find(x=>/^(✕|Zurück|Schließen|Später|Abbrechen|Alles klar|Fertig)$/.test(x.textContent.trim())); stopSpeech(); b&&!b.disabled?b.click():z.remove(); } }
  else if(z==="z3"){ const b=document.getElementById("z3out")||document.getElementById("z3x"); b&&b.click(); }
  else if(z==="spiel"){ const b=document.querySelector(".screen.active .quit:not(.sound)"); b&&b.click(); }
  else if(z==="eltern"){ ELP=null; renderParents(); window.scrollTo(0,0); }
  else if(/^#?scr-(path|karten|schreiben|leben|globus)$/.test((document.querySelector(".screen.active")||{}).id||"")) zuLernen();
  else heim(); }
window.addEventListener("popstate",()=>{ zurueckGehen(); setTimeout(zurueckMerken,0); });
document.addEventListener("click",()=>setTimeout(zurueckMerken,0));
