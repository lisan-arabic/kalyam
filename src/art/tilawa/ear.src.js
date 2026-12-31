/* Отдельный поток: звук с микрофона превращает в вероятности звуков речи. Всё считается на телефоне, звук никуда не отправляется.
   Сборка: esbuild ear.src.js --bundle --minify --loader:.wasm=binary --outfile=../../t/ear.js (пакет @litertjs/core 2.6.0, Apache-2.0). */
import {loadLiteRt,loadAndCompile,Tensor} from '@litertjs/core';import {Sluh} from './sluh.js';import core from './sluh.wasm';
const C=8560,H=8320,PAD=120;let P,M,c,buf,got,mel,nm,k,first,loud,sil,level,shape,sl,sd=0,room=[],q=Promise.resolve();
const zero=()=>shape.map(d=>new Tensor(d.t==='int32'?new Int32Array(d.n):new Float32Array(d.n),d.s));
function reset(){c?.forEach(x=>x.delete());c=zero();buf=new Float32Array(0);mel=[];nm=0;k=0;first=true;loud=0;sil=0;level=0;sl?.reset();sd=0;room=[]}
async function init(d){
  const u=URL.createObjectURL(new Blob([d.js],{type:'text/javascript'}));const v=URL.createObjectURL(new Blob([d.wasm],{type:'application/wasm'}));self.Module={locateFile:()=>v};
  console.log=console.info=console.warn=console.error=()=>{};await loadLiteRt(u+'#.js');URL.revokeObjectURL(u);URL.revokeObjectURL(v);
  if(d.sluh)sl=new Sluh(d.sluh).core(core);
  const o={accelerator:'wasm',cpuOptions:{numThreads:1}};P=await loadAndCompile(new Uint8Array(d.proc),o);M=await loadAndCompile(new Uint8Array(d.model),o);
  shape=M.getInputDetails().slice(1).map(x=>({t:x.dtype,s:[...x.shape],n:x.shape.reduce((a,b)=>a*b,1)}));reset();
  // проба на постоянном примере: сколько мс занимает кусок и верно ли считает это устройство
  const x=new Float32Array(80*57).map((_,i)=>Math.sin(i*.37)*1.5+Math.cos(i*.011));await step(x);reset();const t=performance.now(),L=await step(x),ms=performance.now()-t;reset();return{ready:ms,sig:Array.from({length:13},(_,f)=>L.subarray(f*44,f*44+44).reduce((a,b)=>a+b,0)/44)}}
async function step(m){const t=new Tensor(m,[1,80,57]),o=await M.run([t,...c]),L=new Float32Array(await o[0].data());t.delete();c.forEach(x=>x.delete());o[0].delete();o[1].delete();c=o.slice(2);return L}
async function chunk(w){ // 0,52 с звука
  const x=new Float32Array(C+PAD);x.set(w,PAD);const a=new Tensor(x,[1,C+PAD]),l=new Tensor(new Int32Array([C+PAD]),[1]),o=await P.run([a,l]),F=await o[0].data(),T=F.length/80;a.delete();l.delete();
  for(let t=first?0:2;t<54;t++){const f=new Float32Array(80);for(let i=0;i<80;i++)f[i]=F[i*T+t];mel.push(f)}o.forEach(z=>z.delete());first=false;
  const at=k?44+52*(k-1):0,pad=k?0:8,m=new Float32Array(80*57);for(let t=pad;t<57;t++){const f=mel[at+t-pad-nm];if(f)for(let i=0;i<80;i++)m[i*57+t]=f[i]}k++;
  const L=await step(m),keep=44+52*(k-1)-nm;if(keep>0){mel.splice(0,keep);nm+=keep}return L}
// ответ второго слуха на новый кусок звука: 32 числа на каждые 20 мс
function hear(x,end){if(!sl)return null;sl.push(x);const e=end?sl.M.length:sl.M.length-24;if(e-sd<8)return null;const r=sl.run(sd,e);if(!r)return null;sd+=2*r.length;const B=new Float32Array(r.length*32);r.forEach((v,i)=>B.set(v,i*32));return B}
async function pcm(w,end){
  if(w){const z=new Float32Array(buf.length+w.length);z.set(buf);z.set(w,buf.length);buf=z}
  if(end){const z=new Float32Array(buf.length+C+H);z.set(buf);buf=z}
  while(buf.length>=C){const w=buf.slice(0,C);buf=buf.slice(H);
    let g=0;for(let i=0;i<13;i++){let s=0;for(let j=0;j<640;j++)s+=w[i*640+j]**2;s=Math.sqrt(s/640);loud=Math.max(s,loud*.995);g=Math.max(g,s);// тишина считается от громкости этого голоса и шума комнаты, а не от постоянного порога: тихий голос тоже слышен
      room.push(s);if(room.length>100)room.shift();sil=s<Math.max(.0002,loud*.08,Math.min(Math.min(...room)*2,loud*.3))?sil+1:0}
    if(!end&&sil>26&&buf.length>C+H)continue; // отстали: полную тишину можно не считать
    const t0=performance.now(),last=end&&buf.length<C,up=Math.min(20,.015/Math.max(loud,.0005));if(up>1)for(let i=0;i<w.length;i++)w[i]=Math.max(-1,Math.min(1,w[i]*up)); // почти шёпот делаем громче
    const B=hear(w.subarray(0,H),last),L=await chunk(w);postMessage({L,B,n:L.length/44,sil,level:g,lag:buf.length/16000,ms:performance.now()-t0,end:last},B?[L.buffer,B.buffer]:[L.buffer])}}
self.onmessage=e=>{const d=e.data;q=q.then(async()=>{if(d.a==='init')postMessage(await init(d));else if(d.a==='reset')reset();else if(d.a==='pcm')await pcm(d.b);else if(d.a==='end')await pcm(null,true);else if(d.a==='q')postMessage({q:d.q,z:d.t===undefined?null:sl?.qal(d.t)??null})}).catch(x=>postMessage({err:String(x&&x.message||x)}))};
