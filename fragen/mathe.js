/* Lern-Zoo, Fragen-Paket Mathe: neue Aufgabenformen (alles selbst geschrieben und gezeichnet). */
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
const mix=lzMix;
const KIDS=["Mia","Tom","Lena","Ben","Emma","Noah","Lara","Luca","Sofia","Max","Ella","Leo","Nora","Finn","Lili","Paul"];
function nq(R,o,key){ const t=numQ(R,Object.assign({forms:["num","num","choice"]},o)); if(key) t.key=key; return t; }
const mid=x=>`<div class="midtxt">${x}</div>`;

/* ---------- Zahlwörter ---------- */
const EIN=["null","ein","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn"], ZEHN=["","","zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"];
function zw99(n,last){ if(n<20) return n===1&&last?"eins":EIN[n]; const z=Math.floor(n/10), e=n%10; return (e?EIN[e]+"und":"")+ZEHN[z]; }
function zw999(n,last){ const h=Math.floor(n/100), r=n%100; return (h?EIN[h]+"hundert":"")+(r?zw99(r,last):""); }
function zw(n){ if(n===0) return "null"; const t=Math.floor(n/1000), r=n%1000; return (t?zw999(t,false)+"tausend":"")+(r?zw999(r,true):""); }
function zwNum(R,g,lv){ if(g===1) return R.int(0,lv>=2?20:12); if(g===2) return R.int(11,100); if(g===3) return R.chance(.3)?R.int(1,9)*100+R.pick([0,R.int(1,12)]):R.int(101,1000); return R.chance(.4)?R.int(1,99)*1000+R.pick([0,R.int(1,9)*100,R.int(1,99)]):R.int(1001,99999); }
function zwWrong(R,n){ const s=new Set(); const d=String(n); if(d.length>=2){ const a=d.split(""); const i=a.length-2; [a[i],a[i+1]]=[a[i+1],a[i]]; s.add(+a.join("")); } [n+1,n-1,n+10,n-10,n+100,n-100,n*10,n+11].forEach(x=>{ if(x>0) s.add(x); }); s.delete(n); return R.shuf([...s]); }
skill({id:"m_zahlwort", sub:"ma", name:"Zahlen in Worten", g:[1,4], gen(R,c){ const n=zwNum(R,c.g,c.lv), w=zw(n), t=R.int(0,3);
  if(t===0) return {kind:"num", q:"Schreibe als Zahl.", show:mid(w), ans:n, unit:"", say:"Schreibe als Zahl: "+w, nans:n, key:"zw|"+n};
  if(t===1) return choiceQ(R, "Welche Zahl ist das?", fmtNum(n), zwWrong(R,n).slice(0,3).map(fmtNum), {show:mid(w), cols:2, say:"Welche Zahl ist "+w+"?", key:"zw1|"+n});
  if(t===2) return choiceQ(R, `Wie schreibt man <b>${fmtNum(n)}</b> in Worten?`, w, zwWrong(R,n).slice(0,3).map(zw), {cols:1, nosay:true, say:"Wie schreibt man diese Zahl in Worten?", key:"zw2|"+n});
  const ok=R.chance(.5), m=ok?n:zwWrong(R,n)[0]; return {kind:"tf", q:"Stimmt das?", show:mid(`${w} = <b>${fmtNum(m)}</b>`), ans:ok, expl:w+" = "+fmtNum(n), key:"zw3|"+n+"|"+m}; }});
TIPS_MORE.m_zahlwort="Im Deutschen spricht man die Einer vor den Zehnern: vierundzwanzig = 24. Schreibe zuerst die Zehner, dann die Einer.";

/* ---------- Römische Zahlen ---------- */
function rom(n){ const T=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]]; let s=""; T.forEach(([v,x])=>{ while(n>=v){ s+=x; n-=v; } }); return s; }
skill({id:"m_roemisch", sub:"ma", name:"Römische Zahlen", g:[4,6], gen(R,c){ const max=c.g===4?39:c.g===5?399:2100; const n=R.int(1,max), t=R.int(0,3); const near=x=>R.shuf(uniq([x+1,x-1,x+2,x+5,x-5,x+10,x-10,x+4,x-4].filter(v=>v>0&&v!==x)));
  const tip="I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, IX = 9.";
  if(t===0) return {kind:"num", q:"Welche Zahl ist das?", show:mid(`<b style="font-size:1.5em;letter-spacing:2px">${rom(n)}</b>`), ans:n, unit:"", say:"Welche Zahl zeigt die römische Zahl?", expl:rom(n)+" = "+n+". "+tip, nans:n, key:"rom|"+n};
  if(t===1) return choiceQ(R, `Wie schreibt man <b>${n}</b> mit römischen Zahlzeichen?`, rom(n), near(n).slice(0,3).map(rom), {cols:2, expl:n+" = "+rom(n)+". "+tip, key:"rom1|"+n});
  if(t===2){ const a=R.int(1,Math.min(max,c.g===4?20:200)), b=R.int(1,Math.min(max,c.g===4?19:200)), s=a+b; return choiceQ(R, "Rechne aus. Das Ergebnis ist auch eine römische Zahl.", rom(s), near(s).slice(0,3).map(rom), {show:mid(`${rom(a)} + ${rom(b)}`), cols:2, expl:`${rom(a)} = ${a}, ${rom(b)} = ${b}. ${a} + ${b} = ${s} = ${rom(s)}`, key:"rom2|"+a+"|"+b}); }
  const xs=uniq([n,...near(n).slice(0,2)]).slice(0,3); if(xs.length<3) return null; const big=Math.max(...xs); return {kind:"choice", q:"Welche Zahl ist am größten?", opts:R.shuf(xs.map(rom)), ans:rom(big), cols:3, expl:xs.map(x=>rom(x)+" = "+x).join(", "), key:"rom3|"+xs.slice().sort().join(",")}; }});
TIPS_MORE.m_roemisch="I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Kleines Zeichen vor großem heißt abziehen: IV = 4.";

/* ---------- Zahlenmauern ---------- */
function wall(rowsW){ const br=(v)=>`<span style="display:inline-block;min-width:62px;padding:9px 6px;margin:2px;border:3px solid #8A5A2B;border-radius:9px;background:${v==="?"?"#FFD84D":"#F6D9A8"};color:#3B2A14;font-weight:800;font-size:22px;line-height:1.1">${v===null?"&nbsp;":v}</span>`; return `<div style="text-align:center;line-height:1">${rowsW.map(r=>`<div>${r.map(br).join("")}</div>`).join("")}</div>`; }
skill({id:"m_mauer", sub:"ma", name:"Zahlenmauern", g:[1,4], gen(R,c){ const mx=[0,5,12,40,250][c.g]+(c.lv>=2?[0,1,6,20,150][c.g]:0); const a=R.int(c.g===1?0:1,mx), b=R.int(1,mx), d=R.int(c.g===1?0:1,mx); const m1=a+b, m2=b+d, top=m1+m2; if(c.g===1 && top>20) return null;
  const forms=c.g===1?[0,0,3]:c.g===2?[0,1,2,3]:[1,2,2,3,4]; const t=R.pick(forms); let W, ans, ex;
  if(t===0){ W=[["?"],[m1,m2],[a,b,d]]; ans=top; ex=`${m1} + ${m2} = ${top}`; }
  else if(t===1){ W=[["?"],[null,null],[a,b,d]]; ans=top; ex=`Erst die mittlere Reihe: ${a} + ${b} = ${m1} und ${b} + ${d} = ${m2}. Dann ${m1} + ${m2} = ${top}`; }
  else if(t===2){ W=[[top],[m1,m2],[a,"?",d]]; ans=b; ex=`${m1} − ${a} = ${b}`; }
  else if(t===3){ W=[[top],[m1,"?"],[a,b,null]]; ans=m2; ex=`${top} − ${m1} = ${m2}`; }
  else { W=[[top],[m1,null],[a,null,"?"]]; ans=d; ex=`Mitte rechts: ${top} − ${m1} = ${m2}. Unten Mitte: ${m1} − ${a} = ${b}. Gesucht: ${m2} − ${b} = ${d}`; }
  return nq(R,{q:"Welche Zahl gehört in den gelben Stein?", show:wall(W), ans, say:"Zahlenmauer. Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Welche Zahl gehört in den gelben Stein?", expl:"Zwei Steine nebeneinander ergeben zusammen den Stein darüber. "+ex}, "mauer|"+t+"|"+a+"|"+b+"|"+d); }});
TIPS_MORE.m_mauer="Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Fehlt ein Stein unten, rechne minus.";

