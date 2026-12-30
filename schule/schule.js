/* Lern-Zoo: Schule. Alles, was den Schulstoff in die App bringt.
   1) Lehrplan Luxemburg: Lernziele je Klasse 1 bis 6, verbunden mit den Fertigkeiten der App
   2) Schulpakete: Seite fotografieren oder abtippen, Thema und Lernwörter erkennen, eigene Übungen dazu
   3) Aufträge der Eltern, Prüfung mit Medaille, „So geht es“ Schritt für Schritt, Kopfrechen-Runde
   4) Lesehilfe (Silbenfarben, große Schrift) und Schmierblatt
   Das Foto und der erkannte Text werden nie gespeichert und nie verschickt. Gespeichert werden nur die
   bestätigten Lernwörter, Themen und der Zahlenraum.
   Läuft als normales Skript vor dem Hauptskript, benutzt dessen Funktionen erst zur Laufzeit. */

/* ================= 1) LEHRPLAN =================
   Lernziele nach dem „Plan d'études de l'enseignement fondamental“ (Luxemburg, 2026), in eigenen Worten zusammengefasst.
   Zyklus 2 = Klasse 1 und 2, Zyklus 3 = Klasse 3 und 4, Zyklus 4 = Klasse 5 und 6.
   [Zyklus, Fach, Lernziel, Fertigkeiten (id oder id:von-bis Klasse), "+" = weiterführend (niveau avancé)] */
const LUPLAN=[
[2,"ma","Zahlen bis 100 lesen, ordnen und in Zehner und Einer zerlegen","m_count m_tenframe m_place m_dienes m_decompose m_neighbors m_numberline m_hundert m_sortnum m_zahlwort"],
[2,"ma","Plus und Minus, auch über den Zehner","m_addsub m_double m_mauer m_kette m_rechenweg"],
[2,"ma","Malaufgaben mit 2, 5 und 10","m_tables"],
[2,"ma","Tauschaufgaben nutzen und Ergebnisse überprüfen","m_umkehr m_balance m_compare","+"],
[2,"ma","Längen, Gewichte, Liter und Geld messen und vergleichen","m_money m_einheit m_units s_messen"],
[2,"ma","Ganze und halbe Stunden ablesen","m_clock"],
[2,"ma","Wochentage und Jahreszeiten ordnen, Kalender lesen","s_kalender s_jahreszeiten m_zeitspanne"],
[2,"ma","Formen und Körper erkennen","m_shapes m_koerper"],
[2,"ma","Prüfen, ob eine Figur symmetrisch ist","m_symmetrie"],
[2,"ma","Strichlisten, Tabellen und Diagramme lesen","m_data p_beobachten p_daten"],
[2,"ma","Sicher, wahrscheinlich oder unmöglich?","a_chance"],
[2,"ma","Rechengeschichten lösen","m_story m_praxis"],
[2,"ma","Muster erkennen und fortsetzen","m_pattern m_sequence x_matrix"],
[2,"ma","Einen Weg beschreiben: links, rechts, geradeaus","x_code"],
[2,"de","Laute und Buchstaben verbinden","d_anlaut d_lueckenbuchstabe d_reim d_spiegel"],
[2,"de","Wörter und einfache Sätze flüssig lesen","d_wortbild d_detektiv d_blitz d_silben d_silbenzahl d_quatsch"],
[2,"de","Geübte Wörter richtig abschreiben und schreiben","d_diktat d_bauwort d_rechtschreibung"],
[2,"de","Kurze Texte verstehen und Angaben darin finden","d_lesen p_lesen d_geschichte"],
[2,"de","Einfache Sätze bauen, passende Wörter benutzen","d_satzbau d_artikel d_gegenteil d_oberbegriff"],
[2,"de","Erste Regeln: groß und klein, Satzzeichen, Einzahl und Mehrzahl","d_gross d_satzzeichen d_plural d_verb d_abc","+"],
[2,"fr","Einfache Wörter und Sätze verstehen (Name, Farben, Zahlen, Alltag)","f_hoer f_vokabel f_farben f_zahlen f_themes f_parler"],
[2,"lb","Alltagswörter und einfache Sätze auf Luxemburgisch verstehen","l_vokabel l_zuelen l_gruppen l_deeg"],
[2,"sa","Was Lebewesen brauchen und woran man sie erkennt","s_nahrung s_tierkinder s_tierleben s_pflanze s_lebensraum pet_wissen"],
[2,"sa","Die fünf Sinne und der Körper","s_koerper"],
[2,"sa","Veränderungen im Lauf der Jahreszeiten","s_jahreszeiten s_entwicklung"],
[2,"sa","Werkzeuge und Gegenstände benutzen und ihre Teile nennen","s_technik s_messen s_woraus"],
[2,"sa","Bekannte Orte, Regeln und der sichere Schulweg","s_welt s_verkehr s_luxkarte"],
[2,"sa","Früher und heute vergleichen","s_frueher"],
[2,"sa","Gefühle benennen, Regeln einhalten, Feste kennen","s_miteinander s_feste"],
[2,"sa","Müll trennen und Dinge wertschätzen","s_muell"],
[2,"sa","Echt oder erfunden? Bilder und Videos","s_medien p_fakt"],
[3,"ma","Zahlen bis 1.000.000 lesen und ordnen","m_place m_dienes m_compare m_numberline m_round m_sortnum m_zahlwort m_sequence"],
[3,"ma","Das ganze kleine Einmaleins und das Teilen","m_tables m_division"],
[3,"ma","Geschickt und schriftlich rechnen","m_addsub m_written m_kette m_orderops"],
[3,"ma","Fehlende Zahlen finden","m_mauer m_umkehr m_balance"],
[3,"ma","Mit Größen rechnen und die passende Einheit wählen","m_units m_einheit m_money m_clock m_zeitspanne m_thermo"],
[3,"ma","Einfache Brüche im Alltag","m_fracvis a_rezept"],
[3,"ma","Figuren spiegeln und Symmetrieachsen finden","m_symmetrie m_shapes"],
[3,"ma","Körper und ihre Netze","m_netze m_koerper"],
[3,"ma","Umfang und Flächeninhalt von Rechteck und Quadrat","m_area m_kaestchen"],
[3,"ma","Diagramme und Tabellen lesen","m_data p_daten"],
[3,"ma","Sachaufgaben Schritt für Schritt lösen","m_story m_praxis a_einkauf a_geld"],
[3,"ma","Alle Möglichkeiten finden","m_combi"],
[3,"ma","Wege auf dem Gitter mit Befehlen beschreiben","x_code a_karte"],
[3,"de","Flüssig lesen, Angaben finden und zwischen den Zeilen lesen","d_lesen p_lesen d_satzdetektiv d_blitz d_geschichte"],
[3,"de","Rechtschreibregeln anwenden","d_rechtschreibung d_luecke d_diktat d_gross"],
[3,"de","Wortarten kennen","d_wortart d_pronomen d_artikel d_plural d_steigerung"],
[3,"de","Verben in den Zeiten benutzen","d_verb d_zeitform"],
[3,"de","Satzzeichen setzen und Sätze bauen","d_satzzeichen d_satzbau d_bindewort"],
[3,"de","Wortschatz: Wortfamilien, Wortfelder, zusammengesetzte Wörter","d_wortfamilie d_wortfeld d_zusammen d_nachsilbe d_synonym d_gegenteil d_oberbegriff","+"],
[3,"fr","Wörter zu Schule, Familie, Essen und Zeit","f_vokabel f_themes f_tage f_heure f_zahlen f_farben"],
[3,"fr","Artikel und Verben in der Gegenwart","f_artikel f_verben"],
[3,"fr","Hören, sprechen und richtig schreiben","f_hoer f_sons f_parler f_diktat"],
[3,"fr","Einfache Sätze bauen und kurze Texte verstehen","f_phrase f_lecture f_negation f_prepos f_fragen"],
[3,"lb","Genauer Wortschatz, einfache Sätze lesen und verstehen","l_vokabel l_gruppen l_saetz l_geigendeel l_zuelen2 l_deeg l_verben"],
[3,"sa","Lebenszyklus von Tieren und Pflanzen","s_entwicklung s_pflanze s_tierklasse s_tierleben"],
[3,"sa","Atmen, verdauen, bewegen: so arbeitet der Körper","s_koerper"],
[3,"sa","So funktionieren Geräte: Hebel, Rad, Schraube","s_technik s_magnet"],
[3,"sa","Sich orientieren: Karte, Plan, Himmelsrichtungen","s_kompass a_karte a_fahrplan"],
[3,"sa","Luxemburg und die Nachbarländer","s_luxkarte s_eukarte s_staedte s_laender s_quiz"],
[3,"sa","Zeitleiste und Geschichte der Heimat","s_frueher s_ablauf"],
[3,"sa","Versuche planen und vermuten","p_versuch p_erklaer"],
[3,"sa","Kinderrechte, Zusammenleben und Feste","s_miteinander s_feste"],
[3,"sa","Umwelt schützen und bewusst einkaufen","s_muell s_material a_einkauf"],
[3,"sa","Gute Informationen finden","s_medien p_fakt"],
[4,"ma","Dezimalzahlen und Brüche vergleichen und umwandeln","m_decimal m_fracops m_numberline m_fracvis"],
[4,"ma","Mit ganzen Zahlen und Dezimalzahlen rechnen","m_decimal m_written m_orderops m_kette m_round"],
[4,"ma","Größen umrechnen, auch Bruchteile und Liter in cm³","m_units m_einheit m_zeitspanne"],
[4,"ma","Winkel messen und benennen","m_angle"],
[4,"ma","Fläche, Umfang und Volumen berechnen","m_area m_kaestchen m_netze"],
[4,"ma","Punkte im Koordinatengitter, verschieben und spiegeln","m_coord m_symmetrie"],
[4,"ma","Daten in Brüchen, Dezimalzahlen und Prozent lesen","m_data m_percent p_daten a_kurve"],
[4,"ma","Mittelwert berechnen und verstehen","m_mean"],
[4,"ma","Wahrscheinlichkeit als Bruch angeben","a_chance"],
[4,"ma","Aufgaben mit mehreren Schritten lösen","m_story m_praxis a_geld a_einkauf m_equation"],
[4,"ma","Maßstab und Verhältnisse","m_ratio a_rezept","+"],
[4,"ma","Teilbarkeit, Potenzen und negative Zahlen","m_divis m_powers m_negative","+"],
[4,"de","Texte verstehen, auch was nicht direkt dasteht","d_lesen p_lesen"],
[4,"de","Zeiten, Fälle und Satzglieder","d_zeitform d_faelle d_satzglieder d_passiv"],
[4,"de","Kommas, das oder dass, schwierige Wörter","d_komma d_dassdas d_rechtschreibung d_diktat d_luecke"],
[4,"de","Sätze verbinden und abwechslungsreich schreiben","d_bindewort d_synonym d_wortfeld d_bedeutung"],
[4,"de","Redewendungen und Sprachbilder","d_redewendung d_sprichwort d_stilmittel","+"],
[4,"fr","Texte verstehen und Fragen stellen","f_lecture f_fragen f_parler f_hoer"],
[4,"fr","Vergangenheit und Zukunft","f_passe f_imparfait f_futur f_verben"],
[4,"fr","Adjektive, Mehrzahl und Begleiter angleichen","f_adjektiv f_pluriel f_possessif f_negation"],
[4,"fr","Sätze richtig schreiben","f_diktat f_phrase f_prepos f_contraires f_vokabel"],
[4,"lb","Texte verstehen und Verben benutzen","l_saetz l_verben l_vokabel l_geigendeel l_zuelen2 l_gruppen"],
[4,"sa","Vielfalt der Lebewesen und ihre Lebensräume","s_tierklasse s_lebensraum s_tierleben s_tierfakt"],
[4,"sa","Atmung, Kreislauf und Verdauung","s_koerper"],
[4,"sa","Versuche durchführen und auswerten","p_versuch p_erklaer s_stoffe s_magnet"],
[4,"sa","Technik verstehen, Abläufe programmieren","s_technik x_code"],
[4,"sa","Landschaften, Karten und Länder","s_europa s_eukarte s_staedte s_luxkarte s_laender a_karte s_quiz"],
[4,"sa","Große Zeiten der Geschichte und wichtige Erfindungen","s_frueher"],
[4,"sa","Demokratie, Religionen und Zusammenleben","s_miteinander s_feste"],
[4,"sa","Energie, Rohstoffe und Umwelt","s_material s_planeten"],
[4,"sa","Medien prüfen, Falschmeldungen erkennen","s_medien p_fakt"]
];
function luCycle(g){ return Math.ceil(g/2)+1; }
function luGoals(g,sub){ const c=luCycle(g); return LUPLAN.filter(x=>x[0]===c&&(!sub||x[1]===sub)).map(x=>({sub:x[1],t:x[2],av:x[4]==="+",s:x[3].split(" ").filter(id=>SKI[id]&&g>=SKI[id].g[0]&&g<=SKI[id].g[1])})).filter(x=>x.s.length); }
function luGoalState(P,gl){ const ms=gl.s.map(id=>mast(P,id)); const n=ms.length, sure=ms.filter(m=>m.st==="sicher").length, weak=ms.filter(m=>m.st==="schwach").length, seen=ms.filter(m=>m.st!=="neu").length; return {st:sure===n?"sicher":weak?"schwach":seen?"uebt":"neu",sure,n}; }
let LUG=null, LUSUB="ma";
function planCard(P){ const c=el("div","card"); const g=LUG||(P?P.grade:1), cyc=luCycle(g);
  c.innerHTML=`<h2>🇱🇺 Schulstoff in Luxemburg</h2><p class="hint">Die Lernziele stehen im offiziellen Lehrplan, hier kurz in eigenen Worten. Dazu die Übungen der App. ${cyc<=2?"Der neue Plan gilt für diese Klasse seit September 2026.":"Für diese Klasse gilt der neue Plan ab September 2027, bis dahin arbeitet die Schule nach dem alten."} ${cyc>1?`Klasse ${cyc*2-3} und ${cyc*2-2} bilden zusammen Zyklus ${cyc}`:"Die Vorschule ist Zyklus 1"}, die Ziele gelten für das Ende des Zyklus.</p>`;
  const gb=el("div","segbtns"); for(let k=1;k<=6;k++){ const b=el("button",k===g?"on":"",k+". Kl."); b.onclick=()=>{ LUG=k; const n=planCard(P); c.replaceWith(n); }; gb.appendChild(b); } c.appendChild(gb);
  const sb=el("div","segbtns"); sb.style.marginTop="8px"; ["ma","de","fr","lb","sa"].forEach(k=>{ const b=el("button",k===LUSUB?"on":"",SUBJ[k].e+" "+SUBJ[k].n); b.onclick=()=>{ LUSUB=k; const n=planCard(P); c.replaceWith(n); }; sb.appendChild(b); }); c.appendChild(sb);
  const ic={sicher:"🟢",uebt:"🟡",schwach:"🔴",neu:"⚪"}, same=P&&P.grade===g;
  luGoals(g,LUSUB).forEach(gl=>{ const d=el("details","lugoal"); const st=same?luGoalState(P,gl):null; d.innerHTML=`<summary>${st?ic[st.st]+" ":""}${esc(gl.t)}${gl.av?' <span class="luav">für Schnelle</span>':""}</summary>`;
    const L=el("div","lulist"); gl.s.forEach(id=>{ const r=el("div","lurow",`<span>${same?ic[mast(P,id).st]:"•"} ${esc(SKI[id].name)}</span>`);
      if(same){ const a=el("button","softbtn","📌 Auftrag"); a.setAttribute("aria-label","Auftrag geben: "+SKI[id].name); a.onclick=()=>{ if(orderAdd(P,{k:"skill",ref:id})){ a.textContent="✓ gegeben"; a.disabled=true; } }; if((P.auf||[]).some(o=>o.k==="skill"&&o.ref===id&&!o.done)){ a.textContent="✓ gegeben"; a.disabled=true; } r.appendChild(a); } L.appendChild(r); });
    d.appendChild(L); c.appendChild(d); });
  c.appendChild(el("p","hint",same?"🟢 sitzt · 🟡 übt noch · 🔴 braucht Hilfe · ⚪ noch neu. „Auftrag“ legt die Übung auf die Startseite des Kindes.":"Das ist eine andere Klasse als im Profil, darum ohne Lernstand."));
  c.appendChild(el("p","hint",`Zum Nachlesen: <a href="https://plandetudes.lu" target="_blank" rel="noopener">plandetudes.lu</a> (Lehrplan) und <a href="https://heydoo.lu" target="_blank" rel="noopener">heydoo.lu</a> (Material des Ministeriums). Die Links öffnen fremde Seiten.`));
  return c; }

