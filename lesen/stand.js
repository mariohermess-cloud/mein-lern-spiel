/* Lesen: Spielstand, Personen, Punkte, kleine Bausteine.
   lesen_v1 = {v,a,p:{<Person>:q},quiz:[…]}. Schlüssel einer Person: "z:"+Profil im Lern-Zoo oder "l:"+Profil im Labor. Name, Klasse und Aussehen kommen immer von dort.
   q.g[id]    Geschichte: r gelesen am, n beste Punkte, s Schwierigkeit, voll alles richtig, w Sterne vom Kind
   q.b[]      echte Bücher: {id,t,a,s Seiten,an auf Seite,st merk|liest|fertig,herz,w Sterne,tb Lesetagebuch,d Datum,ok bestätigt,pkt}
   q.zeit     Minuten je Tag, q.art richtig/gestellt je Frageart, q.pk Punkte je Schuljahr, q.abz Abzeichen mit Datum */
"use strict";
const KEY="lesen_v1", $=id=>document.getElementById(id);
let DB=(()=>{ try{ const s=JSON.parse(localStorage.getItem(KEY)); if(s&&s.p) return s; }catch(e){} return {v:1,a:null,p:{},quiz:[]}; })();
const speichere=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(DB)); }catch(e){ toast("Der Speicher auf diesem Gerät ist voll."); } };
const heute=d=>{ d=d||new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }, tagVor=n=>{ const d=new Date(); d.setDate(d.getDate()-n); return heute(d); };
const datumText=s=>new Date(s+"T12:00").toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"});
/* Das Schuljahr zählt ab September */
const schuljahr=d=>{ d=d?new Date(d+"T12:00"):new Date(); return d.getFullYear()-(d.getMonth()<8?1:0); }, sjText=j=>`${j}/${String(j+1).slice(2)}`;

/* ---------- Personen ---------- */
const lies=k=>{ try{ return JSON.parse(localStorage.getItem(k))||null; }catch(e){ return null; } };
const ZOO=()=>lies("lernspiel_v2")||{}, zooL=()=>Object.values(ZOO().profiles||{}).filter(p=>!p.lyc), labL=()=>Object.values((lies("labor_v1")||{}).p||{}).filter(p=>!p.erw&&!p.weg);
const LYC={7:"7e",8:"6e",9:"5e",10:"4e",11:"3e",12:"2e",13:"1re"};
function person(k){ const id=(k||"").slice(2); if(/^z:/.test(k||"")){ const p=zooL().find(x=>x.id===id); return p?{k,id,art:p.erw?"erw":"kind",name:p.name||(p.erw?"Ich":"Lern-Held"),vor:!p.erw&&!p.grade,kl:p.erw?9:p.grade||1,klT:p.erw?"Erwachsen":p.grade?p.grade+". Klasse":"Vorschule",stil:p.erw?"d":/^[ab]$/.test(p.stil)?p.stil:p.grade<=2?"a":"b",bild:p.erw?"":p.tb||"",sil:p.lese&&p.lese.sil==="an",gross:p.lese&&p.lese.gross==="an",zur:"../index.html?wer="+encodeURIComponent(id)}:null; }
  if(/^l:/.test(k||"")){ const p=labL().find(x=>x.id===id); return p?{k,id,art:"lyc",name:p.name||"Ohne Namen",kl:p.y<=9?7:8,klT:LYC[p.y]||"",stil:"c",bild:"",zur:"../labor/index.html?p="+encodeURIComponent(id)}:null; } return null; }
const alle=()=>[...zooL().map(p=>person("z:"+p.id)),...labL().map(p=>person("l:"+p.id))].filter(Boolean);
let ICH=null;   // Person, für die gerade gelesen wird
function Q(k){ k=k||DB.a; const q=DB.p[k]||(DB.p[k]={}); ["g","zeit","art","pk","abz","set"].forEach(x=>q[x]=q[x]||{}); ["b","merk","herz"].forEach(x=>q[x]=q[x]||[]); return q; }
/* Stufe der Geschichten: Deutsch nach Klasse, Französisch in drei Stufen */
const stufeFuer=(P,l)=>l==="fr"?P.kl<=4?3:P.kl<=6?5:7:P.kl;
const STUFE={1:"1. Klasse",2:"2. Klasse",3:"3. Klasse",4:"4. Klasse",5:"5. Klasse",6:"6. Klasse",7:"7e bis 5e",8:"4e bis 1re",9:"Erwachsene"}, STUFEFR={3:"Leicht, ab 3. Klasse",5:"Mittel, ab 5. Klasse",7:"Schwerer, ab 7e"};
const stufeText=g=>g.l==="fr"?"Französisch, "+{3:"leicht",5:"mittel",7:"schwerer"}[g.st]:STUFE[g.st];
const tempo=st=>({1:35,2:55,3:80,4:100,5:120,6:135})[st]||190, minutenFuer=g=>Math.max(1,Math.round(woerter(g)/(g.l==="fr"?tempo(g.st)*.75:tempo(g.st))));

