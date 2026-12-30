// Группа друзей: у каждого своё состояние, остальные его видят. Общего хозяина нет.
// На телефоне связь идёт через бесплатные общие серверы MQTT, всё зашифровано кодом группы.
(()=>{
const HOSTS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const te=new TextEncoder(),td=new TextDecoder(),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]};
const pack=(type,body)=>{const l=[];let n=body.length;do{let b=n%128;n=n/128|0;l.push(n?b|128:b)}while(n);const o=new Uint8Array(1+l.length+body.length);o[0]=type;o.set(l,1);o.set(body,1+l.length);return o};

// одно соединение с одним сервером; само восстанавливается
// topic: строка, список тем или null, если только отправляем; onPong: сервер ответил, значит, всё посланное раньше принял
function link(url,topic,onMsg,onState,onPong){
  let ws,ping,wait=1000,again,dead=false,up=false,buf=new Uint8Array(0),seen=0;
  const set=v=>{if(up!==v){up=v;onState()}};
  const read=d=>{const j=new Uint8Array(buf.length+d.length);j.set(buf);j.set(d,buf.length);buf=j;
    for(;;){if(buf.length<2)return;let n=0,k=1,i=1,b;do{if(i>=buf.length)return;if(i>4)return ws.close();b=buf[i++];n+=(b&127)*k;k*=128}while(b&128);
      if(n>20000)return ws.close();if(buf.length<i+n)return;const t=buf[0],p=buf.slice(i,i+n);buf=buf.slice(i+n);
      if(t>>4===2){if(p[1])return ws.close();wait=1000;if(!topic){set(true);continue}const me=ws;[].concat(topic).forEach((t,k)=>{const go=()=>{if(me===ws&&me.readyState===1)me.send(pack(0x82,new Uint8Array([0,k+1,...str(t+'/+'),0])))};k?setTimeout(go,k*150):go()})}
      else if(t>>4===9)set(true);else if(t>>4===13)onPong?.();
      else if(t>>4===3){const l=p[0]<<8|p[1],at=2+l+((t>>1&3)?2:0);onMsg(td.decode(p.slice(2,2+l)),p.slice(at),!!(t&1))}}};
  const open=()=>{if(dead)return;buf=new Uint8Array(0);
    try{ws=new WebSocket(url,'mqtt')}catch{return retry()}
    const me=ws;ws.binaryType='arraybuffer';const late=setTimeout(()=>me.close(),12000);
    ws.onopen=()=>{seen=Date.now();me.send(pack(0x10,new Uint8Array([...str('MQTT'),4,2,0,60,...str('k'+Math.random().toString(36).slice(2,14))])))};
    ws.onmessage=e=>{if(me!==ws)return;clearTimeout(late);seen=Date.now();read(new Uint8Array(e.data))};
    ws.onclose=()=>{clearTimeout(late);if(me===ws){set(false);retry()}};
    clearInterval(ping);ping=setInterval(()=>{if(me.readyState!==1)return;if(Date.now()-seen>55000)return me.close();me.send(new Uint8Array([0xC0,0]))},20000)};
  const retry=()=>{clearInterval(ping);if(dead)return;clearTimeout(again);again=setTimeout(open,wait);wait=Math.min(wait*2,30000)};
  open();
  // телефон усыпил приложение: старое соединение могло умереть молча, проще открыть новое
  const wake=()=>{if(dead||Date.now()-seen<25000&&ws?.readyState===1)return;clearTimeout(again);clearInterval(ping);const old=ws;ws=null;try{old?.close()}catch{}wait=1000;set(false);open()};
  return{wake,ping(){if(up&&ws.readyState===1)ws.send(new Uint8Array([0xC0,0]))},get up(){return up},send(t,data,k=0x31){if(up&&ws.readyState===1)ws.send(pack(k,new Uint8Array([...str(t),...data])))},
    close(){dead=true;clearTimeout(again);clearInterval(ping);try{if(ws.readyState===1)ws.send(new Uint8Array([0xE0,0]));ws.close()}catch{}}};
}

