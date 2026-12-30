/* Письмо разработчику. Сторонних сайтов и своего сервера нет: текст шифруется открытой половиной ключа разработчика
   и ждёт на тех же общих серверах MQTT, что и друзья. Прочитать его можно только секретным ключом, в приложении разработчика.
   Когда разработчик открыл письмо, его телефон кладёт в ответ случайное слово из самого письма: так отправитель узнаёт, что
   письмо прочитано, а подделать это нельзя. Прочитанное с серверов стирается. */
window.Mail=c=>{
const KEY='kalyam-mail-1',DEV='kalyam-dev-mail-1',ROOT='5f1d0c7e94b2a836',TOP='kalyam1f/'+ROOT,ACK='kalyam1r/'+ROOT,MAX=1000,PERDAY=5,KEEP=60*864e5,HEX=[...'0123456789abcdef'];
const h=c.h,X=c.box,te=new TextEncoder(),td=new TextDecoder();
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const rnd=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');
const on=()=>c.on()&&!!globalThis.crypto?.subtle,at=id=>TOP+'/'+id[0]+'/'+id,ak=id=>ACK+'/'+id;
const when=t=>new Date(t).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});

/* ---------- отправитель: {i номер, x текст, n имя, t время, a слово для ответа, s 0 ждёт, 1 отправлено, 2 прочитано, d день отправки} ---------- */
let text='',name='',busy=false,again=false,msg='',far=false;
const mine=()=>get(KEY,[]).filter(m=>m&&/^[0-9a-f]{16}$/.test(m.i)),upd=(id,o)=>{const L=mine(),m=L.find(x=>x.i===id);if(m){Object.assign(m,o);put(KEY,L)}};
// неотправленное шлём, отправленное раз в день повторяем (сервер мог забыть) и спрашиваем, прочитано ли
async function sync(){if(!on()||navigator.onLine===false)return;if(busy){again=true;return}const L=mine().filter(m=>m.s<2&&Date.now()-m.t<KEEP).slice(-10);if(!L.length)return;busy=true;
  try{const T=X.today(),out=[];for(const m of L)if(!m.s||m.d!==T)out.push([m.i,await X.seal('m'+m.i,{v:1,x:m.x,n:m.n,t:m.t,a:m.a,p:c.kind(),r:c.ver()})]);
    await new Promise(done=>{const C=[];let left=0;const end=()=>{clearTimeout(Z);C.forEach(x=>x.close());done()},Z=setTimeout(end,20000);
      for(const u of c.hosts()){left++;let sent=0,fin=0;const x=c.link(u,L.map(m=>ak(m.i)),(t,d)=>{const id=t.split('/')[2],m=L.find(m=>m.i===id);if(!m||td.decode(d)!==m.a||t!==ak(id)+'/r')return;x.send(at(id),new Uint8Array(0));x.send(t,new Uint8Array(0));if(m.s<2){m.s=2;upd(id,{s:2});paint()}},
        ()=>{if(x.up&&!sent){sent=1;for(const[i,d]of out)x.send(at(i),d);setTimeout(()=>x.ping(),L.length*150+300)}},
        ()=>{if(!sent||fin)return;fin=1;let nw=0;for(const[i]of out){const m=L.find(m=>m.i===i);if(m.s<1){m.s=1;nw=1}if(m.s<2)upd(i,{s:1,d:T})}far=false;paint();if(nw)say('Спасибо! Сообщение отправлено разработчику.');if(!--left)setTimeout(end,1500)});C.push(x)}})}catch{}
  finally{busy=false;far=mine().some(m=>m.s===0);paint();if(far)say(LATE);if(again){again=false;sync()}}}
