{
/* Текст Корана здесь только показывается. Он лежит в data/quran.json и нигде не изменяется. */
const $=(s,r=document)=>r.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const app=$('#app'),sheet=$('#sheet');
const DAY=864e5,GAP=[0,1,3,7,16,35],ST=['Не изучал','Учу','Знаю слабо','Знаю'];
const day=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const week=()=>{const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return day(d)};
const TABS=[['lesson','Урок'],['quran','Коран'],['games','Игры'],['class','Класс']],OLD={today:'lesson',lessons:'lesson',forms:'forms'};
const PRON=['я','ты (мужчине)','ты (женщине)','он','она','вы двое','они двое (м.)','они двое (ж.)','мы','вы (мужчинам)','вы (женщинам)','они (м.)','они (ж.)'];
const PAR=['أَنَا','أَنْتَ','أَنْتِ','هُوَ','هِيَ','أَنْتُمَا','هُمَا','هُمَا','نَحْنُ','أَنْتُمْ','أَنْتُنَّ','هُمْ','هُنَّ'];
const TENSE=['Прошедшее','Настоящее','Будущее','Повеление'],IMP=[1,2,5,9,10];
const WHO=[['мужчине','يَا أَخِي',0],['женщине','يَا أُخْتِي',1],['мальчику','يَا بُنَيَّ',0],['девочке','يَا بُنَيَّتِي',1],['двоим','أَنْتُمَا',2],['мужчинам','يَا إِخْوَتِي',3],['женщинам','يَا أَخَوَاتِي',4]];
const PHR=[
['Мир тебе','السَّلَامُ عَلَيْكَ|السَّلَامُ عَلَيْكِ|السَّلَامُ عَلَيْكُمَا|السَّلَامُ عَلَيْكُمْ|السَّلَامُ عَلَيْكُنَّ'],
['Как дела?','كَيْفَ حَالُكَ؟|كَيْفَ حَالُكِ؟|كَيْفَ حَالُكُمَا؟|كَيْفَ حَالُكُمْ؟|كَيْفَ حَالُكُنَّ؟'],
['Откуда ты?','مِنْ أَيْنَ أَنْتَ؟|مِنْ أَيْنَ أَنْتِ؟|مِنْ أَيْنَ أَنْتُمَا؟|مِنْ أَيْنَ أَنْتُمْ؟|مِنْ أَيْنَ أَنْتُنَّ؟'],
['Ты студент?','هَلْ أَنْتَ طَالِبٌ؟|هَلْ أَنْتِ طَالِبَةٌ؟|هَلْ أَنْتُمَا طَالِبَانِ؟|هَلْ أَنْتُمْ طُلَّابٌ؟|هَلْ أَنْتُنَّ طَالِبَاتٌ؟'],
['Где ты живёшь?','أَيْنَ تَسْكُنُ؟|أَيْنَ تَسْكُنِينَ؟|أَيْنَ تَسْكُنَانِ؟|أَيْنَ تَسْكُنُونَ؟|أَيْنَ تَسْكُنَّ؟'],
['Что ты хочешь?','مَاذَا تُرِيدُ؟|مَاذَا تُرِيدِينَ؟|مَاذَا تُرِيدَانِ؟|مَاذَا تُرِيدُونَ؟|مَاذَا تُرِدْنَ؟'],
['Садись, пожалуйста','اِجْلِسْ مِنْ فَضْلِكَ|اِجْلِسِي مِنْ فَضْلِكِ|اِجْلِسَا مِنْ فَضْلِكُمَا|اِجْلِسُوا مِنْ فَضْلِكُمْ|اِجْلِسْنَ مِنْ فَضْلِكُنَّ'],
['Прочитай урок','اِقْرَأِ الدَّرْسَ|اِقْرَئِي الدَّرْسَ|اِقْرَآ الدَّرْسَ|اِقْرَؤُوا الدَّرْسَ|اِقْرَأْنَ الدَّرْسَ'],
['Не бойся','لَا تَخَفْ|لَا تَخَافِي|لَا تَخَافَا|لَا تَخَافُوا|لَا تَخَفْنَ'],
['Что ты делал вчера?','مَاذَا فَعَلْتَ أَمْسِ؟|مَاذَا فَعَلْتِ أَمْسِ؟|مَاذَا فَعَلْتُمَا أَمْسِ؟|مَاذَا فَعَلْتُمْ أَمْسِ؟|مَاذَا فَعَلْتُنَّ أَمْسِ؟'],
['Куда пойдёшь завтра?','إِلَى أَيْنَ سَتَذْهَبُ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبِينَ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبَانِ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبُونَ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبْنَ غَدًا؟'],
['Да благословит тебя Аллах','بَارَكَ اللهُ فِيكَ|بَارَكَ اللهُ فِيكِ|بَارَكَ اللهُ فِيكُمَا|بَارَكَ اللهُ فِيكُمْ|بَارَكَ اللهُ فِيكُنَّ'],
['Да воздаст тебе Аллах благом','جَزَاكَ اللهُ خَيْرًا|جَزَاكِ اللهُ خَيْرًا|جَزَاكُمَا اللهُ خَيْرًا|جَزَاكُمُ اللهُ خَيْرًا|جَزَاكُنَّ اللهُ خَيْرًا']].map(([r,f])=>({r,f:f.split('|')}));

const FRAZ=new Map(),PAIR=new Map();                        // фразы с пропуском; противоположные и близкие слова
let GOAL={},Q=[],LEM=[],UNITS=[],BOOK=null,VERB={},A=[],TOK=0;      // данные
let STORY=[],PIC={};
let WORDS=[],BYL=new Map(),ROOT=new Map(),KIN=new Map(),AT=new Map();  // слова и связи с Кораном
let S={w:{},my:[],unit:'2-1',xp:0,wk:week(),wxp:0,days:{},duels:{},nick:'',les:0,ep:0,t:0};
let V={tab:'lesson'},run=null,timer=0,db=null,uid=null,canShare=false,players=[],tts=null,dl=null;
const draft={};
const KEY='arabic-quran-v1';
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch{}

/* ---------- сохранение ---------- */
let sv=0,tl=0;
function save(){
  S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
  if(PH){clearTimeout(tl);tl=setTimeout(remTell,400)}clearTimeout(sv);sv=setTimeout(push,2500);
}
let busy=false,again=false,loaded=false;
async function push(){
  if(!db||!uid||!loaded)return;if(busy){again=true;return}busy=true;
  try{await db.doc('data/users/'+uid+'/progress').set(JSON.parse(JSON.stringify(S)))}catch{}
  if(S.nick)try{const d=Object.fromEntries(Object.entries(S.duels).slice(-20));
    await db.doc('players/'+uid).set({nick:S.nick,wk:week(),wxp:S.wk===week()?S.wxp:0,xp:S.xp,known:count(3),streak:streak(),road:steps(),duels:d,...(rmOut_?{r:rmOut_}:{})});canShare=true}catch{canShare=false}
  busy=false;if(again){again=false;push()}
}
function merge(o){
  if(!o||typeof o!=='object')return;
  for(const[k,v]of Object.entries(o.w||{}))if(!S.w[k]||(v.t||0)>(S.w[k].t||0))S.w[k]=v;
  for(const m of o.my||[])if(!S.my.some(x=>x.a===m.a))S.my.push(m);
  for(const d of o.dl||[])if(!(S.dl||[]).some(x=>x.i===d.i))S.dl=[...(S.dl||[]),d];
  for(const[k,v]of Object.entries(o.days||{}))S.days[k]=Math.max(S.days[k]||0,+v||0);S.rem=S.rem||o.rem;S.rc=S.rc||o.rc;S.goal={...o.goal,...S.goal};S.lk=S.lk||o.lk;S.duels={...o.duels,...S.duels};S.pid=S.pid||o.pid;S.rm=S.rm||o.rm;S.xp=Math.max(S.xp,o.xp||0);S.les=Math.max(S.les||0,o.les||0);S.ep=Math.max(S.ep||0,o.ep||0);
  if(o.wk===week())S.wxp=S.wk===o.wk?Math.max(S.wxp,o.wxp||0):o.wxp,S.wk=o.wk;
  if((o.t||0)>S.t||!S.nick){S.nick=o.nick||S.nick;if((o.t||0)>S.t)S.unit=o.unit||S.unit}
}
async function connect(){
  if(!window.claude?.use)return;
  claude.use('tts').then(t=>{tts=t}).catch(()=>{});claude.use('downloads').then(t=>{dl=t}).catch(()=>{});
  try{
    const[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return;
    db=d;uid=await u.id();if(!uid)return;
    const s=await db.doc('data/users/'+uid+'/progress').get();
    if(s.exists)merge(s.data());
    loaded=true;index();if(!run)render();
    rmConnect();db.collection('players').onSnapshot(q=>{players=q.docs.map(x=>({id:x.id,...x.data()}));rmWeb?.();if(V.tab==='class'&&!run&&!S.rm&&document.activeElement?.tagName!=='INPUT')render()},()=>{});
    push();
  }catch{}
}

/* ---------- слова ---------- */
const bare=s=>s.normalize('NFC').replace(/[\u064b-\u065f\u0670\u0640]/g,'');
const norm=s=>bare(s).replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[ءؤئ]/g,'');
function index(){
  WORDS=[];BYL=new Map();ROOT=new Map();
  for(const u of UNITS)for(const w of u.w)WORDS.push(w),w.u=u.id;
  for(const m of S.my)WORDS.push(m);
  // остальные слова учебника: ищутся, учатся отдельной кнопкой, основной урок темы не удлиняют
  if(BOOK){const has=new Map(WORDS.map(w=>[w.a,w]));for(const u of UNITS)u.x=[];for(const u of UNITS)for(const x of BOOK[u.id]||[]){let w=has.get(x.a);if(!w&&x.r){w=x;w.u=u.id;w.x=1;has.set(w.a,w);WORDS.push(w)}if(w&&x.n&&!w.n)w.n=x.n;if(w&&!u.x.includes(w))u.x.push(w)}}
  // слова серий, которых нет в темах учебника
  const own=new Set(WORDS.map(w=>w.a));for(const e of STORY)for(const[a,r,,,l,k]of e.w||[])if(r&&!own.has(a)){own.add(a);WORDS.push({a,r,l:l?[l]:[],k:k||'',u:'st'})}
  FM=SX=null;
  for(const w of[...WORDS.filter(w=>!w.x),...WORDS.filter(w=>w.x)]){for(const l of w.l||[])if(!BYL.has(l))BYL.set(l,w);if(w.k){if(!ROOT.has(w.k))ROOT.set(w.k,[]);ROOT.get(w.k).push(w)}}
}
/* ---------- новые слова из диалогов ---------- */
let FM=null;
const TKN=/[\u0621-\u063a\u0641-\u0652\u0670\u0671]+/g,nf=s=>bare(s).replace(/[أإآٱ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ى/g,'ي');
// служебные слова и обращения в список новых не попадают
const SKIP=new Set('يا ما ماذا لماذا هل من مَن في عن علي الي لا لم لن نعم هو هي هم انا انت نحن انتم هذا هذه ذلك تلك هنا هناك اين كيف متي كم ان انه اني لكن او ام ثم قد مع كان كانت الله لله اللهم لي لك له لها عليكم السلام وعليكم معي معك فيه فيها اي الذي التي ايضا الان'.split(' ').map(nf));
// по форме из диалога находим слово темы: начальная форма, множественное число, формы глагола, приставки и окончания
function known(t){
  if(!FM){FM=new Map();const add=(f,w)=>{const k=nf(f);if(k&&!FM.has(k))FM.set(k,w)};for(const w of WORDS){add(w.a,w);if(w.p)w.p.split(/[،,/]/).forEach(p=>add(p.trim(),w))}for(const w of WORDS)if(w.n)add(w.n,w);for(const w of WORDS)if(VERB[w.a])for(const fs of VERB[w.a])for(const f of fs)add(f,w)}
  const x=nf(t),P=['','ال','و','ف','ب','ل','س','وال','بال','فال','كال','لل','وس','ول'],E=['','ه','ها','هم','هما','ك','كم','ي','نا','ني','ا'];
  for(const p of P){if(!x.startsWith(p))continue;const y=x.slice(p.length);for(const e of E){if(e&&!y.endsWith(e))continue;const z=e?y.slice(0,-e.length):y;if((p||e)&&z.length<3)continue;const w=FM.get(z)||z.endsWith('ت')&&FM.get(z.slice(0,-1)+'ة')||!e&&z.endsWith('ة')&&z.length>3&&FM.get(z.slice(0,-1));if(w)return w}}
  return null}
// убрать «ال» и окончание, чтобы осталась форма для словаря
const lemma=t=>{let x=t.normalize('NFC');const m=/^[وفب]?[\u064b-\u0652]*[اٱ][\u064b-\u0652]*ل[\u064b-\u0652]*(?=[\u0621-\u064a]{1}[\u064b-\u0652]*[\u0621-\u064a])/.exec(x);if(m&&bare(x).length>4)x=x.slice(m[0].length).replace(/^(.)([\u064b-\u0650\u0652]?)\u0651([\u064b-\u0650\u0652]?)/,'$1$2$3');return x.replace(/[\u064b-\u0650\u0652]+$/,'').replace(/([\u064b\u064c\u064d])?ا$/,(z,q)=>q?'':z)};
function parseDlg(text){const ls=text.split('\n').map(l=>l.trim()).filter(Boolean),seen=new Set(ls.flatMap(l=>(/^([^:؟.،]{1,24}):/.exec(l)?.[1].match(TKN)||[]).map(nf))),o=[];let kn=0;
  ls.forEach((l,i)=>{for(const f of l.replace(/^[^:؟.،]{1,24}:/,'').match(TKN)||[]){const n=nf(f);if(n.length<2||SKIP.has(n)||seen.has(n))continue;seen.add(n);const w=known(f);const a=w?w.a:lemma(f);if(o.some(x=>nf(x.a)===nf(a)))continue;if(w&&sOf(w)>1){kn++;continue}o.push({f,i,w,a,r:w?w.r:''})}});return{ls,o,kn}}
// источник слов: серия истории или диалог урока; w: слово, реплика, форма в реплике
const srcE=n=>{const e=STORY[n];return e&&e.w&&{k:'e'+n,t:`Серия ${n+1}. ${e.t}`,w:e.w.map(([a,,i,f])=>({w:byA(a),f,a:e.x[i].a||e.x[i].o[0],r:e.x[i].r||e.x[i].q})).filter(x=>x.w)}};
const srcD=d=>({k:'d'+d.i,t:d.n,u:d.u,x:d.x,w:d.w.map(([a,i,f])=>({w:byA(a),f,a:d.x.split('\n')[i]||'',r:''})).filter(x=>x.w)});
const src=k=>k[0]==='e'?srcE(+k.slice(1)):(d=>d&&srcD(d))((S.dl||[]).find(d=>String(d.i)===k.slice(1)));
const fresh=s=>s.w.filter(x=>!sOf(x.w));
const srcs=()=>[...(S.dl||[]).filter(d=>d.u===S.unit).map(srcD),...Array.from({length:Math.min(S.ep||0,STORY.length)},(_,i)=>srcE(S.ep-1-i)),...(S.dl||[]).filter(d=>d.u!==S.unit).map(srcD)].filter(Boolean);
const hl=(a,f,g)=>a.split(' ').map(t=>t===f||!a.split(' ').includes(f)&&t.includes(f)?(g?'……':`<mark>${h(t)}</mark>`):g?t:h(t)).join(' ');
const words5=n=>n%10===1&&n%100!==11?'слово':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'слова':'слов';
const lnCard=x=>({w:x.w,card:1,ln:hl(x.a,x.f),lr:x.r});
function lnGap(x,all){const o=[x.f],no=new Set([nf(x.f)]);for(const y of shuf([...all.filter(z=>z!==x).map(z=>z.f),...shuf(WORDS).slice(0,8).map(w=>w.a)]))if(o.length<4&&!no.has(nf(y)))no.add(nf(y)),o.push(y);return{w:x.w,q:x.r||x.w.r,h:'Вставь слово в диалог',gap:hl(x.a,x.f,1),good:x.f,o:shuf(o),ar:1,why:x.a}}
// тренировка: по три слова, сначала знакомство в реплике, потом проверка, в конце весь диалог с пропусками
function talk(k){const s=src(k);if(!s)return;const f=fresh(s).slice(0,6),ws=f.length?f:shuf(s.w).slice(0,8),qs=[];if(!ws.length)return;
  for(let i=0;i<ws.length;i+=3){const g=ws.slice(i,i+3);if(f.length)qs.push(...g.map(lnCard));qs.push(...shuf(g).map(x=>qHard(x.w)))}
  qs.push(...ws.filter(x=>x.a).map(x=>lnGap(x,s.w)),...shuf(ws).map(x=>canSpell(x.w)&&Math.random()<.5?qSpell(x.w):qHard(x.w,1)));start(qs,{title:s.t,...(s.u?{back:s.u}:{})})}
const chips=s=>`<div class="chips">${s.w.map(x=>`<button data-a="word" data-w="${h(x.w.a)}"><span class="ar s${sOf(x.w)}" lang="ar">${h(x.w.a)}</span><small>${h(x.w.r)}</small></button>`).join('')}</div>`;
const talkBtn=s=>{const n=fresh(s).length;return`<button class="${n?'go':''} wide" data-a="talk" data-k="${s.k}">${n?`Учить новые слова: ${n}`:'Повторить слова'}</button>`};
const talkRow=()=>{const s=srcs().find(x=>fresh(x).length);if(!s)return'';const n=fresh(s).length;return`<button class="rowbtn hot" data-a="talk" data-k="${s.k}"><b>Новых слов из диалога: ${n}</b><span>${h(s.t)}</span></button>`};
// раздел в теме: диалоги урока
function dlgHtml(u){const D=(S.dl||[]).filter(d=>d.u===u.id),n=V.dn;
  if(n&&n.u===u.id)return`<section class="dlg"><h3>Новые слова диалога</h3><p>${n.o.length?'Проверь перевод. Где перевода нет, впиши его. Лишнее слово убери.':'Новых слов нет, ты знаешь весь диалог.'}${n.kn?` Уже знаешь: ${n.kn}.`:''}</p>${n.o.map((x,i)=>`<div class="dw"><input class="ar" dir="rtl" lang="ar" data-dn="${i}" data-f="a" value="${h(x.a)}" aria-label="Слово" ${x.w?'readonly':''}><input data-dn="${i}" data-f="r" value="${h(x.r)}" placeholder="перевод" aria-label="Перевод" ${x.w?'readonly':''} autocomplete="off"><button data-a="dnrm" data-i="${i}" aria-label="Убрать слово">✕</button></div>`).join('')}<div class="row end"><button data-a="dnno">Отмена</button>${n.o.length?'<button class="go wide" data-a="dnok">Сохранить и учить</button>':''}</div><p id="dmsg" aria-live="polite"></p></section>`;
  return`<section class="dlg"><h3>Диалоги урока</h3>${D.map(d=>{const s=srcD(d);return`<article><b>${h(d.n)}</b>${chips(s)}<details><summary>Текст диалога</summary><p class="ar" lang="ar" style="white-space:pre-line">${h(d.x)}</p></details><div class="row">${talkBtn(s)}<button data-a="dlrm" data-i="${d.i}">Удалить</button></div></article>`}).join('')}
  <details${D.length?'':' open'}><summary>Добавить диалог</summary><label for="dlg">Вставь арабский текст диалога или только новые слова. Незнакомые слова приложение найдёт само.</label><textarea id="dlg" rows="5" dir="rtl" lang="ar" class="ar">${h(draft.dlg||'')}</textarea><div class="row"><button class="sun" data-a="dnew">Найти новые слова</button></div></details><p id="dmsg" aria-live="polite"></p></section>`}
const sOf=w=>S.w[w.a]?.s||0,count=n=>WORDS.filter(w=>sOf(w)===n).length;
const unit=id=>id==='my'?{id:'my',ru:'Мои слова',ar:'كَلِمَاتِي',w:S.my.filter(m=>m.u==='my')}:UNITS.find(u=>u.id===id);
const suraW=n=>[...new Set(Q[n-1].f.map(l=>BYL.get(l)).filter(Boolean))];
const wordsOf=id=>[...(unit(id)?.s?suraW(unit(id).s):unit(id)?.w||[]),...(id==='my'?[]:S.my.filter(m=>m.u===id))];
const uName=u=>u.id==='my'?u.ru:u.b==='Q'?u.ru:u.b==='S'?`Сура ${u.n}. ${u.ru}`:`Книга ${u.b}, тема ${u.n}. ${u.ru}`;
function setS(w,s){const o=S.w[w.a]||{e:0};S.w[w.a]={...o,s,q:0,b:s===3?2:0,d:s===3?inDays(1):Date.now(),t:Date.now()};if(!s)S.w[w.a].d=0;save()}
function xp(n){if(S.rm){S.rm.p=(S.rm.p||0)+n;rmPut()}if(S.wk!==week()){S.wk=week();S.wxp=0}S.xp+=n;S.wxp+=n;S.days[day()]=(S.days[day()]||0)+n}
// счёт растёт не чаще раза в день: зелёный цвет только после верных ответов в три разных дня;
// если слово было знакомо до урока (верно в проверке), хватает двух разных дней
const inDays=n=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n).getTime()};
function grade(w,ok,check){
  const now=Date.now(),o={s:0,b:0,e:0,d:0,...S.w[w.a]};
  if(ok){xp(10);if(o.d<=now){if(check&&!o.s)o.q=1;o.b=Math.min(5,o.b+1);if(o.q&&o.b===2)o.b=3;o.d=inDays(GAP[o.b])}o.s=o.s===3||o.b>=3?3:o.s||1}
  else{o.e++;o.s=check||o.s===3||o.e>1?2:1;o.b=0;o.q=0;o.d=now}
  o.t=now;S.w[w.a]=o;save();
}
// слово закреплено: известно или отвечено верно в два разных дня
const firm=w=>{const o=S.w[w.a];return!!o&&(o.s===3||o.b>=2)};
const suraLeft=n=>suraW(n).filter(w=>!firm(w)).length;
// аяты, где закреплено каждое слово, и аяты, где не хватает одного
const opened=()=>{const F=new Set(WORDS.filter(firm).flatMap(w=>w.l)),open=[],near=[];
  for(const a of A){let miss=null,k=0;for(const l of a.l)if(l>=0&&!F.has(l)&&l!==miss){miss=l;if(++k>1)break}if(!k)open.push(a);else if(k===1&&a.l.length>2&&BYL.has(miss))near.push([a,miss])}
  return{open,near:near.sort((x,y)=>y[0].l.length-x[0].l.length)}};
