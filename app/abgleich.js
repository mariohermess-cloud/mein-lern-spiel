/* Lern-Zoo: Abgleich zwischen Geräten. Was ein Kind auf zwei Geräten verdient, lernt oder kauft, zählt zusammen.
   1) Konto: Jedes Gerät (ST.dev) zählt für sich, was dazukam und was wegging: P.kto={Gerät:{Zähler:[dazu,weg]}}. Der Abgleich nimmt je Gerät und
      Zähler den höheren Wert, der Stand ist die Summe über alle Geräte. So geht nichts verloren, und mehrfacher Abgleich ändert nichts.
      P.coins, P.food, P.st … bleiben die Werte zum Anzeigen und dürfen überall wie gewohnt geändert werden: save() bucht den Unterschied zum Konto von selbst.
      Besondere Konten: "0" = Stand bei der Umstellung, "#alt:…" = von einer alten Fassung ohne Konto geändert (siehe altBuchen), "#0" = Ausgleich, damit nie
      Schulden entstehen, "#<Name>" = einmalige Belohnung oder Kauf (siehe einmal), zählt auch dann nur einmal, wenn zwei Geräte dasselbe bekommen haben,
      "#f:<Gerät>" = einmalige Belohnungen mit Datum, die vor P.ktoF liegen, zusammengefasst.
   2) Listen (Lernstand, Gehege, Abzeichen, Fehler, Begleittiere …) werden vereinigt. Was gelöscht wurde, steht mit Datum in P.weg und kommt nicht wieder.
   3) Alles Übrige (Name, Klasse, Aussehen, Einstellungen) kommt wie bisher vom zuletzt gespeicherten Gerät.
   Spiel-Tickets (P.tk) und Gutscheine haben eigene Regeln in index.html. Prüfen: node tools/abgleich-pruefen.mjs */
const KTO_OBEN=["coins","food","treats","xp","timeMs","garten","seenN"], KTO_TAGE=30, KTO_WOCHEN=12, WEG_TAGE=120, KTO_FALTEN=30;
let KTO_ZIEL=null;   // [Profil, Konto], solange einmal() läuft
const kopie=x=>x===undefined?x:JSON.parse(JSON.stringify(x)), rund=x=>Math.round(x*1e6)/1e6, istObj=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
const zahl=x=>typeof x==="number"&&isFinite(x), dazu=(...L)=>Object.assign({},...L), spaeter=(a,b)=>(a||"")>(b||"")?a:b;
const ktoZiel=P=>KTO_ZIEL&&KTO_ZIEL[0]===P?KTO_ZIEL[1]:geraet();
const geraet=()=>ST.dev||(ST.dev=Math.random().toString(36).slice(2,8));
const tagKurz=k=>k.slice(0,10), dekoZahl=(d,k)=>(d||[]).reduce((s,x)=>s+(x[0]===k?1:0),0);

/* ---------- 1) Konto ---------- */
/* Ruft fn(Zähler, Objekt, Feld) für jeden Wert auf, der über ein Konto läuft */
function ktoWerte(P,fn){ const auf=(k,o,f)=>{ if(o&&zahl(o[f])) fn(k,o,f); }, tag=addDays(todayStr(),-KTO_TAGE);
  KTO_OBEN.forEach(f=>auf(f,P,f));
  if(P.st){ Object.keys(P.st).forEach(f=>auf("st."+f,P.st,f)); Object.keys(P.st.ok||{}).forEach(f=>auf("st.ok."+f,P.st.ok,f)); }
  Object.entries(P.skill||{}).forEach(([id,s])=>{ auf("s."+id+".n",s,"n"); auf("s."+id+".ok",s,"ok"); });
  Object.entries(P.sp||{}).forEach(([id,s])=>auf("sp."+id,s,"n"));
  Object.entries(P.days||{}).forEach(([k,d])=>{ if(tagKurz(k)>=tag){ auf("t."+k+".plays",d,"plays"); auf("t."+k+".ms",d,"ms"); } });
  (P.wkLog||[]).filter(w=>!P.wk||w.k!==P.wk.k).concat(P.wk||[]).forEach(w=>{ if(w.k>=ktoWoche()) ["xp","rounds","chores"].forEach(f=>auf("w."+w.k+"."+f,w,f)); });
  (P.pet?[P.pet]:[]).concat(P.pets||[]).forEach(p=>{ const v="p."+petKey(p.e)+"."; auf(v+"xp",p,"xp"); auf(v+"feeds",p,"feeds"); Object.keys(p.tal||{}).forEach(f=>auf(v+"t."+f,p.tal,f)); Object.keys(p.ch||{}).forEach(f=>auf(v+"c."+f,p.ch,f)); });
  (P.auf||[]).forEach(o=>auf("a."+o.id,o,"got")); if(P.globus){ auf("g.n",P.globus,"n"); auf("g.km",P.globus,"km"); } }
