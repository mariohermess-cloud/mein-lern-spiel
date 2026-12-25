/* Stimmhilfe: Tonmessung und Stimmkurve. Reine Rechnung ohne Oberfläche, läuft auch in Node (tools/stimmen/pruefen.mjs).
   Tasten heißen hier wie bei MIDI: 21 = A0 (ganz links), 69 = a¹ (Kammerton), 108 = c⁵ (ganz rechts). Abweichungen stehen in Cent (100 Cent = ein Halbton).

   Warum nicht einfach die Grundfrequenz mit einer Tabelle vergleichen?
   1. Klaviersaiten sind steif. Ihr n-ter Teilton liegt höher als das n-fache: f(n) = n·F0·√(1+B·n²). B ist je Klavier und Taste anders.
   2. Oktaven klingen nur sauber, wenn die Teiltöne zusammenpassen. Darum werden sie gespreizt: Bass tiefer, Diskant höher.
      Modell für B und Spreizung: Rigaud, David, Daudet, „A Parametric Model of Piano Tuning“ (DAFx 2011).
   3. Meist klingen zwei oder drei Saiten zusammen. Passen sie nicht, schwebt der Ton. Das misst schwebung(). */
const KLANG=(()=>{
  const cent=(a,b)=>1200*Math.log2(a/b), hz=(f,c)=>f*2**(c/1200), median=A=>{ if(!A.length) return NaN; const s=[...A].sort((x,y)=>x-y), h=s.length>>1; return s.length%2?s[h]:(s[h-1]+s[h])/2; };
  const gleich=(m,a4=440)=>a4*2**((m-69)/12);          // gleichstufig ohne Spreizung

  /* ---- Inharmonizität: Diskant ist bei allen Klavieren ähnlich, der Bass hängt von der Größe ab ---- */
  const B0=[0,-0.0847,-5.82];                          // [Versatz Diskant, Steigung Bass, Höhe Bass]; Bass: Startwert, wird durch die Messung ersetzt
  const steif=(m,p=B0)=>Math.exp(p[1]*m+p[2])+Math.exp(.0926*m-13.64+p[0]);
  /* p an gemessene Werte [[taste,B],…] anpassen. Ohne viele Messungen bleibt es nah am Startwert. */
  function steifAnpassen(L){ let p=[...B0]; const prior=[1/.4**2,1/.02**2,1/.8**2];
    for(let r=0;r<12;r++){ const H=[[prior[0],0,0],[0,prior[1],0],[0,0,prior[2]]], g=p.map((x,i)=>-(x-B0[i])*prior[i]);
      L.forEach(([m,b])=>{ if(!(b>0)) return; const s=Math.exp(p[1]*m+p[2]), t=Math.exp(.0926*m-13.64+p[0]), e=Math.log(b)-Math.log(s+t), w=(Math.abs(e)>.5?.5/Math.abs(e):1)/.2**2, J=[t/(s+t),m*s/(s+t),s/(s+t)];
        for(let i=0;i<3;i++){ g[i]+=w*J[i]*e; for(let k=0;k<3;k++) H[i][k]+=w*J[i]*J[k]; } });
      const d=loesen(H,g); p=p.map((x,i)=>x+d[i]*.8); }
    return p; }
  function loesen(A,b){ const n=b.length, M=A.map((z,i)=>[...z,b[i]]); for(let i=0;i<n;i++){ let q=i; for(let r=i+1;r<n;r++) if(Math.abs(M[r][i])>Math.abs(M[q][i])) q=r; [M[i],M[q]]=[M[q],M[i]];
      for(let r=i+1;r<n;r++){ const f=M[r][i]/M[i][i]; if(f) for(let c=i;c<=n;c++) M[r][c]-=f*M[i][c]; } }
    const x=Array(n); for(let i=n-1;i>=0;i--){ let s=M[i][n]; for(let c=i+1;c<n;c++) s-=M[i][c]*x[c]; x[i]=s/M[i][i]; } return x; }

  /* ---- Stimmkurve: Abweichung des 1. Teiltons von der gleichstufigen Stimmung, je Taste, a¹ = 0 ---- */
  function erf(x){ const t=1/(1+.3275911*Math.abs(x)), y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x); return x<0?-y:y; }
  const oktavart=m=>1.2*(1-erf((m-64)/24))+1;       // im Bass passt etwa 6:3 (wie bei Klavierstimmern üblich, das Modell im Aufsatz spreizt dort stärker), im Diskant 2:1
  function kurve(p=B0){ const N=88, A=Array.from({length:N},()=>Array(N).fill(0)), b=Array(N).fill(0), zeile=(ix,w,ziel,g)=>{ ix.forEach((i,a)=>{ b[i]+=g*w[a]*ziel; ix.forEach((k,c)=>{ A[i][k]+=g*w[a]*w[c]; }); }); };
    for(let i=12;i<N;i++){ const r=oktavart(i+21), u=steif(i+9,p), o=steif(i+21,p); zeile([i,i-12],[1,-1],600*Math.log2((1+4*r*r*u)*(1+o)/((1+r*r*o)*(1+u))),1); }
    for(let i=1;i<N-1;i++) zeile([i-1,i,i+1],[1,-2,1],0,20);   // glatt, damit Nachbartöne zueinander passen
    zeile([48],[1],0,1e6); return loesen(A,b); }
  const teilton=(n,B)=>n*Math.sqrt((1+B*n*n)/(1+B));   // Verhältnis Teilton n zu Teilton 1
  /* Welcher Teilton wird beim Stimmen gemessen? Tiefe Saiten haben kaum Grundton, und das iPad-Mikrofon hört ihn nicht. */
  const hoerteil=m=>m<36?6:m<48?4:m<60?3:m<72?2:1;

  /* ---- Spektrum ---- */
  const TW={}; function fft(re,im){ const n=re.length; let t=TW[n]; if(!t){ t=TW[n]={c:new Float64Array(n/2),s:new Float64Array(n/2)}; for(let i=0;i<n/2;i++){ t.c[i]=Math.cos(2*Math.PI*i/n); t.s[i]=-Math.sin(2*Math.PI*i/n); } }
    for(let i=1,j=0;i<n;i++){ let b=n>>1; for(;j&b;b>>=1) j^=b; j^=b; if(i<j){ let x=re[i]; re[i]=re[j]; re[j]=x; x=im[i]; im[i]=im[j]; im[j]=x; } }
    for(let l=2;l<=n;l<<=1){ const h=l>>1, st=n/l; for(let i=0;i<n;i+=l) for(let k=0,q=0;k<h;k++,q+=st){ const a=i+k, d=a+h, wr=t.c[q], wi=t.s[q], xr=re[d]*wr-im[d]*wi, xi=re[d]*wi+im[d]*wr; re[d]=re[a]-xr; im[d]=im[a]-xi; re[a]+=xr; im[a]+=xi; } } }
  function spektrum(x,von,L,sr,N){ if(!N){ N=1024; while(N<L*2) N<<=1; } const re=new Float64Array(N), im=new Float64Array(N); for(let i=0;i<L;i++) re[i]=(x[von+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/(L-1)));
    fft(re,im); const g=new Float64Array(N/2); for(let i=0;i<N/2;i++) g[i]=Math.hypot(re[i],im[i])*4/L; return {g,N,sr,L,hz:sr/N}; }
  /* höchste Spitze zwischen zwei Frequenzen, zwischen den Stützstellen geschätzt */
  function spitze(S,a,b){ const i0=Math.max(1,Math.floor(a/S.hz)), i1=Math.min(S.g.length-2,Math.ceil(b/S.hz)); let k=-1, v=0; for(let i=i0;i<=i1;i++) if(S.g[i]>v&&S.g[i]>=S.g[i-1]&&S.g[i]>=S.g[i+1]){ v=S.g[i]; k=i; }
    if(k<0) return null; const l=Math.log(S.g[k-1]+1e-12), c=Math.log(S.g[k]+1e-12), r=Math.log(S.g[k+1]+1e-12), d=(l-r)/(2*(l-2*c+r))||0; return {f:(k+d)*S.hz,v}; }
  function boden(S,a,b){ const i0=Math.max(1,Math.floor(a/S.hz)), i1=Math.min(S.g.length-1,Math.ceil(b/S.hz)), st=Math.max(1,(i1-i0)>>9), A=[]; for(let i=i0;i<=i1;i+=st) A.push(S.g[i]); return median(A)||1e-9; }
  /* Drehzeiger bei Frequenz f über ein Hann-Fenster, Phase bezogen auf Abtastwert 0 */
  function zeiger(x,von,L,f,sr){ const w=2*Math.PI*f/sr, c=Math.cos(w), s=Math.sin(w), hc=Math.cos(2*Math.PI/(L-1)), hs=Math.sin(2*Math.PI/(L-1)); let a=Math.cos(w*von), b=-Math.sin(w*von), p=1, q=0, re=0, im=0;
    for(let i=0;i<L;i++){ const v=x[von+i]*(.5-.5*p); re+=v*a; im+=v*b; let t=a*c+b*s; b=b*c-a*s; a=t; t=p*hc-q*hs; q=p*hs+q*hc; p=t; } return {re:re*4/L,im:im*4/L}; }
  /* Frequenz aus der Phasendrehung zwischen zwei Fenstern: viel genauer als das Raster des Spektrums */
  function genau(x,von,L,f,sr){ const H=Math.min(L>>2,Math.floor(sr/12)), W=L-H, a=zeiger(x,von,W,f,sr), b=zeiger(x,von+H,W,f,sr), d=Math.atan2(b.im*a.re-b.re*a.im,b.re*a.re+b.im*a.im); return {f:f+d*sr/(2*Math.PI*H),v:Math.hypot(b.re,b.im),phase:Math.atan2(b.im,b.re)}; }

  /* ---- Laufende Messung beim Drehen: ein Teilton nahe am Ziel ---- */
  const fenster=m=>m<40?.55:m<60?.4:m<76?.28:m<92?.2:.12;   // Sekunden
  function live(x,von,L,sr,f,weit=130){ const S=spektrum(x,von,L,sr), p=spitze(S,hz(f,-weit),hz(f,weit)); if(!p) return null; const r=p.v/boden(S,f*.6,f*1.6); if(r<6) return null;
    const g=genau(x,von,L,p.f,sr); return {f:Math.abs(cent(g.f,p.f))<25?g.f:p.f,v:p.v,klar:r}; }

  /* ---- Ein Anschlag, gründlich: Tonhöhe, Inharmonizität, Schwebung ---- */
  function messen(x,von,laenge,sr,m,o={}){ const p=o.p||B0, mitte=o.mitte||0, basis=gleich(m), Bm=steif(m,p), L=Math.min(laenge,Math.floor(sr*(m<48?1.4:m<72?1:m<90?.6:.3))), S=spektrum(x,von,L,sr), ny=Math.min(9000,sr/2*.95);
    const K=m<40?12:m<52?9:m<64?7:m<76?4:m<88?3:2, bod=boden(S,Math.max(40,basis*.7),Math.min(ny,basis*(K+1)));
    let best=null; for(let c=mitte-(o.runter||330);c<=mitte+(o.hoch||230);c+=4){ let s=0; for(let n=1;n<=K;n++){ const f=hz(basis,c)*teilton(n,Bm); if(f>ny) break; const a=Math.max(S.hz,f*.003); let v=0; for(let i=Math.floor((f-a)/S.hz);i<=Math.ceil((f+a)/S.hz);i++) if(S.g[i]>v) v=S.g[i]; s+=Math.log(1+v/bod/4)*(n>8?.5:1); }
      s*=1-.12*Math.min(1,Math.abs(c-mitte)/330); if(!best||s>best.s) best={s,c}; }
    /* Teiltöne nacheinander suchen und F0, B nachführen */
    let F=hz(basis,best.c)/Math.sqrt(1+Bm), B=Bm, T=[]; const NM=m<40?16:m<52?12:m<64?9:m<76?6:4;
    for(let r=0;r<3;r++){ T=[]; for(let n=1;n<=NM;n++){ const f=n*F*Math.sqrt(1+B*n*n); if(f>ny) break; const b=Math.max(2.2*sr/L*.6,f*(r?.006:.012)), q=spitze(S,f-Math.min(b,F*.4),f+Math.min(b,F*.4)); if(!q||q.v<bod*8) continue; const g=genau(x,von,L,q.f,sr); T.push({n,f:Math.abs(g.f-q.f)<sr/L?g.f:q.f,v:q.v}); }
      if(T.length<2) break; for(let z=0;z<3;z++){ let a=0,b=0,c=0,d=0,e=0; T.forEach(t=>{ const X=t.n*t.n, Y=(t.f/t.n)**2, w=(t.w==null?1:t.w)*Math.min(1,t.v/bod/40)*t.n; a+=w; b+=w*X; c+=w*X*X; d+=w*Y; e+=w*X*Y; });
        const D=a*c-b*b; if(Math.abs(D)<1e-9*a*c) break; const st=(a*e-b*d)/D, y=(c*d-b*e)/D; if(!(y>0)) break; const nb=st/y; if(nb>Bm/6&&nb<Bm*6){ B=nb; F=Math.sqrt(y); } else { F=median(T.map(t=>t.f/t.n/Math.sqrt(1+B*t.n*t.n))); break; }
        T.forEach(t=>{ const q=Math.abs(cent(t.f,t.n*F*Math.sqrt(1+B*t.n*t.n))); t.w=q<2?1:q<5?.4:.03; }); } }
    if(!T.length) return {ok:false,grund:"leise"};
    const gut=T.filter(t=>t.w==null||t.w>.1); 
    /* Gehört der Klang zu dieser Taste? Anteil der Stärke, den die gefundenen Teiltöne erklären */
    let alles=0, unser=0; const o1=Math.min(ny,F*(K+.6)); for(let f=Math.max(45,F*.45);f<o1;f+=F*.0833){ const q=spitze(S,f,Math.min(o1,f+F*.0833)); if(q&&q.v>bod*8) { alles+=q.v; if(T.some(t=>Math.abs(t.f-q.f)<Math.max(2.5*sr/L,F*.035))) unser+=q.v; } }
    const anteil=alles?unser/alles:0, ung=T.filter(t=>t.n%2&&t.n<6).reduce((a,t)=>a+t.v,0), ger=T.filter(t=>t.n%2===0&&t.n<6).reduce((a,t)=>a+t.v,0);
    const falsch=m<100&&(anteil<.62||(m<84&&ung<ger*.03));   // ganz oben ist der Klang zu kurz für dieses Urteil
    const n=hoerteil(m), h=T.find(t=>t.n===n)||T.reduce((a,t)=>Math.abs(t.n-n)<Math.abs(a.n-n)?t:a), f1=F*Math.sqrt(1+B);
    return {ok:!falsch,grund:falsch?"taste":"",f1,B:gut.length>=3?B:null,c:cent(f1,basis),teil:h,T,anteil,schweb:schwebung(x,von,laenge,sr,T,F)}; }

  /* ---- Schwebung: schwankt die Lautstärke der Teiltöne regelmäßig, sind die Saiten eines Tons nicht gleich ---- */
  function schwebung(x,von,laenge,sr,T,F){ const kand=T.filter(t=>t.n<=8).sort((a,b)=>b.v-a.v).slice(0,4), E=[];
    kand.forEach(t=>{ const breit=Math.min(40,F*.42), M=Math.floor(sr/breit), st=Math.max(1,M>>2), A=[]; for(let i=0;i+M<=laenge;i+=st){ const z=zeiger(x,von+i,M,t.f,sr); A.push(Math.hypot(z.re,z.im)); }
      const n=A.length, dt=st/sr; if(n<12) return; const dauer=n*dt, max=Math.max(...A), e=[]; let nn=n; while(nn>12&&A[nn-1]<max*.012) nn--; // ausgeklungen
      const TT=nn*dt; if(TT<.35) return; const u=[...Array(nn)].map((_,i)=>i/nn), Y=A.slice(0,nn).map(v=>Math.log(v+max*1e-4));
      const H=[[0,0,0],[0,0,0],[0,0,0]], b=[0,0,0]; u.forEach((q,i)=>{ const v=[1,q,q*q], w=A[i]/max+.05; for(let a=0;a<3;a++){ b[a]+=w*v[a]*Y[i]; for(let c=0;c<3;c++) H[a][c]+=w*v[a]*v[c]; } }); const k=loesen(H,b);
      for(let i=0;i<nn;i++) e.push(A[i]/Math.exp(k[0]+k[1]*u[i]+k[2]*u[i]*u[i])); const mw=e.reduce((a,v)=>a+v,0)/nn;
      let bf=0, bv=0, rand=0; const fmax=Math.min(breit*.62,.45/dt); for(let f=1.8/TT;f<fmax;f+=.12/TT){ let re=0, im=0, ws=0; for(let i=0;i<nn;i++){ const w=.5-.5*Math.cos(2*Math.PI*(i+.5)/nn), v=(e[i]/mw-1)*w; re+=v*Math.cos(2*Math.PI*f*i*dt); im+=v*Math.sin(2*Math.PI*f*i*dt); ws+=w; } const v=2*Math.hypot(re,im)/ws; if(!rand) rand=v; if(v>bv){ bv=v; bf=f; } }
      if(bv<=rand*1.02) bv=0;   // nur ungleichmäßiges Ausklingen, keine Schwebung
      E.push({n:t.n,hz:bf,tiefe:bv,cent:cent(t.f+bf,t.f),v:t.v}); });
    const S=E.filter(e=>e.tiefe>.13); if(!E.length) return null; if(S.length<Math.min(2,E.length)&&!(S[0]&&S[0].tiefe>.4)) return {hz:0,cent:0,tiefe:0,E};
    /* Gleiche Verstimmung in Cent muss sich in mehreren Teiltönen zeigen */
    let g=null; S.forEach(a=>{ const w=S.filter(b=>Math.abs(Math.log(b.cent/a.cent))<.35), s=w.reduce((q,b)=>q+b.tiefe,0); if(!g||s>g.s) g={s,w}; }); const c=median(g.w.map(e=>e.cent)), haupt=g.w.sort((a,b)=>b.v-a.v)[0];
    return {hz:haupt.hz,cent:c,tiefe:haupt.tiefe,sicher:g.w.length>1,E}; }

  return {cent,hz,median,gleich,steif,steifAnpassen,kurve,teilton,hoerteil,oktavart,spektrum,spitze,genau,zeiger,fenster,live,messen,schwebung,B0};
})();
if(typeof module!=="undefined") module.exports=KLANG;
