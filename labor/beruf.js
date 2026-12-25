/* Labor: Fachrichtungen. Gemeinsame Helfer, alles auf Deutsch und Französisch.
   Themen stehen in beruf-<name>.js, Versuche in beruf-versuche.js und beruf-versuche2.js.
   g = Gruppe auf der Seite „Berufe“ (BERUFG).
   Wer eine Richtung im Profil hat, sieht die Fächer aus LYCEE.richtungen[].fach. Reinschnuppern kann jeder über Labor > Berufe.
   Alle Aufgaben sind selbst geschrieben. Zahlen sind Übungswerte. Quellen für Vorschriften: siehe README, „Fachrichtungen“. */
const BERUFG={t:["Technik","Technique"],h:["Handwerk","Artisanat"]};
const BERUF=[
  {id:"el",g:"t",f:"fe",sy:"plugs",de:"Elektro",fr:"Électricité",ud:"Strom, Leitungen, Schutz, Energie",uf:"Courant, câbles, protection, énergie",wd:"Elektriker (DAP), Techniker Elektrotechnik (DT), Smart Buildings (DT)",wf:"Électricien (DAP), technicien en électrotechnique (DT), smart buildings (DT)"},
  {id:"if",g:"t",f:"fi",sy:"desktop",de:"Informatik",fr:"Informatique",ud:"Netze, Programme, Daten, Sicherheit",uf:"Réseaux, programmes, données, sécurité",wd:"Informatiker (DAP), Techniker Informatik (DT), Sektion Informatik (GIN)",wf:"Informaticien qualifié (DAP), technicien en informatique (DT), section informatique (GIN)"},
  {id:"bt",g:"t",f:"fb",sy:"crane",de:"Bau",fr:"Construction",ud:"Pläne, Beton, Statik, Wärme",uf:"Plans, béton, statique, isolation",wd:"Maurer und Bauzeichner (DAP), Techniker Bau (DT Génie civil), Sektion Architektur (GA3D), Vorstufe zum Bauingenieur",wf:"Maçon et dessinateur en bâtiment (DAP), technicien en génie civil (DT), section architecture (GA3D), première étape vers l'ingénieur civil"},
  {id:"mt",g:"t",f:"fm",sy:"gear",de:"Mechanik",fr:"Mécanique",ud:"Zeichnung, Getriebe, Hydraulik, Steuerung",uf:"Dessin, engrenages, hydraulique, automatisme",wd:"Mechaniker (DAP), Techniker Mechanik (DT), Sektion Ingenieurwesen (GIG)",wf:"Mécanicien (DAP), technicien en mécanique (DT), section ingénierie (GIG)"},
  {id:"mk",g:"t",f:"fk",sy:"robot",de:"Mechatronik",fr:"Mécatronique",ud:"Sensoren, Roboter, SPS, Fehlersuche",uf:"Capteurs, robots, API, dépannage",wd:"Mechatroniker (DAP), Techniker Mechatronik (DT)",wf:"Mécatronicien (DAP), technicien en mécatronique (DT)"},
  {id:"hs",g:"h",f:"fh",sy:"pipe-wrench",de:"Heizung und Sanitär",fr:"Chauffage et sanitaire",ud:"Wasser, Heizung, Wärmepumpe",uf:"Eau, chauffage, pompe à chaleur",wd:"Installateur Heizung-Sanitär (CCP, DAP), Mechatroniker für Kältetechnik (DAP)",wf:"Installateur chauffage-sanitaire (CCP, DAP), mécatronicien en techniques de réfrigération (DAP)"},
  {id:"kf",g:"h",f:"fa",sy:"car",de:"Auto",fr:"Automobile",ud:"Motor, Bremsen, Diagnose, Elektroauto",uf:"Moteur, freins, diagnostic, électrique",wd:"Assistent Automechanik (CCP), Auto- und Motorradmechatroniker (DAP), Techniker Automechatronik (DT)",wf:"Assistant en mécanique automobile (CCP), mécatronicien d'autos et de motos (DAP), mécatronique d'automobiles (DT)"},
  {id:"ho",g:"h",f:"fo",sy:"hammer",de:"Holz",fr:"Bois",ud:"Zuschnitt, Verbindungen, Dach, Treppe",uf:"Débit, assemblages, toit, escalier",wd:"Schreiner und Zimmerer (DAP)",wf:"Menuisier, menuisier-ébéniste et charpentier (DAP)"}
];
/* Fragenbank in zwei Sprachen, immer zwei Zeilen: „Stufe|Frage|richtig|falsch|falsch|falsch|Erklärung“ (deutsch), dann „f|…“ (französisch).
   Stufe 0 bis 3: Die Frage erscheint, sobald das Thema so weit gefüllt ist. */