const ktoWoche=()=>addDays(weekKey(),-7*KTO_WOCHEN);
function ktoSummen(P){ const S={}; Object.values(P.kto||{}).forEach(K=>Object.entries(K).forEach(([k,[a,b]])=>S[k]=(S[k]||0)+a-(b||0))); return S; }
function ktoPlus(P,dev,k,d){ const K=P.kto[dev]||(P.kto[dev]={}), o=K[k]||(K[k]=[0]); if(d>0) o[0]=rund(o[0]+d); else o[1]=rund((o[1]||0)-d); }
/* Bucht alles, was sich seit der letzten Buchung geändert hat, auf das Konto dev. Beim ersten Mal wird der ganze Stand zum Anfangsbestand "0". */
function ktoBuchen(P,dev){ if(!P) return P; if(!P.kto){ P.kto={"0":{}}; dev="0"; besitz(P).forEach(k=>P.kto["0"]["!"+k]=[1]); } const ziel=dev||ktoZiel(P), S=ktoSummen(P);
  ktoWerte(P,(k,o,f)=>{ const d=o[f]-(S[k]||0); if(Math.abs(d)>1e-5) ktoPlus(P,ziel,k,d); else if(!(k in S)) (P.kto[ziel]||(P.kto[ziel]={}))[k]=[0]; });
  /* Deko im Gehege: gezählt wird je Sorte. Die Grundausstattung gehört niemandem, sie zählt zum Anfangsbestand. */
  const deko={}; Object.keys(S).forEach(k=>{ if(k.startsWith("d.")){ const [,h,s]=k.split("."); (deko[h]||(deko[h]={}))[s]=1; } });
  Object.entries(P.zoo3d||{}).forEach(([h,Z])=>{ const neu=!deko[h], grund=neu&&((typeof HAB3!=="undefined"&&HAB3[h]||{}).d||[]), A=deko[h]||{}; (Z.d||[]).forEach(x=>A[x[0]]=1);
    Object.keys(A).forEach(s=>{ const k="d."+h+"."+s, ist=dekoZahl(Z.d,s); let hat=S[k]||0; if(neu){ hat=Math.min(ist,dekoZahl(grund,s)); if(hat) ktoPlus(P,"0",k,hat); } if(ist!==hat) ktoPlus(P,ziel,k,ist-hat); }); if(neu) (P.kto["0"]||(P.kto["0"]={}))["d."+h+".-"]=[0]; });
  return P; }
/* Ein beschädigtes Profil darf das Speichern der anderen nicht verhindern */
const jedesProfil=fn=>Object.values(ST.profiles||{}).forEach(P=>{ try{ fn(P); }catch(e){ console.error("Konto nicht gebucht",e); } });
const alleBuchen=()=>jedesProfil(P=>ktoBuchen(P));
/* Was es nur einmal gibt und wem es gehört, mit demselben Namen wie bei einmal(). Im Konto steht es als "!<Name>", wenn es nicht über einmal() dazukam. */
const besitz=P=>[["g",Object.keys(P.zoo||{})],["b",Object.keys(P.badges||{})],["x",Object.keys(P.zexp||{})],["f",P.figx],["h",P.acc],["m",P.games],["z",P.malPics]].flatMap(([a,L])=>(L||[]).map(x=>a+":"+x));
/* Stand von einem anderen Gerät. Bei der neuen Fassung ist alles gebucht. Eine alte Fassung ändert nur die Werte und behält das Konto, das sie zuletzt übernommen hat:
   Der Unterschied ist alles, was sie seitdem gemacht hat. Er steht im Konto "#alt:<übernommenes Konto>". Darin wächst jeder Wert nur: Münzen getrennt nach verdient (Erfahrung und getauschte Sterne)
   und ausgegeben. So gilt wie bei jedem Konto der höhere Wert, und ein späterer Stand enthält den früheren. Nur was aufgebraucht wird (KTO_LETZT), kommt vom spätesten Stand ("=t").
   Mehrere alte Geräte mit demselben übernommenen Konto geben ihre Stände untereinander weiter und sind nicht zu trennen: Auch dort gilt der höhere Wert, nie wird doppelt abgezogen. */
