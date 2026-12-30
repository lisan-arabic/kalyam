/* Счётчик людей для разработчика. Сторонних сайтов и своего сервера нет: телефон раз в день кладёт на те же общие
   серверы MQTT, что и друзья, одну зашифрованную отметку «приложением пользуются». Прочитать её можно только
   секретным ключом разработчика, в приложении лежит лишь открытая половина.
   В отметке: случайный номер, день первого входа, дни входа за два месяца, вид телефона и версия. Имени, слов,
   сообщений и чтения Корана там нет. Отключается в настройках, отметка при этом стирается. */
window.Stat=c=>{
const KEY='kalyam-stat-1',DEV='kalyam-dev-1',TOP='kalyam1s/5f1d0c7e94b2a836',DAYS=60,EC={name:'ECDH',namedCurve:'P-256'};
const PUB={x:'2W3GI-cgpWOJeawoS8rMHD-Z05MDGxmx9u1R1xykr9Q',y:'-v7-M8wiOGUyHstKg9z_VpnW-HtkVTG3mr8w8HvDMZI'},HEX='0123456789abcdef';
const te=new TextEncoder(),td=new TextDecoder(),h=c.h;
const today=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const jwk=d=>({kty:'EC',crv:'P-256',...PUB,ext:true,...(d?{d}:{})});
const mix=async b=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new Uint8Array([...te.encode('kalyam-stat-1'),...new Uint8Array(b)])),'AES-GCM',false,['encrypt','decrypt']);
async function seal(id,o){const P=await crypto.subtle.importKey('jwk',jwk(),EC,false,[]),e=await crypto.subtle.generateKey(EC,true,['deriveBits']),r=new Uint8Array(await crypto.subtle.exportKey('raw',e.publicKey)),k=await mix(await crypto.subtle.deriveBits({name:'ECDH',public:P},e.privateKey,256)),iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(id)},k,te.encode(JSON.stringify(o))));
  const d=new Uint8Array(77+x.length);d.set(r);d.set(iv,65);d.set(x,77);return d}
async function open(priv,id,d){const P=await crypto.subtle.importKey('raw',d.slice(0,65),EC,false,[]),k=await mix(await crypto.subtle.deriveBits({name:'ECDH',public:P},priv,256));return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(65,77),additionalData:te.encode(id)},k,d.slice(77))))}

