// чтение Корана без интернета на iPhone: суры лежат в памяти приложения, аят вырезается из суры
(()=>{
 const own=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 window.SITE=new URL('./',location).href;
 if(!window.caches||!crypto.subtle||ios&&!own)return; // в Safari память отдельная: скачивать нужно уже в установленном приложении
 const C='kalyam-quran',K=s=>SITE+'q/'+String(s).padStart(3,'0')+'.bin',have=new Set();let ix=null,load=false,pct=0,err='',blob=null,bs=0,size=331e6,ready=false;
 const tell=()=>window.__aud?.(),index=async()=>ix||=await(await fetch('data/aud.json')).json();
 (async()=>{const c=await caches.open(C);for(const r of await c.keys()){const s=+r.url.slice(-7,-4);if(s)have.add(s)}ready=true;tell()})().catch(()=>{});
 async function get(){
  if(load)return;load=true;err='';pct=0;tell();let lock=null;
  try{
   try{lock=await navigator.wakeLock?.request('screen')}catch{}
   navigator.storage?.persist?.().catch(()=>{});
   const d=await index(),c=await caches.open(C),all=size=d.s.reduce((x,r)=>x+r[0],0);let sum=d.s.reduce((x,r,i)=>x+(have.has(i+1)?r[0]:0),0);
   const e=await navigator.storage?.estimate?.().catch(()=>null);if(e?.quota&&e.quota-e.usage<all-sum+2e7)throw new Error('room');
   for(let s=1;s<=d.s.length;s++){if(have.has(s))continue;const[n,h]=d.s[s-1],was=sum;
    for(let k=0;;k++)try{
     const ac=new AbortController();let t;const alive=()=>{clearTimeout(t);t=setTimeout(()=>ac.abort(),30000)};alive();
     const r=await fetch(d.u+String(s).padStart(3,'0')+'.bin',{signal:ac.signal,cache:'no-store'});if(!r.ok)throw 0;
     const b=new Uint8Array(n),rd=r.body.getReader();let at=0;
     for(;;){const{done,value}=await rd.read();if(done)break;alive();if(at+value.length>n)throw 0;b.set(value,at);at+=value.length;sum+=value.length;const p=Math.min(100,sum/all*100|0);if(p!==pct){pct=p;tell()}}
     clearTimeout(t);if(at!==n)throw 0;
     const x=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(v=>v.toString(16).padStart(2,'0')).join('');if(x!==h)throw 0; // повреждённую суру не сохраняем
     try{await c.put(K(s),new Response(b,{headers:{'Content-Type':'application/octet-stream'}}))}catch{throw new Error('room')}
     have.add(s);break
    }catch(e){sum=was;if(e?.message==='room'||k>2)throw e;await new Promise(r=>setTimeout(r,1500<<k))}}
  }catch(e){err=e?.message==='room'?'room':'net'}
  try{lock?.release()}catch{}load=false;tell()}
 // iPhone не везде понимает такой звук, поэтому расшифровываем сами: играет одинаково на любой версии
 const native=!ios&&!!new Audio().canPlayType('audio/ogg; codecs=opus');let dec=null;
 async function wav(b){dec||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='opus.js';s.onload=ok;s.onerror=()=>{dec=null;no()};document.head.append(s)}).then(()=>window['ogg-opus-decoder']);
  const D=new(await dec).OggOpusDecoder({sampleRate:24000});await D.ready;const r=await D.decodeFile(b);D.free();const f=r.channelData[0],n=r.samplesDecoded;if(!n)throw 0;
  const o=new DataView(new ArrayBuffer(44+n*2)),t=(p,s)=>[...s].forEach((x,i)=>o.setUint8(p+i,x.charCodeAt(0)));t(0,'RIFF');o.setUint32(4,36+n*2,true);t(8,'WAVEfmt ');o.setUint32(16,16,true);o.setUint16(20,1,true);o.setUint16(22,1,true);o.setUint32(24,r.sampleRate,true);o.setUint32(28,r.sampleRate*2,true);o.setUint16(32,2,true);o.setUint16(34,16,true);t(36,'data');o.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)o.setInt16(44+i*2,Math.max(-1,Math.min(1,f[i]))*32767,true);return new Blob([o.buffer],{type:'audio/wav'})}
 window.Reader={
  audState:()=>JSON.stringify({have:have.size,load,pct,err,size,net:ready}),audHas:s=>have.has(s),audLoad:()=>{get()},
  async src(s,o,n){if(bs!==s){const r=await(await caches.open(C)).match(K(s));if(!r){have.delete(s);return''}blob=await r.blob();bs=s}
   const b=await blob.slice(o,o+n).arrayBuffer();if(b.byteLength!==n)return'';return URL.createObjectURL(native?new Blob([b],{type:'audio/ogg'}):await wav(new Uint8Array(b)))}};
})();