async function mqtt(code,pid,onPeer,onState,onInk,onBox){
  const base=await crypto.subtle.importKey('raw',te.encode('kalyam:'+code),'PBKDF2',false,['deriveBits']);
  const raw=await crypto.subtle.deriveBits({name:'PBKDF2',salt:te.encode('kalyam-group-1'),iterations:120000,hash:'SHA-256'},base,512);
  const key=await crypto.subtle.importKey('raw',raw.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),topic='kalyam1/'+hex(raw.slice(32,48));
  let L=[],last=null,lastB=null;
  const got=async(t,d,old)=>{const id=t.slice(topic.length+1);const[who,ch]=id.split('.');if(!t.startsWith(topic+'/')||who===pid||!/^[a-z0-9]{6,16}(\.[im])?$/.test(id))return;
    if(!d.length)return ch||onPeer(id,null,old);if(d.length>(ch?16000:9000)||d.length<30)return;
    let o;try{o=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12),additionalData:te.encode(id)},key,d.slice(12))))}catch{return}ch==='m'?onBox(who,o):ch?old||onInk(who,o):onPeer(id,o,old)};
  const state=()=>onState(L.filter(x=>x.up).length);
  const send=(x,d)=>x.send(topic+'/'+pid,d);
  L=(window.__mqtt||HOSTS).map(u=>{let was=false;const x=link(u,topic,got,()=>{if(x&&x.up&&!was){if(last)send(x,last);if(lastB)x.send(topic+'/'+pid+'.m',lastB)}was=!!x?.up;state()});return x});
  const seal=async(id,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(id)},key,te.encode(JSON.stringify(o)))),d=new Uint8Array(12+c.length);d.set(iv);d.set(c,12);return d};
  // ink: кусочки рисунка идут отдельно и на сервере не хранятся
  // box: мои сообщения. Лежат на сервере, пока друг их не заберёт
  return{wake(){for(const x of L)x.wake()},async box(o){const d=await seal(pid+'.m',o);lastB=d;for(const x of L)x.send(topic+'/'+pid+'.m',d)},async ink(o){const d=await seal(pid+'.i',o);for(const x of L)x.send(topic+'/'+pid+'.i',d,0x30)},async put(o){const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(pid)},key,te.encode(JSON.stringify(o)))),d=new Uint8Array(12+c.length);d.set(iv);d.set(c,12);last=d;for(const x of L)send(x,d)},
    gone(){last=lastB=null;for(const x of L){send(x,new Uint8Array(0));x.send(topic+'/'+pid+'.m',new Uint8Array(0))}},close(){for(const x of L)x.close()}};
}

// чужим данным не верим: только нужные поля, нужного вида и размера
const int=(v,m)=>Math.max(0,Math.min(m,Math.floor(Number(v)||0))),txt=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').slice(0,n);
// произвольное состояние новых игр: только простые значения, ограниченной длины и вложенности
const safe=(v,n=0)=>typeof v==='number'?(isFinite(v)?v:0):typeof v==='string'?txt(v,300):typeof v==='boolean'?+v:Array.isArray(v)?n>3?[]:v.slice(0,80).map(x=>safe(x,n+1)):v&&typeof v==='object'?n>3?{}:Object.fromEntries(Object.entries(v).slice(0,30).filter(([k])=>/^[a-z0-9]{1,16}$/i.test(k)).map(([k,x])=>[k,safe(x,n+1)])):null;
const PM='kde',game=g=>g&&typeof g==='object'&&/^[a-z0-9]{8,24}$/.test(g.id)&&(['r','f','l'].includes(g.m)||PM.includes(g.m)&&g.m)&&/^[123Q]-\d{1,2}$/.test(g.u)?{id:g.id,m:g.m,u:g.u,s:int(g.s,2**31),v:int(g.v,1e6),...(PM.includes(g.m)?{o:safe(g.o)||{},...(Array.isArray(g.st)?{st:g.st.filter(x=>/^[a-z0-9]{6,16}$/.test(x)).slice(0,60)}:{})}:{})}:null;
const clean=o=>({q:int(o.q,1e15),n:txt(o.n,20).trim()||'Гость',v:int(o.v,1e6),hb:int(o.hb,120)||20,off:o.off?1:0,cr:o.cr?1:0,sn:int(o.sn,1e6),p:int(o.p,1e7),w:int(o.w,1e6),gm:int(o.gm,1e6),k:int(o.k,1e5),g:game(o.g),y:o.y&&typeof o.y==='object'&&/^[a-z0-9]{8,24}$/.test(o.y.id)?safe(o.y):null,pk:/^[\w+/=-]{80,100}$/.test(o.pk)?o.pk:'',ac:o.ac&&typeof o.ac==='object'?Object.fromEntries(Object.entries(o.ac).slice(0,40).filter(([k])=>/^[a-z0-9]{6,16}$/.test(k)).map(([k,v])=>[k,int(v,1e15)])):{},
  a:o.a&&/^[a-z0-9]{8,24}$/.test(o.a.id)?{id:o.a.id,i:int(o.a.i,99),c:int(o.a.c,99),s:int(o.a.s,1e5),m:txt(o.a.m,40).replace(/[^■□]/g,''),f:o.a.f?1:0}:null});

