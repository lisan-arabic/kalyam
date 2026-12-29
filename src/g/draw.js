/* «Нарисуй и угадай»: рисующий ведёт свой раунд (слово, время, линии), остальные угадывают.
   Очки каждый считает сам из общих отметок. В одиночку рисуют люди из набора Quick Draw (Google, CC BY 4.0). */
(()=>{
const D=window.Party,{P,h,$,$$}=D,N=720;let c,B=null,r=0,ph='',t0=0,tm=0,W=null,typ='',ch=[],qu=[],got=new Map(),nx=0,tool='pen',col='#16323a',wd=8,feed=[],seenM={},lag=0,opts=[],off=0,res=null,Z={s:1,x:0,y:0},anim=0,near='',DO=null,ndT=0,rsT={},score=0,sr=[],hist=0,done1=0,msgN=0,lastG=0;
const COL='#16323a #5b6b70 #a9b6b8 #ffffff #c62f2f #f0625d #f7a6a0 #d9691e #f09a4a #f3c77a #e8d9b5 #8a5a34 #1f7a3f #4fb36a #a6d98f #0b626a #2aa7a0 #9fdcd6 #1557c9 #5aa0f2 #b3d6fb #5b3aa8 #a07be0 #d768a8'.split(' ');
const IC={pen:'M4 20l1-4L16 5l3 3L8 19z',br:'M5 19c3 1 5 0 5-3l8-10 1 1-9 9M5 19c0-3 1-4 5-3',er:'M5 15l8-9 6 5-7 8H9zM4 20h16',fill:'M5 13l7-8 7 7-7 7zM12 5V2M20 15c2 3 1 5 0 5s-2-2 0-5z',l:'M5 19L19 5',o:'M12 4a8 8 0 100 16 8 8 0 000-16z',q:'M4 6h16v12H4z',un:'M9 7L4 12l5 5M4 12h10a5 5 0 010 10',re:'M15 7l5 5-5 5M20 12H10a5 5 0 000 10',cl:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const TN={pen:'Карандаш',br:'Кисть',er:'Ластик',fill:'Заливка',l:'Линия',o:'Круг',q:'Прямоугольник'};

/* ---------- холст: одинаковые действия дают одинаковый рисунок ---------- */
class Board{
  constructor(){this.b=document.createElement('canvas');this.b.width=this.b.height=N;this.x=this.b.getContext('2d',{willReadFrequently:true});this.reset()}
  reset(){this.ops=[];this.re=[];this.cur=null;this.x.fillStyle='#fff';this.x.fillRect(0,0,N,N)}
  static paint(x,o){x.save();x.lineCap=x.lineJoin='round';x.strokeStyle=o.c;x.lineWidth=o.w;if(o.k==='b')x.globalAlpha=.45;x.beginPath();const p=o.p;
    if(o.k==='o'){const[a,b,d,e]=p;x.ellipse((a+d)/2,(b+e)/2,Math.abs(d-a)/2,Math.abs(e-b)/2,0,0,7)}else if(o.k==='q')x.rect(Math.min(p[0],p[2]),Math.min(p[1],p[3]),Math.abs(p[2]-p[0]),Math.abs(p[3]-p[1]));
    else if(o.k==='l'){x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3])}
    else{x.moveTo(p[0],p[1]);if(p.length<4)x.lineTo(p[0]+.1,p[1]);for(let i=2;i<p.length-2;i+=2)x.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);if(p.length>3)x.lineTo(p[p.length-2],p[p.length-1])}x.stroke();x.restore()}
  fill(o){const I=this.x.getImageData(0,0,N,N),d=new Uint32Array(I.data.buffer),n=parseInt(o.c.slice(1),16),C=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0,[X,Y]=o.p,S=d[Y*N+X],near=v=>{const q=(a,b)=>Math.abs((v>>>a&255)-(S>>>a&255));return q(0)+q(8)+q(16)<90};if(S===C)return;
    const m=new Uint8Array(N*N),st=[Y*N+X];while(st.length){let i=st.pop();const y=i/N|0;while(i>=y*N&&!m[i]&&near(d[i]))i--;i++;let u=0,w=0;while(i<(y+1)*N&&!m[i]&&near(d[i])){m[i]=1;if(y){const a=!m[i-N]&&near(d[i-N]);if(a&&!u)st.push(i-N);u=a}if(y<N-1){const a=!m[i+N]&&near(d[i+N]);if(a&&!w)st.push(i+N);w=a}i++}}
    for(let i=0;i<m.length;i++)if(m[i]){d[i]=C;if(i%N)d[i-1]=m[i-1]?d[i-1]:C;if(i%N<N-1&&!m[i+1])d[i+1]=C;if(i>=N&&!m[i-N])d[i-N]=C;if(i<N*N-N&&!m[i+N])d[i+N]=C}this.x.putImageData(I,0,0)}
  put(o){if(o.k==='c'){this.x.fillStyle='#fff';this.x.fillRect(0,0,N,N)}else if(o.k==='f')this.fill(o);else Board.paint(this.x,o)}
  again(){this.x.fillStyle='#fff';this.x.fillRect(0,0,N,N);const i=this.ops.map(o=>o.k).lastIndexOf('c');for(const o of this.ops.slice(i+1))this.put(o)}
  /** Действия: n начать линию, p продолжить, x закончить, a готовая фигура, u отменить, v вернуть. Чужим данным не верим. */
  act(a){const n=v=>Math.max(-40,Math.min(N+40,Math.round(+v)||0)),op=o=>{const k=String(o?.k);if(!'sblqofc'.includes(k)||k.length!==1)return null;const p=(Array.isArray(o.p)?o.p:[]).slice(0,80).map(n);if(k!=='c'&&p.length<2||'lqo'.includes(k)&&p.length<4)return null;if(k==='f'){p[0]=Math.max(0,Math.min(N-1,p[0]));p[1]=Math.max(0,Math.min(N-1,p[1]))}return{k,c:/^#[0-9a-f]{6}$/.test(o.c)?o.c:'#16323a',w:Math.max(1,Math.min(60,+o.w||6)),p}};
    const[k,v]=a||[];if(this.ops.length>3000)return;
    if(k==='n'){this.end();this.cur=op(v)}else if(k==='p'){if(this.cur&&Array.isArray(v)&&this.cur.p.length<6000)this.cur.p.push(...v.slice(0,400).map(n))}else if(k==='x')this.end();
    else if(k==='a'){this.end();const o=op(v);if(o){this.ops.push(o);this.re=[];this.put(o)}}else if(k==='u'){this.end();const o=this.ops.pop();if(o){this.re.push(o);this.again()}}else if(k==='v'){const o=this.re.pop();if(o){this.ops.push(o);this.put(o)}}}
  end(){if(this.cur){this.ops.push(this.cur);this.re=[];this.put(this.cur);this.cur=null}}
  show(cv,pre){const x=cv?.getContext('2d');if(!x)return;x.drawImage(this.b,0,0);for(const o of[this.cur,pre])if(o)Board.paint(x,o)}}

/* ---------- слова ---------- */
const DR=new Set('مسجد سجادة ستارة مرآة خزانة ثلاجة سمك دجاج جمل خروف قط هرة طير حوت دلفين حمامة خيل بعير عسل لحم جبن بيض أرز تمر تين ملح سكر شاي عصير حليب لبن ماء صابون مائدة مطعم مدرسة مصنع صيدلية سوق دكان صحيفة مجلة دفتر لوحة مئذنة مطار جزيرة صحراء غابة نافذة قلب لسان إصبع رجل عظم شرطة جندي نجار خباز ثوب درع هدية جائزة ميدالية ذهب برميل بطارية خلاط مكنسة_كهربائية عربة صندوق بئر حقل موج ثمرة قوس مربع مال دينار تذكرة غرفة مطبخ شقة حمام ملابس صيف شتاء ربيع خريف ريح سماء ليل صباح قرية مدينة طريق شارع مكتبة عمارة متحف مزرعة عيد طبيب مريض دواء طفل نوم سباحة سفر خياطة طبخ معجم قاموس دفء دخان فسيلة سطح ذباب حاوية خبز سلطة خضار بصل طماطم خيار عطر فضة ملك جيش سلاح سجن شاشة نص ضيف طباخ دلو'.split(' ').map(x=>x.replace('_',' ')));
const dw=w=>DO?.[w.a],RU={'سَاعَة':'часы'},ru=w=>RU[w.a]||c.short(w),canD=w=>!w.v&&!c.sac(w)&&(dw(w)||DR.has(c.bare(w.a)));
// фразы собираются из слов выбранных тем: предмет, предлог, место
const TH={'كتاب':'книга','قلم':'ручка','كوب':'стакан','هاتف':'телефон','حقيبة':'сумка','مفتاح':'ключ','نظارة':'очки','رسالة':'письмо','مصباح':'лампа','كرة':'мяч','صندوق':'ящик','هدية':'подарок'},PL={'طاولة':['столе','столом','столом'],'كرسي':['стуле','стулом','стулом'],'سرير':['кровати','кроватью','кроватью'],'أريكة':['диване','диваном','диваном'],'سيارة':['машине','машиной','машиной'],'شجرة':['дереве','деревом','деревом'],'سجادة':['ковре','ковром','ковром']},PR=[['عَلَى','на'],['تَحْتَ','под'],['أَمَامَ','перед']];
const alM=(a,e)=>{a=a.normalize('NFC');return'تثدذرزسشصضطظلن'.includes(a[0])?'ال'+a[0]+'\u0651'+a.slice(1)+e:'الْ'+a+e};
const phrases=L=>{const T=L.filter(w=>TH[c.bare(w.a)]),F=L.filter(w=>PL[c.bare(w.a)]);return T.flatMap(t=>F.flatMap(f=>PR.map((p,i)=>({a:`${alM(t.a,'\u064f')} ${p[0]} ${alM(f.a,'\u0650')}`,r:`${TH[c.bare(t.a)]} ${p[1]} ${PL[c.bare(f.a)][i]}`,fr:1}))))};
const pool=()=>{const L=P.g.o.ws.map(c.at).filter(Boolean);return P.o.fr&&!P.solo?c.shuf(phrases(L),c.rnd(P.g.s)):L};
const item=i=>pool()[i]||null;

/* ---------- раунды ---------- */
const order=()=>P.g.st,who=(n=r)=>P.solo?null:order()[n%order().length],mineR=()=>who()===c.net.id(),total=()=>P.solo?Math.min(10,pool().length):order().length*P.o.rn,dur=()=>P.o.s*1000;
const inn=()=>P.solo||P.g.st.includes(c.net.id()),drawer=()=>D.crew().find(p=>p.id===who()),guess=()=>D.crew().filter(p=>p.id!==who()&&p.y&&!p.y.q);
const gsOf=(p,n)=>+(Array.isArray(p.y?.gs)?p.y.gs[n]:0)||0,PTS=[100,80,60];
/** Очки всех за n раундов. Чистая функция общих отметок. */
function points(C,st,n){const S=Object.fromEntries(st.map(id=>[id,0]));for(let k=0;k<n;k++){const d=st[k%st.length],dp=C.find(p=>p.id===d);if((Array.isArray(dp?.y?.bad)?dp.y.bad:[]).includes(k))continue;const G=C.filter(p=>p.id!==d&&gsOf(p,k)>0).sort((a,b)=>gsOf(a,k)-gsOf(b,k)||(a.id<b.id?-1:1));
    G.forEach((p,i)=>S[p.id]+=(PTS[i]||40)+((p.y.gh||[])[k]?10:0));if(d in S)S[d]+=G.length*20+(G.length&&G.length>=C.filter(p=>p.id!==d&&p.y&&!p.y.q).length?30:0)}return S}
const teamOf=id=>order().indexOf(id)%2;
function start(p,back){c=D.ctx();clearInterval(tm);cancelAnimationFrame(anim);B||=new Board();r=0;feed=[];seenM={};score=0;sr=[];off=0;res=null;msgN=0;opts=[];
  if(!P.solo){if(inn())P.y={...P.y,r:0,gs:P.y.gs||[],gh:P.y.gh||[],bad:P.y.bad||[]};if(back||!inn())r=Math.max(0,inn()?+p.y.r||0:0,...D.mates().map(p=>+p.y?.r||0));if(back&&mineR()&&P.y.r===r&&P.y.ph&&P.y.ph!=='pick'){clearRound();W=item(P.y.w);ph='draw';t0=Date.now();tm=setInterval(tickr,200);return over()}}
  enter();if(back&&!P.solo&&gsOf({y:P.y},r))done1=1;tm=setInterval(tickr,200)}
function enter(){clearRound();if(r>=total())return finish();ph=P.solo?'draw':'pick';t0=Date.now();
  if(P.solo){W=item(r);sketch();c.buzz(12)}else if(mineR()){const L=pool(),n=L.length;opts=[0,1,2].map(k=>(r*3+k)%n).filter((x,i,a)=>a.indexOf(x)===i);set({ph:'pick',w:-1,e:0,ck:0})}else set({ph:'see'});D.paint()}
const clearRound=()=>{cancelAnimationFrame(anim);B.reset();W=null;typ='';near='';ch=[];qu=[];got=new Map();nx=0;Z={s:1,x:0,y:0};off=0;done1=0;tool='pen'};
const set=o=>{if(!inn()||P.solo)return;P.y={...P.y,r,...o};D.put(true);D.mark()};
function choose(i){if(ph!=='pick'||!mineR())return;W=item(i);ph='draw';t0=Date.now();set({ph:'draw',w:i,e:0});D.paint()}
function over(bad){if(ph==='end')return;ph='end';t0=Date.now();flush();if(mineR()){const y={ph:'end',e:Date.now()-t0};if(bad)y.bad=[...(P.y.bad||[]),r];set(y);if(guess().some(p=>gsOf(p,r)))c.gx(15)}else if(W?.a&&!W.fr&&inn()&&!done1)c.learn(W,false);
  D.paint();if(P.o.au&&W&&!P.solo)c.say(W.a)}
function tickr(){if(!D.alive()||P.ph!=='play')return;const e=Date.now()-t0;if(P.solo)return soloTick(e);
  const d=drawer(),M=D.crew().filter(p=>!p.me&&p.on&&p.y),far=Math.max(0,...M.map(p=>+p.y.r||0));if(far>r&&(ph==='end'&&e>1500||far>r+1||ph!=='end'&&!mineR()&&(+d?.y?.r||0)>r)){r=far;return enter()}
  if(mineR()){if(ph==='pick'&&e>P.o.pk*1000)choose(opts[Math.random()*opts.length|0]);
    else if(ph==='draw'){P.y.e=e;const G=guess().filter(p=>p.on);const rp=G.filter(p=>+p.y.rp===r+1).length;if(rp*2>G.length)return over(1);if(e>dur()||G.length&&G.every(p=>gsOf(p,r)))return over();if(e-hist>4000){hist=e;D.put()}flush()}}
  else if(ph!=='end'){const y=d?.y;
    if(!d||!d.on||!y||y.q){off||=Date.now();if(Date.now()-off>9000){ph='end';t0=Date.now();res='skip';D.paint();return}}else off=0;
    if(y&&+y.r===r){if(ph==='pick'&&(y.ph==='draw'||y.ph==='end')){W=item(+y.w);ph='draw';t0=Date.now()-(+y.e||0);D.paint()}if(y.ph==='end'&&ph==='draw')return over()}
    if(ph==='pick'&&e>(P.o.pk+20)*1000||ph==='draw'&&e>dur()+15000)return over();need(y)}
  if(ph==='end'&&e>(res==='skip'?2500:8000)){res=null;r++;return enter()}
  soft(e)}
function soloTick(e){if(ph==='draw'&&e>dur())return soloEnd(false);soft(e)}
function soloEnd(ok){const pt=ok?Math.max(40,Math.round(100-60*(Date.now()-t0)/dur())):0;score+=pt;sr.push([W,ok,pt]);c.learn(W,ok);if(ok)c.gx(10);ph='end';cancelAnimationFrame(anim);for(const s of dw(W)[r%dw(W).length].slice(B.ops.length+(B.cur?1:0)))B.act(['a',stroke(s)]);B.end();D.paint();if(P.o.au)c.say(W.a);if(ok)D.spark(innerWidth/2,innerHeight*.35,18)}
const stroke=s=>({k:'s',c:'#16323a',w:9,p:s.map((v,i)=>Math.round(60+v*2.35))});
function sketch(){const G=dw(W)[r%dw(W).length],n=G.reduce((x,s)=>x+s.length/2,0),step=Math.min(150,dur()*.5/n);let si=0,k=0,last=performance.now(),acc=0;const f=t=>{if(!D.alive()||ph!=='draw')return;acc+=t-last;last=t;while(acc>step&&si<G.length){acc-=step;const s=stroke(G[si]).p;if(!k)B.act(['n',{...stroke(G[si]),p:s.slice(0,2)}]);else B.act(['p',s.slice(k,k+2)]);k+=2;if(k>=s.length){B.act(['x']);k=0;si++;acc-=260}}B.show($('.cv'));if(si<G.length)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}
function finish(){clearInterval(tm);cancelAnimationFrame(anim);ph='fin';if(P.solo){won=c.rec('draw',score)}else{const S=points(D.crew(),order(),r),m=S[c.net.id()]||0;c.rec('draw',m);won=inn()&&Object.values(S).filter(v=>v>=m).length===1&&m>0;if(P.o.tm){const T=[0,1].map(t=>order().filter(id=>teamOf(id)===t).reduce((a,id)=>a+S[id],0));won=inn()&&T[teamOf(c.net.id())]>T[1-teamOf(c.net.id())]}if(won){c.win('draw');c.gx(50)}}D.end();if(won)setTimeout(()=>{for(const x of[.25,.5,.75])D.spark(innerWidth*x,innerHeight*.25,26)},250)}
let won=false;

/* ---------- линии по сети ---------- */
const act=a=>{B.act(a);qu.push(a)};
let fl=0;function flush(){if(P.solo||!qu.length||Date.now()-fl<220&&ph==='draw')return;fl=Date.now();
  while(qu.length){const o=[];let n=0;while(qu.length&&n<900){let a=qu[0];if(a[0]==='p'&&a[1].length>240){a=['p',a[1].slice(0,240)];qu[0]=['p',qu[0][1].slice(240)]}else qu.shift();const l=o[o.length-1];if(a[0]==='p'&&l?.[0]==='p'&&l[1].length+a[1].length<=300)l[1].push(...a[1]);else o.push([a[0],Array.isArray(a[1])?[...a[1]]:a[1]&&{...a[1],p:[...(a[1].p||[])]}]);n+=JSON.stringify(a[1]??0).length/4}
    const m={id:P.g.id,r,n:ch.length,d:o};ch.push(m);c.net.ink(m)}P.y.ck=ch.length}
function ink(id,o){if(id!==who()||+o.r!==r||!Array.isArray(o.d)||mineR())return;if(o.n<nx||got.size>400)return;got.set(+o.n,o.d);let ok=0;while(got.has(nx)){for(const a of got.get(nx))B.act(a);got.delete(nx);nx++;ok=1}if(ok)B.show($('.cv'))}
// кусочек потерялся или мы вошли позже: просим рисующего повторить
function need(y){if(ph!=='draw'||!y||Date.now()-ndT<1300)return;if(got.size||(+y.ck||0)>nx){ndT=Date.now();if(inn())set({nd:[r,nx]})}}
function peer(id,p){if(!p?.y||P.ph!=='play')return;const y=p.y;
  if(mineR()&&ph!=='pick'&&Array.isArray(y.nd)&&+y.nd[0]===r&&y.nd[1]<ch.length&&Date.now()-(rsT[id]||0)>1000){rsT[id]=Date.now();for(const m of ch.slice(+y.nd[1],+y.nd[1]+14))c.net.ink(m)}
  if(Array.isArray(y.m)&&+y.m[0]!==seenM[id]){const f=id in seenM;seenM[id]=+y.m[0];if((f||y.m[0]===1)&&P.o.ch&&+y.r===r)say(`<b>${h(p.n)}:</b> <span lang="ar">${h(String(y.m[1]).slice(0,40))}</span>`)}
  if(gsOf(p,r)&&!feed.some(x=>x.k===id+r)){say(`<b>${h(p.n)}</b>: слово угадано!`,id+r);c.buzz(12)}tickr()}
const say=(t,k)=>{feed.push({t,k});feed=feed.slice(-20);const e=$('.fd');if(e)e.innerHTML=feedHtml()},feedHtml=()=>feed.slice(-3).map(x=>`<p>${x.t}</p>`).join('');

/* ---------- ответ ---------- */
const right=s=>{const a=W.a;if(P.o.hd&&!P.solo)return D.norm(s)===D.norm(a);const f=x=>D.noAl(D.soft(x));return f(s)===f(a)};
function send(){const s=typ.trim();if(!s||ph!=='draw'||!W||done1||!inn()||Date.now()-lastG<700)return;lastG=Date.now();
  if(right(s)){done1=1;c.buzz([14,30,20,30,40]);const hk=D.full(s)===D.full(W.a);if(P.solo)return soloEnd(true);const gs=[...(P.y.gs||[])],gh=[...(P.y.gh||[])];while(gs.length<r)gs.push(0);while(gh.length<r)gh.push(0);gs[r]=Math.max(1,Date.now()-t0);gh[r]=hk?1:0;c.gx(10);if(!W.fr)c.learn(W,true);feed.push({t:'<b>أَحْسَنْتَ!</b> Молодец!',k:'me'+r});set({gs,gh});D.paint();D.spark(innerWidth/2,innerHeight*.35,18);return}
  const a=D.noAl(D.soft(s)),b=D.noAl(D.soft(W.a));near=b.length>2&&lev(a,b)===1?'Почти! Проверь одну букву.':'Пока нет. Ещё попытка.';c.buzz(40);if(!P.solo&&P.o.ch)set({m:[++msgN,s]});typ='';const i=$('.inp'),n=$('.nr');if(i)i.textContent='';if(n)n.textContent=near}
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]};
// подсказки открываются по доле прошедшего времени
function hint(e){if(!W)return'';const L=[...D.norm(W.a)],f=e/dur(),hd=P.o.hd||!P.o.hi;let k=hd?0:f>.9?3:f>.75?2:f>.55?1:0;k=Math.min(k,Math.floor(L.filter(x=>x!==' ').length/2));const n=L.filter(x=>x!==' ').length;let i=0;
  return`<span class="hb" lang="ar" dir="rtl">${L.map(x=>x===' '?'<i class="gpp"></i>':`<i>${i++<k?h(x):''}</i>`).join('')}</span><small>${n} ${n%10===1&&n!==11?'буква':n%10>1&&n%10<5&&(n<12||n>14)?'буквы':'букв'}${!hd&&f>.33?`. ${h(W.fr?'Предмет и место':c.uname(uOf(W)).replace(/^Книга \d, тема \d+\. /,'Тема: '))}`:''}</small>`}
const uOf=w=>P.g.o.u.find(u=>c.words([u],'all').includes(w))||P.g.u;

/* ---------- экран ---------- */
function soft(e){const t=$('.tmr');if(t&&(ph==='draw'||ph==='pick')){const T=ph==='pick'?P.o.pk*1000:dur();t.style.setProperty('--p',Math.max(0,1-e/T));t.firstElementChild.textContent=Math.max(0,Math.ceil((T-e)/1000))}const k=$('.hn');if(k){const s=hint(e);if(k.dataset.s!==s){k.dataset.s=s;k.innerHTML=s}}
  const pl=$('.pst');if(pl){const s=strip();if(pl.dataset.s!==s){pl.dataset.s=s;pl.innerHTML=s}}}
const strip=()=>{const S=points(D.crew(),order(),r+(ph==='end'?1:0));return D.crew().slice(0,12).map(p=>`<button data-x="who" data-v="${h(p.id)}" class="${gsOf(p,r)?'gy':''} ${p.id===who()?'dr':''} ${!p.on||p.y?.q?'out':''}">${D.ava(p.id,p.n)}<b>${S[p.id]||0}</b></button>`).join('')};
function view(R){if(ph==='fin')return R.innerHTML=endHtml();const my=!P.solo&&mineR(),head=`<div class="gt"><button data-x="quit">Выйти</button><b>${P.solo?`Рисунок ${r+1} из ${total()}`:`Раунд ${r+1} из ${total()}`}</b><span class="tmr ${ph==='end'?'no':''}" style="--p:1"><b></b></span></div>${P.solo?'':'<div class="pst"></div>'}`;
  const cv=`<div class="stg"><canvas class="cv" width="${N}" height="${N}" aria-label="Рисунок"></canvas>${P.solo||ph==='end'?'':`<div class="fd" aria-live="polite">${feedHtml()}</div>`}</div>`;let b='';
  if(ph==='pick')b=my?`<h2>Что нарисуешь?</h2><div class="ch3">${opts.map(i=>{const w=item(i);return`<button data-x="ch" data-v="${i}"><span lang="ar">${h(w.a)}</span>${P.o.tr?`<small>${h(w.fr?w.r:ru(w))}</small>`:''}</button>`}).join('')}</div><p class="nt">Буквы и цифры на рисунке писать нельзя. Людей рисуй без лица.</p>`:`<div class="spc">${D.ava(who(),D.name(who()),'xl')}<h2>${h(D.name(who()))} выбирает слово</h2></div>`;
  else if(ph==='draw'&&my)b=`<p class="tw1"><span lang="ar">${h(W.a)}</span>${P.o.tr?`<small>${h(W.fr?W.r:ru(W))}</small>`:''}</p>${cv}${tools()}`;
  else if(ph==='draw')b=`<div class="hn"></div>${cv}${!inn()?'<p class="nt">Ты смотришь эту игру.</p>':done1?`<p class="gd"><span lang="ar">${h(W.a)}</span><small>${h(W.fr?W.r:ru(W))}. Ждём остальных</small></p>`:`<div class="an"><p class="inp" lang="ar" dir="rtl">${h(typ)}</p><button class="go" data-x="send">Ответить</button></div><p class="nr" aria-live="polite">${near}</p>${D.kbd()}`}${P.solo||!inn()?'':`<button class="quiet" data-x="rep">${+P.y.rp===r+1?'Жалоба отправлена':'Пожаловаться на рисунок'}</button>`}`;
  else b=`${cv}${reveal()}`;
  R.innerHTML=`<div class="pg drw ${P.solo?'':'ml'} ${my&&ph==='draw'?'dg':''}">${head}${b}</div>`;const C=$('.cv');if(C){B.show(C);if(my&&ph==='draw')pen(C);zoom()}soft(Date.now()-t0)}
function reveal(){if(!W)return`<p class="nt">${res==='skip'?`${h(D.name(who()))} не на связи. Дальше следующий.`:'Раунд окончен.'}</p>`;const p=W.p,ex=W.fr?null:c.ex(W,P.g.o.u),L=P.solo?[]:guess().filter(x=>gsOf(x,r)).sort((a,b)=>gsOf(a,r)-gsOf(b,r));
  return`<div class="rv"><p class="big" lang="ar">${h(W.a)}</p><p class="qr">${h(W.fr?W.r:ru(W))}</p>${p?`<p>Много: <span lang="ar">${h(p)}</span></p>`:''}${ex?`<p class="exm" lang="ar">${h(ex.a)}</p><p class="nt">${h(ex.r)}</p>`:''}${P.solo?`<p class="nt">${sr.at(-1)[1]?`Верно, +${sr.at(-1)[2]}`:'Не угадано'}. Всего ${score}</p>`:`<p class="nt">${L.length?'Угадали: '+L.map((x,i)=>h(x.me?'ты':x.n)+' +'+((PTS[i]||40)+((x.y.gh||[])[r]?10:0))).join(', '):'Никто не угадал'}</p>`}
  <div class="row">${c.voice()?'<button data-x="hear">Прослушать</button>':''}${W.fr||c.has(W)?'':'<button data-x="keep">Учить слово</button>'}${!P.solo&&mineR()&&B.ops.length?'<button data-x="save">Сохранить рисунок</button>':''}</div>${P.solo?`<div class="bt"><button class="go" data-x="next">${r+1<total()?'Дальше':'Итог'}</button></div>`:''}</div>`}
const tools=()=>`<div class="tls"><div>${Object.keys(TN).map(k=>`<button data-x="tool" data-v="${k}" aria-pressed="${tool===k}" aria-label="${TN[k]}">${ic({o:'o',q:'q',l:'l'}[k]||k)}</button>`).join('')}</div><div>${[4,8,16,30].map(w=>`<button data-x="wd" data-v="${w}" aria-pressed="${wd===w}" aria-label="Толщина ${w}"><i style="width:${Math.max(4,w*.7)}px;height:${Math.max(4,w*.7)}px"></i></button>`).join('')}<button data-x="un" aria-label="Отменить">${ic('un')}</button><button data-x="re" aria-label="Вернуть">${ic('re')}</button><button data-x="cl" aria-label="Стереть всё">${ic('cl')}</button></div><div class="cls">${COL.map(x=>`<button data-x="col" data-v="${x}" style="--c:${x}" aria-pressed="${col===x}" aria-label="Цвет ${x}"></button>`).join('')}</div></div>`;
const zoom=()=>{const C=$('.cv');if(C)C.style.transform=`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`};
/* палец рисует, два пальца приближают и двигают */
function pen(C){const T=new Map();let on=null,pre=null,raf=0,g0=null;const sh=()=>{raf||=requestAnimationFrame(()=>{raf=0;B.show($('.cv'),pre)})};
  const at=e=>{const b=C.getBoundingClientRect();return[Math.round((e.clientX-b.left)/b.width*N),Math.round((e.clientY-b.top)/b.height*N)]},live=()=>ph==='draw'&&D.alive();
  C.onpointerdown=e=>{e.preventDefault();if(!live())return;T.set(e.pointerId,[e.clientX,e.clientY]);try{C.setPointerCapture(e.pointerId)}catch{}
    if(T.size===2){if(on!==null){if(tool==='pen'||tool==='br'||tool==='er'){act(['x']);if(B.ops.at(-1)?.p.length<16)act(['u'])}on=null;pre=null;sh()}const[a,b]=[...T.values()];g0={d:Math.hypot(a[0]-b[0],a[1]-b[1]),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,z:{...Z}};return}
    if(T.size>2)return;on=e.pointerId;const p=at(e),o={k:{pen:'s',br:'b',er:'s',fill:'f'}[tool]||tool,c:tool==='er'?'#ffffff':col,w:tool==='br'?wd*2.2:tool==='er'?wd*2:wd,p};
    if(tool==='fill'){on=null;act(['a',o]);sh()}else if('loq'.includes(tool))pre={...o,p:[...p,...p]};else act(['n',o]);C._l=p;sh()};
  C.onpointermove=e=>{if(!T.has(e.pointerId))return;T.set(e.pointerId,[e.clientX,e.clientY]);if(T.size===2&&g0){const[a,b]=[...T.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],s=Math.max(1,Math.min(4,g0.z.s*d/g0.d)),b0=C.parentElement.getBoundingClientRect(),cx=g0.x-b0.left,cy=g0.y-b0.top;Z={s,x:m[0]-b0.left-(cx-g0.z.x)*s/g0.z.s,y:m[1]-b0.top-(cy-g0.z.y)*s/g0.z.s};const w=b0.width;Z.x=Math.min(0,Math.max(w-w*s,Z.x));Z.y=Math.min(0,Math.max(w-w*s,Z.y));return zoom()}
    if(e.pointerId!==on||!live())return;if(pre){const p=at(e);pre.p=[pre.p[0],pre.p[1],...p];return sh()}
    const o=[];for(const x of e.getCoalescedEvents?.()?.length?e.getCoalescedEvents():[e]){const p=at(x);if(Math.hypot(p[0]-C._l[0],p[1]-C._l[1])<3)continue;o.push(...p);C._l=p}if(o.length){act(['p',o]);sh()}};
  C.onpointerup=C.onpointercancel=e=>{T.delete(e.pointerId);if(T.size<2)g0=null;if(e.pointerId!==on)return;on=null;if(!live()){pre=null;return}if(pre){if(Math.hypot(pre.p[2]-pre.p[0],pre.p[3]-pre.p[1])>4)act(['a',pre]);pre=null}else act(['x']);sh()};
  C.oncontextmenu=e=>e.preventDefault()}
function endHtml(){if(P.solo)return`<div class="pg en"><div class="gt"><button data-x="quit">Выйти</button></div><div class="crn"><h2>Счёт: ${score}</h2><p>${won?'Новый рекорд':`Рекорд: ${c.rec('draw')}`}. Угадано ${sr.filter(x=>x[1]).length} из ${sr.length}</p></div><div class="er2">${sr.map(([w,ok])=>`<p class="${ok?'y':'n'}"><span lang="ar">${h(w.a)}</span><small>${h(ru(w))}</small></p>`).join('')}</div><div class="bt"><button class="go" data-x="again">Ещё раз</button>${sr.some(x=>!x[1])?'<button data-x="fix">Повторить ошибки</button>':''}</div><p class="nt">Рисунки людей из набора Quick Draw, Google, CC BY 4.0.</p></div>`;
  const S=points(D.crew(),order(),r),L=order().map(id=>[id,S[id]]).sort((a,b)=>b[1]-a[1]),me=c.net.id(),T=P.o.tm?[0,1].map(t=>L.filter(x=>teamOf(x[0])===t)):null,sum=t=>t.reduce((a,x)=>a+x[1],0),top=L.filter(x=>x[1]===L[0][1]);
  const row=([id,v],i)=>`<tr class="${id===me?'me':''}"><td>${i+1}. ${h(id===me?D.me().n+' (я)':D.name(id))}</td><td>${v}</td></tr>`;
  return`<div class="pg en"><div class="gt"><button data-x="quit">Выйти</button></div><div class="crn">${T?`<h2>${sum(T[0])===sum(T[1])?'Ничья':`Победила команда ${sum(T[0])>sum(T[1])?1:2}`}</h2>`:`${D.ava(L[0][0],D.name(L[0][0]),'xl')}<h2>${top.length>1?'Ничья':L[0][0]===me?'Победа за тобой!':`Победа: ${h(D.name(L[0][0]))}`}</h2>`}</div>${T?T.map((t,i)=>`<h3>Команда ${i+1}: ${sum(t)}</h3><table class="rk">${t.map(row).join('')}</table>`).join(''):`<table class="rk">${L.map(row).join('')}</table>`}<div class="bt"><button class="go" data-x="again">Реванш</button></div></div>`}
function actx(f,d,b){const re=()=>{const y=$('.tls');if(y)y.outerHTML=tools()};({ch:()=>choose(+d.v),send,tool:()=>{tool=d.v;re()},wd:()=>{wd=+d.v;re()},col:()=>{col=d.v;if(tool==='er')tool='pen';re()},un:()=>{act(['u']);B.show($('.cv'))},re:()=>{act(['v']);B.show($('.cv'))},cl:()=>{if(B.ops.length&&B.ops.at(-1).k!=='c'){act(['a',{k:'c'}]);B.show($('.cv'))}},
  rep:()=>{set({rp:r+1});b.textContent='Жалоба отправлена'},hear:()=>c.say(W.a),keep:()=>{c.add(W);b.textContent='Добавлено'},save:()=>{const g=c.mem();g.art=[{a:W.a,r:W.fr?W.r:ru(W),o:B.ops.slice(-400)},...(g.art||[])].slice(0,12);c.save();b.textContent='Сохранено'},next:()=>{r++;enter()},again:()=>D.again(),fix:()=>c.drill(sr.filter(x=>!x[1]).map(x=>x[0])),
  who:()=>{if(D.isHost()&&d.v!==c.net.id())D.sheet(`<h2>${h(D.name(d.v))}</h2><button data-x="kk" data-v="${h(d.v)}">Убрать из игры</button>`)},kk:()=>{P.mine=1;P.g.o={...P.g.o,kx:[...(P.g.o.kx||[]),d.v]};D.put(true);$('.pk')?.remove()},gal:gallery,gdel:()=>{c.mem().art.splice(+d.v,1);c.save();gallery()}})[f]?.()}
function gallery(){const A=c.mem().art||[];D.sheet(`<h2>Мои рисунки</h2><div class="gal">${A.map((x,i)=>`<figure><canvas width="${N}" height="${N}"></canvas><figcaption><span lang="ar">${h(x.a)}</span> <button data-x="gdel" data-v="${i}" aria-label="Удалить">✕</button></figcaption></figure>`).join('')}</div>`);$$('.gal canvas').forEach((k,i)=>{const b=new Board();for(const o of A[i].o)b.act(['a',o]);b.show(k)})}
document.addEventListener('click',e=>{const b=e.target.closest?.('.pt.draw .kb button');if(b&&ph==='draw'&&!done1){typ=D.type(typ,b.dataset.c);const p=$('.inp');if(p)p.textContent=typ}});
D.reg('draw',{t:'Нарисуй и угадай',ar:'اُرْسُمْ وَخَمِّنْ',m:'d',cls:'draw',min:2,max:12,def:{w:'all',s:60,rn:1,pk:10,tr:1,ch:1,hi:1,au:1,hd:0,tm:0,fr:0},
  rules:['Один рисует слово из твоих тем, остальные пишут его по-арабски.','Буквы и цифры на рисунке писать нельзя. Людей рисуй без лица.','Кто угадал первым, получает 100 очков, вторым 80, третьим 60, позже 40. За верные огласовки ещё 10.','Рисующий получает 20 за каждого, кто угадал, и ещё 30, если угадали все.','Огласовки, лишние пробелы и артикль ال ответу не мешают. Но ة и ه, ح и خ это разные буквы.','Со временем открываются подсказки: тема и первые буквы.','Рисунок не по правилам? Нажми «Пожаловаться». Если согласны больше половины, раунд не засчитают.','Два пальца на холсте приближают рисунок.'],
  words:o=>P.solo?4:o.fr?4:Math.max(6,3),fit:(L,o)=>{c=D.ctx();DO=c.doodle();if(P.solo)return L.filter(w=>!w.v&&dw(w));if(o.fr)return phrases(L).length>=4?L.filter(w=>TH[c.bare(w.a)]||PL[c.bare(w.a)]):[];return L.filter(canD)},
  opts:(o,seg,swi,solo)=>`<p class="lb">Секунд на рисунок</p>${seg('s',[[20,'20'],[30,'30'],[60,'60'],[90,'90'],[120,'120']],o.s)}${solo?'':`<p class="lb">Сколько раз рисует каждый</p>${seg('rn',[[1,'1'],[2,'2'],[3,'3']],o.rn)}`}<div class="sws">${swi('hi','Подсказки',o.hi)}${swi('au','Озвучка',o.au)}${solo?'':swi('tr','Перевод для рисующего',o.tr)+swi('ch','Показывать все ответы',o.ch)+swi('tm','Две команды',o.tm)+swi('fr','Рисовать фразы',o.fr)+swi('hd','Строгая орфография',o.hd)}</div>${c?.mem?.().art?.length?'<button class="rw" data-x="gal"><span>Мои рисунки</span><b>'+c.mem().art.length+'</b></button>':''}`,
  sum:o=>`${o.s} секунд на рисунок${o.tm?', две команды':''}${o.fr?', фразы':''}${o.hd?', строгая орфография':''}`,
  start,view,act:actx,peer,ink,quit:()=>{if(!P.solo&&inn()&&P.y)P.y={...P.y,q:1}},stop:()=>{clearInterval(tm);cancelAnimationFrame(anim)},T:{Board,points,phrases,canD,st:()=>({r,ph,W,B,ch,nx,typ,done1,feed,score,sr}),set typ(v){typ=v}}});
})();