function bank2(s){ const L=s.trim().split("\n").map(l=>l.split("|")), o=[]; for(let i=0;i<L.length;i+=2){ const d=L[i], f=L[i+1]; if(d.length!==7||!f||f.length!==7||f[0]!=="f"||!/^[0-3]$/.test(d[0])) throw new Error("Bank: "+d.join("|")); o.push({lv:+d[0],de:d.slice(1),fr:f.slice(1)}); } return o; }
/* Thema einer Fachrichtung. L: [[Gewicht,Funktion,Stufe ab,Stufe bis],…], bank: Text für bank2 */
function beruf(s,id,sy,de,fr,y,thd,thf,L,bank){ const B=bank2(bank), f=BERUF.find(b=>b.id===s).f;
  const frage=(R,c)=>{ const b=R.pick(B.filter(x=>x.lv<=c.lv))[c.L==="fr"?"fr":"de"]; return mc(R,b[0],b[1],b.slice(2,5),{ex:[b[5]]}); };
  const alle=[[Math.max(2,L.reduce((a,x)=>a+x[0],0)*.45),frage],...L];
  topic({id:s+"_"+id,sy,de,fr,f,s,y,beruf:true,B,L:alle,th:c=>T(c,thd,thf),gen:(R,c)=>{ const K=alle.filter(x=>c.lv>=(x[2]||0)&&c.lv<=(x[3]===undefined?3:x[3])); let r=R()*K.reduce((a,x)=>a+x[0],0); for(const x of K){ r-=x[0]; if(r<0) return x[1](R,c); } return K[0][1](R,c); }}); }