const KTO_LETZT=/^(food|treats|seenN)$/;
const kurz=s=>{ let a=5381, b=52711; for(let i=0;i<s.length;i++){ const c=s.charCodeAt(i); a=Math.imul(a,33)^c; b=Math.imul(b,31)+c|0; } return (a>>>0).toString(36)+(b>>>0).toString(36); };
function altBuchen(P){ if(!P.kto) return ktoBuchen(P); const v="#alt:"+kurz(JSON.stringify(P.kto)), S=ktoSummen(P); Object.entries(P.skill||{}).forEach(([id,s])=>antwortAlt(s,(s.n||0)-(S["s."+id+".n"]||0))); ktoBuchen(P,v); const K=P.kto[v]; if(!K) return P; delete P.kto[v];
  /* Die alte Fassung übernimmt beim Abgleich die höhere Erfahrung vom anderen Gerät. Was sie selbst verdient hat, steht in den Wochenwerten. */
  if(K.xp){ const w=Object.keys(K).filter(k=>/^w\..*\.xp$/.test(k)).reduce((s,k)=>s+Math.max(0,ktoNetto(K,k)),0); K.xp=[Math.max(0,Math.min(ktoNetto(K,"xp"),w))]; P.xp=rund((S.xp||0)+K.xp[0]); }
  Object.keys(K).forEach(k=>{ if(!K[k][0]&&!K[k][1]) delete K[k]; }); besitz(P).forEach(k=>{ if(!P.kto["#"+k]&&!Object.values(P.kto).some(Z=>Z["!"+k])) K["!"+k]=[1]; }); if(!Object.keys(K).length) return P;
  const hs=Math.round(ktoNetto(K,"st.haStars")), bis=P.haTausch||0; if(hs>0&&bis>=hs){ const e=P.haTR||0, da=new Set(Object.values(P.kto).flatMap(ktoSterne)), n=e+(ktoBereich(e,bis-hs,bis).some(x=>da.has(x))?1:0); /* schon vergebene Nummern: Der Zähler wurde neu gestartet, die alte Fassung merkt sich das nicht */ K[`*${n}:${bis-hs}-${bis}`]=[1]; }
  const c=ktoNetto(K,"coins"), ein=Math.max(c,0,ktoNetto(K,"xp")+STAR_COINS*hs); if(ein) K.coins=[rund(ein),rund(ein-c)]; ["food","treats"].forEach(k=>{ if(!K[k]) K[k]=[0]; }); K["=t"]=[P.updated||0]; P.kto[v]=K; return P; }
/* Sterne-Tausch: "*<Neustart>:<von>-<bis>" merkt, welche Sterne gutgeschrieben wurden */
const ktoBereich=(e,v,b)=>Array.from({length:Math.min(1000,Math.max(0,b-v))},(_,i)=>e+":"+(b-i));
const ktoSterne=Z=>uniq(Object.keys(Z||{}).filter(k=>k[0]==="*").flatMap(k=>{ const [e,r]=k.slice(1).split(":"), [v,b]=r.split("-").map(Number); return ktoBereich(e,v,b); }));
const ktoNetto=(K,k)=>K[k]?K[k][0]-(K[k][1]||0):0;
const ausgaben=Z=>(Z.coins||[])[1]||0;
/* Hat ein altes Gerät dasselbe gekauft oder bekommen wie ein anderes, gibt "#doppelt:<Name>" das zweite Mal zurück.
   Gehege, Abzeichen und Experten übernimmt die alte Fassung nur mit dem ganzen Stand: Neue hat sie also selbst bezahlt oder verdient. Teile, Spiele und Bilder bekommt sie beim Abgleich
   auch geschenkt. Wie viel sie selbst dafür bezahlt hat, sagt die Rechnung: Ausgaben = Erfahrung + getauschte Sterne - Münzen. Davon gehen Gehege, Deko und alles ab, was nur dieses
   Gerät hat. Der Rest wurde für etwas ausgegeben, das schon ein anderes Gerät bezahlt hat, und kommt über "#doppelt:kauf" zurück. Wofür genau, muss man dazu nicht wissen,
   nur dass die Preise aufgehen. */
function einzelPreis(k){ const [a,...r]=k.split(":"), id=r.join(":"), L={g:()=>HABITATS.find(h=>h.id===id).p,h:()=>SHOP.find(x=>x[0]===id)[2],m:()=>GAME_P[id][0],f:()=>FIG.extra.find(x=>x[0]===id)[2],z:()=>window.LZ_MAL.preis}; try{ return L[a]()||0; }catch(e){ return 0; } }
const einzelLohn=k=>k[0]==="b"?(BADGES.find(b=>"b:"+b[0]===k)||[])[5]||0:k[0]==="x"?EXPERT_COINS:0;
function doppeltWeg(K){ const wer={}, G=/^[fhmz]:/, A=Object.keys(K).filter(d=>d.startsWith("#alt:")).sort(), neu=d=>Object.keys(K[d]).filter(k=>k[0]==="!").map(k=>k.slice(1)); A.forEach(d=>neu(d).forEach(k=>(wer[k]||(wer[k]=[])).push(d)));
  let zurueck=0; const offen=new Set(); A.forEach(d=>{ const Z=K[d]; let rest=ausgaben(Z), S=new Set([0]);
    Object.keys(Z).forEach(k=>{ if(k.startsWith("d.")) rest-=Math.max(0,ktoNetto(Z,k))*((DECOR.find(x=>x[0]===k.split(".")[2])||[])[3]||0); }); neu(d).forEach(k=>{ const p=einzelPreis(k); if(G.test(k)&&(K["#"+k]||wer[k].length>1)){ [...S].forEach(s=>S.add(s+p)); if(!K["#"+k]) offen.add(k); } else rest-=p; });
    zurueck+=Math.max(...[...S].filter(s=>s<=rest+1e-5),0); });
  offen.forEach(k=>zurueck-=einzelPreis(k)); if(zurueck>1e-5) K["#doppelt:kauf"]=ktoHoch(K["#doppelt:kauf"]||{},{coins:[rund(zurueck),0]});
  Object.keys(wer).filter(k=>!G.test(k)).sort().forEach(k=>{ const B=K["#"+k], n=wer[k].length-(B?0:1), p=einzelPreis(k), l=einzelLohn(k), Z=B||(p?{coins:[0,p],"st.built":[1]}:l?{coins:[l],xp:[l]}:null);
    if(n>0&&Z) K["#doppelt:"+k]=ktoHoch(K["#doppelt:"+k]||{},Object.fromEntries(Object.entries(Z).map(([f,[a,b]])=>[f,[(b||0)*n,a*n]]))); });
  /* Sterne: Steht einer in mehreren Konten, zählt er einmal, verschiedene zählen zusammen */
  const da=new Set(); let alle=0; ktoSterne(K["#ha"]).forEach(x=>da.add(x)); alle=da.size; if(alle){ K["#ha"].coins=[alle*STAR_COINS]; K["#ha"]["st.haStars"]=[alle]; } A.forEach(d=>ktoSterne(K[d]).forEach(x=>{ alle++; da.add(x); })); const n=alle-da.size; if(n>0) K["#doppelt:ha"]=ktoHoch(K["#doppelt:ha"]||{},{coins:[0,n*STAR_COINS],"st.haStars":[0,n]}); }
