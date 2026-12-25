/* Stimmhilfe: Zeichnungen und Erklärtexte. Alle Bilder sind selbst gezeichnet (SVG). */
const BILD={
  /* Saiten eines Tons von vorn: welche klingt, wo die Keile stecken. klingt = Nummer der Saite oder "alle" */
  saiten(n,klingt){ const X=n===1?[100]:n===2?[76,124]:[60,100,140], W=[]; if(klingt!=="alle"&&n>1){ if(n===2) W.push(klingt===0?138:62); else if(klingt===1) W.push(46,154); else W.push(klingt===0?120:80); }
    const keil=x=>`<path d="M${x-9} 92h18l-5 58h-8z" fill="var(--filz)"/><path d="M${x-9} 92h18" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
    return `<svg viewBox="24 8 152 196" class="bild" role="img" aria-label="${klingt==="alle"?"Alle Saiten klingen, kein Keil":(n===1?"Eine Saite":["linke","mittlere","rechte"][n===2&&klingt===1?2:klingt]+" Saite klingt, die anderen sind gedämpft")}">
      ${X.map((x,i)=>{ const an=klingt==="alle"||klingt===i; return `<circle cx="${x}" cy="${26+i*10}" r="9" fill="var(--messing)" opacity="${an?1:.35}"/><rect x="${x-3.5}" y="${22.5+i*10}" width="7" height="7" fill="var(--lack)" opacity=".75"/><path d="M${x} ${35+i*10}V200" stroke="${an?"var(--ton)":"var(--aus)"}" stroke-width="${an?4.5:3}"/>${an?`<path d="M${x-9} 160q-5 12 0 24M${x+9} 160q5 12 0 24" stroke="var(--ton)" stroke-width="2.5" fill="none" stroke-linecap="round"/>`:""}`; }).join("")}
      ${W.map(keil).join("")}</svg>`; },
  /* Hammer auf dem Wirbel, Klavier von vorn */
  hammer(){ return `<svg viewBox="0 0 300 230" class="bild breit" role="img" aria-label="Stimmhammer steht fast senkrecht auf dem Wirbel. Nach rechts wird der Ton höher, nach links tiefer.">
      <rect x="14" y="140" width="272" height="76" rx="8" fill="var(--gus)"/>${[60,95,130,205,240].map((x,i)=>`<circle cx="${x}" cy="${168+i%2*14}" r="8" fill="var(--messing)" opacity=".45"/>`).join("")}
      <g transform="rotate(10 166 172)"><rect x="157" y="30" width="18" height="78" rx="9" fill="var(--holz)"/><rect x="162" y="104" width="8" height="60" fill="#aeb6c2"/><circle cx="166" cy="172" r="15" fill="#aeb6c2"/><circle cx="166" cy="172" r="7" fill="var(--messing)"/></g>
      <path d="M205 40q34 14 44 46" fill="none" stroke="var(--rot)" stroke-width="5" stroke-linecap="round"/><path d="M238 80l13 10 5-16" fill="none" stroke="var(--rot)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M146 32q-40 8-58 44" fill="none" stroke="var(--blau)" stroke-width="5" stroke-linecap="round"/><path d="M83 60l3 18 16-8" fill="none" stroke="var(--blau)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="288" y="30" text-anchor="end" fill="var(--rot)">rechts: höher</text><text x="12" y="30" fill="var(--blau)">links: tiefer</text></svg>`; }
};
const TEXT={
  werkzeug:[
    ["Stimmhammer","Ein Hebel mit Einsatz, der genau auf die Wirbel passt. Schau zuerst auf deine Wirbel: Bei neueren Klavieren passt ein Sterneinsatz für etwa 7 mm, sehr alte Wirbel sind manchmal dünner oder rechteckig. Ein Satz mit mehreren Einsätzen ist für ein altes Klavier die sichere Wahl und kostet etwa 70 €. Eine Zange oder eine Nuss aus dem Werkzeugkasten beschädigt die Wirbel."],
    ["Zwei bis vier Stimmkeile","Aus Gummi oder Filz. Sie dämpfen die Nachbarsaiten, damit immer nur eine Saite klingt."],
    ["Klemmdämpfer (Papps-Zange)","Für die hohen Töne im Klavier. Dort ist zwischen den Hämmern kein Platz für einen Keil."],
    ["Gute Lampe und Schraubendreher","Um die Wirbel sicher zu finden und die Verkleidung abzunehmen."],
    ["Schutzbrille","Eine Saite kann reißen und schlägt dann zurück. Trag die Brille, und halte das Gesicht nicht über die Saiten."]],
  griff:[
    ["Deckel und Front öffnen","Klavierdeckel hochklappen. Die obere Frontplatte wird meist von zwei Riegeln innen gehalten. Oben siehst du dann die Wirbel, darunter die Saiten."],
    ["Den richtigen Wirbel finden","Zupf die Saite an und folge ihr mit dem Finger nach oben bis zum Wirbel. Ein Dreh am falschen Wirbel ist der häufigste Grund für gerissene Saiten."],
    ["Hammer ganz aufstecken","Er muss bis zum Anschlag sitzen und fast senkrecht nach oben zeigen, etwa wie ein Uhrzeiger auf 12 bis 1 Uhr. Stütz den Unterarm ab."],
    ["Zuerst ein Haar tiefer","Dreh zu Beginn ganz leicht nach links, bis der Ton sinkt. So weißt du, dass es der richtige Wirbel ist, und eine festsitzende Saite löst sich sanft."],
    ["Dann winzig nach rechts","Drehen, nicht biegen. Die Griffspitze bewegt sich nur wenige Millimeter. Schlag dabei die Taste immer wieder an, damit du jede Änderung hörst."],
    ["Den Wirbel setzen","Geh eine Spur über das Ziel und lass den Ton dann mit leichtem Druck nach links auf das Ziel sinken. So bleibt keine Spannung im Wirbel."],
    ["Dreimal kräftig anschlagen","Bleibt der Ton stehen, hält die Saite. Sinkt er, noch einmal setzen."]],
  sicht:[
    ["rost","Rost an Saiten oder Wirbeln","Braune, raue Stellen, vor allem oben an den Windungen"],
    ["alt","Seit über 10 Jahren nicht gestimmt, oder du weißt es nicht","Alte Saiten vertragen weniger"],
    ["locker","Wirbel lassen sich fast ohne Kraft drehen","Oder Töne sacken wenige Tage nach dem Stimmen wieder ab"],
    ["riss","Riss in der Gussplatte, im Steg oder im Stimmstock","Die Gussplatte ist der große Metallrahmen"],
    ["fehlt","Saiten fehlen oder sind geflickt",""],
    ["gedreht","Es wurde schon an Wirbeln gedreht","Dann misst die App jede Taste einzeln"],
    ["daempfer","Die Filzdämpfer sind abgenutzt","Töne klingen nach, wenn du die Taste loslässt"]]
};
