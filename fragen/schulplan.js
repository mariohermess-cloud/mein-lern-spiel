/* Lern-Zoo, Fragen-Paket Schulplan: Themen aus dem Luxemburger Lehrplan (Zyklus 2 bis 4), die im Lern-Zoo noch fehlten.
   Grundlage sind nur die Lernziele. Alle Aufgaben sind selbst geschrieben oder werden berechnet, nichts stammt aus einem Schulbuch.
   Ein Teil der Technik- und Zeit-Fragen kommt aus der eigenen App Kidzootopia. */
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
const E1=R=>R.int(1,1e9);
/* Fragenbank: "von|bis|Frage|richtig|falsch|falsch|falsch|Erklärung" */
function bank(txt){ return rows(txt).map(r=>({g0:+r[0],g1:+r[1],q:r[2],a:r[3],w:r.slice(4,7).filter(Boolean),x:r[7]||""})); }
function fromBank(B){ return function(R,c){ const L=B.filter(b=>c.g>=b.g0&&c.g<=b.g1); if(!L.length) return null; const b=R.pick(L); const t=choiceQ(R,b.q,b.a,R.shuf(b.w).slice(0,c.g<=1?2:3)); if(b.x) t.steps=[b.x]; t.cols=[b.a,...b.w].some(s=>s.length>16)?1:2; return t; }; }
/* Stimmt das? Zeilen "von|bis|Satz|1 oder 0|Erklärung" */
function fromTf(txt){ const B=rows(txt).map(r=>({g0:+r[0],g1:+r[1],s:r[2],t:r[3]==="1",x:r[4]||""})); return function(R,c){ const L=B.filter(b=>c.g>=b.g0&&c.g<=b.g1); if(!L.length) return null; const b=R.pick(L); return {kind:"tf", q:"Stimmt das?", show:`<div class="midtxt">${b.s}</div>`, ans:b.t, steps:b.x?[b.x]:null}; }; }
/* Sortieren: [von,bis,Frage,[Korb A, Korb B],"a;b;c","d;e;f"] */
function fromSort(L){ return function(R,c){ const P=L.filter(x=>c.g>=x[0]&&c.g<=x[1]); if(!P.length) return null; const p=R.pick(P), n=c.g<=1?2:3; const A=R.sample(p[4].split(";"),n).map(t=>({t,b:0})), B=R.sample(p[5].split(";"),n).map(t=>({t,b:1})); return {kind:"sort", q:p[2], bins:p[3].map(l=>({l})), items:R.shuf(A.concat(B))}; }; }
/* Reihenfolge: "von|Frage|a;b;c;d" */
function fromOrder(txt){ const B=rows(txt).map(r=>({g:+r[0],q:r[1],i:r[2].split(";")})); return function(R,c){ const L=B.filter(b=>c.g>=b.g); if(!L.length) return null; const b=R.pick(L); let it=b.i; const n=c.g<=2?3:4; if(it.length>n) it=R.sample(it.map((_,k)=>k),n).sort((x,y)=>x-y).map(k=>it[k]); return {kind:"order", q:b.q, items:it, joiner:" → "}; }; }

/* ================= MATHE ================= */
/* ---------- Spiegeln: Figuren auf Kästchenpapier ---------- */
const COLS=["#f0b45a","#7aa7d9","#e89ab0","#7cc48a"];
function gridSvg(cells,w,h,col,axis,s,only){ s=s||20; let o=`<svg class="svgbox" width="${w*s+6}" height="${h*s+6}" viewBox="-3 -3 ${w*s+6} ${h*s+6}">`;
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) o+=`<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="${cells.has(x+","+y)?col:only&&only(x)?"#eef1f8":"#fff"}" stroke="#b8c2d8" stroke-width="1"/>`;
  if(axis!=null) o+=`<line x1="${axis*s}" y1="-3" x2="${axis*s}" y2="${h*s+3}" stroke="#d23b3b" stroke-width="3" stroke-dasharray="6 4"/>`;
  return o+"</svg>"; }