/** Комната: join(код, моё имя-номер, что показывать другим) → on(кто, данные, свежее ли) */
class Room{
  constructor(on,onNet,onInk,onBox){this.onBox=onBox||(()=>{});this.onInk=onInk||(()=>{});this.on=on;this.onNet=onNet;this.peers=new Map();this.net=0;this.gen=0}
  async join(code,pid,mine,via){this.close();const gen=++this.gen;this.code=code;this.pid=pid;this.mine=mine;this.peers=new Map();this.q=0;
    const peer=(id,o,old)=>{if(gen!==this.gen)return;const p=this.peers.get(id);
      if(o===null){if(p&&!old){this.peers.delete(id);this.on(id,null,true)}return}
      if(!o||typeof o!=='object')return;o=clean(o);if(p&&o.q<=p.q)return;o.ts=old||o.off?0:Date.now();this.peers.set(id,o);if(o.ts&&!p?.ts)this.put();this.on(id,o,!old)}; // новенькому сразу отвечаем, что мы здесь
    const t=await(via||mqtt)(code,pid,peer,n=>{if(gen===this.gen){this.net=n;this.onNet(n)}},(id,o)=>{if(gen===this.gen&&o&&typeof o==='object')this.onInk(id,o)},(id,o)=>{if(gen===this.gen&&o&&typeof o==='object')this.onBox(id,o)});if(gen!==this.gen)return t.close();this.t=t;this.put(true)}
  /** Мелкие изменения собираются в одну отправку. */
  put(now){if(!this.t||this.off)return;clearTimeout(this.w);const go=()=>{this.w=0;clearTimeout(this.h);const o=this.mine();this.q=Math.max(Date.now(),this.q+1);this.t?.put({...o,q:this.q});this.h=setTimeout(()=>this.put(true),(o.hb||20)*1000)};now?go():this.w=setTimeout(go,this.slow||120)}
  ink(o){this.t?.ink?.(o)}
  /** Мои сообщения целиком: сервер хранит последнюю посылку. */
  box(o){return this.t?.box?.(o)}
  online(p){return!!p&&!p.off&&p.ts>0&&Date.now()-p.ts<p.hb*2600}
  pause(){if(!this.t||this.off)return;clearTimeout(this.w);clearTimeout(this.h);this.q=Math.max(Date.now(),this.q+1);this.t.put({...this.mine(),q:this.q,off:1});this.off=1}
  resume(){if(this.off){this.off=0;this.t?.wake?.();this.put(true)}}
  leave(){this.t?.gone();const t=this.t;this.t=null;setTimeout(()=>t?.close(),1500);clearTimeout(this.w);clearTimeout(this.h);this.gen++;this.peers=new Map();this.net=0}
  close(){clearTimeout(this.w);clearTimeout(this.h);this.t?.close();this.t=null;this.gen++;this.net=0;this.off=0}
}
Room.link=link;Room.hosts=()=>window.__mqtt||HOSTS;
window.Room=Room;
})();