/* Einmalige Belohnungen mit Datum ("#c:2026-12-30|…") nach 30 Tagen zusammenfassen, sonst wüchse der Spielstand jeden Tag. Sie wandern in das Konto "#f:<Gerät>" des Geräts,
   das sie vergeben hat ("@Gerät" im Konto, bei mehreren das erste). So geht auch nach langer Trennung nichts verloren. */
function ktoFalten(P,bis){ if(!P.kto) return; if(bis>(P.ktoF||"")) P.ktoF=bis; Object.keys(P.kto).forEach(d=>{ const m=/^#[a-z]+:(\d{4}-\d\d-\d\d)/.exec(d); if(!m||m[1]>=P.ktoF) return; const Z=P.kto[d], wer=Object.keys(Z).filter(k=>k[0]==="@").sort()[0]||"@"; delete P.kto[d];
  Object.entries(Z).forEach(([k,[a,b]])=>{ if(k[0]==="@") return; if(a) ktoPlus(P,"#f:"+wer.slice(1),k,a); if(b) ktoPlus(P,"#f:"+wer.slice(1),k,-b); }); }); }
const faltTag=()=>addDays(todayStr(),-KTO_FALTEN);
/* Einmalige Belohnung oder Kauf: Bekommen zwei Geräte dasselbe, bevor sie sich abgleichen, zählt es trotzdem nur einmal. fn ändert P wie gewohnt.
   Alles, was es nur einmal gibt, gehört hier hinein. Was es einmal am Tag gibt, über einmalTag, dann steht das Datum im Namen. */
function einmal(P,name,fn){ ktoBuchen(P); const alt=KTO_ZIEL; KTO_ZIEL=[P,"#"+name]; try{ return fn(); } finally{ ktoBuchen(P); KTO_ZIEL=alt; const K=P.kto["#"+name]; if(K&&/^[a-z]+:\d{4}-/.test(name)) K["@"+geraet()]=[1]; } }
const einmalTag=(P,art,fn,was,tag)=>einmal(P,art+":"+(tag||todayStr())+(was?"|"+was:""),fn);
/* Merkzettel für Gelöschtes, damit es vom anderen Gerät nicht zurückkommt */
function wegMerken(P,k){ (P.weg||(P.weg={}))[k]=todayStr()+"|"+Date.now(); }
/* Die letzten acht Antworten je Thema (s.h) entscheiden über "sicher" und "schwach". s.z merkt dazu die Zeiten: [Antworten als Text, Zeit, Zeit …], 0 = vor dem Update.
   So lassen sich die Antworten beider Geräte der Reihe nach zusammenlegen. */
const ANTW=8;
function antwortZeit(s){ if(!s.h||!s.h.length) return []; const z=s.z&&s.z[0]===s.h.join()&&s.z.length===s.h.length+1?s.z.slice(1):null; return s.h.map((v,i)=>[z?z[i]:0,v]); }
function antwortSetzen(s,L){ L=L.slice(-ANTW); s.h=L.map(x=>x[1]); if(L.some(x=>x[0])) s.z=[s.h.join()].concat(L.map(x=>x[0])); else delete s.z; return s; }
function antwort(s,v){ const L=antwortZeit(s), l=L.length?L[L.length-1][0]:0; return antwortSetzen(s,L.concat([[Math.max(Date.now(),l+1),v]])); }
/* Die alte Fassung hat am Ende von s.h neu Antworten ergänzt, ohne Zeit. Sie zählen ab der letzten bekannten Zeit weiter (+1, +2 …): So rechnet jedes Gerät dieselben Zeiten aus. */
function antwortAlt(s,neu){ neu=Math.round(neu); if(!(neu>0)||!s.h||!s.h.length) return; const z=(s.z||[]).slice(1), l=z.length?z[z.length-1]:0, n=s.h.length, da=Math.max(0,n-neu), fr=da?z.slice(-da):[]; antwortSetzen(s,s.h.map((v,i)=>[i<da?fr[i-da+fr.length]||0:l+neu-(n-1-i),v])); }
/* n = zuletzt geübt, o = der andere Stand. Passen Antworten und Zeiten nicht zusammen, gilt wie früher das zuletzt geübte Gerät. */
function antwortMerge(n,o){ const alt=s=>s.z&&s.z[0]!==(s.h||[]).join(), s=dazu(o,n), A=antwortZeit(n), B=antwortZeit(o); if(alt(n)||alt(o)||!A.concat(B).some(x=>x[0])) return antwortSetzen(s,A);
  const vor=[A,B].map(L=>L.filter(x=>!x[0])), da=new Set(); return antwortSetzen(s,(vor[0].length>=vor[1].length?vor[0]:vor[1]).concat(A.concat(B).filter(x=>x[0]&&!da.has(x[0]+"|"+x[1])&&da.add(x[0]+"|"+x[1])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]))); }