const due=()=>WORDS.filter(w=>{const o=S.w[w.a];return o&&o.s&&o.d<=Date.now()});
// один пропуск на семь дней серию не прерывает
function streak(){let n=0,gap=9,d=new Date();if(!S.days[day(d)])d.setDate(d.getDate()-1);
  for(;;d.setDate(d.getDate()-1)){if(S.days[day(d)]){n++;gap++;continue}const p=new Date(d);p.setDate(p.getDate()-1);if(n&&gap>=6&&S.days[day(p)]){gap=0;continue}return n}}
const GOALXP=100,steps=()=>Object.values(S.days).filter(x=>x>=GOALXP).length,today=()=>S.days[day()]||0;
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c,daysW=n=>`${n} ${plural(n,'день','дня','дней')}`;
function covered(){let n=0;LEM.forEach((l,i)=>{const w=BYL.get(i);if(w&&sOf(w)>=2)n+=l[2]});return 100*n/TOK}

/* ---------- Коран: только показ и поиск ---------- */
const lemS=l=>{const w=BYL.get(l);return w?sOf(w):0};
const kin=l=>{const r=LEM[l]?.[1];return r&&(ROOT.get(r)||[]).find(w=>sOf(w)>0)};
// знак U+065C есть только в 11:41, его верно рисует версия 0.09 мединского шрифта
const qWordS=(w,r)=>qWord(w,0,r,UNITS.filter(x=>x.b==='2').flatMap(x=>x.w));
const qf=a=>a.x.includes('\u065c')?' q9':'';
function ayahHtml(a,tg,plain){ // делим по пробелам и возвращаем те же символы и те же пробелы
  let i=0;return a.x.split(/(\s+)/).map(t=>{
    if(!t||/^\s+$/.test(t))return t;const l=a.l[i++];if(l<0)return h(t);
    const s=plain?0:lemS(l);return`<span data-l="${l}" class="${s?'s'+s:!plain&&kin(l)?'rt':''}${tg?.has(l)?' tg':''}">${h(t)}</span>`}).join('');
}
const cov=ls=>{const t=ls.filter(l=>l>=0);return t.length?t.filter(l=>lemS(l)>0).length/t.length:0};
const lems=ws=>new Set(ws.flatMap(w=>w.l||[]));
function find(tg,size=1,n=20){
  const r=[];
  for(let i=0;i+size<=A.length;i++){
    if(A[i].s!==A[i+size-1].s)continue;
    const l=size===1?A[i].l:A.slice(i,i+size).flatMap(a=>a.l),d=new Set(l.filter(x=>tg.has(x)));
    if(!d.size||l.length>32*size)continue;
    r.push({i,size,d:d.size,c:cov(l),v:d.size*3+cov(l)*6-l.length/(14*size)});
  }
  r.sort((a,b)=>b.v-a.v||a.i-b.i);const out=[];
  for(const x of r){if(out.length>=n)break;if(size===1||!out.some(o=>Math.abs(o.i-x.i)<size))out.push(x)}
  return out;
}
const cite=a=>`Сура «${Q[a.s-1][3]}», ${a.s}:${a.v}`;
const legend=()=>S.leg?'<div class="row"><button class="quiet" data-a="leg">Что значат цвета?</button></div>':`<div class="key"><span>Чёрное: не изучал</span><span class="s1">Синее: учу</span><span class="s2">Красное: знаю слабо</span><span class="s3">Зелёное: знаю</span><span class="rt">Пунктир: знаком корень</span><button class="quiet" data-a="leg">Понятно</button></div>`;
// чтение: отдельная запись на каждый аят, номер файла = сура и аят
const RC=[['Alafasy_128kbps','Мишари Рашид Аль-Афаси'],['Husary_128kbps','Махмуд Халиль Аль-Хусари'],['Husary_Muallim_128kbps','Аль-Хусари, учебное чтение'],['Minshawy_Murattal_128kbps','Мухаммад Сиддик Аль-Миншави'],['Abdul_Basit_Murattal_192kbps','Абдуль-Басит Абдус-Самад'],['Abdurrahmaan_As-Sudais_192kbps','Абдуррахман Ас-Судайс'],['MaherAlMuaiqly128kbps','Махир Аль-Муайкли'],['Ghamadi_40kbps','Саад Аль-Гамиди']];
const rc=()=>RC.find(x=>x[0]===S.rc)||RC[0],n3=n=>String(n).padStart(3,'0'),mp3=a=>`https://everyayah.com/data/${rc()[0]}/${n3(a.s)}${n3(a.v)}.mp3`;
// страница claude.ai не проигрывает чужой звук, там кнопка открывает запись этого же аята рядом
const AUD=!!window.Phone||!window.claude?.use;let au=null,auI=-1,auS='',toastT=0;
const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,4000)};
const audMark=()=>document.querySelectorAll('button.au').forEach(b=>{b.dataset.st=+b.dataset.i===auI?auS:''});
const audStop=()=>{auI=-1;auS='';auSeq=false;au?.pause();audMark()};
// чтение Аль-Афаси лежит в телефоне целиком: каждая сура одним файлом, внутри отдельная запись на каждый аят
const SNP=window.Phone?.audState?window.Phone:window.Reader||null,sndSt=()=>{try{return JSON.parse(SNP.audState())}catch{return{have:0}}};
let sndIx=null,auSeq=false,auURL='';
async function localSrc(a){if(!SNP||!SNP.audHas(a.s))return'';sndIx||=await(await fetch('data/aud.json')).json();const n=sndIx.s[a.s-1][2],o=n.slice(0,a.v-1).reduce((x,y)=>x+y,0);
  if(SNP.src)return SNP.src(a.s,o,n[a.v-1]);const x=await fetch(`q/${n3(a.s)}.bin?o=${o}&n=${n[a.v-1]}`);if(!x.ok)return'';const b=await x.arrayBuffer();if(b.byteLength!==n[a.v-1])return'';return URL.createObjectURL(new Blob([b],{type:'audio/ogg'}))}
async function audPlay(i,home){const a=A[i];if(!a)return;try{speechSynthesis.cancel()}catch{}
  if(!au){au=new Audio();const mute=()=>au.src.startsWith('data:');if(!window.Phone){au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';au.play().catch(()=>{})} // iPhone разрешает звук только прямо в момент нажатия
    au.addEventListener('playing',()=>{if(auI>=0&&!mute()){auS='on';audMark()}});au.addEventListener('waiting',()=>{if(auI>=0){auS='load';audMark()}});
    au.addEventListener('ended',()=>{if(mute())return;const n=A[auI+1];if(auSeq&&n&&n.s===A[auI].s)return seqGo(n.i);audStop();seqMark()});
    au.addEventListener('error',async()=>{if(auI<0||mute())return;const k=auI;if(!au.src.startsWith('blob:')&&SNP?.audHas(A[k].s)){toast('Нет сети. Читает Аль-Афаси, он есть в телефоне.');return audPlay(k,1)}audStop();seqMark();toast('Не удалось загрузить чтение. Проверь интернет.')})}
  au.pause();auI=i;auS='load';audMark();let u='';if(home||rc()===RC[0])try{u=await localSrc(a)}catch{}
  if(auI!==i){if(u)URL.revokeObjectURL(u);return}if(auURL)URL.revokeObjectURL(auURL);auURL=u;au.src=u||mp3(a);au.play().catch(e=>{if(e.name==='NotAllowedError'&&auI===i)audStop()})}
// сура подряд, аят за аятом
const seqMark=()=>{const b=$('#seq');if(b)b.textContent=auSeq&&auI>=0?'Остановить':'Слушать суру'};
function seqGo(i){auSeq=true;if(V.s&&A[i].v>(V.sn||20)){V.sn=A[i].v+10;render()}audPlay(i);seqMark();const e=app.querySelector(`button.au[data-i="${i}"]`)?.closest('.ayah');if(e&&A[i].v>1)e.scrollIntoView({block:'center',behavior:'smooth'})}
const sndRow=()=>{if(!SNP)return'';const x=sndSt();return x.have>=114||!x.net?'':`<button class="rowbtn" data-a="sndget" data-snd><b>${x.load?'Чтение загружается: '+x.pct+'%':'Чтение Корана без интернета'}</b><span>${x.load?SNP.src?'Не закрывай приложение и не гаси экран':'Можно пользоваться приложением':x.err==='room'?'В телефоне мало места, нужно 370 МБ':x.err?'Загрузка прервалась. Нажми, чтобы продолжить':`Скачать весь Коран, ${Math.round((x.size||331e6)/1e6)} МБ. Лучше по Wi-Fi`}</span></button>`};
if(SNP)window.__aud=()=>{for(const e of document.querySelectorAll('[data-snd]'))e.outerHTML=sndRow()||'<p data-snd>Чтение Аль-Афаси в телефоне, интернет больше не нужен.</p>'};
const audBtn=a=>{const l=`Слушать аят ${a.s}:${a.v}, ${rc()[1]}`;return AUD?`<button class="au" data-a="aud" data-i="${a.i}" data-st="${auI===a.i?auS:''}" aria-label="${h(l)}"><i></i></button>`:`<a class="au" href="${mp3(a)}" target="_blank" rel="noopener" aria-label="${h(l)}"><i></i></a>`};
const rcBtn=()=>`<button data-a="rcs">Чтец: ${h(rc()[1])}</button>`;
let rcI=-1;
function rcSheet(){sheet.innerHTML=`<div role="dialog" aria-label="Чтец"><h2>Чтец</h2><div class="rcs">${RC.map(([k,n])=>`<button data-a="rc" data-k="${k}" aria-pressed="${k===rc()[0]}">${h(n)}</button>`).join('')}</div>${sndRow()}<p class="mut">Записи: everyayah.com. ${SNP&&sndSt().have>=114?'Аль-Афаси читает без интернета, остальным нужна сеть.':'Нужен интернет.'}</p><div class="row"><button class="go wide" data-a="close">Готово</button></div></div>`;sheet.hidden=false}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audStop()});
function ayahBlock(a,tg,extra=''){
  const m=V.act===a.i;
  return`<article class="ayah"><div class="q${qf(a)}" lang="ar">${ayahHtml(a,tg)}</div>${V.tr?.[a.i]?`<p>${h(a.r)} <small>(перевод Э. Кулиева)</small></p>`:''}
  <div class="ayr">${audBtn(a)}<button class="quiet" data-a="act" data-i="${a.i}" aria-expanded="${m}">${h(cite(a))}${extra} ${m?'▴':'▾'}</button></div>${m?`<div class="row"><button data-a="tr" data-i="${a.i}">${V.tr?.[a.i]?'Скрыть перевод':'Перевод'}</button><button data-a="work" data-i="${a.i}">Учить аят</button>${rcBtn()}</div>`:''}</article>`;
}
// аят для слова: короткий и по возможности знакомый; not — уже показанный аят
function ayOf(ls,not,su){
  let c=[...new Set(ls.flatMap(l=>AT.get(l)||[]))].map(i=>A[i]).filter(a=>a!==not);if(su&&c.some(a=>a.s===su))c=c.filter(a=>a.s===su);if(!c.length)return not;
  for(const m of[9,14,22])if(c.some(a=>a.l.length<=m&&a.l.length>2)){c=c.filter(a=>a.l.length<=m&&a.l.length>2);break}
  const v=a=>{const n=a.l.length;return cov(a.l)*8-Math.abs(n-8)*.5-(n>22?20:0)-(n<3?4:0)};
  return shuf(c.map(a=>[v(a),a]).sort((x,y)=>y[0]-x[0]).slice(0,4))[0][1];
}

/* ---------- звук ---------- */
let ac;
function snd(k){
  if(S.mute)return;try{ac||=new(window.AudioContext||webkitAudioContext)();ac.resume?.();
    const c=run?.combo||0,N=k==='ok'?[523*2**(Math.min(c,8)/12),784*2**(Math.min(c,8)/12)]:k==='no'?[220,185]:k==='flip'?[660]:[523,659,784,1047];
    N.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*(k==='win'?.12:.07);o.type=k==='no'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(k==='flip'?.05:.13,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+(k==='win'?.5:.24));o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.55)})}catch{}
  try{navigator.vibrate?.(k==='no'?60:k==='win'?[30,40,60]:12)}catch{}
}
const arVoice=()=>{try{return speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang))}catch{}};
const hasSound=()=>!!(arVoice()||tts);
function say(t){audStop();const v=arVoice();if(v){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.8;speechSynthesis.speak(u)}else tts?.speak(t,{language:'ar',rate:.8}).catch(()=>{})}
try{speechSynthesis.getVoices()}catch{}
const sayBtn=t=>hasSound()?`<button data-a="say" data-t="${h(t)}">Прослушать</button>`:'';

/* ---------- вопросы ---------- */
const rnd=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=(a,r=Math.random)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickO=(good,pool,r)=>{const o=[good];const k=new Set([good.normalize('NFC')]);for(const x of shuf(pool,r))if(o.length<4&&x&&!k.has(x.normalize('NFC')))k.add(x.normalize('NFC')),o.push(x);return shuf(o,r)};
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
// близкие по смыслу переводы: вместе в одном вопросе не встречаются, иначе верных ответов было бы два
const SYN=new Map();`ад,геенна,огонь,пламя|милость,милосердный,милостивый,благо,блага,благоденствие,достоинство|хороший,благой,праведный,счастливый|облагодетельствовать,миловать,прощать|вес,ноша,груз,тягость,мельчайшая частица|вести,известия,весть,новость|аллах,господь,божество|победа,помощь,успех,открытие|бедный,бедняк,сирота|большой,великий,большинство,больше,множество,много,многочисленный,изобилие,страсть к приумножению,высокий|мало,маленький,малочисленный|свет,светильник,молния,пламя|страна,город,государство,деревня,селение|дорога,путь,улица|путешествие,поездка|награда,воздаяние,плата,приз,премия,подарок|народ,люди,община,толпа,толпами,владельцы,обитатели,семья|властелин,владыка,царь,господь,покровитель,обладатель,судья|обладатель,владельцы,товарищи,товарищ,друг,сосед|знание,познание,мудрость,разум,мысль|знающий,всезнающий,учёный,мудрый,мудрейший|прощающий,принимающий покаяние,милостивый,милосердный|могущественный,сильный,великий,сила|нижайший,низкий|следующий,грядущий,будущее,последний,другой,последняя жизнь|ночь,вечер,мрак ночи,вечерняя молитва|утро,рассвет,позднее утро,время появления,восход,восток|чистый,очищающий|чистота,омовение|грязный,скверный,зло,порча,нечестие,загрязнение,вред|муж,мужчина,человек|ребёнок,мальчик,малыш,сын,юноша|женщина,дочь,девочка,мать|брак,бракосочетание,пара|дом,здание,дворец|боль,болезнь,вред,тягость|преподаватель,учитель,руководство,имам|речь,слово,выражение,язык|письмо,послание,книга|ветер,воздух,погода|работа,дело,профессия,приказ|искуситель,сатана,наущатель|время,час,год,возраст|забава,игра,хобби,спорт,соревнование|который,кто,тот кто,те,тот,этот,эти|если,если бы,когда,ещё не|кроме,помимо,без,иной|каждый,весь,все|чтобы,что,может быть|жара,тепло,огонь|отдых,каникулы,спокойствие,тишина,безопасность|древесина,дрова,дерево,растение|питание,еда,хлеб,удел,пропитание|печаль,горе,боль|убыток,вред|молитва,призыв,поминание,хвала|молящийся,поклоняющийся|прекраснейший,красивый,лучший|пророк,посланник|несправедливость,порча,зло|заблуждение,невежество,неверие|неверующий,невежда,заблудший|узел,верёвка|рассказ,история,весть|аят,знамение|вместе с,у,при|уже,поистине,непременно|потолок,крыша,небо|прийти,приходить,прибыть|ниспослать,нисходить,спускаться|выйти,выходить,уходить|давать,даровать,наделять уделом,облагодетельствовать|помогать,помочь,давать победу|знать,узнавать,понимать,размышлять|изучать,учиться,учить наизусть|сказать,говорить правду,рассказывать,произносить|хотеть,желать,пожелать,устремляться,любить|гибнуть,умирать,погибнуть,пропасть|идти,уходить,ходить пешком,проходить мимо,переселяться,путешествовать|видеть,смотреть|просить,спрашивать,звать,взывать,искать,просить прощения,просить помощи|оставлять,покидать,прощаться,бросать|делать,изготавливать,работать,создавать,творить,строить|победить,преуспеть,успешно сдать,давать победу|гнать,прикрикивать,грубо отталкивать|поклоняться,молиться,совершить земной поклон,совершить поясной поклон,восславлять|повиноваться,следовать|вставать,проснуться|мыть,очищать,вытирать,протирать|собирать,соединять|возвышать,поднимать|остерегаться,бояться|приказывать,заповедовать друг другу,побуждать,советовать|внушать,наущать,нашёптывать|каяться,просить прощения|показывать,делать напоказ|посылать,ниспослать|возвращать,вернуться|войти,гореть|вор,грабитель|возвращаться,вернуться,возвращать|жажда,сильная жажда|завет,наставление,совет|разъяснять,толковать,объяснять,раскрывать,описывать|дарить,давать,даровать|чудо,знамение|эпоха,время,час,год|человек,люди,народ|родина,страна,государство|группа,коллектив,община,толпа|мольба,молитва,призыв,приглашение|постель,кровать|одноклассник,коллега,друг,товарищ,сподвижник|обычай,привычка,сунна|предписание,решение,закон,приказ|поступок,дело,работа|метод,программа,стиль,способ,путь|удовольствие,радость|испытание,экзамен|почтение к родителям,благочестие,добро,искреннее благодеяние,благо|мальчик-подросток,подросток,юноша,мальчик,ребёнок,сын|недуг,причина,болезнь|покой,спокойствие,отдых,тишина|дремота,сон,сновидение,глубокий покой сна|засыпать ночью,спать|братство,брат,любовь|благополучие,мир,безопасность|место,положение,положение в обществе,ситуация,обстоятельство|лечение,исцеление,лекарство|взаимопонимание,примирение|недостаток,обида,порча|лить,поить|прогулка,поездка,путешествие|значение,дело,смысл|разрушение,порча|вечер,ночь|идея,мысль,воображение|опыт,испытание,проба|беспокойство,печаль,сожаление|поле,земля,посев|написанный,записывать,писать|встречаться,встречать,сталкиваться|насмехаться,смеяться,смешить|кричать,прикрикивать|полагать,думать,понимать|повторять,изучать,учиться|соблюдать,беречь,сохранять,хранить|избегать,остерегаться,избавляться|преодолевать,победить|быть беспечным,забывать|хмуриться,сердиться,ненавидеть|доказательство,знамение,указание,разъяснение|верный,достоверный,ясный,очевидный,понятный|страх,боязнь,трепет|нуждающийся,бедный,нуждаться|хитрость,козни|сообразительный,умный,сообразительность,разум|доводить до слёз,плакать|всходить,поднимать|проектировать,строить,изготавливать|вносить вклад,помогать,жертвовать|арестовывать,запирать,удерживать,лишать,запрещать|воздавать,награда|резать,отрезать,прерывать|мир,примирение|память,поминание,напоминание,воспоминание|вспоминать,упоминать,помнить|прежний,старый,древний|мягкость,доброта,милость|богобоязненный,праведный,верующий|желать,прилагать усилия,очень стараться,любить|возвращаться,приходить`.split('|').forEach((g,i)=>g.split(',').forEach(x=>SYN.set(x,[...SYN.get(x)||[],'#'+i])));
const MEAN=new Map(),mean=r=>{let m=MEAN.get(r);if(!m){const t=r.toLowerCase();m=[...t.split(/[,;()]/).flatMap(x=>SYN.get(x.trim())||[]),...t.replace(/\(.*?\)/g,'').replace(/ё/g,'е').split(/[^а-я]+/).filter(Boolean).map(x=>x.slice(0,5))];MEAN.set(r,m)}return m};
const same=(x,y)=>{const m=mean(x.r);return x.r===y.r||mean(y.r).some(t=>m.includes(t))};
// слова, похожие на вид, но с другим смыслом
function alike(w){const a=bare(w.a);return UNITS.flatMap(u=>u.w).filter(x=>x!==w&&!!x.v===!!w.v&&bare(x.a)!==a&&!same(x,w)).map(x=>{const b=bare(x.a);return[lev(a,b)/Math.max(a.length,b.length)+Math.random()*.06,x]}).sort((x,y)=>x[0]-y[0]).slice(0,7).map(x=>x[1])}
function hardO(w,f){const k=shuf(WORDS.filter(x=>x!==w&&sOf(x)&&!!x.v===!!w.v&&!same(x,w))).slice(0,1),o=[w[f]];for(const x of[...shuf(alike(w).slice(0,4)).slice(0,k.length?2:3),...k,...alike(w)])if(o.length<4&&!o.includes(x[f]))o.push(x[f]);return shuf(o)}
function qHard(w,rev){const q=qWord(w,rev);q.o=hardO(w,rev?'a':'r');return q}
function qWord(w,rev,r=Math.random,pool){
  pool=(pool||WORDS).filter(x=>!!x.v===!!w.v&&!same(x,w));if(pool.length<6)pool=UNITS.flatMap(u=>u.w).filter(x=>!!x.v===!!w.v&&!same(x,w));
  return rev?{w,q:w.r,h:'Как это по-арабски?',good:w.a,o:pickO(w.a,pool.map(x=>x.a),r),ar:1}
    :{w,q:w.a,qa:1,h:'Что это значит?',good:w.r,o:pickO(w.r,pool.map(x=>x.r),r)};
}
function qPic(w){const o=WORDS.filter(x=>PIC[x.a]);return{w,img:PIC[w.a].f,h:'Что на фото?',good:w.a,o:pickO(w.a,(o.length>5?o:WORDS).filter(x=>!same(x,w)).map(x=>x.a)),ar:1}}
const forms=(a,t)=>{const v=VERB[a];return t===0?v[0]:t===1?v[1]:t===2?v[1].map(f=>'سَ'+f):v[2]};
const verbW=()=>UNITS.flatMap(u=>u.w).filter(w=>VERB[w.a]);
const myV=()=>{const a=WORDS.filter(w=>VERB[w.a]&&sOf(w)),b=wordsOf(S.unit).filter(w=>VERB[w.a]);return a.length?a:b.length?b:verbW()};
function qForm(r=Math.random,only,lite){
  const vs=r===Math.random?myV():verbW(),w=only||vs[r()*vs.length|0];let t=r()*(lite?3:4)|0;if(t===3&&!VERB[w.a][2].length)t=1;
  const f=forms(w.a,t),i=r()*(lite?4:f.length)|0,p=t===3?IMP[i]:i;
  return{vb:w.a,q:`${w.r}`,h:`${TENSE[t]}: ${PRON[p]}`,good:f[i],o:pickO(f[i],[...f,...forms(w.a,t===0?1:0)],r),ar:1,why:`${PAR[p]} · ${f[i]}`};
}
function qWho(r=Math.random){const p=PHR[r()*PHR.length|0],w=WHO[r()*WHO.length|0];return{q:`«${p.r}»`,h:`Скажи ${w[0]}`,good:p.f[w[2]],o:pickO(p.f[w[2]],p.f,r),ar:1,why:`${w[1]}، ${p.f[w[2]]}`}}
function qAyah(a,l,r){const w=BYL.get(l);return{w,ay:a,l,h:'Что значит выделенное слово?',good:w.r,o:pickO(w.r,(r?UNITS.flatMap(u=>u.w):WORDS).filter(x=>!!x.v===!!w.v&&!same(x,w)).map(x=>x.r),r)}}
const qFind=(a,l)=>({w:BYL.get(l),ay:a,l,tap:1,h:`Найди в аяте: ${BYL.get(l).r}`});
const pool=()=>{const p=WORDS.filter(w=>sOf(w)>0);return p.length>=8?p:wordsOf(S.unit)};

