/* Переписка: общий чат группы и личные сообщения.
   Своего сервера нет. Каждый телефон держит на общем сервере одну зашифрованную посылку со своими последними
   сообщениями, остальные забирают её, когда открывают приложение. Группу шифрует код группы, личное сообщение
   дополнительно закрыто ключом двоих: прочитать его может только тот, кому оно написано. */
window.Chat=(()=>{
const KEY='kalyam-chat-1',MAX=200,LEN=500,WEEK=7*864e5,BOX=14500;
const te=new TextEncoder(),td=new TextDecoder(),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),un64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
const clean=t=>String(t??'').replace(/\r/g,'').replace(/[\u0000-\u0009\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\n{3,}/g,'\n\n').trim().slice(0,LEN);
let c,st=null,priv=null,pub='',sh=new Map(),raw=new Map(),pend=new Map(),lockQ=Promise.resolve(),saveT=0;
const blank=code=>({c:code,t:{},mx:{},un:{},out:[],mu:{},ac:{},last:0,sent:0});
const flush=()=>{clearTimeout(saveT);saveT=0;if(st)try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const save=()=>{saveT||=setTimeout(flush,300)};
const th=k=>st.t[k]||=[];

/* ---------- ключи ---------- */
async function keys(mem){
  const A={name:'ECDH',namedCurve:'P-256'};
  if(!mem.kk?.d){const k=await crypto.subtle.generateKey(A,true,['deriveBits']),j=await crypto.subtle.exportKey('jwk',k.privateKey);if(!mem.kk?.d){mem.kk={d:j.d,x:j.x,y:j.y};c.save()}}
  const{d,x,y}=mem.kk,J={kty:'EC',crv:'P-256',x,y,ext:true};
  priv=await crypto.subtle.importKey('jwk',{...J,d},A,false,['deriveBits']);
  pub=b64(await crypto.subtle.exportKey('raw',await crypto.subtle.importKey('jwk',J,A,true,[])))}
// общий ключ двоих: у обоих получается один и тот же
async function pair(pk){let k=sh.get(pk);if(!k){const P=await crypto.subtle.importKey('raw',un64(pk),{name:'ECDH',namedCurve:'P-256'},false,[]),b=await crypto.subtle.deriveBits({name:'ECDH',public:P},priv,256);
  k=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new Uint8Array([...te.encode('kalyam-dm-1'),...new Uint8Array(b)])),'AES-GCM',false,['encrypt','decrypt']);sh.set(pk,k)}return k}
const aad=(f,t,i)=>te.encode(f+'>'+t+':'+i);
async function lock(pk,to,i,t){const iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(c.id(),to,i)},await pair(pk),te.encode(t)));return b64(new Uint8Array([...iv,...x]))}
async function unlock(pk,from,i,s){const d=un64(s);return td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12),additionalData:aad(from,c.id(),i)},await pair(pk),d.slice(12)))}

/* ---------- вход и выход ---------- */
let kw=null;
async function join(code,mem){if(st?.c!==code){flush();let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch{}st=o?.c===code?{...blank(code),...o}:blank(code);raw.clear();pend.clear();sh.clear();priv=null;kw=null}
  if(!priv)try{await(kw||=keys(mem))}catch{kw=null;priv=null}}
function leave(){st=null;clearTimeout(saveT);saveT=0;raw.clear();pend.clear();sh.clear();priv=null;kw=null;pub='';try{localStorage.removeItem(KEY)}catch{}}

