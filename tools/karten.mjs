/* Erzeugt karten/karten.js aus world-atlas (Natural Earth, gemeinfrei).
   Aufruf: node tools/karten.mjs <Ordner mit countries-10m/50m/110m.json> <Pfad zu topojson-client.js> */
import fs from "fs"; import {createRequire} from "module"; const topo=createRequire(import.meta.url)(process.argv[3]); const dir=process.argv[2];
const D=Math.PI/180;
const load=f=>{ const t=JSON.parse(fs.readFileSync(`${dir}/${f}.json`)); if(t.transform){ const {scale:[a,b],translate:[c,d]}=t.transform; t.arcs=t.arcs.map(A=>{ let x=0,y=0; return A.map(p=>[(x+=p[0])*a+c,(y+=p[1])*b+d]); }); delete t.transform; } return t; };
function dp(P,e){ if(P.length<3) return P; const k=new Uint8Array(P.length); k[0]=k[P.length-1]=1; const st=[[0,P.length-1]]; while(st.length){ const [a,b]=st.pop(); const [ax,ay]=P[a],[bx,by]=P[b],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy); let m=0,i=-1; for(let j=a+1;j<b;j++){ const d=L<1e-9?Math.hypot(P[j][0]-ax,P[j][1]-ay):Math.abs(dy*(P[j][0]-ax)-dx*(P[j][1]-ay))/L; if(d>m){ m=d; i=j; } } if(m>e){ k[i]=1; st.push([a,i],[i,b]); } } return P.filter((_,i)=>k[i]); }
function clip(P,x0,y0,x1,y1){ const E=[[p=>p[0]>=x0,(a,b)=>[x0,a[1]+(b[1]-a[1])*(x0-a[0])/(b[0]-a[0])]],[p=>p[0]<=x1,(a,b)=>[x1,a[1]+(b[1]-a[1])*(x1-a[0])/(b[0]-a[0])]],[p=>p[1]>=y0,(a,b)=>[a[0]+(b[0]-a[0])*(y0-a[1])/(b[1]-a[1]),y0]],[p=>p[1]<=y1,(a,b)=>[a[0]+(b[0]-a[0])*(y1-a[1])/(b[1]-a[1]),y1]]]; for(const [ins,cut] of E){ const o=[]; P.forEach((c,i)=>{ const q=P[(i+P.length-1)%P.length]; if(ins(c)){ if(!ins(q)) o.push(cut(q,c)); o.push(c); } else if(ins(q)) o.push(cut(q,c)); }); P=o; if(!P.length) break; } return P; }
const area=P=>{ let s=0; P.forEach((p,i)=>{ const q=P[(i+1)%P.length]; s+=p[0]*q[1]-q[0]*p[1]; }); return s/2; };
const cen=P=>{ let s=0,x=0,y=0; P.forEach((p,i)=>{ const q=P[(i+1)%P.length],k=p[0]*q[1]-q[0]*p[1]; s+=k; x+=(p[0]+q[0])*k; y+=(p[1]+q[1])*k; }); return [x/(3*s),y/(3*s)]; };
/* Ringe, die über die Datumsgrenze laufen (Russland, Fidschi), werden dort geteilt */
const raw={}; function dateSplit(file,proj,fid,j,i){ const F=(raw[file]=raw[file]||(t=>topo.feature(t,t.objects.countries).features)(load(file)))[fid], g=F.geometry, r=(g.type==="Polygon"?[g.coordinates]:g.coordinates)[j][i].slice(0,-1); if(!r.some((p,k)=>Math.abs(p[0]-r[(k+1)%r.length][0])>180)) return null; const u=r.map(p=>[p[0]<0?p[0]+360:p[0],p[1]]); return [clip(u,0,-90,180,90),clip(u,180,-90,360,90).map(p=>[p[0]-360,p[1]])].filter(q=>q.length>2).map(q=>dp(q.map(proj),.3)); }
function build(file,proj,W,H,eps,min,dec,keep,cut){ const t=load(file); t.arcs=t.arcs.map(A=>dp(A.map(proj),eps)); const o={},c={}; topo.feature(t,t.objects.countries).features.forEach((f,fid)=>{ let id=f.id||({"Kosovo":"XK","N. Cyprus":"196","Somaliland":"706"})[f.properties.name]; if(!id||id==="010"||keep&&!keep.includes(id)) return; const polys=f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;
  polys.forEach((R,j)=>{ let key=id; if(id==="643"){ const [x,y]=cen(R[0]); const [a,b]=proj([33.6,46.2]),[u,v]=proj([36.6,44.3]); if(x>Math.min(a,u)&&x<Math.max(a,u)&&y>Math.min(b,v)&&y<Math.max(b,v)) key="804"; }   // Krim: nach dem Völkerrecht Teil der Ukraine
   R.forEach((r,i)=>{ (cut&&dateSplit(file,proj,fid,j,i)||[r.slice(0,-1)]).forEach(Q=>{ const P=clip(Q,-6,-6,W+6,H+6); if(P.length<3) return; const a=Math.abs(area(P)); if(a<min&&!(i===0&&!o[key])) return; const f=v=>+v.toFixed(dec); (o[key]=o[key]||[]).push("M"+P.map(p=>f(p[0])+" "+f(p[1])).join("L")+"Z"); if(i===0&&a>(c[key]?.[2]||0)){ const z=cen(P); c[key]=[f(z[0]),f(z[1]),a]; } }); }); }); });
  return {w:W,h:H,l:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.join("")])),c:Object.fromEntries(Object.entries(c).map(([k,v])=>[k,[...v.slice(0,2),Math.round(Math.sqrt(v[2]))]]))}; }
