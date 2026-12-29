/* Karteikarten: Vokabeln mit Karten lernen, eigene Karten aus Fotos von Vokabelblättern.
   Eigene Kästen im Profil: P.kk=[{id,t:Titel,l:"fr"|"lb",at:Zeit,c:[[fremd,deutsch,satz]]}], P.kkx={id:gelöscht am}
   Lernstand je Wort in der gemeinsamen Lernkartei P.lw (siehe schule.js: Fach 0..4, fällig nach 0, 1, 3, 7, 14 Tagen).
   Die Kästen unten gehören zur App: Grundwortschatz, Sätze selbst geschrieben. Inhalte aus Schulheften gehören NICHT hierher,
   sie kommen über Foto oder Datei nur auf das Gerät der Familie. */
const KK_APP=`#Schulsachen
la trousse|das Federmäppchen|👝|Le hamster dort dans ma trousse.
le crayon|der Bleistift|✏️|Mon crayon est trop petit.
la gomme|der Radiergummi|*gomme|La souris a volé ma gomme.
le stylo|der Stift|🖊️|Ce stylo écrit en bleu.
le feutre|der Filzstift|🖍️|Mon feutre vert est sec.
la colle|der Kleber|*colle|Il n'y a plus de colle.
le classeur|der Ordner|📂|Mes dessins sont dans un classeur.
le cahier|das Heft|📓|Il y a une girafe sur mon cahier.
le livre|das Buch|📖|Ce livre parle des animaux.
le cartable|der Schulranzen|🎒|Mon cartable est lourd.
la feuille|das Blatt|📄|Prends une feuille blanche.
#Im Klassenzimmer
la fille|das Mädchen|👧|La fille caresse le chat.
le garçon|der Junge|👦|Le garçon nourrit les lapins.
l'enseignante (une)|die Lehrerin|👩‍🏫|L'enseignante raconte une histoire.
l'enseignant (un)|der Lehrer|👨‍🏫|L'enseignant aime les tortues.
la table|der Tisch|*table|Le chat se cache sous la table.
la chaise|der Stuhl|🪑|Cette chaise est cassée.
le bureau|der Schreibtisch|*bureau|Mon bureau est bien rangé.
la fenêtre|das Fenster|*fenetre|Un oiseau chante à la fenêtre.
la porte|die Tür|🚪|Le chien attend devant la porte.
le tableau|die Tafel|*tableau|J'efface le tableau.
l'ordinateur (un)|der Computer|💻|Mon ordinateur est lent.
#Farben
bleu|blau|c#2F6DB3|Le ciel est bleu.
jaune|gelb|c#F2C230|Le poussin est jaune.
vert|grün|c#2E9D5B|Le crocodile est vert.
rouge|rot|c#D2453A|Le camion des pompiers est rouge.
gris|grau|c#9AA0A8|Cet éléphant est gris.
mauve|lila|c#8E5BB5|Mon pull est mauve.
noir|schwarz|c#1c1c1f|Le corbeau est noir.
orange|orange|c#F08A24|Le tigre est orange et noir.
blanc|weiß|c#ffffff|L'ours polaire est blanc.
rose|rosa|c#F08FB4|Le flamant est rose.
#Wo ist es?
sur|auf|*sur|L'oiseau est sur le toit.
sous|unter|*sous|Le lapin est sous l'arbre.
dans|in|*dans|Le poisson est dans l'eau.
devant|vor|*devant|La vache est devant l'étable.
derrière|hinter|*derriere|Le renard est derrière la maison.
#Ich, du, er, sie
je|ich|🙋|Je nage comme un poisson.
tu|du|👉|Tu cours très vite.
il|er|👦|Il saute comme un kangourou.
elle|sie|👧|Elle adore les chevaux.
#Verben in der Schule
chercher|suchen|🔍|L'écureuil cherche une noix.
dessiner|malen, zeichnen|🎨|Je dessine un dragon.
jouer|spielen|🎲|Le chaton joue avec une balle.
montrer|zeigen|👆|Le singe montre ses dents.
écouter|zuhören, hören|👂|J'écoute le vent.
coller|kleben|*colle|Je colle une étoile sur ma carte.
chanter|singen|🎤|Le coq chante le matin.
trouver|finden|💡|La poule trouve un ver.
fermer|schließen|🔒|Le gardien ferme la cage.
ranger|aufräumen|🧹|Je range ma chambre.
regarder|anschauen|👀|Le hibou regarde la lune.
#Essen
le gâteau|der Kuchen|🎂|Le gâteau est au chocolat.
la tarte|der Obstkuchen|🥧|Mamie prépare une tarte aux pommes.
le pain|das Brot|🍞|Ce pain est encore chaud.
la baguette|das Baguette|🥖|J'achète une baguette à la boulangerie.
la saucisse|die Wurst|🌭|Le chien rêve d'une saucisse.
le bonbon|das Bonbon|🍬|Ce bonbon est trop sucré.
les légumes|das Gemüse|🥦|Le lapin croque des légumes.
la salade|der Salat|🥗|La tortue mange de la salade.
la tomate|die Tomate|🍅|La tomate est mûre.
la carotte|die Karotte|🥕|Le cheval croque une carotte.
le poivron|die Paprika|*poivron|Ce poivron est jaune.
#Trinken und Obst
l'eau (une)|das Wasser|💧|L'éléphant joue avec l'eau.
la limonade|die Limonade|🥤|La limonade pétille.
le jus|der Saft|🧃|Je bois un jus de pomme.
les fruits|das Obst|🍇|Le singe adore les fruits.
la fraise|die Erdbeere|🍓|L'escargot mange une fraise.
l'orange (une)|die Orange|🍊|J'épluche une orange.
la poire|die Birne|🍐|La poire est tombée de l'arbre.
le citron|die Zitrone|🍋|Le citron est acide.
la pomme|der Apfel|🍎|Le hérisson dort à côté d'une pomme.
#Zahlen bis 12
un|eins|n1|J'ai un chat.
deux|zwei|n2|Le chameau a deux bosses.
trois|drei|n3|Trois canards traversent la rue.
quatre|vier|n4|La vache a quatre pattes.
cinq|fünf|n5|J'ai cinq doigts à la main.
six|sechs|n6|La fourmi a six pattes.
sept|sieben|n7|La semaine a sept jours.
huit|acht|n8|L'araignée a huit pattes.
neuf|neun|n9|Neuf moutons dorment.
dix|zehn|n10|J'ai dix orteils.
onze|elf|n11|Une équipe de foot a onze joueurs.
douze|zwölf|n12|L'année a douze mois.
#Familie
la grand-mère (mamie)|die Großmutter (Oma)|👵|Ma grand-mère a un perroquet.
le grand-père (papy)|der Großvater (Opa)|👴|Mon grand-père répare un vélo.
la mère (maman)|die Mutter (Mama)|👩|Ma mère chante bien.
le père (papa)|der Vater (Papa)|👨|Mon père cuisine ce soir.
le frère|der Bruder|👦|Mon frère a peur des araignées.
la sœur|die Schwester|👧|Ma sœur joue du piano.
#Verben für das Fest
aimer|mögen|❤️|J'aime les pandas.
manger|essen|🍽️|Le panda mange du bambou.
avoir|haben|🤲|J'ai un nouveau vélo.
couper|schneiden|✂️|Je coupe le papier.
prendre|nehmen|✋|Je prends le bus.
mettre|legen, stellen|📥|Je mets le livre sur l'étagère.`;
/* eigene kleine Zeichnungen für Wörter ohne passendes Emoji */
const KK_SVG=(()=>{ const s=x=>`<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${x}</svg>`, L='stroke="#1b2440" stroke-width="3.5"', box=`<path d="M22 52h56v32H22z" fill="#7fb2f0" ${L}/><path d="M22 52l8-10h56l-8 10z" fill="#a9ccf7" ${L}/><path d="M78 52l8-10v30l-8 12z" fill="#5f97dc" ${L}/>`, cat=(x,y,h)=>`<g transform="translate(${x} ${y})"><path d="M-13-4l2-14 7 6h8l7-6 2 14z" fill="#f2a33a" ${L}/><circle r="13" cy="1" fill="#f2a33a" ${L}/><circle cx="-5" cy="-1" r="2" fill="#1b2440"/><circle cx="5" cy="-1" r="2" fill="#1b2440"/><path d="M-3 5q3 3 6 0" fill="none" stroke="#1b2440" stroke-width="2.4"/>${h||""}</g>`;
  return { gomme:s(`<g transform="rotate(-24 50 50)"><rect x="14" y="34" width="72" height="32" rx="7" fill="#f59ab5" ${L}/><path d="M50 34h29q7 0 7 7v18q0 7-7 7H50z" fill="#4d86d8" ${L}/></g>`),
    colle:s(`<rect x="33" y="36" width="34" height="54" rx="6" fill="#f4c531" ${L}/><rect x="37" y="22" width="26" height="16" rx="4" fill="#fff" ${L}/><rect x="33" y="52" width="34" height="20" fill="#fff" ${L}/><path d="M41 62h18" ${L}/><path d="M42 14q8-7 16 0" fill="none" ${L}/>`),
    table:s(`<path d="M12 36h76v11H12z" fill="#c98a4b" ${L}/><path d="M20 47v40M80 47v40" fill="none" stroke="#1b2440" stroke-width="7"/><path d="M20 47v39M80 47v39" stroke="#a96d33" stroke-width="3"/>`),
    bureau:s(`<path d="M8 34h84v10H8z" fill="#c98a4b" ${L}/><path d="M56 44h32v42H56z" fill="#dba566" ${L}/><path d="M56 58h32M56 72h32M68 51h8M68 65h8M68 79h8M15 44v42" fill="none" ${L}/><path d="M22 34l4-14h22l-4 14z" fill="#9fd0ff" ${L}/>`),
    fenetre:s(`<rect x="16" y="12" width="68" height="72" rx="4" fill="#fff" ${L}/><path d="M23 19h24v26H23zM53 19h24v26H53zM23 51h24v26H23zM53 51h24v26H53z" fill="#9fd7ff" ${L}/><path d="M10 88h80" stroke="#1b2440" stroke-width="7"/>`),
    tableau:s(`<rect x="8" y="16" width="84" height="56" rx="4" fill="#2c6b4f" stroke="#a96d33" stroke-width="7"/><path d="M22 50l8-18 8 18M25 44h10M48 32v18M48 32q12 0 8 9q6 9-8 9M76 35q-12-5-12 6t12 6" fill="none" stroke="#fff" stroke-width="3.2"/><path d="M34 82h32" ${L}/>`),
    poivron:s(`<path d="M50 30q-9-10-22-2T18 58q3 24 18 28 7 2 14-3 7 5 14 3 15-4 18-28 2-22-10-30t-22 2z" fill="#f2b52c" ${L}/><path d="M50 32v46" fill="none" stroke="#c98a10" stroke-width="3"/><path d="M50 30q-2-12 8-18" fill="none" stroke="#2e7d4f" stroke-width="7"/>`),
    sur:s(box+cat(52,28)), sous:s(`<path d="M12 34h76v10H12z" fill="#7fb2f0" ${L}/><path d="M19 44v42M81 44v42" stroke="#1b2440" stroke-width="6"/>`+cat(50,72)), dans:s(`<path d="M22 46h56l-4-10H26z" fill="#35619e" ${L}/>`+cat(50,42)+`<path d="M18 50h64v36H18z" fill="#7fb2f0" ${L}/>`),
    devant:s(`<g transform="translate(2 -12)">${box}</g>`+cat(48,74)), derriere:s(cat(52,36)+`<path d="M18 44h64v42H18z" fill="#7fb2f0" ${L}/><path d="M18 56h64" ${L}/>`) }; })();
