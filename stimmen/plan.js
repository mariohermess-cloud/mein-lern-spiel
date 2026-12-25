/* Stimmhilfe: Was ist mit diesem Klavier zu tun? Reine Rechnung, geprüft in tools/stimmen/pruefen.mjs.
   Grundsatz: Es gibt keinen starren Ablauf. Nach jedem Durchgang wird neu gemessen, und naechster() sagt, was jetzt dran ist.
   So passt derselbe Weg zu einem fast sauberen neuen und zu einem weit abgesunkenen alten Klavier. */
const PLAN=(()=>{
  const K=typeof KLANG!=="undefined"?KLANG:require("./klang.js");
  const VON=21, BIS=108, KURZ=[33,40,45,52,57,64,69,76,81,88,93];   // elf Tasten für den schnellen Überblick
  const GROB=45,       // so viele Cent höchstens höher in einem Durchgang (halber Halbton)
        FEINAB=12,     // näher am Ziel reicht der feine Durchgang
        MAXHOCH=200,   // weiter abgesunken: nicht mehr auf 440 ziehen
        ZUHOCH=25;     // Saiten, die so weit über den anderen liegen, zuerst lösen
  /* Lage des ganzen Klaviers. mess = {taste:{c,B,hz,cent}} (c gegen gleichstufig 440) */
  function lage(mess){ const L=Object.entries(mess).map(([m,r])=>[+m,r]).filter(([,r])=>r&&isFinite(r.c)), p=K.steifAnpassen(L.filter(([,r])=>r.B).map(([m,r])=>[m,r.B])), kurve=K.kurve(p);
    const d=L.map(([m,r])=>[m,r.c-kurve[m-VON]]), kern=d.filter(([m])=>m>=33&&m<=88).map(x=>x[1]), mitte=K.median(kern.length?kern:d.map(x=>x[1]))||0, streu=K.median(d.map(([,c])=>Math.abs(c-mitte)))||0;
    const ab={}; d.forEach(([m,c])=>{ ab[m]=c-mitte; }); const a69=ab[69];
    return {p,kurve,mitte,streu,ab,n:L.length,voll:L.length>=80,zuhoch:d.filter(([m,c])=>c-mitte>ZUHOCH).map(x=>x[0]),zutief:d.filter(([m,c])=>c-mitte<-ZUHOCH).map(x=>x[0]),
      unrein:L.filter(([m,r])=>unrein(m,r)).map(([m])=>m),a4:440*2**(mitte/1200),a69}; }
  const unrein=(m,r)=>!!r.hz&&r.hz>=.8&&r.cent>=(m>84?4.5:2);   // Grenzen so, dass ein frisch gestimmter Flügel als sauber gilt
  const stufe=l=>l.mitte<-35?"stark":Math.abs(l.mitte)>FEINAB||l.streu>8||l.zuhoch.length+l.zutief.length>l.n*.12?"mittel":"leicht";
  const toleranz=(m,grob)=>grob?(m<33||m>90?7:5):m>=45&&m<=84?1.5:m>=33&&m<=96?2.5:4;
  /* Töne, die sich einzeln lohnen: gegen das eigene Klavier verschoben oder in sich unsauber */
  const einzeln=(l,mess)=>Object.keys(l.ab).map(Number).filter(m=>Math.abs(l.ab[m])>Math.max(4,toleranz(m)*2)||unrein(m,mess[m]));
  /* Gefahren aus der Sichtprüfung */
  const sperre=z=>z.riss?"riss":z.locker?"locker":null, heikel=z=>!!(z.rost||z.fehlt||z.alt);
  /* Welche Wege gibt es, und welchen empfehlen wir? ziel = Cent gegen 440 */
  function wege(mess,z={}){ const l=lage(mess), s=stufe(l), W=[], eigen=Math.min(0,Math.round(l.mitte)), hoch=l.mitte>=-MAXHOCH;
    if(l.voll){ const T=einzeln(l,mess); if(T.length&&s!=="stark") W.push({id:"einzeln",ziel:l.mitte,tasten:T,durch:1}); }
    if(l.mitte>=-FEINAB) W.push({id:"fein",ziel:0,durch:1});
    else { W.push({id:"eigen",ziel:eigen,durch:1}); if(hoch&&!sperre(z)) W.push({id:"hoch",ziel:0,durch:Math.max(1,Math.ceil((-l.mitte-FEINAB)/GROB))+1,riskant:heikel(z)||s==="stark"}); }
    const empf=s==="leicht"&&W[0].id==="einzeln"&&W[0].tasten.length<40?"einzeln":l.mitte>=-FEINAB?"fein":W.some(w=>w.id==="hoch"&&!w.riskant)?"hoch":"eigen";
    return {l,stufe:s,wege:W,empf,profi:!!sperre(z)||l.mitte<-MAXHOCH}; }
  /* Der nächste Durchgang zum gewählten Ziel */
  function naechster(mess,ziel,nur){ const l=lage(mess), hoch=l.zuhoch.filter(m=>l.kurve[m-VON]+ziel<mess[m].c-ZUHOCH);
    if(nur) return {art:"einzeln",ziel,tasten:[...nur].sort((a,b)=>rang(a)-rang(b)),l};
    if(hoch.length) return {art:"loesen",ziel:Math.max(l.mitte,Math.min(ziel,l.mitte+GROB)),tasten:hoch,l};
    if(ziel-l.mitte>FEINAB) return {art:"grob",ziel:Math.min(ziel,l.mitte+GROB),tasten:reihe(VON,BIS),l};
    return {art:"fein",ziel,tasten:FEIN,l}; }
  const reihe=(a,b)=>a<=b?Array.from({length:b-a+1},(_,i)=>a+i):reihe(b,a).reverse();
  const FEIN=[69,...reihe(53,68),...reihe(70,BIS),...reihe(52,VON)], rang=m=>FEIN.indexOf(m);
  /* Ziel für eine Taste in Cent gegen gleichstufig 440. Beim Hochziehen etwas darüber, weil der Ton wieder nachgibt. */
  function zielTaste(d,m,mess){ const z=d.l.kurve[m-VON]+d.ziel; if(d.art!=="grob"&&!(d.art==="loesen")) return z; const ist=mess&&mess[m]&&isFinite(mess[m].c)?mess[m].c:d.l.kurve[m-VON]+d.l.mitte, weg=z-ist; if(d.art==="loesen"||weg<=0) return z;
    return z+Math.min(10,Math.min(weg,GROB)*(m<45?.12:m<88?.25:.3)); }
  return {KURZ,lage,stufe,wege,naechster,zielTaste,toleranz,unrein,reihe,FEIN,GROB,sperre,heikel,VON,BIS};
})();
if(typeof module!=="undefined") module.exports=PLAN;