/* ---------- Punkte ---------- */
const punkte=(q,j)=>q.pk[j==null?schuljahr():j]||0;
function plusPunkte(q,n){ const j=schuljahr(); q.pk[j]=(q.pk[j]||0)+n; }
function plusZeit(q,m){ q.zeit[heute()]=+Math.min(600,(q.zeit[heute()]||0)+m).toFixed(1); }
/* Münzen für den Zoo: Die Startseite bucht sie ein (leseLohn in app/seiten.js). Höchstens 15 am Tag. */
function muenzen(n){ if(!ICH||ICH.art!=="kind") return 0; const q=Q(); if(!q.mz||q.mz.d!==heute()) q.mz={d:heute(),n:0}; n=Math.min(n,15-q.mz.n); if(n<=0) return 0; q.mz.n+=n; try{ const L=JSON.parse(localStorage.getItem("lesen_lohn")||"[]"); L.push({kind:ICH.id,n,d:heute()}); localStorage.setItem("lesen_lohn",JSON.stringify(L)); }catch(e){} return n; }
const lesetage=(q,n)=>{ let z=0; for(let i=0;i<n;i++) if((q.zeit[tagVor(i)]||0)>=2) z++; return z; };
const gelesen=q=>Object.keys(q.g).filter(id=>GESCH[id]&&q.g[id].r), fertigeB=q=>q.b.filter(b=>b.st==="fertig");

/* ---------- Abzeichen: [Name, was dafür nötig ist, Zeichen, geschafft?] ---------- */
const nArt=(q,a)=>gelesen(q).filter(id=>GESCH[id].art===a&&q.g[id].n).length;
const ABZ={
  p1:["Bronze-Buch","50 Lesepunkte in einem Schuljahr","medal",q=>punkte(q)>=50], p2:["Silber-Buch","150 Lesepunkte in einem Schuljahr","medal",q=>punkte(q)>=150], p3:["Gold-Buch","400 Lesepunkte in einem Schuljahr","trophy",q=>punkte(q)>=400],
  b1:["Erstes echtes Buch","Ein Buch aus dem Regal lesen und ins Tagebuch schreiben","books",q=>q.b.some(b=>b.pkt)], b5:["Bücherfreund","Fünf echte Bücher","books",q=>q.b.filter(b=>b.pkt).length>=5], b15:["Bücherwurm","Fünfzehn echte Bücher","crown-simple",q=>q.b.filter(b=>b.pkt).length>=15],
  w7:["Dranbleiber","An 10 von 14 Tagen gelesen","flame",q=>lesetage(q,14)>=10], k3:["Meisterleser","Dreimal „Knifflig“ ohne Fehler","brain",q=>Object.values(q.g).filter(g=>g.voll===3).length>=3], fr:["Zweisprachig","Drei französische Geschichten mit Quiz","translate",q=>gelesen(q).filter(id=>GESCH[id].l==="fr"&&q.g[id].n).length>=3], qm:["Quizmacher","Ein eigenes Quiz mit fünf Fragen anlegen","note-pencil",q=>!!q.qm],
  tiere:["Tierkenner","Drei Tiergeschichten mit Quiz","paw-print",q=>nArt(q,"tiere")>=3], maerchen:["Sagenkenner","Drei Märchen oder Sagen mit Quiz","crown-simple",q=>nArt(q,"maerchen")>=3], abenteuer:["Abenteurer","Drei Abenteuer mit Quiz","binoculars",q=>nArt(q,"abenteuer")>=3], krimi:["Spürnase","Drei Krimis mit Quiz","magnifying-glass",q=>nArt(q,"krimi")>=3], alltag:["Menschenkenner","Drei Geschichten aus dem Alltag mit Quiz","chats-circle",q=>nArt(q,"alltag")>=3], wissen:["Forscher","Drei Wissenstexte mit Quiz","lightbulb",q=>nArt(q,"wissen")>=3]};
function neueAbzeichen(){ const q=Q(), N=Object.keys(ABZ).filter(k=>!q.abz[k]&&ABZ[k][3](q)); N.forEach(k=>q.abz[k]=heute()); return N; }

