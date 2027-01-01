/* Lern-Zoo: Verbindung mit Home Assistant (freiwillig).
   So funktioniert sie:
   - Anmelden wie in der Home-Assistant-App: Adresse eintippen, auf der Seite von Home Assistant anmelden, fertig (OAuth, client_id = Adresse dieser App).
     Die App speichert nur den Erneuerungsschlüssel (ST.settings.haAuth), nie das Passwort.
   - Danach läuft alles über die WebSocket-Schnittstelle. Sie braucht keinen CORS-Eintrag und keinen Neustart in Home Assistant.
   - Ältere Einrichtungen mit Zugriffstoken (haToken) und Webhook (haUrl) laufen unverändert weiter.
   Nur die Stimme über Home Assistant (Familien-Extra) holt Tondateien per REST und braucht dafür weiter den CORS-Eintrag. */
const HA_FEHLER={
  netz:"Home Assistant antwortet nicht. Stimmt die Adresse, und ist Home Assistant gerade an und von außen erreichbar?",
  auth:"Die Anmeldung gilt nicht mehr. Bitte neu anmelden.",
  fehlt:"Das gibt es in Home Assistant noch nicht.",
  recht:"Dieser Benutzer darf das nicht."
};
function haFehler(code,text){ const e=new Error(text||HA_FEHLER[code]||"Home Assistant meldet einen Fehler."); e.code=code; return e; }
function haBasis(){ return (ST.settings.haBase||"").trim().replace(/\/+$/,"").replace(/\/api$/,""); }
function haApiOk(){ const s=ST.settings; return !!(haBasis() && (s.haAuth||(s.haToken||"").trim())); }

/* ---- Adresse prüfen ---- */
function haAdresse(text){ let t=String(text||"").trim(); if(!t) throw haFehler("adr","Bitte trage zuerst die Adresse ein."); if(!/^https?:\/\//i.test(t)) t=(/\.local|^\d+\.\d+|^localhost|:\d+/.test(t)?"http://":"https://")+t;
  let u; try{ u=new URL(t); }catch(e){ throw haFehler("adr","Das sieht nicht wie eine Adresse aus. Sie beginnt mit https://"); }
  if(u.protocol==="http:"&&location.protocol==="https:") throw haFehler("http","Diese Adresse gilt nur in eurem WLAN und beginnt mit http. Aus Sicherheitsgründen lassen Browser das hier nicht zu. Nimm die Adresse von außen, sie beginnt mit https. Wo sie steht, liest du unter „Wo finde ich die Adresse?“.");
  return u.origin; }
/* Eine offene Tür genügt als Beweis: Home Assistant begrüßt jede WebSocket-Verbindung mit auth_required */
function haPing(base){ return new Promise((ok,no)=>{ let w; const t=setTimeout(()=>{ try{ w.close(); }catch(e){} no(haFehler("netz")); },9000); try{ w=new WebSocket(base.replace(/^http/,"ws")+"/api/websocket"); }catch(e){ clearTimeout(t); return no(haFehler("netz")); }
  w.onmessage=m=>{ clearTimeout(t); let j={}; try{ j=JSON.parse(m.data); }catch(e){} w.close(); j.ha_version?ok(j.ha_version):no(haFehler("netz","Unter dieser Adresse antwortet etwas anderes als Home Assistant.")); }; w.onerror=()=>{ clearTimeout(t); no(haFehler("netz")); }; }); }

/* ---- Anmelden ---- */
const HA_LOGIN="lz_ha_login";
function haClientId(){ return location.origin+location.pathname; }
async function haAnmelden(text){ const base=haAdresse(text); await haPing(base); const state=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,"0")).join("");
  localStorage.setItem(HA_LOGIN,JSON.stringify({state,base,t:Date.now()})); location.href=base+"/auth/authorize?"+new URLSearchParams({response_type:"code",client_id:haClientId(),redirect_uri:haClientId(),state}); }
