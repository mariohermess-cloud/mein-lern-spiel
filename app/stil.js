/* Lern-Zoo: Welche Gestaltung passt zu wem? Ein Buchstabe an <html data-stil="…">, app/stile.css richtet sich danach.
     a  Tierwelt     1. und 2. Klasse: gemalte Wiese, niedliche Tiere, große Bilder, alles bewegt sich und klingt
     b  Expedition   3. bis 6. Klasse: klare Flächen, naturgetreue Tiere, wenig Bewegung
     d  Hell         Erwachsene, Elternbereich und „Wer lernt?“: ruhig, still, fast ohne Bewegung
   Die 7e bis 1re (Stil „Element“) hat ihre eigene Seite im Ordner labor/. Die Wahl im Elternbereich steht in P.stil.
   Lädt vor dem Hauptskript: oben nur Funktionen und einfache Werte. */
const STILE={a:["Tierwelt","verspielt, bis Klasse 2"],b:["Expedition","für Entdecker ab Klasse 3"]};
function stilVon(P){ return !P?"d":P.erw?"d":STILE[P.stil]?P.stil:P.grade<=2?"a":"b"; }
const STIL=()=>document.documentElement.dataset.stil||"b";
/* vor dem Zeichnen einer Seite, damit Bilder und Zeichen gleich zur Gestaltung passen */
const stilFuer=s=>{ document.documentElement.dataset.stil=s; };
function stilSetzen(id){ const P=prof(), s=/^(start|parents)$/.test(id||"")?"d":stilVon(P), h=document.documentElement; h.dataset.stil=s; h.dataset.seite=id||"";
  const m=document.querySelector("meta[name=theme-color]"); if(m) m.content={a:"#7ccdf0",b:id==="home"?"#14342b":"#eef3ea",d:"#e6ece9"}[s]; leiste(P,id); }
/* Ton: Bei Erwachsenen bleibt es still, bis sie den Ton unter „Ich“ einschalten */
function laut(){ const P=prof(); return P&&P.erw?P.laut===true:ST.settings.sound==="an"; }
function lautSetzen(an){ const P=prof(); if(P&&P.erw) P.laut=an; else ST.settings.sound=an?"an":"aus"; save(); }
const klasseT=n=>n?n+". Klasse":"Vorschule";   // Klasse 0 = Vorschule
const kinder=()=>Object.values(ST.profiles).filter(P=>!P.erw&&!P.lyc), erwachsene=()=>Object.values(ST.profiles).filter(P=>P.erw);

/* ---------- Tierbilder: niedlich (tiere/suess) in der Tierwelt, sonst naturgetreu (tiere/echt) ---------- */
const SUESS=new Set("bear beaver blowfish cat chameleon chicken chipmunk clownfish cow crab crocodile deer dog dolphin dove dragon duck elephant fox frog giraffe goat hamster hedgehog hippo horse jellyfish kangaroo koala ladybug leopard lion lizard lobster monkey narwhal octopus orca otter owl panda penguin pig polarbear rabbit raccoon rhino sauropod seahorse seal sealion seaturtle shark skunk sloth snake spider tiger turkey turtle unicorn whale wolf zebra".split(" "));
function tierDatei(e,suess){ const k=petKey(e), id=e==="🦄"?"unicorn":M3[k]?M3[k][0]:null; return !id?"":SUESS.has(id)&&(id==="unicorn"||(suess==null?STIL()==="a":suess))?`tiere/suess/${id}.webp`:`tiere/echt/${id}.webp`; }
function tierBild(e,cls,suess){ const f=tierDatei(e,suess); return f?`<img class="tb${cls?" "+cls:""}" src="${f}" alt="" decoding="async" draggable="false">`:`<span class="tb emo1${cls?" "+cls:""}">${e}</span>`; }
const tierName=e=>{ const a=ANIMALS.find(x=>x.e===petKey(e)); return a?a.n:"Tier"; };
/* der, die, das: für Sätze wie „Der Löwe zieht ein“ */
const TIERDIE=/^(Katze|Kuh|Ziege|Ente|Eule|Schildkröte|Schlange|Eidechse|Giraffe|Robbe|Qualle|Schnecke|Raupe|Biene|Ameise|Grille|Spinne|Taube|Fledermaus|Maus|Kragenechse|Spornschildkröte|Seekuh|Meeresschildkröte)$/, TIERDAS=/^(Schwein|Schaf|Pferd|Huhn|Eichhörnchen|Wildschwein|Krokodil|Zebra|Nashorn|Nilpferd|Kamel|Lama|Känguru|Faultier|Stinktier|Jemenchamäleon|Seepferdchen)$/;
const tierDer=n=>(TIERDIE.test(n)?"die ":TIERDAS.test(n)?"das ":"der ")+n;
/* 3D-Modell: in der Tierwelt die niedliche Fassung, wenn es eine gibt */
const m3Datei=e=>{ const id=M3[e][0]; return STIL()==="a"&&SUESS.has(id)?"suess/"+id:id; };

