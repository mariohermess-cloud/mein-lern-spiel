/* Lesen: liest die Geschichten aus texte/*.js ein und hält sie als Liste GESCHICHTEN bereit.
   Aufbau einer Geschichte:
     # id | stufe | art | bild | Titel | Satz zum Anlocken
     Absätze, einer je Zeile
     ? art absatz | Frage | richtige Antwort | falsch | falsch      art: 1 genau gelesen, 2 zwischen den Zeilen, 3 nachgedacht, 4 Wörter; absatz: dort steht die Antwort
     > Ereignis | Ereignis | …                                      in der richtigen Reihenfolge
   stufe: 1 bis 6 = Klasse, 7 = 7e bis 5e, 8 = 4e bis 1re, 9 = Erwachsene; mit fr davor französisch (fr3, fr5, fr7).
   bild: Tier aus tiere/, Zeichen aus symbole/symbole.js oder Emoji aus symbole/3d/.
   Neue Datei: in lesen/index.html und sw.js eintragen, dann node tools/lesen/pruefen.mjs. */
"use strict";
const GESCHICHTEN=[], GESCH={};
const ARTEN={tiere:["Tiere","paw-print","#2f7d4f"],maerchen:["Märchen und Sagen","crown-simple","#8a4a9e"],abenteuer:["Abenteuer","binoculars","#c4552d"],krimi:["Krimis zum Mitraten","magnifying-glass","#2b4a7f"],alltag:["Alltag und Freunde","chats-circle","#b8456b"],wissen:["Wissen","lightbulb","#147a86"]};
const FRAGEART={1:"Genau gelesen",2:"Zwischen den Zeilen",3:"Nachgedacht",4:"Wörter verstehen",5:"Reihenfolge"};
function LESETEXTE(roh){ let g=null; roh.split("\n").forEach(z=>{ z=z.trim(); if(!z) return; const T=z.slice(1).split("|").map(s=>s.trim());
  if(z[0]==="#"){ const [id,st,art,bild,t,u]=T, fr=/^fr/.test(st); g={id,st:+st.replace("fr",""),l:fr?"fr":"de",art,bild,t,u,x:[],f:[],r:null}; GESCHICHTEN.push(g); GESCH[id]=g; }
  else if(z[0]==="?"){ const [k,a]=T[0].split(/\s+/).map(Number); g.f.push({k,p:a-1,q:T[1],a:T[2],x:T.slice(3)}); }
  else if(z[0]===">") g.r=T;
  else g.x.push(z); }); }
const woerter=g=>g.w||(g.w=g.x.join(" ").split(/\s+/).filter(w=>/[\p{L}\d]/u.test(w)).length);
