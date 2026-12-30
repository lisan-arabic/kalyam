/* «Последний оставшийся»: у всех одинаковые вопросы, ошибка стоит жизни.
   Вопросы строятся из общего числа, жизни считаются из ответов всех игроков одной и той же функцией. */
(()=>{
const D=window.Party,{P,h,$,$$}=D;let c,Q=null,i=0,ph='',t0=0,T=0,tm=0,ans=null,okd=0,typ='',ord=[],cut=[],two=2,left=0,sum=0,cnt=0,errs=[],last=null,won=0,ce=null,rt=0;
const MAX=30,SEQ=['ar','pics','ru','ear','word','ru','ear','pics','gap','ord','ar','ru','ar','pl','gen','form','err','write','har','ant'],HARD=['form','gap','write','pl','ord','har','ant','err','ear','gen'];
const SPEC=i=>i%8===6?'save':i>9&&i<13?'fast':i>18?'sud':'';
const SN={save:['Раунд спасения','Верный ответ вернёт жизнь. Ошибка ничего не отнимет.'],fast:['Молния','Три коротких вопроса подряд'],sud:['Внезапное выбывание','Одна ошибка, и ты вне игры']};
/* ---------- пары по смыслу ---------- */
const ANT='كبير صغير|طويل قصير|قريب بعيد|جديد قديم|حار بارد|حر برد|ليل نهار|صباح مساء|صيف شتاء|شرق غرب|أبيض أسود|بيضاء سوداء|سهل صعب|كثير قليل|قوي ضعيف|غني فقير|غنى فقر|دخل خرج|دخول خروج|باع اشترى|بيع شراء|نظيف وسخ|نور ظلمة|حياة موت|حرب سلام|سأل أجاب|سؤال جواب|نام استيقظ|سماء أرض|شروق غروب|ربح خسارة|صحة مرض|مرض شفاء|نافع ضار|أول آخر|يمين يسار|جميل قبيح|سريع بطيء|فتح أغلق|ذهب رجع|ضحك بكى|نجاح فشل|رخيص غال|واسع ضيق|فوق تحت|أمام خلف|قبل بعد|حب كره|صديق عدو|سعادة حزن|فرح حزن|كذب صدق|ماض مستقبل|نزل صعد|علم جهل'.split('|').map(x=>x.split(' '));
const SYN='عام سنة|طبيب دكتور|بيت دار|عمارة بناء|خضار خضراوات|لباس ملابس|حافلة باص|رجع عاد|جلس قعد|امتحان اختبار|دكان متجر|مدرس معلم|حليب لبن|كيك كعك|معجم قاموس|هاتف تلفون|مصباح سراج'.split('|').map(x=>x.split(' '));
const FEM=new Set('شمس نار أرض يد رجل عين أذن ريح حرب سن بئر كأس قدم نفس دار أم أخت بنت درع إصبع كتف كبد سماء صحراء حمى ذكرى بيضاء سوداء خضراء حمراء صفراء زرقاء قناة'.split(' ')),MAS=new Set('خليفة علامة'.split(' ')),BOTH=new Set('سوق طريق روح حال سبيل لسان عنق ذراع بلد دلو فلك سكين'.split(' '));
// род известен точно: слово с ة женское, слово с «ломаным» множественным без ة мужское, спорные не спрашиваем
const gen=w=>{const b=c.bare(w.a);if(w.v||!w.p||/\s/.test(w.a)||/^ال/.test(b)||BOTH.has(b)||MAS.has(b))return'';return/ة$/.test(b)||FEM.has(b)?'f':/[اءى]$/.test(b)||/ات$/.test(c.bare(w.p))?'':'m'};
const sh=(w)=>c.short(w);
const near=(pool,w,r,f)=>c.shuf(pool.filter(x=>x!==w&&!!x.v===!!w.v&&!c.same(x,w)&&f(x)),r);
const HV='\u064e\u064f\u0650';
function wrongH(w,r){const a=w.a.normalize('NFC'),o=new Set,ix=[...a].map((x,i)=>HV.includes(x)&&i<a.length-1&&!'اويىةآ'.includes(a[i+1])?i:-1).filter(i=>i>0);
  for(let n=0;n<40&&o.size<3&&ix.length;n++){let s=[...a];for(let k=0;k<1+(r()<.35);k++){const i=ix[r()*ix.length|0];s[i]=HV[r()*3|0]}s=s.join('');if(s!==a&&!c.isWord(s))o.add(s)}return[...o]}
/** Один вопрос нужного вида про слово w; null, если для него нет проверенных данных. */
function build(t,w,r,B){const pool=B.near,opt=(g,L)=>c.pickO(g,L,r);
  if(t==='ar')return{w,q:w.a,h:'Что это значит?',good:sh(w),o:opt(sh(w),near(pool,w,r,x=>sh(x)!==sh(w)).map(sh))};
  if(t==='ru'){const L=near(pool,w,r,()=>1).map(x=>[c.like(x.a,w.a)+r()*.3,x.a]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(x=>x[1]);return{w,qr:sh(w),h:'Как это по-арабски?',good:w.a,o:opt(w.a,L),ar:1}}
  if(t==='word'){const p=c.clr(w.a);if(!p)return null;return{w,img:p.f,h:'Как это по-арабски?',good:w.a,o:opt(w.a,near(pool,w,r,x=>!c.clr(x.a)||c.picOk(x,w)).map(x=>x.a)),ar:1}}
  if(t==='pics'||t==='ear'){const ear=t==='ear',ps=()=>{if(!c.clr(w.a))return null;const o=[w];for(const x of near(pool,w,r,x=>c.clr(x.a)))if(o.length<4&&o.every(y=>c.picOk(x,y)))o.push(x);return o.length<4?null:c.shuf(o,r)},z=ps();
    if(!ear&&!z)return null;const q=ear?{w,ear:w.a,h:'Что прозвучало?'}:{w,q:w.a,h:'Найди картинку'};return z?{...q,good:w.a,o:z.map(x=>x.a),ph:1}:{...build('ar',w,r,B),...q,q:null}}
  if(t==='pl'){if(!w.p||/\s/.test(w.a))return null;const L=near(pool,w,r,x=>x.p&&!/\s/.test(x.p)).map(x=>[c.like(x.p,w.p)+r()*.3,x.p]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]);return L.length<3?null:{w,q:w.a,h:'Как сказать, если их много?',good:w.p,o:opt(w.p,L),ar:1,why:`${w.a} ← ${w.p}`,whr:sh(w)}}
  if(t==='gen'){const g=gen(w);if(!g)return null;return{w,q:'…… '+w.a,h:'Чего не хватает: «это …»?',good:g==='f'?'هَذِهِ':'هَذَا',o:['هَذَا','هَذِهِ','هَؤُلَاءِ','هَذَانِ'],ar:1,why:(g==='f'?'هَذِهِ ':'هَذَا ')+w.a,whr:g==='f'?'Слово женского рода':'Слово мужского рода'}}
  if(t==='err'){const g=gen(w);if(!g||c.sac(w))return null;const L=near(pool,w,r,x=>gen(x)&&!c.sac(x)).slice(0,3);if(L.length<3)return null;const d=(x,k)=>(k==='f'?'هَذِهِ ':'هَذَا ')+x.a,bad=d(w,g==='f'?'m':'f');return{w,h:'Где ошибка?',good:bad,o:c.shuf([bad,...L.map(x=>d(x,gen(x)))],r),ar:1,why:d(w,g),whr:g==='f'?'Слово женского рода, нужно هَذِهِ':'Слово мужского рода, нужно هَذَا'}}
  if(t==='har'){if(c.sac(w)||/\s/.test(w.a)||c.bare(w.a).length<3)return null;const L=wrongH(w,r);return L.length<3?null:{w,qr:sh(w),h:'Где огласовки верные?',good:w.a,o:opt(w.a,L),ar:1,hz:1}}
  if(t==='form')return c.verb(w,r);
  if(t==='write'){const b=D.norm(w.a);if(/\s/.test(b)||b.length<3||b.length>7)return null;return{w,qr:sh(w),img:c.clr(w.a)?.f,h:'Напиши по-арабски',wr:1,good:w.a}}
  if(t==='ant'){const b=c.bare(w.a);for(const[S,n]of[[ANT,'Что противоположно по смыслу?'],[SYN,'Что похоже по смыслу?']])for(const p of c.shuf(S,r)){const k=p.indexOf(b);if(k<0)continue;const x=c.find(p[1-k]);if(!x||!!x.v!==!!w.v)continue;const L=near(pool,x,r,y=>y!==w&&!c.same(y,w)&&!p.includes(c.bare(y.a))&&!S.some(z=>z.includes(b)&&z.includes(c.bare(y.a))));return L.length<3?null:{w,q:w.a,h:n,good:x.a,o:opt(x.a,L.map(y=>y.a)),ar:1,why:`${w.a} — ${x.a}`,whr:`${sh(w)} — ${sh(x)}`}}return null}
  if(t==='gap'||t==='ord'){const L=c.shuf(B.lines,r);for(const l of L){const s=l.a.replace(/^[^:]{1,24}:\s*/,'').split(/(?<=[.؟!])\s+/)[0],k=s.split(/\s+/);
      if(t==='ord'){const z=k.map(x=>x.replace(/[.،؟!:«»]/g,''));if(z.length<3||z.length>5||new Set(z).size<z.length||s!==l.a.replace(/^[^:]{1,24}:\s*/,''))continue;const m=c.shuf(z.map((x,i)=>i).slice(1),r);if(m.every((x,i)=>x===i+1))m.reverse();return{w:null,ln:1,qr:l.r,h:'Собери предложение',or:z,mx:m,good:z.join(' '),why:s,whr:l.r}}
      const C=k.map((x,i)=>[x.replace(/[.،؟!:«»]/g,''),i]).filter(([x,i])=>i&&c.bare(x).length>3&&c.kn(x)&&!/^[وفبلك]/.test(c.bare(x)));if(!C.length||k.length<3)continue;const[g,at]=C[r()*C.length|0],al=/^ال/.test(c.bare(g)),e=g.slice(-1),gw=c.kn(g);
      const O=c.shuf(B.toks,r).filter(x=>x!==g&&/^ال/.test(c.bare(x))===al&&x.slice(-1)===e&&c.kn(x)&&!!c.kn(x).v===!!gw.v&&!c.same(c.kn(x),gw)&&!k.some(y=>y.includes(x)));const o=opt(g,O);if(o.length<4)continue;return{w:gw,ln:1,gap:k.map((y,i)=>i===at?'……':y).join(' '),qr:l.r,h:'Какое слово пропало?',good:g,o,ar:1,why:s,whr:l.r}}return null}
  return null}
/** Вопрос раунда i: одинаков у всех, кто получил то же число и тот же список слов. */
function quiz(g,i){c=D.ctx();const r=c.rnd((g.s+i*7919)|0),W=g.o.ws.map(c.at).filter(Boolean),us=g.o.u,near=c.near(us),lv=g.o.d===0?0:g.o.d===2?7:0,sp=SPEC(i);
  let t=sp==='fast'?['ar','ru','pics'][i%3]:sp==='sud'||g.o.d===2&&i>4?HARD[(i*7+(g.s%10))%10]:SEQ[Math.min(SEQ.length-1,i+lv)];if(g.o.d===0&&i>9&&sp!=='fast')t=['ear','pics','ru','pl','word','gen'][i%6];
  const B={near,lines:c.lines(us),toks:c.ltoks(us)},n=W.length,o=c.shuf(W,c.rnd(g.s));
  for(const k of[t,...(sp==='fast'?[]:c.shuf(['pl','gen','ear','word'],r)),'ar'])for(let j=0;j<Math.min(n,k===t?n:6);j++){const q=build(k,o[(i+j)%n],r,B);if(q&&(!q.o||q.o.length>2))return{...q,t:k}}
  return{...build('ar',o[i%n],r,B),t:'ar'}}
const secs=(q,sp,T)=>sp==='fast'?Math.min(T,6):Math.round(T*(q.wr?2.5:q.or?2:q.ln||q.t==='err'||q.t==='har'||q.t==='form'?1.6:1));

/* ---------- кто жив ---------- */
/** Y верно, N ошибка, T время вышло; нет знака — человека не было. Чистая функция: у всех один итог. */
function sim(L,o,upto){const S=L.map(p=>({id:p.id,l:o.l,sh:0,st:0,ok:0,out:0}));let end=0;
  for(let i=0;i<upto;i++){const A=S.filter(s=>!s.out);if(!A.length||L.length>1&&A.length<2)break;end=i+1;const sp=SPEC(i),dead=[];
    for(const s of A){const p=L.find(x=>x.id===s.id),m=(p.y?.m||'')[i],q=p.y?.q&&i>=(p.y.m||'').length;if(q){s.out=i+1;s.l=0;s.left=1;continue}
      if(m==='Y'){s.ok++;s.st++;if(s.st%5===0)s.sh=1;if(sp==='save')s.l=Math.min(o.l,s.l+1);continue}s.st=0;if(sp==='save')continue;if(s.sh){s.sh=0;continue}
      if(sp==='sud')s.l=0;else s.l--;if(s.l<=0){s.l=0;dead.push(s)}}
    // последние выбыли разом: ещё один раунд, никто не проигрывает вместе
    if(L.length>1&&dead.length&&!A.some(s=>!s.out&&s.l>0)){for(const s of dead)s.l=1}else for(const s of dead)s.out=i+1}
  const A=S.filter(s=>!s.out),fin=L.length>1?A.length<2||end>=MAX:!A.length||end>=60;
  const key=s=>(s.out?s.left?-1:s.out:99)*1e6+s.l*1e4+s.ok*10;const rk=[...S].sort((a,b)=>key(b)-key(a));for(const s of S)s.pl=1+rk.filter(x=>key(x)>key(s)).length;return{S,A,fin,end}}
const now=(n=i)=>sim(D.crew(),P.o,n),mine=s=>s.S.find(x=>x.id===D.me().id);

/* ---------- ход ---------- */
function start(p,res){c=D.ctx();clearInterval(tm);i=0;errs=[];sum=cnt=0;two=P.o.hi?2:0;won=0;ce=null;last=null;
  if(res){i=(P.y.m||'').length}else if(P.g.st.includes(c.net.id())){P.y={...P.y,m:'',s:0}}
  const M=D.mates();if(res||!P.g.st.includes(c.net.id()))i=Math.max(i,...M.map(p=>(p.y?.m||'').length-1),0);fill();ask();tm=setInterval(tickr,200)}
const inn=()=>P.g.st.includes(c.net.id());
const fill=()=>{if(inn())while((P.y.m||'').length<i)P.y.m=(P.y.m||'')+'T'};
function ask(){Q=quiz(P.g,i);const sp=SPEC(i);T=P.o.s?secs(Q,sp,P.o.s):0;ph=sp&&(sp!=='fast'||i===10)&&(sp!=='sud'||i===19)?'spec':'q';t0=Date.now();ans=null;typ='';ord=[];cut=[];if(ph==='q')go();else c.buzz([20,40,20])}
function go(){ph='q';t0=Date.now();if(D.alive())D.paint();if(Q.ear)c.say(Q.ear)}
const playing=()=>{if(!inn())return false;const s=mine(now());return s&&!s.out};
function tickr(){if(!D.alive()||P.ph!=='play')return;const e=(Date.now()-t0)/1000;
  // приложение было свёрнуто или пропала связь: догоняем остальных
  const M=D.crew().filter(p=>!p.me&&p.on),far=Math.max(0,...M.map(p=>(p.y?.m||'').length));if(far>i+1){i=far-1;fill();return ask()}
  if(ph==='spec'){if(e>2.6)go();return}
  if(ph==='q'){const r=$('.tmr');if(r&&T){r.style.setProperty('--p',Math.max(0,1-e/T));r.firstElementChild.textContent=Math.max(0,Math.ceil(T-e))}
    const A=now().A.map(s=>s.id),wait=M.filter(p=>A.includes(p.id)&&(p.y?.m||'').length<=i);
    if(playing()&&!ans){if(T&&e>T)reply(null,'T');return}
    if(!wait.length||e>(T||60)+3)return reveal();const w=$('.wt');if(w)w.textContent=ans?`Ждём: ${wait.map(p=>p.n).slice(0,3).join(', ')}${wait.length>3?` и ещё ${wait.length-3}`:''}`:'';return}
  if(ph==='r'&&e>(won?.2:ans?.ok===false||!ans?3.4:2.2))nextQ()}
function reply(v,m){if(ans||ph!=='q'||!playing())return;const ok=m!=='T'&&(Q.wr?(P.o.st?D.full(v)===D.full(Q.good):D.soft(v)===D.soft(Q.good)):v===Q.good);ans={v,ok};const ms=Date.now()-t0;sum+=ms;cnt++;P.y={...P.y,m:(P.y.m||'')+(m||(ok?'Y':'N')),s:Math.round(sum/cnt)};D.put(true);D.mark();
  c.buzz(ok?[14,30,20]:60);if(ok)c.gx(5);else errs.push(Q);if(Q.w)c.learn(Q.w,ok);D.paint();const b=$('.pt .ok');if(ok&&b){const r=b.getBoundingClientRect();D.spark(r.left+r.width/2,r.top+r.height/2,10)}if(!D.mates().length)setTimeout(()=>{if(ph==='q'&&ans)reveal()},P.solo?250:0)}
function reveal(){ph='r';t0=Date.now();last=now(i);D.paint();if(D.crew().length>1&&!Q.ear&&P.o.au)c.say(Q.why||Q.good)}
function nextQ(){const s=now(i+1);if(s.fin)return finish(s);i++;fill();ask()}
function finish(s){clearInterval(tm);ce=s;const me=mine(s);won=0;if(me){const n=s.S.length;won=n>1&&me.pl===1&&s.S.filter(x=>x.pl===1).length===1;if(won){c.win('last');c.gx(50)}if(P.solo)won=c.rec('last',s.end-1)?2:0;else c.rec('last',me.ok)}
  ph='end';D.end();if(won)setTimeout(()=>{for(const x of[.25,.5,.75])D.spark(innerWidth*x,innerHeight*.25,26)},250)}

/* ---------- экран ---------- */
const HRT='<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11.500 1 6.800 1 3.400 3.600 1 6.700 1 9 1 11 2.300 12 4.200 13 2.300 15 1 17.300 1 20.400 1 23 3.400 23 6.800 23 11.500 19 15 12 21z"/></svg>';
const hearts=(l,m)=>`<span class="hts" role="img" aria-label="Жизней: ${l}">${Array.from({length:m},(_,k)=>`<i class="${k<l?'':'x'}">${HRT}</i>`).join('')}</span>`;
const hz=s=>P.o.har||Q?.hz?s:c.bare(s);
function view(R){if(ph==='end')return R.innerHTML=endHtml();const s=now(ph==='r'?i+1:i),me=mine(s),pr=ph==='r'?mine(last||s):null,duel=P.g.st.length>2&&s.A.length===2||P.g.st.length===2,sp=SPEC(i),A=D.crew();
  const by=new Map(s.S.map(x=>[x.id,x])),line=[...A].sort((a,b)=>(by.get(a.id)?.out?1:0)-(by.get(b.id)?.out?1:0)||(b.me?1:0)-(a.me?1:0)).slice(0,duel?2:8);
  R.innerHTML=`<div class="pg la ${duel&&A.length>1?'du':''} ${sp==='sud'?'sd':''}"><div class="gt"><button data-x="quit">Выйти</button><b>Раунд ${i+1}${sp?` · ${SN[sp][0]}`:''}</b>${T&&ph==='q'?`<span class="tmr" style="--p:1"><b>${T}</b></span>`:'<span class="tmr no"></span>'}</div>
  ${A.length>1?`<div class="ar1">${duel?'<p class="dl">Финальная дуэль</p>':''}${line.map(p=>{const x=by.get(p.id),d=(p.y?.m||'').length>i;return`<div class="${x.out?'out':''} ${ph==='r'&&!x.out?(p.y?.m||'')[i]==='Y'?'gy':'gn':''}">${D.ava(p.id,p.n,d&&ph==='q'?'dn1':'')}<b>${h(p.me?'я':p.n)}</b>${x.out?'<small>вне игры</small>':hearts(x.l,P.o.l)}</div>`}).join('')}</div>${duel?'':`<p class="nt">В игре: ${s.A.length} из ${A.length}</p>`}`:''}
  ${ph==='spec'?`<div class="spc"><h2>${SN[sp][0]}</h2><p>${SN[sp][1]}</p></div>`:qHtml(me)}
  <div class="my">${me?me.out?`<p class="nt">Жизни кончились.${A.length>1?' Можно досмотреть, кто победит.':''}</p>`:`${hearts(me.l,P.o.l)}${me.sh?'<b class="shd">Щит</b>':`<small>${me.st%5?`До щита: ${5-me.st%5}`:''}</small>`}${two&&ph==='q'&&!ans&&Q.o?.length===4?`<button data-x="two">Убрать два: ${two}</button>`:''}`:'<p class="nt">Ты смотришь эту игру.</p>'}</div></div>`;
  if(pr&&me&&me.l<pr.l){const e=$$('.my .hts i')[me.l];e?.classList.add('brk')}}
function qHtml(me){const q=Q,done=ph==='r',can=playing()&&!ans&&!done;let b='';
  const cls=x=>!done?ans?.v===x?'pick':'':x===q.good?'ok':ans?.v===x?'no':'dim';
  if(q.or){const L=[0,...ord];b=`<p class="sl0" lang="ar">${done?h(hz(q.why)):L.map(k=>`<button data-x="un" data-i="${k}">${h(hz(q.or[k]))}</button>`).join(' ')}</p>${done?'':`<div class="tk">${q.mx.map(k=>`<button lang="ar" data-x="tk" data-i="${k}" ${ord.includes(k)||!can?'disabled':''}>${h(hz(q.or[k]))}</button>`).join('')}</div>`}`}
  else if(q.wr)b=`<p class="inp ${done?ans?.ok?'ok':'no':''}" lang="ar" dir="rtl">${h(done?q.good:ans?ans.v||'…':typ)||'<i></i>'}</p>${can?D.kbd(P.o.st)+'<div class="row"><button data-x="give">Не знаю</button><button class="go" data-x="send">Ответить</button></div>':''}`;
  else b=`<div class="os ${q.ph?'phs':''} ${q.o.some(x=>x.length>22)?'one':''}">${q.o.map(x=>`<button data-x="o" data-v="${h(x)}" ${q.ar||q.ph?'lang="ar"':''} class="${cls(x)}" ${!can||cut.includes(x)?'disabled':''} ${cut.includes(x)?'style="visibility:hidden"':''}>${q.ph?`<img src="${c.clr(x).f}" alt="">${done?`<span>${h(hz(x))}</span>`:''}`:h(q.ar?hz(x):x)}</button>`).join('')}</div>`;
  const y=D.crew().filter(p=>(p.y?.m||'')[i]==='Y').length,N=last?.A.length||0;
  const shown=q.ear&&!c.voice()?`<p class="bq" lang="ar">${h(hz(q.ear))}</p>`:'';
  return`<div class="qc"><p class="hd">${q.h}</p>${q.img?`<img class="qi" src="${q.img}" alt="">`:''}${q.gap?`<p class="bq gp" lang="ar">${h(hz(q.gap))}</p>`:q.q?`<p class="bq" lang="ar">${h(hz(q.q))}</p>`:''}${q.ear?shown||`<button class="er" data-x="say" aria-label="Послушать ещё раз"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 8.500a5 5 0 010 7M18.500 6a8.500 8.500 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></button>`:''}${q.qr?`<p class="qr ${q.gap?'s':''}">${h(q.qr)}</p>`:''}</div>${b}
  <div class="fb" aria-live="polite">${done?`<p class="${ans?ans.ok?'y':'n':''}">${ans?ans.ok?'Верно':ans.v===null?'Время вышло':'Неверно':''}${N>1?`<small> Верно ответили: ${y} из ${N}</small>`:''}</p>${q.or?'':`<p class="wy"><span lang="ar">${h(q.why||q.w?.a||'')}</span> ${h(q.whr||(q.w?sh(q.w):''))}</p>`}`:`<p class="wt"></p>`}</div>`}
function endHtml(){const s=ce,me=mine(s),n=s.S.length,L=[...s.S].sort((a,b)=>a.pl-b.pl),A=new Map(D.crew().map(p=>[p.id,p])),tot=(P.y?.m||'').length,ok=me?.ok||0,win=L.filter(x=>x.pl===1);
  const nm=x=>h(A.get(x.id)?.me?'Ты':D.name(x.id)),ttl=P.solo?`Раундов: ${s.end-1}`:win.length>1?'Ничья':win[0].id===c.net.id()?'Победа за тобой!':`Победа: ${nm(win[0])}`;
  return`<div class="pg en"><div class="gt"><button data-x="quit">Выйти</button></div><div class="crn">${P.solo?'':D.ava(win[0].id,D.name(win[0].id),'xl')}<h2>${ttl}</h2>${P.solo?`<p>${won?'Новый рекорд':`Рекорд: ${c.rec('last')}`}</p>`:me?`<p>Твоё место: ${me.pl} из ${n}</p>`:''}</div>
  ${me&&tot?`<div class="nums"><div><b>${Math.round(ok/tot*100)}%</b>верных ответов</div><div><b>${((P.y.s||0)/1000).toFixed(1).replace('.',',')} с</b>в среднем на ответ</div><div><b>+${ok*5+(won===true?50:0)}</b>очков</div></div>`:''}
  ${n>1?`<table class="rk">${L.map(x=>`<tr class="${x.id===c.net.id()?'me':''}"><td>${x.pl}. ${nm(x)}</td><td>${x.left?'выход':x.out?`раунд ${x.out}`:hearts(x.l,P.o.l)}</td><td>верно ${x.ok}</td></tr>`).join('')}</table>`:''}
  ${errs.length?`<h3>Твои ошибки</h3><div class="er2">${errs.map(q=>`<p><span lang="ar">${h(q.why||q.w?.a||q.good)}</span><small>${h(q.whr||(q.w?sh(q.w):''))}</small></p>`).join('')}</div>`:me?'<p>Ни одной ошибки.</p>':''}
  <div class="bt"><button class="go" data-x="again">${P.solo?'Ещё раз':'Реванш'}</button>${errs.some(q=>q.w)?'<button data-x="fix">Повторить ошибки</button>':''}</div></div>`}
function act(f,d,b){if(f==='o')reply(d.v);else if(f==='say')c.say(Q.ear);else if(f==='tk'){if(!playing()||ans)return;ord.push(+d.i);D.paint();if(ord.length===Q.mx.length)reply([0,...ord].map(k=>Q.or[k]).join(' '))}else if(f==='un'){if(+d.i&&!ans){ord=ord.filter(k=>k!==+d.i);D.paint()}}
  else if(f==='send'){if(typ.trim())reply(typ)}else if(f==='give')reply('');else if(f==='two'){if(!two||ans)return;two--;cut=c.shuf(Q.o.filter(x=>x!==Q.good)).slice(0,2);D.paint()}else if(f==='again')D.again();else if(f==='fix')c.drill(errs.map(q=>q.w).filter(Boolean))}
document.addEventListener('click',e=>{const b=e.target.closest?.('.pt.last .kb button');if(b&&ph==='q'&&!ans){typ=D.type(typ,b.dataset.c);const p=$('.inp');if(p)p.textContent=typ}});
D.reg('last',{t:'Последний оставшийся',ar:'الْبَقَاءُ لِلْأَخِيرِ',m:'k',cls:'last',min:2,max:50,def:{w:'all',l:3,s:15,d:1,har:1,au:1,hi:1,st:0},
  rules:['Вопрос у всех один и тот же. За ошибку или опоздание минус жизнь.','Пять верных подряд дают щит от одной ошибки.','Раунды 7, 15 и 23 спасают: верный ответ вернёт жизнь, ошибка ничего не отнимет.','Раунды с 11 по 13 быстрые, на ответ не больше шести секунд.','С 20 раунда одна ошибка выбивает из игры. Спасёт только щит.','Если последние выбыли разом, они играют ещё один раунд.','После 30 раунда побеждает тот, у кого больше жизней, потом больше верных ответов.','«Убрать два» оставляет один неверный вариант. Есть дважды за игру.'],
  fit:W=>{c=D.ctx();return W},opts:(o,seg,swi,solo)=>`<p class="lb">Жизни</p>${seg('l',[[1,'1'],[3,'3'],[5,'5']],o.l)}<p class="lb">Секунд на ответ</p>${seg('s',[...(solo?[[0,'Без времени']]:[]),[5,'5'],[10,'10'],[15,'15'],[20,'20'],[30,'30']],o.s||solo?o.s:15)}<p class="lb">Сложность</p>${seg('d',[[0,'Лёгкая'],[1,'Средняя'],[2,'Сложная']],o.d)}<div class="sws">${swi('har','Огласовки',o.har)}${swi('au','Озвучка',o.au)}${swi('hi','Подсказки',o.hi)}${swi('st','Писать с огласовками',o.st)}${solo?'':swi('t','Я веду и не играю',o.t)}</div>`,
  sum:o=>`Жизней ${o.l}, ${o.s||15} секунд${o.d===2?', сложная':o.d===0?', лёгкая':''}`,
  start,view,act,peer:()=>{if(ph==='q'||ph==='r')softPaint()},quit:()=>{if(inn()&&P.y&&!P.solo){P.y={...P.y,q:1}}},stop:()=>clearInterval(tm),T:{quiz,build,sim,gen,ANT,SYN,SPEC,st:()=>({i,ph,Q,ans,typ}),cur:()=>ph==='q'?Q:null}});
// ответы друзей не должны перерисовывать вопрос под пальцем: меняем только верхнюю строку
function softPaint(){if(!D.alive()||P.ph!=='play'||rt)return;rt=setTimeout(()=>{rt=0;const a=$('.ar1');if(!a||ph!=='q')return;const M=new Map(D.crew().map(p=>[p.me?'я':p.n,p]));a.querySelectorAll('div').forEach(e=>{const p=M.get(e.querySelector('b:not(.av b)')?.textContent)||M.get(e.children[1]?.textContent);if(p)e.querySelector('.av')?.classList.toggle('dn1',(p.y?.m||'').length>i)})},150)}
})();