/* ---------- Bildzeichen der Tierwelt (symbole/3d) und schlichte Zeichen für alle anderen ---------- */
const bild3d=(e,cls)=>`<img class="b3${cls?" "+cls:""}" src="symbole/3d/${[...e].filter(x=>x!=="\ufe0f").map(x=>x.codePointAt(0).toString(16)).join("-")}.webp" alt="" draggable="false">`;
const LUXFLAGGE='<svg class="b3" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="12" width="52" height="40" rx="8" fill="#fff"/><path d="M6 25.300V20a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v5.300z" fill="#ed2939"/><path d="M6 38.700V44a8 8 0 0 0 8 8h36a8 8 0 0 0 8-8v-5.300z" fill="#00a1de"/></svg>';
/* Name → [Bild der Tierwelt, schlichtes Zeichen] */
const UKFLAGGE='<svg class="b3" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="ukf"><rect x="6" y="12" width="52" height="40" rx="8"/></clipPath></defs><g clip-path="url(#ukf)"><path d="M6 12h52v40H6z" fill="#1f3a93"/><path d="M6 12l52 40M58 12L6 52" stroke="#fff" stroke-width="9"/><path d="M6 12l52 40M58 12L6 52" stroke="#d8232a" stroke-width="3"/><path d="M32 12v40M6 32h52" stroke="#fff" stroke-width="14"/><path d="M32 12v40M6 32h52" stroke="#d8232a" stroke-width="8"/></g></svg>';
const ZEICHEN={ma:["🔢","math-operations"],de:["📖","book-open"],fr:["🥐","chats-circle"],sa:["🌍","globe-hemisphere-west"],le:["🌱","leaf"],lb:["","translate"],lo:["🧠","brain"],mu:["🎵","music-notes"],en:["","chat-teardrop-text"],karten:["🃏","cards"],schreiben:["✏️","pencil-simple"],lesen:["📚","books"],kopf:["⚡","timer"],zusammen:["👪","users-three"],einmaleins:["🔢","squares-four"],verliebt:["❤️","heart"],kniffe:["🧩","lightbulb"],klavier:["🎹","piano-keys"],globus:["🌍","binoculars"],landkarte:["🗺️","map-trifold"],kalender:["🗓️","calendar-dots"],schule:["🎒","backpack"],lohn:["🎁","gift"],helfen:["🧹","hand-heart"],abzeichen:["🏅","medal"],kleid:["👕","t-shirt"],wechsel:["👪","users-three"],eltern:["👪","lock-simple"],zoo:["🏞️","paw-print"],spiele:["🎮","game-controller"],album:["📒","book-open"],boss:["👑","crown-simple"],fokus:["🌱","leaf"],hilfe:["💡","lightbulb"],wissen:["💡","heartbeat"],stimmen:["🎵","gear-six"]};
function zeichen(k,voll){ if(STIL()==="a") return k==="lb"?LUXFLAGGE:k==="en"?UKFLAGGE:bild3d(ZEICHEN[k][0]); return sym(ZEICHEN[k][1],voll!==0); }

