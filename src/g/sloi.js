/* «Слои»: завал плиток. Берёшь открытые, слово и его перевод сгорают парой, полка на пять мест.
   Расклад строится разбором с конца, поэтому пройти можно каждый уровень. */
window.Sloi=(()=>{
let c,R,L,busy=0,last=0,combo=0;
const CAP=5,$=s=>R.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const over=(u,t)=>u.l>t.l&&Math.abs(u.x-t.x)<2&&Math.abs(u.y-t.y)<2;
const opened=T=>T.filter(t=>!t.g&&!T.some(u=>!u.g&&over(u,t)));

/* ---------- расклад ---------- */
function board(n){const T=[],D=(x,y,W,H)=>Math.abs(x-(W-1)/2)*1.1+Math.abs(y-(H-1)/2)+Math.random()*1.3;
  for(let l=0;T.length<n&&l<14;l++){const o=l%2,W=4-o,H=5-o,cells=[];for(let y=0;y<H;y++)for(let x=0;x<W/2;x++)cells.push([x,y]);
    // слой симметричный: выглядит узором, а не кучей
    for(const[x,y]of cells.sort((a,b)=>D(...a,W,H)-D(...b,W,H)).slice(0,Math.max(2,Math.min(Math.ceil(cells.length*(l?.8:1)),Math.ceil((n-T.length)*(l?.36:.24)))))){const p=[[x,y]];if(W-1-x!==x)p.push([W-1-x,y]);for(const[X,Y]of p)T.push({x:X*2+o,y:Y*2+o,l})}}
  T.length=n;return T}
function make(words,pairs,hard){const T=board(pairs*2),bag=[];while(bag.length<pairs)bag.push(...shuf(words).slice(0,pairs-bag.length));const w=[];
  const D=T.map(t=>({...t}));for(let k=0;k<D.length;k++){const f=opened(D),i=D.indexOf(f[Math.random()*f.length|0]);const left=D.length-k;let q;
    if(w.length&&(w.length>=hard||w.length>=left||!bag.length||Math.random()<.42))q=w.splice(Math.random()*w.length|0,1)[0];else{const a=bag.pop(),r=Math.random()<.5?1:0;q=[a,r];w.push([a,1-r])}
    T[i].a=q[0];T[i].r=q[1];D[i].g=1}
  return T}
const plan=n=>{const e=n>3&&n%5===4;return{k:Math.min(16,5+(n*.6|0)),pairs:e?12:Math.min(36,8+n*2),hard:n<2?2:n<8||e?3:4}};
function level(ctx,n){c=ctx;const p=plan(n),ws=c.few(p.k,n?2:3);return{T:make(ws.map(w=>w.a),p.pairs,p.hard),W:ws.map(w=>w.a),nw:ws.filter(w=>!c.st(w.a)).map(w=>w.a),tr:[],un:3,hi:3,sh:1,sv:1,bad:[],ok:[]}}

/* ---------- экран ---------- */
function open(root,ctx){R=root;c=ctx;const g=c.g();if(!g.sc||g.sc.W.some(a=>!c.word(a))||!g.sc.T.some(t=>!t.g)){g.sc=level(c,g.sl||0);c.save()}L=g.sc;busy=0;combo=0;draw();if(L.nw.length&&!L.seen)intro();else if(L.tr.length>=CAP)lose()}
const isP=t=>t.r&&!c.ru()&&c.pic(t.a)&&!L.W.some(a=>c.pic(a)&&c.clash(a,t.a)),txt=t=>isP(t)?`<img src="${c.pic(t.a)}" alt="${h(c.short(c.word(t.a)))}">`:t.r?h(c.short(c.word(t.a))):h(t.a),cls=t=>t.r?isP(t)?'ru ph':'ru':'ar',fs=t=>{const s=t.r?c.short(c.word(t.a)):t.a.replace(/[\u064b-\u0652\u0670]/g,''),m=Math.max(...s.split(' ').map(x=>x.length));return t.r?m>10?11.5:m>8?13:m>6||s.length>13?14.5:16:s.length>7?19:s.length>5?23:27};
function draw(){const g=c.g(),H=Math.max(...L.T.map(t=>t.y))+2;
  R.innerHTML=`<img class="bg" src="${c.photo((g.sl||0)+20)}" alt=""><div class="gt"><button data-a="quit">Выйти</button><b>Уровень ${(g.sl||0)+1}</b><span class="lf"></span></div>
  <div class="bd" style="--h:${H}">${L.T.map((t,i)=>`<button data-i="${i}" lang="${t.r?'ru':'ar'}" class="t ${cls(t)}" style="left:${t.x*12.5}%;top:${t.y/H*100}%;z-index:${t.l+1};font-size:${fs(t)}px" ${t.g?'hidden':''}><span>${txt(t)}</span></button>`).join('')}</div>
  <p class="wd" aria-live="polite"></p><div class="tr">${Array.from({length:CAP},(_,i)=>`<i data-s="${i}"></i>`).join('')}</div>
  <div class="tl"><button data-t="un"></button><button data-t="hi"></button><button data-t="sh"></button></div><div class="pk" hidden></div>`;
  $('.bd').onclick=e=>{const b=e.target.closest('.t');if(b)take(+b.dataset.i,b)};$('.tl').onclick=e=>{const b=e.target.closest('button');if(b)({un:undo,hi:hint,sh:mix})[b.dataset.t]()};paint()}
function paint(){const O=new Set(opened(L.T));R.querySelectorAll('.t').forEach(b=>{const t=L.T[b.dataset.i];b.hidden=!!t.g;b.classList.toggle('cv',!O.has(t))});
  R.querySelectorAll('.tr i').forEach((e,i)=>{const t=L.T[L.tr[i]];e.className=t?cls(t):'';e.style.fontSize=t?Math.min(fs(t),22)*.94+'px':'';e.innerHTML=t?`<span>${txt(t)}</span>`:''});$('.tr').classList.toggle('hot',L.tr.length>=CAP-1);
  $('.lf').textContent='Осталось: '+L.T.filter(t=>!t.g).length;const T=(k,n,d)=>{const b=$(`[data-t=${k}]`);b.textContent=`${n}: ${L[k]}`;b.disabled=!L[k]||d};T('un','Вернуть',!L.tr.length);T('hi','Пара');T('sh','Смешать')}
function take(i,b){const t=L.T[i];if(busy||t.g||L.tr.length>=CAP)return;if(b.classList.contains('cv')){b.animate([{transform:'translateX(0)'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:180});return}
  const m=L.tr.findIndex(j=>L.T[j].a===t.a&&L.T[j].r!==t.r),to=m>=0?m:L.tr.length,A=b.getBoundingClientRect(),B=R.querySelector(`.tr [data-s="${to}"]`).getBoundingClientRect();
  t.g=1;L.tr.push(i);c.buzz(8);const f=b.cloneNode(true);f.className='t fly '+cls(t);f.style.cssText=`left:${A.left}px;top:${A.top}px;width:${A.width}px;height:${A.height}px;font-size:${b.style.fontSize}`;R.append(f);
  if(m>=0){const j=L.tr[m];L.tr=L.tr.filter(x=>x!==i&&x!==j);const now=Date.now();combo=now-last<4500?combo+1:1;last=now;if(!L.ok.includes(t.a))L.ok.push(t.a);c.xp(Math.min(combo,5))}
  busy=1;c.save();const O=new Set(opened(L.T));R.querySelectorAll('.bd .t').forEach(e=>{const x=L.T[e.dataset.i];e.hidden=!!x.g;e.classList.toggle('cv',!O.has(x))});
  f.animate([{transform:'none'},{transform:`translate(${B.left+B.width/2-A.left-A.width/2}px,${B.top+B.height/2-A.top-A.height/2}px) scale(${B.width/A.width})`}],{duration:210,easing:'cubic-bezier(.3,0,.2,1)',fill:'forwards'}).onfinish=()=>{f.remove();busy=0;if(!R.isConnected||!$('.tr'))return;
    if(m>=0)burn(t,B);paint();if(!L.T.some(t=>!t.g))return void setTimeout(done,650);if(L.tr.length>=CAP)lose()}}
function burn(t,B){const w=c.word(t.a),o=$('.wd');c.buzz([12,20,18]);c.say(t.a);o.innerHTML=`<b lang="ar">${h(t.a)}</b> <span>${h(c.short(w))}</span>${combo>1?`<em>×${combo}</em>`:''}`;o.animate([{transform:'scale(.7)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:220,easing:'cubic-bezier(.2,1.6,.4,1)'});
  for(let k=0;k<9;k++){const s=document.createElement('u'),a=k*.7+Math.random(),d=34+Math.random()*34;s.style.cssText=`left:${B.left+B.width/2}px;top:${B.top+B.height/2}px`;R.append(s);s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.2)`,opacity:0}],{duration:460,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}}
/* ---------- помощь ---------- */
function undo(){if(busy||!L.un||!L.tr.length)return;L.un--;L.T[L.tr.pop()].g=0;c.save();paint()}
function hint(){if(busy||!L.hi)return;const O=opened(L.T),ix=t=>L.T.indexOf(t);let p=null;
  for(const j of L.tr){const x=O.find(t=>t.a===L.T[j].a&&t.r!==L.T[j].r);if(x){p=[x];break}}
  if(!p)for(const t of O){const x=O.find(u=>u.a===t.a&&u.r!==t.r);if(x&&L.tr.length+2<=CAP){p=[t,x];break}}
  if(!p){$('.wd').textContent='Открытой пары сейчас нет';return}
  L.hi--;if(!L.bad.includes(p[0].a))L.bad.push(p[0].a);c.save();paint();for(const t of p)R.querySelector(`.bd [data-i="${ix(t)}"]`).animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:420,iterations:3})}
// смешать: надписи меняются местами так, чтобы расклад снова точно разбирался вместе с полкой
function mix(){if(busy||!L.sh)return;L.sh--;relay();c.save();draw()}
function relay(){const I=L.T.map((t,i)=>i).filter(i=>!L.T[i].g),bag={};for(const i of I){const t=L.T[i];(bag[t.a]||=[0,0])[t.r]++}
  const w=[];for(const j of L.tr){const t=L.T[j];w.push([t.a,1-t.r]);bag[t.a][1-t.r]--}
  const ps=shuf(Object.entries(bag).flatMap(([a,[x]])=>Array(Math.max(0,x)).fill(a))),D=L.T.map(t=>({...t})),lim=Math.max(2,Math.min(3,CAP-1));
  for(let k=I.length;k;k--){const f=opened(D),i=D.indexOf(f[Math.random()*f.length|0]);let q;if(w.length&&(w.length>=lim||!ps.length||Math.random()<.5))q=w.splice(0,1)[0];else{const a=ps.pop(),r=Math.random()<.5?1:0;q=[a,r];w.push([a,1-r])}L.T[i].a=q[0];L.T[i].r=q[1];D[i].g=1}}
function intro(){L.seen=1;c.save();const e=$('.pk');e.innerHTML=`<div>${L.nw.map(a=>`${c.img(a)?`<img src="${c.img(a)}" alt="">`:''}<b lang="ar">${h(a)}</b><span>${h(c.short(c.word(a)))}</span>`).join('')}<small>${(c.g().sl||0)?'Новые слова этого уровня':'Собирай пары: слово и его картинка или перевод. Полка на пять плиток, не дай ей заполниться.'}</small><button class="go">Играть</button></div>`;e.hidden=false;e.onclick=x=>{if(x.target.closest('.go')||x.target===e)e.hidden=true}}
// полка полна: один раз за уровень можно спастись, вспомнив слово
function lose(){const e=$('.pk'),g=c.g();c.buzz(60);combo=0;for(const j of L.tr)if(!L.bad.includes(L.T[j].a))L.bad.push(L.T[j].a);
  const again=`<button data-r>Начать уровень заново</button>`;
  if(L.sv){const w=c.word(L.T[L.tr[Math.random()*L.tr.length|0]].a),o=c.opts(w);e.innerHTML=`<div><h2>Полка заполнена</h2><small>Вспомни слово, и три плитки вернутся в завал</small><b lang="ar">${h(w.a)}</b><div class="op">${o.map(x=>`<button data-o="${h(x)}">${h(x)}</button>`).join('')}</div></div>`;
    e.onclick=x=>{const b=x.target.closest('[data-o]');if(!b||e.dataset.k)return;const ok=b.dataset.o===w.r;L.sv=0;e.dataset.k=1;b.classList.add(ok?'ok':'no');[...e.querySelectorAll('[data-o]')].find(y=>y.dataset.o===w.r).classList.add('ok');c.buzz(ok?[15,30,25]:60);if(ok)c.xp(10);
      if(ok){for(let k=0;k<3;k++)L.T[L.tr.pop()].g=0;relay()}else c.miss(w);c.save();setTimeout(()=>{if(!e.isConnected)return;delete e.dataset.k;if(ok){e.hidden=true;draw()}else end()},ok?800:1500)}}
  else end();e.hidden=false;
  function end(){const left=L.T.filter(t=>!t.g).length,ws=[...new Set(L.tr.map(j=>L.T[j].a))].map(c.word);e.innerHTML=`<div><h2>Осталось плиток: ${left}</h2><div class="ls">${ws.map(w=>`<p><em lang="ar">${h(w.a)}</em>${h(c.short(w))}</p>`).join('')}</div>${again.replace('<button','<button class="go"')}</div>`;e.onclick=x=>{if(x.target.closest('[data-r]')){const W=L.W,p=plan(g.sl||0);g.sc={...L,T:make(W,p.pairs,p.hard),tr:[],un:3,hi:3,sh:1,sv:1,ok:[],seen:1};c.save();open(R,c)}}}}
function done(){if(!R.isConnected)return;const g=c.g(),l=L,ws=l.W.filter(a=>l.ok.includes(a)).map(c.word),clean=!l.bad.length;for(const w of ws)c.found(w,!l.bad.includes(w.a));g.sl=(g.sl||0)+1;g.sc=null;c.xp(20);c.save();c.buzz([20,40,20,40,60]);
  R.innerHTML=`<img class="bg on" src="${c.photo(g.sl+19)}" alt=""><div class="gt"><button data-a="quit">Выйти</button></div><div class="dn"><h2>Уровень ${g.sl} пройден</h2><p>${clean?'Чисто, без подсказок.':''}</p><div class="ls">${ws.map(w=>`<button data-a="word" data-w="${h(w.a)}"><em lang="ar">${h(w.a)}</em>${h(c.short(w))}</button>`).join('')}</div>${c.ayah(ws)}<div class="row"><button class="go wide" data-n>Следующий уровень</button></div></div>`;$('[data-n]').onclick=()=>open(R,c)}
return{open,level,make,opened,plan,CAP}})();
