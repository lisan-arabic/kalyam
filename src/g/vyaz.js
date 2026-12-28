/* «Вязь»: соединяешь буквы пальцем, они срастаются в слово и встают в кроссворд.
   Слова берутся из прогресса ученика: сначала то, что он учит, потом новое из темы, потом знакомое. */
window.Vyaz=(()=>{
let c,R,L,T,got=[],drag=false,moved=false,busy=false,pts=[],sel=-1,t0=0,idle=0;
const $=s=>R.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const cnt=b=>{const o={};for(const x of b)o[x]=(o[x]||0)+1;return o};
const need=(m,s)=>{let n=0;for(const k in m)n+=Math.max(0,m[k]-(s[k]||0));return n};
const join=(a,b)=>{const o={...a};for(const k in b)o[k]=Math.max(o[k]||0,b[k]);return o};
const size=s=>Object.values(s).reduce((a,b)=>a+b,0);
const rnd=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---------- кроссворд: ряд начинается справа, x растёт влево ---------- */
function lay(words,maxW,maxH){
  const G=new Map(),P=[],key=(x,y)=>x+','+y,at=(x,y)=>G.get(key(x,y));let box=[0,0,0,0];
  const put=(w,x,y,d)=>{[...w.b].forEach((ch,i)=>{const X=x+(d?0:i),Y=y+(d?i:0),k=key(X,Y),g=G.get(k)||{ch,d:[]};g.d.push(d);G.set(k,g);box=[Math.min(box[0],X),Math.min(box[1],Y),Math.max(box[2],X),Math.max(box[3],Y)]});P.push({a:w.a,b:w.b,x,y,d})};
  const fits=(w,x,y,d)=>{const n=w.b.length,dx=d?0:1,dy=d?1:0;if(at(x-dx,y-dy)||at(x+dx*n,y+dy*n))return-1;let cross=0;
    for(let i=0;i<n;i++){const X=x+dx*i,Y=y+dy*i,g=at(X,Y);if(g){if(g.ch!==w.b[i]||g.d.includes(d))return-1;cross++}else if(at(X+dy,Y+dx)||at(X-dy,Y-dx))return-1}
    const b=[Math.min(box[0],x),Math.min(box[1],y),Math.max(box[2],x+dx*(n-1)),Math.max(box[3],y+dy*(n-1))],W=b[2]-b[0]+1,H=b[3]-b[1]+1;if(W>maxW||H>maxH||!cross)return-1;return cross*30-W*H-Math.abs(W-H)};
  put(words[0],0,0,0);
  for(const w of words.slice(1)){let best=null;for(const p of P)for(let i=0;i<p.b.length;i++)for(let j=0;j<w.b.length;j++){if(p.b[i]!==w.b[j])continue;const d=1-p.d,x=p.x+(p.d?0:i)-(d?0:j),y=p.y+(p.d?i:0)-(d?j:0),s=fits(w,x,y,d);if(s>-1e3&&s!==-1&&(!best||s>best[0]))best=[s,x,y,d]}
    if(best)put(w,...best.slice(1))}
  for(const p of P){p.x-=box[0];p.y-=box[1]}
  return{P,W:box[2]-box[0]+1,H:box[3]-box[1]+1}}

/* ---------- уровень ---------- */
function make(pool,n,want,maxNew,r){
  let best=null;
  for(let q=0;q<14;q++){
    const first=pool.filter(w=>w.b.length<=n).slice(0,24),a=first[r()*Math.min(first.length,8+q)|0];if(!a)break;
    let s=cnt(a.b),W=[a],nw=a.st?0:1;const no=new Set([a.t]);
    while(W.length<want+2){let top=null;for(const w of pool){if(W.includes(w)||w.b===a.b||no.has(w.t))continue;if(!w.st&&nw>=maxNew)continue;const k=need(w.m,s);if(size(s)+k>n)continue;if(W.some(x=>c.same(x.w,w.w)))continue;const v=w.p-k*1.1+r()*2.4;if(!top||v>top[0])top=[v,w]}
      if(!top)break;const w=top[1];W.push(w);no.add(w.t);if(!w.st)nw++;s=join(s,w.m)}
    W=[W[0],...W.slice(1).sort((x,y)=>y.b.length-x.b.length)];const l=lay(W,8,7);if(l.P.length>want)l.P.length=want;
    // лишнее убрано, поэтому рамку и буквы считаем заново
    const x0=Math.min(...l.P.map(p=>p.x)),y0=Math.min(...l.P.map(p=>p.y));for(const p of l.P){p.x-=x0;p.y-=y0}
    l.W=Math.max(...l.P.map(p=>p.x+(p.d?1:p.b.length)));l.H=Math.max(...l.P.map(p=>p.y+(p.d?p.b.length:1)));
    if(!best||l.P.length>best.P.length)best=l;if(best.P.length>=want)break}
  if(!best)return null;const s=best.P.reduce((o,p)=>join(o,cnt(p.b)),{}),lt=[];for(const k in s)for(let i=0;i<s[k];i++)lt.push(k);
  for(let i=lt.length;i>1;){const j=r()*i--|0;[lt[i],lt[j]]=[lt[j],lt[i]]}
  return{P:best.P.map(({a,b,x,y,d})=>({a,b,x,y,d})),W:best.W,H:best.H,L:lt}}
// длина слов растёт, но каждый четвёртый уровень лёгкий: после трудного можно выдохнуть
function level(n){const e=n%4===3,k=n<2?4:n<8?5:n<20||e?6:7,want=n<2?3:n<6?4:n<14||e?5:6;const P=c.pool();let b=null;for(let q=k;q<8;q++){const l=make(P,q,want,q<7?2:4,Math.random);if(l&&(!b||l.P.length>b.P.length))b=l;if(b?.P.length>=Math.min(want,4))break}return b?.P.length>1?b:make(P,8,3,9,Math.random)}
const code=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};

/* ---------- экран ---------- */
function open(root,ctx,daily){R=root;c=ctx;R.style.removeProperty('--z');const g=c.g();
  if(daily){T='D'+code();if(g.day?.c!==T){const r=rnd(code());g.day={c:T,L:make(c.fixed(r),7,6,99,r),f:[],h:[],ms:0};c.save()}L=g.day}
  else{T='';if(!g.cur||g.cur.f.length>=g.cur.L.P.length){g.cur={L:level(g.lv||0),f:[],h:[],bn:[]};c.save()}L=g.cur}
  if(L.L.P.some(p=>!c.word(p.a))){if(daily)g.day=null;else g.cur=null;return open(root,ctx,daily)}
  got=[];sel=-1;busy=false;t0=Date.now();if(L.f.length>=L.L.P.length)return done(true);draw()}
const cells=p=>[...p.b].map((ch,i)=>[p.x+(p.d?0:i),p.y+(p.d?i:0),ch]);
function draw(){const g=c.g(),W=L.L.W,H=L.L.H,A=new Map(),ph=c.photo(T?code()%47:g.lv||0);
  for(const p of L.L.P)for(const[x,y,ch]of cells(p))A.set(x+','+y,ch);
  R.innerHTML=`<img class="bg" src="${ph}" alt=""><div class="gt"><button data-a="quit">Выйти</button><b>${T?'Кроссворд дня':`Уровень ${(g.lv||0)+1}`}</b><span>${g.sr>1&&!T?`без подсказок: ${g.sr}`:''}</span></div>
  <div class="gr" dir="rtl" style="--w:${W};--h:${H}">${[...A].map(([k,ch])=>{const[x,y]=k.split(',');return`<i data-k="${k}" style="grid-area:${+y+1}/${+x+1}" lang="ar"></i>`}).join('')}</div>
  <div class="cl${L.L.P.length>4?' many':''}">${L.L.P.map((p,i)=>{const w=c.word(p.a);return`<button data-i="${i}"></button>`}).join('')}</div>
  <p class="wd" lang="ar" aria-live="polite"></p>
  <div class="wh"><svg viewBox="0 0 100 100" aria-hidden="true"><polyline/></svg>${L.L.L.map((ch,i)=>`<button class="lt" lang="ar" data-n="${i}">${ch}</button>`).join('')}<button class="mx" aria-label="Перемешать буквы"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l10 10h3M17 14l3 3-3 3M4 17h3l3-3M14 10l3-3h3M17 4l3 3-3 3"/></svg></button></div>
  <button class="hi">Подсказка</button><div class="pk" hidden></div>`;
  place();fill();for(let z=1;z>.66&&R.scrollHeight>R.clientHeight+1;z-=.06)R.style.setProperty('--z',z);const w=$('.wh');w.onpointerdown=down;w.onpointermove=move;w.onpointerup=w.onpointercancel=up;
  $('.mx').onclick=()=>{if(got.length){got=[];return paint()}const o=[...L.L.L.keys()];for(let i=o.length;i>1;){const j=Math.random()*i--|0;[o[i],o[j]]=[o[j],o[i]]}L.L.L=o.map(i=>L.L.L[i]);c.buzz(8);[...R.querySelectorAll('.lt')].forEach((e,i)=>{e.textContent=L.L.L[i];e.animate([{transform:'translate(-50%,-50%) scale(.5)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:260,easing:'cubic-bezier(.2,1.6,.4,1)'})})};
  $('.hi').onclick=hint;$('.cl').onclick=e=>{const b=e.target.closest('[data-i]');if(b)clue(+b.dataset.i)}}
function place(){const n=L.L.L.length;pts=[];R.querySelectorAll('.lt').forEach((e,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=50+36*Math.cos(a),y=50+36*Math.sin(a);pts.push([x,y]);e.style.left=x+'%';e.style.top=y+'%'})}
function fill(){const S=new Set(L.h);for(const[i,p]of L.L.P.entries())if(L.f.includes(p.a))cells(p).forEach(([x,y])=>S.add(x+','+y));
  const ch=new Map();for(const p of L.L.P)for(const[x,y,q]of cells(p))ch.set(x+','+y,q);const on=new Set(sel>=0?cells(L.L.P[sel]).map(([x,y])=>x+','+y):[]);
  R.querySelectorAll('.gr i').forEach(e=>{const k=e.dataset.k,f=S.has(k);e.textContent=f?ch.get(k):'';e.className=(f?'f':'')+(on.has(k)?' o':'')});
  R.querySelectorAll('.cl button').forEach((b,i)=>{const p=L.L.P[i],w=c.word(p.a),f=L.f.includes(p.a);b.className=(f?'f':'')+(i===sel?' o':'');b.innerHTML=f?`<em lang="ar">${h(p.a)}</em><span>${h(c.short(w))}</span>`:`${c.pic(p.a)&&!c.ru()&&!(L.sh||[]).includes(p.a)?`<img src="${c.pic(p.a)}" alt="${h(c.short(w))}">`:`<span>${h(c.short(w))}</span>`}${!c.st(p.a)&&!L.pk?.includes(p.a)?'<small>новое</small>':''}`})}
/* ---------- палец ---------- */
const near=e=>{const b=$('.wh').getBoundingClientRect(),x=(e.clientX-b.left)/b.width*100,y=(e.clientY-b.top)/b.height*100;let k=-1,m=13;pts.forEach(([a,c],i)=>{const d=Math.hypot(a-x,c-y);if(d<m){m=d;k=i}});return[k,x,y]};
function down(e){if(busy||e.target.closest('.mx'))return;const[k]=near(e);if(k<0)return;e.preventDefault();try{$('.wh').setPointerCapture(e.pointerId)}catch{}drag=true;moved=false;if(got.length&&!got.tap)got=[];
  if(got.tap){if(got.at(-1)===k)got.pop();else if(!got.includes(k)){got.push(k);c.buzz(6)}got.tap=1}else{got=[k];c.buzz(6)}paint()}
function move(e){if(!drag)return;const[k,x,y]=near(e);if(k>=0&&k!==got.at(-1)){if(!moved&&got.tap){got=[got.at(-1)]}moved=true;if(got.at(-2)===k)got.pop();else if(!got.includes(k)){got.push(k);c.buzz(6)}}paint(moved?[x,y]:null)}
function up(){if(!drag)return;drag=false;if(!moved){got.tap=1;paint();return check(true)}check(false)}
function paint(p){const l=$('polyline');if(!l)return;l.setAttribute('points',[...got.map(i=>pts[i]),...(p&&got.length?[p]:[])].map(q=>q.map(v=>v.toFixed(1)).join()).join(' '));
  R.querySelectorAll('.lt').forEach((e,i)=>e.classList.toggle('on',got.includes(i)));const w=$('.wd');w.className='wd';w.textContent=got.map(i=>L.L.L[i]).join('')}
function check(tap){const s=got.map(i=>L.L.L[i]).join('');if(s.length<2){if(!tap){got=[];paint()}return}
  const i=L.L.P.findIndex(p=>p.b===s);
  if(i>=0&&!L.f.includes(L.L.P[i].a))return hit(i);
  const x=s.length>2&&c.dict(s);if(tap&&!x&&s.length<L.L.L.length)return;
  if(i>=0)return back('Уже найдено','',i);
  if(x){L.bn||=[];if(L.bn.includes(s))return back('Уже найдено');L.bn.push(s);c.xp(5);c.save();c.buzz(20);return back(`${x.a}  ${c.short(x)}`,'bn')}
  back('','no')}
function back(t,cl='',i=-1){const w=$('.wd');got=[];paint();w.className='wd '+cl;w.textContent=t;if(cl==='no'){$('.wh').animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:220});c.buzz(35)}
  if(i>=0){sel=i;fill()}clearTimeout(idle);idle=setTimeout(()=>{if(R.isConnected&&!got.length&&w.isConnected){w.textContent='';w.className='wd'}},1700)}
// слово найдено: буквы летят из круга в свои клетки
function hit(i){const p=L.L.P[i],w=c.word(p.a),from=got.map(k=>R.querySelectorAll('.lt')[k].getBoundingClientRect()),cs=cells(p);busy=true;c.buzz([15,30,25]);const peek=L.pk?.includes(p.a);
  L.f.push(p.a);c.found(w,!peek&&!cs.some(([x,y])=>L.h.includes(x+','+y)));c.save();got=[];paint();sel=-1;const o=$('.wd');o.className='wd ok';o.innerHTML=`<b>${h(p.a)}</b> <span>${h(c.short(w))}</span>`;c.say(p.a);
  cs.forEach(([x,y,ch],k)=>{const e=R.querySelector(`.gr [data-k="${x},${y}"]`),b=e.getBoundingClientRect(),f=document.createElement('i');f.className='fly';f.lang='ar';f.textContent=ch;f.style.cssText=`left:${from[k].left+from[k].width/2}px;top:${from[k].top+from[k].height/2}px`;R.append(f);
    f.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(calc(-50% + ${b.left+b.width/2-from[k].left-from[k].width/2}px),calc(-50% + ${b.top+b.height/2-from[k].top-from[k].height/2}px)) scale(.8)`}],{duration:380,delay:k*45,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'}).onfinish=()=>{f.remove();if(!e.isConnected)return;e.textContent=ch;e.className='f';e.animate([{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:240,easing:'cubic-bezier(.2,1.6,.4,1)'});
      if(k===cs.length-1){busy=false;fill();if(L.f.length>=L.L.P.length){busy=true;const root=R;setTimeout(()=>root.isConnected&&done(),750)}}}})}
// новое слово можно посмотреть и сразу собрать по памяти; знакомое подсвечивает клетки
function clue(i){const p=L.L.P[i],w=c.word(p.a);(L.sh||=[]).includes(p.a)||L.sh.push(p.a);sel=i;fill();if(L.f.includes(p.a))return c.say(p.a);if(c.st(p.a)&&!L.pk?.includes(p.a))return;show(p,w)}
function show(p,w){(L.pk||=[]).includes(p.a)||L.pk.push(p.a);c.save();const e=$('.pk');e.innerHTML=`<div>${c.img(p.a)?`<img src="${c.img(p.a)}" alt="">`:''}<b lang="ar">${h(p.a)}</b><span>${h(w.r)}</span><small>Запомни и собери из букв</small></div>`;e.hidden=false;c.say(p.a);const f=()=>{e.hidden=true};e.onclick=f;clearTimeout(show.t);show.t=setTimeout(f,2600)}
function hint(){if(busy)return;let i=sel>=0&&!L.f.includes(L.L.P[sel].a)?sel:L.L.P.findIndex(p=>!L.f.includes(p.a));if(i<0)return;const p=L.L.P[i];sel=i;L.hn=1;
  const full=new Set(L.h);for(const q of L.L.P)if(L.f.includes(q.a))cells(q).forEach(([x,y])=>full.add(x+','+y));const k=cells(p).map(([x,y])=>x+','+y).filter(k=>!full.has(k));
  if(k.length>1){L.h.push(k[0]);c.buzz(12);c.save();fill()}else show(p,c.word(p.a))}
/* ---------- уровень пройден: фотография открывается, слово показывает себя в Коране ---------- */
function done(old){const g=c.g(),d=!!T;if(!old){if(d){L.ms=(L.ms||0)+Date.now()-t0;g.ds=g.dl===prev()?(g.ds||0)+1:1;g.dl=code();c.xp(40)}else{g.lv=(g.lv||0)+1;g.sr=L.hn?0:(g.sr||0)+1;g.sm=Math.max(g.sm||0,g.sr);c.xp(20)}c.save()}
  const ws=L.L.P.map(p=>c.word(p.a)),ay=c.ayah(ws),ph=c.photo(d?code()%47:(g.lv||1)-1);
  R.innerHTML=`<img class="bg on" src="${ph}" alt=""><div class="gt"><button data-a="quit">Выйти</button></div><div class="dn"><h2>${d?'Кроссворд дня собран':`Уровень ${g.lv} пройден`}</h2>
  <p>${d?`Время: ${tm(L.ms)}${g.ds>1?`, дней подряд: ${g.ds}`:''}. Новый завтра.`:g.sr>1?`Без подсказок подряд: ${g.sr}`:''}</p>
  <div class="ls">${ws.map(w=>`<button data-a="word" data-w="${h(w.a)}"><em lang="ar">${h(w.a)}</em>${h(c.short(w))}</button>`).join('')}</div>${ay}
  <div class="row">${d?'<button data-s>Поделиться</button>':''}<button class="go wide" data-n>${d?'Готово':'Следующий уровень'}</button></div></div>`;
  if(!old)c.buzz([20,40,20,40,60]);$('[data-n]').onclick=()=>d?c.quit():open(R,c);const s=$('[data-s]');if(s)s.onclick=()=>c.share(`«Вязь», кроссворд дня ${String(code()).replace(/(\d{4})(\d\d)(\d\d)/,'$3.$2')}: собран за ${tm(L.ms)}. А ты быстрее?`,s)}
const tm=ms=>{const s=Math.round((ms||0)/1000);return(s/60|0)+':'+String(s%60).padStart(2,'0')},prev=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
return{open,make,level:(ctx,n)=>{c=ctx;return level(n)},daily:(ctx,k)=>{c=ctx;const r=rnd(k);return make(c.fixed(r),7,6,99,r)},code,pause(){if(T&&L&&L.f.length<L.L.P.length){L.ms=(L.ms||0)+Date.now()-t0;t0=Date.now()}}}})();
