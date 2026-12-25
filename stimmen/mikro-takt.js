/* Reicht den Mikrofonton in Paketen an die Seite weiter (AudioWorklet) */
class Takt extends AudioWorkletProcessor{ constructor(){ super(); this.b=new Float32Array(1024); this.n=0; }
  process(E){ const x=E[0]&&E[0][0]; if(x) for(let i=0;i<x.length;i++){ this.b[this.n++]=x[i]; if(this.n===1024){ this.port.postMessage(this.b); this.n=0; } } return true; } }
registerProcessor("takt",Takt);
