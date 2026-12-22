/* Lern-Zoo, Fragen-Paket Karten: Luxemburg und Europa auf der Landkarte.
   Sanfter Einstieg: Klasse 1 und 2 lesen den Namen auf der Karte ab, ab Klasse 3 fehlt er. Umrisse: karten/daten.js */
const LUXORT=`Luxemburg|Stad Lëtzebuerg|1|Das ist die Hauptstadt. Hier steht der Palast des Großherzogs.
Esch-sur-Alzette|Esch-Uelzecht|1|Das ist die zweitgrößte Stadt. In Belval stehen alte Hochöfen, die du besuchen kannst.
Ettelbrück|Ettelbréck|1|Hier fließt die Alzette in die Sauer.
Echternach|Iechternach|1|Hier gibt es jedes Jahr die Springprozession.
Clerf|Clierf|1|Hier steht ein großes weißes Schloss.
Vianden|Veianen|2|Hoch über dem Fluss Our steht hier eine Burg.
Remich|Réimech|2|Die Stadt liegt an der Mosel. Hier fahren Schiffe.
Diekirch|Dikrech|3|Das Zeichen der Stadt ist der Esel.
Wiltz|Wolz|3|Die Stadt liegt im Ösling, im Norden des Landes.
Differdingen|Déifferdeng|3|Die Stadt liegt im Süden. Hier wird Stahl gemacht.
Düdelingen|Diddeleng|3|Die Stadt liegt ganz im Süden, nahe an Frankreich.
Mersch|Miersch|3|Der Ort liegt ungefähr in der Mitte des Landes.
Grevenmacher|Gréiwemaacher|4|Die Stadt liegt an der Mosel. Hier wächst Wein.
Schengen|Schengen|4|Hier treffen sich Luxemburg, Deutschland und Frankreich.
Ulflingen|Ëlwen|5|Der Ort liegt ganz im Norden.
Redingen|Réiden|5|Der Ort liegt im Westen, nicht weit von Belgien.`.split("\n").map(l=>{ const p=l.split("|"); return {n:p[0],lb:p[1],g:+p[2],x:p[3]}; });
const LUXLEFT=["Differdingen","Diekirch","Wiltz","Clerf","Echternach","Vianden","Remich","Grevenmacher","Schengen","Redingen","Ulflingen"].reduce((o,n)=>(o[n]=["Echternach","Vianden","Remich","Grevenmacher","Schengen"].includes(n),o),{});
const LUXNAMES=`<text class="kl2" x="24" y="80" transform="rotate(-70 24 80)">Belgien</text><text class="kl2" x="178" y="66">Deutschland</text><text class="kl2" x="92" y="279">Frankreich</text>`;
function luxKarte(o){ return karteSvg("lux",{extra:LUXNAMES,...o,dots:(o.dots||[]).map(d=>({l:LUXLEFT[d.o],...d}))}); }
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
const FLUSS={mosel:["die Mosel","Sie bildet im Südosten die Grenze zu Deutschland."],sauer:["die Sauer","Sie kommt aus Belgien und fließt an Diekirch und Echternach vorbei."],alzette:["die Alzette","Sie fließt durch Esch, durch die Stadt Luxemburg und bis Ettelbrück."],our:["die Our","Sie bildet im Norden die Grenze zu Deutschland und fließt durch Vianden."]};
const RICHT=[["Norden","oben",(a,b)=>a[1]-b[1]],["Süden","unten",(a,b)=>b[1]-a[1]],["Osten","rechts",(a,b)=>b[0]-a[0]],["Westen","links",(a,b)=>a[0]-b[0]]];
skill({id:"s_luxkarte", sub:"sa", name:"Luxemburg auf der Karte", g:[1,6], gen(R,c){
  const g=c.g, pool=LUXORT.filter(x=>x.g<=g), P=KARTEN.lux.o, r=R();
  if(g>=4&&r<.2){ const k=R.pick(Object.keys(FLUSS)), F=FLUSS[k]; return choiceQ(R,"Welcher Fluss ist auf der Karte <b>dick blau</b> gezeichnet?",F[0],Object.keys(FLUSS).filter(x=>x!==k).map(x=>FLUSS[x][0]),{show:luxKarte({fluss:[k],dots:[{o:"Luxemburg",t:"Luxemburg"}],alt:"Karte von Luxemburg mit einem hervorgehobenen Fluss"}),steps:[F[1]],key:"luxf|"+k+R.int(0,2)}); }
  if(g>=2&&r<(g>=3?.45:.3)){ const S=R.sample(pool,3), D=R.pick(g===2?RICHT.slice(0,2):RICHT), L=S.slice().sort((a,b)=>D[2](P[a.n],P[b.n])); if(Math.abs(D[2](P[L[0].n],P[L[1].n]))<14) return null;
    return choiceQ(R,`Welcher Ort liegt am weitesten im <b>${D[0]}</b>?`,L[0].n,[L[1].n,L[2].n],{show:luxKarte({dots:S.map(x=>({o:x.n,t:x.n})),alt:"Karte von Luxemburg mit drei Orten"}),steps:[`${D[0]} ist auf der Karte ${D[1]}.`,L[0].x],cols:1}); }
  if(g>=2&&g<=4&&r<.55){ const k=R.pick([["Osten","rechts","Deutschland"],["Süden","unten","Frankreich"],["Westen","links","Belgien"]]); const w=["Deutschland","Frankreich","Belgien"].filter(x=>x!==k[2]); return choiceQ(R,`Welches Land liegt im <b>${k[0]}</b> von Luxemburg?`,k[2],w,{show:luxKarte({dots:R.sample(pool,2).map(x=>({o:x.n,t:x.n})),alt:"Karte von Luxemburg und den Nachbarländern"}),steps:[`${k[0]} ist auf der Karte ${k[1]}.`],cols:1}); }
  const Z=R.pick(pool), oth=R.shuf(pool.filter(x=>x!==Z)), hint=g<=2||g===3&&c.lv<1, more=R.sample(oth,g<=1?2:g<=2?3:4).filter(x=>Math.hypot(P[x.n][0]-P[Z.n][0],P[x.n][1]-P[Z.n][1])>(hint?16:6));
  return choiceQ(R,hint?"Suche den <b>Stern</b> auf der Karte. Wie heißt der Ort?":"Wie heißt der Ort mit dem <b>Stern</b>?",Z.n,oth.slice(0,g<=2?2:3).map(x=>x.n),{show:luxKarte({dots:[...more.map(x=>({o:x.n,t:g>=5?"":x.n})),{o:Z.n,t:hint?Z.n:"",star:true}],alt:"Karte von Luxemburg mit einem Stern"}),steps:[Z.x,`Auf Luxemburgisch heißt der Ort ${Z.lb}.`],cols:1}); }});
