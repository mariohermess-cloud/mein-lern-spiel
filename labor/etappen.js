/* Labor: Lösungsweg in Etappen. Aus jeder Zeile einer Erklärung (ex) wird eine Etappe.
   Endet eine Formel mit „= Zahl“, tippt man diese Zahl selbst ein. Sonst ist die Zeile eine Erklärung zum Lesen. */
const EINH="(?:\\\\[,;:! ]|\\s|\\\\%|\\^\\\\circ|\\\\Omega|\\\\mu|€|\\\\text\\{[^}]*\\}(?:\\^[23])?|\\\\frac *\\{?[A-Za-z]+\\}? *\\{?[A-Za-z]+(?:\\^[23])?(?:\\\\cdot *[A-Za-z]+)?\\}?|\\\\frac (?:ms|Vm|km)|[A-Za-z]{1,3}(?:\\^[23])?)*";
const ZAHL=new RegExp(`^([+-]?\\d+(?:\\\\,\\d{3})*(?:\\{,\\}\\d+)?)(${EINH})$`), BRU=/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/;
function teile(m,re){ const o=[]; let d=0,l=0; for(let i=0;i<m.length;i++){ const ch=m[i]; if(ch==="{"||ch==="(") d++; else if(ch==="}"||ch===")") d--; else if(d<=0){ const r=re.exec(m.slice(i)); if(r&&r.index===0){ o.push(m.slice(l,i),r[0]); l=i+r[0].length; i=l-1; } } } o.push(m.slice(l)); return o; }
function wert(r){ r=r.trim(); let x=ZAHL.exec(r); if(x){ const v=+x[1].replace(/\\,/g,"").replace("{,}","."); return Number.isFinite(v)?{a:v,u:x[2].trim(),dez:(x[1].split("{,}")[1]||"").length}:null; } x=BRU.exec(r); return x?{a:(x[1]?-1:1)*x[2]/x[3],fr:[(x[1]?-1:1)*x[2],+x[3]],u:""}:null; }
/* Liefert Etappen [{t:Text, f:Formel zum Zeigen, l:linke Seite, a:Zahl, fr:[z,n], u:Einheit (TeX), tol}] */
function etappenAus(q){ const E=[]; (q.ex||[]).filter(Boolean).forEach(z=>{ const seg=z.split("$"); if(seg.length<3){ E.push({t:z}); return; }
  let k=-1; for(let i=1;i<seg.length;i+=2) if(/=|\\approx/.test(seg[i])) k=i; if(k<0){ E.push({t:z}); return; }
  const vor=seg.slice(0,k).map((x,i)=>i%2?`$${x}$`:x).join("").trim(), nach=seg.slice(k+1).map((x,i)=>i%2?x:x).join("").trim();
  const stk=teile(seg[k],/^,\s*\\quad/).filter((_,i)=>i%2===0); stk.forEach((m,si)=>{ const g=teile(m,/^\\Rightarrow/); let form=null; if(g.length>1){ form=g[0]; m=g.at(-1); }
   const p=teile(m,/^(=|\\approx)/), r=p.length>2?wert(p.at(-1)):null; const T0=si===0?vor:""; if(!r||p.length<3||wert(p.at(-3))&&!/[a-zA-Z\\]/.test(p.at(-3))){ E.push({t:T0,f:(form?form+"\\Rightarrow ":"")+m,n:nach}); return; }
   if(form) E.push({t:T0,f:form}); let L=p.slice(0,-2); if(L.length>=3&&!/\d/.test(L[2])){ E.push({t:form?"":T0||"Die Formel:",f:L.slice(0,3).join("")}); L=L.length>3?[L[0],L[1],L.at(-1)]:[L[2]]; E.push({t:"Zahlen einsetzen und ausrechnen:",l:L.join(""),...r,ap:p.at(-2)}); }
   else E.push({t:form?"":T0,l:L.join(""),...r,ap:p.at(-2)}); }); });
 E.forEach(e=>{ if(e.a!==undefined) e.tol=e.ap==="\\approx"?.6*10**-(e.dez||0):Math.max(1e-9,Math.abs(e.a)*1e-9)+(e.dez>=4?.6*10**-e.dez:0); }); return E; }