/* ---------- Rechenketten ---------- */
skill({id:"m_kette", sub:"ma", name:"Rechenketten", g:[2,6], gen(R,c){ const g=c.g; let v=g<=2?R.int(2,20):g<=4?R.int(3,60):R.int(5,120); const start=v; const n=g<=2?2:R.pick([2,3,3]); const ops=[];
  for(let i=0;i<n;i++){ const kinds=g<=2?["+","-","*2"]:g===3?["+","-","*",":"]:["+","-","*","*",":"]; let k=R.pick(kinds), x;
    if(k==="+"){ x=R.int(2,g<=2?15:g<=4?40:150); v+=x; ops.push("+ "+x); }
    else if(k==="-"){ if(v<3) return null; x=R.int(1,Math.min(v-1,g<=2?12:g<=4?40:150)); v-=x; ops.push("− "+x); }
    else if(k==="*2"){ if(v>25) return null; v*=2; ops.push("· 2"); }
    else if(k==="*"){ x=R.int(2,g<=3?5:g===4?9:12); if(v*x>(g<=3?200:g===4?1000:5000)) return null; v*=x; ops.push("· "+x); }
    else { const ds=[2,3,4,5,6,7,8,9,10].filter(d=>v%d===0 && v/d>=1); if(!ds.length) return null; x=R.pick(ds); v/=x; ops.push(": "+x); } }
  if(v<0 || v>(g<=2?100:10000)) return null; const back=g>=3 && R.chance(.4);
  const chain=(a,z)=>mid(`<b>${a}</b> ${ops.map(o=>`<span style="white-space:nowrap">→ <span style="display:inline-block;padding:2px 8px;border-radius:8px;background:#DCEBFA;color:#173A5E">${o}</span></span>`).join(" ")} → <b>${z}</b>`);
  const inv=o=>({"+":"−","−":"+","·":":",":":"·"})[o[0]]+o.slice(1);
  if(back) return nq(R,{q:"Mit welcher Zahl beginnt die Rechenkette?", show:chain("?",v), ans:start, say:"Mit welcher Zahl beginnt die Rechenkette?", expl:"Rechne rückwärts mit den Umkehraufgaben: "+v+" "+ops.slice().reverse().map(inv).join(" , dann ")+" = "+start}, "kette-r|"+start+"|"+ops.join(""));
  return nq(R,{q:"Welche Zahl steht am Ende der Rechenkette?", show:chain(start,"?"), ans:v, say:"Rechne der Reihe nach. Start: "+start+". "+ops.join(", ").replace(/·/g,"mal").replace(/−/g,"minus").replace(/\+/g,"plus").replace(/:/g,"geteilt durch"), expl:"Schritt für Schritt: "+start+" "+ops.join(" , dann ")+" = "+v}, "kette|"+start+"|"+ops.join("")); }});
TIPS_MORE.m_kette="Rechne Schritt für Schritt von links nach rechts. Suchst du den Anfang, rechne rückwärts mit der Umkehraufgabe.";

/* ---------- Thermometer ---------- */
function thermo(T,lo,hi){ const H=250, y=t=>230-(t-lo)*(210/(hi-lo)); let s=`<svg viewBox="0 0 150 ${H}" width="186" height="310" style="display:block;margin:0 auto"><rect x="0" y="0" width="150" height="${H}" rx="14" fill="#FFFFFF"/><rect x="62" y="12" width="16" height="226" rx="8" fill="#EEF1F4" stroke="#5B6470" stroke-width="2"/><circle cx="70" cy="238" r="11" fill="#D63B2F" stroke="#5B6470" stroke-width="2"/><rect x="66" y="${y(T)}" width="8" height="${238-y(T)}" fill="#D63B2F"/>`;
  for(let t=lo;t<=hi;t++){ const L=t%10===0?16:t%5===0?11:6; s+=`<line x1="${82}" x2="${82+L}" y1="${y(t)}" y2="${y(t)}" stroke="${t===0?"#1F5FA8":"#333"}" stroke-width="${t%5===0?1.8:1}"/>`; if(t%10===0) s+=`<text x="104" y="${y(t)+5}" font-size="14" font-weight="700" fill="${t<0?"#1F5FA8":"#222"}" font-family="sans-serif">${t}</text>`; }
  return s+`<text x="12" y="26" font-size="14" font-weight="700" fill="#222" font-family="sans-serif">°C</text></svg>`; }
const TH_ORT=["im Zoo","auf dem Schulhof","am See","im Garten","auf dem Balkon","auf dem Berg","im Wald","am Fluss"];
skill({id:"m_thermo", sub:"ma", name:"Thermometer", g:[2,6], gen(R,c){ const g=c.g, neg=g>=4; const lo=neg?-20:0, hi=40; const t=R.pick(g<=2?[0,0,1]:g<=4?[0,1,1,2]:[0,1,2,3,3]);
  if(t===0){ const T=R.int(lo+1,hi-1); return nq(R,{q:"Wie viel Grad zeigt das Thermometer?", show:thermo(T,lo,hi), ans:T, unit:"°C", allowNeg:neg, expl:"Jeder kleine Strich ist 1 Grad. Die langen Striche stehen bei 0, 10, 20, 30 und 40."+(T<0?" Unter 0 sind die Minusgrade.":"")}, "thermo|"+T); }
  const ort=R.pick(TH_ORT);
  if(t===1){ const a=R.int(g>=5?-12:1,18), b=a+R.int(2,g<=2?9:18); return nq(R,{q:`Am Morgen sind es ${ort} <b>${fmtNum(a)} °C</b>, am Mittag <b>${b} °C</b>. Um wie viel Kelvin ist es wärmer geworden?`, ans:b-a, unit:"K", kelvin:1, expl:a<0?`Von ${fmtNum(a)} °C bis 0 °C sind es ${-a} K, von 0 °C bis ${b} °C sind es ${b} K. ${-a} + ${b} = ${b-a}`:`${b} − ${a} = ${b-a}`}, "thermo1|"+a+"|"+b); }
  if(t===2){ const a=R.int(8,30), d=R.int(3,g<=4?a:a+12); if(a-d<0 && g<=4) return null; return nq(R,{q:`Am Abend sind es ${ort} <b>${a} °C</b>. In der Nacht wird es <b>${d} K</b> kälter. Wie kalt ist es dann?`, ans:a-d, unit:"°C", allowNeg:true, kelvin:1, expl:a-d<0?`Von ${a} °C bis 0 °C sind es ${a} K. Dann noch ${d-a} K weiter nach unten: ${fmtNum(a-d)} °C`:`${a} − ${d} = ${a-d}`}, "thermo2|"+a+"|"+d); }
  const a=R.int(-15,-1), d=R.int(2,25); return nq(R,{q:`Am Morgen sind es ${ort} <b>${fmtNum(a)} °C</b>. Bis zum Mittag wird es <b>${d} K</b> wärmer. Wie warm ist es dann?`, ans:a+d, unit:"°C", allowNeg:true, kelvin:1, expl:`${fmtNum(a)} + ${d} = ${fmtNum(a+d)}. Stell dir das Thermometer vor und gehe ${d} Striche nach oben.`}, "thermo3|"+a+"|"+d); }});
TIPS_MORE.m_thermo="Jeder kleine Strich ist 1 Grad. Über 0 sind Plusgrade, unter 0 Minusgrade. Wird es wärmer, geht es nach oben. Wie viel wärmer oder kälter es wird, steht in Kelvin (K): 1 K ist ein kleiner Strich.";

/* ---------- Flächen und Umfang auf Kästchenpapier ---------- */
function gridShape(h,H,col){ const w=h.length, s=30, W=(w+2)*s, Ht=(H+2)*s; let g=`<svg viewBox="0 0 ${W} ${Ht}" width="${Math.min(330,W*1.15)}" style="display:block;margin:0 auto;max-width:100%"><rect width="${W}" height="${Ht}" fill="#FFFFFF"/>`;
  h.forEach((hh,i)=>{ for(let j=0;j<hh;j++) g+=`<rect x="${(i+1)*s}" y="${(H-j)*s}" width="${s}" height="${s}" fill="${col}"/>`; });
  for(let i=0;i<=w+2;i++) g+=`<line x1="${i*s}" y1="0" x2="${i*s}" y2="${Ht}" stroke="#9AA7B5" stroke-width="1"/>`; for(let j=0;j<=H+2;j++) g+=`<line x1="0" y1="${j*s}" x2="${W}" y2="${j*s}" stroke="#9AA7B5" stroke-width="1"/>`;
  return g+"</svg>"; }
