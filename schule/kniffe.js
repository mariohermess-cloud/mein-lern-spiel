/* Lern-Zoo: Rechenkniffe. Jeder Kniff führt in kleinen Schritten zum Ergebnis, das Kind tippt jeden Zwischenwert selbst ein.
   Ein Kniff ist eine Fertigkeit mit extra:1. Solche Fertigkeiten stehen auf der eigenen Seite „Rechenkniffe“ und zählen nicht zum Mathe-Stand,
   denn in der Schule gilt der gewohnte Weg. In der Tagesrunde kommt höchstens einer vor (knRunde, aufgerufen aus buildPlan in index.html).
   Neuer Kniff: KN(id, Name, [von,bis] Klasse, Beispiel für die Kachel, Merksatz, gen). gen(R,c) liefert {q, show, S, expl, ans, key}.
     S = Schritte {l:kurzer Name, t:was zu tun ist, e:Rechnung mit ▢ für die Lücke, a:Zahl, h:Hilfe nach dem ersten Fehler, b:eigenes Bild, o:[richtig,falsch] statt Zahlenfeld}
   Hilfe: nach dem 1. Fehler h, nach dem 2. die Lösung zum Abtippen, nach dem 3. wird sie eingesetzt.
   Die Kniffe sind altes Allgemeingut, Texte und Bilder sind selbst gemacht. Prüfen: node tools/kniffe-pruefen.mjs */
const KNIFFE=[];
function KN(id,n,g,bsp,tipp,gen){ KNIFFE.push({id:"kn_"+id,n,g,bsp,tipp,gen}); }
const knZ=(t,f)=>`<span class="kz${f}">${t}</span>`, knGross=h=>`<div class="bigtxt kngross">${h}</div>`, knEin=(n,a,b)=>n===1?a:b;
const knSprich=h=>strip(String(h).replace(/▢/g," wie viel? ")).replace(/×/g," mal ").replace(/−/g," minus ").replace(/\+/g," plus ").replace(/=/g," ist ").replace(/\s+/g," ").trim();

