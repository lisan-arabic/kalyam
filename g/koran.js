/* Раздел «Коран»: чтение по страницам мединского мусхафа, место чтения, закладки, слушание.
   Текст аятов берётся из data/quran.json и выводится без изменений: номера аятов, рамки и подсветка стоят отдельными элементами рядом.
   Границы страниц и джузов: Quran Metadata, Copyright (C) 2008-2009 Tanzil.info, лицензия CC BY 3.0. */
window.Mushaf=c=>{
const h=c.h,dec=s=>{let p=0;return s.split(',').map(x=>p+=parseInt(x,36))};
const PG=dec('0,7,5,b,8,5,8,b,9,4,8,7,7,5,5,8,4,7,7,7,8,7,4,8,a,6,7,5,5,4,6,6,8,5,4,5,6,3,4,8,3,4,4,3,5,5,5,7,1,4,9,6,7,7,8,8,7,9,9,7,6,8,9,8,7,6,b,8,8,5,4,8,8,7,6,8,6,6,5,3,5,4,3,7,4,7,7,8,6,9,5,7,5,3,7,4,8,8,6,7,6,7,7,8,8,5,3,3,4,4,4,6,8,5,5,4,5,7,7,6,6,6,7,6,8,5,5,7,8,a,9,8,9,8,7,9,5,8,9,4,7,9,8,6,7,6,5,4,5,6,8,b,b,8,7,6,8,6,a,6,8,6,8,9,g,a,7,6,6,6,4,4,7,8,9,8,b,8,8,9,8,7,5,7,9,8,6,6,7,7,6,5,5,4,7,7,7,7,4,7,7,7,6,7,5,6,5,7,6,8,6,5,8,9,b,8,9,8,a,9,9,8,7,7,9,9,8,8,9,9,a,7,9,b,9,a,a,8,8,7,6,9,b,6,9,8,9,8,8,5,8,5,a,6,8,6,5,8,6,9,9,a,f,g,k,j,k,f,8,c,8,8,c,a,8,7,8,6,9,8,8,a,7,a,a,b,b,9,8,9,b,a,8,b,b,5,7,7,b,8,8,d,9,e,d,b,e,d,d,d,c,j,f,p,e,d,c,b,b,f,c,a,a,e,b,9,d,f,9,9,b,b,5,a,8,7,8,8,9,9,8,6,h,a,f,h,f,f,f,e,a,a,7,4,5,7,a,5,3,5,9,9,c,b,c,c,a,j,k,l,n,s,p,n,o,n,l,d,9,d,9,b,8,d,c,a,8,8,7,7,8,7,9,b,7,7,a,8,9,7,8,7,7,b,b,a,9,8,9,9,a,b,8,9,6,b,9,a,6,9,7,8,5,8,7,4,8,b,7,7,8,9,8,9,9,8,7,c,8,6,d,f,d,e,g,d,o,r,p,q,o,r,t,g,a,g,j,m,a,5,b,a,9,7,9,b,7,8,9,9,8,7,9,9,8,b,8,b,9,9,9,8,8,a,5,7,9,d,7,c,c,b,e,d,d,g,i,l,k,d,9,a,a,9,6,8,7,b,8,a,9,9,6,8,5,5,7,7,f,k,g,o,l,n,h,i,q,i,o,l,m,m,o,r,r,y,q,n,8,7,6,5,6,5,a,4,6,7,8,5,6,7,9,8,7,7,9,9,5,7,7,5,c,e,j,r,i,q,s,t,f,i,d,f,j,i,u,s,q,k,p,v,u,p,v,16,t,p,s,r,m,w,u,n,r,t,q,r,c,i,l,h,e,e'),JZ=dec('0,44,33,3i,3n,3g,32,45,3y,4f,3j,47,4q,4a,6b,55,7h,5a,5m,9f,4r,4y,4p,9x,4v,6u,5f,b3,3t,bz'),SJ=new Set(dec('w7,fm,6d,57,4q,8h,1n,6r,7i,99,d8,7a,ge,tf,64'));
const N=PG.length,A=()=>c.A(),Q=()=>c.Q(),S=()=>c.S(),V=()=>c.V();
const last=(L,i)=>{let a=0,b=L.length-1;while(a<b){const m=a+b+1>>1;L[m]<=i?a=m:b=m-1}return a};
const pageOf=i=>last(PG,i)+1,juzOf=i=>last(JZ,i)+1,from=p=>PG[p-1],to=p=>(PG[p]??A().length)-1;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),nm=s=>Q()[s-1][3].trim();
const ayat=n=>{const a=n%10,b=n%100;return a===1&&b!==11?'аят':a>1&&a<5&&(b<12||b>14)?'аята':'аятов'};
let first=null;const start=s=>{first||=(()=>{let n=0;return Q().map(x=>{const v=n;n+=x[5].length;return v})})();return first[s-1]};
const st=()=>S().kr||={},opt=()=>S().ko||={},bm=()=>S().kb||={};
const marks=()=>Object.entries(bm()).filter(([,x])=>x[1]).sort((a,b)=>b[1][0]-a[1][0]).map(([i])=>+i);
const SIZE=[22,25,28,32,37,43],size=()=>SIZE[opt().z??2];
// аяты для главной: утешение, терпение, поминание, благодарность; показываются целиком и без изменений
const DAY=[[94,5],[13,28],[39,53],[2,152],[3,139],[20,114],[14,7],[2,153],[29,69],[93,5],[16,128],[2,186],[94,6],[40,60],[50,16],[3,173],[17,9],[47,7],[64,11],[25,74],[39,10],[17,24],[31,14],[49,10]];
const today=()=>{const d=new Date(),n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5),[s,v]=DAY[n%DAY.length];return A()[start(s)+v-1]};

