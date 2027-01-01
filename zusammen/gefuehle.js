/* Lern-Zoo, „Zusammen“, Seite „Reden“: Wie geht es dir?, Würdest du lieber …?, Wut-Koffer, Atmen mit dem Wal, Mut-Leiter, Danke-Glas, Frag Oma und Opa. Alle Texte selbst geschrieben.
   Was ein Kind über sein Gefühl antippt, wird nirgends gespeichert. Für Gefühle, Koffer und Atmen gibt es auch keinen Lohn: Niemand soll für ein Gefühl belohnt werden.
   Stand (Felder in P.zus, Regeln in zuMerge): k:{Ding im Koffer:[1|0,geändert]}, h:{Leiter:{Stufe:[Tag oder "",geändert]}}, d:{Zettel:{t Text,d Tag,g vorgelesen am,z geändert}}.
   Nummern und Ids nie ändern, sie stehen im Spielstand. Neues nur hinten anfügen.  Prüfen: node tools/zusammen-pruefen.mjs */
"use strict";
/* Gefühl: Tier | Wort | Satz fürs Kind | Tipp | für den Erwachsenen | wohin es danach geht */
const ZU_GEFUEHL=`
dolphin | fröhlich | Dir geht es gut, und das darf man sehen. | Erzähl jemandem, was dich so froh macht. Dann freut ihr euch zu zweit. | Fragt nach: Was genau war so schön? Dann hält die Freude länger. | danke
peacock | stolz | Du hast etwas geschafft. Das darfst du zeigen. | Erzähl, wie du es gemacht hast, von Anfang an. | Lobt das Üben und den Mut, nicht nur das Ergebnis. | oma
turtle | ruhig | In dir ist es gerade still und gemütlich. | Merk dir, wie sich das anfühlt. Dann findest du es später wieder. | Ein guter Moment für eine Frage, die sonst untergeht. | abend
sloth | müde | Dein Körper braucht eine Pause. | Leg dich kurz hin, trink etwas oder kuschel mit jemandem. | Heute lieber weniger als mehr. Auch eine Runde Lernen darf ausfallen. | hoer
monkey | aufgeregt | In dir kribbelt es, als würden hundert Affen turnen. | Hüpf zehnmal hoch. Atme danach dreimal langsam aus. | Aufregung ist oft Freude und Sorge zugleich. Fragt nach beidem. | atmen
dog | traurig | Traurig sein darf jeder. Auch Große sind manchmal traurig. | Such dir jemanden zum Kuscheln. Du musst nichts erklären. | Erst trösten, dann fragen. Ihr müsst es nicht gleich lösen. | atmen
rhino | wütend | In dir stampft ein Nashorn. Die Wut darf da sein. Wehtun darf sie niemandem. | Stampf fest auf den Boden. Hol dir dann etwas aus deinem Wut-Koffer. | Bleibt ruhig und in der Nähe. Geredet wird erst, wenn der Sturm vorbei ist. | koffer
rabbit | ängstlich | Dein Herz klopft schnell. Es will auf dich aufpassen. | Halt eine Hand fest. Atme langsam aus und sag, wovor du Angst hast. | Sagt nicht „Da ist doch nichts“. Fragt lieber: Was würde dir jetzt helfen? | atmen
wolf | allein | Auch ein Wolf heult, damit die anderen ihn hören. | Sag jemandem: „Ich möchte bei dir sein.“ Das ist mutig. | Zehn Minuten nur zu zweit helfen oft mehr als viele Worte. | lieber`.trim().split("\n").map(z=>{ const [tier,n,satz,tipp,er,zu]=z.split("|").map(s=>s.trim()); return {tier,n,satz,tipp,er,zu}; });
/* Würdest du lieber …? Klassen | Tier | Satz | Tier | Satz */
const ZU_LIEBER=`
0-6 | eagle | fliegen wie ein Adler | whale | tauchen wie ein Wal
0-6 | giraffe | groß sein wie eine Giraffe | mouse | klein sein wie eine Maus
0-6 | bear | den ganzen Winter schlafen | swan | im Herbst in den Süden fliegen
0-6 | turtle | dein Haus immer dabeihaben | otter | jeden Tag woanders wohnen
0-6 | chameleon | deine Farbe wechseln können | owl | im Dunkeln alles sehen
0-6 | pig | einmal im Schlamm baden | seal | einmal im Eiswasser baden
0-6 | kangaroo | überallhin hüpfen | sloth | überall gemütlich hängen
0-6 | monkey | im Baumhaus wohnen | seahorse | im Korallenriff wohnen
0-6 | sauropod | auf einem Langhals reiten | dragon | auf einem Drachen fliegen
0-6 | parrot | jede Stimme nachmachen können | cricket | mit den Beinen Musik machen
0-6 | chipmunk | nur Nüsse essen | rabbit | nur Möhren essen
0-6 | lion | sehr laut brüllen können | butterfly | ganz leise fliegen können
0-6 | penguin | einen Tag am Südpol sein | camel | einen Tag in der Wüste sein
0-6 | elephant | mit der Nase trinken | octopus | acht Arme haben
1-6 | dog | mit Hunden sprechen können | cat | mit Katzen sprechen können
1-6 | spider | ein Netz bauen können | beaver | einen Damm bauen können
1-6 | snail | für alles viel Zeit haben | leopard | überall als Erster sein
1-6 | wolf | immer in einer großen Gruppe sein | tiger | oft für dich allein sein
1-6 | trex | für einen Tag in die Dino-Zeit reisen | dolphin | für einen Tag in die Zukunft reisen
1-6 | bee | tausend Geschwister haben | panda | das einzige Kind sein
1-6 | horse | eine Woche ohne Auto leben | jellyfish | eine Woche ohne Strom leben
1-6 | fox | immer eine gute Idee haben | rhino | immer stark genug sein
1-6 | duck | jeden Tag Regen haben | lizard | nie wieder Regen haben
1-6 | hedgehog | nachts wach sein und tags schlafen | rooster | jeden Morgen als Erster aufstehen
2-6 | dolphin | ein berühmter Sportler sein | blackbird | eine berühmte Sängerin sein
2-6 | squid | eine neue Tierart entdecken | narwhal | einen versunkenen Schatz finden
2-6 | crocodile | nie wieder Zähne putzen müssen | polarbear | nie wieder frieren
2-6 | ant | viele kleine Aufgaben haben | orca | eine riesengroße Aufgabe haben
3-6 | raccoon | in alle Geheimnisse hineinschauen | badger | ein Geheimnis haben, das keiner errät
3-6 | gorilla | Streit schlichten können | peacock | alle zum Lachen bringen können
3-6 | tortoise | zweihundert Jahre alt werden | atlasmoth | fünf verschiedene Leben haben
3-6 | komodo | auf einer einsamen Insel leben | mouse | mitten in einer großen Stadt leben`.trim().split("\n").map(z=>{ const [kl,ta,a,tb,b]=z.split("|").map(s=>s.trim()), [von,bis]=kl.split("-").map(Number); return {von,bis,w:[[ta,a],[tb,b]]}; });
/* Wut-Koffer: Tier | Name | was man macht */
const ZU_KOFFER=`
rhino | Stampfen | Stampf zehnmal fest auf den Boden, wie ein Nashorn.
lion | Ins Kissen brüllen | Nimm ein Kissen vor den Mund und brüll hinein, so laut du kannst.
camel | Wasser trinken | Trink ein Glas Wasser, ganz langsam, Schluck für Schluck.
koala | Kuscheln | Halt dich an jemandem fest wie ein Koala am Baum. Oder an deinem Kuscheltier.
turtle | Allein sein | Zieh dich in deine Ecke zurück, wie eine Schildkröte in ihren Panzer. Komm heraus, wenn du so weit bist.
blackbird | Musik hören | Mach dein Lieblingslied an. Hör es bis zum Ende.
kangaroo | Hüpfen | Hüpf wie ein Känguru, bis du außer Atem bist.
crab | Papier knüllen | Nimm altes Papier und zerknüll es, so fest du kannst. Wirf es in den Papierkorb.
whale | Langsam atmen | Atme ein wie ein Wal, der auftaucht. Atme ganz langsam wieder aus. Fünfmal.
octopus | Wut malen | Male deine Wut. Welche Farbe hat sie? Ist sie spitz oder rund?
parrot | Erzählen | Sag jemandem: „Ich bin wütend, weil …“
snail | Bis zwanzig zählen | Zähl bis zwanzig, so langsam wie eine Schnecke.`.trim().split("\n").map(z=>{ const [tier,n,t]=z.split("|").map(s=>s.trim()); return {tier,n,t}; });
/* Mut-Leitern: # Id | Tier | Name | Klassen | Hinweis für den Erwachsenen, darunter fünf Stufen von leicht bis schwer */
const ZU_LEITER=[];
`
# baecker | chipmunk | Beim Bäcker bestellen | 0-4 | Steht immer so nah, dass dein Kind dich sehen kann.
Übt zu Hause: Einer ist der Bäcker, der andere kauft ein.
Geht zusammen hinein. Du sagst laut „Guten Tag“.
Der Erwachsene bestellt. Du bezahlst.
Du bestellst. Der Erwachsene steht neben dir.
Du bestellst und bezahlst. Der Erwachsene wartet an der Tür.
# dunkel | bat | Im Dunkeln einschlafen | 0-4 | Ein Nachtlicht darf bleiben, so lange es gebraucht wird.
Schaut euch zusammen dein Zimmer im Dunkeln an. Was ist was?
Macht ein Spiel daraus: Finde im Dunkeln dein Kuscheltier.
Das Licht im Flur bleibt an, die Tür ist weit offen.
Die Tür ist nur noch einen Spalt offen.
Du machst das Licht selbst aus.
# essen | panda | Etwas Neues probieren | 0-5 | Nicht drängen, Ausspucken ist erlaubt. Bei Allergien vorher prüfen.
Such im Laden etwas aus, das du noch nie gegessen hast.
Riech daran und beschreib, wonach es riecht.
Berühr es mit der Zunge.
Beiß ein winziges Stück ab.
Iss einen ganzen Löffel. Wie viele Sterne bekommt es?
# freund | dolphin | Ein Kind ansprechen | 0-5 | Übt den ersten Satz zu Hause, dann sitzt er.
Lächle ein Kind an, das du noch nicht kennst.
Sag „Hallo“.
Frag: „Wie heißt du?“
Frag: „Darf ich mitspielen?“
Lade ein Kind ein, mit dir zu spielen.
# hund | dog | Einem Hund begegnen | 0-5 | Nie ohne den Besitzer. Erst ihn fragen, und der Hund entscheidet mit.
Schaut euch Bilder und Filme von Hunden an.
Beobachtet einen angeleinten Hund von Weitem.
Geht mit dem Erwachsenen näher heran und bleibt ruhig stehen.
Fragt den Besitzer, ob der Hund dich beschnuppern darf.
Streichle ihn an der Seite, wenn Besitzer und Hund es wollen.
# wasser | seal | Den Kopf unter Wasser | 0-4 | Bleib die ganze Zeit in Reichweite, auch in der Badewanne.
Lass dir Wasser über die Hände und die Arme laufen.
Wasch dein Gesicht mit nassen Händen.
Puste Blasen ins Wasser.
Leg das Gesicht kurz ins Wasser.
Tauch den ganzen Kopf unter und zähl bis drei.
# sprechen | parrot | Vor anderen sprechen | 1-6 | Hört bis zum Ende zu und verbessert erst einmal nichts.
Erzähl es deinem Kuscheltier oder dem Spiegel.
Erzähl es einem Erwachsenen.
Erzähl es beim Essen der ganzen Familie.
Melde dich in der Schule und sag einen Satz.
Erzähl deiner Klasse etwas, das du gut kennst.
# anrufen | bee | Jemanden anrufen | 1-6 | Am Anfang hilft der Lautsprecher: So seid ihr zu zweit am Telefon.
Übt zu Hause: Einer klingelt, der andere geht dran.
Schreibt euren ersten Satz auf einen Zettel.
Ruf Oma, Opa oder jemanden an, den du gut kennst.
Frag am Telefon etwas, zum Beispiel: „Kommst du am Sonntag?“
Ruf irgendwo an und frag nach den Öffnungszeiten.
# fehler | elephant | Einen Fehler zugeben | 1-6 | Wer ehrlich ist, soll es danach leichter haben, nicht schwerer.
Der Erwachsene erzählt von einem eigenen Fehler.
Erzähl von einem Fehler, der schon lange her ist.
Sag: „Das habe ich falsch gemacht.“ Mehr musst du nicht sagen.
Sag jemandem: „Es tut mir leid.“
Überleg dir selbst, wie du es wiedergutmachen kannst, und mach es.
# nein | hedgehog | Nein sagen | 0-6 | Ein Nein gilt auch bei Küsschen und beim Kitzeln, auch in der Familie.
Übt zusammen ein lautes, klares „Nein“.
Spielt: Einer fragt, der andere sagt nur „Nein, danke“.
Sag „Stopp“, wenn dir ein Spiel zu wild wird.
Sag Nein zu etwas, das du nicht magst. Du musst es nicht erklären.
Sag Nein, auch wenn andere Ja sagen.
`.trim().split("\n").forEach(z=>{ if(z[0]==="#"){ const [id,tier,n,kl,er]=z.slice(1).split("|").map(s=>s.trim()), [von,bis]=kl.split("-").map(Number); ZU_LEITER.push({id,tier,n,von,bis,er,s:[]}); } else ZU_LEITER[ZU_LEITER.length-1].s.push(z.trim()); });
/* Fragen an die Großeltern oder andere, die schon lange leben */
const ZU_OMA=["Wie war dein Weg zur Schule?","Womit hast du am liebsten gespielt?","Was gab es bei euch am Sonntag zu essen?","Welchen Streich hast du einmal gespielt?","Wie sah dein Zimmer aus?","Was wolltest du werden, als du klein warst?","Welches Tier hattet ihr zu Hause?","Was gab es früher noch nicht, das heute jeder hat?","Wie habt ihr Geburtstag gefeiert?","Was war dein größtes Abenteuer?"];