/* ================= 2) SCHULPAKETE ================= */
/* ---------- Texterkennung auf dem Gerät ---------- */
const SOCR={w:null,lang:""};
const ocrUrl=f=>new URL("schule/ocr/"+f,document.baseURI).href;
function hasSimd(){ try{ return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])); }catch(e){ return false; } }
async function ocrWorker(lang,log){ if(SOCR.w&&SOCR.lang===lang) return SOCR.w; ocrEnd();
  const T=(await import(ocrUrl("tesseract.esm.min.js"))).default;
  SOCR.w=await T.createWorker(lang.split("+"),1,{workerPath:ocrUrl("worker.min.js"),corePath:ocrUrl(hasSimd()?"tesseract-core-simd-lstm.wasm.js":"tesseract-core-lstm.wasm.js"),langPath:ocrUrl("").replace(/\/$/,""),gzip:true,workerBlobURL:false,cacheMethod:"none",logger:m=>SOCR.log&&SOCR.log(m)}); SOCR.lang=lang; return SOCR.w; }
function ocrEnd(){ const w=SOCR.w; SOCR.w=null; SOCR.lang=""; if(w) try{ w.terminate(); }catch(e){} }
/* Foto vorbereiten: verkleinern, Schatten ausgleichen (durch die Helligkeit der Umgebung teilen), Grautöne */
async function ocrPrepare(file){ const bmp=await createImageBitmap(file,{imageOrientation:"from-image"}); const k=Math.min(1,2200/Math.max(bmp.width,bmp.height)), up=Math.max(bmp.width,bmp.height)<1000?1.6:1, W=Math.max(1,Math.round(bmp.width*k*up)), H=Math.max(1,Math.round(bmp.height*k*up));
  const cv=document.createElement("canvas"); cv.width=W; cv.height=H; const x=cv.getContext("2d",{willReadFrequently:true}); x.drawImage(bmp,0,0,W,H); if(bmp.close) bmp.close();
  const sw=Math.max(8,Math.round(W/40)), sh=Math.max(8,Math.round(H/40)); const s=document.createElement("canvas"); s.width=sw; s.height=sh; const sx=s.getContext("2d",{willReadFrequently:true}); sx.imageSmoothingQuality="high"; sx.drawImage(cv,0,0,sw,sh);
  const im=x.getImageData(0,0,W,H), p=im.data, sd=sx.getImageData(0,0,sw,sh).data; const g=new Float32Array(sw*sh); for(let i=0;i<g.length;i++) g[i]=.299*sd[i*4]+.587*sd[i*4+1]+.114*sd[i*4+2];
  /* helle Umgebung: Maximum über 5×5 kleine Felder, danach geglättet */
  const m=new Float32Array(sw*sh); for(let y=0;y<sh;y++) for(let a=0;a<sw;a++){ let v=0; for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++){ const yy=Math.min(sh-1,Math.max(0,y+dy)), xx=Math.min(sw-1,Math.max(0,a+dx)); if(g[yy*sw+xx]>v) v=g[yy*sw+xx]; } m[y*sw+a]=v; }
  for(let y=0;y<H;y++){ const fy=Math.min(sh-1.001,Math.max(0,(y+.5)*sh/H-.5)), y0=fy|0, ty=fy-y0; for(let a=0;a<W;a++){ const fx=Math.min(sw-1.001,Math.max(0,(a+.5)*sw/W-.5)), x0=fx|0, tx=fx-x0, y1=Math.min(sh-1,y0+1), x1=Math.min(sw-1,x0+1);
      const bg=(m[y0*sw+x0]*(1-tx)+m[y0*sw+x1]*tx)*(1-ty)+(m[y1*sw+x0]*(1-tx)+m[y1*sw+x1]*tx)*ty; const i=(y*W+a)*4; let v=(.299*p[i]+.587*p[i+1]+.114*p[i+2])/Math.max(40,bg)*255; v=(v-150)*1.5+150; v=v<0?0:v>255?255:v; p[i]=p[i+1]=p[i+2]=v; } }
  x.putImageData(im,0,0); return cv; }
async function ocrRead(file,lang,log){ SOCR.log=log; const cv=await ocrPrepare(file); const w=await ocrWorker(lang,log); const {data}=await w.recognize(cv,{},{blocks:true}); const bad=[]; (data.blocks||[]).forEach(b=>(b.paragraphs||[]).forEach(p=>(p.lines||[]).forEach(l=>(l.words||[]).forEach(o=>{ if(o.confidence<70&&/\p{L}{2,}/u.test(o.text)) bad.push(o.text.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,"")); })))); return {text:data.text||"",bad:uniq(bad)}; }