skill({id:"m_kaestchen", sub:"ma", name:"Kästchen zählen: Fläche und Umfang", g:[3,5], gen(R,c){ const w=R.int(3,c.g===3?5:7), H=c.g===3?4:5; const kind=R.int(0,2); let h=[];
  if(kind===0){ const hh=R.int(2,H); for(let i=0;i<w;i++) h.push(hh); } else if(kind===1){ const a=R.int(1,H-1), b=R.int(a+1,H), k=R.int(1,w-1); for(let i=0;i<w;i++) h.push(i<k?b:a); } else { for(let i=0;i<w;i++) h.push(R.int(1,H)); }
  const area=h.reduce((a,b)=>a+b,0); let per=2*w+h[0]+h[w-1]; for(let i=0;i<w-1;i++) per+=Math.abs(h[i]-h[i+1]); const col=R.pick(["#6FB1E8","#8ED081","#F2A65A","#C79BE0","#F28B9B"]); const sh=gridShape(h,H,col); const id=h.join("");
  const t=c.g===3?R.pick([0,0,1]):R.pick([0,1,1,2]);
  if(t===0) return nq(R,{q:"Aus wie vielen Kästchen besteht die bunte Fläche?", show:sh, ans:area, unit:"Kästchen", expl:"Zähle Spalte für Spalte: "+h.join(" + ")+" = "+area}, "kae|"+id);
  if(t===1) return nq(R,{q:"Wie lang ist der Rand der bunten Fläche? Zähle die Kästchenseiten rundherum.", show:sh, ans:per, unit:"Kästchenseiten", expl:"Gehe einmal außen um die Fläche herum und zähle jede Kästchenseite: "+per+". Das nennt man den Umfang."}, "kaeU|"+id);
  return nq(R,{q:"Jedes Kästchen ist 1 cm lang und 1 cm breit. Wie groß ist die bunte Fläche?", show:sh, ans:area, unit:"cm²", expl:"Jedes Kästchen ist 1 cm² groß. Es sind "+area+" Kästchen, also "+area+" cm²."}, "kaeA|"+id); }});
TIPS_MORE.m_kaestchen="Fläche: Zähle alle Kästchen innen. Umfang: Zähle die Kästchenseiten einmal rundherum am Rand.";

/* ---------- Hunderterfeld ---------- */
function hfeld(n,col){ const s=22; let g=`<svg viewBox="0 0 ${s*10+8} ${s*10+8}" width="250" style="display:block;margin:0 auto;max-width:100%"><rect width="${s*10+8}" height="${s*10+8}" rx="8" fill="#FFFFFF"/>`; for(let i=0;i<100;i++){ const x=4+(i%10)*s, y=4+Math.floor(i/10)*s; g+=`<rect x="${x+1.5}" y="${y+1.5}" width="${s-3}" height="${s-3}" rx="3" fill="${i<n?col:"#E7ECF1"}"/>`; } return g+`<line x1="${4+5*s}" y1="4" x2="${4+5*s}" y2="${4+10*s}" stroke="#7A8794" stroke-width="1.5"/><line x1="4" y1="${4+5*s}" x2="${4+10*s}" y2="${4+5*s}" stroke="#7A8794" stroke-width="1.5"/></svg>`; }
const HF_BR={10:"1/10",20:"1/5",25:"1/4",30:"3/10",40:"2/5",50:"1/2",60:"3/5",70:"7/10",75:"3/4",80:"4/5",90:"9/10"};
skill({id:"m_hundert", sub:"ma", name:"Hunderterfeld", g:[2,6], gen(R,c){ const g=c.g; const n=R.int(3,97), col=R.pick(["#E8553D","#2F86D6","#37A75A","#8E5CC2","#E09A1F"]); const z=Math.floor(n/10), e=n%10;
  const t=g<=3?R.pick([0,1,1,2]):g===4?R.pick([1,2,3]):R.pick([3,4,5,6]);
  if(t===0) return nq(R,{q:"Wie viele Felder sind bunt?", show:hfeld(n,col), ans:n, expl:`${z} volle Reihen sind ${z*10}. Dazu ${e} einzelne: ${n}`}, "hf|"+n);
  if(t===1) return nq(R,{q:"Wie viele Felder sind noch grau? Zusammen sind es 100.", show:hfeld(n,col), ans:100-n, expl:`Bunt sind ${n}. 100 − ${n} = ${100-n}`}, "hf1|"+n);
  if(t===2){ const d=R.int(2,Math.min(30,99-n)); return nq(R,{q:`Du malst noch <b>${d}</b> Felder bunt an. Wie viele Felder sind dann bunt?`, show:hfeld(n,col), ans:n+d, expl:`Bunt sind ${n}. ${n} + ${d} = ${n+d}`}, "hf2|"+n+"|"+d); }
  if(t===3){ const k=+R.pick(Object.keys(HF_BR)); return choiceQ(R, "Welcher Bruch vom ganzen Feld ist bunt?", HF_BR[k], lzOthers(R,Object.values(HF_BR),HF_BR[k],3), {show:hfeld(k,col), cols:2, expl:`${k} von 100 Feldern sind bunt. ${k}/100 = ${HF_BR[k]}`, key:"hf3|"+k}); }
  if(t===4) return nq(R,{q:"Wie viel Prozent des Feldes sind bunt?", show:hfeld(n,col), ans:n, unit:"%", expl:`Prozent heißt „von hundert“. ${n} von 100 Feldern sind bunt: ${n} %`}, "hf4|"+n);
  if(t===5) return choiceQ(R, "Welche Dezimalzahl passt zum bunten Teil? Das ganze Feld ist 1.", "0,"+String(n).padStart(2,"0").replace(/0$/,""), uniq(["0,"+String(100-n).padStart(2,"0").replace(/0$/,""), n%10?"0,"+String(n).split("").reverse().join("").padStart(2,"0"):"0,0"+n/10, (n/10).toFixed(1).replace(".",","), "0,0"+(n%10||7)]).filter(x=>x!=="0,"+String(n).padStart(2,"0").replace(/0$/,"")).slice(0,3), {show:hfeld(n,col), cols:2, expl:`${n} von 100 = ${n}/100 = 0,${String(n).padStart(2,"0")}`, key:"hf5|"+n});
  return nq(R,{q:"Wie viel Prozent des Feldes sind grau?", show:hfeld(n,col), ans:100-n, unit:"%", expl:`Bunt sind ${n} %. 100 % − ${n} % = ${100-n} %`}, "hf6|"+n); }});
TIPS_MORE.m_hundert="Eine volle Reihe hat 10 Felder, das ganze Feld 100. 1 Feld ist 1 Hundertstel, also 1 Prozent.";

/* ---------- Würfelbilder ---------- */
function die(n){ const P={1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[1,3],[3,1],[3,3]],5:[[1,1],[1,3],[2,2],[3,1],[3,3]],6:[[1,1],[1,2],[1,3],[3,1],[3,2],[3,3]]}[n]; return `<svg viewBox="0 0 64 64" width="74" height="74" style="margin:4px;vertical-align:middle"><rect x="3" y="3" width="58" height="58" rx="12" fill="#FFFFFF" stroke="#2B3440" stroke-width="3"/>${P.map(p=>`<circle cx="${p[0]*16}" cy="${p[1]*16}" r="5.5" fill="#2B3440"/>`).join("")}</svg>`; }
skill({id:"m_wuerfel", sub:"ma", name:"Würfelbilder", g:[1,2], gen(R,c){ const k=c.g===1?(c.lv>=2?R.pick([2,3]):2):R.pick([2,3,3,4]); const d=[]; for(let i=0;i<k;i++) d.push(R.int(1,6)); const s=d.reduce((a,b)=>a+b,0); const sh=`<div style="text-align:center">${d.map(die).join("")}</div>`; const t=R.int(0,2);
  if(t===0) return nq(R,{q:"Wie viele Punkte sind das zusammen?", show:sh, ans:s, expl:d.join(" + ")+" = "+s}, "wf|"+d.join(""));
  if(t===1){ const z=s<10?10:s<20?20:30; if(z===s) return null; return nq(R,{q:`Wie viele Punkte fehlen noch bis <b>${z}</b>?`, show:sh, ans:z-s, expl:`Zusammen sind es ${d.join(" + ")} = ${s}. ${s} + ${z-s} = ${z}`}, "wf1|"+d.join("")); }
  const mx=Math.max(...d), mn=Math.min(...d); if(mx===mn) return null; return nq(R,{q:"Wie viele Punkte hat der größte Würfel mehr als der kleinste?", show:sh, ans:mx-mn, expl:`Der größte zeigt ${mx}, der kleinste ${mn}. ${mx} − ${mn} = ${mx-mn}`}, "wf2|"+d.join("")); }});
TIPS_MORE.m_wuerfel="Zähle nicht jeden Punkt einzeln. Die Würfelbilder kennst du auswendig: Fange mit dem größten Würfel an und zähle weiter.";