const LATE='Сервер сейчас не отвечает. Сообщение сохранено и уйдёт само, как только он ответит.',say=t=>{const e=document.querySelector('#mlm');if(e)e.textContent=t};
const NOTE='Прочитает только разработчик. С текстом уйдут версия приложения и вид телефона.';
const ST=['Ждёт интернета','Отправлено','Прочитано'];
const list=()=>{const L=mine().slice(-5).reverse();return L.length?`<h3>Твои сообщения</h3>${L.map(m=>`<div class="mli"><p>${h(m.x)}</p><small>${h(when(m.t))}. <b>${m.s===0&&navigator.onLine!==false&&busy?'Отправляю…':m.s===0&&far&&navigator.onLine!==false?'Ждёт ответа сервера':ST[m.s]}</b></small></div>`).join('')}`:''};
function sheet(){c.sheet(`<div role="dialog" aria-label="Написать разработчику" class="mls"><h2>Написать разработчику</h2><label for="mlt">Что исправить или добавить?</label><textarea id="mlt" rows="4" maxlength="${MAX}">${h(text)}</textarea><label for="mln">Имя, если хочешь</label><input id="mln" maxlength="30" autocomplete="off" value="${h(name)}"><p class="mut" id="mlm" role="status">${h(msg)||NOTE}</p><button class="go" data-a="mlgo">Отправить</button><div id="mll">${list()}</div><button data-a="close">Закрыть</button></div>`);msg='';
  const t=document.querySelector('#mlt'),n=document.querySelector('#mln');t.oninput=()=>{text=t.value;document.querySelector('#mlm').textContent=NOTE};n.oninput=()=>name=n.value}
function paint(){const e=document.querySelector('#mll');if(e)e.innerHTML=list();badge();if(isDev())c.paint()}
function go(){const x=text.trim().slice(0,MAX);if(x.length<3)return say('Напиши хотя бы пару слов.');
  const L=mine(),d=X.today();if(L.filter(m=>m.g===d).length>=PERDAY)return say('Сегодня уже пять сообщений. Остальное напиши завтра.');
  L.push({i:rnd(),x,n:name.trim().slice(0,30),t:Date.now(),a:rnd(),s:0,g:d});if(!put(KEY,L.slice(-30)))return say('На телефоне не хватает места, сообщение не сохранилось.');
  text='';msg=navigator.onLine===false?'Сохранено. Уйдёт само, когда появится интернет.':'Отправляю…';sheet();sync();const q=document.querySelector('#mll');if(q)q.innerHTML=list()}

/* ---------- разработчик: {i:{x,n,t,p,r,a, s прочитано, k ответ доставлен}}, g: удалённые, чтобы не вернулись ---------- */
let D=null,live=null,Z=0;const isDev=()=>c.isDev(),db=()=>D||=get(DEV,{m:{},g:{}}),keep=()=>{put(DEV,db())};
const fresh=()=>isDev()?Object.values(db().m).filter(m=>!m.s).length:0;
const good=o=>o&&o.v===1&&typeof o.x==='string'&&o.x.trim()&&o.x.length<=MAX&&typeof o.n==='string'&&o.n.length<=30&&Number.isFinite(o.t)&&o.t>16e11&&o.t<Date.now()+2*864e5&&/^[0-9a-f]{16}$/.test(o.a)&&/^[aiw]$/.test(o.p)&&/^[\d.]{1,10}$/.test(o.r);
async function take(priv,id,d){if(d.length<95||d.length>7000)return;const B=db();if(B.g[id]){B.g[id].k=0;return flush()}if(B.m[id]){if(B.m[id].s&&B.m[id].k){B.m[id].k=0;flush()}return}
  let o;try{o=await X.open(priv,'m'+id,d)}catch{return}if(!good(o)||!isDev()||B.m[id]||Object.keys(B.m).length>=1000)return;B.m[id]={x:o.x,n:o.n,t:o.t,p:o.p,r:o.r,a:o.a};keep();paint()}
// прочитанному отвечаем и стираем его с серверов
function flush(){if(!live)return;const B=db(),W=[...Object.entries(B.m).filter(([,m])=>m.s&&!m.k),...Object.entries(B.g).filter(([,m])=>!m.k)];if(!W.length)return;
  for(const x of live)if(x.up){for(const[i,m]of W){x.send(ak(i)+'/r',te.encode(m.a));x.send(at(i),new Uint8Array(0))}x.wt=W;x.ping()}}