/* ---------- тренировка ---------- */
function start(qs,o={}){if(!qs.length)return;audStop();clearInterval(timer);run={qs,i:0,good:0,score:0,done:[],xp0:today(),t0:Date.now(),qt:Date.now(),...o};sheet.hidden=true;
  if(run.limit){run.end=Date.now()+run.limit*1000;timer=setInterval(()=>{const e=$('#clock'),n=Math.ceil((run?.end-Date.now())/1000);if(!run)return clearInterval(timer);if(n<=0)return finish();if(e)e.textContent=n+' с'},250)}
  render();scrollTo(0,0)}
function question(){
  const q=run.qs[run.i],head=`<div class="row"><button data-a="quit">Выйти</button><b style="flex:1">${h(run.title||'Тренировка')}${run.kind?`<small class="kd">${KIND[run.kind]}</small>`:''}</b><b id="clock">${run.limit?Math.max(0,Math.ceil((run.end-Date.now())/1000))+' с':(run.i+1)+' из '+run.qs.length}</b></div>${run.limit?'':run.room?rmTrack():run.duel?track():`<progress max="${run.qs.length}" value="${run.i}"></progress>`}`;
  if(q.card)return`<section class="play">${head}<div class="flip" data-a="flip"><div class="in"><div class="face${PIC[q.w.a]&&!window.Obj3D?.has(q.w.a)?' pic':''}">${window.Obj3D?.has(q.w.a)?`<div class="obj" data-o="${h(q.w.a)}">${PIC[q.w.a]?.o?`<img src="${PIC[q.w.a].o}" alt="">`:''}</div>`:PIC[q.w.a]?`<img src="${PIC[q.w.a].f}" alt="">`:''}<p class="big ar" lang="ar">${h(q.w.a)}</p></div><div class="face back"><p class="big ar" lang="ar">${h(q.w.a)}</p><p class="big ru">${h(q.w.r)}</p>${q.ln?`<p class="ar ln" lang="ar">${q.ln}</p>${q.lr?`<p>${h(q.lr)}</p>`:''}`:''}${q.w.p&&!q.ln?`<p>Много: <span class="ar" style="font-size:26px" lang="ar">${h(q.w.p)}</span></p>`:''}${q.w.n&&!q.ln?`<p>Сейчас: <span class="ar" style="font-size:26px" lang="ar">${h(q.w.n)}</span></p>`:''}${q.nq&&!q.w.x?'<p class="mut">Слово для речи, в Коране его нет</p>':''}</div></div></div><div class="row end">${sayBtn(q.w.a)}<button class="go wide" id="fl" data-a="flip">Перевернуть</button></div></section>`;
  if(q.show)return`<section class="play">${head}<h2>${q.kin?'Самого слова в Коране нет, но есть слово того же корня':'Это слово в Коране'}</h2><div class="q lg${qf(q.ay)}" lang="ar">${ayahHtml(q.ay,new Set(q.ls))}</div>${q.tr?`<p>${h(q.ay.r)} <small>(перевод Э. Кулиева)</small></p>`:''}<div class="ayr">${audBtn(q.ay)}<p class="mut">${h(cite(q.ay))}. <span class="ar">${h(q.w.a)}</span> ${h(q.w.r)}</p></div><div class="row end">${q.tr?'':'<button data-a="qtr">Перевод</button>'}<button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.gi)return`<section class="play">${head}<h2>Мой аят</h2><div class="q lg${qf(q.ay)}" lang="ar">${ayahHtml(q.ay)}</div><div class="ayr">${audBtn(q.ay)}<p class="mut">${h(cite(q.ay))}</p></div><p><b>Каждый урок открывает в нём слова. Скоро прочитаешь его без перевода.</b></p><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.fm){const v=VERB[q.w.a];return`<section class="play">${head}<h2>${h(q.w.r)}: было и есть</h2><table class="fm"><tr><th></th><th>Было</th><th>Есть</th></tr>${[0,1,2,3].map(i=>`<tr><td>${PRON[i]}</td><td class="ar" lang="ar">${h(v[0][i])}</td><td class="ar" lang="ar">${h(v[1][i])}</td></tr>`).join('')}</table><p>Будет: <span class="ar" style="font-size:24px" lang="ar">سَ</span> перед «есть».</p><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`}
  if(q.pr)return`<section class="play">${head}<h2>${q.pk==='o'?'Противоположные слова':'Похожие по смыслу'}</h2><div class="duo">${[q.w,q.to].map(w=>`<div><p class="big ar" lang="ar">${h(w.a)}</p><p>${h(w.r)}</p></div>`).join('')}</div><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.none)return`<section class="play">${head}<p class="big ar" lang="ar">${h(q.w.a)}</p><h2 style="text-align:center">Этого слова в Коране нет</h2><p style="text-align:center;margin-inline:auto">Современное слово, запомни его для речи: ${h(q.w.r)}.</p><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.order)return`<section class="play">${head}<h2>Собери фразу</h2><p class="phr">${h(q.r)}</p><p class="phr ar built" lang="ar">${q.got.map(i=>h(q.ls[i])).join(' ')} <span aria-hidden="true">…</span></p><div class="letters words">${q.ls.map((c,i)=>`<button class="ar" data-a="tile" data-i="${i}" ${q.got.includes(i)?'disabled':''}>${h(c)}</button>`).join('')}</div><div class="row"><button data-a="untile" ${q.got.length>1?'':'disabled'}>Стереть</button><button data-a="skip">Не знаю</button></div><p id="fb" aria-live="polite"></p></section>`;
  if(q.spell)return`<section class="play">${head}<h2>Собери: ${h(q.w.r)}</h2><p class="big ar" lang="ar">${h(q.got.map(i=>q.ls[i]).join('')||'…')}</p><div class="letters ${q.got.length||q.seen?'':'drop'}">${q.ls.map((c,i)=>`<button class="ar" data-a="letter" data-i="${i}" ${q.got.includes(i)?'disabled':''}>${h(c)}</button>`).join('')}</div><div class="row"><button data-a="unletter" ${q.got.length?'':'disabled'}>Стереть</button><button data-a="skip">Не знаю</button></div><p id="fb"></p></section>`;
  return`<section class="play">${head}<h2>${h(q.h)}</h2>${q.ay?`<div class="q${qf(q.ay)}" lang="ar">${ayahHtml(q.ay,q.tap?null:new Set([q.l]),q.tap)}</div><small>${h(cite(q.ay))}</small>`:q.ear?`<div class="row"><button class="sun" data-a="say" data-t="${h(q.ear)}">Прослушать ещё раз</button></div>`:q.img?`<img class="qi" src="${q.img}" alt="Фото слова">`:q.gap?`<p class="phr ar" lang="ar">${h(q.gap)}</p><p class="phr">${h(q.q)}</p>`:`<p class="big ${q.qa?'ar':'ru'}">${h(q.q)}</p>${q.sub?`<p class="phr">${h(q.sub)}</p>`:''}`}
  ${q.tap?'':`<div class="opts${q.long?' one':''}" style="margin-top:14px">${q.o.map((o,i)=>`<button data-a="ans" data-i="${i}" class="${q.ar?'ar':''}">${h(o)}</button>`).join('')}</div>`}<p id="fb" aria-live="polite"></p></section>`;
}
// гонка: твоя фигура движется за верные ответы, соперники — те, кто уже прошёл этот код
function track(){const n=run.qs.length,me=run.good,o=players.filter(p=>p.id!==uid&&p.duels?.[run.duel]).slice(0,3);
  const lane=(name,g,c)=>`<div class="lane"><i class="${c}" style="inset-inline-start:${Math.min(88,88*g/n)}%"></i><span>${h(name)}</span></div>`;
  return`<div class="track" role="img" aria-label="Верных ответов: ${me} из ${n}">${lane('я',me,'me')}${o.map(p=>lane(p.nick,(Number(p.duels[run.duel].g)||0)*run.i/n,'foe')).join('')}</div>`}
// неверный ответ вернётся через два вопроса; после второй ошибки сначала снова покажем слово
function requeue(q){const n=(q.re||0)+1;if(run.limit||run.duel||run.room||run.check||n>3)return;
  const c={...q,re:n,done:0};if(q.o)c.o=shuf(q.o);if(q.spell){c.got=[];c.seen=0;c.ls=shuf(q.ls)}if(q.order){c.got=[q.first];c.done=0}
  const a=n>1?q.w?[{w:q.w,card:1,re:n}]:q.vb?[{w:byA(q.vb),fm:1,re:n}]:[]:[];run.qs.splice(Math.min(run.i+3,run.qs.length),0,...a,c)}
function answer(ok,el){
  const q=run.qs[run.i];if(q.done)return;q.done=1;run.combo=ok?(run.combo||0)+1:0;run.best=Math.max(run.best||0,run.combo);run.marks=(run.marks||'')+(ok?'■':'□');snd(ok?'ok':'no');if(ok&&run.combo>2){xp(Math.min(run.combo,10));const f=$('#fb');if(f){f.className='combo';f.textContent=run.combo+' подряд'}}
  if(!ok)requeue(q);if(q.w){if(ok||!q.re)grade(q.w,ok,run.check)}else{if(ok)xp(10);save()}
  if(q.re){if(ok)run.score+=30}else if(ok){run.good++;run.score+=100+Math.max(0,Math.round(50-(Date.now()-run.qt)/200))}else run.done.push(q);
  el?.classList.add(ok?'ok':'no');
  app.querySelectorAll('[data-a=ans]').forEach((b,i)=>{b.disabled=true;if(q.o[i]===q.good)b.classList.add('ok')});
  if(run.room&&rmAns())return;
  const me=app.querySelector('.lane .me');if(me)me.style.insetInlineStart=Math.min(88,88*run.good/run.qs.length)+'%';
  if(q.tap&&!ok)app.querySelectorAll(`[data-l="${q.l}"]`).forEach(e=>e.classList.add('tg'));
  const r=run;
  if(ok&&q.gap){const e=app.querySelector('.phr.ar');if(e)e.textContent=q.why}
  if(q.fam){$('#fb').className='';$('#fb').innerHTML=`<b>${ok?'Верно.':'Чужое слово:'} <span class="ar" lang="ar">${h(q.good)}</span></b> ${h(q.oddr)}<br>Общий корень <span class="ar" lang="ar">${h([...q.fam].join(' '))}</span>:<br>${q.rel.map(w=>`<span class="ar fw" lang="ar">${h(w.a)}</span> ${h(w.r)}`).join('<br>')}<br><button class="go" data-a="next">Дальше</button>`;return}
  if(ok)setTimeout(()=>{if(run===r)next()},q.gap||q.pk?1600:q.why?1000:500);
  else if(r.limit)setTimeout(()=>{if(run===r)next()},1300);
  else $('#fb').innerHTML=`${q.why?`<span class="ar big" style="display:block" lang="ar">${h(q.why)}</span>${q.whyr?`${h(q.whyr)}<br>`:''}`:q.w?`<span class="ar" style="font-size:26px">${h(q.w.a)}</span> ${h(q.w.r)}<br>`:''}<button class="go" data-a="next">Дальше</button>`;
}
function next(){const c=run.qs[run.i];if(run.room){GM.a.i=run.i+1;rmPut()}if(c?.fm){S.w[c.w.a]={s:1,b:0,e:0,d:Date.now(),...S.w[c.w.a],f:1,t:Date.now()};save()}if(c?.card&&!sOf(c.w)){S.w[c.w.a]={e:0,...S.w[c.w.a],s:1,b:0,d:Date.now(),t:Date.now()};save()}run.i++;run.qt=Date.now();if(run.i>=run.qs.length)finish();else{render();if(run.qs[run.i].ear)say(run.qs[run.i].ear)}}
function finish(){
  clearInterval(timer);const r=run;run=null;document.body.classList.remove('on');const n=r.qs.filter(q=>!q.re&&(q.good||q.tap||q.spell||q.order)).length,seen=r.limit?r.i:n;
  if(r.duel){S.duels[r.duel]={s:r.score,g:r.good,t:Date.now(),...(r.duel[0]==='D'?{r:r.marks||''}:{})};save()}
  save();const bad=[...new Map(r.done.filter(q=>q.w).map(q=>[q.w.a,q.w])).values()];
  if(r.les){S.les=(S.les||0)+1;if(S.lk!=='fast')S.lp=S.lk;S.lk=r.kind;save()}snd('win');if(r.room)return rmDone(r);if(r.bk){S.bl=(S.bl||0)+1;save()}if(r.goal)return goalEnd(r,n,bad);
  const su=r.les&&unit(S.unit).s,open=su&&r.left>0&&suraLeft(su)===0;
  const ay=(r.ays||[]).map(([i,b])=>({a:A[i],b,n:A[i].l.filter(l=>l>=0&&lemS(l)>0).length})).sort((x,y)=>(y.n-y.b)-(x.n-x.b)).slice(0,1);
  if(r.duel?.[0]==='D')return daily(r);
  const nxt=r.les&&STORY[S.ep]&&S.les>=S.ep;
  if(r.les||r.bk||ay.length||open){app.innerHTML=`<section class="play"><div class="win">${open?`<h2>Сура «${h(unit(S.unit).ru)}» раскрыта</h2><p>Каждое её слово тебе знакомо.</p>`:`<h2>Урок пройден</h2>`}<p>Верно ${r.good} из ${seen}${r.best>2?`, лучшая серия: ${r.best}`:''}</p></div>${r.xp0<GOALXP&&today()>=GOALXP?roadStep():''}${r.les?goalHtml(unit(S.unit)):''}${r.les&&!remNow()?'<button class="rowbtn" data-a="remind"><b>Напомнить завтра?</b><span>Выбери время, и телефон позовёт сам</span></button>':''}${nxt?`<button class="rowbtn" data-a="story"><b>Открылась серия ${S.ep+1}</b><span>${h(STORY[S.ep].t)}</span></button>`:''}${su&&!open?`<p><b>До полного понимания суры осталось слов: ${suraLeft(su)}</b></p>`:''}${open?A.filter(a=>a.s===su).map(a=>ayahBlock(a)).join(''):''}${ay.length&&!open?'<p>Этот аят стал понятнее:</p>':''}${(open?[]:ay).map(x=>`<article class="ayah"><div class="q${qf(x.a)}" lang="ar">${ayahHtml(x.a)}</div><div class="ayr">${audBtn(x.a)}<p><b>Знакомых слов: было ${x.b}, стало ${x.n}</b> <small>${h(cite(x.a))}</small></p></div></article>`).join('')}${bad.length?`<h3>Повтори</h3>${bad.map(wRow).join('')}`:''}<div class="row end">${bad.length?'<button data-a="again">Ещё раз ошибки</button>':''}${r.bk&&bookNew(r.bk).length?`<button class="go" data-a="blearn" data-u="${r.bk}">Дальше, осталось ${bookNew(r.bk).length}</button>`:''}<button class="${r.bk?'':'go '}wide" data-a="home">Готово</button></div></section>`;V.bad=bad.map(w=>w.a);scrollTo(0,0);head();return}
  app.innerHTML=`<section class="play"><h2>${h(r.title||'Тренировка')}: готово</h2><div class="nums"><div><div class="num">${r.good}</div>верно из ${seen}</div><div><div class="num">${r.score}</div>очков</div><div><div class="num">${streak()}</div>дней подряд</div></div>
  ${r.duel?`<p>Отправь это однокласснику. По тому же коду он получит те же вопросы.</p><textarea id="share" readonly rows="3">${h(duelText(r.duel,r.score,r.good))}</textarea><div class="row"><button class="sun" data-a="copy" data-f="share">Скопировать вызов</button></div>`:''}
  ${bad.length?`<h3>Повтори эти слова</h3>${bad.map(wRow).join('')}`:''}<div class="row"><button class="go" ${r.back?`data-a="totopic" data-u="${h(r.back)}"`:'data-a="home"'}>Готово</button>${bad.length?'<button data-a="again">Ещё раз ошибки</button>':''}</div></section>`;
  V.bad=bad.map(w=>w.a);scrollTo(0,0);head();
}
// путь урока: слово → аят с ним → найди сам → игра → итог
const path=(w,ays,su)=>{
  const o=[{w,card:1}],use=a=>{if(!ays.some(x=>x[0]===a.i))ays.push([a.i,a.l.filter(l=>l>=0&&lemS(l)>0).length])};
  if(w.l?.length&&w.l.some(l=>AT.has(l))){const a=ayOf(w.l,null,su),b=ayOf(w.l,a);use(a);use(b);
    o.push({w,show:1,ay:a,ls:w.l},{...qFind(b,b.l.find(l=>w.l.includes(l))),w,h:'Найди в аяте: '+w.r})}
  else{const k=(KIN.get(w.k)||[]).filter(l=>AT.has(l));if(w.k&&k.length)o.push({w,show:1,kin:1,ay:ayOf(k),ls:k});else o[0].nq=1}
  return o;
};
// фраза из слов: первое слово уже стоит, чтобы порядок был один
const qOrder=w=>{const f=FRAZ.get(w.a);if(!f)return null;const t=phr(f[1]).split(/\s+/);if(t.length<3||t.length>7||new Set(t).size<t.length)return null;const ls=shuf(t),first=ls.indexOf(t[0]);return{order:1,t,ls,first,got:[first],r:f[2],why:t.join(' ')}};
// три слова одного корня и одно чужое
const fams=()=>[...ROOT].map(([k,ws])=>[k,ws.filter((w,i)=>ws.findIndex(x=>x.a===w.a)===i&&w.k)]).filter(x=>x[1].length>2);
function qRoot(k,ws){const rel=shuf(ws).slice(0,3),ks=[...k],odd=shuf(UNITS.flatMap(u=>u.w).filter(x=>x.k&&x.k!==k&&[...x.k].some(c=>!ks.includes(c))&&!ws.some(w=>w.a===x.a||same(w,x)))).map(x=>[[...x.k].filter(c=>ks.includes(c)).length+(sOf(x)?.5:0),x]).sort((a,b)=>b[0]-a[0]).slice(0,5);const x=shuf(odd)[0][1];
  return{fam:k,rel,oddr:x.r,h:'Кто здесь чужой?',q:'Три слова одного корня, четвёртое из другой семьи',good:x.a,o:shuf([...rel.map(w=>w.a),x.a]),ar:1}}
const canSpell=w=>{const n=bare(w.a).length;return n>2&&n<9&&!/\s/.test(w.a.trim())};
const qSpell=w=>({w,spell:1,got:[],ls:shuf([...bare(w.a.trim())])});
/* ---------- «Мой аят»: короткий аят темы, который ученик в конце читает сам ---------- */
const goalA=u=>{const g=GOAL[u?.id];return g?A.find(a=>a.s===g[0]&&a.v===g[1]):null};
const goalW=a=>[...new Set(a.l.map(l=>BYL.get(l)).filter(Boolean))];
const openW=w=>(S.w[w.a]?.b||0)>0||sOf(w)===3;
function goalHtml(u){const a=goalA(u);if(!a)return'';const ws=goalW(a),n=ws.filter(openW).length,ok=S.goal?.[u.id];
  return`<section class="goal"><div class="row"><h3>Мой аят</h3><span>${ok?'прочитан':`открыто слов: ${n} из ${ws.length}`}</span></div><div class="q lg${qf(a)}" lang="ar">${ayahHtml(a)}</div>${ok?`<p>${h(a.r)} <small>(перевод Э. Кулиева)</small></p>`:`<div class="dots" aria-hidden="true">${ws.map(w=>`<i class="${openW(w)?'y':''}"></i>`).join('')}</div>`}<div class="ayr">${audBtn(a)}<small>${h(cite(a))}</small></div>${!ok&&n===ws.length?'<div class="row"><button class="go wide" data-a="goal">Прочитать самому</button></div>':''}</section>`}