/* ---------- Text auswerten ---------- */
const STOPW={ de:"der die das ein eine einen einem einer eines und oder aber ist sind war hat haben wird werden nicht mit von zu im in am an auf für den dem des sich auch wie was wer wo es er sie wir ihr du ich mein dein sein bei nach aus über unter vor wenn dann noch nur so als man zum zur bis um kein keine diese dieser dieses alle schon mehr viel viele kann können soll sollen",
  fr:"le la les un une des du de et ou mais est sont a ont dans sur sous avec pour par ne pas que qui il elle nous vous ils elles je tu mon ma mes ton ta tes son sa ses au aux ce cette ces en se plus très bien aussi comme si on y",
  lb:"den d' de eng een en an oder awer ass sinn hunn huet net mat vun op fir ech du hien hatt mir dir si mäi däi säi wéi wat wien wou bei no aus iwwer ënner och dat déi dee dës kee keng".replace(/ d' /g," ") };
const SW=Object.fromEntries(Object.entries(STOPW).map(([k,v])=>[k,new Set(v.split(" "))]));
/* typische Wörter aus Arbeitsaufträgen: keine Lernwörter */
const TASKW=new Set("schreibe schreib schreiben lies lese lesen male mal kreuze kreuz verbinde kreise unterstreiche ordne setze ergänze trage zeichne rechne löse finde suche markiere übe spure bilde antworte beantworte frage fragen aufgabe aufgaben übung übungen seite name datum klasse satz sätze text wort wörter lernwörter richtig falsch passende passenden lücke lücken beispiel ein ab auf nach aus heft lernziel kapitel arbeitsblatt übungsblatt titel écris lis relie colorie entoure complète souligne coche réponds trouve exercice page nom date classe mot mots phrase phrases texte exemple prénom woche einmaleins malaufgaben rechnen hausaufgabe hausaufgaben thema verb verben nomen adjektiv adjektive artikel silben reime diktat verbe verbes conjugue conjugaison présent accord nom noms article articles vocabulaire dictée leçon devoir schreif verbann kräiz mol sicht numm datum säit".split(" "));
/* [Muster, Fertigkeiten, Name] */
const TOPICS=[
 [/einmaleins|malnehmen|malaufgabe|multipli|(?:reihe|table)s? (?:der|de|von) \d|\d{1,2}er-?reihe|table de multiplication/,"m_tables","Einmaleins"],
 [/dividi|geteilt|teilaufgabe|division|divise|\brest\b|partage/,"m_division","Teilen"],
 [/schriftlich|untereinander|addition posée|en colonne|übertrag/,"m_written","Schriftlich rechnen"],
 [/uhrzeit|wie spät|\buhr\b|halb \w+|viertel (?:vor|nach)|quelle heure|minuten|horloge|auer ass et/,"m_clock f_heure:fr","Uhrzeit"],
 [/\bgeld\b|euro|cent\b|münze|monnaie|rückgeld|kostet|wechselgeld/,"m_money a_einkauf","Geld"],
 [/bruch\b|brüche|zähler|nenner|fraction|die hälfte|ein viertel|ein drittel/,"m_fracvis m_fracops","Brüche"],
 [/dezimalzahl|kommazahl|nombres? décima|zehntel|hundertstel/,"m_decimal","Dezimalzahlen"],
 [/prozent|pour ?cent|\d ?%/,"m_percent","Prozent"],
 [/umfang|flächeninhalt|\bfläche|périmètre|\baire\b|volumen|\bcm²|\bm²/,"m_area m_kaestchen","Umfang und Fläche"],
 [/\bwinkel|\bangle|spitzer|stumpfer/,"m_angle","Winkel"],
 [/symmetri|spiegelachse|spiegelbild|gespiegelt|symétri/,"m_symmetrie","Symmetrie"],
 [/würfel|quader|kugel|zylinder|pyramide|kegel|körpernetz|cube\b|sphère|cylindre/,"m_koerper m_netze","Körper und Netze"],
 [/dreieck|viereck|rechteck|quadrat\b|kreis\b|triangle|rectangle|carré/,"m_shapes","Formen"],
 [/runde (?:auf|die|ab)|gerundet|aufrunden|abrunden|arrondi/,"m_round","Runden"],
 [/nachbarzahl|vorgänger|nachfolger|zahlenstrahl|zahlengerade/,"m_neighbors m_numberline","Zahlen ordnen"],
 [/zehner und einer|hunderter|stellenwert|stellentafel|\bzehner\b|dizaines|unités/,"m_place m_dienes","Zehner und Einer"],
 [/verdopp|halbier|das doppelte|le double|la moitié/,"m_double","Verdoppeln und Halbieren"],
 [/zahlenmauer|rechenmauer/,"m_mauer","Zahlenmauern"],
 [/zahlenfolge|zahlenreihe|setze fort|suite de nombres/,"m_sequence","Zahlenfolgen"],
 [/kilometer|zentimeter|millimeter|kilogramm|\bgramm|\bliter|rechne um|centimètre|kilogramme|\b\d+ ?(?:cm|mm|km|kg|ml)\b/,"m_units m_einheit","Größen"],
 [/diagramm|strichliste|tabelle|diagramme|tableau de données/,"m_data","Diagramme"],
 [/wahrscheinlich|unmöglich|zufall|probable|impossible/,"a_chance","Wahrscheinlichkeit"],
 [/koordinate|gitternetz|coordonnées/,"m_coord","Koordinaten"],
 [/mittelwert|durchschnitt|moyenne/,"m_mean","Mittelwert"],
 [/maßstab|dreisatz|verhältnis|à l'échelle/,"m_ratio","Maßstab und Dreisatz"],
 [/teiler\b|vielfache|primzahl|teilbar|diviseur|multiple/,"m_divis","Teilbarkeit"],
 [/negative zahl|minusgrad|unter null/,"m_negative m_thermo","Negative Zahlen"],
 [/gleichung|équation/,"m_equation","Gleichungen"],
 [/klammer|punkt vor strich|parenthèse/,"m_orderops","Punkt vor Strich"],
 [/sachaufgabe|textaufgabe|rechengeschichte|wie viele .{3,60}\?|combien .{3,60}\?/,"m_story","Sachaufgaben"],
 [/nomen|namenwort|namenwörter|adjektiv|wiewort|wiewörter|\bverben\b|\bverb\b|tunwort|tunwörter|wortart/,"d_wortart","Wortarten"],
 [/adjektiv.{0,40}steiger|steiger|komparativ|superlativ|vergleichsform/,"d_steigerung","Steigern"],
 [/der, die oder das|der die das|artikel|begleiter/,"d_artikel","Artikel"],
 [/einzahl|mehrzahl|singular|plural/,"d_plural","Einzahl und Mehrzahl"],
 [/groß oder klein|großschreib|kleinschreib|groß geschrieben|großgeschrieben/,"d_gross","Groß und klein"],
 [/silbe|syllabe/,"d_silben d_silbenzahl","Silben"],
 [/reimw|reimt|reime|\brime/,"d_reim","Reime"],
 [/anlaut|beginnt mit|anfangsbuchstabe|hörst du/,"d_anlaut","Anlaute"],
 [/alphabet|\babc\b|abc-/,"d_abc","ABC"],
 [/präteritum|vergangenheit|perfekt|zeitform|futur\b|gegenwart|präsens/,"d_zeitform","Zeitformen"],
 [/personalform|grundform|infinitiv|konjugiere|beuge das verb/,"d_verb","Verben beugen"],
 [/satzglied|subjekt|prädikat|objekt\b/,"d_satzglieder","Satzglieder"],
 [/nominativ|genitiv|dativ|akkusativ|die vier fälle|\bfälle\b/,"d_faelle","Fälle"],
 [/\bkomma|beistrich/,"d_komma","Kommas"],
 [/das oder dass|dass-satz/,"d_dassdas","das oder dass"],
 [/satzzeichen|fragezeichen|ausrufezeichen|satzschluss/,"d_satzzeichen","Satzzeichen"],
 [/gegenteil|contraire/,"d_gegenteil f_contraires:fr","Gegenteile"],
 [/wortfamilie|wortstamm/,"d_wortfamilie","Wortfamilien"],
 [/wortfeld/,"d_wortfeld","Wortfelder"],
 [/zusammengesetzt/,"d_zusammen","Zusammengesetzte Nomen"],
 [/pronomen|fürwort|fürwörter/,"d_pronomen","Fürwörter"],
 [/aktiv und passiv|passiv\b/,"d_passiv","Aktiv und Passiv"],
 [/redewendung|sprichwort|sprichwörter/,"d_redewendung d_sprichwort","Redewendungen"],
 [/mit ie|langes i|\bie oder i\b|mit ck|\bck oder k\b|mit tz|doppelkonsonant|doppelmitlaut|dehnungs-h|\bß oder|ä oder e|rechtschreib/,"d_rechtschreibung d_luecke","Rechtschreibung"],
 [/diktat|dictée/,"d_diktat f_diktat:fr","Diktat"],
 [/couleur|\brouge\b.*\bbleu|\bbleu\b.*\brouge/,"f_farben","Les couleurs"],
 [/\bles nombres|compte de|\bun, deux, trois/,"f_zahlen","Les nombres"],
 [/les jours de la semaine|\blundi\b|\bjanvier\b/,"f_tage","Jours et mois"],
 [/\bverbe|conjugue|conjugaison|\bau présent\b/,"f_verben","Verben (Französisch)"],
 [/passé composé/,"f_passe","Passé composé"],[/imparfait/,"f_imparfait","Imparfait"],[/futur (?:proche|simple)/,"f_futur","Futur"],
 [/la négation|ne \.\.\. pas|forme négative|ne … pas/,"f_negation","La négation"],
 [/les articles|un ou une|le ou la|\ble, la/,"f_artikel","Les articles"],
 [/\bpluriel|au pluriel/,"f_pluriel","Le pluriel"],
 [/\badjectif/,"f_adjektiv","Les adjectifs"],
 [/planet|sonnensystem|\bmars\b.*\bvenus|\bjupiter/,"s_planeten","Sonnensystem"],
 [/frühling|jahreszeit|herbst|monate|januar/,"s_jahreszeiten s_kalender","Jahreszeiten und Monate"],
 [/skelett|knochen|lunge|verdauung|organe|sinnesorgan|fünf sinne|blutkreislauf|zähne/,"s_koerper","Körper"],
 [/keimling|blüte|wurzel|stängel|keimen|fotosynthese|samenkorn/,"s_pflanze","Pflanzen"],
 [/säugetier|reptil|amphib|wirbeltier|insekten|laubbaum|nadelbaum|vögel\b/,"s_tierklasse","Tierklassen"],
 [/kaulquappe|raupe|puppe\b.*schmetterling|entwicklung (?:des|der|vom)/,"s_entwicklung","Entwicklung"],
 [/winterschlaf|lebensraum|\bim wald\b|\bteich\b/,"s_lebensraum s_tierleben","Tiere und Lebensräume"],
 [/magnet|stromkreis|\bbatterie/,"s_magnet s_technik","Magnete und Strom"],
 [/himmelsrichtung|kompass|\blandkarte|legende/,"s_kompass","Himmelsrichtungen"],
 [/hauptstadt|nachbarländer|kontinent|europa/,"s_europa s_laender s_eukarte s_staedte s_luxkarte","Länder"],
 [/mülltrennung|abfall|recycl|papiertonne|biomüll/,"s_muell","Müll"],
 [/verkehrs(?:schild|zeichen)|zebrastreifen|ampel|schulweg/,"s_verkehr","Verkehr"],
 [/mittelalter|\britter\b|\bburg\b|steinzeit|römer\b|früher und heute|zeitleiste/,"s_frueher","Früher und heute"],
 [/hebel|zahnrad|flaschenzug|werkzeug/,"s_technik","Technik"],
 [/verdunst|kondens|aggregatzustand|flüssig|gasförmig|schmilzt|gefriert/,"s_stoffe","Fest, flüssig, gasförmig"],
 [/kinderrecht|demokratie|abstimm|gefühle/,"s_miteinander","Gefühle und Rechte"],
 [/ramadan|weihnacht|ostern|chanukka|kleeschen|liichtmëss|buergbrennen/,"s_feste","Feste"]
];
function topicSkills(str,g,lang){ return str.split(" ").map(x=>x.split(":")).filter(([id,l])=>!l||l===lang).map(x=>x[0]).filter(id=>SKI[id]&&g>=SKI[id].g[0]&&g<=SKI[id].g[1]); }
function schoolClean(t){ return String(t||"").replace(/\r\n?/g,"\n").replace(/ﬁ/g,"fi").replace(/ﬂ/g,"fl").replace(/[’‘´`]/g,"'").replace(/(\p{L})-\n(\p{Ll})/gu,"$1$2").replace(/[ \t]+/g," "); }
function schoolLang(t){ const w=(t.toLowerCase().match(/\p{L}+/gu)||[]), n={de:0,fr:0,lb:0}; w.forEach(x=>{ for(const k in n) if(SW[k].has(x)) n[k]++; }); n.fr+=(t.match(/[àâçèêîôûœ]|\b[ldjnmcs]'(?=\p{L})/giu)||[]).length*.6; n.lb+=(t.match(/ë|\bd'\p{Lu}/gu)||[]).length*.8; n.de+=(t.match(/[öüß]/gi)||[]).length*.3;
  const L=Object.entries(n).sort((a,b)=>b[1]-a[1]); return L[0][1]>0?L[0][0]:"de"; }
/* Rechenaufgaben auf der Seite: Rechenarten, Zahlenraum und Einmaleins-Reihen, nie die Aufgaben selbst */
function schoolMath(t){ const ops={}, mul={}; let max=0, n=0, dec=false; t=t.replace(/(^|\n|\s)(\d{1,2})\s?[.,]\s?(\d{1,2})(?=\s*=)/g,"$1$2 · $3");   /* der Malpunkt wird oft als Punkt gelesen */ const num=s=>parseFloat(s.replace(/[ .](?=\d{3}\b)/g,"").replace(",",".")); const re=/(\d{1,7}(?:[.,]\d+)?)\s*([+\-−–x×*·•:÷])\s*(\d{1,7}(?:[.,]\d+)?|_+|\.{2,}|□)\s*(?:=|\n|$)\s*(\d{1,7}(?:[.,]\d+)?)?/g; let m;
  while((m=re.exec(t))){ let op="-−–".includes(m[2])?"−":"x×*·•".includes(m[2])?"·":":÷".includes(m[2])?":":"+"; const a=num(m[1]), b=/\d/.test(m[3])?num(m[3]):null; if(op===":"&&b&&a<=12&&b<=12&&a%b) op="·";   /* oder als Doppelpunkt: 7:3 geht nicht auf, gemeint ist 7 · 3 */
    const r=m[4]?num(m[4]):b==null?null:op==="+"?a+b:op==="−"?a-b:op==="·"?a*b:a/b; if(op===":"&&!m[4]&&b!=null&&!Number.isInteger(r)) continue; if(op==="−"&&b!=null&&b>a) continue; n++; ops[op]=(ops[op]||0)+1; [a,b,r].forEach(v=>{ if(v!=null&&isFinite(v)){ max=Math.max(max,v); if(!Number.isInteger(v)) dec=true; } }); if(op==="·"&&b!=null&&a<=12&&b<=12){ mul[a]=(mul[a]||0)+1; mul[b]=(mul[b]||0)+1; } if(op===":"&&b!=null&&b<=12) mul[b]=(mul[b]||0)+1; }
  if(n<2) return null; const lim=[10,20,100,1000,10000,100000,1000000].find(x=>max<=x)||1000000; const mm=(ops["·"]||0)+(ops[":"]||0); const rows=Object.entries(mul).filter(([k,v])=>+k>=2&&+k<=10&&v>=Math.max(2,mm*.45)).map(([k])=>+k);
  return {ops:Object.keys(ops).filter(k=>ops[k]>=Math.max(1,n*.12)),max:lim,rows,dec,n}; }
function schoolMathText(m){ const nm={"+":"Plus","−":"Minus","·":"Mal",":":"Geteilt"}; return `${m.ops.map(o=>nm[o]).join(", ")} im Zahlenraum bis ${fmtNum(m.max)}${m.rows.length?`, vor allem mit ${m.rows.join(", ")}`:""}${m.dec?", mit Komma":""}`; }
/* Vokabelpaare: „le chat – die Katze“, „chat = Katze“ */
function schoolPairs(t,lang){ if(lang==="de"){ if(!/\b(le|la|les|un|une|l')\b/i.test(t)&&!/ë/.test(t)&&!/=/.test(t)) return []; } const out=[]; t.split("\n").forEach(l=>{ const m=l.trim().match(/^(?:\d+[.)]\s*)?([\p{L}' ]{2,30}?)\s*(?:=|–|—|:|\t| - )\s*([\p{L}' ]{2,30})[.,;]?$/u); if(!m) return; let [a,b]=[m[1].trim(),m[2].trim()]; if(a.split(" ").length>3||b.split(" ").length>3) return; const de=s=>/^(der|die|das|ein|eine)\b/i.test(s)||/[äöüß]/i.test(s), fr=s=>/^(le|la|les|un|une|l')/i.test(s)||/[éèêàçîôû]/i.test(s); if(de(a)&&!de(b)) [a,b]=[b,a]; if(lang==="de"&&!fr(a)&&!/=/.test(l)) return; out.push([a,b]); }); return out; }
function schoolWords(t,lang,bad){ const seen=new Map(); const known=new Set([].concat(WORDS_G1,WORDS_G2,WORDS_G3,WORDS_G4,WORDS_G5,WORDS_G6).map(w=>w)); const lowSet=new Set((t.match(/\p{L}+/gu)||[]).filter(w=>w===w.toLowerCase())); const badS=new Set((bad||[]).map(x=>x.toLowerCase()));
  t.split("\n").forEach(line=>{ const L=line.trim(); if(!L) return; const parts=L.split(/([.!?:]\s+|^\d+[.)]?\s*)/); let start=true; const list=!/[.!?]/.test(L)&&(L.match(/\p{L}+/gu)||[]).length<=8;
    (L.match(/\p{L}+(?:'\p{L}+)?|[.!?:]/gu)||[]).forEach(tok=>{ if(/^[.!?:]$/.test(tok)){ start=true; return; } let w=tok; const fr=w.match(/^([ldjnmcst]|qu)'(.+)/i); if(fr&&lang!=="de") w=fr[2]; const l=w.toLowerCase(); const first=start; start=false;
      if(w.length<3||w.length>18||SW[lang].has(l)||TASKW.has(l)||/^[^aeiouyäöüàâéèêëîïôûù]+$/i.test(w)||/(.)\1\1/i.test(w)||(w.length>3&&w===w.toUpperCase())) return;
      if(first&&!list&&w[0]!==w[0].toLowerCase()&&(lang!=="de"||lowSet.has(l)||known.has(l))) w=l; if(lang==="fr"&&w[0]!==w[0].toLowerCase()) w=l;
      const o=seen.get(w.toLowerCase())||{w,n:0,list:false,bad:badS.has(l)}; o.n++; if(list) o.list=true; if(w[0]!==w[0].toLowerCase()&&lang!=="fr") o.w=w; seen.set(w.toLowerCase(),o); }); });
  return [...seen.values()].sort((a,b)=>(b.list-a.list)||(a.bad-b.bad)||(b.n-a.n)).slice(0,48); }
function schoolAnalyse(text,g,bad){ const t=schoolClean(text), lang=schoolLang(t), low=t.toLowerCase().replace(/\s+/g," "); const topics=[]; TOPICS.forEach(([re,s,name])=>{ if(!re.test(low)) return; const ids=topicSkills(s,g,lang).filter(id=>!topics.some(x=>x.s.includes(id))); if(ids.length) topics.push({n:name,s:ids}); });
  const math=schoolMath(t), pairs=schoolPairs(t,lang), pw=new Set(pairs.flat().flatMap(x=>x.toLowerCase().split(/[ ']/)));
  if(math){ [["+","m_addsub"],["−","m_addsub"],["·","m_tables"],[":","m_division"]].forEach(([o,id])=>{ if(math.ops.includes(o)&&topicSkills(id,g).length&&!topics.some(x=>x.s.includes(id))) topics.push({n:SKI[id].name,s:[id]}); }); }
  const words=schoolWords(t,lang,bad).filter(o=>!pw.has(o.w.toLowerCase())); return {lang:pairs.length&&lang==="de"?(/ë/.test(t)?"lb":"fr"):lang,topics:topics.slice(0,6),math,pairs,words}; }

/* ---------- Pakete im Profil ----------
   P.school=[{id,t:Titel,d:Datum,u:gültig bis,l:Sprache,w:[Wörter],v:[[fremd,deutsch]],s:[Fertigkeiten],m:{ops,max,rows,dec}|null}]
   P.lw={"de:Hund":[Fach 0..4, fällig am]} : Lernkartei für die Wörter (0, 1, 3, 7, 14 Tage) */
const LANGN={de:"Deutsch",fr:"Französisch",lb:"Lëtzebuergesch",en:"Englisch",pt:"Portugiesisch",es:"Spanisch",it:"Italienisch"}, LW_DAYS=[0,1,3,7,14];
function packs(P){ return (P.school||[]); }
function packsNow(P){ const d=todayStr(); return packs(P).filter(k=>k.u>=d); }
const lwKey=(l,w)=>l+":"+w;
function lwDue(P,l,w){ const x=(P.lw||{})[lwKey(l,w)]; return !x||x[1]<=todayStr(); }
function lwMark(P,l,w,ok){ P.lw=P.lw||{}; const k=lwKey(l,w), x=P.lw[k]||[0,""]; const b=ok?Math.min(4,x[0]+1):0; P.lw[k]=[b,addDays(todayStr(),LW_DAYS[b])]; }
function lwSure(P,pk){ const L=(pk.w||[]).concat((pk.v||[]).map(v=>v[0])); return {n:L.length,ok:L.filter(w=>((P.lw||{})[lwKey(pk.l,w)]||[0])[0]>=3).length}; }
const LC={de:"de-DE",fr:"fr-FR",lb:"lb-LU",en:"en-GB",pt:"pt-PT",es:"es-ES",it:"it-IT",q:"de-DE"};   // q = eigene Fragen und Antworten
function wordForms(w,l,all,pair){ const f=[], one=/^\p{L}+$/u.test(w); if(pair){ f.push("vok","vok","vokr"); if(one&&w.length<=11) f.push("hoer"); return f; }
  if(one&&w.length>=2&&w.length<=11) f.push("hoer","hoer"); if(one&&w.length>=4) f.push("luecke"); if(l==="de"&&one&&w.length>=4) f.push("richtig"); if(l==="de"&&one){ const s=window.LZSilben.silben(w); if(s.length>=2&&new Set(s.map(x=>x.toLowerCase())).size===s.length) f.push("silben"); } if(l==="de"&&typeof NOUN!=="undefined"&&NOUN[w]) f.push("artikel"); if(all.length>=4) f.push("blitz","abc"); return f.length?f:["blitz"]; }
/* eine Aufgabe zu einem Lernwort; it.w = Wort, it.f = Form, it.pk = Paket */
function wordTask(R,it){ const P=prof(), pk=packs(P).find(k=>k.id===it.pk); if(!pk) return null; const l=pk.l, lc=LC[l], w=it.w, all=(pk.w||[]).concat((pk.v||[]).map(v=>v[0])); const pair=(pk.v||[]).find(v=>v[0]===w); const mk=t=>Object.assign(t,{lw:[l,w],noRead:true,key:"lw|"+pk.id+w+it.f+it.seed,lang:l==="de"?undefined:lc,optLang:l==="de"?undefined:lc}); const pool=uniq(all.concat(l==="de"?dictWords(P.grade):[])).filter(x=>/^\p{L}+$/u.test(x));
  const sp=l==="fr"?"sayFr":l==="lb"?"sayLb":null;
  switch(it.f){
    case "hoer": return mk({kind:"letters",q:l==="fr"?"Hör zu und schreibe das französische Wort.":l==="lb"?"Hör zu und schreibe das luxemburgische Wort.":"Hör gut zu und schreibe das Wort.",word:w,sayWord:w,lang:lc,hint:pair?`<div class="midtxt">${esc(pair[1])}</div>`:l==="de"&&NOUN[w]?NOUN[w].e:"",extra:w.length>7?3:2});
    case "luecke": { const L=w.toLowerCase(), cand=[]; for(let i=1;i<L.length;i++) cand.push([i,1]); const mm=[...L.matchAll(/ie|ck|tz|ss|ß|ll|mm|nn|tt|pp|ff|rr|ah|eh|oh|uh|äh|öh|üh|ei|eu|äu|au|ch|sch|v|ä|ö|ü|é|è|ê|ç|ou|on|an|in|eau|oi|ë/g)].map(x=>[x.index,x[0].length]).filter(x=>x[0]>0); const [i,n]=R.pick(mm.length&&R.chance(.75)?mm:cand), right=L.slice(i,i+n);
      const CF={ie:["i","ih","ieh"],ck:["k","kk","g"],tz:["z","ts","zz"],ss:["s","ß","sz"],"ß":["s","ss","z"],ll:["l"],mm:["m"],nn:["n"],tt:["t","d"],pp:["p","b"],ff:["f","v"],rr:["r"],ah:["a","aa"],eh:["e","ee"],oh:["o","oo"],uh:["u","uu"],"äh":["ä","eh"],"öh":["ö","oh"],"üh":["ü","uh"],ei:["ie","ai","ey"],eu:["äu","oi","au"],"äu":["eu","au","oi"],au:["eu","ao"],ch:["sch","g","k"],sch:["ch","s","st"],v:["f","w"],"ä":["e","a"],"ö":["o","e"],"ü":["u","i"],"é":["e","è","ê"],"è":["é","e","ê"],"ê":["e","é","è"],"ç":["c","s","ss"],ou:["u","on","o"],on:["ou","an","om"],an:["en","on","am"],in:["un","im","en"],eau:["o","au","eu"],oi:["ou","io","ua"],"ë":["e","é","ä"]};
      const vw="aeiouäöü", base=CF[right]||(right.length===1?(vw.includes(right)?R.shuf(vw.split("").filter(x=>x!==right)):R.shuf("bdfgklmnprst".split("").filter(x=>x!==right))):["e","n","t"]); const wr=uniq(base.concat(R.shuf(right.length>1?["e","a","n","t"]:[]))).filter(x=>x!==right&&!(window.LZ_REAL||new Set()).has(L.slice(0,i)+x+L.slice(i+n))).slice(0,3); if(wr.length<2) return null;
      return mk(choiceQ(R,"Hör das Wort. Was fehlt in der Lücke?",right,wr,{show:`<div class="bigtxt">${esc(w.slice(0,i))}<b style="color:#c4342b">__</b>${esc(w.slice(i+n))}</div>`,hear:[w,lc],flashFallback:w,steps:[`Richtig heißt es: <b>${esc(w)}</b>`]})); }
    case "richtig": { const wr=wrongSpellings(R,w,5).filter(x=>!(window.LZ_REAL||new Set()).has(x.toLowerCase())||x.toLowerCase()===w.toLowerCase()).slice(0,3); if(wr.length<2) return null; return mk(choiceQ(R,"Welches Wort ist richtig geschrieben?",w,wr,{hear:[w,lc],steps:[`Richtig ist: <b>${esc(w)}</b>`]})); }
    case "silben": { const s=window.LZSilben.silben(w); return mk({kind:"order",q:"Lege die Silben in die richtige Reihenfolge.",items:s,joiner:"-",hear:[w,lc],steps:[`Sprich langsam mit: <b>${s.join("-")}</b>`]}); }
    case "artikel": return mk(choiceQ(R,`Welcher Begleiter passt zu <b>${esc(w)}</b>?`,NOUN[w].a,["der","die","das"].filter(x=>x!==NOUN[w].a),{cols:3,noRead:false}));
    case "abc": { const L=R.sample(all.filter(x=>/^\p{L}+$/u.test(x)&&x!==w),3).concat([w]), key=x=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss"); if(L.length<4||new Set(L.map(key)).size<4) return null; return mk({kind:"order",q:"Ordne die Wörter nach dem ABC.",items:L.sort((a,b)=>key(a)<key(b)?-1:1),joiner:" · "}); }
    case "vok": { const wr=R.shuf((pk.v||[]).filter(v=>v!==pair&&v[1]!==pair[1])).slice(0,3).map(v=>v[1]); if(wr.length<2) wr.push(...R.sample(l==="fr"?["das Haus","der Hund","die Schule","das Buch"]:["das Haus","der Hund","die Schule","das Buch"],3).filter(x=>x!==pair[1]&&!wr.includes(x))); return Object.assign(mk(choiceQ(R,`Was bedeutet das ${l==="fr"?"französische":"luxemburgische"} Wort?`,esc(pair[1]),wr.slice(0,3).map(esc),{show:`<div class="bigtxt">${esc(w)}</div>`,hear:[w,lc]})),{optLang:"de-DE"}); }
    case "vokr": { const wr=R.shuf((pk.v||[]).filter(v=>v!==pair)).slice(0,3).map(v=>v[0]); if(wr.length<2) return null; return mk(choiceQ(R,`Wie heißt das auf ${LANGN[l]}?`,esc(w),wr.map(esc),{show:`<div class="bigtxt">${esc(pair[1])}</div>`})); }
    default: { const wr=window.LZ_ALIKE(R,pool.length>=4?pool:all.concat(["Haus","Baum","Hund","Katze"]),w,3); return mk({kind:"flash",q:"Schau genau hin! Das Wort verschwindet gleich wieder. Welches war es?",word:w,ms:1100+w.length*50,opts:R.shuf([w,...wr]),ans:w,cols:2,steps:[`Es war: <b>${esc(w)}</b>`]}); } } }
/* Rechenaufgaben mit denselben Rechenarten und demselben Zahlenraum wie auf der Seite, aber mit anderen Zahlen */
function mathTask(R,it,c){ const P=prof(), L=packs(P).filter(k=>k.m&&(!it.pk||k.id===it.pk)); if(!L.length) return null; const m=R.pick(L).m, op=R.pick(m.ops), M=m.max, bm=x=>`<div class="bigtxt">${x}</div>`; let a,b,r; const D=m.dec&&M<=1000?10:1;
  if(op==="+"){ r=R.int(Math.max(3,Math.ceil(M*.25)),M)*D; a=R.int(1,r-1); if(M>=100&&R.chance(.35)) a=Math.round(a/10)*10; b=r-a; if(b<1||a<1) return null; } else if(op==="−"){ a=R.int(Math.max(3,Math.ceil(M*.3)),M)*D; b=R.int(1,a-1); r=a-b; }
  else if(op==="·"){ if(m.rows.length&&R.chance(.8)){ a=R.pick(m.rows); b=R.int(1,10); if(R.chance(.5)) [a,b]=[b,a]; } else if(M<=100){ a=R.int(2,10); b=R.int(2,10); } else { a=R.int(2,9); b=R.int(11,Math.min(999,Math.floor(M/a))); if(R.chance(.5)) [a,b]=[b,a]; } r=a*b; if(r>Math.max(M,100)) return null; }
  else { b=m.rows.length&&R.chance(.8)?R.pick(m.rows):R.int(2,10); r=M<=100?R.int(1,10):R.int(2,Math.max(3,Math.floor(M/b))); a=b*r; if(a>Math.max(100,M)) return null; }
  if(D>1&&(op==="+"||op==="−")){ a=round(a/D,1); b=round(b/D,1); r=round(r/D,1); } const o=op==="·"?"·":op, t=R.chance(.25)&&op!==":"?numQ(R,{q:"Welche Zahl fehlt?",show:bm(`${fmtNum(a)} ${o} □ = ${fmtNum(r)}`),ans:b,spread:Math.max(1,M/50|0),dec:D>1,forms:["num","choice"]}):numQ(R,{q:"Rechne aus.",show:bm(`${fmtNum(a)} ${o} ${fmtNum(b)} = ?`),ans:r,spread:Math.max(1,M/50|0),dec:D>1,forms:["num","num","choice"]}); t.key="sm|"+a+op+b+t.q; return t; }
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
  const W=(id,sub,name)=>skill({id,sub,name,g:[9,9],again:true,gen(R,c){ return c.it&&c.it.w?wordTask(R,c.it):null; }});
  W("u_de","de","Lernwörter aus der Schule"); W("u_fr","fr","Französische Wörter aus der Schule"); W("u_lb","lb","Lëtzebuerger Wierder aus der Schoul");
  skill({id:"u_ma",sub:"ma",name:"Rechnen wie in der Schule",g:[9,9],again:true,gen(R,c){ return mathTask(R,c.it||{},c); }});
  TIPS_MORE.u_de="Sprich das Wort langsam, schau es an, deck es ab und schreibe es dann aus dem Kopf."; TIPS_MORE.u_fr=TIPS_MORE.u_de; TIPS_MORE.u_lb=TIPS_MORE.u_de; TIPS_MORE.u_ma="Rechne in kleinen Schritten und prüfe das Ergebnis mit der Umkehraufgabe."; });
/* n Übungen aus einem Paket: fällige Wörter zuerst, dazu Themen und Rechnen im Wechsel */
function packItems(P,pk,n,R,date){ const all=(pk.w||[]).concat((pk.v||[]).map(v=>v[0])), due=R.shuf(all.filter(w=>lwDue(P,pk.l,w))), rest=R.shuf(all.filter(w=>!due.includes(w))), ws=due.concat(rest), sk=R.shuf((pk.s||[]).filter(id=>SKI[id])); const src=[]; if(ws.length) src.push("w"); if(pk.m) src.push("m"); if(sk.length) src.push("s"); if(!src.length) return []; const out=[]; let wi=0, si=0, k=R.int(0,src.length-1);
  for(let i=0;i<n;i++){ const s=src[(k++)%src.length], seed=R.int(1,2147483646); if(s==="w"){ const w=ws[wi++%ws.length], pair=(pk.v||[]).some(v=>v[0]===w); const F=wordForms(w,pk.l,all,pair), last=out.filter(x=>x.f).map(x=>x.f).slice(-1)[0], G=F.filter(f=>f!==last); out.push({s:"u_"+pk.l,seed,lv:1,w,f:R.pick(G.length?G:F),pk:pk.id,sch:1}); } else if(s==="m") out.push({s:"u_ma",seed,lv:1,pk:pk.id,sch:1}); else { const id=sk[si++%sk.length]; out.push({s:id,seed,lv:lvFor(P,id,date),sch:1}); } }
  return out; }
/* Tagesrunde: bis zu 3 Plätze gehen an die aktuellen Schulpakete, möglichst im selben Fach */
function schoolPlan(P,items,date,R){ if(P.schoolMix==="aus") return; const L=packsNow(P); if(!L.length) return; const want=Math.min(3,Math.ceil(items.length/5)), add=[]; for(let i=0;i<want;i++) add.push(...packItems(P,L[(i+R.int(0,L.length-1))%L.length],1,R,date)); add.forEach(it=>{ const sub=SKI[it.s].sub; const c=items.map((x,i)=>({x,i})).filter(o=>!o.x.rev&&!o.x.wish&&!o.x.sch); const same=c.filter(o=>SKI[o.x.s].sub===sub); const t=(same.length?same:c)[0]; if(t) items[t.i]=it; }); }
function packStart(P,pk){ const R=makeRng((Date.now()>>>0)); const plan=packItems(P,pk,8,R,todayStr()); if(!plan.length){ toast("In diesem Paket ist noch nichts zum Üben."); return; } startRound(todayStr(),"skill",false,{skill:plan[0].s,plan,pk:pk.id}); }

/* ---------- Schulseite hinzufügen (Elternbereich) ---------- */
function schoolAdd(P){ const ov=el("div","overlay schov"), c=el("div","card"); let file=null, bad=[], url="";
  const close=()=>{ ov.remove(); if(url) URL.revokeObjectURL(url); file=null; ocrEnd(); };
  c.innerHTML=`<h2>📸 Seite aus der Schule</h2><p class="hint">Fotografiere eine Seite aus Heft oder Buch, die gerade dran ist. Die App erkennt Thema und Wörter und macht <b>eigene</b> Übungen daraus. Foto und Text bleiben auf diesem Gerät und werden nicht gespeichert.</p>
   <div class="setrow"><span>Sprache auf der Seite</span><div class="segbtns" data-l></div></div>
   <div class="schbtns"><label class="bigbtn blue">📷 Foto machen<input type="file" accept="image/*" capture="environment" hidden></label><label class="bigbtn">🖼️ Bild auswählen<input type="file" accept="image/*" hidden></label></div>
   <img alt="Vorschau der Seite" hidden><div class="ocrbar" hidden><div></div></div><p class="hint" data-s role="status"></p>
   <label class="schlab">Text der Seite <small>(prüfen, verbessern oder selbst eintippen)</small><textarea class="txtin" rows="7" placeholder="Zum Beispiel: die Lernwörter der Woche, eine Zeile je Wort. Vokabeln so: chat = Katze"></textarea></label><p class="hint" data-b></p><div data-r></div>`;
  let lang="deu+fra"; const lb=c.querySelector("[data-l]"); [["deu","Deutsch"],["fra","Französisch"],["deu+fra","Gemischt"]].forEach(([v,n])=>{ const b=el("button",v===lang?"on":"",n); b.onclick=()=>{ lang=v; lb.querySelectorAll("button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); if(file) run(); }; lb.appendChild(b); });
  const img=c.querySelector("img"), bar=c.querySelector(".ocrbar"), st=c.querySelector("[data-s]"), ta=c.querySelector("textarea"), bd=c.querySelector("[data-b]"), res=c.querySelector("[data-r]"); let busy=0;
  const run=async()=>{ const my=++busy; bar.hidden=false; bar.firstChild.style.width="4%"; st.textContent="Texterkennung wird vorbereitet. Beim ersten Mal werden einmalig rund 6 MB geladen …"; res.innerHTML="";
    try{ const r=await ocrRead(file,lang,m=>{ if(my!==busy) return; if(m.status==="recognizing text"){ st.textContent="Ich lese die Seite …"; bar.firstChild.style.width=Math.round(8+m.progress*92)+"%"; } }); if(my!==busy||!ov.isConnected) return; bad=r.bad; ta.value=r.text.replace(/\n{3,}/g,"\n\n").trim(); bar.hidden=true;
      st.textContent=ta.value.length<8?"Ich habe kaum Text gefunden. Hilft oft: mehr Licht, gerade von oben, Seite ganz im Bild. Handschrift klappt meist nicht, tippe sie bitte ein.":"Fertig gelesen. Bitte kurz prüfen und dann auf „Auswerten“ tippen."; bd.innerHTML=bad.length?"⚠️ Unsicher gelesen: "+bad.slice(0,14).map(esc).join(", "):""; if(ta.value.length>=8) analyse(); }
    catch(e){ if(my!==busy) return; console.warn("OCR",e); bar.hidden=true; st.textContent="Die Texterkennung konnte nicht starten. Prüfe die Internetverbindung (nur beim ersten Mal nötig) oder tippe die Wörter ein."; } };
  c.querySelectorAll("input[type=file]").forEach(i=>i.onchange=()=>{ const f=i.files&&i.files[0]; i.value=""; if(!f) return; file=f; if(url) URL.revokeObjectURL(url); url=URL.createObjectURL(f); img.src=url; img.hidden=false; run(); });
  const go=el("button","bigbtn gold","🔎 Auswerten"); go.onclick=()=>{ if(ta.value.trim().length<2){ toast("Mach zuerst ein Foto oder tippe etwas ein."); return; } analyse(); }; c.insertBefore(go,res);
  const analyse=()=>{ const A=schoolAnalyse(ta.value,P.grade,bad); res.innerHTML=""; const D={l:A.lang,topics:A.topics.map(t=>({...t,on:true})),words:A.words.map((o,i)=>({w:o.w,on:!o.bad&&(o.list||A.words.length<=16)&&i<24,bad:o.bad})),pairs:A.pairs.map(p=>({p,on:true})),m:A.math,mon:!!A.math,u:14};
    if(!D.words.some(w=>w.on)&&!D.topics.length&&!D.m&&!D.pairs.length) D.words.slice(0,10).forEach(w=>{ if(!w.bad) w.on=true; });
    const box=el("div","schres"); res.appendChild(box); const title=el("input","txtin"); title.maxLength=40; title.setAttribute("aria-label","Name des Pakets"); const auto=()=>{ const t=D.topics.find(x=>x.on); return (t?t.n:D.pairs.length?"Vokabeln":D.mon&&D.m?"Rechnen":"Lernwörter"); }; title.value=auto();
    const chip=(o,txt,cls)=>{ const b=el("button","schchip"+(o.on?" on":"")+(cls||""),txt); b.setAttribute("aria-pressed",!!o.on); b.onclick=()=>{ o.on=!o.on; b.classList.toggle("on",o.on); b.setAttribute("aria-pressed",o.on); }; return b; };
    const sec=(h,s)=>{ box.appendChild(el("h3","",h)); if(s) box.appendChild(el("p","hint",s)); const d=el("div","schchips"); box.appendChild(d); return d; };
    box.appendChild(el("h3","","Name")); box.appendChild(title);
    const T=sec("Themen",D.topics.length?"Erkannt. Tippe ein Thema an, um es wegzulassen.":"Kein Thema sicher erkannt. Wähle unten eins aus, wenn du möchtest."); D.topics.forEach(t=>T.appendChild(chip(t,esc(t.n))));
    const sel=el("select","txtin"); sel.setAttribute("aria-label","Thema selbst wählen"); sel.innerHTML=`<option value="">+ Thema selbst wählen …</option>`+faecher(P).map(k=>`<optgroup label="${SUBJ[k].n}">${skillsFor(k,P.grade).filter(s=>!/^pet_/.test(s.id)).map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join("")}</optgroup>`).join(""); sel.onchange=()=>{ const id=sel.value; sel.value=""; if(!id||D.topics.some(t=>t.s.includes(id))) return; const t={n:SKI[id].name,s:[id],on:true}; D.topics.push(t); T.appendChild(chip(t,esc(t.n))); }; box.appendChild(sel);
    if(D.m){ const M=sec("Rechnen"); const o={on:true}; const b=chip(o,esc(schoolMathText(D.m))); const f=b.onclick; b.onclick=()=>{ f(); D.mon=o.on; }; M.appendChild(b); }
    if(D.pairs.length){ const V=sec("Vokabeln"); D.pairs.forEach(p=>V.appendChild(chip(p,esc(p.p[0]+" = "+p.p[1])))); }
    const W=sec("Lernwörter","Nur die blauen werden geübt. Orange heißt: unsicher gelesen, bitte prüfen."); const V2=[]; D.words.forEach(w=>W.appendChild(chip(w,esc(w.w),w.bad?" bad":"")));
    const add=el("div","schadd"); const inp=el("input","txtin"); inp.placeholder="Wort dazu, z. B. Hund oder chat = Katze"; inp.setAttribute("aria-label","Wort hinzufügen"); const ab=el("button","softbtn","Dazu"); const put=()=>{ inp.value.split(/[,;\n]/).forEach(x=>{ x=x.trim(); if(!x) return; const m=x.split(/\s*=\s*/); if(m.length===2&&m[0]&&m[1]){ const o={p:[m[0],m[1]],on:true}; D.pairs.push(o); W.appendChild(chip(o,esc(m[0]+" = "+m[1]))); if(D.l==="de") setL("fr"); } else if(/^[\p{L}'\- ]{2,24}$/u.test(x)){ const o={w:x,on:true}; D.words.push(o); W.appendChild(chip(o,esc(x))); } else toast("Das sieht nicht wie ein Wort aus."); }); inp.value=""; inp.focus(); }; ab.onclick=put; inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); put(); } }; add.appendChild(inp); add.appendChild(ab); box.appendChild(add);
    const seg=(lab,key,vals,cb)=>{ const r=el("div","setrow",`<span>${lab}</span>`), s=el("div","segbtns"); const paint=()=>[...s.children].forEach((b,i)=>b.classList.toggle("on",vals[i][0]===D[key])); vals.forEach(([v,n])=>{ const b=el("button","",n); b.onclick=()=>{ D[key]=v; paint(); }; s.appendChild(b); }); r.appendChild(s); box.appendChild(r); paint(); return v=>{ D[key]=v; paint(); }; };
    const setL=seg("Sprache der Wörter","l",[["de","Deutsch"],["fr","Französisch"],["lb","Lëtz."]]); seg("Kommt in der Tagesrunde dran","u",[[7,"1 Woche"],[14,"2 Wochen"],[28,"4 Wochen"]]);
    const sv=el("button","bigbtn green","✓ Übungen anlegen"); sv.onclick=()=>{ if(inp.value.trim()) put(); const pk={id:"s"+Date.now().toString(36),t:title.value.trim()||auto(),d:todayStr(),u:addDays(todayStr(),D.u),l:D.l,w:uniq(D.words.filter(w=>w.on).map(w=>w.w)).slice(0,40),v:D.pairs.filter(p=>p.on).map(p=>p.p).slice(0,40),s:uniq(D.topics.filter(t=>t.on).flatMap(t=>t.s)).slice(0,10),m:D.mon&&D.m?{ops:D.m.ops,max:D.m.max,rows:D.m.rows,dec:D.m.dec}:null};
      if(!pk.w.length&&!pk.v.length&&!pk.s.length&&!pk.m){ toast("Wähle mindestens ein Thema oder ein Wort aus."); return; } P.school=[pk].concat(packs(P)).slice(0,24); save(); close(); toast("Angelegt! Die Übungen sind auf der Startseite und in der Tagesrunde."); renderParents(); }; box.appendChild(sv);
    setTimeout(()=>{ try{ box.scrollIntoView({behavior:"smooth",block:"start"}); }catch(e){} },60); };
  const x=el("button","bigbtn ghost","Abbrechen"); x.style.color="var(--muted)"; x.onclick=close; c.appendChild(x); ov.appendChild(c); document.body.appendChild(ov); }
function packLine(P,pk){ const s=lwSure(P,pk), p=[]; if(s.n) p.push(`${s.n} ${s.n===1?"Wort":"Wörter"}${s.ok?`, ${s.ok} sitzen`:""}`); if((pk.s||[]).length) p.push(`${pk.s.length} ${pk.s.length===1?"Thema":"Themen"}`); if(pk.m) p.push("Rechnen bis "+fmtNum(pk.m.max)); return p.join(" · "); }
function schoolCard(P){ const c=el("div","card"); c.innerHTML=`<h2>🎒 Aus der Schule</h2><p class="hint">Was macht ${esc(P.name||"dein Kind")} gerade in der Schule? Fotografiere die Seite oder tippe die Lernwörter ein. Daraus entstehen eigene Übungen.</p>`;
  const b=el("button","bigbtn blue","📸 Seite hinzufügen"); b.onclick=()=>schoolAdd(P); c.appendChild(b); const d=todayStr();
  packs(P).forEach(pk=>{ const old=pk.u<d, r=el("div","lurow"+(old?" old":""),`<span><b>${esc(pk.t)}</b><br><small>${packLine(P,pk)} · ${old?"nicht mehr in der Tagesrunde":"bis "+niceDate(pk.u)}</small></span>`); const g=el("div","rowbtns");
    if(old){ const e=el("button","softbtn","🔁 Wieder 2 Wochen"); e.onclick=()=>{ pk.u=addDays(d,14); save(); renderParents(); }; g.appendChild(e); }
    const x=el("button","softbtn danger","Löschen"); let arm=false; x.onclick=()=>{ if(!arm){ arm=true; x.textContent="Sicher?"; setTimeout(()=>{ arm=false; x.textContent="Löschen"; },4000); return; } P.school=packs(P).filter(k=>k!==pk); wegMerken(P,wegKey.school(pk)); P.auf=(P.auf||[]).filter(o=>o.ref!==pk.id||wegMerken(P,wegKey.auf(o))); if(P.cur) P.cur=null; save(); renderParents(); }; g.appendChild(x); r.appendChild(g); c.appendChild(r); });
  const r=el("div","setrow","<span>In die Tagesrunde mischen</span>"), s=el("div","segbtns"); [["an","An"],["aus","Aus"]].forEach(([v,n])=>{ const k=el("button",(P.schoolMix||"an")===v?"on":"",n); k.onclick=()=>{ P.schoolMix=v; save(); renderParents(); }; s.appendChild(k); }); r.appendChild(s); c.appendChild(r); return c; }

/* ================= 3) AUFTRÄGE, PRÜFUNG, SO GEHT ES, KOPFRECHNEN ================= */
/* P.auf=[{id,k:"skill"|"pack",ref,n:Runden,got,u:bis,done}] */
function orderName(P,o){ return o.k==="skill"?(SKI[o.ref]?SKI[o.ref].name:""):((packs(P).find(k=>k.id===o.ref)||{}).t||""); }
function orderAdd(P,o){ P.auf=(P.auf||[]).filter(x=>!x.done||x.done>=addDays(todayStr(),-14)); if(P.auf.filter(x=>!x.done).length>=8){ toast("Es sind schon 8 Aufträge offen. Das reicht erst einmal."); return false; } P.auf.push(Object.assign({id:"a"+Date.now().toString(36),n:2,got:0,u:addDays(todayStr(),7)},o)); save(); toast("📌 Auftrag liegt auf der Startseite: 2 Runden bis "+niceDate(addDays(todayStr(),7))); return true; }
function orderCount(P,c){ let msg=""; (P.auf||[]).forEach(o=>{ if(o.done||msg) return; if((o.k==="skill"&&!c.pk&&c.skill===o.ref)||(o.k==="pack"&&c.pk===o.ref)){ o.got++; if(o.got>=o.n){ o.done=todayStr(); einmal(P,"a:"+o.id,()=>earn(P,10)); msg=`<p>📌 <b>Auftrag geschafft!</b> Dafür gibt es 10 Münzen extra.</p>`; } else msg=`<p>📌 Auftrag: Runde ${o.got} von ${o.n} geschafft.</p>`; } }); return msg; }
function ordersCard(P){ const c=el("div","card"); c.innerHTML=`<h2>📌 Aufträge</h2><p class="hint">Du legst fest, was als Nächstes geübt wird, zum Beispiel vor einer Prüfung. Aufträge gibst du unten beim Schulstoff oder hier für ein Schulpaket.</p>`; const L=(P.auf||[]).filter(o=>orderName(P,o));
  if(!L.length) c.appendChild(el("p","hint","Noch keine Aufträge.")); L.forEach(o=>{ const late=!o.done&&o.u<todayStr(); const r=el("div","lurow",`<span>${o.done?"✅":late?"⏰":"📌"} <b>${esc(orderName(P,o))}</b><br><small>${o.done?"geschafft am "+niceDate(o.done):`${o.got} von ${o.n} Runden · bis ${niceDate(o.u)}`}</small></span>`); const x=el("button","softbtn","Weg"); x.setAttribute("aria-label","Auftrag entfernen: "+orderName(P,o)); x.onclick=()=>{ P.auf=P.auf.filter(q=>q!==o); wegMerken(P,wegKey.auf(o)); save(); renderParents(); }; r.appendChild(x); c.appendChild(r); });
  const free=packsNow(P).filter(k=>!L.some(o=>o.ref===k.id&&!o.done)); free.slice(0,4).forEach(k=>{ const b=el("button","softbtn","📌 "+esc(k.t)); b.style.margin="6px 6px 0 0"; b.onclick=()=>{ if(orderAdd(P,{k:"pack",ref:k.id})) renderParents(); }; c.appendChild(b); }); return c; }
/* Karte auf der Startseite des Kindes */
function schoolHome(P){ const now=packsNow(P), au=(P.auf||[]).filter(o=>!o.done&&orderName(P,o)); if(!now.length&&!au.length) return null; const c=el("div","card schhome"); c.innerHTML="<h2>🎒 Für die Schule</h2>";
  au.forEach(o=>{ const b=el("button","bigbtn gold",`📌 ${esc(orderName(P,o))}<small>Auftrag · Runde ${o.got+1} von ${o.n}</small>`); b.onclick=()=>{ if(o.k==="pack") packStart(P,packs(P).find(k=>k.id===o.ref)); else startRound(todayStr(),"skill",false,{skill:o.ref}); }; c.appendChild(b); });
  now.filter(k=>!au.some(o=>o.ref===k.id)).slice(0,4).forEach(k=>{ const b=el("button","bigbtn blue",`${esc(k.t)}<small>${packLine(P,k)}</small>`); b.onclick=()=>packStart(P,k); c.appendChild(b); }); return c; }
/* Prüfung: 8 Aufgaben zu einem Thema, ohne Hilfe vom Tier. P.med[id]=1 Bronze, 2 Silber, 3 Gold */
const MEDAL=["","🥉","🥈","🥇"];
function examDone(P,c,ok,n){ const m=ok>=n?3:ok>=n-1?2:ok>=n-2?1:0; P.med=P.med||{}; const old=P.med[c.skill]||0; if(m>old){ P.med[c.skill]=m; einmal(P,"p:"+c.skill+":"+m,()=>earn(P,m*5)); } return m?`<p style="font-size:3rem;margin:0">${MEDAL[m]}</p><p><b>${["","Bronze","Silber","Gold"][m]}!</b> ${ok} von ${n} sofort richtig.${m>old?` Dafür gibt es ${m*5} Münzen extra.`:""}</p>`:`<p><b>${ok} von ${n}</b> sofort richtig. Für Bronze brauchst du ${n-2}. Übe noch ein bisschen, dann klappt es.</p>`; }
const NOHOW=/^(d_lesen|f_lecture|x_sudoku|x_code|x_merk|p_lesen)$/;   // hier gibt es keinen festen Lösungsweg
/* „So geht es“: ein Beispiel, der Lösungsweg erscheint Schritt für Schritt */
function showHow(P,sk){ const ov=el("div","overlay"), c=el("div","card howto"); let seed=(Date.now()>>>0)%1e9; const tip=SKILL_TIPS[sk.id]||TIPS_MORE[sk.id]||"";
  const draw=()=>{ c.innerHTML=""; let t=null, best=null; for(let i=0;i<40;i++){ let x=genTask({s:sk.id,seed:++seed,lv:Math.max(0,lvFor(P,sk.id,todayStr())-1)},P.grade); if(x.kind==="unit"&&x.qs&&x.qs.length){ const y=x.qs.slice().sort((a,b)=>solutionParts(b).steps.length-solutionParts(a).steps.length)[0]; x=Object.assign({},y,{sub:x.sub,skill:x.skill,intro:x.text||""}); } if(["blitz","multi","unit","sudoku","code","merk"].includes(x.kind)||x.skill!==sk.id) continue; const S=solutionParts(x); if(S.steps.length>=2){ t=x; break; } if(!best||S.steps.length>solutionParts(best).steps.length) best=x; } t=t||best;
    c.appendChild(el("h2","",`💡 So geht es: ${esc(sk.name)}`)); if(tip) c.appendChild(el("div","soltip",tip));
    if(t){ const S=solutionParts(t); if(t.intro) c.appendChild(el("div","readbox",t.intro)); c.appendChild(el("p","howq",`<b>Beispiel:</b> ${t.q}`)); if(t.show) c.appendChild(el("div","show",t.show)); const w=t.sayWord||(t.hear&&t.hear[0]); if(w){ const b=el("button","softbtn","🔊 Hören"); b.onclick=()=>speak(w,t.lang||(t.hear&&t.hear[1])||"de-DE",true); c.appendChild(b); } if(t.kind==="choice"&&!t.htmlopt) c.appendChild(el("p","hint","Zur Auswahl: "+t.opts.join(" · ")));
      const ol=el("ol","solsteps"); c.appendChild(ol); const fin=el("div",""); c.appendChild(fin); let k=0; const nx=el("button","bigbtn blue","Nächster Schritt ▶"); const list=S.steps.slice(); if(S.ans) list.push({ans:1}); if(S.expl) list.push({ex:S.expl});
      const step=()=>{ const s=list[k++]; if(s==null) return; if(s.ans) fin.appendChild(el("div","solans",`<span class="hint">Lösung:</span><div>${S.ans}</div>`)); else if(s.ex) fin.appendChild(el("div","solexpl",s.ex)); else ol.appendChild(el("li","",s)); if(typeof s==="string"&&ST.settings.sound==="an") speak(strip(s).replace(/→/g,", ").replace(/[✓✗]/g,""),"de-DE"); if(k>=list.length) nx.remove(); }; nx.onclick=step; c.appendChild(nx); if(!list.length) nx.remove(); }
    const a=el("button","bigbtn","🔁 Noch ein Beispiel"); a.onclick=draw; c.appendChild(a); const go=el("button","bigbtn gold","▶ Jetzt selbst üben"); go.onclick=()=>{ stopSpeech(); ov.remove(); startRound(todayStr(),"skill",false,{skill:sk.id}); }; c.appendChild(go); const x=el("button","bigbtn ghost","Zurück"); x.style.color="var(--muted)"; x.onclick=()=>{ stopSpeech(); ov.remove(); }; c.appendChild(x); };
  draw(); ov.onclick=e=>{ if(e.target===ov){ stopSpeech(); ov.remove(); } }; ov.appendChild(c); document.body.appendChild(ov); }
/* Kopfrechen-Runde: 60 Sekunden, gemessen wird nur am eigenen Rekord. P.kopf={best,med,last} */
function mentalTask(R,g,k){ const h=k>=12?1:0, I=R.int; let a,b; const o=R.pick(g===1?["+","+","−"]:g===2?["+","−","·"]:g<=4?["+","−","·",":"]:["+","−","·",":","·"]);
  if(o==="+"){ const m=g===1?(h?20:10):g===2?(h?100:50):g<=4?(h?500:100):(h?2000:500), r=I(3,m); a=I(1,r-1); b=r-a; if(g>=3&&!h){ a=Math.round(a/10)*10||10; } return [`${a} + ${b}`,a+b]; }
  if(o==="−"){ const m=g===1?(h?20:10):g===2?(h?100:50):g<=4?(h?500:100):(h?2000:500); a=I(3,m); b=I(1,a-1); if(g>=3&&!h){ b=Math.max(1,Math.min(a,Math.round(b/10)*10)); } return [`${a} − ${b}`,a-b]; }
  if(o==="·"){ if(g===2){ a=R.pick([2,5,10]); b=I(1,10); } else if(g<=4){ a=I(2,10); b=I(2,10); } else { a=I(3,h?25:12); b=I(3,10); } if(R.chance(.5)) [a,b]=[b,a]; return [`${a} · ${b}`,a*b]; }
  b=I(2,10); a=I(2,g>=5&&h?20:10); return [`${a*b} : ${b}`,a]; }
function mentalStart(P){ const ov=el("div","overlay"), c=el("div","card kopf"); const R=RNDG; let n=0, left=60, buf="", t=null, tm=0, wrong=0; P.kopf=P.kopf||{best:0,med:0,last:""};
  const end=()=>{ clearInterval(tm); document.removeEventListener("keydown",kd); }; const close=()=>{ end(); ov.remove(); renderPath(); }; const TH=[0,5,10,15][0], th=P.grade<=1?[5,9,14]:P.grade===2?[6,11,16]:[7,13,19];
  const intro=()=>{ c.innerHTML=`<h2>⚡ Kopfrechen-Runde</h2><p>60 Sekunden. Wie viele Aufgaben schaffst du? Falsche Antworten kosten nichts.</p><p class="hint">🥉 ab ${th[0]} · 🥈 ab ${th[1]} · 🥇 ab ${th[2]}${P.kopf.best?` · Dein Rekord: <b>${P.kopf.best}</b>`:""}</p>`; const g=el("button","bigbtn gold","Los! ▶"); g.onclick=play; c.appendChild(g); const x=el("button","bigbtn ghost","Zurück"); x.style.color="var(--muted)"; x.onclick=close; c.appendChild(x); };
  let qd,ad,td; const next=()=>{ let m; do{ m=mentalTask(R,P.grade,n); }while(t&&m[0]===t[0]); t=m; buf=""; qd.textContent=t[0]+" ="; ad.textContent="?"; ad.className="numbox"; };
  const press=k=>{ if(left<=0) return; if(k==="⌫") buf=buf.slice(0,-1); else if(k==="↷"){ next(); return; } else if(buf.length<6) buf+=k; ad.textContent=buf||"?"; if(buf.length&&+buf===t[1]){ n++; SFX.ok(); ad.classList.add("good"); td.nextSibling.textContent="✓ "+n; setTimeout(()=>{ if(left>0) next(); },160); } else if(buf.length>=String(t[1]).length){ wrong++; SFX.bad(); ad.classList.add("err"); setTimeout(()=>{ if(left>0){ buf=""; ad.textContent="?"; ad.className="numbox"; } },350); } };
  const kd=e=>{ if(/^[0-9]$/.test(e.key)) press(e.key); else if(e.key==="Backspace") press("⌫"); };
  const play=()=>{ c.innerHTML=""; const top=el("div","kopftop"); td=el("b","","60 s"); top.appendChild(td); top.appendChild(el("b","","✓ 0")); c.appendChild(top); const bar=el("div","ocrbar","<div style='width:100%'></div>"); c.appendChild(bar); qd=el("div","bigtxt",""); qd.style.textAlign="center"; ad=el("div","numbox","?"); c.appendChild(qd); c.appendChild(ad); const kp=el("div","keypad kp3"); ["7","8","9","4","5","6","1","2","3","⌫","0","↷"].forEach(k=>{ const b=el("button",/\d/.test(k)?"":"muted",k); if(k==="↷") b.setAttribute("aria-label","Andere Aufgabe"); if(k==="⌫") b.setAttribute("aria-label","Löschen"); b.onclick=()=>press(k); kp.appendChild(b); }); c.appendChild(kp); document.addEventListener("keydown",kd); next(); const t0=Date.now();
    tm=setInterval(()=>{ if(!ov.isConnected){ end(); return; } left=Math.max(0,60-(Date.now()-t0)/1000); td.textContent=Math.ceil(left)+" s"; bar.firstChild.style.width=left/60*100+"%"; if(left<=0){ end(); setTimeout(done,250); } },200); };
  const done=()=>{ const K=P.kopf, m=n>=th[2]?3:n>=th[1]?2:n>=th[0]?1:0, rec=n>K.best, first=K.last!==todayStr(); let coins=0; if(first&&n>0){ coins+=3; einmalTag(P,"kr",()=>earn(P,3)); } if(m>K.med){ coins+=m*5; einmal(P,"km:"+m,()=>earn(P,m*5)); } K.best=Math.max(K.best,n); K.med=Math.max(K.med,m); K.last=todayStr(); save(); SFX.win(); if(rec) confetti(16);
    c.innerHTML=`<h2>${rec?"Neuer Rekord! 🎉":"Fertig!"}</h2><p style="font-size:3rem;margin:0;text-align:center">${MEDAL[m]||"💪"}</p><p style="text-align:center"><b>${n} Aufgaben</b> richtig${K.best>n?` · Rekord ${K.best}`:""}${coins?` · +${coins} 🪙`:""}</p>`; n=0; left=60; wrong=0; t=null; const g=el("button","bigbtn gold","🔁 Noch einmal"); g.onclick=play; c.appendChild(g); const x=el("button","bigbtn blue","Fertig"); x.onclick=close; c.appendChild(x); };
  intro(); ov.appendChild(c); document.body.appendChild(ov); }

/* ================= 4) LESEHILFE UND SCHMIERBLATT ================= */
/* P.lese={sil:"an",gross:"an"}: Silben abwechselnd blau und rot, größere Schrift mit mehr Abstand */
const NOSIL=/^(d_silben|d_silbenzahl|d_silbenbau|d_blitz)$/;
function silbeWrap(root){ const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\p{L}{2,}/u.test(n.nodeValue)&&!n.parentElement.closest("svg,button.spk,.ospk,.softbtn,.sil,.subtag,.taskhead")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}); const L=[]; while(w.nextNode()) L.push(w.currentNode); let k=0;
  L.forEach(n=>{ const f=document.createDocumentFragment(); n.nodeValue.split(/(\p{L}+)/u).forEach(p=>{ if(!/\p{L}/u.test(p)){ if(p) f.appendChild(document.createTextNode(p)); return; } const s=el("span","sil"); window.LZSilben.silben(p).forEach(x=>{ const i=document.createElement("i"); i.className="s"+(k++%2); i.textContent=x; s.appendChild(i); }); f.appendChild(s); }); n.replaceWith(f); }); }
let SILOBS=null;
function readAid(t,card){ const P=RUN&&RUN.P, a=(P&&P.lese)||{}; card.classList.toggle("lesegross",a.gross==="an"); if(SILOBS){ SILOBS.disconnect(); SILOBS=null; } if(a.sil!=="an"||t.sub==="fr"||t.sub==="lb"||NOSIL.test(t.skill)||t.kind==="letters"||(t.kind==="order"&&t.lw)) return;
  const go=()=>card.querySelectorAll(".bubble>span,.show,.opt,.readbox,.midtxt,.dchip,.soltip,.solsteps,.solexpl").forEach(x=>{ if(!x.closest(".flashw")) silbeWrap(x); }); go(); SILOBS=new MutationObserver(()=>{ SILOBS.disconnect(); go(); if(card.isConnected) SILOBS.observe(card,{childList:true,subtree:true}); }); SILOBS.observe(card,{childList:true,subtree:true}); }
function readCard(P){ const c=el("div","card"); c.innerHTML=`<h2>📖 Lesehilfe für ${esc(P.name||"das Kind")}</h2><p class="hint">Hilft, wenn das Lesen noch stockt. Silben erscheinen abwechselnd <span class="sil"><i class="s0">blau</i> <i class="s1">rot</i></span>. Die App trennt nach Regeln, einzelne seltene Wörter können falsch getrennt sein.</p>`; P.lese=P.lese||{};
  [["Silben färben (deutsche Aufgaben)","sil"],["Große Schrift mit viel Abstand","gross"]].forEach(([n,k])=>{ const r=el("div","setrow",`<span>${n}</span>`), s=el("div","segbtns"); [["an","An"],["aus","Aus"]].forEach(([v,l])=>{ const b=el("button",(P.lese[k]||"aus")===v?"on":"",l); b.onclick=()=>{ P.lese[k]=v; save(); renderParents(); }; s.appendChild(b); }); r.appendChild(s); c.appendChild(r); }); c.appendChild(el("p","hint","Eigene Übungen dazu stehen beim Kind unter „Üben“, Deutsch: Wort-Detektiv, b d p q, Silben-Baukasten, Quatschwörter, Satz-Detektiv und Blitzlesen.")); return c; }
/* Schmierblatt: zum Zeichnen und Rechnen neben der Aufgabe, wird nicht gespeichert */
function padBtn(t,card){ if(t.sub!=="ma"&&t.sub!=="lo") return; const b=el("button","softbtn padbtn","✏️ Schmierblatt"); let box=null; b.onclick=()=>{ if(box){ box.remove(); box=null; b.textContent="✏️ Schmierblatt"; return; } b.textContent="✏️ Schmierblatt zu"; box=el("div","pad"); const cv=document.createElement("canvas"); cv.setAttribute("aria-label","Schmierblatt zum Zeichnen"); const bar=el("div","padbar"); let col="#22304f", wide=3; [["#22304f","⚫"],["#d23b3b","🔴"],["#2563b8","🔵"],["","🧽"]].forEach(([k,l],i)=>{ const x=el("button","softbtn"+(i?"":" on"),l); x.setAttribute("aria-label",["schwarz","rot","blau","Radierer"][i]); x.onclick=()=>{ col=k; wide=k?3:22; bar.querySelectorAll(".on").forEach(y=>y.classList.remove("on")); x.classList.add("on"); }; bar.appendChild(x); }); const cl=el("button","softbtn","Leeren"); bar.appendChild(cl); box.appendChild(cv); box.appendChild(bar); b.insertAdjacentElement("afterend",box);
    const d=Math.min(2,window.devicePixelRatio||1), W=box.clientWidth, H=230; cv.width=W*d; cv.height=H*d; cv.style.height=H+"px"; const x=cv.getContext("2d"); x.scale(d,d); x.lineCap=x.lineJoin="round"; cl.onclick=()=>x.clearRect(0,0,W,H); let p=null; const pos=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
    cv.onpointerdown=e=>{ e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(q){} p=pos(e); line(p,p); }; cv.onpointermove=e=>{ if(!p) return; const q=pos(e); line(p,q); p=q; }; cv.onpointerup=cv.onpointercancel=()=>{ p=null; }; function line(a,q){ x.globalCompositeOperation=col?"source-over":"destination-out"; x.strokeStyle=col||"#000"; x.lineWidth=wide; x.beginPath(); x.moveTo(a[0],a[1]); x.lineTo(q[0]+.01,q[1]); x.stroke(); } }; card.appendChild(b); }
/* Wort nur kurz zeigen, wenn das Gerät keine Stimme hat */
function flashWord(host,w,ms){ const f=el("div","bigtxt flashw",esc(w)); host.appendChild(f); setTimeout(()=>{ f.textContent="❓"; },ms||2500); return f; }