TIPS_MORE.s_luxkarte="Oben auf der Karte ist Norden, unten Süden, rechts Osten und links Westen.";

const NAHBOX=[105,268,190,150], WEST=[20,175,360,345];
const EU4=["442","276","250","056"];
skill({id:"s_eukarte", sub:"sa", name:"Europa und die Welt auf der Karte", g:[2,6], gen(R,c){
  const g=c.g, r=R();
  if(g===2&&R.chance(.4)){ const W=["276","250","380","724","056","756","826"], id=R.pick(W), L=LAENDER[id]; return choiceQ(R,"Welches Land ist <b>orange</b>?",L.n,R.sample(W.filter(x=>x!==id),2).map(x=>LAENDER[x].n),{show:karteSvg("europa",{box:WEST,hl:id,names:[id,...R.sample(W.filter(x=>x!==id),2)],alt:"Europakarte mit einem orangen Land"}),steps:[`Das ist ${L.n}. Die Hauptstadt heißt ${L.cap}.`],cols:1}); }
  if(g===2){ const id=R.pick(EU4), L=LAENDER[id], lab=c.lv<2; if(R.chance(.3)){ const w=R.pick(EU4.slice(1)), far=R.sample(["156","076","840","036","392","380","724"],2).map(x=>LAENDER[x].n); return choiceQ(R,"Welches Land ist ein <b>Nachbar</b> von Luxemburg?",LAENDER[w].n,far,{show:karteSvg("europa",{box:NAHBOX,hl:"442",names:EU4.slice(1),pos:{"276":[250,322],"250":[185,392],"056":[168,322]},alt:"Karte von Luxemburg und den Nachbarländern"}),steps:["Nachbarn sind Länder, die sich an der Grenze berühren."],cols:1}); }
    return choiceQ(R,"Welches Land ist <b>orange</b>?",L.n,R.sample(EU4.filter(x=>x!==id),2).map(x=>LAENDER[x].n),{show:karteSvg("europa",{box:NAHBOX,hl:id,names:lab?EU4:EU4.filter(x=>x!==id),pos:{"276":[250,322],"250":[185,392],"056":[168,322],"442":[214,360]},alt:"Karte mit einem orangen Land"}),steps:[`Das ist ${L.n}.`,L.cap&&id!=="442"?`Die Hauptstadt heißt ${L.cap}.`:"Hier wohnst du!"],cols:1}); }
  if(r<.16){ const ks=Object.keys(KONTINENT), k=R.pick(ks); return choiceQ(R,"Welcher Kontinent ist <b>orange</b>?",k,R.shuf(ks.filter(x=>x!==k)).slice(0,3),{show:karteSvg("welt",{fl:Object.fromEntries(KONTINENT[k].map(i=>[i,"kh"])),alt:"Weltkarte mit einem orangen Kontinent"}),steps:[k==="Europa"?"In Europa liegt auch Luxemburg.":`Das ist ${k}.`],cols:1,key:"kont|"+k+R.int(0,2)}); }
  const lim=g===3?["442","276","250","056","528","380","724","620","040","756","826"]:Object.keys(LAENDER).filter(i=>LAENDER[i].k==="Europa"&&LAENDER[i].s<=(g>=5?2:1)&&KARTEN.europa.l[i]);
  const id=R.pick(lim), L=LAENDER[id], box=g===3?WEST:[20,20,500,520], oth=R.shuf(lim.filter(x=>x!==id));
  if(r<.32){ const z=oth.find(x=>{ const q=KARTEN.europa.c[x][2]/KARTEN.europa.c[id][2]; return q>1.35||q<.74; }); if(!z) return null; const big=KARTEN.europa.c[z][2]>KARTEN.europa.c[id][2]?z:id; return choiceQ(R,`Welches Land ist auf der Karte <b>größer</b>: ${L.n} oder ${LAENDER[z].n}?`,LAENDER[big].n,[LAENDER[big===z?id:z].n],{show:karteSvg("europa",{box,hl:[id,z],alt:"Europakarte mit zwei orangen Ländern"}),steps:["Vergleiche die beiden orangen Flächen."],cols:1}); }
  if(g>=4&&r<.5&&id!=="442") return choiceQ(R,"Wie heißt die <b>Hauptstadt</b> des orangen Landes?",L.cap,oth.filter(x=>x!=="442").slice(0,3).map(x=>LAENDER[x].cap),{show:karteSvg("europa",{box,hl:id,names:[],alt:"Europakarte mit einem orangen Land"}),steps:[`Das orange Land ist ${L.n}.`,`Die Hauptstadt von ${L.von} heißt ${L.cap}.`]});
  if(g>=6&&r<.68){ const W=Object.keys(LAENDER).filter(i=>LAENDER[i].s===1&&LAENDER[i].k!=="Europa"), w=R.pick(W); return choiceQ(R,"Welches Land ist auf der <b>Weltkarte</b> orange?",LAENDER[w].n,R.shuf(W.filter(x=>x!==w)).slice(0,3).map(x=>LAENDER[x].n),{show:karteSvg("welt",{hl:w,alt:"Weltkarte mit einem orangen Land"}),steps:[LAENDER[w].k?`Es liegt auf dem Kontinent ${LAENDER[w].k}.`:"Es reicht von Europa bis nach Asien."]}); }
  return choiceQ(R,"Welches Land ist <b>orange</b>?",L.n,oth.slice(0,3).map(x=>LAENDER[x].n),{show:karteSvg("europa",{box,hl:id,names:g===3?["442","276","250"].filter(x=>x!==id):[],alt:"Europakarte mit einem orangen Land"}),steps:[`Das ist ${L.n}. Die Hauptstadt heißt ${L.cap}.`]}); }});