function halfFig(R,w,h,n){ const cells=new Set(); let x=w-1,y=R.int(0,h-1); cells.add(x+","+y); let g=0; while(cells.size<n && g++<200){ const [cx,cy]=R.pick([...cells]).split(",").map(Number); const [dx,dy]=R.pick([[1,0],[-1,0],[0,1],[0,-1]]); const nx=cx+dx, ny=cy+dy; if(nx>=0&&nx<w&&ny>=0&&ny<h) cells.add(nx+","+ny); } return cells; }
const mir=(cells,w)=>new Set([...cells].map(k=>{ const [x,y]=k.split(",").map(Number); return (w-1-x)+","+y; }));
const keyOf=s=>[...s].sort().join(" ");
function moveOne(R,cells,w,h){ for(let i=0;i<40;i++){ const s=new Set(cells), a=R.pick([...s]); s.delete(a); const b=R.int(0,w-1)+","+R.int(0,h-1); if(!cells.has(b)){ s.add(b); return s; } } return null; }
const both=(L,Rr,w)=>new Set([...L,...[...Rr].map(k=>{ const [x,y]=k.split(",").map(Number); return (x+w)+","+y; })]);
const AXES=[["ein Quadrat","4",2],["ein Rechteck (kein Quadrat)","2",2],["ein Dreieck mit drei gleich langen Seiten","3",3],["ein Herz ❤️","1",1],["der Buchstabe A","1",2],["der Buchstabe H","2",3],["der Buchstabe F","0",2],["ein regelmäßiges Sechseck","6",5],["ein Halbkreis","1",4],["ein Parallelogramm (kein Rechteck, keine Raute)","0",5],["eine Raute (kein Quadrat)","2",5],["ein regelmäßiger fünfzackiger Stern","5",4],["der Buchstabe X (gerade, alle Arme gleich lang, im rechten Winkel)","4",5],["der Buchstabe T","1",2]];
skill({id:"m_symmetrie", sub:"ma", name:"Spiegeln und Symmetrie", g:[1,6], gen(R,c){
  const g=c.g, col=R.pick(COLS), w=g<=2?3:4, h=g<=2?3:g<=4?4:5, n=g<=1?R.int(2,4):g<=2?R.int(3,5):R.int(5,8);
  if(g>=5 && R.chance(.5)){ /* Punkte im Koordinatengitter verschieben und spiegeln */
    if(R.chance(.5)){ const x=R.int(0,6),y=R.int(0,6),dx=R.int(1,4)*(R.chance(.5)?1:-1),dy=R.int(1,4)*(R.chance(.5)?1:-1), nx=x+dx, ny=y+dy; if(nx<0||ny<0) return null;
      return choiceQ(R,`Der Punkt A(${x}|${y}) wird ${Math.abs(dx)} nach ${dx>0?"rechts":"links"} und ${Math.abs(dy)} nach ${dy>0?"oben":"unten"} verschoben. Wo liegt er dann?`,`(${nx}|${ny})`,[`(${ny}|${nx})`,`(${x-dx}|${y-dy})`,`(${nx}|${y})`,`(${x}|${ny})`].filter(s=>!s.includes("-")&&s!==`(${nx}|${ny})`),{steps:["Die erste Zahl zählt nach rechts, die zweite nach oben.",`${x} ${dx>0?"+":"−"} ${Math.abs(dx)} = ${nx} und ${y} ${dy>0?"+":"−"} ${Math.abs(dy)} = ${ny}`]}); }
    const ax=R.int(3,7), d=R.int(1,3), y=R.int(0,7), x=R.chance(.5)?ax-d:ax+d, nx=2*ax-x;
    return choiceQ(R,`Die Spiegelachse geht senkrecht durch x = ${ax}. Der Punkt P(${x}|${y}) wird daran gespiegelt. Wo liegt das Spiegelbild?`,`(${nx}|${y})`,[`(${x}|${y+2*d})`,`(${nx+1}|${y})`,`(${ax}|${y})`],{steps:[`P ist ${d} von der Achse entfernt.`,`Das Spiegelbild liegt genauso weit auf der anderen Seite: ${ax} ${x<ax?"+":"−"} ${d} = ${nx}. Die Höhe ${y} bleibt.`]}); }
  if(g>=2 && R.chance(.22)){ const L=AXES.filter(a=>g>=a[2]); const a=R.pick(L); return choiceQ(R,`Wie viele Spiegelachsen hat ${a[0]}?`,a[1],R.shuf(["0","1","2","3","4","6"].filter(v=>v!==a[1])).slice(0,3),{say:`Wie viele Spiegelachsen hat ${a[0]}?`,steps:["Eine Spiegelachse ist eine Faltlinie: Klappst du dort um, liegen beide Hälften genau aufeinander."]}); }
  const L=halfFig(R,w,h,n), M=mir(L,w);
  if(R.chance(.4)){ const ok=R.chance(.5); const Rr=ok?M:moveOne(R,M,w,h); if(!Rr) return null; const f=both(L,Rr,w); return {kind:"tf", q:"Ist die Figur an der roten Linie <b>gespiegelt</b>?", show:gridSvg(f,2*w,h,col,w,g<=2?30:26), ans:ok, key:"sym|"+keyOf(f), say:"Ist die Figur an der roten Linie genau gespiegelt?", steps:[ok?"Klappst du an der roten Linie um, passen beide Hälften genau aufeinander.":"Klappst du an der roten Linie um, passt ein Kästchen nicht."]}; }
  const opts=[M], ks=new Set([keyOf(M)]); const add=s=>{ if(s && !ks.has(keyOf(s)) && opts.length<(g<=1?3:4)){ ks.add(keyOf(s)); opts.push(s); } };
  add(L); for(let i=0;i<20;i++) add(moveOne(R,M,w,h)); if(opts.length<3) return null;
  const sv=opts.map(o=>gridSvg(o,w,h,col,0,g<=2?22:18));
  return {kind:"choice", q:"Welche Hälfte gehört auf die andere Seite, damit die Figur <b>gespiegelt</b> ist?", show:gridSvg(L,2*w,h,col,w,g<=2?26:22,x=>x>=w), opts:R.shuf(sv), ans:sv[0], htmlopt:true, key:"symh|"+keyOf(L), say:"Welche Hälfte gehört auf die andere Seite, damit die Figur gespiegelt ist?", steps:["Zähle bei jedem Kästchen den Abstand zur roten Linie. Auf der anderen Seite muss er gleich sein."]}; }});
TIPS_MORE.m_symmetrie="Stell dir vor, du faltest an der roten Linie. Was sich deckt, ist gespiegelt.";

/* ---------- Würfelnetze: wird durch gedachtes Falten berechnet ---------- */
const HEX=(function(){ /* alle Sechslinge erzeugen und durch Abrollen prüfen */
  const norm=c=>{ const mx=Math.min(...c.map(p=>p[0])), my=Math.min(...c.map(p=>p[1])); return c.map(p=>[p[0]-mx,p[1]-my]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]); };
  const canon=c=>{ let best=null; for(let m=0;m<2;m++){ let d=c.map(p=>m?[-p[0],p[1]]:p); for(let r=0;r<4;r++){ d=d.map(p=>[-p[1],p[0]]); const k=JSON.stringify(norm(d)); if(best==null||k<best) best=k; } } return best; };
  let cur=new Set([JSON.stringify([[0,0]])]); for(let n=1;n<6;n++){ const nx=new Set(); cur.forEach(k=>{ const c=JSON.parse(k), has=new Set(c.map(String)); c.forEach(([x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{ const p=[x+dx,y+dy]; if(!has.has(String(p))) nx.add(canon(c.concat([p]))); })); }); cur=nx; }
  const roll=(d,m)=>{ const [b,t,n,s,e,w]=d; return m==="E"?[e,w,n,s,t,b]:m==="W"?[w,e,n,s,b,t]:m==="N"?[n,s,t,b,e,w]:[s,n,b,t,e,w]; }; /* Boden, Oben, Nord, Süd, Ost, West */
  const faces=c=>{ const has=new Set(c.map(String)), seen=new Map([[String(c[0]),0]]), q=[[c[0],[0,1,2,3,4,5]]]; while(q.length){ const [[x,y],d]=q.pop(); [["E",1,0],["W",-1,0],["N",0,-1],["S",0,1]].forEach(([m,dx,dy])=>{ const k=String([x+dx,y+dy]); if(has.has(k)&&!seen.has(k)){ const e=roll(d,m); seen.set(k,e[0]); q.push([[x+dx,y+dy],e]); } }); } return seen; };
  const good=[],bad=[]; [...cur].sort().forEach(k=>{ const c=JSON.parse(k), f=faces(c); (new Set(f.values()).size===6?good:bad).push(c); }); return {good,bad:bad.filter(c=>Math.max(...c.map(p=>p[0]),...c.map(p=>p[1]))<=4),faces}; })();
