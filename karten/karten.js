/* Landkarten für Lern-Zoo und Labor. Umrisse aus daten.js, Ländertabelle hier von Hand.
   Code|Name|„von …“ (wenn anders)|Hauptstadt|Kontinent|Stufe (1 = zuerst lernen)|auf der Karte „in …“ */
const LAENDER=Object.fromEntries(`442|Luxemburg||Luxemburg|Europa|1
276|Deutschland||Berlin|Europa|1
250|Frankreich||Paris|Europa|1
056|Belgien||Brüssel|Europa|1
528|Niederlande|den Niederlanden|Amsterdam|Europa|1
380|Italien||Rom|Europa|1
724|Spanien||Madrid|Europa|1
620|Portugal||Lissabon|Europa|1
040|Österreich||Wien|Europa|1
756|Schweiz|der Schweiz|Bern|Europa|1
826|Großbritannien||London|Europa|1
372|Irland||Dublin|Europa|1
208|Dänemark||Kopenhagen|Europa|1
752|Schweden||Stockholm|Europa|1
578|Norwegen||Oslo|Europa|1
246|Finnland||Helsinki|Europa|1
616|Polen||Warschau|Europa|1
203|Tschechien||Prag|Europa|1
300|Griechenland||Athen|Europa|1
348|Ungarn||Budapest|Europa|2
191|Kroatien||Zagreb|Europa|2
642|Rumänien||Bukarest|Europa|2
100|Bulgarien||Sofia|Europa|2
705|Slowenien||Ljubljana|Europa|2
703|Slowakei|der Slowakei|Bratislava|Europa|2
352|Island||Reykjavik|Europa|1
804|Ukraine|der Ukraine|Kiew|Europa|2
233|Estland||Tallinn|Europa|2
428|Lettland||Riga|Europa|2
440|Litauen||Vilnius|Europa|2
688|Serbien||Belgrad|Europa|3
070|Bosnien und Herzegowina||Sarajevo|Europa|3
008|Albanien||Tirana|Europa|3
807|Nordmazedonien||Skopje|Europa|3
498|Moldau|der Republik Moldau|Chișinău|Europa|3
112|Belarus||Minsk|Europa|3
792|Türkei|der Türkei|Ankara||2
643|Russland||Moskau||1
840|USA|den USA|Washington|Nordamerika|1
124|Kanada||Ottawa|Nordamerika|1
484|Mexiko||Mexiko-Stadt|Nordamerika|1
192|Kuba||Havanna|Nordamerika|2
320|Guatemala||Guatemala-Stadt|Nordamerika|3
591|Panama||Panama-Stadt|Nordamerika|3
076|Brasilien||Brasília|Südamerika|1
032|Argentinien||Buenos Aires|Südamerika|1
604|Peru||Lima|Südamerika|2
152|Chile||Santiago|Südamerika|2
170|Kolumbien||Bogotá|Südamerika|2
862|Venezuela||Caracas|Südamerika|2
218|Ecuador||Quito|Südamerika|3
858|Uruguay||Montevideo|Südamerika|3
600|Paraguay||Asunción|Südamerika|3
818|Ägypten||Kairo|Afrika|1
504|Marokko||Rabat|Afrika|2
012|Algerien||Algier|Afrika|2
788|Tunesien||Tunis|Afrika|2
434|Libyen||Tripolis|Afrika|3
404|Kenia||Nairobi|Afrika|2
566|Nigeria||Abuja|Afrika|2
710|Südafrika|||Afrika|1
686|Senegal||Dakar|Afrika|3
231|Äthiopien||Addis Abeba|Afrika|2
180|Demokratische Republik Kongo|der Demokratischen Republik Kongo|Kinshasa|Afrika|2
024|Angola||Luanda|Afrika|3
508|Mosambik||Maputo|Afrika|3
450|Madagaskar||Antananarivo|Afrika|2
288|Ghana||Accra|Afrika|3
466|Mali||Bamako|Afrika|3
562|Niger||Niamey|Afrika|3
148|Tschad||N'Djamena|Afrika|3
729|Sudan||Khartum|Afrika|3
516|Namibia||Windhoek|Afrika|3
894|Sambia||Lusaka|Afrika|3
120|Kamerun||Yaoundé|Afrika|3
156|China||Peking|Asien|1
392|Japan||Tokio|Asien|1
356|Indien||Neu-Delhi|Asien|1
764|Thailand||Bangkok|Asien|2
410|Südkorea||Seoul|Asien|2
704|Vietnam||Hanoi|Asien|2
360|Indonesien|||Asien|2
608|Philippinen|den Philippinen|Manila|Asien|2
586|Pakistan||Islamabad|Asien|3
050|Bangladesch||Dhaka|Asien|3
524|Nepal||Kathmandu|Asien|3
496|Mongolei|der Mongolei|Ulaanbaatar|Asien|2
398|Kasachstan||Astana|Asien|2
364|Iran|dem Iran|Teheran|Asien|2
368|Irak|dem Irak|Bagdad|Asien|3
682|Saudi-Arabien||Riad|Asien|2
004|Afghanistan||Kabul|Asien|3
036|Australien||Canberra|Australien und Ozeanien|1
554|Neuseeland||Wellington|Australien und Ozeanien|1
598|Papua-Neuguinea||Port Moresby|Australien und Ozeanien|3`.split("\n").map(l=>{ const p=l.split("|"); return [p[0],{id:p[0],n:p[1],von:p[2]||p[1],cap:p[3],k:p[4],s:+p[5]}]; }));
/* Flaggen als Emoji aus dem zweistelligen Ländercode */
const LAND2=Object.fromEntries("442LU 276DE 250FR 056BE 528NL 380IT 724ES 620PT 040AT 756CH 826GB 372IE 208DK 752SE 578NO 246FI 616PL 203CZ 300GR 348HU 191HR 642RO 100BG 705SI 703SK 352IS 804UA 233EE 428LV 440LT 688RS 070BA 008AL 807MK 498MD 112BY 792TR 643RU 840US 124CA 484MX 192CU 320GT 591PA 076BR 032AR 604PE 152CL 170CO 862VE 218EC 858UY 600PY 818EG 504MA 012DZ 788TN 434LY 404KE 566NG 710ZA 686SN 231ET 180CD 024AO 508MZ 450MG 288GH 466ML 562NE 148TD 729SD 516NA 894ZM 120CM 156CN 392JP 356IN 764TH 410KR 704VN 360ID 608PH 586PK 050BD 524NP 496MN 398KZ 364IR 368IQ 682SA 004AF 036AU 554NZ 598PG".split(" ").map(x=>[x.slice(0,3),x.slice(3)]));
const flagge=id=>LAND2[id]?String.fromCodePoint(...[...LAND2[id]].map(c=>127397+c.charCodeAt(0))):"";
/* Alle Länder eines Kontinents zum Einfärben. Russland und die Türkei liegen auf zwei Kontinenten und bleiben neutral. */
const KONTINENT=(()=>{ const o={Europa:"196 470 499 XK",Afrika:"108 132 140 178 204 226 232 262 266 270 324 384 426 430 454 478 480 624 646 694 706 716 728 732 748 768 800 834 854 072",Asien:"104 116 144 158 268 275 376 400 408 414 417 418 422 458 462 512 626 634 702 760 762 784 795 860 887 064 051 031 096 048",Nordamerika:"188 214 222 304 332 340 388 558 630 780 044 084","Südamerika":"238 328 740 068","Australien und Ozeanien":"242 540 548 090"}; for(const k in o) o[k]=o[k].split(" ").concat(Object.keys(LAENDER).filter(i=>LAENDER[i].k===k)); return o; })();
/* karteSvg("europa",{hl:"442" oder [..], fl:{Code:Klasse}, names:[Codes], dots:[{o:Ort,t:Beschriftung,star:true}], fluss:["mosel"], box:[x,y,b,h]}) */
function karteSvg(typ,o){ o=o||{}; const m=KARTEN[typ], H=[].concat(o.hl||[]), b=o.box||[0,0,m.w,m.h], z=b[2]/330, e=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); let s=`<svg class="karte" viewBox="${b.join(" ")}" role="img" aria-label="${e(o.alt||"Landkarte")}" style="--z:${z.toFixed(2)}">`;
  for(const id in m.l) s+=`<path class="kl${H.includes(id)?" kh":""}${o.fl&&o.fl[id]?" "+o.fl[id]:""}${typ==="lux"&&id==="442"&&!H.length?" kx":""}" data-l="${id}" d="${m.l[id]}"/>`;
  if(m.f) for(const f in m.f) s+=`<path class="kf${(o.fluss||[]).includes(f)?" kfh":""}" data-f="${f}" d="${m.f[f]}"/>`;
  H.forEach(id=>{ const c=m.c[id]; if(c&&c[2]<13*z) s+=`<circle class="kr" cx="${c[0]}" cy="${c[1]}" r="${11*z}"/>`; });
  const tx=(x,y,t,c,a)=>`<text class="${c}" x="${x}" y="${y}" text-anchor="${a||"middle"}">${e(t)}</text>`;
  (o.names||[]).forEach(id=>{ const c=(o.pos&&o.pos[id])||m.c[id]; if(c) s+=tx(c[0],c[1]+4*z,LAENDER[id].n,"kn"); });
  (o.dots||[]).forEach(d=>{ const [x,y]=d.p||m.o[d.o]; s+=d.star?`<path class="ks" transform="translate(${x} ${y}) scale(${.62*z*1.5})" d="M0-11 3-3.6 11-3.4 4.8 1.6 6.9 9.3 0 4.9-6.9 9.3-4.8 1.6-11-3.4-3-3.6Z"/>`:`<circle class="kp" cx="${x}" cy="${y}" r="${3.6*z*1.2}"/>`; if(d.t){ const l=d.l; s+=tx(x+(l?-9:9)*z*1.2,y+4*z,d.t,"kn",l?"end":"start"); } });
  if(o.extra) s+=o.extra; return s+"</svg>"; }
/* Stadt als Punkt auf Europa- oder Weltkarte */
const stadtP=(typ,s)=>typ==="europa"?s.e:s.w;
const staedteAuf=(typ,stufe)=>typeof STAEDTE==="undefined"?[]:STAEDTE.filter(s=>stadtP(typ,s)&&s.s<=stufe&&(typ!=="europa"||["Europa"].includes(LAENDER[s.l].k)||["Istanbul","Moskau","Sankt Petersburg","Ankara"].includes(s.n)));
