let audio:AudioContext|undefined;
export function paperSound(enabled:boolean,kind:"paper"|"tap"="paper"){
 if(!enabled||typeof window==="undefined"||!window.AudioContext)return;
 try{audio??=new AudioContext();if(audio.state==="suspended")void audio.resume().catch(()=>{});
 const duration=kind==="tap"?0.045:0.13,buffer=audio.createBuffer(1,Math.floor(audio.sampleRate*duration),audio.sampleRate);
 const a=buffer.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,2);
 const node=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
 node.buffer=buffer;filter.type="lowpass";filter.frequency.value=kind==="tap"?800:2200;gain.gain.value=kind==="tap"?.09:.065;node.connect(filter).connect(gain).connect(audio.destination);node.start();}catch{/* sound is optional */}
}