function goalRun(){const u=unit(S.unit),a=goalA(u);if(!a)return;const ws=goalW(a),n=a.l.length;
  const o=Object.entries(GOAL).filter(([k,g])=>k!==u.id&&!(g[0]===a.s&&g[1]===a.v)).map(([k])=>goalA({id:k})).filter(x=>x.r!==a.r).sort((x,y)=>Math.abs(x.l.length-n)-Math.abs(y.l.length-n)).slice(0,6).map(x=>x.r);
  start([...shuf(ws).map(w=>({...qFind(a,a.l.find(l=>BYL.get(l)===w)),w,h:'Найди: '+w.r})),{ay:a,l:-9,long:1,h:'О чём этот аят?',good:a.r,o:pickO(a.r,o)}],{title:'Мой аят',goal:u.id})}
function goalEnd(r,n,bad){const miss=n-r.good,u=unit(r.goal),a=goalA(u),ok=miss<2;if(ok&&!S.goal?.[u.id]){S.goal={...S.goal,[u.id]:Date.now()};xp(50);save()}V.bad=bad.map(w=>w.a);
  app.innerHTML=`<section class="play"><div class="win"><h2>${ok?'Аят прочитан':'Почти получилось'}</h2><p>${ok?'Без перевода и подсказок':`Ошибок: ${miss}. Можно одну.`}</p></div>${ok?`<div class="q lg${qf(a)}" lang="ar">${ayahHtml(a)}</div><p>${h(a.r)} <small>(перевод Э. Кулиева)</small></p><div class="ayr">${audBtn(a)}<small>${h(cite(a))}</small></div>`:`<h3>Повтори</h3>${bad.map(wRow).join('')}`}<div class="row end">${ok?'':'<button data-a="goal">Ещё раз</button>'}<button class="go wide" data-a="home">Готово</button></div></section>`;head();scrollTo(0,0)}
// виды урока: один и тот же не бывает два раза подряд
const KIND={ayah:'Через аят',ear:'На слух',talk:'Разговор',build:'Собери слово',photo:'По фото',fast:'Быстрое повторение',gap:'Слово во фразе',pair:'Наоборот и похоже'};
function newW(){const g=goalA(unit(S.unit)),gw=g?goalW(g).filter(w=>!sOf(w)):[],own=wordsOf(S.unit).filter(w=>!sOf(w)&&!gw.includes(w)),q=own.filter(w=>w.l?.length),a=[...q,...own.filter(w=>!w.l?.length)];
  return[...gw.slice(0,Math.max(2,4-a.length)),...a].slice(0,4)}
function kindOf(){if(!S.les)return'ayah';const nw=newW(),k=['ayah','talk','build'];if(hasSound())k.splice(1,0,'ear');if((nw.length?nw:wordsOf(S.unit)).filter(w=>PIC[w.a]).length>1)k.push('photo');
  // новые виды: только если в теме хватает материала
  const kw=nw.length?nw:wordsOf(S.unit);if(kw.filter(w=>FRAZ.has(w.a)).length>1)k.splice(2,0,'gap');if(kw.filter(w=>PAIR.has(w.a)).length>1)k.splice(-1,0,'pair');
  if(S.lk!=='fast'&&due().length>=8)return'fast';return k[(k.indexOf(S.lk==='fast'?S.lp:S.lk)+1)%k.length]}
const qEar=w=>({...qHard(w),qa:0,ear:w.a,h:'Что ты услышал?'});
const qTap=w=>{const ls=(w.l||[]).filter(l=>AT.has(l));if(!ls.length)return null;const a=ayOf(ls);return a.l.length>14?null:{...qFind(a,a.l.find(l=>ls.includes(l))),w,h:'Найди в аяте: '+w.r}};
const qMean=w=>{const ls=(w.l||[]).filter(l=>AT.has(l));if(!ls.length)return null;const a=ayOf(ls);return a.l.length>14?null:{...qAyah(a,a.l.find(l=>ls.includes(l))),w,good:w.r,o:hardO(w,'r')}};
// слово во фразе: перевод виден, в арабской фразе пропуск, форма отличается только концом
const phr=(t,g)=>t.replace(/\[(.+?)\]/,g?'……':'$1');
const qGap=w=>{const f=FRAZ.get(w.a);return f?{w,q:f[2],h:'Вставь слово',gap:phr(f[1],1),good:w.a,o:hardO(w,'a'),ar:1,why:phr(f[1])}:null};
// противоположное или близкое по смыслу
const partner=w=>(PAIR.get(w.a)||[]).map(([k,b])=>[k,byA(b)]).filter(x=>x[1]);
function qPair(w,not){const P=partner(w),c=P.filter(([,b])=>sOf(b)),x=shuf(c.length?c:P).find(([,b])=>b!==not);if(!x)return null;const[k,b]=x,no=new Set([w,b,...P.map(y=>y[1]),...partner(b).map(y=>y[1])]);
  const ok=y=>!no.has(y)&&!!y.v===!!w.v&&!same(y,b),near=shuf([...new Set([...WORDS.filter(sOf),...(UNITS.find(u=>u.w.includes(w))?.w||[])])].filter(ok)),all=[...near.slice(0,3),...shuf(UNITS.flatMap(u=>u.w).filter(ok))],o=[b.a];for(const y of all)if(o.length<4&&!o.includes(y.a))o.push(y.a);
  return{w,to:b,pk:k,q:w.a,qa:1,sub:w.r,h:k==='o'?'Найди противоположное':'Найди похожее по смыслу',good:b.a,o:shuf(o),ar:1,why:`${w.a} ${k==='o'?'↔':'='} ${b.a}`,whyr:`${w.r} ${k==='o'?'и':'или'} ${b.r}`}}
// если второе слово пары ещё не встречалось, сначала показываем пару
const withPair=qs=>{const seen=new Set;return qs.flatMap(q=>{if(!q.pk||q.re)return[q];const key=[q.w.a,q.to.a].sort().join();if(sOf(q.to)&&sOf(q.w)||seen.has(key))return[q];seen.add(key);return[{w:q.w,to:q.to,pk:q.pk,pr:1},q]})};
// задания по словам одной темы
const TASK={gap:'Слово во фразе',pair:'Наоборот и похоже',tap:'Найди в аяте',ear:'На слух',spell:'Собери слово',pic:'По фото',verb:'Глаголы'};
function taskQ(k,ws){const u=[...new Set(ws)],m=(f,n=10)=>shuf(u).reduce((o,w)=>{if(o.length<n){const q=f(w);if(q)o.push(q)}return o},[]);
  if(k==='pair'){const done=new Set;return withPair(m(w=>{if(done.has(w))return null;const q=qPair(w);if(q){done.add(w);done.add(q.to)}return q},8))}
  if(k==='verb'){const v=shuf(u.filter(w=>VERB[w.a])).slice(0,4);return v.flatMap(w=>[...(S.w[w.a]?.f?[]:[{w,fm:1}]),qForm(Math.random,w,!S.w[w.a]?.f),qForm(Math.random,w,!S.w[w.a]?.f)])}
  if(k==='ear')return hasSound()?m(qEar):[];
  return m({gap:qGap,tap:qTap,spell:w=>canSpell(w)?qSpell(w):null,pic:w=>PIC[w.a]?qPic(w):null}[k])}
// вопрос о слове: сначала те виды, что подходят уроку, и не тот же, что был
function ask(w,kind,not){const all={ar:()=>qHard(w),ru:()=>qHard(w,1),tap:()=>qTap(w),mean:()=>qMean(w),pic:()=>PIC[w.a]?qPic(w):null,ear:()=>hasSound()?qEar(w):null,spell:()=>canSpell(w)?qSpell(w):null,gap:()=>qGap(w),pair:()=>qPair(w)};
  const first={gap:['gap'],pair:['pair'],ayah:['tap','mean'],ear:['ear'],talk:['ar','ru'],build:['spell'],photo:['pic'],fast:['ar','ru']}[kind],rest=shuf(Object.keys(all).filter(k=>!first.includes(k)&&(k!=='ear'||kind==='ear'||Math.random()<.4)));
  for(const k of not?[...rest,...first]:[...shuf(first),...rest]){if(k===not)continue;const q=all[k]();if(q)return{...q,k}}return qHard(w)}
function verbQ(ws,n){const v=shuf(ws.filter(w=>VERB[w.a]))[0]||(WORDS.some(w=>VERB[w.a]&&sOf(w))?shuf(myV())[0]:null);if(!v)return[];const f=S.w[v.a]?.f,o=f?[]:[{w:v,fm:1}];for(let i=0;i<n;i++)o.push(qForm(Math.random,v,!f));return o}
function lesson(x){
  const u=x?unit(x):unit(S.unit),bw=x&&bookOf(u.id),kind=x?BK[(S.bl||0)%BK.length]:kindOf(),all=bw||wordsOf(u.id),g=x?null:goalA(u),ays=[],was=new Map(),nw=x?bookNew(u.id).slice(0,4):kind==='fast'?[]:newW(),weak=all.filter(w=>sOf(w)&&!firm(w));
  const d=shuf(due().filter(w=>!nw.includes(w))),base=nw.length?nw:kind==='fast'?d.slice(0,12):[...new Set([...shuf(weak),...shuf(all)])].slice(0,6);
  const gi=g&&!S.goal?.[u.id]&&nw.length&&goalW(g).every(w=>!sOf(w))?[{gi:1,ay:g}]:[],mid=[];
  // новые слова парами: познакомились с двумя, сразу проверили оба, потом следующие два
  const intro=w=>{const p=path(w,ays,u.s).filter(q=>!q.tap&&(q.card||!q.ay||q.ay.l.length<=22));return kind==='ayah'||Math.random()<.5?p:p.slice(0,1)};
  for(let i=0;i<nw.length;i+=2){const p=nw.slice(i,i+2);mid.push(...p.flatMap(intro),...shuf(p).map(w=>{const q=ask(w,kind);was.set(w,q.k);return q}))}
  if(kind!=='fast'&&!x){const s=srcs().find(x=>fresh(x).some(y=>!nw.includes(y.w)));if(s){const g=fresh(s).filter(x=>!nw.includes(x.w)).slice(0,2);mid.push(...g.map(lnCard),...g.filter(x=>x.a).map(x=>lnGap(x,s.w)))}}
  const old=(nw.length?d.slice(0,4):base).map(w=>ask(w,kind)),second=(nw.length?nw:kind==='fast'?[]:base).map(w=>ask(w,kind,was.get(w)||'ru'));
  const say=kind==='talk'?[qWho(),...verbQ(base,2),qWho(),qWho()]:Math.random()<.5?verbQ(base,1):[qWho()];
  // раз в урок: собрать фразу из слова темы и узнать семью корня
  const extra=[shuf(base).map(qOrder).find(Boolean),S.les%2?(f=>f.length?qRoot(...shuf(f)[0]):null)(fams().filter(([,ws])=>ws.some(w=>base.includes(w)))):null].filter(Boolean);
  start([...gi,...withPair([...mid,...shuf([...old,...second])]),...extra,...(say.length?say:[qWho()])],x?{title:'Слова книги',ays,bk:u.id,kind}:{title:u.ru,ays,les:1,kind,left:u.s?suraLeft(u.s):0});
}
// слова книги сверх основных: сначала те, что есть в аятах
const BK=['ayah','talk','build','ear'],bookOf=id=>unit(id)?.x||[],bookNew=id=>{const n=bookOf(id).filter(w=>!sOf(w));return[...n.filter(w=>w.l?.length),...n.filter(w=>!w.l?.length)]};
const dayCode=()=>'D'+day().replace(/-/g,'');
function startDaily(){
  const c=dayCode();if(S.duels[c])return dailySheet(c);
  let z=11;for(const x of c)z=Math.imul(z,31)+x.charCodeAt(0)|0;const r=rnd(z),all=UNITS.filter(x=>'123'.includes(x.b)).flatMap(x=>x.w),q=UNITS.filter(x=>x.b==='Q').flatMap(x=>x.w).filter(w=>w.l.length);
  const w=shuf(all,r).slice(0,3),qa=()=>{const x=q[r()*q.length|0],c=x.l.flatMap(l=>AT.get(l)||[]).map(i=>A[i]).filter(a=>a.l.length<13);const a=c.length?c[r()*c.length|0]:A[0],l=a.l.find(l=>x.l.includes(l))??a.l[0];return{...qAyah(a,l,r),good:BYL.get(l).r}};
  start([qWord(w[0],0,r,all),qa(),qWord(w[1],1,r,all),qForm(r),qa(),qWho(r),qWord(w[2],0,r,all)],{title:'Вызов дня',duel:c});
}
const dTitle=c=>c[0]==='D'?`Вызов дня ${c.slice(7)}.${c.slice(5,7)}`:c;
const dailyText=c=>{const d=S.duels[c];return`Калям. ${dTitle(c)}\n${d.r||''} ${d.g} из 7, ${d.s} очков\nА ты сможешь лучше?`};
const dailyHtml=c=>{const d=S.duels[c],o=players.filter(p=>p.id!==uid&&p.duels?.[c]).map(p=>[p.nick,Number(p.duels[c].s)||0]);return`<h2>${dTitle(c)}</h2><p class="marks" aria-label="${d.g} из 7">${h(d.r||'').replace(/./g,m=>`<i class="${m==='■'?'y':''}"></i>`)}</p><div class="nums"><div><div class="num">${d.g} из 7</div>верно</div><div><div class="num">${d.s}</div>очков</div></div>${o.length?`<table>${[...o,['я',d.s]].sort((a,b)=>b[1]-a[1]).map((x,i)=>`<tr><td>${i+1}. ${h(x[0])}</td><td>${x[1]}</td></tr>`).join('')}</table>`:''}<textarea id="share" readonly rows="3">${h(dailyText(c))}</textarea><div class="row"><button class="sun" data-a="copy" data-f="share">Скопировать для класса</button></div><p class="mut">Новый вызов завтра.</p>`};
function daily(r){app.innerHTML=`<section class="play">${dailyHtml(r.duel)}<div class="row end"><button class="go wide" data-a="home">Готово</button></div></section>`;head();scrollTo(0,0)}
function dailySheet(c){sheet.innerHTML=`<div role="dialog" aria-label="Вызов дня">${dailyHtml(c)}<button class="go" data-a="close">Закрыть</button></div>`;sheet.hidden=false}
function story(n){const e=STORY[n];if(!e)return;run={story:1,n,i:0,ok:0,o:e.x.map(t=>t.o?shuf([0,1,2]):0),bad:[]};render();scrollTo(0,0)}
function storyHtml(){const e=STORY[run.n],x=e.x,end=run.i>=x.length;
  return`<section class="play story"><div class="row"><button data-a="quit">Выйти</button><b style="flex:1">Серия ${run.n+1}. ${h(e.t)}</b></div>${x.slice(0,run.i).map((t,i)=>t.o?`<div class="say me"><p class="ar" lang="ar">${h(t.o[0])}</p><small>${h(t.q)}</small></div>`:bub(t)).join('')}${end?`<div class="cliff"><p>${h(e.e)}</p></div>${(s=>s?`<h3>Новые слова диалога</h3>${chips(s)}<div class="row">${talkBtn(s)}</div>`:'')(srcE(run.n))}<div class="row end"><button class="wide" data-a="sdone">${run.n+1<STORY.length?'Продолжение после следующего урока':'Конец истории'}</button></div>`:x[run.i].o?`<div class="ask"><h2>${h(x[run.i].q)}</h2>${run.o[run.i].map(k=>`<button class="ar" lang="ar" data-a="sans" data-k="${k}" ${run.bad.includes(k)?'disabled':''}>${h(x[run.i].o[k])}</button>`).join('')}<p id="fb">${run.bad.length?`Подсказка: <bdi>${h(x[run.i].y)}</bdi>`:''}</p></div>`:bub(x[run.i])+'<div class="row end"><button class="go wide" data-a="snext">Дальше</button></div>'}</section>`}
const bub=t=>`<div class="say"><small><bdi class="ar">${h(t.n)}</bdi>, ${h(t.d)}</small><p class="ar" lang="ar">${h(t.a)}</p><small>${h(t.r)}</small></div>`;
const DU='ABCDEFGHJKMNPQRSTUVWXYZ23456789',newCode=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>DU[x%DU.length]).join('');
function duel(code){
  const m=/^([123Q])(\d{1,2})-([A-Z0-9]{4})$/.exec(code.trim().toUpperCase()),u=m&&unit(m[1]+'-'+m[2]);if(!u)return false;
  let s=7;for(const c of m[0])s=Math.imul(s,31)+c.charCodeAt(0)|0;const r=rnd(s),ws=shuf(u.w,r).slice(0,8),all=UNITS.filter(x=>x.b===u.b).flatMap(x=>x.w);
  start([...ws.map((w,i)=>qWord(w,i%2,r,all)),qForm(r,u.w.find(w=>VERB[w.a])),qWho(r)],{title:'Дуэль '+m[0],duel:m[0]});return true;
}
const duelText=(c,s,g)=>`Вызов по арабскому! Код дуэли: ${c}\nМой счёт: ${s} (${g} из 10)\nОткрой приложение, раздел «Класс», и введи код.`;

/* ---------- друзья: группа по коду, общий счёт и игра одновременно ---------- */
const GV=17,LIM=12,MODES={f:['Кто быстрее','Все видят один вопрос сразу'],r:['Гонка','Одни и те же 10 вопросов, каждый в своём темпе'],l:['Учим вместе','Новые слова и общая цель на всех']};
const GM={cur:null,a:null,mine:null,seen:new Set(),end:0,cd:0,inv:null,done:new Set(),try:0};
const WEB=!!window.claude?.use&&!window.Phone;let RO=null,rmWeb=null,rmOut_=null,rmT=0,rmTr=0;
const rmMine=()=>({n:S.nick||'Гость',v:GV,hb:run?.room||V.tab==='class'?(WEB?15:6):25,cr:S.rm.cr?1:0,sn:S.rm.sn||0,p:S.rm.p||0,w:S.rm.w||0,gm:S.rm.gm||0,k:count(3),g:GM.mine,a:GM.a});
const rmPut=now=>{if(S.rm)RO?.put(now)};
// в версии по ссылке посредник — общая таблица claude.ai: каждый пишет только свою строку
const viaDb=async(code,pid,onPeer,onState)=>{let first=true;const q=new Map();rmWeb=()=>{for(const p of players){if(p.id===uid)continue;const id=String(p.id).toLowerCase().replace(/[^a-z0-9]/g,'').slice(-12);const x=p.r?.c===code?p.r.s:null;if(x){if(q.get(id)!==x.q){q.set(id,x.q);onPeer(id,x,first)}}else if(q.delete(id))onPeer(id,null,false)}first=false};
  onState(1);if(players.length)rmWeb();let busy=0,again=0;const push1=async()=>{if(busy){again=1;return}busy=1;try{await db.doc('players/'+uid).set(JSON.parse(JSON.stringify({nick:S.nick||'Гость',wk:week(),wxp:S.wk===week()?S.wxp:0,xp:S.xp,known:count(3),streak:streak(),road:steps(),duels:Object.fromEntries(Object.entries(S.duels).slice(-20)),...(rmOut_?{r:rmOut_}:{})})));onState(1)}catch{onState(0)}busy=0;if(again){again=0;push1()}};
  return{put(s){rmOut_={c:code,s};push1()},gone(){rmOut_=null;push1()},close(){rmWeb=null}}};
async function rmConnect(){if(!S.rm||!window.Room||WEB&&!(db&&uid))return;S.pid||=newCode(10).toLowerCase();
  RO||=new Room(rmGot,()=>{if(V.tab==='class'&&!run)rmPaint()});if(WEB)RO.slow=600;GM.try=Date.now();
  try{await RO.join(S.rm.c,S.pid,rmMine,WEB?viaDb:null)}catch{toast('Связь с друзьями не включилась.')}
  if(!WEB&&!await new Promise(z=>setTimeout(()=>z(RO?.net),9000))&&S.rm&&V.tab==='class'&&!run)rmPaint()}
document.addEventListener('visibilitychange',()=>document.hidden?RO?.pause():RO?.resume());
const rmFoes=()=>RO&&GM.cur?[...RO.peers].filter(([,p])=>p.a?.id===GM.cur.id).map(([id,p])=>({id,...p,on:RO.online(p)})):[];
function rmGot(id,p,live){if(!S.rm)return;const c=S.rm.peers||={};
  if(!p){delete c[id];rmPaint();return save()}
  if(p.cr&&p.sn>(S.rm.sn||0)){Object.assign(S.rm,{sn:p.sn,p:0,w:0,gm:0});for(const k in c)c[k].p=c[k].w=0;save();toast('Новый счёт: все начинают с нуля.');rmPut()}
  const o=c[id],n={n:p.n,p:p.p,w:p.w,k:p.k,sn:p.sn};if(!o||o.p!==n.p||o.n!==n.n||o.w!==n.w||o.sn!==n.sn){if(!o&&live&&!run)toast(p.n+' в группе');c[id]=n;const l=Object.keys(c);if(l.length>40)delete c[l[0]];clearTimeout(rmT);rmT=setTimeout(save,1500)}
  if(p.g&&!GM.seen.has(p.g.id)){GM.seen.add(p.g.id);if(live)rmCalled(p.g,p.n)}
  rmSettle();if(run?.room){rmLive();rmTick()}else rmPaint()}
function rmCalled(g,who){if(g.v!==GV)return toast('У вас разные версии приложения. Обновите его оба.');if(!unit(g.u))return;
  if(GM.cd&&GM.cur){if(g.id<GM.cur.id)rmPlay(g);return}
  if(!run&&V.tab==='class'&&sheet.hidden)return rmPlay(g);if(run?.room)return;
  GM.inv=g;$('#inv')?.remove();const e=document.createElement('div');e.id='inv';e.setAttribute('role','alert');e.innerHTML=`<b>${h(who)} зовёт: ${MODES[g.m][0]}</b><div class="row"><button class="go" data-a="rminv">Играть</button><button data-a="rmno">Не сейчас</button></div>`;document.body.append(e);snd('flip');setTimeout(()=>e.remove(),25000)}