function haTokenPost(base,felder){ return fetch(base+"/auth/token",{method:"POST",body:new URLSearchParams(felder)}).then(async r=>{ if(r.status>=400&&r.status<500) throw haFehler("auth"); if(!r.ok) throw haFehler("netz"); return r.json(); },()=>{ throw haFehler("netz"); }); }
/* Rückkehr von der Anmeldeseite: nur annehmen, wenn wir die Anmeldung selbst begonnen haben */
async function haRueckkehr(){ const q=new URLSearchParams(location.search), code=q.get("code"), state=q.get("state"); if(!state) return false; let L=null; try{ L=JSON.parse(localStorage.getItem(HA_LOGIN)); }catch(e){} if(!L) return false;
  localStorage.removeItem(HA_LOGIN); try{ history.replaceState(null,"",location.pathname); }catch(e){} if(L.state!==state||Date.now()-L.t>1800000){ toast("Die Anmeldung hat zu lange gedauert. Bitte noch einmal versuchen.",4000); return false; }
  PARENT_OK=true; ELP="ha"; if(!code){ renderParents(); showScreen("parents"); toast("Die Anmeldung wurde abgebrochen."); return true; }
  try{ const j=await haTokenPost(L.base,{grant_type:"authorization_code",code,client_id:haClientId()}); if(extrasOn()) ST.settings.extras="an"; haWsZu(); ST.settings.haBase=L.base; ST.settings.haAuth={r:j.refresh_token,c:haClientId()}; delete ST.settings.haToken; HA_ZUG={t:j.access_token,bis:Date.now()+(j.expires_in-60)*1000}; HA_INFO=null; save(); toast("✓ Mit Home Assistant verbunden",3000); }
  catch(e){ toast("Das hat nicht geklappt: "+e.message,5000); }
  renderParents(); showScreen("parents"); return true; }
let HA_ZUG=null;   // Zugriffsschlüssel, gilt 30 Minuten, liegt nur im Arbeitsspeicher
async function haZugang(){ const s=ST.settings, A=s.haAuth; if(!A) return (s.haToken||"").trim(); if(HA_ZUG&&HA_ZUG.bis>Date.now()) return HA_ZUG.t;
  const j=await haTokenPost(haBasis(),{grant_type:"refresh_token",refresh_token:A.r,client_id:A.c}); HA_ZUG={t:j.access_token,bis:Date.now()+(j.expires_in-60)*1000}; return HA_ZUG.t; }
function haTrennen(){ const A=ST.settings.haAuth, b=haBasis(); if(A) fetch(b+"/auth/revoke",{method:"POST",body:new URLSearchParams({token:A.r})}).catch(()=>{}); haWsZu(); HA_ZUG=HA_INFO=null; ["haAuth","haToken","haBase","zuKi"].forEach(k=>delete ST.settings[k]); Object.values(ST.profiles).forEach(q=>{ delete q.haTodo; }); save(); }

/* ---- WebSocket: eine Verbindung für alles, schließt nach einer Minute Ruhe ---- */
let HA_WS=null;
function haWsZu(){ if(HA_WS){ const W=HA_WS; HA_WS=null; try{ W.ws&&W.ws.close(); }catch(e){} } }
function haWs(){ if(HA_WS) return HA_WS.da; const W=HA_WS={n:0,offen:new Map()}; const ende=e=>{ if(HA_WS===W) HA_WS=null; clearTimeout(W.ruhe); W.offen.forEach(o=>{ clearTimeout(o.t); o.no(e); }); W.offen.clear(); try{ W.ws&&W.ws.close(); }catch(x){} };
  W.da=haZugang().then(tok=>new Promise((ok,no)=>{ const ws=W.ws=new WebSocket(haBasis().replace(/^http/,"ws")+"/api/websocket"), t=setTimeout(()=>{ const e=haFehler("netz"); no(e); ende(e); },10000);
    ws.onmessage=m=>{ const j=JSON.parse(m.data); if(j.type==="auth_required") return ws.send(JSON.stringify({type:"auth",access_token:tok}));
      if(j.type==="auth_ok"){ clearTimeout(t); return ok(W); } if(j.type==="auth_invalid"){ clearTimeout(t); HA_ZUG=null; const e=haFehler("auth"); no(e); return ende(e); }
      const o=W.offen.get(j.id); if(!o) return; if(j.type==="event"){ if(o.ereignis){ clearTimeout(o.t); W.offen.delete(j.id); o.ok(j.event); } return; } if(j.type!=="result") return;
      if(j.success){ if(o.ereignis) return; clearTimeout(o.t); W.offen.delete(j.id); o.ok(j.result); } else { clearTimeout(o.t); W.offen.delete(j.id); const c=j.error&&j.error.code; o.no(haFehler(c==="unauthorized"?"recht":c==="not_found"?"fehlt":c||"?",c==="unauthorized"||c==="not_found"?"":(j.error&&j.error.message)||"")); } };
    ws.onclose=ws.onerror=()=>{ clearTimeout(t); const e=haFehler("netz"); no(e); ende(e); }; })); W.da.catch(e=>{ if(HA_WS===W) HA_WS=null; }); return W.da; }