window.LZ_HEX=HEX;
function turn(R,c){ let d=c.slice(); if(R.chance(.5)) d=d.map(p=>[-p[0],p[1]]); for(let i=R.int(0,3);i>0;i--) d=d.map(p=>[-p[1],p[0]]); const mx=Math.min(...d.map(p=>p[0])), my=Math.min(...d.map(p=>p[1])); return d.map(p=>[p[0]-mx,p[1]-my]); }
function netSvg(c,col,s,lab){ const w=Math.max(...c.map(p=>p[0]))+1,h=Math.max(...c.map(p=>p[1]))+1; return `<svg class="svgbox" width="${w*s+6}" height="${h*s+6}" viewBox="-3 -3 ${w*s+6} ${h*s+6}">`+c.map((p,i)=>`<rect x="${p[0]*s}" y="${p[1]*s}" width="${s}" height="${s}" fill="${col}" stroke="#26313d" stroke-width="2"/>`+(lab?`<text x="${(p[0]+.5)*s}" y="${(p[1]+.5)*s+7}" text-anchor="middle" font-size="20" font-weight="800" fill="#26313d">${lab[i]}</text>`:"")).join("")+"</svg>"; }
const NETZ=bank(`3|6|Welcher Körper hat ein Netz aus 6 gleich großen Quadraten?|Würfel|Zylinder|Kegel|Pyramide|Ein Würfel hat 6 gleich große quadratische Flächen.
3|6|Welcher Körper hat ein Netz aus 2 Kreisen und 1 Rechteck?|Zylinder|Kegel|Würfel|Pyramide|Boden und Deckel sind Kreise, der abgewickelte Mantel ist ein Rechteck.
3|6|Welcher Körper hat ein Netz aus 1 Quadrat und 4 Dreiecken?|Pyramide|Würfel|Zylinder|Quader|Das Quadrat ist der Boden, die 4 Dreiecke treffen sich oben in der Spitze.
3|6|Welcher Körper hat ein Netz aus 6 Rechtecken, von denen immer zwei gleich sind?|Quader|Kegel|Pyramide|Zylinder|Beim Quader sind gegenüberliegende Flächen gleich.
4|6|Welcher Körper hat ein Netz aus 1 Kreis und 1 Kreisausschnitt?|Kegel|Zylinder|Quader|Pyramide|Der Kreis ist der Boden, der Kreisausschnitt wird zur Spitze gerollt.
4|6|Welcher Körper hat kein Netz, das man flach auslegen kann?|Kugel|Würfel|Zylinder|Pyramide|Eine Kugel ist überall gewölbt. Man kann ihre Haut nicht glatt auf den Tisch legen.`);
skill({id:"m_netze", sub:"ma", name:"Netze von Körpern", g:[3,6], gen(R,c){
  const col=R.pick(COLS), r=R();
  if(r<.18) return fromBank(NETZ)(R,c);
  if(c.g>=4 && r<.55){ const n=turn(R,R.pick(HEX.good)), f=[...n.map(p=>p)], map=HEX.faces(f), lab=R.shuf(["A","B","C","D","E","F"]); const i=R.int(0,5), op={0:1,1:0,2:3,3:2,4:5,5:4}[map.get(String(f[i]))]; const j=f.findIndex(p=>map.get(String(p))===op); if(j<0) return null;
    return choiceQ(R,`Aus dem Netz wird ein Würfel gefaltet. Welche Fläche liegt <b>gegenüber</b> von ${lab[i]}?`,lab[j],R.shuf(lab.filter((x,k)=>k!==i&&k!==j)).slice(0,3),{show:netSvg(f,col,34,lab), key:"netzg|"+JSON.stringify(f)+lab.join("")+i, steps:["Liegen drei Felder in einer Reihe, dann liegen das erste und das dritte beim Würfel gegenüber.",`Gegenüber von ${lab[i]} liegt <b>${lab[j]}</b>.`]}); }
  const good=R.chance(.5)||c.g<4; const g1=turn(R,R.pick(HEX.good));
  if(R.chance(.35)){ const ok=R.chance(.5), n=ok?g1:turn(R,R.pick(HEX.bad)); return {kind:"tf", q:"Kann man daraus einen <b>Würfel</b> falten?", show:netSvg(n,col,28), ans:ok, key:"netzt|"+JSON.stringify(n), say:"Kann man daraus einen Würfel falten?", steps:[ok?"Beim Falten kommt jedes Quadrat an eine andere Seite des Würfels.":"Beim Falten liegen zwei Quadrate übereinander, eine Seite bleibt offen."]}; }
  const A=good?[g1]:[turn(R,R.pick(HEX.bad))], B=R.sample(good?HEX.bad:HEX.good,3).map(n=>turn(R,n)); const sv=A.concat(B).map(n=>netSvg(n,col,18));
  return {kind:"choice", q:good?"Aus welchem Netz kann man einen <b>Würfel</b> falten?":"Aus welchem Netz kann man <b>keinen</b> Würfel falten?", opts:R.shuf(sv), ans:sv[0], htmlopt:true, key:"netzc|"+good+JSON.stringify(A[0]), steps:["Falte in Gedanken: Jedes der 6 Quadrate muss eine eigene Seite bekommen.","Vier Quadrate in einem 2-mal-2-Block gehen nie, auch fünf in einer Reihe nicht."]}; }});
TIPS_MORE.m_netze="Halte in Gedanken ein Quadrat als Boden fest und klappe die anderen hoch.";