/* ---------- Tauschaufgabe, Umkehraufgabe, Aufgabenfamilie ---------- */
skill({id:"m_umkehr", sub:"ma", name:"Tausch- und Umkehraufgaben", g:[1,3], gen(R,c){ const g=c.g; const mul=g>=2 && R.chance(g===2?.35:.6);
  if(mul){ const a=R.int(2,9), b=R.int(2,10); if(a===b) return null; const p=a*b, t=R.int(0,2);
    if(t===0) return choiceQ(R, `Welche Aufgabe ist die <b>Tauschaufgabe</b> zu ${a} · ${b} = ${p}?`, `${b} · ${a} = ${p}`, [`${p} : ${a} = ${b}`, `${a} + ${b} = ${a+b}`, `${b} · ${b} = ${b*b}`], {cols:1, expl:"Bei der Tauschaufgabe tauschen die beiden Zahlen den Platz. Das Ergebnis bleibt gleich.", key:"umk-mt|"+a+"|"+b});
    if(t===1) return choiceQ(R, `Welche Aufgabe ist eine <b>Umkehraufgabe</b> zu ${a} · ${b} = ${p}?`, `${p} : ${b} = ${a}`, [`${b} · ${a} = ${p}`, `${p} : ${a} = ${a}`, `${p} − ${b} = ${p-b}`], {cols:1, expl:"Die Umkehraufgabe macht die Rechnung rückgängig: Aus mal wird geteilt.", key:"umk-mu|"+a+"|"+b});
    return nq(R,{q:`Du weißt: <b>${a} · ${b} = ${p}</b>. Wie viel ist dann ${p} : ${a}?`, ans:b, expl:`Umkehraufgabe: ${p} : ${a} = ${b}, weil ${a} · ${b} = ${p}`}, "umk-mn|"+a+"|"+b); }
  const mx=g===1?10:g===2?50:500; const a=R.int(g===1?1:3,mx), b=R.int(g===1?1:3,mx); if(a===b) return null; const s=a+b, t=R.int(0,3);
  if(t===0) return choiceQ(R, `Welche Aufgabe ist die <b>Tauschaufgabe</b> zu ${a} + ${b} = ${s}?`, `${b} + ${a} = ${s}`, [`${s} − ${a} = ${b}`, `${s} + ${a} = ${s+a}`, `${a} + ${a} = ${a+a}`], {cols:1, expl:"Bei der Tauschaufgabe tauschen die beiden Zahlen den Platz. Das Ergebnis bleibt gleich.", key:"umk-t|"+a+"|"+b});
  if(t===1) return choiceQ(R, `Welche Aufgabe ist eine <b>Umkehraufgabe</b> zu ${a} + ${b} = ${s}?`, `${s} − ${b} = ${a}`, [`${b} + ${a} = ${s}`, `${s} + ${b} = ${s+b}`, `${s} − ${a} = ${a}`], {cols:1, expl:"Die Umkehraufgabe macht die Rechnung rückgängig: Aus plus wird minus.", key:"umk-u|"+a+"|"+b});
  if(t===2) return nq(R,{q:`Du weißt: <b>${a} + ${b} = ${s}</b>. Wie viel ist dann ${s} − ${a}?`, ans:b, expl:`Umkehraufgabe: ${s} − ${a} = ${b}, weil ${a} + ${b} = ${s}`}, "umk-n|"+a+"|"+b);
  const wrong=R.pick([`${s} + ${a} = ${s+a}`, `${s} − ${b} = ${b}`, `${a} − ${b} = ${s}`]); return {kind:"choice", q:`Die Zahlen <b>${a}, ${b}, ${s}</b> bilden eine Aufgabenfamilie. Welche Aufgabe ist falsch?`, opts:R.shuf([wrong, `${a} + ${b} = ${s}`, `${b} + ${a} = ${s}`, `${s} − ${a} = ${b}`]), ans:wrong, cols:1, expl:`Zur Familie gehören: ${a} + ${b} = ${s}, ${b} + ${a} = ${s}, ${s} − ${a} = ${b}, ${s} − ${b} = ${a}`, key:"umk-f|"+a+"|"+b}; }});
TIPS_MORE.m_umkehr="Tauschaufgabe: Die Zahlen tauschen den Platz (3 + 5 = 5 + 3). Umkehraufgabe: Du rechnest zurück (8 − 5 = 3).";

/* ---------- Zeitspannen und Datum ---------- */
const hm=m=>Math.floor(m/60)+":"+String(m%60).padStart(2,"0")+" Uhr";
const ZS=[["Der Film","beginnt","endet er"],["Das Fußballtraining","beginnt","endet es"],["Die Zugfahrt","beginnt","endet sie"],["Die Wanderung","beginnt","endet sie"],["Der Schwimmkurs","beginnt","endet er"],["Das Konzert","beginnt","endet es"],["Die Führung im Zoo","beginnt","endet sie"],["Der Kuchen","kommt in den Ofen","ist er fertig"],["Die Busfahrt","beginnt","endet sie"],["Das Theaterstück","beginnt","endet es"],["Die Bastelstunde","beginnt","endet sie"],["Der Flug","startet","landet das Flugzeug"]];
const MON=[["Januar",31],["Februar",28],["März",31],["April",30],["Mai",31],["Juni",30],["Juli",31],["August",31],["September",30],["Oktober",31],["November",30],["Dezember",31]];
skill({id:"m_zeitspanne", sub:"ma", name:"Zeitspannen und Datum", g:[2,5], gen(R,c){ const g=c.g; const z=R.pick(ZS); const step=g===2?30:g===3?15:5; const st=R.int(7*60/step,19*60/step)*step; const du=g===2?R.pick([30,60,90,120]):g===3?R.pick([15,30,45,75,90,105]):R.int(4,37)*5; const en=st+du; const t=R.pick(g===2?[0,1]:g===3?[0,1,2,3]:[0,1,2,3,4]);
  const dtxt=du%60===0?(du/60)+(du===60?" Stunde":" Stunden"):du>60&&g>=3&&R.chance(.5)?Math.floor(du/60)+" h "+(du%60)+" min":du+" Minuten";
  if(t===0) return choiceQ(R, `${z[0]} ${z[1]} um <b>${hm(st)}</b> und dauert <b>${dtxt}</b>. Wann ${z[2]}?`, hm(en), uniq([hm(en+step),hm(en-step),hm(en+60),hm(en-60),hm(st+Math.floor(du/60)*60)]).filter(x=>x!==hm(en)).slice(0,3), {cols:2, expl:`${hm(st)} + ${du} Minuten = ${hm(en)}. Rechne erst die vollen Stunden, dann die Minuten.`, key:"zs|"+st+"|"+du});
  if(t===1) return nq(R,{q:`${z[0]} ${z[1]} um <b>${hm(st)}</b> und ist um <b>${hm(en)}</b> zu Ende. Wie viele Minuten sind das?`, ans:du, unit:"Minuten", spread:step, expl:`Von ${hm(st)} bis ${hm(en)}: ${Math.floor(du/60)?Math.floor(du/60)+" Stunde(n) = "+Math.floor(du/60)*60+" Minuten":""}${du%60?(Math.floor(du/60)?" und ":"")+(du%60)+" Minuten":""}. Zusammen ${du} Minuten.`}, "zs1|"+st+"|"+du);
  if(t===2) return choiceQ(R, `${z[0]} dauert <b>${dtxt}</b> und ist um <b>${hm(en)}</b> zu Ende. Wann war der Anfang?`, hm(st), uniq([hm(st+step),hm(st-step),hm(st+60),hm(st-60),hm(en+du)]).filter(x=>x!==hm(st)).slice(0,3), {cols:2, expl:`Rechne zurück: ${hm(en)} − ${du} Minuten = ${hm(st)}`, key:"zs2|"+st+"|"+du});
  if(t===3){ const mi=R.int(0,11), M=MON[mi]; const d=R.int(1,M[1]), k=R.int(3,g===3?10:25); let nd=d+k, nm=mi; if(nd>M[1]){ nd-=M[1]; nm=(mi+1)%12; } const right=`${nd}. ${MON[nm][0]}`; return choiceQ(R, `Heute ist der <b>${d}. ${M[0]}</b>. Welches Datum ist in <b>${k} Tagen</b>?`, right, uniq([`${nd+1}. ${MON[nm][0]}`, `${Math.max(1,nd-1)}. ${MON[nm][0]}`, `${Math.min(28,d+k)}. ${M[0]}`, `${nd}. ${MON[(nm+1)%12][0]}`]).filter(x=>x!==right).slice(0,3), {cols:2, expl:`Der ${M[0]} hat ${M[1]} Tage${M[0]==="Februar"?" (im Schaltjahr 29)":""}. ${d} + ${k} = ${d+k}${d+k>M[1]?`, das sind ${d+k-M[1]} Tage mehr als der Monat hat. Also ${right}.`:"."}`, key:"zs3|"+mi+"|"+d+"|"+k}); }
  const a=R.int(1,5), b=R.int(1,11)*5; return nq(R,{q:`Wie viele Minuten sind <b>${a} h ${b} min</b>?`, ans:a*60+b, unit:"Minuten", expl:`${a} Stunden sind ${a} · 60 = ${a*60} Minuten. ${a*60} + ${b} = ${a*60+b}`}, "zs4|"+a+"|"+b); }});