/* ---------- главная раздела ---------- */
const place=()=>{const r=st();return r.p?A()[Math.min(Math.max(r.i??from(r.p),from(r.p)),to(r.p))]:null};
const sub=()=>{const a=place();return a?`${nm(a.s)}, страница ${pageOf(a.i)}`:'Весь Коран по страницам мусхафа'};
const suraRow=s=>{const x=Q()[s-1];return`<button class="ks" data-a="kgo" data-i="${start(s)}"><i>${s}</i><span><b>${h(nm(s))}</b><small>${x[4]==='meccan'?'Мекканская':'Мединская'}, ${x[5].length} ${ayat(x[5].length)}</small></span><span class="ar" lang="ar">${h(x[1])}</span></button>`};
const ayRow=i=>{const a=A()[i];return`<button class="ks" data-a="kgo" data-i="${i}"><i>${a.v}</i><span><b>${h(nm(a.s))}, ${a.s}:${a.v}</b><small>Страница ${pageOf(i)}, джуз ${juzOf(i)}</small></span></button>`};
const lc=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9\u0621-\u064a]/g,'');
const WORDS=`<div class="rows"><button class="rowbtn" data-a="m" data-m="find"><b>Аяты со словами урока</b><span>Где встречаются слова твоей темы</span></button><button class="rowbtn" data-a="m" data-m="mine"><b>Понятные аяты</b><span>Знакомо каждое слово или осталось одно</span></button><button class="rowbtn" data-a="m" data-m="sura"><b>Суры по знакомым словам</b><span>Сначала те, где ты знаешь больше</span></button></div>`;
function listHtml(){const m=V().kl||'s',q=(V().kq||'').trim();if(m==='w')return WORDS;
  if(m==='j')return JZ.map((i,n)=>{const a=A()[i];return`<button class="ks" data-a="kgo" data-i="${i}"><i>${n+1}</i><span><b>Джуз ${n+1}</b><small>${h(nm(a.s))}, ${a.s}:${a.v}. Страница ${pageOf(i)}</small></span></button>`}).join('');
  if(m==='b'){const L=marks();return L.length?L.map(ayRow).join(''):'<p class="mut">Закладок пока нет. При чтении нажми на аят и выбери «В закладки».</p>'}
  const r=/^(\d{1,3})\s*[:. ]\s*(\d{1,3})$/.exec(q);if(r&&Q()[r[1]-1]?.[5][r[2]-1])return ayRow(start(+r[1])+ +r[2]-1);
  const k=lc(q),bare=s=>s.replace(/[\u064b-\u0670]/g,'').replace(/[أإآٱ]/g,'ا'),L=Q().filter(s=>!k||String(s[0])===k||lc(s[3]).includes(k)||lc(s[2]).includes(k)||lc(bare(s[1])).includes(bare(k)));
  return L.length?L.map(s=>suraRow(s[0])).join(''):'<p class="mut">Такой суры нет. Можно искать по названию, номеру суры или так: 2:255.</p>'}