/* ---------- Bilder ---------- */
/* Zwei Hände, zehn Finger von links nach rechts. L: 1 = oben, 0 = eingeklappt. nr: Finger beschriften */
function knHaende(L,nr){ const hoch=[30,14,6,14,34,34,14,6,14,30]; return `<svg class="knbild" viewBox="0 0 236 ${nr?104:88}" role="img" aria-label="Zwei Hände: links ${L.slice(0,5).filter(Boolean).length} Finger oben, rechts ${L.slice(5).filter(Boolean).length} Finger oben">${L.map((an,i)=>{ const x=4+i*22+(i>4?12:0), y=an?hoch[i]:58; return `<rect x="${x}" y="${y}" width="17" height="${80-y}" rx="8.5" fill="${an?"#e8590c":"#c3d2bd"}"/>${nr?`<text x="${x+8.5}" y="101" text-anchor="middle" font-size="14" font-weight="700" fill="#14342b">${i+1}</text>`:""}`; }).join("")}<rect x="1" y="66" width="112" height="20" rx="10" fill="#dfe8da"/><rect x="123" y="66" width="112" height="20" rx="10" fill="#dfe8da"/></svg>`; }
/* Zahlenstrahl mit zwei Hüpfern von b über den Zehner z nach a. n = so viele Hüpfer haben schon ihre Zahl */
function knHopser(b,z,a,n){ const X=[26,118,26+92*2], T=[b,z,a], bog=i=>`<path d="M${X[i]} 62Q${(X[i]+X[i+1])/2} 8 ${X[i+1]-3} 58" fill="none" stroke="${i<n?"#157a40":"#e8590c"}" stroke-width="4" stroke-linecap="round"/><text x="${(X[i]+X[i+1])/2}" y="26" fill="${i<n?"#157a40":"#b3471d"}">${i<n?"+"+(T[i+1]-T[i]):"?"}</text>`; return `<svg class="knbild" viewBox="0 0 236 98" role="img" aria-label="Zahlenstrahl von ${b} über ${z} bis ${a}"><path d="M6 66h224" stroke="#7d958a" stroke-width="3" stroke-linecap="round"/><g font-weight="700" font-size="20" text-anchor="middle" fill="#14342b">${bog(0)}${bog(1)}${X.map((x,i)=>`<circle cx="${x}" cy="66" r="5"/><text x="${x}" y="92">${T[i]}</text>`).join("")}</g></svg>`; }
/* Linien-Mal: erste Zahl als Linien nach rechts oben, zweite nach rechts unten. welche: 0 alle, 1 links, 2 Mitte, 3 rechts hervorheben */
function knLinien(a,b,welche){ const P=(u,v)=>[14+104*(u+v),92+84*(u-v)].map(x=>x.toFixed(1)), reihe=n=>{ const z=Math.floor(n/10), e=n%10, um=(m,k)=>Array.from({length:k},(_,i)=>m+(i-(k-1)/2)*.085); return um(.22,z).map(x=>[x,0]).concat(um(.78,e).map(x=>[x,1])); }, A=reihe(a), B=reihe(b), F=[["#1d6fb8","#c2356b"],["#188349","#b3471d"]];
  const linie=(p,q,f)=>{ const [x,y]=P(...p), [s,t]=P(...q); return `<line x1="${x}" y1="${y}" x2="${s}" y2="${t}" stroke="${f}"/>`; };
  return `<svg class="knbild knlin" viewBox="0 0 236 184" role="img" aria-label="Linien für ${a} und ${b}"><g stroke-width="3.5" stroke-linecap="round">${A.map(([u,k])=>linie([u,0],[u,1],F[0][k])).join("")}${B.map(([v,k])=>linie([0,v],[1,v],F[1][k])).join("")}</g>${A.flatMap(([u,i])=>B.map(([v,j])=>{ const wo=i+j+1, an=!welche||welche===wo, [x,y]=P(u,v); return `<circle cx="${x}" cy="${y}" r="${an?5.2:2.6}" fill="${an?"#14342b":"#8fa39a"}"/>`; })).join("")}</svg>`; }
/* Gitter-Mal: vier Kästchen, oben a, rechts b. leer = Kästchen ohne Zahl, s = Schräge 1 (Einer) bis 3 (Hunderter) hervorheben */
function knGitter(a,b,leer,s){ const A=[Math.floor(a/10),a%10], B=[Math.floor(b/10),b%10], g=54, x0=20, y0=26; let o=""; B.forEach((q,r)=>A.forEach((p,c)=>{ const x=x0+c*g, y=y0+r*g, n=c+r*2, w=p*q, wo=[3-c-r,2-c-r], an=k=>s===wo[k]+1; if(s) o+=`<path d="M${x} ${y}h${g}l-${g} ${g}z" fill="${an(0)?"#ffd9a8":"none"}"/><path d="M${x+g} ${y}v${g}h-${g}z" fill="${an(1)?"#ffd9a8":"none"}"/>`;
  o+=`<path d="M${x} ${y}h${g}v${g}h-${g}zM${x+g} ${y}l-${g} ${g}" fill="${leer===n?"#fff2cf":"none"}" fill-opacity=".8" stroke="#7d958a" stroke-width="2"/>`; if(leer===n) o+=`<text x="${x+g/2}" y="${y+g/2+7}" font-size="21" fill="#b3471d">?</text>`; else o+=`<text x="${x+16}" y="${y+23}" font-size="18">${Math.floor(w/10)}</text><text x="${x+g-16}" y="${y+g-10}" font-size="18">${w%10}</text>`; }));
  return `<svg class="knbild kngit" viewBox="0 0 156 142" role="img" aria-label="Gitter für ${a} mal ${b}"><g font-weight="700" text-anchor="middle" fill="#14342b">${o}<g font-size="21" fill="#1d6fb8"><text x="${x0+g/2}" y="19">${A[0]}</text><text x="${x0+g*1.5}" y="19">${A[1]}</text></g><g font-size="21" fill="#b3471d"><text x="${x0+2*g+14}" y="${y0+g/2+7}">${B[0]}</text><text x="${x0+2*g+14}" y="${y0+g*1.5+7}">${B[1]}</text></g></g></svg>`; }

/* ---------- Die Kniffe ---------- */
/* Mal-Trick nach Anatoli Karazuba (1960): drei Malaufgaben statt vier. Die Ziffernsummen bleiben bei höchstens 10, damit das kleine Einmaleins reicht. */
KN("mal","Der Mal-Trick",[5,6],"23 × 41","Drei kleine Malaufgaben statt vier: vorne, hinten und die Summen.",(R,c)=>{ const m=[6,7,9,10][c.lv], zahl=()=>{ const s=R.int(3,m), z=R.int(1,Math.min(9,s-1)); return [z,Math.min(9,s-z)]; }; let A=zahl(), B=zahl(); for(let i=0;i<20&&A.join()===B.join();i++) B=zahl();
  const [a,b]=A, [p,q]=B, v=a*p, h=b*q, s=(a+b)*(p+q), mi=s-v-h, x=10*a+b, y=10*p+q;
  return {q:`Rechne ${x} × ${y} mit dem Mal-Trick.`,show:knGross(`${knZ(a,1)}${knZ(b,2)} × ${knZ(p,1)}${knZ(q,2)}`),ans:x*y,expl:`In der ${s} stecken vorne, hinten und die zwei mittleren Malaufgaben zugleich. Der Weg aus der Schule braucht vier Malaufgaben, der Trick nur drei.`,S:[
    {l:"Vorne",t:"Nimm die vorderen Ziffern mal.",e:`${knZ(a,1)} × ${knZ(p,1)} = ▢`,a:v},
    {l:"Hinten",t:"Nimm die hinteren Ziffern mal.",e:`${knZ(b,2)} × ${knZ(q,2)} = ▢`,a:h},
    {l:"Summen",t:`Zähle die Ziffern jeder Zahl zusammen: ${a} + ${b} = ${a+b} und ${p} + ${q} = ${p+q}. Nimm die Summen mal.`,e:`${a+b} × ${p+q} = ▢`,a:s},
    {l:"Mitte",t:"Zieh vorne und hinten ab. Übrig bleibt die Mitte.",e:`${s} − ${v} − ${h} = ▢`,a:mi,h:`Erst ${s} − ${v} = ${s-v}. Davon noch ${h} weg.`},
    {l:"Ergebnis",t:`Setze zusammen: vorne ${knEin(v,"1 Hunderter",v+" Hunderter")}, Mitte ${mi} Zehner, hinten ${h} Einer.`,e:`${v*100} + ${mi*10} + ${h} = ▢`,a:x*y,h:`Erst ${v*100} + ${mi*10} = ${v*100+mi*10}. Dann noch ${h} dazu.`}]}; });

/* ---- Klasse 1 bis 2 ---- */
KN("finger","Finger bis 99",[1,2],"2 Hände, 99 Zahlen","Links sind die Zehner, rechts die Einer. Der Daumen zählt 5.",(R,c)=>{ const m=(c.g===1?[2,4,6,9]:[5,9,9,9])[c.lv], z=R.int(1,m), e=R.int(1,9), n=10*z+e, L=Array(10).fill(0), leg=(x,daumen,dir)=>{ if(x>4) L[daumen]=1; for(let i=1;i<=x%5;i++) L[daumen+dir*i]=1; }; leg(z,4,-1); leg(e,5,1);
  const hilf=(x,f)=>x>5?`Der Daumen ist ${5*f}. Dazu ${knEin(x-5,"1 Finger",x-5+" Finger")}: ${5*f} + ${(x-5)*f}.`:x===5?`Nur der Daumen steht oben. Er zählt ${5*f}.`:`Der Daumen ist unten. Zähle nur die Finger${f>1?": 10, 20, 30 …":"."}`;
  return {q:"Welche Zahl ist das?",show:knHaende(L),k:n,ans:n,S:[
    {l:"Links",t:"Links sind die Zehner. Der Daumen zählt 50, jeder andere Finger 10.",e:"Linke Hand = ▢",a:10*z,h:hilf(z,10)},
    {l:"Rechts",t:"Rechts sind die Einer. Der Daumen zählt 5, jeder andere Finger 1.",e:"Rechte Hand = ▢",a:e,h:hilf(e,1)},
    {l:"Zusammen",t:"Zähle beide Hände zusammen.",e:`${10*z} + ${e} = ▢`,a:n}]}; });
KN("plus9","Plus 9",[1,2],"37 + 9","Plus 9 ist fast plus 10. Nimm danach 1 wieder weg.",(R,c)=>{ const k=c.g===2&&c.lv>1&&R.chance(.5)?19:9, m=(c.g===1?[9,9,29,49]:[39,89,79,79])[c.lv], a=R.int(2,m), b=k+1;
  return {q:`Rechne ${a} + ${k}.`,show:knGross(`${a} + ${knZ(k,1)}`),ans:a+k,S:[
    {l:"Plus "+b,t:`${k} ist fast ${b}. Rechne erst plus ${b}.`,e:`${a} + ${b} = ▢`,a:a+b,h:k===9?"Bei plus 10 wird die Zahl um einen Zehner größer. Die Einer bleiben.":"Bei plus 20 wird die Zahl um zwei Zehner größer. Die Einer bleiben."},
    {l:"Eins weg",t:"Das war 1 zu viel. Nimm 1 wieder weg.",e:`${a+b} − 1 = ▢`,a:a+k,h:`Welche Zahl kommt direkt vor ${a+b}?`}]}; });
KN("hoch","Hochhüpfen statt Minus",[1,2],"52 − 48","Liegen zwei Zahlen nah beieinander, hüpf von der kleinen zur großen.",(R,c)=>{ const z=10*(c.g===1?R.int(1,[1,1,2,3][c.lv]):R.int(2,[5,9,9,9][c.lv])), i=R.int(1,c.lv>1?4:3), j=R.int(1,c.lv>1?5:4), b=z-i, a=z+j;
  return {q:`Rechne ${a} − ${b}.`,show:knHopser(b,z,a,0),ans:i+j,S:[
    {l:"Bis "+z,t:`Hüpf von ${b} bis ${z}. Wie weit ist das?`,e:`${b} + ▢ = ${z}`,a:i,b:knHopser(b,z,a,0),h:`Zähle von ${b} weiter bis ${z}.`},
    {l:"Bis "+a,t:`Hüpf von ${z} bis ${a}. Wie weit ist das?`,e:`${z} + ▢ = ${a}`,a:j,b:knHopser(b,z,a,1),h:`Zähle von ${z} weiter bis ${a}.`},
    {l:"Zusammen",t:"Zähle beide Hüpfer zusammen.",e:`${i} + ${j} = ▢`,a:i+j,b:knHopser(b,z,a,2)}]}; });
/* ---- Klasse 2 bis 4 ---- */
KN("schieb","Abstand schieben",[2,3],"53 − 28","Schieb beide Zahlen gleich weit. Der Abstand bleibt gleich.",(R,c)=>{ const gr=c.g===3&&c.lv>1, i=R.int(1,c.lv>1?4:3), z=gr?100*R.int(1,6):10*R.int(1,c.g===2?[4,7,7,7][c.lv]:7), b=z-i, rest=gr?R.int(11,90):10*R.int(1,Math.max(1,Math.min(c.g===2&&!c.lv?3:8,9-z/10)))+R.int(0,9-i), a=z+rest, e=a%10;
  return {q:`Rechne ${a} − ${b}.`,show:knGross(`${knZ(a,1)} − ${knZ(b,2)}`),ans:a-b,expl:"Gehen zwei Kinder gleich weit nach vorne, bleibt der Abstand zwischen ihnen gleich.",S:[
    {l:"Fehlt",t:`Mach aus ${b} eine glatte Zahl. Wie viel fehlt bis ${z}?`,e:`${b} + ▢ = ${z}`,a:i,h:`Zähle von ${b} weiter bis ${z}.`},
    {l:"Schieben",t:`Schieb die ${a} genauso weit.`,e:`${a} + ${i} = ▢`,a:a+i,h:`Zähle von ${a} ${knEin(i,"einen Schritt",i+" Schritte")} weiter.`},
    {l:"Ergebnis",t:"Der Abstand ist gleich geblieben. Jetzt ist es leicht.",e:`${a+i} − ${z} = ▢`,a:a-b,h:gr?`Nimm nur ${z/100} Hunderter weg.`:`Nimm nur ${z/10} Zehner weg.`}]}; });
KN("neun","9er-Reihe mit Fingern",[2,3],"4 × 9","Klapp den Finger mit der Nummer ein. Links davon stehen die Zehner, rechts die Einer.",(R,c)=>{ const n=c.lv?R.int(1,10):R.int(2,9), L=Array.from({length:10},(_,i)=>i===n-1?0:1);
  return {q:`Rechne ${n} × 9 mit den Fingern.`,show:knHaende(L,1),ans:9*n,S:[
    {l:"Zehner",t:`Finger ${n} ist eingeklappt. Wie viele Finger stehen links davon?`,e:"Links = ▢",a:n-1,h:n===1?"Links von Finger 1 steht kein Finger mehr.":`Zähle die Finger vor Nummer ${n}.`},
    {l:"Einer",t:`Wie viele Finger stehen rechts davon?`,e:"Rechts = ▢",a:10-n,h:n===10?"Rechts von Finger 10 steht kein Finger mehr.":`Zähle die Finger nach Nummer ${n}.`},
    {l:"Ergebnis",t:`Links sind ${knEin(n-1,"1 Zehner",n-1+" Zehner")}, rechts ${knEin(10-n,"1 Einer",10-n+" Einer")}.`,e:`${n} × 9 = ▢`,a:9*n,h:`Rechne ${10*(n-1)} + ${10-n}.`}]}; });
KN("fmal","Finger-Mal von 6 bis 9",[3,4],"7 × 8","Oben stehen die Zehner. Die eingeklappten Finger nimmst du mal.",(R,c)=>{ const a=R.int(6,c.lv?9:8), b=R.int(6,9), x=a-5, y=b-5, L=Array.from({length:10},(_,i)=>i<5?(4-i<x?1:0):(i-5<y?1:0));
  return {q:`Rechne ${a} × ${b} mit den Fingern.`,show:knHaende(L),ans:a*b,expl:"Der Kniff klappt bei allen Zahlen von 5 bis 10. So brauchst du nur die Reihen bis 5.",S:[
    {l:"Oben",t:`${a} ist ${x} mehr als 5, ${b} ist ${y} mehr als 5. So viele Finger stehen oben. Zähle sie zusammen.`,e:`${x} + ${y} = ▢`,a:x+y},
    {l:"Unten",t:`Links sind ${5-x} eingeklappt, rechts ${5-y}. Nimm sie mal.`,e:`${5-x} × ${5-y} = ▢`,a:(5-x)*(5-y)},
    {l:"Ergebnis",t:`Oben sind ${x+y} Zehner, unten ${knEin((5-x)*(5-y),"1 Einer",(5-x)*(5-y)+" Einer")}.`,e:`${10*(x+y)} + ${(5-x)*(5-y)} = ▢`,a:a*b}]}; });
KN("tausend","Minus von 1000",[3,4],"1000 − 367","Fülle jede Ziffer bis 9 auf, nur die letzte bis 10.",(R,c)=>{ const gr=c.g===4&&c.lv>1, D=Array.from({length:gr?4:3},()=>R.int(1,8)), N=["Tausender","Hunderter","Zehner","Einer"].slice(-D.length), b=+D.join(""), a=10**D.length, lz=D.length-1, E=D.map((d,i)=>(i===lz?10:9)-d);
  return {q:`Rechne ${F(a)} − ${F(b)}.`,show:knGross(`${F(a)} − ${D.map((d,i)=>knZ(d,i%2+1)).join("")}`),ans:a-b,expl:`${F(a)} ist ${F(a-10)} und 10. Darum füllst du vorne bis 9 auf und hinten bis 10. So musst du nichts borgen.`,S:[
    ...D.map((d,i)=>({l:N[i],t:i===lz?"Fülle die letzte Ziffer bis 10 auf.":i?"Fülle die nächste Ziffer bis 9 auf.":"Fülle die erste Ziffer bis 9 auf.",e:`${d} + ▢ = ${i===lz?10:9}`,a:E[i],h:`Zähle von ${d} weiter bis ${i===lz?10:9}.`})),
    {l:"Ergebnis",t:`Schreib die Ziffern hintereinander: ${E.join(", ")}.`,e:`${F(a)} − ${F(b)} = ▢`,a:a-b}]}; });
KN("linien","Linien-Mal",[3,4],"12 × 13","Lege Linien für jede Ziffer und zähle, wo sie sich kreuzen.",(R,c)=>{ const m=c.lv?3:2, M=c.g===4&&c.lv>1?15:9, zahl=()=>[R.int(1,m),R.int(1,m+1)]; let A,B,l,mi,r; do{ A=zahl(); B=zahl(); l=A[0]*B[0]; mi=A[0]*B[1]+A[1]*B[0]; r=A[1]*B[1]; }while(l>9||mi>M||r>9||A.join()===B.join()); const a=10*A[0]+A[1], b=10*B[0]+B[1];
  return {q:`Rechne ${a} × ${b} mit Linien.`,show:knLinien(a,b,1),ans:a*b,expl:"Links kreuzen sich Zehner mit Zehnern, rechts Einer mit Einern. In der Mitte treffen sich Zehner und Einer.",S:[
    {l:"Links",t:"Zähle die Punkte links. Das sind die Hunderter.",e:"Links = ▢",a:l,b:knLinien(a,b,1),h:`Es kreuzen sich ${A[0]} und ${B[0]} Linien: ${A[0]} × ${B[0]}.`},
    {l:"Mitte",t:"Zähle die Punkte in der Mitte, oben und unten. Das sind die Zehner.",e:"Mitte = ▢",a:mi,b:knLinien(a,b,2),h:`Das sind ${A[0]} × ${B[1]} und ${A[1]} × ${B[0]} Punkte, also ${A[0]*B[1]} + ${A[1]*B[0]}.`},
    {l:"Rechts",t:"Zähle die Punkte rechts. Das sind die Einer.",e:"Rechts = ▢",a:r,b:knLinien(a,b,3),h:`Es kreuzen sich ${A[1]} und ${B[1]} Linien: ${A[1]} × ${B[1]}.`},
    {l:"Ergebnis",t:"Setze alles zusammen.",e:`${100*l} + ${10*mi} + ${r} = ▢`,a:a*b,b:knLinien(a,b,0),h:`Erst ${100*l} + ${10*mi} = ${100*l+10*mi}. Dann noch ${r} dazu.`}]}; });
/* ---- Klasse 4 bis 6 ---- */
KN("gitter","Gitter-Mal",[4,5],"23 × 14","Fülle die Kästchen mit kleinen Malaufgaben und zähle schräg zusammen.",(R,c)=>{ const m=[4,6,8,9][c.lv]; let A,B,W,s1,s2,s3; do{ A=[R.int(1,c.lv?4:3),R.int(2,m)]; B=[R.int(1,c.lv?4:3),R.int(2,m)]; W=[A[0]*B[0],A[1]*B[0],A[0]*B[1],A[1]*B[1]]; s1=W[3]%10; s2=[W[2]%10,Math.floor(W[3]/10),W[1]%10]; s3=[Math.floor(W[2]/10),W[0]%10,Math.floor(W[1]/10)]; }while(W[0]>9||A.join()===B.join()||!c.lv&&(s2[0]+s2[1]+s2[2]>9)); const a=10*A[0]+A[1], b=10*B[0]+B[1], n=R.int(1,3), su=L=>L.reduce((x,y)=>x+y,0), p=A[n%2], q=B[n>1?1:0], z=su(s2), h=su(s3);
  return {q:`Rechne ${a} × ${b} mit dem Gitter.`,show:knGitter(a,b,n),ans:a*b,expl:"In jeder Schräge stehen gleiche Stellen: rechts unten die Einer, dann die Zehner, dann die Hunderter.",S:[
    {l:"Kästchen",t:`Ein Kästchen ist noch leer. Nimm ${p} mal ${q}.`,e:`${p} × ${q} = ▢`,a:p*q,b:knGitter(a,b,n)},
    {l:"Einer",t:"Schau auf die erste Schräge, ganz rechts unten. Das sind die Einer.",e:"Einer = ▢",a:s1,b:knGitter(a,b,-1,1),h:"Nimm die Zahl im orangen Feld."},
    {l:"Zehner",t:"Zähle die nächste Schräge zusammen. Das sind die Zehner.",e:`${s2.join(" + ")} = ▢`,a:z,b:knGitter(a,b,-1,2)},
    {l:"Hunderter",t:"Zähle die dritte Schräge zusammen. Das sind die Hunderter.",e:`${s3.join(" + ")} = ▢`,a:h,b:knGitter(a,b,-1,3)},
    {l:"Ergebnis",t:"Setze alles zusammen.",e:`${100*h} + ${10*z} + ${s1} = ▢`,a:a*b,b:knGitter(a,b),h:`Erst ${100*h} + ${10*z} = ${100*h+10*z}. Dann noch ${s1} dazu.`}]}; });
KN("elf","Mal 11",[4,5],"23 × 11","Schieb die Ziffern auseinander. In die Mitte kommt ihre Summe.",(R,c)=>{ let z,e; do{ z=R.int(1,8); e=R.int(1,9); }while(c.lv<2&&z+e>9||c.lv===3&&z+e<10); const a=10*z+e, s=z+e, u=s>9;
  return {q:`Rechne ${a} × 11.`,show:knGross(`${knZ(z,1)}${knZ(e,2)} × 11`),ans:11*a,expl:`${a} × 11 ist ${10*a} + ${a}. In der Mitte treffen sich dabei die ${e} und die ${z}.`,S:[
    {l:"Summe",t:`Zähle die beiden Ziffern von ${a} zusammen.`,e:`${knZ(z,1)} + ${knZ(e,2)} = ▢`,a:s},
    ...(u?[{l:"Vorne",t:`Die Summe ist größer als 9. In die Mitte kommt nur die ${s-10}. Die 1 kommt vorne dazu.`,e:`${knZ(z,1)} + 1 = ▢`,a:z+1}]:[]),
    {l:"Ergebnis",t:u?`Schreib hintereinander: vorne ${z+1}, Mitte ${s-10}, hinten ${e}.`:`Schieb die ${z} und die ${e} auseinander. In die Mitte kommt die ${s}.`,e:`${a} × 11 = ▢`,a:11*a,h:`Rechne zur Probe ${10*a} + ${a}.`}]}; });
KN("halb","Halbieren und verdoppeln",[4,5],"16 × 35","Halbiere eine Zahl und verdopple die andere. Das Ergebnis bleibt gleich.",(R,c)=>{ const zwei=c.lv>1&&R.chance(.6), b=zwei?R.pick([25,75,15,35]):R.pick(c.lv?[15,25,35,45,55]:[5,15,25,35]), a=zwei?4*R.int(3,9):2*R.int(3,9), S=[]; let x=a, y=b; for(let i=0;i<(zwei?2:1);i++){ S.push({l:i?"Noch mal halb":"Halb",t:i?`Mach es noch einmal. Halbiere die ${x}.`:`Halbiere die ${x}.`,e:`${x} : 2 = ▢`,a:x/2},{l:i?"Noch mal doppelt":"Doppelt",t:`Verdopple dafür die ${y}.`,e:`${y} × 2 = ▢`,a:2*y,h:`Rechne ${y} + ${y}.`}); x/=2; y*=2; }
  S.push({l:"Ergebnis",t:"Jetzt ist die Aufgabe leicht.",e:`${x} × ${y} = ▢`,a:a*b,h:y%100?`Rechne ${x} × ${y/10} und häng eine 0 an.`:`Rechne ${x} × ${y/100} und häng zwei Nullen an.`});
  return {q:`Rechne ${a} × ${b}.`,show:knGross(`${knZ(a,1)} × ${knZ(b,2)}`),ans:a*b,expl:"Halb so viele Reihen, aber jede doppelt so lang: Zusammen sind es gleich viele.",S}; });
KN("quadrat","Quadrate mit 5 am Ende",[5,6],"35 × 35","Nimm die vordere Zahl mal die nächste. Hinten steht immer 25.",(R,c)=>{ const z=R.int(1,c.lv>1?12:9), n=10*z+5, v=z*(z+1);
  return {q:`Rechne ${n} × ${n}.`,show:knGross(`${knZ(z,1)}${knZ(5,2)} × ${knZ(z,1)}${knZ(5,2)}`),ans:n*n,expl:`Dahinter steckt: ${n} × ${n} ist ${n-5} × ${n+5} + 25.`,S:[
    {l:"Vorne",t:`Vor der 5 steht ${z}. Nimm sie mal die nächste Zahl, also mal ${z+1}.`,e:`${knZ(z,1)} × ${z+1} = ▢`,a:v},
    {l:"Ergebnis",t:`Häng an die ${v} eine 25 an.`,e:`${n} × ${n} = ▢`,a:n*n,h:`Schreib ${v} und 25 direkt hintereinander.`}]}; });
KN("hundert","Nah an 100",[5,6],"97 × 96","Rechne mit dem, was bis 100 fehlt.",(R,c)=>{ const m=[4,6,9,12][c.lv], i=R.int(1,m), j=R.int(2,Math.min(m,9)), a=100-i, b=100-j, v=a-j, h=i*j;
  return {q:`Rechne ${a} × ${b}.`,show:knGross(`${knZ(a,1)} × ${knZ(b,2)}`),ans:a*b,expl:"Mit 100 × 100 wäre es viel zu viel. Der Kniff zieht beides ab, was fehlt, und gleicht die kleine Ecke wieder aus.",S:[
    {l:"Fehlt",t:`Wie viel fehlt von ${a} bis 100?`,e:`100 − ${a} = ▢`,a:i},
    {l:"Fehlt auch",t:`Wie viel fehlt von ${b} bis 100?`,e:`100 − ${b} = ▢`,a:j},
    {l:"Vorne",t:`Zieh über Kreuz ab: ${a} minus das, was bei ${b} fehlt.`,e:`${a} − ${j} = ▢`,a:v},
    {l:"Hinten",t:"Nimm die beiden fehlenden Zahlen mal.",e:`${i} × ${j} = ▢`,a:h},
    {l:"Ergebnis",t:`Setze zusammen: ${v} Hunderter und ${knEin(h,"1 Einer",h+" Einer")}.`,e:`${F(100*v)} + ${h} = ▢`,a:a*b}]}; });
KN("probe","Neunerprobe",[5,6],"47 × 23 = 1081?","Mit Ziffernsummen merkst du, ob ein Ergebnis falsch sein muss.",(R,c)=>{ const q9=n=>1+(n-1)%9, um=n=>String(n).split("").join(" + "), summe=n=>{ const T=[]; let x=n; while(x>9){ const y=digitsOf(x).reduce((p,r)=>p+r,0); T.push(`${um(x)} = ${y}`); x=y; } return T.join(", dann ")||`${n} bleibt ${n}`; }; let a,b; do{ a=R.int(12,c.lv>1?98:49); b=R.int(12,c.lv>1?98:39); }while(a%10===0||b%10===0); const p=a*b, ok=R.chance(.5); let d; do{ d=R.pick([1,2,10,20,100,-1,-2,-10,-20,-100]); }while(p+d<100); const x=ok?p:p+d, A=q9(a), B=q9(b), E=q9(x), M=q9(A*B);
  return {q:`Kann ${a} × ${b} = ${F(x)} stimmen? Prüf es mit der Neunerprobe.`,show:knGross(`${a} × ${b} = ${F(x)}?`),k:x,ans:ok?"Kann stimmen":"Muss falsch sein",expl:ok?"Sind beide Zahlen gleich, kann das Ergebnis stimmen. Ganz sicher ist es nicht: Vertauschte Ziffern merkt die Probe zum Beispiel nicht.":`Die Zahlen sind verschieden, also steckt ein Fehler drin. Richtig ist ${F(p)}.`,S:[
    {l:String(a),t:`Zähle die Ziffern von ${a} zusammen, bis nur eine Ziffer übrig ist.`,e:`${a} → ▢`,a:A,h:`Rechne ${summe(a)}.`},
    {l:String(b),t:`Mach das auch mit ${b}.`,e:`${b} → ▢`,a:B,h:`Rechne ${summe(b)}.`},
    A*B>9?{l:"Mal",t:`Rechne ${A} × ${B} = ${A*B}. Zähle auch hier die Ziffern zusammen.`,e:`${A*B} → ▢`,a:M,h:`Rechne ${summe(A*B)}.`}:{l:"Mal",t:"Nimm die beiden Zahlen mal.",e:`${A} × ${B} = ▢`,a:M},
    {l:"Ergebnis",t:`Jetzt das Ergebnis ${F(x)}.`,e:`${F(x)} → ▢`,a:E,h:`Rechne ${summe(x)}.`},
    {l:"Urteil",t:`Vergleiche die ${M} und die ${E}. Was sagt die Probe?`,o:ok?["Kann stimmen","Muss falsch sein"]:["Muss falsch sein","Kann stimmen"]}]}; });
KN("prozent","Prozente tauschen",[6,6],"8 % von 50","Die beiden Zahlen darfst du tauschen. Nimm, was leichter ist.",(R,c)=>{ const [b,t,f]=R.pick([[50,"50 % sind die Hälfte.",2],[25,"25 % sind ein Viertel.",4],...(c.lv?[[20,"20 % sind ein Fünftel.",5],[10,"10 % sind ein Zehntel.",10]]:[])]); let a; do{ a=f*R.int(1,Math.floor((c.lv>1?96:48)/f)); }while(a===b||a===100||[10,20,25,50].includes(a)); const e=a/f;
  return {q:`Wie viel sind ${a} % von ${b}?`,show:knGross(`${knZ(a,1)} % von ${knZ(b,2)}`),ans:e,expl:`${a} % von ${b} ist ${a} × ${b} : 100. Beim Malnehmen darfst du tauschen, darum kommt dasselbe heraus.`,S:[
    {l:"Tausch",t:"Tausch die beiden Zahlen. Welche Aufgabe ist genauso groß?",o:[`${b} % von ${a}`,`${b} % von ${b}`]},
    {l:"Ergebnis",t:t,e:`${knZ(b,2)} % von ${knZ(a,1)} = ▢`,a:e,h:`Rechne ${a} : ${f}.`}]}; });

/* ---------- Als Fertigkeiten anmelden ---------- */
const knText=s=>`${s.t}${s.e?` <span class="kne">${s.e.replace("▢",`<b>${s.o?s.o[0]:F(s.a)}</b>`)}</span>`:""}`;
function knBau(K,t){ const S=t.S; delete t.S; return Object.assign({kind:"kniff",key:K.id+"|"+strip(t.q)+"|"+(t.k||""),say:knSprich(t.q)+" "+knSprich(S[0].t),steps:S.map(knText),qs:S.map(s=>({kind:s.o?"choice":"num",q:`${strip(t.q)} ${s.l}:`,show:s.e||"",ans:s.o?s.o[0]:s.a,...(s.o?{opts:s.o}:{}),steps:[knText(s)],s}))},t); }
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){ KNIFFE.forEach(K=>{ skill({id:K.id,sub:"ma",name:K.n,g:K.g,extra:1,again:1,gen:(R,c)=>knBau(K,K.gen(R,c))}); TIPS_MORE[K.id]=K.tipp; }); });
const knFuer=g=>KNIFFE.filter(K=>g>=K.g[0]&&g<=K.g[1]);
/* n Aufgaben zu einem Kniff, möglichst alle verschieden */
function knPlan(R,id,lv,n,g){ const L=[], da=new Set(); for(let i=0;i<n*12&&L.length<n;i++){ const x={s:id,seed:R.int(1,2147483646),lv:Math.min(3,Array.isArray(lv)?lv[L.length]:lv)}, k=genTask(x,g).key; if(da.has(k)&&i<n*10) continue; da.add(k); L.push(x); } return L; }
/* Tagesrunde: in etwa jeder zweiten Runde wird eine Mathe-Aufgabe durch einen Kniff ersetzt, der am seltensten dran war. Eigene Zufallszahlen, damit der übrige Plan gleich bleibt. */
function knRunde(P,items,date,salt){ const L=knFuer(P.grade), R=makeRng(hashStr(P.id+"|"+date+"|"+(salt||0)+"|kniff")); if(!L.length||!R.chance(.5)||items.some(i=>SKI[i.s].extra)) return; const M=items.filter(i=>SKI[i.s].sub==="ma"&&!i.rev&&!i.sch&&!i.wish); if(M.length<2) return;
  const n=K=>((P.skill||{})[K.id]||{}).n||0, w=Math.min(...L.map(n)), K=R.pick(L.filter(K=>n(K)===w)), x=M[M.length-1]; x.s=K.id; x.seed=R.int(1,2147483646); x.lv=lvFor(P,K.id,date); }