/* frist: so lange darf die Antwort dauern, sonst gilt die Verbindung als tot. Solange eine Anfrage mit langer Frist läuft, schließt eine kurze die gemeinsame Verbindung nicht. */
function haRuhe(W){ clearTimeout(W.ruhe); W.ruhe=setTimeout(()=>{ if(HA_WS===W&&!W.offen.size) haWsZu(); },60000); }
async function haCmd(msg,ereignis,frist){ const W=await haWs(), id=++W.n, sende=o=>W.ws.send(JSON.stringify(o)); haRuhe(W);
  const r=await new Promise((ok,no)=>{ W.offen.set(id,{ok,no,ereignis,lang:!!frist,t:setTimeout(()=>{ W.offen.delete(id); no(haFehler("netz")); if(HA_WS===W&&![...W.offen.values()].some(o=>o.lang)) haWsZu(); },frist||12000)}); sende(Object.assign({id},msg)); }); haRuhe(W);
  if(ereignis&&HA_WS===W) sende({id:++W.n,type:"unsubscribe_events",subscription:id}); return r; }
/* Zustände einzelner Einträge: {entity_id: Zustand oder null} */
async function haZustand(ids){ const e=await haCmd({type:"subscribe_entities",entity_ids:ids},true), a=(e&&e.a)||{}; return Object.fromEntries(ids.map(i=>[i,a[i]?a[i].s:null])); }
function haDienst(domain,service,data,antwort,frist){ return haCmd(Object.assign({type:"call_service",domain,service,service_data:data||{}},antwort?{return_response:true}:{}),false,frist).then(r=>r&&r.response); }
/* REST nur noch für die Stimme (Familien-Extra) */
async function haApi(path,method,body){ const tok=await haZugang(); return fetch(haBasis()+"/api/"+path,{method:method||"GET",headers:{"Authorization":"Bearer "+tok,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined}).then(async r=>{ if(!r.ok) throw new Error(r.status===401?HA_FEHLER.auth:"Fehler "+r.status); return r.json(); }); }

/* ---- Sterne ---- */
function haSlug(n){ return String(n||"").toLowerCase().replace(/ß/g,"ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""); }
async function haStars(P){ ensureRewards(P); if(!haApiOk()||!P.haName) return null; const a="counter.sterne_"+P.haName, b="counter.lern_zoo_tausch_"+P.haName, z=await haZustand([a,b]); if(z[a]==null||z[b]==null) throw haFehler("fehlt","Die Zähler für "+(P.name||"dieses Kind")+" fehlen in Home Assistant.");
  return {stars:haNum({state:z[a]}),swapped:haNum({state:z[b]})}; }
/* Tauschen: mit dem eigenen Skript, wenn es eines gibt, sonst direkt mit den beiden Zählern */
async function haTauschen(P,n){ const sk="script.lernspiel_sterne_tauschen", z=await haZustand([sk]); if(z[sk]!=null) return haDienst("script","lernspiel_sterne_tauschen",{person:P.haName,anzahl:n});
  const i=await haStars(P), k=Math.min(n,i.stars); if(k<1) return; const a="counter.sterne_"+P.haName, b="counter.lern_zoo_tausch_"+P.haName; await haDienst("counter","set_value",{entity_id:a,value:i.stars-k});
  try{ await haDienst("counter","set_value",{entity_id:b,value:i.swapped+k}); }catch(e){ await haDienst("counter","set_value",{entity_id:a,value:i.stars}).catch(()=>{}); throw e; } }
function haStarCard(P,scr){ if(!haApiOk()||!P.haName) return; const c=el("div","card"); c.innerHTML=`<h2>⭐ Sterne von zu Hause</h2><p>Fürs Helfen bekommst du zu Hause Sterne. Ein Stern ist hier <b>${STAR_COINS} 🪙</b> wert.</p>`; const st=el("p","","Ich schaue nach …"), row=el("div","zwei"); c.append(st,row); scr.appendChild(c);
  const swap=async n=>{ row.querySelectorAll("button").forEach(b=>b.disabled=true); st.textContent="Ich tausche …"; try{ await haTauschen(P,n); haLast=0; await haCollectAll(true); if(c.isConnected) show(); }catch(e){ st.textContent="Das hat nicht geklappt. "+e.message; } };
  const show=async()=>{ try{ const i=await haStars(P); if(haCredit(P,i)>0){ haLast=0; return haCollectAll(true); } st.innerHTML=i.stars?`Du hast <b>${mz(i.stars,"Stern","Sterne")} ⭐</b>.`:"Gerade hast du keine Sterne. Hilf zu Hause mit, dann gibt es neue! 🧹"; row.innerHTML="";
      if(i.stars>0){ const b=el("button","bigbtn green",`1 ⭐ tauschen<small>+${STAR_COINS} 🪙</small>`); b.onclick=()=>swap(1); row.appendChild(b); if(i.stars>1){ const k=Math.min(20,i.stars), b2=el("button","bigbtn",`${k===i.stars?"Alle ":""}${k} ⭐ tauschen<small>+${k*STAR_COINS} 🪙</small>`); b2.onclick=()=>swap(k); row.appendChild(b2); } } }
    catch(e){ st.textContent=e.code==="fehlt"?"Die Sterne sind noch nicht eingerichtet. Mama oder Papa können das im Elternbereich bei „Home Assistant“ machen.":"Die Sterne sind gerade nicht erreichbar. Versuch es später noch einmal."; } }; show(); }

/* ---- Melden: Münzen, Lernstand, Stern für die Tagesrunde, eingelöste Gutscheine ---- */
function sendHA(P,typ,extra){ const url=(ST.settings.haUrl||"").trim(); ensureRewards(P); if(!P.haName) return Promise.resolve(false); if(!url) return haMelden(P,typ,extra||{}).catch(()=>false);
  const L=levelOf(P), body=new URLSearchParams(Object.assign({typ,person:P.haName,name:P.name||"",muenzen:String(P.coins||0),xp:String(P.xp||0),level:String(L.lv),rang:L.name,serie:String(streakOf(P)),runden_woche:String(P.wk.rounds),abzeichen:String(Object.keys(P.badges).length),tiere:String(Object.keys(P.album||{}).length),tier:P.pet?P.pet.name:"",tier_laune:P.pet?petMood(petOf(P))[1]:"",info:haSummary(P).slice(0,250)},extra||{}));
  try{ return fetch(url,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:body.toString(),keepalive:true}).then(()=>true).catch(()=>false); }catch(e){ return Promise.resolve(false); } }
async function haMelden(P,typ,x){ if(!haApiOk()) return false; const p=P.haName, m="input_number.lernspiel_munzen_"+p, i="input_text.lernspiel_info_"+p, s="counter.sterne_"+p, z=await haZustand([m,i,s]), L=[];
  if(z[m]!=null) L.push(haDienst("input_number","set_value",{entity_id:m,value:P.coins||0})); if(z[i]!=null) L.push(haDienst("input_text","set_value",{entity_id:i,value:haSummary(P).slice(0,250)}));
  if(x.stern==="1"&&z[s]!=null) L.push(haDienst("counter","increment",{entity_id:s})); if(typ==="belohnung"&&ST.settings.haNotify) L.push(haNachricht(`${P.name||"Dein Kind"} löst einen Gutschein ein: ${x.belohnung}`)); await Promise.all(L); return L.length>0; }
function haNachricht(text){ const [d,s]=String(ST.settings.haNotify).split("."); return haDienst(d,s,{title:"Lern-Zoo",message:text}); }

/* ---- To-do-Listen: offene Einträge werden zu Aufgaben im Lern-Zoo ---- */
const HA_TODO_DEF="todo.aufgaben_{person}";
function haTodoEntity(P){ if(P.haList!=null) return P.haList; const v=ST.settings.haTodo, n=(v==null?HA_TODO_DEF:String(v)).trim(); return /\{person\}/.test(n)&&!P.haName?"":n.replace("{person}",P.haName||""); }
function haTodoOn(P){ return haApiOk() && !!(P&&haTodoEntity(P)); }
async function haTodoSync(P){ if(!haTodoOn(P)) return 0; const ent=haTodoEntity(P), z=await haZustand([ent]); if(z[ent]==null){ if(P.haTodo){ delete P.haTodo; save(); return -1; } return 0; }   // Liste gibt es nicht (mehr): Aufgaben aus dem Spiel
  const r=await haDienst("todo","get_items",{entity_id:ent},true), raw=((r&&r[ent])||{}).items||[];
  const before=JSON.stringify(P.haTodo&&P.haTodo.items); P.haTodo={d:todayStr(),items:raw.slice(0,10).map(x=>({n:String(x.summary||"").trim().slice(0,40),uid:x.uid||x.summary,done:x.status==="completed"})).filter(x=>x.n)};
  let n=0; const C=choreDay(P); P.haDone=P.haDone||{}; P.haTodo.items.forEach(x=>{ if(x.done){ if(!P.haDone[x.uid]){ P.haDone[x.uid]=1; choreOk(P,x.n,null,true); n++; } else if(C.s[x.n]!==2) C.s[x.n]=2; } else { delete P.haDone[x.uid]; if(C.s[x.n]===2) delete C.s[x.n]; } });
  save(); return n||(before!==JSON.stringify(P.haTodo.items)?-1:0); }
function haTodoDone(P,name){ if(!haTodoOn(P)||!P.haTodo) return; const it=P.haTodo.items.find(x=>x.n===name); if(!it||it.done) return; it.done=true; P.haDone=P.haDone||{}; P.haDone[it.uid]=1; haDienst("todo","update_item",{entity_id:haTodoEntity(P),item:it.uid,status:"completed"}).catch(()=>{}); }

/* ---- Was es in Home Assistant gibt (für die Einrichtungsseite) ---- */
let HA_INFO=null;
async function haInfo(){ const [u,st,sv]=await Promise.all([haCmd({type:"auth/current_user"}),haCmd({type:"get_states"}),haCmd({type:"get_services"})]); const nm=x=>(x.attributes&&x.attributes.friendly_name)||x.entity_id;
  return HA_INFO={wer:u.name,admin:u.is_admin,da:new Set(st.map(x=>x.entity_id)),ki:st.filter(x=>x.entity_id.startsWith("ai_task.")).map(x=>[x.entity_id,nm(x)]).sort((a,b)=>a[1].localeCompare(b[1])),listen:st.filter(x=>x.entity_id.startsWith("todo.")).map(x=>[x.entity_id,nm(x)]).sort((a,b)=>a[1].localeCompare(b[1])),handys:Object.keys(sv.notify||{}).filter(k=>k.startsWith("mobile_app_")).map(k=>["notify."+k,k.slice(11).replace(/_/g," ")])}; }
/* Diese vier Helfer gehören zu einem Kind. [Art, Name, Kennung, wofür] */
function haHelfer(P){ const n=P.haName, N=(haSlug(P.name)===n?P.name:n)||n; return [["counter","Sterne "+N,"counter.sterne_"+n,"Zähler","Sterne fürs Helfen"],["counter","Lern-Zoo Tausch "+N,"counter.lern_zoo_tausch_"+n,"Zähler","schon getauschte Sterne"],["input_number","Lernspiel Münzen "+N,"input_number.lernspiel_munzen_"+n,"Nummer","Münzen im Lern-Zoo"],["input_text","Lernspiel Info "+N,"input_text.lernspiel_info_"+n,"Text","Level und Lernstand"]]; }
async function haAnlegen(P){ for(const [art,name,id] of haHelfer(P)){ if(HA_INFO.da.has(id)) continue; const o={type:art+"/create",name}; if(art==="counter") Object.assign(o,{initial:0,step:1,minimum:0,restore:true,icon:/^Sterne/.test(name)?"mdi:star":"mdi:swap-horizontal"}); if(art==="input_number") Object.assign(o,{min:0,max:1000000,step:1,mode:"box",icon:"mdi:hand-coin"}); if(art==="input_text") Object.assign(o,{min:0,max:255,icon:"mdi:paw"}); await haCmd(o); } await haInfo(); }

/* ---- Einrichtungsseite im Elternbereich ---- */
function haSeite(scr){ const s=ST.settings, ok=haApiOk();
  if(!ok) scr.appendChild(el("div","card",`<p><b>Habt ihr kein Home Assistant? Dann braucht ihr diese Seite nicht.</b> Der Lern-Zoo kann ohne alles, was hier steht.</p><p>Mit Home Assistant, der Steuerzentrale für ein vernetztes Zuhause, geht zusätzlich:</p><ul class="hzl"><li><span>⭐</span><p><b>Sterne fürs Helfen</b><br>Ihr vergebt zu Hause Sterne, euer Kind tauscht sie hier in Münzen.</p></li><li><span>✅</span><p><b>Aufgaben aus eurer To-do-Liste</b><br>Sie stehen beim Kind unter „Zu Hause helfen“.</p></li><li><span>📲</span><p><b>Nachricht aufs Handy</b><br>Wenn euer Kind einen Gutschein einlöst.</p></li></ul>`));
  if(ok) haVerbunden(scr); else haVerbinden(scr); scr.appendChild(haProfis()); }
function haVerbinden(scr){ const s=ST.settings, c=el("div","card"); c.innerHTML=`<h2>Verbinden in zwei Schritten</h2><p class="schritt"><i>1</i><b>Adresse von eurem Home Assistant</b></p>`; const a=el("input","txtin"); a.type="url"; a.inputMode="url"; a.autocapitalize="off"; a.spellcheck=false; a.placeholder="https://…"; a.setAttribute("aria-label","Adresse von Home Assistant"); a.value=s.haBase||""; c.appendChild(a);
  c.appendChild(akk("Wo finde ich die Adresse?",`<p>Ihr braucht die Adresse, mit der Home Assistant <b>auch unterwegs</b> erreichbar ist. Sie beginnt mit <b>https</b>.</p><ul><li><b>Mit dem Abo von Nabu Casa:</b> In Home Assistant auf Einstellungen, dann „Home Assistant Link“ (hieß früher Home Assistant Cloud). Dort „Fernzugriff“ einschalten und den Link kopieren. Er endet auf <code>ui.nabu.casa</code>.</li><li><b>Mit eigener Adresse:</b> Nehmt die, die ihr auch in der Home-Assistant-App für unterwegs eingetragen habt.</li></ul><p>Eine Adresse wie <code>http://homeassistant.local:8123</code> geht nicht. Sie ist nicht verschlüsselt, und Browser sperren das.</p>`,"ha-adr"));
  c.appendChild(el("p","schritt","<i>2</i><b>Anmelden</b>")); c.appendChild(el("p","","Es öffnet sich die Seite von eurem Home Assistant. Sie weist darauf hin, dass der Lern-Zoo Zugriff bekommt, das ist richtig so. Meldet euch an wie immer, danach geht es hier von allein weiter. Euer Passwort sieht der Lern-Zoo nicht.")); const m=el("p","meldung",""); m.setAttribute("role","status"); const b=el("button","bigbtn green","🔑 Bei Home Assistant anmelden");
  b.onclick=async()=>{ b.disabled=true; m.className="meldung"; m.textContent="Ich prüfe die Adresse …"; try{ s.haBase=a.value.trim(); save(); await haAnmelden(a.value); }catch(e){ m.className="meldung fehler"; m.textContent=e.message; b.disabled=false; } }; c.append(b,m);
  c.appendChild(akk("Welchen Benutzer soll ich nehmen?","<p>Zum Einrichten am besten den eigenen, denn nur ein Administrator darf neue Zähler anlegen. Der Lern-Zoo kann das dann für euch erledigen.</p><p>Wer es ganz sicher haben möchte, legt danach in Home Assistant einen Benutzer „Lern-Zoo“ ohne Administrator-Rechte an, trennt hier die Verbindung und meldet sich mit ihm neu an. Alles läuft damit weiter.</p>","ha-user")); scr.appendChild(c); }
function haVerbunden(scr){ const s=ST.settings, kopf=el("div","card"), st=el("p","meldung","Ich schaue in Home Assistant nach …"); st.setAttribute("role","status"); kopf.append(el("h2","","✓ Verbunden"),st); scr.appendChild(kopf); const leer=el("div",""); scr.appendChild(leer);
  const zeig=()=>{ const I=HA_INFO; st.className="meldung gut"; st.innerHTML=`Angemeldet als <b>${esc(I.wer||"Benutzer")}</b>${I.admin?" (Administrator)":""} auf ${esc(haBasis().replace(/^https?:\/\//,"").replace(/^[a-z0-9]{12,}(\.ui\.nabu\.casa)$/i,"…$1"))}`; leer.innerHTML="";
    Object.values(ST.profiles).forEach(q=>leer.appendChild(haKind(ensureRewards(q),I,()=>zeig())));
    const n=el("div","card","<h2>📲 Nachricht bei Gutscheinen</h2>"); if(s.haUrl) n.appendChild(el("p","","Die Nachrichten kommen über euren Webhook.")); else if(I.handys.length){ const r=el("div","setrow","<span>An dieses Handy</span>"), x=el("select","txtin"); x.setAttribute("aria-label","Handy für Nachrichten"); x.innerHTML=`<option value="">keine Nachricht</option>`+I.handys.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join(""); x.value=s.haNotify||""; const p=el("button","softbtn","Probe senden"); p.style.display=s.haNotify?"":"none"; x.onchange=()=>{ s.haNotify=x.value; save(); p.style.display=x.value?"":"none"; }; p.onclick=()=>haNachricht("Die Nachrichten vom Lern-Zoo kommen an. 🎉").then(()=>toast("Gesendet. Schau auf das Handy."),e=>toast(e.message,4000)); r.appendChild(x); n.append(r,p); } else n.appendChild(el("p","","Sobald die Home-Assistant-App auf einem Handy angemeldet ist, könnt ihr es hier auswählen.")); leer.appendChild(n); const ki=zuKiKarte(I); if(ki) leer.appendChild(ki);
    leer.appendChild(akk("So vergebt ihr Sterne",`<p>Der Zähler „Sterne“ ist ein ganz normaler Zähler in Home Assistant. Legt ihn auf euer Dashboard, dann genügt ein Tipp auf Plus. Für die erste Tagesrunde am Tag gibt der Lern-Zoo von selbst einen Stern.</p><p>Wer die Karte fertig haben möchte: Dashboard bearbeiten, Karte hinzufügen, „Manuell“, dies einfügen:</p>${Object.values(ST.profiles).filter(q=>q.haName).map(q=>`<pre>type: tile\nentity: counter.sterne_${esc(q.haName)}\nfeatures:\n  - type: counter-actions\n    actions:\n      - increment\n      - decrement</pre>`).join("")}`,"ha-stern")); };
  const lad=()=>haInfo().then(()=>{ if(kopf.isConnected) zeig(); },e=>{ st.className="meldung fehler"; st.textContent=e.message; if(e.code==="auth"){ leer.innerHTML=""; haVerbinden(leer); } }); if(HA_INFO) zeig(); lad();
  const r=el("div","zwei"), t=el("button","bigbtn","🔎 Alles testen"), x=el("button","bigbtn","Verbindung trennen"); t.onclick=()=>haTest(kopf,t); x.onclick=()=>{ if(confirm("Verbindung zu Home Assistant trennen? Münzen und Lernstand bleiben erhalten.")){ haTrennen(); renderParents(); } }; r.append(t,x); kopf.appendChild(r); }
function haKind(P,I,neu){ const c=el("div","card"), nm=esc(P.name||"Lern-Held"), auf=()=>{ save(); haLast=0; haCollectAll(true); neu(); }; c.innerHTML=`<h2>${P.avatar||""} ${nm}</h2>`;
  if(!P.haName){ const g=haSlug(P.name); c.appendChild(el("p","","Noch nicht verbunden.")); if(!g){ c.appendChild(el("p","meldung fehler","Gebt dem Kind zuerst unter „Personen und Aussehen“ einen Namen.")); return c; } const b=el("button","bigbtn green",`${nm} verbinden`); b.onclick=()=>{ P.haName=g; auf(); }; c.appendChild(b); return c; }
  const H=haHelfer(P), fehlt=H.filter(h=>!I.da.has(h[2])), wichtig=fehlt.some(h=>h[0]==="counter");
  if(!wichtig) c.appendChild(el("p","meldung gut",fehlt.length?"⭐ Sterne sind bereit.":"⭐ Sterne und Lernstand sind bereit."));
  if(fehlt.length){ if(I.admin){ if(wichtig) c.appendChild(el("p","",`Für die Sterne braucht Home Assistant ${mz(fehlt.length,"Helfer","Helfer")}. Der Lern-Zoo legt ${fehlt.length===1?"ihn":"sie"} für euch an: ${fehlt.map(h=>"„"+esc(h[1])+"“").join(", ")}.`)); const b=el("button",wichtig?"bigbtn green":"softbtn",wichtig?"⭐ Sterne einrichten":"Lernstand auch in Home Assistant zeigen"); b.onclick=async()=>{ b.disabled=true; b.textContent="Ich lege sie an …"; try{ await haAnlegen(P); toast("✓ Fertig eingerichtet"); auf(); }catch(e){ toast(e.message,5000); neu(); } }; c.appendChild(b); }
    else c.appendChild(akk(wichtig?"⭐ Sterne einrichten":"Lernstand in Home Assistant zeigen",`<p>Euer Benutzer ist kein Administrator, darum müsst ihr das selbst anlegen: In Home Assistant auf Einstellungen, Geräte &amp; Dienste, Helfer, „Helfer erstellen“. Bitte genau diese Namen nehmen:</p><ul>${fehlt.map(h=>`<li><b>${esc(h[1])}</b> (Art: ${h[3]}${h[0]==="input_number"?", Höchstwert 1000000":h[0]==="input_text"?", höchstens 255 Zeichen":""})</li>`).join("")}</ul>`,"ha-h"+P.id,wichtig)); }
  const r=el("div","setrow","<span>✅ Aufgaben aus der Liste</span>"), x=el("select","txtin"); x.setAttribute("aria-label","To-do-Liste für "+(P.name||"das Kind")); const jetzt=haTodoEntity(P); x.innerHTML=`<option value="">keine, Aufgaben aus dem Lern-Zoo</option>`+I.listen.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join(""); x.value=I.listen.some(l=>l[0]===jetzt)?jetzt:""; x.onchange=()=>{ P.haList=x.value; if(!x.value) delete P.haTodo; auf(); }; r.appendChild(x); c.appendChild(r);
  const w=el("button","softbtn","Nicht mehr verbinden"); w.onclick=()=>{ P.haName=""; delete P.haTodo; auf(); }; const kenn=el("input","txtin"); kenn.value=P.haName; kenn.setAttribute("aria-label","Kennung in Home Assistant"); kenn.onchange=()=>{ P.haName=haSlug(kenn.value); auf(); }; const t=el("p","","Kennung in Home Assistant. Ändert sie nur, wenn eure Zähler schon anders heißen, zum Beispiel <code>counter.sterne_"+esc(P.haName)+"</code>."); c.appendChild(akk("Mehr",[t,kenn,w],"ha-m"+P.id)); return c; }
/* Prüft jeden Baustein einzeln und sagt, was zu tun ist */
async function haTest(host,btn){ btn.disabled=true; host.querySelectorAll(".htest").forEach(x=>x.remove()); const L=el("ul","htest"); host.appendChild(L); const z=(ok,t)=>L.appendChild(el("li",ok?"gut":"fehler",(ok?"✓ ":"✗ ")+t));
  try{ const v=await haPing(haBasis()); z(true,"Home Assistant "+esc(v)+" antwortet."); await haInfo(); z(true,"Die Anmeldung gilt.");
    for(const P of Object.values(ST.profiles)){ const n=esc(P.name||"Lern-Held"); if(!P.haName){ z(false,`${n} ist noch nicht verbunden. Tippt weiter unten auf „${n} verbinden“.`); continue; }
      try{ const i=await haStars(P); z(true,`${n}: ${mz(i.stars,"Stern","Sterne")} da, ${i.swapped} schon getauscht.`); }catch(e){ z(false,e.code==="fehlt"?`${n}: Die Zähler fehlen. Tippt weiter unten auf „Sterne einrichten“.`:`${n}: ${esc(e.message)}`); }
      const t=haTodoEntity(P); if(t&&HA_INFO.da.has(t)){ try{ await haTodoSync(P); z(true,`${n}: ${mz(((P.haTodo||{}).items||[]).filter(x=>!x.done).length,"offene Aufgabe","offene Aufgaben")} in der Liste.`); }catch(e){ z(false,`${n}: Die Liste lässt sich nicht lesen. ${esc(e.message)}`); } }
      if(await sendHA(P,"sync")) z(true,`${n}: Münzen und Lernstand gemeldet.`); }
    haLast=0; haCollectAll(true); }
  catch(e){ z(false,esc(e.message)); } btn.disabled=false; }
/* Für alte Einrichtungen und Sonderfälle */
function haProfis(){ const s=ST.settings, w=el("div",""), feld=(t,k,ph,geheim)=>{ const l=el("label","feld",`<span>${t}</span>`), i=el("input","txtin"); i.placeholder=ph; if(geheim) i.type="password"; i.autocomplete="off"; i.value=s[k]||""; i.onchange=()=>{ s[k]=i.value.trim(); if(k==="haBase"||k==="haToken"){ haWsZu(); HA_INFO=null; if(k==="haToken"&&s.haToken) delete s.haAuth; } save(); renderParents(); }; l.appendChild(i); return l; };
  w.appendChild(el("p","","<b>Anmelden mit Zugriffstoken.</b> Falls die normale Anmeldung auf einem Gerät nicht klappt: In Home Assistant auf euer Profil, „Sicherheit“, „Langlebige Zugriffstoken“, einen Token erstellen und mit der Adresse hier eintragen.")); w.append(feld("Adresse","haBase","https://…"),feld("Zugriffstoken","haToken","Token",true));
  w.appendChild(el("p","","<b>Eigene Automation.</b> Mit einer Webhook-Adresse schickt der Lern-Zoo jede Meldung an eure Automation, statt die Helfer selbst zu setzen. Mitgeschickt werden typ (runde, belohnung, sync), person, muenzen, xp, level, serie, stern, belohnung und info.")); w.appendChild(feld("Webhook-Adresse","haUrl","https://…/api/webhook/…",true));
  if(s.haUrl){ const b=el("button","softbtn","📡 Jetzt melden"); b.onclick=()=>Promise.all(Object.values(ST.profiles).map(q=>sendHA(q,"sync"))).then(()=>toast("Gesendet. In Home Assistant sollten die Werte jetzt stehen.",3000)); w.appendChild(b); }
  w.appendChild(el("p","hint","Alle Zugangsdaten bleiben auf diesem Gerät. Sie stehen nicht in der Sicherungsdatei.")); return akk("🔧 Für Fortgeschrittene",w,"ha-profi"); }
