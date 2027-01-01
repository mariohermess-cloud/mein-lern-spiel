/* Lern-Zoo, „Zusammen“, Seite „Geschichten“: Weitererzählen, Zu zweit lesen (verteilte Rollen), Hören im Dunkeln, Abend-Ablauf. Alle Texte selbst geschrieben.
   Hören im Dunkeln liest die Texte aus lesen/texte/ vor (dort ist beschrieben, wie sie aufgebaut sind) und die eigenen Geschichten aus dem Baukasten.
   Im Spielstand steht davon nur die Albumkarte.  Prüfen: node tools/zusammen-pruefen.mjs */
"use strict";
/* Weitererzählen: Landschaft | Tier | Anfang */
const ZU_ANFANG=`
wald | fox | Ein kleiner Fuchs fand im Wald einen roten Handschuh. Er war noch warm.
teich | frog | Eines Morgens war der Teich leer. Nicht ein Tropfen Wasser war mehr da.
hof | pig | Das Schwein auf dem Bauernhof bekam einen Brief. Er war in einer Schrift geschrieben, die niemand kannte.
savanne | giraffe | Die Giraffe schaute über die Savanne. Ganz weit hinten sah sie etwas, das dort nicht hingehörte.
dschungel | monkey | Der Affe drückte auf einen großen grünen Knopf. Er hatte ihn zwischen den Blättern entdeckt.
polar | penguin | Mitten im Schnee stand eine Tür. Nur eine Tür, kein Haus.
dino | sauropod | Im Dino-Tal lag ein Ei, das summte.
australien | kangaroo | Das Känguru griff in seinen Beutel. Da war etwas drin, das es nie hineingetan hatte.
insekt | ant | Die kleinste Ameise trug heute das größte Paket. Darauf stand: „Nicht schütteln!“
voliere | parrot | Der Papagei wachte auf und konnte nur noch rückwärts sprechen.
wald | owl | Die Eule hatte ein Geheimnis. Heute Nacht wollte sie es endlich jemandem verraten.
hof | horse | Das Pferd trug an diesem Morgen vier verschiedene Schuhe. Und keiner gehörte ihm.`.trim().split("\n").map(z=>{ const [land,tier,t]=z.split("|").map(s=>s.trim()); return {land,tier,t}; });
/* Satzanfänge, die weiterhelfen, und Tiere, die dazukommen dürfen. Der letzte Schritt ist immer das Ende. */
const ZU_WEITER=["Plötzlich …","Zum Glück …","Aber dann …","Niemand wusste, dass …","Da rief jemand: …","Leise, ganz leise …","Auf einmal roch es nach …","In der Kiste lag …","Sie hatten nur noch eine Chance: …","Keiner hatte gemerkt, dass …","Da fing es an zu …","Hinter der Ecke wartete …"], ZU_DAZU=["hedgehog","bear","duck","snail","elephant","crocodile","mouse","dragon","octopus","sheep","lion","spider","raccoon","whale","rooster","camel"];
/* Zu zweit lesen: # Id | Tier | Name | Klassen | Satz zum Anlocken.  E liest der Erwachsene, K das Kind. In der Vorschule spricht das Kind Laute und kurze Rufe. */
const ZU_ROLLEN=[];
`
# bauernlaerm | cow | Lärm auf dem Bauernhof | 0-1 | Du machst die Tiere.
E Es ist früh am Morgen. Der Hahn streckt sich und ruft:
K Kikeriki!
E Davon wacht die Kuh auf. Sie gähnt und sagt:
K Muh!
E Die Ente watschelt herbei und schimpft:
K Quak, quak, quak!
E Da kommt die Katze. Sie schleicht ganz leise und macht:
K Miau.
E „Wer hat Hunger?“, fragt der Bauer. Alle rufen auf einmal:
K Ich! Ich! Ich!
# schlafenacht | owl | Die Eule will nicht ins Bett | 0-1 | Du bist die kleine Eule.
E Es wird hell. Mama Eule sagt: „Jetzt wird geschlafen.“
K Nein!
E „Bist du denn gar nicht müde?“
K Nein!
E „Soll ich dir ein Lied singen?“
K Ja!
E Mama Eule singt. Die Augen der kleinen Eule werden immer kleiner. „Schläfst du schon?“
K Nein …
E „Und jetzt?“
K Chrrr …
# loewehut | lion | Der Löwe und der Hut | 1-3 | Ein Löwe im Hutladen? Das wird lustig.
E Ein Löwe kommt in einen Hutladen. Die Verkäuferin zittert ein wenig. „Guten Tag. Was darf es sein?“
K Ich will einen Hut.
E „Gern. Für welchen Kopf?“
K Für meinen Kopf!
E Sie setzt ihm einen kleinen blauen Hut auf. Er rutscht sofort herunter.
K Der ist zu klein.
E Sie holt den größten Hut im ganzen Laden. Der Löwe verschwindet darunter.
K Hallo? Wer hat das Licht ausgemacht?
E „Vielleicht lieber eine Mütze?“
K Nein. Ich nehme beide.
E „Beide? Warum denn?“
K Einen für mich und einen für die Maus.
# hundkatze | cat | Hund und Katze telefonieren | 1-3 | Ring, ring! Wer ist da?
E Ring, ring! Der Hund nimmt den Hörer ab. „Wuff, hier ist der Hund.“
K Hier ist die Katze.
E „Oh. Was willst du?“
K Du hast gestern meinen Ball genommen.
E „Das war dein Ball? Ich dachte, das ist meiner.“
K Nein. Auf meinem ist ein Fisch.
E Der Hund schaut nach. Es wird lange still. „Ähm. Da ist wirklich ein Fisch.“
K Siehst du!
E „Ich bringe ihn dir. Oder wollen wir zusammen damit spielen?“
K Nur, wenn ich anfangen darf.
E „Abgemacht. Bis gleich!“
K Bis gleich. Und bring Kekse mit!
# schnecke | snail | Die Schnecke macht Urlaub | 2-4 | Wie weit kommt man an einem Tag?
E Die Ameise sieht, dass die Schnecke einen Koffer trägt. „Wohin so eilig?“
K Ich fahre in den Urlaub.
E „Oh, wie schön! Ans Meer?“
K Nein, zum Apfelbaum.
E „Aber der steht doch gleich dort drüben!“
K Für dich vielleicht. Für mich ist das eine Weltreise.
E „Und was machst du, wenn du angekommen bist?“
K Dann ist der Urlaub vorbei, und ich muss zurück.
E Die Ameise denkt nach. „Soll ich dich tragen? Dann bist du in einer Minute da.“
K Auf keinen Fall! Der Weg ist doch das Schönste.
E „Dann gute Reise. Was nimmst du alles mit?“
K Mein Haus. Mehr brauche ich nicht.
# drachenarzt | dragon | Beim Drachenarzt | 2-4 | Der Patient hustet Feuer.
E „Der Nächste, bitte! Na, was fehlt uns denn?“
K Ich habe Husten, Frau Doktor.
E „Dann husten Sie bitte einmal. Aber nicht in meine Richtung.“
K Hust! Oh. Entschuldigung. War das Ihre Gardine?
E „Die war sowieso alt. Seit wann haben Sie das?“
K Seit ich die Chilisuppe gegessen habe.
E „Wie viele Teller?“
K Teller? Ich hatte einen Topf.
E „Aha. Ich verschreibe Ihnen drei Kugeln Eis. Jeden Tag.“
K Schmeckt die Medizin bitter?
E „Nein, nach Himbeere.“
K Dann bleibe ich gern noch eine Woche krank.
# detektiv | raccoon | Der Fall der leeren Keksdose | 3-5 | Jeder hat eine Ausrede.
E „Setzen Sie sich. Ich stelle hier die Fragen. Wo waren Sie gestern um vier?“
K Gestern um vier? Da habe ich geschlafen.
E „Am Nachmittag? Ein Waschbär schläft am Tag. Das könnte stimmen. Und was ist das auf Ihrem Fell?“
K Das sind … Schneeflocken.
E „Im Juli?“
K Es war ein sehr kalter Juli.
E „Die Schneeflocken riechen nach Vanille.“
K Vanilleschnee. Sehr selten. Sie haben Glück, dass Sie ihn sehen.
E „In der Küche fehlen zwölf Kekse. Haben Sie dafür eine Erklärung?“
K Zwölf? Das ist gelogen! Es waren nur elf!
E Es wird ganz still. Der Kommissar lächelt.
K Ich möchte jetzt bitte meine Mama anrufen.
# wetter | treefrog | Der Wetterfrosch hat keine Lust | 3-5 | Und jetzt: das Wetter. Oder auch nicht.
E „Guten Abend, liebe Zuschauer. Wir schalten zu unserem Wetterfrosch. Wie wird es morgen?“
K Keine Ahnung.
E „Aber Sie sind doch der Wetterfrosch.“
K Ich bin seit fünf Uhr wach. Fragen Sie die Wolken.
E „Die Zuschauer wollen wissen, ob sie einen Schirm brauchen.“
K Na gut. Ich klettere jetzt auf die Leiter. Eine Stufe. Zwei Stufen. Oh.
E „Was sehen Sie?“
K Eine Fliege.
E „Und das Wetter?“
K Einen Moment. Schmatz. Jetzt geht es mir besser. Morgen wird es sonnig!
E „Wunderbar! Sind Sie sicher?“
K Nein. Aber ich bin satt, und dann sieht alles sonnig aus.
# kasse | ant | Die Ameise an der Kasse | 3-5 | Achttausend Brötchen, bitte.
E „Guten Morgen. Was darf es sein?“
K Achttausend Brötchen, bitte.
E „Wie bitte? Für wie viele Personen?“
K Nur für die Familie.
E „So viele habe ich nicht. Ich hätte ein Brötchen mit Sesam.“
K Wie viele Sesamkörner sind darauf?
E „Ich habe sie nie gezählt. Zweihundert vielleicht.“
K Dann reicht es für den Nachtisch. Kann ich das liefern lassen?
E „Wir liefern nicht. Wie wollen Sie das tragen?“
K Machen Sie bitte die Tür auf. Meine Geschwister warten draußen.
E Der Bäcker öffnet die Tür. Die ganze Straße ist schwarz.
K Keine Sorge. Wir stellen uns ordentlich an.
# interview | trex | Interview mit einem Dinosaurier | 4-6 | Endlich spricht er selbst.
E „Herr Rex, Sie gelten als der Schrecken der Urzeit. Wie fühlt sich das an?“
K Ehrlich gesagt: ein bisschen einsam.
E „Das überrascht mich. Haben Sie keine Freunde?“
K Ich lade oft jemanden zum Essen ein. Leider verstehen das alle falsch.
E „Darf ich Sie nach Ihren Armen fragen?“
K Muss das sein? Jeder fragt nach meinen Armen.
E „Sie sind nun einmal auffallend kurz.“
K Versuchen Sie einmal, sich damit an der Nase zu kratzen. Dann reden wir weiter.
E „Was wünschen Sie sich für die Zukunft?“
K Dass es eine gibt. In letzter Zeit ist da so ein heller Punkt am Himmel.
E „Ach, das ist bestimmt nur ein Stern.“
K Er wird jeden Tag ein bisschen größer. Aber Sie haben sicher recht.
# zeitreise | tortoise | Anruf aus der Zukunft | 4-6 | Am Telefon bist du selbst, nur älter.
K Hallo? Wer ist da?
E „Du wirst es nicht glauben. Ich bin du, nur vierzig Jahre später.“
K Sehr witzig. Dann sag mir, was ich unter dem Bett versteckt habe.
E „Die kaputte Lampe. Sie wissen bis heute nicht, dass du es warst.“
K Oh. Du bist es wirklich. Bin ich berühmt geworden?
E „In unserer Straße schon. Du backst die besten Waffeln.“
K Und muss ich für die Mathearbeit morgen lernen?
E „Ich darf dir nichts verraten. Nur so viel: Nimm den gelben Ordner mit.“
K Warum? Was ist mit dem gelben Ordner?
E „Die Verbindung wird schlecht. Eins noch: Sei nett zu deinem Rücken!“
K Warte! Haben wir wenigstens einen Hund?
E „Dreh dich um.“ Dann ist die Leitung tot. Hinter der Tür bellt es.
# museum | sheep | Kunst oder keine Kunst? | 5-6 | Im Museum hängt etwas Seltsames.
E „Treten Sie näher. Dieses Werk heißt ‚Die Einsamkeit‘. Was sehen Sie?“
K Einen Stuhl.
E „Nur einen Stuhl? Schauen Sie genauer hin. Spüren Sie nicht die Leere?“
K Doch. Es sitzt ja keiner darauf.
E „Genau! Sie haben ein gutes Auge. Der Künstler fragt uns: Wer fehlt hier?“
K Und was kostet der Stuhl?
E „Achtzigtausend Euro.“
K Wir haben zu Hause sechs davon. Sind wir jetzt reich?
E Da kommt eine Frau in blauer Jacke herein und setzt sich auf den Stuhl.
K Entschuldigung, Sie sitzen auf der Einsamkeit.
E „Ich sitze auf meinem Stuhl“, sagt die Frau. „Ich passe hier auf die Bilder auf.“
K Dann hat der Künstler jetzt eine Antwort.
`.trim().split("\n").forEach(z=>{ if(z[0]==="#"){ const [id,tier,n,kl,lock]=z.slice(1).split("|").map(s=>s.trim()), [von,bis]=kl.split("-").map(Number); ZU_ROLLEN.push({id,tier,n,von,bis,lock,s:[]}); } else ZU_ROLLEN[ZU_ROLLEN.length-1].s.push([z[0],z.slice(2).trim()]); });
/* Abend: was nacheinander drankommt. In zwei Minuten sind vier Ecken geputzt. */
const ZU_PUTZ=["Oben außen und innen","Unten außen und innen","Die Kauflächen, hin und her","Alles noch einmal, ganz sanft"];

