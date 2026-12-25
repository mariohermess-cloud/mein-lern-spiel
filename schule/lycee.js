/* Lycée: Klassen, Zweige und Fachrichtungen, eine Liste für alle (Lern-Zoo und Labor).
   Klasse als Zahl: 7 = 7e, 8 = 6e, 9 = 5e, 10 = 4e, 11 = 3e, 12 = 2e, 13 = 1re. y = [von, bis].
   Neuer Zweig oder neue Fachrichtung: hier eintragen. „Person hinzufügen“, Elternbereich und Labor fragen dann von selbst danach
   und speichern am Labor-Profil p.st (Zweig) und p.r (Fachrichtung). */
const LYCEE={
  kl:{7:"7e",8:"6e",9:"5e",10:"4e",11:"3e",12:"2e",13:"1re"},
  zweige:[{id:"C",n:"Classique",u:"ESC, lycée classique",y:[7,13]},{id:"G",n:"Général",u:"ESG, lycée général",y:[7,13]},{id:"B",n:"Beruf",u:"Techniker (DT), Lehre (DAP, CCP)",y:[10,13]}],
  /* freiwillig; fach = Fächer im Labor, die nur mit dieser Richtung im Lernplan stehen (labor/beruf.js) */
  richtungen:[
    {id:"el",n:"Elektro",u:"Elektriker, Techniker Elektrotechnik",st:["G","B"],y:[10,13],fach:["el"]},
    {id:"if",n:"Informatik",u:"Informatiker, Techniker, Sektion GIN",st:["G","B"],y:[10,13],fach:["if"]},
    {id:"bt",n:"Bau",u:"Maurer, Bauzeichner, Techniker Bau, Sektion GA3D",st:["G","B"],y:[10,13],fach:["bt"]},
    {id:"mt",n:"Mechanik",u:"Mechaniker, Techniker Mechanik, Sektion GIG",st:["G","B"],y:[10,13],fach:["mt"]},
    {id:"mk",n:"Mechatronik",u:"Mechatroniker, Techniker Mechatronik",st:["G","B"],y:[10,13],fach:["mk"]},
    {id:"hs",n:"Heizung und Sanitär",u:"Installateur, Kältetechnik",st:["B"],y:[10,13],fach:["hs"]},
    {id:"kf",n:"Auto",u:"Automechaniker, Techniker Automechatronik",st:["G","B"],y:[10,13],fach:["kf"]},
    {id:"ho",n:"Holz",u:"Schreiner, Zimmerer",st:["B"],y:[10,13],fach:["ho"]},
    {id:"pf",n:"Pflege",u:"Aide-soignant, Auxiliaire de vie, Sektion Gesundheit",st:["G","B"],y:[10,13],fach:["pf"]},
    {id:"so",n:"Soziales und Erziehung",u:"Erzieher, Agent socio-pédagogique, Sektion Sozialwissenschaften",st:["G","B"],y:[10,13],fach:["so"]},
    {id:"bu",n:"Büro und Buchhaltung",u:"Verwaltung und Handel, Sektion Gestion",st:["G","B"],y:[10,13],fach:["bu"]},
    {id:"vk",n:"Verkauf und Lager",u:"Verkauf, E-Commerce, Logistik",st:["G","B"],y:[10,13],fach:["vk"]}
  ]
};
const lycIn=(x,y)=>y>=x.y[0]&&y<=x.y[1];
const lycZweige=y=>LYCEE.zweige.filter(z=>lycIn(z,y)), lycRichtungen=(y,st)=>LYCEE.richtungen.filter(r=>[].concat(r.st).includes(st)&&lycIn(r,y));
/* Passen Zweig und Fachrichtung noch zur Klasse? Sonst den ersten Zweig nehmen und die Fachrichtung leeren. */
function lycPassend(p){ const Z=lycZweige(p.y); if(Z.length&&!Z.some(z=>z.id===p.st)) p.st=Z[0].id; if(p.r&&!lycRichtungen(p.y,p.st).some(r=>r.id===p.r)) p.r=null; return p; }
/* „6e Classique“, mit Fachrichtung „3e Général, Name“ */
function lycName(p){ const z=LYCEE.zweige.find(x=>x.id===p.st), r=p.r&&LYCEE.richtungen.find(x=>x.id===p.r); return `${LYCEE.kl[p.y]||""}${z?" "+z.n:""}${r?", "+r.n:""}`; }
