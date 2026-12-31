/* Общий слой игр с друзьями: выбор материала, лобби, обратный отсчёт, места, арабская клавиатура.
   Главного сервера нет: каждый показывает своё состояние, итог все считают одинаково из общих данных. */
window.Party=(()=>{
let c,R,tick=0,left=0,cd=0,cdT=0,ink=[];
const P={k:null,solo:0,ph:'',o:null,g:null,y:null,host:null,G:null,bk:null};
const h=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';'),$=s=>R?.querySelector(s),$$=s=>[...(R?.querySelectorAll(s)||[])];
const GAMES={}; // k → модуль игры: {t,ar,m,min,max,rules,def,opts,start,peer,tick,stop,view}
const reg=(k,G)=>GAMES[k]=G,byM=m=>Object.keys(GAMES).find(k=>GAMES[k].m===m);
const alive=()=>!!R?.isConnected;

/* ---------- лица без лиц: буква имени в восьмиконечной звезде ---------- */
const hue=id=>{let n=7;for(const x of String(id))n=n*31+x.charCodeAt(0)>>>0;return n%360};
const ava=(id,n,cl='')=>`<i class="av ${cl}" style="--u:${hue(id)}"><b>${h([...String(n||'?')][0].toUpperCase())}</b></i>`;

/* ---------- участники ---------- */
const me=()=>({id:c.net.id(),n:c.net.name(),me:1,on:1,y:P.y,k:c.known(),w:c.net.wins()});
const mates=()=>P.solo||!P.g?[]:c.net.peers().filter(p=>p.y?.id===P.g.id);
const all=()=>[me(),...mates()].sort((a,b)=>a.id<b.id?-1:1);
// в игре только те, кто был в лобби на старте; остальные смотрят
const crew=()=>{const A=new Map([me(),...c.net.peers()].map(p=>[p.id,p]));return(P.g?.st||[]).map(id=>{const p=A.get(id);return p&&(p.me||p.y?.id===P.g.id)?p:{id,n:p?.n||P.nm?.[id]||'Гость',on:0,y:null}})};
const name=id=>id===c.net.id()?c.net.name():c.net.peers().find(p=>p.id===id)?.n||P.nm?.[id]||'Гость';
const put=now=>{if(!P.solo)c.net.put(now)};
// создатель вышел: права переходят к первому по списку из тех, кто на связи
const isHost=()=>{if(P.host===c.net.id())return true;const M=mates();if(M.some(p=>p.id===P.host&&p.on))return false;return![...M.filter(p=>p.on)].some(p=>p.id<c.net.id())};

/* ---------- вход ---------- */
function open(root,ctx,k){R=root;c=ctx;if(k&&!P.ph)setup(k);else paint()}
function setup(k,solo){const G=GAMES[k],s=c.mem();clearInterval(tick);Object.assign(P,{k,G,ph:'setup',g:null,y:null,host:null,solo:solo??(s.solo?.[k]??1),o:{...G.def,...s.o?.[k]}});P.o.u=(P.o.u||[]).filter(c.unit);if(!P.o.u.length)P.o.u=[c.cur()];paint()}
const keep=()=>{const s=c.mem();(s.o||={})[P.k]=P.o;(s.solo||={})[P.k]=P.solo;c.save()};
const WHAT=[['all','Все слова'],['know','Выученные'],['weak','Сложные'],['err','Где были ошибки']];
const seg=(id,L,v)=>`<div class="sg" role="group">${L.map(([k,t])=>`<button data-k="${id}" data-v="${k}" aria-pressed="${String(k)===String(v)}">${t}</button>`).join('')}</div>`;
const swi=(id,t,v)=>`<button class="sw" data-k="${id}" data-v="${v?0:1}" role="switch" aria-checked="${!!v}"><span>${t}</span><i></i></button>`;
const uline=()=>{const u=P.o.u;return u.length>1?`Тем выбрано: ${u.length}`:h(c.uname(u[0]))};
const units=()=>{const s=c.mem(),b=P.bk||P.o.u[0][0],L=c.units(b);return`<div class="pg"><div class="gt"><button data-x="ub">Готово</button><b>Темы</b></div>${seg('bk',[['1','Книга 1'],['2','Книга 2'],['3','Книга 3']],b)}<div class="ul">${L.map(u=>`<button data-k="u" data-v="${u.id}" aria-pressed="${P.o.u.includes(u.id)}">${u.n}. ${h(u.ru)}</button>`).join('')}</div><div class="row"><button data-x="ubook">Вся книга</button><button data-x="useen">Все, что я учу</button><button data-x="unone">Только текущая</button></div></div>`};
function setupHtml(){const G=P.G,o=P.o,n=G.nomat?0:words(P.o).length,min=G.nomat?0:G.words?.(o)||8,net=c.net.on();
  return`<div class="pg"><div class="gt"><button data-x="quit">Назад</button><b></b><button data-x="rules">Правила</button></div>
  <h2>${G.t}</h2><p class="arh" lang="ar">${G.ar}</p>${seg('solo',[[1,'В одиночку'],[0,'С друзьями']],P.solo?1:0)}${P.solo||net?'':`<div class="gfm">${c.net.form()}</div>`}
  ${G.nomat?'':`<button class="rw" data-x="units"><span>Темы</span><b>${uline()}</b></button>
  <p class="lb">Какие слова</p>${seg('w',WHAT,o.w)}<p class="nt ${n<min?'bad':''}" id="cnt">${n<min?`Подходящих слов ${n}, нужно хотя бы ${min}. Добавь тему.`:padN?`Подходящих слов: ${n}, в том числе из соседних тем: ${padN}`:`Подходящих слов: ${n}`}</p>`}
  ${G.opts(o,seg,swi,P.solo)}
  <div class="bt" ${P.solo||net?'':'hidden'}>${P.solo?`<button class="go" data-x="solo" ${n<min?'disabled':''}>Играть</button>`:net?`<button class="go" data-x="make" ${n<min?'disabled':''}>Создать игру</button>`:''}</div></div>`}
// материал: только слова выбранных тем
// мало подходящих слов в теме: добираем из соседних тем той же книги, чтобы игра всегда запускалась
let padN=0;
const words=o=>{const W=P.G.fit(c.words(o.u,o.w),o),nd=Math.max(P.G.words?.(o)||8,12);padN=0;if(W.length>=nd||(o.w||'all')!=='all')return W;const n=+(o.u[0].split('-')[1]||0),X=P.G.fit(c.near(o.u).filter(w=>!W.includes(w)),o).filter(w=>!W.includes(w)).sort((a,b)=>Math.abs((+(a.u||'').split('-')[1]||99)-n)-Math.abs((+(b.u||'').split('-')[1]||99)-n)).slice(0,nd-W.length);padN=X.length;return[...W,...X]};

/* ---------- лобби ---------- */
function make(){const o={...P.o},W=words(o);keep();P.G.prep?.(o);o.ws=c.mix(W,60).map(w=>c.ix(w));
  const g={id:c.net.nid(),m:P.G.m,u:o.u[0],s:crypto.getRandomValues(new Uint32Array(1))[0]>>>1,v:c.net.v+(P.G.ver?.(o)||0),o};
  P.host=c.net.id();enter(g,1)}
function enter(g,own,calm){clearInterval(tick);clearInterval(cdT);cd=0;P.G?.stop?.();const k=byM(g.m);Object.assign(P,{k,G:GAMES[k],g:own?g:{...g},o:{...GAMES[k].def,...g.o},ph:'lobby',solo:0,mine:own?1:0,y:{id:g.id,rd:own?1:0}});if(calm)return;put(true);paint();tick=setInterval(beat,1000)}
const beat=()=>{if(!alive())return;if(P.ph==='lobby')lobby()};
function join(g,host){if(!GAMES[byM(g.m)])return;P.host=host;P.solo=0;enter(g,0,!!g.st);if(g.st)late(g)}
// игра уже идёт: вернувшийся продолжает, новый человек смотрит
function late(g){P.g=g;P.ph='play';const mine=fresh();if(mine?.id===g.id){P.y={...mine.y};if(mine.m){P.mine=1;P.host=c.net.id()}}P.G.start(P,g.st.includes(c.net.id())&&mine?.id===g.id);put(true);paint()}
function lobbyHtml(){const G=P.G,L=all(),ok=L.filter(p=>p.on&&(p.y.rd||p.id===P.host)),host=isHost(),o=P.o,tch=o.t&&P.host;
  return`<div class="pg"><div class="gt"><button data-x="out">Выйти</button><b></b><button data-x="rules">Правила</button></div>
  <h2>${G.t}</h2><p class="nt">${G.nomat?'':`${P.g.o.u.length>1?`Тем: ${P.g.o.u.length}`:h(c.uname(P.g.u))}, слов: ${P.g.o.ws.length}. `}${h(G.sum(o))}</p>
  <button class="cdb" data-x="call"><span>Код группы</span><b>${h(c.net.code())}</b><em>Позвать друзей</em></button>
  <div class="ppl">${L.map(p=>`<div class="${p.on?'':'off'}">${ava(p.id,p.n)}<span><b>${h(p.n)}${p.me?' (я)':''}</b><small>${tch===p.id?'Ведёт игру':`Знает слов: ${p.k||0}. Побед: ${p.w||0}`}</small></span><em class="${p.y.rd?'y':''}">${!p.on?'нет связи':p.y.rd?'Готово':'Ждём'}</em>${host&&!p.me?`<button data-x="kick" data-v="${h(p.id)}" aria-label="Убрать ${h(p.n)}">✕</button>`:''}</div>`).join('')}</div>
  <p class="nt">${L.length<G.min+(tch?1:0)?'Пришли код друзьям. Игра появится у них сама, когда они откроют «Калям».':L.length>G.max?`Место есть только для ${G.max}.`:''}</p>
  <div class="bt">${host?`<button class="go" data-x="go" ${ok.length<G.min+(tch?1:0)||ok.length>G.max?'disabled':''}>${ok.length<L.length?`Начать: готовы ${ok.length} из ${L.length}`:'Начать'}</button>`:`<button class="${P.y.rd?'':'go'}" data-x="rd">${P.y.rd?'Готово. Ждём начала':'Готово'}</button>`}</div></div>`}
function lobby(){const e=$('.ppl');if(!e||P.ph!=='lobby')return;const s=lobbyHtml();if(s!==P.last){P.last=s;R.firstElementChild.outerHTML=s}}
function launch(){const L=all().filter(p=>p.on&&(p.y.rd||p.id===P.host)&&!(P.o.t&&p.id===P.host)).map(p=>p.id);P.g={...P.g,st:L};P.mine=1;P.host=c.net.id();count()}
function count(){P.nm=Object.fromEntries(all().map(p=>[p.id,p.n]));P.ph='count';cd=3;P.y={id:P.g.id,rd:1};put(true);paint();c.buzz(15);clearInterval(cdT);cdT=setInterval(()=>{if(!alive())return clearInterval(cdT);if(--cd>0){c.buzz(15);return paint()}clearInterval(cdT);begin()},1000)}
function begin(){P.ph='play';P.t0=Date.now();P.G.start(P);mark();paint()}
function solo(){keep();const o={...P.o},W=words(o);P.G.prep?.(o);o.ws=c.mix(W,60).map(w=>c.ix(w));Object.assign(P,{solo:1,host:null,mine:0,g:{id:'solo'+Date.now().toString(36),m:P.G.m,u:o.u[0],s:Math.random()*2**31|0,o,st:[c.net.id()]},o,y:{}});count()}
// запоминаем ход, чтобы после закрытия приложения вернуться в ту же игру
const mark=()=>{if(P.solo||!P.g?.st)return;c.mem().run={id:P.g.id,g:P.g,h:P.host,m:P.mine,y:P.y,e:P.ph==='end'?1:0,t:Date.now()};c.save()};
// игра, из которой выбросило не больше десяти минут назад
// новые комнаты старая версия приложения не знает: у них номер на единицу больше
const okv=g=>g.v===D0()||g.v>D0()&&g.v-D0()===GAMES[byM(g.m)]?.ver?.(g.o||{}),D0=()=>(c||window.Party.ctx()).net.v;
const fresh=()=>{const r=c.mem().run;return r?.g&&Date.now()-r.t<6e5?r:null},lost=()=>{const r=!P.ph&&fresh();return r&&!r.e&&!r.y?.q&&GAMES[byM(r.g.m)]&&okv(r.g)?r:null};

/* ---------- от друзей ---------- */
// зовут в игру: сам захожу, только если и так стою у игр
function called(g,id,n){const k=byM(g.m);if(!k)return;
  if(P.ph==='lobby'&&P.g){if(g.id<P.g.id&&!P.g.st&&g.m===P.g.m)join(g,id);return}
  if(P.ph==='end'&&alive()&&P.g?.m===g.m&&!P.solo)return join(g,id);return'ask'}
function peer(id,p){if(!P.g||P.solo)return;const g=p?.g;
  if(g&&g.id===P.g.id&&g.m===P.G.m){if(P.ph==='lobby'){if((g.o?.kx||[]).includes(c.net.id())&&id===P.host){c.toast('Создатель игры закрыл тебе вход.');return quit()}
    if(g.st&&(id===P.host||!P.host||!c.net.peers().some(x=>x.id===P.host&&x.on))){P.g={...g,o:P.g.o};P.host=id;if(g.st.includes(c.net.id()))return count();return late(P.g)}}
    if(P.ph==='play'&&(g.o?.kx||[]).includes(c.net.id())&&id===(P.host||P.g.st?.[0])){c.toast('Создатель игры убрал тебя.');return quit()}}
  if(P.ph==='lobby')lobby();else if(P.ph==='play')P.G.peer?.(id,p)}
const inked=(id,o)=>{if(P.ph==='play'&&o?.id===P.g?.id)P.G.ink?.(id,o)};

/* ---------- экран ---------- */
function paint(){if(!alive())return;R.className='gm pt '+(P.G?.cls||'');document.body.dataset.pt=P.ph;
  if(P.ph==='setup')R.innerHTML=P.sub==='units'?units():setupHtml();
  else if(P.ph==='lobby'){P.last=lobbyHtml();R.innerHTML=P.last}
  else if(P.ph==='count')R.innerHTML=`<div class="cn"><p>${P.G.t}</p><div class="cd" aria-live="assertive">${cd}</div><p>${h(P.solo?'':P.g.st.slice(0,8).map(name).join(', '))}</p></div>`;
  else if(P.ph==='play'||P.ph==='end')P.G.view(R);R.onclick=click}
function rules(){sheet(`<h2>${P.G.t}</h2><ul class="ru">${P.G.rules.map(x=>`<li>${x}</li>`).join('')}</ul>`)}
function sheet(s,t='Понятно'){$('.pk')?.remove();const e=document.createElement('div');e.className='pk ps';e.innerHTML=`<div>${s}<button class="go" data-x="shut">${t}</button></div>`;R.append(e)}
function click(e){const b=e.target.closest('button');if(!b){if(e.target.classList?.contains('ps'))e.target.remove();return}
  if(b.dataset.k&&P.ph==='setup')return set(b.dataset.k,b.dataset.v);
  const f=b.dataset.x;if(!f)return;if(f==='quit'&&P.ph==='play'&&!P.solo&&P.g.st?.includes(c.net.id()))return sheet('<h2>Выйти из игры?</h2><p>Вернуться в неё не получится.</p><button data-x="out">Выйти</button>','Играть дальше');const X={quit,out:quit,rules,shut:()=>$('.pk')?.remove(),units:()=>{P.sub='units';P.bk=P.o.u[0][0];paint();R.scrollTop=0},ub:()=>{P.sub='';P.o.u=P.o.u.length?P.o.u:[c.cur()];paint()},ubook:()=>{P.o.u=[...new Set([...P.o.u,...c.units(P.bk).map(u=>u.id)])];paint()},useen:()=>{P.o.u=c.seen();paint()},unone:()=>{P.o.u=[c.cur()];paint()},
    solo,make,go:launch,rd:()=>{P.y={...P.y,rd:P.y.rd?0:1};put(true);lobby()},call:()=>c.net.call(),kick:()=>{P.g.o.kx=[...(P.g.o.kx||[]),b.dataset.v];put(true);P.y={...P.y};lobby()}}[f];
  if(X)X();else P.G.act?.(f,b.dataset,b)}
function set(k,v){const o=P.o;if(k==='solo')P.solo=+v;else if(k==='bk')P.bk=v;else if(k==='u')o.u=o.u.includes(v)?o.u.filter(x=>x!==v):[...o.u,v];else o[k]=/^\d+$/.test(v)?+v:v;const y=R.scrollTop;paint();R.scrollTop=y}
function quit(){const w=P.ph;clearInterval(tick);clearInterval(cdT);if(w==='play'){P.G.quit?.();mark()}else if(!P.solo&&w==='end')delete c.mem().run;P.G?.stop?.();const live=P.g&&!P.solo;if(live&&w!=='play')P.y=null;P.ph='';P.sub='';if(live){if(w==='lobby')P.g=null;put(true)}else P.g=null;delete document.body.dataset.pt;c.quit()}
function end(){P.ph='end';if(P.solo||P.g.st?.includes(c.net.id()))c.did();mark();paint();if(R)R.scrollTop=0}
function again(){if(P.solo){P.o={...P.G.def,...c.mem().o?.[P.k]};return solo()}P.o={...P.g.o};delete P.o.ws;delete P.o.kx;P.G.prep?.(P.o);const W=words(P.o);P.o.ws=W.length?c.mix(W,60).map(w=>c.ix(w)):P.g.o.ws;P.host=c.net.id();enter({id:c.net.nid(),m:P.G.m,u:P.o.u[0],s:crypto.getRandomValues(new Uint32Array(1))[0]>>>1,v:c.net.v+(P.G.ver?.(P.o)||0),o:P.o},1)}

/* ---------- своя арабская клавиатура: на телефоне её часто нет ---------- */
const KB=['ضصثقفغعهخحجد','شسيبلاتنمكط','ئءؤرىةوزظذ','أإآ'],HR='\u064e\u064f\u0650\u0652\u0651\u064b\u064c\u064d';
const kbd=(har)=>`<div class="kb" dir="rtl">${KB.slice(0,3).map(r=>`<div>${[...r].map(x=>`<button data-c="${x}" lang="ar">${x}</button>`).join('')}</div>`).join('')}${har?`<div>${[...HR].map(x=>`<button data-c="${x}" lang="ar">ـ${x}</button>`).join('')}</div>`:''}<div>${[...KB[3]].map(x=>`<button data-c="${x}" lang="ar">${x}</button>`).join('')}<button class="sp" data-c=" " aria-label="Пробел"></button><button class="bs" data-c="<" aria-label="Стереть">⌫</button></div></div>`;
const type=(s,x)=>x==='<'?s.slice(0,-1):(s+x).slice(0,60);
// сравнение: без огласовок, растяжки и лишних пробелов; ة и ه, ح и خ остаются разными
const norm=s=>c.bare(s).replace(/ـ/g,'').replace(/[؟!.,،]/g,'').replace(/\s+/g,' ').trim(),soft=s=>norm(s).replace(/[أإآٱ]/g,'ا'),noAl=s=>s.replace(/(^| )ال(?=..)/g,'$1');
const full=s=>s.normalize('NFC').replace(/ـ/g,'').replace(/\s+/g,' ').trim();
function spark(x,y,n=22){if(!alive())return;for(let k=0;k<n;k++){const s=document.createElement('u'),a=Math.random()*6.3,d=60+Math.random()*150;s.className='cf';s.style.cssText=`left:${x}px;top:${y}px;background:hsl(${150+Math.random()*60} 60% ${55+Math.random()*30}%)`;R.append(s);s.animate([{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+90}px) rotate(${a*200}deg)`,opacity:0}],{duration:900+Math.random()*700,easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish=()=>s.remove()}}
return{P,okv,reg,open,setup,called,join,peer,inked,quit,end,again,paint,put,mark,crew,mates,me,name,ava,isHost,kbd,type,norm,soft,noAl,full,spark,h,$,$$,sheet,alive,
  lost,g:()=>{if(P.ph)return P.mine&&P.g?P.g:null;const r=lost();return r?.m?r.g:null},y:()=>P.solo?null:P.y||(P.ph?null:lost()?.y)||null,games:GAMES,ctx:()=>c,init:x=>{c=x},pause:()=>{}}})();
