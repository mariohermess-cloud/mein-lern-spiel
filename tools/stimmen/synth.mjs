/* Künstliche Klaviertöne mit bekannter Verstimmung, für pruefen.mjs und für Tests im Browser. */
export function rng(s){ return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
/* saiten: Cent-Abweichung des 1. Teiltons je Saite gegen die gleichstufige Stimmung */
export function ton(K,m,saiten,{sr=48000,sek=3.5,p,rausch=.0008,vor=.3,seed=1,tiefpass=9000}={}){
  const r=rng(seed*7919+m), n=Math.floor(sr*sek), x=new Float32Array(n), i0=Math.floor(vor*sr), B=K.steif(m,p);
  const t60=m<48?14:m<72?9:m<90?3.5:1.1, bruch=1/7.6;
  saiten.forEach(c=>{ const f1=K.gleich(m)*2**(c/1200); for(let k=1;k<40;k++){ const f=f1*K.teilton(k,B); if(f>tiefpass) break;
      let a=Math.abs(Math.sin(Math.PI*k*bruch))/k**.9*(.6+.8*r())/saiten.length; if(f<120) a*=(f/120)**2; const al=6.9/t60*(1+.12*k), ph=6.28*r(), w=2*Math.PI*f/sr;
      for(let i=i0;i<n;i++){ const t=(i-i0)/sr; x[i]+=.16*a*(.75*Math.exp(-al*2.2*t)+.25*Math.exp(-al*.5*t))*Math.sin(w*(i-i0)+ph)*Math.min(1,t/.002); } } });
  let lp=0; for(let i=0;i<n;i++){ const t=(i-i0)/sr; lp+=.05*((r()-.5)-lp); if(t>=0) x[i]+=.25*lp*Math.exp(-t*60); x[i]+=rausch*(r()+r()-1)*2+rausch*.8*Math.sin(2*Math.PI*50*i/sr); }
  return x; }
