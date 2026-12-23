/* Aus gelesenen Zeilen werden Karteikarten: links Fremdsprache, rechts Deutsch, darunter der Beispielsatz.
   blattKarten(zeilen) -> [{t:Titel, c:[{f,d,s,low,name,box}]}]   low = bitte prüfen, name = Eigenname, box = Ausschnitt im Foto [x0,y0,x1,y1] */
const KFR=/^(le|la|les|un|une|des|du|je|tu|il|elle|on|nous|vous|ils|elles)\s|^[ldjmnst]'|[éèêëàâçîïôûùœ]/i, KDE=/^(der|die|das|ein|eine|den|dem|sich)\s|[äöüß]/i;
function kZeile(t){ return t.replace(/[’‘´`]/g,"'").replace(/\s*\/\s*/g," / ").replace(/\s+([.,!?;:)])/g,"$1").replace(/\(\s+/g,"(").replace(/([\p{L}])\(/gu,"$1 (").replace(/'\s+(?=\p{L})/gu,"'").replace(/\s+/g," ").trim(); }
/* Bekannte Wörter helfen bei Akzenten und Umlauten: W.get("raumen") = Set{"räumen"} */
const kOhne=w=>w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/ß/g,"ss");
function kWissen(texte){ const W=new Map(); texte.forEach(t=>(String(t).match(/[\p{L}]+/gu)||[]).forEach(w=>{ w=w.toLowerCase(); const k=kOhne(w); if(!W.has(k)) W.set(k,new Set()); W.get(k).add(w); })); return W; }
/* gibt [Text, geändert] zurück; ändert nur, wenn genau eine bekannte Schreibweise mit anderen Akzenten passt */
function kFlick(t,W){ let g=false; const n=t.replace(/\p{L}{3,}/gu,w=>{ const F=W&&W.get(kOhne(w)); if(!F||F.size!==1) return w; const [k]=F; if(k===w.toLowerCase()||k.length!==w.length) return w; g=true; return [...w].map((c,i)=>c!==c.toLowerCase()?k[i].toUpperCase():k[i]).join(""); }); return [n,g]; }
function kSatz(t){ return kZeile(t).replace(/\bIly a\b/g,"Il y a").replace(/\b([sSjJmMtTnNlLdD])(appell|aime|écri|écout|ouvr|habit)/g,(m,a,b)=>/^(l|s|j|m|t|n|d)$/i.test(a)?a+"'"+b:m).replace(/ä/g,"â"); }
function kFremd(t){ t=kZeile(t).replace(/^[Iı1|]([ae]s?)\s/,"l$1 ").replace(/^[Iı1|]'/,"l'").replace(/[.,;:]$/,""); return t.replace(/ä/g,"â").replace(/^(Le|La|Les|L'|Un|Une|Des|Du)(?=\s|(?<='))/,m=>m.toLowerCase()); }
function kDeutsch(t){ return kZeile(t).replace(/ii/g,"ü").replace(/[.,;:]$/,"").replace(/^(Der|Die|Das|Ein|Eine)(?=\s)/,m=>m.toLowerCase()); }
function blattKarten(lines,W){
  const L=lines.map(l=>({...l,t:kZeile(l.t)})).filter(l=>l.c>=.5&&/\p{L}/u.test(l.t)); if(!L.length) return [];
  const med=a=>{ const s=a.slice().sort((x,y)=>x-y); return s[s.length>>1]; }, H=med(L.map(l=>l.h));
  /* Neigung an einer Stelle: Mittel der langen Zeilen in der Nähe, die Seite ist oft gewölbt */
  const slope=(x,y)=>{ let a=0,w=0; L.forEach(l=>{ if(l.w<3*l.h) return; const g=Math.exp(-(((l.y-y)/(5*H))**2))*Math.exp(-(((l.x-x)/(14*H))**2))*Math.min(12,l.w/l.h); a+=g*Math.tan(l.a); w+=g; }); return w>1e-3?a/w:0; };
  L.forEach(l=>{ const c=Math.cos(l.a), s=Math.sin(l.a); l.x0=l.x-l.w/2*c; l.y0=l.y-l.w/2*s; l.x1=l.x+l.w/2*c; l.y1=l.y+l.w/2*s; });
  /* Wort und Übersetzung auf einer Höhe */
  const satz=l=>/[.!?]$/.test(l.t)&&l.t.split(" ").length>=3, cand=[];
  L.forEach((a,i)=>L.forEach((b,j)=>{ if(i===j||b.x0<a.x1-H*.4||satz(a)||satz(b)) return; const dx=b.x0-a.x1, m=(slope(a.x1,a.y1)+slope(b.x0,b.y0))/2, dy=Math.abs(b.y0-(a.y1+m*dx)); if(dy<H*.95) cand.push([dy+dx*.06,i,j]); }));
  cand.sort((p,q)=>p[0]-q[0]); const L2=new Map(), R=new Map(); cand.forEach(([,i,j])=>{ if(L2.has(i)||R.has(j)||L2.has(j)&&false) return; L2.set(i,j); R.set(j,i); });
  /* Bei Ketten (a neben b neben c) zählt das linke Paar */
  [...L2.keys()].forEach(i=>{ if(R.has(i)&&L2.get(R.get(i))===i) { R.delete(L2.get(i)); L2.delete(i); } });
  let P=[...L2].map(([i,j])=>({a:L[i],b:L[j],i,j}));
  /* „chat = Katze“ in einer einzigen Zeile */
  L.forEach((l,i)=>{ if(L2.has(i)||R.has(i)) return; const m=l.t.match(/^(?:\d+[.)]\s*)?(.{2,40}?)\s*(?:=|–|—|:| - )\s*(.{2,40})$/); if(m&&!satz(l)&&/\p{L}{2}/u.test(m[1])&&/\p{L}{2}/u.test(m[2])) P.push({a:{...l,t:m[1]},b:{...l,t:m[2]},i,j:i}); });
  if(!P.length) return [];
  /* Welche Seite ist Deutsch? */
  let v=0; P.forEach(p=>{ v+=(KFR.test(p.a.t)?1:0)+(KDE.test(p.b.t)?1:0)-(KDE.test(p.a.t)?1:0)-(KFR.test(p.b.t)?1:0); }); const dreh=v<0;
  /* Wörter einer Tabelle stehen in derselben Spalte; was weit daneben liegt, gehört zur Nachbarseite */
  const used=new Set(P.flatMap(p=>[p.i,p.j])), base=P.slice().sort((p,q)=>p.a.y-q.a.y);
  base.forEach((p,k)=>{ const m=slope(p.a.x0,p.a.y0), S=L.map((l,i)=>({l,i})).filter(({l,i})=>{ if(used.has(i)) return false; const dy=l.y0-p.a.y0-(l.x0-p.a.x0)*m*.5; if(dy<H*.5||dy>H*4.2||Math.abs(l.x0-p.a.x0)>H*2.6) return false; return !base.some(q=>q!==p&&q.a.y0>p.a.y0+H*.3&&q.a.y0<l.y0-H*.35&&Math.abs(q.a.x0-p.a.x0)<H*4); }).sort((u,w)=>u.l.y0-w.l.y0); if(S.length&&S[0].l.t.split(" ").length>=2){ const z=[S[0]]; for(let n=1;n<S.length&&!satz(z[z.length-1].l);n++) z.push(S[n]); z.forEach(o=>used.add(o.i)); p.s={t:z.map(o=>o.l.t).join(" "),c:Math.min(...z.map(o=>o.l.c)),bad:z.map(o=>o.l.bad).join(""),l:z.map(o=>o.l)}; } });
  const mit=P.filter(p=>p.s).length>=P.length*.35&&P.filter(p=>p.s).length>=2, dx0=med(P.map(p=>p.a.x0));
  const out=[]; let cur=null; const neu=t=>{ cur={t,c:[]}; out.push(cur); };
  base.forEach(p=>{ const [f,f1]=kFlick(kFremd(dreh?p.b.t:p.a.t),W), [d,d1]=kFlick(kDeutsch(dreh?p.a.t:p.b.t),W); if(!/\p{L}/u.test(f)||!/\p{L}/u.test(d)||(!p.s&&!/\p{Ll}/u.test(f+d))) return; if(mit&&!p.s&&Math.abs(p.a.x0-dx0)>H*3&&!KDE.test(d)) return;
    if(mit&&!p.s){ const n=d.replace(/^(der|die|das)\s+/i,""); neu(n[0].toUpperCase()+n.slice(1)); return; } if(!cur) neu("");
    const s0=p.s?kZeile(p.s.t):"", [s,s1]=kFlick(kSatz(s0),W), w=f.replace(/\s*\(.*?\)/g,"").replace(/^(le|la|les|un|une)\s+|^l'/i,""), imSatz=s&&new RegExp("(^|[^\\p{L}])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($|[^\\p{L}])","iu").test(s);
    const low=f1||d1||s1||s!==s0||!!(p.b.alt||!imSatz&&p.a.alt||p.s&&p.s.l.some(l=>l.alt))||(!imSatz&&(p.a.c<.93||p.a.bad))||(imSatz&&p.a.c<.8)||p.b.c<.9||!!p.b.bad||(p.s&&(p.s.c<.93||!!p.s.bad))||(!KFR.test(f)&&!/^(papa|maman|tante|m\.|mme)\b/i.test(f)&&f.replace(/\(.*\)/,"").trim().split(" ").length>1&&!imSatz)||(mit&&s&&!/[.!?]$/.test(s));
    const al=[p.a,p.b,...(p.s?p.s.l:[])], box=[Math.min(...al.map(l=>l.x0))-H*.5,Math.min(...al.map(l=>Math.min(l.y0,l.y1)-l.h))-H*.1,Math.max(...al.map(l=>l.x1))+H*.5,Math.max(...al.map(l=>Math.max(l.y0,l.y1)+l.h))+H*.1];
    const name=/^\p{Lu}/u.test(f)&&kOhne(f).replace(/\W/g,"")===kOhne(d).replace(/\W/g,"");   // „Sophie = Sophie“ ist keine Vokabel
    cur.c.push({f,d,s,low:!!low,name,box}); });
  return out.filter(g=>g.c.length); }