/* Überschriften und Knöpfe tragen in den gemeinsamen Seiten vorne ein Emoji. Die Tierwelt zeigt dafür das passende Bild,
   alle anderen lassen es weg. Läuft beim Einfügen, also bevor etwas zu sehen ist. */
const B3DA=new Set("🍎🎾🛁🎁🪙🏠📖🏞🔢🥐🌍🌱🧠🃏⚡🎹🗺🗓🧹🦴⭐🎮📒👕🏅🎟🔍👑🎒🔥💤👪❤🏆🌳🐾🚀🤸🍽📞🎯🔔🌻🎨🧩🔓🥕🫧🎈🖍🎓🌈🔬💡🧺🏕🎪🎵🥚💬👂✏📚🏡🎡🧸🌙☀🔒🎬"), EMOVORN=/^\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator}{2})(?:[\uFE0F\u200D]|\p{Emoji_Modifier}|\u200D\p{Extended_Pictographic})*|[▲▼])\s+(?=\S)/u;
function glatt(e){ const t=e.firstChild; if(!t||t.nodeType!==3) return; const m=t.data.match(EMOVORN); if(!m) return; const a=STIL()==="a", z=m[1].replace(/\ufe0f/g,""); t.data=t.data.slice(m[0].length); if(a&&B3DA.has(z)) t.before(document.createRange().createContextualFragment(bild3d(z))); }
{ const W="h2,h3,summary,.bigbtn,.softbtn,.rewbtn"; new MutationObserver(L=>{ if(document.querySelector("#scr-mini.active")) return; L.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===3){ const p=n.parentElement; if(p&&p.matches(W)) glatt(p); } else if(n.nodeType===1){ if(n.matches(W)) glatt(n); n.querySelectorAll(W).forEach(glatt); } })); }).observe(document.documentElement,{childList:true,subtree:true}); }

/* ---------- Leiste: je Gestaltung andere Ziele, jede Seite gehört zu genau einem ---------- */
const LEISTE={a:[["home","🦊","Zuhause"],["lernen","📖","Lernen"],["zoo","🏞️","Zoo"]],b:[["home","sun-horizon","Heute"],["lernen","books","Lernen"],["zoo","paw-print","Zoo"],["games","game-controller","Spielen"]],d:[["home","","Heute"],["lernen","","Lernen"],["familie","","Familie"],["ich","","Ich"]]};
const GEHOERT={path:"lernen",karten:"lernen",schreiben:"lernen",zahlen:"lernen",leben:"lernen",globus:"lernen",zusammen:"lernen",album:"zoo",games:"zoo"};
function leiste(P,id){ const n=$("navbar"), s=stilVon(P), L=LEISTE[s], an=L.some(x=>x[0]===id)?id:GEHOERT[id]||"home", T=s==="b"&&P&&P.tickets>0?P.tickets:0; n.className="navbar n-"+s; n.innerHTML="";
  L.forEach(([k,z,t])=>{ const b=el("button",k===an?"active":"",`${s==="a"?(k==="home"?tierBild(P&&P.pet&&P.pet.e||"🦊","b3",true):bild3d(z)):s==="b"?sym(z,k===an):""}<span>${t}</span>${k==="games"&&T?`<em aria-label="${mz(T,"Ticket","Tickets")}">${T}</em>`:""}`); b.dataset.scr=k; if(k===an) b.setAttribute("aria-current","page"); b.onclick=()=>geheZu(k); n.appendChild(b); }); }
function geheZu(k){ stopSpeech(); if(k==="home") HOMESUB=null; if(k==="album") ALBH=null; if(k==="zoo"&&STIL()==="a") ZOOTAB="hub"; ({home:renderHome,lernen:renderLernen,path:renderPath,zoo:renderZoo,album:renderAlbum,games:renderGames,familie:renderFamilie,ich:renderIch})[k](); showScreen(k); }