/* ---------- Das eigene Tier als Hauptfigur im Baukasten ---------- */
/* [Bild, Name, m|f|n, „ein Fuchs“] oder null, wenn es kein Bild gibt */
function zuHeld(P){ const p=P.pet, d=p&&tierDatei(p.e,false).match(/echt\/([a-z]+)\.webp$/); if(!d) return null; const n=tierName(p.e), a=tierDer(n).slice(0,3); return [d[1],p.name||n,a==="die"?"f":a==="das"?"n":"m",(a==="die"?"eine ":"ein ")+n]; }

/* ---------- Hören im Dunkeln ---------- */
let ZUL=null;   // Lesetexte, erst bei Bedarf geholt: [{id,t,u,tier,x}]
async function zuLesetexte(P){ const kl=[...new Set([Math.max(1,P.grade-1),Math.max(1,Math.min(6,P.grade))])], L=[]; for(const k of kl){ const r=await fetch(`lesen/texte/klasse${k}.js`); if(!r.ok) throw new Error("Texte"); const roh=(await r.text()).match(/String\.raw`([\s\S]*?)`/)[1]; let g=null; roh.split("\n").forEach(z=>{ z=z.trim(); if(!z) return; if(z[0]==="#"){ const T=z.slice(1).split("|").map(s=>s.trim()); g={id:T[0],kl:k,t:T[4],u:T[5]||"",tier:/^[a-z]+$/.test(T[3])&&M3_TIER(T[3])?T[3]:"",x:[]}; L.push(g); } else if(!/^[?>]/.test(z)) g.x.push(z); }); } return L.reverse().sort((a,b)=>b.kl-a.kl); }
const M3_TIER=id=>Object.values(M3).some(x=>x[0]===id);
/* Bildschirm wach halten, sonst hört die Stimme mitten im Satz auf. Nach zwanzig Minuten darf er ausgehen. */
let ZUW=null, ZUWN=0; async function zuWach(an,min){ const nr=++ZUWN; try{ if(ZUW){ const w=ZUW; ZUW=null; clearTimeout(w.uhr); await w.release(); } if(an&&navigator.wakeLock){ const w=await navigator.wakeLock.request("screen"); if(nr!==ZUWN) return w.release(); ZUW=w; ZUW.uhr=setTimeout(()=>zuWach(false),(min||20)*6e4); } }catch(e){} }