/* ---------- Bausteine ---------- */
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
function el(t,c,h){ const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e; }
function knopf(h,c,f,lab){ const b=el("button",c==null?"knopf":c,h); b.type="button"; b.onclick=f; if(lab) b.setAttribute("aria-label",lab); return b; }
const mz=(n,a,b)=>`${n} ${n===1?a:b}`, misch=L=>{ L=[...L]; for(let i=L.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [L[i],L[j]]=[L[j],L[i]]; } return L; };
let TO; function toast(t,ms){ let e=$("toast"); if(!e){ e=el("div"); e.id="toast"; e.setAttribute("role","status"); document.body.appendChild(e); } e.textContent=t; e.classList.add("da"); clearTimeout(TO); TO=setTimeout(()=>e.classList.remove("da"),ms||2800); }
/* Blatt von unten. zu() schließt es. */
function blattUnten(titel,inhalt,beiZu){ const alt=document.activeElement, d=el("div","dunkel"), u=el("div","unten"); u.setAttribute("role","dialog"); u.setAttribute("aria-modal","true"); u.setAttribute("aria-label",titel); const zu=()=>{ d.remove(); u.remove(); document.removeEventListener("keydown",esc1); if(beiZu) beiZu(); if(alt&&alt.isConnected) alt.focus({preventScroll:true}); }, esc1=e=>{ if(e.key==="Escape") zu(); }; const k=el("div","ukopf",`<h2>${esc(titel)}</h2>`), x=knopf(sym("x"),"rund",zu,"Schließen"); k.appendChild(x); u.append(k,inhalt); d.onclick=zu; document.addEventListener("keydown",esc1); document.body.append(d,u); requestAnimationFrame(()=>u.classList.add("da")); x.focus({preventScroll:true}); return zu; }
function seg(L,jetzt,f,lab){ const g=el("div","seg"); if(lab) g.setAttribute("aria-label",lab); g.setAttribute("role","group"); L.forEach(([v,t])=>{ const b=knopf(t,v===jetzt?"an":"",()=>f(v)); b.setAttribute("aria-pressed",v===jetzt); g.appendChild(b); }); return g; }
/* Bild zu einer Geschichte: Tier, Emoji-Bild oder schlichtes Zeichen */
const SUESS=new Set("bear beaver blowfish cat chameleon chicken chipmunk clownfish cow crab crocodile deer dog dolphin dove dragon duck elephant fox frog giraffe goat hamster hedgehog hippo horse jellyfish kangaroo koala ladybug leopard lion lizard lobster monkey narwhal octopus orca otter owl panda penguin pig polarbear rabbit raccoon rhino seahorse seal shark sheep sloth snake spider tiger turtle unicorn whale wolf zebra".split(" ").filter(x=>x!=="sheep"));
const EMOJI=/\p{Extended_Pictographic}/u;
function bildUrl(b){ if(EMOJI.test(b)) return `../symbole/3d/${[...b].filter(x=>x!=="\ufe0f").map(x=>x.codePointAt(0).toString(16)).join("-")}.webp`; if(SYM[b]) return ""; return `../tiere/${ICH&&ICH.stil==="a"&&SUESS.has(b)?"suess":"echt"}/${b}.webp`; }
const bild=b=>{ const u=bildUrl(b); return u?`<img src="${u}" alt="" decoding="async" draggable="false">`:sym(b,1); };

/* ---------- Vorlesen mit der Stimme des Geräts ---------- */
let SPR=0; function still(){ SPR++; ML.weg(); try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} document.querySelectorAll(".liest").forEach(x=>x.classList.remove("liest")); }
function stimme(l){ const v=speechSynthesis.getVoices().filter(x=>x.lang.toLowerCase().startsWith(l)), n=((ZOO().settings||{}).voices||{})[l]; return n&&v.find(x=>x.voiceURI===n||x.name===n||typeof n==="string"&&n.startsWith(x.name))||v.find(x=>x.localService)||v[0]; }
/* Vorschule: Geschichten und Fragen werden von selbst vorgelesen, außer der Ton ist im Lern-Zoo aus */
const selbstVor=()=>!!(ICH&&ICH.vor&&(ZOO().settings||{}).sound!=="aus");
/* L: [Text, Element das solange markiert ist]; das Wort darin markiert app/mitlesen.js */
function lesVor(L,l,fertig){ if(!window.speechSynthesis) return toast("Dieses Gerät kann nicht vorlesen."); still(); const m=SPR; let i=0; const weiter=()=>{ if(m!==SPR) return; ML.weg(); document.querySelectorAll(".liest").forEach(x=>x.classList.remove("liest")); if(i>=L.length){ if(fertig) fertig(); return; } const [t,e]=L[i++], tx=t.replace(/[„“»«]/g,""), u=new SpeechSynthesisUtterance(tx); u.lang=l==="fr"?"fr-FR":"de-DE"; u.rate=ICH&&ICH.kl<=2?.85:.95; const v=stimme(l); if(v) u.voice=v; if(e) ML.geraet(u,{tx,ziel:e},0,()=>m===SPR,v?v.voiceURI:u.lang); u.onend=u.onerror=weiter; if(e){ e.classList.add("liest"); e.scrollIntoView({block:"nearest",behavior:"smooth"}); } speechSynthesis.speak(u); }; weiter(); }
/* Silben abwechselnd färben, wie in den Aufgaben (Lesehilfe) */
let SILN=0; const silbig=t=>t.split(/(\p{L}+)/u).map(p=>/\p{L}/u.test(p)&&p.length>1?LZSilben.silben(p).map(s=>`<i class="s${SILN++%2}">${esc(s)}</i>`).join(""):esc(p)).join("");