function home(){const a=place(),d=today(),m=V().kl||'s',rd=Object.keys(S().kd||{}).length,seg=(k,t)=>`<button data-a="kl" data-k="${k}" aria-pressed="${m===k}">${t}</button>`;
  return`<section class="kh"><p class="kn ar" lang="ar">الْقُرْآنُ الْكَرِيمُ</p><h2>Коран</h2>${a?`<p>${h(nm(a.s))}, аят ${a.v}. Страница ${pageOf(a.i)}</p><button class="go huge" data-a="kgo" data-i="${a.i}">Продолжить чтение</button>`:`<p>114 сур, 604 страницы</p><button class="go huge" data-a="kgo" data-i="0">Начать чтение</button>`}${rd?`<div class="stack"><i class="b3" style="width:${100*rd/N}%"></i></div><small>Прочитано страниц: ${rd} из ${N}</small>`:''}</section>
  <section class="kgl"><h3>Аят дня</h3><div class="q${c.qf(d)}" lang="ar">${h(d.x)}</div><p>${h(d.r)}</p><div class="ayr">${c.audBtn(d)}<button class="quiet" data-a="kgo" data-i="${d.i}">${h(c.cite(d))}</button></div></section>
  <div class="row ksg">${seg('s','Суры')}${seg('j','Джузы')}${seg('b','Закладки')}${seg('w','Слова')}</div>
  ${m==='s'?`<label class="vh" for="kq">Поиск суры</label><input id="kq" type="search" autocomplete="off" placeholder="Название, номер или 2:255" value="${h(V().kq||'')}">`:''}
  <div id="kls">${listHtml()}</div>
  <div class="rows">${c.snd()}</div>${c.src()}`}

/* ---------- чтение ---------- */
const bas=s=>s!==1&&s!==9;
const num=a=>`<i class="kan" aria-hidden="true">${ar(a.v)}</i>`;
const head=s=>`<div class="kt" lang="ar"><span class="ar">سُورَةُ ${h(Q()[s-1][1])}</span><small lang="ru">${s}. ${h(nm(s))}</small></div>${bas(s)?`<p class="kb q" data-bas="${s}" lang="ar">${h(A()[0].x)}</p>`:''}`;
function pageHtml(p){const o=opt(),a0=from(p),a1=to(p),L=A().slice(a0,a1+1);let out='',s=0,open=0;
  const shut=()=>{if(open){out+='</div>';open=0}};
  for(const a of L){if(a.v===1){shut();out+=head(a.s)}s=a.s;
    const t=`<span class="ay${c.qf(a)}${c.playing()===a.i?' on':''}" data-a="kay" data-i="${a.i}" role="button" tabindex="0">${o.c?c.ayahHtml(a):h(a.x)}${num(a)}</span>`;
    if(o.r)out+=`<div class="q kv" lang="ar">${t}</div><p class="kr">${a.v}. ${h(a.r)}</p>`;else{if(!open){out+='<div class="q kq" lang="ar">';open=1}out+=t+' '}}
  shut();return out}