// вопросы строятся из общего числа: у всех они одинаковые и в одном порядке
function rmQs(g){const r=rnd(g.s),u=unit(g.u),all=UNITS.filter(x=>x.b===u.b).flatMap(x=>x.w),src=[...u.w,...(u.x||[]).filter(w=>w.x)],ws=shuf(src,r).slice(0,g.m==='l'?5:7);
  const ay=ws=>{const o=[];for(const w of ws){const c=(w.l||[]).flatMap(l=>(AT.get(l)||[]).map(i=>[i,l])).filter(([i,l])=>A[i].l.length<15&&BYL.get(l)===w);if(c.length){const[i,l]=c[r()*c.length|0];o.push(qAyah(A[i],l,r))}}return o};
  if(g.m==='l')return[...ws.map(w=>({w,card:1})),...ws.map(w=>qWord(w,0,r,all)),...ay(ws).slice(0,2),...shuf(ws,r).map(w=>qWord(w,1,r,all))];
  const a=ay(shuf(u.w,r).filter(w=>!ws.includes(w))).slice(0,2),q=[...ws.map((w,i)=>qWord(w,i%2,r,all)),...a,qWho(r),qForm(r)];return shuf(q.slice(0,10),r)}
function rmStart(m,u){if(!S.rm)return;const g={id:(Date.now().toString(36)+newCode(6)).toLowerCase(),m,u:u||V.ru||rmUnit(),s:crypto.getRandomValues(new Uint32Array(1))[0]>>>1,v:GV};GM.mine=g;GM.seen.add(g.id);rmPlay(g)}
const rmUnit=()=>/^[123Q]-/.test(S.unit)?S.unit:'1-1';
function rmPlay(g){audStop();clearInterval(timer);run=null;sheet.hidden=true;$('#inv')?.remove();clearInterval(GM.ci);Object.assign(GM,{cur:g,a:{id:g.id,i:0,c:0,s:0,m:'',f:0},end:0,cd:3,inv:null});V.tab='class';rmPut(true);render();scrollTo(0,0);snd('flip');
  GM.ci=setInterval(()=>{if(--GM.cd>0){render();snd('flip');return}clearInterval(GM.ci);GM.cd=0;if(!S.rm)return render();start(rmQs(g),{title:MODES[g.m][0],room:g.m});if(g.m==='f'){clearInterval(rmTr);rmTr=setInterval(rmTick,250)}},1000)}
const rmCount=()=>`<section class="play cdn"><h2>${MODES[GM.cur.m][0]}</h2><p>${h(uName(unit(GM.cur.u)))}</p><div class="cd" aria-live="assertive">${GM.cd}</div><p>${h(['Ты',...rmFoes().map(p=>p.n)].join(', '))}</p></section>`;
function rmTrack(){const n=run.qs.filter(q=>!q.card).length,F=rmFoes().sort((a,b)=>b.a.c-a.a.c),lane=(nm,c,cl,s)=>`<div class="lane"><i class="${cl}" style="inset-inline-start:${Math.min(82,82*c/n)}%"></i><span>${h(nm)} · ${s}</span></div>`;
  const all=run.good+F.reduce((x,p)=>x+p.a.c,0),goal=Math.ceil(n*(F.length+1)*.8);
  return`<div class="track" id="rt">${run.room==='l'?`<p><b>Вместе верно: ${all} из ${goal}</b></p><progress max="${goal}" value="${Math.min(goal,all)}"></progress>`:''}${lane('я',run.good,'me',run.score)}${F.slice(0,5).map(p=>lane(p.n+(p.on||p.a.f?'':' (нет связи)'),p.a.c,'foe',p.a.s)).join('')}</div>`}
function rmLive(){const e=$('#rt');if(e)e.outerHTML=rmTrack()}
// после моего ответа: в «Кто быстрее» ждём остальных
function rmAns(){const q=run.qs[run.i];Object.assign(GM.a,{i:run.i+1,c:run.good,s:run.score,m:run.marks});rmPut(true);rmLive();if(run.room!=='f')return false;run.at=Date.now();rmTick();return true}
function rmTick(){if(run?.room!=='f')return clearInterval(rmTr);const q=run.qs[run.i],el=Date.now()-run.qt,c=$('#clock');
  if(!q.done){if(c)c.textContent=Math.max(0,Math.ceil(LIM-el/1000))+' с';if(el>LIM*1000)answer(false);return}
  if(run.adv===run.i)return;const w=rmFoes().filter(p=>p.on&&!p.a.f&&p.a.i<=run.i);if(c)c.textContent='';
  if(w.length&&el<LIM*1000+3000){const f=$('#fb');if(f){f.className='';f.textContent='Ждём: '+w.map(p=>p.n).join(', ')}return}
  run.adv=run.i;const f=$('#fb'),ok=rmFoes().filter(p=>p.a.m[run.i]==='■').map(p=>p.n);if((run.marks||'')[run.i]==='■')ok.unshift('ты');
  if(f){f.className='';f.innerHTML=`${q.w?`<span class="ar" style="font-size:26px" lang="ar">${h(q.w.a)}</span> ${h(q.w.r)}<br>`:q.why?`<span class="ar" style="font-size:24px" lang="ar">${h(q.why)}</span><br>`:''}Верно: ${ok.length?h(ok.join(', ')):'никто'}`}
  const r=run,i=run.i;setTimeout(()=>{if(run===r&&run.i===i)next()},2200)}
function rmDone(r){clearInterval(rmTr);Object.assign(GM.a,{i:r.qs.length,c:r.good,s:r.score,m:r.marks||'',f:1});GM.n=r.qs.filter(q=>!q.card).length;GM.bad=[...new Map(r.done.filter(q=>q.w).map(q=>[q.w.a,q.w])).values()];GM.end=1;V.tab='class';rmPut(true);rmSettle();render();scrollTo(0,0)}
function rmQuit(){const r=run;run=null;while((r.marks||'').length<r.i)r.marks=(r.marks||'')+'□';rmDone(r)}
// победа считается один раз, когда закончили все, кто на связи
function rmSettle(){const g=GM.cur;if(!g||!GM.a?.f||GM.done.has(g.id))return;const F=rmFoes();if(!F.length||F.some(p=>!p.a.f&&p.on))return;GM.done.add(g.id);S.rm.gm=(S.rm.gm||0)+1;
  if(g.m==='l'){const n=GM.n*(F.length+1);if(GM.a.c+F.reduce((x,p)=>x+p.a.c,0)>=n*.8)xp(50)}else if(GM.a.s>0&&F.every(p=>p.a.s<=GM.a.s)){S.rm.w=(S.rm.w||0)+1;xp(50)}save();rmPut(true)}
const marks=m=>`<span class="marks sm">${m.replace(/./g,x=>`<i class="${x==='■'?'y':''}"></i>`)}</span>`;
function rmEnd(){const g=GM.cur,F=rmFoes(),me={me:1,n:S.nick||'Я',a:GM.a,on:1},T=[me,...F].sort((x,y)=>y.a.s-x.a.s),wait=F.filter(p=>!p.a.f&&p.on),all=T.reduce((x,p)=>x+p.a.c,0),goal=Math.ceil(GM.n*T.length*.8),top=T.filter(p=>p.a.s===T[0].a.s);
  const ttl=wait.length?'Ждём остальных':g.m==='l'?all>=goal?'Цель взята вместе!':'Чуть-чуть не хватило':!F.length?'Готово':top.length>1?'Ничья':top[0].me?'Победа за тобой!':`${h(top[0].n)} впереди`;
  return`<section class="play"><div class="win"><h2>${ttl}</h2><p>${g.m==='l'?`Вместе верно: ${all}, цель была ${goal}`:`Верно ${GM.a.c} из ${GM.n}`}</p></div><table class="rk"><tr><th></th><th>Верно</th><th>Очки</th></tr>${T.map((p,i)=>`<tr class="${p.me?'me':''}"><td>${i+1}. ${h(p.n)}${p.me?' (я)':''}${marks(p.a.m)}</td><td>${p.a.c}</td><td>${p.a.f?p.a.s:p.on?p.a.s+'…':'вышел'}</td></tr>`).join('')}</table>${!F.length?'<p>Никто не успел присоединиться. Позови друзей в группу.</p>':''}${GM.bad?.length?`<h3>Повтори эти слова</h3>${GM.bad.map(wRow).join('')}`:''}<div class="row end"><button class="go" data-a="rmagain">Ещё раз</button><button class="wide" data-a="rmback">К группе</button></div></section>`}
const rmTable=()=>{const s=S.rm.sn||0,P=Object.entries(S.rm.peers||{}).map(([id,p])=>({id,...p,...(p.sn!==s?{p:0,w:0}:{}),on:RO?.online(RO.peers.get(id))}));return[{me:1,n:S.nick||'Я',p:S.rm.p||0,w:S.rm.w||0,k:count(3),on:1},...P].sort((a,b)=>b.p-a.p||b.w-a.w)};
const rmNet=()=>RO?.net?'':Date.now()-GM.try<9000?'Соединяюсь…':navigator.onLine===false?'Нет интернета. Очки сохранятся и появятся у друзей позже.':'Пока нет связи, пробую снова.';
function rmList(){const T=rmTable(),on=T.filter(p=>p.on).length;return`<p id="rnet" class="mut">${rmNet()||`Сейчас здесь: ${on}`}</p><table class="rk"><tr><th></th><th>Очки</th><th>Побед</th></tr>${T.map((p,i)=>`<tr class="${p.me?'me':''}"><td>${i+1}. <i class="dot${p.on?' on':''}" title="${p.on?'на связи':'не в сети'}"></i>${h(p.n)}${p.me?' (я)':''}</td><td>${p.p}</td><td>${p.w}</td></tr>`).join('')}</table>${T.length<2?'<p>Пока здесь только ты. Пришли друзьям код.</p>':''}`}
function rmPaint(){if(run||V.tab!=='class')return;if(GM.end&&!GM.cd){if(sheet.hidden){const y=scrollY;render();scrollTo(0,y)}return}if(GM.cd)return;const e=$('#rlist');if(e)e.innerHTML=rmList()}
function rmHtml(){
  if(WEB&&!(db&&uid))return'<h2>С друзьями</h2><p>Войди в аккаунт Claude, чтобы играть с друзьями здесь. В приложении для Android аккаунт не нужен.</p>';
  if(!S.rm)return`<h2>С друзьями</h2><p>Учитесь и играйте одновременно. В итогах видно, кто сколько собрал.</p><label for="rnick">Твоё имя</label><input id="rnick" maxlength="20" autocomplete="off" value="${h(S.nick)}"><div class="row"><button class="go" data-a="rmnew">Создать группу</button></div><label for="rcode">Код от друга</label><div class="row"><input id="rcode" maxlength="9" autocomplete="off" autocapitalize="characters" placeholder="AB3K7Q"><button class="sun" data-a="rmjoin">Войти</button></div><p id="rmsg2" aria-live="polite"></p>`;
  return`<h2>Группа <span class="cod">${h(S.rm.c)}</span></h2><div class="row"><button class="go" data-a="rmcall">Позвать друзей</button><button data-a="rmsum">Итоги</button></div><div id="rlist">${rmList()}</div><h3>Начать вместе</h3><label for="runit">Тема</label>${sel('runit',V.ru||rmUnit()).replace(/<option value="(my|S-\d+)".*?<\/option>/g,'')}<div class="games" style="margin-top:12px">${Object.entries(MODES).map(([k,[t,d]])=>`<button data-a="rmgo" data-m="${k}"><b>${t}</b><span>${d}</span></button>`).join('')}</div><p class="mut">Игра начнётся у всех, кто открыл «Класс». Остальным придёт приглашение внутри приложения.</p><details><summary>Настройки группы</summary><p class="mut">Уроки тоже приносят очки группе, даже без интернета: друзья увидят их, когда появится связь. Игра видна только тем, у кого есть код.</p><div class="row">${S.rm.cr?'<button data-a="rmzero">Начать новый счёт</button>':''}<button data-a="rmout">Выйти из группы</button></div></details>`}
function rmEnter(code){const n=val('rnick').trim().slice(0,20),m=$('#rmsg2');if(!n)return void(m.textContent='Впиши своё имя.');const mk=!code&&code==='';code=mk?newCode(6):code.toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(code.length!==6||[...code].some(c=>!DU.includes(c)))return void(m.textContent='В коде 6 букв и цифр. Проверь его.');
  S.nick=n;S.rm={c:code,cr:mk?1:0,sn:0,p:0,w:0,gm:0,peers:{}};delete draft.rcode;delete draft.rnick;save();render();scrollTo(0,0);rmConnect()}
const rmCallText=()=>`Учим арабский вместе в «Каляме». Код группы: ${S.rm.c}\nОткрой раздел «Класс» и впиши код.\nПриложение: ${WEB?APP:window.SITE||'https://github.com/lisan-arabic/kalyam'}`;
function rmCall(){const t=rmCallText();if(window.Phone?.share)return Phone.share(t);if(navigator.share)return navigator.share({text:t}).catch(()=>{});copy(t,$('[data-a=rmcall]'))}
const rmSumText=()=>`Итоги группы ${S.rm.c}\n${rmTable().map((p,i)=>`${i+1}. ${p.n}: ${p.p} очков, побед ${p.w}, знает слов ${p.k}`).join('\n')}`;
function rmSum(){const T=rmTable(),P=[T[1],T[0],T[2]];sheet.innerHTML=`<div role="dialog" aria-label="Итоги"><h2>Кто сколько собрал</h2><div class="pod">${P.map((p,i)=>p?`<div class="p${[2,1,3][i]}"><b>${h(p.n)}</b><span>${p.p}</span><i>${[2,1,3][i]}</i></div>`:'').join('')}</div><table class="rk"><tr><th></th><th>Очки</th><th>Побед</th><th>Знает слов</th></tr>${T.map((p,i)=>`<tr class="${p.me?'me':''}"><td>${i+1}. ${h(p.n)}</td><td>${p.p}</td><td>${p.w}</td><td>${p.k}</td></tr>`).join('')}</table><div class="row"><button class="go wide" data-a="close">Закрыть</button><button data-a="rmcopy">Скопировать</button></div></div>`;sheet.hidden=false}
const twice=(b,t)=>{if(b.dataset.ok)return true;b.dataset.ok=1;b.textContent=t;setTimeout(()=>{if(b.isConnected)render()},4000);return false};
function rmZero(d,b){if(!twice(b||$('[data-a=rmzero]'),'Точно обнулить у всех?'))return;Object.assign(S.rm,{sn:(S.rm.sn||0)+1,p:0,w:0,gm:0});save();rmPut(true);render()}
function rmOut(d,b){if(!twice(b||$('[data-a=rmout]'),'Точно выйти?'))return;RO?.leave();RO=null;S.rm=null;Object.assign(GM,{cur:null,a:null,mine:null,end:0,cd:0});save();render();scrollTo(0,0)}

/* ---------- экраны ---------- */
const wRow=w=>`<div class="w"><button class="t" data-a="word" data-w="${h(w.a)}"><span class="ar s${sOf(w)}" lang="ar">${h(w.a)}</span>${h(w.r)}</button><button class="st s${sOf(w)}" data-a="cycle" data-w="${h(w.a)}">${ST[sOf(w)]}</button></div>`;
const stack=ws=>{const n=ws.length||1;return`<div class="stack">${[3,2,1].map(s=>`<i class="b${s}" style="width:${100*ws.filter(w=>sOf(w)===s).length/n}%"></i>`).join('')}</div>`};
const sel=(id,v,extra='')=>`<select id="${id}">${extra}${UNITS.map(u=>`<option value="${u.id}" ${u.id===v?'selected':''}>${h(uName(u))}</option>`).join('')}${S.my.some(m=>m.u==='my')?`<option value="my" ${v==='my'?'selected':''}>Мои слова</option>`:''}</select>`;
const BOOKS=[['1','Книга 1'],['2','Книга 2'],['3','Книга 3'],['S','Суры'],['Q','Слова Корана'],['my','Свои']];
const GAMES=()=>[['Каждый день',[['order','Собери фразу','Поставь слова по порядку'],['root','Чужой в семье','Три слова одного корня и одно чужое'],['flash','Молния','60 секунд на скорость']]],['Речь и глаголы',[['who','Кому говорю?','Мужчине, женщине, ребёнку, группе'],['time','Машина времени','Было, есть, будет']]],['Отдохнуть',[['pairs','Пары','Слово и перевод'],['two','Вдвоём','Два игрока, один телефон']]]];
/* ---------- дорога каравана и напоминание ---------- */
const roadLine=p=>p.b?`${h(p.b.ru)}: ${plural(p.left,'остался','осталось','осталось')} ${daysW(p.left)} пути`:'Дорога пройдена';
function roadHtml(){const n=steps(),p=Road.at(n),t=today(),ok=t>=GOALXP;
  return`<button class="road" data-a="road">${Road.svg(n)}<span class="rt2"><b>${roadLine(p)}</b><small>${ok?'Сегодняшний переход пройден':`Сегодня ${t} из ${GOALXP} очков`}${streak()>1?`. Занимаешься ${daysW(streak())}`:''}</small><i class="bar"><i style="width:${Math.min(100,t/GOALXP*100)}%"></i></i></span></button>`}
function roadStep(){const p=Road.at(steps()),new1=p.a.d===steps()&&steps()>0;
  return`<section class="step">${new1?`<h3>Караван пришёл: ${h(p.a.ru)} <span class="ar" lang="ar">${h(p.a.ar)}</span></h3><p>${h(p.a.t)}</p>`:`<h3>Караван прошёл ещё один день</h3><p>${roadLine(p)}.</p>`}</section>`}