/* ---------- отметка этого телефона ---------- */
// m: {id, f первый день, d дни входа, n всего дней, o выключено, s что отправлено}
function visit(){let m=get(KEY);const t=today();if(!m||!/^[0-9a-f]{16}$/.test(m.id))m={id:[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join(''),f:t,d:[],n:0,...(m?.o?{o:1}:{})};
  if(!m.d.includes(t)){m.d=[...m.d.filter(x=>x<t&&x>t-DAYS),t];m.n++;if(t===m.f+1)m.b=1;put(KEY,m)}return m}
const note=m=>{const l=m.d.at(-1);let a='';for(let i=0;i<DAYS;i++)a+=m.d.includes(l-i)?1:0;return{v:1,f:m.f,l,d:a.replace(/0+$/,''),n:m.n,b:m.b?1:0,p:c.kind(),h:c.own()?1:0,r:c.ver()}};
let busy=false;
// кладём отметку на каждый сервер и ждём ответ: пинг после отправки возвращается, только когда сервер её принял
function ship(id,data){return new Promise(done=>{if(!c.link)return done(0);let ok=0,left=0;const L=[],end=()=>{clearTimeout(T);L.forEach(x=>x.close());done(ok)},T=setTimeout(end,20000);
  for(const u of c.hosts()){left++;let sent=0,fin=0;const x=c.link(u,null,()=>{},()=>{if(x.up&&!sent){sent=1;x.send(TOP+'/'+id[0]+'/'+id,data);x.ping()}},()=>{if(sent&&!fin){fin=1;ok++;if(!--left)end()}});L.push(x)}})}
async function tell(){if(!c.on()||busy||navigator.onLine===false||!crypto.subtle)return;busy=true;try{const m=visit();if(m.o)return;const o=note(m),s=o.l+'|'+o.r+'|'+o.h;if(m.s===s)return;if(await ship(m.id,await seal(m.id,o))){const w=get(KEY);if(w?.id===m.id&&!w.o){w.s=s;put(KEY,w)}}}catch{}finally{busy=false}}
async function toggle(){const m=visit();m.o=m.o?0:1;delete m.s;put(KEY,m);if(m.o)ship(m.id,new Uint8Array(0));else tell()}
const row=()=>c.on()?`<button class="rowbtn" data-a="sttog"><b>Помогать статистикой: ${get(KEY)?.o?'нет':'да'}</b><span>Раз в день сообщает, что приложением пользуются. Без имени и без твоих слов</span></button>`:'';

/* ---------- экран разработчика ---------- */
let D=get(DEV),live=null,saveT=0,pick=-1;
const isDev=()=>!!D?.k;
const keep=()=>{saveT||=setTimeout(()=>{saveT=0;if(D){put(DEV,D);c.paint()}},500)};
const day=v=>Number.isInteger(v)&&v>20000&&v<=today()+1;
const good=o=>o&&o.v===1&&day(o.f)&&day(o.l)&&o.f<=o.l&&typeof o.d==='string'&&/^1[01]{0,59}$/.test(o.d)&&Number.isInteger(o.n)&&o.n>0&&'aiw'.includes(o.p)&&o.p.length===1&&/^[\d.]{1,10}$/.test(o.r);
async function take(priv,id,d){if(d.length<95||d.length>900)return;let o;try{o=await open(priv,id,d)}catch{return}if(!D||!good(o))return;const w=D.u[id];if(w&&(w.l>o.l||w.l===o.l&&w.n>=o.n&&w.r===o.r&&w.h===o.h))return;if(!w&&Object.keys(D.u).length>=30000)return;D.u[id]={f:o.f,l:o.l,d:o.d,n:o.n,b:o.b?1:0,p:o.p,h:o.h?1:0,r:o.r};keep()}
async function enter(code){const k=/^kalyam-dev:([\w-]{43})$/.exec(String(code).trim())?.[1];if(!k)return false;
  const priv=await crypto.subtle.importKey('jwk',jwk(k),EC,false,['deriveBits']);if((await open(priv,'0',await seal('0',{q:7}))).q!==7)throw 0; // ключ должен подходить к открытой половине
  D={k,u:D?.u||{},t:D?.t||0};put(DEV,D);return true}
async function listen(){if(!isDev()||live||!c.link)return;live=[];try{const priv=await crypto.subtle.importKey('jwk',jwk(D.k),EC,false,['deriveBits']);if(!live)return;const T=[...HEX].map(x=>TOP+'/'+x);
  live=c.hosts().map(u=>{const x=c.link(u,T,(t,d)=>{const id=t.split('/').pop();if(/^[0-9a-f]{16}$/.test(id)&&t===TOP+'/'+id[0]+'/'+id)take(priv,id,d)},()=>{if(x?.up&&D){D.t=Date.now();keep()}});return x})}catch{live=null}}
function hush(){live?.forEach(x=>x.close());live=null}
function leave(){hush();D=null;clearTimeout(saveT);saveT=0;try{localStorage.removeItem(DEV);localStorage.removeItem('kalyam-dev-mail-1')}catch{}}
function sum(){const T=today(),U=Object.values(D.u),n=f=>U.filter(f).length,was=(x,t)=>x.d[x.l-t]==='1',d1=U.filter(x=>x.f<T),d7=U.filter(x=>x.f<=T-7);
  return{all:U.length,app:n(x=>x.h),web:n(x=>!x.h),and:n(x=>x.h&&x.p==='a'),ios:n(x=>x.h&&x.p!=='a'),now:n(x=>was(x,T)),w:n(x=>x.l>T-7),m:n(x=>x.l>T-30),n0:n(x=>x.f===T),n7:n(x=>x.f>T-7),n30:n(x=>x.f>T-30),
   d1:[d1.filter(x=>x.b).length,d1.length],d7:[d7.filter(x=>x.l>=x.f+7).length,d7.length],
   days:Array.from({length:14},(_,i)=>T-13+i).map(t=>({t,k:n(x=>was(x,t)),q:n(x=>x.f===t)})),ver:Object.entries(U.reduce((o,x)=>(o[x.r]=(o[x.r]||0)+1,o),{})).sort((a,b)=>b[0].localeCompare(a[0],0,{numeric:true}))}}
const date=t=>new Date(t*864e5).toLocaleDateString('ru',{day:'numeric',month:'long',timeZone:'UTC'}),pc=([a,b])=>b?`${Math.round(a/b*100)}%`:'пока нет';
const devRow=()=>isDev()?(setTimeout(listen),0)||`<button class="rowbtn" data-a="stgo"><b>Статистика приложения</b><span>${(s=>`Всего людей: ${s.all}. Сегодня: ${s.now}`)(sum())}</span></button>`:'';
function view(){const s=sum(),mx=Math.max(1,...s.days.map(x=>x.k)),li=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,on=live?.some?.(x=>x.up),i=pick<0?13:pick,z=s.days[i],when=D.t?new Date(D.t).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'';
  return`<section class="stt"><div class="row"><button data-a="stx">Назад</button></div><h2>Статистика</h2><p class="mut">${on?'Связь есть, цифры свежие.':when?`Нет связи. Цифры на ${when}.`:'Соединяюсь…'}</p>
  <div class="nums"><div><div class="num">${s.all}</div>всего вошли</div><div><div class="num">${s.app}</div>установили</div><div><div class="num">${s.now}</div>сегодня</div></div>
  <h3>Сколько людей заходило</h3><p class="stp" aria-live="polite"><b>${z.k}</b> ${i===13?'сегодня':h(date(z.t))}, новых: ${z.q}</p>
  <div class="stb" role="group" aria-label="Люди по дням, 14 дней">${s.days.map((x,k)=>`<button data-a="stday" data-n="${k}" aria-pressed="${k===i}" aria-label="${h(date(x.t))}: ${x.k}, новых ${x.q}"><i style="height:${x.k?Math.max(4,Math.round(x.k/mx*120)):0}px"></i></button>`).join('')}</div><div class="stx"><span>${h(date(s.days[0].t))}</span><span>сегодня</span></div>
  <table><tr><th>Пользуются</th><th>Людей</th></tr>${li('За 7 дней',s.w)}${li('За 30 дней',s.m)}</table>
  <table><tr><th>Новые</th><th>Людей</th></tr>${li('Сегодня',s.n0)}${li('За 7 дней',s.n7)}${li('За 30 дней',s.n30)}</table>
  <table><tr><th>Возвращаются</th><th>Доля</th></tr>${li('На следующий день',pc(s.d1))}${li('Через неделю и позже',pc(s.d7))}</table>
  <table><tr><th>Где</th><th>Людей</th></tr>${li('Android, приложение',s.and)}${li('Айфон и другие, значок на экране',s.ios)}${li('Только открыли в браузере',s.web)}</table>
  ${s.ver.length?`<table><tr><th>Версия</th><th>Людей</th></tr>${s.ver.map(([a,b])=>li(h(a),b)).join('')}</table>`:''}
  <p class="mut">Счёт идёт с версии 1.20. Кто скачал, но не открыл или был без интернета, сюда не попадает. Кто открыл и в браузере, и со значка, считается дважды.</p><div class="row"><button class="quiet" data-a="stoff">Убрать статистику с этого телефона</button></div></section>`}
const act={sttog:()=>{toggle();c.render()},stgo:()=>{pick=-1;c.show(true);listen()},stx:()=>{hush();c.show(false)},stday:d=>{pick=+d.n;c.paint()},stoff:()=>{leave();c.show(false)}};
return{tell,row,devRow,view,act,enter,isDev,hush,listen,box:{seal,open,today,priv:()=>crypto.subtle.importKey('jwk',jwk(D.k),EC,false,['deriveBits'])},T:{seal,open,visit,note,today,TOP,sum,get D(){return D}}}};