/* Beim Start, bevor etwas verdient werden kann: Konten anlegen. Ein Unterschied zum Konto kann hier nur von der alten Fassung stammen, denn save() bucht immer. Andere Geräte
   haben ihn vielleicht schon mitgezählt, darum läuft er auch hier über altBuchen und bekommt denselben Namen. Was ein Update selbst ergänzt, gehört zum Anfangsbestand, sonst zählte es je Gerät einmal. */
function ktoStart(){ jedesProfil(P=>{ if(P.kto) altBuchen(P); ensureRewards(P); petAll(P).forEach(petGrund); ktoBuchen(P,"0"); ktoFalten(P,faltTag()); }); }
const ktoHoch=(z,Z)=>{ const t=((Z["=t"]||[])[0]||0)-((z["=t"]||[])[0]||0); Object.entries(Z).forEach(([k,[a,b]])=>{ const o=z[k]; z[k]=o&&t&&KTO_LETZT.test(k)?(t>0?[a,b||0]:o):o?[Math.max(o[0],a),Math.max(o[1]||0,b||0)]:[a,b||0]; }); return z; };
/* Konten zusammenlegen und die angezeigten Werte daraus ausrechnen. Dieselbe Belohnung auf beiden Seiten wird vor dem Zusammenfassen eins. */
function ktoMerge(out,A,B){ const K={}, bis=spaeter(spaeter(A.ktoF,B.ktoF),faltTag()); Object.keys(A.kto).forEach(d=>{ if(B.kto[d]&&/^#[a-z]+:\d{4}-/.test(d)){ A.kto[d]=ktoHoch(ktoHoch({},A.kto[d]),B.kto[d]); B.kto[d]=kopie(A.kto[d]); } }); ktoFalten(A,bis); ktoFalten(B,bis); out.ktoF=bis; [A.kto,B.kto].forEach(Q=>Object.entries(Q).forEach(([dev,Z])=>{ ktoHoch(K[dev]||(K[dev]={}),Z); }));
  const tag=addDays(todayStr(),-KTO_TAGE), wo=ktoWoche(); Object.values(K).forEach(z=>Object.keys(z).forEach(k=>{ if(k.startsWith("t.")&&k.slice(2,12)<tag||k.startsWith("w.")&&k.slice(2,12)<wo) delete z[k]; else if(!z[k][1]) z[k].length=1; }));
  doppeltWeg(K); out.kto=K; const S=ktoSummen(out); Object.keys(S).forEach(k=>{ if(S[k]<-1e-5){ ktoPlus(out,"#0",k,-S[k]); S[k]=0; } });
  KTO_OBEN.forEach(k=>{ if(k in S) out[k]=rund(S[k]); }); ktoWerte(out,(k,o,f)=>{ if(k in S) o[f]=rund(S[k]); }); return S; }

const ktoMehr=(K,Q)=>Object.entries(K).some(([dev,Z])=>Object.entries(Z).some(([k,[a,b]])=>{ const o=(Q[dev]||{})[k]; return !o?a||b:a>o[0]||(b||0)>(o[1]||0); }));

/* ---------- 2) Listen vereinigen ---------- */
/* Feld für Feld vereinigen; sind beide da, entscheidet fn(a,b) */
function jeFeld(A,B,fn){ const o=dazu(A); Object.entries(B||{}).forEach(([k,b])=>o[k]=k in o?fn(o[k],b,k):b); return o; }
const jeId=(A,B,id,fn)=>{ const m=new Map(); (A||[]).concat(B||[]).forEach(x=>{ const k=id(x), o=m.get(k); m.set(k,o?fn(o,x):x); }); return [...m.values()]; };
const wegKey={review:r=>"r:"+r.s+"|"+r.seed, school:k=>"s:"+k.id, auf:o=>"a:"+o.id, chore:c=>"c:"+c.d+"|"+c.n};
/* Fragen-Gedächtnis: gemeinsamer Anfang, dann was nur das andere Gerät kennt, dann der Rest. b ist der neuere Stand. */
function seenMerge(a,b){ a=a||""; b=b||""; if(!a||a===b) return b; const teile=s=>{ const L=[]; for(let i=0;i<s.length;i+=4) L.push(s.substr(i,4)); return L; }, A=teile(a), B=teile(b), hat=new Set(B), nur=A.filter(x=>!hat.has(x)); if(!nur.length) return b;
  let i=0; while(i<A.length&&A[i]===B[i]) i++; return B.slice(0,i).concat(nur,B.slice(i)).slice(-SEEN_MAX).join(""); }
/* Lernkartei: Der zuletzt geübte Stand zählt. Der Übungstag ergibt sich aus Fach und Fälligkeit. Am selben Tag zählt das höhere Fach. */
const lwTag=x=>x&&x[1]?addDays(x[1],-(LW_DAYS[x[0]]||0)):"";
const lwNeuer=(a,b)=>{ const x=lwTag(a), y=lwTag(b); return x===y?(a[0]>=b[0]?a:b):x>y?a:b; };
function petMerge(a,b){ if(!a||!b) return a||b; const j=JSON.stringify, [n,o]=(b.t||0)>(a.t||0)||(b.t||0)===(a.t||0)&&j(b)>j(a)?[b,a]:[a,b], p=dazu(o,n); p.mem=dazu(o.mem,n.mem); p.finds=uniq((a.finds||[]).concat(b.finds||[]));
  p.log=jeId(o.log,n.log,x=>x.d+"|"+x.t,x=>x).sort((x,y)=>x.d!==y.d?(x.d<y.d?-1:1):(x.z||0)-(y.z||0)||(x.t<y.t?-1:1)).slice(-24); ["tal","ch"].forEach(f=>{ if(a[f]||b[f]) p[f]=dazu(o[f],n[f]); }); if(a.born&&b.born) p.born=a.born<b.born?a.born:b.born;
  if(a.wish&&b.wish&&a.wish.d===b.wish.d&&a.wish.s===b.wish.s) p.wish=dazu(n.wish,{got:Math.max(a.wish.got||0,b.wish.got||0),done:!!(a.wish.done||b.wish.done)});
  if(a.fedDay&&a.fedDay===b.fedDay) p.fedN=Math.max(a.fedN||0,b.fedN||0); return p; }
/* Gehege-Einrichtung: das zuletzt eingerichtete Gerät gibt die Plätze vor. Gekaufte und entfernte Deko zählt von beiden. */
function zooMerge(L,R,rNeu,S){ return jeFeld(L,R,(l,r,h)=>{ const [n,o]=(r.t||0)===(l.t||0)?(rNeu?[r,l]:[l,r]):(r.t||0)>(l.t||0)?[r,l]:[l,r], Z=dazu(o,n,{a:dazu(o.a,n.a)}), d=(n.d||[]).slice(), rest=(o.d||[]).slice(); d.forEach(x=>{ const i=rest.findIndex(y=>y[0]===x[0]); if(i>=0) rest.splice(i,1); });
  Object.keys(S).filter(k=>k.startsWith("d."+h+".")&&!k.endsWith(".-")).forEach(k=>{ const s=k.split(".")[2], soll=Math.max(0,Math.round(S[k])); let ist=dekoZahl(d,s);
    while(ist<soll){ const i=rest.findIndex(y=>y[0]===s); d.push(i>=0?rest.splice(i,1)[0]:[s,(ist%5-2)*.8,(ist%3-1)*.8,0]); ist++; } while(ist>soll){ d.splice(d.map(x=>x[0]).lastIndexOf(s),1); ist--; } }); Z.d=d; return Z; }); }
function choreMerge(L,R,rNeu){ const a=L.chore, b=R.chore; let pend=jeId(L.chorePend,R.chorePend,wegKey.chore,x=>x), c; if(!a||!b) c=a||b; else if(a.d!==b.d){ const alt=a.d<b.d?a:b; c=a.d<b.d?b:a; pend=jeId(pend,Object.keys(alt.s||{}).filter(n=>alt.s[n]===1).map(n=>({d:alt.d,n})),wegKey.chore,x=>x); }
  else { c={d:a.d,s:{},t:{}}; const [n,o]=rNeu?[b,a]:[a,b]; uniq(Object.keys(n.s).concat(Object.keys(o.s),Object.keys(n.t||{}),Object.keys(o.t||{}))).forEach(k=>{ const tn=(n.t||{})[k]||0, to=(o.t||{})[k]||0, w=n.s[k]===2||o.s[k]===2?2:(to>tn||!tn&&!(k in n.s)?o:n).s[k]; if(w) c.s[k]=w; if(tn||to) c.t[k]=Math.max(tn,to); }); }
  return c?{chore:c,chorePend:pend.slice(-20)}:pend.length?{chorePend:pend.slice(-20)}:{}; }
/* Wochenwerte: laufende Woche und Rückblick. Die Zahlen selbst kommen danach aus dem Konto. */
function wocheMerge(L,R){ if(!L.wk||!R.wk) return {wk:L.wk||R.wk,wkLog:jeId(L.wkLog,R.wkLog,w=>w.k,(a,b)=>jeFeld(a,b,(x,y)=>zahl(x)&&zahl(y)?Math.max(x,y):x))}; const k=spaeter(L.wk.k,R.wk.k), log=(L.wkLog||[]).concat(R.wkLog||[]); let wk={k};
  [L,R].forEach(P=>{ if(P.wk.k===k) wk=jeFeld(wk,P.wk,(x,y)=>zahl(x)&&zahl(y)?Math.max(x,y):x); else log.push(dazu(P.wk,{sure:sureCount(P)})); }); return {wk,wkLog:jeId(log,[],w=>w.k,(a,b)=>jeFeld(a,b,(x,y)=>zahl(x)&&zahl(y)?Math.max(x,y):x)).filter(w=>w.k<k).sort((a,b)=>a.k<b.k?-1:1).slice(-KTO_WOCHEN)}; }

/* L = Stand auf diesem Gerät, R = Stand vom anderen, beide als eigene Kopie. out = Ergebnis von mergeProfile in index.html, wird hier ergänzt. */
function lernMerge(out,L,R,rNeu){ const N=rNeu?R:L, O=rNeu?L:R, max=(a,b)=>Math.max(a||0,b||0), T=todayStr();
  /* Lernstand */
  out.skill=jeFeld(L.skill,R.skill,(a,b)=>{ const v=(a.last||"")!==(b.last||"")?(a.last||"")>(b.last||""):(a.t||0)!==(b.t||0)?(a.t||0)>(b.t||0):(a.n||0)!==(b.n||0)?(a.n||0)>(b.n||0):!rNeu; return v?antwortMerge(a,b):antwortMerge(b,a); });
  out.weg=jeFeld(L.weg,R.weg,spaeter); Object.keys(out.weg).forEach(k=>{ if(out.weg[k]<addDays(T,-WEG_TAGE)) delete out.weg[k]; }); const da=f=>x=>{ const w=out.weg[wegKey[f](x)]; return !w||x.t>+w.split("|")[1]; };   // nach dem Löschen wieder dazugekommen: bleibt
  out.review=jeId(O.review,N.review,wegKey.review,(a,b)=>(a.t||0)!==(b.t||0)?((a.t||0)>(b.t||0)?a:b):(a.tries||0)>(b.tries||0)?a:b).filter(da("review")).slice(-30);
  if(L.fehler||R.fehler) out.fehler=jeId(O.fehler,N.fehler,f=>(f.z||[])[0]+"|"+f.q,(a,b)=>{ const x=b.d>=a.d?b:a, w=a.w||b.w; return w&&!x.w?dazu(x,{w}):x; }).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0).slice(-FB_MAX);
  if(L.lw||R.lw) out.lw=jeFeld(L.lw,R.lw,lwNeuer); if(L.med||R.med) out.med=jeFeld(L.med,R.med,max); if(L.kelvin||R.kelvin) out.kelvin=1;
  if(L.zs||R.zs) out.zs=zsMerge(L.zs,R.zs); if(L.zus||R.zus) out.zus=zuMerge(L.zus,R.zus,out.weg);
  if(L.kopf&&R.kopf) out.kopf={best:max(L.kopf.best,R.kopf.best),med:max(L.kopf.med,R.kopf.med),last:spaeter(L.kopf.last,R.kopf.last)}; else if(O.kopf) out.kopf=O.kopf;
  if(L.grade===R.grade&&O.lvl0&&(!N.lvl0||(O.lvl0d||"")>(N.lvl0d||""))){ out.lvl0=O.lvl0; out.lvl0d=O.lvl0d; }
  /* Fragen-Gedächtnis: Wurde es geleert (seenR), gilt der Stand nach dem Leeren */
  if((L.seenR||0)!==(R.seenR||0)){ const Q=(L.seenR||0)>(R.seenR||0)?L:R; out.seen=Q.seen; out.tpl=Q.tpl; out.tplN=Q.tplN; out.seenR=Q.seenR; } else { if(L.seen||R.seen) out.seen=seenMerge(O.seen,N.seen); if(L.tpl||R.tpl){ out.tpl=jeFeld(L.tpl,R.tpl,max); out.tplN=max(L.tplN,R.tplN); } }
  /* Schule: Pakete und Aufträge */
  if(L.school||R.school) out.school=jeId(N.school,O.school,k=>k.id,(a,b)=>b.u>a.u?dazu(a,{u:b.u}):a).filter(da("school")).sort((a,b)=>a.d===b.d?(a.id<b.id?1:-1):a.d<b.d?1:-1).slice(0,24);
  if(L.auf||R.auf) out.auf=jeId(O.auf,N.auf,o=>o.id,(a,b)=>a.done&&!b.done?dazu(b,{done:a.done}):dazu(b)).filter(da("auf")).filter(o=>!o.done||o.done>=addDays(T,-14));
  /* Zoo, Abzeichen, Begleittiere */
  if(L.st||R.st) out.st=dazu(O.st,N.st,{ok:dazu((O.st||{}).ok,(N.st||{}).ok)});
  ["zoo","badges","zexp"].forEach(f=>{ if(L[f]||R[f]) out[f]=jeFeld(L[f],R[f],(a,b)=>Math.min(a,b)); }); if(L.zf||R.zf) out.zf=jeFeld(L.zf,R.zf,max);
  const pk=p=>petKey(p.e), alle=jeId(petAll(L),petAll(R),pk,petMerge), dran=N.pet||O.pet; if(dran){ out.pet=alle.find(p=>pk(p)===pk(dran)); const ruht=alle.filter(p=>p!==out.pet); if(ruht.length||out.pets) out.pets=ruht; }
  if(L.sp||R.sp) out.sp=jeFeld(L.sp,R.sp,(a,b)=>dazu(rNeu?a:b,rNeu?b:a,{b:max(a.b,b.b)}));
  if(L.globus&&R.globus) out.globus=dazu(O.globus,N.globus,{l:jeFeld(L.globus.l,R.globus.l,(a,b)=>(a.r||0)!==(b.r||0)?((a.r||0)>(b.r||0)?a:b):(a.f||0)>=(b.f||0)?a:b),t:dazu(L.globus.t,R.globus.t)}); else if(O.globus) out.globus=O.globus;
  /* einmal am Tag */
  ["chest","zooDay","haStar"].forEach(f=>{ if(L[f]||R[f]) out[f]=spaeter(L[f],R[f]); }); ["leben","stall"].forEach(f=>{ if(L[f]||R[f]) out[f]=jeFeld(L[f],R[f],spaeter); });
  if(L.care&&R.care) out.care=L.care.day===R.care.day?dazu(N.care,{fed:dazu(L.care.fed,R.care.fed),cared:dazu(L.care.cared,R.care.cared)}):(L.care.day||"")>(R.care.day||"")?L.care:R.care; else if(O.care) out.care=O.care;
  if(L.fokz&&R.fokz) out.fokz=L.fokz.d===R.fokz.d?{d:L.fokz.d,n:max(L.fokz.n,R.fokz.n)}:L.fokz.d>R.fokz.d?L.fokz:R.fokz;
  if(O.vorsatz&&(!N.vorsatz||N.vorsatz.n===O.vorsatz.n)) out.vorsatz=dazu(N.vorsatz||O.vorsatz,{t:uniq(O.vorsatz.t.concat((N.vorsatz||O.vorsatz).t)).sort().slice(-120)});
  /* Woche und Wochen-Aufgaben */
  Object.assign(out,wocheMerge(L,R)); if(!out.wk) delete out.wk; if(!(out.wkLog||[]).length&&!N.wkLog) delete out.wkLog;
  if(L.q&&R.q) out.q=L.q.wk===R.q.wk?dazu(N.q,{list:jeId(N.q.list,O.q.list,q=>q.id,(a,b)=>dazu(a,{done:!!(a.done||b.done),base:Math.min(a.base,b.base)}))}):L.q.wk>R.q.wk?L.q:R.q; else if(O.q) out.q=O.q;
  /* Zuhause: Alltags-Aufgaben und Home Assistant */
  Object.assign(out,choreMerge(L,R,rNeu)); if(out.chorePend) out.chorePend=out.chorePend.filter(da("chore")); if(L.haDone||R.haDone) out.haDone=dazu(L.haDone,R.haDone); if(L.haTot!=null||R.haTot!=null) out.haTot=max(L.haTot,R.haTot);
  if(L.haTausch!=null||R.haTausch!=null){ const l=L.haTR||0, r=R.haTR||0; out.haTausch=l===r?max(L.haTausch,R.haTausch):(l>r?L:R).haTausch; if(l||r) out.haTR=Math.max(l,r); }
  const S=ktoMerge(out,L,R); if(L.zoo3d||R.zoo3d) out.zoo3d=zooMerge(L.zoo3d,R.zoo3d,rNeu,S);
  /* Weiß dieser Stand mehr als der andere, gilt er als neuer: Nur so übernimmt ihn auch ein Gerät mit der alten Fassung */
  if(ktoMehr(out.kto,R.kto)) out.updated=max(L.updated,R.updated)+1; return out; }

/* ---------- 3) Ergebnis übernehmen ---------- */
/* Schreibt q in z hinein und behält dabei die Objekte: Offene Seiten und laufende Spiele halten sie fest */
function hinein(z,q){ Object.keys(z).forEach(k=>{ if(!(k in q)) delete z[k]; }); Object.keys(q).forEach(k=>{ if(istObj(z[k])&&istObj(q[k])&&z[k]!==q[k]) hinein(z[k],q[k]); else z[k]=q[k]; }); return z; }
/* nach dem Übernehmen: fertige Aufträge abschließen, offenes Gehege nachziehen */
function nachMerge(P){ SEENC=null; (P.auf||[]).forEach(o=>{ if(!o.done&&o.got>=o.n) einmal(P,"a:"+o.id,()=>{ o.done=todayStr(); earn(P,10); }); });
  if(Z3&&Z3.alive&&Z3.P===P&&(P.zoo3d||{})[Z3.hid]){ const S=P.zoo3d[Z3.hid], j=JSON.stringify, rest=S.d.slice(); Z3.decor=Z3.decor.filter(g=>{ const i=rest.findIndex(x=>j(x)===j(g.userData.decor)); if(i>=0){ rest.splice(i,1); return true; } Z3.sc.remove(g); return false; }); rest.forEach(x=>addDecor(x)); } }
