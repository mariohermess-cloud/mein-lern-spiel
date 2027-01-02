/* Lern-Zoo: Erklärungen. Jede Seite hat einen kurzen Hilfetext mit Bildern zum Vorlesen.
   Beim ersten Besuch steht er als Hinweis oben auf der Seite, danach liegt er hinter dem Fragezeichen.
   Neue Seite: hier einen Eintrag ergänzen und pageHead(titel, schluessel) benutzen. */
const HILFE={
  home:["So geht dein Tag",[["▶️","Tippe auf den großen Knopf. Dann startet deine Tagesrunde."],["🍎","Kümmere dich um dein Tier: füttern, spielen, pflegen."],["🎁","Danach wartet eine Schatzkiste bei „Belohnungen“."]]],
  rew:["Was ist was?",[["🪙","Münzen gibt es fürs Lernen. Damit baust du Gehege und öffnest neue Spiele."],["⚡","Erfahrung zeigt, wie viel du schon geschafft hast. Sie wird nie weniger."],["🎫","Mit genug Erfahrung bekommst du einen Gutschein. Den löst du bei Mama oder Papa ein."],["🎟️","Ein Ticket ist ein Mini-Spiel. Jede Tagesrunde schenkt dir drei, jede Übungsrunde eins."],["🍎","Futter und 🦴 Leckerli sind für dein Tier."]]],
  alltag:["Zu Hause helfen",[["👆","Tippe an, was du heute zu Hause geschafft hast."],["👪","Mama oder Papa bestätigen es."],["🦴","Dann bekommt dein Tier ein Leckerli und du 3 Münzen."]]],
  kal:["Dein Kalender",[["⭐","Gelbe Tage hast du schon geschafft."],["👆","Tippe auf einen Tag, um ihn nachzuholen oder vorzuarbeiten."],["👑","Am Freitag wartet ein Boss mit Aufgaben aus der ganzen Woche."]]],
  path:["So übst du",[["📖","Unter „Lernen“ findest du alle Fächer, Karten und mehr."],["👉","Dein Tier steht bei der Übung, die jetzt gut für dich ist. Tippe darauf."],["⭐","Wird ein Kreis golden, dann kannst du das richtig gut."]]],
  figur:["Deine Figur",[["🎨","Wähle Gesicht, Haare und Kleidung. Du kannst alles jederzeit ändern."],["🎲","Der Würfel macht dir einen Vorschlag."],["🪙","Besondere Sachen bekommst du für Münzen."]]],
  schreiben:["So schreibst du",[["👀","Schau zuerst zu, wie der Buchstabe geschrieben wird."],["✏️","Fang beim grünen Punkt an und fahr die Linie nach."],["⭐","Dann schreibst du ihn allein. Klappt es an zwei Tagen, wird er golden."],["〰️","In der Schreibschrift hängen die Buchstaben zusammen. Punkte und Querstriche kommen zum Schluss."]]],
  einmaleins:["So lernst du das Einmaleins",[["▶️","Übe jeden Tag ein paar Minuten. Die App sucht aus, was heute dran ist."],["🟨","Weißt du eine Aufgabe zweimal ohne Hilfe, wird ihr Feld golden."],["💡","Hängst du fest, kommt die Hilfe von allein. Fehler kosten nichts."],["⚡","Ist eine ganze Reihe golden, kannst du ihren Test machen: 60 Sekunden, so viele du schaffst."]]],
  verliebt:["Verliebte Zahlen",[["❤️","Verliebte Zahlen ergeben zusammen 10, zum Beispiel 7 und 3."],["▶️","Weißt du ein Paar zweimal ohne Hilfe, wird sein Herz rot."],["🔓","Sitzen alle Paare zu 10, kannst du den Test machen. Dann öffnen sich auch die Paare zu 20 und zu 100."]]],
  kniffe:["So gehen Rechenkniffe",[["💡","Ein Kniff ist ein schlauer Weg zum Ergebnis. Viele kennst du aus der Schule noch nicht."],["👆","Such dir einen aus. Die App führt dich in kleinen Schritten zum Ergebnis."],["🎒","In der Schule rechnest du so, wie ihr es dort lernt. Der Kniff hilft dir beim Prüfen."]]],
  zusammen:["Zusammen macht es mehr Spaß",[["👪","Hier machst du etwas mit Mama, Papa oder einem anderen Erwachsenen."],["▶️","Jede Woche gibt es fünf Stationen: Spiele, ein Gespräch und eine Geschichte. Tippe auf den großen Knopf."],["🔁","Passt es gerade nicht? Mit „Etwas anderes“ tauscht ihr eine Station."],["🔎","Unter „Ideen“ findet ihr Versuche, Rezepte, Basteln, Zaubertricks und das Natur-Bingo."],["🎲","Unter „Familie“ spielt ihr zu zweit, zu dritt oder zu viert: reihum, als Quiz oder als Olympiade."],["🏡","Alle zehn Erlebnisse zieht ein besonderes Tier in euer Familien-Gehege ein."],["💬","Unter „Reden“ geht es um Gefühle, Wut, Mut und Danke. Welches Gefühl du antippst, bleibt geheim."],["🌙","Unter „Geschichten“ erfindet und lest ihr zu zweit. Abends wird der Bildschirm dunkel, und die App liest vor."],["🎒","Unter „Unterwegs“ gibt es Ausflüge, Feste, Spiele fürs Auto und zum Warten. Dort trägst du auch ein, welche Tiere du in echt gesehen hast."],["📷","Für jedes Erlebnis klebt eine Karte in eurem Album. Einmal am Tag gibt es dazu ein Leckerli."]]],
  zoo:["Dein Zoo",[["🏗️","Baue mit Münzen ein Gehege. Deine Tiere ziehen von allein ein."],["▶️","Tippe auf „Besuchen“. Dann kannst du deine Tiere in 3D sehen und füttern."],["🎟️","Jeden Tag bringen die Besucher dir Münzen."]]],
  pet:["Dein Tier",[["🍎","Dein Tier möchte fressen, spielen und sauber sein."],["🧠","Es lernt alles mit, was du lernst, und wird dabei groß."],["💛","Ihm passiert nie etwas, auch wenn du mal keine Zeit hast."]]],
  album:["Deine Sammlung",[["📒","Für jede neue Tagesrunde kommt ein Tier in dein Album."],["👆","Tippe ein Tier an, dann erzählt es dir etwas."],["👕","Bei „Verkleiden“ kaufst du Hüte für dein Bild."]]],
  games:["So spielst du",[["🎟️","Ein Mini-Spiel kostet ein Ticket."],["▶️","Eine Tagesrunde bringt drei Tickets, eine Übungsrunde eins."],["🔓","Mit Münzen öffnest du neue Spiele. Sie gehören dir dann für immer."]]]
};
/* Hilfetexte in der im Elternbereich gewählten Sprache. „Deutsch“ schaltet einen offenen Text um. */
let HDE=false;
const hSpr=()=>HDE||!UEW[hilfeSprache()]?"de":hilfeSprache(), hT=s=>hSpr()==="de"?s:ue(s,hSpr())||s;
function hilfeText(k){ return HILFE[k][1].map(z=>hT(z[1])).join(" "); }
function hilfeListe(k){ return `<ul class="hzl">${HILFE[k][1].map(([e,t])=>`<li><span>${e}</span><p>${hT(t)}</p></li>`).join("")}</ul>`; }
/* füllt eine Hilfekarte und zeichnet sie beim Umschalten der Sprache neu */
function hilfeFuell(c,k,zuText,zu){ c.lang=hSpr(); c.dataset.deutsch=1; c.innerHTML=`<h2>${hT(HILFE[k][0])}</h2>${hilfeListe(k)}`; const r=el("div","zwei"), s=el("button","bigbtn","🔊 "+hT("Vorlesen")), x=el("button","bigbtn green",hT(zuText)); s.onclick=()=>speak(hilfeText(k),UELANG[hSpr()],true); x.onclick=zu; r.append(s,x);
  if(UEW[hilfeSprache()]){ const w=el("button","softbtn hspr",HDE?UESPR[hilfeSprache()]:"Deutsch"); w.onclick=()=>{ HDE=!HDE; stopSpeech(); hilfeFuell(c,k,zuText,zu); }; c.appendChild(w); } c.appendChild(r); }