function roadSheet(){const n=steps(),p=Road.at(n);
  sheet.innerHTML=`<div role="dialog" aria-label="Дорога каравана"><h2>Дорога Ибн Баттуты</h2><p>Он вышел из Танжера за знанием и прошёл полмира. Набери ${GOALXP} очков за день, это примерно один урок, и караван пройдёт день пути. Пропустишь день, он тебя подождёт.</p><div class="map">${Road.svg(n,1)}</div>${[...Road.C].slice(0,p.i+1).reverse().map(c=>`<div class="city"><h3>${h(c.ru)} <span class="ar" lang="ar">${h(c.ar)}</span></h3><p>${h(c.t)}</p></div>`).join('')}${p.b?`<p class="mut">Дальше: ${roadLine(p)}. Всего в пути ${daysW(n)} из ${Road.END}.</p>`:''}<div class="row"><button class="go wide" data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
const pad=n=>String(n).padStart(2,'0'),APP='https://claude.ai/artifact/MX62FFKUM5DBDPTRLL7wMd';
// первое напоминание: сегодня, если время ещё не прошло и занятия не было, иначе завтра
function remAt(t){const[H,M]=t.split(':').map(Number),d=new Date();d.setHours(H,M,0,0);if(d<=new Date()||today()>=GOALXP)d.setDate(d.getDate()+1);const f=x=>`${x.getFullYear()}${pad(x.getMonth()+1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;return[f(d),f(new Date(+d+6e5))]}
const gcal=t=>{const[a,b]=remAt(t);let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}return'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'Арабский: караван ждёт',dates:a+'/'+b,recur:'RRULE:FREQ=DAILY',details:'Один урок, около 10 минут. '+APP,...(z?{ctz:z}:{})})};
const ics=t=>{const[a,b]=remAt(t);return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Arabic Quran//RU','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:arabic-quran-daily@claude.ai','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+a,'DTEND:'+b,'RRULE:FREQ=DAILY','TRANSP:TRANSPARENT','SUMMARY:Арабский: караван ждёт','DESCRIPTION:Один урок\\, около 10 минут.','URL:'+(window.SITE||APP),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Арабский: караван ждёт','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')};
// в приложении для Android напоминает само приложение, а не календарь
const PH=window.Phone?.remSet?window.Phone:null,remNow=()=>PH?PH.remGet():S.rem;
function remTell(){if(!PH)return;const u=unit(S.unit),p=Road.at(steps()),d=due().length,ep=STORY[S.ep],a=goalA(u),left=a&&!S.goal?.[u.id]?goalW(a).filter(w=>!openW(w)).length:0;
  const road=p.b?`Караван ждёт. ${roadLine(p)}.`:'Один урок, около 10 минут.',L=[road,d?`Пора повторить: ${d} ${plural(d,'слово','слова','слов')}.`:'',ep?`История ждёт: «${ep.t}».`:'',left?`До «Моего аята» осталось открыть ${left} ${plural(left,'слово','слова','слов')}.`:'','Сегодняшний вызов: 7 вопросов, одна попытка.',`Тема «${u.ru}»: один урок, около 10 минут.`].filter(Boolean);
  try{PH.remState(Array.from({length:7},(_,i)=>L[i%L.length]).join('\n'),today()>=GOALXP?day():'')}catch{}}
function phoneRem(msg=''){const on=PH.remGet(),t=V.rt||on||'20:00',ok=PH.remOk();
  sheet.innerHTML=`<div role="dialog" aria-label="Напоминание"><h2>Напоминание каждый день</h2><p>Выбери время, когда у тебя точно есть десять минут. Если занятие в этот день уже пройдено, напоминание не придёт.</p><label for="rtime">Время</label><input id="rtime" type="time" value="${h(t)}"><div class="row">${['07:00','13:30','20:00','21:30'].map(x=>`<button data-a="rt" data-t="${x}" aria-pressed="${x===t}">${x}</button>`).join('')}</div>
  <div class="row"><button class="go wide" data-a="phon">${on?'Сохранить время':'Включить'}</button>${on?'<button data-a="phoff">Выключить</button>':''}</div><p id="rmsg" aria-live="polite">${msg||(on?ok?`Включено: каждый день в ${h(on)}.`:'Телефон не разрешает уведомления.':'')}</p>${on?`<div class="row">${ok?'<button data-a="phtest">Показать пример</button>':'<button class="go" data-a="phset">Открыть настройки телефона</button>'}</div>`:''}<div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
if(PH)window.__rem=()=>{if(!sheet.hidden&&$('#rtime'))phoneRem()};
// обновление прямо из приложения (только Android)
const UP=window.Phone?.updGet?window.Phone:null,upd=()=>{try{return JSON.parse(UP.updGet())}catch{return{}}},mb=n=>Math.max(1,Math.round(n/1048576))+' МБ';
const upErr={net:'Не удалось связаться с сервером. Проверь интернет и попробуй снова.',bad:'Файл обновления не прошёл проверку, он не установлен. Попробуй позже.',room:'На телефоне не хватает места.',sys:'Телефон не дал установить обновление. Попробуй ещё раз.'};
function upRow(home){if(!UP)return'';const u=upd();return u.name?`<button class="rowbtn" data-a="upopen"><b>Вышла версия ${h(u.name)}</b><span>${u.state==='load'?`Загружается: ${u.pct}%`:'Обновить приложение'}</span></button>`:home?'':`<button class="rowbtn" data-a="upopen"><b>Обновление приложения</b><span>Сейчас версия ${h(u.cur||'')}</span></button>`}
function upSheet(){const u=upd(),s=u.state,nt=u.name&&u.notes?`<ul>${u.notes.split('\n').map(x=>`<li>${h(x)}</li>`).join('')}</ul>`:'';
  const b=s==='check'?'<p>Проверяю…</p>':s==='load'?`<p>Загружается: ${u.pct}%</p><progress max="100" value="${u.pct}" aria-label="Загрузка"></progress>`:s==='install'?'<p>Загружено. Подтверди установку в окне Android.</p><div class="row"><button data-a="upgo">Показать окно ещё раз</button></div>':s==='perm'?'<p>Android просит разрешить установку из этого приложения. Включи разрешение и вернись, загрузка начнётся сама.</p><div class="row"><button class="go wide" data-a="upallow">Открыть настройку</button></div>':(s==='err'?`<p>${upErr[u.err]||upErr.sys}</p>`:'')+(u.name?`<div class="row"><button class="go wide" data-a="upgo">Обновить${u.size?`, ${mb(u.size)}`:''}</button></div>`:`${s==='none'?'<p>У тебя самая новая версия.</p>':''}<div class="row"><button class="go wide" data-a="upchk">Проверить обновление</button></div>`);
  sheet.innerHTML=`<div role="dialog" aria-label="Обновление" id="upsh"><h2>${u.name?`Версия ${h(u.name)}`:'Обновление'}</h2>${nt}${b}<p class="mut">Сейчас версия ${h(u.cur||'')}. Прогресс при обновлении сохраняется.</p><div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
if(UP)window.__upd=()=>{if(!sheet.hidden&&$('#upsh'))return upSheet();const s=upd().state;if((s==='new'||s==='none')&&!run&&sheet.hidden&&!$('.win')&&['lesson','class'].includes(V.tab)&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))render()};
const upAuto=()=>UP?.updCheck();
function remSheet(){if(PH)return phoneRem();const t=V.rt||S.rem||'20:00';
  sheet.innerHTML=`<div role="dialog" aria-label="Напоминание"><h2>Напоминание каждый день</h2><p>Выбери время, когда у тебя точно есть десять минут. Легче всего привыкнуть, если заниматься сразу после одного и того же дела, например после намаза.</p><label for="rtime">Время</label><input id="rtime" type="time" value="${h(t)}"><div class="row">${['07:00','13:30','20:00','21:30'].map(x=>`<button data-a="rt" data-t="${x}" aria-pressed="${x===t}">${x}</button>`).join('')}</div>
  <div class="row"><a class="btn go wide" id="gcal" data-a="remgo" href="${h(gcal(t))}" target="_blank" rel="noopener">Добавить в Google Календарь</a></div>${dl||!window.claude?.use?'<div class="row"><button class="wide" data-a="remics">Файл для календаря iPhone</button></div>':''}<p id="rmsg" class="mut" aria-live="polite">Уведомление пришлёт календарь телефона. В открывшемся окне нажми «Сохранить» и проверь, что у события включено уведомление.</p><p class="mut">Чтобы изменить время, сначала удали старое событие в календаре.</p><div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
const remRow=()=>`<button class="rowbtn" data-a="remind"><b>${remNow()?`Напоминание: ${h(remNow())}`:'Включить напоминание'}</b><span>${remNow()?'Изменить время':'Телефон каждый день позовёт на урок'}</span></button>`;
const pickBook=()=>`<section class="pickb"><h3>Где ты сейчас в учебнике?</h3><div class="row">${[['1-1','Книга 1'],['2-1','Книга 2'],['3-1','Книга 3'],['S-112','Начну с сур намаза']].map(([u,t])=>`<button data-a="pickb" data-u="${u}" aria-pressed="${S.unit===u}">${t}</button>`).join('')}</div></section>`;
/* ---------- поиск слов ---------- */
const LENS='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg>';
const isAr=t=>/[\u0621-\u064a\u0671]/.test(t),ruN=t=>t.toLowerCase().replace(/ё/g,'е');
// звучание: арабское слово и запись русскими или латинскими буквами сводятся к одному виду, «китаб» находит كِتَاب
const sq=t=>t.replace(/в(?![аиу])/g,'у').replace(/(.)\1+/g,'$1');
const SND={'ب':'б','ت':'т','ث':'с','ج':'ж','ح':'х','خ':'х','د':'д','ذ':'з','ر':'р','ز':'з','س':'с','ش':'ш','ص':'с','ض':'д','ط':'т','ظ':'з','غ':'г','ف':'ф','ق':'к','ك':'к','ل':'л','م':'м','ن':'н','ه':'х','آ':'а','\u064e':'а','\u064f':'у','\u0650':'и'};
function arS(a){const c=[...a.normalize('NFC').replace(/[\u0651\u0640]/g,'')],v=x=>x&&'\u064e\u064f\u0650'.includes(x);let o='';
  c.forEach((x,i)=>{const p=c[i-1],n=c[i+1];if(x==='و')o+=v(n)?'в':p==='\u064f'?'':'в';else if(x==='ي')o+=!v(n)&&p==='\u0650'?'':'и';else if('اى\u0670'.includes(x))o+=v(n)||p==='\u064e'||p==='ا'?'':'а';else o+=SND[x]||(x===' '?' ':'')});return sq(o)}
const LAT=[['sh','ш'],['kh','х'],['gh','г'],['th','с'],['dh','з'],['a','а'],['b','б'],['d','д'],['e','и'],['f','ф'],['g','г'],['h','х'],['i','и'],['j','ж'],['k','к'],['l','л'],['m','м'],['n','н'],['o','у'],['p','б'],['q','к'],['r','р'],['s','с'],['t','т'],['u','у'],['v','в'],['w','в'],['x','х'],['y','и'],['z','з']];
function ruS(t){t=t.toLowerCase().trim().replace(/^(аль?|al|ас|аш|ар|ан|ат)-/,'').replace(/[ъь'’ʼ`-]/g,'');for(const[a,b]of LAT)t=t.split(a).join(b);
  return sq(t.replace(/дж/g,'ж').replace(/(^|[аеёиоуыэюя])я/g,'$1иа').replace(/(^|[аеёиоуыэюя])ю/g,'$1иу').replace(/я/g,'а').replace(/ю/g,'у').replace(/[еэый]/g,'и').replace(/[оё]/g,'у').replace(/щ/g,'ш').replace(/ц/g,'с').replace(/(^|[аиу])у(?=[аи])/g,'$1в'))}
const stem=t=>t.length<4?t:t.replace(/(аешь|яешь|ишь|ешь|ает|яет|ают|яют|ала|ила|али|или|ал|ил|ут|ют|ат|ят|ит|ет|ами|ями|ого|его|ому|ему|ыми|ими|ать|ять|ить|еть|ов|ев|ах|ях|ам|ям|ом|ем|ой|ей|ую|юю|ая|яя|ое|ее|ые|ие|ый|ий|[аеиоуыэюяйь])$/,m=>t.length-m.length<3?m:'');
// русские формы, которые не найти по началу слова
const IRR=[[/^пиш/,'писать'],[/^(пришел|пришл|прид|прихо)/,'приходить'],[/^(ушел|ушл|уйд|ухо)/,'уходить'],[/^(шел|шла|шли|иду|иде|идт)/,'идти'],[/^(вошел|вошл|войд|вхо)/,'входить'],[/^(вышел|вышл|выйд|выхо)/,'выходить'],[/^(ем|ешь|ест|едим|едят|ел|ела|ели)$/,'есть'],[/^пь(ю|е)/,'пить'],[/^виж/,'видеть'],[/^хо(чу|чет|чеш|тят|тим)/,'хотеть'],[/^сп(лю|ит|ят|ал)/,'спать'],[/^(мог|мож)/,'мочь'],[/^скаж/,'сказать'],[/^сиж/,'сидеть'],[/^ищ/,'искать'],[/^(еду|едет|едут)/,'ехать'],[/^(дети|детей|детям)/,'ребенок'],[/^люд/,'человек']];
let SX=null;
// для поиска: «ة» и «ه» на конце одно и то же, знаки препинания не важны
const aN=t=>norm(t.normalize('NFKC').replace(/[یى]/g,'ي').replace(/ک/g,'ك')).replace(/ة/g,'ه').replace(/[؟?!،,.]/g,'').trim(),noAl=t=>t.replace(/^(و?ال|لل)(?=..)/,'');
function sIndex(){if(SX)return SX;const seen=new Set,W=[];
  for(const w of WORDS){if(seen.has(w.a))continue;seen.add(w.a);const r=ruN(w.r);const T=(r+' '+(w.s||'')).split(/[^а-яa-z]+/).filter(Boolean);W.push({w,a:aN(w.a),p:w.p?w.p.split(/[،,/]/).map(aN):[],f:[...(VERB[w.a]||[]).flat(),...(w.n?[w.n]:[])].map(aN),k:w.k?aN(w.k):'',r,g:r.split(/[,;()/]/).map(x=>x.trim()),t:T,s:arS(w.a)})}
  return SX={W,L:LEM.flatMap((l,i)=>BYL.has(i)?[]:[{i,a:aN(l[0]),s:arS(l[0]),n:l[2]}])}}
function search(text){const q=text.trim().replace(/\s+/g,' '),{W,L}=sIndex(),hit=[],snd=[],qur=[],put=(o,x,n)=>o.push([n,x]);if(!q)return{hit,snd,qur,tp:[]};
  if(isAr(q)){const n=aN(q),qs=n.includes(' ')?n.split(' ').map(noAl).filter(Boolean):null,b=n.replace(/^(وال|بال|فال|كال|ال|لل)(?=..)/,''),kw=q.includes(' ')?null:known(q);if(!n)return{hit,snd,qur,tp:[]};
    const m=x=>x.a===n||x.a===b?0:x.p?.some(p=>p===n||p===b)?1:x.w&&x.w===kw?1:x.f?.includes(n)?1:n.length>1&&(x.a.startsWith(n)||x.a.startsWith(b))?2:n.length>2&&(x.p?.some(p=>p.startsWith(b))||x.f?.some(p=>p.startsWith(n)))?3:n.length>2&&x.k===b?4:qs&&(t=>qs.every(y=>t.includes(y)))((x.a+' '+(x.p||[]).join(' ')).split(' ').map(noAl))?4:n.length>1&&(x.a.includes(n)||b.length>2&&x.a.includes(b))?5:n.length===1&&x.a.startsWith(n)?6:9;
    for(const x of W){const k=m(x);if(k<9)put(hit,x.w,k+x.a.length/99)}for(const x of L){const k=m(x);if(k<6)put(qur,x,k+x.a.length/99)}
    // форма глагола, женский род или множественное число: сводим к начальной форме
    const byForm=n=>{const b=noAl(n),F=new Set([n,b].flatMap(t=>[t,...['ات','ون','ين','ان','وا','تم','نا','ها','ه','ت','ا','ي','ن'].filter(e=>t.endsWith(e)&&t.length-e.length>2).map(e=>t.slice(0,-e.length))])),Y=new Set([...F].flatMap(t=>{const u=t.replace(/^س(?=[اتني])/,'');return/^[اتني]/.test(u)?['ي'+u.slice(1)]:[]}));
      return W.filter(x=>F.has(x.a)||F.has(x.a.replace(/ه$/,''))||x.f.some(f=>Y.has(f))).sort((x,y)=>x.a.length-y.a.length)};
    if(!hit.length&&!qs&&n.length>3)for(const x of byForm(n))put(hit,x.w,4.5+x.a.length/99);
    // фразы целиком нет: показываем её слова
    if(!hit.length&&qs)for(const t of n.split(' ')){const u=noAl(t);if(u.length<3)continue;const y=W.find(x=>x.a===t||x.a===u||x.p?.includes(u)||x.f?.includes(t))?.w||known(t)||t.length>3&&byForm(t)[0]?.w;if(y&&!hit.some(o=>o[1]===y))put(hit,y,5)}}
  else{const n=ruN(q),st=stem(n),z=ruS(q);
    for(const x of W){const c=x.t.find(t=>t.startsWith(n)),k=x.g.includes(n)?0:x.t.includes(n)?1:c?2+c.length/99:n.includes(' ')&&x.r.includes(n)?2:st.length>2&&x.t.some(t=>t.startsWith(st)&&t.length-st.length<5)?3:n.length>3&&x.r.includes(n)?4:9;if(k<9)put(hit,x.w,k)}
    for(const[re,v]of IRR)if(re.test(n)){const vs=[v,v.replace(/ходить$/,'йти')];for(const x of W)if(x.t.some(t=>vs.includes(t))&&!hit.some(y=>y[1]===x.w))put(hit,x.w,2)}
    if(hit.some(x=>x[0]<4))for(let i=hit.length;i--;)if(hit[i][0]===4)hit.splice(i,1);
    // фразы целиком нет: ищем по отдельным словам; уменьшительные вроде «книжка» находим по началу
    if(!hit.length&&n.includes(' ')){const qs=n.split(' ').filter(t=>t.length>2);for(const x of W)if(qs.some(t=>x.t.includes(t)||t.length>3&&x.t.some(y=>y.startsWith(stem(t))&&y.length-stem(t).length<5)))put(hit,x.w,5)}
    if(!hit.length&&/[чжш]?[кц][аиоуе]$|[ио]к$/.test(n)&&n.length>4){const b=n.replace(/(оч|еч|ич)?[кц][аиоуе]$|[ио]к$/,'').replace(/ж$/,'[гжз]').replace(/ч$/,'[кчц]').replace(/ш$/,'[хш]');if(b.length>2){const re=new RegExp('^'+b+'[а-я]{0,2}$');for(const x of W)if(x.t.some(t=>re.test(t)))put(hit,x.w,5)}}
    if(!hit.length&&n.length>3&&!n.includes(' '))for(const x of W){const d=Math.min(...x.t.filter(t=>t.length>3).map(t=>lev(t,n)));if(d<=(n.length>6?2:1))put(hit,x.w,5+d)}
    const has=new Set(hit.map(x=>x[1])),ms=s=>s===z?0:z.length>3&&s.startsWith(z)?1:z.length>4&&Math.abs(s.length-z.length)<2&&lev(s,z)<2?2:9;
    if(z.length>2){for(const x of W){const k=ms(x.s);if(k<9&&!has.has(x.w))put(snd,x.w,k)}for(const x of L){const k=ms(x.s);if(k<9)put(qur,x,k-x.n/9999)}
      if([...snd,...qur].some(x=>x[0]<=0)||hit.length)for(const o of[snd,qur])for(let i=o.length;i--;)if(o[i][0]>1)o.splice(i,1)}}
  const tq=isAr(q)?norm(q):ruN(q),tp=tq.length>2?UNITS.filter(u=>isAr(q)?norm(u.ar).includes(tq):ruN(u.ru).split(/[^а-я]+/).some(t=>t.startsWith(stem(tq)))||ruN(u.ru).includes(tq)):[];
  const top=(o,n)=>o.sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);return{ex:hit.some(x=>x[0]<5),all:hit.length,hit:top(hit,V.fn||30),snd:top(snd,8),qur:top(qur,8),tp:tp.slice(0,6)}}
const fRow=w=>{const u=w.u==='st'?null:unit(w.u);return`<div class="w"><button class="t" data-a="word" data-w="${h(w.a)}"><span class="ar s${sOf(w)}" lang="ar">${h(w.a)}</span>${h(w.r)}<small>${u?h(uName(u)):'Из истории'}</small></button><button class="st s${sOf(w)}" data-a="cycle" data-w="${h(w.a)}">${ST[sOf(w)]}</button></div>`};
const uRow=u=>`<button class="item" data-a="open" data-u="${u.id}"><b><span>${u.b==='Q'?'':u.n+'. '}${h(u.ru)}</span><span class="ar" lang="ar">${h(u.ar)}</span></b>${stack(wordsOf(u.id))}</button>`;
function foundHtml(){const t=V.fq.trim(),r=search(t),L=(n,o)=>o.length?`${n?`<h3>${n}</h3>`:''}<div class="list">${o.join('')}</div>`:'',ar=isAr(t);
  return`<p class="mut" role="status">${r.ex||r.hit.length&&isAr(t)?`Нашлось: ${r.all}`:r.hit.length||r.snd.length||r.qur.length||r.tp.length?'Точного совпадения нет, есть похожие.':'Такого слова нет. Проверь буквы или введи только начало слова.'}</p>${L('',r.hit.map(fRow))}${r.all>r.hit.length?'<div class="row"><button data-a="fmore">Показать ещё</button></div>':''}${L('Темы',r.tp.map(uRow))}${L('Похоже по звучанию',r.snd.map(fRow))}
  ${L('Ещё в Коране, без перевода',r.qur.map(x=>`<div class="w"><button class="t" data-a="lem" data-l="${x.i}"><span class="ar s0" lang="ar">${h(LEM[x.i][0])}</span><small>Встречается: ${x.n}</small></button></div>`))}
  <details class="fadd"><summary>Добавить своё слово</summary><label for="fa">Слово по-арабски</label><input id="fa" class="ar" dir="rtl" lang="ar" autocomplete="off" value="${ar?h(t):''}"><label for="fr">Перевод</label><input id="fr" autocomplete="off" value="${ar?'':h(t)}"><div class="row"><button class="sun" data-a="fadd">Добавить в «Мои слова»</button></div><p id="fmsg" aria-live="polite"></p></details>`}
const findBox=()=>`<div class="find">${LENS}<input id="fq" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Поиск слова" placeholder="Поиск: книга, كتاب, китаб" value="${h(V.fq||'')}"><button data-a="fclr" aria-label="Стереть" ${V.fq?'':'hidden'}>✕</button></div>`;
function reFind(){const e=$('#fres');if(!e)return;e.innerHTML=V.fq?.trim()?foundHtml():topicsHtml();const c=$('[data-a=fclr]');if(c)c.hidden=!V.fq}
function topicsHtml(){const bk=V.bk||unit(S.unit)?.b||'2',g=(b,t)=>`<h2>${t}</h2><div class="list">${UNITS.filter(u=>u.b===b).map(uRow).join('')}</div>`;
    return`<div class="row tabs">${BOOKS.map(([b,t])=>`<button data-a="book" data-b="${b}" aria-pressed="${b===bk}">${t}</button>`).join('')}</div>`+(bk==='my'?`<h2>Свои слова</h2><button class="item" data-a="open" data-u="my"><b>Мои слова: ${S.my.length}</b></button>`:g(bk,{1:'Книга 1',2:'Книга 2',3:'Книга 3',S:'Суры намаза',Q:'Слова Корана'}[bk])+('123'.includes(bk)?`<div class="row"><button data-a="gap" data-b="${bk}">Проверить книгу ${bk}</button></div>`:''))}
function bookHtml(u){const x=bookOf(u.id);if(!x.length)return'';const n=bookNew(u.id).length,m=V.bx===u.id?x.length:8;
  return`<h3 id="bk">Ещё слова из книги: ${x.length}</h3>${stack(x)}<div class="row"><button class="${n?'go':''}" data-a="blearn" data-u="${u.id}">${n===x.length?'Учить слова книги':n?`Учить дальше: ${n}`:'Повторить слова книги'}</button><button data-a="bcheck" data-u="${u.id}">Проверить себя</button></div><div class="list">${x.slice(0,m).map(wRow).join('')}</div>${x.length>m?`<div class="row"><button data-a="bmore" data-u="${u.id}">Показать все: ${x.length}</button></div>`:''}`}
