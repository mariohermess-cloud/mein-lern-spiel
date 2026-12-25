/* Stimmhilfe: Mikrofon. Hält die letzten acht Sekunden und meldet jeden Anschlag. Der Ton verlässt das Gerät nicht und wird nicht gespeichert. */
const MIK={ an:false, sr:48000, ring:null, pos:0, pegel:0, still:.0005, anschlag:-1, hoerer:new Set(), stumm:0,
  async start(){ if(this.an) return; if(!navigator.mediaDevices||!window.AudioWorkletNode) throw Object.assign(new Error("fehlt"),{name:"NotSupportedError"});
    /* Der Tonkanal muss direkt beim Antippen entstehen, sonst bleibt er auf iPhone und iPad stumm */
    const AC=window.AudioContext||window.webkitAudioContext; if(!this.ctx||this.ctx.state==="closed"){ this.ctx=new AC(); this.modul=this.ctx.audioWorklet.addModule("mikro-takt.js"); } const c=this.ctx; c.resume();
    /* Alle Sprachfilter aus: Echo- und Rauschunterdrückung verbiegen Klaviertöne */
    this.strom=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1}});
    await this.modul; if(c.state!=="running") await c.resume(); this.sr=c.sampleRate; this.ring=new Float32Array(Math.ceil(this.sr*8)); this.pos=0; this.alt=[]; this.anschlag=-1; this.still=.0005;
    this.quelle=c.createMediaStreamSource(this.strom); this.knoten=new AudioWorkletNode(c,"takt",{numberOfInputs:1,numberOfOutputs:1}); this.knoten.port.onmessage=e=>this.rein(e.data);
    const z=c.createGain(); z.gain.value=0; this.quelle.connect(this.knoten).connect(z).connect(c.destination); this.an=true;
    this.strom.getTracks()[0].onended=()=>{ this.stop(); this.weg&&this.weg(); }; try{ this.licht=await navigator.wakeLock.request("screen"); }catch(e){} },
  stop(){ if(!this.an) return; this.an=false; this.knoten.port.onmessage=null; this.quelle.disconnect(); this.knoten.disconnect(); this.strom.getTracks().forEach(t=>{ t.onended=null; t.stop(); }); try{ this.licht&&this.licht.release(); }catch(e){} this.licht=null; },
  rein(b){ const R=this.ring, n=R.length; let s=0; for(let i=0;i<b.length;i++){ R[(this.pos+i)%n]=b[i]; s+=b[i]*b[i]; } const von=this.pos; this.pos+=b.length; const p=this.pegel=Math.sqrt(s/b.length);
    if(this.stumm&&performance.now()<this.stumm){ this.alt=[]; return; }
    /* Grundrauschen folgt schnell nach unten und langsam nach oben */
    this.still=p<this.still?this.still*.7+p*.3:this.still*1.004; const vor=this.alt.length>3?Math.max(...this.alt.slice(-4,-1)):1; this.alt.push(p); if(this.alt.length>8) this.alt.shift();
    if(this.alt.length>4&&p>vor*1.9&&p>Math.max(.0012,this.still*3.5)&&von-this.anschlag>this.sr*.22){ this.anschlag=von; this.hoerer.forEach(f=>f(von)); } },
  /* Stück aus dem Speicher ab Abtastwert von */
  stueck(von,L){ const R=this.ring, n=R.length, x=new Float32Array(L); for(let i=0;i<L;i++) x[i]=von+i<0?0:R[(von+i)%n]; return x; },
  seit(){ return this.anschlag<0?1e9:(this.pos-this.anschlag)/this.sr; },
  /* Zielton vorspielen, solange misst die App nicht */
  spiel(f,sek=2.2){ const c=this.ctx||(this.ctx=new (window.AudioContext||window.webkitAudioContext)()); c.resume(); const g=c.createGain(), t=c.currentTime; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.3,t+.03); g.gain.exponentialRampToValueAtTime(.001,t+sek); g.connect(c.destination);
    [1,.5,.35,.2].forEach((a,i)=>{ const o=c.createOscillator(), q=c.createGain(); q.gain.value=a; o.frequency.value=f*(i+1); o.connect(q).connect(g); if(f*(i+1)<9000){ o.start(t); o.stop(t+sek); } }); this.stumm=performance.now()+sek*1000+250; this.anschlag=-1; } };
