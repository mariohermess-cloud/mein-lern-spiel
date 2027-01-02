/* Lern-Zoo: Welche Ansicht passt zum Gerät? Setzt genau eine Klasse an <html>, app/ansicht.css richtet sich danach.
     handy           Handy hochkant und schmale Fenster: nur das Wichtigste, der Rest liegt einen Tipp tiefer
     handy hquer     Handy quer: wie Handy, die Leiste steht links
     tablet          Tablet hochkant: mehr auf einmal
     tablet quer     Tablet quer und Computer: Leiste links, zwei Spalten
   Neue Seite: das Wichtigste zuerst, Zusätzliches nur bei TABLET() anhängen oder in akk(…,"tab") legen. */
const TABLET=()=>document.documentElement.classList.contains("tablet"), QUER=()=>document.documentElement.classList.contains("quer");
function ansicht(){ const h=document.documentElement, w=innerWidth, t=w>=700&&Math.min(screen.width,screen.height)>=600, alt=h.dataset.ansicht;
  /* Die Bildschirmtastatur macht das Fenster niedriger. Das ist kein Drehen, darum bleibt beim Tippen alles, wie es ist. */
  if(alt&&/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||"")) return false;
  const neu=t?(w>=1000&&w>innerHeight?"tablet quer":"tablet"):(w>=560&&w>innerHeight?"handy hquer":"handy"); if(neu===alt) return false;
  h.classList.remove("handy","hquer","tablet","quer"); h.classList.add(...neu.split(" ")); h.dataset.ansicht=neu; return true; }
ansicht();
/* Beim Drehen nur die Übersichtsseiten neu zeichnen. Aufgaben, Spiele und der Elternbereich behalten ihren Stand. */
{ let warte=0; const pruef=()=>{ clearTimeout(warte); warte=setTimeout(()=>{ if(!ansicht()||document.body.classList.contains("ingame")||!prof()) return; const s=document.querySelector(".screen.active"), k=s&&s.id.slice(4), f={home:renderHome,path:renderPath,zoo:renderZoo,album:renderAlbum,games:renderGames,karten:renderKarten,lernen:renderLernen,zusammen:renderZusammen,zahlen:()=>document.querySelector("#scr-zahlen .knliste")?knSeite():document.querySelector("#scr-zahlen .zsende")||renderZahlen(),familie:renderFamilie,ich:renderIch,start:()=>renderStart(NEU?false:true)}[k]; if(!f) return; pet3dStop(); f(); },160); };
  addEventListener("resize",pruef); document.addEventListener("focusout",pruef); }
/* Zwei Spalten: auf dem Tablet nebeneinander, sonst untereinander */
function spalten(cls){ const d=el("div","spalten "+(cls||"")), a=el("div","sp1"), b=el("div","sp2"); d.append(a,b); return [d,a,b]; }
/* Aufgabe in Teile legen: Frage mit Bild (.tl), Antwort (.tr), Hilfen (.hilfen), Rückmeldung und Lösungsweg (.tu).
   Untereinander auf Handy und Tablet hochkant, nebeneinander auf dem Tablet quer. Sortieren, Verbinden und Blitzrunde brauchen die ganze Breite. */
function aufgabeOrdnen(t,card){ const teil=c=>el("div",c), l=teil("tl"), r=teil("tr"), h=teil("hilfen"), u=teil("tu"), K=[...card.children].slice(1), fb=K.find(x=>x.classList.contains("feedback")), breit=/^(sort|match|blitz)$/.test(t.kind); let vorn=true;
  K.forEach(x=>{ if(x.matches(".lotipp,.pethelp,.etbtn,.rzbtn,.padbtn")) h.appendChild(x); else if(x===fb) u.appendChild(x); else if(vorn&&x.matches(".kelvin,.guideline,.show,.readbox,.locode:not(.merk)")) l.appendChild(x); else { vorn=false; r.appendChild(x); } });
  const ph=h.querySelector(".pethelp"); if(ph) h.prepend(ph); card.append(l,r,h,u); if(l.querySelector(".readbox")){ r.appendChild(u); }   // beim Lesetext steht die Rückmeldung bei der Frage
  card.classList.toggle("nb",!breit); card.classList.toggle("ganz",breit); card.classList.remove("etan"); }