/* ---------- отправка ---------- */
const gone=m=>m.to&&(st.ac[m.to]||0)>=m.i;
// в посылку входят последние сообщения не старше недели; полученные личные уступают место первыми
function trim(){const now=Date.now();st.out=st.out.filter(m=>now-m.i<WEEK);const size=()=>te.encode(JSON.stringify(st.out)).length;while(st.out.length>1&&size()>BOX){const k=st.out.findIndex(gone);st.out.splice(k<0?0:k,1)}}
async function post(){if(!st)return;trim();const s=st,last=s.out.at(-1)?.i||0;if(!s.out.length)return;await c.box({v:1,m:s.out});if(c.net()&&last>s.sent){s.sent=last;save();c.paint()}}
function net(){if(st&&c.net())setTimeout(()=>{const l=st?.out.at(-1)?.i||0;if(st&&c.net()&&l>st.sent){st.sent=l;save();c.paint()}},400)}
const send=(k,t)=>lockQ=lockQ.catch(()=>{}).then(async()=>{t=clean(t);if(!t||!st)return false;const s=st,i=s.last=Math.max(Date.now(),s.last+1),m={i};
  if(k==='g')m.t=t;else{const pk=c.peer(k)?.pk;if(!pk||!priv)throw Error('ключ');m.to=k;m.x=await lock(pk,k,i,t)}
  if(s!==st)return false;s.out.push(m);th(k).push({i,f:'me',t});if(s.t[k].length>MAX)s.t[k].splice(0,s.t[k].length-MAX);flush();await post();return true});

/* ---------- приём ---------- */
let inQ=Promise.resolve();
const got=(id,o)=>{raw.set(id,o);return inQ=inQ.catch(()=>{}).then(()=>read(id,o))};
async function read(id,o){if(!st||!Array.isArray(o.m))return;const s=st,mx=s.mx[id]||=[0,0],p=c.peer(id),me=c.id(),n=p?.n||'Друг',now=Date.now();let nw=0,dm=0,top=null;
  const L=o.m.slice(-150).filter(m=>m&&Number.isSafeInteger(m.i)&&m.i>0&&m.i<now+864e5).sort((a,b)=>a.i-b.i);
  for(const m of L){const own=m.to!==undefined;if(own?m.to!==me||m.i<=mx[1]:m.i<=mx[0])continue;let t;
    if(own){if(!p?.pk||!priv){pend.set(id,'');continue}try{t=await unlock(p.pk,id,m.i,String(m.x).slice(0,6000))}catch{if(s!==st)return;pend.set(id,p.pk);continue}if(s!==st)return}else t=m.t;
    mx[own?1:0]=m.i;if(own)dm=1;t=clean(t);if(!t||s.mu[id]||now-m.i>WEEK*2)continue;
    const k=own?id:'g',T=th(k);T.push({i:Math.min(m.i,now),f:id,t,...(own?{}:{n})});T.sort((a,b)=>a.i-b.i);if(T.length>MAX)T.splice(0,T.length-MAX);nw++;
    if(c.open()!==k)s.un[k]=(s.un[k]||0)+1;top={k,n,t}}
  if(!nw&&!dm)return;save();if(dm)c.put();c.paint();if(top&&c.open()!==top.k)c.told(top)}
// пришло состояние друга: в нём его ключ и до какого сообщения он дочитал
function peer(id,p){if(!st)return;const a=p?.ac?.[c.id()]||0;if(a>(st.ac[id]||0)){st.ac[id]=a;save();c.paint()}if(p?.pk&&pend.has(id)&&pend.get(id)!==p.pk){pend.delete(id);got(id,raw.get(id))}}

/* ---------- то, что нужно экрану ---------- */
const list=k=>st?.t[k]||[],un=k=>st?k?st.un[k]||0:Object.values(st.un).reduce((a,b)=>a+b,0):0;
const seen=k=>{if(st?.un[k]){delete st.un[k];save();return true}return false};
const mute=(id,v)=>{if(v)st.mu[id]=1;else delete st.mu[id];delete st.un[id];flush()},muted=id=>!!st?.mu[id];
const state=(k,m)=>m.f!=='me'?'':k!=='g'&&(st.ac[k]||0)>=m.i?'got':m.i<=st.sent?'sent':'wait';
const acks=()=>st?Object.fromEntries(Object.entries(st.mx).filter(([,v])=>v[1]).sort((a,b)=>b[1][1]-a[1][1]).slice(0,40).map(([k,v])=>[k,v[1]])):{};
const drop=id=>{if(!st)return;delete st.un[id]};
addEventListener('pagehide',()=>{if(saveT)flush()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&saveT)flush()});