TIPS_MORE.m_zeitspanne="Eine Stunde hat 60 Minuten. Rechne erst bis zur vollen Stunde, dann den Rest.";

/* ---------- Körper und ihre Eigenschaften ---------- */
const KOE={"Würfel":[6,12,8],"Quader":[6,12,8],"Pyramide (viereckiger Boden)":[5,8,5],"Prisma (dreieckiger Boden)":[5,9,6],"Zylinder":[3,2,0],"Kegel":[2,1,1],"Kugel":[1,0,0]};
const KOE_DING=rows(`Ball|Kugel
Orange|Kugel
Murmel|Kugel
Globus|Kugel
Seifenblase|Kugel
Erbse|Kugel
Spielwürfel|Würfel
Zuckerwürfel|Würfel
Zauberwürfel|Würfel
Eiswürfel|Würfel
Schuhkarton|Quader
Buch|Quader
Ziegelstein|Quader
Milchpackung|Quader
Streichholzschachtel|Quader
Kleiderschrank|Quader
Konservendose|Zylinder
Kerze|Zylinder
Litfaßsäule|Zylinder
Baumstamm|Zylinder
Klopapierrolle|Zylinder
Trommel|Zylinder
Eistüte|Kegel
Partyhut|Kegel
Verkehrshütchen|Kegel
Schultüte|Kegel
Zauberhut|Kegel`);
const ROLLT={"Kann rollen":["Ball","Murmel","Konservendose","Baumstamm","Orange","Kerze","Eistüte","Klopapierrolle","Erbse"],"Kann nicht rollen":["Spielwürfel","Schuhkarton","Buch","Ziegelstein","Milchpackung","Zuckerwürfel","Streichholzschachtel","Kleiderschrank"]};
skill({id:"m_koerper", sub:"ma", name:"Körper: Würfel, Kugel und Co.", g:[2,6], gen(R,c){ const g=c.g; const t=R.pick(g<=2?[0,0,1]:g<=4?[0,1,2,2]:[0,2,2,3]);
  if(t===0){ const d=R.pick(KOE_DING); return choiceQ(R, `Welche Form hat das? <b>${d[0]}</b>`, d[1], lzOthers(R,["Kugel","Würfel","Quader","Zylinder","Kegel"],d[1],3), {cols:2, say:"Welche Form hat das? "+d[0], key:"koe|"+d[0]}); }
  if(t===1) return sortTask("Was kann rollen, was nicht?", ROLLT, R, 3, ["#2F6DB3","#C25B1E"]);
  if(t===2){ const ks=Object.keys(KOE).filter(k=>g>=4||!/Prisma|Kegel|Zylinder/.test(k)); const k=R.pick(ks), i=R.int(0,2); if(k==="Kugel"&&i===0) return null; const w=["Flächen","Kanten","Ecken"][i]; return nq(R,{q:`Wie viele <b>${w}</b> hat ${/Pyramide|Kugel/.test(k)?"eine":"ein"} ${k}?`, ans:KOE[k][i], expl:`${k}: ${KOE[k][0]} Flächen, ${KOE[k][1]} Kanten, ${KOE[k][2]} Ecken${k==="Kegel"?" (die Spitze)":""}.`}, "koe2|"+k+"|"+i); }
  const k=R.pick(["Würfel","Quader"]), a=R.int(2,6), b=k==="Würfel"?a:R.int(2,7), h=k==="Würfel"?a:R.int(2,5); if(k==="Quader"&&a===b&&b===h) return null; return nq(R,{q:k==="Würfel"?`Ein Würfel hat die Kantenlänge <b>${a} cm</b>. Wie lang sind alle Kanten zusammen?`:`Ein Quader ist <b>${a} cm</b> lang, <b>${b} cm</b> breit und <b>${h} cm</b> hoch. Wie lang sind alle Kanten zusammen?`, ans:4*(a+b+h), unit:"cm", expl:k==="Würfel"?`Ein Würfel hat 12 gleich lange Kanten: 12 · ${a} = ${12*a}`:`Jede Länge kommt 4-mal vor: 4 · (${a} + ${b} + ${h}) = ${4*(a+b+h)}`}, "koe3|"+a+"|"+b+"|"+h); }});
TIPS_MORE.m_koerper="Fläche = Seite zum Anfassen, Kante = Linie zwischen zwei Flächen, Ecke = Spitze, an der Kanten zusammenstoßen. Ein Würfel hat 6 Flächen, 12 Kanten, 8 Ecken.";