/* ---------- Welche Einheit passt? ---------- */
const EINH=rows(`1|die Länge eines Tisches|m|kg|l
1|das Gewicht von einem Brot|kg|m|l
1|das Wasser in einer großen Flasche|l|m|kg
1|die Höhe einer Tür|m|kg|l
1|das Wasser im Eimer|l|m|kg
1|das Gewicht eines Hundes|kg|m|l
1|der Preis von einem Eis|€|m|kg
1|der Preis von einem Buch|€|l|m
2|die Länge eines Bleistifts|cm|m|kg
2|die Breite deines Fingers|cm|m|l
2|die Dauer eines Films|h|m|kg
2|die Länge deines Klassenzimmers|m|cm|kg
2|das Gewicht einer Schultasche|kg|cm|l
2|das Wasser in der Badewanne|l|cm|h
2|die Länge eines Autos|m|cm|l
2|die Dauer einer Nacht|h|cm|kg
3|die Dicke einer Münze|mm|m|km
3|die Entfernung zwischen zwei Städten|km|mm|cm
3|das Gewicht einer Tafel Schokolade|g|t|kg
3|das Gewicht eines beladenen Lastwagens|t|g|kg
3|die Dauer eines 50-Meter-Laufs|s|h|min
3|die Dauer der großen Pause|min|s|h
3|die Länge einer Ameise|mm|m|km
3|das Gewicht eines Briefs|g|kg|t
3|das Gewicht eines Elefanten|t|g|mm
3|die Höhe eines Baumes|m|mm|km
3|die Fläche eines Klassenzimmers|m²|mm²|km²
3|die Fläche eines Landes|km²|m²|cm²
3|die Fläche einer Heftseite|cm²|m²|km²
3|die Fläche eines Stecknadelkopfs|mm²|cm²|m²
3|die Fläche eines Fußballfelds|m²|cm²|km²
4|die Fläche eines Sees|km²|cm²|mm²
4|die Fläche einer Briefmarke|cm²|m²|km²
4|ein Teelöffel Medizin|ml|l|hl
4|der Saft in einem Trinkglas|ml|hl|t
5|der Rauminhalt eines Spielwürfels|cm³|m³|km
5|der Rauminhalt eines Zimmers|m³|cm³|mm
5|der Rauminhalt eines Schwimmbeckens|m³|cm³|g`);
const EN={m:"Meter",cm:"Zentimeter",mm:"Millimeter",km:"Kilometer",kg:"Kilogramm",g:"Gramm",t:"Tonne",l:"Liter",ml:"Milliliter",hl:"Hektoliter",h:"Stunde",min:"Minute",s:"Sekunde","€":"Euro","m²":"Quadratmeter","cm²":"Quadratzentimeter","mm²":"Quadratmillimeter","km²":"Quadratkilometer","m³":"Kubikmeter","cm³":"Kubikzentimeter"};
const uN=u=>`${u} (${EN[u]})`;
const ELOG=rows(`1|Ein Tisch ist ungefähr 1 ___ lang.|m
2|Eine Tür ist ungefähr 2 ___ hoch.|m
2|Ein Bleistift ist ungefähr 15 ___ lang.|cm
2|Eine Packung Mehl wiegt 1 ___.|kg
3|Eine Tafel Schokolade wiegt 100 ___.|g
3|Ein Kleinwagen wiegt ungefähr 1 ___.|t
3|Eine Fliege ist ungefähr 8 ___ lang.|mm
3|Zu Fuß schafft man in einer Stunde ungefähr 4 ___.|km
3|Eine Schulstunde dauert ungefähr 50 ___.|min
4|In ein Trinkglas passen ungefähr 200 ___.|ml
4|Ein Klassenzimmer ist ungefähr 60 ___ groß.|m²
4|Luxemburg ist ungefähr 2 600 ___ groß.|km²`);
skill({id:"m_einheit", sub:"ma", name:"Welche Einheit passt?", g:[1,6], gen(R,c){
  const r=R();
  if(c.g>=5 && r<.45){ const f=R.int(0,3);
    if(f===0){ const l=R.pick([1,2,3,4,5,.5,1.5,2.5]); return R.chance(.5)?numQ(R,{q:"Rechne um. 1 Liter sind 1.000 Kubikzentimeter.",show:`<div class="bigtxt">${fmtNum(l)} l = ? cm³</div>`,ans:l*1000,spread:500,forms:["num","choice"],steps:null}):numQ(R,{q:"Rechne um. 1.000 Kubikzentimeter sind 1 Liter.",show:`<div class="bigtxt">${fmtNum(l*1000)} cm³ = ? l</div>`,ans:l,spread:1,dec:true,forms:["num","choice"]}); }
    const [n,d]=R.pick([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10]]), k=R.pick([["Liter","ml",1000],["Kilogramm","g",1000],["Kilometer","m",1000],["Stunde","Minuten",60],["Meter","cm",100]]); const v=k[2]*n/d; if(!Number.isInteger(v)) return null;
    const t=numQ(R,{q:`Wie viel sind <b>${n}/${d}</b> ${k[0]}? Antworte in ${k[1]}.`,ans:v,unit:k[1],spread:k[2]/10,forms:["num","choice"]}); t.steps=[`1 ${k[0]} = ${fmtNum(k[2])} ${k[1]}`,`${fmtNum(k[2])} : ${d} = ${fmtNum(k[2]/d)}`,n>1?`${n} × ${fmtNum(k[2]/d)} = <b>${fmtNum(v)}</b>`:`Also <b>${fmtNum(v)}</b>`]; return t; }
  if(r<.7){ const L=EINH.filter(x=>+x[0]<=c.g && +x[0]>=c.g-3); if(!L.length) return null; const x=R.pick(L); return choiceQ(R,`Welche Einheit passt am besten? Gemessen wird: <b>${x[1]}</b>`,uN(x[2]),[uN(x[3]),uN(x[4])],{cols:1,steps:[`${x[2]} heißt ${EN[x[2]]}.`]}); }
  const L=ELOG.filter(x=>+x[0]<=c.g); const x=R.pick(L); const fam=c.g<=1?["m","kg","l"]:c.g===2?["m","cm","kg","l","h"]:["mm","cm","m","km","g","kg","t","l","ml","min","h","s","m²","km²"]; return choiceQ(R,"Welche Einheit gehört in die Lücke?",uN(x[2]),R.shuf(fam.filter(u=>u!==x[2])).slice(0,c.g<=1?2:3).map(uN),{show:`<div class="midtxt">${x[1]}</div>`,cols:1}); }});
TIPS_MORE.m_einheit="Merke dir Vergleiche: 1 m ist ein großer Schritt, 1 kg ist eine Packung Mehl, 1 l ist eine Packung Milch.";