skill({id:"s_staedte", sub:"sa", name:"Städte in Europa und der Welt", g:[3,6], gen(R,c){
  const g=c.g, welt=g>=5&&R.chance(g===5?.3:.45), typ=welt?"welt":"europa", pool=staedteAuf(typ,g>=6?2:1).filter(s=>welt?LAENDER[s.l].k!=="Europa":true), S=R.pick(pool), L=LAENDER[S.l], p=stadtP(typ,S);
  const dist=s=>{ const q=stadtP(typ,s); return Math.hypot(q[0]-p[0],q[1]-p[1]); }, oth=R.shuf(pool.filter(s=>s!==S&&s.l!==S.l)).sort((a,b)=>dist(a)-dist(b)).slice(0,8), t=R();
  const box=welt?null:g<=4?[10,150,480,380]:[10,40,510,500], lab=g===3||c.lv<1; if(box&&(p[0]<box[0]+8||p[1]<box[1]+8||p[0]>box[0]+box[2]-8||p[1]>box[1]+box[3]-8)) return null;
  const svg=karteSvg(typ,{box,hl:S.l,dots:[{p,star:true}],alt:"Landkarte mit einem Stern"});
  if(t<.3) return choiceQ(R,`In welchem Land liegt <b>${S.n}</b>?`,L.n,R.shuf(oth).slice(0,3).map(s=>LAENDER[s.l].n).filter((x,i,a)=>x!==L.n&&a.indexOf(x)===i),{show:karteSvg(typ,{box,dots:[{p,star:true}],alt:"Landkarte mit einem Stern"}),steps:[`${S.n} liegt in ${L.von.replace(/^(der|den|dem) /,"$1 ")}.`,S.x]});
  return choiceQ(R,lab?`Der Stern liegt in ${L.von}. Welche <b>Stadt</b> ist das?`:"Welche <b>Stadt</b> ist beim Stern?",S.n,R.shuf(oth).slice(0,3).map(s=>s.n),{show:svg,steps:[`Das ist ${S.n}. ${S.x}`]}); }});