/* ---------- Aufgabe ---------- */
function knAufgabe(t,A,card){ showBlock(t,card); const w=el("div","kniff"), fertig=el("div","knfertig"), box=el("div","knschritt"), tas=el("div",""); w.append(fertig,box,tas); card.appendChild(w); const bild=card.querySelector(".show"); const klein=document.documentElement.classList.contains("handy"), flach=document.documentElement.classList.contains("hquer");   // Handy: drei Tastenreihen (quer zwei), damit OK ohne Scrollen zu sehen ist
  let i=0, buf="", fehl=0, gezeigt=0, zu=false;
  const laut=()=>ST.settings.autoread==="an"&&ST.settings.sound==="an", S=()=>t.qs[i].s, feld=()=>box.querySelector(".knluecke"), setz=()=>{ const f=feld(); if(f) f.innerHTML=buf||"&nbsp;"; };
  const lies=(x,fest)=>{ if(fest||laut()) speak(x,"de-DE",!!fest); };
  const zeichne=()=>{ const s=S(); buf=""; fehl=0; zu=false; if(s.b&&bild) bild.innerHTML=s.b; box.innerHTML=`<p class="knt"><span>${s.t}</span></p>${s.e?`<div class="knr">${s.e.replace("▢",'<span class="knluecke" aria-live="polite">&nbsp;</span>')}</div>`:""}<p class="knh" role="status"></p>`; const v=el("button","softbtn knv",sym("speaker-high",1)); v.setAttribute("aria-label","Schritt vorlesen"); v.onclick=()=>{ const h=box.querySelector(".knh").innerHTML; lies(knSprich(h||s.t+" "+(s.e||"")),true); }; box.querySelector(".knt").appendChild(v);
    tas.innerHTML=""; if(s.o){ tas.className="tfrow"; RNDG.shuf(s.o).forEach(o=>{ const b=el("button","opt small",o); b.onclick=()=>pruefe(o); tas.appendChild(b); }); } else { tas.className="keypad"+(flach?" flach":""); (flach?["1","2","3","4","5","⌫","6","7","8","9","0","OK"]:klein?["7","8","9","⌫","4","5","6","0","1","2","3","OK"]:["7","8","9","⌫","4","5","6","","1","2","3","","0","OK"]).forEach(k=>{ const b=el("button",k==="OK"?"ok":k==="⌫"?"muted":"",k); if(!k) b.style.visibility="hidden"; if(k==="⌫") b.setAttribute("aria-label","Löschen"); if(k==="OK"&&!klein) b.style.gridColumn="span 2"; b.onclick=()=>druecke(k); tas.appendChild(b); }); } };
  const weiter=()=>{ const s=S(), soll=s.o?s.o[0]:F(s.a); zu=true; if(s.o){ [...tas.children].forEach(b=>{ b.disabled=true; if(b.textContent===soll) b.classList.add("right"); }); } else { buf=soll; setz(); feld().classList.add("gut"); } const letzter=i===t.qs.length-1;
    if(letzter){ if(gezeigt>=3){ A.done=true; A.fb.className="feedback m3"; A.fb.innerHTML="Schau, so geht es:"; A.weiter(); } else A.good(); return; }
    SFX.ok(); card.classList.remove("tm1","tm2","tm3"); A.fb.className="feedback"; A.fb.innerHTML=""; setTimeout(()=>{ if(!RUN||RUN.task!==t) return; box.classList.remove("mith"); fertig.appendChild(el("span","",`${s.l}: <b>${soll}</b>`)); i++; zeichne(); lies(knSprich(S().t)); },fehl>2?1700:500); };
  const hilf=x=>{ const h=box.querySelector(".knh"); box.classList.toggle("mith",fehl>1||!!S().h); h.innerHTML=x; lies(knSprich(x)); };
  const pruefe=v=>{ if(A.done||zu) return; const s=S(), soll=s.o?s.o[0]:s.a; if(s.o?v===soll:+v===soll) return weiter(); fehl++; fbGab(t.qs[i],s.o?v:F(+v)); A.bad(); const f=feld(); if(f) f.classList.add("nein");
    if(fehl>2||s.o){ if(fehl<3) fehl=3; gezeigt++; hilf(`Schau, es ist <b>${s.o?soll:F(soll)}</b>.`); return weiter(); }
    hilf(fehl===1?s.h||"Rechne diesen Schritt noch einmal in Ruhe.":`Es ist <b>${F(soll)}</b>. Tippe die Zahl ein.`); zu=true; setTimeout(()=>{ if(!RUN||RUN.task!==t||A.done) return; zu=false; buf=""; setz(); if(f) f.classList.remove("nein"); },500); };
  const druecke=k=>{ if(A.done||zu||S().o) return; SFX.pop(); if(k==="⌫") buf=buf.slice(0,-1); else if(k==="OK"){ if(buf) pruefe(buf); return; } else if(buf.length<7) buf+=k; setz(); };
  A.hilf=()=>S().h||S().t; A.setZahl=v=>{ if(A.done||zu||S().o||!Number.isInteger(v)||v<0) return; buf=String(v); setz(); };
  RENDER._key=e=>{ if(!RUN||RUN.task!==t||document.querySelector(".overlay")) return; if(/^[0-9]$/.test(e.key)) druecke(e.key); else if(e.key==="Backspace") druecke("⌫"); else if(e.key==="Enter") druecke("OK"); };
  zeichne(); }