const kNorm=t=>String(t||"").toLowerCase().replace(/\(.*?\)/g,"").replace(/œ/g,"oe").replace(/[’‘´`]/g,"'").replace(/\s+/g," ").trim();
const kSag=t=>String(t||"").replace(/\(.*?\)/g,"").replace(/\s\/\s/g,", ").trim();
const KK_BILD=new Map(); let KK_D=null;
function kkApp(){ if(KK_D) return KK_D; KK_D=KK_APP.split("\n#").map((b,i)=>{ const [t,...z]=b.replace(/^#/,"").split("\n"); return {id:"app"+i,app:1,t,l:"fr",c:z.map(x=>{ const [f,d,e,s]=x.split("|"); if(!KK_BILD.has(kNorm(f))) KK_BILD.set(kNorm(f),e); return [f,d,s]; })}; });
  FR_VOC.forEach(v=>{ const k=kNorm(v.fr); if(!KK_BILD.has(k)) KK_BILD.set(k,v.e); }); return KK_D; }
/* Bild zu einem Wort: eigene Zeichnung, Farbe, Zahl oder Emoji */
function kkBild(f){ kkApp(); const e=KK_BILD.get(kNorm(f)); if(!e) return ""; if(e[0]==="*") return KK_SVG[e.slice(1)]; if(e[0]==="c"&&e[1]==="#") return `<i class="kfarb" style="background:${e.slice(1)}"></i>`; if(/^n\d/.test(e)) return `<b class="kzahl">${e.slice(1)}</b>`; return `<span>${e}</span>`; }
const kkOwn=P=>P.kk||[];
/* App-Kästen, deren Wörter schon fast alle in eigenen Kästen stecken, werden nicht doppelt gezeigt */
function kkDecks(P){ const own=kkOwn(P), S=new Set(own.flatMap(d=>d.c.map(c=>kNorm(c[0])))); return own.concat(kkApp().filter(d=>d.c.filter(c=>S.has(kNorm(c[0]))).length<d.c.length*.7)); }
const kkBox=(P,l,f)=>(P.lw||{})[lwKey(l,f)];
function kkStand(P,d){ let sure=0,neu=0,due=0; d.c.forEach(c=>{ const x=kkBox(P,d.l,c[0]); if(!x) neu++; else { if(x[0]>=3) sure++; if(x[1]<=todayStr()) due++; } }); return {n:d.c.length,sure,neu,due}; }
function kkDueAll(P){ const s=new Set(); kkDecks(P).forEach(d=>d.c.forEach(c=>{ const x=kkBox(P,d.l,c[0]); if(x&&x[1]<=todayStr()) s.add(lwKey(d.l,c[0])); })); return s.size; }
/* ---------- Übersicht ---------- */
const KK_MOD=[["karte","🔄 Umdrehen"],["wahl","👆 Auswählen"],["text","✍️ Schreiben"]];
let KS=null, KKALL=false;   // laufende Übung, alle Stapel zeigen
function renderKarten(){ const P=ensureRewards(prof()); if(!P) return; KS=null; document.body.classList.remove("ingame"); const scr=$("scr-karten"); scr.innerHTML=""; scr.appendChild(topBar(P)); const all=kkDecks(P), own=all.filter(d=>!d.app), app=all.filter(d=>d.app), due=kkDueAll(P);
  const h=el("div","card"); scr.appendChild(pageHead("🃏 Karteikarten",null,zuLernen)); h.innerHTML="<p>Drehe die Karte um. Was du dreimal weißt, das sitzt.</p>"; const g=el("button","bigbtn gold",due?`▶ Heute üben<small>${due} ${due===1?"Karte ist":"Karten sind"} dran</small>`:"▶ Neue Karten lernen"); g.onclick=()=>kkStart(P,null); h.appendChild(g); scr.appendChild(h);
  const liste=(t,L)=>{ if(!L.length) return; const c=el("div","card"), kurz=!TABLET()&&!KKALL&&L.length>6; c.appendChild(el("h2","",t)); const G=el("div","kkgrid"); (kurz?L.slice(0,6):L).forEach(d=>{ const s=kkStand(P,d), b=el("button","kkdeck",`<span class="kkb">${kkBild((d.c.find(c=>kkBild(c[0]))||[""])[0])||(d.app?"🃏":LI_ART[liArt(d)][0].split(" ")[0])}</span><b>${esc(d.t)}</b><small>${s.sure===s.n?"⭐ alle sitzen":`${s.sure} von ${s.n} sitzen`}${s.due?` · ${s.due} dran`:""}</small><i class="kkbar"><i style="width:${Math.round(s.sure/s.n*100)}%"></i></i>`); b.onclick=()=>kkSheet(P,d); G.appendChild(b); }); c.appendChild(G); if(kurz){ const a=el("button","softbtn breit",`▼ Alle ${L.length} zeigen`); a.onclick=()=>{ KKALL=true; const y=scrollY; renderKarten(); scrollTo(0,y); }; c.appendChild(a); } scr.appendChild(c); return c; };
  const L=liste("📄 Deine Listen",own)||el("div","card"); if(P.erw||P.grade>1){ const e=el("button","softbtn breit","✏️ Eigene Liste anlegen"); e.onclick=()=>liNeu(P,renderKarten); if(!own.length) L.append(el("h2","","📄 Deine Listen"),el("p","hint","Lernwörter fürs Diktat, Vokabeln oder Fragen für die nächste Prüfung.")); L.appendChild(e); scr.appendChild(L); }
  liste("🦉 Aus der App",app);
  const n=el("button","bigbtn blue","📸 Neues Vokabelblatt<small>Foto machen, zusammen mit einem Erwachsenen</small>"); n.onclick=()=>{ KK_NACH=Date.now(); ELP="schule"; AKK.add("e-kk"); renderParents(); showScreen("parents"); kkNach(); }; scr.appendChild(n); showScreen("karten"); }
function kkSheet(P,d){ const ov=el("div","overlay"), c=el("div","card kksheet"), s=kkStand(P,d), M=P.kkm||(P.kkm={m:"karte",r:"fd"}); const zu=()=>{ stopSpeech(); ov.remove(); };
  const draw=()=>{ c.innerHTML=`<h2>${esc(d.t)}</h2><p>${s.n} Karten · ${s.sure} sitzen · ${s.neu} neu</p>`; const seg=(L,k)=>{ const g=el("div","segbtns"); L.forEach(([v,n])=>{ const b=el("button",M[k]===v?"on":"",n); b.setAttribute("aria-pressed",M[k]===v); b.onclick=()=>{ M[k]=v; save(); draw(); }; g.appendChild(b); }); c.appendChild(g); };
    if(d.a!=="w") seg(KK_MOD,"m"); if(M.m!=="text"&&d.l!=="q"&&d.a!=="w"){ const L=LANGN[d.l]||"Fremdsprache"; c.appendChild(el("div","kkab")); seg([["fd",`${L} ➜ Deutsch`],["df",`Deutsch ➜ ${L}`]],"r"); }
    const g=el("button","bigbtn gold","▶ Los geht es"); g.onclick=()=>{ zu(); kkStart(P,d); }; c.appendChild(g); if(d.ich){ const e=el("button","softbtn breit","✏️ Liste ändern"); e.onclick=()=>{ zu(); liEdit(P,d,renderKarten); }; c.appendChild(e); } const x=el("button","bigbtn ghost","Zurück"); x.style.color="var(--muted)"; x.onclick=zu; c.appendChild(x);
    const T=el("div","kklist"); d.c.forEach(k=>{ const b=kkBox(P,d.l,k[0]), r=el("button","kkzeile",`<span class="kkb">${kkBild(k[0])}</span><span><b>${esc(k[0])}</b><br>${esc(k[1])}</span><span class="kkfach" aria-label="Fach ${b?b[0]:0} von 3">${[1,2,3].map(i=>`<i class="${b&&b[0]>=i?"on":""}"></i>`).join("")}</span>`); r.onclick=()=>speak(kSag(k[0]),LC[d.l],true); T.appendChild(r); }); c.appendChild(T); };
  draw(); ov.onclick=e=>{ if(e.target===ov) zu(); }; ov.appendChild(c); document.body.appendChild(ov); }

/* ---------- Üben ---------- */
const KK_N=10;
function kkStart(P,d){ const R=makeRng(Date.now()>>>0), D=d?[d]:kkDecks(P), t=todayStr(), M=P.kkm||(P.kkm={m:"karte",r:"fd"}); const seen=new Set(), all=[]; D.forEach(k=>k.c.forEach(c=>{ const key=lwKey(k.l,c[0]); if(seen.has(key)) return; seen.add(key); all.push({f:c[0],d:c[1],s:c[2]||"",w:c[3],a:k.a,l:k.l,k,x:kkBox(P,k.l,c[0])}); }));
  const due=R.shuf(all.filter(c=>c.x&&c.x[1]<=t)), neu=all.filter(c=>!c.x), rest=R.shuf(all.filter(c=>c.x&&c.x[1]>t)); let q=due.slice(0,KK_N); q=q.concat(neu.slice(0,Math.max(0,KK_N-q.length))); if(!q.length) q=rest.slice(0,KK_N); if(!q.length){ toast("Hier sind noch keine Karten."); return; }
  KS={P,d,R,q:R.shuf(q),all,n:q.length,ok:0,first:0,coins:0,bad:[],miss:new Map(),m:M.m,r:M.m==="text"?"df":M.r}; document.body.classList.add("ingame"); showScreen("karten"); kkNext(); }
function kkEnd(){ stopSpeech(); document.removeEventListener("keydown",kkKey); }
function kkKey(e){ if(!KS||!$("scr-karten").classList.contains("active")){ document.removeEventListener("keydown",kkKey); return; } if(e.target.tagName==="INPUT"||e.target.tagName==="BUTTON") return; if(e.key===" "||e.key==="Enter"){ const b=document.querySelector("#scr-karten .kkact .bigbtn"); if(b){ e.preventDefault(); b.click(); } } }
function kkSprich(c,satz){ if(ST.settings.sound!=="an"||ST.settings.autoread==="aus") return; speakSeq([[kSag(satz&&c.l==="q"?c.d:c.f),LC[c.l]]].concat(satz&&c.s?[[c.s,LC[c.l]]]:[])); }
/* Fragen zeigen immer zuerst die Frage */
const kkVor=c=>c.l==="q"||KS.r==="fd";
function kkNext(){ const S=KS; if(!S) return; stopSpeech(); if(!S.q.length) return kkFertig(); const c=S.q[0], scr=$("scr-karten"); scr.innerHTML=""; const top=el("div","gametop"), x=el("button","quit","✕"); x.setAttribute("aria-label","Aufhören"); x.onclick=()=>{ kkEnd(); save(); renderKarten(); }; const pr=el("div","progress kkprog",`<i style="width:${Math.round(S.ok/S.n*100)}%"></i>`); pr.setAttribute("aria-label",`${S.ok} von ${S.n} geschafft`);
  const sn=el("button","quit sound",ST.settings.sound==="an"?"🔊":"🔇"); sn.setAttribute("aria-label","Ton an oder aus"); sn.onclick=()=>{ ST.settings.sound=ST.settings.sound==="an"?"aus":"an"; if(ST.settings.sound!=="an") stopSpeech(); sn.textContent=ST.settings.sound==="an"?"🔊":"🔇"; save(); }; top.append(x,pr,sn,el("span","pill coins","🪙 "+S.P.coins)); scr.appendChild(top);
  const box=el("div","kkbox"); scr.appendChild(box); document.removeEventListener("keydown",kkKey); document.addEventListener("keydown",kkKey); (c.a==="w"?liDiktat:({karte:kkKarte,wahl:kkWahl,text:kkText})[S.m])(c,box); }
const kkSpk=c=>{ const b=el("button","kkspk","🔊"); b.setAttribute("aria-label","Wort anhören"); b.onclick=e=>{ e.stopPropagation(); speak(kSag(c.f),LC[c.l],true); }; return b; };
const kkGr=t=>t.length>22?" lang2":t.length>13?" lang1":"";
/* eine Seite der Karte: fremd = mit Lautsprecher, sonst Deutsch mit Bild */
function kkSeite(c,fremd,satz){ const s=el("div","kkside"); const b=kkBild(c.f); if(!fremd&&b) s.appendChild(el("div","kkbild",b)); s.appendChild(el("div","kkwort"+kkGr(fremd?c.f:c.d),esc(fremd?c.f:c.d))); if(satz&&c.s) s.appendChild(el("div","kksatz",esc(c.s))); s.appendChild(el("span","kkecke",c.l==="q"?(fremd?"Frage":"Antwort"):fremd?LANGN[c.l]:"Deutsch")); if(fremd) s.appendChild(kkSpk(c)); return s; }
/* Ergebnis eintragen: Das erste Mal zählt. Nur fällige oder neue Karten wandern ein Fach weiter. */
function kkMark(c,ok){ const S=KS, P=S.P, m=S.miss.get(c)||0, due=!c.x||c.x[1]<=todayStr(); if(ok){ if(!m){ S.first++; if(due){ lwMark(P,c.l,c.f,true); earn(P,1); S.coins++; } } S.ok++; S.q.shift(); petLearn(P,{sub:SUBJ[c.l]?c.l:c.l==="q"?"sa":"fr",skill:"u_"+c.l},m,true,{}); } else { if(!m){ lwMark(P,c.l,c.f,false); S.bad.push(c); } S.miss.set(c,m+1); S.q.shift(); S.q.splice(Math.min(3,S.q.length),0,c); } save(); }
function kkKarte(c,box){ const S=KS, fr=kkVor(c), k=el("div","kkarte"), i=el("div","kkinnen"), v=kkSeite(c,fr,false), h=kkSeite(c,!fr,true); h.classList.add("hinten"); if(!c.x) v.appendChild(el("span","kkneu","Neu")); i.append(v,h); k.appendChild(i); box.appendChild(k); h.inert=true; const act=el("div","kkact"); box.appendChild(act); let um=false;
  const dreh=()=>{ if(um){ k.classList.toggle("um"); return; } um=true; k.classList.add("um"); h.inert=false; v.inert=true; if(fr){ if(c.s&&ST.settings.sound==="an"&&ST.settings.autoread!=="aus") speak(c.s,LC[c.l]); } else kkSprich(c,true); act.innerHTML=""; act.className="kkact zwei"; const n=el("button","bigbtn kknein","🔁 Noch nicht"), j=el("button","bigbtn green","✓ Gewusst"); n.onclick=()=>{ kkMark(c,false); kkNext(); }; j.onclick=()=>{ SFX.ok(); kkMark(c,true); kkNext(); }; act.append(j,n); };
  k.onclick=dreh; const b=el("button","bigbtn blue","🔄 Umdrehen"); b.onclick=dreh; act.appendChild(b); act.appendChild(el("p","hint","Überlege zuerst. Dann dreh die Karte um.")); if(fr) kkSprich(c); }
function kkWeiter(box,c,ok,txt){ const a=el("div","kkact"); a.appendChild(el("p","kkfb"+(ok?" ok":""),txt)); if(c.s) a.appendChild(el("p","kksatz",esc(c.s))); const b=el("button","bigbtn blue","Weiter ▶"); b.onclick=kkNext; a.appendChild(b); box.appendChild(a); setTimeout(()=>{ try{ b.focus({preventScroll:true}); a.scrollIntoView({block:"nearest"}); }catch(e){} },30); }
function kkWahl(c,box){ const S=KS, fr=kkVor(c), val=x=>fr?x.d:x.f, s=kkSeite(c,fr,false); s.classList.add("allein"); if(!c.x) s.appendChild(el("span","kkneu","Neu")); box.appendChild(s); const P1=S.all.filter(x=>x.l===c.l&&val(x)!==val(c)&&kNorm(x.f)!==kNorm(c.f)&&kNorm(x.d)!==kNorm(c.d)), nah=P1.filter(x=>x.k===c.k), pool=S.R.shuf(nah).concat(S.R.shuf(P1.filter(x=>x.k!==c.k)),S.R.shuf(kkApp().flatMap(d=>d.c).map(a=>({f:a[0],d:a[1],l:"fr"})).filter(x=>x.l===c.l&&val(x)!==val(c)&&kNorm(x.f)!==kNorm(c.f)&&kNorm(x.d)!==kNorm(c.d))));
  const opts=S.R.shuf(uniq([val(c),...(c.w||[]),...(c.w&&c.w.length>1?[]:pool.map(val))]).slice(0,4)); if(opts.length<2){ box.innerHTML=""; return kkKarte(c,box); } const g=el("div","kkopts"); let zu=false; opts.forEach(o=>{ const b=el("button","opt small",esc(o)); b.onclick=()=>{ if(zu) return; zu=true; const ok=o===val(c); g.querySelectorAll("button").forEach((q,i)=>{ q.disabled=true; if(opts[i]===val(c)) q.classList.add("right"); }); if(!ok) b.classList.add("wrong"); ok?SFX.ok():SFX.bad(); kkMark(c,ok); if(!fr||!ok) kkSprich(c,true); kkWeiter(box,c,ok,ok?"Richtig!":c.l==="q"?`Richtig ist: <b>${esc(c.d)}</b>`:`Richtig ist: <b>${esc(c.f)}</b> = ${esc(c.d)}`); }; g.appendChild(b); }); box.appendChild(g); if(fr) kkSprich(c); }
/* Schreiben: Groß und klein zählt nicht. Fehlt nur der Begleiter oder ein Akzent, gibt es einen zweiten Versuch. */
const KK_AKZ={fr:"é è ê à â ç ù î ô œ '",lb:"é ë ä è ê '",pt:"ã á â à ç é ê í õ ó ô ú",es:"á é í ñ ó ú ü",it:"à è é ì ò ù"};
function kkPruef(ein,soll,frage){ const n=t=>kNorm(t).replace(/\s*'\s*/g,"'").replace(/[.!?]$/,"").trim(), alt=soll.split(frage?/\s*\/\s*/:/\s*[/,]\s*/).map(n), e=n(ein), o=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,""), a=t=>t.replace(/^(le|la|les|un|une|der|die|das|the|o|os|as|el|los|las|il|lo|gli|de|den|dat|déi|en|eng) |^l'/,""); if(alt.includes(e)) return "ok"; if(alt.some(s=>o(s)===o(e))) return "akzent"; if(alt.some(s=>a(s)===e&&a(s)!==s||a(s)===a(e)&&a(s)!==s)) return "artikel"; return "falsch"; }
function kkText(c,box){ const frage=c.l==="q", soll=frage?c.d:c.f, s=kkSeite(c,frage,false); if(frage) kkSprich(c); s.classList.add("allein"); if(!c.x) s.appendChild(el("span","kkneu","Neu")); box.appendChild(s); const f=el("form","kkform"), i=el("input","txtin"); Object.assign(i,{autocomplete:"off",spellcheck:false,placeholder:frage?"Schreibe die Antwort":"Schreibe es auf "+LANGN[c.l]}); i.setAttribute("autocapitalize","none"); i.setAttribute("autocorrect","off"); i.setAttribute("aria-label",i.placeholder); i.lang=frage?"de":c.l; const z=el("div","kkakz"); (KK_AKZ[c.l]||"").split(" ").filter(Boolean).forEach(a=>{ const b=el("button","",a); b.type="button"; b.onclick=()=>{ const p=i.selectionStart==null?i.value.length:i.selectionStart, q=i.selectionEnd==null?p:i.selectionEnd; i.value=i.value.slice(0,p)+a+i.value.slice(q); i.focus(); i.setSelectionRange(p+a.length,p+a.length); }; z.appendChild(b); });
  const p=el("button","bigbtn green","Prüfen"), h=el("p","kkfb"); p.type="submit"; const w=el("button","softbtn","Ich weiß es nicht"); w.type="button"; f.append(i,z,h,p,w); box.appendChild(f); let v=0; const ende=ok=>{ f.remove(); ok?SFX.ok():SFX.bad(); kkMark(c,ok); kkSprich(c,true); kkWeiter(box,c,ok,ok?`Richtig: <b>${esc(soll)}</b>`:`${frage?"Richtig ist":"So schreibt man es"}: <b>${esc(soll)}</b>`); }; w.onclick=()=>ende(false);
  f.onsubmit=e=>{ e.preventDefault(); if(!i.value.trim()) return; const r=kkPruef(i.value,soll,frage); if(r==="ok") return ende(true); if(r!=="falsch"&&!v){ v=1; SFX.bad(); h.textContent=r==="akzent"?"Fast! Schau auf die Akzente.":"Fast! Stimmt der Begleiter?"; i.focus(); return; } ende(false); }; setTimeout(()=>i.focus({preventScroll:true}),40); }
function kkFertig(){ const S=KS, P=S.P, scr=$("scr-karten"), tk=S.n>=5; if(tk) ticketPlus(P,TICKETS.ueben); kkEnd(); document.body.classList.remove("ingame"); save(); const alle=S.first===S.n; SFX.win(); confetti(alle?16:8); scr.innerHTML=""; const c=el("div","card kkende"); c.innerHTML=`<h2>${alle?"Alle gewusst! 🎉":"Geschafft! 👏"}</h2><p><b>${S.first} von ${S.n}</b> Karten sofort gewusst${S.coins?` · +${S.coins} 🪙`:""}${tk?` · +${TICKETS.ueben} 🎟️`:""}</p>`; if(S.bad.length){ c.appendChild(el("h3","","Diese kommen bald wieder")); const L=el("div","kklist"); S.bad.forEach(k=>{ const r=el("button","kkzeile",`<span class="kkb">${kkBild(k.f)}</span><span><b>${esc(k.f)}</b><br>${esc(k.d)}</span><span>🔊</span>`); r.onclick=()=>speak(kSag(k.f),LC[k.l],true); L.appendChild(r); }); c.appendChild(L); }
  const g=el("button","bigbtn gold","▶ Weiter üben"); g.onclick=()=>kkStart(P,S.d); const z=el("button","bigbtn blue","Fertig"); z.onclick=renderKarten; c.append(g,z); scr.appendChild(c); window.scrollTo(0,0); setTimeout(()=>checkBadges(P),900); }

/* ---------- Elternbereich: Karten anlegen ---------- */
let KK_NACH=0; function kkNach(){ if(PARENT_OK){ const neu=Date.now()-KK_NACH<120000; KK_NACH=0; const P=prof(); if(P&&neu) kkScan(P); } }
function kkSpeichern(P,L){ P.kk=kkOwn(P); L.forEach(d=>{ const i=P.kk.findIndex(k=>k.id===d.id); if(i>=0){ P.kk[i]=d; return; } const o=P.kk.find(k=>k.t===d.t&&k.l===d.l&&k.a===d.a); if(!o){ P.kk.push(d); return; }
    /* gleicher Name: neue Karten kommen dazu, gleiche Wörter werden ersetzt */ const m=new Map(o.c.map(c=>[kNorm(c[0]),c])); d.c.forEach(c=>m.set(kNorm(c[0]),c)); o.c=[...m.values()].slice(0,200); o.at=d.at; }); if(P.kk.length>60) P.kk=P.kk.slice(-60); save(); }
let KKID=0; const kkId=()=>"k"+Date.now().toString(36)+(KKID++).toString(36);
function kkCard(P){ const c=el("div","card"); c.innerHTML=`<h2>🃏 Karteikarten</h2><p class="hint">Fotografiere ein Vokabelblatt: links das Wort, rechts die Übersetzung, darunter gern ein Beispielsatz. Die App macht Karten für ${esc(P.name||"dein Kind")} daraus, du prüfst sie vor dem Speichern. Die Fotos bleiben auf diesem Gerät.</p>`; const b=(t,k,f)=>{ const x=el("button",k,t); x.onclick=f; c.appendChild(x); return x; };
  b("📸 Karten aus Fotos","bigbtn blue",()=>kkScan(P)); const r=el("div","kkreihe"); c.appendChild(r); const lab=el("label","softbtn","📂 Karten-Datei laden"); const f=el("input"); f.type="file"; f.accept=".json,.txt,application/json,text/plain"; f.hidden=true; lab.appendChild(f); f.onchange=()=>{ const q=f.files[0]; f.value=""; if(q) q.text().then(t=>{ const n=kkLaden(P,t); toast(n?`${n} Karten geladen.`:"Das ist keine Karten-Datei."); if(n) renderParents(); }); }; const tp=el("button","softbtn","✏️ Selbst eintippen"); tp.onclick=()=>liNeu(P,renderParents); r.append(lab,tp);
  const own=kkOwn(P); if(own.length){ const s=el("button","softbtn","📤 Alle als Datei sichern"); s.onclick=()=>kkTeilen(own); r.appendChild(s); }
  own.forEach(d=>{ const s=kkStand(P,d), z=el("div","lurow",`<span><b>${esc(d.t)}</b><br><small>${s.n} Karten · ${s.sure} sitzen</small></span>`), g=el("div","rowbtns"); const e=el("button","softbtn","✏️ Ändern"); e.onclick=()=>liEdit(P,d,renderParents); const x=el("button","softbtn danger","Löschen"); let arm=false; x.onclick=()=>{ if(!arm){ arm=true; x.textContent="Sicher?"; setTimeout(()=>{ arm=false; x.textContent="Löschen"; },4000); return; } P.kk=own.filter(k=>k!==d); (P.kkx=P.kkx||{})[d.id]=Date.now(); save(); renderParents(); }; g.append(e,x); z.appendChild(g); c.appendChild(z); }); return c; }
/* zwei Stände zusammenführen (Sicherung auf mehreren Geräten): je Kasten gilt der neuere, Gelöschtes bleibt gelöscht */
function kkMerge(A,B){ const x=Object.assign({},A.kkx||{}); Object.entries(B.kkx||{}).forEach(([k,v])=>x[k]=Math.max(x[k]||0,v)); const m=new Map(); (A.kk||[]).concat(B.kk||[]).forEach(d=>{ const o=m.get(d.id); if((!o||(d.at||0)>(o.at||0))&&!((x[d.id]||0)>=(d.at||0))) m.set(d.id,d); }); return {kk:[...m.values()],kkx:x}; }

/* ---------- Fotos lesen ---------- */
const KL={w:null,n:0,p:new Map()};
function klWorker(){ if(KL.w) return KL.w; const w=new Worker("schule/leser/leser.js",{type:"module"}); KL.w=w; w.onmessage=e=>{ const m=e.data, q=KL.p.get(m.id); if(!q) return; if(m.p!=null){ q.log(m.p); return; } KL.p.delete(m.id); m.ok?q.res(m):q.rej(new Error(m.error)); }; w.onerror=e=>{ try{ e.preventDefault(); }catch(x){} klEnd("Leser konnte nicht starten"); }; return w; }
function klEnd(t){ const w=KL.w; KL.w=null; if(w) try{ w.terminate(); }catch(e){} KL.p.forEach(q=>q.rej(new Error(t||"abgebrochen"))); KL.p.clear(); }
/* Bild vorbereiten; dreh = Vierteldrehungen im Uhrzeigersinn. Breite und Höhe sind Vielfache von 32. */
function klCanvas(bmp,dreh){ const q=dreh%2, bw=q?bmp.height:bmp.width, bh=q?bmp.width:bmp.height, k=Math.min(1984/Math.max(bw,bh),2), w=Math.max(32,Math.round(bw*k/32)*32), h=Math.max(32,Math.round(bh*k/32)*32), c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d",{willReadFrequently:true}); x.imageSmoothingQuality="high"; x.translate(w/2,h/2); x.rotate(dreh*Math.PI/2); q?x.drawImage(bmp,-h/2,-w/2,h,w):x.drawImage(bmp,-w/2,-h/2,w,h); return c; }
function klLies(cv,log){ const d=cv.getContext("2d").getImageData(0,0,cv.width,cv.height), id=++KL.n; return new Promise((res,rej)=>{ KL.p.set(id,{res,rej,log}); klWorker().postMessage({id,w:cv.width,h:cv.height,rgba:d.data.buffer},[d.data.buffer]); }); }
let KWISS=null; function kWiss(){ return KWISS||(KWISS=kWissen(NOUNS.map(n=>n.w).concat(VERBS.map(v=>Object.values(v).join(" ")),FR_VOC.map(v=>v.fr+" "+v.de),FR_VERBS.map(v=>Object.values(v).join(" ")),kkApp().flatMap(d=>d.c.map(c=>c.join(" ")))))); }
/* ein Foto -> {g:Kästen, blob}; liegt es quer oder auf dem Kopf, wird es gedreht und noch einmal gelesen */
async function klFoto(file,log){ const bmp=await createImageBitmap(file,{imageOrientation:"from-image"}); try{ const mal=async d=>{ const cv=klCanvas(bmp,d), r=await klLies(cv,log), g=r.quer?[]:blattKarten(r.lines,kWiss()); return {cv,r,g,q:r.lines.length?r.lines.reduce((a,l)=>a+l.c,0)/r.lines.length:0}; }; let b=await mal(0); if(b.r.quer){ b=await mal(1); if(b.q<.82){ const o=await mal(3); if(o.q>b.q) b=o; } } else if(b.r.lines.length>4&&b.q<.72){ const o=await mal(2); if(o.q>b.q+.08) b=o; }
  const blob=await new Promise(r=>b.cv.toBlob(r,"image/jpeg",.85)); b.cv.width=b.cv.height=0; return {g:b.g,blob}; } finally{ bmp.close&&bmp.close(); } }
function kkScan(P){ const ov=el("div","overlay schov"), c=el("div","card"); let stop=false; const zu=()=>{ stop=true; klEnd(); ov.remove(); };
  c.innerHTML=`<h2>📸 Karten aus Fotos</h2><p>So klappt es am besten: viel Licht, von oben, ein Blatt pro Foto, alles gut lesbar. Du kannst mehrere Fotos auf einmal auswählen.</p><div class="schbtns"><label class="bigbtn blue">📷 Foto machen<input type="file" accept="image/*" capture="environment" hidden></label><label class="bigbtn">🖼️ Bilder auswählen<input type="file" accept="image/*" multiple hidden></label></div><div class="ocrbar" hidden><div></div></div><p data-s role="status"></p><p class="hint">Gelesen wird auf diesem Gerät, die Fotos werden nicht verschickt und nicht gespeichert. Beim ersten Mal lädt die App einmalig rund 28 MB, am besten im WLAN. Handschrift erkennt sie nur manchmal.</p>`;
  const bar=c.querySelector(".ocrbar"), st=c.querySelector("[data-s]"), B=c.querySelector(".schbtns"); c.querySelectorAll("input").forEach(i=>i.onchange=async()=>{ const F=[...i.files]; i.value=""; if(!F.length) return; B.hidden=true; bar.hidden=false; const G=[]; let leer=0, fehler="";
    for(let k=0;k<F.length&&!stop;k++){ st.textContent=F.length>1?`Ich lese Blatt ${k+1} von ${F.length} …`:"Ich lese das Blatt …"; try{ const r=await klFoto(F[k],p=>{ bar.firstChild.style.width=Math.round((k+p)/F.length*100)+"%"; }); if(!r.g.length) leer++; r.g.forEach(g=>G.push({t:g.t,l:"fr",c:g.c.map(x=>({...x,on:!x.name,blob:r.blob}))})); }catch(e){ if(stop) return; console.warn("Leser",e); fehler=e.message; leer++; } }
    if(stop) return; B.hidden=false; bar.hidden=true; bar.firstChild.style.width="0"; if(!G.length){ st.textContent=fehler?"Das Lesen konnte nicht starten. Beim ersten Mal braucht es Internet. Versuche es bitte noch einmal.":"Ich habe keine Wortpaare gefunden. Hilft oft: mehr Licht, näher ran, gerade von oben."; return; } zu(); kkEdit(P,G,{leer}); });
  const x=el("button","bigbtn ghost","Abbrechen"); x.style.color="var(--muted)"; x.onclick=zu; c.appendChild(x); ov.appendChild(c); document.body.appendChild(ov); }
/* Ausschnitt aus dem Foto zu einer Karte, damit man das Blatt nicht holen muss */
async function kkAusschnitt(k,ziel){ try{ const b=await createImageBitmap(k.blob), [x0,y0,x1,y1]=k.box, x=Math.max(0,x0), y=Math.max(0,y0), w=Math.min(b.width,x1)-x, h=Math.min(b.height,y1)-y; if(w<8||h<8) return; const f=Math.min(1,900/w), cv=document.createElement("canvas"); cv.width=w*f; cv.height=h*f; cv.getContext("2d").drawImage(b,x,y,w,h,0,0,cv.width,cv.height); b.close&&b.close(); cv.className="kkfoto"; ziel.prepend(cv); }catch(e){} }
/* Prüfen und verbessern: L = Kästen, Karten entweder [f,d,s] oder {f,d,s,low,on,blob,box} */
function kkEdit(P,L,opt){ const ov=el("div","overlay schov"), c=el("div","card kkedit"), D=L.map(d=>({id:d.id,t:d.t,l:d.l,c:d.c.map(k=>Array.isArray(k)?{f:k[0],d:k[1],s:k[2]||"",on:true}:{...k})})), foto=D.some(d=>d.c.some(k=>k.blob)); const zu=()=>ov.remove();
  const kopf=el("div"), offen=()=>D.reduce((a,d)=>a+d.c.filter(k=>k.low&&k.on).length,0), zahl=()=>D.reduce((a,d)=>a+d.c.filter(k=>k.on).length,0); const info=el("p","kkinfo"); info.setAttribute("role","status"); const nx=el("button","softbtn","⬇️ Zur nächsten orangen Karte");
  const upd=()=>{ if(!foto) return; const n=offen(); info.innerHTML=`<b>${zahl()} Karten</b> erkannt. ${n?`Bei <b>${n}</b> bin ich unsicher, die sind orange. Bitte vergleiche sie mit dem Foto.`:"Ich bin mir überall sicher. Schau trotzdem kurz drüber."}${D.some(d=>d.c.some(k=>k.name))?" Karten, auf denen nur ein Name steht, sind abgewählt.":""}${opt&&opt.leer?` Auf ${opt.leer} ${opt.leer===1?"Foto":"Fotos"} habe ich nichts gefunden.`:""}`; nx.hidden=!n; };
  nx.onclick=()=>{ const r=c.querySelector(".kkrow.low:not(.aus)"); if(r) r.scrollIntoView({behavior:"smooth",block:"center"}); }; c.appendChild(el("h2","",foto?"✅ Stimmt alles?":L[0].id?"✏️ Karten ändern":"✏️ Eigene Karten")); if(foto) c.append(info,nx);
  const zeile=(d,k,W)=>{ const r=el("div","kkrow"+(k.low?" low":"")+(k.on?"":" aus")), an=el("input"); an.type="checkbox"; an.checked=k.on; an.setAttribute("aria-label","Karte übernehmen"); an.onchange=()=>{ k.on=an.checked; r.classList.toggle("aus",!k.on); upd(); }; const m=el("div","kkfeld"); const F=(key,ph,la)=>{ const i=el("input","txtin"); i.value=k[key]; i.placeholder=ph; i.setAttribute("aria-label",ph); i.maxLength=key==="s"?200:80; i.lang=la; i.spellcheck=false; i.setAttribute("autocapitalize","none"); i.oninput=()=>{ k[key]=i.value; }; i.onchange=()=>{ if(k.low){ k.low=false; r.classList.remove("low"); ok.remove(); upd(); } }; return i; };
    const p=el("div","kkpaar"); p.append(F("f","Wort",d.l),F("d","Deutsch","de")); m.append(p,F("s","Beispielsatz (freiwillig)",d.l)); const ok=el("button","softbtn","✓ Stimmt so"); ok.onclick=()=>{ k.low=false; r.classList.remove("low"); ok.remove(); upd(); }; if(k.low) m.appendChild(ok); if(k.blob){ if(k.low) kkAusschnitt(k,m); else { const z=el("button","kklupe","🔍"); z.setAttribute("aria-label","Im Foto zeigen"); z.onclick=()=>{ z.remove(); kkAusschnitt(k,m); }; p.appendChild(z); } } r.append(an,m); W.appendChild(r); return r; };
  D.forEach(d=>{ const b=el("div","kkgruppe"), t=el("input","txtin kktitel"); t.value=d.t; t.maxLength=60; t.placeholder="Name, z. B. Schulsachen"; t.setAttribute("aria-label","Name des Kastens"); t.oninput=()=>{ d.t=t.value; }; b.appendChild(t); const g=el("div","segbtns"); [["fr","Französisch"],["lb","Lëtzebuergesch"]].forEach(([v,n])=>{ const q=el("button",d.l===v?"on":"",n); q.onclick=()=>{ d.l=v; g.querySelectorAll("button").forEach(y=>y.classList.toggle("on",y===q)); }; g.appendChild(q); }); b.appendChild(g); const W=el("div"); d.c.forEach(k=>zeile(d,k,W)); b.appendChild(W); const plus=()=>{ const k={f:"",d:"",s:"",on:true}; d.c.push(k); return zeile(d,k,W); }; if(!d.c.length) for(let i=0;i<4;i++) plus(); const a=el("button","softbtn","＋ Karte"); a.onclick=()=>plus().querySelector(".txtin").focus(); b.appendChild(a); c.appendChild(b); });
  const sv=el("button","bigbtn green","✓ Karten speichern"); sv.onclick=()=>{ const out=[]; let halb=0; D.forEach((d,i)=>{ const k=d.c.filter(k=>k.on).map(k=>[k.f.trim(),k.d.trim(),k.s.trim()]); halb+=k.filter(x=>!x[0]!==!x[1]).length; const v=k.filter(x=>x[0]&&x[1]); if(v.length) out.push({id:d.id||kkId(),t:d.t.trim()||"Vokabeln "+niceDate(todayStr()).replace(/^.*?, /,"")+(D.length>1?" ("+(i+1)+")":""),l:d.l,at:Date.now(),c:v}); }); if(halb){ toast("Bei "+halb+(halb===1?" Karte":" Karten")+" fehlt das Wort oder die Übersetzung."); return; } if(!out.length){ toast("Es ist noch keine Karte ausgefüllt."); return; } kkSpeichern(P,out); zu(); toast(`${out.reduce((a,d)=>a+d.c.length,0)} Karten gespeichert. Sie stehen unter 🃏 Karteikarten.`,3500); renderParents(); };
  const x=el("button","bigbtn ghost","Abbrechen"); x.style.color="var(--muted)"; x.onclick=zu; c.append(sv,x); upd(); ov.appendChild(c); document.body.appendChild(ov); }