const VIEW={
lesson(){
  if(V.u){const u=unit(V.u);if(!u){V.u=null;return VIEW.lesson()}const ws=wordsOf(u.id);
    return`<div class="row"><button data-a="back">Назад</button></div><h2>${h(u.ru)} <span class="ar" lang="ar">${h(u.ar)}</span></h2>${stack(ws)}
    <div class="row"><button class="go" data-a="learn">Учить</button><button data-a="check">Проверить себя</button></div>${ws.length?`<h3>Задания темы</h3><div class="games">${Object.keys(TASK).filter(k=>taskQ(k,ws).length>(k==='pair'?1:2)).map(k=>`<button data-a="task" data-k="${k}">${TASK[k]}</button>`).join('')}</div>`:''}<h3>Слова${u.x?.length?` урока: ${ws.length}`:''}</h3><div class="list">${ws.map(wRow).join('')}</div>${bookHtml(u)}
    ${'123'.includes(u.b)?dlgHtml(u):''}<details id="dadd"><summary>Добавить слова из учебника</summary><label for="add">По одному в строке: слово, тире, перевод</label><textarea id="add" rows="4" placeholder="كِتَاب - книга"></textarea><div class="row"><button class="sun" data-a="add">Добавить</button>${S.my.some(m=>m.u===u.id)?'<button data-a="copymy">Скопировать для одноклассников</button>':''}</div></details><p id="msg" aria-live="polite"></p>`}
  if(V.all)return`<div class="row"><button data-a="closeall">Назад</button><button data-a="forms">Как обратиться</button></div>${findBox()}<div id="fres">${V.fq?.trim()?foundHtml():topicsHtml()}</div>`;
  const u=unit(S.unit),ws=wordsOf(u.id),nw=ws.filter(w=>!sOf(w)),d=due().length,i=UNITS.indexOf(u),nx=UNITS[i+1];
  const wk=[...Array(7)].map((_,k)=>{const t=new Date();t.setDate(t.getDate()-(t.getDay()+6)%7+k);return[day(t),'ПВСЧПСВ'[k]]}),dc=S.duels[dayCode()],ep=STORY[S.ep],can=S.les>=S.ep;
  const sus=UNITS.filter(x=>x.b==='S'),cs=u.s?u:sus.find(x=>suraLeft(x.s)>0)||sus[0],sl=suraLeft(cs.s);
  const row=(a,t,sub,x='',im='')=>`<button class="rowbtn${x==='hot'?' hot':''}" data-a="${a}" ${x==='hot'?'':x}>${PIC[im]?`<img src="${PIC[im].f}" alt="" loading="lazy">`:''}<b>${t}</b><span>${sub}</span></button>`;
  const POOL=['مِصْبَاح','لَيْلَة','نَجْم','فَجْر','مَسْجِد','قَصْر','بَحْر','نُور'].filter(a=>PIC[a]),hero=PIC['@'+u.id]||PIC[ws.find(w=>PIC[w.a])?.a]||PIC[POOL[Math.max(0,i)%POOL.length]];
  return`<section class="home">${hero?`<img src="${hero.f}" alt="">`:''}<div class="top"><span>Калям</span><span class="tb"><button data-a="search" aria-label="Поиск слова">${LENS}</button><button data-a="topics">Все темы</button></span></div>
  <div><p>${'123'.includes(u.b)?`Книга ${u.b}, тема ${u.n}`:u.s?'Сура намаза':'Тема'}</p><h2>${h(u.ru)}</h2><button class="go huge" data-a="lesson" ${ws.length?'':'disabled'}>${nw.length===ws.length?'Начать урок':nw.length?'Продолжить':'Закрепить тему'}</button>${stack(ws)}${ws.length?`<p class="kn">Сегодня: ${KIND[kindOf()].toLowerCase()}</p>`:''}</div></section>
  ${S.les||S.xp?'':pickBook()}${roadHtml()}
  ${goalHtml(u)}
  <div class="strip">${[...nw,...ws.filter(w=>sOf(w))].slice(0,12).map(w=>`<button data-a="word" data-w="${h(w.a)}">${PIC[w.a]?`<img src="${PIC[w.a].f}" alt="" loading="lazy">`:''}<span class="ar" lang="ar">${h(w.a)}</span></button>`).join('')}</div>
  <div class="week" aria-label="Дни занятий на этой неделе">${wk.map(([d1,n])=>`<span class="${S.days[d1]?'y':''} ${d1===day()?'now':''}">${n}</span>`).join('')}</div>
  <div class="rows">${upRow(1)}${remNow()?'':remRow()}${row('daily','Вызов дня',dc?`Твой результат: ${dc.g} из 7`:'7 вопросов, одна попытка','','نَجْم')}
  ${talkRow()}${ep?can?row('story',`Серия ${S.ep+1}. ${h(ep.t)}`,S.ep?'Читать продолжение':'Начать историю','hot','قَلَم'):row('lesson',`Серия ${S.ep+1}. ${h(ep.t)}`,'Откроется после урока','','قَلَم'):row('again1','История прочитана','Начать сначала','data-n="0"','قَلَم')}
  ${u.s?'':row('sura1',`Понять суру «${h(cs.ru)}»`,sl?`Осталось слов: ${sl}`:'Раскрыта полностью',`data-u="${cs.id}"`,'مَسْجِد')}
  ${d?row('due','Повторить слова',`${d}`):''}${!nw.length&&nx&&u.b===nx.b?row('setu',`Дальше: ${h(nx.ru)}`,'Следующая тема',`data-u="${nx.id}"`):''}${!nw.length&&bookNew(u.id).length?row('blearn','Ещё слова из книги',`${bookNew(u.id).length}`,`data-u="${u.id}"`):''}${row('open','Слова темы',`${ws.length+bookOf(u.id).length}`,`data-u="${u.id}"`)}</div>`},
quran(){
  const m=V.m||'find';
  let b=`<div class="row"><button data-a="m" data-m="find" aria-pressed="${m==='find'}">Аяты урока</button><button data-a="m" data-m="sura" aria-pressed="${m==='sura'}">Суры</button><button data-a="m" data-m="mine" aria-pressed="${m==='mine'}">Понятные</button></div><div class="row">${rcBtn()}</div>`;
  if(m==='mine'){const{open,near}=opened(),n=V.mn||10;
    const ga=Object.keys(S.goal||{}).map(k=>goalA({id:k})).filter(Boolean);for(const a of ga)if(open.includes(a))open.splice(open.indexOf(a),1);if(ga.length)b+=`<h2>Прочитаны самостоятельно: ${ga.length}</h2>`+ga.map(a=>ayahBlock(a)).join('');
    b+=`<h2>Знакомо каждое слово: ${open.length}</h2>`+(open.length?open.slice(0,n).map(a=>ayahBlock(a)).join('')+(open.length>n?'<div class="row"><button data-a="mmore">Показать ещё</button></div>':''):'<p>Первый такой аят появится, когда закрепишь все его слова. Быстрее всего через суры намаза.</p><div class="row"><button class="go" data-a="sura1" data-u="S-112">Начать с суры Аль-Ихляс</button></div>');
    if(near.length)b+=`<h2>Осталось одно слово</h2>`+near.slice(0,8).map(([a,l])=>{const w=BYL.get(l);return ayahBlock(a)+`<div class="row"><button data-a="learn1" data-w="${h(w.a)}">Выучить <span class="ar" lang="ar">${h(w.a)}</span></button></div>`}).join('');
  }else 
  if(m==='find'){
    const sc=V.sc||S.unit,ws=sc==='mine'?WORDS.filter(w=>[1,2].includes(sOf(w))):wordsOf(sc),tg=lems(ws),z=V.z||1,r=find(tg,z,V.n||12);
    b+=`<details id="dset" ${V.set?'open':''}><summary>${sc==='mine'?'Все мои слова':h(unit(sc).ru)}</summary><label for="scope">Слова</label>${sel('scope',sc,`<option value="mine" ${sc==='mine'?'selected':''}>Все, что учу и знаю слабо</option>`)}<div class="row"><button data-a="z" data-z="1" aria-pressed="${z===1}">Один аят</button><button data-a="z" data-z="3" aria-pressed="${z===3}">По 3 аята подряд</button></div></details>${legend()}`;
    b+=r.length?r.map(x=>z===1?ayahBlock(A[x.i],tg):`<h3>${h(cite(A[x.i]))}–${A[x.i+z-1].v}</h3>`+A.slice(x.i,x.i+z).map(a=>ayahBlock(a,tg)).join('')).join('')+'<div class="row"><button data-a="more">Показать ещё</button></div>':'<p>Здесь пока пусто. Пройди урок, и аяты с твоими словами появятся тут.</p>';
  }else if(V.s){const s=Q[V.s-1],as=A.filter(a=>a.s===V.s),n=V.sn||20;
    b+=`<div class="row"><button data-a="allsura">Все суры</button></div><h2>${s[0]}. ${h(s[3])} <span class="ar" lang="ar">${h(s[1])}</span></h2><p class="mut">Знакомо слов: ${Math.round(100*cov(as.flatMap(a=>a.l)))}%</p>${AUD?`<div class="row"><button class="go" id="seq" data-a="seq">${auSeq&&auI>=0?'Остановить':'Слушать суру'}</button>${rcBtn()}</div>${sndRow()}`:''}${legend()}`+as.slice(0,n).map(a=>ayahBlock(a)).join('')+(as.length>n?'<div class="row"><button data-a="sn">Дальше</button></div>':'');
  }else{const l=Q.map(s=>({s,c:cov(s.f)}));if(V.o!=='num')l.sort((a,b)=>b.c-a.c||a.s.f.length-b.s.f.length);
    b+=`<div class="row"><button data-a="o" data-o="cov" aria-pressed="${V.o!=='num'}">Сначала знакомые</button><button data-a="o" data-o="num" aria-pressed="${V.o==='num'}">По порядку</button></div>${sndRow()}<div class="list">${l.map(({s,c})=>`<button class="item" data-a="sura" data-s="${s[0]}"><b><span>${s[0]}. ${h(s[3])}</span><span class="ar" lang="ar">${h(s[1])}</span></b><div class="stack" title="Знакомо ${Math.round(c*100)}% слов"><i class="b3" style="width:${c*100}%"></i></div></button>`).join('')}</div>`}
  return b+`<details><summary>Источник текста: Tanzil.net</summary><p class="mut">Текст: издание Комплекса имени короля Фахда (Медина), хафс от Асыма. Приложение показывает его без каких-либо изменений, цветом отмечаются только слова на экране. Текст сверен с <a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil Project (tanzil.net)</a>, оттуда же перевод смыслов Эльмира Кулиева. Разметка слов: Quranic Arabic Corpus, возможны неточности.</p><p class="mut">3D-модели: <a href="https://polyhaven.com" target="_blank" rel="noopener">Poly Haven</a>, CC0. Авторы фото указаны в карточках слов.</p></details>`},
forms(){
  const vs=verbW(),v=vs.find(w=>w.a===V.v)||vs.find(w=>w.a==='كَتَبَ'),t=V.t||0,f=forms(v.a,t),p=t===3?IMP:PRON.map((_,i)=>i),k=V.k||0,wh=WHO[k];
  return`<div class="row"><button data-a="unforms">Назад</button></div><h2>Кому я говорю</h2><div class="row">${WHO.map((w,i)=>`<button data-a="k" data-k="${i}" aria-pressed="${i===k}">${w[0]}</button>`).join('')}</div>${wh[1][0]==='ي'?`<p>Обращение: <span class="ar" style="font-size:24px" lang="ar">${wh[1]}</span></p>`:''}
  <table>${PHR.map(x=>`<tr><td>${x.r}</td><td class="ar" lang="ar">${x.f[wh[2]]}</td></tr>`).join('')}</table>
  <h2>Глагол по временам</h2><label for="verb">Глагол</label><select id="verb">${vs.map(w=>`<option value="${h(w.a)}" ${w===v?'selected':''}>${h(w.r)} · ${h(w.a)}</option>`).join('')}</select><div class="row">${TENSE.map((n,i)=>`<button data-a="t" data-t="${i}" aria-pressed="${i===t}">${n}</button>`).join('')}</div>
  ${f.length?`<table>${f.map((x,i)=>`<tr><td>${PRON[p[i]]}</td><td class="ar" lang="ar">${h(x)}</td></tr>`).join('')}</table>`:'<p>Повеление от этого глагола здесь не тренируем.</p>'}<div class="row"><button class="go" data-a="vq">Тренировать этот глагол</button></div>`},
games(){return`<h2>Игры</h2>${GAMES().map(([t,g],i)=>`${i?`<h3>${t}</h3>`:''}<div class="games">${g.map(([k,n,d])=>`<button data-a="g" data-g="${k}"><b>${n}</b><span>${d}</span></button>`).join('')}</div>${i?'':`<h3>Большие игры</h3><div class="big2">${[['look','Оглянись','Верни миру цвет','sea-c'],['voice','Не верь голосу','Правда или ложь?','voice-c']].map(g=>`<button data-a="big" data-g="${g[0]}"><img src="g/r/${g[3]}.jpg" alt="" loading="lazy"><b>${g[1]}</b><span>${g[2]}</span></button>`).join('')}</div>`}`).join('')}<p class="mut">Задания «На слух», «По фото», «Слово во фразе» и другие есть в каждом уроке и в «Словах темы».</p>`},
class(){
  const wk=week(),ps=players.map(p=>({...p,wxp:p.wk===wk?Number(p.wxp)||0:0})).sort((a,b)=>b.wxp-a.wxp),sum=ps.reduce((n,p)=>n+p.wxp,0),goal=Math.max(1000,ps.length*700);
  const D=Object.entries(S.duels).sort((a,b)=>b[1].t-a[1].t).slice(0,6);
  if(GM.cd)return rmCount();if(GM.end)return rmEnd();return`${rmHtml()}<details><summary>Дуэль по коду, без общей игры</summary><label for="dunit">Тема</label>${sel('dunit',V.du||(S.unit==='my'?'2-1':S.unit)).replace(/<option value="(my|S-\d+)".*?<\/option>/g,'')}<div class="row"><button class="go" data-a="newduel">Создать вызов</button></div><label for="code">Код друга</label><div class="row"><input id="code" autocomplete="off" placeholder="21-AB3K"><button class="sun" data-a="join">Принять</button></div><p id="msg" aria-live="polite"></p></details>
  ${D.length?`<h3>Мои дуэли</h3><table>${D.map(([c,d])=>{const o=ps.filter(p=>p.id!==uid&&p.duels?.[c]);return`<tr><td>${h(dTitle(c))}</td><td>я: ${h(d.s)}${o.map(p=>`<br>${h(p.nick)}: ${h(p.duels[c].s)}`).join('')}</td></tr>`}).join('')}</table>`:''}
  ${db&&uid?`<h2>Рейтинг недели</h2><label for="nick">Твоё имя (его увидят одноклассники)</label><div class="row"><input id="nick" maxlength="24" value="${h(S.nick)}"><button data-a="nick">Сохранить</button></div>${ps.length?`<p>Общая цель класса: ${sum} из ${goal} очков</p><progress max="${goal}" value="${Math.min(goal,sum)}"></progress><table><tr><th>Имя</th><th>Очки</th><th>Знает слов</th><th>Где караван</th></tr>${ps.map(p=>`<tr><td>${h(p.nick)}${p.id===uid?' (я)':''}</td><td>${p.wxp}</td><td>${h(p.known)}</td><td>${h(Road.at(Math.max(0,Number(p.road)||0)).a.ru)}</td></tr>`).join('')}</table>`:'<p>Пока никого. Впиши имя, и ты будешь первым.</p>'}${S.nick&&loaded&&!canShare?'<p class="mut">Если имя не появилось в таблице, у тебя нет права записи: попроси владельца пригласить тебя редактором. Дуэли по коду работают и без этого.</p>':''}`:''}
  <h2>Мой прогресс</h2>${remRow()}${sndRow()}${upRow()}<div class="row"><button data-a="mute">${S.mute?'Включить звуки':'Выключить звуки'}</button></div><div class="nums"><div><div class="num s3">${count(3)}</div>знаю</div><div><div class="num s2">${count(2)}</div>слабо</div><div><div class="num s1">${count(1)}</div>учу</div><div><div class="num">${covered().toFixed(1).replace('.',',')}%</div>слов Корана</div><div><div class="num">${UNITS.filter(x=>x.s&&!suraLeft(x.s)).length}/${UNITS.filter(x=>x.s).length}</div>сур раскрыто</div><div><div class="num">${S.xp}</div>очков</div></div><details><summary>Перенести на другое устройство</summary><label for="bak">Копия прогресса</label><textarea id="bak" rows="3" placeholder="Нажми «Показать мою копию» или вставь сюда сохранённую"></textarea><div class="row"><button data-a="bakget">Показать мою копию</button><button data-a="bakset">Загрузить вставленную</button></div><p id="msg2" aria-live="polite"></p></details>`}
};
function head(){document.body.classList.toggle('on',!!run);document.body.dataset.tab=V.tab;if(V.tab==='lesson'&&(V.u||V.all))document.body.dataset.sub=V.u?'u':'a';else delete document.body.dataset.sub;
  $('#nav').innerHTML=TABS.map(t=>`<button data-a="tab" data-t="${t[0]}" ${V.tab===t[0]||V.tab==='forms'&&t[0]==='lesson'?'aria-current="page"':''}>${t[1]}</button>`).join('')}
function render(){if(!Q.length)return;head();app.innerHTML=run?.story?storyHtml():run?.two?twoHtml():run?.pairs?pairsHtml():run?question():VIEW[V.tab]();window.Obj3D?.mount(app.querySelector('.obj'));
  for(const id in draft){const e=document.getElementById(id);if(e&&!e.value)e.value=draft[id]}}
function go(tab){tab=OLD[tab]||tab;V.tab=VIEW[tab]?tab:'lesson';run=null;clearInterval(timer);sheet.hidden=true;render();scrollTo(0,0)}

/* ---------- игры с особым экраном ---------- */
function pairs(){const ws=[];for(const w of shuf(pool()))if(ws.length<6&&!ws.some(x=>x.r===w.r))ws.push(w);
  run={pairs:shuf(ws.flatMap(w=>[{w,t:w.a,ar:1},{w,t:w.r}])),sel:-1,miss:0,t0:Date.now()};render();scrollTo(0,0)}
const pairsHtml=()=>`<section class="play"><div class="row"><button data-a="quit">Выйти</button><b>Пары</b></div><div class="tiles">${run.pairs.map((p,i)=>`<button data-a="pair" data-i="${i}" class="${p.ar?'ar':''} ${p.off?'gone':''}" aria-pressed="${run.sel===i}" style="font-size:${p.ar?22:15}px">${h(p.t)}</button>`).join('')}</div></section>`;
function pair(i){const r=run,a=r.pairs[r.sel],b=r.pairs[i];if(b.off)return;
  if(!a||r.sel===i){r.sel=r.sel===i?-1:i;return render()}
  if(a.w===b.w){a.off=b.off=1;grade(a.w,true);r.sel=-1}else if(a.ar===b.ar)r.sel=i;else{r.miss++;grade((a.ar?a:b).w,false);r.sel=-1}
  if(r.pairs.every(p=>p.off)){const s=Math.round((Date.now()-r.t0)/1000);run=null;app.innerHTML=`<section class="play"><h2>Все пары собраны</h2><div class="nums"><div><div class="num">${s}</div>секунд</div><div><div class="num">${r.miss}</div>ошибок</div></div><div class="row"><button class="go" data-a="g" data-g="pairs">Ещё раз</button><button data-a="home">Готово</button></div></section>`;head()}else render()}
function two(){run={two:1,s:[0,0],n:0,lock:[0,0]};twoNext()}
function twoNext(){const ws=pool(),w=ws[Math.random()*ws.length|0];run.q=qWord(w,Math.random()<.5);run.n++;run.lock=[0,0];run.over=0;render()}
function twoHtml(){const q=run.q,end=Math.max(...run.s)>=7,side=i=>`<div class="half ${i?'':'up'}">${end?`<p class="big ru">${run.s[i]>run.s[1-i]?'Победа!':'В этот раз соперник быстрее'}</p>`:`<p class="big ${q.qa?'ar':'ru'}">${h(q.q)}</p><div class="opts">${q.o.map((o,j)=>`<button data-a="tw" data-p="${i}" data-i="${j}" class="${q.ar?'ar':''} ${run.over&&o===q.good?'ok':''}" ${run.lock[i]||run.over?'disabled':''}>${h(o)}</button>`).join('')}</div>`}</div>`;
  return`<div class="two">${side(0)}<div class="mid"><span>${run.s[0]}</span><span>до 7 очков</span><button data-a="quit">Выйти</button><span>${run.s[1]}</span></div>${side(1)}</div>`}
function tw(p,i){const r=run;if(r.over||r.lock[p])return;if(r.q.o[i]===r.q.good){r.s[p]++;r.over=1}else{r.lock[p]=1;if(r.lock[1-p])r.over=1}render();if(r.over&&Math.max(...r.s)<7)setTimeout(()=>{if(run===r)twoNext()},1100)}
// большие игры живут в отдельных файлах; слова из них идут в общий прогресс
function big(g){
  const c={say,can:hasSound,mute:S.mute,st:a=>sOf({a}),due:a=>S.w[a]?.d||0,grade:(a,ok)=>{const w=byA(a);if(w)grade(w,ok)},libs:()=>Obj3D.libs(),quit:()=>render(),
    ayah:(s,v,a)=>{const x=A.find(y=>y.s===s&&y.v===v),w=byA(a);return{x:x.x,t:x.r,c:cite(x),i:x.l.flatMap((l,i)=>w.l.includes(l)?[i]:[])}}};
  (g==='look'?window.Look:window.Voice)?.open(c)}
function game(g){
  const p=shuf(pool());
  if(g==='flash'){const qs=[];while(qs.length<80)for(const w of shuf(p))qs.push(qWord(w,Math.random()<.4));start(qs,{title:'Молния',limit:60})}
  if(g==='order'){const seen=new Set,near=[...p,...shuf(wordsOf(S.unit)),...shuf(UNITS.filter(u=>u.b===(unit(S.unit)?.b||'2')).flatMap(u=>u.w)),...shuf(UNITS.flatMap(u=>u.w))],qs=[];for(const w of near){if(qs.length>7)break;const q=seen.has(w.a)?null:qOrder(w);seen.add(w.a);if(q)qs.push(q)}start(qs,{title:'Собери фразу'})}
  if(g==='root'){const f=shuf(fams()),kn=x=>x[1].filter(sOf).length;start(f.sort((a,b)=>kn(b)-kn(a)).slice(0,16).sort(()=>Math.random()-.5).slice(0,8).map(x=>qRoot(...x)),{title:'Чужой в семье'})}
  if(g==='pairs')pairs();if(g==='two')two();
  if(g==='time')start(Array.from({length:10},()=>qForm()),{title:'Машина времени'});
  if(g==='who')start(Array.from({length:10},()=>qWho()),{title:'Кому говорю?'});
}
function work(a){const ls=[...new Set(a.l.filter(l=>BYL.has(l)))].slice(0,9);
  if(!ls.length)return void(sheet.innerHTML='<div><p>В этом аяте пока нет слов из твоих тем. Нажми на любое слово аята и добавь его.</p><button data-a="close">Закрыть</button></div>',sheet.hidden=false);
  const nw=[...new Set(ls.map(l=>BYL.get(l)))].filter(w=>!sOf(w)),ays=[[a.i,a.l.filter(l=>l>=0&&lemS(l)>0).length]];
  start([...nw.map(w=>({w,card:1})),...shuf(ls.map(l=>qAyah(a,l))),...shuf(ls).slice(0,4).map(l=>qFind(a,l))],{title:cite(a),ays})}