/* ---------- QR-код ссылки: версия 4, до 62 букв ---------- */
function qr(text){const N=33,D=te.encode(text);if(D.length>62)return null;const bits=[],put=(v,n)=>{while(n--)bits.push(v>>n&1)};put(4,4);put(D.length,8);D.forEach(x=>put(x,8));put(0,Math.min(4,512-bits.length));while(bits.length%8)bits.push(0);for(let k=0;bits.length<512;k++)put(k%2?17:236,8);
  const W=[];for(let i=0;i<64;i++)W.push(parseInt(bits.slice(i*8,i*8+8).join(''),2));
  const E=[],Lg=[];for(let i=0,x=1;i<255;i++){E[i]=x;Lg[x]=i;x<<=1;if(x>255)x^=285}const mul=(a,b)=>a&&b?E[(Lg[a]+Lg[b])%255]:0;
  let G=[1];for(let i=0;i<18;i++){const n=Array(G.length+1).fill(0);G.forEach((g,j)=>{n[j]^=g;n[j+1]^=mul(g,E[i])});G=n}
  const B=[W.slice(0,32),W.slice(32)],C=B.map(b=>{const r=[...b,...Array(18).fill(0)];for(let i=0;i<32;i++){const f=r[i];if(f)G.forEach((g,j)=>r[i+j]^=mul(g,f))}return r.slice(32)});
  const S=[];for(let i=0;i<32;i++)for(const b of B)S.push(b[i]);for(let i=0;i<18;i++)for(const b of C)S.push(b[i]);const Z=S.flatMap(x=>[7,6,5,4,3,2,1,0].map(k=>x>>k&1));
  const M=Array.from({length:N},()=>Array(N).fill(null)),set=(y,x,v)=>{if(y>=0&&x>=0&&y<N&&x<N)M[y][x]=v};
  for(const[a,b]of[[0,0],[0,N-7],[N-7,0]])for(let y=-1;y<8;y++)for(let x=-1;x<8;x++)set(a+y,b+x,y>=0&&y<7&&x>=0&&x<7&&(y%6===0||x%6===0||y>1&&y<5&&x>1&&x<5)?1:0);
  for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)set(26+y,26+x,Math.max(Math.abs(x),Math.abs(y))===1?0:1);
  for(let i=8;i<N-8;i++){set(6,i,1-i%2);set(i,6,1-i%2)}
  // служебная полоса: защита M, маска 0
  const F=0x5412,fb=i=>F>>i&1;for(let i=0;i<15;i++){const v=fb(i);if(i<6)M[i][8]=v;else if(i<8)M[i+1][8]=v;else M[N-15+i][8]=v;if(i<8)M[8][N-1-i]=v;else if(i<9)M[8][7]=v;else M[8][14-i]=v}M[N-8][8]=1;
  let k=0;for(let x=N-1,up=true;x>0;x-=2,up=!up){if(x===6)x--;for(let j=0;j<N;j++){const y=up?N-1-j:j;for(const q of[x,x-1])if(M[y][q]===null){const v=k<Z.length?Z[k++]:0;M[y][q]=v^((y+q)%2?0:1)}}}
  let p='';for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(M[y][x])p+=`M${x+3} ${y+3}h1v1h-1z`;return`<svg class="qr" viewBox="0 0 ${N+6} ${N+6}" role="img" aria-label="QR-код приглашения" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#0d2226"/></svg>`}
return{init:x=>{c=x},join,leave,send,got,peer,net,post,list,un,seen,mute,muted,state,acks,drop,qr,clean,pk:()=>pub,LEN,on:()=>!!st,T:{get st(){return st},trim}}})();