/* ---------- Seite „Rechenkniffe“ ---------- */
const knZu=()=>{ stopSpeech(); knSeite(); window.scrollTo(0,0); };
function knUebersicht(P){ const L=knFuer(P.grade), n=L.filter(K=>mast(P,K.id).st==="sicher").length; return n?`${n} von ${L.length} sitzen`:"Schlaue Wege zum Ergebnis"; }
function knKachel(P,K){ const m=mast(P,K.id), b=el("button","knk",`<small>${m.st==="sicher"?bild3d("⭐")+" Kannst du":m.st==="neu"?"Neu":"Übst du gerade"}</small><b>${esc(K.n)}</b><span>${K.bsp}</span>`); b.onclick=()=>pathSheet(P,SKI[K.id]); return b; }
function knSeite(){ const P=ensureRewards(prof()); if(!P) return; document.body.classList.remove("ingame"); stilFuer(stilVon(P)); const scr=$("scr-zahlen"), g=el("div","knliste"), L=knFuer(P.grade), alt=KNIFFE.filter(K=>K.g[1]<P.grade); scr.innerHTML=""; scr.append(topBar(P),pageHead("Rechenkniffe","kniffe",zuLernen)); L.forEach(K=>g.appendChild(knKachel(P,K))); scr.appendChild(g);
  if(alt.length){ const h=el("div","knliste"); alt.forEach(K=>h.appendChild(knKachel(P,K))); scr.appendChild(akk("Kniffe aus früheren Klassen",h,"kn-alt")); } const tip=tippKarte(P,"kniffe"); if(tip) scr.appendChild(tip); showScreen("zahlen"); }