/* ---------- карточка слова ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function card(w,l,shown){
  const root=w?.k||LEM[l]?.[1],rel=root?(ROOT.get(root)||[]).filter(x=>x!==w).slice(0,6):[],ls=w?.l?.length?w.l:l!=null?[l]:[],n=ls.reduce((s,x)=>s+LEM[x][2],0);
  sheet.innerHTML=`<div role="dialog" aria-label="Слово">${shown?`<div class="q${qf({x:shown})}" lang="ar" style="text-align:center">${h(shown)}</div>`:''}<p class="big ar s${w?sOf(w):0}" lang="ar" style="margin:4px 0">${h(w?w.a:LEM[l][0])}</p>${w?`<p class="big ru" style="margin:4px 0">${h(w.r)}</p>`:'<p>Этого слова ещё нет в темах. Узнай значение у учителя или в словаре и добавь его.</p>'}
  ${w?.p?`<p style="text-align:center">Много: <span class="ar" style="font-size:26px" lang="ar">${h(w.p)}</span></p>`:''}${w?.n?`<p style="text-align:center">Сейчас: <span class="ar" style="font-size:26px" lang="ar">${h(w.n)}</span></p>`:''}${w&&PIC[w.a]?`<img class="cp" src="${PIC[w.a].f}" alt=""><p class="mut">Фото: ${h(PIC[w.a].b)}, <a href="${h(PIC[w.a].p)}" target="_blank" rel="noopener">${h(PIC[w.a].l)}</a></p>`:''}
  <p class="mut">${root?`Корень: <span class="ar">${h([...root].join(' '))}</span>. `:''}${n?`В Коране: ${n}.`:w?.x?'Слово из учебника.':'В Коране этого слова нет.'}</p>
  ${w?`<div class="row">${ST.map((s,i)=>`<button data-a="set" data-s="${i}" data-w="${h(w.a)}" aria-pressed="${sOf(w)===i}">${s}</button>`).join('')}</div><div class="row">${sayBtn(w.a)}${SR?`<button data-a="speak" data-w="${h(w.a)}">Произнести самому</button>`:''}</div><p id="sp" aria-live="polite"></p>`:`<label for="newru">Перевод</label><div class="row"><input id="newru" autocomplete="off"><button class="sun" data-a="addl" data-l="${l}">Добавить и учить</button></div>`}
  ${w&&VERB[w.a]?`<details><summary>Формы глагола</summary><table>${PRON.map((p,i)=>`<tr><td>${p}</td><td class="ar" lang="ar">${h(VERB[w.a][0][i])}</td><td class="ar" lang="ar">${h(VERB[w.a][1][i])}</td></tr>`).join('')}</table><small>Слева прошедшее, справа настоящее. Будущее: سَـ перед настоящим.</small></details>`:''}
  ${rel.length?`<h3>Слова того же корня</h3>${rel.map(x=>`<p><span class="ar s${sOf(x)}" style="font-size:22px">${h(x.a)}</span> ${h(x.r)}</p>`).join('')}`:''}<div class="row"><button class="go" data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
function listen(w){const o=$('#sp'),r=new SR();r.lang='ar-SA';r.maxAlternatives=5;o.textContent='Слушаю…';
  r.onresult=e=>{const v=[...e.results[0]].map(x=>x.transcript),ok=v.some(t=>norm(t).replace(/^ال/,'')===norm(w.a));o.textContent=ok?'Отлично, слово распознано.':`Послышалось: ${v[0]}. Попробуй ещё раз, медленнее.`};
  r.onerror=e=>{o.textContent=/allowed|capture/.test(e.error)?'Микрофон здесь недоступен. Повторяй за озвучкой вслух.':'Не расслышал, попробуй ещё раз.'};try{r.start()}catch{o.textContent='Микрофон здесь недоступен.'}}
function addWords(text,u){let n=0;for(const line of text.split('\n')){const m=/^\s*([\u0600-\u06ff\s]+?)\s*[-–—=:;,\t]\s*(.+)$/.exec(line);if(!m)continue;const a=m[1].normalize('NFC'),r=m[2].trim();if(WORDS.some(w=>w.a===a)||S.my.some(w=>w.a===a))continue;
    // связываем с Кораном только однозначное совпадение
    const c=LEM.flatMap((l,i)=>norm(l[0])===norm(a)?[i]:[]),l=c.length===1?c:[];S.my.push({a,r,u,l,k:l.length?LEM[l[0]][1]:''});n++}
  if(n){index();save()}return n}
const byA=a=>WORDS.find(w=>w.a===a),val=id=>$('#'+id)?.value||'';
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);b.textContent='Скопировано'}catch{b.textContent='Выдели текст и скопируй'}};

/* ---------- нажатия ---------- */
const ACT={
upopen:()=>upSheet(),upchk:()=>{UP.updCheck();upSheet()},upgo:()=>{UP.updStart();upSheet()},upallow:()=>UP.updAllow(),
aud:d=>{const i=+d.i;if(auI===i){audStop();seqMark()}else{auSeq=false;rcI=i;audPlay(i);seqMark()}},seq:()=>{if(auSeq&&auI>=0){audStop();seqMark()}else seqGo(A.find(a=>a.s===V.s).i)},sndget:()=>SNP.audLoad(),rcs:()=>{if(auI>=0)rcI=auI;else rcI=-1;rcSheet()},rc:d=>{S.rc=d.k;save();const i=auI>=0?auI:rcI;if(!run&&!$('.win'))render();rcSheet();if(AUD&&i>=0)audPlay(i)},
phon:()=>{const t=$('#rtime').value||'20:00';V.rt=null;remTell();PH.remSet(t);if(!run&&Q.length&&!$('.win'))render();phoneRem()},phoff:()=>{PH.remSet('');V.rt=null;if(!$('.win'))render();phoneRem('Напоминание выключено.')},phtest:()=>{remTell();PH.remTest();$('#rmsg').textContent='Пример отправлен, посмотри в шторке уведомлений.'},phset:()=>PH.remSettings(),
road:roadSheet,remind:remSheet,rt:d=>{V.rt=d.t;remSheet()},remgo:()=>{S.rem=$('#rtime').value||'20:00';save();$('#rmsg').textContent='Сохрани событие в открывшемся календаре: без этого напоминания не будет.'},
remics:async()=>{const t=$('#rtime').value||'20:00',m=$('#rmsg');try{if(dl)await dl.save({filename:'arabic.ics',data:ics(t)});else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics(t)],{type:'text/calendar'}));a.download='arabic.ics';a.click()}S.rem=t;save();m.textContent='Открой скачанный файл и нажми «Добавить». Тогда телефон начнёт напоминать.'}catch{m.textContent='Файл не сохранился. Попробуй Google Календарь.'}},
pickb:d=>{S.unit=d.u;save();render()},
tile:d=>{const q=run.qs[run.i];if(q.done)return;q.got.push(+d.i);render();if(q.got.length===q.ls.length)answer(q.got.map(i=>q.ls[i]).join(' ')===q.t.join(' '))},untile:()=>{const q=run.qs[run.i];if(q.done||q.got.length<2)return;q.got.pop();render()},
tab:d=>{if(d.t===V.tab&&!run){V.u=V.s=V.all=null;V.fq='';go(d.t)}else{const same=location.hash.slice(1)===d.t;location.hash=d.t;if(same)go(d.t)}},home:()=>go(V.tab),totopic:d=>{V.u=d.u;go('lesson')},quit:()=>{if(run?.room)return rmQuit();if(run?.duel&&(run.i||run.qs[0].done)){while((run.marks||'').length<run.qs.length)run.marks=(run.marks||'')+'□';return finish()}go(V.tab)},
lesson:()=>lesson(),goal:goalRun,due:()=>start(shuf(due()).slice(0,20).map(w=>qHard(w,Math.random()<.5)),{title:'Повторение'}),
book:d=>{V.bk=d.b;render()},task:d=>{const qs=taskQ(d.k,wordsOf(V.u));if(qs.length)start(qs,{title:TASK[d.k],back:V.u});if(run?.qs[0].ear)say(run.qs[0].ear)},
gap:d=>{const b=UNITS.filter(u=>u.b===(d.b||'1')).flatMap(u=>u.w),n=b.filter(w=>!sOf(w));start(shuf(n.length?n:b).slice(0,20).map(w=>qWord(w)),{title:`Проверка книги ${d.b||1}`,check:1})},
open:d=>{V.u=d.u;render();scrollTo(0,0)},back:()=>{V.u=null;render()},topics:()=>{V.all=1;render();scrollTo(0,0)},search:()=>{V.u=null;V.all=1;V.fq='';go('lesson');$('#fq')?.focus()},fclr:()=>{V.fq='';V.fn=0;$('#fq').value='';reFind();$('#fq').focus()},fmore:()=>{V.fn=(V.fn||30)+30;reFind()},lem:d=>card(BYL.get(+d.l),+d.l),
fadd:()=>{const a=val('fa').trim(),r=val('fr').trim(),m=$('#fmsg');if(!isAr(a)||!r)return void(m.textContent='Впиши слово арабскими буквами и перевод.');const n=addWords(a.replace(/[^\u0600-\u06ff\s]/g,'')+' - '+r.replace(/\n/g,' '),'my');if(n){reFind();$('#fq')?.scrollIntoView({block:'center'})}else m.textContent='Такое слово уже есть.'},closeall:()=>{V.all=null;V.fq='';render();scrollTo(0,0)},forms:()=>go('forms'),unforms:()=>go('lesson'),mmore:()=>{V.mn=(V.mn||10)+20;render()},learn1:d=>{const w=WORDS.find(x=>x.a===d.w),ays=[];start([...path(w,ays),qWord(w,1),qWord(w,0)],{title:w.r,ays})},daily:startDaily,talk:d=>{if(run?.story){S.ep=Math.max(S.ep,run.n+1);save()}talk(d.k)},
dnew:()=>{const t=val('dlg').trim();if(!TKN.test(t)){TKN.lastIndex=0;return void($('#dmsg').textContent='Вставь арабский текст диалога.')}TKN.lastIndex=0;const p=parseDlg(t);V.dn={u:V.u,x:p.ls.join('\n'),o:p.o,kn:p.kn};render();$('.dlg')?.scrollIntoView()},
dnno:()=>{V.dn=null;render()},dnrm:d=>{V.dn.o.splice(+d.i,1);render()},dlrm:d=>{S.dl=S.dl.filter(x=>String(x.i)!==d.i);save();render()},
dnok:()=>{const n=V.dn,ok=n.o.filter(x=>x.w||x.a.trim()&&x.r.trim());if(!ok.length)return void($('#dmsg').textContent='Впиши перевод хотя бы одного слова.');const c=ok.filter(x=>!x.w&&!byA(x.a.trim().normalize('NFC')));if(c.length)addWords(c.map(x=>x.a.trim()+' - '+x.r.trim()).join('\n'),n.u);
  const k=(S.dl||[]).filter(d=>d.u===n.u).length+1,d={i:Date.now(),u:n.u,n:'Диалог '+k,x:n.x,w:ok.map(x=>[x.w?x.w.a:x.a.trim().normalize('NFC'),x.i,x.f]).filter(x=>byA(x[0]))};S.dl=[...(S.dl||[]),d];V.dn=null;delete draft.dlg;save();talk('d'+d.i)},
story:()=>S.les>=S.ep&&STORY[S.ep]?story(S.ep):null,again1:d=>story(+d.n),snext:()=>{run.i++;run.bad=[];render();scrollTo(0,document.body.scrollHeight)},sans:d=>{if(+d.k){run.bad.push(+d.k);snd('no');render();scrollTo(0,document.body.scrollHeight)}else{snd('ok');xp(run.bad.length?5:15);save();run.i++;run.bad=[];render();scrollTo(0,document.body.scrollHeight)}},sdone:()=>{S.ep=Math.max(S.ep,run.n+1);save();snd('win');go('lesson')},mute:()=>{S.mute=S.mute?0:1;save();render()},sura1:d=>{S.unit=d.u;save();go('lesson');scrollTo(0,0)},setu:d=>{S.unit=d.u;save();render()},
act:d=>{V.act=V.act===+d.i?-1:+d.i;render()},leg:()=>{S.leg=S.leg?0:1;save();render()},qtr:()=>{run.qs[run.i].tr=1;render()},
flip:()=>{const f=$('.flip'),b=$('#fl');if(!f||f.classList.contains('on'))return;f.classList.add('on');snd('flip');b.textContent='Дальше';b.dataset.a='next'},
learn:()=>{if(!wordsOf(V.u).length)return;S.unit=V.u;save();lesson();V.u=V.all=null},
check:()=>start(shuf(wordsOf(V.u)).map(w=>qWord(w)),{title:'Проверка темы',check:1}),
cycle:d=>{const w=byA(d.w);setS(w,(sOf(w)+1)%4);const e=[...app.querySelectorAll('.w')].find(x=>x.querySelector('.st').dataset.w===d.w);if(e)e.outerHTML=wRow(w);head()},
word:d=>card(byA(d.w)),set:d=>{const w=byA(d.w);setS(w,+d.s);card(w);if(!run)render()},speak:d=>listen(byA(d.w)),
addl:d=>{const r=val('newru').trim(),l=+d.l;if(!r){toast('Сначала впиши перевод.');return $('#newru').focus()}delete draft.newru;const m={a:LEM[l][0],r,u:'my',l:[l],k:LEM[l][1]};if(byA(m.a))m.a+=' ';S.my.push(m);index();setS(m,1);card(m,l);if(!run)render()},
add:()=>{const n=addWords(val('add'),V.u);if(n)delete draft.add;render();$('#msg').textContent=n?`Добавлено слов: ${n}`:'Не нашёл новых слов. Проверь формат: арабское слово, тире, перевод.'},
copymy:(d,b)=>copy(S.my.filter(m=>m.u===V.u).map(m=>`${m.a.trim()} - ${m.r}`).join('\n'),b),
tr:d=>{V.tr={...V.tr,[d.i]:!V.tr?.[d.i]};render()},work:d=>work(A[+d.i]),m:d=>{V.m=d.m;V.s=null;render()},z:d=>{V.z=+d.z;V.set=0;render()},more:()=>{V.n=(V.n||12)+12;render()},
sura:d=>{V.s=+d.s;V.sn=20;render();scrollTo(0,0)},allsura:()=>{V.s=null;render()},sn:()=>{V.sn+=30;render()},o:d=>{V.o=d.o;render()},
g:d=>game(d.g),big:d=>big(d.g),k:d=>{V.k=+d.k;render()},t:d=>{V.t=+d.t;render()},vq:()=>{const w=byA(val('verb'));start(Array.from({length:10},()=>qForm(Math.random,w)),{title:w.r})},
ans:(d,b)=>{const q=run.qs[run.i];answer(q.o[+d.i]===q.good,b)},next,letter:d=>{const q=run.qs[run.i];if(q.done)return;q.got.push(+d.i);const s=q.got.map(i=>q.ls[i]).join('');render();if(q.got.length===q.ls.length)answer(s===bare(q.w.a))},
unletter:()=>{const q=run.qs[run.i];if(q.done)return;q.got.pop();render()},skip:()=>answer(false),pair:d=>pair(+d.i),tw:d=>tw(+d.p,+d.i),
blearn:d=>lesson(d.u),bmore:d=>{V.bx=d.u;render()},bcheck:d=>{const x=bookOf(d.u),k=x.filter(w=>sOf(w));start(shuf(k.length>7?k:x).slice(0,20).map(w=>qWord(w)),{title:'Проверка слов книги',check:1})},
again:()=>start(V.bad.map(byA).filter(Boolean).flatMap(w=>[qWord(w),qWord(w,1)]),{title:'Работа над ошибками'}),
rmnew:()=>rmEnter(''),rmjoin:()=>rmEnter(val('rcode')),rmgo:d=>rmStart(d.m),rmagain:()=>rmStart(GM.cur.m,GM.cur.u),rmback:()=>{GM.end=0;render();scrollTo(0,0)},rminv:()=>{$('#inv')?.remove();if(GM.inv)rmPlay(GM.inv)},rmno:()=>$('#inv')?.remove(),rmcall:rmCall,rmsum:rmSum,rmcopy:d=>copy(rmSumText(),$('[data-a=rmcopy]')),rmzero:rmZero,rmout:rmOut,
newduel:()=>duel(val('dunit').replace('-','')+'-'+Array.from({length:4},()=>DU[Math.random()*DU.length|0]).join('')),
join:()=>{if(!duel(val('code')))$('#msg').textContent='Такого кода нет. Он выглядит так: 21-AB3K';else delete draft.code},copy:(d,b)=>copy(val(d.f),b),
nick:()=>{S.nick=val('nick').trim();save();render()},say:d=>say(d.t),close:()=>{sheet.hidden=true},
bakget:()=>{$('#bak').value=JSON.stringify(S);$('#bak').select()},
bakset:()=>{let m='Прогресс загружен.';try{const o=JSON.parse(val('bak'));if(!o.w||!Array.isArray(o.my))throw 0;merge(o);index();save();delete draft.bak;render()}catch{m='Не похоже на резервную копию.'}$('#msg2').textContent=m}
};
for(const e of[app,sheet])e.addEventListener('click',()=>{}); // без этого iPhone не замечает нажатий на слова и на фон
document.addEventListener('click',e=>{
  if(e.target===sheet)return void(sheet.hidden=true);
  const b=e.target.closest('[data-a]');if(b)try{const x=ACT[b.dataset.a]?.(b.dataset,b);return x?.catch?.(z=>{toast('Кнопка не сработала. Попробуй ещё раз.');throw z})}catch(z){toast('Кнопка не сработала. Попробуй ещё раз.');throw z}
  const l=e.target.closest('.q [data-l]');if(!l)return;const n=+l.dataset.l,q=run?.qs?.[run.i];
  if(q?.tap&&!q.done){answer(n===q.l||!!q.w?.l?.includes(n),l);return}if(q?.show)return;if(!run||q?.done)card(BYL.get(n),n,l.textContent)});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='scope'){V.sc=t.value;V.n=12;V.set=0;render()}if(t.id==='verb'){V.v=t.value;render()}if(t.id==='dunit')V.du=t.value;if(t.id==='runit')V.ru=t.value;if(t.id==='rtime'&&t.value){V.rt=t.value;if($('#gcal'))$('#gcal').href=gcal(t.value);sheet.querySelectorAll('[data-a=rt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t.value))}});
document.addEventListener('input',e=>{if(e.target.id==='fq'){V.fq=e.target.value;V.fn=0;return reFind()}if(e.target.dataset?.dn&&V.dn)V.dn.o[+e.target.dataset.dn][e.target.dataset.f]=e.target.value;if(['add','code','newru','bak','nick','dlg','rcode','rnick'].includes(e.target.id))draft[e.target.id]=e.target.value});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='fq')return e.target.blur();if(e.key==='Escape')sheet.hidden=true;if(/^[1-4]$/.test(e.key)&&run?.qs&&!/INPUT|TEXTAREA/.test(e.target.tagName))app.querySelectorAll('[data-a=ans]')[e.key-1]?.click()});
addEventListener('hashchange',()=>go(location.hash.slice(1)));

/* ---------- загрузка ---------- */
async function boot(old){
  try{
    const names=['quran','lemmas','units','verbs','story','photos','goals','more','book'];let got=0;const fonts=Promise.all(['Hafs','Hafs09'].map(f=>document.fonts.load(`30px ${f}`,'ق'))).catch(()=>{});
    const load=async n=>{const r=await fetch(`data/${n}.json`);if(!r.ok)throw Error(n);const rd=r.body.getReader(),c=[];for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);got+=value.length;$('#bar').value=Math.min(99,got/36000);$('#load').textContent=`Загружаю текст Корана… ${(got/1e6).toFixed(1).replace('.',',')} МБ`}return JSON.parse(await new Blob(c).text())};
    const[q,l,u,v,st,ph,gl,mo,bk]=await Promise.all(names.map(load));await Promise.race([fonts,new Promise(r=>setTimeout(r,6000))]);LEM=l;UNITS=u;BOOK=bk;STORY=st;GOAL=gl;for(const x of mo.ph)FRAZ.set(x[0],x);for(const[k,x,y]of mo.pr)for(const[a,b]of[[x,y],[y,x]])PAIR.set(a,[...PAIR.get(a)||[],[k,b]]);PIC=Object.fromEntries(ph.map(x=>[x.a,x]));VERB=Object.fromEntries(v.map(x=>[x[0],x.slice(1)]));
    for(const s of q){s.f=s[5].flatMap(a=>a[1]);s[5].forEach((a,i)=>A.push({s:s[0],v:i+1,x:a[0],l:a[1],r:a[2],i:A.length}))}
    for(const a of A)for(const l of new Set(a.l))if(l>=0){if(!AT.has(l))AT.set(l,[]);AT.get(l).push(a.i)}
    LEM.forEach((l,i)=>{if(l[1]){if(!KIN.has(l[1]))KIN.set(l[1],[]);KIN.get(l[1]).push(i)}});
    TOK=LEM.reduce((n,x)=>n+x[2],0);Q=q;index();if(!unit(S.unit))S.unit='2-1';
    Object.assign(V,old?.V);Object.assign(draft,old?.draft);if(location.hash)V.tab=location.hash.slice(1);V.tab=OLD[V.tab]||V.tab;if(!VIEW[V.tab])V.tab='lesson';
    if(old?.run){run=old.run;if(run.limit||run.two)run=null;else run.qs?.forEach(q=>{if(q.w)q.w=WORDS.find(w=>w.a===q.w.a)||q.w})}render();remTell();upAuto();connect();rmConnect();
  }catch(e){$('#load')?$('#load').textContent='Не удалось загрузить данные. Обнови страницу.':console.error(e)}
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({V,draft,run:run?.qs||run?.story?JSON.parse(JSON.stringify(run)):null}));
hot?.ready?hot.ready(boot):boot(hot?.data);
}