/* ================= SACHKUNDE: Technik ================= */
const TECH=bank(`1|2|Wofür benutzt du eine Schere?|zum Schneiden|zum Kleben|zum Messen|zum Malen|Eine Schere hat zwei scharfe Klingen.
1|2|Welcher Teil lässt ein Fahrrad rollen?|die Räder|der Sattel|die Klingel|der Lenker|Die Räder drehen sich. Der Lenker lenkt nur.
1|2|Wo hältst du eine Tasse fest?|am Henkel|am Boden|am Rand oben|am Tee|Der Henkel bleibt kühler und liegt gut in der Hand.
1|2|Womit bremst du dein Fahrrad?|mit der Bremse|mit der Klingel|mit dem Licht|mit dem Sattel|Die Bremse macht das Rad langsamer.
1|2|Was macht der Schalter an der Wand?|Er schaltet das Licht an und aus.|Er öffnet das Fenster.|Er macht die Wand warm.|Er misst die Zeit.|Mit dem Schalter schließt du den Stromkreis.
1|3|Du willst Saft in eine enge Flasche füllen. Was hilft?|ein Trichter|eine Schere|ein Besen|eine Lupe|Der Trichter leitet den Saft durch die enge Öffnung.
1|3|Was siehst du mit einer Lupe besser?|kleine Dinge|laute Dinge|weit entfernte Sterne|warme Dinge|Eine Lupe vergrößert.
1|3|Welcher Teil vom Computer zeigt dir das Bild?|der Bildschirm|die Tastatur|die Maus|das Kabel|Auf dem Bildschirm siehst du Bild und Text.
1|3|Womit schreibst du am Computer?|mit der Tastatur|mit dem Bildschirm|mit dem Lautsprecher|mit der Kamera|Auf der Tastatur hat jeder Buchstabe eine Taste.
2|4|Welcher Teil lässt eine Tür auf- und zuschwingen?|das Scharnier|das Schloss|der Türspion|die Fußmatte|Ein Scharnier ist ein drehbares Gelenk.
2|4|Was hält eine Jacke mit vielen kleinen Zähnen zusammen?|der Reißverschluss|der Knopf|die Kapuze|die Tasche|Der Schieber drückt die Zähne ineinander.
2|4|Warum hat ein Koffer Rollen?|Rollen geht leichter als Schleifen.|Der Koffer wird dadurch leichter.|Dann ist er größer.|Damit er lauter ist.|Der Koffer bleibt gleich schwer, aber die Reibung ist kleiner.
2|4|Was braucht eine Taschenlampe, damit sie leuchtet?|Strom aus der Batterie|Wasser|Benzin|Wind|Die Batterie liefert den Strom.
3|5|Was ist eine Wippe?|ein Hebel|eine Rolle|eine Schraube|ein Zahnrad|Sie dreht sich um einen Punkt in der Mitte. Das ist ein Hebel.
3|5|Wo musst du auf einen langen Hebel drücken, damit es leichter geht?|weit weg vom Drehpunkt|direkt am Drehpunkt|kurz neben dem Drehpunkt|Es ist überall gleich schwer.|Je weiter weg vom Drehpunkt, desto weniger Kraft brauchst du.
3|6|Wozu dient ein Flaschenzug?|schwere Lasten leichter heben|Wasser erwärmen|Töne lauter machen|Licht bündeln|Seil und Rollen verteilen die Kraft. Dafür musst du mehr Seil ziehen.
3|6|Welche Aufgabe hat der Schalter im Stromkreis?|Er öffnet und schließt ihn.|Er erzeugt den Strom.|Er speichert den Strom.|Er kühlt die Lampe.|Nur im geschlossenen Kreis fließt Strom.
3|6|Wie hält eine Schraube zwei Bretter zusammen?|Ihr Gewinde zieht die Bretter zusammen.|Sie klebt.|Sie schmilzt das Holz.|Sie ist magnetisch.|Das Gewinde dreht sich ins Holz und greift dort fest.
3|6|Ein Zahnrad dreht sich nach rechts und greift in ein zweites. Wie dreht sich das zweite?|nach links|auch nach rechts|gar nicht|mal so, mal so|Zwei Zahnräder, die ineinandergreifen, drehen sich entgegengesetzt.
3|6|Ein kleines Zahnrad treibt ein großes an. Wie dreht sich das große?|langsamer|schneller|gleich schnell|gar nicht|Das große hat mehr Zähne und braucht für eine Runde länger.
3|6|Deine Taschenlampe leuchtet nicht. Was prüfst du zuerst?|Batterien und Schalter|die Farbe des Gehäuses|das Wetter|den Preis|Man prüft zuerst die Teile, die für Strom sorgen.
3|6|Eine Fahrradkette quietscht. Was hilft?|etwas Öl|mehr Luft im Sattel|neue Klingel|Sand auf der Kette|Öl macht die Reibung kleiner.
4|6|Was ist ein Algorithmus?|eine genaue Schritt-für-Schritt-Anleitung|ein Rechenfehler|ein Teil vom Bildschirm|ein Musikinstrument|Auch ein Rezept ist eine Art Algorithmus.
4|6|„Wiederhole 4-mal: 3 Schritte vor, rechts drehen.“ Wie viele Schritte geht der Roboter?|12|7|4|16|Die Wiederholung gilt für alles: 4 × 3 = 12 Schritte.
4|6|„Wenn die Ampel rot ist, bleib stehen, sonst geh weiter.“ Die Ampel ist grün. Was tut der Roboter?|Er geht weiter.|Er bleibt stehen.|Er dreht um.|Er schaltet sich aus.|„Rot“ stimmt nicht, also gilt der Teil nach „sonst“.
4|6|„Wiederhole, bis eine Wand kommt: ein Schritt vor.“ Wann hört der Roboter auf?|vor der Wand|nach einem Schritt|nie|nach 10 Schritten|Die Schleife läuft, bis die Bedingung erfüllt ist.
4|6|Welche Bauteile braucht ein einfacher Stromkreis mit Licht mindestens?|Batterie, Leitungen und Lampe|Lampe und Schalter|nur eine Batterie|Lampe und Magnet|Der Strom muss von der Batterie durch die Lampe und zurück fließen können.
5|6|Was wandelt ein Windrad um?|Bewegung in Strom|Strom in Wind|Licht in Wärme|Wasser in Luft|Der Wind dreht die Flügel, ein Generator macht daraus Strom.
5|6|Was macht ein Generator?|Er macht aus Bewegung Strom.|Er macht aus Strom Bewegung.|Er speichert Wasser.|Er misst die Temperatur.|Ein Motor macht es umgekehrt: aus Strom Bewegung.
5|6|Du testest zwei Papierflieger. Was muss gleich bleiben, damit der Vergleich fair ist?|der Abwurf und der Ort|die Form der Flieger|gar nichts|nur die Farbe|Man ändert nur eine Sache auf einmal, hier die Form.`);
const TECHTF=`1|3|Ein Rad ist rund, damit es gut rollt.|1|Ein eckiges Rad würde holpern.
1|3|Ein Kühlschrank macht das Essen heiß.|0|Er kühlt das Essen.
1|3|Ein Rucksack hat Träger, damit man ihn auf dem Rücken tragen kann.|1|
2|4|Ein Föhn braucht Strom.|1|
2|4|Mit einer Säge schlägt man Nägel ein.|0|Nägel schlägt man mit dem Hammer ein, mit der Säge sägt man.
3|6|Eine Zange ist ein Hebel.|1|Lange Griffe geben vorne viel Kraft.
3|6|Eine Rampe macht das Hochschieben leichter, der Weg wird aber länger.|1|Man spart Kraft und geht dafür einen längeren Weg.
3|6|Öl im Zahnradgetriebe macht die Reibung größer.|0|Öl macht die Reibung kleiner.
4|6|Ein Computer tut genau das, was im Programm steht, auch wenn es ein Fehler ist.|1|Darum prüft man Programme Schritt für Schritt.
4|6|Eine offene Leitung reicht, damit eine Lampe leuchtet.|0|Der Stromkreis muss geschlossen sein.`;
const TECHS=fromSort([[1,3,"Braucht das Ding Strom?",["braucht Strom","braucht keinen Strom"],"Waschmaschine;Fernseher;Toaster;Staubsauger;Kühlschrank;Computer","Besen;Schere;Löffel;Buch;Hammer;Roller zum Treten"],[2,4,"Was gehört zum Fahrrad, was zum Auto?",["nur Fahrrad","nur Auto"],"Pedale;Kette;Gepäckträger;Sattel","Sicherheitsgurt;Lenkrad;Motorhaube;Scheibenwischer;Kofferraum"],[3,6,"Hebel oder Rolle und Rad?",["Hebel","Rad oder Rolle"],"Wippe;Flaschenöffner;Schere;Nussknacker;Brechstange;Zange","Schubkarrenrad;Seilrolle;Skateboard-Rolle;Inliner;Kofferrolle;Türrolle"],[4,6,"Woraus kommt die Bewegung?",["Muskelkraft","Motor"],"Tretroller;Ruderboot;Fahrrad ohne Akku;Handbohrer;Hampelmann","Auto;Rasenmäher mit Benzin;Bohrmaschine;Aufzug;Straßenbahn"]]);
skill({id:"s_technik", sub:"sa", name:"Technik: So funktioniert das", g:[1,6], gen:lzMix([[1,6,fromBank(TECH),6],[1,6,fromTf(TECHTF),2],[1,6,TECHS,2]])});
TIPS_MORE.s_technik="Frage dich: Welcher Teil bewegt sich, und was soll das Ding tun?";