/* ---------- Sachaufgaben mit neuen Geschichten ---------- */
const TIERE=[["Pinguine","schwimmen weg"],["Affen","klettern in den Baum"],["Flamingos","fliegen zum Teich"],["Ziegen","laufen in den Stall"],["Erdmännchen","verschwinden im Bau"],["Papageien","fliegen auf das Dach"]];
const DING=[["Murmeln","Murmeln"],["Sticker","Sticker"],["Muscheln","Muscheln"],["Kastanien","Kastanien"],["Sammelkarten","Sammelkarten"],["Perlen","Perlen"]];
const story=mix([
 [1,2,function(R,c){ const T=R.pick(TIERE), mx=c.g===1?10:40; const a=R.int(5,mx), b=R.int(1,a-1), d=R.int(1,c.g===1?Math.min(9,20-a+b):30); return nq(R,{q:`Im Gehege sind <b>${a}</b> ${T[0]}. <b>${b}</b> ${T[1]}. Dann kommen <b>${d}</b> zurück. Wie viele ${T[0]} sind jetzt im Gehege?`, ans:a-b+d, expl:`Erst weg: ${a} − ${b} = ${a-b}. Dann dazu: ${a-b} + ${d} = ${a-b+d}`}, "st1|"+T[0]+a+"|"+b+"|"+d); }],
 [1,2,function(R,c){ const [k,k2]=R.sample(KIDS,2), D=R.pick(DING), mx=c.g===1?9:40; const a=R.int(2,mx), b=R.int(1,c.g===1?10-a>0?10-a:1:30), two=c.g===2&&R.chance(.5); return nq(R,{q:`${k} hat <b>${a}</b> ${D[0]}. ${k2} hat <b>${b} mehr</b> als ${k}. ${two?"Wie viele "+D[1]+" haben beide zusammen?":"Wie viele "+D[1]+" hat "+k2+"?"}`, ans:two?a+a+b:a+b, expl:two?`${k2} hat ${a} + ${b} = ${a+b}. Zusammen: ${a} + ${a+b} = ${a+a+b}`:`${a} + ${b} = ${a+b}`}, "st2|"+D[0]+a+"|"+b+"|"+two); }],
 [1,2,function(R,c){ const mx=c.g===1?12:45; const a=R.int(4,mx), b=R.int(1,a-1), d=R.int(1,c.g===1?8:30); const ort=R.pick(["der Schule","dem Zoo","dem Schwimmbad","dem Markt","der Bücherei"]); return nq(R,{q:`Im Bus sitzen <b>${a}</b> Kinder. An der Haltestelle bei ${ort} steigen <b>${b}</b> aus und <b>${d}</b> ein. Wie viele Kinder sitzen jetzt im Bus?`, ans:a-b+d, expl:`${a} − ${b} = ${a-b}. Dann ${a-b} + ${d} = ${a-b+d}`}, "st3|"+a+"|"+b+"|"+d); }],
 [2,3,function(R,c){ const k=R.pick(KIDS), p=R.int(2,c.g===2?5:9), n=R.int(2,c.g===2?4:8), z=R.pick([10,20,50,100].filter(x=>x>p*n).slice(0,2)); const D=R.pick(["Hefte","Stifte","Becher Kakao","Postkarten","Brezeln","Tüten Futter"]); return nq(R,{q:`${k} kauft <b>${n}</b> ${D}. Jedes Stück kostet <b>${p} €</b>. ${k} zahlt mit einem <b>${z}-Euro-Schein</b>. Wie viel Geld bekommt ${k} zurück?`, ans:z-p*n, unit:"€", expl:`Preis: ${n} · ${p} € = ${p*n} €. Zurück: ${z} € − ${p*n} € = ${z-p*n} €`}, "st4|"+D+p+"|"+n+"|"+z); }],
 [2,4,function(R,c){ const k=R.pick(KIDS), a=c.g===2?R.pick([2,5,10]):R.int(6,c.g===3?15:45), d=R.int(3,c.g===2?9:12); const W=R.pick([["liest jeden Tag","Seiten","Seiten liest"],["übt jeden Tag","Minuten Flöte","Minuten übt"],["sammelt jeden Tag","Kastanien","Kastanien sammelt"],["läuft jeden Tag","Runden","Runden läuft"],["malt jeden Tag","kleine Bilder","Bilder malt"]]); return nq(R,{q:`${k} ${W[0]} <b>${a}</b> ${W[1]}. Wie viele ${W[2]} ${k} in <b>${d} Tagen</b>?`, ans:a*d, expl:`${d} · ${a} = ${a*d}`}, "st5|"+W[1]+a+"|"+d); }],
 [3,4,function(R,c){ const d=R.int(3,9), q=R.int(4,c.g===3?12:40), r=R.int(0,d-1), n=d*q+r; const T=R.pick([["Fische","Robben"],["Möhren","Kaninchen"],["Bananen","Affen"],["Nüsse","Eichhörnchen"],["Äpfel","Ponys"],["Salatköpfe","Schildkröten"]]); const rest=r>0&&R.chance(.6); if(!rest&&r>0) return null; return nq(R,{q:`Die Tierpflegerin verteilt <b>${n}</b> ${T[0]} gerecht an <b>${d}</b> ${T[1]}. ${rest?"Wie viele "+T[0]+" bleiben übrig?":"Wie viele bekommt jedes Tier?"}`, ans:rest?r:q, expl:`${n} : ${d} = ${q}${r?" Rest "+r:""}, denn ${d} · ${q} = ${d*q}${r?" und "+(d*q)+" + "+r+" = "+n:""}`}, "st6|"+T[0]+n+"|"+d+"|"+rest); }],
 [3,5,function(R,c){ const n=R.int(15,28), p=R.int(3,c.g===3?5:9), b=R.int(4,c.g===3?9:25)*10; const Z=R.pick(["in den Zoo","ins Museum","in den Kletterpark","zur Burg","ins Schwimmbad","auf den Bauernhof"]); return nq(R,{q:`Eine Klasse mit <b>${n}</b> Kindern fährt ${Z}. Der Eintritt kostet <b>${p} €</b> pro Kind, der Bus kostet <b>${b} €</b> für alle zusammen. Wie viel kostet der Ausflug insgesamt?`, ans:n*p+b, unit:"€", expl:`Eintritt: ${n} · ${p} € = ${n*p} €. Dazu der Bus: ${n*p} € + ${b} € = ${n*p+b} €`}, "st7|"+Z+n+"|"+p+"|"+b); }],
 [3,4,function(R,c){ const r=R.int(3,9), b=R.int(6,c.g===3?12:30), x=R.int(5,r*b-5); const W=R.pick([[`Ein Regal hat <b>${r}</b> Fächer. In jedem Fach stehen <b>${b}</b> Bücher. <b>${x}</b> Bücher sind ausgeliehen.`,"Wie viele Bücher stehen noch im Regal?","reg"],[`Der Bäcker backt <b>${r}</b> Bleche mit je <b>${b}</b> Brötchen. Bis zum Mittag verkauft er <b>${x}</b> Brötchen.`,"Wie viele Brötchen sind noch da?","bae"],[`Im Parkhaus gibt es <b>${r}</b> Etagen mit je <b>${b}</b> Plätzen. <b>${x}</b> Plätze sind besetzt.`,"Wie viele Plätze sind noch frei?","park"],[`In der Gärtnerei stehen <b>${r}</b> Reihen mit je <b>${b}</b> Tulpen. <b>${x}</b> Tulpen werden heute verkauft.`,"Wie viele Tulpen bleiben stehen?","gae"]]); return nq(R,{q:W[0]+" "+W[1], ans:r*b-x, expl:`Alle zusammen: ${r} · ${b} = ${r*b}. Dann ${r*b} − ${x} = ${r*b-x}`}, "st8|"+W[2]+r+"|"+b+"|"+x); }],
 [3,5,function(R,c){ const k=R.pick(KIDS), a=R.int(2,c.g===3?5:12), w=R.int(3,12), s=R.int(2,15)*5, P=s+a*w; const D=R.pick(["Das Fahrrad","Der Roller","Das Zelt","Der Fußball","Das Mikroskop","Die Gitarre"]); return nq(R,{q:`${D} kostet <b>${P} €</b>. ${k} hat schon <b>${s} €</b> und spart jede Woche <b>${a} €</b> dazu. Nach wie vielen Wochen reicht das Geld?`, ans:w, unit:"Wochen", expl:`Es fehlen ${P} € − ${s} € = ${P-s} €. ${P-s} : ${a} = ${w} Wochen`}, "st9|"+D+P+"|"+s+"|"+a); }],
 [3,5,function(R,c){ const L=R.int(12,c.g===3?30:90), a=R.int(3,Math.floor(L/2)), b=R.int(2,L-a-1); const W=R.pick([["Eine Wanderung","die Gruppe"],["Eine Radtour","die Familie"],["Eine Kanufahrt","die Klasse"],["Ein Staffellauf","das Team"]]); return nq(R,{q:`${W[0]} ist <b>${L} km</b> lang. Am Vormittag schafft ${W[1]} <b>${a} km</b>, am Nachmittag <b>${b} km</b>. Wie viele Kilometer fehlen noch bis zum Ziel?`, ans:L-a-b, unit:"km", expl:`Geschafft: ${a} + ${b} = ${a+b} km. Es fehlen ${L} − ${a+b} = ${L-a-b} km`}, "st10|"+W[0]+L+"|"+a+"|"+b); }],
 [3,5,function(R,c){ const T=R.pick([["Ein Elefant","Heu",R.int(8,15)*10],["Ein Panda","Bambus",R.int(10,30)],["Ein Löwe","Fleisch",R.int(5,9)],["Ein Nilpferd","Gras",R.int(4,8)*10],["Ein Gorilla","Blätter und Früchte",R.int(15,25)],["Ein Seelöwe","Fisch",R.int(5,12)]]); const wk=R.chance(.5), n=R.int(3,9); return nq(R,{q:`${T[0]} frisst am Tag ungefähr <b>${T[2]} kg</b> ${T[1]}. ${wk?"Wie viel Kilogramm sind das in einer Woche?":"Im Zoo leben <b>"+n+"</b> solche Tiere. Wie viel Kilogramm fressen sie zusammen an einem Tag?"}`, ans:T[2]*(wk?7:n), unit:"kg", expl:wk?`Eine Woche hat 7 Tage: 7 · ${T[2]} = ${T[2]*7}`:`${n} · ${T[2]} = ${T[2]*n}`}, "st11|"+T[0]+T[2]+"|"+(wk?"w":n)); }],
 [4,6,function(R,c){ const v=R.int(3,12)*20, h=R.int(1,4), half=R.chance(.5); const F=R.pick(["Ein Zug","Ein Reisebus","Ein Schiff","Ein Lastwagen"]); const vv=F==="Ein Schiff"?v/10:F==="Ein Zug"?v:v/2; if(!Number.isInteger(vv)||vv%2) return null; return nq(R,{q:`${F} fährt gleichmäßig <b>${vv} km</b> in einer Stunde. Wie weit kommt ${F==="Ein Schiff"?"es":"er"} in <b>${h}${half?",5":""} Stunden</b>?`, ans:vv*h+(half?vv/2:0), unit:"km", expl:half?`${h} Stunden: ${h} · ${vv} = ${vv*h} km. Eine halbe Stunde: ${vv/2} km. Zusammen ${vv*h+vv/2} km`:`${h} · ${vv} = ${vv*h}`}, "st12|"+F+vv+"|"+h+half); }],
 [5,6,function(R,c){ const p=R.pick([10,20,25,50,30,40]), P=R.int(2,15)*(p===25?4:10)*(R.chance(.5)?1:2); const D=R.pick(["Ein Pullover","Ein Rucksack","Ein Paar Turnschuhe","Ein Brettspiel","Ein Fahrradhelm","Eine Jacke"]); return nq(R,{q:`${D} kostet <b>${P} €</b>. Im Schlussverkauf wird der Preis um <b>${p} %</b> gesenkt. Wie viel kostet ${D.replace(/^Ein(e)? /,"").replace(/^Paar /,"das Paar ")==="Jacke"?"sie":"das"} jetzt?`.replace("kostet das jetzt","kostet es jetzt"), ans:P-P*p/100, unit:"€", expl:`${p} % von ${P} € sind ${P*p/100} €. ${P} € − ${P*p/100} € = ${P-P*p/100} €`}, "st13|"+D+P+"|"+p); }],
 [5,6,function(R,c){ const gl=R.pick([[0.2,"0,2",5],[0.25,"0,25",4],[0.5,"0,5",2]]), a=R.int(2,12); const D=R.pick(["Saft","Limonade","Tee","Suppe","Milch"]); return nq(R,{q:`<b>${a} Liter</b> ${D} werden in Becher gefüllt. In jeden Becher passen <b>${gl[1]} Liter</b>. Wie viele Becher werden voll?`, ans:a*gl[2], unit:"Becher", expl:`In 1 Liter passen ${gl[2]} Becher. ${a} · ${gl[2]} = ${a*gl[2]}`}, "st14|"+D+a+"|"+gl[1]); }],
 [4,6,function(R,c){ const l=R.int(6,30), b=R.int(4,l-1), p=R.int(3,12); const D=R.pick([["Ein Garten","Zaun"],["Ein Gehege","Zaun"],["Ein Spielfeld","Bande"],["Ein Beet","Holzrand"]]); return nq(R,{q:`${D[0]} ist <b>${l} m</b> lang und <b>${b} m</b> breit. Rundherum kommt ein ${D[1]}. Ein Meter kostet <b>${p} €</b>. Wie viel kostet der ganze ${D[1]}?`, ans:2*(l+b)*p, unit:"€", expl:`Umfang: 2 · (${l} + ${b}) = ${2*(l+b)} m. Preis: ${2*(l+b)} · ${p} € = ${2*(l+b)*p} €`}, "st15|"+D[0]+l+"|"+b+"|"+p); }],
 [4,6,function(R,c){ const a=R.int(2,6), p=R.int(2,9), n=R.int(a+1,15); if(n%a===0&&c.g>=5) return null; const D=R.pick(["Hefte","Eintrittskarten","Becher Eis","Blumentöpfe","Tüten Tierfutter","Poster"]); return nq(R,{q:`<b>${a}</b> ${D} kosten zusammen <b>${a*p} €</b>. Wie viel kosten <b>${n}</b> ${D}?`, ans:n*p, unit:"€", expl:`Erst der Preis für 1 Stück: ${a*p} € : ${a} = ${p} €. Dann ${n} · ${p} € = ${n*p} €`}, "st16|"+D+a+"|"+p+"|"+n); }],
 [5,6,function(R,c){ const f=R.pick([[1,4],[1,3],[2,5],[3,4],[1,5],[2,3],[3,8]]), n=f[1]*R.int(2,7); const W=R.pick(["kommen mit dem Fahrrad","spielen ein Instrument","haben ein Haustier","gehen in den Sportverein","essen in der Kantine"]); const not=R.chance(.5); return nq(R,{q:`In einer Klasse sind <b>${n}</b> Kinder. <b>${f[0]}/${f[1]}</b> davon ${W}. Wie viele Kinder ${not?"tun das NICHT":"sind das"}?`, ans:not?n-n/f[1]*f[0]:n/f[1]*f[0], unit:"Kinder", expl:`1/${f[1]} von ${n} ist ${n} : ${f[1]} = ${n/f[1]}. ${f[0]}/${f[1]} sind ${f[0]} · ${n/f[1]} = ${n/f[1]*f[0]}.${not?" Die anderen: "+n+" − "+(n/f[1]*f[0])+" = "+(n-n/f[1]*f[0]):""}`}, "st17|"+W+n+"|"+f.join("/")+not); }],
 [5,6,function(R,c){ const k=R.pick(KIDS), a=R.int(2,14), b=R.int(2,14), s3=a+b; const d=3-(s3%3), cc=(d===3?3:d)+3*R.int(0,3); const W=R.pick([["läuft","km"],["schwimmt","Bahnen"],["liest","Seiten"],["fährt mit dem Rad","km"]]); return nq(R,{q:`${k} ${W[0]} an drei Tagen <b>${a}</b>, <b>${b}</b> und <b>${cc}</b> ${W[1]}. Wie viele ${W[1]} sind das im Durchschnitt pro Tag?`, ans:(a+b+cc)/3, unit:W[1], expl:`Zusammen: ${a} + ${b} + ${cc} = ${a+b+cc}. Geteilt durch 3 Tage: ${(a+b+cc)/3}`}, "st18|"+W[1]+a+"|"+b+"|"+cc); }],
 [4,6,function(R,c){ const cm=R.int(2,12), k=R.pick([2,5,10,20,50]); const O=R.pick(["zwischen zwei Dörfern","vom Bahnhof zum See","von der Schule zur Burg","vom Zeltplatz zum Gipfel"]); return nq(R,{q:`Auf einer Karte ist der Weg ${O} <b>${cm} cm</b> lang. 1 cm auf der Karte ist in Wirklichkeit <b>${k} km</b>. Wie lang ist der Weg wirklich?`, ans:cm*k, unit:"km", expl:`${cm} · ${k} km = ${cm*k} km`}, "st19|"+O+cm+"|"+k); }]
]);
more("m_story", 4, story);