TIPS_MORE.s_staedte="Merke dir zu jeder Stadt ein Bild: Paris hat den Eiffelturm, Rom das Kolosseum.";
TIPS_MORE.s_eukarte="Suche zuerst Luxemburg oder den italienischen Stiefel. Von dort findest du die anderen Länder.";
});

/* ---------- Landkarte zum Entdecken: antippen und zuhören, ohne Punkte und ohne Fehler ---------- */
function kartenEntdecker(P){ const ov=el("div","overlay"), c=el("div","card kartcard"); let tab="lux"; const g=P?P.grade:3;
  const draw=()=>{ c.innerHTML=`<h2>🗺️ Landkarte entdecken</h2>`; const tb=el("div","segbtns"); [["lux","Luxemburg"],["europa","Europa"],["welt","Welt"]].forEach(([k,n])=>{ const b=el("button",k===tab?"on":"",n); b.onclick=()=>{ tab=k; draw(); }; tb.appendChild(b); }); c.appendChild(tb);
    const m=el("div","kartbox",tab==="lux"?luxKarte({dots:LUXORT.filter(x=>x.g<=Math.max(3,g)).map(x=>({o:x.n,t:""})),alt:"Karte von Luxemburg zum Antippen"}):karteSvg(tab,{dots:staedteAuf(tab,g>=5?2:1).map(x=>({p:stadtP(tab,x)})),alt:"Karte zum Antippen"})); c.appendChild(m);
    const info=el("div","kartinfo",`<b>${tab==="lux"?"Tippe auf einen Punkt!":"Tippe auf einen Punkt oder ein Land!"}</b>`); info.setAttribute("aria-live","polite"); c.appendChild(info); const svg=m.querySelector("svg");
    const tell=(t,x,s)=>{ info.innerHTML=`<b>${esc(t)}</b><br>${esc(x)}`; speak(`${s||t}. ${x}`); };
    svg.onclick=e=>{ const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()); svg.querySelectorAll(".khit").forEach(x=>x.classList.remove("khit"));
      if(tab==="lux"){ let b=null,bd=16; LUXORT.filter(x=>x.g<=Math.max(3,g)).forEach(x=>{ const [a,q]=KARTEN.lux.o[x.n], d=Math.hypot(a-pt.x,q-pt.y); if(d<bd){ bd=d; b=x; } }); if(b){ [...svg.querySelectorAll(".kp")].forEach(k=>{ if(Math.abs(k.getAttribute("cx")-KARTEN.lux.o[b.n][0])<.1&&Math.abs(k.getAttribute("cy")-KARTEN.lux.o[b.n][1])<.1) k.classList.add("khit"); }); return tell(b.n+(b.lb!==b.n?` (${b.lb})`:""),b.x,b.n); } }
      if(tab!=="lux"){ let b=null,bd=tab==="europa"?11:8; staedteAuf(tab,g>=5?2:1).forEach(x=>{ const q=stadtP(tab,x), d=Math.hypot(q[0]-pt.x,q[1]-pt.y); if(d<bd){ bd=d; b=x; } }); if(b){ const q=stadtP(tab,b); [...svg.querySelectorAll(".kp")].forEach(k=>{ if(+k.getAttribute("cx")===q[0]&&+k.getAttribute("cy")===q[1]) k.classList.add("khit"); }); return tell(`${flagge(b.l)} ${b.n}`,`Die Stadt liegt in ${LAENDER[b.l].von}. ${b.x}`,b.n); } }
      const K=KARTEN[tab]; let id=e.target.dataset&&e.target.dataset.l; if(tab!=="lux"){ let bd=tab==="europa"?14:9; for(const i in LAENDER){ const z=K.c[i]; if(z&&z[2]<9){ const d=Math.hypot(z[0]-pt.x,z[1]-pt.y); if(d<bd&&(i==="442"||!id||z[2]<5)){ bd=d; id=i; } } } }
      const L=LAENDER[id]; if(!L){ if(id) info.innerHTML="<b>Dieses Land lernst du später kennen.</b>"; return; } const p=svg.querySelector(`[data-l="${id}"]`); if(p&&tab!=="lux") p.classList.add("khit"); const F=flagge(id); tell((F?F+" ":"")+L.n,L.n==="Luxemburg"?"Hier bist du zu Hause.":L.cap?`Die Hauptstadt heißt ${L.cap}.`:L.k?`Das Land liegt auf dem Kontinent ${L.k}.`:"",L.n); };
    const x=el("button","bigbtn green","Fertig"); x.onclick=()=>{ stopSpeech(); ov.remove(); }; c.appendChild(x); };
  draw(); ov.onclick=e=>{ if(e.target===ov){ stopSpeech(); ov.remove(); } }; ov.appendChild(c); document.body.appendChild(ov); }