async function pull(stay){if(!isDev()||!on())return;clearTimeout(Z);if(!stay)Z=setTimeout(()=>{if(!seen())hush()},25000);if(live)return flush();live=[];
  try{const priv=await X.priv();if(!live)return;live=c.hosts().map(u=>{const x=c.link(u,HEX.map(k=>TOP+'/'+k),(t,d)=>{const id=t.split('/').pop();if(/^[0-9a-f]{16}$/.test(id)&&t===at(id))take(priv,id,d)},()=>{if(x?.up)setTimeout(flush,50);if(seen())c.paint()},()=>{if(!x.wt)return;for(const[,m]of x.wt)m.k=1;x.wt=null;keep()});return x})}catch{live=null}}
function hush(){clearTimeout(Z);live?.forEach(x=>x.close());live=null}
const seen=()=>c.shown();
const KIND={a:'Android',i:'Айфон',w:'Браузер'};
function view(){const L=Object.entries(db().m).sort((a,b)=>b[1].t-a[1].t),up=live?.some?.(x=>x.up);
  const s=`<section class="mlv"><div class="row"><button data-a="stx">Назад</button></div><h2>Сообщения от людей</h2><p class="mut">${up?'Связь есть, новые приходят сразу.':navigator.onLine===false?'Нет интернета. Показано то, что уже пришло.':'Соединяюсь…'}</p>${L.length?L.map(([i,m])=>`<article class="mli${m.nw?' nw':''}"><p>${h(m.x)}</p><small>${m.n?`<b>${h(m.n)}</b>. `:''}${h(when(m.t))}. ${KIND[m.p]}, версия ${h(m.r)}</small><div class="row"><button data-a="mlcp" data-i="${i}">Скопировать</button><button data-a="mldel" data-i="${i}">${m.dl?'Точно удалить?':'Удалить'}</button></div></article>`).join(''):'<p>Пока никто не написал.</p>'}</section>`;
  let ch=0;for(const[,m]of L)if(!m.s){m.s=1;m.nw=1;ch=1}if(ch){keep();setTimeout(()=>{flush();badge()},0)}return s}
const row=()=>!on()?'':isDev()?`<button class="rowbtn${fresh()?' hot':''}" data-a="mail"><b>Сообщения от людей</b><span>${fresh()?`Новых: ${fresh()}`:`Новых нет. Всего: ${Object.keys(db().m).length}`}</span></button>`:`<button class="rowbtn" data-a="mail"><b>Написать разработчику</b><span>Что исправить или добавить</span></button>`;
const ICO='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1v4l4.5-4H12"/><path d="M15 19l.5-2.5 4.5-4.5 2 2-4.5 4.5z"/></svg>';
const dot=()=>{const n=fresh();return n?`<i class="un">${n>99?'99+':n}<span class="vh"> новых сообщений</span></i>`:''};
const btn=()=>on()?`<button class="mlb" data-a="mail" aria-label="${isDev()?'Сообщения от людей':'Написать разработчику'}">${ICO}${dot()}</button>`:'';
const home=()=>on()?`<div class="mlh">${row()}</div>`:'';
function badge(){for(const b of document.querySelectorAll('.mlb')){b.querySelector('.un')?.remove();b.insertAdjacentHTML('beforeend',dot())}}
function open(){if(isDev()){for(const m of Object.values(db().m)){delete m.nw;delete m.dl}c.show('m');pull(true)}else{sheet();sync()}}
const start=()=>{sync();pull()};
const act={mail:open,mlgo:go,mlcp:(d,b)=>{const m=db().m[d.i];if(m)c.copy(m.x,b)},mldel:d=>{const B=db(),m=B.m[d.i];if(!m)return;if(!m.dl){m.dl=1;return c.render()}B.g[d.i]={a:m.a,k:m.k||0};delete B.m[d.i];const G=Object.keys(B.g);if(G.length>1000)delete B.g[G[0]];keep();c.render();flush()}};
return{act,row,home,btn,badge,view,start,hush,on,T:{sync,pull,mine,db,at,ak,flush,get live(){return live}}}};