/* ---------- Brüche als Balken ---------- */
function bar(n,d,col){ const W=280, w=W/d; let s=`<svg viewBox="0 0 ${W+8} 64" width="300" style="display:block;margin:6px auto;max-width:100%">`; for(let i=0;i<d;i++) s+=`<rect x="${4+i*w}" y="6" width="${w}" height="52" fill="${i<n?col:"#FFFFFF"}" stroke="#2B3440" stroke-width="2.5"/>`; return s+"</svg>"; }
more("m_fracvis", 6, function(R,c){ const d=R.pick(c.g===3?[2,3,4,5,6,8]:[3,4,5,6,7,8,9,10,12]), n=R.int(1,d-1), col=R.pick(["#E8553D","#2F86D6","#37A75A","#8E5CC2","#E09A1F"]); const t=R.int(0,2);
  if(t===0) return choiceQ(R, "Welcher Bruch des Balkens ist bunt?", n+"/"+d, uniq([(d-n)+"/"+d, n+"/"+(d+1), d+"/"+n, n+"/"+(d-n||d+2), (n+1)+"/"+d]).filter(x=>x!==n+"/"+d), {show:bar(n,d,col), cols:2, expl:`Der Balken hat ${d} gleiche Teile (unten). ${n} davon sind bunt (oben): ${n}/${d}`, key:"bar|"+n+"/"+d});
  if(t===1) return choiceQ(R, "Welcher Bruch des Balkens ist weiß?", (d-n)+"/"+d, uniq([n+"/"+d, (d-n)+"/"+(d+1), d+"/"+(d-n), (d-n+1)+"/"+d]).filter(x=>x!==(d-n)+"/"+d), {show:bar(n,d,col), cols:2, expl:`${d} Teile, ${d-n} davon sind weiß: ${d-n}/${d}`, key:"bar1|"+n+"/"+d});
  return nq(R,{q:`Wie viele Teile fehlen noch, bis der ganze Balken bunt ist?`, show:bar(n,d,col), ans:d-n, unit:"Teile", expl:`${n}/${d} sind bunt. Ein Ganzes sind ${d}/${d}. Es fehlen ${d-n} Teile.`}, "bar2|"+n+"/"+d); }, 3, 5);

/* ---------- Gerade und ungerade ---------- */
more("m_evenodd", 6, function(R,c){ const mx=c.g===2?100:1000; const t=R.int(0,3); const ev=()=>R.int(1,mx/2)*2, od=()=>R.int(0,mx/2-1)*2+1;
  if(t===0){ const want=R.chance(.5), r=want?ev():od(), w=uniq([0,0,0,0,0].map(()=>want?od():ev())).slice(0,3); if(w.length<3) return null; return choiceQ(R, `Welche Zahl ist <b>${want?"gerade":"ungerade"}</b>?`, String(r), w.map(String), {cols:2, expl:"Schau nur auf die letzte Ziffer: 0, 2, 4, 6, 8 ist gerade. 1, 3, 5, 7, 9 ist ungerade.", key:"eo|"+r+"|"+w.slice().sort().join(",")}); }
  if(t===1){ const E=uniq([0,0,0,0,0,0].map(ev)), O=uniq([0,0,0,0,0,0].map(od)); if(E.length<3||O.length<3) return null; return sortTask("Gerade oder ungerade? Sortiere die Zahlen.", {"gerade":E.map(String),"ungerade":O.map(String)}, R, 3, ["#2F6DB3","#C25B1E"]); }
  if(t===2){ const n=R.int(3,mx-3); const want=R.chance(.5); const r=n%2===(want?0:1)?n+2:n+1; return nq(R,{q:`Welche ist die nächste <b>${want?"gerade":"ungerade"}</b> Zahl nach <b>${n}</b>?`, ans:r, expl:`Nach ${n} kommt ${n+1}${r===n+2?", dann "+(n+2):""}. ${r} endet auf ${r%10}, also ${want?"gerade":"ungerade"}.`}, "eo2|"+n+want); }
  const a=R.int(2,mx/2), b=R.int(2,mx/2); const s=a+b; return {kind:"choice", q:`Ist das Ergebnis gerade oder ungerade? Du musst nicht ausrechnen.`, show:mid(`${a} + ${b}`), opts:["gerade","ungerade"], ans:s%2?"ungerade":"gerade", cols:2, expl:"gerade + gerade = gerade, ungerade + ungerade = gerade, gerade + ungerade = ungerade. Schau nur auf die letzten Ziffern.", key:"eo3|"+a+"|"+b}; });