/* Einheit für den Formelsatz */
const UE=u=>{ if(!u) return ""; if(u==="%") return "\\,\\%"; if(u==="°") return "^\\circ"; const m=u.replace(/Ω/g,"}\\Omega\\text{").replace(/²/g,"}^2\\text{").replace(/³/g,"}^3\\text{"); return "\\,"+`\\text{${m}}`.replace(/\\text\{\}/g,""); };
/* Zeile im Rechenweg: „Text $Formel=Zahlen=Ergebnis Einheit$“ */
function Z(t,form,eins,x,p,u){ const a=rnd(x,p); return (t?t+" ":"")+`$${form?form+"=":""}${eins}${Math.abs(a-x)<=1e-9*Math.max(1,Math.abs(x))?"=":"\\approx "}${N(a,p)}${u==="€"?"$ €":UE(u)+"$"}`; }
/* Rechenaufgabe, bei Bedarf mit Rundung auf p Stellen */
const STEL=[["","",""],["eine Stelle","une décimale"],["zwei Stellen","deux décimales"],["drei Stellen","trois décimales"]];
function gr(c,q,x,p,unit,ex,o={}){ const a=rnd(x,p), genau=Math.abs(a-x)<=1e-9*Math.max(1,Math.abs(x)); const r=genau?"":" "+(p?T(c,`Runde auf ${STEL[p][0]} nach dem Komma.`,`Arrondis à ${STEL[p][1]}.`):T(c,"Runde auf eine ganze Zahl.","Arrondis à l'unité.")); return num(q+r,a,{unit,ex,...(genau?{}:{tol:.6*10**-p}),...o}); }
/* Zuordnen: L = [[deutsch A, deutsch B, französisch A, französisch B],…], Frage nach B zu A */
function paar(R,c,L,qd,qf,ex){ const x=R.pick(L), i=c.L==="fr"?2:0, w=uniq(L.map(z=>z[i+1])).filter(z=>z!==x[i+1]); return mc(R,(i?qf:qd)(x[i]),x[i+1],R.sample(w,3),{ex:ex?[ex(x,i)]:[`${x[i]}: ${x[i+1]}`]}); }
/* ---------- kleine Zeichnungen: Linien in Textfarbe, Betontes (class f) in der Farbe des Fachs ---------- */
const BZ=(()=>{
  const W=(h,s,l)=>`<svg class="bz" viewBox="0 0 340 ${h}" role="img" aria-label="${l}">${s}</svg>`, t=(x,y,s,a="middle")=>`<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`, l=(...p)=>`<polyline points="${p.join(" ")}"/>`, r=(x,y,w,h,k="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${k?` class="${k}"`:""}/>`, o=(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${q}"/>`;
  const pf=(x,y,len)=>`<g class="f">${l(x,y-len,x,y-10)}<polygon points="${x-6},${y-12} ${x+6},${y-12} ${x},${y}"/></g>`;
  const q=(u,y0,y1)=>{ const m=(y0+y1)/2; return l(20,m-16,20,y0)+l(20,m+16,20,y1)+o(20,m,16)+t(20,m+5,"U")+t(42,m+5,u,"start"); };
  const rad=(x,ra,z,n)=>{ let d=""; const k=Math.max(8,Math.round(z/2)), h=4; for(let i=0;i<k;i++){ const w=2*Math.PI*i/k, e=Math.PI/k; [[-.62,-h],[-.34,h],[.34,h],[.62,-h]].forEach(([p,g])=>{ d+=`${(x+Math.cos(w+p*e)*(ra+g)).toFixed(1)},${(66+Math.sin(w+p*e)*(ra+g)).toFixed(1)} `; }); } return `<polygon points="${d}"${n===1?' class="f"':""}/>`+o(x,66,4)+t(x,146,`z${n} = ${z}`); };
  return {
    reihe(u,R){ const n=R.length, b=230/n; return W(150,q(u,30,130)+l(20,30,74,30)+R.map((x,i)=>{ const x0=74+i*b, w=b-24; return r(x0,20,w,20,"f")+t(x0+w/2,13,`R${n>1?i+1:""}`)+t(x0+w/2,60,x)+l(x0+w,30,x0+b,30); }).join("")+l(300,30,320,30,320,130,20,130),"Reihenschaltung, circuit en série"); },
    parallel(u,R){ const e=125+(R.length-1)*80; return W(150,q(u,20,130)+l(20,20,e,20)+l(20,130,e,130)+R.map((x,i)=>{ const x0=125+i*80; return l(x0,20,x0,50)+r(x0-10,50,20,50,"f")+l(x0,100,x0,130)+t(x0+15,72,`R${i+1}`,"start")+t(x0+15,90,x,"start"); }).join(""),"Parallelschaltung, circuit en parallèle"); },
    gemischt(u,R){ return W(160,q(u,30,145)+l(20,30,85,30)+r(85,20,60,20,"f")+t(115,13,"R1")+t(115,58,R[0])+l(145,30,265,30,265,60)+l(185,30,185,60)+r(175,60,20,45,"f")+l(185,105,185,145)+t(200,80,"R2","start")+t(200,97,R[1],"start")+r(255,60,20,45,"f")+l(265,105,265,145,20,145)+t(280,80,"R3","start")+t(280,97,R[2],"start"),"Gemischte Schaltung, circuit mixte"); },
    /* Träger der Länge L: Einzellast F an der Stelle a, oder Streckenlast gl, oder links eingespannt (krag) mit Last am Ende */
    balken(L,a,F,gl,krag){ const x0=44, x1=296, X=v=>x0+(x1-x0)*v/L, lager=x=>`<polygon points="${x},68 ${x-10},86 ${x+10},86"/>`, mass=(p,s,w)=>l(p,108,s,108)+l(p,102,p,114)+l(s,102,s,114)+t((p+s)/2,130,`${G(w)} m`);
      return W(138,r(x0-(krag?0:8),58,x1-x0+(krag?0:16),10,"f")+(krag?l(x0,38,x0,92)+[44,58,72,86].map(y=>l(x0,y,x0-12,y+8)).join(""):lager(x0)+lager(x1)+t(x0-24,84,"A")+t(x1+24,84,"B"))+(gl?l(x0,28,x1,28)+[0,1,2,3,4,5,6].map(i=>pf(X(L*i/6),58,30)).join("")+t(170,18,gl):pf(X(a),58,36)+t(Math.min(X(a),310),16,F))+(krag||gl||a*2===L?mass(x0,x1,L):mass(x0,X(a),a)+mass(X(a),x1,L-a)),"Träger mit Last, poutre chargée"); },
    /* Wechselschaltung: a und b = Schalterstellung (0 oben, 1 unten) */
    wechsel(a,b){ return W(118,t(16,35,"L","start")+l(30,30,80,30)+o(80,30,3.5)+o(125,15,3.5)+o(125,45,3.5)+o(195,15,3.5)+o(195,45,3.5)+o(240,30,3.5)+`<g class="f">${l(80,30,125,a?45:15)}${l(240,30,195,b?45:15)}</g>`+l(125,15,195,15)+l(125,45,195,45)+l(240,30,285,30)+o(300,30,15)+l(289,19,311,41)+l(311,19,289,41)+l(300,45,300,100,30,100)+t(16,105,"N","start")+t(100,74,"S1")+t(222,74,"S2"),"Wechselschaltung, montage va-et-vient"); },
    zahn(z1,z2){ const k=Math.min(56/Math.max(z1,z2),150/(z1+z2)), a=z1*k, b=z2*k; return W(152,rad(170-b,a,z1,1)+rad(170+a,b,z2,2),"Zwei Zahnräder, deux roues dentées"); },
    tabelle(L){ const w=L[0].map((_,i)=>Math.max(...L.map(z=>String(z[i]).length))); return L.map((z,k)=>z.map((x,i)=>String(x).padEnd(w[i])).join("  ").trimEnd()+(k?"":"\n"+w.map(n=>"-".repeat(n)).join("  "))).join("\n"); }
  }; })();