const ICO={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h4v12H7zM13 6h4v12h-4z"/></svg>'};
const bar=p=>TL.busy()?TL.tools():`<button data-a="kpg" data-n="${p+1}" ${p<N?'':'disabled'} aria-label="Следующая страница">‹</button>${c.AUD?`<button data-a="kpl" id="kpl" class="go" aria-label="${c.playing()>=0?'Остановить чтение':'Слушать с этой страницы'}">${ICO[c.playing()>=0?'stop':'play']}</button>`:''}${TL.btn()}<button data-a="kjump" class="kpn"><b>${p}</b><small>из ${N}</small></button><button data-a="kpg" data-n="${p-1}" ${p>1?'':'disabled'} aria-label="Предыдущая страница">›</button>`;
let t0=0,cur=0;
function read(){const p=V().kp,a=A()[from(p)],b=A()[to(p)],nn=[...new Set(A().slice(from(p),to(p)+1).map(x=>x.s))];
  if(cur!==p){cur=p;t0=Date.now()}TL.paint();
  return`<section class="kx" style="--kz:${size()}px"><div class="kxh"><button data-a="kx">Назад</button><span><b>${h(nn.length>2?nm(nn[0])+' и другие':nn.map(nm).join(', '))}</b><small>Джуз ${juzOf(b.i)}</small></span><button data-a="kvw">Вид</button></div>
  ${p===1&&!st().sk?`<p class="ksk">Перед чтением скажи: <span class="ar" lang="ar">أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ</span> <button class="quiet" data-a="ksk">Понятно</button></p>`:''}
  <div class="kp" id="kp">${pageHtml(p)}</div>${opt().r?'<p class="mut">Перевод смыслов: Э. Кулиев.</p>':''}<div class="kbar">${bar(p)}</div></section>`}
// страница считается прочитанной, если на ней побыли хотя бы 20 секунд
const done=()=>{if(cur&&Date.now()-t0>=2e4)(S().kd||={})[cur]=1;t0=Date.now()};
function open(i,p){done();p=p||pageOf(i);const v=V();v.kp=p;v.m=null;v.s=null;S().kr={...st(),p,i:i>=from(p)&&i<=to(p)?i:from(p),t:Date.now()};c.save()}
const show=(i,mark)=>{const e=document.querySelector(`.kx [data-i="${i}"]`);if(!e)return;const r=e.getClientRects()[0];if(r)scrollTo({top:Math.max(0,scrollY+r.top-110),behavior:mark?'auto':'smooth'});if(mark){e.classList.add('hi');setTimeout(()=>e.classList.remove('hi'),2200)}};
// слушание: подсветка аята, сама листает страницу
function follow(i){if(!V().kp||c.tab()!=='quran')return;if(i>to(V().kp)||i<from(V().kp)){open(i);c.render();scrollTo(0,0)}st().i=i;mark();const e=document.querySelector(`.kx .ay[data-i="${i}"]`),r=e?.getBoundingClientRect();if(r&&(r.top<80||r.top>innerHeight*.62))show(i)}
function mark(){const k=c.playing(),on=k>=0;document.querySelectorAll('.kx .ay').forEach(e=>e.classList.toggle('on',+e.dataset.i===k));const b=document.querySelector('#kpl');if(b){b.innerHTML=ICO[on?'stop':'play'];b.setAttribute('aria-label',on?'Остановить чтение':'Слушать с этой страницы')}}
function ayah(i){const a=A()[i],on=bm()[i]?.[1];st().i=i;st().t=Date.now();c.save();
  c.sheet(`<div role="dialog" aria-label="Аят" class="kys"><p class="mut">${h(c.cite(a))}${SJ.has(i)?'. Аят земного поклона':''}</p><div class="q${c.qf(a)}" lang="ar">${c.ayahHtml(a)}</div><p>${h(a.r)} <small class="mut">(перевод Э. Кулиева)</small></p><div class="row">${c.AUD?`<button class="go" data-a="kfrom" data-i="${i}">Слушать отсюда</button>`:c.audBtn(a)}<button data-a="kbm" data-i="${i}" aria-pressed="${!!on}">${on?'Убрать закладку':'В закладки'}</button><button data-a="work" data-i="${i}">Учить слова аята</button></div><div class="row"><button class="wide" data-a="close">Закрыть</button></div></div>`)}
function look(){const o=opt(),z=o.z??2,sw=(k,t,s,v)=>`<button class="rowbtn" data-a="kop" data-k="${k}" aria-pressed="${!!v}"><b>${t}: ${v?'да':'нет'}</b><span>${s}</span></button>`;
  c.sheet(`<div role="dialog" aria-label="Вид"><h2>Вид</h2><div class="row"><button data-a="kz" data-n="-1" ${z?'':'disabled'} aria-label="Мельче">А−</button><button data-a="kz" data-n="1" ${z<SIZE.length-1?'':'disabled'} aria-label="Крупнее">А+</button></div><div class="rows">${sw('r','Перевод под аятом','Перевод смыслов Э. Кулиева',o.r)}${sw('c','Цвет знакомых слов','Зелёные знаю, синие учу. Сам текст не меняется',o.c)}</div>${TL.row()}${c.AUD?`<div class="row">${c.rcBtn()}</div>`:''}<div class="row"><button class="go wide" data-a="close">Готово</button></div></div>`)}
const redraw=()=>{const y=scrollY;c.render();scrollTo(0,y)};
function jump(){c.sheet(`<div role="dialog" aria-label="Страница"><h2>Открыть страницу</h2><label for="kjp">От 1 до ${N}</label><div class="row"><input id="kjp" inputmode="numeric" maxlength="3" autocomplete="off" value="${V().kp}"><button class="go" data-a="kjgo">Открыть</button></div><p id="kjm" aria-live="polite"></p><div class="row"><button data-a="close">Закрыть</button></div></div>`);document.querySelector('#kjp')?.select()}
// проверка чтения вслух: g/tilawa.js красит буквы, а сам текст остаётся как есть
const TL=window.Tilawa({h,A:()=>c.A(),V:()=>c.V(),S:()=>c.S(),qf:a=>c.qf(a),AUD:c.AUD,T:{from,to},sheet:t=>c.sheet(t),hide:()=>c.hide(),toast:t=>c.toast(t),save:()=>c.save(),quiet:()=>c.stop(),seq:i=>c.seq(i),
  open:()=>document.querySelector('#sheet')?.hidden===false,bar:()=>{const b=document.querySelector('.kbar');if(b&&V().kp)b.innerHTML=bar(V().kp)},page:p=>{open(from(p),p);c.render();scrollTo(0,0)}});
let lastTap=null;document.addEventListener('click',e=>{lastTap=e},true);
const act={...TL.act,
kgo:d=>{c.run();const i=+d.i;c.hide();if(c.tab()!=='quran')c.go('quran');open(i);c.render();scrollTo(0,0);if(i>from(V().kp))show(i,1)},
kpg:d=>{if(TL.busy())return;const p=+d.n;if(p<1||p>N)return;c.stop();open(from(p),p);c.render();scrollTo(0,0)},
kx:()=>{TL.free();TL.clear();done();c.stop();V().kp=null;c.save();c.render();scrollTo(0,0)},
kay:d=>{if(TL.busy()||TL.tap(lastTap,+d.i))return;ayah(+d.i)},kvw:look,kjump:jump,ksk:()=>{st().sk=1;c.save();redraw()},
kjgo:()=>{const n=+document.querySelector('#kjp').value;if(!(n>=1&&n<=N)||n%1)return void(document.querySelector('#kjm').textContent=`Страницы от 1 до ${N}.`);c.hide();act.kpg({n})},
kop:d=>{opt()[d.k]=opt()[d.k]?0:1;c.save();redraw();look()},kz:d=>{opt().z=Math.max(0,Math.min(SIZE.length-1,(opt().z??2)+ +d.n));c.save();redraw();look()},
kbm:d=>{const on=!bm()[d.i]?.[1];bm()[d.i]=[Date.now(),on?1:0];c.save();ayah(+d.i)},
kfrom:d=>{c.hide();c.seq(+d.i)},kpl:()=>{if(c.playing()>=0||c.busy())return c.stop();const p=V().kp,r=st();c.seq(r.i>=from(p)&&r.i<=to(p)?r.i:from(p))},
kl:d=>{V().kl=d.k;V().kq='';redraw()}};
// страницы листаются пальцем, как в книге: вправо вперёд
let sx=0,sy=0,sk=0;
document.addEventListener('touchstart',e=>{sk=e.touches.length===1&&!!e.target.closest?.('.kx')&&!e.target.closest('.kbar,.kxh');if(sk){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
document.addEventListener('touchend',e=>{if(!sk||!V().kp)return;sk=0;const t=e.changedTouches[0],x=t.clientX-sx,y=t.clientY-sy;if(Math.abs(x)>70&&Math.abs(x)>2.2*Math.abs(y)&&!String(getSelection?.()||'')){act.kpg({n:V().kp+(x>0?1:-1)})}},{passive:true});
document.addEventListener('input',e=>{if(e.target.id==='kq'){V().kq=e.target.value;document.querySelector('#kls').innerHTML=listHtml()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='kjp')act.kjgo();if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('ay')){e.preventDefault();ayah(+e.target.dataset.i)}if(V().kp&&!/INPUT|TEXTAREA/.test(e.target.tagName)&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))act.kpg({n:V().kp+(e.key==='ArrowLeft'?1:-1)})});
function join(o){const s=S();if((o.kr?.t||0)>(s.kr?.t||0))s.kr=o.kr;if(o.kb){const b=bm();for(const[k,v]of Object.entries(o.kb))if(Array.isArray(v)&&(v[0]||0)>(b[k]?.[0]||0))b[k]=v}if(o.kd)s.kd={...o.kd,...s.kd};s.ko=s.ko||o.ko}
return{view:()=>V().kp?read():home(),act,follow,mark,sub,join,reading:()=>!!V().kp,TL,T:{PG,JZ,SJ,pageOf,juzOf,from,to,start,DAY,today}}};