/* ================= SACHKUNDE: Früher und heute ================= */
const ZEIT=bank(`1|2|Was gab es noch nicht, als die Urgroßeltern Kinder waren?|Handys|Bücher|Fahrräder|Bälle|Das Handy ist eine junge Erfindung.
1|2|Womit fuhren die Menschen, bevor es Autos gab?|mit der Kutsche|mit dem Flugzeug|mit dem Elektroroller|mit dem Bus|Pferde zogen die Kutsche.
1|2|Was machte früher abends Licht im Haus?|Kerzen und Öllampen|LED-Lampen|Taschenlampen|der Fernseher|Elektrisches Licht kam erst später.
1|3|Wie wusch man früher die Wäsche?|von Hand|mit der Waschmaschine|gar nicht|im Geschirrspüler|Heute macht das meistens die Waschmaschine.
1|3|Womit schrieben Schulkinder früher auf eine kleine Tafel?|mit dem Griffel|mit dem Tablet|mit Filzstift|mit der Maus|Die Tafel war aus Schiefer und konnte abgewischt werden.
2|4|Woher bekamen die Menschen früher ihr Wasser?|aus dem Brunnen|aus der Wasserflasche|aus dem Supermarkt|aus dem Wasserhahn|Wasserhähne im Haus gibt es noch nicht so lange.
2|4|Wie schickte man früher eine Nachricht an die Tante in der Ferne?|mit einem Brief|mit einer E-Mail|mit einem Foto vom Handy|mit einer App|Ein Brief war oft viele Tage unterwegs.
2|4|Was zeigt dir, dass ein Baumstamm alt ist?|viele Jahresringe|viele Blätter|grüne Rinde|kleine Äste|Jedes Jahr wächst ein Ring dazu.
3|5|Was zeigt eine Zeitleiste?|Ereignisse in ihrer Reihenfolge|Orte auf einer Karte|das Wetter|Preise|Älteres steht meist links, Jüngeres rechts.
3|5|Woher wissen wir, wie die Menschen früher lebten?|aus Funden, Bildern, Briefen und Gebäuden|nur aus Träumen|aus dem Wetterbericht|das weiß niemand|Solche Spuren nennt man Quellen.
3|6|Wie viele Jahre sind ein Jahrhundert?|100|10|50|1.000|„Hundert“ steckt schon im Wort.
3|6|Wie viele Jahre sind ein Jahrtausend?|1.000|100|10|10.000|„Tausend“ steckt schon im Wort.
3|6|Womit machten die Menschen in der Steinzeit ihre Werkzeuge?|aus Stein, Holz und Knochen|aus Plastik|aus Glas|aus Stahl|Darum heißt die Zeit Steinzeit.
3|6|Wo wohnten Ritter?|auf Burgen|in Hochhäusern|in Pyramiden|in Zelten auf dem Mond|Burgen baute man im Mittelalter.
4|6|Welche Zeit ist am längsten her?|die Steinzeit|das Mittelalter|die Zeit der Römer|die Zeit der ersten Eisenbahnen|Reihenfolge: Steinzeit, Römer, Mittelalter, Eisenbahn.
4|6|In welches Jahrhundert gehört das Jahr 1867?|ins 19. Jahrhundert|ins 18. Jahrhundert|ins 20. Jahrhundert|ins 17. Jahrhundert|Das 19. Jahrhundert geht von 1801 bis 1900.
4|6|Was erfand Johannes Gutenberg um 1450?|den Buchdruck mit beweglichen Buchstaben|das Telefon|die Glühbirne|das Fahrrad|Bücher wurden dadurch viel billiger.
4|6|Welche Maschine trieb die ersten Eisenbahnen an?|die Dampfmaschine|der Elektromotor|das Windrad|der Düsenantrieb|Kohle machte Wasser heiß, der Dampf bewegte die Räder.
4|6|Welche Quelle stammt direkt aus der Zeit selbst?|ein Brief von damals|ein Schulbuch von heute|ein Film von heute|ein Computerspiel|Heutige Bücher und Filme erzählen nur über die Zeit.
4|6|In welchem Jahr wurde Luxemburg zum ersten Mal in einer bekannten Urkunde genannt?|963|1450|1867|2002|Graf Siegfried erwarb damals die kleine Burg Lucilinburhuc.
5|6|Wer baute vor fast 2.000 Jahren Straßen und Villen im Gebiet von Luxemburg?|die Römer|die Wikinger|die Ägypter|die Azteken|Römische Reste gibt es zum Beispiel in Echternach und Dalheim.
5|6|Was geschah nach dem Londoner Vertrag von 1867 mit der Festung Luxemburg?|Sie wurde abgebaut.|Sie wurde vergrößert.|Sie wurde ein Hafen.|Sie wurde ein Zoo.|Luxemburg sollte neutral sein, die Festung wurde geschleift.
5|6|Welche Arbeit brachte um 1900 viele Menschen in den Süden Luxemburgs?|Arbeit in Eisenerzgruben und Stahlwerken|Arbeit auf Bananenplantagen|Arbeit im Hafen|Arbeit in Ölfeldern|Viele kamen auch aus Italien und anderen Ländern.
5|6|Seit wann bezahlt man in Luxemburg mit Euro-Münzen und -Scheinen?|seit 2002|seit 1950|seit 1867|seit 2020|Vorher bezahlte man mit dem Franken.
5|6|Was änderte die Schulpflicht für Kinder?|Sie mussten lernen, statt zu arbeiten.|Sie durften nicht mehr spielen.|Sie mussten in die Fabrik.|Sie bekamen Lohn.|In Luxemburg gibt es die Schulpflicht seit 1881.`);
const ZEITO=fromOrder(`1|Was war zuerst da? Ordne von alt nach neu.|Kutsche;Auto;Elektroauto
1|Ordne von jung nach alt.|Baby;Schulkind;Erwachsener;Großmutter
2|Was war zuerst da? Ordne von alt nach neu.|Kerze;Glühbirne;LED-Lampe
2|Womit hat man geschrieben? Ordne von alt nach neu.|Feder und Tinte;Schreibmaschine;Computer;Tablet
2|Ordne von kurz nach lang.|Tag;Woche;Monat;Jahr
3|Womit hörte man Musik? Ordne von alt nach neu.|Schallplatte;Kassette;CD;Musik aus dem Internet
3|Ordne von kurz nach lang.|Jahr;Jahrzehnt;Jahrhundert;Jahrtausend
4|Ordne die Zeiten von alt nach neu.|Steinzeit;Römerzeit;Mittelalter;Zeit der ersten Eisenbahnen;Zeit des Internets
4|Ordne die Erfindungen von alt nach neu.|Rad;Buchdruck;Dampfmaschine;Telefon;Smartphone
5|Ordne die Ereignisse für Luxemburg von alt nach neu.|erste Burg (963);Vertrag von London (1867);Schengener Abkommen (1985);Euro-Münzen (2002);kostenlose Busse und Züge (2020)`);
const ZEITS=fromSort([[1,4,"Früher oder heute? Was benutzte man vor 150 Jahren, was gibt es erst heute?",["schon vor 150 Jahren","erst heute"],"Kutsche;Kerze;Schiefertafel;Brief;Waschbrett;Brunnen","Handy;Tablet;Mikrowelle;Fernseher;Navi;Computerspiel"],[4,6,"Mittelalter oder Industriezeit?",["Mittelalter","Industriezeit (19. Jahrhundert)"],"Ritter;Burg;Minnesänger;Schwertschmied;Zugbrücke","Dampflok;Fabrik;Hochofen;Telegraf;Dampfschiff"]]);
skill({id:"s_frueher", sub:"sa", name:"Früher und heute", g:[1,6], gen:lzMix([[1,6,fromBank(ZEIT),6],[1,6,ZEITO,2],[1,6,ZEITS,2]])});
TIPS_MORE.s_frueher="Stell dir eine Zeitleiste vor: links ganz früher, rechts heute.";