/* ---------- Winkel ---------- */
more("m_angle", 6, function(R,c){ const t=R.int(0,3);
  if(t===0){ const a=R.pick([R.int(5,89),R.int(91,179),R.int(181,355),90,180]); const art=a<90?"spitzer Winkel":a===90?"rechter Winkel":a<180?"stumpfer Winkel":a===180?"gestreckter Winkel":"überstumpfer Winkel"; return {kind:"choice", q:`Ein Winkel ist <b>${a}°</b> groß. Welche Art von Winkel ist das?`, opts:["spitzer Winkel","rechter Winkel","stumpfer Winkel","gestreckter Winkel","überstumpfer Winkel"].filter(x=>x===art||c.g===6||!/über|gestreckt/.test(x)||a>=180), ans:art, cols:1, expl:"spitz: kleiner als 90°. recht: genau 90°. stumpf: zwischen 90° und 180°. gestreckt: genau 180°. überstumpf: größer als 180°.", key:"ang|"+a}; }
  if(t===1){ const a=R.int(20,110), b=R.int(20,150-a); return nq(R,{q:`In einem Dreieck sind zwei Winkel <b>${a}°</b> und <b>${b}°</b> groß. Wie groß ist der dritte Winkel?`, ans:180-a-b, unit:"°", expl:`Alle drei Winkel im Dreieck ergeben zusammen 180°. 180° − ${a}° − ${b}° = ${180-a-b}°`}, "ang1|"+a+"|"+b); }
  if(t===2){ const a=R.int(12,168); return nq(R,{q:`Zwei Winkel liegen nebeneinander an einer Geraden. Einer ist <b>${a}°</b> groß. Wie groß ist der andere?`, ans:180-a, unit:"°", expl:`Zusammen bilden sie einen gestreckten Winkel: 180° − ${a}° = ${180-a}°`}, "ang2|"+a); }
  const h=R.int(1,11); const a=h<=6?h*30:(12-h)*30; return nq(R,{q:`Es ist genau <b>${h} Uhr</b>. Wie groß ist der kleinere Winkel zwischen den beiden Zeigern?`, ans:a, unit:"°", expl:`Der volle Kreis hat 360°. Zwischen zwei Stunden liegen 360° : 12 = 30°. ${h<=6?h:12-h} · 30° = ${a}°`}, "ang3|"+h); });

/* ---------- Potenzen und Quadratzahlen ---------- */
const HOCH=["⁰","¹","²","³","⁴","⁵","⁶"];
more("m_powers", 6, function(R,c){ const t=R.int(0,4);
  if(t===0){ const b=R.int(2,9), e=R.int(2,b<=3?5:b<=5?4:3); return choiceQ(R, "Wie schreibt man das kürzer als Potenz?", b+HOCH[e], [e+HOCH[Math.min(6,b)], b+HOCH[e+1], b+HOCH[e-1]||b+"¹", (b*e)+""], {show:mid(Array(e).fill(b).join(" · ")), cols:2, expl:`${b} steht ${e}-mal als Faktor da: ${b}${HOCH[e]}`, key:"pow|"+b+"|"+e}); }
  if(t===1){ const n=R.int(2,c.g===5?12:20); return nq(R,{q:`Wie viel ist <b>${n}²</b>?`, ans:n*n, extra:[2*n,n*n+n,n*n-n], expl:`${n}² = ${n} · ${n} = ${n*n}`}, "pow1|"+n); }
  if(t===2){ const n=R.int(2,c.g===5?10:15), sq=n*n; const w=uniq([sq+1,sq-1,sq+n,sq-2,sq+2,n*(n+1)]).filter(x=>Math.sqrt(x)%1!==0).slice(0,3); return choiceQ(R, "Welche Zahl ist eine Quadratzahl?", String(sq), w.map(String), {cols:2, expl:`${sq} = ${n} · ${n}. Eine Quadratzahl entsteht, wenn man eine Zahl mit sich selbst malnimmt.`, key:"pow2|"+sq+"|"+w.join(",")}); }
  if(t===3){ const e=R.int(2,6); return nq(R,{q:`Wie viel ist <b>10${HOCH[e]}</b>?`, ans:Math.pow(10,e), extra:[10*e,Math.pow(10,e-1),Math.pow(10,e+1)], expl:`10${HOCH[e]} ist eine 1 mit ${e} Nullen: ${fmtNum(Math.pow(10,e))}`}, "pow3|"+e); }
  const n=R.int(2,c.g===5?10:15); return nq(R,{q:`Welche Zahl ergibt mit sich selbst malgenommen <b>${n*n}</b>?`, ans:n, expl:`${n} · ${n} = ${n*n}. Man sagt auch: Die Wurzel aus ${n*n} ist ${n}.`}, "pow4|"+n); });

/* ---------- Kombinieren und Abzählen ---------- */
const KOMBI=[["T-Shirts","Hosen","Outfits kann man daraus zusammenstellen"],["Eissorten","Soßen","verschiedene Eisbecher (eine Sorte, eine Soße) gibt es"],["Brotsorten","Beläge","verschiedene belegte Brote gibt es"],["Mützen","Schals","Kombinationen aus Mütze und Schal gibt es"],["Vorspeisen","Hauptgerichte","verschiedene Menüs gibt es"],["Wege von A nach B","Wege von B nach C","verschiedene Wege von A über B nach C gibt es"],["Papierfarben","Stiftfarben","verschiedene Karten (ein Papier, ein Stift) kann man gestalten"],["Pizzaböden","Beläge","verschiedene Pizzen (ein Boden, ein Belag) gibt es"]];
more("m_combi", 8, function(R,c){ const t=R.int(0,4);
  if(t<=1){ const K=R.pick(KOMBI), a=R.int(2,c.g===4?5:9), b=R.int(2,c.g===4?5:9); return nq(R,{q:`Es gibt <b>${a}</b> ${K[0]} und <b>${b}</b> ${K[1]}. Wie viele ${K[2]}?`, ans:a*b, extra:[a+b,a*b-1,a*b+a], expl:`Jede der ${a} Möglichkeiten passt zu jeder der ${b} anderen: ${a} · ${b} = ${a*b}`}, "kom|"+K[0]+a+"|"+b); }
  if(t===2){ const n=R.int(3,c.g===4?6:12); const W=R.pick([["Kinder","Jedes Kind gibt jedem anderen Kind einmal die Hand. Wie oft werden Hände geschüttelt?"],["Mannschaften","Jede Mannschaft spielt einmal gegen jede andere. Wie viele Spiele gibt es?"],["Freunde","Jeder stößt mit jedem einmal an. Wie oft klingen die Gläser?"],["Dörfer","Jedes Dorf soll mit jedem anderen durch einen eigenen Weg verbunden werden. Wie viele Wege braucht man?"]]); return nq(R,{q:`<b>${n} ${W[0]}</b>: ${W[1]}`, ans:n*(n-1)/2, extra:[n*(n-1),n*n,n*2], expl:`Jeder der ${n} hat ${n-1} Partner: ${n} · ${n-1} = ${n*(n-1)}. Dabei wurde jedes Paar doppelt gezählt, also geteilt durch 2: ${n*(n-1)/2}`}, "kom2|"+W[0]+n); }
  if(t===3){ const n=R.int(3,c.g===4?4:6); const zs=R.sample([1,2,3,4,5,6,7,8,9],n).sort(); return nq(R,{q:`Du hast die Ziffernkarten <b>${zs.join(", ")}</b>. Wie viele verschiedene zweistellige Zahlen kannst du legen? Jede Karte gibt es nur einmal.`, ans:n*(n-1), extra:[n*n,n*2,n*(n-1)/2], expl:`Für die Zehner gibt es ${n} Karten, für die Einer bleiben noch ${n-1}: ${n} · ${n-1} = ${n*(n-1)}`}, "kom3|"+zs.join("")); }
  const n=R.int(3,c.g===4?3:5), f=[0,1,2,6,24,120][n]; const W=R.pick(["Kinder stellen sich in einer Reihe auf","Bücher werden nebeneinander ins Regal gestellt","Tiere laufen hintereinander durch ein Tor","verschiedenfarbige Perlen werden auf eine Schnur gefädelt"]); return nq(R,{q:`<b>${n}</b> ${W}. Wie viele verschiedene Reihenfolgen gibt es?`, ans:f, extra:[n*n,n*2,n*(n-1)], expl:`Für den ersten Platz gibt es ${n} Möglichkeiten, für den nächsten eine weniger und so weiter: ${Array.from({length:n},(_,i)=>n-i).join(" · ")} = ${f}`}, "kom4|"+W+n); });
});