/* ---------- Spielstand ---------- */
const zuKofferIn=P=>{ const K=zuVon(P).k||{}; return ZU_KOFFER.map((_,i)=>i).filter(i=>K[i]&&K[i][0]); };
const zuStufen=(P,l)=>{ const H=(zuVon(P).h||{})[l.id]||{}; return l.s.map((_,i)=>!!(H[i]&&H[i][0])); };
const ZU_ZETTEL=80, zuZettelKurz=d=>Object.fromEntries(Object.keys(d).sort((a,b)=>d[a].d!==d[b].d?(d[a].d<d[b].d?-1:1):a<b?-1:1).slice(-ZU_ZETTEL).map(k=>[k,d[k]]));
const zuZettel=P=>{ const D=zuVon(P).d||{}; return Object.keys(D).filter(k=>D[k]&&D[k].t&&/^\d{4}-/.test(D[k].d)).sort((a,b)=>D[a].d!==D[b].d?(D[a].d<D[b].d?-1:1):a<b?-1:1).map(id=>Object.assign({id},D[id])); }, zuImGlas=P=>zuZettel(P).filter(x=>!x.g);
/* Karte mit festem Schlüssel nur einmal, damit ein Satz oder Foto daran nicht verloren geht */
const zuEinmalKarte=(P,id,land,fest)=>zuGeschafft(P,id,null,land,zuVon(P).a[fest]?null:fest);
const zuSonntag=()=>new Date(todayStr()+"T12:00").getDay()===0;

