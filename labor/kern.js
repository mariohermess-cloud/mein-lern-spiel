/* Labor: gemeinsamer Kern für die Stoff-Dateien. Klassen als Zahl: 7 = 7e, 8 = 6e, 9 = 5e, 10 = 4e, 11 = 3e, 12 = 2e, 13 = 1re.
   Formeln stehen zwischen $…$ und werden mit KaTeX gesetzt. Alle Aufgaben sind selbst geschrieben oder berechnet. */
const TOPICS=[];
/* topic({id,sy:Symbol,de,fr,f:Familie,y:[von,bis],g:[von,bis] abweichend für Général,deep:nur Mathe vertieft,th(c):Erklärung,gen(R,c)}) */
function topic(t){ TOPICS.push(t); }
function mulberry(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function rng(seed){ const R=mulberry(seed>>>0); R.int=(a,b)=>a+Math.floor(R()*(b-a+1)); R.pick=L=>L[Math.floor(R()*L.length)]; R.shuf=L=>{ const a=L.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(R()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }; R.sample=(L,n)=>R.shuf(L).slice(0,n); R.chance=p=>R()<p; R.nz=(a,b)=>{ let x; do{ x=R.int(a,b); }while(x===0); return x; }; return R; }
const uniq=a=>[...new Set(a)];
const T=(c,de,fr)=>c.L==="fr"?fr:de;                       // Mathe auf Deutsch oder Französisch
const rnd=(x,p=2)=>{ const f=10**p; return Math.round((x+Number.EPSILON*Math.sign(x))*f)/f; };
const ggT=(a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b) [a,b]=[b,a%b]; return a; };
const kgV=(a,b)=>a/ggT(a,b)*b;
/* Zahl für den Formelsatz: Dezimalkomma, Tausender mit schmalem Abstand */
function N(x,p=6){ if(typeof x!=="number") return String(x); const v=rnd(x,p), s=Math.abs(v).toString(); if(/e/.test(s)) return String(v); let [i,d]=s.split("."); if(i.length>4) i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\,"); return (v<0?"-":"")+i+(d?"{,}"+d:""); }
const P=x=>x<0?`(${N(x)})`:N(x);                              // negative Zahl in Klammern
const S=x=>x<0?`- ${N(-x)}`:`+ ${N(x)}`;                      // Summand mit Vorzeichen
/* Bruch gekürzt als [z,n]; FR(z,n) = Formel */
const red=(z,n)=>{ if(n<0){ z=-z; n=-n; } const g=ggT(z,n)||1; return [z/g,n/g]; };
const F=(z,n)=>n===1?N(z):(z<0?"-":"")+`\\frac{${N(Math.abs(z))}}{${N(n)}}`;
const FR=(z,n)=>F(...red(z,n));
/* Polynom aus Koeffizienten, höchster Grad zuerst */
function poly(a,v="x"){ let o=""; const n=a.length-1; a.forEach((k,i)=>{ if(!k) return; const g=n-i, m=Math.abs(k), t=(m===1&&g?"":N(m))+(g?v+(g>1?`^{${g}}`:""):""); o+=o?(k<0?" - ":" + ")+t:(k<0?"-":"")+t; }); return o||"0"; }
/* Aufgabenformen */
function mc(R,q,right,wrong,o={}){ const w=uniq(wrong.map(String)).filter(x=>x!==String(right)).slice(0,3); if(w.length<2) return null; return {k:"mc",q,opts:R.shuf([String(right),...w]),a:String(right),...o}; }
function num(q,a,o={}){ return Number.isFinite(a)?{k:"num",q,a,...o}:null; }
function frac(q,z,n,o={}){ const [a,b]=red(z,n); return {k:"num",q,a:a/b,fr:[a,b],...o}; }
function txt(q,a,o={}){ return {k:"txt",q,a:[].concat(a),...o}; }
/* Fragenbank: Zeilen „von|bis|Frage|richtig|falsch|falsch|falsch|Erklärung“; von/bis = Klasse 7..13 */
function bank(s){ return s.trim().split("\n").map(l=>{ const r=l.split("|"); if(r.length<7) throw new Error("Bank: "+l); return {a:+r[0],b:+r[1],q:r[2],r:r[3],w:r.slice(4,7).filter(Boolean),x:r[7]||""}; }); }
function fromBank(B){ return (R,c)=>{ const L=B.filter(b=>c.y>=b.a&&c.y<=b.b); if(!L.length) return null; const b=R.pick(L); return mc(R,b.q,b.r,R.shuf(b.w),{ex:b.x?[b.x]:[],lng:b.lng}); }; }
/* mehrere Formen mit Gewicht: mix([[Gewicht,fn,von,bis],…]) */
function mix(L){ return (R,c)=>{ const K=L.filter(x=>c.y>=(x[2]||0)&&c.y<=(x[3]||99)&&(!x[4]||c.deep)); let r=R()*K.reduce((a,x)=>a+x[0],0); for(const x of K){ r-=x[0]; if(r<0) return x[1](R,c); } return K[0][1](R,c); }; }