function hilfeZeigen(k){ HDE=false; const ov=el("div","overlay"), c=el("div","card"), zu=()=>{ stopSpeech(); ov.remove(); }; ov.setAttribute("role","dialog"); ov.setAttribute("aria-label",hT(HILFE[k][0])); hilfeFuell(c,k,"Alles klar",zu);
  ov.onclick=e=>{ if(e.target===ov) zu(); }; ov.appendChild(c); document.body.appendChild(ov); if(ST.settings.autoread==="an") speak(hilfeText(k),UELANG[hSpr()]); }
/* Hinweis beim ersten Besuch einer Seite. P.tipp merkt sich, was das Kind schon kennt. */
function tippKarte(P,k){ if(!P||P.tipp&&P.tipp[k]) return null; HDE=false; const c=el("div","card tippk"); hilfeFuell(c,k,"Verstanden",()=>{ (P.tipp=P.tipp||{})[k]=1; save(); stopSpeech(); c.remove(); }); return c; }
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
  else if(z==="spiel"){ const b=document.querySelector(".screen.active .quit:not(.sound)"); if(b) b.click(); else if(document.querySelector("#scr-zusammen.active")) zuHoch(); }
  else if(z==="eltern"){ ELP=null; renderParents(); window.scrollTo(0,0); }
  else if(document.querySelector("#scr-zusammen.active")) zuHoch();
  else if(document.querySelector("#scr-lernen.active .phead")) zuLernen();
  else if(/^#?scr-(path|karten|schreiben|zahlen|leben|globus)$/.test((document.querySelector(".screen.active")||{}).id||"")) zuLernen();
  else heim(); }
window.addEventListener("popstate",()=>{ zurueckGehen(); setTimeout(zurueckMerken,0); });
document.addEventListener("click",()=>setTimeout(zurueckMerken,0));