/* ---------- Seiten ---------- */
const zuKachel=(tier,n,t,f,v)=>{ const b=el("button","zukach",`<img src="${zuTier(tier)}" alt="" decoding="async"><span><b>${n}</b>${t?`<small>${t}</small>`:""}</span>`); if(v) b.dataset.v=v; b.onclick=f; return b; };
/* Große Seite für einen Satz: dunkle Karte mit Tier, wie beim Gespräch */
const zuSatz=(klein,satz,unten,tier)=>el("div","zufra",`<small>${klein}</small><h2>${esc(satz)}</h2><p>${unten||""}</p><img src="${zuTier(tier)}" alt="">`);
const ZU_ZIEL={danke:"Ins Danke-Glas",oma:"Frag Oma und Opa",abend:"Zur Abendfrage",hoer:"Eine Geschichte hören",atmen:"Atmen mit dem Wal",koffer:"Zum Wut-Koffer",lieber:"Würdest du lieber …?"};
Object.assign(ZU_SEITE,{
  reden(P,M){ M.append(pageHead("Reden",null,zuHoch),zuKnopf(`Abendfrage<small>${esc(zuAbendFrage(P))}</small>`,()=>zuGeh("abend"),"chats-circle","bigbtn go zulos")); const g=el("div","zukg"), n=zuImGlas(P).length, k=zuKofferIn(P).length, h=ZU_LEITER.filter(l=>zuPasst(P,l)&&zuStufen(P,l).some(x=>x)&&!zuStufen(P,l).every(x=>x)).length;
    [["rabbit","Wie geht es dir?","",()=>zuGeh("gefuehl"),"gefuehl"],["elephant","Gespräche",`${ZU_REDEN.filter(r=>zuPasst(P,r)).length} Themen`,()=>zuGeh("wahl",{reden:true}),"gespr"],["eagle","Würdest du lieber …?","",()=>zuGeh("lieber"),"lieber"],["rhino","Wut-Koffer",k?mz(k,"Ding","Dinge")+" drin":"",()=>zuGeh("koffer"),"koffer"],["whale","Atmen mit dem Wal","",()=>zuGeh("atmen"),"atmen"],["lion","Mut-Leiter",h?mz(h,"Leiter","Leitern")+" begonnen":"",()=>zuGeh("mut"),"mut"],["bee","Danke-Glas",n?mz(n,"Zettel","Zettel")+" drin":"",()=>zuGeh("danke"),"danke"],["tortoise","Frag Oma und Opa","",()=>zuGeh("oma"),"oma"]].forEach(x=>g.append(zuKachel(...x))); M.append(g); },
  /* Wie geht es dir? Nichts davon wird gespeichert. */
  gefuehl(P,M){ M.append(pageHead("Wie geht es dir?",null,zuHoch),el("p","zuhin2","Welches Tier passt gerade zu dir?")); const g=el("div","zugef"); ZU_GEFUEHL.forEach((x,i)=>{ const b=el("button","",`<img src="${zuTier(x.tier)}" alt="" decoding="async"><b>${x.n}</b>`); b.onclick=()=>zuGeh("gef1",{i}); g.append(b); }); M.append(g,el("p","zuhin2","Die App merkt sich nicht, was du antippst.")); zuSag("Wie geht es dir? Welches Tier passt gerade zu dir?"); },
  gef1(P,M){ const x=ZU_GEFUEHL[ZU.i], schwer=["traurig","ängstlich","allein"].includes(x.n); M.append(pageHead(zgGross(x.n),null,zuHoch)); M.insertAdjacentHTML("beforeend",zuBuehne(zuLand(weekKey())[0],x.tier,"gross")); const c=el("div","zublatt",`<p class="zulock">${esc(x.satz)}</p><dl><dt>${sym("heart",1)}</dt><dd>${esc(x.tipp)}</dd>${schwer?`<dt>${sym("phone",1)}</dt><dd>Drückt es schon länger? Das Kanner-Jugendtelefon hört dir zu: <b>116 111</b>, kostenlos, meist nachmittags und abends.</dd>`:""}<dt>${sym("hand-heart",1)}</dt><dd><b>Für den Erwachsenen:</b> ${esc(x.er)}</dd></dl>`), f=el("div","zufuss"); M.classList.add("lang","zu-vor"); f.append(zuKnopf(ZU_ZIEL[x.zu],()=>zuGeh(x.zu,{zu:()=>zuGeh("gef1",{i:ZU_GEFUEHL.indexOf(x)})}),"arrow-right")); c.append(f); M.append(c); zuSag(x.satz+" "+x.tipp); },
  /* Würdest du lieber …? */
  lieber(P,M){ const L=makeRng(hashStr(P.id+"|lieber|"+todayStr())).shuf(ZU_LIEBER.filter(x=>zuPasst(P,x))), i=ZU.i||0, x=L[i%L.length], zu=ZU.zu, satz=`Würdest du lieber ${x.w[0][1]} oder ${x.w[1][1]}?`; M.append(zuOben(0,0,zuHoch,()=>speak(satz,"de-DE",true)),el("h1","zuh","Würdest du lieber …")); const g=el("div","zuwahl2"), f=el("div","zufuss"), sag=el("p","zuhin2","Tippt an, was das Kind nehmen würde."); sag.setAttribute("aria-live","polite");
    x.w.forEach(([t,s],k)=>{ const b=el("button","",`<img src="${zuTier(t)}" alt="" decoding="async"><b>${esc(s)}</b>`); b.onclick=()=>{ [...g.querySelectorAll("button")].forEach((y,j)=>{ y.classList.toggle("an",j===k); y.setAttribute("aria-pressed",j===k); }); SFX.pop(); sag.textContent="Und warum? Was würde der Erwachsene nehmen?"; if(ST.settings.autoread==="an") speak(sag.textContent,"de-DE"); if(!f.firstChild){ f.classList.add("zwei"); f.append(zuKnopf("Fertig",()=>{ const l=zuLohn(P); save(); if(l) toast(`Schön! Dafür gibt es ein Leckerli${P.pet?` für ${P.pet.name}`:""}. 🦴`,3000); zuHoch(); },null,"softbtn"),zuKnopf("Nächste Frage",()=>zuGeh("lieber",{i:i+1,zu}))); } }; g.append(b); if(!k) g.append(el("i","","oder")); }); M.append(g,sag,f); zuSag(satz); },
  /* Wut-Koffer: packen, wenn es ruhig ist. Öffnen, wenn es kracht. */
  koffer(P,M){ const Z=zuVon(P), g=el("div","zukof"), f=el("div","zufuss"), stand=el("p","zuhin2"); stand.setAttribute("aria-live","polite"); M.append(pageHead("Dein Wut-Koffer",null,zuHoch),stand,g,f);
    const zeig=()=>{ const D=zuKofferIn(P); stand.textContent=D.length?`${mz(D.length,"Ding","Dinge")} im Koffer. Was hilft dir noch?`:"Was hilft dir bei Wut? Pack es ein."; [...g.children].forEach((b,i)=>{ const a=D.includes(i); b.classList.toggle("an",a); b.setAttribute("aria-pressed",a); }); if(D.length&&!f.firstChild) f.append(zuKnopf("Ich bin gerade wütend",()=>zuGeh("wut",{i:0,zu:()=>zuGeh("koffer")}),"lightning")); if(!D.length) f.innerHTML=""; M.classList.toggle("leer",!D.length); };
    ZU_KOFFER.forEach((x,i)=>{ const b=el("button","",`<img src="${zuTier(x.tier)}" alt="" decoding="async"><b>${esc(x.n)}</b><i>${sym("check")}</i>`); b.onclick=()=>{ const K=Z.k=Z.k||{}, an=!(K[i]&&K[i][0]); K[i]=[an?1:0,Date.now()]; save(); if(an){ SFX.pop(); speak(x.n,"de-DE"); } zeig(); }; g.append(b); }); zeig(); },
  wut(P,M){ const D=zuKofferIn(P); if(!D.length) return zuGeh("koffer"); const L=makeRng(hashStr(P.id+"|wut|"+Math.floor(Date.now()/36e5))).shuf(D), x=ZU_KOFFER[L[ZU.i%L.length]], zu=ZU.zu, f=el("div","zufuss"+(D.length>1?" zwei":"")); M.append(zuOben(0,0,zuHoch,()=>speak(zuSprich(x.t),"de-DE",true)),zuSatz("Aus deinem Koffer",x.t,"Nimm dir Zeit. Die Wut geht vorbei.",x.tier)); if(D.length>1) f.append(zuKnopf("Etwas anderes",()=>zuGeh("wut",{i:ZU.i+1,zu}),null,"softbtn")); f.append(zuKnopf("Es geht wieder",()=>{ toast("Gut gemacht. Das war nicht leicht.",3000); zuGeh("reden"); },"check")); M.append(f); zuSag(x.t); },
  /* Atmen: vier Sekunden ein, sechs aus, sechs Runden sind eine Minute */
  atmen(P,M){ const hier=ZU, b=el("div","zumeer",`<img src="${zuTier("whale")}" alt="">`), t=el("p","zuatem","Atmet mit dem Wal. Eine Hand liegt auf dem Bauch."), f=el("div","zufuss"); t.setAttribute("aria-live","off"); M.append(zuOben(0,0,zuHoch,()=>speak("Taucht der Wal auf, atmet ihr ein. Taucht er ab, atmet ihr langsam aus.","de-DE",true)),b,t,f); let uhr=null;
    const halt=()=>{ clearInterval(uhr); uhr=null; zuWach(false); }, los=()=>{ const t0=Date.now(); zuWach(true); f.innerHTML=""; f.append(zuKnopf("Aufhören",()=>{ halt(); ende(false); },null,"softbtn")); let s=-1, phase=""; const schritt=()=>{ if(ZU!==hier||!$("scr-zusammen").classList.contains("active")) return halt(); const jetzt=Math.floor((Date.now()-t0)/1000); if(jetzt===s) return; s=jetzt; if(s>=60){ halt(); return ende(true); } const r=s%10, ein=r<4; b.classList.toggle("auf",ein); t.innerHTML=`<b>${ein?"Einatmen":"Ausatmen"}</b> <span>${ein?r+1:r-3}</span>`; if(phase!==(phase=ein?"Einatmen":"Ausatmen")) speak(phase,"de-DE"); }; uhr=setInterval(schritt,200); schritt(); },
      ende=ganz=>{ b.classList.remove("auf"); t.textContent=ganz?"Geschafft. Wie fühlt sich dein Bauch jetzt an?":"Taucht der Wal auf, atmet ihr ein. Taucht er ab, atmet ihr langsam aus."; f.innerHTML=""; f.classList.toggle("zwei",ganz); if(ganz) f.append(zuKnopf("Noch einmal",()=>{ f.classList.remove("zwei"); los(); },"repeat","softbtn"),zuKnopf("Fertig",zuHoch,"check")); else f.append(zuKnopf("Eine Minute atmen",los,"play")); }; ende(false); zuSag("Taucht der Wal auf, atmet ihr ein. Taucht er ab, atmet ihr langsam aus."); },
  /* Mut-Leiter */
  mut(P,M){ const d=el("div","zuliste"); M.append(pageHead("Mut-Leiter",null,zuHoch),el("p","zuhin2","Such dir etwas aus, das du dich noch nicht traust. Fünf kleine Stufen führen hin, jede darf man oft üben.")); ZU_LEITER.filter(l=>zuPasst(P,l)).map(l=>[l,zuStufen(P,l).filter(x=>x).length]).sort((a,b)=>(b[1]%5>0)-(a[1]%5>0)).forEach(([l,n])=>{ const b=el("button","zuz",`<img src="${zuTier(l.tier)}" alt="" loading="lazy" decoding="async"><span><b>${esc(l.n)}</b><small>${n===5?"Geschafft":n?`Stufe ${n} von 5 geschafft`:"Fünf Stufen"}</small></span>${n===5?sym("check"):""}`); b.dataset.id=l.id; b.onclick=()=>zuGeh("leiter",{id:l.id}); d.append(b); }); M.append(d); },
  leiter(P,M){ const l=ZU_LEITER.find(x=>x.id===ZU.id); if(!l) return zuGeh("mut"); const S=zuStufen(P,l), j=S.indexOf(false), o=el("ol","zulei"), f=el("div","zufuss"); M.append(pageHead(esc(l.n),null,zuHoch));
    const setz=(i,an)=>{ const Z=zuVon(P), H=Z.h=Z.h||{}, T=H[l.id]=H[l.id]||{}; T[i]=[an?todayStr():"",Date.now()]; save(); };
    l.s.forEach((t,i)=>{ const b=el("button",S[i]?"g":i===j?"j":"",`<i>${S[i]?sym("check"):i+1}</i><span>${esc(t)}</span>`); b.setAttribute("aria-label",`Stufe ${i+1}: ${t}${S[i]?", geschafft":""}`); b.onclick=()=>{ if(S[i]){ if(confirm("Diese Stufe wieder öffnen?")){ setz(i,false); zuGeh("leiter",{id:l.id,zu:ZU.zu}); } } else speak(t,"de-DE",true); }; const li=el("li"); li.append(b); o.append(li); });
    if(j>=0) f.append(zuKnopf(`Stufe ${j+1} geschafft`,()=>{ if(performance.now()-ZU.seit<350) return; setz(j,true); SFX.win(); const voll=zuStufen(P,l).every(x=>x); if(voll&&!zuVon(P).a["m."+l.id]){ confetti(14); const [k,lo]=zuGeschafft(P,"m:"+l.id,null,zuLand(weekKey())[0],"m."+l.id); zuGeh("ende",{k,l:lo}); } else { toast(voll?"Die ganze Leiter ist geschafft!":"Das war mutig!"); zuGeh("leiter",{id:l.id,zu:ZU.zu}); } },"check")); else f.append(zuKnopf("Andere Leiter",()=>zuGeh("mut"),"arrow-right","softbtn"));
    M.append(el("p","zuhin2",`<b>Für den Erwachsenen:</b> ${esc(l.er)}`),o,f); if(j>=0) zuSag(l.s[j]); },
  /* Danke-Glas: unter der Woche Zettel, am Sonntag vorlesen */
  danke(P,M){ const D=zuImGlas(P), alt=zuZettel(P).length-D.length, so=zuSonntag()&&D.length>0, R=makeRng(7), glas=el("div","zuglas",`<div>${D.slice(-24).map(()=>`<i style="background:${["#f6b820","#ff8a5c","#7cc4a0","#8ab6e8","#e89ac0"][R.int(0,4)]};transform:rotate(${R.int(-18,18)}deg)"></i>`).join("")}</div>`), i=el("input","txtin"), f=el("div","zufuss"), rein=()=>{ const t=i.value.trim(); if(!t){ i.focus(); return; } const Z=zuVon(P); Z.d=Z.d||{}; Z.d[zuKennung()]={t,d:todayStr(),g:"",z:Date.now()}; Z.d=zuZettelKurz(Z.d); save(); SFX.pop(); toast("Der Zettel liegt im Glas."); zuGeh("danke",{zu:ZU.zu}); };
    i.maxLength=120; i.placeholder="Danke, dass …"; i.setAttribute("aria-label","Wofür möchtest du Danke sagen?"); i.onkeydown=e=>{ if(e.key==="Enter") rein(); }; M.append(pageHead("Danke-Glas",null,zuHoch),glas,el("p","zuhin2",D.length?`<b>${mz(D.length,"Zettel","Zettel")} im Glas.</b> ${so?"Heute ist Sonntag: Lest sie euch vor.":"Am Sonntag lest ihr sie euch vor."}`:"Wofür sagst du Danke? Schreib es auf einen Zettel. Am Sonntag lest ihr alle vor."),i,f);
    const lesen=()=>zuGeh("dlesen",{L:D.map(x=>x.id),i:0}); if(so) f.append(zuKnopf("Glas öffnen und vorlesen",lesen,"book-open"),zuKnopf("Zettel hinein",rein,"plus","softbtn")); else { f.append(zuKnopf("Zettel hinein",rein,"plus")); if(D.length) f.append(zuKnopf("Schon heute öffnen",lesen,null,"softbtn")); } if(alt) f.append(zuKnopf("Alte Zettel",()=>zuGeh("dalt"),null,"softbtn")); },
  dlesen(P,M){ const L=ZU.L, i=ZU.i, x=(zuVon(P).d||{})[L[i]], letzt=i>=L.length-1, weiter=()=>{ if(!letzt) return zuGeh("dlesen",{L,i:i+1}); const D=zuVon(P).d, jetzt=Date.now(); L.forEach(id=>{ if(D[id]){ D[id].g=todayStr(); D[id].z=jetzt; } }); save(); const [k,l]=zuEinmalKarte(P,"danke","insekt","d."+weekKey()); SFX.win(); confetti(14); zuGeh("ende",{k,l}); }; if(!x) return letzt?zuGeh("danke"):zuGeh("dlesen",{L,i:i+1}); M.append(zuOben(L.length,i,()=>zuGeh("danke"),()=>speak(x.t,"de-DE",true)),zuSatz("Danke",x.t,zuTag(x.d),"bee")); const f=el("div","zufuss"); f.append(zuKnopf(letzt?"Alle gelesen":"Nächster Zettel",()=>{ if(performance.now()-ZU.seit>350) weiter(); },letzt?"check":null)); M.append(f); zuSag(x.t); },
  dalt(P,M){ const d=el("div","zuliste"); M.append(pageHead("Alte Zettel",null,zuHoch)); zuZettel(P).filter(x=>x.g).reverse().forEach(x=>{ const r=el("div","zuz zuzet",`<span><b>${esc(x.t)}</b><small>${zuTag(x.d)}</small></span>`), b=el("button","",sym("trash",1)); b.setAttribute("aria-label","Zettel löschen"); b.onclick=()=>{ if(!confirm("Diesen Zettel löschen?")) return; delete zuVon(P).d[x.id]; wegMerken(P,"zd:"+x.id); save(); zuGeh("dalt"); }; r.append(b); d.append(r); }); M.append(d.firstChild?d:el("p","zuleer","Hier liegen die Zettel, die ihr schon vorgelesen habt.")); },
  /* Frag Oma und Opa: Antworten kommen als Karte ins Album */
  oma(P,M){ const d=el("div","zuliste"), A=zuVon(P).a; M.append(pageHead("Frag Oma und Opa",null,zuHoch),el("p","zuhin2","Ruft an oder fragt beim nächsten Besuch. Auch Nachbarn und Tanten haben viel zu erzählen.")); ZU_OMA.forEach((q,i)=>{ const K=A["o."+i], b=el("button","zuz",`<span><b>${esc(q)}</b>${K&&K.s?`<small>${esc(K.s)}</small>`:""}</span>${K?sym("check"):sym("caret-right")}`); b.dataset.id=i; b.onclick=()=>K?zuGeh("karte",{k:"o."+i,zu:()=>zuGeh("oma")}):zuGeh("oma1",{i,zu:()=>zuGeh("oma")}); d.append(b); }); M.append(d); },
  oma1(P,M){ const q=ZU_OMA[ZU.i], nr=ZU.i, c=el("div","zublatt"), i=el("textarea","txtin"), f=el("div","zufuss"); i.maxLength=300; i.rows=3; i.setAttribute("aria-label","Antwort"); i.placeholder="Schreibt kurz auf, was ihr gehört habt."; M.append(pageHead("Frag Oma und Opa",null,zuHoch),zuSatz("Frag nach",q,"Hört zu und fragt weiter: Und dann?","tortoise")); f.append(zuKnopf("Antwort ins Album",()=>{ const [k,l]=zuEinmalKarte(P,"o:"+nr,"hof","o."+nr), t=i.value.trim(); if(t) Object.assign(zuVon(P).a[k],{s:t,e:1}); save(); SFX.win(); confetti(14); zuGeh("ende",{k,l}); },"check")); c.append(i,f); M.append(c); zuSag(q); }
});