/* ================= SACHKUNDE: Feste und Bräuche ================= */
const FEST=bank(`1|3|Wer bringt in Luxemburg am 6. Dezember Geschenke?|der Kleeschen (Nikolaus)|der Osterhase|die Zahnfee|der Schneemann|In der Nacht zum 6. Dezember stellen Kinder Teller oder Schuhe auf.
1|3|Was suchen Kinder an Ostern?|Ostereier|Muscheln|Pilze|Kastanien|
1|3|Was macht man an Fastnacht (Fuesent)?|sich verkleiden|Eier suchen|den Baum schmücken|Schlitten fahren|
1|3|Welches Fest feiert man mit einem geschmückten Tannenbaum?|Weihnachten|Ostern|Fastnacht|den ersten Schultag|
1|4|Mit was ziehen Kinder am Liichtmëssdag (2. Februar) von Haus zu Haus?|mit Lichtern und einem Lied|mit Ostereiern|mit Schneebällen|mit Blumentöpfen|Sie singen und bekommen etwas Süßes.
2|5|Was wird beim Buergbrennen angezündet?|ein großes Holzfeuer|eine Kerze auf der Torte|ein Feuerwerk im Zimmer|eine Laterne|Damit verabschiedet man im Februar oder März den Winter.
2|5|Was kauft man auf der Éimaischen am Ostermontag?|kleine Vögel aus Ton, die pfeifen|Tannenbäume|Kürbisse|Schlittschuhe|Sie heißen Péckvillercher.
2|6|Wie heißt das große Volksfest mit Karussells im Spätsommer in der Stadt Luxemburg?|Schueberfouer|Buergbrennen|Liichtmëssdag|Oktavmarkt|
3|6|Was tun die Menschen in Echternach bei der Springprozession?|Sie springen im Takt durch die Stadt.|Sie schwimmen in der Sauer.|Sie rennen um die Wette.|Sie fahren Rad.|Sie findet am Dienstag nach Pfingsten statt.
2|6|Welches Fest feiern Muslime am Ende des Fastenmonats Ramadan?|das Zuckerfest|Chanukka|Ostern|Diwali|Man isst zusammen und beschenkt sich.
2|6|Welches Fest feiern Christen, weil Jesus geboren wurde?|Weihnachten|Ostern|das Zuckerfest|Chanukka|
3|6|Bei welchem jüdischen Fest wird acht Tage lang jeden Abend eine Kerze mehr angezündet?|Chanukka|Ostern|Diwali|Zuckerfest|
3|6|Welches Lichterfest feiern Hindus?|Diwali|Chanukka|Ostern|Pfingsten|
4|6|Wie heißt das Gotteshaus der Muslime?|Moschee|Kirche|Synagoge|Tempel|
4|6|Wie heißt das Gotteshaus der Juden?|Synagoge|Moschee|Kirche|Pagode|
4|6|Wie heißt das Gotteshaus der Christen?|Kirche|Moschee|Synagoge|Tempel|
5|6|Wie heißt das heilige Buch der Muslime?|der Koran|die Bibel|die Tora|das Grundgesetz|
5|6|Welcher Teil der Bibel ist auch das heilige Buch der Juden?|die fünf Bücher Mose (Tora)|die Evangelien|die Briefe des Paulus|keiner|
4|6|Was feiert Luxemburg am 23. Juni?|den Nationalfeiertag|den ersten Schultag|den Tag des Baumes|Silvester|An diesem Tag wird offiziell der Geburtstag des Großherzogs gefeiert.
4|6|Was feiert man am 9. Mai?|den Europatag|den Nationalfeiertag|den Muttertag|den Nikolaustag|In Luxemburg ist er seit 2019 ein Feiertag.`);
const FESTO=fromOrder(`1|Welches Fest kommt zuerst im Jahr? Ordne vom Jahresanfang zum Jahresende.|Fastnacht;Ostern;Sommerferien;Kleeschen
3|Ordne die Bräuche im Lauf des Jahres.|Liichtmëssdag (2. Februar);Éimaischen (Ostermontag);Nationalfeiertag (23. Juni);Schueberfouer (Ende August);Kleeschen (6. Dezember)`);
skill({id:"s_feste", sub:"sa", name:"Feste und Bräuche", g:[1,6], gen:lzMix([[1,6,fromBank(FEST),8],[1,6,FESTO,1]])});
TIPS_MORE.s_feste="Denke an die Jahreszeit und daran, was die Menschen an dem Tag tun.";

/* ================= SACHKUNDE: Gefühle, Regeln, Zusammenleben ================= */
const MITE=bank(`1|2|Tim lacht und hüpft. Wie fühlt er sich wohl?|fröhlich|traurig|wütend|müde|Gesicht und Körper verraten viel.
1|2|Lea weint, weil ihr Turm umgefallen ist. Was hilft ihr?|sie trösten und mithelfen|sie auslachen|weggehen|auch den Rest umwerfen|
1|2|Du bist sehr wütend. Was ist eine gute Idee?|tief durchatmen und sagen, was dich stört|jemanden schubsen|Sachen werfen|laut schimpfen, bis alle gehen|
1|3|Ein Kind steht in der Pause allein. Was könntest du tun?|fragen, ob es mitspielen möchte|es ignorieren|über es reden|ihm den Ball wegnehmen|
1|3|Zwei Kinder wollen denselben Ball. Was ist fair?|abwechseln oder zusammen spielen|der Stärkere bekommt ihn|ihn verstecken|streiten, bis es klingelt|
1|3|Warum gibt es Klassenregeln?|damit sich alle wohlfühlen und lernen können|damit es langweilig ist|damit niemand redet|nur für die Lehrerin|
1|4|Jemand sagt „Stopp, ich will das nicht!“. Was tust du?|sofort aufhören|weitermachen|lachen|noch einmal probieren|Stopp heißt Stopp.
1|4|Ein Kind bekommt gemeine Sachen gesagt und ist traurig. Wer kann helfen?|eine erwachsene Person, der ihr vertraut|niemand|nur das Kind selbst|der Hausschlüssel|Hilfe holen ist kein Petzen.
2|4|Was machst du mit einem gefundenen Portemonnaie?|abgeben, zum Beispiel im Fundbüro oder bei der Polizei|das Geld behalten|es wegwerfen|es liegen lassen und nichts sagen|
2|5|Du hast aus Versehen etwas kaputt gemacht. Was ist richtig?|es sagen und sich entschuldigen|es verstecken|jemand anderem die Schuld geben|weglaufen|
3|6|Was ist ein Kompromiss?|Jeder gibt etwas nach, bis es für alle passt.|Einer bestimmt alles.|Niemand sagt etwas.|Alle streiten weiter.|
3|6|Was steht in den Kinderrechten der Vereinten Nationen?|Kinder haben ein Recht auf Schule und Schutz.|Kinder müssen arbeiten.|Kinder dürfen keine Meinung haben.|Nur Jungen dürfen zur Schule.|Die Kinderrechte gelten für alle Kinder.
3|6|Welches ist ein Kinderrecht?|das Recht zu spielen und sich auszuruhen|das Recht auf ein Pferd|das Recht, nie aufzuräumen|das Recht, andere zu ärgern|
3|6|In der Klasse wird abgestimmt: 12 Stimmen für den Zoo, 7 für das Museum. Wohin geht es?|in den Zoo|ins Museum|nirgendwohin|das entscheidet der Bus|Die Mehrheit entscheidet. Trotzdem hört man auch der kleineren Gruppe zu.
3|6|Warum wählt eine Klasse Klassensprecher?|damit jemand die Wünsche aller weitergibt|damit einer bestimmen darf|damit der Unterricht ausfällt|damit es mehr Noten gibt|
4|6|Was bedeutet Demokratie?|Das Volk bestimmt mit, zum Beispiel durch Wahlen.|Ein König bestimmt alles allein.|Die Reichsten entscheiden.|Es gibt keine Regeln.|
4|6|Warum sind Wahlen geheim?|damit jeder frei wählen kann|damit es länger dauert|damit niemand gewinnt|damit man zweimal wählen kann|
4|6|Wer leitet eine Gemeinde in Luxemburg?|der Bürgermeister oder die Bürgermeisterin|der Großherzog|die Schuldirektion|der Papst|
5|6|Wer macht in Luxemburg die Gesetze?|die Abgeordnetenkammer|die Polizei|die Zeitung|der Fußballverband|Die Abgeordneten werden vom Volk gewählt.
5|6|Was ist ein Vorurteil?|ein Urteil über jemanden, den man gar nicht kennt|ein Urteil vor Gericht|ein guter Rat|eine Schulnote|
5|6|Was bedeutet Gleichberechtigung von Frauen und Männern?|Beide haben die gleichen Rechte.|Beide müssen gleich groß sein.|Beide machen immer dasselbe.|Nur einer darf wählen.|`);
const MITS=fromSort([[1,3,"Angenehmes oder unangenehmes Gefühl?",["fühlt sich gut an","fühlt sich nicht gut an"],"Freude;Stolz;Mut;Geborgenheit;Dankbarkeit","Angst;Wut;Traurigkeit;Neid;Langeweile"],[1,4,"Hilft das bei einem Streit?",["hilft","macht es schlimmer"],"zuhören;sich entschuldigen;ruhig reden;eine Lösung suchen;Hilfe holen","schreien;schubsen;auslachen;Schimpfwörter sagen;Sachen kaputt machen"],[4,6,"Recht oder Pflicht von Schulkindern?",["Recht","Pflicht"],"die eigene Meinung sagen;in der Pause ausruhen;Hilfe bekommen;geschützt werden","zur Schule gehen;die Regeln einhalten;andere nicht verletzen;Hausaufgaben machen"]]);
skill({id:"s_miteinander", sub:"sa", name:"Gefühle, Regeln und Rechte", g:[1,6], gen:lzMix([[1,6,fromBank(MITE),7],[1,6,MITS,2]])});
TIPS_MORE.s_miteinander="Überlege, wie es dir selbst dabei gehen würde.";