const zuStill=()=>!(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))&&!(HAV.audio&&!HAV.audio.paused&&!HAV.audio.ended);   // gerade wird nichts vorgelesen
ZU_VOLL.push("weiter","rolle","dunkel","ablauf","nacht","lieber","wut","atmen","dlesen");
Object.assign(ZU_SEITE,{
  /* Weitererzählen: reihum, jedes Mal mit einem Anstoß */
  weiter(P,M){ const r=ZU.r||Math.floor(Math.random()*1e6), R=makeRng(r), A=ZU_ANFANG[R.int(0,ZU_ANFANG.length-1)], W=R.shuf(ZU_WEITER), D=R.shuf(ZU_DAZU.filter(t=>t!==A.tier)), n=7, j=ZU.j||0, letzt=j===n-1, satz=j?letzt?"Erzählt zusammen das Ende.":W[j-1]:A.t; ZU.r=r; ZU.j=j;
    M.append(zuOben(n,j,zuHoch,()=>speak(zuSprich(satz),"de-DE",true))); const c=el("div","zusch",zuBuehne(A.land,j&&!letzt?D[j-1]:A.tier)+`<small>${j?letzt?"Beide":j%2?"Das Kind erzählt weiter":"Der Erwachsene erzählt weiter":"So fängt es an"}</small><h2>${esc(satz)}</h2>`), f=el("div","zufuss"+(j?" zwei":"")); if(j) f.append(zuKnopf("Zurück",()=>zuGeh("weiter",{r,j:j-1}),null,"softbtn")); f.append(zuKnopf(letzt?"Ende!":j?"Der Nächste":"Weitererzählen",()=>{ if(performance.now()-ZU.seit<350) return; if(!letzt) return zuGeh("weiter",{r,j:j+1}); const [k,l]=zuGeschafft(P,"erz",null,A.land); SFX.win(); confetti(14); zuGeh("ende",{k,l}); },letzt?"check":null)); M.append(c,f); zuSag(satz); },
  /* Zu zweit lesen */
  rollen(P,M){ const d=el("div","zuliste"), da=new Set(Object.values(zuVon(P).a).map(k=>k.n)); M.append(pageHead("Zu zweit lesen",null,zuHoch),el("p","zuhin2","Jeder liest eine Farbe. Verstellt ruhig eure Stimmen.")); ZU_ROLLEN.filter(x=>zuPasst(P,x)).sort((a,b)=>b.von-a.von).forEach(x=>{ const b=el("button","zuz",`<img src="${zuTier(x.tier)}" alt="" loading="lazy" decoding="async"><span><b>${esc(x.n)}</b><small>${esc(x.lock)}</small></span>${da.has("v:"+x.id)?sym("check"):""}`); b.dataset.id=x.id; b.onclick=()=>zuGeh("rolle",{id:x.id}); d.append(b); }); M.append(d); },
  rolle(P,M){ const x=ZU_ROLLEN.find(y=>y.id===ZU.id); if(!x) return zuGeh("rollen"); const t=ZU.tausch, kind=w=>(w==="K")!==!!t, c=el("div","zutext zurol",`<h1>${esc(x.n)}</h1><p class="zuwer"><b class="k">Kind</b><b class="e">Erwachsener</b></p>`); x.s.forEach(([w,s])=>{ const b=el("button",kind(w)?"k":"e",esc(s)); b.setAttribute("aria-label",`${kind(w)?"Kind":"Erwachsener"}: ${s}`); b.onclick=()=>speak(zuSprich(s),"de-DE",true,b); c.append(b); });
    const f=el("div","zufuss zwei zuunt"); f.append(zuKnopf("Tauschen",()=>zuGeh("rolle",{id:x.id,tausch:!t}),"arrows-left-right","softbtn"),zuKnopf("Gelesen",()=>{ const [k,l]=zuGeschafft(P,"v:"+x.id,null,zuLand(weekKey())[0]); SFX.win(); confetti(14); zuGeh("ende",{k,l}); },"check")); M.append(zuOben(0,0,zuHoch,()=>speakSeq(x.s.map(([,s],i)=>[zuSprich(s),"de-DE",c.querySelectorAll("button")[i]]),true)),c,f); },
  /* Hören im Dunkeln: Auswahl, dann fast schwarzer Bildschirm */
  hoer(P,M){ const hier=ZU, zu=ZU.zu, nacht=ZU.nacht, d=el("div","zuliste"); if(nacht!=null) M.classList.add("dunkel"); M.append(pageHead("Hören im Dunkeln",null,zuHoch),el("p","zuhin2","Sucht eine Geschichte aus. Dann wird der Bildschirm dunkel."),d);
    const zeile=(tier,t,u,f)=>{ const b=el("button","zuz",(tier?`<img src="${zuTier(tier)}" alt="" loading="lazy" decoding="async">`:`<i class="zubu">${sym("book-open",1)}</i>`)+`<span><b>${esc(t)}</b><small>${esc(u)}</small></span>`); b.onclick=f; d.append(b); }, los=(t,x)=>zuGeh("dunkel",{t,x,ab:0,zu:()=>zuGeh("hoer",{zu,nacht,fertig:hier.fertig}),nacht,fertig:hier.fertig});
    const h=zuHeld(P), neu=()=>{ const R=n=>Math.floor(Math.random()*n), g=zuGeschichte(zuRezept(h?-1:R(ZG_TIERE.length),R(ZG_ORTE.length),R(ZG_EREIGNIS.length),null,h)); los(g.t,g.x); }; zeile(h?h[0]:"owl",h?`${h[1]} erlebt etwas`:"Eine Überraschung","Jedes Mal eine andere Geschichte",neu);
    const G=zuVon(P).g; Object.keys(G).sort((a,b)=>G[b].z-G[a].z).slice(0,4).forEach(id=>{ const g=zuGeschVon(G[id]); if(g) zeile(g.tier,g.t,g.ki?"Mit KI geschrieben":"Eure Geschichte",()=>los(g.t,g.x)); });
    (ZUL&&ZUL.kl===P.grade?Promise.resolve(ZUL.L):zuLesetexte(P).then(L=>{ ZUL={kl:P.grade,L}; return L; })).then(L=>{ if(ZU===hier) L.forEach(g=>zeile(g.tier,g.t,g.u,()=>los(g.t,g.x))); }).catch(()=>{ if(ZU===hier) d.append(el("p","zuleer","Die Lesetexte sind gerade nicht erreichbar. Einmal mit Internet öffnen, danach gehen sie auch ohne.")); }); },
  dunkel(P,M){ const Z=ZU; let an=false, dran=false, uhr=null; const n=el("p","zunt",esc(Z.t)), f=el("div","zunf"), k=el("button","",""), e=el("button","",Z.fertig?"Weiter":"Aufhören"), aus=t=>{ an=false; clearInterval(uhr); zuWach(false); k.textContent=t; },
      /* Jede Sekunde horchen: nach dem letzten Absatz still = zu Ende, von Anfang an still = keine Stimme da */
      horch=()=>{ let ruhe=0; clearInterval(uhr); uhr=setInterval(()=>{ if(ZU!==Z||!an) return clearInterval(uhr); ruhe=zuStill()?ruhe+1:0; if(dran&&Z.ab>=Z.x.length-1&&ruhe>=8){ Z.ab=Z.x.length; aus("Noch einmal"); } else if(ruhe>=15){ aus("Weiter hören"); n.textContent="Gerade ist keine Stimme zu hören. Ist der Ton an? Sonst lest selbst etwas vor."; } },1000); },
      sag=()=>{ an=true; dran=false; n.textContent=Z.t; k.textContent="Anhalten"; zuWach(true); horch(); speakSeq(Z.x.slice(Z.ab).map((x,i)=>[x,"de-DE",()=>{ dran=true; Z.ab=Math.max(Z.ab,i+ab0); return null; }]),true); }; let ab0=Z.ab; const start=()=>{ ab0=Z.ab; sag(); }; M.classList.add("dunkel","n3");
    k.onclick=()=>{ if(an){ stopSpeech(); aus("Weiter hören"); } else { if(Z.ab>=Z.x.length) Z.ab=0; start(); } }; e.onclick=()=>{ zuWach(false); if(Z.fertig) Z.fertig(); else Z.zu(); }; f.append(k,e); M.append(el("div","zumond"),n,f); start(); },
  /* Abend-Ablauf: Zähne, Geschichte, Abendfrage, Licht aus. Mit jedem Schritt wird es dunkler. */
  ablauf(P,M){ const j=ZU.j||0, hier=ZU, geh=d=>zuGeh("ablauf",{j:j+d}), f=el("div","zufuss"+(j?" zwei":"")), q=zuAbendFrage(P), T=[["Zähne putzen","Zwei Minuten, viermal eine halbe. Der Erwachsene putzt bei Kleinen nach.","crocodile"],["Eine Geschichte","Lest selbst etwas vor, oder lasst die App erzählen.","owl"],["Abendfrage",q,"elephant"],["Licht aus","Kuschelt euch hin. Atmet dreimal langsam ein und aus.","sloth"]], [n,t,tier]=T[j]; M.classList.add("dunkel","n"+j);
    const c=el("div","zufra",`<small>${n}</small><h2>${esc(t)}</h2><p>${j===2?"Erst du, dann der Erwachsene.":""}</p><img src="${zuTier(tier)}" alt="">`); M.append(zuOben(4,j,zuHoch,()=>speak(`${n}. ${t}`,"de-DE",true)),c);
    if(j===0){ const b=zuKnopf("Putzen mit Uhr",()=>{ b.disabled=true; let s=null, teil=-1; const t0=Date.now(), h=c.querySelector("h2"), tick=()=>{ if(ZU!==hier||!$("scr-zusammen").classList.contains("active")) return clearInterval(u); const jetzt=120-Math.floor((Date.now()-t0)/1000); if(jetzt===s) return; s=jetzt; if(s<=0){ clearInterval(u); zuWach(false); h.textContent="Fertig! Jetzt ausspucken."; b.remove(); SFX.win(); return; } const k=Math.floor((120-s)/30); if(k!==teil){ teil=k; h.textContent=ZU_PUTZ[k]; speak(ZU_PUTZ[k],"de-DE"); } b.querySelector("b").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }, u=setInterval(tick,200); zuWach(true); tick(); },"timer","softbtn"); c.insertBefore(b,c.querySelector("p")); }
    if(j===1) c.insertBefore(zuKnopf("Die App erzählt",()=>zuGeh("hoer",{nacht:1,zu:()=>zuGeh("ablauf",{j:1}),fertig:()=>zuGeh("ablauf",{j:2})}),"headphones","softbtn"),c.querySelector("p"));
    if(j===2) c.insertBefore(zuKnopf("Andere Frage",()=>{ hier.plus=(hier.plus||0)+1; c.querySelector("h2").textContent=zuAbendFrage(P,hier.plus); },"repeat","softbtn"),c.querySelector("p"));
    if(j) f.append(zuKnopf("Zurück",()=>geh(-1),null,"softbtn")); f.append(zuKnopf(j===3?"Gute Nacht":"Weiter",()=>{ if(performance.now()-ZU.seit<350) return; if(j<3) return geh(1); const l=zuLohn(P); save(); zuGeh("nacht",{l}); })); M.append(f); zuSag(`${n}. ${t}`); },
  nacht(P,M){ const p=P.pet; M.classList.add("dunkel","n3"); const b=el("button","zugn",`<span class="zumond"></span><b>Gute Nacht!</b><small>${ZU.l&&p?`${esc(p.name)} hat noch ein Leckerli bekommen und schläft jetzt auch.`:p?`${esc(p.name)} schläft schon.`:"Schlaf gut."}</small>`); b.setAttribute("aria-label","Gute Nacht. Tippen schließt die Seite."); ZU.zu=()=>zuGeh("woche"); b.onclick=zuHoch; M.append(b); zuSag("Gute Nacht!"); }
});