/* Welt: Equal Earth */
const ee=([lo,la])=>{ const M=Math.sqrt(3)/2,t=Math.asin(M*Math.sin(la*D)),t2=t*t,t6=t2**3; const x=lo*D*Math.cos(t)/(M*(1.340264+3*-.081106*t2+t6*(7*.000893+9*.003796*t2))),y=t*(1.340264-.081106*t2+t6*(.000893+.003796*t2)); return [400+x*147,182-y*147]; };
/* Europa: flächentreue Azimutalprojektion */
const la0=53*D,lo0=14*D,k0=1050; const eu=([lo,la])=>{ const l=lo*D-lo0,p=la*D,k=Math.sqrt(2/Math.max(.02,1+Math.sin(la0)*Math.sin(p)+Math.cos(la0)*Math.cos(p)*Math.cos(l))); return [265+k0*k*Math.cos(p)*Math.sin(l)*.72,300-k0*k*(Math.cos(la0)*Math.sin(p)-Math.sin(la0)*Math.cos(p)*Math.cos(l))*.72]; };
const lx=([lo,la])=>[(lo-5.62)*330*Math.cos(49.8*D),(50.24-la)*330];
const K={}; K.welt=build("countries-110m",ee,800,372,.35,1.2,1,null,true); { const s=build("countries-50m",ee,800,372,.35,1.2,1); ["702","470","442","048","462","480","132"].forEach(k=>{ if(!K.welt.l[k]&&s.l[k]){ K.welt.l[k]=s.l[k]; K.welt.c[k]=s.c[k]; } }); }
K.europa=build("countries-50m",eu,540,560,.45,2.2,1); K.lux=build("countries-10m",lx,250,285,.35,1,1,["442","056","276","250"]);
/* Grenzflüsse Our, Sauer und Mosel sind die deutsch-luxemburgische Grenze */
const t=load("countries-10m"), m=topo.mesh(t,t.objects.countries,(a,b)=>a!==b&&[a.id,b.id].sort().join()==="276,442"); let B=m.coordinates; const J=[B.shift()]; let line=J[0]; while(B.length){ const e=line.at(-1),s=line[0]; const i=B.findIndex(q=>[q[0],q.at(-1)].some(p=>[e,s].some(z=>Math.hypot(p[0]-z[0],p[1]-z[1])<1e-6))); if(i<0) break; let q=B.splice(i,1)[0]; const eq=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6; if(eq(q[0],e)) line=line.concat(q.slice(1)); else if(eq(q.at(-1),e)) line=line.concat(q.reverse().slice(1)); else if(eq(q.at(-1),s)) line=q.concat(line.slice(1)); else line=q.reverse().concat(line.slice(1)); }
if(line[0][1]<line.at(-1)[1]) line.reverse(); const near=(lo,la)=>line.reduce((b,p,i)=>Math.hypot(p[0]-lo,p[1]-la)<Math.hypot(line[b][0]-lo,line[b][1]-la)?i:b,0); const wa=near(6.29,49.873), wb=near(6.505,49.713);
const P=L=>"M"+dp(L.map(lx),.3).map(p=>p.map(v=>+v.toFixed(1)).join(" ")).join("L"); const soft=L=>{ const o=[]; for(let i=0;i<L.length-1;i++){ const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)]; for(let k=0;k<6;k++){ const u=k/6,u2=u*u,u3=u2*u; o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u2+(3*b[j]-a[j]-3*c[j]+d[j])*u3))); } } o.push(L.at(-1)); return o; };
K.lux.f={our:P(line.slice(0,wa+1)),sauer:P(soft([[5.745,49.835],[5.84,49.9],[5.936,49.911],[6.05,49.92],[6.115,49.855],[6.16,49.866],[6.268,49.868],line[wa]]).concat(line.slice(wa,wb+1))),mosel:P(line.slice(wb)),alzette:P(soft([[6.0,49.46],[5.99,49.495],[6.1,49.517],[6.135,49.61],[6.13,49.665],[6.11,49.749],[6.095,49.81],[6.112,49.852]]))};
const O=`Luxemburg|6.13|49.611
Esch-sur-Alzette|5.981|49.496
Differdingen|5.891|49.524
Düdelingen|6.087|49.478
Ettelbrück|6.104|49.847
Diekirch|6.165|49.872
Wiltz|5.934|49.966
Clerf|6.029|50.055
Vianden|6.198|49.935
Echternach|6.41|49.807
Grevenmacher|6.43|49.681
Remich|6.352|49.545
Mersch|6.106|49.749
Schengen|6.342|49.472
Ulflingen|6.001|50.121
Redingen|5.889|49.765`; K.lux.o=Object.fromEntries(O.split("\n").map(s=>{ const [n,a,b]=s.split("|"); return [n,lx([+a,+b]).map(v=>+v.toFixed(1))]; }));
/* Städte: Lage aus tools/staedte.txt, umgerechnet auf Europa- und Weltkarte */
const r1=p=>p.map(v=>+v.toFixed(1)); const ST=fs.readFileSync("tools/staedte.txt","utf8").trim().split("\n").map(z=>{ const [n,lo,la,l,s,x]=z.split("|"); const e=eu([+lo,+la]); return [n,+lo,+la,l,+s,x,r1(ee([+lo,+la])),e[0]>0&&e[0]<540&&e[1]>0&&e[1]<560?r1(e):0]; });
/* Globus: Umrisse in Grad, kleine Länder genauer */
function globus(){ const o={}; const take=(file,eps,keep,skip)=>{ const t=load(file); t.arcs=t.arcs.map(A=>dp(A,eps)); topo.feature(t,t.objects.countries).features.forEach(f=>{ let id=f.id||({"Kosovo":"XK","N. Cyprus":"196","Somaliland":"706"})[f.properties.name]; if(!id||keep&&!keep.includes(id)||skip&&skip.includes(id)) return; (f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates).forEach(R=>{ const P=R[0].slice(0,-1); let key=id; if(id==="643"&&P.every(p=>p[0]>32&&p[0]<37&&p[1]>44&&p[1]<46.5)) key="804"; if(P.length<3) return; if(Math.abs(area(P))<.12&&!keep&&o[key]) return; (o[key]=o[key]||[]).push(P.flatMap(p=>[Math.round(p[0]*10),Math.round(p[1]*10)])); }); }); };
  const klein=["442","470","702","048","196","422","634","414"]; take("countries-110m",.12,null,klein); take("countries-50m",.04,klein); return o; }
const GL=globus(); console.log("globus",JSON.stringify(GL).length,"staedte",ST.length);
fs.writeFileSync("karten/globus-daten.js","/* Erzeugt mit tools/karten.mjs aus world-atlas 2.0.2 (Natural Earth, gemeinfrei). Umrisse in Zehntelgrad: Länge, Breite, … */\nconst GLOBUS="+JSON.stringify(GL)+";\n");
fs.writeFileSync("karten/staedte.js","/* Erzeugt mit tools/karten.mjs aus tools/staedte.txt: [Name, Länge, Breite, Land, Stufe, Satz, Punkt Welt, Punkt Europa] */\nconst STAEDTE="+JSON.stringify(ST)+".map(s=>({n:s[0],lo:s[1],la:s[2],l:s[3],s:s[4],x:s[5],w:s[6],e:s[7]}));\n");
fs.writeFileSync("karten/daten.js","/* Erzeugt mit tools/karten.mjs aus world-atlas 2.0.2 (Natural Earth, gemeinfrei). Schlüssel: Ländercode nach ISO 3166-1 numerisch. */\nconst KARTEN="+JSON.stringify(K)+";\n");
for(const k in K) console.log(k,Object.keys(K[k].l).length,JSON.stringify(K[k]).length);