/* ================= SACHKUNDE: Medien ================= */
const MEDI=bank(`2|4|Du siehst im Internet etwas, das dir Angst macht. Was tust du?|es einem Erwachsenen zeigen|allein weiterschauen|es allen Freunden schicken|nichts sagen|
2|4|Jemand Fremdes fragt dich online nach deiner Adresse. Was tust du?|nichts verraten und Bescheid sagen|die Adresse schicken|nur die Hausnummer schreiben|ein Treffen ausmachen|
2|5|Was gehört in ein gutes Passwort?|viele Zeichen, die niemand erraten kann|dein Vorname|1234|der Name deines Haustiers|Am sichersten sind lange Passwörter aus mehreren zufälligen Wörtern.
2|5|Wem darfst du dein Passwort geben?|nur deinen Eltern|dem besten Freund|der ganzen Klasse|jedem, der nett fragt|
2|5|Du möchtest ein Foto von deiner Freundin verschicken. Was machst du zuerst?|sie fragen|es einfach schicken|es heimlich bearbeiten|es ausdrucken|Jeder darf über sein eigenes Bild bestimmen.
2|4|Ist ein sprechender Hund im Trickfilm echt?|nein, das ist erfunden|ja, Hunde sprechen manchmal|ja, aber nur nachts|nur große Hunde|
3|6|Woran erkennst du Werbung?|Sie will, dass du etwas kaufst.|Sie steht nur in Schulbüchern.|Sie hat nie Bilder.|Sie ist immer wahr.|
3|6|Auf einer Seite steht etwas Unglaubliches ohne Namen und Belege. Was tust du?|bei anderen guten Quellen nachschauen|es sofort glauben|es weiterschicken|den Computer ausschalten und vergessen|
3|6|Was ist eine gute Quelle für ein Referat über Igel?|ein Tierlexikon oder die Seite eines Naturmuseums|ein Witzbuch|eine Werbung für Hundefutter|ein Märchen|
4|6|Was bedeutet Fake News?|falsche Nachrichten, die echt aussehen sollen|neue Nachrichten|Nachrichten aus dem Ausland|Wetternachrichten|
4|6|Ein Computer hat ein Bild erfunden, das wie ein Foto aussieht. Was heißt das für dich?|Bilder können täuschen, also nachprüfen.|Alle Bilder sind echt.|Fotos gibt es nicht mehr.|Bilder darf man nie ansehen.|Künstliche Intelligenz kann Bilder und Texte erzeugen.
4|6|Eine KI schreibt dir eine Antwort für die Hausaufgabe. Was ist klug?|prüfen, ob es stimmt, und selbst denken|alles abschreiben|sie hat immer recht|sie um dein Passwort bitten|Eine KI kann sich irren.
4|6|Jemand wird im Klassenchat immer wieder beleidigt. Was hilft?|Beweise sichern und Erwachsene informieren|mitmachen|zuschauen und lachen|den Chat umbenennen|Das ist Cybermobbing.
5|6|Warum zeigt dir eine Video-App immer ähnliche Videos?|Ein Programm merkt sich, was du anschaust.|Es gibt keine anderen Videos.|Zufall|Das Gerät ist kaputt.|So bleibst du länger dabei. Du siehst dadurch nur einen Ausschnitt.
5|6|Was ist die Absicht eines Kommentars in der Zeitung?|Er sagt eine Meinung.|Er gibt nur Zahlen an.|Er verkauft etwas.|Er erzählt ein Märchen.|Ein Bericht informiert, ein Kommentar sagt eine Meinung.
5|6|Darfst du ein fremdes Bild aus dem Internet einfach veröffentlichen?|nein, es gehört dem Menschen, der es gemacht hat|ja, immer|ja, wenn es schön ist|nur sonntags|Das nennt man Urheberrecht.`);
const MEDS=fromSort([[2,6,"Was darfst du im Internet verraten, was bleibt privat?",["darf man sagen","bleibt privat"],"deine Lieblingsfarbe;dein Lieblingstier;welches Buch du magst;welche Musik du magst","deine Adresse;dein Passwort;deine Telefonnummer;wann niemand zu Hause ist;der Name deiner Schule"],[4,6,"Bericht oder Meinung?",["Bericht (Tatsache)","Meinung"],"Der Zug fährt um 8 Uhr.;Das Spiel endete 2 zu 1.;Der Zoo hat 80 Tierarten.;Am Montag fiel Schnee.","Der Film ist langweilig.;Der Zoo ist der schönste im Land.;Schnee ist herrlich.;Das Spiel war unfair."]]);
skill({id:"s_medien", sub:"sa", name:"Medien und Internet", g:[2,6], gen:lzMix([[2,6,fromBank(MEDI),6],[2,6,MEDS,2]])});
TIPS_MORE.s_medien="Frage dich: Wer sagt das, woher weiß er es, und was will er von mir?";
});
